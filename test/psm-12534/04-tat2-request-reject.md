Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 request via API, duplicate, Manager rejection — TC-46, 48, 16, 17
env: beta

# 04 — tat2 (stateful — run in order)
tat2 = qa.psm12534.t2@softxpertdev.com, account 814098, Atlanta mailbox 128, subscription 467232. Items: 124527 Scan · 124528 Discard · 124529–124531 none.

## Baseline
1. api: psm12534-op_atl.item-by-barcode for 124527, 124528, 124529 → record.

## TC-46 (PSM-T38318) API close request
1. api: psm12534-op_atl.close(account_id=814098, subscription_ids=[467232], reason=QA PSM-12534 API request) → 200 success; the account stays Active; items unchanged (item-by-barcode).

## TC-48 (PSM-T38320) duplicate request
1. The same call again → rejected with error code 9438 (record status and message).

## TC-16 (PSM-T38287) UI second request
1. operator_atlanta → Customers → 128 → close action → reason → submit → expect it is not possible (error, disabled button or a pending-request message). Record it.

## TC-17 (PSM-T38288) Manager rejects
1. manager_super_admin → https://managerbeta.postscanmail.com/dashboard/customers/814098 (or the "Operator Requests" menu) → find the pending close request → reject / decline it. Record the path and message.
2. api item-by-barcode 124527, 124528, 124529 → unchanged vs the baseline (Scan pending, Discard pending, no Recycle), account_status 1, subscription 1. If the Manager offers no reject action, mark TC-17 BLOCKED and record what is offered.
