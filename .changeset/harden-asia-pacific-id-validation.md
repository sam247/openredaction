---
"@openredaction/core": patch
---

Harden Asia-Pacific identifier detection: enforce the official 12-digit Japan My Number check digit, add the 13-digit Japan Corporate Number with its official check digit (first digit), enforce the New Zealand IRD modulus-11 check digit with the 2026 range and leading-zero form, and validate Indonesia NIK province codes, calendar birth dates and the female day offset. Expand validator tests and add the Asia-Pacific pattern suite.
