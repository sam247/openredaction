---
"@openredaction/core": patch
---

Harden Middle East ID detection: enforce Luhn check digits for Saudi National IDs/Iqamas and UAE Emirates IDs, the Israel Teudat Zehut Luhn-variant checksum, and the Turkey T.C. Kimlik No two check digits; add shape-and-context patterns for Saudi VAT numbers and UAE VAT TRNs; fix the Turkey `tc` context word boundary; expand the Middle East pattern suite and validator tests.
