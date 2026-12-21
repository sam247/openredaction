---
"@openredaction/core": patch
---

Security: fix denial of service in `detect()` on crafted input (GHSA-8wc7-mqpm-4xjq).

- `detect()` now runs in linear time on long runs of whitespace, hyphens or dots, and on text with many detections and no punctuation.
- Redaction no longer throws `Regular expression too large` on very long detected values. Repeated copies of a value are found in one linear scan instead of a RegExp per value, and never inside a placeholder that was already inserted.
- NAME no longer joins words across more than three whitespace characters.

Thanks to @ElfoLiNk for the report.
