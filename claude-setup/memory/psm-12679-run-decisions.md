---
name: psm-12679-run-decisions
description: "PSM-12679 execution decisions 2026-12-16 — historical out of scope, HIPAA enabled on store 6, mobile skipped, how searchable data is made"
metadata:
  node_type: memory
  type: project
  originSessionId: ba55b31c-b81b-476c-b309-12e2d2eb6f17
  modified: 2026-12-16T13:14:12.555Z
---

PSM-12679 (download searchable PDF) execution, 2026-12-16, beta:
- **Historical items are NOT tested in PSM-12679** (user): TC-37..39 = not run / out of scope.
- The user enabled HIPAA on store 6 "PostScan Mail" (enable_hipaa_subscription = 1) for the HIPAA cases.
- TC-43 (mobile app) skipped by the user to save BrowserStack minutes.
- OK given for this run only to toggle the Dev Dashboard "New scans & rescans" switch (TC-28/29).
- Items scanned before the 12-15 deploy have no searchable version; new scans get `has_searchable_pdf` within ~1 min. Encrypted PDFs are rejected at Operator upload ("Pdf info error"); a blank PDF still gets has_searchable_pdf = true.
- Scan automation: `tools/psm_scan.js <acctNo> <MailID> <files>` (PW_CHANNEL=msedge — no bundled Chromium on the abdel PC). Download/inspect: `tools/psm12679_dl.js`, `tools/pdf_text.py`.

**Why:** these answers decide the run's scope and later re-runs/bug retests.
**How to apply:** reuse the data list in the story's 02_Test-Cases/PSM-12679_test-data.md; ask again before toggling the switch in a later run ([[dev-dashboard-commands-need-approval]], [[r95-ocr-decisions]]).
