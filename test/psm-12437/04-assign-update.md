Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 count update after assignment (Zephyr PSM-T38214, PSM-T38215)
env: beta

# 04 — Count goes up after a new assignment (stateful, run in order). Mailbox 29590 only.
Reserved pending item for the UI assign: Mail ID (barcode) 858282 (operation 20810383). Do NOT open any other item card (opening a card locks it). Reserved for the API assign: operation 20811003 (item 6181408).

## TC-11 (PSM-T38214) +1 after an assignment and a refresh
1. Log in as operator_admin, open Reports → Closed Accounts, search 29590 → note Total T and New N (expected T = 2, N = 2).
2. Click "Mail" in the top menu → "Assign Mail" in the left menu → Pending tab. Find the card with Mail ID 858282 (use the page's search/filter by barcode if available, or scroll/Load More) and open it.
3. In "Mailbox or Recipient Name" search 29590, select "`Nicola Tewhare" (red "Closed" label) and click Assign → existing success message, the item leaves Pending. Record the complete-assign network call (status 200).
4. Open Reports → Closed Accounts, press F5, search 29590 → Total = T + 1 and New = N + 1.
5. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=29590) → items_count = T + 1, new_items_after_closing_count = N + 1.

## TC-12 (PSM-T38215) update after navigating away and back (no browser refresh)
1. Stay on the report; search 29590 → note New = N2.
2. api: psm-operator.lock-operation(op_id=20811003) → HTTP 200.
3. api: psm-operator.complete-assign(op_id=20811003,user_id=4194,alias_id=6630) → HTTP 200, data = true.
4. Without pressing F5: click "Mail" in the top menu, then "Reports" → "Closed Accounts", search 29590 → New = N2 + 1 (and Total +1).
