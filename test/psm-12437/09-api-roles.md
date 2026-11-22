Type: PSM-12437 API: report endpoint with every role token (Zephyr PSM-T38248..56)
env: beta
Drivers: api

# 09 — API (no browser). Read-only: never call recycle-account-items with a real store-101 account id except where written.
Record status, ms and the key fields of every call.

## TC-45 (PSM-T38248) new_items_after_closing_count present
1. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=) → 200, status 1, data.total > 0, data.per_page = 20.
2. Every account in data.data has integer items_count ≥ 0, integer new_items_after_closing_count ≥ 0 and latest_account_store_subscription.deactivated_at set.
3. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=20666) → account 4044 items_count 16, new_items_after_closing_count 11.

## TC-46 (PSM-T38249) sort_by=183 asc
1. api: psm-operator.closed-accounts(site=101,page=1,sort_by=183,sort_order=asc,search=) → 200; counts never decrease; first = 0.

## TC-47 (PSM-T38250) sort_by=183 desc + page 2
1. api: psm-operator.closed-accounts(site=101,page=1,sort_by=183,sort_order=desc,search=) → counts never increase; note the last value V.
2. api: psm-operator.closed-accounts(site=101,page=2,sort_by=183,sort_order=desc,search=) → first value ≤ V, page also non-increasing.

## TC-48 (PSM-T38251) new ≤ items_count on every page
1. For page = 1 … last_page with sort_by=183, sort_order=desc: for every account new_items_after_closing_count ≤ items_count.

## TC-49 (PSM-T38252) invalid sort_by
1. api: psm-operator.closed-accounts(site=101,page=1,sort_by=999,sort_order=asc,search=) → 422, validation.sort_by = ["The selected sort by is invalid."].
2. api: psm-operator.closed-accounts(site=101,page=1,sort_by=abc,sort_order=asc,search=) → 422 on sort_by.
3. Extra (validation): sort_order=sideways → record status (expect 422 or a safe default); page=0 and page=-1 → record status (expect 422 or page 1, never 500).

## TC-50 (PSM-T38253) no / invalid / expired token
1. api: psm-noauth.closed-accounts(site=101,page=1,sort_by=183,sort_order=desc,search=) → 401, no account data.
2. api: psm-invalid.closed-accounts(…same…) → 401 (or 404 "Invalid token"), no data.
3. Expired tokens: api: psm-owner.closed-accounts(…), psm-admin.closed-accounts(…), psm-subuser.closed-accounts(…) → 401 "Token expired", no data.
4. None of the responses contains items_count / new_items_after_closing_count.

## TC-51 (PSM-T38254) Mailbox-user tokens
1. api: psm-notelig.closed-accounts(site=101,page=1,sort_by=183,sort_order=desc,search=) (valid Mailbox owner token) → expected 403 per the test case; record the real status + message (no account data must be returned either way).
2. Same with psm-suspended, psm-mgrremote, psm-opremote (customer tokens from Manager/Operator remote login) → record status + message; no data must be returned.
3. api: psm-notelig.recycle-account-items(account_ids=[25894]) → must be rejected (401/403), nothing discarded; record status.

## TC-52 (PSM-T38255) another store's service site
1. api: psm-operator.closed-accounts(site=1022,page=1,sort_by=183,sort_order=desc,search=) → 403, status 0, no accounts.
2. api: psm-operator.closed-accounts(site=999999,page=1,sort_by=125,sort_order=asc,search=) → record (403/404, never 500 or data).

## TC-53 (PSM-T38256) search + sort
1. api: psm-operator.closed-accounts(site=101,page=1,sort_by=183,sort_order=desc,search=mona) → every account matches "mona" in main_user.full_name or mailbox; counts non-increasing.
2. api: psm-operator.closed-accounts(site=101,page=1,sort_by=183,sort_order=asc,search=20666) → only account 4044, new 11.
3. Extra (validation): search with special characters: search=%27%22%3C%3E (i.e. '"<>) and search=a very long string of 300 "a" characters → 200 with no data or a 422, never 500.

## TC-61 / TC-62 / TC-63 API timing (PSM-T38263, 38264, 38265) — target ≤ 5 s
1. Repeat psm-operator.closed-accounts(site=101,page=1,sort_by=183,sort_order=desc,search=) 3 times → record each ms; all ≤ 5000.
2. Repeat psm-operator.closed-accounts(site=101,page=1,sort_by=183,sort_order=desc,search=mona) 3 times → each ≤ 5000 ms.
3. Repeat psm-operator.customers-list(site=101,page=1,search=) 3 times and psm-operator.customers-list(site=101,page=1,search=29590) once → each ≤ 5000 ms.
