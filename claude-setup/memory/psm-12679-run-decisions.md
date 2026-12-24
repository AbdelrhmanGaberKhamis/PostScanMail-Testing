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

Re-run 2026-12-22 (user answers):
- Scope: 59 cases (same exclusions TC-37..39, TC-43). Switch toggle OK again for this run.
- Unblock accounts: accept qa.psm12679.sub@ invite from catch-all; set Manager Support user password via helmy/reset mail.
- **Trash:** Download IS expected for an opened+scanned item with content in Trash (TC-40).
- **"Bulk download" (AC-4.7/TC-36)** = a LARGE content PDF, or PDF + images uploaded together in one Open & Scan — not multi-item selection.
- **Rescan (TC-35):** rescan replaces content; check the new content (no per-PDF replace needed).
- **Deleted content (clarified 12-22):** Discard + "Delete Scanned Content(s)" puts the content in Trash → "Deleted Scans" (Restore / Delete Permanently) and it may still download there; only after "Delete Permanently" it is gone and must NOT download (404 = PASS). Not a bug (no D86).
- **D80 closed (user 12-22):** searchable file name "Envelope-<MailID>-searchable.pdf" (hyphen) is ACCEPTED, although the PO wrote "_searchable".
- **HIPAA non-admin Manager (user 12-22):** must not see ANY content of a HIPAA mailbox — no Content tab, no original and no searchable download (403 on both = expected, TC-59 PASS).

2026-12-22 afternoon decisions: built Download dialog design accepted (D84, D85 closed; TC-01–04 Pass, Original preselected OK); TC-15 run by the tester; TC-36 checked by the tester (LG 876690, BK 876756); TC-21/52 use tj@ (acct 22850) + regular sub-user mollylgreene@ (both pass); TC-43 must run on BrowserStack but this PC's .env has no BROWSERSTACK_* keys. Open bugs: D81, D82 only.
