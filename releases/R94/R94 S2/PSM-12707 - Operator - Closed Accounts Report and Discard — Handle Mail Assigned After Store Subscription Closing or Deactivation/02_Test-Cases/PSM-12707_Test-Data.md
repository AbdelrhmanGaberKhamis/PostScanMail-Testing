# PSM-12707 — Test data plan (beta)

Read from the beta DB (read-only) on 2026-11-12. Re-check every count just before execution.
Store 101 = Anaheim = `instore_id` 6. Store 1022 = `instore_id` 920.
`subscription_status`: 0 Closed, 1 Active, 2 Locked, 4 Transferred, 5 Deactivated, 6 Unsubscribed.
`account_status`: -1 Inactive, 0 Closed, 1 Active, 2 Locked (Suspended), 3 Payment Issue.

## Dependencies (blocking)

| # | Dependency | Impact |
|---|---|---|
| D-1 | **PSM-12698** (assign mail to recipients of closed/deactivated/unsubscribed subscriptions, To Do) must be on beta | Without it, no item can be assigned to an unsubscribed subscription of an Active/Suspended account. That blocks every "new item" setup below |
| D-2 | **PSM-12707** on beta | Rows of Active/Suspended accounts appear only after deployment. TC-01 needs an unsubscribe made **after** deployment |
| D-3 | **No Payment Issue account on beta** (`account_status` 3 = 0 rows) and no Manager/Operator action sets it | TC-04 is **Blocked** unless a developer sets one account to 3 |
| D-4 | Automatic closure job (closes subscriptions after the suspension period) | TC-44 part 2 (`<MB-M2>`) needs the job to run, from the developer-dashboard commands or by a developer; otherwise Blocked |

## 1. Existing beta data (no creation needed)

| Placeholder / data | Use | Account / value | Notes |
|---|---|---|---|
| Active + Unsubscribed, viewing/count cases | TC-02, 10, 14, 16–19, 24, 53, 55, 65, 66; TC-30 A (run last) | 151200, mailbox 1034, 52 items at store 101, unsubscribed 2026-05-15 by an admin | Email has no domain ("lylejhoward+postscanmail"). Look up the owner name for TC-24 (`<OWNER-NAME-1034>`) |
| Active + Unsubscribed, destructive Discard | TC-27, 68, 69 (one Discard) | 5856, mailbox 12722, 8 items | |
| Account 726680 (monatest6@) | not used | | Another QA's data (PSM-12734): excluded on 2026-11-12 |
| Suspended + Unsubscribed | TC-18 (0 count), TC-28, TC-30 S | 583943, mailbox 21170, **0 items** | Assign 1–2 items after D-1 for TC-28 / TC-30 |
| Closed + Unsubscribed | TC-05, TC-29, TC-30 C | 709556, mailbox 37638 | Check items before running TC-29 |
| Active + Unsubscribed, valid email | TC-47 + TC-49 (one Discard checked twice) | 173 sschreiber@softxpertdev.com, mailbox 28298, 26 items | |
| Transferred (not listed) | TC-06 | 598298, mailbox 27293 | |
| Locked (suspended) subscription (not listed) | TC-07 | 526435, mailbox 33520 | |
| `<MB-R>` released number, active holder | TC-25 | mailbox **10100**: closed account 1131 (96 items) + Active account 202541 | |
| `<MB-R2>` two closed subscriptions | TC-26 | mailbox **10043**: closed 1771 (1 item) + closed 73846 (0 items) | Assign 1 item to 73846 (Closed account, PSM-12419 flow) |
| `<ACC-1022>` other store | TC-59 | 518181 (Active, unsubscribed at store 1022, mailbox 641) | |
| `<ACC-V>` items on unsubscribed + active subscription | TC-57 | 577573 (2 active subscriptions, mailbox 23616) | Assign 2 items to the unsubscribed store-101 subscription after D-1 |
| `<ACC-W>` duplicate Discard | TC-61 | 201181 (mailbox 13169) | Assign 1–2 items after D-1 |
| `<MB-T>` Operator-role Discard | TC-51 | 189472 (mailbox 27430, 0 items) | Assign 1 item after D-1 |
| `<MB-S2>` / `<MB-U2>` Manager Remote Login Discard | TC-50 + TC-52 (one Discard) | 536216 (mailbox 32482, 0 items) | Assign 1 item after D-1 |
| `<MB-S1>` Suspended + operator-closed | TC-03 | Suspended account 209838 (Locked subscription at store 101, shares mailbox 10371) | The operator closes its store-101 subscription, then assign 1 item |
| `<OPERATOR-ROLE-EMAIL>`, operator B (TC-48) | TC-48, TC-51 | qa.psm12419.op@softxpertdev.com (operator 107240, role Operator, created for PSM-12419) | Confirm the password 12345678 works (set it in Manager if not) |
| `<BLOCKED-OPERATOR>` | TC-37 | same qa.psm12419.op@: block it in Settings → Operators for TC-37 only, then unblock | Run after TC-48 and TC-51 |
| `<CUSTOMER_TOKEN>` | TC-60 | abdelrhman@softxpertdev.com (POST /users/actions/auth) | |
| `<OP_TOKEN>` | API cases | anaheim-admin@ (POST /operators/actions/auth) | |
| `<ITEM-12988>`, `<X1>`, `<X2>`, `<O1–3>`, `<ITEM-J>` | | Barcodes read during execution | |

## 2. New QA accounts to create (multi-address: store 101 + store 1022, password 12345678, test card 4111 1111 1111 1111)

A customer can only unsubscribe one address while the account stays Active if it has a second subscription, so each account gets store 101 and store 1022.

| Account | Covers | Setup sequence (in order) |
|---|---|---|
| **QA-1** qa.psm12707.a1@softxpertdev.com | TC-01, 09, 11, 13, 31, 34, 35, 36 (`<MB-A1>`, `<MB-C1>`, `<MB-C3>`, `<MB-M101>`, `<MB-M1022>`, `<MB-U>`, `<MB-E>`, `<MB-F>`, `<MB-G>`) | 1) Assign 2 items at store 101 while Active (X1 just before step 2). 2) After D-1 and D-2: the customer unsubscribes store 101 in Mailbox. 3) Assign X2 right away, then 2 more items at store 101. 4) Assign 1 item at store 1022 (Y1, active subscription). Read-only cases first; then **one** Discard checks TC-31, 34, 35 and 36 together |
| **QA-2** qa.psm12707.a2@softxpertdev.com | TC-15, 32, 38, 39, 40, 41, 42, 45 (`<MB-C4>`, `<MB-D>`, `<MB-H>`, `<MB-I>`, `<MB-I2>`, `<MB-J>`, `<MB-K>`, `<MB-N>`) | 1) Assign 3 items while Active. 2) The customer unsubscribes store 101: automatic Discard - Pending for the 3 items. 3) Assign 1 new item. 4) Lock 1 pending request (TC-40). 5) The customer reactivates: TC-38 (row gone), TC-39 (pending kept), TC-40 (complete the locked one). 6) Assign 1 item; the customer unsubscribes again: TC-42 (reset + automatic Discards), TC-45 (old pending kept), TC-15. 7) Report Discard: TC-32 (no duplicate). 8) Reactivate: TC-41 (not restored) |
| **QA-3** qa.psm12707.a3@softxpertdev.com | TC-43, 46 (`<MB-L>`, `<MB-O>`) | 1) Unsubscribe store 101, assign 1 item, reactivate. 2) Give 3 items different statuses (new, scanned, pending Discard). 3) The **operator** closes the store-101 subscription: count 0, no automatic Discards, statuses unchanged |
| **QA-4** qa.psm12707.a4@softxpertdev.com | TC-44 (`<MB-M1>`) | Same as QA-3, but a **Manager** closes the subscription (Manager → Customers). `<MB-M2>` (automatic job): see D-4 |
| **QA-5** qa.psm12707.a5@softxpertdev.com | TC-12, 67, then TC-08 (`<MB-C2>`, `<MB-CD>`) | 1) Unsubscribe store 101 (D1). 2) Assign 2 items. 3) The customer closes the whole account (D2). 4) Assign 1 item (Closed account, PSM-12419 flow). 5) After TC-12/67: Close & Delete it in Manager for TC-08 |
| **QA-6** qa.psm12707.a6@softxpertdev.com | TC-71, then TC-75 (`<MB-PR1>`) | Store 101 only. 1) 3 items: 1 new, 1 scanned, 1 with a pending Scan request. 2) The operator closes the account in TC-71 (preserved). 3) TC-75 discards them (direct Discard Completed) |
| **QA-7** qa.psm12707.a7@softxpertdev.com | TC-72, TC-76 (`<MB-PR2>`) | Store 101 + store 1022. 2 items at store 101; the operator closes only the store-101 subscription in TC-72 |
| **QA-8** qa.psm12707.a8@softxpertdev.com | TC-73 (`<MB-PR3>`) | Store 101. 2 items; a Manager closes the account in TC-73 |
| **QA-9** qa.psm12707.a9@softxpertdev.com | TC-74 (`<MB-PR4>`) | Store 101. 1 item + an account-closure request that cannot succeed yet (e.g. a pending operation, or a close request waiting for PSM). Confirm on beta how a close request stays pending |
| Operator mobile app | TC-76 | Android/iOS beta build of the Operator app, logged in as anaheim-admin@ | Needs the build / install link |

## 3. Order of work

1. **Now (no dependency):** confirm the qa.psm12419.op@ password; register QA-1 … QA-9 (QA-1…5 and QA-7 with store 101 + store 1022, QA-6/8/9 store 101 only); assign the "before" items while they are Active. QA-6 … QA-9 (preserved mail) do **not** depend on PSM-12698 and can be fully prepared once PSM-12707 is on beta.
2. **After PSM-12698 and PSM-12707 are on beta:** run the unsubscribe / assign steps above and the assignments to 583943, 73846, 577573, 201181, 189472, 536216 and 209838.
3. **Execution order:** read-only cases first, then destructive ones, then TC-37 (block/unblock the operator) last.
