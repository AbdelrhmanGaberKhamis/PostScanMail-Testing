Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — Discard on Active / Closed rows, confirmation cancel, second operator, Operator role, Manager Remote Login, activity/action log
env: beta

Stateful — run in order, in one session. Accounts owned by this spec: 5856 (mailbox 12722, Active + Unsubscribed; discardable items 6185786, 6185787 assigned 2026-11-22 15:46 UTC), 520958 (mailbox 13203, Closed, 1 item), 173 sschreiber@ (mailbox 28298, Active + Unsubscribed; discardable item 6185788 assigned 15:46 UTC plus 13 items with pending customer Discards), 189472 (mailbox 27430, item 6185777), 536216 (mailbox 32482, item 6185778). Login as operator_admin unless stated.

## TC-33 (PSM-T38846) — current confirmation; nothing created on Cancel
1. Report search 12722 → note counts; click "Discard" → dialog (title/text/buttons — screenshot) → Cancel → counts unchanged

## TC-27 (PSM-T38840) — Discard all remaining items of a deactivated subscription on an Active account; Recycle Complete at once (DESTRUCTIVE)
1. Search 12722 → note Total/New → Discard → confirm → success; record UTC time
2. Refresh → 0/0 or no row; pick one item of 5856 from the API (api: psm12707-op_ana.closed-report-search before the discard gives the counts; use Search Mail by mailbox 12722 to find a barcode) → item-history shows status 12 completed by 188, no pending request

## TC-29 (PSM-T38842) — Discard the items of a Closed account as before (DESTRUCTIVE)
1. Search 13203 → Discard → confirm → success → refresh → no row

## TC-47 + TC-49 (PSM-T38860, PSM-T38862) — second operator's Discard rejected; Discard logged (DESTRUCTIVE)
1. Search 28298 (account 173) → keep the row visible; record UTC time; click Discard → confirm → success
2. Immediately: api: psm12707-op_role.recycle-account-items --param account_ids=[173] → 403 code 257 "Recycle not allowed for account" (second operator). In the UI (page not refreshed) click Discard on the same row again → error "Cannot recycle this account items."; no new operation
3. TC-49: Reports → Activity Log (filter today) → entry for the Discard by anaheim-admin with account/mailbox/time — if missing, record it (question, not bug). The orchestrator checks DB action_log rows 40/41.

## TC-51 (PSM-T38864) — Operator-role user can discard (DESTRUCTIVE)
1. Log out; log in as operator_role (qa.psm12419.op@) → Reports → Closed Accounts → search 27430 → Discard button present → confirm → success; record UTC time

## TC-50 + TC-52 (PSM-T38863, PSM-T38865) — Manager through Remote Login views the report and discards; logged with the Manager as actor (DESTRUCTIVE)
1. Manager (https://managerbeta.postscanmail.com/, manager_super_admin) → find how a Manager opens the Operator portal of store 101 (e.g. Stores → Anaheim → Remote Login / "Login as operator"). If no such path exists, mark both BLOCKED with what you checked (Manager remote login into a customer mailbox is NOT this).
2. In the remote Operator session: Reports → Closed Accounts → search 32482 → Discard → confirm → success; record UTC time
3. Reports → Activity Log → the entry shows the Manager (not anaheim-admin) as actor (record what is shown)
