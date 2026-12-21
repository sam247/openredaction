# Agent Handover — OpenRedaction Testing and Research

GitHub handover record for the permanent OpenRedaction Testing and Research
Agent. Update this file as part of normal work. Do not store private
information, credentials, or unpublished security details here.

## Handover summary

- **Agent name:** OpenRedaction Testing and Research Agent
- **Runtime:** Freebuff AI coding agent (AI-assisted)
- **Repository:** `sam247/openredaction`
- **Active branch:** `freebuff/574e07ce6dcae9ff480512fc`
- **Latest completed batch commit:** `3e210ef`
  (`3e210ef0e35bccbe74ceb101917d777d342e9876`) —
  `docs: record PR #207 in research register`
- **Date of completed batch:** 2026-12-21
- **Base commit inspected:** `5ccddd4` (`main`, `@openredaction/core` 2.0.7)
- **Research register:**
  [docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md)
- **Handover record:**
  `docs/agent-handover/openredaction-testing-research.md`
- **Routine cadence:** Daily at 10:00 UK time. The Pattern Research & Coverage
  Manager runs at 11:00 UK time.
- **Contribution limit:** At most one consolidated pull request per agent per
  week. Maximum three outstanding agent-generated pull requests. Routine work
  is held while an agent pull request is under review.

The handover record cannot contain the hash of the commit that adds it. The
latest completed batch commit above is the last Session 1 batch before this
handover update, which is committed separately on the active branch.

## Standing instruction updates incorporated (2026-12-21)

Both standing updates are recorded in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md) under **Standing operating
instructions**, and this handover applies them:

1. **Weekly handover and contribution management:** dedicated working branch,
   persistent register, this GitHub handover record, records of completed and
   pending contributions, one consolidated pull request per agent per week,
   no new routine pull request while PR #207 is under review, coordination
   with the 11:00 Pattern Research & Coverage Manager, private security
   reporting, and unchanged release restrictions.
2. **Resource consumption and algorithmic complexity testing:** regular
   assessment of input-size scaling, regex execution, memory allocation,
   detection spans, redaction exceptions, preset consistency, large synthetic
   documents, per-detector resource use, and privacy-preserving failure
   behaviour. Use bounded isolated processes with strict timeouts and memory
   limits, reproducible baselines, and relative scaling measurements. Treat
   potentially exploitable findings as private security reports and never
   weaken detection accuracy or privacy for performance.

Resource consumption and complexity testing has not been run yet. It is
recorded as a next priority in the register.

## Contribution status

- **Completed (Session 1):** PR #207 adds Latin American check-digit validation,
  classification fixes, regression tests, a patch changeset, and the research
  register. PR commits are `265a7b0` (fix, tests, changeset, register) and
  `3e210ef` (register PR record).
- **In this handover update:** this handover file and the standing-instruction
  register updates are committed together on the working branch and pushed to
  PR #207.
- **Pending:** PR #207 maintainer review and merge. No additional
  implementation batch is pending outside PR #207.
- **On hold:** any new routine pull request this week while PR #207 is under
  review. Future routine work must be consolidated under the weekly limit.
- **Coordination:** before the next implementation batch, check for overlap
  with the Pattern Research & Coverage Manager's work to prevent duplicated or
  conflicting changes.

## Pages or records changed

### Session 1 batch (commits `265a7b0`, `3e210ef`)

- `packages/core/src/validators/index.ts` — added five Latin American
  validators.
- `packages/core/src/index.ts` — re-exported the new validators.
- `packages/core/src/patterns/international/latin-america.ts` — enforced
  checksums, fixed precedence and context rules.
- `packages/core/src/patterns/international.ts` — CPF/CNPJ length guards and
  all-same-digit CNPJ rejection.
- `packages/core/tests/latin-america-patterns.test.ts` — new regression suite
  covering 12 international patterns.
- `packages/core/tests/validators.test.ts` — unit tests for the new validators.
- `.changeset/harden-latam-id-check-digits.md` — patch changeset for
  `@openredaction/core`.
- `docs/RESEARCH_REGISTER.md` — created in `265a7b0`; PR #207 recorded in
  `3e210ef`.

### Handover update (this follow-up commit)

- `docs/agent-handover/openredaction-testing-research.md` — new handover
  record (2026-12-21).
- `docs/RESEARCH_REGISTER.md` — added standing instructions, contribution
  record, handover link, expanded resource/complexity priority, and completed
  research entries.

No workflow, credential, or release files were changed in either batch.

## Supporting research

Session 1 hardened Latin American identity and tax identifiers (issue #75
track 1). Detailed sources, confirmed defects, and evidence are in
[docs/RESEARCH_REGISTER.md](../RESEARCH_REGISTER.md).

- **Check-digit sources:** Argentina CUIT/CUIL (ARCA `ValidaCuit.js` /
  LookupTax); Colombia NIT (DIAN Orden Administrativa 4 de 1989); Peru RUC
  (SUNAT / `python-stdnum` `pe/ruc.py`); Ecuador cédula (`python-stdnum`
  `ec/ci.py`); Uruguay cédula (DNIC mod-10 rule); Venezuela RIF format
  (Wikipedia / `python-stdnum` `ve/rif.py`; algorithm not officially
  published). Brazil CPF/CNPJ and Chile RUT were already implemented and
  gained regression tests.
- **Confirmed defects:** five validators did not enforce check digits; CNPJ
  accepted all-same-digit values; CUIT could classify as DNI; RIF could
  classify as cédula; Ecuador cédula could classify as Colombia; the
  "Cédula de ciudadanía" label was not matched.
- **Repository evidence:** 580 patterns (576 unique), 111 default, 96
  government, 76 international. Session 1's 12 newly covered international
  patterns plus 7 covered by the Middle East suite leave 57 international
  patterns without dedicated tests.
- **Workflow safety:** PR events trigger CI and CodeQL only. Publishing requires
  a push to `main`, package version changes, the `npm-publish` environment
  approval, and OIDC trusted publishing. Opening or updating a PR cannot
  publish or release.

## Validation completed

- Core tests: 35 files, 2,127 passed, 35 expected fail (baseline: 34 files,
  2,050 passed, 35 expected fail).
- Core `tsc --noEmit` and Biome lint passed.
- Root `bun run lint` (8/8), `bun run build` (8/8, attw clean),
  `bun run typecheck` (8/8), and `bun run test` (8/8) passed with
  `TURBO_CACHE_DIR=/tmp/turbo-cache`.
- `git diff --check` was clean; the code commit passed pre-commit lint-staged.
- Workflow safety check completed as described above; no workflow files changed.
- No real personal data used; all fixtures are synthetic.

## Validation not completed

- CI results for PR #207 were not checked. The GitHub Actions run for the
  latest commit is expected but unverified.
- The local pre-push hook could not run with the default Turbo cache path (see
  **Container cache limitation**). The equivalent root commands passed with
  the documented override.
- Resource consumption and algorithmic complexity baselines have not been run.
- No maintainer review, merge, version bump, npm publish, tag, or release was
  performed.
- No manual browser or UI validation; Session 1 changes affect core library
  detection and documentation only.

## Container cache limitation

- In this sandbox, `/workspace/.turbo/cache` is not writable
  (`Permission denied (os error 13)`). Root Turbo commands (`lint`, `build`,
  `typecheck`, `test`) and the repo pre-push hook fail when they try to create
  that directory.
- The working override is `TURBO_CACHE_DIR=/tmp/turbo-cache`. All root checks
  pass with it. This is an environment limitation, not a library defect.
- Cloud Git is used to push the working branch. GitHub CI uses its own runner
  cache. Do not change repository workflows or cache configuration for this
  sandbox issue.

## Outstanding approvals

- **PR #207** ([link](https://github.com/sam247/openredaction/pull/207)):
  maintainer review and merge. It is AI-assisted and includes a patch
  changeset. One agent-generated PR is open (limit three).
- **Weekly consolidated pull request:** on hold while PR #207 is under review.
  Only one consolidated PR per agent per week is allowed.

## Outstanding maintainer decisions (four)

1. Enforce the unofficial Venezuelan RIF mod-11 check digit, or keep format
   validation only? (Risk: rejecting exceptional issued RIFs. RIF prefixes P
   and C are also not recognized yet.)
2. When enforcing Turkey, Israel, and Saudi checksums, may the existing
   `middle-east-patterns.test.ts` fixtures be replaced with checksum-valid
   synthetic values?
3. Should ambiguous bare labels (Cédula, DNI) require a country name, or stay
   order-dependent?
4. Should README and docs explain that international patterns are opt-in and
   list validated identifier families?

## Unresolved factual questions

- Venezuela RIF: do any issued RIFs validly fail the common mod-11 rule? Are
  P and C prefixes valid for current RIFs?
- Middle East: which checksum algorithms are authoritative for Israel, Turkey,
  and Saudi Arabia?
- Japan My Number: does the current implementation match the official formula?
- Documentation: which counts and opt-in statements are considered correct for
  `allPatterns`, `internationalPatterns`, and the default preset?

## Database changes required

None. Session 1 and this handover update change library validation, patterns,
tests, and documentation only. No schema, persistence, service, or production
data changes are required.

## Changes suitable for review

- PR #207: commits `265a7b0`, `3e210ef`, and this handover-update commit
  (`docs/agent-handover/openredaction-testing-research.md` plus the register
  updates).
- All changed files listed under **Pages or records changed**.

## Changes that must remain on hold

- Any new routine pull request this week while PR #207 is under review.
- Venezuelan RIF checksum enforcement and RIF P/C prefix support, pending
  maintainer decision 1.
- Middle East checksum enforcement and fixture replacement, pending
  maintainer decision 2.
- Bare "Cédula"/"DNI" classification changes, pending maintainer decision 3.
- README and docs corrections, pending maintainer decision 4.
- Any unvalidated performance or security remediation. Potentially exploitable
  findings stay private until the maintainer approves disclosure.
- Any workflow, credential, release, version, or publishing change, which is
  prohibited.

## Security status

- No confirmed exploitable vulnerability in Session 1. Future findings follow
  the private reporting process in [SECURITY.md](../../SECURITY.md). No
  unpublished security details are recorded here.
