Target: https://ml-api-beta.maillabs.com/api/v2
Type: PSM-12561 High re-run — API: TC-18, TC-19
env: beta
Follow test/psm-12561/04-api.md (TC-18, TC-19) with the expected emails from 00-data-2026-12-03.md. Use the web app's alias-scoped request: GET /user-aliases/780007/user-alias-store-subscriptions?has_store_registered_agent=0&with_user_alias=0&with_address=1&per_page=5&page=1&with_store=1&with_brand_store=1&with_registered_agent_subscription=1&with_store_registered_agent=1&with_latest_registered_agent_subscription=1 (and the same without the flag / with =0) via `MSYS_NO_PATHCONV=1 node tools/psm_op.js user:abdelrhman@softxpertdev.com GET '<path>'`. No browser needed.
