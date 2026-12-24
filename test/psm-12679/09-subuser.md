Target: https://appbeta.postscanmail.com/login
Type: Re-run 2026-12-22 (afternoon) — TC-21 and TC-52 with an existing account that has real sub-users (user decision: "check the accounts on DB that have sub users and use them")
Drivers: browser, api, db

RATE LIMIT RULES (MANDATORY): at most ONE beta API call every 3 s across all your scripts; poll OCR every 20 s (max 30 polls); one token per node script; on a 429 stop everything for 5 min, a second 429 → mark the rest BLOCKED "rate limit" and return.

Read first: 00-common.md (last section wins; hyphen "-searchable" accepted), PSM-12679_cases.json (TC-21, TC-52 steps/expected).

## Accounts (from the beta DB, verified 2026-12-22 16:25 UTC; password 12345678 for all)
- Owner: handle account_owner = tj@softxpertdev.com (user 465, account no. 22850, Anaheim). Owner aliases: Thomas Ferguson (alias 1011), T.J. Ferguson (1027) and others.
- Regular sub-user: handle molly_sub_user = mollylgreene@softxpertdev.com (user 155852, alias "Molly Greene" 249520, is_admin 0).
- Second regular sub-user (spare): handle sub_user = support@softxpertdev.com (user 18026).
- If a login fails (wrong password), set it with tools/psm_mgr_pw.js (Manager) to 12345678 — do NOT create new users. Never touch tj@'s Zapier setup.

## Prep (no OCR'd items exist in this account yet)
1. Operator anaheim-admin@ (handle operator_admin): create 2 pending items with `PW_CHANNEL=msedge node tools/psm_bulk_upload.js anaheim-admin@softxpertdev.com 2 "releases/R95/R95 S1/PSM-12661 - Mailbox - Open Mail Content on the Matching Page/02_Test-Cases/test-files/envelope.png" <SESSION_DIR>/screenshots`.
2. Assign them (tools/psm_assign.js anaheim-admin@softxpertdev.com 101 <search> <opId>): item **KP3** → Thomas Ferguson (tj@'s mailbox 22850), item **MR3** → Molly Greene (molly's alias). Record Mail ID (barcode) + item id of both.
3. Request Open & Scan: KP3 as tj@, MR3 as mollylgreene@ (Mailbox UI or the API the UI uses). If payment is needed, add test card 4111 1111 1111 1111 / 123 / 12-2030 (saved rule).
4. Scan: `PW_CHANNEL=msedge node tools/psm_scan.js 22850 <barcode> "<PSM-12661 test-files>/KP_kestrelpoint_3p.pdf" <SESSION_DIR>/screenshots` for KP3 and `.../MR_mossridge_3p.pdf` for MR3.
5. Wait for OCR: db `SELECT item_id, processing_status_id FROM item_content_ocr WHERE item_id IN (...)` every 20 s → 2 (done); then download-file-name → has_searchable_pdf true.
6. Record what molly can see: log in as molly → is KP3 listed? (A regular sub-user normally sees only her own mailbox items.)

## TC-21 Remembered choice is per user, not per account (AC-1.8)
Follow the TC-21 steps in the cases JSON with tj@ (item KP3, choose searchable, download) and mollylgreene@ (item MR3, choose original, download), log out between users, then log in again as each and open the dialog: tj@ → Searchable preselected, molly → Original preselected. Also record GET /users/actions/settings-general for both (download_searchable_pdf true vs false). PASS only if each user keeps their own choice.

## TC-52 Sub-user without access (AC-7.1)
As mollylgreene@: KP3 (owner's mailbox) must not be listed; search its Mail ID → not found / no Download. API with molly's token: `node tools/psm12679_dl.js mollylgreene@softxpertdev.com <KP3 item id> 1 - x.pdf` and `... 0 0 y.pdf` → expected 403/404, no PDF; also GET /items/<KP3>/actions/download-file-name → 403/404. Control: the same calls on MR3 → 200. If molly CAN see KP3 in the UI (account sharing), record the access rule and ask (NEEDS-USER) instead of failing.

Report per TC: status, evidence (screenshots, response codes + errors[].uuid on failures, UTC time), and the prepared data (handles, Mail IDs, item ids) for the test-data file.
