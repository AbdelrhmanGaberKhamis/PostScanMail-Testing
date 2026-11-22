Type: PSM-12437 API follow-up: cases blocked by the empty-search catalog entry and expired customer tokens (Zephyr PSM-T38248..51, 38254, 38263, 38265)
env: beta
Drivers: api

# 09b — API follow-up (no browser, read-only; never call recycle-account-items except TC-51 step 3)
The first API pass sent filter_full_name_or_mailbox_number= (empty), which the API rejects with 422; the Operator grid leaves the parameter out when the search box is empty. Use the new search-less entries: psm-<role>.closed-accounts-all(site,page,sort_by,sort_order) and psm-operator.customers-list-all(site,page). Tokens for psm-notelig, psm-suspended, psm-mgrremote, psm-opremote were refreshed at ~17:30 local. Record status, ms and the key fields of every call.

## TC-45 (PSM-T38248) new_items_after_closing_count present
1. api: psm-operator.closed-accounts-all(site=101,page=1,sort_by=125,sort_order=asc) → 200, status 1, data.total > 0, data.per_page = 20.
2. Every account in data.data has integer items_count ≥ 0, integer new_items_after_closing_count ≥ 0 and latest_account_store_subscription.deactivated_at set; record whether closed_at = deactivated_at for every row.
3. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=20666) → account 4044 items_count 16, new 11.

## TC-46 (PSM-T38249) sort_by=183 asc
1. api: psm-operator.closed-accounts-all(site=101,page=1,sort_by=183,sort_order=asc) → 200; counts never decrease; first = 0.

## TC-47 (PSM-T38250) sort_by=183 desc + page 2
1. api: psm-operator.closed-accounts-all(site=101,page=1,sort_by=183,sort_order=desc) → counts never increase; note the last value V and the first value (the highest).
2. api: psm-operator.closed-accounts-all(site=101,page=2,sort_by=183,sort_order=desc) → first value ≤ V, page non-increasing.

## TC-48 (PSM-T38251) new ≤ items_count on every page
1. For page = 1 … last_page (sort_by=183, sort_order=desc): for every account new_items_after_closing_count ≤ items_count. Also record: the union of all pages has no duplicate account id and its size = data.total.

## TC-51 (PSM-T38254) customer tokens on the Operator endpoint
1. api: psm-notelig.closed-accounts-all(site=101,page=1,sort_by=183,sort_order=desc) (valid Mailbox owner token) → the test case expects 403; record the real status + message. No account data must be returned either way.
2. Same with psm-suspended, psm-mgrremote, psm-opremote → record status + message; no data.
3. api: psm-notelig.recycle-account-items(account_ids=[25894]) → must be rejected (401/403); record status.
4. Control: api: psm-notelig.me() → 200 (proves the token itself is valid, so a 401 above is a role rejection, not an expired token).

## TC-61 / TC-63 API timing (PSM-T38263, PSM-T38265) — target ≤ 5 s
1. Repeat psm-operator.closed-accounts-all(site=101,page=1,sort_by=183,sort_order=desc) 3 times → each ms ≤ 5000.
2. Repeat psm-operator.customers-list-all(site=101,page=1) 3 times → each ms ≤ 5000; record data.total.
