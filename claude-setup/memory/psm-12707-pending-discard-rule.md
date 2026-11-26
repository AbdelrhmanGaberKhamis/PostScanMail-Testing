---
name: psm-12707-pending-discard-rule
description: PSM-12707 Closed Accounts report — items with a pending Discard request are NOT counted (by design); a row whose items are all pending is hidden
metadata:
  node_type: memory
  type: project
  originSessionId: 8e086505-47eb-4be6-8d59-de933b8ac762
  modified: 2026-11-23T12:05:53.643Z
---

Closed Accounts report (PSM-12707): items that already have a pending Discard request (for example the automatic customer-unsubscribe Discard - Pending) are NOT counted in Total mail items or New Items After Closing. When every remaining item of a subscription is pending, the row is hidden and recycle-account-items answers 403 code 257. The user confirmed this is intended, not a bug (2026-11-23).

**Why:** an earlier gap-analysis answer (Q7) read as "pending items stay counted". That reading made TC-11/31/32/42/44 look like failures, and the user corrected it.

**How to apply:** never report the exclusion of pending-Discard items or the hidden row as a defect. Expected Total = items in the store without a pending Discard. Related: [[psm-jira-bug-filing]].

**Confirmed again 2026-11-23 (TC-15):** when a customer closes or unsubscribes a store subscription, the automatic Discard - Pending requests mean that subscription must NOT appear in the report. Completing one of those pending requests does not change any count (the item was never counted). TC-11, 15, 32, 42, 44 and 76 in PSM-12707_cases.json were rewritten to this rule.
Other PSM-12707 decisions (2026-11-23):
- Payment Issue accounts are out of scope; TC-04 now covers Suspended.
- "Block an operator" = delete the operator in the Manager (TC-37 uses disposable operator qa.psm12707.op37@, id 107241).
- TC-74 waits for the user to switch store 6 to close-request mode (data: b9, account 814122, mailbox 26438).
