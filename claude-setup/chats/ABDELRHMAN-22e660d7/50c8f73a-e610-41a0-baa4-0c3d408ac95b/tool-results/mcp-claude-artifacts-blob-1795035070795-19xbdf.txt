# PSM-12725 – Read-only API role matrix (beta, 2026-11-18 ~13:47 UTC)

Run: `node tools/run_role_matrix.js integration/api_test_suites/psm-12725/storage_role_matrix.json`. Each call goes through AgenTeX `run_api.js` with the role's environment (`--env beta | beta-<role> | noauth`). Evidence: `executions/execu_2026-11-18-13-47-18/api-tests/` (+ `api-tests-rerun/`). Only GETs plus one unauthenticated POST were sent; no data changed.

## Results (after the rerun)

| Role | usage-details own | outstanding-fees own | chargeable-storage own | other account (Active 9299) | no token |
|---|---|---|---|---|---|
| owner (377) | 200 ✅ (retry; 1st call timed out on a large response) | 200 ✅ | 200 ✅ | 403 ✅ | – |
| admin sub-user (377) | 200 ✅ | 200 ✅ | 200 ✅ | 403 ✅ | – |
| **regular sub-user (377)** | **200 ❌ expected 403** | **200 ❌ expected 403** | **200 ❌ expected 403** | 403 ✅ | – |
| not eligible / Invited (814118) | 403 "Unauthorized access" (observe) | – | 403 (observe) | 403 ✅ | – |
| **suspended owner (596879)** | **400 code 9426 "This account store subscription is suspended." ❌ expected 200** | 200 ✅ | 200 (observe) | 403 ✅ | – |
| operator token | 403 (observe, correct) | – | – | – | – |
| manager token | 403 (observe, correct) | – | – | – | – |
| none | 401 ✅ | 401 ✅ | 401 ✅ | – | cancel-recycle 401 ✅ |

## Findings to confirm during execution (Stage 6) – not filed

| ID | Finding | Evidence | Relates to |
|---|---|---|---|
| F-01 | A **regular (non-admin) sub-user** gets the account's billing data through the API: usage-details (including per-item usage), outstanding-fees and chargeable-storage-subscriptions return 200. The UI hides Billing for regular sub-users. | logs `subuser-usage-own`, `subuser-fees-own`, `subuser-chargeable-own` | TC-30 (PSM-T38756); likely pre-existing, not caused by this story |
| F-02 | A **suspended** account's owner gets **400 code 9426** from usage-details, so storage that keeps accruing while Suspended (AC-G08) can't be seen in Usage Details. | log `suspended-usage-own` | TC-19 (PSM-T38745), TC-26 |
| F-03 | Reading another account's usage-details when that account is **inactive** returns **401 "Account inactive"** instead of 403. The target account's status is checked before authorization, which reveals it to any logged-in user. | log `owner-usage-other-account` (814118) | TC-35 (PSM-T38763); low severity |
| F-04 | First owner call to usage-details for account 377 didn't complete (large response, many items); the retry returned 200. | log `owner-usage-own` | TC-45 performance (PSM-T38773) |
