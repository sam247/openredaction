---
"@openredaction/core": patch
---

Harden Hungarian tax ID and Russian SNILS detection with official checksum
rules, exact layouts, boundary guards and context checks. Export
`validateHungarianTaxId` and `validateRussianSNILS`.

- `HUNGARIAN_TAX_ID`: enforce ten contiguous digits, the constant first digit 8
  and the Act XX of 1996 Annex 1 positional mod-11 check digit; reject a
  first-nine value whose remainder is 10. Do not add a birth-date range for
  digits 2-6. Keep the broad `adó`/`tax` context and add `adóigazolvány`,
  `NAV` and `Nemzeti Adó- és Vámhivatal`; the broad `adó` term still matches
  `adószám` (documented limitation).
- `RUSSIAN_SNILS`: accept only the official `XXX-XXX-XXX-XX` and
  `XXX-XXX-XXX XX` layouts and reject the all-zero value. For numbers above
  `001-001-998`, enforce the official check-number algorithm (weights
  9..1, sum < 100 gives the check number, otherwise sum mod 101 with remainder
  100 mapped to 00). Numbers at or below `001-001-998` skip the check digits
  (documented design choice). Do not enforce the unofficial three-identical-
  consecutive-digits rule. Add `страховой номер`, `ПФР`, `СФР`, `ЕФС-1` and
  `индивидуальный лицевой счёт` context.
