Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — preserved mail after Operator/Manager closures, close request, direct Discard Completed
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: QA-6 qa12707_a6 (account 814121, mailbox 48585, items 6185764–6185766 barcodes 860376–860378, store 101 only), QA-7 qa12707_a7 (account 814113, store-101 subscription 467253 mailbox 22064, items 6182342/6182343; Albuquerque 141 Active), b8 qa12707_b8 (account 814123, mailbox 10251, items 6185767/6185768), b9 qa12707_b9 (account 814122, mailbox 26438, item 6185769). Login as operator_admin; Manager = manager_super_admin.

## TC-71 (PSM-T38884) — preserved items after the operator closes an account
1. Operator → Customers → search 48585 → open the profile → close the account (keep account info). Record UTC time.
2. Reports → Closed Accounts, search 48585 → 1 row: Total mail items = 3 (preserved), New Items After Closing = 0
3. Search Mail / api: psm12707-op_ana.item-history for 6185764–6185766 → statuses unchanged (New); no Discard request created by the closure

## TC-75 (PSM-T38888) — Discard preserved items directly to Discard Completed (DESTRUCTIVE)
1. Search 48585 → Discard → confirm → success
2. Mail → Requests → Discard search 48585 → no pending request
3. item-history 6185764–6185766 → Discard operation status 12 completed by 188

## TC-72 (PSM-T38885) — preserved items after the operator closes a store subscription of an Active account
1. Customers → 22064 → close only the store-101 subscription (or api: psm12707-op_ana.close-subscriptions --param account_id=814113 --param subscription_ids=[467253] --param reason=PSM-12707 QA) → closed; account stays Active
2. Report search 22064 → Total = 2 (preserved), New = 0
3. Requests → Discard search 22064 → no request; items keep their status

## TC-73 (PSM-T38886) — preserved items after a Manager closes the account
1. Manager (https://managerbeta.postscanmail.com/, manager_super_admin) → Customers → search qa.psm12707.b8@softxpertdev.com → close the account. Record UTC time.
2. Operator report search 10251 → Total = 2, New = 0
3. Requests → Discard search 10251 → no request

## TC-74 (PSM-T38887) — a pending close request does not add the account before the closure succeeds
1. Find how an account-closure request stays pending on beta: e.g. the customer qa12707_b9 requests account closure in Mailbox while item 6185769 has a pending operation, or the operator's close action creates a close request for PSM (Customers → 26438 → close: if the app says a close request was sent / pending approval, that is the pending request). Record exactly which path created a pending request.
2. Report search 26438 → NO row while the request is pending
3. Let the closure succeed (approve in Manager if a request exists, or complete the blocking step) → report search 26438 → row appears with Total = 1 (preserved)
4. If no path to a pending close request exists on beta, mark BLOCKED with what you tried.
