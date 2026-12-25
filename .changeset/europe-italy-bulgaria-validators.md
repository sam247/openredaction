---
"@openredaction/core": patch
---

Harden Italian fiscal code and Bulgarian personal number detection. Export
`validateItalianFiscalCode` and `validateBulgarianEGN`.

- `ITALIAN_FISCAL_CODE`: enforce the 16-character personal shape including
  omocodia letter substitutions, month and day codes, real calendar dates and
  the D.M. 23 December 1976 check letter; require Italian fiscal-code context.
- `BULGARIAN_PERSONAL_NUMBER`: enforce the 10-digit EGN calendar date, century
  month offsets and weighted mod-11 check digit; require Bulgarian/EGN context
  and add boundary guards.
