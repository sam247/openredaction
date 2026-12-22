---
"@openredaction/core": patch
---

Reduce NAME false positives on everyday text: a match no longer runs across a sentence end ("Bitwarden. What"), starts at an opening word such as "In", "Im" or "Meine", or is made only of SQL keywords ("ORDER BY"), initials ("U.S. E.U.") or a number label ("Bestellung Nr."). Names with initials or abbreviated titles ("J. Smith", "Mx. Kim", "Lt. Gen. Smith") still match, and "J.K. Rowling" is now redacted in full. A name before a number label ("Maria Lopez No. 123"), a saint surname ("Robert St. John"), a hyphenated Korean name starting with "Im" or "In" ("Im Yoon-ah") and an old abbreviation ("Wm. Shakespeare") are still redacted. Dropped on purpose: unhyphenated Korean names starting with "Im" or "In" ("Im Yoona"), which look the same as German "Im Jahr", and a lone first name before a period ("Thanks, Maria. What").
