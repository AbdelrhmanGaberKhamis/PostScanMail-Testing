Target: https://ml-api-beta.maillabs.com/api/v2
Type: API charters — PSM-12097 USD for Canadian stores: amounts unchanged at the API, store-country data, statement/receipt download security (no browser)
env: beta

> STORY: only the DISPLAYED identifier changes; amounts, pricing, billing and stored financial data must be unchanged. The identifier is decided by the store country.
> Catalogs (integration/psm/): psm-notelig (abdelrhman@, account 600811), psm-owner (tj@, 377), psm-subuser (support@ of 377), psm-noauth, psm-invalid. Requests: list-nonus-stores, list-us-stores, get-store(store_id), billing-statements(account_id, page), download-statement(statement_id, download_type), account-subscriptions(account_id), me.
> Runner: `node C:/Users/Lenovo/.claude/plugins/cache/elgazzar-plugins/agentex/0.23.0/skills/api-integration/scripts/run_api.js --entry <catalog>.<request> --param k=v … --log "$SESSION_DIR/logs/<charter>-<n>.log"`. Refresh a token on 401: `node integration/psm_tokens.js NOTELIG|OWNER|SUBUSER`. Never print tokens.
> download-statement returns a PDF: for content use only status + content-type + size from the log (other executors check PDF text).
> Read-only charters — no writes. ~1 s between calls.

## Charter X1: Store data — country and prices at the API
1. api: psm-notelig.list-nonus-stores() → 200. For each store record id, business_name, any country / currency fields (main_address, country_code, currency…), cheapest_plan price. Expected: prices are plain numbers (no "USD" baked into numeric fields); record whether the API exposes a currency or country the UI could use. Vancouver(668)=15.00, Montreal(867)=25.00 (recon).
2. api: psm-notelig.get-store(store_id=668), get-store(store_id=1521), get-store(store_id=24181) → record country-related fields (how is "Canada" known?).
3. api: psm-notelig.list-us-stores() → record a few US prices; no currency change.

## Charter X2: Billing statements data unchanged
1. api: psm-notelig.billing-statements(account_id=600811, page=1) → 200. Record for each row: id, description/type, store/address, amount fields, any currency field. Find the ids of the "Canada, 21320 Forward Item" (1309.87) row and an "Anaheim" row — report them (other executors use them).
2. Expected: amounts numeric and unchanged (1309.87 for the Canadian forward item).

## Charter X3: Statement / receipt download security
1. api: psm-notelig.download-statement(statement_id=<Canadian row id from X2>, download_type=2) → 200 application/pdf.
2. api: psm-owner.download-statement(statement_id=<same id>, download_type=2) → another account must be refused (403/404). 200 with a PDF = Critical defect (IDOR).
3. api: psm-subuser.download-statement(statement_id=<same id>, download_type=2) → refused.
4. api: psm-noauth.download-statement(statement_id=<same id>, download_type=1) → 401.
5. api: psm-notelig.download-statement(statement_id=1, download_type=2) and (statement_id=<id>, download_type=9) → record handling of invalid ids / types (no 500).
6. api: psm-owner.billing-statements(account_id=600811, page=1) → another account's statements must be refused (403) or return none of 600811's rows. Rows of 600811 = Critical defect.

## Charter X4: Subscriptions data
1. api: psm-notelig.account-subscriptions(account_id=600811) → record each subscription's store id, address (city/country), plan price fields; confirm the Canadian subscription (store 24181) data and prices are numeric and unchanged.
