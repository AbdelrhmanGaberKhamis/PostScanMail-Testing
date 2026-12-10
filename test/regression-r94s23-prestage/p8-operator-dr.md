Target: https://operator-prestage.postscanmail.com/
Type: R94 PRESTAGE — Operator defect regression: PSM-12761, PSM-12762, PSM-12603, PSM-12630, D37
env: prestage

# ENVIRONMENT = PRESTAGE (this overrides every beta URL and host below)
- **URLs:**
  - Operator: https://operator-prestage.postscanmail.com/
  - Mailbox: https://app-prestage.postscanmail.com/login
  - Manager: https://manager-prestage.postscanmail.com/ (helmy / 1234)
  - API: https://ml-api-prestage.maillabs.com/api/v2
  - Developer dashboard: https://ml-api-prestage.maillabs.com/developer-dashboard (admin / 1234)
- **API helpers:** every call needs the prestage host.
  - Prefix tools/psm_op.js and tools/psm12734_data.js calls with `PSM_API=https://ml-api-prestage.maillabs.com/api/v2`.
  - tools/psm_bulk_upload.js also needs `OP_URL=https://operator-prestage.postscanmail.com/` and `PW_CHANNEL=chrome`.
  - Do not use the integration/psm catalogs: they point at beta.
- **Read-only DB:** `MSYS_NO_PATHCONV=1 node tools/pma_pre.js "SELECT …"` (SELECT only).
  - Prestage data is OBFUSCATED (names "Mini Me", many setting values "Zoho"). Never report obfuscated values as defects.
- **Accounts:** prestage was re-seeded. Only these are prepared, all with password 12345678:
  - the qa.r94pre.* accounts in your DATA block;
  - the store operators: anaheim-admin@, denize@ (Operator role at Anaheim), albuquerque-admin@, atlanta-admin@, and abdelrahman.gaber@ (DEMO).
  - The beta accounts named in the references (qa.psm*, qa.r94reg.*, abdelrhman@, tj@) do NOT exist here.
- **Release check:** this is Smoke + Defect Regression. If prestage behaves differently from beta for a reason you can prove is data or config (not code), record it as BLOCKED or QUESTION with the evidence.

# Regression run rules (R94 S2 + R94 S3 regression on BETA, 2026-12-02)
- This is a REGRESSION re-run of already-tested stories. Run ONLY the R-lines listed under "Cases to run", in the listed order. Every other TC in the reference files below is OUT OF SCOPE — skip it.
- For each R-line, the procedure is the matching TC section in the story spec files (reference below) and the full steps / expected results in the story's cases JSON. When a section names accounts, items, barcodes or mailbox numbers from the original run, REPLACE them with the DATA block of this file. Original data (qa.psm12534.* etc.) is used only where the DATA block says so.
- Business rules that CHANGED after the story runs (they override the reference files):
  - PSM-12734 (tester 2026-11-26): on a closed/deactivated/unsubscribed store subscription, Move to folder, Star (favorite), Download and Email as PDF are ALLOWED (UI + API) on items assigned before AND after the deactivation; every other operation is restricted for both. The old K1 (403 code 123 consent) is FIXED: the API now rejects a restricted operation with **422 code 9499** (PSM-12810, 12813–12819, 12834 retested fixed 2026-12-01/02). Transfer of a covered item shows the subscription restriction, not "no active mailboxes".
  - PSM-12707: an operator-closed or Manager-closed subscription keeps its items with NO Discard requests (PSM-12534); a customer unsubscribe/close creates automatic Discard - Pending requests.
- Data you may change: ONLY the accounts in your DATA block (destructive steps approved by the tester for them). Never touch other accounts, team accounts (mona/nada/Rafik/Amr/Mostafa or containing "team"), or another executor's accounts. Never create accounts, never pay.
- Developer dashboard: logs only (Queued Events, Email, Automation Triggers). NEVER run any command (Renew Storage etc.) unless your DATA block explicitly allows a specific command for a specific accountId.
- Beta is slow (page loads up to 60–150 s, occasional 500 on /login): wait; ONE retry = infra. Close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups.
- Every console error / failed network call is a defect except known noise (404 on item images / store logo / favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me). Screenshot every case (pass and fail). For every failure record the request, the HTTP status + body, errors[].uuid and the UTC time.
- Verdict per R-line: PASS / FAIL (defect, with evidence) / BLOCKED (reason) / QUESTION (expected looks wrong vs the rules — give what you observed). Return a table: R-id | Zephyr key | verdict | one-line evidence (ids, values, times).
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail | user:<customerEmail>> <METHOD> "<path>" ['<json>'] > "<SESSION_DIR>/logs/<name>.log"` (base https://ml-api-beta.maillabs.com/api/v2). Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"` (SELECT only). Passwords: environments/beta.json defaults.password (all qa.r94reg.* accounts use it).

## Cases to run (5)
- R-DR-PSM-12761 (DR-PSM-12761) — [Operator][Functional] check that operator should see the mailbox number (not "null"/blank) for recipients of deactivated or unsubscribed subscriptions in the assign toast and Upload By Customer (PSM-12761)
- R-DR-PSM-12762 (DR-PSM-12762) — [Operator][Functional] check that the system should AI-suggest the recipient of a deactivated or unsubscribed subscription on an Active account after Bulk Upload (PSM-12762)
- R-DR-PSM-12603 (DR-PSM-12603) — [Operator][Functional] check that the system should not dispatch a push notification or send a New Mail email when mail is assigned to a Closed account (PSM-12603)
- R-DR-PSM-12630 (DR-PSM-12630) — [Operator][UI] check that the 0 in "New Items After Closing" should use the system grey like Figma (PSM-12630)
- R-DR-D37 (DR-D37) — [Operator][Mobile view] check that the Assign Mail recipient dropdown should show the Closed label and the full mailbox number at 390 px (D37)

## DATA (fresh accounts created for this regression; Active, Form 1583 accepted; password = defaults.password)
- **x1** = qa.r94pre.x1@softxpertdev.com — "QA R94PX1", account 610080 (#239588), user 587633. Anaheim mbx 26532 (sub 273422, site 101, alias 781008); Albuquerque mbx 963 (sub 273423, site 1022, alias 781008). Items (item id/barcode): ANA: 6482986/876508 · ABQ: 6482995/118358
- **c9** = qa.r94pre.c9@softxpertdev.com — "QA R94PC9", account 610083 (#111230), user 587636. Anaheim mbx 12626 (sub 273427, site 101, alias 781011). Items (item id/barcode): ANA: 6483000/876513
- x1: customer UNSUBSCRIBES x1's Anaheim address first (Active account, store-6 subscription status 6).
- DR-PSM-12761: Assign Mail → Pending → assign one of YOUR uploaded pending items to x1 → toast "Mail assigned to QA R94PX1 - <mailbox>." (not "null"); Upload By Customer → search x1 → Mailbox column shows the number.
- DR-PSM-12762: render a PNG envelope with "QA R94PX1" + its Anaheim mailbox number (small HTML page → screenshot), Bulk Upload it → the item is AI-suggested to x1 ("AI suggested", correct name + mailbox).
- DR-PSM-12603: operator closes c9 (Close Account), then assign one uploaded item to it → no push notification and no New Mail email (dashboard Logs read-only + DB push_notification SELECT).
- DR-PSM-12630: Reports → Closed Accounts: a 0 in "New Items After Closing" is system grey #C5C5C5, not a link. DR-D37: Assign Mail recipient dropdown at 390 px: Closed label + full mailbox number visible.
## How to build states on YOUR DATA accounts (prestage; always prefix PSM_API=https://ml-api-prestage.maillabs.com/api/v2)
- Customer requests: `node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'` (Scan), `/items/actions/shred '{"ids":[..],"ddc":0}'`, `/items/actions/recycle '{"ids":[..],"ddc":0}'` (Discard).
- More items: Operator → Upload New Mail → Upload By Customer (search the mailbox) with test/psm-12419/envelope-sample.png, or `OP_URL=https://operator-prestage.postscanmail.com/ PW_CHANNEL=chrome node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` then assign ONLY your own new pending ops (`node tools/psm12734_data.js find|assign …`). Large Envelope: `UPLOAD_TYPE="Large Envelope"`.
- Customer deactivates / unsubscribes an address: Mailbox → Settings → Mailing Addresses (keep another active address unless the case closes the account).
- Operator closes: Operator → Customers → <mailbox> → Close Account. Manager (helmy): /dashboard/customers/<accountId> → confirm/reject close requests, Close Account (tick single subscriptions), Reopen, Remote Login.
- Item checks: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"` (operation_id 8 Scan, 9 Shred, 10 Discard, 5 Ship; status ids: 17 Forward Pending, 18 Forward Canceled — READ statuses before any destructive step).
- VERIFY every precondition from live data before a destructive action; if it is not met, mark the case BLOCKED instead of proceeding.

