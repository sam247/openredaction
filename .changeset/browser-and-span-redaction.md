---
"@openredaction/core": patch
---

- Redaction now replaces each detection at its own position. Other copies of a detected value are still redacted, but only where they stand alone, so `NORD-12345678` no longer rewrites part of `NORD-123456789`. Applies to `detect()` and the streaming detector.
- Core now bundles for the browser: a `browser` field stubs the Node built-ins (`fs`, `path`, `crypto` and others) that only config files, the learning store and audit logging use. This makes `@openredaction/react` usable in webpack, Vite and esbuild browser builds.
