Target: https://appstage.postscanmail.com/login
Type: R94 STAGE — PSM-12725 smoke + DR PSM-12635 (storage after reactivation)
env: stage

# ENVIRONMENT = STAGE (this overrides every beta URL and host below)
- **URLs:**
  - Operator: https://operatorstage.postscanmail.com/
  - Mailbox: https://appstage.postscanmail.com/login
  - Manager: https://managerstage.postscanmail.com/ (helmy / 1234)
  - API: https://ml-api-stage.maillabs.com/api/v2
  - Developer dashboard: https://ml-api-stage.maillabs.com/developer-dashboard (admin / 1234)
- **API helpers:** prefix every helper call with `MSYS_NO_PATHCONV=1 PSM_API=https://ml-api-stage.maillabs.com/api/v2` (tools/psm_op.js, tools/psm12734_data.js). tools/psm_bulk_upload.js also needs `OP_URL=https://operatorstage.postscanmail.com/` and `PW_CHANNEL=chrome`. Do not use the integration/psm catalogs: they point at beta.
- **No database access on stage.** Verify through the API, the UI and the Developer dashboard Logs (read-only).
- **Accounts:** stage data is re-seeded and masked. Only these are prepared, all with password 12345678:
  - the qa.r94stg.* accounts in your DATA block;
  - the operators anaheim-admin@, denize@ (Operator role, Anaheim), albuquerque-admin@, atlanta-admin@, and abdelrahman.gaber@ (DEMO).
- **Tester rules:**
  - Before any PSM-12734 covered-item check, the store option "Require USPS Form 1583 for Mail Operations" (Operator → Settings → Advanced Settings) must be UNCHECKED. Uncheck it if needed and record its original state.
  - When a step needs payment, ALWAYS add the test card first: 4111 1111 1111 1111, CVV 123, expiry 12/2030, billing 1950 W Corporate Way, Anaheim, CA 92801. Never buy shipping labels.
  - Close mode: on prestage, store 6's setting had to be fixed by the tester. If the direct-close message says "Your request has been sent successfully." while the account closes at once, record it as a QUESTION (data).
- **Release check:** this pass is SMOKE only.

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
- R-TC-20 (PSM-T38746) — [Mailbox][Functional] check that the system should keep the current storage calculation for items assigned before the subscription was deactivated
- R-TC-01 (PSM-T38727) — [Mailbox][Functional] check that the system should not accrue storage days or fees on items assigned while the store subscription is Deactivated
- R-TC-04 (PSM-T38730) — [Mailbox][Functional] check that the system should start storage counting on the reactivation date (UTC day 1) for items assigned while the subscription was deactivated
- R-TC-05 (PSM-T38731) — [Mailbox][Functional] check that the system should apply the plan's free storage days in full after reactivation before charging any storage fee
- R-TC-32 (PSM-T38758) — [Mailbox][API] check that the system should return storage lines counted from the reactivation date from the current monthly usage endpoint

## DATA (fresh accounts created for this regression; Active, Form 1583 accepted; password = defaults.password)
- **s1** = qa.r94stg.s1@softxpertdev.com — "QA R94SS1", account 610125 (#118703), user 587678. Anaheim mbx 23760 (sub 273470, site 101, alias 781090); Albuquerque mbx 684 (sub 273471, site 1022, alias 781090). Items (item id/barcode): ANA: 6484135/876512, 6484136/876513 · ABQ: 6484170/118352
- **Renew Storage APPROVED by the tester for this stage run, ONLY with accountId = s1's or s3's account id** (dashboard https://ml-api-stage.maillabs.com/developer-dashboard, admin/1234 → Commands → Renew Storage → accountId + date). NEVER without an accountId or for another account. Use future dates (items were assigned 2026-12-07) and write every date used.
- s1: Anaheim deactivated by the customer → assign a covered item X1 → TC-01 (no storage while deactivated, Albuquerque item still accrues) → customer resubscribes → TC-04 (counting from the reactivation date), TC-05 (full free days), TC-32 (usage API). TC-20: items assigned BEFORE the deactivation keep the current calculation.
- s3 → **R-DR-PSM-12635**: Manager closes the WHOLE account → assign items while Closed → Manager reopens → those items are charged only from the reopen date, not from their assignment date.
- Steps/expected: releases/R94/R94 S2/PSM-12725 - Mailbox - Storage Fees — Start Storage Counting After Store Subscription Reactivation/02_Test-Cases/PSM-12725_cases.json; rules: the PSM-12725 gap analysis.
- STAGE SMOKE: ignore any DR-PSM line or account named in the text above that is not in your Cases list / DATA block (e.g. s3, DR-PSM-12635/12813/12808). For TC-65/TC-67 (API) use u1's covered items: GET /items list; Pickup, Discard, Shred, Forward (never pay), Return, Consolidate → 422 9499/9501 with the 1583 option unchecked. For TC-45 add the test card first if the plan step asks for payment.
## How to build states on YOUR DATA accounts (stage; always prefix PSM_API=https://ml-api-stage.maillabs.com/api/v2)
- Customer requests: `node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'` (Scan), `/items/actions/shred '{"ids":[..],"ddc":0}'`, `/items/actions/recycle '{"ids":[..],"ddc":0}'` (Discard).
- More items: Operator → Upload New Mail → Upload By Customer (search the mailbox) with test/psm-12419/envelope-sample.png, or `OP_URL=https://operatorstage.postscanmail.com/ PW_CHANNEL=chrome node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` then assign ONLY your own new pending ops (`node tools/psm12734_data.js find|assign …`). Large Envelope: `UPLOAD_TYPE="Large Envelope"`.
- Customer deactivates / unsubscribes an address: Mailbox → Settings → Mailing Addresses (keep another active address unless the case closes the account).
- Operator closes: Operator → Customers → <mailbox> → Close Account. Manager (helmy): /dashboard/customers/<accountId> → confirm/reject close requests, Close Account (tick single subscriptions), Reopen, Remote Login.
- Item checks: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"` (operation_id 8 Scan, 9 Shred, 10 Discard, 5 Ship; status ids: 17 Forward Pending, 18 Forward Canceled — READ statuses before any destructive step).
- VERIFY every precondition from live data before a destructive action; if it is not met, mark the case BLOCKED instead of proceeding.

