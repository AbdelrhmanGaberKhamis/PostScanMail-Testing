---
name: beta-db-refresh-2026-12
description: Beta DB was refreshed ~2026-12-10 — old QA customers gone; new PSM-12661 accounts and how items/scans are prepared now
metadata:
  node_type: memory
  type: project
  originSessionId: f0f1da9f-3423-4179-a094-570a9f007404
  modified: 2026-12-22T11:47:45.555Z
---

Found 2026-12-15: the beta DB was refreshed from production around 2026-12-10. abdelrhman@, tj@, mollylgreene@, qa.psm12734.*, qa.r94reg.* → "User not found" (old user ids now belong to other people). Operators anaheim-admin@ and Manager helmy still work. Albuquerque operators (albuquerque-admin@, 920-PostScanMail@, …) now return 500 (password changed). Manager store "Remote Login" opens no new tab in headless Chrome.

New accounts (pw 12345678, Anaheim): qa.psm12661.main@ (account 663525, acct no 329201, mbx 25307), qa.psm12661.hipaa@ (663526), qa.psm12661.multi@ (663527, Anaheim 90371 + Albuquerque 66). Data list: releases/R95/R95 S1/PSM-12661 …/02_Test-Cases/PSM-12661_test-data.md.

How data is made now: tools/psm_register.js → psm_mgr.js accept1583 → psm_bulk_upload.js + psm_assign.js → customer POST /items/actions/open → Operator UI /mail/requests/<acct no> → click card → Scan popup file input → "Upload Scan" (POST /operations/actions/complete-scan; PDFs and JPGs accepted, several files per item). Discard completion = Discard tab, tick cards, "Discard N items" (complete-recycle). Trash = discarded + delete-digital; Scan Archive = discarded with copy kept. Beta has no shipment methods for Anaheim (Forward impossible). OCR extraction runs on beta (tables item_content_ocr / item_content_ocr_page, status 2 = done).

PSM-12670 (2026-12-15): 10 accounts qa.psm12670.{main,other,susp,deact,closedone,reopenone,reopentwo,closetwo,bulk,bulktwo}@ (accounts 663528–663537), 98 items with Open & Scan requested, NOT scanned (historical items need Dev Dashboard "Toggle Content OCR" OFF during scans — global, user OK per run). List: releases/R95/R95 S1/PSM-12670 …/02_Test-Cases/PSM-12670_test-data.md. Signup hit crm/leads 503 after 5 signups → Manager Add Customer (store "6 - PostScan Mail") + psm_mgr_pw.js. Item "Mail ID" = item.barcode.

2026-12-22 (PSM-12661): operator passwords can be reset with the admin API `PUT /operators/{id} {password,password_confirmation}` (albuquerque-admin@ = id 3724, now 12345678). Access User invites (POST /accounts/{id}/access-users, role_id 1 Admin / 2 Manager / 3 User) stay "Invited": no email arrives and the admin API cannot activate them. Manager test user for role-based cases: Stephanie / 1234 (admins/289); the user said to change her role per test case.

**Why:** every later story needs fresh accounts; reusing old handles wastes runs.
**How to apply:** don't reuse pre-12-10 beta customers; check them with a login first. Related: [[postscanmail-beta-env-facts]], [[no-team-accounts]].
