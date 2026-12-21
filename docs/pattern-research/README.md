# Pattern research register

Persistent workspace for pattern research under GitHub issue
[#75](https://github.com/sam247/openredaction/issues/75) ("Help wanted: Improve
and expand PII pattern coverage").

The OpenRedaction Testing & Research Agent owns independent testing,
benchmarking, security regression research and library reliability. This
workspace owns pattern research, pattern implementation and international
identifier coverage. Both agents share a maximum of three outstanding
agent-generated implementation pull requests.

## Files

| File | Purpose | Editing |
| --- | --- | --- |
| [`coverage-register.md`](coverage-register.md) | Inventory of every runtime pattern in `allPatterns`: identifier, country/region, family, implementation, reference, validation/checksum, test coverage, limitations, status, last review, proposed improvements, issues/PRs. | Generated. Do not edit by hand. |
| [`coverage-metadata.json`](coverage-metadata.json) | Researched metadata overlay keyed by pattern type. If maintainers adopt metadata on `PIIPattern` (issue #75 discussion), this overlay is the migration source. | Edit by hand, then regenerate the coverage register. |
| [`missing-identifiers.md`](missing-identifiers.md) | Separate register of missing identifiers and the triage queue for existing-pattern improvements. | Edit by hand. |
| [`session-log.md`](session-log.md) | Dated record of daily assignments, sources, test results and the next assignment. | Append one section per session. |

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
9. Prepare a focused branch and pull request if the PR limit allows. A research
   session does not need a code change or pull request.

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
- Resource-consumption check (bounded scan over a large input).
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
