---
"@openredaction/core": patch
---

Harden Asia-Pacific identifier detection: enforce the official 12-digit Japan My Number check digit, add the 13-digit Japan Corporate Number with its official check digit (first digit), enforce the New Zealand IRD modulus-11 check digit with the 2026 range and leading-zero form, validate Indonesia NIK province codes, calendar birth dates and the female day offset, enforce the Thailand national ID modulus-11 check digit, validate Malaysia MyKad dates and official JPN place-of-birth codes (no published check digit), and validate South Korean RRN dates and sex/century digits without the retired check digit. Expand validator tests and the Asia-Pacific pattern suite.
