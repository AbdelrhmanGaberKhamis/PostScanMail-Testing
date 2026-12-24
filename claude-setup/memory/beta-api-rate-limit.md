---
name: beta-api-rate-limit
description: Beta API ml-api-beta rate-limits/blocks this PC's IP (429 then ~45 min timeouts) when parallel executors hammer it
metadata:
  type: project
---

2026-12-22: during the PSM-12679 re-run 4–5 parallel executors (API polling every 2–3 s, ~40 calls/10 min each) got 429 "You've sent too many requests recently" from ml-api-beta.maillabs.com at 12:54 UTC, then the IP was blocked (TCP timeouts) until ~13:41 UTC; the user confirmed it was a rate-limit block.

**Why:** a block stops every running case for ~45 min and wastes the whole run.
**How to apply:** on beta run at most 2 executors at once; space API calls ≥3 s, poll OCR/status every ≥15 s (never 2–3 s loops), reuse one token per script instead of logging in per call; on the first 429 stop calling for 5 min. Overrides the "more parallel executors" part of [[faster-execution]] for beta.
