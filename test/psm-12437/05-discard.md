Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 Discard (Zephyr PSM-T38219, 38218, 38221, 38257, 38220, 38222)
env: beta

# 05 — Discard (DESTRUCTIVE on the prepared mailboxes 31013, 21615, 21759 only; stateful, run in this order)
Mailbox 20666 is read-only: cancel its dialog only. Reserved pending item for the UI assign in TC-18: Mail ID (barcode) 858284 (operation 20810385). Reserved for the API assign in TC-54: operation 20811004 (item 6181409). Do NOT open any other item card.

## TC-16 (PSM-T38219) cancel leaves counts unchanged
1. Log in as operator_admin → Reports → Closed Accounts, search 20666 → Total 16 / New 11.
2. Click the row's "Discard" → dialog "Discard Account Mail Items" (record its full text).
3. Click Cancel (or X) → dialog closes, no success toast, no recycle-account-items request in the network log.
4. F5, search 20666 → still 16 / 11.

## TC-15 (PSM-T38218) Discard a row → both counts 0
1. Search 31013 → "Aldrin Clement" Total 187 / New 1.
2. Click "Discard" → dialog "Discard Account Mail Items"; it states the action cannot be undone (record whether it mentions items assigned after closing).
3. Confirm → toast "Items related to account are Discarded Successfully"; network: POST …/operations/actions/recycle-account-items {"account_ids":[25894]} → 200.
4. F5, search 31013 → both counts 0 or the account is no longer listed (both PASS). api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=31013) → record total/items_count/new count.

## TC-18 (PSM-T38221) discarded items are not counted any more
1. Mail → Assign Mail → Pending, open the card with Mail ID 858284, search 31013, select "Aldrin Clement" (Closed) → Assign → success.
2. Reports → Closed Accounts, search 31013 → New Items After Closing = 1 and Total mail items = 1 (only the new item; the discarded ones are not counted).

## TC-54 (PSM-T38257) Discard through the API
1. api: psm-operator.lock-operation(op_id=20811004) → 200; api: psm-operator.complete-assign(op_id=20811004,user_id=20857,alias_id=26704) → 200.
2. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=31013) → new_items_after_closing_count = 2 (TC-18's item + this one), items_count = 2.
3. api: psm-noauth.recycle-account-items(account_ids=[25894]) → expect 401, nothing discarded.
4. api: psm-operator.recycle-account-items(account_ids=[25894]) → 200, status 1.
5. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=31013) → items_count 0 / new 0, or the account is not returned.

## TC-17 (PSM-T38220) Discard Selected for 2 accounts
1. Search 21615 → "Sandra Gault" New = 1; tick its checkbox → "Discard Selected (1)".
2. Search 21759 → "Christopher Tadros" New = 1; tick it → "Discard Selected (2)" (record whether the selection of 21615 survives the second search; if it does not, select both in one view, e.g. sort by New Items After Closing desc and find both rows, and record that behaviour).
3. Click "Discard Selected (2)" → dialog "Discard Accounts Mail Items" for 2 accounts → confirm → success toast; selection resets to "(0)". Network: recycle-account-items {"account_ids":[85834,543527]} → 200.
4. F5; search 21615 then 21759 → each 0 / 0 or not listed.

## TC-19 (PSM-T38222) Recycle requests created only at store 101
1. Open Mail → Requests (all requests) and filter the request type Discard (or open the Discard queue); search mailbox 21615, then 21759, then 31013.
2. Each discarded item has a Discard request ("Discard - Pending" or completed) at this store (21615: 14 items, 21759: 2, 31013: 187 + 2). Record the counts you see (use the list total). No request belongs to another store (the portal only shows store 101).
