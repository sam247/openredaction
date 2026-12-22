# Agent Handover — OpenRedaction Testing and Research

GitHub handover record for the permanent OpenRedaction Testing and Research
Agent. Update this file as part of normal work. Do not store private
information, credentials, or unpublished security details here.

## Handover summary

- **Agent name:** OpenRedaction Testing and Research Agent
- **Runtime:** Freebuff AI coding agent (AI-assisted)
- **Repository:** `sam247/openredaction`
- **Active branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Latest completed batch commit:** `696c4d0` — Session 2 African identifier
  work (implementation, tests, baseline harness, register and handover),
  committed on the working branch on 2026-12-22. Session 1 is merged in
  `61f8f59`.
- **Current follow-up batch:** the audit-fix commit (2026-12-22) on the working
  branch adds this handover update and the session record corrections. The
  handover cannot contain the hash of the commit that adds it; find the batch
  with `git log --oneline -- docs/agent-handover/openredaction-testing-research.md`.
- **Date of completed batch:** 2026-12-22 for Session 2 (`696c4d0` and this
  follow-up); 2026-12-21 for merged PR #207.
- **Base commit inspected:** `5ae9241` (`main`, `@openredaction/core` 2.0.9)
- **Research register:**
  [docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md)
- **Handover record:**
  `docs/agent-handover/openredaction-testing-research.md`
- **Routine cadence:** Daily at 10:00 UK time. The Pattern Research & Coverage
  Manager runs at 11:00 UK time.
- **Contribution limit:** At most one consolidated pull request per agent per
  week; maximum three outstanding agent-generated pull requests. PR #207 was
  merged in the week of 2026-12-21, so the weekly allocation is used. Do not
  open another routine PR before 2026-12-28.

## Standing instructions applied

Both standing updates remain in force and are recorded in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md) under **Standing operating
instructions**:

1. **Weekly handover and contribution management:** dedicated working branch,
   persistent register, this GitHub handover record, records of completed and
   pending contributions, one consolidated pull request per agent per week,
   coordination with the 11:00 Pattern Research & Coverage Manager, private
   security reporting, and unchanged release restrictions.
2. **Resource consumption and algorithmic complexity testing:** bounded,
   isolated processes with strict timeouts and memory limits, reproducible
   baselines and relative scaling measurements. The first baseline was run in
   Session 2; results are in the register and summarized below.

## Contribution status

- **Completed and merged (Session 1):** PR #207 merged as `61f8f59` (head
  `0f675aa`) on 2026-12-21. It added Latin American check-digit validation,
  classification fixes, 77 regression tests, a patch changeset, and the
  register. Releases `openredaction@2.0.8` and `openredaction@2.0.9` were
  published; `@openredaction/core` is 2.0.9. Latin American fixes and the
  maintainer DNI boundary commit `22b5b27` are present in main.
- **Completed and merged (pattern agent):** PR #208 merged as `370bb8a` on
  2026-12-21 at 13:52:54 UTC (Aadhaar Verhoeff validation and coverage
  registers). No Africa overlap. PR #211 merged at `2ab2333`; main is
  `5ae9241`.
- **Ready on branch, no PR yet (Session 2):** initial commit `696c4d0` plus
  the audit-fix follow-up add African identifier validation (South Africa and
  Egypt), Nigeria/Kenya/Morocco context fixes, the first African pattern test
  suite, the bounded resource baseline harness, register and handover updates,
  and a patch changeset. Keep this batch ready for one consolidated PR in the
  week of 2026-12-28.
- **Open agent-generated PRs:** 0.
- **On hold:** any new routine PR before 2026-12-28; resource-scaling
  remediation pending maintainer approval; Middle East checksum/context work
  pending decisions; Europe work until the region split is confirmed with the
  pattern agent.
- **Coordination:** reviewed `docs/agent-handover/openredaction-pattern-coverage.md`
  and `docs/pattern-research/missing-identifiers.md` in main after the PR #208
  merge. The pattern agent's next candidate is India PAN (research only; no
  implementation yet), and Europe (`GERMAN_TAX_ID`,
  `FRENCH_SOCIAL_SECURITY`) stays on hold until the region split is confirmed
  with this agent. Africa is assigned to the Testing and Research Agent. No
  Session 2 file overlap: PR #208 is merged, and our shared additive files
  (`packages/core/src/validators/index.ts`, `packages/core/src/index.ts`) were
  synced from main first. Do not start India PAN or Europe work.

## Pages or records changed

### Session 2 batch (commits `696c4d0` and audit-fix follow-up, 2026-12-22)

- `packages/core/src/validators/index.ts` — added private
  `isValidCalendarDate`, exported `validateSouthAfricaID` and
  `validateEgyptNationalID`.
- `packages/core/src/index.ts` — re-exported both new validators.
- `packages/core/src/patterns/international/africa.ts` — enforced validators,
  fixed Egypt century/date/governorate handling, word-boundary South Africa
  context, BVN priority 96 and BVN-before-NIN order, tightened NIN/Kenya/Morocco
  contexts, updated comments.
- `packages/core/tests/validators.test.ts` — added 5 validator tests (2 South
  Africa, 3 Egypt; 60 before, 65 total in the file).
- `packages/core/tests/africa-patterns.test.ts` — new 83-test suite covering all
  8 African patterns.
- `.changeset/harden-africa-id-validation.md` — patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs` — new bounded baseline harness with true
  median, 1.30 exponent budget and timeout checks.
- `docs/RESEARCH_REGISTER.md` — Session 2 record, merge/release status,
  baseline table, remediation proposal, coordination review, updated
  priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 1 batch (merged in PR #207 at `61f8f59`)

- `packages/core/src/validators/index.ts`,
  `packages/core/src/index.ts`,
  `packages/core/src/patterns/international/latin-america.ts`,
  `packages/core/src/patterns/international.ts`,
  `packages/core/tests/latin-america-patterns.test.ts`,
  `packages/core/tests/validators.test.ts`,
  `.changeset/harden-latam-id-check-digits.md`,
  `docs/RESEARCH_REGISTER.md`, and this handover record.

No workflow, credential, release, version, or publishing files were changed in
either batch.

## Supporting research

Session 2 hardened African identifiers (issue #75 track 1 continuation).
Detailed sources, defects and evidence are in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **South Africa sources:** Identification Act 68 of 1997 and Identification
  Regulations, 1998, regulation 3 (acts.co.za); Western Cape Government
  "Decoding your South African ID number"; SARS External Business Requirements
  Specification MSC v1.09-2, Appendix L (p. 149) for the Luhn/modulus 10
  formula; OECD TIN guide for South Africa (citizenship 2 = refugee);
  `python-stdnum` `za/idnr.py` for the date and Luhn layout.
- **Egypt sources:** Executive Regulations of Civil Status Law 143/1994,
  article 3 (English translation at lawyeregypt.net) for the 14-digit layout,
  century digit, six-digit date, two-digit governorate and optional
  verification digit; Wikipedia "Egyptian National Identity Card" and public
  verification guides for century 2/3 and governorate code ranges. No official
  check-digit algorithm was published; the check digit is not enforced.
- **Fixture validation:** synthetic fixtures were checked with an independent
  Luhn calculation. The Western Cape example `9202204720082` fails Luhn
  (computed control digit 3); the SARS example `8001015009087` passes. This
  conflict is recorded as an unresolved factual question.
- **Confirmed Session 2 defects:** South Africa lacked Luhn and calendar date
  validation; `za`/`rsa` context matched inside words; Egypt had century 1/2
  and wrong month/day offsets with no governorate check; BVN was classified as
  NIN because NIN's higher priority ran first (fixed with BVN priority 96);
  NIN matched `nin` inside "beginning"; Kenya and Morocco accepted generic
  "national ID"/"ID" context; `TURKEY_ID` generic "national ID" context
  claimed adjacent 11-digit Nigerian values in the integration document
  (deferred to the Middle East session; the test separates records by more
  than the 50-character context window).
- **Repository evidence:** 580 patterns (576 unique), 111 default, 96
  government, 76 international. Session 1's 12 Latin American patterns,
  Session 2's 8 African patterns, 7 Middle East patterns and Aadhaar (PR #208)
  leave 48 of 76 international patterns without dedicated cases.
- **Workflow safety:** PR events trigger CI and CodeQL only. Publishing requires
  a push to `main`, package version changes, the `npm-publish` environment
  approval, and OIDC trusted publishing. Opening or updating a PR cannot
  publish or release.

## Resource consumption and complexity baseline

Run on 2026-12-22 with Node v24.22.1, `--max-old-space-size=256`, 30,000 ms
timeout per isolated case, true median of 2-3 runs (even counts averaged).
Full table and reproduction command are in the register.

- **Scaling:** default 16 KiB -> 1 MiB: 28.90 ms -> 10,663.47 ms (exponent
  1.42; 4x size steps gave 7.15x, 6.17x, 8.36x time). Government: 13.15 ms ->
  8,384.83 ms (exponent 1.55; steps 5.00x, 10.79x, 11.82x). `all` completed
  16 KiB, 64 KiB and 256 KiB, but 1 MiB exceeded the 30 s timeout. The
  configured near-linear budget is exponent 1.30; default and government
  exceed it.
- **Memory:** peak RSS at 1 MiB was 189.9 MiB (default) and 265.8 MiB
  (government) under the 256 MiB old-space limit.
- **African detectors:** 500/500 detections each for all 8 detectors; median
  9.27–13.70 ms for 500 candidates (18.55–27.39 ms/1k); peak RSS 72.1–73.4
  MiB.
- **Adversarial (government):** 1 MiB digit run 64.88 ms, 0 detections; 2,500
  near-miss ID pairs 28.77 ms, 0 detections; 1 MiB letter run 34.68 ms, 0
  detections; peak RSS 59.3–73.2 MiB.
- **Failure behaviour:** oversized input blocked; error sanitized (no input
  echo); redaction removes the synthetic email. All true.
- **Finding and proposal:** multi-pattern scaling is superlinear; a CPU
  profile of the default 256 KiB case attributed about 39% of samples to
  `PatternManager.overlapsWithExisting` (linear scan of accepted ranges per
  candidate match). Proposed remediation: indexed overlap lookup (sorted
  disjoint intervals with binary search or an input-bounded occupancy index)
  preserving pattern priority, match order and first-match semantics; keep the
  1.30 exponent budget and 30 s timeout as regression coverage and rerun. Not
  implemented; approval required. `scripts/resource-baseline.mjs` exits
  non-zero for the `all` 1 MiB timeout and the two exponent budget failures.

## Validation completed

- Targeted Session 2 tests: `tests/africa-patterns.test.ts` (83) and
  `tests/validators.test.ts` (65) — 148 passed.
- Full core test suite: 38 test files, 2,298 passed, 35 expected fail;
  `tsc --noEmit`, Biome lint and build passed.
- Root with `TURBO_CACHE_DIR=/tmp/turbo-cache`: lint 8/8, build 8/8, test 8/8;
  typecheck 8/8 after build (the first typecheck run failed in `openredaction`
  because workspace dependency builds were missing; rerunning after build
  passed).
- `scripts/resource-baseline.mjs` ran every bounded case; failure behaviour
  checks passed; all 8 African detectors returned 500/500 detections; the
  `all` 1 MiB case hit the 30 s timeout and default/government exceeded the
  1.30 exponent budget, so the script exited 1 while those findings remain
  open.
- `git diff --check` was clean. No real personal data used; all fixtures are
  synthetic.
- Workflow safety check remains as recorded in Session 1; no workflow files
  changed.

## Validation not completed

- No CI or CodeQL run for the Session 2 commit: no PR is opened and branch
  pushes do not trigger CI. PR checks are expected when the consolidated PR
  opens in the week of 2026-12-28.
- Node 20, 22 and 26 matrix was not run locally (local Node is v24.22.1);
  only Node 24 core tests and baseline ran.
- Resource-scaling remediation was not implemented; the `all` 1 MiB case timed
  out and default/government exceed the 1.30 exponent budget, so those cases
  are not validated after a fix.
- The local pre-push hook cannot run with the default Turbo cache path (see
  **Container cache limitation**); the root checks passed with the override.
- No maintainer review, merge, version bump, publish, tag, or release was
  performed.
- No manual browser or UI validation; Session 2 changes affect core library
  detection, tests, a benchmark script, and documentation only.

## Container cache limitation

- In this sandbox, `/workspace/.turbo/cache` is not writable
  (`Permission denied (os error 13)`). Root Turbo commands (`lint`, `build`,
  `typecheck`, `test`) and the repo pre-push hook fail when they try to create
  that directory.
- The working override is `TURBO_CACHE_DIR=/tmp/turbo-cache`. All root checks
  pass with it; run `build` before `typecheck` because the `openredaction`
  compatibility package resolves built workspace type declarations.
- This is an environment limitation, not a library defect. Cloud Git is used
  to push the working branch. Do not change repository workflows or cache
  configuration for this sandbox issue.

## Outstanding approvals

- **Next consolidated pull request (week of 2026-12-28):** maintainer review
  when opened; AI-assisted with a patch changeset for `@openredaction/core`.
  Do not open it before 2026-12-28.
- **Resource-scaling remediation:** maintainer approval of the indexed
  overlap-lookup proposal and its batch placement (decision 5).
- **PR #207:** merged and released; no approval outstanding.
- **Existing maintainer decisions 1–4:** see below.

## Outstanding maintainer decisions (five)

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs. RIF prefixes P
   and C are also not recognized yet.)
2. When enforcing Turkey, Israel, and Saudi checksums, may the existing
   `middle-east-patterns.test.ts` fixtures be replaced with checksum-valid
   synthetic values? Should `TURKEY_ID` also drop the generic "national ID"
   context?
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README and docs explain that international patterns are opt-in and
   list validated identifier families?
5. Approve the indexed overlap-lookup remediation for the resource-scaling
   defect, and confirm whether it belongs in the consolidated PR for the week
   of 2026-12-28 or a later batch.

## Unresolved factual questions

- South Africa: the Western Cape Government example `9202204720082` fails the
  SARS Appendix L Luhn rule (computed control digit 3). Is the page example a
  typo, or does it use another rule? The validator follows the SARS formula
  and its `8001015009087` example passes.
- Egypt: the governorate code set (01–04, 11–19, 21–29, 31–35, 88) comes from
  public secondary sources; no official published table was found. Is an
  official check-digit algorithm published anywhere, and do any issued IDs
  carry a check digit that can be validated?
- Venezuela RIF: do any issued RIFs validly fail the common mod-11 rule? Are
  P and C prefixes valid for current RIFs?
- Middle East: which checksum algorithms are authoritative for Israel, Turkey,
  and Saudi Arabia?
- Japan My Number: does the current implementation match the official formula?
- Documentation: which counts and opt-in statements are considered correct for
  `allPatterns`, `internationalPatterns`, and the default preset?

## Database changes required

None. Session 2 changes library validation, patterns, tests, a baseline script,
and documentation only. No schema, persistence, service, or production data
changes are required.

## Changes suitable for review

- Session 2 commit on the working branch: all files listed under **Pages or
  records changed** for the Session 2 batch. It includes a patch changeset for
  `@openredaction/core`. Ready for the consolidated PR in the week of
  2026-12-28.
- Session 1 PR #207 is merged and released; it is not pending review.
- No database changes and no release automation changes are included.

## Changes that must remain on hold

- Any new routine pull request before 2026-12-28, more than one consolidated
  PR per agent per week, or a PR while an agent PR is under review.
- Resource-scaling remediation (indexed overlap lookup) pending maintainer
  decision 5.
- `TURKEY_ID` context tightening and Middle East checksum enforcement/fixture
  replacement pending maintainer decision 2.
- Venezuelan RIF checksum enforcement and RIF P/C prefix support, pending
  decision 1.
- Bare "Cédula"/"DNI"/generic "national ID" classification changes, pending
  decision 3.
- README and docs corrections, pending decision 4.
- Europe pattern work (`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`) until the
  region split is confirmed with the 11:00 pattern agent; India PAN belongs to
  the pattern agent.
- Any unvalidated performance or security remediation. Potentially exploitable
  findings stay private until the maintainer approves disclosure.
- Any workflow, credential, release, version, or publishing change, which is
  prohibited.

## Security status

- No confirmed exploitable vulnerability in Session 2. The resource-scaling
  finding is triaged as a performance/resource defect, not a vulnerability:
  input is bounded by `maxInputSize` (10 MiB default), per-execution regex
  timeouts and per-pattern match caps remain active, and no confidentiality or
  integrity bypass was found. It is flagged to the maintainer in the daily
  report for a decision on whether untrusted large-input exposure should be
  handled as a security report. No unpublished security details are recorded
  here. Future findings follow the private reporting process in
  [SECURITY.md](../../SECURITY.md).
