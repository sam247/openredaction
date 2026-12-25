# Agent Handover — OpenRedaction Testing and Research

GitHub handover record for the permanent OpenRedaction Testing and Research
Agent. Update this file as part of normal work. Do not store private
information, credentials, or unpublished security details here.

## Handover summary

- **Agent name:** OpenRedaction Testing and Research Agent
- **Runtime:** Freebuff AI coding agent (AI-assisted)
- **Repository:** `sam247/openredaction`
- **Active branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Latest completed batch commit:** Session 5 Asia-Pacific remainder (initial
  commit `6b8e144` plus audit-fix follow-up commit, 2026-12-25) on the working
  branch (implementation, tests, extended baseline, register and handover).
  The handover cannot contain the hash of the commit that adds it; find the
  batch with
  `git log --oneline -- docs/agent-handover/openredaction-testing-research.md`.
  Previous completed batches: Session 4 Asia-Pacific `514ce5a` with audit-fix
  follow-up (2026-12-24); Session 3 Middle East `f3cf3e2` with audit-fix
  follow-up `235fa18` (2026-12-23); Session 2 Africa `696c4d0` with `f45a579`
  (2026-12-22); Session 1 merged in `61f8f59`.
- **Current follow-up batch:** Session 5 audit-fix commit (2026-12-25) on the
  working branch: fixed the baseline status row, coverage grammar, tightened
  Thai space grouping to single ASCII spaces, added 14 official-edge
  regression cases, re-ran tests/baseline and updated records. The follow-up
  hash is not self-referential; find it with `git log --oneline -2` (parent
  `6b8e144`). Findings are in the register Session 5 record.
- **Date of completed batch:** 2026-12-25 for Session 5; 2026-12-24 for
  Session 4; 2026-12-23 for Session 3; 2026-12-22 for Session 2; 2026-12-21
  for merged PR #207.
- **Base commit inspected:** `85445e5` (`main`, `@openredaction/core` 2.0.10).
  The branch was synced to main by merge commit `0e5b960` before Session 3
  edits; main did not change during Sessions 4 and 5. `git merge-tree
  --write-tree HEAD origin/main` is clean (exit 0) after Session 5.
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
   baselines and relative scaling measurements. Baselines were run in Sessions
   2, 3, 4 and 5; results are in the register and summarized below.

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
- **Ready on branch, no PR yet (Session 5):** initial commit `6b8e144` plus
  audit-fix follow-up add `THAILAND_NATIONAL_ID` MOD 11 validation with official
  1-4-5-2-1 hyphen/ASCII-space grouping and Thai context, `MALAYSIA_MYKAD`
  calendar date and official JPN state/country place-of-birth code validation
  with no check digit (JPN publishes none; the serial and final digit are not
  checked), `SOUTH_KOREAN_RRN` date and sex/century digit validation with the
  retired pre-2020 check digit removed, the 206-test Asia-Pacific suite (up
  from 100), 7 validator tests, an extended baseline (27 regional detectors,
  five adversarial cases), updated patch changeset, register and handover.
- **Ready on branch, no PR yet (Session 4):** initial commit `514ce5a` plus
  audit-fix follow-up add official Japan My Number check digit enforcement, the
  new 13-digit Japan Corporate Number pattern, New Zealand IRD modulus-11 with
  the 2026 range and leading-zero form, Indonesia NIK province/NIT/date/female-
  offset validation (no published check digit), the 100-test Asia-Pacific
  suite, 12 validator tests, boundary hardening (full-width colon, attached
  and newline guards, `IRD No.`), an extended baseline (24 regional detectors,
  five adversarial cases), a patch changeset, register and handover.
- **Ready on branch, no PR yet (Session 2 and 3):** `696c4d0` plus `f45a579`
  (Africa: South Africa and Egypt validation, context fixes, 83-test suite,
  baseline harness) and `f3cf3e2` plus `235fa18` (Middle East: Saudi/UAE/
  Israel/Turkey checksums, Saudi VAT and UAE TRN patterns, 144-test suite with
  1 expected-fail guard, 12 validator tests). Keep all four batches ready for
  one consolidated PR in the week of 2026-12-28.
- **Open agent-generated PRs:** 0.
- **On hold:** any new routine PR before 2026-12-28; resource-scaling
  remediation pending maintainer decision 5; removing generic "national ID"
  from `TURKEY_ID` (and any Saudi/UAE/Israel/Oman context hardening) pending
  maintainer decision 2/3; Venezuelan RIF decision 1; README/docs decision 4;
  placement of the public Japanese Corporate Number pattern pending decision 6;
  Europe and India work belonging to the pattern agent.
- **Coordination:** the pattern agent branch
  `origin/freebuff/f90b48172fe920147d697392` is at `a567404` (unmerged, no PR):
  `ad01c47` merges main `85445e5`; `2cbf423` adds Europe and India validators
  (`validateGermanTaxId`, `validateFrenchSocialSecurity`, `validatePAN`, plus
  India EPIC, driving licence, passport, ABHA and UAN); `279c969` adds research
  docs; `a567404` applies audit fixes. Their new tests are
  `german-tax-id-pattern.test.ts`, `french-social-security-pattern.test.ts`,
  `india-identifiers.test.ts` and `pan-pattern.test.ts`. The pattern agent owns
  India and Europe; this agent owns the Asia-Pacific batch. Session 4 did not
  edit `docs/pattern-research/*`,
  `docs/agent-handover/openredaction-pattern-coverage.md`,
  `scripts/build-pattern-coverage-register.ts`, their tests or their new
  validators. Session 5 did not edit any pattern-agent file or doc. A trial
  merge of the Session 5 working tree (written to a temporary commit/tree, no
  branch or pattern-agent file edited) reports content conflicts in exactly two
  files: `packages/core/src/index.ts` (validator export list: keep both sides,
  sorted) and `packages/core/src/patterns/international.ts` (validator import
  block: keep our Japan/South Korea imports and their Europe/India imports).
  `packages/core/src/validators/index.ts` auto-merges cleanly (their hunk after
  `validateAadhaar`; our Asia-Pacific validators at the end), and the
  `internationalPatterns` list auto-merges cleanly. Resolution is mechanical;
  rerun lint, typecheck, core tests and the baseline after the merge. Their
  generated coverage register will not list `JAPANESE_CORPORATE_NUMBER`; do not
  edit it in this batch.

## Pages or records changed

### Session 5 batch (initial commit `6b8e144` plus audit-fix follow-up,
2026-12-25)

- `packages/core/src/validators/index.ts` — added
  `validateThailandNationalID` (13 digits, weights 13..2 from the left,
  `(11 - sum mod 11) mod 10`, first digit unrestricted for 00-prefixed foreign
  worker numbers), private `isMalaysiaPlaceOfBirthCode` and
  `validateMalaysiaMyKad` (12 digits, calendar date, JPN place-of-birth code
  ranges, no check digit), and `validateSouthKoreanRRN` (13 digits, sex/century
  digit 1-4, calendar date with 1900s/2000s century, no check digit).
- `packages/core/src/index.ts` — re-exported all three validators.
- `packages/core/src/patterns/international/southeast-asia.ts` —
  `THAILAND_NATIONAL_ID` enforces the validator, accepts compact, 1-4-5-2-1
  hyphen and single ASCII-space grouping, rejects attached/spaced/newline/tab/
  non-breaking-space runs, requires Thai/ID context; `MALAYSIA_MYKAD` enforces
  the validator,
  accepts compact or 6-2-4 hyphenated values, requires
  Malaysia/MyKad/Kad Pengenalan context, and rejects generic IC/national ID and
  Singapore NRIC context; comments updated.
- `packages/core/src/patterns/international.ts` — `SOUTH_KOREAN_RRN` enforces
  the validator, context
  `korea|korean|주민등록번호|\brrn\b|resident registration number`, accepts
  compact or 6-7 hyphenated values, rejects attached/spaced/newline grouping;
  import updated.
- `packages/core/tests/asia-pacific-patterns.test.ts` — extended from 100 to
  206 tests (192 initial + 14 audit-fix cases) with Thailand, Malaysia and
  South Korea blocks (official and synthetic fixtures, 00-prefixed Thai
  foreign-worker number, place-code range boundaries, leap-day dates, retired
  checksum, sex digit 2, tab/non-breaking-space grouping rejection, value
  boundaries, context and redaction, classification/integration, 150 near-miss
  lines per pattern including 7 Asia-Pacific patterns under 1,000 ms).
- `packages/core/tests/validators.test.ts` — added 7 tests for the three new
  validators (89 -> 96 tests in the file).
- `.changeset/harden-asia-pacific-id-validation.md` — updated patch changeset
  for `@openredaction/core`.
- `scripts/resource-baseline.mjs` — added three Asia-Pacific detectors (24 ->
  27 regional detectors), fixture entries, three near-miss lines to the
  Asia-Pacific adversarial block (194,000 bytes; Thai near-miss label "Thai
  ID" avoids unlocking the existing Oman pattern through generic "national ID"
  context).
- `docs/RESEARCH_REGISTER.md` — Session 5 record, official sources, defects,
  branch readiness and conflict forecast, baseline table/comparison, counts,
  decisions and priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

### Session 4 batch (initial commit `514ce5a` plus audit-fix follow-up,
2026-12-24)

- `packages/core/src/validators/index.ts` — added `validateJapaneseMyNumber`
  (12 digits, Ordinance No. 85 weights 6,5,4,3,2,7,6,5,4,3,2 from the left,
  remainder 0 or 1 gives 0, otherwise 11 - remainder),
  `validateJapaneseCorporateNumber` (13 digits, base from the right with
  alternating 1,2 weights, 9 - mod 9, first digit),
  `validateNewZealandIRD` (8/9 digits, range 10,000,000-200,000,000, left-pad
  base to 8 digits, primary and secondary mod-11 weights) and
  `validateIndonesiaNIK` (16 digits, 38 province codes or NIT 99 prefix,
  DDMMYY calendar date, female +40 day offset; no check digit).
- `packages/core/src/index.ts` — re-exported all four validators.
- `packages/core/src/patterns/international.ts` — `JAPANESE_MY_NUMBER`
  enforces the validator, fixes context to
  `my[\s.-]?number|japan(?:ese)?|マイナンバー|個人番号` and adds boundary
  guards: single horizontal-space 4-4-4 grouping, a leading digit lookahead
  for linear whitespace scanning, and rejection of attached letter/digit/
  hyphen runs, spaced or hyphenated trailing digits and newline grouping; adds
  `JAPANESE_CORPORATE_NUMBER` (`[JP_CORPORATE_NUMBER_{n}]`, priority 85,
  medium, explicit Corporate Number / Houjin Bangou / 法人番号 label with
  ASCII or full-width colon, optional 1-4-4-4 grouping, single-line label and
  grouping, trailing-digit rejection); adds it to `internationalPatterns`
  after `JAPANESE_MY_NUMBER`. It stays beside `JAPANESE_MY_NUMBER` to keep the
  Japan block together and limit merge-conflict surface; a regional module is
  deferred.
- `packages/core/src/patterns/international/oceania.ts` — `NEW_ZEALAND_IRD`
  enforces the validator; accepts compact or grouped 8/9-digit values after an
  IRD label (including `IRD No.` and `IRD No.:`), restricts labels and grouping
  to one line, rejects attached or spaced trailing digits, and uses `\bnz\b`
  context; comment/description updated.
- `packages/core/src/patterns/international/southeast-asia.ts` —
  `INDONESIA_NIK` enforces the validator; context requires Indonesia/
  Indonesian, `\bnik\b`, `\bnit\b`, Nomor Induk or `\bktp\b`; generic
  "national ID" removed; value boundaries reject attached longer digit runs;
  comment updated.
- `packages/core/tests/asia-pacific-patterns.test.ts` — new 100-test suite for
  all four patterns (official and synthetic fixtures, check digit 0 cases,
  leading-zero IRD forms, 2026 upper range, NIT, dates, full-width colon,
  `IRD No.` labels, attached/spaced/newline boundary rejections, context/
  redaction, classification/integration, 600 near-miss lines under 1,000 ms).
- `packages/core/tests/validators.test.ts` — added 12 tests for the four new
  validators (77 -> 89 tests in the file).
- `.changeset/harden-asia-pacific-id-validation.md` — patch changeset for
  `@openredaction/core`.
- `scripts/resource-baseline.mjs` — added four Asia-Pacific detectors, fixture
  entries, a 1,000-repeat Asia-Pacific near-miss adversarial case (109,000
  bytes) and an Asia-Pacific detector table; `RECORD` unchanged; now 24
  regional detectors and five adversarial cases; table column widths grow with
  the longest detector or case name.
- `docs/RESEARCH_REGISTER.md` — Session 4 record, sources, defects, baseline
  table/comparison, counts, decisions and priorities.
- `docs/agent-handover/openredaction-testing-research.md` — this handover.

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

Session 5 completed the Asia-Pacific remainder and PR readiness (issue #75 track
1 continuation). Detailed sources, defects and evidence are in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **Thailand national ID:** DOPA/Ministry of Social Development and Human
  Security data standard: 13 digits, digit 1 person category, digits 2-5
  registration office, digits 6-12 sequence, digit 13 check digit —
  https://datastandard.m-society.go.th/datatable/index/1; DOPA page
  https://multi.dopa.go.th/secofdopa/news/cate10/view207; DOPA STAT-BORA
  https://stat.bora.dopa.go.th/fop/pid13.htm. OECD TIN guide for Thailand:
  digit 13 is the check digit calculated with the same method as DOPA
  13-digit numbers —
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/thailand-tin.pdf;
  Revenue Department notice https://www.rd.go.th/46203.html. The MOD 11
  formula weights the first 12 digits 13..2 and uses
  `(11 - (sum mod 11)) mod 10` (remainder 0 gives 1, remainder 1 gives 0).
  DOPA data standard example `3-1006-02602-43-6`; worked example
  `1-2345-67890-12-1` (Thai university course PDF
  https://nawin.ece.engr.tu.ac.th/cn102/problem/a12/thai_id.pdf). BORA
  regulation for registered foreign workers assigns 00-prefixed 13-digit
  numbers with a check digit —
  https://bora.dopa.go.th/wp-content/uploads/2022/01/rules61.pdf; the first
  digit is not restricted. Limitation: no located official DOPA page prints
  the weights; the published formula is enforced per the assignment.
- **Malaysia MyKad:** National Registration Act 1959 and National Registration
  Regulations 1990 define the 12-digit number (JPN presentation at UNESCAP,
  9 September 2025: YYMMDD birth date, two-digit birth state/country code,
  four-digit system-generated identifier) —
  https://www.unescap.org/sites/default/d8files/event-documents/StatsCafe_UI_in_Civil_Registration_9Sep2025.pdf.
  JPN state code table (01-16, 21-59, 82 state unknown) —
  https://www.jpn.gov.my/en/information-2/state-code; JPN country code table
  (60-68, 71, 72, 74-79, 83-93, 98, 99) —
  https://www.jpn.gov.my/en/information/country-code. Inland Revenue Board of
  Malaysia TIN note (`YYMMDD-PB-###G`, examples `770625-01-5324` and
  `830913-13-5679`, final digit odd/even gender) —
  https://phl.hasil.gov.my/pdf/pdfam/MALAYSIA_TIN_NUMBER_AND_TIN_REGISTRATION_02122020.pdf.
  JPN publishes no check digit; validation covers shape, calendar date,
  place-of-birth code and Malaysian context only. Serial and final digit are
  not checked; codes absent from the JPN tables (00, 17-20, 69, 70, 73, 80,
  81, 94-97) are rejected.
- **South Korea RRN:** Resident Registration Act Enforcement Rule Article 2
  (13 digits showing birth date, sex, etc.; 2020-10-05 amendment removed
  region) —
  https://www.law.go.kr/LSW/lsInfoR.do?chrClsCd=010202&efYd=20261029&lsiSeq=285757
  and https://www.law.go.kr/LSW/lsRvsDocInfoR.do?chrClsCd=010202&lsiSeq=222265;
  MOIS press release 2019-12-17 —
  https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=74731;
  Government briefing 2020-05-25 —
  https://www.korea.kr/briefing/policyBriefingView.do?newsId=148872723;
  Resident Registration Number Change Committee —
  https://www.rrncc.go.kr/frt/biz/contents/0000000104/getContents.do.
  Sex/century digit mapping (1/2 1900s, 3/4 2000s; foreigners 5-8):
  https://m.korea.kr/news/policyNewsView.do?newsId=148818721 and OECD TIN
  guide Korea
  https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/aeoi/korea-tin.pdf.
  The six digits after the sex digit are random since October 2020, so the
  retired mod-11 check digit is not enforced and digits 5-8 are not matched.
- **Why South Korea was the third identifier:** it was a queued Asia-Pacific
  entry with no dedicated tests, and its validator rejected valid
  post-October-2020 numbers under the retired checksum; official rules give
  date and sex/century digit constraints that can be enforced without a check
  digit.
- **Confirmed Session 5 defects:** Thailand accepted generic "national ID" and
  broad Thai words, only matched 13 compact digits (not official grouping) and
  could match inside longer attached/spaced runs; Malaysia checked only range
  dates (accepting 31 April and 29 February in non-leap years), ignored
  place-of-birth codes, used generic `ic number` context, allowed spaces/
  newlines as separators, and had no tests; South Korea enforced the retired
  pre-2020 checksum and rejected valid random-digit numbers, allowed
  whitespace separators and `rrn` substring context, and had no tests.
- **Repository evidence:** 583 patterns / 579 unique in `allPatterns` on this
  branch (main `85445e5`: 580 / 576), 111 default, 99 government, 79
  international; 40 core test files (2,726 passed, 36 expected fail).
  Sessions 1-5 plus Aadhaar leave 39 of 79 international patterns without
  dedicated cases.
- **Branch readiness:** `origin/main` unchanged at `85445e5` and
  `git merge-tree --write-tree HEAD origin/main` exit 0; pattern agent branch
  at `a567404` has content conflicts only in `packages/core/src/index.ts`
  (export list) and `packages/core/src/patterns/international.ts` (import
  block); `validators/index.ts` and pattern list auto-merge.

Session 4 hardened Asia-Pacific identifiers (issue #75 track 1 continuation).
Detailed sources, defects and evidence are in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **Japan My Number (individual):** Cabinet Order No. 155 of 2014, Article 6
  (11 digits + trailing check digit) —
  https://laws.e-gov.go.jp/law/426CO0000000155; Ordinance No. 85 of 2014,
  Article 5 (weights 6,5,4,3,2,7,6,5,4,3,2 from the left; remainder 0 or 1
  gives 0, otherwise 11 - remainder) —
  https://laws.e-gov.go.jp/law/426M60000008085. Official worked example
  `123456789018`; `python-stdnum` cross-check `621498320257`. Old code used a
  Luhn-like mod-10 rule and rejected the official example; now fixed.
- **Japan Corporate Number (法人番号):** National Tax Agency publication site:
  https://www.houjin-bangou.nta.go.jp/shitsumon/shosai.html?selQaId=00007 and
  PDFs `houjinbangounokousei.pdf` / `checkdigit.pdf`; 13 digits, 12-digit base
  with leading check digit 1-9 = 9 - (Σ Pn×Qn mod 9), weights 1 (odd) and 2
  (even) from the right of the base; legal basis Cabinet Order No. 155/2014
  Article 35 and Ministry of Finance Ordinance No. 70/2014 Article 2. Examples
  `8700110005901` and NTA's own `7000012050002`. This is a public identifier;
  detection requires an explicit label (ASCII or full-width colon); placement
  is maintainer decision 6. It stays beside `JAPANESE_MY_NUMBER` in
  `international.ts`; a regional module is deferred (see register).
- **New Zealand IRD:** Inland Revenue Payroll calculations and business rules
  specification (2026-2027) section 5 and Payday Filing File Upload
  Specification 2026-2027 section 5.8: 8 or 9 digits (7/8-digit base + trailing
  check digit); range 10,000,000-200,000,000; pad base to 8 digits with a
  leading zero; primary weights 3,2,7,6,5,4,3,2; secondary weights
  7,4,3,2,5,2,7,6 when the check digit would be 10; a second 10 is invalid;
  examples `49091850`, `35901981`, `49098576`, `136410132` (invalid
  `136410133`, `9125568`). Upper limit rose from 150,000,000 in 2026 (IRD news
  10 February 2026); 8-digit numbers take a leading zero in 9-digit fields.
- **Indonesia NIK:** PP No. 40 of 2019 Articles 31-32 (16 digits: 6-digit
  region code, DDMMYY birth date with +40 for women, 4-digit serial; NIT for
  citizens abroad = 99 + 3-digit country code + 1-digit representative code):
  https://peraturan.go.id/files/pp40-2019bt.pdf. Province codes 11-96 for the
  38 provinces per Kepmendagri 300.2.2-2138 of 2025. No published check digit;
  shape, province/NIT prefix, calendar date, female offset and context only.
  Chosen as the third identifier from the coverage queue; regency/district/
  country/representative codes and the serial are not validated.
- **Confirmed Session 4 defects:** wrong Luhn-like My Number checksum (rejected
  official `123456789018`, accepted `123456789012`); `my.number` wildcard and
  spaced-number window; no Corporate Number pattern; NZ IRD check digit,
  range, leading-zero and grouped display missing; Indonesia NIK province/
  date/offset missing with `nik` substring and generic "national ID" context.
- **Repository evidence:** 583 patterns / 579 unique in `allPatterns` on this
  branch (main `85445e5`: 580 / 576), 111 default, 99 government (main 96), 79
  international; 40 core test files (2,613 passed, 36 expected fail).
  Sessions 1-4 plus Aadhaar leave 42 of 79 international patterns without
  dedicated cases.

Session 3 hardened Middle East identifiers (issue #75 track 1 continuation);
its sources remain recorded below and in the register.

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
- **Session 3 repository evidence (at the time):** 582 patterns / 578 unique
  in `allPatterns` on this branch (main `85445e5`: 580 / 576), 111 default, 98
  government (main 96), 78 international. Session 1's 12 Latin American patterns, Session 2's 8 African
  patterns, Session 3's 12 Middle East patterns and Aadhaar (PR #208) leave 45
  of 78 international patterns without dedicated cases.
- **Workflow safety:** PR events trigger CI and CodeQL only. Publishing requires
  a push to `main`, package version changes, the `npm-publish` environment
  approval, and OIDC trusted publishing. Opening or updating a PR cannot
  publish or release.

## Resource consumption and complexity baseline

Final run on 2026-12-25 (Session 5, Run 3, after the audit-fix regex change)
with Node v24.22.1, `--max-old-space-size=256`, 30,000 ms timeout per isolated
case, true median of 2-3 runs. Reproduction:
`(cd packages/core && bun run build) && node scripts/resource-baseline.mjs`.
Full table and the Run 2 comparison are in the register. The script reports 27
regional detectors (8 African + 12 Middle East + 7 Asia-Pacific) and five
adversarial cases; `RECORD` is unchanged. Run 1 (before the near-miss label
change) returned default exponent 1.24 from an outlying 16 KiB median of
82.58 ms and 1,000 `OMAN_CIVIL_ID` detections in the Asia-Pacific near-miss
case. Run 2 (initial commit `6b8e144`) and Run 3 both had 0 detections in that
case. The VM showed large run-level variance and Run 3 was slower at every
size; no speedup is claimed.

- **Scaling (Run 3):** default 16 KiB -> 256 KiB: 66.48 ms -> 1,999.07 ms
  (1 MiB timed out at 30 s; incomplete 3/4). Government: 32.23 ms -> 62.35 ms
  -> 1,186.53 ms -> 13,805.44 ms (exponent 1.46; 4x steps 1.93x, 19.03x,
  11.64x). `all` completed 16 KiB, 64 KiB and 256 KiB (74.68, 260.29,
  6,180.26 ms) but 1 MiB exceeded the 30 s timeout. Run 2 gave default 35.41 ms
  -> 13,872.19 ms (exponent 1.44; steps 7.00x, 8.53x, 6.56x), government 20.00
  ms -> 11,314.19 ms (exponent 1.52; steps 2.88x, 14.70x, 13.36x), and `all`
  39.99 -> 4,944.46 ms at 256 KiB with 1 MiB timeout. Default/government
  exponents exceeded the 1.30 budget in both runs where measured.
- **Change vs Session 4:** Run 2 absolute timings were mixed (default 16 KiB
  29.83 -> 35.41 ms, 1 MiB 12,034.43 -> 13,872.19 ms; government 16 KiB 22.90
  -> 20.00 ms, 1 MiB 11,366.54 -> 11,314.19 ms); Run 3 was slower everywhere
  under environment load. `RECORD` is unchanged, so detection counts are
  unchanged. Peak RSS Run 3: default 80.1 -> 111.4 MiB at 256 KiB; government
  78.0 -> 265.5 MiB at 1 MiB; all 80.7 -> 125.9 MiB at 256 KiB (Run 2 at 1
  MiB: 187.8 default, 215.8 government; all 125.0 at 256 KiB). No speedup is
  claimed.
- **Asia-Pacific detectors (Run 3):** all 7 returned 500/500 detections;
  median 12.99-19.75 ms for 500 candidates (25.97-39.50 ms/1k); peak RSS
  72.2-73.0 MiB. `JAPANESE_MY_NUMBER` 17.43 ms (34.86 ms/1k);
  `JAPANESE_CORPORATE_NUMBER` 15.33 ms (30.66 ms/1k); `NEW_ZEALAND_IRD`
  13.81 ms (27.62 ms/1k); `INDONESIA_NIK` 12.99 ms (25.97 ms/1k);
  `THAILAND_NATIONAL_ID` 19.75 ms (39.50 ms/1k); `MALAYSIA_MYKAD` 13.65 ms
  (27.29 ms/1k); `SOUTH_KOREAN_RRN` 13.23 ms (26.47 ms/1k). Run 2 range:
  12.15-23.96 ms (24.30-47.92 ms/1k).
- **Middle East and African detectors (Run 3):** all 12 Middle East returned
  500/500 (13.72-25.47 ms; 27.43-50.94 ms/1k; RSS 72.4-73.9 MiB); all 8
  African returned 500/500 (11.97-27.17 ms; 23.95-54.33 ms/1k; RSS 72.2-74.9
  MiB).
- **Adversarial (Run 3, government):** 1 MiB digit run 135.41 ms, 0 detections;
  2,500 near-miss ID pairs 39.72 ms, 0 detections; 1 MiB letter run 50.39 ms,
  0 detections; 1,250 Middle East near-miss blocks (220,000 bytes) 57.21 ms,
  0 detections; 1,000 Asia-Pacific near-miss blocks (194,000 bytes) 61.68 ms,
  0 detections; peak RSS 59.5-73.6 MiB (Run 2: 106.99, 35.78, 44.58, 58.91,
  63.60 ms, all 0 detections).
- **Failure behaviour:** oversized input blocked; error sanitized (no input
  echo); redaction removes the synthetic email. All true.
- **Near-miss context finding:** the added "Thai national ID" label in the
  near-miss block put "national ID" within 50 characters of the 8-digit IRD
  line (`IRD number: 49091851`), so the existing `OMAN_CIVIL_ID` pattern
  claimed it (1,000 detections in the first run). The fixture label changed to
  "Thai ID"; the rerun had 0 detections. This is a pre-existing generic-context
  false positive in `OMAN_CIVIL_ID`, not changed in Session 5 (Middle East
  validators are out of scope); recorded in the register.
- **Finding and proposal:** multi-pattern scaling remains superlinear, `all`
  1 MiB times out in both runs, and default 1 MiB also timed out in Run 3
  under load (it completed in about 12-14 s in Session 4, Run 2 and the
  Session 5 initial baseline build). A CPU profile of the default 256 KiB case in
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

- Session 5 targeted tests after audit fixes:
  `tests/asia-pacific-patterns.test.ts` (206 tests) and
  `tests/validators.test.ts` (96 tests) — 302 passed (initial run 288). Core
  suite after audit fixes: 40 files, 2,726 passed, 36 expected fail (2,762
  total; +113 passed vs Session 4; initial full run 2,712 passed).
  Timing-sensitive checks in `tests/redaction-resource-limits.test.ts` failed
  intermittently under shared-VM load (an earlier ratio 10.21 vs < 10; after
  the audit fixes an EMAIL dot-scan 170 ms and ratio 10.82 vs < 10); the file
  passed 31/31 on isolated reruns and the full core run and root test retry
  passed. Core `tsc --noEmit` and Biome lint passed (Biome auto-formatted two
  changed files first), core build and attw passed after the audit fixes. Root
  checks with `TURBO_CACHE_DIR=/tmp/turbo-cache`: lint 8/8, build 8/8,
  typecheck 8/8 after the audit fixes; root test 8/8 on retry (build before
  typecheck).
- Independent audit of Session 5 completed on 2026-12-25 on initial commit
  `6b8e144`: no blocking defect; targeted and full core tests matched; extra
  probes verified Thai official and 00-prefixed numbers, both Malaysian
  final-digit parities, rejected place codes, Korean sex digit 2 and both
  retired-checksum outcomes, merge-tree claims and baseline fixture/byte
  values. Findings fixed in the audit-fix follow-up commit: corrected the
  register contribution-table baseline status, added the missing "and" in the
  coverage paragraph, tightened Thai space grouping to single ASCII spaces
  with tab/non-breaking-space rejection tests, added 14 official-edge
  regression cases (Thai 00-prefixed foreign-worker values, Korean sex digit 2,
  nine Malaysian place-code boundaries), updated counts and re-ran the
  bounded baseline. Deferred suggestions: explicit Malaysia place-of-birth
  code table/set, shared boundary-guard helper and validator/pattern file
  split.
- `scripts/resource-baseline.mjs` ran every bounded case after the Session 5
  changes and again after the audit fixes (Run 3): failure behaviour checks
  passed; all 27 regional detectors returned 500/500 detections; the
  Asia-Pacific near-miss case (194,000 bytes) had 0 detections; default and
  `all` 1 MiB timed out, government exponent 1.46 exceeded the 1.30 budget,
  so the script exited 1 while those findings remain open. Run 2 (initial
  commit) gave default 1.44 / government 1.52 exponents and `all` 1 MiB
  timeout; Run 1 (before near-miss label change) gave default 1.24 from an
  outlying 16 KiB median and 1,000 `OMAN_CIVIL_ID` false positives; the label
  change to "Thai ID" resolved the detections (recorded in the register).
- Session 4 targeted tests: `tests/asia-pacific-patterns.test.ts` (100 tests)
  and `tests/validators.test.ts` (89 tests) — 189 passed. Core suite: 40 files,
  2,613 passed, 36 expected fail (2,649 total; +112 passed vs Session 3). Core
  `tsc --noEmit`, Biome lint, core build and attw passed. Root checks with
  `TURBO_CACHE_DIR=/tmp/turbo-cache` rerun after audit fixes: lint 8/8, build
  8/8, typecheck 8/8, test 8/8 (build before typecheck).
- Independent audit of Session 4 completed on 2026-12-24 on initial commit
  `514ce5a`: no blocking defect; checksum logic correct; 5,000 randomised
  values per validator cross-checked against separate implementations with 0
  mismatches. Findings fixed in the audit-fix follow-up commit: full-width
  colon for Corporate Number; stronger value boundaries and horizontal-only
  grouping across all four patterns (plus a fast leading digit guard, checked
  with 0.5-1 MiB whitespace inputs under 500 ms); `IRD No.` / `IRD No.:`
  labels; baseline table column alignment; 20 new suite cases; stale register
  text, counts and handover fields updated. Deferred suggestions: regional
  module refactor for Corporate Number and validator file split.
- `scripts/resource-baseline.mjs` ran every bounded case after the audit fixes;
  failure behaviour checks passed; all 24 regional detectors returned 500/500
  detections; the Asia-Pacific near-miss case (109,000 bytes) had 0 detections;
  `all` 1 MiB hit the 30 s timeout and default/government exceeded the 1.30
  exponent budget, so the script exited 1 while those findings remain open.
- No real personal data used; all fixtures are synthetic or published
  documentation examples.
- Workflow safety check remains as recorded in Session 1; no workflow files
  changed.

## Validation not completed

- No CI or CodeQL run for the Session 5 commits: no PR is opened and branch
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
- No manual browser or UI validation; Session 5 changes affect core library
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
  (Session 2 Africa + Session 3 Middle East + Session 4 Asia-Pacific + Session
  5 Asia-Pacific remainder). Do not open it before 2026-12-28.
- **Resource-scaling remediation:** maintainer approval of the indexed
  overlap-lookup proposal and its batch placement (decision 5).
- **PR #207:** merged and released; no approval outstanding.
- **Existing maintainer decisions 1-6:** see below.

## Outstanding maintainer decisions (six)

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
6. Keep `JAPANESE_CORPORATE_NUMBER` (a public business identifier published
   freely by the National Tax Agency) in the opt-in international/government
   patterns, or exclude public business identifiers from PII detection?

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
- New Zealand IRD upper limit: the 2026-2027 specification and the 10 February
  2026 IRD news use 200,000,000, while the 2025 specification and older guides
  use 150,000,000. Is 200,000,000 the limit for the current period? It is
  enforced as the 2026 limit.
- Indonesia NIK: PP 40/2019 publishes no check digit and does not state whether
  serial 0000 is invalid (a local Dukcapil page says serials start at 0001);
  NIT country and representative codes have no public lookup table. Should
  serial 0000 be rejected, and are those codes validated elsewhere?
- Thailand national ID: DOPA and OECD confirm digit 13 is a check digit but no
  located official DOPA page prints the weights 13..2 and formula; is the
  published method the authoritative official formula? First-digit personnel
  categories (1-8, plus 00-prefixed foreign-worker numbers) are not enforced.
- Malaysia MyKad: JPN publishes no check digit; the IRB TIN note documents
  odd/even final-digit gender parity. Should parity be enforced, or stay
  shape/date/state/context only? The leap-year check treats YY as 2000+YY, so
  a 29 February 1900-equivalent date is accepted; should a pivot be added?
- South Korea RRN: should foreigner/overseas sex digits 5-8 be matched in a
  separate pattern, and are the same century rules official for them? Future
  birth dates are not rejected.
- Documentation: which counts and opt-in statements are considered correct for
  `allPatterns`, `internationalPatterns`, and the default preset?

## Database changes required

None. Session 5 changes library validation, patterns, tests, a baseline script,
and documentation only. No schema, persistence, service, or production data
changes are required.

## Changes suitable for review

- Session 5 commits (commit that adds this handover plus audit-fix follow-up
  if any) on the working branch: all files listed under **Pages or records
  changed** for the Session 5 batch. It includes an updated patch changeset for
  `@openredaction/core`. Ready with the Session 2, Session 3 and Session 4
  batches for the consolidated PR in the week of 2026-12-28.
- Session 4 commits (initial commit `514ce5a` plus audit-fix follow-up) on
  the working branch: all files listed under **Pages or records changed** for
  the Session 4 batch. It includes a patch changeset for `@openredaction/core`. Ready with
  the Session 2, Session 3 and Session 5 batches for the consolidated PR in the week of
  2026-12-28.
- Session 3 commits `f3cf3e2` plus `235fa18` on the working branch: Middle East
  validation, suite, baseline extension, register/handover and patch
  changeset.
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
- Placement of the public Japanese Corporate Number pattern pending decision 6.
- Regional-module refactor for `JAPANESE_CORPORATE_NUMBER` and validator file
  split (audit suggestions deferred; rationale recorded in the register).
- Europe pattern work (`GERMAN_TAX_ID`, `FRENCH_SOCIAL_SECURITY`) and India
  work (PAN, EPIC, driving licence, passport, ABHA, UAN) belong to the 11:00
  pattern agent; their unmerged branch is not part of this batch.
- Any unvalidated performance or security remediation. Potentially exploitable
  findings stay private until the maintainer approves disclosure.
- Any workflow, credential, release, version, or publishing change, which is
  prohibited.

## Security status

- No confirmed exploitable vulnerability in Sessions 2-5. Session 3, Session 4
  and Session 5 regexes are bounded literal/digit patterns with short
  lookarounds, and the new validators are linear; catastrophic backtracking or
  unbounded allocation was not found. The resource-scaling finding is triaged
  as a performance/resource defect, not a vulnerability: input is bounded by
  `maxInputSize` (10 MiB default), per-execution regex timeouts and per-pattern
  match caps remain active, and no confidentiality or integrity bypass was
  found. The Session 5 baseline still shows the same three open findings; it
  also exposed a non-security generic-context false positive in
  `OMAN_CIVIL_ID` (recorded in the register). The scaling finding is flagged to
  the maintainer in the daily report for a decision on whether untrusted
  large-input exposure should be handled as a security report. No unpublished
  security details are recorded here. Future findings follow the private
  reporting process in [SECURITY.md](../../SECURITY.md).
