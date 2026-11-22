# Gap Analysis: PSM-12725 – Mailbox - Storage Fees — Start Storage Counting After Store Subscription Reactivation

**Summary:** The story defines when storage stops and restarts for mail assigned while a store subscription is closed/deactivated. Development is done (status: Ready for Testing). The main open points are the exact first counted day, how this story relates to account reopening (open bug PSM-12635), which plan prices storage, and which subscription statuses are in scope.
**Readiness:** Ready for test design. All 10 questions were answered on 2026-11-18 (section 6). The 4 blocking questions were the only open blockers.
**Sources:** PSM-12725 (no comments, attachments, links or Figma), parent PSM-12752, sibling stories PSM-12698/12707/12716/12734, bug PSM-12635, `knowledge-base/01_PSM_System_Overview.md`, earlier feature analysis `analysis/PSM-12752-requirement-gaps.html` (9 Nov, questions 12725-01 to 12725-08), beta database status codes.
**Prepared:** 2026-11-18, beta.

## 1. Acceptance criteria summary

| ID | Acceptance criterion | Testable |
|---|---|---|
| AC-01 | Storage days and fees do not count while the subscription is closed/deactivated, regardless of the account status. | Partly: which subscription statuses count as "closed/deactivated" isn't defined (G-04) |
| AC-02 | Storage counting for mail assigned after closing/deactivation starts from the affected subscription's reactivation/resubscription date, without earlier days. | Partly: first counted day and time zone not defined (G-01) |
| AC-03 | Free storage allowance and storage pricing use the plan active when the subscription is reactivated, not the last plan before closing. | Partly: later plan changes not covered (G-03) |
| AC-04 | Applicable free storage days are counted before storage fees begin. | Yes |
| AC-05 | Storage charging and collection follow the current storage calculation and billing process. | Yes (KB: daily accrual, collected with the next renewal) |
| AC-06 | Customer-initiated repeat deactivation automatically submits Discard requests for items present, per the current Customer deactivation process. | Yes |
| AC-07 | Manager/Operator closure or deactivation preserves existing item statuses without creating or submitting Discard requests. | Yes |
| AC-08 | Resubscribing to the same address does not cancel a pending Discard request. | Yes |
| AC-09 | Cancelling a permitted pending Discard after resubscribing applies the current cancellation behavior and storage calculation, with no new free-day reset. | Partly: "permitted" and the storage start after cancel are not defined (G-06) |
| AC-10 | Storage eligibility and calculation are evaluated separately per address/store, without changing the account's other subscriptions. | Yes |
| REQ-01 | Affected areas list "International stores & domestic stores". | Partly: no AC says what differs (G-09) |

## 2. Gaps, ambiguities and missing negative paths

| ID | Priority | Category | Finding | Suggested AC |
|---|---|---|---|---|
| G-01 | High | Missing AC | The first counted day isn't defined. KB: the storage job runs daily at 06:30 UTC and each store has its own time zone. Raised on 9 Nov as 12725-01; still not answered in the story. | Given a subscription reactivated on day D (store time zone), when the storage job runs, then day D counts as free day 1 and fees start on day (free days + 1). |
| G-02 | High | Missing AC / Risk | The story is about store subscription reactivation, but an account-level **Reopen Account** (Manager) also brings subscriptions back. Open bug **PSM-12635** (To Do, High) shows items assigned while the account was Closed being charged from their original assignment date after reopening. It's unclear whether this story fixes that path or only subscription resubscription. | Given items assigned while the account was Closed, when the account is reopened, then their storage starts from the reopen date (same as subscription reactivation). |
| G-03 | High | Contradiction | AC-03 prices storage with the plan active at **reactivation**, while PSM-12716 prices received mail with the **last plan before closing** (same items). It also doesn't say what happens if the plan changes after reactivation (12725-03), or whether the Customer can resubscribe with a different plan or free-day allowance. | Storage for these items uses the plan active on each storage day after reactivation (or: fixed to the reactivation plan). Confirm which, and confirm the different plan sources in 12716 and 12725 are intended. |
| G-04 | High | Ambiguity | "Closed/deactivated" isn't mapped to real statuses. Beta has subscription statuses Closed (0), Deactivated (5), Unsubscribed (6), Transferred (4) and Suspended (2). Unsubscribed and Transferred are not mentioned (feature question X-02). | List the subscription statuses in scope (e.g. Closed, Deactivated, Unsubscribed) and state the behavior for Transferred and Suspended. |
| G-05 | Medium | Uncovered scenario | Repeat cycle: assigned while closed → reactivated → closed again → reactivated again. Row 3 says "subsequent storage handling follows the existing behavior", which can mean the items keep counting from the first reactivation, or restart from the second. | After a second reactivation, storage for items assigned during the first closure continues from the first reactivation's count (or restarts). Confirm which. |
| G-06 | Medium | Ambiguity | AC-09 "permitted pending Discard": the Customer's own automatic Discard (from their deactivation) vs an Operator Closed Account Discard (PSM-12707, feature question C-05). It also doesn't say whether storage days count while the Discard is pending, or where counting resumes after a cancel. | The Customer can cancel only the Discard requests created by their own deactivation; storage days do (or don't) count while the Discard is pending; after a cancel, counting continues from the reactivation date with no free-day reset. |
| G-07 | Medium | Risk | PSM-12734 (comment, Thu) confirms automations are **not** applied retroactively to items assigned while closed. The "avoid storage" system rule (KB) therefore never runs on these items after reactivation, so the Customer can be charged storage without the protection other items get. | Confirm that items assigned while closed are excluded from "avoid storage" after reactivation, and that the Customer is told (or that avoid-storage does apply). |
| G-08 | Medium | Uncovered scenario | Subscription reactivated while the overall account is Suspended, or the account is Closed while this subscription is Active. The rule says eligibility is independent of the account status, but there's no AC for these combinations (12725-08). | Given the subscription is reactivated and the account is Suspended, storage counts from the reactivation date (and is collected per the current suspended-account rules). |
| G-09 | Medium | Ambiguity | "International stores & domestic stores" is listed as affected, but no AC says what differs. KB: storage rules are configured per store. | State whether free days or storage prices differ for international stores, or that the same rule applies with each store's own settings. |
| G-10 | Low | Missing AC | Items assigned **before** closing keep their current behavior (confirmed for 12734 in a comment, 11 Nov), but this story doesn't state it for storage (12725-02). | Items assigned before closing/deactivation keep their current storage calculation after reactivation. |
| G-11 | Low | Uncovered scenario | Customer view: whether the inbox, current monthly usage and statements show these items' free days or storage charges counted from reactivation (12725-07). | Storage charges for these items appear on the statement and current monthly usage with their reactivation-based dates. |
| G-12 | Low | Missing negative path | No AC for the Free plan / plans with 0 free days, or an item discarded/shredded or picked up before free days end (no charge expected). | With a plan that has 0 free storage days, fees start on the reactivation day; items completed before free days end are never charged. |

## 3. Affected areas

| Area | How the story touches it | Evidence |
|---|---|---|
| Storage renewal job | Must skip closed/deactivated subscriptions and count from the reactivation date | KB: "06:30 daily – Storage renewal"; PSM-12635 (Developer Dashboard → Commands → Renew Storage, service 17, $0.05/day on beta) |
| Store subscription reactivation / resubscription | The trigger date for counting | KB D.16 (reactivate, close store subscription, reopen closed accounts); story rule "reactivation and resubscription are the same event" |
| Account reopen (Manager) | Possibly the same trigger; open bug | PSM-12635 |
| Plans – free storage days and storage price | AC-03/AC-04 use the reactivation plan | KB: plan limits per operation; storage rules per store |
| Billing – usage charges, statements, current monthly usage | Charges collected with the next renewal | KB: "Usage charges … storage … collected with her next renewal" |
| Discard requests (auto-discard on Customer deactivation, cancel pending Discard) | AC-06 to AC-09 | KB: discard/cancel pending request; PSM-12707 table rows |
| Automations ("avoid storage") | Don't run on these items after reactivation | KB "avoid storage" rule; PSM-12734 comment |
| Operator Closed Accounts report | Same items are counted/discarded there | PSM-12707 |
| Received-mail fees | Same items carry a second fee with a different plan source | PSM-12716 |
| International & domestic stores | Per-store storage settings | Story affected areas; KB store configuration |

## 4. Questions for the PO (Amr Ibrahim mohamed)

| ID | Question | Blocking? | Closes |
|---|---|---|---|
| Q-01 | Is the reactivation day itself free-storage day 1? Which time zone decides the date: the store's or UTC (the storage job runs at 06:30 UTC)? | **Blocking** | G-01 |
| Q-02 | Does reopening a Closed **account** (Manager → Reopen Account) count as reactivation for this story? If yes, is open bug PSM-12635 fixed by this story? | **Blocking** | G-02 |
| Q-03 | Is storage priced by the plan at reactivation for the whole time, or by the plan active on each day (if the plan changes later)? Is it intended that PSM-12716 uses the last plan before closing for the same items? | **Blocking** | G-03 |
| Q-04 | Which subscription statuses does "closed/deactivated" cover: Closed, Deactivated, Unsubscribed? What happens for Transferred and Suspended subscriptions? | **Blocking** | G-04 |
| Q-05 | After a second closure and reactivation, do these items continue counting from the first reactivation or restart from the second? | Non-blocking | G-05 |
| Q-06 | Which pending Discards can the Customer cancel after resubscribing? Do storage days count while a Discard is pending, and where does counting resume after a cancel? | Non-blocking | G-06 |
| Q-07 | Since automations don't run on these items after reactivation, is it accepted that "avoid storage" won't protect them? | Non-blocking | G-07 |
| Q-08 | Does storage count when the subscription is reactivated but the account is Suspended? | Non-blocking | G-08 |
| Q-09 | Does anything differ for international stores (free days, prices), or does each store simply use its own settings? | Non-blocking | G-09 |
| Q-10 | Please confirm items assigned before closing keep the current storage behavior, and that storage charges for these items appear on the statement and current monthly usage as normal. | Non-blocking | G-10, G-11 |

## 6. PO answers (received 2026-11-18, through the tester)

| ID | Status | Answer |
|---|---|---|
| Q-01 | Answered | The reactivation day is free-storage day 1, by **UTC** date. |
| Q-02 | Answered | **Yes.** Manager → Reopen Account follows the same rule: storage for items assigned while closed starts from the reopen date. This covers the case in bug PSM-12635. |
| Q-03 | Answered | Storage uses the **plan that's current when the storage command runs** (it follows later plan changes). |
| Q-04 | Answered | **Closed, Deactivated and Unsubscribed** count as closed/deactivated. Transferred and Suspended are not in scope (existing behavior). |
| Q-05 | Answered | After a second closure and reactivation, counting **continues from the first count**: days already used are kept, and nothing counts while it's closed again. |
| Q-06 | Answered | After resubscribing, the Customer can cancel the pending Discard of **any item belonging to that store subscription**. Items with a pending Discard are **not counted** for storage. |
| Q-07 | Answered | **Yes:** the "avoid storage" system rule applies to these items, counting from the reactivation date. |
| Q-08 | Answered | **Yes:** storage counts when the subscription is reactivated while the account is Suspended. |
| Q-09 | Answered | Same rule for international and domestic stores; each store uses **its own storage settings**. |
| Q-10 | Answered | Items assigned before closing keep the current storage behavior, and these charges appear on **statements and current monthly usage** as usual. |

### New or changed acceptance criteria

| ID | Acceptance criterion | From |
|---|---|---|
| AC-G01 | Free storage day 1 for items assigned while closed is the reactivation date, by UTC calendar day. | Q-01 |
| AC-G02 | Reopening a Closed account from Manager follows the same rule: storage for items assigned while the account was closed starts from the reopen date, not the assignment date. | Q-02 |
| AC-G03 | Free storage days and the storage price come from the plan current when the storage job runs, including after a plan change made after reactivation. | Q-03 |
| AC-G04 | No storage is counted while the subscription is Closed, Deactivated or Unsubscribed. Transferred and Suspended subscriptions keep the existing behavior. | Q-04 |
| AC-G05 | After the first reactivation these items follow the existing storage behavior: a second closure/deactivation does **not** stop counting (the second closed period is counted), and a second reactivation gives no free-day reset. *(Corrected by the tester on 2026-11-18, replacing "no counting while closed again".)* | Q-05 |
| AC-G12 | Only items on the closed/deactivated store subscription stop accruing storage. Items on the account's other store subscriptions, whether Active or Suspended, keep accruing storage as normal. | Tester, 2026-11-18 |
| AC-G06 | After resubscribing, the Customer can cancel the pending Discard of any item of that subscription. Items with a pending Discard don't accrue storage; after a cancel, counting resumes without a free-day reset. | Q-06 |
| AC-G07 | The "avoid storage" system rule applies to these items, counting from the reactivation date. | Q-07 |
| AC-G08 | Storage counts from reactivation even when the overall account is Suspended. | Q-08 |
| AC-G09 | International and domestic stores follow the same rule, each with its own storage settings. | Q-09 |
| AC-G10 | Items assigned before closing/deactivation keep their current storage calculation after reactivation. | Q-10 |
| AC-G11 | Storage charges for these items appear on the statement and current monthly usage like any other storage charge. | Q-10 |

### Risks raised by the answers

- **AC-G02 vs bug PSM-12635:** PSM-12635 (To Do) shows the opposite behavior today. Expect these cases to fail unless the bug is fixed with this story; link any failure to PSM-12635 instead of filing a duplicate.
- **Tech doc PSM-12726 vs story (added 2026-11-22):** The tech doc (Done) has a "Case B" for an Active multi-address account. Items assigned to a deactivated subscription are counted for storage from `assigned_at` **while it is still deactivated**, priced with the plan from **before** deactivation, and a later resubscribe does not reset them. This contradicts AC-01/AC-02/AC-03 and the PO answers (AC-G01, AC-G03): no counting while deactivated, day 1 = reactivation date, and the plan that is current when the storage job runs. Decision (tester, 2026-11-22): the story and the PO answers stay the expected behavior. A failure that matches the tech doc is a defect, and its report should cite this conflict. The tech doc also flags a billing risk (step 9): storage transactions for a deactivated store on an active account may never be picked up by upcoming billing.
- **AC-G07 vs PSM-12734:** The 12734 comment says automations don't run retroactively on these items, but "avoid storage" should. Test it explicitly; it's a likely gap in the implementation.

## 5. Notes for test design (not PO questions)

- **Time travel:** Storage can only be tested by running **Developer Dashboard → Commands → Renew Storage** for an account with a future date, as PSM-12635 did. The dashboard login is in `.env`; it runs server commands, so each run needs the tester's go-ahead.
- **Verification source:** Storage charges are checked in the Mailbox (current monthly usage, statements) and in the database (storage rows, service 17). DB cases are off by default; ask the tester whether to add them in Phase 2.
- **Test data:** Needs accounts with a subscription that can be deactivated and reactivated on beta (Store 6), items assigned by an Operator while it's deactivated, and two plans with different free storage days.
