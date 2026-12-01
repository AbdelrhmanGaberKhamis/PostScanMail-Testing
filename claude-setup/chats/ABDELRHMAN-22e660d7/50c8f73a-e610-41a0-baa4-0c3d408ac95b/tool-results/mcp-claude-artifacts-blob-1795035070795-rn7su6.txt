# PSM-12725 – API plan (Stage 5)

Base URL (beta): `https://ml-api-beta.maillabs.com/api/v2` · Auth: `Authorization: Bearer <role token>` (tokens from `node integration/psm_tokens.js beta`).
Source: Mailbox and Manager web bundles on beta (18 Nov 2026) and DevTools traffic. The story adds **no new endpoint**; it changes what these return and the storage job behind them.

## 1. Endpoints the story touches

| # | Method | Path | Body | Used by (app) | Allowed roles (expected) | Read/Write | Test cases |
|---|---|---|---|---|---|---|---|
| E1 | GET | `/accounts/{account_id}/usage-details` | – | Mailbox → Usage Details | owner, admin sub-user of the account (and suspended owner) | Read | TC-26, TC-29, TC-30, TC-32, TC-35, TC-36, TC-45 |
| E2 | GET | `/accounts/{account_id}/outstanding-fees` | – | Mailbox → Billing | owner, admin sub-user | Read | TC-02, TC-19, TC-32 |
| E3 | GET | `/accounts/{account_id}/chargeable-storage-account-store-subscriptions` | – | Mailbox (storage) | owner, admin sub-user | Read | TC-18, TC-28 (new check: closed/deactivated subscription must not be listed as chargeable) |
| E4 | GET | `/billing-statements` | – | Mailbox → Billing Statements | owner, admin sub-user | Read | TC-25, TC-27 |
| E5 | GET | `/items` | query filters | Mailbox inbox / Quick Filters | account users (own items for sub-users) | Read | TC-26, TC-31, TC-33, TC-34 |
| E6 | POST | `/items/actions/cancel-recycle` | `{"ids":[<item ids>]}` | Mailbox → cancel Discard | item owner / owner / admin | **Write** | TC-16, TC-17, TC-31, TC-33, TC-34, TC-35, TC-36 |
| E7 | POST | `/items/actions/recycle` | `{"ids":[…],"ddc":0}` | Mailbox → Discard | item owner / owner / admin | **Write** (test setup) | TC-15, TC-40 setup |
| E8 | POST | `/accounts/{account_id}/account-store-subscriptions/{subscription_id}/actions/deactivate` | – | Mailbox → Customer deactivates a store | owner | **Write** (test setup) | TC-01, TC-10, TC-11 |
| E9 | POST | `/accounts/{account_id}/actions/subscribe` | store address + plan (to be captured in DevTools on first use) | Mailbox → Mailing Addresses → Add Address (resubscribe) | owner | **Write** (test setup) | TC-04, TC-10, TC-14 |
| E10 | POST | `/accounts/{account_id}/actions/reopen-account` | Manager form payload | Manager → Reopen Account | Manager admin | **Write** (test setup) | TC-09, TC-46 |
| E11 | POST | `/accounts/{account_id}/account-store-subscriptions/actions/close` | `{"account_store_subscription_ids":[…]}` | Manager → close store subscription | Manager admin | **Write** (test setup) | TC-13 |
| E12 | GET | `/accounts/{account_id}/account-store-subscriptions` (+ `/status-counts`) | – | Mailbox / Manager | owner, admin; Manager | Read | status checks in TC-01–TC-03, TC-19 |

Not an API: Developer Dashboard → Commands → **Renew Storage** (form `accountId`, `date`), always with the tester's approval per run.

## 2. Role × endpoint matrix to test (authorization, validation, status codes)

| Role (token) | E1 usage | E2 fees | E3 chargeable | E6 cancel-recycle own account | E1/E6 on another account | no / expired token |
|---|---|---|---|---|---|---|
| owner (PSM_BETA_TOKEN_OWNER) | 200 | 200 | 200 | 200 | 403/404 | – |
| admin sub-user (…_ADMIN) | 200 | 200 | 200 | 200 | 403/404 | – |
| regular sub-user (…_SUBUSER) | 403 | 403 | 403 | 200 own items, 403/404 others' | 403/404 | – |
| not eligible / Invited (…_NOTELIG) | observe | observe | observe | observe | 403/404 | – |
| suspended owner (…_SUSPENDED) | 200 | 200 | 200 | observe | 403/404 | – |
| operator / manager tokens | 401/403 (wrong provider) | 401/403 | 401/403 | 401/403 | – | – |
| none / expired | 401 | 401 | 401 | 401 | – | 401 |

"observe" = no expected status in the story; the run records the actual behavior for review.

## 3. Plan – AgenTeX (local files, no external writes)

1. **New catalog `integration/psm_storage_api.json`** (name `psmstorage`): entries for E1–E12 with path params, `"auth": {"type":"bearer","tokenEnv":"PSM_BETA_TOKEN_OWNER"}` as default. Write entries (E6–E11) are marked `"write": true` in their description so they're only used inside approved test runs.
2. **Role environments** (one small file per role, same pattern as `environments/user2.json`): `beta-admin.json`, `beta-subuser.json`, `beta-notelig.json`, `beta-suspended.json`, `beta-operator.json`, `beta-manager.json`. Each holds only `api.baseUrl` and `api.token: {envSecret: PSM_BETA_TOKEN_<ROLE>}`. `noauth.json` already exists.
3. **Suite `integration/api_test_suites/psm-12725/storage_suite.json`**: read-only cases for the matrix above (E1, E2, E3, E5, E12 × roles, cross-account IDOR, no token), plus the E6 negative cases (cross-account, no token) that change nothing. Positive E6/E7–E11 calls run only inside the approved execution (Stage 6).

## 4. Plan – Postman (blocked)

Add a folder **"PSM-12725"** to the collection **"API Documentation - All Endpoints"** with E1–E12 (method, path, params, body examples, auth = bearer `{{token}}`, expected responses from the run).
Status: **blocked** – the Postman connector isn't authorized in this session (run `/mcp` in an interactive Claude Code session to log in), and `POSTMAN_API_KEY` in `.env` is empty. The folder content will be prepared as a Postman collection JSON file in this folder so it can be imported or pushed once access exists.
