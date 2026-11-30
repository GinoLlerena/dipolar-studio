// The change-feed client helpers. Run with `pnpm test`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { backoffMs, historyMoves, LineBuffer, MAX_LINE, parseFeedLine, RESOURCES, RevisionMark, refreshFor } from "../src/feed.ts";

test("lines split across chunks are joined; blank lines are skipped", () => {
  const buffer = new LineBuffer();
  assert.deepEqual(buffer.push('{"kind":"ping",'), []);
  assert.deepEqual(buffer.push('"cursor":3}\n\n{"kind":"re'), ['{"kind":"ping","cursor":3}']);
  assert.deepEqual(buffer.push('sync","cursor":9}\n'), ['{"kind":"resync","cursor":9}']);
});

test("an endless line is refused", () => {
  const buffer = new LineBuffer();
  assert.throws(() => buffer.push("x".repeat(MAX_LINE + 1)));
});

test("only known feed items with a cursor are accepted", () => {
  assert.deepEqual(parseFeedLine('{"kind":"ping","cursor":4}'), { kind: "ping", cursor: 4 });
  for (const bad of ["", "not json", "null", "[]", '{"kind":"ping"}', '{"kind":"surprise","cursor":1}', '{"kind":"ping","cursor":1.5}']) {
    assert.equal(parseFeedLine(bad), null, bad);
  }
});

const revisions = { science: 1, workspace: 0 };

test("what each feed line makes the page read again", () => {
  assert.deepEqual(refreshFor({ kind: "hello", boot_id: "b", cursor: 0, seq: 0, revisions }), [...RESOURCES]);
  assert.deepEqual(refreshFor({ kind: "resync", cursor: 7 }), [...RESOURCES]);
  assert.deepEqual(refreshFor({ kind: "ping", cursor: 7 }), []);
  assert.deepEqual(refreshFor({ kind: "job", cursor: 7, job_id: "job_000001", status: "running" }), ["jobs"]);
  const commit = (domains: ("science" | "workspace" | "proposal" | "job")[]) =>
    refreshFor({ kind: "commit", cursor: 8, seq: 2, operation: "x", actor: "user", revisions, domains, jobs: [] });
  assert.deepEqual(commit(["workspace"]), ["view", "scene"]);
  // A science change also makes pending proposals stale (M3 step 3).
  assert.deepEqual(commit(["science", "workspace"]), ["view", "project", "history", "runs", "jobs", "scene", "proposals", "declarations"]);
  assert.deepEqual(commit(["job"]), ["view", "runs", "jobs", "scene"]);
  assert.deepEqual(commit(["proposal"]), ["proposals"]); // the inbox (M3 step 3)
});

test("reconnection backs off from 0.5 s to at most 10 s", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7].map(backoffMs), [500, 1000, 2000, 4000, 8000, 10000, 10000]);
});

test("a response older than a seen revision is refused (round 39)", () => {
  const mark = new RevisionMark();
  assert.ok(mark.accept(1, 0)); // the view at science 1
  mark.observe(2, 1); // a commit announces science 2
  assert.equal(mark.accept(1), false, "a run list read before the commit is late");
  assert.ok(mark.accept(2));
  assert.equal(mark.accept(2, 0), false, "a view from before a selection change is late");
  assert.ok(mark.accept(2, 1));
  assert.ok(mark.accept(3), "newer is always accepted");
  assert.equal(mark.science, 3);
});

test("undo and redo are offered only when the history is of the revision the page shows", () => {
  const history = { science_revision: 3, undo: ["open"], redo: ["model.set"] };
  assert.deepEqual(historyMoves(3, history), { undo: "open", redo: "model.set" });
  // After an undo the history (rev 3) can arrive before the view (still rev 2): no move yet,
  // since it would be sent at rev 2 and refused.
  assert.deepEqual(historyMoves(2, history), { undo: undefined, redo: undefined });
  assert.deepEqual(historyMoves(4, history), { undo: undefined, redo: undefined });
  assert.deepEqual(historyMoves(undefined, history), { undo: undefined, redo: undefined });
  assert.deepEqual(historyMoves(3, null), { undo: undefined, redo: undefined });
  assert.deepEqual(historyMoves(3, { science_revision: 3, undo: [], redo: [] }), { undo: undefined, redo: undefined });
});
