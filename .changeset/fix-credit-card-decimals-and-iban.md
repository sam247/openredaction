---
"@openredaction/core": patch
---

Credit card pattern no longer matches a decimal number (`4111111111111111.5`, `0.4111111111111111`) or the last 16 digits of a valid IBAN. `AT61 1904 3002 3457 3201` is now found as an IBAN instead of a card.
