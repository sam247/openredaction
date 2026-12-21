---
"@openredaction/core": patch
---

Reduce NAME false positives on everyday text: a match no longer runs across a sentence end ("Bitwarden. What"), starts at an opening word such as "In", "Im" or "Meine", or is made only of SQL keywords ("ORDER BY"), initials ("U.S. E.U.") or a number label ("Bestellung Nr."). Names with initials or abbreviated titles ("J. Smith", "Mx. Kim", "Lt. Gen. Smith") still match, and "J.K. Rowling" is now redacted in full. Dropped on purpose: Korean names that start with "Im" or "In" ("Im Yoon-ah"), the same trade the first-word list already makes with "Ma"; a lone first name before a period ("Thanks, Maria. What"); and old abbreviations like "Wm. Shakespeare".
