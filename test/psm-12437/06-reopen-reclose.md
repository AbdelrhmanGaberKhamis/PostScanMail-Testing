Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 reopen + re-close (Zephyr PSM-T38267, 38269, 38268)
env: beta

# 06 — Count restarts from 0 after reopen + re-close (stateful, run in order). Mailbox 24529 / account 575510 only.
Reserved pending items: Mail ID (barcode) 858286 (operation 20810387) for TC-65 and 858287 (operation 20810388) for TC-66. Do NOT open any other item card. Reopening/closing this test account on beta is allowed. If Reopen or Close Account asks for a charge / payment, STOP and mark the remaining steps BLOCKED ("re-close needs a payment") — never complete a payment.

## TC-65 (PSM-T38267) count restarts from 0
1. Log in as operator_admin. Mail → Assign Mail → Pending, open Mail ID 858286, search 24529, select "Elena Diaz" (Closed) → Assign → success.
2. Reports → Closed Accounts, search 24529 → New = 1, Total = 4 (note Closing Date C1 = 2026-07-13 04:01:15).
3. Customers (top menu) → search 24529 → open the profile of "Elena Diaz" (status Closed). Click "Reopen" and confirm → success message, status Active. Record every dialog text.
4. Reports → Closed Accounts, search 24529 → the account is not listed (it is Active).
5. Customers → profile → "Close Account" → fill the dialog (reason "QA PSM-12437 re-close test" if asked; do NOT choose any "delete account info / personal data" option) → confirm → status Closed, record the new closed date C2.
6. Reports → Closed Accounts, search 24529 → Closing Date = C2 and New Items After Closing = 0 (record Total: it may be 0/not listed if closure recycled the items — KB says closure recycles remaining items; record exactly what you see).

## TC-67 (PSM-T38269) API right after the re-close
1. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=24529) → account 575510: closed_at = latest_account_store_subscription.deactivated_at = C2, new_items_after_closing_count = 0 (if the account is not returned because it has no items left, record that — the count is then implicitly 0).

## TC-66 (PSM-T38268) only items after the latest closing count
1. Mail → Assign Mail → Pending, open Mail ID 858287, search 24529, select "Elena Diaz" → Assign → success.
2. Reports → Closed Accounts, search 24529 → New Items After Closing = 1 (only this item; TC-65's item, assigned after C1 but before C2, is NOT counted).
3. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=24529) → new_items_after_closing_count = 1.
