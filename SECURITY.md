# Security Policy

OpenRedaction is used to keep personal data out of logs, prompts and storage. We take reports of
vulnerabilities seriously and appreciate responsible disclosure.

## Supported versions

Security fixes are released for the latest published major version of the npm packages in this
repository (`openredaction`, `@openredaction/core` and the `@openredaction/*` integrations).

| Version | Supported |
| --- | --- |
| 2.x (latest release) | ✅ |
| < 2.0 | ❌ |

Fixes ship as new patch or minor releases. Please upgrade to the latest release before reporting.
Releases with known critical problems may be deprecated on npm.

## Reporting a vulnerability

**Do not open a public issue, pull request or discussion for a security vulnerability.**

Report it privately through GitHub's private vulnerability reporting:

1. Go to the repository's **Security** tab.
2. Choose **Report a vulnerability**.
3. Fill in the advisory form.

Direct link: <https://github.com/sam247/openredaction/security/advisories/new>

Please include, where possible:

- Affected package(s) and version(s).
- A description of the issue and its impact (for example: PII that is not redacted, redacted
  values that can be recovered, ReDoS, or code execution).
- Minimal reproduction steps or a proof of concept. Use synthetic data — never real personal data.
- Any suggested fix or mitigation.

## What to expect

- Your report is visible only to you and the repository maintainers.
- A maintainer will acknowledge the report in the private advisory thread and may ask follow-up
  questions there.
- We will work with you on a fix, and coordinate the timing of any public advisory and release.
- With your permission, we will credit you in the published advisory.

This is a community-maintained project, so response times depend on maintainer availability.
We do not offer a guaranteed response time.

## Responsible disclosure

Please give us a reasonable opportunity to investigate and release a fix before disclosing details
publicly. In particular, do not publish exploit code, proofs of concept, or details that would let
others exploit an issue until a fixed version is available and an advisory has been published.

Please do not access or modify data that is not yours, degrade services for others, or run tests
against systems you do not own.

## Scope

In scope: the source code in this repository and the npm packages published from it.

Out of scope for this policy: the openredaction.com website (report website issues through the
contact page), and vulnerabilities in third-party dependencies that are already publicly known
(those are tracked through Dependabot; a report is still welcome if OpenRedaction's usage makes
the issue exploitable).
