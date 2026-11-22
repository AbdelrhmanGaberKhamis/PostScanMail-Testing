# Gap Analysis: PSM-12707 – Operator - Closed Accounts Report and Discard — Handle Mail Assigned After Store Subscription Closing or Deactivation

| Item | Value |
|---|---|
| Sprint / Status | R94 S2 (active) / To Do |
| Parent feature | PSM-12752 "Assign Mail to Closed Accounts and Closed/Deactivated Store Subscriptions" (no description) |
| Readiness | **Not ready**: 6 High gaps, 6 of them need a PO answer before test design (Blocking questions Q1–Q6) |
| Summary | The story extends the Closed Accounts report and its Discard from **closed accounts** to **closed/deactivated store subscriptions of Active and Suspended accounts**. The most important open points: which subscription statuses and which date drive the report, what the row Discard recycles for an account that is still Active, and what the "action log" is. |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | Read: a general business rule, 5 business-rule table rows, 19 ACs in 5 groups, 4 affected areas |
| Comments / attachments / linked issues | None / none / none. The Figma, the Technical Document and the related stories are **not linked** |
| Technical Document PSM-12708 | Sub-task exists but is empty (To Do, no description) |
| Figma | No Figma link on the story or the parent. Checked the existing Closed Accounts frame 1965-1010 (from PSM-12437): last modified 2026-11-01, before this story was created (2026-11-09). It still says "Assign after closing" / "Total mail items" and has no account or subscription status. **There is no design for this story** |
| Sibling stories (parent PSM-12752) | R94 S1, Done: PSM-12419 (assign to Closed accounts), PSM-12428 (Mailbox handling + PO answers on the activity log and locking), PSM-12437 (New Items After Closing column + PO answers), PSM-12446 (fees), PSM-12619 (no notifications). R94 S2, To Do: PSM-12698 (assign to closed/deactivated/**unsubscribed** subscriptions), PSM-12716 (fees per account status), PSM-12725 (storage after reactivation), PSM-12734 (Mailbox display + restrictions), PSM-12743 (notifications) |
| Earlier QA work | PSM-12437 gap analysis + answers (Discard recycles **all** remaining items of the account at the store; the count is not clickable; the count restarts after re-closing; `closed_at` = `deactivated_at` for the four account-closure cases; Transferred/Unsubscribed subscriptions are not listed today); PSM-12437 bug list (D52 slow report, D50 search clear) |
| Knowledge base | `01_PSM_System_Overview.md`: B (lines 243–245: account statuses Inactive/Active/Suspended/Payment Issue/Closed; subscription statuses Active/Suspended/Transferred/Deactivated/Unsubscribed/Closed; mailbox numbers released when a subscription closes), C.4 (281–282: operator capabilities, own store only), C (291: Manager permissions), D.14 (538: remote login into a **customer mailbox**), D.16 (552: close individual store subscriptions, reopen), E.2/E.3 (603, 615–616: Discard; closing a mailbox cancels pending requests), K (776–777). All **Confirmed** |
| Live app | Not opened in this phase |

## 1) Acceptance criteria and business rules

| ID | Area | Requirement |
|---|---|---|
| BR-00 | Rule | A closed/deactivated store subscription is "Closed at that store" whether the account is Active, Suspended or Closed; items assigned after deactivation go to Reports → Closed Accounts |
| BR-01 | Rule | Reactivated, then closed/deactivated again → New Items After Closing resets to 0 and counts from the latest closing date |
| BR-02 | Rule | Reactivated while Discard is pending → keep the Discard request |
| BR-03 | Rule | Reactivated while Discard is in progress → continue the Discard |
| BR-04 | Rule | Reactivated after Discard Completed → do not restore the item |
| BR-05 | Rule | Deactivated again **by the customer** → keep automatic Discard requests for items present under the current deactivation process |
| AC-01 | Report | The report includes the store subscription while it is closed/deactivated, whatever the account status |
| AC-02 | Report | Items and counts are only for the applicable store |
| AC-03 | Report | New items are included in the Mail Items total |
| AC-04 | Count | New Items After Closing = applicable items currently on the subscription, assigned after its latest closing date |
| AC-05 | Count | The count updates on assign, Discard completion, return to mailroom, reassignment away |
| AC-06 | Count | 0 when nothing qualifies |
| AC-07 | Count | Not clickable, also when > 0 |
| AC-08 | Count | The operator can identify the items and reach Discard without clicking the count |
| AC-09 | Count | Repeated closing follows BR-01 without deleting items or changing statuses/pending requests |
| AC-10 | Sorting | Ascending low → high, descending high → low |
| AC-11 | Sorting | The default sort is kept, also when leaving and returning |
| AC-12 | Sorting | Search, pagination, selection and other columns' sorting still work |
| AC-13 | Discard | An operator "with Discard permission" can discard qualifying items for Active, Suspended and Closed accounts |
| AC-14 | Discard | Discard is limited to the applicable store |
| AC-15 | Discard | Current confirmation, processing, statuses and errors; no new disposal workflow |
| AC-16 | Discard | Completing Discard does not reactivate the subscription or change the account status |
| AC-17 | Discard | Reactivation and repeat deactivation follow BR-01…BR-05 |
| AC-18 | Locking | Item locking stops two operators from discarding the same item at the same time |
| AC-19 | Log | Discards by an operator, or an authorised Manager "using Operator functionality through Remote Login", are written to the **action log (not the activity log)** |

## 2) Gaps and ambiguities

| # | Priority | Type | Finding | Evidence | Suggested AC |
|---|---|---|---|---|---|
| G-01 | High | Missing AC | **Which subscription statuses put a row in the report.** The story says "closed/deactivated". PSM-12698 also lets operators assign mail to **Unsubscribed** subscriptions. Today the report lists only Closed subscriptions of Closed accounts: Transferred and Unsubscribed rows are not listed (checked on PSM-12437). If Unsubscribed stays out, mail assigned to it has no Discard path. Suspended (not closed) subscriptions, Transferred subscriptions and Closed & Deleted accounts are also not covered. | BR-00, AC-01; PSM-12698 table; PSM-12437 answers; KB line 244 | The report lists a store subscription when its status is <Closed / Deactivated / Unsubscribed> and the account is Active, Suspended, Payment Issue or Closed; Transferred and Suspended subscriptions and Closed & Deleted accounts are not listed |
| G-02 | High | Ambiguity | **Which date is the "closing/deactivation date".** For an Active or Suspended account, `account.closed_at` is empty, so the Closing Date column and the count must use the subscription's deactivation date. The PSM-12437 answer (`closed_at` = `deactivated_at`) covered only full account closures. New case: the subscription is deactivated first, the account is closed later. Is the Closing Date the deactivation date or the account closing date? Does closing the account reset the count (items assigned in between would drop out of the count while still not discarded)? | BR-01, AC-04; PSM-12437 developer comment; PSM-12734 "Close account" AC | The Closing Date column and the count use the affected subscription's latest closing/deactivation date; a later account closure does / does not change it |
| G-03 | High | Missing AC | **What the row Discard recycles for an account that is not Closed.** Today the row Discard recycles **all** remaining items of the account at the store (PSM-12437 answer). AC-13 says "submit a Discard for qualifying items". For an Active account this could hit: items from before deactivation that already have an automatic Discard request (BR-05, duplicate requests?); items the customer is still entitled to; items of a **new active subscription at the same store** if the customer resubscribed. | AC-08, AC-13, AC-15; BR-05; PSM-12437 Q2 answer | Discard on a row creates Discard requests only for <new items / all items> of that closed/deactivated subscription, skips items that already have a pending Discard, and never touches items of an active subscription |
| G-04 | High | Contradiction | **"Action log" vs "activity log".** AC-19 says Discards go to the "action log (Not the activity log)", but Affected Areas lists "Account activity log". "Action log" is not defined anywhere (KB has activity logs in Operator Reports and Manager, no "action log"). The PO answer on PSM-12428 says operator/manager discards **are** written to the activity log. | AC-19; Affected Areas; PSM-12428 comment; KB C.4, C (Manager) | Each Discard is recorded in <named log, screen, URL> with the item, the account, the user who did it (operator or "Manager via Remote Login") and the time (UTC) |
| G-05 | High | Missing AC | **Who can discard.** "Operator with Discard permission": Operator accounts have only the roles Admin and Operator; no per-action Discard permission was found. "Authorised Manager using Operator functionality through Remote Login": the KB documents remote login into a **customer mailbox** only; no Manager → Operator portal remote login is documented. | AC-13, AC-19; KB D.14 (line 538); earlier finding (PSM-12419: operators have only roles) | Operators with role <Admin / Operator / both> can discard; a Manager with permission <name> reaches the report through <exact path> |
| G-06 | High | Missing AC | **Fees and notifications for an operator Discard on an Active/Suspended account.** Discard is normally a customer operation with a completion confirmation, and plan limits/fees can apply. For Closed accounts nothing is charged or sent. For Active/Suspended accounts the story doesn't say whether the operator's Discard charges a discard fee, counts against the plan's discard limit, or sends a Discard Complete email/push. PSM-12743 suppresses only **assignment** notifications. | AC-13, AC-15; KB E.2 (603), E.3 (plan limits, line 619); PSM-12743 scope | An operator Closed-Account Discard of these items charges no fee, does not use the plan's allowance and sends <no / the current> customer notification, whatever the account status |
| G-07 | Medium | Ambiguity | **Which items count, especially Discard Pending.** AC-05 removes items "completed through Discard", so a pending/in-progress Discard probably stays in the count (PSM-12437: "discarded = not counted"; unclear if that means requested or completed). Also undefined: items transferred to another user of the same account, items deleted/trashed, items assigned at exactly the closing second. | AC-04, AC-05; PSM-12437 Q4 answer | Items with a pending or in-progress Discard are <still / no longer> counted; items transferred inside the account stay counted; an item assigned at the exact closing time is not counted |
| G-08 | Medium | Missing AC | **Row lifecycle when the subscription is reactivated or the customer resubscribes.** AC-01 says "while it is closed/deactivated", so the row should leave the report on reactivation. Undefined: whether reactivation keeps the same subscription record or creates a new one (PSM-12725 uses both "reactivated" and "resubscribed"); where the operator sees items with a kept pending Discard (BR-02) after the row is gone. | AC-01, AC-17; BR-02, BR-03; PSM-12725 | When the subscription is reactivated/resubscribed, the row is removed from the report; pending Discard requests stay in the Discard queue |
| G-09 | Medium | Missing AC | **Re-closing by the operator or the system.** BR-05 covers only a new deactivation **by the customer**. Not covered: re-closing by an operator, by a Manager, or by the automatic suspension/closure job; and what happens to items from the earlier closed period that were never discarded (they leave the count after the reset but stay in Mail Items). | BR-01, BR-05, AC-09; KB D.16 (closure by customer, operator, admin, daily job) | On any re-closure, the count restarts from the new date; items from the earlier closed period stay in Mail Items and <get / don't get> automatic Discard requests |
| G-10 | Medium | Missing AC | **The operator can't tell the row types apart.** The report has no account-status or subscription-status column. After this change it mixes closed accounts with Active/Suspended customers whose subscription is closed, and the Discard confirmation ("cannot be undone") has the same wording for both. PSM-12698 shows a "Closed" indicator for recipients; the report has nothing similar. No Figma for this story. | AC-01, AC-08; Figma 1965-1010 (outdated); PSM-12698 status indicator | The report shows the account status (Active / Suspended / Closed) and the subscription status for each row, as in <design> |
| G-11 | Medium | Ambiguity | **What "simultaneously discarding the same item" means (AC-18).** The report's Discard is a per-row (per-account) bulk action that creates requests. The 30-minute lock applies when a request is processed in the queue. Not defined: two operators pressing Discard on the same row, Discard Selected vs row Discard at the same time, an operator Discard while the customer's automatic Discard request already exists. Expected result for the second operator (error text, silent skip, no duplicate request) is missing. | AC-18; KB C.4 (30-minute locks); PSM-12428 PO answer ("cannot happen, item is locked") | When a second operator submits Discard for items that already have a Discard request or lock, no duplicate request is created and they see <message> |
| G-12 | Medium | Uncovered | **Search by a released mailbox number.** Mailbox numbers are released when a subscription closes (KB) and may be reused by another account at the same store. Searching the report by that number may return the closed row and the new holder; the operator could discard the wrong customer's items. | AC-12; KB line 245; PSM-12419 Q on released mailbox numbers | Search by mailbox number returns only rows whose closed/deactivated subscription held that number; each row shows enough to identify the customer |
| G-13 | Medium | Uncovered | **Account statuses not in the story.** The story lists Active, Suspended, Closed. The KB also has Payment Issue and Inactive accounts. A deactivated subscription on a Payment Issue account is not covered. | BR-00; KB lines 243, 774 | Payment Issue accounts behave like <Suspended / Active> |
| G-14 | Low | Uncovered | **Discard Selected with mixed rows**: Closed-account rows and Active-account rows together, rows with 0 new items, rows whose items all have pending Discards. Button counter and confirmation text not defined. | AC-12, AC-15 | — |
| G-15 | Low | Uncovered | **Mail Items total for Active accounts** counts only this subscription's items, or all the account's items at this store (e.g. a second subscription at the same store after resubscribing)? | AC-02, AC-03 | Mail Items counts only the items of this closed/deactivated subscription |
| G-16 | Low | Uncovered | Sorting tie-break and sort + search + pagination: PSM-12437 answered "same as other columns"; still applies, now with more rows. Mobile/responsive layout of any new column (G-10). | AC-10–AC-12; PSM-12437 Q7 | — |

## 3) Missing negative paths

| # | Priority | Negative path not covered by the story | Expected (to confirm) |
|---|---|---|---|
| N-01 | High | Discard API called for an account/subscription that is **Active** (not closed), or for item IDs that don't belong to the closed subscription | Rejected (4xx) with no Discard request created |
| N-02 | High | Operator of **another store** calls the report or Discard API with this account/subscription ID (multi-store account deactivated at store A, active at store B) | 403/404; no row in store B's report; no store-A item discarded |
| N-03 | High | Row Discard on an Active account must not touch items of the account's **active** subscriptions (other stores, or a new subscription at the same store) | Those items keep their status and requests |
| N-04 | High | Discard for items that already have an **automatic customer Discard request** (BR-05) or a pending operator request | No duplicate request; clear message or silent skip |
| N-05 | Medium | Two operators (or two tabs) submit Discard on the same row / same items; double-click on Confirm | One set of requests only; the second gets <message> |
| N-06 | Medium | Subscription reactivated **while the Discard confirmation dialog is open**, then the operator confirms | Defined result (blocked with message, or request kept per BR-02) |
| N-07 | Medium | Item returned to mailroom or reassigned away **after** the report was loaded, then the operator discards the row | That item is not discarded; count corrected on refresh |
| N-08 | Medium | A Customer or Mailbox-user token, no token, or an expired token on the report/Discard API; operator session expires on the report page | 403 / 401 and redirect to login |
| N-09 | Medium | An operator without the (still undefined) Discard permission, and a Manager without the needed permission via Remote Login | Discard button hidden/disabled; API 403 |
| N-10 | Medium | Invalid sort/filter parameters on the accounts API (e.g. unknown subscription status, invalid `sort_by`) | 422 validation error |
| N-11 | Medium | Account becomes **Closed & Deleted** while its row is listed or after items were assigned | Row removed (as in PSM-12698: not available) |
| N-12 | Low | Discard fails part-way (some items locked or in another operation) | Current partial-failure message; no subscription or account status change |
| N-13 | Low | Search with a mailbox number that was released and reused (G-12); search with special characters / empty after clear (live D50) | Only the closed subscription's row; existing search behaviour |

## 4) Potential risks

| # | Priority | Risk | Mitigation |
|---|---|---|---|
| R-01 | High | **Discarding mail of a paying customer.** Rows for Active accounts and an unchanged "recycle all remaining items" Discard can destroy items the customer still expects, or items of an active subscription at the same store. Not reversible after Discard Completed (BR-04). | Answer Q3; test Discard on an Active account with old items, new items, items with automatic Discards, and a second active subscription; check by API/DB which items got requests |
| R-02 | High | **Date logic drift** between the report (Closing Date), the count, fees (PSM-12716) and storage (PSM-12725) when the subscription is deactivated before the account is closed. Different stories may pick different dates. | Answer Q2 once for the whole feature; seed items before/after each date; compare UI, API and DB (read-only) |
| R-03 | Medium | **Report query and performance.** The report's accounts query must change from "Closed accounts" to "closed subscriptions of any account". The query is shared with other account lists, and the report is already slow (D52: up to 14 s, 96–131 s under load). | Regression-check the Customers list; time the report on store 101 before/after |
| R-04 | Medium | **Cross-story dependency.** Data comes from PSM-12698 (assignment), behaviour depends on PSM-12734/12725/12716/12743, all To Do in R94 S2 and none linked to this story. A late change in one breaks this story's test data. | Link the stories in Jira (after approval); prepare data through PSM-12698 once it is ready |
| R-05 | Medium | **No design and no tech doc.** Figma predates the story; PSM-12708 is empty. UI checks (status indicator, labels) have no baseline. | Ask for a design or confirm "no UI change except data" (Q10) |
| R-06 | Low | **Logging gap.** If "action log" is a new log, its absence would hide who destroyed mail of an active customer (support disputes). | Answer Q4; include log checks in every Discard case |

## 5) Affected areas

| Area | App | Impact | Regression focus |
|---|---|---|---|
| Reports → Closed Accounts grid (desktop + mobile) | Operator | Rows for Active/Suspended accounts; Closing Date source; New Items After Closing count | Existing Closed-account rows unchanged, columns, 0 grey, not clickable, help icon |
| Closed Accounts search / sort / pagination / selection | Operator | More rows, new data source | Default Closing Date ▼, sort on every column, search by mailbox or name (D50), Discard Selected counter |
| Row Discard and Discard Selected (recycle requests) | Operator + API | Scope for non-closed accounts, duplicates with automatic Discards | Confirmation dialog, requests in the Discard queue, store scoping, error handling |
| Discard request queue, lock/unlock, complete, undo | Operator | Requests created from the report | 30-minute lock, completion, undo of a completed Discard on a reactivated subscription |
| Store subscription deactivation (customer) and closure (operator, Manager, daily job) | Mailbox, Operator, Manager, API | Sets the date; automatic Discards (BR-05) | Customer deactivation, operator close, Manager close, automatic closure |
| Subscription reactivation / resubscription, Reopen customer | Mailbox, Operator, Manager | Row removal, BR-01…BR-04 | Pending/in-progress/completed Discard after reactivation |
| Mail assignment to closed/deactivated/unsubscribed subscriptions (PSM-12698) | Operator | Source of new items | Upload By Customer, Assign Pending/Flagged, Returned Mail reassignment |
| Return to mailroom / reassignment away | Operator, Manager | Count decreases | Count and Mail Items after each |
| Customer Mailbox view of these items (PSM-12734) | Mailbox | Item statuses after operator Discard | Discard Pending/Completed shown to the customer, no operations allowed |
| Fees and notifications (PSM-12716, PSM-12743) | Billing, Notifications | Possible discard fee / Discard Complete notification | No unexpected charge or email on Active accounts |
| Activity log / "action log" | Operator Reports, Manager | Discard records | Entry per Discard, actor shown as operator or Manager via Remote Login |
| Accounts list API (shared query) | API | New filters/statuses | Operator Customers list, Manager lists; 401/403/422 |

## 6) Questions for the PO

| # | Question | Type | Closes |
|---|---|---|---|
| Q1 | Which store-subscription statuses add a row to Reports → Closed Accounts: Closed and Deactivated only, or also **Unsubscribed** (PSM-12698 allows assigning mail to Unsubscribed)? Are Transferred and Suspended subscriptions and Closed & Deleted accounts excluded? | **Blocking** | G-01, N-11 |
| Q2 | For an account whose subscription was deactivated first and the account closed later, which date is shown in Closing Date and used to count New Items After Closing: the deactivation date or the account closing date? Does the later account closure reset the count? | **Blocking** | G-02, R-02 |
| Q3 | For an Active or Suspended account, what does the row Discard (and Discard Selected) recycle: only the new items, or all remaining items of that closed subscription (today: all items of the account at the store)? Should items that already have an automatic customer Discard request be skipped, and items of an active subscription at the same store be untouched? | **Blocking** | G-03, N-03, N-04, R-01 |
| Q4 | What is the "action log" in AC-19, where is it (screen/URL), and what does an entry show? Affected Areas says "Account activity log" and the PSM-12428 answer said operator/manager discards go to the activity log: which one is correct? | **Blocking** | G-04, R-06 |
| Q5 | Which operator roles may discard (Admin, Operator, both)? Through which exact path does an "authorised Manager" use Operator functionality (the documented Remote Login goes into a customer mailbox), and which Manager permission is required? | **Blocking** | G-05, N-09 |
| Q6 | When an operator discards these items for an **Active or Suspended** account, is any discard fee charged or plan allowance used, and is a Discard Complete email/push sent to the customer? | **Blocking** | G-06 |
| Q7 | Are items with a pending or in-progress Discard still counted in New Items After Closing until completion? Do items transferred to another user of the same account stay counted? | Non-blocking | G-07 |
| Q8 | When the subscription is reactivated or the customer resubscribes to the same address, does the row leave the report at once, and is it the same subscription record or a new one? | Non-blocking | G-08 |
| Q9 | When the subscription is closed again by an operator, a Manager or the automatic closure job (not the customer), does the count restart and do the earlier undiscarded items get automatic Discard requests (BR-05 covers only the customer)? | Non-blocking | G-09 |
| Q10 | Should the report show the account status and subscription status per row so operators can tell an Active customer from a closed account? Is there a design (Figma 1965-1010 predates this story)? | Non-blocking | G-10, R-05 |
| Q11 | AC-18: what should a second operator see when Discard is submitted for items that already have a Discard request or lock (error text, silent skip)? | Non-blocking | G-11, N-05 |
| Q12 | Payment Issue accounts with a deactivated subscription: same as Suspended or Active? | Non-blocking | G-13 |
| Q13 | Searching by a released and reused mailbox number: should only the closed subscription's row match? | Non-blocking | G-12, N-13 |

## 7) Answers (tester, 2026-11-12)

| # | Answer | Effect on test design |
|---|---|---|
| Q1 | Rows are listed for **Closed, Deactivated and Unsubscribed** store subscriptions (same set as PSM-12698). Transferred and Suspended subscriptions and Closed & Deleted accounts are not listed | Positive cases for each of the 3 statuses × account Active / Suspended / Closed; negative cases for Transferred, Suspended subscription, Closed & Deleted |
| Q2 | **Open: ask the PO** (subscription deactivated first, account closed later: which date drives Closing Date and the count; does the account closure reset it) | Until answered, a mismatch in this scenario is a question for the PO, not a defect |
| Q3 | Row Discard / Discard Selected recycles **all remaining items of that closed/deactivated subscription**; items that already have a Discard request are skipped; items of active subscriptions are never touched | Discard on Active/Suspended accounts with old + new items → all of that subscription's items get one Discard request; no duplicates; active-subscription items unchanged; Total and New both 0 after completion |
| Q4 | Discards are recorded in the existing **activity log** (AC-19 "action log" wording is wrong), actor = operator or Manager via Remote Login | Check an activity-log entry for every Discard (item, account, actor, UTC time) |
| Q5 | **Admin and Operator roles** can discard; an authorised **Manager through Remote Login** can too | Discard cases for both operator roles and for a Manager remote session; negative only for non-operator tokens (customer, none, expired) |
| Q6 | **No fee** and no plan allowance used. Notifications: keep the **current** behavior (whatever Discard sends today). KB: E.1 step 9 says a completion email or notification is sent when an item reaches a final state (Confirmed), but no specific Discard/Recycle Complete email is named, so the current behavior must be checked on beta (developer dashboard Logs → Email / Queued Events) | No-fee check on Active/Suspended accounts (statement/fees unchanged); notification = same as a normal Discard today |
| Q7 | Items assigned after the closing/deactivating/unsubscribing date are **counted until their Discard is completed** (Pending / In progress still counted) | Count stays during Pending and In progress, drops by 1 at completion |
| Q8 | The row must **not appear for any Active or Suspended subscription**: once the subscription is reactivated/resubscribed, the row leaves the report even if Discards are still pending | Reactivation case: row gone on next load; pending Discard stays in the Discard queue (BR-02) |
| Q9 | The count **restarts on every re-closure**, whoever closes it (~6 closure cases: customer unsubscribe, customer close, operator, Manager, automatic closure after the subscription stays suspended for the configured months, …). **No** automatic Discard requests when an operator, a Manager or the automatic job closes it; **automatic Discard requests only when the customer unsubscribes or closes**. Pending Discard requests are **not cancelled** by a closure. (Tester: this is already in the story.) Note: KB E.3 says closing an account or mailbox cancels pending requests (Confirmed); for Discard requests the story and this answer win | Re-closure cases per closure path: count back to 0; automatic Discards only for the customer paths; existing pending Discards survive the closure |
| Q10 | **No UI change**: same columns as today, only the data changes | UI/Figma cases limited to the existing frame 1965-1010 (labels per the PSM-12437 answers); no status-indicator case |
| Q11 | **Same as current** behavior for a second Discard on items already requested or locked; check the current behavior | Record the current behavior on beta as the baseline, then expect the same after the story (no duplicate requests) |
| Q13 | Released and reused mailbox number: if the other customer's subscription is **Active**, only the closed subscription's row matches; if **both** subscriptions are closed, **both** rows are shown | Search cases: closed + active holder → 1 row; closed + closed → 2 rows |
| Q2 (answered 2026-11-12) | The Closing Date and the count use the **first** date the subscription was unsubscribed / deactivated / closed. A later account closure does **not** change the date or reset the count (a reset happens only after a reactivation followed by a new closure, Q9) | Case: deactivate subscription → assign items → close account → Closing Date stays the deactivation date, items assigned in between stay counted |
| Q12 | **Payment Issue** accounts behave like **Suspended**: row listed, items counted, Discard allowed, no fee | Add Payment Issue to the account-status matrix |

**Readiness after answers:** Ready for test design. Only the "current behavior" baselines for Q6 (notifications) and Q11 (second Discard / lock) remain, checked on beta on 2026-11-12 (section 8).

## 8) Current behavior baseline on beta (2026-11-12, for Q6 and Q11)

Test: Closed account 205815 (Micheal Taylor, mailbox 21797, store 101, 1 item, barcode 694328 / item 3457983), Discard from the Closed Accounts report API as anaheim-admin@ (operator 188) in two sessions.

| Check | Result today | Effect on test design |
|---|---|---|
| Row Discard (POST /operations/actions/recycle-account-items) | 200 `{"status":1,"data":true}` in 5.7 s. Mail operation 20814577 was created **and completed at once**: status 12 "Recycle Complete", completed_by 188, item is_trashed = 1 and is_deleted = 1. No pending request, no queue, no lock step | Report Discards never sit in Discard Pending / In Progress. BR-02, BR-03 and Q7 (counted until completed) apply to **customer automatic Discard requests** (BR-05), not to report Discards. A report Discard is immediate and irreversible (raises R-01) |
| Second Discard on the same row from another session (Q11) | 403 `code 257 "Recycle not allowed for account"`, nothing created | Expected result for TC-47 / TC-61 after the story: same 403, no duplicate |
| Lock / complete on that operation from two sessions | Lock returns 200 with empty data, complete-recycle returns 404 code 79 "Mail operation not found" (already completed) | AC-18 locking can only be tested on customer Discard requests in the Discard queue |
| Email (Q6) | One email: "New Operation(s) Requested!" to the store address mayar+1@softxpertdev.com (store 6 / service site 101). **No customer email**. Note: this customer's email has no domain ("michealtaylor"), so recheck with a valid-email account during execution | TC-36: only the store email, no customer email |
| Push (Q6) | No PushNotificationEvent at 13:28 UTC; events fired: NotificationEvent (action 40, operation "Discard"), NotifyOperatorsWithPendingOperationEvent, ActionEvent ×2, UpdateAccountStatisticsEvent, consent-form/risk recalculation for user 181596 | TC-36: no push to the customer |
| Log (Q4) | The backend writes an **ActionEvent** ("action log": actionIds 40 and 41, `mail_operations_ids` [20814577], logged-in actor operator 188, causer `OperationController@recycleClosedAccountsItems`). Operator Reports → Activity Log API (`operators/{id}/activity-logs`) was not readable by API (405) | The story's "action log" probably means this ActionEvent log; the activity-log check stays in TC-49/TC-50 and is verified in the UI during execution |

## 9) Story updated in Jira (2026-11-11 17:25, seen 2026-11-12)

New summary: "Operator - Closed Accounts Report and Discard for Preserved and Newly Assigned Mail".

| # | Change | Effect |
|---|---|---|
| U-1 | New scope: **preserved mail**. When a Manager/Operator closes an account or deactivates a subscription, the items present are kept (no automatic Discard). Mail Items = preserved + newly assigned; New Items After Closing = newly assigned only | New cases: preserved items after an operator/Manager closure (first closure, not only re-closure) |
| U-2 | Table: customer deactivation → automatic Discard requests (current process); Manager/Operator closure → statuses preserved, no Discard requests | Matches Q9 answer |
| U-3 | New AC: **an account-closure request does not add an active account to the report before the closure succeeds** | New negative case |
| U-4 | New AC: preserved items and counts appear in **Web Operator and Mobile Operator** | "Mobile Operator" is not in the KB (no native Operator app documented): question Q-M |
| U-5 | Discard now says **"setting their status directly to Discard Completed without submitting Discard requests"** | Matches the beta baseline (section 8) |
| U-6 | "Operator with Discard permission" removed; "no separate disposal workflow" removed | Q5 answer stays valid |
| U-7 | AC-19 still says "action log (Not the activity log)"; Affected Areas now says "**Account action log**" (was "Account activity log") | The story now clearly wants the action log; conflicts with the Q4 answer (activity log) and the "both logs" choice: question Q-L |
| U-8 | PSM-12698 (needed to assign mail to unsubscribed subscriptions of Active/Suspended accounts) is now **Blocked** in Jira | Test data for "new items" cannot be prepared yet |
