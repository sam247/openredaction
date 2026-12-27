# Pattern research register

Persistent workspace for pattern research under GitHub issue
[#75](https://github.com/sam247/openredaction/issues/75) ("Help wanted: Improve
and expand PII pattern coverage").

The OpenRedaction Testing & Research Agent owns independent testing,
benchmarking, security regression research and library reliability. This
workspace owns pattern research, pattern implementation and international
identifier coverage. Both agents share a maximum of three outstanding
agent-generated implementation pull requests.

Routine runs daily at 11:00 UK time, after the Testing & Research Agent runs
at 10:00. Implementation changes accumulate through the week and go out in at
most one consolidated pull request per agent per week. The shared handover
record is
[`docs/agent-handover/openredaction-pattern-coverage.md`](../agent-handover/openredaction-pattern-coverage.md).

## Files

| File | Purpose | Editing |
| --- | --- | --- |
| [`coverage-register.md`](coverage-register.md) | Inventory of every runtime pattern in `allPatterns`: identifier, country/region, family, implementation, reference, validation/checksum, test coverage, limitations, status, last review, proposed improvements, issues/PRs. | Generated. Do not edit by hand. |
| [`coverage-metadata.json`](coverage-metadata.json) | Researched metadata overlay keyed by pattern type. If maintainers adopt metadata on `PIIPattern` (issue #75 discussion), this overlay is the migration source. | Edit by hand, then regenerate the coverage register. |
| [`missing-identifiers.md`](missing-identifiers.md) | Separate register of missing identifiers and the triage queue for existing-pattern improvements. | Edit by hand. |
| [`validator-designs.md`](validator-designs.md) | Validator notes, confirmed rules, synthetic test plans, primary sources and open questions for implemented and design-only Europe and India identifiers. | Edit by hand. |
| [`session-log.md`](session-log.md) | Dated record of daily assignments, sources, test results and the next assignment. | Append one section per session. |
| [`agent-handover/openredaction-pattern-coverage.md`](../agent-handover/openredaction-pattern-coverage.md) | Shared weekly handover record for maintainers and the Testing & Research Agent: active branch, latest batch commit, records changed, evidence, validation gaps, approvals, factual questions, review-ready and held changes. | Update in normal work without unnecessary commits or CI runs. No private information, credentials or unpublished security details. |

## Generating the coverage register

Run from the repository root:

```bash
bun run scripts/build-pattern-coverage-register.ts
```

The script:

- reads `allPatterns` from `packages/core/src/patterns`;
- scans pattern source files for implementation paths and validator presence;
- scans test files for pattern identifiers named in tests;
- merges `coverage-metadata.json`;
- adds new pattern identifiers automatically as `unreviewed`;
- exits non-zero if the metadata overlay names a pattern that no longer exists
  or a `reviewed` entry lacks `reference`, `validation` or `lastReviewed`;
- uses the metadata `region` for section headings when present.

Always regenerate at the start of a session and check the diff. A newly added
pattern appears automatically; review it and add researched metadata when it
becomes the day's assignment.

## Daily routine

1. Run the register generator and inspect the diff.
2. Choose one bounded assignment from `missing-identifiers.md` (missing
   identifier, triage-queue item, a country, or an identifier family).
3. Confirm the work is not already covered by an open issue or pull request.
4. Research authoritative sources and record URLs and research dates.
5. Change implementation only where research and synthetic tests show a
   meaningful improvement.
6. Add or extend tests (valid, invalid, boundary, formatting, false positive,
   false negative, checksum/validator, resource consumption).
7. Update `coverage-metadata.json`, `missing-identifiers.md` and
   `session-log.md`; regenerate the coverage register.
8. Run the narrow checks for the changed package. Run the wider suite when the
   change touches shared detection paths.
9. Update the handover record with completed and pending contributions,
   evidence, validation done and not done, and outstanding maintainer
   decisions.
10. Accumulate implementation changes for the weekly consolidated pull
    request. Submit at most one consolidated PR per agent per week and keep
    the shared limit of three open agent-generated implementation PRs. A
    research session does not need a code change or pull request.

## Weekly handover and contribution management

Maintain the handover record at
[`docs/agent-handover/openredaction-pattern-coverage.md`](../agent-handover/openredaction-pattern-coverage.md).
Update it as part of normal work, without unnecessary commits or CI runs. It
must identify:

- agent name and repository;
- active branch and latest completed batch commit;
- date of the completed batch;
- pages or records changed;
- supporting research;
- validation completed and validation not completed;
- completed and pending contributions;
- outstanding approvals, maintainer decisions and unresolved factual
  questions;
- database changes required;
- changes suitable for review and changes that must remain on hold.

Never put private information, credentials or unpublished security details in
the handover. Confirmed security vulnerabilities must use the private process
in [`SECURITY.md`](../../SECURITY.md) and must not wait for the weekly cycle.
External community pull requests are unaffected by the agent contribution
limits.

## Resource consumption and algorithmic complexity

Treat predictable resource consumption as a core library quality and security
requirement. Future research and tests must assess:

- algorithmic complexity as input sizes increase;
- regular expression execution performance;
- excessive memory allocation;
- unbounded detection spans;
- performance consistency across supported presets;
- behaviour on large synthetic documents.

Use bounded test processes with strict execution timeouts and memory limits
(256 MiB heap and a 30 s timeout for new checks). Report relative scaling rather
than absolute times. Do not reduce detection accuracy or privacy protections for
performance.

The Aadhaar resource test is a bounded scan of 1,000 near-matching candidates.
The PAN and German tax ID tests measure relative scaling between 4,000 and
16,000 near-matching candidates; the French NIR, Dutch BSN, Polish PESEL,
Spanish DNI/NIE, Italian fiscal code, Bulgarian EGN, Hungarian tax ID, Russian
SNILS and new India identifier tests compare 2,000 and 8,000 candidates.
These tests were verified with `NODE_OPTIONS=--max-old-space-size=256` and a
30 s timeout. The Testing &
Research Agent's resource baseline found superlinear
scaling when many detectors run together, pointing at
`PatternManager.overlapsWithExisting`. Its proposed fix waits on maintainer
approval: do not duplicate that work or change overlap logic. A relative-scaling
and memory profile across presets is still pending and is recorded in the
handover.

## Consolidated PR sequencing (prepared 2026-12-27)

No agent PRs are open; only #206 (Dependabot) is open. This workspace's branch
is synced with `origin/main` at `85445e5`. The Session 7 implementation batch
commit adds the Hungarian and Russian validators, tests, changeset, registers
and handover (run `git rev-parse HEAD` for the exact head; earlier code batches
are `d1e39fc`, `2cbf423`/`a567404`, `bed3f8f` and `2b5ba28`, and the last
documentation-only commit is `b368a3d`). The Testing & Research Agent's branch
`freebuff/574e07ce6dcae9ff480512fc` is at `4156083` (Session 7, 2026-12-27:
`7ec3658` adds Kazakhstan IIN with tests and PR preparation; `4156083` is the
audit-fix follow-up in its register and PR draft).

Relative to `85445e5`, the two branches still share exactly three files:
`packages/core/src/index.ts`, `packages/core/src/patterns/international.ts`
and `packages/core/src/validators/index.ts`. A trial merge
(`git merge-tree --write-tree --messages`) of the Session 7 code tree with
`4156083` conflicts only in `index.ts` (validator export list) and
`international.ts` (validator import block). `validators/index.ts` auto-merges
with both sides' validators and helpers (53 exported functions: 52 `validate*`
validators plus the `isEmailShaped` helper; no duplicate export names; testing
added `validateAustralianMedicare` and
`validateKazakhstanIIN`, this branch added `validateHungarianTaxId` and
`validateRussianSNILS`); the pattern array and Europe/Asia-Pacific/Central Asia
pattern blocks auto-merge. `validateHungarianTaxId`,
`validateRussianSNILS` and `validateBulgarianEGN` are imported directly by
`eastern-europe.ts`, and `validateKazakhstanIIN` by `central-asia.ts`, so none
is in the `international.ts` import conflict. The testing branch's Session 7
register records its own scratch integration check with this branch at
`b368a3d` (scratch merge `726ad05`; keep-both resolution applied; its combined
tree passed focused and core checks with a timing-test retry); that scratch
check predates this branch's Hungarian/Russian code.

Resolution: keep both sides in the two conflict files and sort the merged
export and import lists. The consolidated PRs go out in the week of 2026-12-28,
one per agent; the PR title, body, file list, changeset summary and full
keep-both steps are prepared in
[`missing-identifiers.md`](missing-identifiers.md#consolidated-pr-sequencing-and-pr-draft-prepared-2026-12-27)
and the handover. After the first PR merges, the second agent merges
`origin/main` into its branch with a normal merge commit (no rebase or
force-push), resolves both conflicts by keeping both sides, and reruns both
focused test sets plus the core suite and root checks before opening or
merging its PR. Do not edit the other agent's files. No PR is opened before
2026-12-28.

## Research standards

- Prefer government departments, national regulators, official technical
  specifications, international standards bodies, and financial or governing
  bodies.
- Record the source URL and research date for every reviewed pattern.
- If no authoritative specification is available, record the limitation. Do
  not invent a format.
- Do not implement speculative patterns from third-party regex collections or
  AI-generated examples.
- Distinguish personal identifiers from business identifiers and public
  reference numbers. Do not treat every identifier as PII in every context.
- Use synthetic data only. Never collect, store or publish real personal
  identifiers or customer data.
- Treat exploitable findings as private security matters under
  [`SECURITY.md`](../../SECURITY.md). Do not publish unpatched vulnerability
  details in issues, pull requests, branches, CI logs or registers.

## Issue #75 contributor input

- `@atomicpages` recommended integration tests through `OpenRedaction` instead
  of internal helpers, fixture-driven `it.each` tests, and structured pattern
  metadata (`country`, `region`, `family`, `reference`, `examples`) as a single
  source of truth. The Aadhaar tests use `OpenRedaction` and `it.each`; the
  coverage metadata overlay holds research until maintainers decide whether to
  move these fields onto `PIIPattern`.
- Maintainer `@sam247` agreed that metadata could become the single source of
  truth and is a good foundation before splitting #75 into smaller help-wanted
  issues, with the shape to be iterated as work proceeds.
- `@BilliamBaSH` contributed reusable technical and multilingual
  everyday-message false-positive fixtures (#171); the technical baseline went
  from 87 flagged lines to 0, while calendar dates and `NAME` remain open.
  These fixtures are reused as regression checks and must not be weakened.

## Pattern change checklist

- Valid synthetic examples.
- Invalid synthetic examples.
- Boundary cases (embedded in longer tokens, adjacent letters, partial groups).
- Formatting variations (separators, whitespace, non-breaking spaces).
- False-positive examples.
- False-negative regression cases.
- Validator and checksum tests where applicable.
- Resource-consumption check:
  - run in a bounded test process with a strict execution timeout and memory
    limit (256 MiB heap and 30 s timeout for new checks);
  - cover algorithmic scaling, regex execution, memory allocation, unbounded
    detection spans, performance across presets and large synthetic documents;
  - report relative scaling rather than absolute times.
- Changeset for user-facing package behaviour changes.
- Do not weaken existing tests to make a change pass.
- Keep the change independently reviewable and reproducible by the testing
  agent.

## GitHub workflow and restrictions

- Use a dedicated feature branch. Never push directly to `main`, merge pull
  requests, approve your own changes, create release tags, bump versions,
  publish npm packages, trigger publishing workflows, modify release
  automation, access publishing credentials, or add paid services.
- Keep pull requests focused and include: research findings, authoritative
  references, implementation changes, synthetic fixtures, test results, known
  limitations, and compatibility implications.
- Submit at most one consolidated pull request per agent per week. Keep
  unrelated or unvalidated changes out of the weekly contribution. If the PR
  limit is reached or an earlier PR is still under review, continue research
  and register updates without opening another routine PR.
- Coordinate with the 10:00 Testing & Research Agent to avoid duplicated or
  conflicting implementation changes. Region split confirmed on 2026-12-22:
  this workspace owns India and Europe. The Testing & Research Agent covered
  Latin America, then Africa (South Africa and Egypt on 2026-12-22), and has
  pushed its Africa and Middle East work on its own branch. Do not edit African
  or Middle Eastern validators or patterns.
- Confirmed security vulnerabilities must follow the private process in
  [`SECURITY.md`](../../SECURITY.md) and must not wait for the weekly cycle.
- Disclose AI assistance in the pull request description.
- Do not mark work for external contributors or post automated comments on
  their behalf. Do not flood GitHub with generated issues.
- Maintain respectful attribution for community contributions.

### Release-safety verification (2026-12-21)

Scope: inspect every workflow in `.github/workflows` and the root `release`
script to confirm that opening or updating a pull request cannot publish npm
packages or create production releases.

| Workflow | Triggers | Publish capability | Notes |
| --- | --- | --- | --- |
| `ci.yml` | `pull_request` to `main`, push to `main` | None | Lint, test (Node 20/22/24/26), build, entrypoint assert, consumer smoke. No publish, no OIDC, no secrets. |
| `codeql.yml` | `pull_request` to `main`, push to `main`, weekly schedule | None | Code scanning only. Permissions: `security-events: write`, `actions: read`, `contents: read`. |
| `dependabot-lockfile.yml` | `pull_request` to `main` (package.json paths), only when actor is `dependabot[bot]` and head repo is this repo | None | Regenerates and pushes `bun.lock` to the Dependabot PR branch with `bun install --ignore-scripts`. A push to a non-`main` branch does not start release or publish workflows. |
| `release.yml` | Push to `main`, `workflow_dispatch` | Opens/updates the Version Packages PR only | No `publish` input. Cannot publish by itself. |
| `publish.yml` | Push to `main`, `workflow_dispatch` | On `main` only, and only when `packages/*/package.json` versions changed or manual dispatch | Publish job uses the `npm-publish` environment (approval gate) and OIDC trusted publishing. Not triggered by pull requests or feature-branch pushes. |
| `deprecate-broken.yml` | `workflow_dispatch` only | Deprecates specific broken npm versions (not a release) | Uses the `npm-publish` environment. Not triggered by pull requests. |

`bun run release` runs only inside `publish.yml` (or by a maintainer locally);
it is not wired to any pull request or feature-branch event. A PR can include a
changeset, but merging that PR only lets `release.yml` open or update the
Version Packages PR. Publishing still requires merging the Version Packages PR
and then an approval on the `npm-publish` environment.

Limitations of this verification: repository settings such as the
`npm-publish` required reviewer, deployment branch restriction to `main`, and
branch protection rules are configured on GitHub and cannot be read from this
environment. They must remain enabled. Do not modify release or publishing
workflows from an agent pull request.
