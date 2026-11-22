Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — b2 lifecycle: locking, reactivation with pending Discards, re-deactivation reset, report Discard with pending items, no restore
env: beta

Stateful — run in order, in one session. Account owned by this spec: b2 = qa12707_b2 (qa.psm12707.b2@softxpertdev.com, account 814119, user 806740, store-101 subscription 467266 mailbox 19014, Albuquerque mailbox 166 Active). State on 2026-11-22 15:20:06 UTC: store 101 unsubscribed by the customer; items 6185753, 6185754, 6185755 (barcodes 860365–860367) have automatic Discard - Pending requests (operation_id 10, status 9); item 6185756 (860368) assigned after the unsubscribe (New).
Operators: A = operator_admin, B = operator_role (qa.psm12419.op@). Customer actions in Mailbox (https://appbeta.postscanmail.com/login) as qa12707_b2: Settings → Mailboxes/Addresses → the Anaheim address → reactivate/subscribe or deactivate/unsubscribe.

## TC-48 (PSM-T38861) — a customer Discard request locked by one operator cannot be processed by another
1. As A: Mail → Requests → Discard, search 19014 → 3 pending Discard requests; lock the request of 6185753 (or api: psm12707-op_ana.item-history --param item_id=6185753 to get its mail operation id, then psm12707-op_ana.lock-operation --param op_id=<id>)
2. As B (api: psm12707-op_role.lock-operation --param op_id=<same id>) → refused (403 code 91 / "locked by another operator"); B cannot complete it. A keeps the lock (needed for TC-40).

## TC-38 (PSM-T38851) — row removed when the subscription is reactivated
1. Report search 19014 → row listed (Total ≥ 1, New = 1)
2. As the customer qa12707_b2 in Mailbox: reactivate/subscribe the Anaheim address → subscription Active. Record the UTC time.
3. Report search 19014 → no row

## TC-39 (PSM-T38852) — pending customer Discard request kept on reactivation
1. As A: Mail → Requests → Discard, search 19014 (or item-history for 6185754, 6185755) → the requests are still Pending (not cancelled)

## TC-40 (PSM-T38853) — in-progress (locked) Discard completes after reactivation
1. As A: complete the Discard request of 6185753 that A locked in TC-48 → Discard Completed with no error (item-history shows status 12)

## TC-42 + TC-45 + TC-15 (PSM-T38855, PSM-T38858, PSM-T38828) — customer deactivates again: count reset, automatic Discards, old pending kept
1. As A: assign 1 Pending item at store 101 to qa12707_b2 / mailbox 19014 (Assign Mail → Pending) while the subscription is Active → note item id (I-new)
2. As the customer: unsubscribe the Anaheim address again (D2). Record the UTC time.
3. Report search 19014 → Closing Date = D2; New Items After Closing = 0 (TC-42 reset); Total = remaining items
4. TC-42: Requests → Discard search 19014 → automatic Discard - Pending requests exist for the items present at D2 (I-new and 6185756)
5. TC-45: the old pending requests of 6185754 and 6185755 are still Pending (not cancelled, not duplicated)
6. TC-15: as A complete the pending Discard of 6185754 → report Total decreases by 1; New stays 0 (6185754 was assigned before D2)

## TC-32 (PSM-T38845) — report Discard does not create a second request for items that already have one (DESTRUCTIVE)
1. Report search 19014 → Discard → confirm → success
2. api: psm12707-op_ana.item-history for 6185755, 6185756 and I-new → each has exactly ONE Discard operation (the pending one is completed, no duplicate); all status 12. Record what happened to the pending requests.

## TC-41 (PSM-T38854) — Discard Completed items are not restored on reactivation
1. As the customer reactivate the Anaheim address again
2. Search Mail / item-history for 6185753 → still Recycle/Discard Complete; in the Mailbox the item is not restored to the inbox and allows no operations
