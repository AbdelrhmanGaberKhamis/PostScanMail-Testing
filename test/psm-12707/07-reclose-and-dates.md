Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — re-closure by Operator/Manager, first closing date, Suspended operator-closed row, Closed & Deleted
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: b3 qa12707_b3 (account 814120, store-101 subscription 467269 mailbox 10774, Active after unsubscribe/resubscribe on 2026-11-22; items 6185757 (assigned while unsubscribed) and 6185758–6185760 (after resubscribe)), QA-4 qa12707_a4 (account 814108, subscription 467245 mailbox 26453, Active after unsubscribe/resubscribe; items 6182341, 6185761, 6185762), b5 qa12707_b5 (account 814124, mailbox 28323: unsubscribed D1 = 2026-11-22 15:22:47 UTC, items 6185780/6185781, account closed D2 = 15:23:54 UTC), QA-5 qa12707_a5 (account 814107, mailbox 12067, Closed), account 209838 (was Suspended; mailbox 10371, its only subscription 128000 closed by anaheim-admin 2026-11-22 15:18:21 UTC, which also closed the account; items 6185779 + 1 older). Login as operator_admin; Manager = manager_super_admin.

## TC-03 (PSM-T38816) — row for a store subscription closed by the operator on a Suspended account
1. Report search 10371 → 1 row, Closing Date 2026-11-22, Total ≥ 1, New = 1 (item 6185779)
2. Customers → 10371 profile → record the account status. NOTE (orchestrator, DB 2026-11-22): account 209838 had only this subscription and became Closed (closed_at 15:18:21) when the operator closed it — record it as an observation/question, not a FAIL; the row must still be listed

## TC-28 (PSM-T38841) — Discard items of a closed subscription on a Suspended account (DESTRUCTIVE)
1. Search 10371 → Discard → confirm → success; refresh → 0/0 or no row; item-history 6185779 → status 12

## TC-12 (PSM-T38825) — Closing Date keeps the first deactivation date after the account is closed later
1. Report search 28323 → Closing Date = 2026-11-22 15:22 (D1, in the store's display format), NOT 15:23:54 (D2); New Items After Closing = 2 (6185780/6185781 assigned between D1 and D2 — no reset at the account closure)
2. api: psm12707-op_ana.closed-report-search --param site=101 --param search=28323 → deactivated_at = D1, account.account_status 0

## TC-43 + TC-46 (PSM-T38856, PSM-T38859) — operator closes the subscription again: count reset, no automatic Discards, statuses unchanged
1. Record the statuses of 6185757–6185760 (item-history). Report search 10774 → no row (subscription Active)
2. Operator closes the store-101 subscription (Customers → 10774 → close, or api: psm12707-op_ana.close-subscriptions --param account_id=814120 --param subscription_ids=[467269] --param reason=PSM-12707 QA). Record UTC time.
3. Report search 10774 → 1 row, Closing Date = now, New Items After Closing = 0, Total = 4 (preserved)
4. Requests → Discard search 10774 → no new automatic Discard request; item statuses unchanged (TC-46)

## TC-44 (PSM-T38857) — Manager closes the subscription again: count reset, no automatic Discards (part 2 automatic job = BLOCKED)
1. Manager → Customers → qa.psm12707.a4@softxpertdev.com → close the store-101 (Anaheim) subscription (or the account if only account close exists). Record UTC time.
2. Operator report search 26453 → New = 0, Total = 3; Requests → Discard → no new request
3. Part 2 (automatic closure job) → BLOCKED: needs a developer to run the job (never run dashboard commands).

## TC-08 (PSM-T38821) — no row for a Closed & Deleted account (DESTRUCTIVE, irreversible — approved)
1. Report search 12067 (QA-5, Closed) → record whether a row exists now (QA-5's 2026-11-22 assignment failed, so it may have 0 items; record items)
2. Manager → Customers → qa.psm12707.a5@softxpertdev.com → Close & Delete (delete account info). Record UTC time.
3. Report search 12067 → no row
