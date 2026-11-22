Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 Operator role — TC-63, 64
env: beta

# 06 — ta3 with operator_role (stateful)
ta3 = qa.psm12534.a3@softxpertdev.com, account 814097, Anaheim mailbox 23221, subscription 467231. Items: 859257 Scan · 859258 Discard · 859259 none. Checks: api psm12534-op_role.item-by-barcode (fall back to psm12534-op_ana if the role token is refused, and record that).

## Baseline
1. item-by-barcode 859257, 859258, 859259 → record.

## TC-63 (PSM-T38335) Operator role closes
1. Log in as operator_role (Operator role) → Customers → 23221 → Close Account → reason → Confirm → success.
2. item-by-barcode: 859257 Scan CANCELED, 859258 Discard still pending, 859259 no Recycle; account_status 0.

## TC-64 (PSM-T38336) Operator role discards its own store only
1. operator_role → Reports → Closed Accounts → search 23221 → Discard → confirm → success.
2. 859257 / 859259 now have Recycle requests; ta4's item 859125 (account 814102) is unchanged.
