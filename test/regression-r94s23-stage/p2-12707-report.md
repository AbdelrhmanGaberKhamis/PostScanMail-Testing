Target: https://operatorstage.postscanmail.com/
Type: R94 STAGE — PSM-12707 smoke (Closed Accounts rows, counts, Discard, API)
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

## Cases to run (8)
- R-TC-05 (PSM-T38818) — [Operator][Functional] check that operator should still see Closed accounts in the Closed Accounts report as before
- R-TC-01 (PSM-T38814) — [Operator][Functional] check that operator should see a Closed Accounts row for a store subscription deactivated by the customer on an Active account
- R-TC-10 (PSM-T38823) — [Operator][Functional] check that the system should include items assigned after deactivation in the Mail Items total
- R-TC-11 (PSM-T38824) — [Operator][Functional] check that the system should count only items assigned after the subscription's closing/deactivation date
- R-TC-27 (PSM-T38840) — [Operator][Functional] check that operator should discard all remaining items of a deactivated subscription on an Active account and they should be Recycle Complete at once
- R-TC-38 (PSM-T38851) — [Operator][Functional] check that the system should remove the row when the subscription is reactivated
- R-TC-29 (PSM-T38842) — [Operator][Functional] check that operator should discard the items of a Closed account as before
- R-TC-55 (PSM-T38868) — [Operator][API] check that the system should return rows for closed, deactivated and unsubscribed subscriptions of Active, Suspended and Closed accounts

## DATA (fresh accounts created for this regression; Active, Form 1583 accepted; password = defaults.password)
- **k1** = qa.r94stg.k1@softxpertdev.com — "QA R94SK1", account 610122 (#345756), user 587675. Anaheim mbx 10601 (sub 273465, site 101, alias 781087); Albuquerque mbx 680 (sub 273466, site 1022, alias 781087). Items (item id/barcode): ANA: 6484128/876505, 6484129/876506, 6484130/876507 · ABQ: 6484168/118350
- **k2** = qa.r94stg.k2@softxpertdev.com — "QA R94SK2", account 610123 (#288887), user 587676. Anaheim mbx 24676 (sub 273467, site 101, alias 781088); Albuquerque mbx 681 (sub 273468, site 1022, alias 781088). Items (item id/barcode): ANA: 6484131/876508, 6484132/876509 · ABQ: 6484169/118351
- **k3** = qa.r94stg.k3@softxpertdev.com — "QA R94SK3", account 610124 (#236564), user 587677. Anaheim mbx 23640 (sub 273469, site 101, alias 781089). Items (item id/barcode): ANA: 6484133/876510, 6484134/876511
- k1: customer DEACTIVATES the Anaheim address → TC-01 row listed; assign 2 new items to its Anaheim mailbox → TC-10 (Total includes them) / TC-11 (New = 2, before-items not counted); then TC-27 Discard the row (all remaining → Discard/Recycle Complete at once; Albuquerque item untouched).
- k2: customer deactivates Anaheim, then resubscribes the SAME address → TC-38 row removed.
- k3: operator closes the whole account (Anaheim only) → TC-29 Discard the Closed account's row as before.
- TC-05: an existing Closed account is still listed (read-only). TC-55: API GET /service-sites/101/account-store-subscriptions… returns the rows for closed / deactivated / unsubscribed subscriptions.
- Known rule: items with a pending Discard are not counted and an all-pending row is hidden (by design).
- Steps/expected: releases/R94/R94 S2/PSM-12707 - Operator - Closed Accounts Report and Discard — Handle Mail Assigned After Store Subscription Closing or Deactivation/02_Test-Cases/PSM-12707_cases.json
- STAGE SMOKE: ignore any DR-PSM line or account named in the text above that is not in your Cases list / DATA block (e.g. s3, DR-PSM-12635/12813/12808). For TC-65/TC-67 (API) use u1's covered items: GET /items list; Pickup, Discard, Shred, Forward (never pay), Return, Consolidate → 422 9499/9501 with the 1583 option unchecked. For TC-45 add the test card first if the plan step asks for payment.
## How to build states on YOUR DATA accounts (stage; always prefix PSM_API=https://ml-api-stage.maillabs.com/api/v2)
- Customer requests: `node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'` (Scan), `/items/actions/shred '{"ids":[..],"ddc":0}'`, `/items/actions/recycle '{"ids":[..],"ddc":0}'` (Discard).
- More items: Operator → Upload New Mail → Upload By Customer (search the mailbox) with test/psm-12419/envelope-sample.png, or `OP_URL=https://operatorstage.postscanmail.com/ PW_CHANNEL=chrome node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` then assign ONLY your own new pending ops (`node tools/psm12734_data.js find|assign …`). Large Envelope: `UPLOAD_TYPE="Large Envelope"`.
- Customer deactivates / unsubscribes an address: Mailbox → Settings → Mailing Addresses (keep another active address unless the case closes the account).
- Operator closes: Operator → Customers → <mailbox> → Close Account. Manager (helmy): /dashboard/customers/<accountId> → confirm/reject close requests, Close Account (tick single subscriptions), Reopen, Remote Login.
- Item checks: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"` (operation_id 8 Scan, 9 Shred, 10 Discard, 5 Ship; status ids: 17 Forward Pending, 18 Forward Canceled — READ statuses before any destructive step).
- VERIFY every precondition from live data before a destructive action; if it is not met, mark the case BLOCKED instead of proceeding.


# Reference — story common facts (original run; data superseded by DATA above)
Common facts for every PSM-12707 spec (prepared/verified 2026-11-22 on beta) — included in each executor prompt; not a spec on its own.

- Story: PSM-12707 "Operator - Closed Accounts Report and Discard for Preserved and Newly Assigned Mail" (In Testing, developer mostafa ahmed). Zephyr keys: TC-n = PSM-T(38813+n) (TC-01 = PSM-T38814 … TC-76 = PSM-T38889), cycle PSM-R8.
- Source of the expected results: `releases/R94/R94 S2/PSM-12707 - …/02_Test-Cases/PSM-12707_cases.json` (read the TC you run there for full steps/expected) and the answers in `01_Gap-Analysis/PSM-12707_Gap-Analysis.md` sections 7–9.
- Business rules (story + tester answers):
  - The report lists one row per **store subscription** of store 101 that is Closed (0), Deactivated (5) or Unsubscribed (6) — for Active, Suspended, Payment Issue or Closed accounts. Not listed: Transferred (4), Locked/suspended (2) or Active (1) subscriptions, Closed & Deleted accounts. A reactivated subscription leaves the report.
  - Closing Date = the FIRST unsubscribe/deactivate/close date of the subscription; a later account closure does not change it. Re-subscribing clears it and a new closure starts a new date (count restarts at 0).
  - Total mail items = preserved items + items assigned after closing. New Items After Closing = items assigned after the latest closing date, counted until their Discard is completed. Count is NOT clickable (0 grey, >0 blue).
  - Customer unsubscribe/close → automatic Discard - Pending requests for the items present (current process). Operator/Manager closure → items preserved, NO Discard requests. Pending Discard requests are not cancelled by a closure or a reactivation.
  - Report Discard (row or "Discard Selected") sets all remaining items of that subscription directly to Discard/Recycle Complete (status 12) — no request in the queue; items of the account's active subscriptions are untouched; items that already have a Discard request get no duplicate. No fee, no plan allowance; notifications as today (baseline 2026-11-12: only the store email "New Operation(s) Requested!", no customer email/push). Account and subscription statuses do not change.
  - Discards are recorded in BOTH the action log (DB `action_log`, actions 40/41) and Reports → Activity Log (tester choice). A missing activity-log entry = question, not bug.
  - Admin and Operator roles and a Manager through Remote Login can discard. A blocked operator sees "Your operator account is blocked. You cannot discard mail items."
  - Second Discard on an already discarded row → 403 code 257 "Recycle not allowed for account" (UI: "Cannot recycle this account items.").
- Login: `operator_admin` = anaheim-admin@ (Admin, site 101), `operator_role` = qa.psm12419.op@ (Operator role, site 101), `operator_albuquerque` (site 1022; web login may hang — use the API token: `node integration/psm12707_tokens.js` stores PSM_TOKEN_OP_ABQ_12707; or report BLOCKED), `manager_super_admin` = helmy at https://managerbeta.postscanmail.com/, customers `qa12707_*` (Mailbox https://appbeta.postscanmail.com/login), `dev_dashboard` (logs only — never run any dashboard command). Password: each handle's password or defaults.password. The Operator portal may show a logo splash for up to ~60 s; wait up to 120 s for the login form. Close 2FA-recommendation (Cancel) / feedback (X) popups.
- Report: top menu "Reports" → left "Closed Accounts" = https://operatorbeta.postscanmail.com/reports/closed-accounts . Search "Mailbox or Name" (debounced). API behind the grid: GET /api/v2/service-sites/101/account-store-subscriptions?page=&sort_by=&sort_order=&filter_full_name_or_mailbox_number= (rows: mailbox_number, subscription_status, deactivated_at, items_count, new_items_after_closing_count, account{account_status,...}); sort_by 183 = New Items After Closing. The unfiltered first load can take 60–90 s on beta (known slowness): wait up to 150 s before calling it a failure, and record the time.
- API steps: `node ~/.claude/plugins/cache/elgazzar-plugins/agentex/0.28.1/skills/api-integration/scripts/run_api.js --env beta --entry <catalog>.<request> --param k=v … --log <SESSION_DIR>/logs/<name>.log`. Catalogs: `psm12707-op_ana` (closed-report, closed-report-search, closed-report-sort, recycle-account-items, recycle-no-body, item-by-barcode, item-history, lock-operation, close-subscriptions), `psm12707-op_role`, `psm12707-op_abq`, `psm12707-cust` (customer token), `psm12707-noauth`. account_ids is a JSON array (`--param account_ids=[577573]`). If a token is expired (401 on a call that should pass) run `node integration/psm12707_tokens.js` once and retry that call.
- DB checks are done by the orchestrator afterwards (no `db:` driver for MySQL): just record the UTC time and the IDs your scenario touched.
- Destructive actions (Discard, closures, Close & Delete, reactivation) are APPROVED by the user for the accounts named in your spec only. Never touch other accounts, team accounts (mona/nada/Rafik) or the accounts of another spec.
- Every console error / failed network call is a defect, except known noise: 404 on item images, store logo/favicon, Zoho, HelpScout Beacon, WebSocket on logout. Screenshot every scenario (pass and fail). Record request/response + `errors[].uuid` + UTC time for every failure.
- Known candidate defect (do not re-investigate, just reference): assigning mail to a Closed account whose store-101 subscription was unsubscribed before the closure → 403 code 15 "Unauthorized access" (QA-5 uuid 3e634650-e688-11f1-a48c-29ccae682ee6, b5 uuid bb2dbb20-e688-11f1-9aeb-534426bab6e1).


# Reference — test/psm-12707/02-report-ui.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — Closed Accounts report UI: rows, counts, sorting, search, auth, layout (read-only)
env: beta

Read-only spec: never click Confirm in a Discard dialog. Login as operator_admin. Mailboxes used read-only: 1034, 21170, 26098, 27293, 33520, 10100, 10043, 12588 (other specs may change counts of 1034/21170 — record what you see).

## TC-02 (PSM-T38815) — row for an Unsubscribed store subscription on an Active account
1. Log in, open Reports → Closed Accounts, wait for the grid (up to 150 s; record the load time)
2. Search 1034 → expected exactly 1 row (Customer Lyle Howard / Omni Vista Holdings LLC), Closing Date 2026-05-15, Total mail items ≥ New Items After Closing ≥ 1
3. api: psm12707-op_ana.closed-report-search --param site=101 --param search=1034 → same counts; subscription_status 6, account.account_status 1

## TC-06 (PSM-T38819) — no row for a Transferred subscription
1. Search 27293 → no row (empty grid / "No closed accounts found with items to discard.")

## TC-07 (PSM-T38820) — no row for a Locked (suspended, not closed) subscription
1. Search 33520 → no row

## TC-18 (PSM-T38831) — 0 when no qualifying items remain
1. Search 26098 → the row shows Total mail items 3 and New Items After Closing 0 in the grey zero style

## TC-19 (PSM-T38832) — count not clickable at 0 or > 0
1. Search 1034 → the count is plain text (no link style, no pointer cursor); click it → nothing opens, URL unchanged
2. Search 26098 → the 0 is grey; click it → nothing happens

## TC-20 (PSM-T38833) — identify rows with new items and reach Discard without clicking the count
1. Clear search; click the "New Items After Closing" header until sorted descending → rows with the highest counts first (expected first row mailbox 12588 with ~324); each row has its own enabled "Discard" button
2. Click "Discard" on row 1 → the confirmation dialog opens; click Cancel → dialog closes, nothing changes

## TC-21 (PSM-T38834) — ascending sort across pages
1. Sort ascending by New Items After Closing → first row has the lowest value; page 2 first value ≥ page 1 last value

## TC-22 (PSM-T38835) — descending sort across pages
1. Sort descending → page 2 first value ≤ page 1 last value

## TC-23 (PSM-T38836) — default Closing Date sort on opening and after leaving and returning
1. Note the default sort indicator when the report opens; sort by New Items After Closing; open Customers; return to Reports → Closed Accounts → the report is back in its default Closing Date sort (same as on first open)

## TC-24 (PSM-T38837) — search, pagination, selection and other columns' sorting with the new rows
1. Search "Lyle Howard" → the row of mailbox 1034 is returned
2. Clear; sort by Closing Date and by Total mail items; move to page 2 and back → each works; rows of Active (e.g. 13654), Suspended (21170) and Closed accounts are all present in the grid
3. Tick 2 rows → button shows "Discard Selected (2)"; untick both (do NOT discard)

## TC-25 (PSM-T38838) — released mailbox number now held by an active customer
1. Search 10100 → exactly 1 row: the closed subscription of account 1131 (96 items); the Active holder (account 202541) is not listed

## TC-26 (PSM-T38839) — mailbox number held by two closed subscriptions
1. Search 10043 → 2 rows expected (closed accounts 1771 and 73846, each with items — 73846 got item 6185772 on 2026-11-22). If only 1 row is listed, record which account is missing and its items count.

## TC-53 (PSM-T38866) — session expired before Discard
1. Search 1034; in DevTools delete localStorage auth_token (playwright: `localstorage-delete auth_token` or eval `localStorage.removeItem('auth_token')`)
2. Click "Discard" then Confirm → expected: the API returns 401, the app redirects to the login page, nothing is discarded (verify with api: psm12707-op_ana.closed-report-search --param search=1034 that the counts are unchanged). If the app discards or shows no redirect, FAIL.

## TC-54 (PSM-T38867) — report URL without login
1. In a fresh context (clear cookies + localStorage), open https://operatorbeta.postscanmail.com/reports/closed-accounts → login page; no report data loaded; log in → portal opens

## TC-63 (PSM-T38876) — layout and labels unchanged (Figma reference)
1. Compare the report with the PSM-12437 layout: columns checkbox | Mailbox | (Area ID) | Customer | Business Name | Closing Date | Total mail items | New Items After Closing | Discard; no new status column; Active/Suspended rows look like Closed rows. Screenshot.

## TC-64 (PSM-T38877) — 1440 / 1024 / 768 px
1. Resize to 1440, 1024, 768 → no overlap, no cut text, grid usable, Discard buttons visible. Screenshot each.

## TC-65 (PSM-T38878) — mobile layout (375 × 812)
1. Resize to 375 × 812; search 1034 → the card shows Mailbox, Customer, Closing Date, Total mail items, New Items After Closing and a Discard button. Screenshot.


# Reference — test/psm-12707/04-qa1-counts-discard.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — QA-1 (customer-unsubscribed Active account, multi-store): row, counts, boundary, multi-store, then one Discard checked for scope/status/fee/notifications
env: beta

Stateful — run in order, in one session. Account owned by this spec: QA-1 = qa12707_a1 (qa.psm12707.a1@softxpertdev.com, account 814106). Store-101 mailbox 13654 unsubscribed by the customer 2026-11-22 15:17:50 UTC; items before: 6182333 (barcode 859137), 6182334 (859138, X1); items after: 6185750 (860362, X2, assigned 15:19:4x), 6185751, 6185752. Store-1022 mailbox 83 (Active) item 6185785 (Y1). Login as operator_admin.
Note from the orchestrator: on 2026-11-22 the API showed 13654 with items_count 3 / new 3 — the two items from before the unsubscribe probably got automatic Discard requests from the customer unsubscribe. Record exactly what you see and check the status of 6182333/6182334 (api: psm12707-op_ana.item-history).

## TC-01 (PSM-T38814) — row for a store subscription deactivated by the customer on an Active account
1. Reports → Closed Accounts, search 13654 → exactly 1 row: Customer "QA12707 A1", Closing Date 2026-11-22 (15:17 UTC in the store format), New Items After Closing = 3
2. Open Customers, search 13654, open the profile → account status Active; store 101 subscription Unsubscribed/Deactivated; Albuquerque (mailbox 83) Active

## TC-11 (PSM-T38824) — count only items assigned after the closing date
1. Search 13654 → New Items After Closing = 3 (6185750-6185752). Total mail items: record the value. Expected by the test case: 5 (2 preserved + 3 new). If Total is 3 because the 2 earlier items have automatic Discard - Pending requests (customer unsubscribe), record their status from item-history and mark the scenario PASS-with-question (the orchestrator will ask the user whether pending-Discard items belong in Total).

## TC-13 (PSM-T38826) — boundary: item just before vs just after the deactivation time
1. api: psm12707-op_ana.item-history --param item_id=6182334 and item_id=6185750 → X1 assigned 2026-11-12 (before 15:17:50), X2 assigned after 15:17:50 on 2026-11-22
2. Report search 13654 → X1 not counted in New, X2 counted (New = 3 includes 6185750)

## TC-09 (PSM-T38822) — only the logged-in store's items and counts for a multi-store account
1. Report (store 101) search 13654 → New = 3; the store-1022 item 6185785 is not counted
2. api: psm12707-op_abq.closed-report-search --param site=1022 --param search=83 → 0 rows (the store-1022 subscription is Active)

## TC-31 + TC-34 + TC-35 + TC-36 (PSM-T38844, PSM-T38847, PSM-T38848, PSM-T38849) — ONE Discard of 13654 (DESTRUCTIVE)
1. Record the UTC time. Search 13654, click "Discard", read the dialog text (screenshot), confirm → success message
2. TC-31: api: psm12707-op_ana.item-history for 6185750, 6185751, 6185752 → Discard operation status 12 (Recycle Complete), completed by 188, no pending request. api: psm12707-op_abq.closed-report-search is not needed; instead api: psm12707-op_ana.item-by-barcode is not available for store 1022 — so log in to Mailbox as qa12707_a1 (https://appbeta.postscanmail.com/login) and check item 6185785 (Albuquerque) is still in the inbox, not discarded
3. TC-34: Operator → Customers → profile of 13654 → account still Active; store-101 subscription still Unsubscribed (not reactivated)
4. TC-35: in the Mailbox as qa12707_a1 → Billing / statements: no new discard fee or charge after the Discard time
5. TC-36: log in to the developer dashboard (dev_dashboard; read logs only, never run commands) → Logs → Email, From/To = Discard time ± 2 min → only "New Operation(s) Requested!" to the store address; no email to qa.psm12707.a1@softxpertdev.com. Logs → Events → Queued Events for the same minute → no PushNotificationEvent for user 806727
6. Report search 13654 → 0/0 or no row


# Reference — test/psm-12707/05-b2-lifecycle.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — b2 lifecycle: locking, reactivation with pending Discards, re-deactivation reset, report Discard with pending items, no restore
env: beta

Stateful — run in order, in one session. Account owned by this spec: b2 = qa12707_b2 (qa.psm12707.b2@softxpertdev.com, account 814119, user 806740, store-101 subscription 467266 mailbox 19014, Albuquerque mailbox 166 Active). State on 2026-11-22 15:20:06 UTC: store 101 unsubscribed by the customer; items 6185753, 6185754, 6185755 (barcodes 860365–860367) have automatic Discard - Pending requests (operation_id 10, status 9); item 6185756 (860368) assigned after the unsubscribe (New).
Operators: A = operator_admin, B = operator_role (qa.psm12419.op@). Customer actions in Mailbox (https://appbeta.postscanmail.com/login) as qa12707_b2: Settings → Mailboxes/Addresses → the Anaheim address → reactivate/subscribe or deactivate/unsubscribe.

## TC-48 (PSM-T38861) — a customer Discard request locked by one operator cannot be processed by another
1. As A: Mail → Requests → Discard, search 19014 → 3 pending Discard requests; lock the request of 6185753 (or api: psm12707-op_ana.item-history --param item_id=6185753 to get its mail operation id, then psm12707-op_ana.lock-operation --param op_id=<id>)
2. As B (api: psm12707-op_role.lock-operation --param op_id=<same id>) → refused (403 code 91 / "locked by another operator"); B cannot complete it. A keeps the lock (needed for TC-40).

## TC-38 (PSM-T38851) — row removed when the subscription is reactivated
1. Report search 19014 → row listed (Total ≥ 1, New = 1)
2. As the customer qa12707_b2 in Mailbox: reactivate/subscribe the Anaheim address → subscription Active. Record the UTC time.
3. Report search 19014 → no row

## TC-39 (PSM-T38852) — pending customer Discard request kept on reactivation
1. As A: Mail → Requests → Discard, search 19014 (or item-history for 6185754, 6185755) → the requests are still Pending (not cancelled)

## TC-40 (PSM-T38853) — in-progress (locked) Discard completes after reactivation
1. As A: complete the Discard request of 6185753 that A locked in TC-48 → Discard Completed with no error (item-history shows status 12)

## TC-42 + TC-45 + TC-15 (PSM-T38855, PSM-T38858, PSM-T38828) — customer deactivates again: count reset, automatic Discards, old pending kept
1. As A: assign 1 Pending item at store 101 to qa12707_b2 / mailbox 19014 (Assign Mail → Pending) while the subscription is Active → note item id (I-new)
2. As the customer: unsubscribe the Anaheim address again (D2). Record the UTC time.
3. Report search 19014 → Closing Date = D2; New Items After Closing = 0 (TC-42 reset); Total = remaining items
4. TC-42: Requests → Discard search 19014 → automatic Discard - Pending requests exist for the items present at D2 (I-new and 6185756)
5. TC-45: the old pending requests of 6185754 and 6185755 are still Pending (not cancelled, not duplicated)
6. TC-15: as A complete the pending Discard of 6185754 → report Total decreases by 1; New stays 0 (6185754 was assigned before D2)

## TC-32 (PSM-T38845) — report Discard does not create a second request for items that already have one (DESTRUCTIVE)
1. Report search 19014 → Discard → confirm → success
2. api: psm12707-op_ana.item-history for 6185755, 6185756 and I-new → each has exactly ONE Discard operation (the pending one is completed, no duplicate); all status 12. Record what happened to the pending requests.

## TC-41 (PSM-T38854) — Discard Completed items are not restored on reactivation
1. As the customer reactivate the Anaheim address again
2. Search Mail / item-history for 6185753 → still Recycle/Discard Complete; in the Mailbox the item is not restored to the inbox and allows no operations


# Reference — test/psm-12707/01-api.md (procedure only; data superseded by DATA above)
Type: PSM-12707 — API checks of the Closed Accounts report and Discard (no browser)
env: beta
Drivers: api

Stateful — run in order, in one session. Accounts owned by this spec: 577573 (mailbox 23616), 201181 (mailbox 13169), 518181 (store 1022, read/reject only), 600811 (reject only).

## TC-55 (PSM-T38868) — rows for closed, deactivated and unsubscribed subscriptions of Active, Suspended and Closed accounts
1. api: psm12707-op_ana.closed-report-search --param site=101 --param search=13654 --expect-status 200 → expect 1 row, mailbox_number 13654, subscription_status 6, account.account_status 1 (Active), new_items_after_closing_count ≥ 1
2. api: same with search=21170 → 1 row, subscription_status 6, account.account_status 2 (Suspended)
3. api: same with search=10371 → 1 row, subscription_status 0, account.account_status 2 (Suspended, closed by operator 2026-11-22 15:18:21)
4. api: same with search=37638 → 1 row, account.account_status 0 (Closed)
5. api: same with search=27293 → 0 rows (Transferred subscription)
6. api: same with search=33520 → 0 rows (Locked subscription of Active account 526435)

## TC-56 (PSM-T38869) — sort by New Items After Closing (sort_by=183)
1. api: psm12707-op_ana.closed-report-sort --param site=101 --param page=1 --param sort_by=183 --param sort_order=asc → 200; new_items_after_closing_count is non-decreasing across data[]
2. api: same with sort_order=desc → 200; non-increasing
3. api: same with page=2 and sort_order=desc → first value on page 2 ≤ last value on page 1

## TC-58 (PSM-T38871) — reject Discard for an account with only active subscriptions
1. api: psm12707-op_ana.recycle-account-items --param account_ids=[600811] → expected 403 code 257 "Recycle not allowed for account" (or another 4xx); nothing changes. A 200 is a FAIL (would discard a fully active customer).

## TC-59 (PSM-T38872) — reject Discard for another store's account
1. api: psm12707-op_ana.recycle-account-items --param account_ids=[518181] (Active account, unsubscribed only at store 1022) → expected 403/404; a 200 is a FAIL.
2. api: psm12707-op_abq.closed-report-search --param site=1022 --param search=641 → informational: the store-1022 row exists for the store-1022 operator (record counts; do NOT discard).

## TC-60 (PSM-T38873) — 401 without a token, customer token rejected
1. api: psm12707-noauth.closed-report-search --param site=101 --param search=13654 → 401
2. api: psm12707-noauth.recycle-account-items --param account_ids=[577573] → 401, nothing discarded
3. api: psm12707-cust.closed-report-search --param site=101 --param search=13654 → 401 or 403
4. api: psm12707-cust.recycle-account-items --param account_ids=[577573] → 401 or 403, nothing discarded

## TC-62 (PSM-T38875) — 422 for invalid sort_by and account_ids
1. api: psm12707-op_ana.closed-report-sort --param site=101 --param page=1 --param sort_by=99999 --param sort_order=asc → 422 (validation). A 200 or 500 is a FAIL (record which).
2. api: psm12707-op_ana.recycle-account-items --param account_ids=[] → 422
3. api: psm12707-op_ana.recycle-account-items --param account_ids=["abc"] → 422
4. api: psm12707-op_ana.recycle-no-body → 422

## TC-57 (PSM-T38870) — Discard creates Recycle Complete only for the deactivated subscription's items of an Active account (DESTRUCTIVE)
1. api: psm12707-op_ana.closed-report-search --param site=101 --param search=23616 → note items_count and new_items_after_closing_count (account 577573, items 6185773/6185774 assigned 2026-11-22)
2. api: psm12707-op_ana.recycle-account-items --param account_ids=[577573] → 200 {"status":1,"data":true}; record the UTC time
3. api: psm12707-op_ana.item-history --param item_id=6185773 and item_id=6185774 → each has a Discard operation (operation_id 10) with status 12 "Recycle Complete" completed by operator 188; no pending request
4. api: psm12707-op_ana.closed-report-search --param search=23616 → 0 rows or counts 0/0
(The orchestrator checks in the DB that items of 577573's active subscriptions were untouched.)

## TC-61 (PSM-T38874) — no duplicate Recycle when Discard is sent twice (DESTRUCTIVE)
1. api: psm12707-op_ana.recycle-account-items --param account_ids=[201181] and, immediately after, psm12707-op_role.recycle-account-items --param account_ids=[201181] (run the two commands in parallel with `&` in one shell line) → exactly one 200 and one 403 code 257 "Recycle not allowed for account"
2. api: psm12707-op_ana.item-history --param item_id=6185775 and 6185776 → exactly ONE Discard operation each (status 12)
