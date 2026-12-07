Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12707 report Discard (smoke TC-27/29)
env: beta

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

## Cases to run (14)
- R-TC-27 (PSM-T38840) — [Operator][Functional] check that operator should discard all remaining items of a deactivated subscription on an Active account and they should be Recycle Complete at once
- R-TC-31 (PSM-T38844) — [Operator][Functional] check that the system should not touch items of the account's active subscriptions when a deactivated subscription is discarded
- R-TC-32 (PSM-T38845) — [Operator][Functional] check that the system should not create a second Discard request for items that already have one
- R-TC-34 (PSM-T38847) — [Operator][Functional] check that the system should not reactivate the subscription or change the account status after Discard Completed
- R-TC-35 (PSM-T38848) — [Operator][Functional] check that the system should not charge a fee or use plan allowance for a Discard on an Active account
- R-TC-28 (PSM-T38841) — [Operator][Functional] check that operator should discard the items of a closed subscription on a Suspended account
- R-TC-29 (PSM-T38842) — [Operator][Functional] check that operator should discard the items of a Closed account as before
- R-TC-47 (PSM-T38860) — [Operator][Functional] check that the system should reject a second operator's Discard on an already discarded row with "Recycle not allowed for account"
- R-TC-51 (PSM-T38864) — [Operator][Authorization] check that an operator with the Operator role should discard from the Closed Accounts report
- R-TC-57 (PSM-T38870) — [Operator][API] check that the system should create Recycle requests only for the deactivated subscription's items of an Active account
- R-TC-58 (PSM-T38871) — [Operator][API] check that the system should reject Discard for an account with only active subscriptions at the store
- R-TC-59 (PSM-T38872) — [Operator][API] check that the system should reject Discard for another store's account
- R-TC-60 (PSM-T38873) — [Operator][API] check that the system should return 401 without a token and reject a customer token
- R-TC-61 (PSM-T38874) — [Operator][API] check that the system should not create duplicate Recycle requests when Discard is sent twice

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **q1** = qa.r94reg.q1b@softxpertdev.com — "QA R94Q1B", account 833668 (#534659), user 830993. Anaheim mbx 53 (sub 484715, site 101, alias 844543); Albuquerque mbx 520 (sub 484716, site 1022, alias 844543). Items (item id/barcode): ANA: 6197779/860809, 6197780/860810, 6197781/860811 · ABQ: 6197796/117044
- **q2** = qa.r94reg.q2b@softxpertdev.com — "QA R94Q2B", account 833669 (#458138), user 830994. Anaheim mbx 54 (sub 484717, site 101, alias 844544); Albuquerque mbx 526 (sub 484718, site 1022, alias 844544). Items (item id/barcode): ANA: 6197782/860812, 6197783/860813, 6197784/860814 · ABQ: 6197797/117045
- **q3** = qa.r94reg.q3b@softxpertdev.com — "QA R94Q3B", account 833670 (#190694), user 830995. Anaheim mbx 55 (sub 484719, site 101, alias 844545); Albuquerque mbx 543 (sub 484720, site 1022, alias 844545). Items (item id/barcode): ANA: 6197785/860815, 6197786/860816, 6197787/860817 · ABQ: 6197798/117046
- q1: customer deactivates Anaheim → TC-27 Discard the row (all remaining items → Discard/Recycle Complete at once), TC-31 its Albuquerque item untouched, TC-34 account/subscription statuses unchanged, TC-35 no fee / plan allowance (Usage Details before/after), TC-47 a second Discard on the same row → 403 code 257 / "Cannot recycle this account items.", TC-61 API Discard sent twice → no duplicate.
- q2: put a customer Discard request on Anaheim item #0 first, then operator closes the Anaheim subscription → TC-32 report Discard creates no second request for item #0; TC-51 run that Discard as operator_role; TC-57 API recycle-account-items creates requests only for the closed subscription's items.
- q3: operator closes q3's Anaheim subscription, Manager suspends the account → TC-28; then close the whole account → TC-29 Discard of a Closed account as before.
- TC-58 (active-only account → reject): run it on q3 at the very start, while all its subscriptions are still Active. TC-59 another store's account: Discard an Albuquerque-only closed row as operator_admin → rejected. TC-60 no token / customer token.
## How to build states on your accounts (all approved for YOUR DATA accounts only)
- Customer requests: `node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'` (Scan), `/items/actions/shred '{"ids":[..],"ddc":0}'`, `/items/actions/recycle '{"ids":[..],"ddc":0}'` (Discard).
- Assign MORE items to your accounts: Operator → Upload New Mail → Upload By Customer (search the mailbox number) with test/psm-12419/envelope-sample.png, or `node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` then lock + complete-assign one of YOUR new pending ops (`node tools/psm12734_data.js assign <operatorEmail> <opId> <userId> <aliasId>`; list pending ops with `node tools/psm12734_data.js find <operatorEmail> <site> <mailbox>` and take only ops created by your own upload). Large Envelope / Package: `UPLOAD_TYPE="Large Envelope" node tools/psm_bulk_upload.js …`.
- Customer deactivates / unsubscribes a store address: Mailbox → Settings → Mailing Addresses (address row action, record the exact labels) — keep at least one other active address so the account stays Active, unless your case closes the account.
- Operator closes a store subscription / account: Operator → Customers → <mailbox> → Close Account (Anaheim and DEMO = direct close; Atlanta = close REQUEST confirmed by Manager).
- Manager (helmy, https://managerbeta.postscanmail.com/dashboard/customers/<accountId>): confirm/reject close requests, Close Account (tick single subscriptions on multi-address accounts), Reopen Account, Suspend, Remote Login. If Reopen returns 422 for the owner email, append nothing — these accounts already have @softxpertdev.com emails; record it.
- Item checks: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"` (last_mail_operation: operation_id 8 Scan, 9 Shred, 10 Discard/Recycle, 5 Ship; last_status_id; cancellation), or the API catalogs named in the reference (tokens: `node integration/psm_tokens.js` / `node integration/psm12707_tokens.js`; if a catalog entry has the old account baked in, call the same path with psm_op.js instead).
- Mailbox numbers in the reference files (29657, 33885, 118, 18182 …) are the OLD accounts: use your DATA mailbox numbers.
- Steps/expected: releases/R94/R94 S2/PSM-12707 - Operator - Closed Accounts Report and Discard — Handle Mail Assigned After Store Subscription Closing or Deactivation/02_Test-Cases/PSM-12707_cases.json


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


# Reference — test/psm-12707/08-discard-roles-logs.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — Discard on Active / Closed rows, confirmation cancel, second operator, Operator role, Manager Remote Login, activity/action log
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: 5856 (mailbox 12722, Active + Unsubscribed; discardable items 6185786, 6185787 assigned 2026-11-22 15:46 UTC), 520958 (mailbox 13203, Closed, 1 item), 173 sschreiber@ (mailbox 28298, Active + Unsubscribed; discardable item 6185788 assigned 15:46 UTC plus 13 items with pending customer Discards), 189472 (mailbox 27430, item 6185777), 536216 (mailbox 32482, item 6185778). Login as operator_admin unless stated.

## TC-33 (PSM-T38846) — current confirmation; nothing created on Cancel
1. Report search 12722 → note counts; click "Discard" → dialog (title/text/buttons — screenshot) → Cancel → counts unchanged

## TC-27 (PSM-T38840) — Discard all remaining items of a deactivated subscription on an Active account; Recycle Complete at once (DESTRUCTIVE)
1. Search 12722 → note Total/New → Discard → confirm → success; record UTC time
2. Refresh → 0/0 or no row; pick one item of 5856 from the API (api: psm12707-op_ana.closed-report-search before the discard gives the counts; use Search Mail by mailbox 12722 to find a barcode) → item-history shows status 12 completed by 188, no pending request

## TC-29 (PSM-T38842) — Discard the items of a Closed account as before (DESTRUCTIVE)
1. Search 13203 → Discard → confirm → success → refresh → no row

## TC-47 + TC-49 (PSM-T38860, PSM-T38862) — second operator's Discard rejected; Discard logged (DESTRUCTIVE)
1. Search 28298 (account 173) → keep the row visible; record UTC time; click Discard → confirm → success
2. Immediately: api: psm12707-op_role.recycle-account-items --param account_ids=[173] → 403 code 257 "Recycle not allowed for account" (second operator). In the UI (page not refreshed) click Discard on the same row again → error "Cannot recycle this account items."; no new operation
3. TC-49: Reports → Activity Log (filter today) → entry for the Discard by anaheim-admin with account/mailbox/time — if missing, record it (question, not bug). The orchestrator checks DB action_log rows 40/41.

## TC-51 (PSM-T38864) — Operator-role user can discard (DESTRUCTIVE)
1. Log out; log in as operator_role (qa.psm12419.op@) → Reports → Closed Accounts → search 27430 → Discard button present → confirm → success; record UTC time

## TC-50 + TC-52 (PSM-T38863, PSM-T38865) — Manager through Remote Login views the report and discards; logged with the Manager as actor (DESTRUCTIVE)
1. Manager (https://managerbeta.postscanmail.com/, manager_super_admin) → find how a Manager opens the Operator portal of store 101 (e.g. Stores → Anaheim → Remote Login / "Login as operator"). If no such path exists, mark both BLOCKED with what you checked (Manager remote login into a customer mailbox is NOT this).
2. In the remote Operator session: Reports → Closed Accounts → search 32482 → Discard → confirm → success; record UTC time
3. Reports → Activity Log → the entry shows the Manager (not anaheim-admin) as actor (record what is shown)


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


# Reference — test/psm-12707/03-assign-and-mixed-discard.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — count updates on assign / return / reassign for mailbox 1034, then Discard Selected of mixed rows
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: 151200 (mailbox 1034, Active + Unsubscribed), 583943 (mailbox 21170, Suspended + Unsubscribed, items 6185770/6185771), 87133 (account 3813, Closed 2017, 1 item) — 37638 is not listed (no discardable items). Login as operator_admin.
To get new items for assignment use Upload New Mail / Assign Mail → Pending at store 101 (there are Pending items; pick any). Recipient for 1034: the owner "Lyle Howard" (account 151200).

## TC-05 (PSM-T38818) — Closed accounts still listed as before
1. Open Reports → Closed Accounts; search 87133 → 1 row with Closing Date = the first unsubscribe/close date and its Total / New counts; clear search → Closed-account rows listed together with Active/Suspended rows; same columns

## TC-10 (PSM-T38823) — items assigned after deactivation are included in the Mail Items total
1. Search 1034 → note Total mail items T0 and New Items After Closing N0
2. Assign 1 item to mailbox 1034 (Upload By Customer, or Assign Mail → Pending: search recipient by mailbox 1034 / "Lyle Howard" — the recipient must be selectable although the subscription is unsubscribed) → assigned with no error
3. Back to the report, search 1034 → Total = T0 + 1 and New = N0 + 1

## TC-14 (PSM-T38827) — count increases through Upload By Customer, Assign Pending, Assign Flagged, Returned Mail
1. For each available flow (Upload By Customer, Assign Mail → Pending, Assign Mail → Flagged if a flagged item exists, Returned Mail if a returned item exists) assign 1 item to 1034, then refresh the report → New increases by 1 after each. A flow with no available item at store 101 is recorded as not-applicable (do not create flagged/returned items).

## TC-16 (PSM-T38829) — count decreases when an item is returned to the mailroom
1. Note N; open Search Mail, find one of the items you assigned to 1034 in this spec, choose "Return to mailroom" (or the equivalent action) → item returned
2. Report search 1034 → New = N − 1 and Total decreased by 1

## TC-17 (PSM-T38830) — count decreases when an item is reassigned to another customer
1. In Returned Mail reassign the returned item to the Active customer abdelrhman@softxpertdev.com (mailbox_user) → reassigned
2. Report search 1034 → New unchanged from the TC-16 value (the item already left); record values. If reassigning another 1034 item is possible, do it and expect New − 1.

## TC-30 (PSM-T38843) — Discard Selected for rows of mixed account statuses (DESTRUCTIVE, last)
1. Search/select the rows of 1034 (Active), 21170 (Suspended) and 87133 (Closed) — use the search for each and tick its checkbox (if the selection does not survive a new search, clear the search and find the three rows by sorting/paging) → "Discard Selected (3)"
2. Click "Discard Selected (3)" and confirm → success message
3. Refresh; search each mailbox → 0/0 or no row. api: psm12707-op_ana.item-history --param item_id=6185770 → Discard operation status 12 (Recycle Complete), no pending request
4. api: psm12707-op_ana.closed-report-search --param site=101 --param search=1034 → 0 rows or 0/0. Record the UTC time of the Discard (orchestrator checks fees/statuses in DB).
