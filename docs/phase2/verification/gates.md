# V1.5 gate ledger

The V1.5a ledger of the Phase 2 verification step ([plan](../v1.5-plan.md), reviewed by Claude
Opus in [v1.5-plan-review.md](../../validation/v1.5-plan-review.md)). It is appended, not
edited: a correction is a new dated entry. It names restricted material only by dataset,
condition, count, precision and SHA-256.

- **Baseline:** `main` at `57307e9a8610efb990a99cd44bff6d3df92b4bb5` (after `v1.4-browser`).
- **Protocol revision (V0.3):** `332be1d699421d568655669a9fcaf2fc05667e195795a63913b9a67d22e48ea3`
  (`prereg.protocol_sha256`, amendment ledger empty).

## 1. Owner decisions

Approved by the owner in the orchestrating session on 2026-11-21. Recorded at
**2026-11-21T14:59Z** (UTC), before any V1 fit of experimental data. Sol (GPT-6.2-Sol) and
Claude (Opus) drafted each recommendation independently. They agreed on all of them except
decision 7, where Claude accepted Sol's choice. The owner accepted every recommendation.

| # | Decision | Disposition | Consequence |
|---|---|---|---|
| 1 | Benzene comparison reference | **A.** The outside participant compares against the published project cell counts. The owner checks every numerical fit privately on the owner's laptop. | Together these satisfy project decision 6 without publishing any numerical reference beyond V0.3 §6. |
| 2 | External success criterion | **A.** Independent source-to-fit provenance for all 15 benzene conditions, a numerical match for each under the plan's full-precision rule, and all 15 paper comparisons completed, with the published counts reproduced. | A disagreement with the paper is recorded and reviewed. It does not fail the software reproduction. |
| 3 | Spot-check reporting rule | **A.** Each experimental comparison (benzene and ortho-dichlorobenzene) stays `pending` until that dataset's spot-check receipt is signed. Until then the runner passes `target=None`. The ODCB spot-check note stays visible. | Stricter than V0.3 §7, which let ODCB be compared with the note. See amendment draft P-2. |
| 4 | Four-value verification crosswalk | **A.** `partially supported` → `pending` (with counts). `explained discrepancy` → `unresolved failure`, annotated "explained, reviewed". `pending`, `experimentally supported` and `unresolved failure` are unchanged. The exact V0.3 label and counts are printed beside it. | Only a fully supported comparison earns `experimentally supported`. This is a V1.5 reporting rule: the V0.3 label is kept as frozen, so no V0.3 amendment is needed. |
| 5 | Restricted discrepancy review | **B** (fallback). The owner states that no second person has authorized local access. The owner writes value-free public entries and a local numeric annex. A fresh Sol reviews the public entries. A deterministic local script checks exact one-to-one coverage. The owner attests to the numeric record. | Needs a disclosure amendment before the first fit (decision 5a, amendment draft P-1). The exit audit states that only the owner saw the numbers. |
| 5a | Public entry disclosure scope | **A.** A public entry names the dataset, track, cell (condition and estimand) and protocol revision, and gives the scientific context and suspected cause. It carries no target, fit, signed difference, margin or other number from which one could be recovered. | Sol's review can check each entry's reasoning. Needs amendment P-1 to V0.3 §6 before the first fit. |
| 6 | V1 pre-release | **A.** Publish the verified `v0.2.0b1` draft during V1.5c and use it for the outside exercise. | A later change that affects installation or reproduction needs a new package version (`0.2.0b2` …) and a rerun on it. Earlier evidence is kept. |
| 7 | 8CB beta release | **A.** The 8CB testers use the Phase 1 `v0.1.0b1` wheels and `docs/beta/testers.md` pinned to that tag. Beta fixes go on `release/0.1`. | `v0.1.0b1` is still a GitHub draft (checked 2026-11-21). The owner publishes it before recruiting 8CB testers. |
| 8 | Outside participant eligibility | **A.** Excluded: the owner; the 1998 co-authors (Gino Llerena, Marco Idrogo) and advisor (Dr. Jaime Avalos); Dipolar Studio contributors; anyone who prepared the exercise or had advance access to the reference result. | At least one qualifying benzene participant and two independent 8CB testers. |
| 9 | Evidence channel | **A.** Private owner intake. The owner posts a sanitized receipt keyed by an opaque participant ID. | No names, GitHub handles, contact details or raw attachments in the repository. |
| 10 | Figshare checksum mismatch | **A.** Stop the scored attempt and retry the publisher's versioned file or the manifest's original download URL until the recorded SHA-256 matches. **B** (a documented source correction or amendment, then restart) only after investigation. | The scored exercise uses the verified original bytes, including line endings. |
| 11 | Laptop scan operator | **A.** The owner runs each staged-index scan and signs its receipt. | Every commit, including this one, waits for the owner's scan of the exact staged tree (`git write-tree`). |

## 2. V0.3 amendments

**Approved by the owner, recorded at 2026-11-21T15:32Z** (UTC), before any V1 experimental
fit, and entered in `v0.3-preregistration.json` `amendments` and V0.3 §8.

Both are `kind: protocol`, `post_hoc: false`. Neither changes a
number in the JSON, so `protocol_before_sha256` equals `protocol_after_sha256` (the revision
above). The rules they change live in V0.3 §6–§7 and in the V1.5 runner, and the V1.5b gates
test them. *Open for review:* whether to add a closed JSON field instead, so that the protocol
revision changes with them.

- **P-1 (disclosure, decision 5a).** V0.3 §6 is extended: besides `prereg.shareable`, a
  reviewed discrepancy entry may be shared that names the dataset, comparison track, condition,
  estimand and protocol revision of a disagreeing cell, with its scientific context (estimand,
  frame and observable convention, geometry, vibrational corrections, solvent and sample) and
  the suspected cause. It carries no target, fit, signed difference, margin, or ratio from which
  one could be recovered. The cell-level numbers stay in the local annex. *Reason:* no second
  person has authorized local access, so an independent review of a discrepancy is possible only
  on a value-free public entry.
- **P-2 (spot-check gating, decision 3).** V0.3 §7 is tightened: until a dataset's spot-check
  receipt is signed (bound to the checked file's SHA-256), its targets are treated as absent
  (`pending/no-target`) in both comparison tracks. `rank-unverified` keeps its precedence. The
  ODCB spot-check note stays on its label while the check is open. *Reason:* the owner's
  transcription decision. A comparison must not rest on an unchecked transcription.

## 3. Chronology (first-fit gate)

| Field | Value |
|---|---|
| No-fit attestation for V1.5 work | **Owner to sign:** "No V1 fit of experimental data has been run by anyone for V1.5 before this entry." Exposure checked against [exposure-log.md](../exposure-log.md). |
| Decisions approved | 2026-11-21T14:59Z (§1) |
| V0.3 amendments P-1, P-2 approved | 2026-11-21T15:32Z (§2) |
| V1.5a gates frozen | pending |
| First experimental fit submission (UTC, release or commit, protocol revision, dataset, runner role) | empty |
| First access to any V1 experimental result (UTC) | empty |

Until the V1.5a gates are frozen, only synthetic data (the D6h rehearsal and the existing
synthetic datasets) is fitted, by the owner, by every agent and by any participant.

## 4. Owner actions outstanding

- Sign the no-fit attestation (§3).
- Sign the receipt of each staged-index scan (decision 11, as changed in §6).
- Sign the benzene and ortho-dichlorobenzene spot-checks (`SPOT-CHECK.md` under
  `datasets-local/`). The benzene one gates V1.5e.
- Publish the `v0.1.0b1` draft before the 8CB testers start (decision 7).
- Recruit one benzene participant and two 8CB testers (decision 8).
- Before any cell identity is published under P-1 (round 81, B): record a rights check that
  naming a disagreeing cell discloses no restricted value of its source, for each dataset.
- Append the `freeze approved` row to the first-fit log (§10) when the gates are frozen, then
  log each submission there, and commit it, before running it (round 83, A1). The runner
  authorizes no fit before that.
- If the library requests succeed, write each dataset's method-evidence record under
  `datasets-local/` (`verification.py --method`, round 83, A4), naming where the source documents
  each input. Without it the authors'-analysis track stays pending.
- For each disagreeing cell, write its annex entry and review receipt under `datasets-local/` and
  pass their references with `--reviews` (round 83, A5). Round 84: the annex entry has the plan's
  six fields, and each receipt links its own public heading, which has a body.
- Keep every file under `datasets-local/verification/`, including `retained/` and `reports/`.
  The scan checks the whole chain of runs, so deleting a run's record or report fails it
  (round 84, A6).

## 5. Frozen gates

| Gate | Test | Evidence |
|---|---|---|
| Collinear rank-1 recovery (plan, V1.5a; review B2) | `tests/test_core_fixed.py::test_v15a_collinear_rank_1_recovers_the_contraction` (axis-aligned and rotated) | Passes on `57307e9`'s fitter. A mutation check (2026-11-21) injected four defects: a contraction off by 1e-6, a claimed estimated component, a claimed verified rank, and predictions off by 1e-6 Hz. Each failed the gate in both frames. |
| Four-value verification field and crosswalk (decision 4) | `tests/test_v15_gates.py`: the four values, every V0.3 label mapped, anything else refused | Strict xfail until V1.5b adds `tools/validation/verification.py`. |
| Five pages, one valid field each | `tests/test_v15_gates.py::test_every_page_carries_exactly_one_verification_field` (benzene, ODCB and 8CB `pending`; both synthetic pages `synthetic-only`), plus refusals | Strict xfail until V1.5b writes the pages. |
| First-fit chronology (A1, §3) | `tests/test_v15_gates.py`: an open decision, a fit during the freeze (including at the approval instant), the earliest submission across datasets, and amendment classes `pre-fit`, `after-submission` and `post hoc` (an unknown access time counts as post hoc) | Strict xfail until V1.5b. |
| Release-trigger guard (B10) | `tests/test_v15_gates.py`: package tags trigger; milestone and malformed tags do not | The filter reader is checked against GitHub's syntax. Package tags pass now. The milestone cases are a strict xfail until V1.5c. On 2026-11-22 the current `v*` triggered all nine milestone and malformed tags, and the plan's three package patterns triggered none of them and all seven package tags. |

Still to freeze, with V1.5b's tests (plan, V1.5b column): missing or skipped local evidence and
unsupported success claims in the exit checks, receipts, roster completeness and the
restricted-fit scan tier.

## 6. Later entries

- **2026-11-21T15:33Z, decision 11 changed from A to B.** The owner asked Claude (the
  orchestrator) to run the staged-index scan on the owner's laptop. Scope: the scan entry point
  only (`pytest tests/test_v0_preregistration.py -k no_restricted_value_is_in_a_tracked_blob`,
  plus `git diff --cached --check` and an empty `git ls-files -- datasets-local/`). Claude reports
  pass or fail with value-free `path:line` diagnostics, and does not open the local input files
  or raw logs. Each scan is bound to its `git write-tree` and recorded below. The owner remains
  responsible for the receipts.

| UTC | Staged tree | Scan | Operator |
|---|---|---|---|
| 2026-11-21T15:34Z | `544f718b8c221c96e9feb667f48f6bd2c6b50ac6` (commit `241e8ed`) | passed, not skipped | Claude |
| 2026-11-22T16:08Z | `55227c7b0fe72873c7b0d55e0a023c59f8237ff5` (commit `d5f5aa3`) | passed, not skipped | Claude |
| 2026-11-22T16:24Z | `be08fce817d23ab758eb26767e734129ccf7f3d3` (commit `cad9342`) | passed, not skipped | Claude |
| 2026-11-22T16:26Z | `46865eecdb39ad123ba1b6eaf919300ff479874b` (commit `016a56a`) | passed, not skipped | Claude |
| 2026-11-22T17:20Z | `bb23b01d5eb136482391097d52e43eef94e0c048` (commit `76f4aba`) | passed, not skipped | Claude |
| 2026-11-22T17:22Z | `31cd0fe992daba9e652d7d0fbdd52fa863c4db34` (commit `1382313`) | passed, not skipped | Claude |
| 2026-11-22T20:32Z | `491ac4dfdaaebc5a916e135cf4a11381f387a1e8` (commit `5b219c4`) | passed, not skipped | Claude |
| 2026-11-22T22:16Z | `21e153040a21075f1627543d70a9178cc2dbc0d9` (commit `0795f47`) | passed, not skipped | Claude |
| 2026-11-22T22:33Z | `056b50b005c3c51025562a0f2e220781d154bb69` (commit `1654d64`) | passed, not skipped | Claude |
| 2026-11-23T14:11Z | `e2e08c4417bee3dc4b13a6bf820196aaaefccb0a` (commit `13f41cb`) | passed, not skipped | Claude |
| 2026-11-23T14:32Z | `da39310621d06ad536cad92fea31b0bdd2acb195` (commit `b413038`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T14:44Z | `51a4b9b4c2188839586ec248106bd8a01312fe69` (commit `1ad0fd4`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T15:15Z | `0b79bdfebd5e1db1e3b91380b7188f0ce147c713` (commit `f2ef4d0`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T15:30Z | `0eda6177587680bb29bb4efc7bf4c0372eeda034` (commit `0ab5e5e`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T19:27Z | `9cfb4bdda7e45398ae2f3becc2c9bbe615020707` (commit `45f54a8`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T20:03Z | `3caa4572f249c978e7fc0dcf2dda65feedb58f4f` (commit `e74081d`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T20:12Z | `9e47637cf8d4f598b2556ae4f7350f38a1c438b1` (commit `35c0f9f`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T22:24Z | `41319233761248908f7c133c7377f2889bc609a7` (commit `46a1f2c`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-23T22:56Z | `613fbb884214948378ef3b6a29b265c53d939655` (commit `9ca2803`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-24T23:18Z | `e60d96ce98144c189fa14940b24f81087cb32f7d` (commit `0fac7e8`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-24T23:41Z | `0cc589221cbcada2a2cd68da921bad9b9df90a1a` (commit `a435803`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-24T23:50Z | `6db1cd031d218206c4916b7c711ad422d1b6c240` (commit `f424cdc`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T00:55Z | `fd1544e417525969927ccebf5009fc498667fde1` (commit `8156758`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T01:32Z | `869ca8628d5604a5d22aae0b25c589bc7dfbbd2c` (commit `eda54e8`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T01:41Z | `b4ef643735c2f3f67c84beccb8d1f2aab9286755` (commit `3c516dc`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T02:56Z | `482947faba10adb3a000bd9b719c73b020f7fe20` (commit `da89862`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T03:38Z | `fb59e5658f0f89bfd06e83585f5b534f41c0e894` (commit `1456a88`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T03:58Z | `7a2be32f97a487d5c203670d2d5df93b5b1348fa` (commit `31f7f21`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T15:21Z | `6a20fe40992e47ba585631c82c7dc37ac5c8dcd0` (commit `b5063db`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T16:25Z | `402cf62abbe34edad653bd1877e561561cf7e2cd` (commit `f89f13e`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T16:39Z | `d13bba4e49057d2fbde18de0d0fa53cd29159c8c` (commit `26e8365`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T18:23Z | `920df98e06c45e35720bb934b2fdd3807d45bc89` (commit `bb77185`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T18:34Z | `f7d1d7a0e57b00b9d2a23b8b751b503ce6ca6144` (commit `7d94171`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-25T22:58Z | `2152d94d0b0c4dd30cd5553df56aea65c3172bdf` (commit `60edaea`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T14:19Z | `fd90709010a71607c3b3d98e676e2edae7d49878` (commit `b0e3c1e`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T15:09Z | `e5c054a5cee17134878c70b5b21ca1184920ead7` (commit `fdebbf6`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T17:54Z | `cb1b75733c4247913c7554243fb5e6bc114051a5` (commit `244d7d8`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T17:58Z | `8ca74448142f0b1d6d44f0fa5fc15be2a2e24e3f` (commit `9283329`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T18:58Z | `3241206beed6a36ea9abb4cdab9f704cbc30a26d` (commit `43cdf73`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T19:12Z | `8bb45cc503d2a267cf6e08223702d9e9befbdf4b` (commit `95ffcb9`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T20:39Z | `b672767a0030d27ebb55d5285d9b6af91eabb774` (commit `22cf16c`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-26T21:31Z | `e89b7e30e4d1d707f4f72d5da956b1b05fed58fd` (commit `2dc6d41`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-27T00:31Z | `71e4c91bb920697bd2d1d4b08f1d564199b66243` (commit `e54d39c`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-27T00:40Z | `4aa967c0e967b6615ef57058448a5e729c4de8e3` (commit `01e6173`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-27T22:52Z | `34c5459a7c35b1bae63079c8c02c2344be47e1ab` (commit `7d29f8b`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-28T01:24Z | `e0b67e35bb4486b5f6f96dd37af582b80d22b0c5` (commit `0951e24`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-28T19:59Z | `733c0cebb5d9b69e497effd95eaffaae7d529085` (commit `581fbb8`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-28T22:59Z | `dc608b2d542c45ae79719ecf162ba45f86b43ffd` (commit `e77d59c`) | passed, not skipped; fit tier: pre-result | Claude |
| 2026-11-29T20:04Z | `cc10ec01e9d615c4cbe5532b2433ccd80c024757` (commit `dfd4370`) | passed, not skipped; fit tier: results (files: benzene-taggar2006 0, odcb-chandrakumar1993 0) | Claude |
| 2026-11-30T15:25Z | `3351b30064e9fb78d312a8fc84311d3951a34cf7` (commit `8af7df4`) | passed, not skipped; fit tier: results (files: benzene-taggar2006 1, odcb-chandrakumar1993 0) | Claude |
| 2026-11-30T15:48Z | `cab5e417436c1153f77ca64a8086d6c8e23d2a01` (commit `8e5f678`) | passed, not skipped; fit tier: results (files: benzene-taggar2006 1, odcb-chandrakumar1993 0) | Claude |
| 2026-11-30T18:49Z | `7985ab1d81571c62d02c795a87f723847fee687f` (commit `41f39aa`) | passed, not skipped; fit tier: results (files: benzene-taggar2006 1, odcb-chandrakumar1993 0) | Claude |

Each receipt is first recorded in its commit's message: a tree cannot contain its own hash. Its
row is appended here in the next commit.

- **2026-11-22T14:11Z, no-fit attestation signed** by the owner: "No V1 fit of experimental data
  has been run by anyone for V1.5 before this entry." Exposure was checked against
  [exposure-log.md](../exposure-log.md): its last entry (2026-11-19) records no V1 fit. This
  completes the §3 row and the first §4 action.
- **2026-11-22, round 81 correction (A6).** Commit `d5f5aa3` edited the §3 attestation row and
  removed the §4 action in place, against this ledger's append-only rule. Both are restored to
  their `241e8ed` text, and the entry above records the signature.
- **2026-11-22, protocol revision (round 81, A7).** Amendments P-1 and P-2 are now closed fields of
  the JSON's `reporting` object, so they change the revision. The original is
  `332be1d699421d568655669a9fcaf2fc05667e195795a63913b9a67d22e48ea3` (the header above). After P-1
  it is `1b12b8f474df4433e8089fbca63e0208480c3438acf3a8c1964a8d61c2dae714`, and after P-2
  `a27e0921851193ff1f3845d1bee4ccf42a8f21e4173cbf63d7df6d598fc6a4c5`, the current revision (V0.3
  §8). §2's "*Open for review*" is decided: closed fields.
- **2026-11-22, decision 8 by role (round 81, B).** From here on this ledger refers to the people
  decision 8 excludes by role: the 1998 thesis co-authors and their advisor. They stay credited for
  the 1998 work in the README and `CITATION.cff`.
- **2026-11-22, frozen gates (round 81).** The items §5 deferred to V1.5b ("missing or skipped
  local evidence and unsupported success claims", and the participant precision rule) are frozen
  now, in §7–§8. Runner-level roster, receipt, gated-target and restricted-fit scan tests stay with
  V1.5b, as the plan assigns them. The pending gates no longer use strict xfails. A V1.5b gate
  xfails only while `tools/validation/verification.py` is missing, and the workflow gate only
  while `release.yml` keeps `v*`. `pytest -rx` lists them.

- **2026-11-22, V1.5b report workflow (for review).** The gates in `tests/test_v15_verification.py`
  were frozen in commit `0795f47`, before the implementation. Two readings of the frozen text are
  open for the reviewer:
  - **Reproduction with undocumented corrections.** V0.3 §6 requires all four inputs for a
    reproduction claim, and uses the fallback when "the geometry is obtained but the weights or
    the objective are not". With the geometry, objective and weights documented but the
    corrections not, neither applies. `prereg_labels.reproduction_mode` returns `pending`.
  - **The o-DCB declared geometry places no chlorine.** V0.3 §2: "chlorine enters no coupling".
    The fit imports the six carbons and the four protons only. The couplings and the C2v
    declaration do not depend on chlorine.
  No experimental coupling has been fitted. Every V1.5b test uses synthetic files under a
  temporary root.

- **2026-11-23, V1.5b part 2 gates frozen (for review).** Before their implementation:
  - **The restricted-fit scan tier** (`tests/test_v15_fit_tier.py`). Its source is the report
    workflow's full-precision fit values in `datasets-local/verification/<dataset>.fit-values.json`.
    The declared variants: each value as written and at 4–8 significant digits (half-up,
    half-even, truncated) in any path, and at 3 significant digits in the Phase 2 and validation
    docs. The §3 first-fit row decides when it is required: `pre-result` while that row is
    `empty` and no local fit output exists, `results` after. Its problems are value-free. From
    the implementation on, each scan row below records the tier's status.
  - **The four-site-jump robot tutorial** (`packages/dipolar-app/tests/test_app_v15_jump4.py`).
    Synthetic jump4 couplings with a known answer. The agent proposes, a human accepts, the robot
    waits and reports the complete `run.get` result. A rejection or no decision ends it without
    a fit.

- **2026-11-23, the restricted-fit scan tier is in force.** The decision-11 command now runs the
  whole staged check (`restricted_scan.check_staged`), fit tier included. From
  `FIT_TIER_SINCE` (2026-11-23T14:30Z) each scan row records the tier's status, which
  `uv run --locked python tools/datasets/restricted_scan.py` prints without any value. Until the
  §3 first-fit row is filled the status is `pre-result`. After the owner logs the first fit, the
  report workflow's `datasets-local/verification/<dataset>.fit-values.json` must exist before any
  scan can pass.

- **2026-11-23, round 83 gates frozen (A1–A3, A6, B1), before the fixes.** New:
  `tests/test_v15_first_fit_log.py` (the §10 first-fit log, the runner's authorization, the
  command's refusal without a committed, logged submission) and round 83 regressions at the end
  of `tests/test_v15_verification.py` (linked local paths, protocol validation before any fit,
  provenance). Amended in `tests/test_v15_fit_tier.py`: a fit is logged in §10, not by the §3
  row; the staged check reads the staged ledger and refuses a log that drops a committed row;
  each logged submission needs its own output, bound to it, covering the roster exactly and
  retained across reruns; diagnostics never repeat a key or file name; every receipt row is well
  formed and the first one under the tier is pinned. The amendment strengthens the frozen gate.
  It removes no case that the gate rejected before. §10 is new and append-only. Its first four
  rows transcribe earlier entries. The owner adds the `freeze approved` row. Until then the
  runner authorizes no fit.

- **2026-11-23, round 83 fixes (A1–A3, A6, B2).**
  - **A1.** `tools/validation/first_fit_log.py` reads §10. `verification.authorize` requires a
    `freeze approved` row, a chronology that `freeze_ok` accepts, the owner or a participant, a
    submission logged with exactly its fields, and a time not in the future. The command reads
    the committed ledger (`git show HEAD:…`) and fits nothing without that authorization.
  - **A2.** The fit tier requires, for each logged submission, a complete output bound to it.
    Reruns keep earlier outputs under `retained/`.
  - **A3.** Local writes refuse linked directories and replace, never follow, a linked file.
    Diagnostics never print a key or an unexpected file name.
  - **A6.** The closed schema and `prereg.validate` run before any fit. The local report keeps
    each fit's provenance.
  - **B2.** The robot documents the ready file's credential boundary.

  Two tests were added after the gate commit, for mutants that survived it: an edited committed
  log row, and a record at another revision than its submission. Two other surviving mutants are
  redundant guards: another check raises the same problem. One read in the gate's own test file
  named no encoding (`tests/test_boundaries.py` caught it). It now names UTF-8. Findings A4 and
  A5 follow separately.

- **2026-11-23, round 83 gates frozen (A4, A5), before the fixes.** Added at the end of
  `tests/test_v15_verification.py`: the authors'-analysis track run from an owner-local
  method-evidence record. All four inputs documented give a reproduction, fitted with the authors'
  ring radii and the documented weights, with the printed token's table margin or the 2p figure
  margin. The geometry without the objective or the weights gives the frozen fallback (1/σ²)
  under its own label. Anything else stays pending, with no second fit. P-2 withholds this track's
  targets until the spot-check is signed, and an unverified rank keeps its precedence, signed or
  not. A malformed record, or a printed token that is not its target, blocks before any fit. This
  track's disagreements need their own reviews. Its values stay local and enter the fit-values
  record. Amended: review evidence is a reference (path and SHA-256) to an existing local annex
  entry and to a local review receipt that links a reviewed public entry by path, SHA-256 and
  heading. Each file is bound to the dataset, track, cell and protocol revision. Matching keys
  alone, and missing, stale, unbound, linked or misplaced files, leave the failure unresolved.
  Added to `tests/test_v15_fit_tier.py`: the scan covers the reproduction values, roster-exact.
  These tests xfail while `tools/validation/evidence.py` is absent. The amendment strengthens the
  frozen gate. It removes no case that the gate rejected before.

- **2026-11-23, round 83 fixes (A4, A5).**
  - **A4.** `tools/validation/evidence.py` reads the owner-local method-evidence record
    (`verification.py --method`). It refuses, before any fit, a record that is not for this
    dataset and revision, or that this runner cannot express: the authors' geometry is the
    protocol's shape with the authors' two radii, the objective is least squares, the weights are
    1/σ² or uniform, and the corrections are an empty list. `run_report` fits the authors'
    analysis only in `reproduction` or `fallback` mode (the fallback always uses 1/σ²). The
    margins come from the printed token of the hash-verified targets file, which must print the
    target's value, or are 2p. P-2 and rank precedence apply on this track. Its disagreements
    join the review keys, and its fits and discrepancies enter the local report and the
    fit-values record. The scan requires roster-exact coverage of those values when present.
  - **A5.** A disagreement counts as reviewed only when each key has one annex reference and one
    receipt reference. The annex reference must reach an existing, current annex entry under
    `datasets-local/`. The receipt reference must reach a local receipt that links the reviewed
    public entry (outside `datasets-local/`) by path, SHA-256 and a heading line. Every file must
    be bound to the key and reached through no link.

  One gate test was corrected after the gate commit: the uniform-weights test required the
  weighted and uniform estimates to differ by more than 1e-5, but they differ by 9.8e-6. The
  bound is now 1e-6, which is still about 10⁵ times the test's 1e-9 relative tolerance, so the
  test still distinguishes the weights.
  Mutation testing then caught 24 of 26 mutants. Two tests were added or strengthened for the
  survivors. First, a fit marked rank-unverified but still carrying an estimate must stay
  `rank-unverified` on the reproduction track. Sol's round 83 survivor ("passed gated targets
  and ignored rank") is caught in both parts. Second, the missing-heading mutant now refreshes
  every receipt's public hash, so only the heading is wrong. All 26 mutants are then caught.

- **2026-11-23, round 84 (final Sol round): NOT READY (6 A, 2 B).** Record:
  `docs/validation/round84-v1.5b-review.md`. Under the review process the owner decides how to
  proceed before any merge. Until then PR #28 is not merged, and no fit is authorized: §10 has no
  `freeze approved` row.
  - **Owner decision (2026-11-23T20:15Z, in chat): "Fix all six, scoped Sol check".** Session S6c
    freezes regression tests for A1–A6, then fixes them per the dispositions. Then one more Sol
    round (round 85) reviews only those six fixes. This round is an owner-authorized exception
    to the two-round cap. PR #28 merges only if round 85 is READY; otherwise the owner decides
    again.

- **2026-11-23, round 84 gates frozen (A1–A6).** These tests xfail while
  `tools/validation/fit_record.py` is absent.
  - **A1.** `run_report` refuses with a `PermissionError`, before it reads or fits anything, when
    the submission is not authorized. It checks against the first-fit log committed in its own
    root, at the runner's clock. Refused cases:
    - no committed ledger;
    - logged in the working copy only;
    - an agent runner;
    - a submission at the freeze instant;
    - a future time;
    - another release.

    The scan requires an output only for a submission in the committed (`HEAD`) log. The commit
    that logs a submission therefore passes, and the next commit needs that submission's
    output. An end-to-end test logs, commits, runs and reruns.

    To test the runner's own check, each synthetic root that is fitted now holds a committed
    synthetic ledger with its logged submissions (`Synthetic.logged`). The runner's clock is
    fixed just after the synthetic submission time.
  - **A2.** The fit-values record declares every cell of the frozen roster on both tracks: an
    estimate and a discrepancy, each as a value or as the cell's pending reason. The roster is
    the condition set of the hash-verified couplings, so the scan reads the couplings through
    the preregistration copy. The record is refused for:
    - an invented condition;
    - any undeclared quantity;
    - both or neither of a value and a reason;
    - an unknown reason;
    - a discrepancy value without an estimate value;
    - an independent estimate declared undocumented;
    - a reproduction track that is only partly pending.
  - **A3.** The scan prints no unexpected file name, even one made only of safe characters, in
    the tier's problems or on the command's output.
  - **A4.** A rank-pending cell, on either track, is declared `rank-unverified` and passes the
    scan.
  - **A5.**
    - An annex entry holds the plan's six fields (procedure 6): frame and convention, geometry,
      vibrational corrections, sample context, numerical comparison, and cause. Each is a
      non-empty text, not all the same, and no two cells share all six.
    - Each receipt links its own Markdown heading. That heading appears once in the public file
      and has a body.
  - **A6.** The record carries each fit's provenance: the versions, the method and each
    condition's fit provenance per track. Each record is also one run of a chain: its run
    number, the SHA-256 of the record it replaced, and the SHA-256 of that run's local report,
    kept as `reports/<dataset>.<run>.md`. The scan refuses a chain where a run's output or
    report was deleted, edited or renumbered.

  Existing tests were amended to the new record format (`_record`, `_reproduced`, the workflow
  tests), to the new annex format (every test that uses `_evidence`), and to the A1 timing (two
  staged-check tests). These now xfail on the round 84 marker.
  No case that the gate rejected before is removed.

- **2026-11-23, round 84 fixes (A1–A6).** The new module `tools/validation/fit_record.py` holds the
  fit-values record's format and checks. Both the writer (`verification.py`) and the scan use it.
  - **A1.** `run_report` checks the submission itself, against the first-fit log committed in its
    root, at the runner's clock (`authorization`). It raises `Unauthorized` (a `PermissionError`)
    before reading or fitting anything. The command now relies on that check. The scan requires
    an output only for each submission in the committed (`HEAD`) log, and still accepts outputs
    bound to a staged submission.
  - **A2, A4.** The record declares every roster cell of both tracks: its estimate and its
    discrepancy, each a value or the cell's pending reason. The roster is the condition set of
    the couplings file, read only when its SHA-256 matches the preregistration copy. A
    rank-pending cell is declared `rank-unverified`, and a pending authors' analysis
    `inputs-undocumented` throughout.
  - **A3.** A file name the scan does not expect is shown as `(a file with an unexpected name)`,
    whatever its characters.
  - **A5.**
    - The annex entry holds the plan's six fields. Each is a non-empty text, not all one text,
      and not another cell's.
    - Each receipt links a Markdown heading that the public file holds once, with a body, and
      that no other receipt links.
    - These checks are structural: the owner's attestation remains the check of substance.
  - **A6.** The record carries the versions, the flags, the method and each condition's fit
    provenance on both tracks. A rerun keeps the record it replaces, unchanged, under
    `retained/`. Each record names:
    - its run number;
    - the SHA-256 of the record it replaced;
    - the SHA-256 of its run's local report, kept as `reports/<dataset>.<run>.md` and never
      overwritten.

    The scan checks the whole chain: numbering, run numbers, predecessor hashes, and each
    report's presence and hash.

  Gate corrections after the gate commit:
  - Four tests built their submission or root without the round 84 setup. Three fitted an
    unlogged submission, and they now use `Synthetic.logged`. One built a root without the
    synthetic roster, and it now uses `_root`.
  - Mutation testing caught 25 of 28 mutants. The three survivors were each masked by another
    check, so three cases were added, one for each check on its own:
    - an invented condition in the declarations only;
    - an unknown reason on an independent discrepancy;
    - couplings changed after the freeze.

    All 28 mutants are then caught.

- **2026-11-23, round 85 (first attempt): no report.** The scoped Sol review of `9ca2803` stopped
  partway: the provider's safety filter flagged the run. It delivered no verdict, so the attempt
  does not count as the authorized round. Its last message named two cases the scan accepted,
  and both were confirmed by reading the code:
  - **A false pending declaration.** A record could declare a real discrepancy as `no-target`.
    That discrepancy then dropped out of the fit tier.
  - **A rollback.** An earlier chain, restored whole, checked out, because nothing tracked in
    git recorded how many runs there had been.

  The orphaned test run was stopped and the reviewer's worktree removed.
  - **Owner decision (2026-11-24T23:15Z, in chat): "Fix both, then rerun 85".** Tests first,
    then fixes for both cases. Round 85 is then rerun as the same scoped review, with a reworded
    brief, and still counts as round 85.

- **2026-11-24, round 85 gates frozen (the two cases).** These tests xfail while
  `fit_record` has no `pending_targets`.
  - **The false pending declaration.** The rules:
    - A cell's discrepancy is pending only for its estimate's own reason or, beside an estimate
      value, for `no-target`.
    - A rank-pending condition is pending for every component.
    - On each track, the `no-target` cells are either every estimated cell (all targets
      withheld: the spot-check is unsigned, P-2) or exactly the estimated cells whose target
      the hash-verified targets file marks pending. Both tracks make the same choice.
  - **The rollback.** A results receipt in §6 now records each dataset's number of fit outputs:
    `fit tier: results (files: benzene-taggar2006 <n>, odcb-chandrakumar1993 <n>)`. The scan
    command prints it (`receipt_status`). The scan then refuses fewer outputs for a dataset
    than the latest receipt recorded. No results row existed before, so no recorded row
    changes.
  - **Amendments.** The synthetic records `_record` and `_reproduced` now give every
    discrepancy, as a signed run with every target present does. The receipt row pattern
    accepts the new results form.

  An o-DCB workflow test covers a pending S_zz target, whose anisotropy waits with its
  discrepancy (`s_zz-target-pending`), and a pending anisotropy target, signed and unsigned. No
  case that the gate rejected before is removed.

- **2026-11-24, round 85 fixes (the two cases).**
  - **False pending declarations.** `fit_record.consistency` checks the pending reasons against
    each other. `fit_record.pending_targets` reads the targets file's pending cells: the file is
    verified against its frozen SHA-256 first, and only its keys and `status` column are read.
    When those cells cannot be read, the record's own problem names it.
  - **Rollback.** `restricted_scan.receipt_status` gives the results status with each dataset's
    number of fit outputs, and the scan command prints it as `receipt: …`. The scan then refuses
    fewer outputs for a dataset than any results receipt in the judged ledger recorded.

  Gate corrections after the gate commit:
  - `_repo` writes stand-ins for the restricted files over two synthetic inputs, so it now binds
    the preregistration copy to those stand-ins again. Four staged-check tests needed that once
    the targets file's hash was read.
  - Mutation testing caught 9 of 11 round 85 mutants. The two survivors (the targets hash not
    checked; unreadable pending cells accepted) were both masked by one test, which replaced the
    targets file with unparseable text. The test now appends a blank line, which keeps the
    parsed content and changes the hash.
  - Rerunning 12 round 84 scan mutants showed three now masked by the round 85 rules: an
    unknown reason, an estimate reason the track cannot have, and an authors' track pending
    only in part. One case was added for each, refused by its own check alone.

  All 11 round 85 mutants and the 12 rerun round 84 mutants are then caught.

- **2026-11-24, round 85 (scoped Sol round, rerun on `a435803`): NOT READY (6 A, 2 B).** Record:
  `docs/validation/round85-v1.5b-review.md`. A1 and A4 are resolved. Still open: A2, A3, A5, A6,
  the false pending declaration and the rollback. Under the review process the owner decides how
  to proceed before any merge. Until then PR #28 is not merged, and no fit is authorized: §10 has
  no `freeze approved` row.
  - **Owner decision (2026-11-25T00:40Z, in chat): "Fix all six, one more round".** Tests
    first, then the six fixes per the dispositions. Then one more scoped Sol round (round 86),
    another owner-authorized exception to the cap. PR #28 merges only if round 86 is READY.

- **2026-11-25, round 86 gates frozen (round 85's six findings).** These tests xfail while
  `fit_record` has no `SIGNED_LINE`.
  1. **Staged preregistration.** The staged check reads the roster through the staged
     preregistration, so a working-copy-only hash change is found. Change from the
     disposition: a record's revision is **not** required to equal the current
     preregistration's hash. A run kept from before a later protocol amendment must stay a
     valid record of that revision.
  2. **Retained names.** A retained number outside the sequence is printed nowhere: not by the
     tier, the chain check, the staged check or the command.
  3. **Review evidence.** A public or annex path spelled with `./` is refused, so one file has
     one spelling. A body made only of HTML comments is not a body.
  4. **Kept outputs.** The local report cannot be written over a kept report, a retained output
     or a fit-values file, in any letter case.
  5. **Signed state.** A record declares `spot_check_signed`, which must match its bound
     report's "Spot-check signed" line. A signed run cannot declare every discrepancy
     `no-target`.
  6. **Rollback floor.** The floor also comes from the committed ledger and the last commit
     message. A staged ledger that drops a committed receipt row is refused.

  Amendments:
  - The synthetic record declares `spot_check_signed`, and its report states it.
  - `_repo` and the end-to-end test stage the preregistration copy.
  - The fit tier's round 84 marker also waits for the round 86 fix, because the record format
    changed.

  No case that the gate rejected before is removed.

- **2026-11-25, round 86 fixes (round 85's six findings).**
  1. **Staged preregistration.** The staged check and the scan command read the preregistration
     from git's index. `fit_record.roster` and `pending_targets` take that text.
  2. **Retained names.** A retained number above the dataset's count of retained files is shown
     as `(a file with an unexpected name)`, in the tier's problems and in the chain's. The gap
     message names no number.
  3. **Review evidence.** `evidence._file` refuses a path whose canonical spelling differs.
     `_section_has_body` removes HTML comments before looking for a body.
  4. **Kept outputs.** `verification.check_out`, used by `write_local` and the command, refuses
     a destination under `datasets-local/verification/reports/` or `retained/`, or a fit-values
     file, compared case-folded.
  5. **Signed state.** The record declares `spot_check_signed`. The chain check compares it with
     the bound report's one "Spot-check signed" line. A signed run must declare no-target for
     exactly the targets file's pending cells; an unsigned run must withhold every target. These
     rules replace round 85's "withheld or exact, both tracks alike" rule. The declaration makes
     them stricter, and that rule's two mutants became equivalent, so the rule was removed.
  6. **Rollback floor.** The staged checks are shared by `check_staged` and the command. They
     refuse a staged ledger that drops or changes a committed §6 receipt row, and they take the
     receipt floor from the committed ledger and the last commit message too.

  Mutation testing caught 11 of 15 round 86 mutants, and a fifth mutant needed more context to
  apply. The survivors were each masked by another check, so one case was added for each:
  - a malformed retained file at an out-of-sequence name;
  - an unsigned run with every discrepancy given;
  - a dropped committed receipt row with no rollback;
  - a direct check of a non-boolean signed state.

  All 16 mutants are then caught, including one added for the signed rule's pending cells. The
  11 round 85 mutants were rerun: 9 are caught, and the remaining 2 belonged to the rule that
  was removed.

- **2026-11-25, round 86 (scoped Sol round on `eda54e8`): NOT READY (6 A, 0 B).** Record:
  `docs/validation/round86-v1.5b-review.md`. Round 85's findings 4 and 5 are resolved; 1, 2, 3
  and 6 remain open in narrower forms. There is also a regression: a signed run kept from
  before a target amendment is judged by the amended pending targets. Under the review process
  the owner decides how to proceed before any merge. Until then PR #28 is not merged, and no fit
  is authorized: §10 has no `freeze approved` row.
  - **Owner decision (2026-11-25T02:45Z, in chat): "Fix all, merge on CI".** Tests first, then
    fixes for all six round 86 findings, with a mutation check. PR #28 then merges once CI is
    green, with no further Sol round. Round 86's findings are therefore fixed but **not
    re-reviewed**. The V1.5e exit audit re-reviews these owner-local scan and review checks
    before any `freeze approved` row may be logged.

- **2026-11-25, round 87 gates frozen (round 86's six findings).** These tests xfail while
  `fit_record` has no `protocol_sha256`.
  1. **Staged preregistration.** One that is not a JSON object (`null`, a list, a string) reads
     no roster. The scan never falls back to the working copy's.
  2. **Non-file outputs.** A directory or a link under the verification folders is a problem with
     no name or number, and no exception, in both the staged check and the command.
  3. **Public paths.** A path that names the same public file in another letter case cannot
     share a heading with it. A path into `DATASETS-LOCAL/` is local.
  4. **Hidden bodies.** A multiline HTML comment that hides a heading line is not a body.
  5. **Target amendments.** A run states the targets file it was judged with (`targets_sha256`)
     and the cells that were pending in it (`pending_targets`).
     - At the current file, the cells are read and checked against it.
     - At an earlier file, the run's protocol revision must be a committed revision of the
       preregistration whose targets hash it names; the run's own list is then used.
     - A hash named by no revision is refused.
  6. **Receipts in commit messages.** The receipt in the last commit message (`tree <hash>`) must
     be carried into §6 by the next commit. A receipt wrapped across lines still sets the floor.

  Amendments:
  - The synthetic record gains the two fields. `_fit_file` fills the targets hash from the
    checkout's preregistration.
  - The o-DCB pending test declares its pending cells.
  - The fit tier's round 84 marker also waits for round 87.

  No case that the gate rejected before is removed.

- **2026-11-25, round 87 fixes (round 86's six findings).** Fixed, not re-reviewed by Sol (owner
  decision above). The V1.5e exit audit re-reviews these checks.
  1. **Staged preregistration.** One that is not a JSON object is treated as unreadable.
  2. **Non-file outputs.** These are listed as `(a file with an unexpected name): not a regular
     file`. They are neither read nor hashed, and they are left out of the sequence count.
  3. **Public paths.**
     - The receipts' duplicate check compares the public file itself (device and inode), not
       its spelling.
     - `datasets-local` is recognised in any letter case.
  4. **Hidden bodies.** The heading checks read the rendered text. `evidence._rendered` removes
     HTML comments, and an unclosed comment runs to the end of the file. `_section_has_body`
     reads those rendered lines; its own comment removal became redundant and was dropped.
  5. **Target amendments.**
     - Each report and record names its targets file (`targets_sha256`) and pending cells
       (`pending_targets`).
     - At the current file, the scan reads the pending cells and checks the declared ones
       against them.
     - At an earlier file, the record's revision and that file's hash must match a committed
       revision of the preregistration, found by its protocol hash
       (`fit_record.protocol_sha256`). The declared cells are then used, and they must be
       roster cells.
     - **Documented limit:** an earlier targets file is local and is not kept, so that run's
       pending cells rest on its own record, which is bound by its report's hash. They cannot
       be re-read from the file.
  6. **Receipts in commit messages.**
     - The staged checks refuse a ledger that does not carry the last commit message's receipt
       (`tree <hash>`) into §6.
     - Receipts are matched across line breaks.
     - The real repository's scan first enforced this rule on these fixes, and passes once the
       `da89862` row is appended.

  Gate corrections after the gate commit:
  - `_amended_repo` creates the ledger's folder and returns the record as written, at revision
    A.
  - The wrapped-receipt test's message now carries the receipt's `passed, not skipped;`
    prefix.

  Added cases:
  - an unclosed comment as a body;
  - an earlier revision's pending cell outside the roster, for a mutant that the current-file
    comparison masked.

  Mutation results:
  - Round 87: 12 of 12 mutants caught.
  - Round 85 rerun: 8 caught. Its two retired mutants belong to the rule removed in round 86.
  - Round 86 rerun: 15 caught. One retired mutant belonged to the redundant comment removal.

- **2026-11-25, Windows CI.** The Windows test job had failed on every commit of this PR since
  `b413038`; it had been overlooked until now. CI on `main` is green, so this PR introduced
  every failure. Three causes, all now fixed:
  1. **Local writes.** `verification._write_local_text` wrote text mode, which writes `\r\n`
     on Windows. A kept report's hash, taken of its text, then never matched its file. It now
     writes LF on every platform, and so does the fit tier's test helper.
  2. **Path separators.** Two tests compared the runner's POSIX paths with `str(Path)`. They now
     use `as_posix()`.
  3. **jump4 generator.** It wrote platform line endings, while its committed output is LF. It
     now writes LF.

- **2026-11-25, V1.5c gates frozen** (plan, V1.5c row). `tests/test_v15c_release.py`, written
  before the guide and the candidate. A gate the candidate does not meet yet is a strict xfail,
  and the implementation commit removes each marker. The gates cover:
  - **versions:** both packages, both `__version__` values and `uv.lock` name `0.2.0b1`;
    `dipolar --version` names both packages and the contract;
  - **release notes:** the version, both wheels, the contract, D-1, the fixed-geometry
    workflow, each report page's verification field as the page prints it, the holdout status,
    the credits, and links pinned to `v0.2.0b1`;
  - **the historical beta guide:** `docs/beta/testers.md` keeps every repository link pinned to
    `v0.1.0b1`, and the 0.1.0b1 release notes keep their tagged bytes (decision 7A);
  - **the benzene guide** (`docs/phase2/reproduce-benzene.md`):
    - the SI hash, byte size and links, and the stop on a mismatch (decision 10);
    - the frozen geometry, ring positions, D6h and its axes;
    - the copy probe, the 15-condition roster from the corpus's labels, and the orbit mapping;
    - an invented token example, with no corpus coupling quoted;
    - the precision rule (§8), the release and its exact `dipolar --version` line;
    - a `run.get` snippet that saves the run and reads `Szz`;
    - eligibility (decision 8), the order of step 4, and what stays on the participant's
      computer (decision 9);
  - **the worksheet:** blank, every closed record field of `verification.check_participant`, and
    no personal field;
  - **the workflows:**
    - the release checks are kept, and the archive check covers every export-ignored path;
    - the installed version is checked literally;
    - `tools/package/check_wheels.py` checks every wheel's manifest;
    - a synthetic D6h rehearsal (`tools/package/rehearse_d6h.py`) runs on the installed wheels
      with `-I` from outside the checkout, in the release workflow and the CI packaged job;
  - **exclusion:** the `git archive` of `HEAD` has no third-party or local data.

- **2026-11-25, V1.5c implementation.** Every `_v15c` marker is removed, and all 37 gates pass.
  - **Release trigger.** `release.yml` now triggers only on the three package-shaped tag filters.
    `tests/test_v15_gates.py::test_the_release_workflow_uses_exactly_the_approved_trigger` passes,
    and no longer xfails.
  - **Gate correction.** The worksheet gate accepted a record key that was only mentioned in the
    worksheet's text. Each closed key (except `conditions` and `counts`, which are its two
    tables) must now be a table row of its own.
  - **Mutation check.** 28 mutants of the guide, the worksheet, the release notes, the testers'
    guide, both workflows, `build.sh`, both package scripts and a module version were applied
    one at a time. The V1.5c gates caught every one.
  - **Local rehearsal** (macOS, from `tools/package/build.sh`). Both wheels report no excluded
    data (40 and 16 entries).
    - SHA-256 of `dipolar_app-0.2.0b1-py3-none-any.whl`:
      `95402564bbaf7db570da424d1075fe88b679fda878ccfb857c8bb50c00781187`.
    - SHA-256 of `dipolar_core-0.2.0b1-py3-none-any.whl`:
      `f84a937494014771acb0ef84f87541548b15649662c4a78fa18222b349d75fd0`.
    - In a fresh virtual environment, run from a directory outside the checkout:
      - `dipolar --version` printed `dipolar 0.2.0b1 (dipolar-core 0.2.0b1, contract 0.12.0)`,
        and the workflow's literal version check passed;
      - `rehearse_d6h.py` recovered the synthetic S_zz within 1e-8 (off by 4.4e-11), through
        `dipolar serve` and the guide's own `run.get` snippet;
      - `smoke.py` passed.

    These are local wheels. The draft's own assets are checked after the tag is pushed.

- **2026-11-25, Windows CI on `f89f13e`.** The rehearsal test failed on Windows only. The
  rehearsal rewrites the guide snippet's two path lines with `re.subn`, and the replacement
  was a template string. Its backslashes were read as escapes, so a Windows path in the
  `json.dumps` literal lost its doubled backslashes, and the snippet no longer compiled. The
  guide itself was right. A platform-independent regression test came first
  (`test_the_rehearsal_keeps_a_windows_path_in_the_guides_snippet`, failing on macOS before the
  fix). The replacement is now a function. The release workflow runs on Linux, where the paths
  have no backslashes.

- **2026-11-25, round 88** ([round88-v1.5c-review.md](../../validation/round88-v1.5c-review.md)).
  GPT-6.2-Sol reviewed `f89f13e`: **NOT READY** (8 A, 1 B).
  - **Owner's decision** (2026-11-25T18:18Z): "Fix all, then round 89". The fixes come with gates
    frozen first, then one more scoped Sol review: the second and last the plan allows for V1.5c.
  - **Gates.** The round 88 gates are in `tests/test_v15c_release.py`. Seven are strict xfails
    (`_r88`) until the fixes: A2 (two), A3 (three), A4 and B1. The rest pass on the candidate and
    are stronger checks. They are:
    - A6: the original `v*` trigger now fails B10 (`tests/test_v15_gates.py`) instead of
      xfailing;
    - A7: a hash mismatch only stops; each proton sits on its own carbon; the pair classes are the
      corpus's; Step 4 states the frozen criterion; nothing private is to be shared; the owner's
      `numerical_match` column; and nothing personal in the worksheet's prose;
    - A8: the release-checking steps of both workflows, compared with their frozen text and
      order; the build ending with the wheel check; and the wheel-check command's exit status.
  - **Mutation check.** The 14 escaped mutations of A6–A8 were applied one at a time, and every
    one fails a gate now.
  - **A1** was fixed in `26e8365`, before the report arrived.
  - **A5** is recorded: gate corrections land in a gate commit before the fixes, as here.

- **2026-11-25, round 88 fixes.** Every `_r88` marker is removed, and all 57 V1.5c gates pass.
  - **A2.** The guide gains "Before you fit": no fit until the first-fit log has `freeze
    approved` and the attempt's own `submission` row. The allowance is now stated as the absolute
    per-condition change in the reference S_zz, computed with identical couplings, mapping and
    settings, added to 1e-8.
  - **A3.** The snippet saves the run named by `RUN_ID`, copied from the Fit tab's list of runs,
    and refuses a stale run. The rehearsal fits, saves that run, replaces the couplings, and shows
    the snippet refusing the now-stale run.
  - **A4.** The worksheet ends with "The owner's record", which lists exactly the record's
    fields. Conditions are keyed `<run>/<sample>`, each holding only `numerical_match`. The
    worksheet records both count sets: the participant's (`counts`) and the published ones.
  - **B1.** The notes scope the status to V1.5's comparisons, run by the owner independently of
    the release, and point to Phase 1's validation.
  - **Gate correction.** The A4 gate read the record table's header cell ("Key") as a field. It
    now reads only backticked keys. No other gate changed after `bb77185`.
  - **Mutation check.**
    - Against the fixes: 13 mutants, all caught (the hold, the allowance, the run ID, the stale
      refusal, the rehearsal's run-ID line, the record rows, the notes).
    - The round 88 and V1.5c mutation sets were rerun. All are caught but one, which is retired:
      renaming `geometry_computed` in the Geometry table. The key now also appears in the
      owner's-record table, which is the record's field and is covered by the A4 gate.
  - **Rehearsal.** The installed wheels were rebuilt, byte-identical to the SHA-256 values
    above. From outside the checkout they recovered S_zz (off by 4.4e-11) and refused the stale
    run.

- **2026-11-25, round 89** ([round89-v1.5c-review.md](../../validation/round89-v1.5c-review.md)),
  the second and last review under the cap. GPT-6.2-Sol reviewed `7d94171`: **NOT READY**
  (1 A, 1 B). All nine round 88 findings are resolved.
  - **The findings.**
    - A1: a run made stale between the snippet's `run.list` and its `run.get` was saved.
    - B1: the notes' Phase 1 cross-reference pointed to the wrong section.
  - **Owner's decision** (2026-11-25T22:57Z): "Fix both, merge on CI". The fixes come with gates
    frozen first, the full suites are rerun locally, and the merge follows once all six CI jobs
    pass. The round 89 fixes are not re-reviewed, so the V1.5e exit audit re-checks them, with the
    owner-local checks already owed (round 87).
  - **Gates** (`_r89`, strict xfails):
    - the snippet checks the `run.stale` returned by `run.get`, before it writes the file;
    - the rehearsal replaces the couplings between the snippet's two calls, and requires a
      refusal;
    - the notes link the 0.1.0b1 notes for Phase 1.

- **2026-11-25, round 89 fixes** (fixed, not re-reviewed). Every `_r89` marker is removed, and all
  60 V1.5c gates pass.
  - **A1.** The snippet checks the `run.stale` that `run.get` returns with the result, and only
    then writes the file. The rehearsal inserts a second connection between the snippet's
    `run.list` and its `run.get`, which replaces the couplings, and requires a refusal with no
    file written.
  - **B1.** The notes link the 0.1.0b1 release notes for Phase 1's validation.
  - **Mutation check.**
    - Against the fixes: 5 mutants, all caught (the check removed or disabled, the rehearsal's
      inserted change removed, the notes' link broken).
    - The earlier sets were rerun. Two mutants now pass, and are retired:
      - renaming `geometry_computed` in the Geometry table (round 88's fixes);
      - removing the snippet's `run.list` stale check. The `run.get` check, read with the
        result, refuses the same run, and the round 89 gates require that check.

- **2026-11-26, the `v0.2.0b1` draft** (decision 6A). PR #29 was merged as `a0f8c08` after all six
  CI jobs passed on `b0e3c1e`, on the owner's decision ("Fix both, merge on CI").
  - **Tag and workflow.** On the owner's instruction ("push the v0.2.0b1 tag"), the annotated
    tag `v0.2.0b1` points to `a0f8c081e1afbd669747600f2ea192da77232a7b`, pushed as
    `refs/tags/v0.2.0b1`. The release workflow ran as
    [run 45845735303](https://github.com/GinoLlerena/dipolar-studio/actions/runs/45845735303)
    on that commit, and every step passed:
    - the tag is both packages' version, and the release notes exist;
    - no release existed for the tag;
    - the source archive leaves out third-party data;
    - the build, with the licence shipped, the page bundled and no excluded data (40 and 16
      entries);
    - the user's path (`smoke.py`): the version line, the guide's Python example, the bundled
      page and its 2 assets, and a fit through `dipolar serve` (φ = 36.985°);
    - the literal installed version, `dipolar 0.2.0b1 (dipolar-core 0.2.0b1, contract 0.12.0)`;
    - the synthetic D6h rehearsal from outside the checkout: S_zz recovered within 1e-8 (off by
      4.4e-11), and the snippet refusing a run made stale during the save and a stale run;
    - the draft.
  - **The draft.** "Dipolar Studio 0.2.0b1" is a draft and a prerelease, with two assets.
    - `dipolar_app-0.2.0b1-py3-none-any.whl`: 263,826 bytes, SHA-256
      `95402564bbaf7db570da424d1075fe88b679fda878ccfb857c8bb50c00781187`.
    - `dipolar_core-0.2.0b1-py3-none-any.whl`: 55,072 bytes, SHA-256
      `f84a937494014771acb0ef84f87541548b15649662c4a78fa18222b349d75fd0`.

    Both equal the local build's (round 88 fixes, above).
  - **Owner-side check of the draft's own assets** (macOS):
    - downloaded with `gh release download`, with the SHA-256 values above;
    - `check_wheels.py`: no excluded data;
    - installed into a fresh virtual environment;
    - from a directory outside the checkout: the exact `dipolar --version` line, `rehearse_d6h.py`
      (the same five `ok` lines as the workflow), and `smoke.py` (φ = 36.985°).
  - **Next.** The owner publishes the draft. A later change that affects installation or
    reproduction needs `0.2.0b2` and a rerun (decision 6).

- **2026-11-26, round 90: the pre-freeze re-review**
  ([round90-v1.5d-prefreeze.md](../../validation/round90-v1.5d-prefreeze.md)). The owner chose
  "Re-review now" before any `freeze approved` row. The re-review covers the round 87 fixes and
  the round 89 fixes.
  - **No verdict.** The provider's safety filter flagged both GPT-6.2-Sol attempts, and neither
    delivered a report.
  - **One finding confirmed** by the second attempt and from the code. A row carrying the last
    commit's receipt into §6 was matched by its tree alone, so lower counts, no counts or another
    time passed (the results floor of round 86's finding 6).
  - **One class B lead,** confirmed from the code: the guide's snippet wrote the file before it
    checked the run.
  - **Owner's decision** (recorded 2026-11-26T17:51Z, given just before): "Fix both, Claude
    review". The fixes come with gates first. Then a fresh, independent Claude reviewer does the
    full pre-freeze re-review, and the owner decides on the freeze after it.
  - **Gates** (`_r90`, strict xfails):
    - `tests/test_v15_fit_tier.py::test_r90_a_carried_receipt_keeps_its_time_and_status` (lower
      counts, no counts, another time);
    - `tests/test_v15c_release.py::test_r90_the_snippet_checks_the_run_before_it_writes_the_file`.

    Run with `--runxfail`, each fails on its own assertion.
  - **The ledger** gets the owed `fdebbf6` receipt row.

- **2026-11-26, round 90 fixes.** Both `_r90` markers are removed, and the gates pass.
  - **(a)** The last commit's receipt is carried into §6 only by a row with its tree, its time
    and its whole status. The status includes a results receipt's per-dataset counts. The
    tree-only match stays only for a message whose receipt has no time and status.
  - **(b)** The guide's snippet checks that S_zz is estimated with a verified rank before it
    writes the file.
  - **Mutation check.** 5 mutants, all caught: the time match loosened, the status match
    loosened, the full match bypassed, the carry check removed, and the write moved back before
    the check.

- **2026-11-26, round 91: the pre-freeze review by Claude**
  ([round91-v1.5d-prefreeze.md](../../validation/round91-v1.5d-prefreeze.md)). A fresh, independent
  Claude Opus reviewed `9283329`: **NOT READY** (3 A, 5 B).
  - **Round 86's findings.** Findings 1, 3 and 5 are resolved, and finding 4 is resolved for
    HTML comments. Findings 2 and 6 are partly open.
  - **The class A findings.**
    - A1: after a merge commit, the merged branch's receipt neither sets the floor nor has to be
      carried.
    - A2: a results receipt not in the frozen form falls back to a tree-only carry, or needs no
      carry.
    - A3: an unreadable file's name leaks through an exception.
  - **The class B findings.**
    - B1: a huge integer crashes the tier.
    - B2: an output bound to an agent's submission is accepted.
    - B3: the documented known limit is wider than stated.
    - B4: a receipt body can be text that does not render.
    - B5: the round 90 (b) gate is text-only.
  - **Owner's decision** (recorded 2026-11-26T18:47Z, given just before): "Fix all, scoped
    Claude round 92". The fixes come with gates first. Then a fresh, scoped Claude review, and
    the owner decides on the freeze after it.
  - **Gates.** Strict xfails, each failing on its intended defect under `--runxfail`:
    - A1 (merged floor, merged carry), A2 (four phrasings, and an earlier commit's receipt), A3
      (an unreadable retained file, an unreadable report), B1 and B2 (three cases), in
      `tests/test_v15_fit_tier.py`;
    - B4 (four bodies), in `tests/test_v15_verification.py`, with a control.

    B5's gate is behavioural: it runs the snippet against a stand-in client, in
    `tests/test_v15c_release.py`, with a control. It passes on the round 90 fix, and catches both
    mutants that round 91 found escaping (the rank dropped, and a print in place of the raise).
    B3 is documented with the fixes.
  - **The ledger** gets the owed `9283329` receipt row.

- **2026-11-26, round 91 fixes.** Every `_r91` marker is removed, and the six test files pass.
  - **A1, A2: the floor.** The floor is the largest results receipt of every commit message
    reachable from `HEAD` (merges and any phrasing included), as well as the committed and
    staged ledgers. Outputs never decrease legitimately.
  - **A1, A2: the carry rule.** It applies to `HEAD`'s receipt, and to each parent's when `HEAD`
    is a merge: the row the next commit after a pull request owes is now required. A receipt
    not in the Decision 11B form (tree, time, and `passed, not skipped` with its fit tier) is
    refused, so there is no tree-only fallback.
  - **A3.** Every read in the fit tier and the chain (a retained record's hash, a report's hash
    and signed line, the couplings and targets files) gives a value-free problem on `OSError`.
  - **B1.** An integer beyond the float range is not a value (`fit_record.finite`).
  - **B2.** Only a submission by the owner or a participant, strictly after `freeze approved`,
    binds an output. Any other submission is a problem.
  - **B3, the known limit, as amended.** Only retained records are bound by a hash. The latest
    record of each dataset, including its `pending_targets` and values, is bound by none until
    the next run retains it. Editing it is not detected by the fit tier. The owner's receipt,
    and the next run's `previous_sha256`, are the record of it. Binding the latest record (for
    example, its SHA-256 in the results receipt) is left to the V1.5e audit.
  - **B4.** A body is text that renders, before the heading's first subheading of any level.
    Hidden elements, link-reference definitions, invisible characters and bare tags are not a
    body.
  - **B5.** The behavioural gate is in `tests/test_v15c_release.py` (round 91 gates).
  - **Gate correction.** `_receipt_repo`'s message-only case committed a short-form receipt and
    required the scan to pass. It now expects exactly the form refusal (A2).
  - **Added for a masked mutant.** `test_r91_an_unauthorized_submission_binds_no_output`.
  - **Mutation check.** 12 mutants, all caught: the floor from the last message only, the
    merge parents ignored, the form refusal removed, each `OSError` guard narrowed, the overflow
    guard narrowed, the authorized filter removed, the B2 problem removed, each of the three
    non-rendering removals dropped, and the subheading stop limited by level.

- **2026-11-26, round 92: the scoped pre-freeze review by Claude**
  ([round92-v1.5d-prefreeze.md](../../validation/round92-v1.5d-prefreeze.md)). A fresh, independent
  Claude Opus reviewed `95ffcb9`: **NOT READY** (1 A, 7 B).
  - **Round 91's findings.**
    - Resolved: A1 (the reviewer's replay of the merge carry rule over the real history demands
      exactly the rows the ledger has), A2, B1, B2 (as scoped) and B5.
    - Resolved for the reported cases: B4.
    - Documented and acceptable: B3.
    - Partly open: A3.
  - **The class A finding.** A1: a `stat` on a path that cannot be searched raises, with a name.
  - **The class B findings.**
    - B1: quoted receipt text sets a false floor.
    - B2: only a message's first receipt is carried.
    - B3: the tier does not apply `freeze_ok`.
    - B4: the case-by-case detection of non-rendering text.
    - B5: deep nesting crashes the tier.
    - B6: six reverts pass every test.
    - B7: one known-limit sentence overstates.
  - **Owner's decision** (recorded 2026-11-26T20:32Z, given shortly before): "Fix all, then you
    decide". The fixes come with gates first and the full suites. Then the freeze decision goes
    to the owner, without another review round, so **the round 92 fixes are not re-reviewed**.
  - **Gates.**
    - Strict xfails (`_r92`, or per parameter): A1 (three stat cases), B1, B2, B3, B4 (twelve
      bodies that must not count, and a `class="not-hidden"` span that must), and B5.
    - B6 gets a test for each missed revert, which passes now: the status pattern, `_signed_line`,
      the couplings and targets reads, a submission at the freeze instant, and a bare tag.
  - **Gate corrections** (B1 changes what sets a floor).
    - The round 91 merge gate's receipt now names its commit's own tree.
    - The round 91 "earlier commit" gate now uses the commit's own receipt in the Decision 11B
      form. A short form blocks the next commit (round 91, A2), so it cannot stay in the history.
  - **The ledger** gets the owed `95ffcb9` receipt row.

- **2026-11-26, round 92 fixes** (fixed, not re-reviewed, on the owner's decision). Every round 92
  marker is removed.
  - **A1.** Every `stat` in the fit tier, the chain, the couplings and targets reads, and
    `evidence._file` gives a value-free problem on `OSError`, including a folder that cannot be
    searched.
  - **B1.** Only a commit's own receipt sets the history floor: in the Decision 11B form, and
    naming that commit's tree. The ledger's rows still set it too. **Rule:** a commit message
    carries only its own scan receipt, and never quotes another commit's.
  - **B2.** Every receipt of a carried message must be carried. Only text that starts a receipt
    (`Scan receipt:`, or `Scan receipt (Decision 11B):`) or holds a results status counts as one,
    so prose about receipts does not.
  - **B3.** The fit tier applies the runner's `freeze_ok(chronology(...))`. When it fails, no
    submission binds an output.
  - **B4.** A body is a line with a visible word, meaning two letters in a row. Before the
    check, entities are decoded and blank fillers removed. Tags, link targets, hidden elements
    (the `hidden` attribute itself, `display:none`, unclosed ones included), link-reference
    definitions and invisible characters are stripped.
    - A class name containing "hidden" is not hidden.
    - A body made only of an autolink, a footnote or `[Note]: …` still fails closed. That is
      acceptable: a review entry is prose, and the owner attests to its substance (round 85,
      B).
  - **B5.** Deep nesting (`RecursionError`) in a fit output, a staged preregistration, a
    committed revision or a review record gives a value-free problem.
  - **B6.** Each of the six reverts has its test (round 92 gates).
  - **B7, the known limit, worded exactly.** Only retained records are bound by a hash. The
    next run's `previous_sha256` fixes the latest record as it is at that moment, any edit
    included. A scan receipt records only counts. Binding the latest record is left to the V1.5e
    audit.
  - **Tests added for masked mutants.**
    - The couplings stat guard alone.
    - Two blank fillers.
    - A public file whose `stat` fails.
    - Two combining joiners: they showed the planned format and combining filter to be redundant
      (such characters never form a word), so it was dropped.
  - **Mutation check.** 15 mutants, all caught. They cover each new `OSError` guard, the
    own-tree condition, the first-receipt-only carry, the `freeze_ok` check, the `RecursionError`
    guard, and each part of the visible-word rule.

- **2026-11-27, PR #31 merged** (`937a8ee`), on the owner's decision.
  - **Owner's decision** (recorded 2026-11-27T00:31Z, given shortly before): "Merge now". The
    round 92 fixes stay not re-reviewed; their re-review is owed at V1.5e.
  - **The ledger** gets the owed `2dc6d41` receipt row, the last receipt of the merged branch.
  - **Next:** the owner's `freeze approved` row in §10, in the owner's own commit. No
    experimental coupling is fitted before it.
  - **Windows CI on PR #32.** The rehearsal's steps all passed, but removing its temporary
    project failed: the `dipolar` console launcher exited before its child released
    `serve.lock`. The cleanup now retries for up to 30 s (`remove_when_released`). Three tests
    fail without the fix: the retry, the timeout, and its use in `main`. No check changed.

- **2026-11-27, the ledger fixtures before the freeze row.** With the owner's `freeze approved`
  row staged, 37 tests failed. Their fixtures copy the real ledger and add their own freeze
  (2026-11-24) and submissions after the attestation row, so each fixture held two freezes, out
  of order, which the checks rightly refuse.
  - **Fix.** The fixtures start from the real ledger with its first-fit log cut back to the four
    transcribed rows (`base_ledger` in `tests/test_v15_first_fit_log.py`). On the ledger as it
    stands, with no freeze row, that is the ledger unchanged, so every fixture is byte for byte
    what it was. No check changed.
  - **The real log's test** still requires the four transcribed rows and no submission. After
    them it allows only the owner's freeze row, and then requires that the runner's `freeze_ok`
    accepts the real chronology.
  - **Checked** both ways: 214 tests in the two files pass with the staged freeze row and
    without it.
  - **The ledger** gets the owed `01e6173` receipt row.

- **2026-11-27, freeze approved** by the owner.
  - **Owner's decision** (recorded 2026-11-27T22:35Z, given shortly before): "Yes, I approve: stage it".
    Claude stages the §10 row at that time. The owner then asked Claude to make the commit
    (recorded 2026-11-28T01:24Z, given shortly before: "Can you do it for me").
  - **Known before the freeze.** The round 92 fixes are not re-reviewed, and the latest fit
    record is bound by no hash until the next run retains it (round 92, B7). Both stay for the
    V1.5e audit.
  - **From now on.** Each comparison is logged as a `submission` row in §10, and committed,
    before it runs. Only the owner or a participant runs one; no agent fits experimental data.
  - **The ledger** gets the owed `7d29f8b` receipt row.

- **2026-11-28, PR #33 merged**, on the owner's decision.
  - **Owner's decision** (recorded 2026-11-28T19:59Z, given shortly before): "Merge now". The freeze is in
    effect on `main`.
  - **The ledger** gets the owed `0951e24` receipt row, the last receipt of the merged branch.
  - **Next:** the owner logs each comparison as a `submission` row in §10, and commits it,
    before running it locally.

- **2026-11-28, status of the §4 owner actions.** §4 is not edited; this entry gives where each
  action stands, at `main` `99c169d`.
  - **Done.**
    - The no-fit attestation: signed 2026-11-22T14:11Z (the entry above).
    - The `freeze approved` row: §10, 2026-11-27T22:35Z (PR #33).
  - **Open, the comparisons (V1.5d).**
    - Log each submission in §10, and commit it, before running it. None is logged yet.
    - The annex entry and review receipt of each disagreeing cell, passed with `--reviews`.
    - The method-evidence record of each dataset, if the library requests succeed.
    - Keep every file under `datasets-local/verification/`.
    - The P-1 rights check, before any cell identity is published.
  - **Open, other actions.**
    - Sign the receipts of the staged-index scans: none is signed yet.
    - Sign the benzene and ortho-dichlorobenzene spot-checks. The benzene one gates V1.5e.
    - Publish the `v0.1.0b1` draft (before the 8CB testers start) and the `v0.2.0b1` draft
      (the release of the outside benzene exercise). Both are drafts.
    - Recruit one benzene participant and two 8CB testers.
  - **The ledger** gets the owed `581fbb8` receipt row.

- **2026-11-29, the benzene submission** (§10), on the owner's decision.
  - **Owner's decision** (recorded 2026-11-29T19:57Z, given shortly before): "Benzene, owner, v0.2.0b1",
    then "proceed for me". Claude stages the §10 row at that time: dataset
    `benzene-taggar2006`, runner `owner`, release `v0.2.0b1`, protocol revision `263f268…`.
  - **The owner runs it** locally once this commit is on `main`. No agent runs it.
  - **Two tests of the real ledger's own state** said no submission exists. They now follow
    the log, and no gate changed.
    - `test_the_real_log_parses_and_holds_after_the_freeze`: after the transcribed rows, only
      the freeze, then submissions and the first access. The runner's `freeze_ok` accepts the
      chronology, and `authorize` accepts each real submission exactly as logged.
    - `test_the_real_ledgers_first_fit_record_follows_its_log`: the ledger cut back before the
      freeze logs no fit, and the real one logs a fit exactly when §10 holds a submission.
    - **Checked:** the first fails if the real submission names an agent, another protocol
      revision, or a time before the freeze.
  - **The ledger** gets the owed `e77d59c` receipt row.

- **2026-11-30, the owner's first benzene run** (the 2026-11-29T19:57Z submission).
  - **Run by the owner**, on the owner's machine, from `main` at `0ab004a`, with
    `verification.py` (through the owner's local helper script, kept outside the repository).
    No agent ran it. The owner pasted the shared output to Claude at 2026-11-30T15:25Z or shortly before.
  - **Shared output** (value-free): status `complete`, verification `pending`. Both tracks have
    15 roster cells, 0 compared and 15 pending, and are not fragile. Note: development data, no
    independent holdout. `spot_check_signed`: false.
  - **Why pending.** The benzene spot-check is not signed, so the targets count as absent
    (decision 3, A) and no cell is compared.
  - **The scan** now finds the run's fit record: results tier, benzene 1 file, ODCB 0, no
    problem. Later receipts may not report fewer files.
  - **Next (owner):** sign the benzene spot-check and record its line here. Then rerun under
    the same submission, which keeps this run's output under `retained/`.
  - **The ledger** gets the owed `dfd4370` receipt row.

- **2026-11-30, the benzene spot-check signed** by the owner.
  - **Owner's statement** (recorded 2026-11-30T15:39Z, given shortly before): "Spot-check receipt
    signed", then "receipt written". The receipt is
    `datasets-local/benzene-taggar2006-targets/spot-check-receipt.json`. Its fields are the
    dataset, the artifact P-2 names (`targets`) and that artifact's frozen SHA-256.
  - **Checked without opening the file's content in the record.** The runner's own
    `prereg.spot_check_signed` accepts it (printed only `True`). The §9 line records it for
    the page gate.
  - **This completes** the benzene half of the §4 spot-check action. The ortho-dichlorobenzene
    spot-check is still to sign.
  - **Next (owner):** rerun the benzene comparison under the same submission, with the receipt.
  - **A fixture leak, fixed.** The `8af7df4` row is the first real §6 receipt with a results
    count (benzene 1). Eleven fit-tier tests copy the real ledger into a checkout with no
    outputs, so that row raised their results floor and they failed. Their fixtures (`_base` in
    `tests/test_v15_fit_tier.py`) now drop the real results receipt rows, as they already cut
    back the real first-fit log. The only such row before this commit counted zero files and
    set no floor, so every fixture's floor is what it was. No check changed.
  - **The ledger** gets the owed `8af7df4` receipt row.

- **2026-11-30, PR #37 merged and a flaky browser test fixed.**
  - **PR #37 merged** on the owner's word ("Merge PR #37"), as merge commit `3d3de2b`, with all
    six checks green on `8e5f678`.
  - **The flake.** `web/e2e/coverage.spec.ts:15` (undo/redo) failed on Chromium on PRs #29, #31
    and #37: after Undo, Redo never reached the server (model `rigid`, not `jump4`). A rerun
    passed each time.
  - **The cause was in the page, not the test.** After an undo the page reads the history and
    the view again in parallel. When the history arrived first, Redo was enabled while the page
    still showed the old science revision. Redo was sent at that revision and the server refused
    it (`REVISION_CONFLICT`).
  - **The fix.** The title bar offers Undo or Redo only when the history it lists is of the
    revision the page shows (`historyMoves` in `web/src/feed.ts`, with a unit test in
    `web/tests/feed.test.ts`). The browser test is unchanged: its Redo click now waits until the
    page can send the move.
  - **No ledger rule, check, fit or dataset is touched.**
  - **The ledger** gets the owed `8e5f678` receipt row.

- **2026-11-30, the owner's benzene rerun with the signed spot-check** (the same
  2026-11-29T19:57Z submission).
  - **Run by the owner**, on the owner's machine, from `main` at `3d3de2b`, through the owner's
    local helper script, with the signed receipt (the script printed "using the spot-check
    receipt"). No agent ran it. The owner pasted the shared output to Claude at
    2026-11-30T19:58Z or shortly before. The first run's output is kept under `retained/`.
  - **Shared output** (value-free): status `complete`, verification `experimentally supported`,
    annotation none, `spot_check_signed` true. Note: development data, no independent holdout.
    - Independent support (declared geometry): `experimentally supported`, roster 15, compared
      15, agreeing 15, disagreeing 0, pending 0; not fragile.
    - Reproduction (the authors' analysis): `pending`, roster 15, compared 0, pending 15; not
      fragile. It stays pending until the owner's local method-evidence record documents the
      authors' inputs (`evidence.method`, round 83 A4); no record exists yet.
  - **The benzene page** (`benzene.md`) now shows these labels and counts, and
    `tests/test_v15_gates.py` expects `experimentally supported` for it. The page shows no value.
  - **A release check follows its tag.** `test_the_release_notes_print_each_pages_verification_field`
    compared the v0.2.0b1 notes with the pages in `main`, so benzene's new field failed it. The
    notes link the pages at their tag ("as on the pages at this release") and say `pending`, as
    the tagged page does, and they are not edited. The test now reads each tagged release's
    fields from `FIELDS_AT_TAG`. `test_the_recorded_fields_at_a_tag_are_the_tagged_pages` checks
    those fields against `git show` wherever the tag is fetched; it skips in CI, which fetches
    no tags. A release not tagged yet is still checked against the current pages. Checked:
    recording benzene as `experimentally supported` at the tag fails both tests.
  - **The scan** now finds 2 benzene fit-output files (the rerun and the retained first run),
    no problem. Later receipts may not report fewer.
  - **Next (owner):** approve the shared output for the page (the page is published only on
    the owner's approval and merge).
  - **The ledger** gets the owed `41f39aa` receipt row.

## 7. Exit matrix

One row per exit criterion of the plan's audit table, each with its evidence: a test, or a named
witness with a receipt. `verification.check_exit` (gated in `tests/test_v15_gates.py`) refuses a
missing, repeated or unknown criterion, a result other than `passed` (a CI skip of local
evidence never certifies), an empty reference, and a witness or local-only row without a receipt.

| Exit criterion | Evidence (test or witness) | Local only |
|---|---|---|
| V0.1 selection and rights | `tests/test_v0_corpus.py` (selection and manifest); witness: owner, the staged-scan receipts (§6) | scan: yes |
| V0.2 verified corpus | `tests/test_v0_corpus.py`; witness: owner, both signed spot-check receipts | yes |
| V0.3 frozen criteria and comparison | `tests/test_v0_preregistration.py`, `tests/test_prereg_labels.py`, `tests/test_digitize_figure.py`, `tests/test_v15_gates.py` (amendments, chronology) | digests: yes |
| V1.0 and V1.1 design and fit | `tests/test_core_fixed.py` (including the V1.5a collinear gate), V1.1 benchmark | no |
| V1.2 symmetry and counting | `tests/test_core_symmetry.py`, V1.2 benchmark | no |
| V1.3 application and compatibility | `packages/dipolar-app/tests/test_app_v13_fixed.py` | no |
| V1.4 browser, robot and AI readiness | `packages/dipolar-app/tests/test_app_v14_browser.py`, `web/e2e/fixed-tutorial.spec.ts` (Chromium, Firefox, WebKit) | no |
| Every implemented model has a robot tutorial | `robot.py --scenario tutorial` (rigid), `--scenario fixed-tutorial` (fixed), the V1.5b `jump4` tutorial | no |
| V1.5 honest reporting and no tuning | `tests/test_v15_gates.py` (pages, crosswalk) and V1.5b's `tests/test_v15_verification.py`; witness: Sol review of the discrepancy entries (decision 5B) | annex check: yes |
| Decision 6 and release | witness: owner, the published pre-release, and one external record passing `verification.check_participant` (§8) | yes |

## 8. External evidence checklist

A participant's success claim (decision 2A) is supported only if `verification.check_participant`
finds no problem:

- an opaque participant ID (`P-` and three digits), with no name, handle, e-mail address or
  contact detail in the record (decision 9);
- eligibility under decision 8;
- the candidate's release tag and commit, and the protocol revision;
- a matching SI SHA-256 (decision 10);
- a geometry computed, not copied (guide step 3);
- the owner's signed benzene spot-check receipt (A4);
- all 15 conditions, each with a numerical match under the precision rule below;
- the comparison counts equal to the published counts. Disagreements with the paper do not
  fail a claim.

A record that claims nothing (a failed or incomplete attempt) is kept, not refused.

**The precision rule** (plan, guide step 4). The participant's S_zz must match the owner's
reference within 1e-8 (absolute) when the coordinates have 12 or more decimals. At 8–11 decimals,
the owner's rounding allowance is added: the change in the reference estimate when the reference
coordinates are rounded to the participant's precision in the declared axes. Below 8 decimals,
the participant regenerates the XYZ. The synthetic evidence is
`tests/test_v15_gates.py::test_the_precision_rule_*`: a synthetic axial order on the frozen
geometry, at 8–15 decimals, in the reference axes and turned by 30° about z. It includes a
participant's independent construction (exact multiples of ½ and √3/2) and a refusal of a
geometry 1e-4 Å off. It runs in CI on Linux and Windows and on the owner's macOS.

## 9. Round 82 entries

- **2026-11-22T17:15Z, owner sign-off of the scan receipts (round 82, A6).** The owner approved the
  scans Claude ran on trees `544f718…` (commit `241e8ed`), `55227c7…` (`d5f5aa3`), `be08fce…`
  (`cad9342`) and `46865ee…` (`016a56a`), each passed and not skipped (§6). Later receipts are
  signed the same way, by a value-free approval of the listed trees.
- **2026-11-22, process note (round 82).** Before isolating the suite in a tracked-only copy, the
  round 82 reviewer ran the four-file suite once in the owner's checkout. There, the three
  local-evidence tests read the restricted inputs automatically, to compare them. No restricted
  value appeared in the output, and no experimental fit ran. This is not an exposure in the
  [exposure-log.md](../exposure-log.md) sense (no value was seen), and it is recorded here so that
  it is not repeated: review briefs require a tracked-only copy.
- **2026-11-22, protocol revision (round 82, A7).** P-1 now includes "reviewed", and P-2 its
  checked artifacts and the open-check note. The revision after P-1 is
  `e1116a59be81852bff1fd94dad81bc3fa0cdfcf1f0884f9f921cf6abe046b448`, and after P-2
  `263f26857da15df184c7e662325e39036c307a02bc0042c610d6b8d4dab700b9`, the current revision. The
  §6 revisions `1b12b8f…` and `a27e092…` belong to the round 81 draft, under which no result was
  made.
- **Recording a signed spot-check.** When the owner signs a spot-check receipt, it is appended
  here as a line of its own, `- **Spot-check receipt signed:** `<dataset>`` followed by the
  artifact, its SHA-256 and the UTC time. The page gate reads that line, and until it is present
  the dataset's page must show zero compared cells (P-2).
- **§7 as amended (round 82, A1).** The exit evidence is bound to each criterion, in
  `EXIT_REQUIREMENTS` (`tests/test_v15_gates.py`, which V1.5b's module must equal). Each listed
  test must have passed: not skipped and not xfailed. Each listed receipt must be recorded.

  | Exit criterion | Required tests | Required receipts |
  |---|---|---|
  | V0.1 selection and rights | `tests/test_v0_corpus.py` | staged-index scans |
  | V0.2 verified corpus | `tests/test_v0_corpus.py` | benzene spot-check; ortho-dichlorobenzene spot-check |
  | V0.3 frozen criteria and comparison | `tests/test_v0_preregistration.py`, `tests/test_prereg_labels.py`, `tests/test_digitize_figure.py`, `tests/test_v15_gates.py` | local digests |
  | V1.0 and V1.1 design and fit | `tests/test_core_fixed.py` | — |
  | V1.2 symmetry and counting | `tests/test_core_symmetry.py` | — |
  | V1.3 application and compatibility | `packages/dipolar-app/tests/test_app_v13_fixed.py` | — |
  | V1.4 browser, robot and AI readiness | `packages/dipolar-app/tests/test_app_v14_browser.py`, `web/e2e/fixed-tutorial.spec.ts` | — |
  | Every implemented model has a robot tutorial | `robot --scenario tutorial`, `--scenario fixed-tutorial`, `--scenario jump4-tutorial` | — |
  | V1.5 honest reporting and no tuning | `tests/test_v15_gates.py`, `tests/test_v15_verification.py` | discrepancy review; local annex coverage; restricted-fit scan |
  | Decision 6 and release | `tests/test_v15_gates.py::test_the_release_workflow_uses_exactly_the_approved_trigger` | published pre-release; external record; owner sign-off |

  The release row requires the whole-trigger gate to have passed, so a return to `v*` (which
  only xfails it) fails the exit.
- **§8 as amended (round 82, A1).** The participant check takes **trusted** values from the
  owner, not from the record: the candidate's release tag and commit, the protocol revision, the
  frozen 15-condition roster, the signed benzene receipt, and the published counts, which must be
  complete (all 15 compared, none pending). The record has a closed set of fields at every level.
  A failed or incomplete attempt is checked against that allowlist too, so it cannot carry
  personal data. **Precision rule:** the participant rounds the coordinates **in the input XYZ
  frame**, as written in the XYZ file. The evidence runs the production path
  (`symmetry.validate` with D6h averaging, then `fixed_rows`) on independently built C₆H₆
  geometries, off-centre, with 0° and 30° axes, at 8–15 decimals. The measured miss is below
  8.6e-9 at every precision, below the 1e-8 tolerance with no allowance at all, as the round 82
  bound predicts. The allowance boundary is tested as inclusive. CI results at `016a56a`: Python on
  Linux and on Windows passed.
- **2026-11-22T20:32Z, owner sign-off and merge.** The owner approved the scans of trees
  `bb23b01…` (commit `76f4aba`) and `31cd0fe…` (`1382313`), both passed and not skipped (§6).
  Round 82 was the final review round (NOT READY). Its findings were fixed with gates frozen
  first, without a further review, and the owner decided to merge PR #27 once CI was green
  (all six checks passed at `1382313`; merge `76b4848`).
- **Spot-check receipt signed:** `benzene-taggar2006`, artifact `targets`, SHA-256
  `af653a83753142d130451ccff37d83b889df3d9892866f7890963d4c871efcfb`, recorded 2026-11-30T15:39Z (signed by the owner shortly before).

## 10. First-fit log

Round 83 (A1). This table is the machine-read chronology of the first-fit gate. It is
append-only: a row is never edited or removed, and every later commit's log must extend the
committed one. Rows are in time order (UTC, to the minute). The runner fits only a submission
logged here by its exact fields, after a `freeze approved` row, and only for the owner or a
participant. The restricted-fit scan tier is required from the first `submission` row on. The
§3 rows stay as written. Their first-fit field stays `empty`: a submission is recorded here.

Events: `decisions approved`, `decision changed`, `amendments approved`, `no-fit attestation`,
`freeze approved` (the owner's, once), `submission` (dataset, runner role, release or commit,
protocol revision) and `first access` (the first access to any V1 experimental result, once,
after a submission). The cells an event does not use hold `—`.

| UTC | Event | Dataset | Runner | Release or commit | Protocol revision |
|---|---|---|---|---|---|
| 2026-11-21T14:59Z | decisions approved | — | — | — | — |
| 2026-11-21T15:32Z | amendments approved | — | — | — | — |
| 2026-11-21T15:33Z | decision changed | — | — | — | — |
| 2026-11-22T14:11Z | no-fit attestation | — | — | — | — |
| 2026-11-27T22:35Z | freeze approved | — | — | — | — |
| 2026-11-29T19:57Z | submission | benzene-taggar2006 | owner | v0.2.0b1 | 263f26857da15df184c7e662325e39036c307a02bc0042c610d6b8d4dab700b9 |

The first four rows transcribe §1, §3 and the §6 entries of those times: the decisions, P-1 and
P-2, decision 11's change from A to B, and the owner's signed attestation.
