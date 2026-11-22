Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 double submit + Manager reopen — TC-30, 31
env: beta

# 07 — ta6 (stateful)
ta6 = qa.psm12534.a6@softxpertdev.com, account 814103, Anaheim mailbox 14913, subscription 467238. Items: 859128 Scan · 859129 Discard · 859130 none. Checks: api psm12534-op_ana.item-by-barcode.

## Baseline
1. item-by-barcode 859128, 859129, 859130 → record.

## TC-30 (PSM-T38301) double-click Confirm
1. operator_admin → Customers → 14913 → Close Account → reason → double-click "Confirm" quickly → one success; the network shows one close call (or a second one rejected without side effects).
2. item-by-barcode: 859128 Scan canceled, 859129 still pending, 859130 no Recycle; exactly one closure.

## TC-31 (PSM-T38302) Manager reopen
1. manager_super_admin → https://managerbeta.postscanmail.com/dashboard/customers/814103 → "Reopen Account" → confirm → Active.
2. item-by-barcode: 859128 Scan still canceled (NOT pending again), 859129 Discard still pending, 859130 unchanged; account_status 1.
3. Log in to Mailbox as ta6 → the 3 items are listed; request a Scan on 859130 (open the item → Scan) → accepted.
4. operator_admin → Closed Accounts, search 14913 → no row.
