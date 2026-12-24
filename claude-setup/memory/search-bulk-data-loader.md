---
name: search-bulk-data-loader
description: How the 1,050 unique-content search items were loaded on beta (qa.psm12661.main@) and how fast the API may be driven
metadata:
  type: reference
---

2026-12-22: user asked for >1000 items with different content per page on qa.psm12661.main@ for search testing. Tools: `tools/psm_search_gen.js` (PDFs) + `tools/psm_search_load.js prep|scan` (pure API, resumable).
- API sends `x-ratelimit-limit: 250` / `x-ratelimit-remaining`; one lane with a 3 s gap uses ~16 calls/min. The user asked for more parallel processes: 6 scripted lanes (~100/min) were started, with a pause when < 100 remain.
- complete-scan needs operations/actions/lock first (else 404 code 79). Aggregates (MAX) on mail_operation time out in phpMyAdmin: use ORDER BY id DESC LIMIT 1.

See [[beta-api-rate-limit]], [[faster-execution]].
