Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 mobile width + manual Discard — TC-39, 26, 40, 22, 23, 25 (run AFTER specs 01 and 05)
env: beta

# 10 — ta2 at 375 px, then Discard (stateful — run in order)
ta2 = qa.psm12534.a2@softxpertdev.com, account 814099, Anaheim mailbox 68377, subscription 467233. Items: 859253 Scan · 859254, 859255, 859256 none.
ta4 (account 814102, mailbox 29657) and tam Anaheim (account 814100, mailbox 18182) are already closed by specs 01 and 05.
Checks: api psm12534-op_ana.item-by-barcode.

## Baseline
1. item-by-barcode 859253, 859254, 859125, 859261 → record.

## TC-39 (PSM-T38310) close at 375 px
1. Viewport 375×812. operator_admin → Customers → 68377 → Close Account → reason → Confirm → success (screenshot each step; record layout problems).
2. item-by-barcode 859253 Scan CANCELED, 859254–859256 no Recycle.

## TC-26 (PSM-T38297) cancel the Discard
1. (375 px) Reports → Closed Accounts → search 68377 → Discard → Cancel → no recycle-account-items call; items unchanged.

## TC-40 (PSM-T38311) + TC-22 (PSM-T38293) Discard at 375 px
1. Discard → confirm → success toast. The counts shown match desktop.
2. 859253–859256 → Recycle requests (operation_id 10) created now.

## TC-23 (PSM-T38294) other closed accounts unaffected
1. ta4 items 859125 and 859133 → still no Recycle (unchanged). Desktop Closed Accounts, search 29657 → Total unchanged.

## TC-25 (PSM-T38296) Discard Selected
1. Desktop 1440 px: Closed Accounts → select rows 29657 (ta4) and 18182 (tam) → "Discard Selected (2)" → confirm → success.
2. ta4 items (859124, 859125, 859131, 859133, 859134, 859135, 859263) and tam Anaheim items (859261, 859262) → Recycle requests; 859132 / 859260 (customer Discard) keep a single Recycle each (no duplicate).
