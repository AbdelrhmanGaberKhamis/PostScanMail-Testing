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
