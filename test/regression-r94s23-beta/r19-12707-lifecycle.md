Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12707 reactivation / re-closing / preserved mail (smoke TC-38)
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

## Cases to run (9)
- R-TC-38 (PSM-T38851) — [Operator][Functional] check that the system should remove the row when the subscription is reactivated
- R-TC-39 (PSM-T38852) — [Operator][Functional] check that the system should keep a pending customer Discard request when the subscription is reactivated
- R-TC-41 (PSM-T38854) — [Operator][Functional] check that the system should not restore a Discard Completed item when the subscription is reactivated
- R-TC-42 (PSM-T38855) — [Operator][Functional] check that the system should reset the count and create automatic Discard requests when the customer deactivates again
- R-TC-43 (PSM-T38856) — [Operator][Functional] check that the system should reset the count without automatic Discard requests when the operator closes the subscription again
- R-TC-45 (PSM-T38858) — [Operator][Functional] check that the system should not cancel pending Discard requests when the subscription is closed again
- R-TC-71 (PSM-T38884) — [Operator][Functional] check that operator should see preserved items in Mail Items with New Items After Closing 0 after the operator closes an account
- R-TC-72 (PSM-T38885) — [Operator][Functional] check that operator should see preserved items in Mail Items with New Items After Closing 0 after the operator closes a store subscription of an Active account
- R-TC-75 (PSM-T38888) — [Operator][Functional] check that operator should discard preserved items directly to Discard Completed without submitting Discard requests

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **q4** = qa.r94reg.q4@softxpertdev.com — "QA R94Q4", account 820519 (#209503), user 814685. Anaheim mbx 27 (sub 472949, site 101, alias 839890); Albuquerque mbx 394 (sub 472950, site 1022, alias 839890). Items (item id/barcode): ANA: 6190027/860635, 6190028/860636, 6190029/860637 · ABQ: 6190076/116990
- **q5** = qa.r94reg.q5@softxpertdev.com — "QA R94Q5", account 820520 (#370122), user 814686. Anaheim mbx 28 (sub 472951, site 101, alias 839891); Albuquerque mbx 411 (sub 472952, site 1022, alias 839891). Items (item id/barcode): ANA: 6190030/860638, 6190031/860639, 6190032/860640 · ABQ: 6190077/116991
- q4: customer deactivates Anaheim (auto Discard - Pending on its items) → Discard one row item flow per TC-41 (report Discard completes the rest) → customer resubscribes the SAME Anaheim address → TC-38 row removed, TC-39 the pending customer Discard kept, TC-41 Discard Completed items not restored → customer deactivates again → TC-42 count reset + new automatic Discard requests → operator closes it again → TC-43 / TC-45.
- q5: TC-72 operator closes q5's Anaheim subscription (account stays Active via Albuquerque) → preserved items in Mail Items, New = 0; TC-71 then operator closes the whole account (Albuquerque too, operator_albuquerque) → preserved, New 0; TC-75 report Discard → items straight to Discard Completed, no requests.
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


# Reference — test/psm-12707/06-preserved-mail.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — preserved mail after Operator/Manager closures, close request, direct Discard Completed
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: QA-6 qa12707_a6 (account 814121, mailbox 48585, items 6185764–6185766 barcodes 860376–860378, store 101 only), QA-7 qa12707_a7 (account 814113, store-101 subscription 467253 mailbox 22064, items 6182342/6182343; Albuquerque 141 Active), b8 qa12707_b8 (account 814123, mailbox 10251, items 6185767/6185768), b9 qa12707_b9 (account 814122, mailbox 26438, item 6185769). Login as operator_admin; Manager = manager_super_admin.

## TC-71 (PSM-T38884) — preserved items after the operator closes an account
1. Operator → Customers → search 48585 → open the profile → close the account (keep account info). Record UTC time.
2. Reports → Closed Accounts, search 48585 → 1 row: Total mail items = 3 (preserved), New Items After Closing = 0
3. Search Mail / api: psm12707-op_ana.item-history for 6185764–6185766 → statuses unchanged (New); no Discard request created by the closure

## TC-75 (PSM-T38888) — Discard preserved items directly to Discard Completed (DESTRUCTIVE)
1. Search 48585 → Discard → confirm → success
2. Mail → Requests → Discard search 48585 → no pending request
3. item-history 6185764–6185766 → Discard operation status 12 completed by 188

## TC-72 (PSM-T38885) — preserved items after the operator closes a store subscription of an Active account
1. Customers → 22064 → close only the store-101 subscription (or api: psm12707-op_ana.close-subscriptions --param account_id=814113 --param subscription_ids=[467253] --param reason=PSM-12707 QA) → closed; account stays Active
2. Report search 22064 → Total = 2 (preserved), New = 0
3. Requests → Discard search 22064 → no request; items keep their status

## TC-73 (PSM-T38886) — preserved items after a Manager closes the account
1. Manager (https://managerbeta.postscanmail.com/, manager_super_admin) → Customers → search qa.psm12707.b8@softxpertdev.com → close the account. Record UTC time.
2. Operator report search 10251 → Total = 2, New = 0
3. Requests → Discard search 10251 → no request

## TC-74 (PSM-T38887) — a pending close request does not add the account before the closure succeeds
1. Find how an account-closure request stays pending on beta: e.g. the customer qa12707_b9 requests account closure in Mailbox while item 6185769 has a pending operation, or the operator's close action creates a close request for PSM (Customers → 26438 → close: if the app says a close request was sent / pending approval, that is the pending request). Record exactly which path created a pending request.
2. Report search 26438 → NO row while the request is pending
3. Let the closure succeed (approve in Manager if a request exists, or complete the blocking step) → report search 26438 → row appears with Total = 1 (preserved)
4. If no path to a pending close request exists on beta, mark BLOCKED with what you tried.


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
