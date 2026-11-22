Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 manual-shipment store (DEMO) — TC-61, 62
env: beta

# 09 — tad at DEMO (stateful — run in order)
tad = qa.psm12534.d1@softxpertdev.com, account 814101, DEMO mailbox 3629, subscription 467236 (store DEMO, instore 8, brand 8, site 111, Mailbox Manual Shipping Label, display_shipment_rates = 0). DEMO has no setting-70 row → it closes DIRECTLY (no row = direct).
Items: 133956 pending MANUAL shipment (op 20814989, operation 5, status 17, carrier "Kotb from Manager" custom) · 133957 customer Discard (op 20814990, Recycle Pending 9) · 133958 none.
Operator: operator_demo (abdelrahman.gaber@softxpertdev.com). Checks: api psm12534-op_demo.item-by-barcode.

## Baseline
1. item-by-barcode 133956, 133957, 133958 → record (account_status 1, subscription 1).

## TC-61 (PSM-T38333) UI close with a pending manual shipment
1. operator_demo → Customers → search 3629 → open "QA D1PSM12534" → "Close Account" → "Close Account" in the dialog.
2. Expect: the closure is NOT blocked (manual shipments do not block, unlike automated ones) → success alert "Account [QA D1PSM12534 - 3629] has been closed."; record the network call POST …/accounts/814101/account-store-subscriptions/actions/close (status + body).
3. item-by-barcode: 133956 shipment request CANCELED (no longer pending 17), 133957 Discard STILL Recycle Pending (9), 133958 no Recycle (no new operation 10). account_status 0.

## TC-62 (PSM-T38334) API result of the same closure
1. From the TC-61 network capture: HTTP 200 {"status":1,"data":{"success":true,...}}. Then api: psm12534-op_demo.close(account_id=814101, subscription_ids=[467236], reason=QA again) → rejected (already closed); record the code. Item states unchanged by this second call.
