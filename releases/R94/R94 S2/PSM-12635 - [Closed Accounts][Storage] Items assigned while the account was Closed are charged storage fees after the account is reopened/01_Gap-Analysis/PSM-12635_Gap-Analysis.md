# Gap Analysis: PSM-12635 – [Closed Accounts][Storage] Items assigned while the account was Closed are charged storage fees after the account is reopened

**Type / status:** Bug, To Do, High, sprint R94 S2, unassigned, Caused By Amr Ibrahim mohamed. Relates to story **PSM-12446** (Done, R94 S1), feature PSM-12752. Sub-task PSM-12755 "Bug Closing" (assigned to Abdelrhman Gaber).

**Summary:** The bug cannot be verified yet. Its Expected Result asks for two different behaviours ("no storage rows/charges" and "storage calculated from the reopening date"). The tech doc PSM-12447 says the items are excluded permanently, and the PO has not answered this point yet (PSM-12446 comment, question 4: "Need to confirm first before answering"). The two readings give different pass/fail results for most of the evidence rows.
**Readiness:** Not ready — the expected behaviour must be decided by the PO first.

**Sources read:** PSM-12635 (no comments, no attachments, no remote links), PSM-12446 (AC + 3 comments), PSM-12447 tech doc, PSM-12752 (empty), PSM-12755 (empty), `knowledge-base/01_PSM_System_Overview.md` (D.16, Storage, scheduled jobs 06:30, mail lifecycle, automation rules).
**Limitations:** No Figma is linked to the bug or the story. This is a back-end billing defect, so there is no design to compare against. The storage display screens are listed under Affected Areas instead. No SQL, screenshots or transaction exports are attached to the bug.

## Missing Acceptance Criteria

- **[High] Expected result contradicts itself:** The bug says "No storage rows/charges for items assigned during the closed interval" and also "Their storage fees should be calculated from the reopening date not the real assignment date". These are two different fixes (A = never charge storage, B = charge storage counted from reopen). The tech doc PSM-12447 implements A, and PO question 4 on PSM-12446 is still open. *Suggested AC (pick one):* A) "Given an item assigned while the account was Closed, when storage renewal runs at any time after reopen, then no storage row or charge is created for that item." B) "…then storage days are counted from the reopen date (account_status_log action 28), not from item.assigned_at."
- **[High] The evidence only proves a defect under reading A:** Under reading B, the items assigned on the reopen day (6181754, 6181758, 6181690: 32 days) are already correct. The 11-04 items (6181602, 6181603, 6181667: 33 days) would be wrong by only 1 day ($0.05 each). The test closed intervals were 2–27 hours long, which is too short to tell the two readings apart at day granularity. *Suggested AC:* state the expected storage days/amount for each of the 6 listed items once A or B is chosen.
- **[High] Start of the free-storage period not defined (reading B):** If storage counts from reopen, it is not stated whether the store's full free period starts again on the reopen date, or whether the days spent while Closed use up the free period. *Suggested AC:* "Chargeable storage days = renewal date − max(assigned_at, reopened_at) − store free period."
- **[Medium] Which closed interval applies is not defined:** The fix relies on `account_status_log`, but only close actions 34 / 92 and reopen action 28 are named. The AC should list every close path (system non-payment, customer close, Operator close, Manager close, close with data deletion) and every reopen path (Manager Reopen Account, Operator "reopen customer"), and confirm that each one writes a log entry the storage query reads. *Suggested AC:* "Exclusion applies to items assigned between any close entry and the next reopen entry, whatever the closure reason or reopen portal."
- **[Medium] Day counting and time zone:** Storage is counted in days, but the AC does not say whether the close/reopen boundary and the item's assigned time are compared in UTC or in the store/account time zone. It also does not say how items assigned in the same second as the close or reopen are treated. *Suggested AC:* "assigned_at ≥ closed_at and < reopened_at (UTC) = closed-period item."
- **[Medium] Correction of charges already created:** The bug does not say whether the wrong storage transactions already created (for example transaction 156501429 on 666946, and the 688208 rows) are reversed by the fix, or only stopped from now on. *Suggested AC:* "After the fix, storage renewal does not create new rows for closed-period items. Existing wrong rows are [reversed / left in place on beta]."

## Uncovered Scenarios (incl. missing negative paths)

- **[High] Several close/reopen cycles:** An item is assigned in closed interval 1, the account is reopened, closed again and reopened again. The query must handle more than one interval ("closed interval(s)"). The expected storage for the Active period between the two closures is not defined.
- **[High] Storage renewal while the account is still Closed:** Renew Storage is run for an account that has not been reopened yet. Expected: no storage rows for any item. This is not stated for items assigned before closure either (do they keep accruing while Closed?).
- **[High] Account never reopened, or Closed & Deleted:** The items should never accrue storage. The PO answered "nothing will stay as debt", but storage is not mentioned.
- **[Medium] Items assigned while Active before closure (negative control):** Their storage must keep its current behaviour and must not be dropped by the new interval check. The bug only gives a control for items assigned after reopen.
- **[Medium] "Avoid storage" automation rule:** The system rule auto-discards or shreds items before storage fees start. For closed-period items, it is not stated whether this rule counts from assigned_at or from the reopen date. If it uses assigned_at, items could be discarded right after reopen without the customer getting the free period.
- **[Medium] Item status changes after reopen:** Closed-period items in Discard Pending are excluded by status. The bug does not cover the case where the discard is cancelled or undone after reopen and the item stays in the mailbox. It also does not say whether storage stops normally after scan-and-discard, ship, pickup or shred.
- **[Medium] Item reassigned or transferred:** A closed-period item is reassigned to another customer (PO: the received-mail fee stays) or transferred to another user in the same account after reopen. It is not stated which date and account the storage counts from.
- **[Medium] Multi-store account:** Account 688208 has stores 6 and 920. The exclusion is account-level, but the storage rate and free period are per store. This needs one item per store.
- **[Medium] Store-level closure (account Active, one store subscription closed or deactivated):** Feature PSM-12752 also covers "Closed/Deactivated Store Subscriptions". The bug does not say whether items assigned to a closed store subscription get the same storage exclusion.
- **[Low] Boundary items:** Items assigned 1 second before the close, exactly at the close, exactly at the reopen, and 1 second after the reopen.
- **[Low] Renew Storage run twice for the same date:** The second run must not add duplicate storage rows (idempotency). Runs for past dates must not charge again either.
- **[Low] Account transferred to another store after reopen:** Which store's storage rules apply to the closed-period items.

## Potential Risks

- **[High] Fix built against the wrong reading:** The developer follows the tech doc (A). If the bug's expected result (B) is what the PO wants, the fix is rejected at retest. TC-32 / TC-49 on PSM-12446 also follow reading A. *Mitigation:* get the PO decision before development starts, then update the bug's Expected Result and TC-32.
- **[High] Test data cannot show the difference:** On beta the only lever is Renew Storage with a future date. A closed interval shorter than one day produces the same day counts under A, B and the current behaviour for most items. *Mitigation:* close a fresh account and keep it Closed for at least 2–3 days before reopening, plan this early in R94 S2, and keep old accounts 688208 / 666946 only as regression data. Their existing storage rows will hide new results unless the run is checked for new rows only.
- **[Medium] Billing knock-on:** The wrong storage rows are added to the next renewal statement together with the additional received-mail fees from PSM-12446. Customers could be overbilled, and taxes are applied the same as current (PO answer 5), so tax lines are also wrong. *Mitigation:* add a statement-level check after the fix.
- **[Medium] Performance of the daily storage job:** Joining `account_status_log` for every item in the 06:30 storage renewal may slow the job down across all stores. *Mitigation:* ask the developer whether the closed-interval lookup is indexed, and watch the job duration on beta.
- **[Low] Owner unclear:** The bug has no assignee. "Caused By" is the PO (Amr Ibrahim mohamed), while the tech doc was written by mostafa ahmed. *Mitigation:* confirm the fix owner when the bug is picked up.

## Affected Areas

- **Storage renewal job (06:30 daily) and Dev Dashboard → Commands → Renew Storage:** main change point (storage-renewal query, service 17 rows, $0.05/day).
- **Account close and reopen flows (D.16):** Manager Reopen Account, Operator reopen customer, system closure by the renewal job, customer/Operator/Manager close. They all write `account_status_log`.
- **Assign to a Closed account (PSM-12752 feature):** Operator Upload By Customer / Assign Mail, item.assigned_at.
- **Billing — next renewal statement after reopen (PSM-12446):** storage lines next to the additional received-mail fees, taxes, `monthly_failure_count` and suspension not affected.
- **Mailbox storage display:** item storage tracking and fees on the item and in the billing summary / statement, if these screens show storage days or fees for these items.
- **Manager customer billing summary / transactions and Operator store statements:** storage revenue per store.
- **Automation rules — "avoid storage" system rule:** auto-discard / shred timing.
- **Closed-account clean-up jobs:** recycling of the remaining items and the 21:00/22:00 image deletion for closed accounts, if items now stay longer after reopen.
- **Regression for Active accounts:** storage for accounts that were never closed must not change.

## Questions for PO/BA

- **[Blocking] Storage rule after reopen:** For items assigned while the account was Closed, should storage (A) never be charged, as the tech doc PSM-12447 and AC "will not be calculated as storage fees" say, or (B) be charged counted from the reopen date, as the bug's Expected Result says? (This is also the still-open question 4 on PSM-12446.)
- **[Blocking] Free period under B:** If B, does the store's full free-storage period start again on the reopen date?
- **[Blocking] Expected amounts for the evidence rows:** Can you confirm the expected storage days/amount for the 6 listed items? Under B, the items assigned on the reopen day (32 days) are already correct.
- **[Non-blocking] Existing wrong charges:** Should storage rows already created for closed-period items (for example transaction 156501429) be reversed by the fix, or only stopped from now on?
- **[Non-blocking] Several closed intervals:** With more than one close/reopen cycle, does each closed interval follow the same rule independently?
- **[Non-blocking] Items held while Closed:** Do items assigned before closure accrue storage during the closed period (current behaviour unchanged)?
- **[Non-blocking] Store-level closure:** Does the same storage rule apply to items assigned to a closed/deactivated store subscription while the account stays Active?
- **[Non-blocking] Avoid-storage rule:** Should the "avoid storage" automation count from the reopen date for closed-period items?
- **[Non-blocking] Time zone and boundaries:** Are close/reopen times compared with assigned_at in UTC, and is an item assigned exactly at the reopen time a closed-period item?
