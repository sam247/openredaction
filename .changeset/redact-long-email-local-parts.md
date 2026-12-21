---
"@openredaction/core": patch
---

Redact email addresses whose local part is longer than 64 characters. They were matched but then rejected by the RFC 5321 length check, so they stayed in the output. `validateEmail` still enforces the RFC limits.
