Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — count updates on assign / return / reassign for mailbox 1034, then Discard Selected of mixed rows
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: 151200 (mailbox 1034, Active + Unsubscribed), 583943 (mailbox 21170, Suspended + Unsubscribed, items 6185770/6185771), 87133 (account 3813, Closed 2017, 1 item) — 37638 is not listed (no discardable items). Login as operator_admin.
To get new items for assignment use Upload New Mail / Assign Mail → Pending at store 101 (there are Pending items; pick any). Recipient for 1034: the owner "Lyle Howard" (account 151200).

## TC-05 (PSM-T38818) — Closed accounts still listed as before
1. Open Reports → Closed Accounts; search 87133 → 1 row with Closing Date = the first unsubscribe/close date and its Total / New counts; clear search → Closed-account rows listed together with Active/Suspended rows; same columns

## TC-10 (PSM-T38823) — items assigned after deactivation are included in the Mail Items total
1. Search 1034 → note Total mail items T0 and New Items After Closing N0
2. Assign 1 item to mailbox 1034 (Upload By Customer, or Assign Mail → Pending: search recipient by mailbox 1034 / "Lyle Howard" — the recipient must be selectable although the subscription is unsubscribed) → assigned with no error
3. Back to the report, search 1034 → Total = T0 + 1 and New = N0 + 1

## TC-14 (PSM-T38827) — count increases through Upload By Customer, Assign Pending, Assign Flagged, Returned Mail
1. For each available flow (Upload By Customer, Assign Mail → Pending, Assign Mail → Flagged if a flagged item exists, Returned Mail if a returned item exists) assign 1 item to 1034, then refresh the report → New increases by 1 after each. A flow with no available item at store 101 is recorded as not-applicable (do not create flagged/returned items).

## TC-16 (PSM-T38829) — count decreases when an item is returned to the mailroom
1. Note N; open Search Mail, find one of the items you assigned to 1034 in this spec, choose "Return to mailroom" (or the equivalent action) → item returned
2. Report search 1034 → New = N − 1 and Total decreased by 1

## TC-17 (PSM-T38830) — count decreases when an item is reassigned to another customer
1. In Returned Mail reassign the returned item to the Active customer abdelrhman@softxpertdev.com (mailbox_user) → reassigned
2. Report search 1034 → New unchanged from the TC-16 value (the item already left); record values. If reassigning another 1034 item is possible, do it and expect New − 1.

## TC-30 (PSM-T38843) — Discard Selected for rows of mixed account statuses (DESTRUCTIVE, last)
1. Search/select the rows of 1034 (Active), 21170 (Suspended) and 87133 (Closed) — use the search for each and tick its checkbox (if the selection does not survive a new search, clear the search and find the three rows by sorting/paging) → "Discard Selected (3)"
2. Click "Discard Selected (3)" and confirm → success message
3. Refresh; search each mailbox → 0/0 or no row. api: psm12707-op_ana.item-history --param item_id=6185770 → Discard operation status 12 (Recycle Complete), no pending request
4. api: psm12707-op_ana.closed-report-search --param site=101 --param search=1034 → 0 rows or 0/0. Record the UTC time of the Discard (orchestrator checks fees/statuses in DB).
