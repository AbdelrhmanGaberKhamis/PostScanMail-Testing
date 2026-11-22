Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — QA-1 (customer-unsubscribed Active account, multi-store): row, counts, boundary, multi-store, then one Discard checked for scope/status/fee/notifications
env: beta

Stateful — run in order, in one session. Account owned by this spec: QA-1 = qa12707_a1 (qa.psm12707.a1@softxpertdev.com, account 814106). Store-101 mailbox 13654 unsubscribed by the customer 2026-11-22 15:17:50 UTC; items before: 6182333 (barcode 859137), 6182334 (859138, X1); items after: 6185750 (860362, X2, assigned 15:19:4x), 6185751, 6185752. Store-1022 mailbox 83 (Active) item 6185785 (Y1). Login as operator_admin.
Note from the orchestrator: on 2026-11-22 the API showed 13654 with items_count 3 / new 3 — the two items from before the unsubscribe probably got automatic Discard requests from the customer unsubscribe. Record exactly what you see and check the status of 6182333/6182334 (api: psm12707-op_ana.item-history).

## TC-01 (PSM-T38814) — row for a store subscription deactivated by the customer on an Active account
1. Reports → Closed Accounts, search 13654 → exactly 1 row: Customer "QA12707 A1", Closing Date 2026-11-22 (15:17 UTC in the store format), New Items After Closing = 3
2. Open Customers, search 13654, open the profile → account status Active; store 101 subscription Unsubscribed/Deactivated; Albuquerque (mailbox 83) Active

## TC-11 (PSM-T38824) — count only items assigned after the closing date
1. Search 13654 → New Items After Closing = 3 (6185750-6185752). Total mail items: record the value. Expected by the test case: 5 (2 preserved + 3 new). If Total is 3 because the 2 earlier items have automatic Discard - Pending requests (customer unsubscribe), record their status from item-history and mark the scenario PASS-with-question (the orchestrator will ask the user whether pending-Discard items belong in Total).

## TC-13 (PSM-T38826) — boundary: item just before vs just after the deactivation time
1. api: psm12707-op_ana.item-history --param item_id=6182334 and item_id=6185750 → X1 assigned 2026-11-12 (before 15:17:50), X2 assigned after 15:17:50 on 2026-11-22
2. Report search 13654 → X1 not counted in New, X2 counted (New = 3 includes 6185750)

## TC-09 (PSM-T38822) — only the logged-in store's items and counts for a multi-store account
1. Report (store 101) search 13654 → New = 3; the store-1022 item 6185785 is not counted
2. api: psm12707-op_abq.closed-report-search --param site=1022 --param search=83 → 0 rows (the store-1022 subscription is Active)

## TC-31 + TC-34 + TC-35 + TC-36 (PSM-T38844, PSM-T38847, PSM-T38848, PSM-T38849) — ONE Discard of 13654 (DESTRUCTIVE)
1. Record the UTC time. Search 13654, click "Discard", read the dialog text (screenshot), confirm → success message
2. TC-31: api: psm12707-op_ana.item-history for 6185750, 6185751, 6185752 → Discard operation status 12 (Recycle Complete), completed by 188, no pending request. api: psm12707-op_abq.closed-report-search is not needed; instead api: psm12707-op_ana.item-by-barcode is not available for store 1022 — so log in to Mailbox as qa12707_a1 (https://appbeta.postscanmail.com/login) and check item 6185785 (Albuquerque) is still in the inbox, not discarded
3. TC-34: Operator → Customers → profile of 13654 → account still Active; store-101 subscription still Unsubscribed (not reactivated)
4. TC-35: in the Mailbox as qa12707_a1 → Billing / statements: no new discard fee or charge after the Discard time
5. TC-36: log in to the developer dashboard (dev_dashboard; read logs only, never run commands) → Logs → Email, From/To = Discard time ± 2 min → only "New Operation(s) Requested!" to the store address; no email to qa.psm12707.a1@softxpertdev.com. Logs → Events → Queued Events for the same minute → no PushNotificationEvent for user 806727
6. Report search 13654 → 0/0 or no row
