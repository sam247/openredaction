---
"@openredaction/core": patch
---

Fix browser builds with Vite. 2.0.6 stubbed Node built-ins for browsers, which esbuild accepts, but Rollup (used by Vite) rejected `import { createHash } from "crypto"` against the empty stub. Core now uses namespace imports for Node built-ins, and a test enforces it. Verified with a Vite production build running `detect()` in Chromium.
