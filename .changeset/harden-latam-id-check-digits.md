---
"@openredaction/core": patch
---

Harden Latin American ID detection: enforce check digits for Argentina CUIT/CUIL, Colombia NIT, Peru RUC, Ecuador cédula and Uruguay cédula, reject all-same-digit CNPJs, and stop CUIT/RIF values from being classified as DNI/cédula.
