---
"@openredaction/core": patch
---

Add `INDIAN_PAN` detection and `validatePAN` for the Indian Permanent Account
Number. The validator checks the official structure (three-letter series,
holder status letter, name initial, serial 0001-9999 and an alphabetic check
character) and requires PAN, tax or India context. The tenth character is
checked as a letter only because its check-character algorithm is not
published.
