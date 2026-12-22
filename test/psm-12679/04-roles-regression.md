Target: https://managerbeta.postscanmail.com/
Type: Functional regression — PSM-12679 Manager / Operator / emails stay original
Drivers: browser, api

Accounts: manager_super_admin (helmy), operator_admin, qa12661_main. Items: S1 876637 (6519566), S2 876691 (6519629). Catch-all inbox for @softxpertdev.com emails: Roundcube, creds in .env CATCHALL_* (never print). Steps/expected: TC-44, 45, 46, 47 in PSM-12679_cases.json. TC-43 (mobile app) is NOT run: user decision 2026-12-16 (BrowserStack minutes) → report BLOCKED "skipped by the user".

## TC-44 Manager download (S1)
Manager → find customer account 663525 / item 876637 (Customers → QA Main12661 → items, or "Download items" page). Download the item. Expected: no searchable option anywhere; file is the original (pdf_text.py: no text).

## TC-45 Open & Scan email attachment stays original
Use S2 (876691, already scanned 2026-12-16 ~13:10 UTC): find its "scan complete" / content email for qa.psm12661.main@softxpertdev.com in the catch-all inbox. If the email has a PDF attachment, download it and check: no text layer, no "_searchable". If no email/attachment exists for these scans, record what the notification contains (link only?) and mark per evidence.

## TC-46 Email as PDF stays original (S1)
Mailbox: tick S1 → Digital & Scan Settings ▾ → "Email as PDF" to qa.psm12679.share@softxpertdev.com. Open the email in the catch-all inbox; attachment = original (no text layer).

## TC-47 Viewer / Rescan request / Automations unchanged (S1)
1. Open S1 in the viewer, page through 3 pages; no errors.
2. Request a cover Rescan of S1 and cancel it (Cancel Operations ▾) — flow unchanged.
3. Automations → Specific Sender: open the rules page, create a rule for sender "QA12679 Sender" → action Scan, save, then delete it (UI unchanged, no errors).
