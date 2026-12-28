---
"@openredaction/core": patch
---

Harden Middle East identifier context: require country-specific or published identifier labels and reject generic "national ID" (plus generic "kingdom", "civil ID" for Oman and "resident permit") labels so unrelated records cannot claim Middle East IDs. Enforce the official Australian Medicare card number format and check digit with an Australia/Medicare context (compact or printed 4-5-1 single-space grouping only), and cover official Turkish labels (Türkiye, TR Identity Number). Expand the Middle East and Asia-Pacific test suites and validator tests.
