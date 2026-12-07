Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12707 Closed Accounts rows, counts and API (smoke TC-01/05/10/11/55)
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

## Cases to run (11)
- R-TC-05 (PSM-T38818) — [Operator][Functional] check that operator should still see Closed accounts in the Closed Accounts report as before
- R-TC-01 (PSM-T38814) — [Operator][Functional] check that operator should see a Closed Accounts row for a store subscription deactivated by the customer on an Active account
- R-TC-10 (PSM-T38823) — [Operator][Functional] check that the system should include items assigned after deactivation in the Mail Items total
- R-TC-11 (PSM-T38824) — [Operator][Functional] check that the system should count only items assigned after the subscription's closing/deactivation date
- R-TC-02 (PSM-T38815) — [Operator][Functional] check that operator should see a Closed Accounts row for an Unsubscribed store subscription on an Active account
- R-TC-03 (PSM-T38816) — [Operator][Functional] check that operator should see a Closed Accounts row for a store subscription closed by the operator on a Suspended account
- R-TC-09 (PSM-T38822) — [Operator][Functional] check that operator should see only the logged-in store's items and counts for a multi-store account
- R-TC-12 (PSM-T38825) — [Operator][Functional] check that the system should keep the first deactivation date as Closing Date when the account is closed later
- R-TC-14 (PSM-T38827) — [Operator][Functional] check that the system should increase the count when an item is assigned through Upload By Customer, Assign Pending, Assign Flagged and Returned Mail
- R-TC-15 (PSM-T38828) — [Operator][Functional] check that the system should not list a customer-unsubscribed subscription whose remaining items all have pending Discard requests and should not count those items
- R-TC-55 (PSM-T38868) — [Operator][API] check that the system should return rows for closed, deactivated and unsubscribed subscriptions of Active, Suspended and Closed accounts

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **p1** = qa.r94reg.p1b@softxpertdev.com — "QA R94P1B", account 833664 (#238286), user 830989. Anaheim mbx 49 (sub 484707, site 101, alias 844539); Albuquerque mbx 454 (sub 484708, site 1022, alias 844539). Items (item id/barcode): ANA: 6197767/860797, 6197768/860798, 6197769/860799 · ABQ: 6197791/117039
- **p2** = qa.r94reg.p2b@softxpertdev.com — "QA R94P2B", account 833665 (#325913), user 830990. Anaheim mbx 50 (sub 484709, site 101, alias 844540); Albuquerque mbx 511 (sub 484710, site 1022, alias 844540). Items (item id/barcode): ANA: 6197770/860800, 6197771/860801, 6197772/860802 · ABQ: 6197792/117040
- **p3** = qa.r94reg.p3b@softxpertdev.com — "QA R94P3B", account 833666 (#132310), user 830991. Anaheim mbx 51 (sub 484711, site 101, alias 844541); Albuquerque mbx 512 (sub 484712, site 1022, alias 844541). Items (item id/barcode): ANA: 6197773/860803, 6197774/860804, 6197775/860805 · ABQ: 6197793/117041
- **p4** = qa.r94reg.p4@softxpertdev.com — "QA R94P4", account 820515 (#348272), user 814681. Anaheim mbx 23 (sub 472941, site 101, alias 839886); Albuquerque mbx 364 (sub 472942, site 1022, alias 839886). Items (item id/barcode): ANA: 6190015/860623, 6190016/860624, 6190017/860625 · ABQ: 6190072/116986
- p1: customer DEACTIVATES the Anaheim address (TC-01), then assign 2 new items to it (TC-10/11: Total = 3 + 2, New = 2; an item assigned before stays out of New).
- p2: customer UNSUBSCRIBES the Anaheim address (status 6, TC-02). TC-15: on p2 the items present at unsubscribe get automatic Discard - Pending → the row must not be listed while ALL its remaining items have pending Discard (record what you see).
- p3: operator_admin closes p3's Anaheim subscription, then Manager SUSPENDS the account (TC-03 → row still listed for a Suspended account). TC-12: later the Manager closes p3's whole account → Closing Date stays the first (Anaheim) closing date.
- p4: multi-store counts (TC-09): close p4's Anaheim subscription only; Anaheim report shows only Anaheim items; Albuquerque report (operator_albuquerque) does not list p4.
- TC-14: increase the count via Upload By Customer AND Assign Mail → Pending (assign one of YOUR uploaded pending items); Flagged/Returned only if you can create such an item yourself, otherwise note "channel not available".
- TC-05: any existing Closed account still listed as before (read-only).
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


# Reference — test/psm-12707/07-reclose-and-dates.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — re-closure by Operator/Manager, first closing date, Suspended operator-closed row, Closed & Deleted
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: b3 qa12707_b3 (account 814120, store-101 subscription 467269 mailbox 10774, Active after unsubscribe/resubscribe on 2026-11-22; items 6185757 (assigned while unsubscribed) and 6185758–6185760 (after resubscribe)), QA-4 qa12707_a4 (account 814108, subscription 467245 mailbox 26453, Active after unsubscribe/resubscribe; items 6182341, 6185761, 6185762), b5 qa12707_b5 (account 814124, mailbox 28323: unsubscribed D1 = 2026-11-22 15:22:47 UTC, items 6185780/6185781, account closed D2 = 15:23:54 UTC), QA-5 qa12707_a5 (account 814107, mailbox 12067, Closed), account 209838 (was Suspended; mailbox 10371, its only subscription 128000 closed by anaheim-admin 2026-11-22 15:18:21 UTC, which also closed the account; items 6185779 + 1 older). Login as operator_admin; Manager = manager_super_admin.

## TC-03 (PSM-T38816) — row for a store subscription closed by the operator on a Suspended account
1. Report search 10371 → 1 row, Closing Date 2026-11-22, Total ≥ 1, New = 1 (item 6185779)
2. Customers → 10371 profile → record the account status. NOTE (orchestrator, DB 2026-11-22): account 209838 had only this subscription and became Closed (closed_at 15:18:21) when the operator closed it — record it as an observation/question, not a FAIL; the row must still be listed

## TC-28 (PSM-T38841) — Discard items of a closed subscription on a Suspended account (DESTRUCTIVE)
1. Search 10371 → Discard → confirm → success; refresh → 0/0 or no row; item-history 6185779 → status 12

## TC-12 (PSM-T38825) — Closing Date keeps the first deactivation date after the account is closed later
1. Report search 28323 → Closing Date = 2026-11-22 15:22 (D1, in the store's display format), NOT 15:23:54 (D2); New Items After Closing = 2 (6185780/6185781 assigned between D1 and D2 — no reset at the account closure)
2. api: psm12707-op_ana.closed-report-search --param site=101 --param search=28323 → deactivated_at = D1, account.account_status 0

## TC-43 + TC-46 (PSM-T38856, PSM-T38859) — operator closes the subscription again: count reset, no automatic Discards, statuses unchanged
1. Record the statuses of 6185757–6185760 (item-history). Report search 10774 → no row (subscription Active)
2. Operator closes the store-101 subscription (Customers → 10774 → close, or api: psm12707-op_ana.close-subscriptions --param account_id=814120 --param subscription_ids=[467269] --param reason=PSM-12707 QA). Record UTC time.
3. Report search 10774 → 1 row, Closing Date = now, New Items After Closing = 0, Total = 4 (preserved)
4. Requests → Discard search 10774 → no new automatic Discard request; item statuses unchanged (TC-46)

## TC-44 (PSM-T38857) — Manager closes the subscription again: count reset, no automatic Discards (part 2 automatic job = BLOCKED)
1. Manager → Customers → qa.psm12707.a4@softxpertdev.com → close the store-101 (Anaheim) subscription (or the account if only account close exists). Record UTC time.
2. Operator report search 26453 → New = 0, Total = 3; Requests → Discard → no new request
3. Part 2 (automatic closure job) → BLOCKED: needs a developer to run the job (never run dashboard commands).

## TC-08 (PSM-T38821) — no row for a Closed & Deleted account (DESTRUCTIVE, irreversible — approved)
1. Report search 12067 (QA-5, Closed) → record whether a row exists now (QA-5's 2026-11-22 assignment failed, so it may have 0 items; record items)
2. Manager → Customers → qa.psm12707.a5@softxpertdev.com → Close & Delete (delete account info). Record UTC time.
3. Report search 12067 → no row
