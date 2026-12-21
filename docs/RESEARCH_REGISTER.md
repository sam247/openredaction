# Testing and Research Register

Persistent log for the Testing and Research Agent working on openredaction.
It records inspected architecture, assignments, reproducible findings, tests,
proposed fixes, and next priorities. Update it at the end of each session.

- **Last updated:** 2026-12-21 (Session 1; standing instructions updated)
- **Agent:** OpenRedaction Testing and Research Agent (Freebuff; daily,
  10:00 UK time).
- **Working branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Handover record:**
  [docs/agent-handover/openredaction-testing-research.md](agent-handover/openredaction-testing-research.md)
- **Base commit inspected:** `5ccddd4` (main, `@openredaction/core` 2.0.7)
- **Rules:** synthetic data only; no real personal data; security issues go
  through [SECURITY.md](../SECURITY.md), not public issues or PRs. Do not
  store private information, credentials, or unpublished security details
  here.

## Repository snapshot

- **Monorepo:** Bun 1.3.14 + Turbo. Packages: `core`, `cli`, `react`, `server`,
  `express`, `hono`, `elysia`, `compat` (the `openredaction` umbrella).
- **Tooling:** TypeScript, Vitest, Biome, tsdown, Changesets. Node engine
  `>=20`; CI tests Node 20, 22, 24, 26.
- **Core architecture:** `OpenRedaction` facade → `createDetectionCore` →
  `PatternManager` (category/preset filters, compiled regex cache) and
  `DetectionEngine` (regex loop → validators → false-positive filter → context
  analysis → proximity/domain rules → optional multi-pass/NER; redaction by
  position). Optional subsystems (audit, metrics, RBAC, learning, batch,
  streaming, documents, workers, webhooks, tenancy) live on subpath exports.
- **Patterns:** 580 entries / 576 unique types in `allPatterns`. The default
  detector loads 111. International ID and industry patterns are opt-in via
  `categories` or `patterns`; `categories: ["government"]` loads 96 patterns
  (UK/US government + international).
- **Detection safety controls:** `safeExec` timeout (default 100 ms), pattern
  match cap (10,000 per pattern), `maxInputSize` (10 MiB), custom-pattern regex
  validation, false-positive filter, confidence threshold 0.5, whitelist.
- **Test suites:** 35 core Vitest files. False-positive baselines:
  `technical-false-positives.test.ts` has 0 known lines;
  `everyday-messages-false-positives.test.ts` has 35 `it.fails` rows
  (34 DATE rows and 1 ZIP example, `en-113`) and counts NAME at 46 messages.
  Adapter integration tests exist for express, hono, elysia, react, server.
- **International test coverage before Session 1:** only
  `middle-east-patterns.test.ts`, which exercises 7 of the 10 Middle East
  patterns (Oman, Jordan and Lebanon have no cases). `internationalPatterns`
  has 76 patterns, so 69 had no test coverage before Session 1; after Session 1
  (12 international patterns covered by the new suite plus the 7 Middle East
  patterns), 57 still have no dedicated cases.

## Open issues and pull requests (at session start)

- **Open issues:** #75 (help wanted: improve/expand PII patterns; maintainer
  notes DATE and sentence-opening NAME false positives remain), #140
  (benchmark invitation; maintainer deferred).
- **Open PRs:** #206 (Dependabot CodeQL action bump). 0 agent-generated PRs
  open; limit is 3.
- **Historical fixes reviewed:** #168/#167 (email/IBAN false positives), #177
  → #184 (credit card decimals/IBAN overlap), #188 (technical strings baseline
  87 → 0), #190/#198 (everyday messages, sentence context), #29 (NAME `#`
  context filter), #26 (example-context penalty scoped to EMAIL). Regression
  tests exist in `detector.test.ts`, `financial-patterns.test.ts`,
  `context-analysis.test.ts`, `false-positive-filter.test.ts`,
  `technical-false-positive-guards.test.ts`, `sentence-context-detection.test.ts`.
- **Security history:** public GitHub advisories API returned no advisories.
  `SECURITY.md` (commit `c2ee70c`) adds private vulnerability reporting; issue
  #155 asked where to report. No public CVE was found.

## Release workflow safety check (before first PR)

- `ci.yml` runs on `pull_request` and `push` to `main`: lint, test matrix,
  build + entrypoint assertion, consumer smoke.
- `codeql.yml` runs on PR, `main` push, and weekly schedule.
- `release.yml` and `publish.yml` trigger on `push` to `main` (and manual
  `workflow_dispatch`). `publish.yml` runs only when `packages/*/package.json`
  versions change on `main`, requires the `npm-publish` environment approval,
  and uses OIDC trusted publishing. Opening or updating a PR cannot publish a
  package or create a release. No workflow changes were made.

## Standing operating instructions

Updated 2026-12-21 by maintainer instruction. These apply from this update
onward.

### Weekly handover and contribution management

- Maintain the dedicated working branch
  `freebuff/574e07ce6dcae9ff480512fc`, this register, and the GitHub handover
  record at
  [docs/agent-handover/openredaction-testing-research.md](agent-handover/openredaction-testing-research.md).
- Keep records of completed and pending contributions, test results and
  supporting evidence, and outstanding maintainer decisions.
- Accumulate related research and implementation changes through the week.
  Submit at most one consolidated pull request per agent per week. Do not
  open another routine pull request while an agent-generated pull request is
  under review.
- PR #207 is under review, so no new routine pull request this week. Continue
  research on the working branch instead.
- Coordinate with the 11:00 Pattern Research & Coverage Manager to prevent
  duplicated or conflicting implementation changes. Check for overlapping
  work before the next implementation batch.
- Keep unrelated or unvalidated changes out of the weekly contribution.
  Routine contributions may be consolidated into a single release candidate
  where appropriate; an npm release is not mandatory every week.
- Confirmed security vulnerabilities must use the private reporting process
  in [SECURITY.md](../SECURITY.md) and must not wait for the weekly cycle.
- External community pull requests are unaffected by this process.
- Release restrictions are unchanged: never push to main, merge pull
  requests, publish npm packages, bump versions, create tags or releases,
  trigger publishing, or modify release automation. Claude remains the
  maintainer and release owner.
- Avoid unnecessary commits and CI runs. Update this register and the handover
  record as part of normal work.

### Resource consumption and algorithmic complexity testing

Predictable resource use is a core library quality and security requirement.
Regular assessments must cover:

- algorithmic complexity as input size increases;
- regular expression execution performance;
- excessive memory allocation;
- unbounded detection spans;
- unexpected exceptions during redaction;
- performance consistency across supported presets;
- behaviour on large synthetic documents;
- resource consumption of individual detectors;
- error handling and privacy-preserving failure behaviour.

Use bounded, isolated test processes with strict execution timeouts and memory
limits. Keep reproducible performance baselines. Measure relative performance
scaling, not only absolute timings. For a confirmed defect, add regression
coverage and a focused remediation proposal. Treat potentially exploitable
findings as private security reports until the maintainer approves disclosure;
never publish unpatched vulnerability details in public pull requests, issues,
or this register. Do not weaken detection accuracy or privacy protections to
improve performance.

## Contribution record

| Contribution | Status | Notes |
| --- | --- | --- |
| PR #207 (Session 1) | Open, awaiting maintainer review | AI-assisted; patch changeset; fix, tests, register; handover record in follow-up commit |
| Handover record | In handover update commit (2026-12-21) | `docs/agent-handover/openredaction-testing-research.md` |
| New routine pull request this week | On hold | PR #207 under review; maximum one consolidated PR per agent per week |
| Resource consumption and complexity baseline | Pending | Requirements recorded above; no baseline run yet |

## Session 1 — Latin American check digits and classification (2026-12-21)

### Assignment

Harden Latin American identity and tax identifiers (issue #75 track 1): verify
their check-digit rules against public specifications, add valid/invalid
synthetic fixtures, enforce missing rules, and fix observed classification
overlaps.

### Patterns investigated (13)

`ARGENTINA_CUIT`, `ARGENTINA_DNI`, `CHILE_RUT`, `COLOMBIA_CEDULA`,
`COLOMBIA_NIT`, `PERU_DNI`, `PERU_RUC`, `VENEZUELA_CEDULA`, `VENEZUELA_RIF`,
`ECUADOR_CEDULA`, `URUGUAY_CEDULA`, `BRAZILIAN_CPF`, `BRAZILIAN_CNPJ`.

### Sources used

- Argentina CUIT/CUIL: ARCA `ValidaCuit.js` and LookupTax guide — prefixes
  20/23/24/27/30/33/34, weights 5,4,3,2,7,6,5,4,3,2, check 10 is never issued.
- Colombia NIT: DIAN Orden Administrativa 4 de 1989 — right-to-left weights
  3,7,13,17,19,23,29,37,41; remainder 0/1 maps directly, otherwise 11 − rem.
- Peru RUC: SUNAT / `python-stdnum` `pe/ruc.py` — prefixes 10/15/17/20,
  weights 5,4,3,2,7,6,5,4,3,2, check = `(11 − sum % 11) % 10`.
- Ecuador cédula: `python-stdnum` `ec/ci.py` — provinces 01–24 plus 30/50,
  third digit ≤ 6, weights 2,1,2,1,2,1,2,1,2 with digit-sum for products > 9.
- Uruguay cédula: DNIC mod-10 rule — weights 2,9,8,7,6,3,4 over seven digits,
  check = `(10 − sum % 10) % 10`.
- Venezuela RIF: Wikipedia / `python-stdnum` `ve/rif.py` — letter values
  V=4, E=8, J=12, P=16, G=20, C=12; weights 3,2,7,6,5,4,3,2. The rule is not
  officially published; see maintainer decisions.
- Brazil CPF/CNPJ and Chile RUT rules were already implemented; regression
  tests were added.

### Confirmed defects before the fix

1. `ARGENTINA_CUIT` did not validate the check digit; wrong digits and the
   unissued check-digit-10 case were detected.
2. `COLOMBIA_NIT` did not validate the verification digit.
3. `PERU_RUC` did not validate the check digit.
4. `ECUADOR_CEDULA` did not validate the mod-10 check digit; provinces 30/50
   were rejected and third digit 9 was accepted.
5. `URUGUAY_CEDULA` did not validate the check digit.
6. `BRAZILIAN_CNPJ` accepted all-same-digit values (e.g. `00.000.000/0000-00`).
7. `"Argentina CUIT 30-12345678-1"` was classified as `ARGENTINA_DNI`
   `12345678`: the 8-digit DNI pattern ran first and matched inside the
   hyphenated CUIT. An invalid CUIT could also leak its 8-digit body as a DNI.
8. `"Ecuador cédula: 1712345675"` was classified as `COLOMBIA_CEDULA`;
   `COLOMBIA_CEDULA` accepted any Spanish "cédula" as Colombian.
9. `"Venezuela RIF: V-12345678-1"` was classified as `VENEZUELA_CEDULA`
   `V-12345678`; `VENEZUELA_RIF` also accepted 9 body digits.
10. `COLOMBIA_CEDULA` did not match the common label
    "Cédula de ciudadanía 1020304050" (only "Cédula <digits>").

### Changes delivered

- New exported validators in `packages/core/src/validators/index.ts`:
  `validateArgentinaCUIT`, `validateColombiaNIT`, `validatePeruRUC`,
  `validateEcuadorCedula`, `validateUruguayCedula`; re-exported from
  `packages/core/src/index.ts`.
- `packages/core/src/patterns/international/latin-america.ts`: enforce the new
  validators, require a Colombian signal for `COLOMBIA_CEDULA` (Colombia /
  ciudadanía / `CC`), accept "Cédula de ciudadanía" label, require 8 RIF body
  digits, prevent `V-/E-` RIF values from matching as cédulas, bound
  `ARGENTINA_DNI` against hyphens, and order specific patterns before shorter
  plain-digit patterns.
- `packages/core/src/patterns/international.ts`: length + all-same-digit guard
  for CNPJ; length guard for CPF.
- Tests: new `packages/core/tests/latin-america-patterns.test.ts` (valid,
  invalid, context, precedence, existing CPF/CNPJ/RUT regressions) and new
  validator unit tests in `packages/core/tests/validators.test.ts`.
- Changeset: `.changeset/harden-latam-id-check-digits.md` (patch for
  `@openredaction/core`).

### Test results

- Before: 34 files, 2,050 passed, 35 expected fail.
- After: 35 files, 2,127 passed (+77), 35 expected fail;
  `tsc --noEmit`, Biome, targeted tests pass.
- Root checks pass with `TURBO_CACHE_DIR=/tmp/turbo-cache`: `bun run lint`
  (8/8), `bun run build` (8/8, attw clean), `bun run typecheck` (8/8),
  `bun run test` (8/8). The override is needed only because the sandbox
  cannot write `/workspace/.turbo/cache`; CI uses the default cache path.

### Pull request

- PR #207: https://github.com/sam247/openredaction/pull/207 — open, awaiting
  maintainer review. AI-assisted contribution; patch changeset included.
- Outstanding agent-generated PRs: 1 of 3 (#207).

### Compatibility and limitations

- International patterns are opt-in, so default detection behavior is
  unchanged. For users of `categories: ["government"]` or explicit patterns,
  invalid check digits and misclassified values are no longer returned.
- Venezuelan RIF check digit is intentionally not enforced because SENIAT has
  not published the algorithm and some issued RIFs are reported not to match
  the common mod-11 method. RIF prefixes P and C are not recognized yet.
- Bare "Cédula <10 digits>" remains ambiguous; after the fix it resolves to
  `ECUADOR_CEDULA` when it passes the Ecuador rules (previously it resolved to
  `COLOMBIA_CEDULA`). Explicit country labels classify correctly.
- `ARGENTINA_DNI` without a country name still accepts "DNI" as context; see
  next priorities for cross-country generic-label handling.

## Confirmed issues for future sessions

- **South Africa:** `SOUTH_AFRICA_ID` comment says Luhn checksum, but the
  validator never runs Luhn. Synthetic `9001015000080` (invalid; the Luhn-valid
  digit is `5`) is detected. Date validation only checks ranges, not calendar
  validity.
- **Egypt:** `EGYPT_NATIONAL_ID` regex only allows century `1` or `2`; the
  documented century codes are `2` (1900s) and `3` (2000s). The validator reads
  month from digits 6–7 and day from digits 8–9; the documented layout is
  `[century][YY][MM][DD][governorate][serial][check]`. Check digit algorithm is
  unpublished/optional, so do not enforce it. No tests exist.
- **Israel:** description claims checksum; validator only checks context.
  `123456780` is detected although the Luhn-style valid check digit is `2`.
- **Turkey:** description claims checksum; validator only checks length and
  leading digit. `12345678901` is detected although its TC Kimlik check digits
  should be `55` for the first 10 digits `1234567890`.
- **Saudi Arabia:** description says 10-digit ID; validator lacks the Luhn
  check digit (e.g. `1234567890` is accepted).
- **India:** `INDIAN_AADHAAR` description claims Verhoeff checksum; the code
  explicitly says the checksum is not implemented.
- **New Zealand:** `NEW_ZEALAND_IRD` description says "with check digit"; no
  checksum check and no tests.
- **Japan:** `JAPANESE_MY_NUMBER` checksum implementation needs verification
  against the official formula; no tests.
- **Generic labels:** `"Peru DNI: 12345678"` is classified as `ARGENTINA_DNI`
  because both validators accept generic "DNI" context and Argentina runs
  first. Need country signals or precedence rules.
- **Middle East tests:** `middle-east-patterns.test.ts` fixtures such as
  `1234567890` (Saudi), `123456780` (Israel), `12345678901` (Turkey) do not
  satisfy their documented checksums; update fixtures if checksums are
  enforced.

## Documentation discrepancies

- README says "570+ curated regex patterns" and "570+ PII patterns"; actual
  `allPatterns` is 580 entries / 576 unique types, while the default config
  loads 111. The opt-in status of international and industry patterns is not
  explained in README or docs/site getting-started.
- `docs/site` says "500+ tested regex patterns"; consider aligning counts and
  explaining `categories` / `patterns` options.
- Pattern comments/descriptions contradict implementation for South Africa,
  Israel, Turkey, India (Aadhaar) and New Zealand IRD (see confirmed issues
  above). Saudi Arabia is a missing-validation gap rather than a contradicted
  description. No docs edits were made this session.

## Outstanding maintainer decisions

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs.)
2. When enforcing Turkey/Israel/Saudi checksums, may the existing
   middle-east-patterns test fixtures be replaced with checksum-valid synthetic
   values?
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README/docs explain that international patterns are opt-in and list
   validated identifier families?

## Security findings

- No confirmed exploitable vulnerability in this session. No public GitHub
  security advisories exist. Report future findings privately per
  [SECURITY.md](../SECURITY.md); do not store exploit details here.

## Next research priorities

1. Africa identifiers: South Africa Luhn + calendar date checks; Egypt century,
   date offsets, governorate codes; add first test suite for African patterns.
2. Middle East checksums: Turkey TC Kimlik, Israel Luhn, Saudi Luhn; update
   fixtures; add Qatar/Kuwait/Bahrain/Oman/Jordan/Lebanon tests.
3. Asia-Pacific checksums: India Aadhaar Verhoeff, Japan My Number formula,
   New Zealand IRD mod-11; add tests (no tests exist today).
4. Cross-country generic context: "Peru DNI" vs "Argentina DNI", generic
   "Cédula"; decide disambiguation approach.
5. Adversarial testing: Unicode normalization, fullwidth digits, zero-width
   characters, unusual whitespace, nested/overlapping entities, large inputs.
6. Resource consumption and algorithmic complexity baseline: bounded,
   isolated runs of `packages/core/tests/performance.bench.ts` and the cache
   benchmark; scaling across input sizes and presets, per-detector timing,
   regex safety, memory, redaction exceptions, and privacy-preserving failure
   behaviour; record reproducible baselines here.
7. Docs accuracy: pattern counts, opt-in categories, validation limitations.

## Completed research areas

- Initial architecture, tests, workflow safety, open issues/PRs, security
  history, and release process inspected (Session 1).
- Latin American check-digit enforcement and classification regression coverage
  (Session 1).
- Standing operating instructions recorded: weekly handover and contribution
  management; resource consumption and algorithmic complexity testing
  (2026-12-21).
- Session 1 handover record created at
  `docs/agent-handover/openredaction-testing-research.md` (2026-12-21).
