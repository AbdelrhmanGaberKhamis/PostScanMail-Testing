Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 multi-store account — TC-19, 20, 21, 44, 24, 55
env: beta

# 05 — tam (stateful — run in order)
tam = qa.psm12534.m1@softxpertdev.com, account 814100. Anaheim mailbox 18182 (subscription 467234): 859260 Discard · 859261, 859262 none. Albuquerque mailbox 52 (subscription 467235): 116487 Scan · 116488, 116489 none.
Anaheim checks: api psm12534-op_ana.item-by-barcode; Albuquerque checks: api psm12534-op_abq.item-by-barcode. Keep the Anaheim items (spec 10 discards them).

## Baseline
1. item-by-barcode for all 6 → record.

## TC-19 (PSM-T38290) close only the operator's own store
1. operator_admin → Customers → 18182 → Close Account → reason → Confirm → success.
2. item-by-barcode 859261 → its subscription (467234) status 5; account_status stays 1 (Active, the Albuquerque subscription is still active). item-by-barcode 116488 → its subscription status 1.

## TC-20 (PSM-T38291) the other store is unchanged
1. Albuquerque: 116487 Scan STILL pending, 116488 / 116489 unchanged. Anaheim: 859260 Discard still pending, 859261 / 859262 no Recycle.

## Close at Albuquerque
1. Log in as operator_albuquerque (token injection if the login hangs) → Customers → 52 → Close Account → reason → Confirm → success. item-by-barcode 116487 → Scan CANCELED; account_status 0 now.

## TC-21 (PSM-T38292, regression) each report shows its own items
1. Anaheim (operator_admin) Closed Accounts, search 18182 → Total mail items 3. api psm12534-op_ana.closed-accounts(site=101, search=18182).
2. Albuquerque (operator_albuquerque) Closed Accounts, search 52 → Total 3. api psm12534-op_abq.closed-accounts(site=1022, search=52).

## TC-44 (PSM-T38315) another store cannot see it
1. operator_atlanta → Closed Accounts, search 18182, 52 and "M1PSM12534" → no row. api psm12534-op_atl.closed-accounts(site=1248, search=M1PSM12534) → none.

## TC-24 (PSM-T38295) discard at Albuquerque only
1. operator_albuquerque → Closed Accounts → row 52 → Discard → confirm → success toast.
2. op_abq item-by-barcode 116487 / 116488 / 116489 → Recycle requests; op_ana item-by-barcode 859260 / 859261 / 859262 → UNCHANGED (no new Recycle). The Anaheim report row 18182 still shows Total 3.

## TC-55 (PSM-T38327) API recycle-account-items scope
1. api: psm12534-op_abq.recycle-account-items(account_ids=[814100]) → 200 (nothing left at Albuquerque); Anaheim items still unchanged (op_ana item-by-barcode 859261).
