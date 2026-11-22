# Gap Analysis: PSM-12419 – Operator - Assign Mail Items to Closed Accounts

| Item | Value |
|---|---|
| Sprint / Status | R94 S1 / In Testing |
| Readiness | **Not ready**: 5 High gaps; the post-assignment lifecycle and the Closed Accounts report scope are undefined |
| Developer | nader.hany (PSM-12420 Technical Document, PSM-12421 Development) |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | Read (ACs are in the description) |
| Comments | None (0) |
| Attachments | None |
| Linked issues | None; sub-tasks PSM-12420…12427 |
| Technical Document (PSM-12420) | Read: eligibility rule, `filter_account_status = [1, 0, 2, 3]` on Operator web, mobile/OCR keep `[1, 2, 3]`, assignment leaves account/subscription fields unchanged |
| Figma, section "Assign Mail Items to Closed Accounts" (file `oyfuaFqDlZ72OASHFyjsXu`) | 4 frames: 1965:1339 Upload By Customer (Status = Closed), 1965:1449 Assign Mail search dropdown (red "Closed" label), 1965:1010 Reports → Closed Accounts ("Assign after closing" column, Discard), 1965:1509 "Discard Accounts Mail Items" dialog |
| Knowledge base | [knowledge-base/01_PSM_System_Overview.md](../../../../knowledge-base/01_PSM_System_Overview.md): sections listed below |

## Knowledge base used

| KB section | Lines | Used for | Evidence |
|---|---|---|---|
| B.1a Account, mailbox number, recipients | 243–252 | Mailbox number per account per store, released when a subscription closes; items with only a mailbox number go to the owner's system recipient | Confirmed |
| C.4 Operator app | 366–375 | Operator surfaces; Reports → Closed Accounts; Reopen customer; restricted to own store | Confirmed |
| D.3 Recipients / D.4 Incoming mail | 459–472 | Assignment, pending → flagged after N days, Bulk Upload (OXI), AI cover reading | Confirmed |
| D.14 Roles and permissions | 536–541 | Remote login, closed-account access in specific cases | Confirmed |
| D.15 Notifications | 543–548 | New Mail email, push, real-time events | Confirmed |
| D.16 Suspension, closure, reactivation | 550–556 | Closure recycles items; individual store subscriptions can be closed; reopen | Confirmed |
| E.1 Mail lifecycle | 584–592 | Notification goes to the recipient's user, or to the owner if inactive; closed accounts' remaining items are recycled | Confirmed |
| E.3 Operation availability | 610–624 | Requests need an Active account; HIPAA rules | Confirmed |
| K Business rules | 773–790 | 5 account statuses; operators see only their store | Confirmed |
| I.1 Scheduled jobs | 796–808 | 04:30 flag pending; 21:00/22:00 delete images for closed accounts | Confirmed |
| C.3 Mailbox mobile app | 358–364 | Mobile differences are an **Open question** (no source code) | Open question |

## 1) Acceptance criteria summary

| ID | Area | Acceptance criterion |
|---|---|---|
| AC-01 | Access | Operator is authenticated, authorized and active |
| AC-02 | Availability | Closed-account recipients appear in recipient selection/search on Upload By Customer, Assign Mail → Pending, Assign Mail → Flagged and Returned Mail |
| AC-03 | Availability | Active and Suspended recipients display as they do today |
| AC-04 | Availability | Operator can select a Closed-account recipient and continue the existing flow |
| AC-05 | Availability | A Closed status indicator identifies Closed-account recipients |
| AC-06 | Availability | All recipients of the same mailbox show the same account status |
| AC-07 | Availability | A released mailbox number shown on two accounts appears with the same number and different statuses |
| AC-08 | Availability | Closed & Deleted account recipients are not displayed and cannot be assigned |
| AC-09 | Search | Search by recipient name returns Closed-account recipients |
| AC-10 | Search | Search by mailbox number returns Closed-account recipients |
| AC-11 | Search | The Closed indicator stays visible in search results |
| AC-12 | Search | Active/Suspended search behavior is unchanged |
| AC-13 | Assignment | Mail can be assigned to an eligible Closed-account recipient |
| AC-14 | Assignment | The item is linked to the selected mailbox and recipient |
| AC-15 | Assignment | Assignment does not reopen, reactivate or change the account status |
| AC-16 | Assignment | Existing success and error behavior is unchanged |
| AC-17 | Assignment | The workflow is unchanged apart from Closed recipients and their status |
| AC-18 | Assignment | Truncated recipient names show the full name on hover |
| AC-19 | Permissions | Existing Operator upload/assign permissions apply to both Active and Closed accounts |
| AC-20 | Permissions | No new permission is needed for Closed accounts |
| AC-21 | Permissions | Managers keep their assignment abilities through Remote Login; HIPAA rules still apply |
| AC-22 | Notifications | **Updated 2026-11-05 (replaces "existing notification behavior is maintained"):** no notification (no New Mail email, no push, no in-app notice) is sent when mail is assigned to a Closed account; existing assignment notifications stay unchanged for Active accounts |
| AC-23 | Failure | If assignment or the "applicable recycle action" fails, existing error handling is shown |
| AC-24 | Failure | The account stays Closed when the operation fails |
| AC-25 | Affected area | The mobile app is unchanged and does not show Closed-account recipients |
| AC-26 | Design | UI matches Figma node 1965-1339 |

## 2) Gaps, ambiguities and missing negative paths

| # | Priority | Type | Finding | Evidence | Suggested AC |
|---|---|---|---|---|---|
| G-01 | High | Missing AC | What happens to the item after a successful assignment is undefined. AC-23 mentions an "applicable recycle action", but no AC says a recycle request is created, the item is held, or it waits for Discard. | AC-23; KB E.1 step 9 (closed accounts' items are recycled); tech doc silent | Given an item is assigned to a Closed account, then <a Recycle request is created / the item stays in storage until discarded from Closed Accounts> |
| G-02 | High | Scope gap | Figma includes Reports → Closed Accounts with a new "Assign after closing" count, "Total mail items", per-row Discard, "Discard Selected (n)" and a "Discard Accounts Mail Items… cannot be undone" dialog. No AC covers any of it. | Figma 1965:1010, 1965:1509 | Define the column logic, Discard/Discard Selected/Discard all behavior, Cancel, the count after discard and the permissions, or mark it out of scope |
| G-03 | High | Missing AC | Fees are undefined. Upload/handling/storage/HIPAA fees are normally recorded and collected at the next scheduled charge, but a Closed account has no renewal. | KB G.1, I (storage) | Assigning to a Closed account records <no fees / these fees>, and no charge is attempted |
| G-04 | High | Ambiguity | "Existing notification behavior is maintained" is unclear for Closed accounts. Closure sets `user.deleted = 1`, and notifications fall back to the owner, who is also closed. Should the closed customer get the New Mail email, push or in-app update? There is a privacy risk. | AC-22; tech doc; KB E.1 step 5 | Given a Closed account, when mail is assigned, then <no email/push is sent / email is sent to the owner's address> |
| G-05 | High | Missing negative / risk | Released mailbox number: two accounts can show the same number. Ordering, default selection and the "mailbox number only" upload path (which goes to the owner's system recipient) are undefined, so mail could be assigned to the wrong account. | AC-07; KB B.1a; Figma 1965:1339 (17546 on two rows) | Both rows show; nothing is auto-selected; <Active first>; mailbox-number-only matching never picks the Closed account |
| G-06 | Medium | Missing AC | Status coverage: the ACs name only Active and Suspended. Force Card Change (3) is in the tech doc, and Inactive (0 vs never activated) is not mentioned. Which statuses get a label? | KB K (5 statuses); tech doc | Inactive: <hidden>; Force Card Change: shown as today, without a label |
| G-07 | Medium | Ambiguity | Indicator spec: Figma shows only a "Closed" label (red pill on the grid, red text in the dropdown). Is any label shown for Suspended? What is the Status column for Active (blank in Figma)? | Figma 1965:1339, 1965:1449 | Only Closed shows a label; other statuses show blank |
| G-08 | Medium | Missing negative | Account changes between search and assign: it becomes Closed & Deleted, is reopened, or is already assigned in another tab. The expected message is not defined. | AC-08, AC-16 | Assigning to a no-longer-eligible account is rejected with <message>, and the item stays unassigned |
| G-09 | Medium | Missing negative | Server-side enforcement: the API must reject Closed & Deleted, another store's Closed account and mobile/OCR clients sending status 0. Expected status codes are not defined. | Tech doc (`filter_account_status`); KB K (own store only) | API returns <403/422> for ineligible accounts; mobile/OCR never return status 0 |
| G-10 | Medium | Ambiguity | Store-level closure: the account is Active but this store's subscription is Closed/Unsubscribed/Transferred, or a Closed account had several stores. | KB D.16, B.1a | Eligibility uses <account status / this store's subscription> |
| G-11 | Medium | Risk | The daily 21:00/22:00 job "Delete images for closed accounts" may delete the envelope images of newly assigned items. | KB I.1 | Images of items assigned after closure are <kept / deleted after N days> |
| G-12 | Medium | Ambiguity | Out-of-scope surfaces are not stated: Bulk Upload (OXI), AI cover reading auto-assign, Mail Management, Search Mail, Customers list, transfer/re-assign. | KB D.4; tech doc (OCR keeps `[1, 2, 3]`) | List the surfaces that must not show Closed recipients |
| G-13 | Medium | Ambiguity | "Mobile app" is not identified (Mailbox mobile? an operator scanning app?). There is no mobile source, so it can only be verified through the API with mobile client headers. | AC-25; KB C.3 (Open question) | Name the app and the expected API filter |
| G-14 | Medium | Ambiguity | HIPAA and Remote Login: which HIPAA rules apply to a Closed account (the yearly HIPAA subscription has likely ended)? Does "Managers via Remote Login" mean Manager → Operator remote login? | AC-21; KB D.14, H (HIPAA) | Define the rules and the login path |
| G-15 | Medium | Missing AC | Customer visibility: can the closed customer see the item? After the account is reopened, do items assigned after closure appear in Mailbox (web and mobile)? | KB D.16 (reopen) | After reopening, assigned items appear in <folder> |
| G-16 | Low | Missing negative | Recipients deactivated before closure must not appear (the snapshot uses `deleted_at = closed_at`); also an added recipient deleted after closure. | Tech doc | Only recipients active at the closure date are listed |
| G-17 | Low | Ambiguity | Truncation and hover: which screens, the character limit, and touch devices. | AC-18 | Names over <n> chars are truncated with an ellipsis; a tooltip shows the full name |
| G-18 | Low | Missing AC | Can an operator undo or re-assign an item wrongly assigned to a Closed account? | KB E.1 step 8 | Re-assignment follows the existing edit flow |
| G-19 | Low | Uncovered | Pagination and "Load More" in the dropdown with many Closed matches; ordering of mixed statuses. | Figma 1965:1449 | Closed results paginate like the others; order = <rule> |
| G-20 | Low | Uncovered | Reports (Operations, USPS quarterly): are items assigned to Closed accounts counted? | KB C.4 | Define the inclusion |

## 3) Affected areas

| Area | App | Impact | Regression focus |
|---|---|---|---|
| Upload New Mail → Upload By Customer | Operator | New Status column; Closed rows | Active/Suspended rows, search, upload icon |
| Assign Mail → Pending | Operator | Shared AssignComponent: dropdown label | Existing assignment, Load More, errors |
| Assign Mail → Flagged | Operator | Same component | Flagging job (04:30), flagged count |
| Returned mail → assign | Operator | Same component | Returned flow, count badge |
| Bulk Upload (OXI) | Operator | Should be unchanged | No Closed recipients |
| AI cover reading / OCR auto-assign | API | Keeps `[1, 2, 3]` | Never auto-assigns to Closed |
| Reports → Closed Accounts | Operator | Figma adds "Assign after closing" + Discard | Count, discard, dialog, permissions |
| Customer/recipient search API | API | `filter_account_status` includes 0 for Operator web | Mobile/OCR defaults, store scoping, 401/403 |
| Mailbox mobile app | Mobile | Must not show Closed recipients | Search results unchanged |
| Notifications (email, push, real-time) | All | Behavior on Closed accounts | No unintended emails |
| Billing (storage/handling/HIPAA fees) | API/Manager | Fees on Closed accounts | No charges or statements triggered |
| Account closure data | API/DB | Status, `closed_at`, `allow_reopen`, subscription unchanged | Reopen still allowed |
| Reopen customer | Operator/Manager | Items assigned after closure | Item visibility after reopen |
| Released mailbox numbers | Manager | Same number on two accounts | Correct account receives the item |
| Remote login + HIPAA | Manager | Assignment via remote login | Permissions, HIPAA restrictions |
| Daily jobs | API | Delete images for closed accounts; flag pending; storage | Images and items of newly assigned mail |

## 4) Questions for the PO

| # | Question | Type | Closes |
|---|---|---|---|
| Q1 | After a successful assignment to a Closed account, what happens to the item: is a Recycle request created automatically, is it held until discarded, or something else? | **Blocking** | G-01 |
| Q2 | Is Reports → Closed Accounts ("Assign after closing", Discard, Discard Selected, "Discard Accounts Mail Items" dialog) in Figma part of this story? If so, please add its ACs. | **Blocking** | G-02 |
| Q3 | Should any fee (upload, handling, storage, HIPAA) be recorded or charged for items assigned to a Closed account? | **Blocking** | G-03 |
| Q4 | Should the closed customer receive the New Mail email, push or in-app notification? If yes, to which address? | **Blocking** | G-04 |
| Q5 | When a released mailbox number exists on an Active and a Closed account, what is the display order, and which account receives mail uploaded by mailbox number only? | **Blocking** | G-05 |
| Q6 | How should Inactive and Force Card Change accounts appear: hidden, or shown with or without a label? | Non-blocking | G-06, G-07 |
| Q7 | Is eligibility based on the account status or on this store's subscription status (store-level closure, multi-store accounts)? | Non-blocking | G-10 |
| Q8 | Which surfaces must not show Closed recipients (Bulk Upload, AI auto-assign, Search Mail, Mail Management, Customers list, transfer)? | Non-blocking | G-12 |
| Q9 | Which "Mobile app" does AC-25 mean? | Non-blocking | G-13 |
| Q10 | What message and API code are expected when the account becomes Closed & Deleted or is reopened between search and assign? | Non-blocking | G-08, G-09 |
| Q11 | Which HIPAA rules apply to Closed accounts, and does "Managers via Remote Login" mean Manager → Operator remote login? | Non-blocking | G-14 |
| Q12 | Should the daily "delete images for closed accounts" job delete the images of items assigned after closure? | Non-blocking | G-11 |
| Q13 | After the account is reopened, should items assigned after closure appear in the customer's mailbox? | Non-blocking | G-15 |
| Q14 | Which screens truncate recipient names, and at what length? Can an item wrongly assigned to a Closed account be re-assigned? | Non-blocking | G-17, G-18 |

## 5) Answers (tester/PO, 2026-11-02)

| # | Answer | Effect on test design |
|---|---|---|
| Q1 | The item is a normal mailbox item in the closed customer's mailbox; no extra action | Verify the item is linked to the account/recipient, with no recycle request created |
| Q2 | The Closed Accounts report and Discard already exist; only "Assign after closing" relates | Regression check only: the count includes items assigned after closing |
| Q3 | Fees are covered in another story | Out of scope |
| Q4 | Email only: the New Mail email is sent; no push or in-app notice | Positive: email received. Negative: no push or in-app notice |
| Q5 | The sort is alphabetical (A→Z by name) everywhere, whatever the status: two Closed accounts, or an Active and a Closed account, with the same mailbox number follow the general A→Z order. Jira comment 59704 holds the original question | Verify A→Z order on the 4 screens for same-number rows (Closed + Closed, Active + Closed); the status does not change the position |
| Q6 | As today: Inactive hidden, Payment Issue shown without a label; only Closed is labelled | Regression for other statuses |
| Q7 | Eligible only when the account is Closed **and** this store's mailbox is closed | Negative: account Closed but store subscription active (and vice versa) is not listed as Closed |
| Q8 | Closed recipients appear only on the 4 story screens | Negative: Bulk Upload, AI/OCR auto-assign, Search Mail, Mail Management and Customers list do not show Closed recipients |
| Q9 | Both mobile apps are unaffected | API check with mobile client headers: no Closed recipients |
| Q10 | Reopened account: assignment succeeds normally. Deleted account: rejected with the existing error | Two race-condition cases |
| Q11 | HIPAA and Manager remote login are out of scope | Not tested |
| Q12 | Image clean-up job is out of scope | Not tested |
| Q13 | After reopening, items appear in the same inbox folder | Positive: reopen, then the item is visible in the Inbox |
| Q14 | Hover shows the full name on all 4 story screens. Re-assignment is out of scope | UI hover cases on each screen |

**Readiness after answers:** Ready for test design. All questions are answered (Q5: alphabetical sort in general).


## Requirement change 2026-11-05
- AC-22 / AC-G03 now: **no notification at all** for mail assigned to a Closed account; Active accounts keep the existing notifications. This replaces the earlier PO answer (Q4: email only).
- Impact: TC-31 reversed (now expects no email), TC-32 kept (no push / in-app), new TC-93 (Active accounts unchanged). D47 / PSM-12603: the missing email is now expected; only the dispatched push event remains a defect.
