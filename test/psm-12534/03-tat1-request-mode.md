Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 close REQUEST mode at Atlanta + Manager confirm — TC-35, 12, 13, 18, 14, 15, 57, 59
env: beta

# 03 — tat1 (stateful — run in order, in one session)
tat1 = qa.psm12534.t1@softxpertdev.com, account 814096, Atlanta mailbox 118, subscription 467230. Items: 124522 Scan · 124523 Shred · 124524 Discard · 124525, 124526 none. Operator operator_atlanta (setting 70 unset → request mode). Manager manager_super_admin.
Item checks: api: psm12534-op_atl.item-by-barcode(barcode=…).

## Baseline
1. api item-by-barcode 124522, 124523, 124524, 124525, 124526 → record.

## TC-35 (PSM-T38306) request dialog
1. operator_atlanta → Customers → 118 → open the profile → click the close action (label may be "Request to Close" or "Close Account") → record the dialog title, labels, reason field and buttons. Cancel → nothing sent.

## TC-12 (PSM-T38283) send the request
1. Open it again → reason "QA PSM-12534 request" → submit → expect "Your request has been sent successfully." (record the exact text); network: POST …/accounts/814096/account-store-subscriptions/actions/close → 200.

## TC-13 (PSM-T38284) while pending
1. api item-by-barcode for all 5 → identical to the baseline (Scan/Shred still pending, Discard pending, no new Recycle), account_status 1.

## TC-18 part 1 (PSM-T38289, regression) not in the report yet
1. Reports → Closed Accounts, search 118 → no row.

## TC-14 (PSM-T38285) Manager confirms
1. manager_super_admin → https://managerbeta.postscanmail.com/dashboard/customers/814096 → find the pending close request (profile banner or the "Operator Requests" menu) with the operator's reason → confirm the closure ("Close Account" / approve) → success; reload → account and Atlanta subscription Closed, request no longer pending. Record the exact path used.

## TC-15 (PSM-T38286), TC-57 (PSM-T38329), TC-59 (PSM-T38331) after confirmation
1. api item-by-barcode for all 5 → 124522 Scan CANCELED, 124523 Shred CANCELED, 124524 Discard STILL Recycle Pending, 124525/124526 no new Recycle (operation_id 10) and unchanged. account_status 0.

## TC-18 part 2
1. operator_atlanta → Reports → Closed Accounts, search 118 → row present, Total mail items 5. api: psm12534-op_atl.closed-accounts(site=1248, search=118).
