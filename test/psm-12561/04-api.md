Target: https://ml-api-beta.maillabs.com/api/v2
Type: PSM-12561 — API: with_brand_store flag on GET /user-alias-store-subscriptions
env: beta

Customer = abdelrhman@softxpertdev.com (account 600811). Helper: `MSYS_NO_PATHCONV=1 node tools/psm_op.js user:abdelrhman@softxpertdev.com GET '<path>' > <SESSION_DIR>/logs/<name>.log`. The list is paginated; find this account's rows (account_store_subscription.account_id = 600811, instore_id 1174 and 6) — try adding the filter params the web app sends (capture them from the web: log in in the browser, open Settings → Registered Agent, read the request URL), otherwise page through. Record the exact query string the web app uses and reuse it.

## TC-18 (PSM-T38909) — with_brand_store=1 returns brand_store.support_email
GET with `with_store=1&with_brand_store=1` (+ the web app's filters) → 200, status 1; for the instore 1174 row: `account_store_subscription.store.brand_store` present, `brand_store.id` = 6, `brand_store.support_email` = **me84@softxpertdev.com**; `store.support_email` = me1174@.

## TC-19 (PSM-T38910) — no flag / flag 0 → brand_store omitted
Same request without with_brand_store → 200, no `brand_store` key in the store objects, `store.support_email` still present. Repeat with `with_brand_store=0` → no `brand_store`.

## TC-20 (PSM-T38911) — non-boolean flag → 422
`with_brand_store=abc` and `with_brand_store=5` → 422 with a validation error on with_brand_store (record message + uuid). `with_brand_store=1` → 200. Also record what `with_brand_store=true` returns.

## TC-21 (PSM-T38912) — no / invalid token → 401
`curl -s -w "%{http_code}" "https://ml-api-beta.maillabs.com/api/v2/user-alias-store-subscriptions?with_store=1&with_brand_store=1"` (no header) → 401 and no subscription/email data; same with `Authorization: Bearer invalid.token.value` → 401.

## TC-22 (PSM-T38913) — self-brand store row (tester decision: no store without a brand exists on beta)
In the with_brand_store=1 response, the instore **6** row: `brand_store.id` = 6 (itself) and `brand_store.support_email` = `store.support_email` = me84@softxpertdev.com. Confirm by DB that no store has brand_instore_id NULL/0: `SELECT COUNT(*) FROM instore WHERE brand_instore_id IS NULL OR brand_instore_id=0`.
