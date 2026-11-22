# Gap Analysis: PSM-12734 – Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations

| Item | Value |
|---|---|
| Sprint / Status | R94 S2 / To Do |
| Readiness | **Not ready**: the list of blocked operations, which items are "covered", and the "address identifier" are not defined (Q1–Q5 are Blocking) |
| Developer | Not assigned yet (sub-tasks PSM-12735 Technical Document … PSM-12742 are unassigned; the Technical Document is empty) |
| Epic | PSM-12752 "Assign Mail to Closed Accounts and Closed/Deactivated Store Subscriptions" (no description) |
| Related stories (not linked in Jira) | PSM-12698 Operator assignment to deactivated subscriptions (creates this story's items, To Do), PSM-12707 Closed Accounts report + Discard, PSM-12716 received-mail fees, PSM-12725 storage after reactivation, PSM-12743 notification suppression, PSM-12428 Mailbox closed-account items (Done, the pattern this story extends) |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | Read: business rule + role table + 16 ACs in 9 groups |
| Comments | 2, both by the PO (Amr Ibrahim): 59978 "To be confirmed: Move to folder, Add to favorites, Return to mailroom, Transfer"; 59980 "No". It is not clear what "No" answers (see G-01) |
| Attachments / Figma | **None.** No attachment, no Figma link in the story, epic or siblings. The "Action Not Allowed" / "Please Confirm" dialogs could not be compared with a design |
| Linked issues / remote links | None |
| Sibling stories | PSM-12698, 12707, 12716, 12725, 12743, 12428 (+ PO answers 59707) read for consistency |
| Knowledge base | `01_PSM_System_Overview.md`: B data model (244–245 store subscription statuses, mailbox number released on closure), D.5/D.6 operations + automation rules (454, 482), D.13 Form 1583 / IDV (529–531, 758–761), D.16 closure (550–556), E.3 operation rules (612–624), K business rules (774–790), I.1 scheduler (795: rules run daily 04:00). All **Confirmed** |
| Live app | Not opened for this phase |

## 1) Acceptance criteria summary

| ID | Area | Acceptance criterion |
|---|---|---|
| AC-01 | Inbox | Items assigned after the subscription was closed/deactivated appear in the Customer inbox |
| AC-02 | Inbox | Each item shows its current status and the last address identifier configured before closing/deactivation |
| AC-03 | Roles | Viewing and permitted operations follow the role table (Customer, Manager via Remote Login, Operator) |
| AC-04 | Automation | Automations and Auto Scan do not run on these items while the account is closed or the subscription is deactivated |
| AC-05 | Single item | A blocked operation on one item shows "Action Not Allowed – This mail item cannot be processed because it belongs to a closed or deactivated store subscription." |
| AC-06 | Bulk | Mixed selection shows "Please Confirm – {n} of the selected mail items cannot be processed…" |
| AC-07 | Bulk | All-restricted selection shows "Action Not Allowed – {n} of the selected mail items cannot be processed…" |
| AC-08 | Bulk | Confirming a mixed selection processes only the eligible items |
| AC-09 | Bulk | Existing exclusion reasons for other items stay displayed next to the new reason |
| AC-10 | Bulk | Nothing is processed when all selected items are restricted |
| AC-11 | Presentation | Single and bulk validation use the current message structure and controls of the requested operation |
| AC-12 | Reactivation | Reactivating the subscription returns the items to the operations allowed by account status, item status, permissions and pending requests |
| AC-13 | Other subscriptions | Items of other store subscriptions keep their own eligibility |
| AC-14 | Filter | Filter by address still works, including the deactivated address |
| AC-15 | 1583 / IDV | Assignment to a deactivated subscription does not trigger 1583/IDV, banners or tab changes, and the address is not eligible in the 1583 wizard |
| AC-16 | Close account | Closing the account does not submit Discard requests for these items; active-subscription items keep the current behavior |

## 2) Gaps, ambiguities and missing negative paths

| # | Priority | Type | Finding | Evidence | Suggested AC |
|---|---|---|---|---|---|
| G-01 | High | Missing AC | "No mail operations" is not defined as a list. The Mailbox offers open & scan, rescan, forward, pickup, discard, shred, return to sender, transfer to another user, consolidate / mark for consolidation, email as PDF, download, AI summary, cancel a pending request, plus non-request actions (move to folder, mark read/unread, favorites, trash/delete). Comment 59978 lists four actions as "to be confirmed" and 59980 replies only "No", which can mean "not allowed" or "not confirmed yet". Viewing an item also sends a "read" request, which already failed once for closed accounts (PSM-12618). | Role table; comments 59978/59980; KB D.6 (482), C.3 (354); PSM-12618 | For an item of a closed/deactivated subscription the Customer can <view, open details, mark read, …> and every other action (<list>) shows "Action Not Allowed" |
| G-02 | High | Ambiguity | Which items are "covered" is unclear. The business rule says items assigned **after** closing/deactivation. The inbox will also contain items that were present **before** deactivation (which already got automatic Discard requests, PSM-12707/12725). Undefined: is the restriction based on the item's assigned date or on the subscription's status? Are Unsubscribed, Suspended and Transferred subscriptions included (PSM-12698 includes Unsubscribed; the story names only closed/deactivated)? | Business rule; AC-01; PSM-12698 table; KB 244, 776 | The restriction applies to every item whose store subscription status is <Closed / Deactivated / Unsubscribed>, whatever its assigned date |
| G-03 | High | Missing AC | "Last address identifier configured by the Customer" is undefined: mailbox number, Suite/PMB line, full street address, store name or custom address name? KB says the mailbox number can be **released** when a subscription closes and reused, so the item could show a number that now belongs to another customer. Where it is shown (list row, item details, filter dropdown, mobile) is not stated. | AC-02; PSM-12698 (same wording); KB 245 | Each item shows <field> exactly as it was before closing, in <list row and details>, even if the mailbox number was later released |
| G-04 | High | Contradiction | The business rule covers accounts that are **Active, Suspended or Closed**, but AC-04 says automations stop "while the account is closed **or** the subscription is deactivated". Also missing: precedence of messages when another restriction applies too. A Suspended account already blocks most requests (KB E.3), and PSM-12428 has its own Closed-account restrictions. Which message (suspension, closed account or subscription) does the Customer see, and in which order are reasons listed in the bulk dialog? | AC-04, AC-05, AC-09; KB 615; PSM-12428 | When an item is restricted for several reasons, <the subscription reason / all reasons> is shown, in the order <…> |
| G-05 | High | Missing AC | Automation scope is undefined: system rules (auto-scan, auto-discard, auto-shred, avoid storage, AI summary) vs user rules (move, mark, transfer, scan, discard, shred); immediate rules at assignment vs the daily 04:00 rules job; and the **Account API keys** (customer automation: open/scan, discard, rescan, shred), which are not mentioned. After reactivation: do rules run on the backlog (possibly many auto-scans charged at once) or only on new mail? | AC-04; KB D.6 (482), I.1 (795), 418 | No rule, system rule or API-key request creates an operation on a covered item; after reactivation rules apply <only to new items / to all items at the next run> |
| G-06 | High | Missing negative | Server-side enforcement is not required anywhere. Every blocked operation must also be rejected by the API (direct call with an item ID, Account API key, mobile app, a second tab opened before the deactivation). Expected status code and error body are not defined. | AC-05–AC-10 (UI only); always-test-API rule | The API rejects a blocked operation on a covered item with <422/403> and the "Action Not Allowed" text, for web, mobile and API-key clients |
| G-07 | Medium | Ambiguity | Role table gaps: (a) an **Operator** can also remote-login into a customer mailbox (KB C.4) and isn't in the table; (b) PSM-12698 lets a **Manager via Remote Login** assign mail on the Operator side, while this table says "No mail operations" for the Manager in the mailbox; (c) Operator-side operations (scan queue, ship, return to sender) are not listed as blocked though the Operator row allows only assign/reassign/Discard; (d) sub-users and account admins. | Role table; PSM-12698; KB 281, 538 | Operator and Manager remote-logged into the mailbox can view only; on the Operator app only assignment, reassignment and Closed Account Discard are allowed |
| G-08 | Medium | Missing AC | Presentation before the attempt: are operation buttons enabled (and then the message shows), disabled with a tooltip, or hidden? Is there any badge or label telling the customer the item belongs to a closed subscription? Without Figma, the dialog buttons (OK / Cancel / Confirm) are only described as "current controls". | AC-05, AC-11; no Figma | Operation buttons stay enabled; clicking shows the dialog with <buttons>; the item shows <indicator> |
| G-09 | Medium | Uncovered | Bulk edge cases: select-all across pages; items from two different closed subscriptions; wizard operations (forward, consolidate, pickup): is validation shown before or after the wizard? Restricted count wording when n = 1 ("1 of the selected mail items"); a combined count when another reason also excludes the same item (counted once or twice?). | AC-06–AC-10 | Validation runs when the operation is chosen, before any wizard step; an item excluded for several reasons is counted once |
| G-10 | Medium | Ambiguity | "Reactivating the affected subscription": by whom (customer resubscribe, Operator reopen, Manager), and does resubscribing to the same address reuse the same subscription or create a new one (items linked to the old subscription ID)? Does the inbox update in real time or after reload? | AC-12; PSM-12725 (resubscribe); KB 788 (real-time events) | After <customer resubscribe / Operator / Manager reactivation>, the items become eligible <live / after reload> |
| G-11 | Medium | Uncovered | Close account (AC-16): what then happens to the covered items (stay for Operator Discard via the Closed Accounts report, PSM-12707)? Do they block closure through the closure guard ("cannot close while operations are in progress")? Are the earlier automatic Discard requests (items present at deactivation) cancelled by the closure, as closing normally cancels pending requests? | AC-16; KB 617, 783, D.16 | Closing the account leaves covered items without a request, does not block closure, and keeps <existing deactivation Discard requests> |
| G-12 | Medium | Uncovered | Form 1583 / IDV: what happens **after reactivation** (requirement appears normally?); do packages on a deactivated subscription count toward the IDV **risk threshold** (packages within 30 days)? International store (IDV) vs US store (1583). "Doesn't make 1583/IDV appear or hide" needs a measurable expected result: the banners and tabs stay exactly as they were before the assignment. | AC-15; KB 749, 758 | Assignment leaves 1583/IDV tabs, banners and the wizard address list unchanged; after reactivation the normal requirement applies |
| G-13 | Medium | Uncovered | Filter by address: how the deactivated address appears in the dropdown (label, a "Closed" indicator as in PSM-12698, sort position), and two closed subscriptions with the same identifier. Search, folders and counters (unread/new badges, monthly usage page) are not mentioned. | AC-14; PSM-12698 status indicator | — |
| G-14 | Low | Uncovered | Mobile app: PSM-12698 lists Mobile as affected; this story lists only Customer Web. | Affected Areas; PSM-12698 | — |
| G-15 | Low | Uncovered | Concurrency: inbox open while the subscription is deactivated/reactivated, or an item selected in one tab and the operation sent from another after deactivation. | KB 788 | — |
| G-16 | Low | Testability | AC text typos ("accoun", "subscribtion") and "where account access permits" (Customer row) is undefined for a Closed account: can the customer of a Closed account log in and see the inbox at all? | Role table; AC-04 | — |

## 3) Potential risks

| # | Priority | Risk | Mitigation |
|---|---|---|---|
| R-01 | High | Restrictions only in the UI: API, mobile and Account API-key calls could still scan/ship/discard items of a closed subscription (cost, compliance). | Clarify G-06; test every blocked operation through the API with a covered item ID |
| R-02 | High | Wrong restriction key (assigned date vs subscription status vs account status) blocks items of active subscriptions on a multi-address account, or allows covered items. | Test data: one account with an active and a deactivated store subscription, items before/after deactivation |
| R-03 | Medium | Automation backlog: rules (daily 04:00 job) process covered items, or all of them at once after reactivation, creating unexpected requests and fees. | Clarify G-05; check the queue the day after assignment and after reactivation |
| R-04 | Medium | A released mailbox number shown on covered items may belong to another customer; the filter by address may mix customers. | Clarify G-03; test with a released/reused number |
| R-05 | Medium | The shared bulk-validation dialog and the close-account flow are changed: existing reasons, messages and the current close behavior can regress. | Regression of existing bulk reasons (verification, item state) and close account with only active items |
| R-06 | Medium | 1583/IDV visibility uses real-time events and per-recipient-per-store status; changes can hide or show tabs and banners wrongly for active subscriptions. | Regression on an account with an active US store and Blank 1583 |
| R-07 | Low | Dependency: items can only be created through PSM-12698 (To Do); the Technical Document is empty; the stories aren't linked. Beta DB is read-only, so no seeding. | Execute after PSM-12698 is deployed on beta; link the epic stories in Jira (after approval) |
| R-08 | Low | Precedent bug PSM-12618 (a "read" request error when viewing new items of a closed account) may repeat for deactivated subscriptions. | Include "open item details" in the smoke set |

## 4) Affected areas

| Area | App | Impact | Regression focus |
|---|---|---|---|
| Inbox list, item details, folders, search | Mailbox web (+ mobile?) | Shows covered items, status, address identifier | Folders, unread counters, search, read/unread |
| Operation controls (single + bulk) | Mailbox | New "Action Not Allowed" / "Please Confirm" reason | Every existing bulk reason; scan, forward, pickup, discard, shred, return, transfer, consolidate, email PDF, download, AI summary |
| Mail operation API + Account API keys | API | Server-side rejection | 401/403/422, active subscription items still accepted |
| Automation rules (user + system), Auto Scan, daily 04:00 job | API / scheduler | Rules skip covered items | Rules on active subscriptions still run |
| Filter by address | Mailbox | Deactivated address listed | Active addresses, multi-store accounts |
| Form 1583 / IDV tabs, banners, wizard | Mailbox | No trigger from covered items | Real-time tab events, wizard address list |
| Close account | Mailbox / Operator / Manager | No Discard requests for covered items | Close with active items only; closure guards |
| Store subscription deactivation / reactivation / resubscribe | Mailbox / Operator / Manager | Items become eligible again | Automatic Discard on deactivation (PSM-12725/12707) |
| Manager Remote Login into mailbox (HIPAA) | Manager → Mailbox | View only | HIPAA restrictions, permissions |
| Operator assignment (PSM-12698), Closed Accounts report (PSM-12707), fees (PSM-12716), storage (PSM-12725), notifications (PSM-12743) | Operator / Billing | Same items | Cross-story consistency |

## 5) Questions for the PO

| # | Question | Type | Closes |
|---|---|---|---|
| Q1 | Please list exactly which actions the Customer can still do on a covered item (view, open details, mark read/unread, move to folder, favorites, trash, download, email as PDF, AI summary, cancel a pending request) and which show "Action Not Allowed". What did "No" in comment 59980 answer for Move to folder, Add to favorites, Return to mailroom and Transfer? | **Blocking** | G-01, R-08 |
| Q2 | Is the restriction based on the item being assigned after the closing/deactivation date, or on the subscription's current status (so items present before deactivation are restricted too)? Which subscription statuses count: Closed, Deactivated, Unsubscribed, Suspended, Transferred? | **Blocking** | G-02, R-02 |
| Q3 | What exactly is the "last address identifier" (mailbox number, Suite/PMB line, full address, address name) and where is it shown? What is shown if the mailbox number was released and reused? | **Blocking** | G-03, R-04 |
| Q4 | AC-04 says "account is closed or subscription is deactivated" while the rule covers Active and Suspended accounts too: do automations stop for all of them? When an item is restricted for several reasons (Suspended/Closed account + closed subscription), which message is shown and in which order are reasons listed? | **Blocking** | G-04 |
| Q5 | Which automations are covered (user rules, system rules auto-scan/discard/shred/avoid storage, AI summary, Account API keys)? After reactivation, do rules run on the items that arrived while closed, or only on new mail? | **Blocking** | G-05, R-03 |
| Q6 | Should the API reject blocked operations on covered items (web, mobile, API key), and with which status code and message? | Non-blocking | G-06, R-01 |
| Q7 | Role table: what can an Operator remote-logged into the mailbox do? Which Operator-side operations are blocked? Are sub-users and the mobile app in scope? | Non-blocking | G-07, G-14 |
| Q8 | Are the operation buttons enabled (then the message shows), disabled or hidden for covered items? Is there a visual indicator on the item? Is there a Figma frame for the two dialogs? | Non-blocking | G-08 |
| Q9 | In a bulk action: is validation shown before a wizard (forward, consolidate, pickup) starts? Is an item excluded for two reasons counted once? Does select-all across pages count all pages? | Non-blocking | G-09 |
| Q10 | Which actions count as "reactivation" (customer resubscribe, Operator/Manager reactivation), and does the inbox update without reload? | Non-blocking | G-10 |
| Q11 | After closing the account, what happens to covered items, and do they or the earlier automatic Discard requests affect the closure guard / get cancelled? | Non-blocking | G-11 |
| Q12 | After reactivation, does the normal 1583/IDV requirement apply? Do packages on a closed subscription count toward the IDV risk threshold? How is the deactivated address labelled in the filter dropdown? | Non-blocking | G-12, G-13 |

## 6) Answers (tester, 2026-11-11)

| # | Answer | Effect on test design |
|---|---|---|
| Q1 | **View only.** The Customer can see the item in the list and open its details (mark read). Everything else is blocked with "Action Not Allowed": move to folder, favorites, trash, transfer, return, and every request (scan, forward, pickup, discard, shred, consolidate, email PDF, download, AI summary). Confirms PO comment 59980 "No" = not allowed. | Closes G-01. One negative case per blocked action (single + bulk); a positive case for viewing/opening details (PSM-12618 precedent) |
| Q2 | **All items of the subscription.** Every item whose store subscription is Closed / Deactivated / Unsubscribed is restricted, whatever its assigned date. | Closes G-02. Test items assigned before and after deactivation, and Unsubscribed subscriptions |
| Q3 | The identifier is the **coloured address shown beside the mail item: city, state, postal code** of the closed/deactivated store address, as it was before closing. | Closes G-03. Check the list row (and details) shows the old address's city, state and postal code |
| Q4 | Automations are evaluated **per store address**: they must not run on items of a closed / deactivated / unsubscribed address, whatever the account status, and keep running for the account's other (active) stores. Example: "Scan all incoming mail automatically" is ON; an item assigned to the closed address is not scanned, while items at other active stores are scanned. | Closes G-04 (automation part); AC-04 wording "account is closed or" is read as "subscription closed/deactivated/unsubscribed". Message precedence still open |
| Q5a | **All automations skip these items**: user rules (move, mark, transfer, scan, discard, shred), system rules (auto-scan, auto-discard, auto-shred, avoid storage), AI summary, and Account API-key requests. | Closes G-05 (scope). Cases per rule type + API-key call on a covered item |
| Q5b | **After reactivation it depends on the rule's own option**: a rule set to act on **all items** (e.g. "open and scan all items") runs on the old items too; a rule set to act on **upcoming items only** ignores the items that arrived while the address was closed. | Closes G-05 (backlog). Two reactivation cases: "all items" rule picks up old items, "upcoming items" rule doesn't |
| Q6 | The API rejects a blocked operation on a covered item with **422** and the "Action Not Allowed" text; no request is created (direct call, mobile, API key, stale second tab). | Closes G-06, mitigates R-01. API negative cases per blocked operation |
| Q7 | **Operator and Manager remote-logged into the mailbox are view only**, like the Customer (HIPAA rules still apply); every operation shows "Action Not Allowed". Assign / reassign / Closed Account Discard happen only in the Operator app. | Closes G-07 (remote login) |
| Q8 | **Buttons stay enabled**; clicking one on a covered item shows "Action Not Allowed". No badge: the coloured closed address (city, state, postal code) is the only marker. | Closes G-08 |
| Q9 | The subscription check runs **as soon as the operation is chosen, before any wizard step** (forward, consolidate, pickup); an item excluded for two reasons is **counted once**. | Closes G-09 |
| Q10 | **Customer resubscribe, Operator reactivation and Manager reactivation** all reactivate the address. Updating the open inbox without a reload is existing live behavior and out of scope; check it only as current behavior. | Closes G-10 |
| Q11 | Closing the account **cancels all pending requests** (including the earlier automatic Discard requests); covered items **stay in the mailbox with no pending request**. Only automatic shipments and in-progress operations block closing; covered items don't. | Closes G-11 |
| Q12a | **Check the live behavior.** After reactivation, Form 1583 / ID verification follow the current live rules, which differ by how the address was closed (Operator/Manager closed the subscription vs the Customer unsubscribed). Expected result = current live behavior per closure type, captured before execution. | G-12 partly open: live check pending |
| Q12b | Packages assigned to a closed/deactivated address **do not count** toward the ID-verification risk threshold. | Closes G-12 (risk threshold) |
| Q12c | The closed address appears in **Filter by address like the other addresses** (city, state, postal code, no label, current order); selecting it shows only its items. | Closes G-13 |

**Readiness after answers:** Ready for test design. Open item: Q12a live check (1583/IDV after reactivation, per closure type).
| Q4b | On a **Suspended or Closed account**, an operation on a covered item shows the **subscription message** ("Action Not Allowed … closed or deactivated store subscription"); in bulk, the subscription reason is listed together with the other reasons. | Closes G-04 (precedence) |
| Q12a plan | Live check on **two new beta accounts**: one with a **single address**, one with **multiple addresses**; close the address both ways (Customer unsubscribes / Operator or Manager closes), reactivate, and record the Form 1583 / ID-verification behavior. | Expected result for TC-56 |

## 7) Open PO questions (tester, 2026-11-11) — reopen Q1/Q2 and Q5b

| # | Question | Type | Affects |
|---|---|---|---|
| PQ-1 | Today, on items that were already in the mailbox when the address was closed, the Customer can still download the content and email as PDF (if the item has a Discard request or is in the scan archive) and can move them to folders. Will this change so that these old items become view-only too, or will there be one rule for new items (view only) and another for old items (current behavior)? | **Blocking** | Q1, Q2, TC-09, TC-16, TC-24, TC-25, TC-27–TC-30, TC-35 |
| PQ-2 | If an automation is set for **all mail items**, the address is unsubscribed, new items arrive, and the address is resubscribed/reopened: should the automation then process the items that arrived before the resubscribe? Today an "all items" automation such as Star/Favorite already runs on items of the deactivated subscription, while Open & Scan doesn't because those items have a (Discard) request. After reopening, the new items have no request: should the automation run on them or not? | **Blocking** | Q4, Q5b, TC-38–TC-44 |

Test cases were written with the current answers (Q1 view only for all items; Q5b depends on the rule option) and will be updated after the PO replies.

## 8) Q12a live check — Form 1583 / ID verification after closing and reactivation (beta, 2026-11-11)

Accounts created for this check (password 12345678): **qa.psm12734.single@softxpertdev.com** (account 814091, Anaheim CA 92801, mailbox 25533, subscription 467218) and **qa.psm12734.multi@softxpertdev.com** (account 814092, Anaheim CA 92801 mailbox 27199 / sub 467219 + Cleveland OH 44113 mailbox 537 / sub 467220). Both US stores require Form 1583; no form was submitted; ID verification is not required (status Blank) and no IDV tab or banner appeared at any point.

| # | Account | Action | Subscription result | Form 1583 after the action |
|---|---|---|---|---|
| L1 | Multi | Baseline | Both Active | Settings → "USPS Form 1583" tab shown; wizard "Choose Address" lists Anaheim and Cleveland; inbox empty-state card says "USPS Form 1583 required"; no 1583 banner |
| L2 | Multi | **Customer** deactivates Cleveland (Manage Addresses → "Deactivate this address" → "Confirm Deactivation"; dialog: "Deactivating this address will automatically submit discard requests for all mail items at this location.") | Cleveland removed from the active list | Tab still shown; wizard skips the address step (only Anaheim eligible) → Cleveland **not eligible** |
| L3 | Multi | **Customer** resubscribes Cleveland (Manage Addresses → Add Address → Ohio → Cleveland → Starter → Add) | **Same subscription 467220 and mailbox 537 reactivated** | Wizard lists Anaheim and Cleveland again → normal requirement returns |
| L4 | Multi | **Operator** "Close Account" on the Anaheim profile (store 6) | Anaheim sub 467219 status 5 Closed (deactivated_by_actor 2 = Operator); account stays Active (Cleveland active) | Tab shown; wizard skips the address step (only Cleveland) → Anaheim not eligible |
| L5 | Multi | Reactivate Anaheim | **No reopen in the Operator app**; Manager customer page lists only active subscriptions (no reopen for one store). Done by the **Customer** re-adding Anaheim → same sub 467219 / mailbox 27199 reactivated | Wizard lists both addresses again → normal requirement returns |
| L6 | Single | **Customer** deactivate | No "Deactivate this address" control on the only address (the customer can only close the account) | — |
| L7 | Single | **Operator** "Close Account" | Whole account Closed; the customer can no longer log in | — |
| L8 | Single | **Manager** → customer → "Reopen Account" | Account Active; same sub 467218 / mailbox 25533 | Tab shown; wizard goes straight to Recipients (one address); inbox card "USPS Form 1583 required" → normal requirement returns |

**Conclusion for TC-56:** after reactivation, Form 1583 behaves exactly like a normal active US address for every closure type (the address is eligible in the wizard again; the requirement is the normal Blank state). While closed, the address is not eligible in the wizard. The mailbox number is kept on reactivation.

**Conflict with Q10 (reactivation by the Operator):** the Operator app has no reopen for a closed store subscription or account, and Manager only offers "Reopen Account" for a closed account (not per store). Per-store reactivation is done by the Customer re-adding the address. TC-46 / TC-47 need the user's decision (see the question in the chat).

**Decision (tester, 2026-11-11):** TC-46 / TC-47 rewritten to the live flows: TC-46 = Operator closes the store subscription → Customer re-adds the address; TC-47 = Operator closes a single-address account → Manager "Reopen Account". Published to Zephyr (PSM-T38453, PSM-T38455, renamed + steps updated).

## 9) PO answers (comment 60152, Amr Ibrahim, 2026-11-11 18:39)

| # | PO answer | Effect |
|---|---|---|
| PQ-1 | **Answered.** "Mail items assigned before closing/deactivation retain their current behavior. The new restrictions apply only to items assigned while the account is closed or the store subscription is deactivated." | **Replaces Q2** (tester: "all items of the subscription"). New requirement **AC-G17**: old items keep current behavior; only items assigned while closed/deactivated are restricted. Cases updated: TC-09, TC-16, TC-30, TC-58 (renamed), TC-31, TC-32, TC-33, TC-35 (steps). Added TC-75–TC-78 (PSM-T38483–PSM-T38486, added to cycle PSM-R6) |
| PQ-2 | **Pending** ("This point is pending confirmation"). | TC-38–TC-44 unchanged; the hourly recheck keeps watching |

**PQ-2 answered (tester relaying the PO, 2026-11-12; no Jira reply after comment 60152 yet):** automations are **not applied retroactively** after a resubscribe/reopen. An "all items" rule does not process items that arrived while the address was closed; only items assigned after the reactivation are processed. Cases updated: TC-43 (renamed, PSM-T38450) and TC-44 (precondition, PSM-T38451). Both remain in cycle PSM-R6. Recheck job stopped.
