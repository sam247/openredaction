# Agent Handover — OpenRedaction Testing and Research

GitHub handover record for the permanent OpenRedaction Testing and Research
Agent. Update this file as part of normal work. Do not store private
information, credentials, or unpublished security details here.

## Handover summary

- **Agent name:** OpenRedaction Testing and Research Agent
- **Runtime:** Freebuff AI coding agent (AI-assisted)
- **Repository:** `sam247/openredaction`
- **Active branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Latest completed batch commit:** `f3cf3e2` — Session 3 Middle East batch
  (implementation, tests, extended baseline, register and handover), committed
  on the working branch on 2026-12-23. Session 2 batch remains `696c4d0` with
  audit-fix follow-up `f45a579`; Session 1 is merged in `61f8f59`.
- **Current follow-up batch:** the Session 3 audit-fix commit (2026-12-23) on
  the working branch tightens the `T.C.` context token, adds the domain
  rejection tests and residual-context guard, and updates this handover. The
  handover cannot contain the hash of the commit that adds it; find the batch
  with
  `git log --oneline -- docs/agent-handover/openredaction-testing-research.md`.
- **Date of completed batch:** 2026-12-23 for Session 3 (`f3cf3e2` and this
  audit-fix follow-up); 2026-12-22 for Session 2 (`696c4d0` and `f45a579`);
  2026-12-21 for merged PR #207.
- **Base commit inspected:** `85445e5` (`main`, `@openredaction/core` 2.0.10).
  The branch was synced to main by merge commit `0e5b960` before Session 3
  edits.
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
   baselines and relative scaling measurements. Baselines were run in Session 2
   and Session 3; results are in the register and summarized below.

## Contribution status

- **Completed and merged (Session 1):** PR #207 merged as `61f8f59` (head
  `0f675aa`) on 2026-12-21. It added Latin American check-digit validation,
  classification fixes, 77 regression tests, a patch changeset, and the
  register. Releases `openredaction@2.0.8` and `openredaction@2.0.9` were
  published. Latin American fixes and the maintainer DNI boundary commit
  `22b5b27` are present in main.
- **Completed and merged (pattern agent):** PR #208 merged as `370bb8a` on
  2026-12-21 at 13:52:54 UTC (Aadhaar Verhoeff validation and coverage
  registers). No Africa overlap. PR #211 merged at `2ab2333`.
- **Main advanced during Session 3:** PR #210 (community name false-positive
  fixes) merged at `c8d15e7`; release PR #212 merged at `85445e5` (release
  commit `31a2550`), publishing `openredaction@2.0.10` for eight packages.
  `@openredaction/core` is 2.0.10. The session brief listed 2.0.9; the observed
  remote tags and package version are 2.0.10.
- **Ready on branch, no PR yet (Session 2):** initial commit `696c4d0` plus
  audit-fix follow-up `f45a579` add African identifier validation (South Africa
  and Egypt), Nigeria/Kenya/Morocco context fixes, the first African pattern
  test suite, the bounded resource baseline harness, register and handover
  updates, and a patch changeset.
- **Ready on branch, no PR yet (Session 3):** initial commit `f3cf3e2` plus
  audit-fix follow-up add Middle East checksum enforcement (Saudi ID/Iqama, UAE
  Emirates ID, Israel Teudat Zehut, Turkey T.C. Kimlik No), Saudi VAT and UAE
  VAT TRN patterns, the 144-test Middle East suite (including 1 expected-fail
  residual-context guard), 12 validator tests, extended baseline, register and
  handover, and a patch changeset. Keep both batches ready for one consolidated
  PR in the week of 2026-12-28.
- **Open agent-generated PRs:** 0.
- **On hold:** any new routine PR before 2026-12-28; resource-scaling
  remediation pending maintainer decision 5; removing generic "national ID"
  from `TURKEY_ID` (and any Saudi/UAE/Israel context hardening) pending
  maintainer decision 2/3; Venezuelan RIF decision 1; README/docs decision 4;
  Europe and India work belonging to the pattern agent.
- **Coordination:** the pattern agent branch
  `origin/freebuff/f90b48172fe920147d697392` is at `9b65150` (unmerged, no
  PR): `d1e39fc` India PAN (`INDIAN_PAN`, `validatePAN`,
  `pan-pattern.test.ts`, changeset, generator rule), `ff6ff06` PAN research,
  Europe `validator-designs.md` and coverage docs, `9b65150` audit doc fixes.
  The pattern agent owns India and Europe; this agent owns Middle East. No
  Session 3 overlap with `docs/pattern-research/*`,
  `docs/agent-handover/openredaction-pattern-coverage.md`,
  `scripts/build-pattern-coverage-register.ts` or
  `packages/core/src/patterns/international.ts`. Shared additive files are
  `packages/core/src/validators/index.ts` and `packages/core/src/index.ts`;
  this batch's edits are at different locations from `validatePAN`. The pattern
  agent's generated coverage register will not include our two new Middle East
  patterns; do not edit their research files in this batch.

## Pages or records changed

### Session 3 batch (commit `f3cf3e2` plus audit-fix follow-up, 2026-12-23)

- `packages/core/src/validators/index.ts` — added `validateSaudiNationalID`
  (10 digits, 1/2 prefix, Luhn), `validateSaudiVATNumber` (15 digits, starts
  and ends 3), `validateEmiratesID` (15 digits, 784 prefix, Luhn),
  `validateUAETRN` (15 digits, starts 1, ends 03), `validateIsraelID` (9
  digits, Luhn variant, rejects `000000000`), `validateTurkeyID` (11 digits,
  two check digits, first digit non-zero).
- `packages/core/src/index.ts` — re-exported all six validators.
- `packages/core/src/patterns/international/middle-east.ts` — enforce the new
  validators in `UAE_EMIRATES_ID`, `SAUDI_NATIONAL_ID`, `ISRAEL_ID` and
  `TURKEY_ID`; add `UAE_VAT_NUMBER` (`[AE_VAT_{n}]`, priority 90, medium) and
  `SAUDI_VAT_NUMBER` (`[SA_VAT_{n}]`, priority 90, medium); fix `TURKEY_ID`
  context to word-boundary `tc` and token-safe `T.C.`
  (`(?![\w.])` lookahead after audit so domain prefixes such as `t.com` do not
  match); keep existing patterns, priorities, placeholders and generic
  "national ID" contexts; update descriptions/comments; add radix 10 to
  Kuwait/Bahrain `parseInt`.
- `packages/core/tests/middle-east-patterns.test.ts` — rewritten as the
  144-test Middle East suite (143 passing + 1 expected-fail residual guard)
  for all 12 patterns (synthetic valid/invalid fixtures, published
  documentation examples, domain/context/boundary/redaction checks,
  classification, separated integration document, 1,200 near-miss lines under
  1,000 ms).
- `packages/core/tests/validators.test.ts` — added 12 tests for the six new
  validators (65 -> 77 tests in the file).
- `.changeset/harden-middle-east-id-validation.md` — patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs` — added 12 Middle East detectors to the
  isolated per-detector sweep and a 1,250-repeat Middle East near-miss
  adversarial case; `RECORD` unchanged for comparability; per-group detector
  output.
- `docs/RESEARCH_REGISTER.md` — Session 3 record, sources, defects, baseline
  table/comparison, Turkey recommendation, counts, decisions and priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 2 batch (commits `696c4d0` and `f45a579`, 2026-12-22)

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
- `docs/RESEARCH_REGISTER.md` and this handover — Session 2 records.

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
any batch. Merge `0e5b960` only brought main's PR #210/release 2.0.10 commits
and the existing Session 2 commits together; it added no new edits.

## Supporting research

Session 3 hardened Middle East identifiers (issue #75 track 1 continuation).
Detailed sources, defects and evidence are in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **Saudi Arabia National ID / Iqama:** NPHIES patient profile rules
  BV-00797/BV-00798 (10 digits; leading 1 national, 2 Iqama) —
  https://portal.nphies.sa/ig/StructureDefinition-patient.html. SAP
  SuccessFactors validation rules document the Luhn (mod 10) check digit over
  all 10 digits —
  https://help.sap.com/docs/successfactors-employee-central/countryregion-specifics/validation-rules-saudi-arabia.
  Saudi DGA open-source "Saudi ID Validator" (product 763, May 2025) also
  validates a check digit —
  https://oss.dga.gov.sa/en/products/2efb54db4afb400e8d663688954baa31. No
  Ministry-published algorithm text was found; Luhn is enforced per the
  assignment and the limitation is recorded.
- **Saudi VAT:** ZATCA E-Invoice XML Implementation Standard v1.2, rules
  BR-KSA-40 (seller) and BR-KSA-44 (buyer): 15 digits, numeric, first and last
  digit 3 —
  https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf.
  No check-digit algorithm is published; shape and country/tax context only.
- **UAE Emirates ID:** u.ae and ICP (15 digits) —
  https://u.ae/en/information-and-services/visa-and-emirates-id/emirates-id and
  https://icp.gov.ae/en/id-card-benefits/id-card-features/. DoH Abu Dhabi
  Standard 1 requires the continuous 15-digit form and gives example
  `784198012345678` —
  https://doh.gov.ae/-/media/Feature/Resources/Health-Information-Exchange-standards/Standard-1---Patient-Identifier---Emirates-ID-and-Passport.ashx.
  UAE Design System display example is `784-1945-1234567-0` —
  https://designsystem.gov.ae/docs/patterns/emirates-id-input. SAP
  SuccessFactors documents a Luhn check digit (ISO/IEC 7812-1) with example
  `784-1967-73868136` —
  https://help.sap.com/docs/successfactors-employee-central/countryregion-specifics/validation-rules-united-arab-emirates.
  ICP publishes no check-digit formula; Luhn is enforced per the assignment.
  The DoH and SAP examples pass Luhn; the Design System display example fails
  and is an invalid fixture.
- **UAE VAT / TRN:** PINT AE rule IBR-132-AE (15 digits, starts with 1, ends
  with 03) —
  https://docs.peppol.eu/poac/ae/pint-ae/trn-invoice/rule/ibr-132-ae. FTA: TIN
  is the first 10 digits of the 15-digit TRN —
  https://www.tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx. MoF E-Invoicing
  Guidelines —
  https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf.
  No check-digit algorithm is published; shape and country/tax context only.
  UAE trade licences have no national format (each emirate or free zone issues
  its own numbers under Federal Decree-Law No. 37 of 2021; u.ae/MoET), so no
  trade licence pattern was added.
- **Israel:** OECD TIN guide for Israel: nine numeric characters (identity
  card) —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/israel-tin.pdf.
  Luhn variant (weights 1,2 from the left; digit sum divisible by 10) is
  documented by public validators (Aiterra, TNAADO; `python-stdnum`
  `il/idnr.py`) and official forms require the check digit. The Population and
  Immigration Authority publishes no formula; enforced per the assignment;
  `000000000` is rejected.
- **Turkey:** Civil Registration Services Law No. 5490 English translation
  (articles 46-47, "Turkish Republic identity number") —
  https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/ingilizce/CIVIL_REGISTRATION_SERVICES_LAW_5490.pdf;
  NVİ T.C. Kimlik No service —
  https://tckimlik.nvi.gov.tr/Modul/TcKimlikNoDogrula; TDMS data dictionary
  (11 digits) — https://tdmsvs.saglik.gov.tr/TR,51198/tc-kimlik-numarasi.html;
  UNESCAP presentation ("TR Identity Number") —
  http://crvs.unescap.org/system/files/sites/default/files/Day2_Apr%2016_DG-Civilregistry_ENG.pdf;
  OECD Türkiye TIN guide ("National Identity Number") —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/turkiye-tin.pdf.
  The two-check-digit formula (d10 from odd/even sums, d11 from first ten
  digits) is widely documented and was checked on synthetic values; NVİ's page
  does not print the formula.
- **Turkey context decision:** keep generic "national ID" in `TURKEY_ID` for
  this batch. English official/source naming is mixed ("Turkish Republic
  identity number", "TR Identity Number", "National Identity Number"), so the
  evidence is not clear enough to remove it, and the checksum now rejects most
  cross-claimed values. The `tc` substring bug is fixed (`Match`/`Watch` no
  longer match) and explicit `T.C.` is supported; the audit follow-up added a
  negative lookahead so domain prefixes (`t.com`, `t.cx`, `t.co.uk`) do not
  match. An `it.fails` guard pins the residual cross-country generic-context
  limitation until the maintainer decides. Recommendation: keep generic
  "national ID" for now; if strict country attribution is wanted, remove it in
  a separate context-hardening change and review the Saudi/UAE/Israel generic
  contexts at the same time.
- **Confirmed Session 3 defects:** no Luhn for UAE Emirates ID, Saudi ID/Iqama
  or Israel Teudat Zehut; no two-check-digit validation for Turkey (and the
  Session 2 note "should be 55" was wrong; the valid synthetic value is
  `12345678950`); `tc` matched inside words; the initial `T.C.` token matched
  domain prefixes such as `t.com` (found by audit and fixed); no Saudi VAT or
  UAE TRN patterns; 24 shallow Middle East tests with checksum-invalid fixtures
  and no Oman, Jordan or Lebanon cases.
- **Repository evidence:** 582 patterns / 578 unique in `allPatterns` on this
  branch (main `85445e5`: 580 / 576), 111 default, 98 government (main 96), 78
  international. Session 1's 12 Latin American patterns, Session 2's 8 African
  patterns, Session 3's 12 Middle East patterns and Aadhaar (PR #208) leave 45
  of 78 international patterns without dedicated cases.
- **Workflow safety:** PR events trigger CI and CodeQL only. Publishing requires
  a push to `main`, package version changes, the `npm-publish` environment
  approval, and OIDC trusted publishing. Opening or updating a PR cannot
  publish or release.

## Resource consumption and complexity baseline

Run on 2026-12-23 (Session 3) with Node v24.22.1,
`--max-old-space-size=256`, 30,000 ms timeout per isolated case, true median of
2-3 runs. Reproduction:
`(cd packages/core && bun run build) && node scripts/resource-baseline.mjs`.
Full table is in the register. The script now reports 20 regional detectors
(8 African + 12 Middle East) and four adversarial cases; `RECORD` is unchanged.

- **Scaling:** default 16 KiB -> 1 MiB: 43.14 ms -> 12,947.62 ms (exponent
  1.37; 4x time steps 6.67x, 7.42x, 6.06x; Session 2 exponent 1.42).
  Government: 20.83 ms -> 11,465.27 ms (exponent 1.52; steps 4.63x, 9.40x,
  12.66x; Session 2 exponent 1.55). `all` completed 16 KiB, 64 KiB and 256 KiB
  (54.07, 340.43, 6,180.19 ms) but 1 MiB exceeded the 30 s timeout. Both
  exponents still exceed the 1.30 budget.
- **Change vs Session 2:** absolute timings are higher across all presets and
  African detectors (e.g. default 16 KiB 28.90 -> 43.14 ms, 1 MiB 10,663.47 ->
  12,947.62 ms; government 16 KiB 13.15 -> 20.83 ms, 1 MiB 8,384.83 ->
  11,465.27 ms; African detectors 9.27-13.70 -> 14.33-19.22 ms), so run-level
  environment variance or main changes also contribute. Default does not load
  the new Middle East patterns. Peak RSS at 1 MiB: 271.7 MiB default, 215.7 MiB
  government (Session 2: 189.9 / 265.8). No speedup is claimed.
- **Middle East detectors:** all 12 returned 500/500 detections; median
  14.79-27.65 ms for 500 candidates (29.57-55.29 ms/1k); peak RSS 72.2-74.1
  MiB. Slowest is `UAE_EMIRATES_ID` at 27.65 ms (55.29 ms/1k); fastest is
  `SAUDI_NATIONAL_ID` at 14.79 ms (29.57 ms/1k).
- **African detectors:** all 8 returned 500/500 detections; median
  14.33-19.22 ms (28.67-38.43 ms/1k); peak RSS 71.9-73.5 MiB.
- **Adversarial (government):** 1 MiB digit run 106.96 ms, 0 detections;
  2,500 near-miss ID pairs 56.16 ms, 0 detections; 1 MiB letter run 56.99 ms,
  0 detections; 1,250 Middle East near-miss blocks (220,000 bytes) 78.59 ms,
  0 detections; peak RSS 59.4-73.3 MiB.
- **Failure behaviour:** oversized input blocked; error sanitized (no input
  echo); redaction removes the synthetic email. All true.
- **Finding and proposal:** multi-pattern scaling remains superlinear and
  `all` 1 MiB still times out. A CPU profile of the default 256 KiB case in
  Session 2 attributed about 39% of samples to
  `PatternManager.overlapsWithExisting` (linear scan of accepted ranges per
  candidate match). Proposed remediation: indexed overlap lookup (sorted
  disjoint intervals with binary search or an input-bounded occupancy index)
  preserving pattern priority, match order and first-match semantics; keep the
  1.30 exponent budget and 30 s timeout as regression coverage and rerun. Not
  implemented; approval required (decision 5). `scripts/resource-baseline.mjs`
  exits 1 for the `all` 1 MiB timeout and the default/government exponent
  failures.

## Validation completed

- Initial Session 3 checks: targeted 217 passed; core 39 files, 2,498 passed,
  35 expected fail; `tsc --noEmit`, Biome lint, core build and attw passed;
  root lint/build/typecheck/test 8/8 each with `TURBO_CACHE_DIR=/tmp/turbo-cache`
  (build before typecheck).
- Independent audit of Session 3 completed on 2026-12-23. Findings fixed in the
  audit-fix follow-up: the `T.C.` token matched domain prefixes (`t.com`,
  `t.cx`, `t.co.uk`), fixed with `\bt\.c\.?(?![\w.])`; added 3 rejection tests
  and 1 expected-fail residual-context guard; handover hash and records updated.
- Final targeted tests: `tests/middle-east-patterns.test.ts` (144 tests: 143
  passed + 1 expected fail) and `tests/validators.test.ts` (77) — 220 passed + 1
  expected fail (221). Final full core suite: 39 files, 2,501 passed, 36
  expected fail (2,537 total); Biome, `tsc --noEmit` and `git diff --check`
  pass. Only the regex/test/docs follow-up changed after the core build and
  root 8/8 runs.
- `scripts/resource-baseline.mjs` ran every bounded case; failure behaviour
  checks passed; all 20 regional detectors returned 500/500 detections; the
  Middle East near-miss adversarial case had 0 detections; `all` 1 MiB hit the
  30 s timeout and default/government exceeded the 1.30 exponent budget, so
  the script exited 1 while those findings remain open.
- No real personal data used; all fixtures are synthetic or published
  documentation examples.
- Workflow safety check remains as recorded in Session 1; no workflow files
  changed.

## Validation not completed

- No CI or CodeQL run for the Session 3 commit: no PR is opened and branch
  pushes do not trigger CI. PR checks are expected when the consolidated PR
  opens in the week of 2026-12-28.
- Node 20, 22 and 26 matrix was not run locally (local Node is v24.22.1); only
  Node 24 core tests and the baseline ran.
- Resource-scaling remediation was not implemented; the `all` 1 MiB case timed
  out and default/government exceed the 1.30 exponent budget, so those cases
  are not validated after a fix.
- The local pre-push hook cannot run with the default Turbo cache path (see
  **Container cache limitation**); the root checks passed with the override.
- No maintainer review, merge, version bump, publish, tag, or release was
  performed.
- No manual browser or UI validation; Session 3 changes affect core library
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
  when opened; AI-assisted with patch changesets for `@openredaction/core`
  (Session 2 Africa + Session 3 Middle East). Do not open it before
  2026-12-28.
- **Resource-scaling remediation:** maintainer approval of the indexed
  overlap-lookup proposal and its batch placement (decision 5).
- **PR #207:** merged and released; no approval outstanding.
- **Existing maintainer decisions 1-5:** see below.

## Outstanding maintainer decisions (five)

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs. RIF prefixes P
   and C are also not recognized yet.)
2. `TURKEY_ID` context: recommendation is to keep generic "national ID"
   because official English naming is mixed and the checksum now filters most
   collisions. Confirm keep, or ask for removal in a follow-up (with a review
   of generic "national ID" in the Saudi, UAE and Israel contexts). The Session
   3 assignment already authorized replacing the old Middle East fixtures and
   enforcing checksums.
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README and docs explain that international patterns are opt-in and
   list validated identifier families?
5. Approve the indexed overlap-lookup remediation for the resource-scaling
   defect, and confirm whether it belongs in the consolidated PR for the week
   of 2026-12-28 or a later batch.

## Unresolved factual questions

- Saudi Arabia National ID: no Ministry-published check-digit algorithm text
  was found; SAP SuccessFactors and the DGA open-source validator use Luhn. Is
  Luhn mandated by the Ministry? Current enforcement follows the assignment.
- UAE Emirates ID: ICP publishes no check-digit formula; SAP/industry
  documentation uses Luhn and the DoH example passes. Is Luhn the official
  rule for all issued IDs?
- Israel Teudat Zehut: the Population and Immigration Authority publishes no
  check-digit formula; official forms require the check digit and public
  sources use the Luhn variant. Is the Luhn variant the official rule?
- Saudi VAT and UAE TRN: no check-digit algorithm is published; should any
  future official algorithm be enforced?
- UAE trade licence: no national format exists today; is a federal format
  planned?
- Turkey: NVİ's page does not print the check-digit formula, though the formula
  is widely documented and checked on synthetic values. English naming is
  mixed; generic "national ID" context decision is pending maintainer review.
- South Africa: the Western Cape Government example `9202204720082` fails the
  SARS Appendix L Luhn rule (computed control digit 3). Is the page example a
  typo, or does it use another rule? The validator follows the SARS formula
  and its `8001015009087` example passes.
- Egypt: the governorate code set (01-04, 11-19, 21-29, 31-35, 88) comes from
  public secondary sources; no official published table was found. Is an
  official check-digit algorithm published anywhere, and do any issued IDs
  carry a check digit that can be validated?
- Venezuela RIF: do any issued RIFs validly fail the common mod-11 rule? Are
  P and C prefixes valid for current RIFs?
- Japan My Number: does the current implementation match the official formula?
- Documentation: which counts and opt-in statements are considered correct for
  `allPatterns`, `internationalPatterns`, and the default preset?

## Database changes required

None. Session 3 changes library validation, patterns, tests, a baseline script,
and documentation only. No schema, persistence, service, or production data
changes are required.

## Changes suitable for review

- Session 3 commits `f3cf3e2` plus the audit-fix follow-up on the working
  branch: all files listed under **Pages or records changed** for the Session 3
  batch. It includes a patch changeset for `@openredaction/core`. Ready with
  the Session 2 batch for the consolidated PR in the week of 2026-12-28.
- Session 2 commits `696c4d0` and `f45a579` on the working branch: Africa
  validation, suite, baseline harness, register/handover and patch changeset.
- Session 1 PR #207 is merged and released; it is not pending review.
- No database changes and no release automation changes are included.

## Changes that must remain on hold

- Any new routine pull request before 2026-12-28, more than one consolidated
  PR per agent per week, or a PR while an agent PR is under review.
- Resource-scaling remediation (indexed overlap lookup) pending maintainer
  decision 5.
- Removing generic "national ID" from `TURKEY_ID` and any generic "national ID"
  context hardening for Saudi, UAE and Israel, pending maintainer decisions
  2/3; the current recommendation is to keep the context.
- Venezuelan RIF checksum enforcement and RIF P/C prefix support, pending
  decision 1.
- Bare "Cédula"/"DNI" classification changes pending decision 3.
- README and docs corrections, pending decision 4.
- Europe pattern work (`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`) and India PAN
  belong to the 11:00 pattern agent; their unmerged branch is not part of this
  batch.
- Any unvalidated performance or security remediation. Potentially exploitable
  findings stay private until the maintainer approves disclosure.
- Any workflow, credential, release, version, or publishing change, which is
  prohibited.

## Security status

- No confirmed exploitable vulnerability in Sessions 2 and 3. Session 3 regexes
  are bounded literal/digit patterns and the new validators are linear;
  catastrophic backtracking or unbounded allocation was not found. The
  resource-scaling finding is triaged as a performance/resource defect, not a
  vulnerability: input is bounded by `maxInputSize` (10 MiB default),
  per-execution regex timeouts and per-pattern match caps remain active, and no
  confidentiality or integrity bypass was found. The Session 3 baseline still
  shows the same three open findings. It is flagged to the maintainer in the
  daily report for a decision on whether untrusted large-input exposure should
  be handled as a security report. No unpublished security details are
  recorded here. Future findings follow the private reporting process in
  [SECURITY.md](../../SECURITY.md).
