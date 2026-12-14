---
"@openredaction/core": patch
---

Fix detection gaps in everyday sentences:
- SSNs written after "is", "was" or "number" are now detected.
- Phone numbers are no longer dropped when the sentence contains words like "on" or "after".
- US numbers are labelled PHONE_US, not PHONE_UK.
- An opening "(" is now kept inside the matched phone number.
- `includeNames: false` and the other `include*` switches now apply when a preset is set.
- NAME no longer matches lowercase phrases such as "Refund request", or text like "Patient SSN" and "Baker Street". About 86% fewer name false positives across the everyday-messages corpus.
