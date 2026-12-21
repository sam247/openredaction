---
"@openredaction/core": patch
---

Harden Indian AADHAAR detection: require a leading digit from 2 to 9, validate the Verhoeff check digit, support hyphen and non-breaking-space separators, reject partial matches inside longer numbers, and narrow context matching so words such as "guidance" do not unlock the pattern.
