# X3 — Statement / receipt download security
Started 2026-10-19T16:47:48Z, ended 2026-10-19T16:48:38Z. Verdict: PASS (no IDOR).
Target statement: 3124365 ("Canada, 21320 Forward Item", 1309.87, account 600811). Base: https://ml-api-beta.maillabs.com/api/v2

| step | identity | request | status | result | log |
|---|---|---|---|---|---|
| 1 | abdelrhman@ (owner of 600811) | GET /billing-statements/3124365/actions/download?download_type=2 | 200 | application/pdf, content-length 135176, Content-Disposition "Receipt # 156487274 Oct 2026.pdf", body starts %PDF | X3-1-notelig-download-3124365-t2.log |
| 2 | tj@ (owner of account 377) | same URL | 403 | {"code":15,"msg":"Unauthorized access"} — refused | X3-2-owner-download-3124365-t2.log (identity: X3-2-owner-me.log) |
| 3 (attempt 1) | support@ (sub-user of 377) | same URL | 401 | {"code":11,"msg":"Token expired"} — stale test token, not an app verdict | X3-3-subuser-download-3124365-t2.log |
| 3 (after token refresh) | support@ (user 18026, is_admin=0, account 377) | same URL | 403 | {"code":15,"msg":"Unauthorized access"} — refused | X3-3-subuser-download-3124365-t2-retry.log (identity: X3-3-subuser-me.log) |
| 4 | no Authorization header | GET /billing-statements/3124365/actions/download?download_type=1 | 401 | {"code":32,"msg":"User not authenticated"} | X3-4-noauth-download-3124365-t1.log |
| 5a | abdelrhman@ | GET /billing-statements/1/actions/download?download_type=2 | 404 | {"code":55,"msg":"Account billing statement not found"} — no 500 | X3-5-notelig-download-1-t2.log |
| 5b | abdelrhman@ | GET /billing-statements/3124365/actions/download?download_type=9 | 422 | {"code":19,"msg":"Invalid inputs","validation":{"download_type":["The selected download type is invalid."]}} — no 500 | X3-5-notelig-download-3124365-t9.log |
| 6 | tj@ (account 377) | GET /billing-statements?account_id=600811&with_account_transaction=1&with_refunds=1&page=1 | 403 | {"code":15,"msg":"Unauthorized access"} — no 600811 rows leaked | X3-6-owner-billing-statements-600811.log |

Note: PDF content (USD identifier text) not inspected here by design; other executors check PDF text.
