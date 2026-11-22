Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 count correctness, search (Zephyr PSM-T38211..)
env: beta

# 02 — Counts and search (read-only; never press Discard)
Log in as operator_admin, open Reports → Closed Accounts. Also cross-check every UI value with api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=<mailbox>).

## TC-08 (PSM-T38211) count = items assigned after the closed date
1. Search 20666 → row "Samir Chehade", Closing Date 2024-06-18 08:30:23.
2. New Items After Closing = 11.
3. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=20666) → account 4044 new_items_after_closing_count = 11, items_count = 16, closed_at = latest_account_store_subscription.deactivated_at = 2024-06-18 08:30:23.
4. Click the mailbox link 20666 → customer profile opens; if it shows the customer's mail list/items with dates, check that 11 items have an assigned/received date after 2024-06-18 08:30:23 (record what the profile shows; if the profile has no item list, record "item list not available on the profile" and judge on steps 1–3).

## TC-09 (PSM-T38212) shown separately from Total
1. Search 20666 → Total mail items 16 and New Items After Closing 11 are two different values in two columns.

## TC-10 (PSM-T38213) Total = before + after
1. Search 20666 → 16 = 5 before + 11 after (New ≤ Total).
2. Search 29590 → "`Nicola Tewhare" Total 2, New 2 (all after closing; New ≤ Total).

## TC-13 (PSM-T38216) 0 when nothing after closing
1. Search 22446 → "Mina Kim" Total 1, New Items After Closing shows "0" (not blank).

## TC-14 (PSM-T38217) items before the closed date not counted (boundary)
1. Search 20666: Closing Date 2024-06-18 08:30:23, Total 16, New 11 → exactly 5 items are from before closing and are not counted.
2. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=20666) → items_count − new_items_after_closing_count = 5.

## TC-27 (PSM-T38230) search by mailbox
1. Search 20666 → exactly one row: 20666 "Samir Chehade", 16 / 11.
2. Clear the search → all accounts listed again, page 1, Closing Date ascending.

## TC-28 (PSM-T38231) search by name + empty state
1. Search "Mina Kim" → row 22446 with 1 / 0.
2. Search "zzqa-no-such-name" → no rows and the existing empty-state message (record its text), no error.
