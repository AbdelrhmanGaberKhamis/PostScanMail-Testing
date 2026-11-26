# PSM-12734 – bug list (updated execu_2026-11-26_14-10)

| ID | Severity | Status | Jira | Title |
|---|---|---|---|---|
| D62 | High | Approved by PO 2026-11-26 — expected after the tester update (Star allowed) | PSM-12808 | [Mailbox] Favorite (star) is allowed on a mail item assigned after its store subscription was deactivated |
| D63 | High | Approved by PO 2026-11-26 — expected after the tester update (Move allowed) | PSM-12809 | [Mailbox][API] Move to folder is accepted by the API for a mail item of a deactivated store subscription |
| D64 | Low | Filed 2026-11-26 (assignee nader.hany) | PSM-12813 | [Mailbox] Transfer on a mail item of a deactivated or closed store subscription shows the "no active mailboxes" message instead of the subscription message |
| D65 | Low | Draft – not filed (re-confirmed 2026-11-26 at 768×1024) | not filed | [Mailbox][Responsiveness] At 768px the inbox address pill, barcode and date are truncated to a few letters |
| D66 | Medium | Withdrawn 2026-11-25 — as designed (tester) | not filed | [Mailbox] Closing the account does not cancel the earlier automatic Discard request of an item on a deactivated address |
| D67 | High | Filed 2026-11-25 (assignee nader.hany) | PSM-12810 | [Mailbox][API] A Pickup request is accepted for a mail item of a deactivated store subscription |
| D68 | Low | Cancelled by the tester 2026-11-26 (split into PSM-12816 / PSM-12817; Transfer API not conclusive) | PSM-12811 | [Mailbox][API] Return, Consolidate and Transfer on a mail item of a deactivated store subscription return unrelated errors instead of 422 "Action Not Allowed" |
| D69 | High | Filed 2026-11-26 (assignee nader.hany) | PSM-12814 | [Mailbox][API] A mail item of a closed store subscription can be discarded through the API although the screen blocks it |
| D70 | Low | Filed 2026-11-26 (assignee nader.hany) | PSM-12815 | [Mailbox][API] Open & Scan on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message |
| D71 | Low | Filed 2026-11-26 (assignee nader.hany) | PSM-12816 | [Mailbox][API] Return to Sender on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message |
| D72 | Low | Filed 2026-11-26 (assignee nader.hany) | PSM-12817 | [Mailbox][API] Consolidate on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message |
| D73 | Low | Filed 2026-11-26 (assignee nader.hany) | PSM-12818 | [Mailbox][API] Shred on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message |
| D74 | Medium | Filed 2026-11-26 (assignee Nada Rabea) | PSM-12819 | [Mailbox][API] Forward (ship) on a mail item of a deactivated store subscription crashes with 500 "Unknown error" instead of 422 |
| D75 | High | Filed 2026-11-26 (assignee nader.hany) | PSM-12820 | [Mailbox][Manager][Operator] Deactivating or closing a store subscription on an old account fails with 500 "Unknown error" after about 100 seconds |

## Questions for the tester / PO
- **Q13 (TC-62):** Manager has no HIPAA control on the customer pages; is HIPAA a store-level setting only?
- **Q10 (TC-59):** Customer Close Account was not blocked by an in-progress Open & Scan (closed at once, 200). Is the "operations in progress" block part of today's behaviour?
- **Q-K1:** Known issue K1 (confirmed by the tester 2026-11-25, to be fixed later): every API operation on a covered item returns 403 code 123 "Consent form is required" instead of 422; a mixed API request is rejected as a whole. The UI is not affected (client-side dialog, eligible-only bulk).
- **Q1 (bulk wording):** Bulk dialogs use each operation's template: "N of the selected mail items will not be scanned / discarded / Queued for Consolidation due to the following reason:" instead of "cannot be processed for the following reason". Accept?
- **Q2 (Forward mixed):** Forward = consolidation; a covered item + an item at another address shows only "Mail items from different locations cannot be consolidated" (2 of 2), without the subscription reason. Accept?
- **Q3 (TC-34):** Multiple reasons are listed with one combined count, not a count per reason. Accept?
- **Q4 (TC-21):** The Mailbox has no "Return to Sender"; "Return to Mailroom" was used. Correct action?
- **Q5 (TC-29):** The Mailbox has no "Move to trash"; remove or reword TC-29?
- **Q6 (TC-30):** Cancel Request on the pre-deactivation item 859123 is refused with "The address associated with this item has been deactivated." — today's behaviour?
- **Q7 (TC-61):** The Anaheim operator cannot Remote Login: the customer row (mailbox 27199) is Closed and the icon is disabled ("Unavailable"). Retried through the Albuquerque operator.
- **Q8 (TC-71):** Stale-tab case outdated by PQ-1 (old items keep today's behaviour) — rewrite?
- **Q9 (TC-65):** The item list/detail payload has no subscription flag for covered items — expected?

## Notes
- **Data:** New accounts 2026-11-25: qa.psm12734.opclose@ (814127, Anaheim closed by the Operator 12:29:18) and qa.psm12734.close@ (814126, Anaheim deactivated by the customer 12:29:42); extra covered items 860340/860341 on the main account. Form 1583 set to Accepted in Manager for 814092 (Albuquerque), 814126, 814127.
- **Probe side effect:** An orchestrator UI probe sent Open & Scan for Albuquerque item 116484 alone at 12:15:57 UTC (scan request created). 116485 and 116517 got scan requests in TC-31 / TC-14; 116517 is starred and in folder QA12734.
- **Infra:** Beta was slow (page loads 30–60 s, one 500 on /login). The first API session lost its browser; its blocked parts were re-run once.
- **Transfer (2026-11-26):** Transfer needs a 2nd mailbox with access to the same address. On an eligible item (100557, account 123888) the menu offers "Lease Administration" and sends POST /items/actions/transfer {"ids":[6186406],"to_user_id":99844} (captured with the network blocked, nothing moved). On covered items the UI shows the old "no active mailboxes" text (PSM-12813). The API with a real target on a covered item could not be tested: old accounts cannot deactivate (PSM-12820) and the tester asked not to test on a new account.
- **Store 1583 option:** Operator → Settings → Advanced Settings → "Require USPS Form 1583 for Mail Operations" (Anaheim default ON; Pickup Requests OFF). Turned off 15:42:51–15:43:54 and 16:05:16–16:09:55 UTC to see past K1; restored.
- **Account 377:** Operator close of its only subscription deleted the 4 sub-users and moved their items to the main recipient — tester: not a bug.
- **Update 2026-11-26:** Tester update: Move to folder, Star, Download and Email as PDF are enabled on items of a deactivated/closed subscription, assigned before AND after; every other operation is restricted on both (supersedes PQ-1 for these subscriptions). PSM-12808/PSM-12809 moved to Approved by PO.

---

## D62 — [Mailbox] Favorite (star) is allowed on a mail item assigned after its store subscription was deactivated

**Title:** [Mailbox] Favorite (star) is allowed on a mail item assigned after its store subscription was deactivated

**Description:** Items assigned while their store subscription is closed/deactivated must be view only (PO: move to folder / favorites not allowed). Every other operation shows "Action Not Allowed", but the star on the row still marks the item as a favorite, in the UI and in the API.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.multi@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Open https://appbeta.postscanmail.com/mail/inbox
4. Find item 859270 (address pill "Anaheim, CA" — the Anaheim address was deactivated by the customer on 2026-11-12 12:07:58 UTC; the item was assigned on 2026-11-15)
5. Click the star icon on the 859270 row
6. Reload the page

**Expected Results:** The "Action Not Allowed" dialog: "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."; the item is not starred. The API rejects the call with 422.

**Actual Results:** No dialog. The star is set (tooltip "Remove from Favorites") and stays after reload. PATCH /items/actions/mark {"ids":[6185728]} → 200 {"successfullItemsCount":1} (also from the old-items run at 12:38:42 UTC on 860340).

**Attachments:** `../execu_2026-11-25_14-35-56/browser-sessions/single-ops-143556-9fbe/screenshots/tc28-favorite-persisted-after-reload.png`, `../execu_2026-11-25_14-35-56/browser-sessions/old-items-143556-9fbe/screenshots/tc09-new-favorite.png`

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-25

**Reproducibility:** Always (3/3: 859270 UI, 860340 UI, 6185728 API)
**Severity:** High · **Priority:** High
**Related Test Case(s) / Requirement(s):** TC-28 (PSM-T38435), TC-09 (PSM-T38416), TC-76, TC-78 · AC-03 role table, AC-05, PO comment 59980
**Technical Details:** Request PATCH https://ml-api-beta.maillabs.com/api/v2/items/actions/mark {"ids":[6185728]} → 200 (success, no errors[].uuid). The UI calls the API without the client-side subscription check used for the other operations.
**Suggested assignee / Caused By:** The PSM-12734 developer (Development sub-tasks PSM-12736 / PSM-12801) — confirm the name in Jira before filing
**Status:** Approved by PO 2026-11-26 — expected after the tester update (Star allowed)

---

## D63 — [Mailbox][API] Move to folder is accepted by the API for a mail item of a deactivated store subscription

**Title:** [Mailbox][API] Move to folder is accepted by the API for a mail item of a deactivated store subscription

**Description:** The Mailbox UI blocks "Move To" on a covered item with the Action Not Allowed dialog, but the server does not enforce it: a direct API call moves the item.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.multi@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Open https://appbeta.postscanmail.com/mail/inbox, select 860340 (Anaheim, CA, assigned 2026-11-25 after the deactivation) → Move To ▾ → QA12734 → "Action Not Allowed" is shown (UI OK)
4. In DevTools → Application → Local Storage copy auth_token
5. Send POST https://ml-api-beta.maillabs.com/api/v2/items/actions/move with header Authorization: Bearer <token> and body {"ids":[6185728],"user_folder_id":625663}

**Expected Results:** HTTP 422 with "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."; the item stays in its folder (PO Q6: the API rejects blocked operations).

**Actual Results:** HTTP 200 {"data":[6185728]} at 12:59:55 UTC; the item moved from folder 625627 (Inbox) to 625663 (QA12734).

**Attachments:** `../execu_2026-11-25_14-35-56/browser-sessions/single-ops-143556-9fbe/screenshots/tc27-move-to-folder.png`

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-25

**Reproducibility:** Always (2/2)
**Severity:** High · **Priority:** High
**Related Test Case(s) / Requirement(s):** TC-27 (PSM-T38434), TC-09, TC-76, TC-78 (PSM-T38486) · AC-03, AC-05, Q6
**Technical Details:** POST /items/actions/move {"ids":[6185728],"user_folder_id":625663} → 200 (success, no errors[].uuid). Item moved back afterwards.
**Suggested assignee / Caused By:** The PSM-12734 developer (Development sub-tasks PSM-12736 / PSM-12801) — confirm the name in Jira before filing
**Status:** Approved by PO 2026-11-26 — expected after the tester update (Move allowed)

---

## D64 — [Mailbox] Transfer on a mail item of a deactivated or closed store subscription shows the "no active mailboxes" message instead of the subscription message

**Title:** [Mailbox] Transfer on a mail item of a deactivated or closed store subscription shows the "no active mailboxes" message instead of the subscription message

**Description:** All other blocked operations on a covered item show the story reason. Transfer is blocked too, but with an older message that tells the customer to add or activate a mailbox.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.multi@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Open https://appbeta.postscanmail.com/mail/inbox and tick 859336 (Anaheim, CA)
4. Click Mail Handling ▾ → Transfer

**Expected Results:** "Action Not Allowed" — "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."

**Actual Results:** "Action Not Allowed" — "This mail item cannot be transferred because there are no active mailboxes at this location. Please add or activate a mailbox to continue." No request is created.

**Attachments:** `../execu_2026-11-25_14-35-56/browser-sessions/single-ops-143556-9fbe/screenshots/tc22-transfer.png`

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-25

**Reproducibility:** Always (7/7 items, 2 accounts, 2026-11-26)
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-22 (PSM-T38429) · AC-05, AC-11
**Technical Details:** Client-side dialog, no API call; 12:58:48 UTC.
**Suggested assignee / Caused By:** The PSM-12734 developer (Development sub-tasks PSM-12736 / PSM-12801) — confirm the name in Jira before filing
**Status:** Filed 2026-11-26 (assignee nader.hany)

---

## D65 — [Mailbox][Responsiveness] At 768px the inbox address pill, barcode and date are truncated to a few letters

**Title:** [Mailbox][Responsiveness] At 768px the inbox address pill, barcode and date are truncated to a few letters

**Description:** On tablet width the inbox row columns are squeezed so much that the address pill shows "A... C", the barcode "8..." and the date "1...". The closed address of a covered item can no longer be identified.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.multi@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Open https://appbeta.postscanmail.com/mail/inbox
4. Set the browser viewport to 768 × 1024 (DevTools device toolbar)

**Expected Results:** The address pill (e.g. "Anaheim, CA"), barcode and date stay readable.

**Actual Results:** Pill "A... C" / "Al... N", barcode "8...", date "1..." on every row (covered and active).

**Attachments:** `../execu_2026-11-25_14-35-56/browser-sessions/view-ui-143556-9fbe/screenshots/tc73-768-list.png`

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-25; viewport 768×1024

**Reproducibility:** Always
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-73 (PSM-T38481)
**Technical Details:** No console errors (only known 404 noise).
**Suggested assignee / Caused By:** Front-end owner of the Mailbox inbox list (confirm in Jira)
**Status:** Draft – not filed (re-confirmed 2026-11-26 at 768×1024)

---

## D66 — [Mailbox] Closing the account does not cancel the earlier automatic Discard request of an item on a deactivated address

**Title:** [Mailbox] Closing the account does not cancel the earlier automatic Discard request of an item on a deactivated address

**Description:** When the customer deactivated an address, its existing items got automatic Discard requests. When the customer later closes the account, those pending Discards should be cancelled so the items stay in the mailbox with no pending request (Q11). They stay pending.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.close@softxpertdev.com (any account with a customer-deactivated address whose earlier items have automatic Discard requests) and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Click SETTINGS → Billing & Subscription → Close Account
4. Tick the 3 instruction checkboxes, click "Close Account", enter the reason "QA PSM-12734" and confirm
5. Open https://operatorbeta.postscanmail.com/ as anaheim-admin@softxpertdev.com → Search Mail → barcode 859624 → History

**Expected Results:** The automatic Discard request of 859624 is cancelled after the closure; the item has no pending request.

**Actual Results:** The Discard (operation 20824234, created 2026-11-25 12:29:43 at the deactivation) is still "Recycle Pending" (status 9, no cancellation, not completed) after the closure at 13:14:47 UTC and 90 s later.

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-25; Operator https://operatorbeta.postscanmail.com/

**Reproducibility:** Seen once (one disposable account; closing is irreversible)
**Severity:** Medium · **Priority:** Normal
**Related Test Case(s) / Requirement(s):** TC-58 (PSM-T38466) · AC-16 (close account), Q11
**Technical Details:** POST /accounts/814126/actions/close-account → 200 at 13:14:47Z (success, no errors[].uuid). DB mail_operation 20824234: last_status_id 9, mail_operation_cancellation_id NULL, completed_at NULL. Item 6183215 is_trashed = 1.
**Suggested assignee / Caused By:** The PSM-12734 developer (Development sub-tasks PSM-12736 / PSM-12801) — confirm the name in Jira before filing
**Status:** Withdrawn 2026-11-25 — as designed (tester)

---

## D67 — [Mailbox][API] A Pickup request is accepted for a mail item of a deactivated store subscription

**Title:** [Mailbox][API] A Pickup request is accepted for a mail item of a deactivated store subscription

**Description:** The Mailbox UI blocks Pickup on a covered item with "Action Not Allowed", but the API accepts it and creates a real Pickup Pending request for the Operator.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.multi@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Open https://appbeta.postscanmail.com/mail/inbox, tick 859336 (Anaheim, CA — address deactivated 2026-11-12, item assigned 2026-11-16) → Mail Handling ▾ → Pickup → "Action Not Allowed" (UI OK)
4. In DevTools → Application → Local Storage copy auth_token
5. Send POST https://ml-api-beta.maillabs.com/api/v2/items/actions/pickup with header Authorization: Bearer <token> and body {"ids":[6182926]}
6. Open https://operatorbeta.postscanmail.com/ as anaheim-admin@softxpertdev.com → Search Mail → 859336 → History

**Expected Results:** HTTP 422 "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."; no request is created.

**Actual Results:** HTTP 200 {"data":[6182926]} at 13:17:13 UTC; the item gets status 22 "Pickup Pending" (mail_operation 20824246, site 101) and appears for the Operator. (Cancelled afterwards with cancel-pickup.)

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-25

**Reproducibility:** Seen once (request cancelled right after)
**Severity:** High · **Priority:** High
**Related Test Case(s) / Requirement(s):** TC-67 (PSM-T38475) · AC-05, Q6
**Technical Details:** POST /items/actions/pickup {"ids":[6182926]} → 200 (success, no errors[].uuid). Logs: browser-sessions/api-143556-9fbe/logs/r2-t67-pickup.log, r2-t67-history-after.log.
**Suggested assignee / Caused By:** The PSM-12734 developer (Development sub-tasks PSM-12736 / PSM-12801) — confirm the name in Jira before filing
**Status:** Filed 2026-11-25 (assignee nader.hany)

---

## D68 — [Mailbox][API] Return, Consolidate and Transfer on a mail item of a deactivated store subscription return unrelated errors instead of 422 "Action Not Allowed"

**Title:** [Mailbox][API] Return, Consolidate and Transfer on a mail item of a deactivated store subscription return unrelated errors instead of 422 "Action Not Allowed"

**Description:** The API refuses these operations on a covered item, but with misleading errors ("subscription is suspended", "Action not permitted") instead of the story message.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.multi@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Copy auth_token from Local Storage
4. Send POST https://ml-api-beta.maillabs.com/api/v2/items/actions/return {"ids":[6182926],"comment":"qa"}
5. Send PATCH …/items/actions/mark-for-consolidation {"ids":[6182926]}
6. Send POST …/items/actions/transfer {"ids":[6182926],"to_user_id":806713}

**Expected Results:** HTTP 422 with "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."

**Actual Results:** return → 400 code 9426 "This account store subscription is suspended." (uuid 85707660-e8d2-11f1-a5fa-bbd189284d1d); mark-for-consolidation → 400 code 9426 (uuid 867cef60-e8d2-11f1-85cd-ffcc5103cbcf); transfer → 403 code 48 "Action not permitted" (uuid 85f367a0-e8d2-11f1-86d7-293864c139a1). 2026-11-25 ~13:17 UTC.

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-25

**Reproducibility:** Always (1 call each)
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-67 (PSM-T38475) · Q6
**Technical Details:** Logs: browser-sessions/api-143556-9fbe/logs/r2-t67-return.log, r2-t67-consol.log, r2-t67-transfer.log. The subscription is Unsubscribed (6), not suspended.
**Suggested assignee / Caused By:** The PSM-12734 developer (Development sub-tasks PSM-12736 / PSM-12801) — confirm the name in Jira before filing
**Status:** Cancelled by the tester 2026-11-26 (split into PSM-12816 / PSM-12817; Transfer API not conclusive)

---

## D69 — [Mailbox][API] A mail item of a closed store subscription can be discarded through the API although the screen blocks it

**Title:** [Mailbox][API] A mail item of a closed store subscription can be discarded through the API although the screen blocks it

**Description:** The Mailbox screen blocks Discard on items of a closed subscription, but the server accepts the same request sent directly to the API and creates a real Discard request that the customer can no longer cancel.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.multi@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Find 116522 (Albuquerque, NM — the Manager closed only the Albuquerque subscription on 2026-11-26 14:06:46 UTC; item assigned 14:07:02)
4. Tick it → Discard → "Action Not Allowed" (correct)
5. Send POST https://ml-api-beta.maillabs.com/api/v2/items/actions/recycle {"ids":[6185941],"ddc":0} with the auth_token
6. Try POST …/items/actions/cancel-recycle {"ids":[6185941]}

**Expected Results:** 422 with the subscription message; no Discard request.

**Actual Results:** 200; Discard request created (op 20827511); cancel-recycle → 401 code 9431 "Account store subscription is not active" (uuid 0dbf6ab0-e9ad-11f1-b2f1-9be2cc36f7bd).

**Attachments:** `04_Execution/execu_2026-11-26_14-10/browser-sessions/upd-mgrclose/screenshots/116522-discard.png`

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-26

**Reproducibility:** Seen 1/1 (not repeated: each attempt creates a Discard the customer cannot cancel)
**Severity:** High · **Priority:** High
**Related Test Case(s) / Requirement(s):** TC-68 (PSM-T38476), TC-19 · AC-05
**Technical Details:** POST /items/actions/recycle 2026-11-26T15:21:17Z → 200; DB mail_operation 20827511 operation 10 status 9.
**Suggested assignee / Caused By:** nader.hany
**Status:** Filed 2026-11-26 (assignee nader.hany)

---

## D70 — [Mailbox][API] Open & Scan on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Title:** [Mailbox][API] Open & Scan on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Description:** The server refuses Open & Scan but with 400 code 9426 "This account store subscription is suspended." instead of 422 and the story message (visible when the store 1583 option is off; with it on: 403 code 123, K1).

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.pickup@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. Operator → Settings → Advanced Settings: untick "Require USPS Form 1583 for Mail Operations" (Anaheim)
4. POST /items/actions/open {"ids":[6186376]}

**Expected Results:** 422 with the subscription message

**Actual Results:** 400 code 9426 (uuid 1e9c0020-e9b0-11f1-a54c-4fa3210720cf)

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-26

**Reproducibility:** Always
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-66 (PSM-T38474)
**Technical Details:** 2026-11-26T15:43:27Z
**Suggested assignee / Caused By:** nader.hany
**Status:** Filed 2026-11-26 (assignee nader.hany)

---

## D71 — [Mailbox][API] Return to Sender on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Title:** [Mailbox][API] Return to Sender on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Description:** Return refused with 400 code 9426 instead of 422 + story message.

**Steps To Reproduce:**
1. POST /items/actions/return {"ids":[6186376],"comment":"qa"}

**Expected Results:** 422

**Actual Results:** 400 code 9426 (uuid 1f84f1c0-e9b0-11f1-a023-715e26d32b06)

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-26

**Reproducibility:** Always
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-21, TC-67
**Technical Details:** 2026-11-26T15:43:28Z
**Suggested assignee / Caused By:** nader.hany
**Status:** Filed 2026-11-26 (assignee nader.hany)

---

## D72 — [Mailbox][API] Consolidate on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Title:** [Mailbox][API] Consolidate on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Description:** Consolidate refused with 400 code 9426 instead of 422 + story message.

**Steps To Reproduce:**
1. PATCH /items/actions/mark-for-consolidation {"ids":[6186376]}

**Expected Results:** 422

**Actual Results:** 400 code 9426 (uuid 1faca160-e9b0-11f1-b64b-fb3834def84d)

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-26

**Reproducibility:** Always
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-23, TC-67
**Technical Details:** 2026-11-26T15:43:28Z
**Suggested assignee / Caused By:** nader.hany
**Status:** Filed 2026-11-26 (assignee nader.hany)

---

## D73 — [Mailbox][API] Shred on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Title:** [Mailbox][API] Shred on a mail item of a deactivated store subscription is refused with "subscription is suspended" instead of the subscription message

**Description:** Shred refused with 400 code 9426 instead of 422 + story message.

**Steps To Reproduce:**
1. POST /items/actions/shred {"ids":[6186376],"ddc":0}

**Expected Results:** 422

**Actual Results:** 400 code 9426 (uuid 2026e260-e9b0-11f1-9c5e-63d59cd2064f)

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-26

**Reproducibility:** Always
**Severity:** Low · **Priority:** Low
**Related Test Case(s) / Requirement(s):** TC-20, TC-67
**Technical Details:** 2026-11-26T15:43:29Z
**Suggested assignee / Caused By:** nader.hany
**Status:** Filed 2026-11-26 (assignee nader.hany)

---

## D74 — [Mailbox][API] Forward (ship) on a mail item of a deactivated store subscription crashes with 500 "Unknown error" instead of 422

**Title:** [Mailbox][API] Forward (ship) on a mail item of a deactivated store subscription crashes with 500 "Unknown error" instead of 422

**Description:** POST /items/actions/ship on a covered item crashes with 500 on automated-label (Anaheim) and manual-label (Port & Parcel) stores; no shipment is created.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login
2. Log in with qa.psm12734.pickup@softxpertdev.com and the shared beta test password; close the 2FA and "Share Your Feedback" popups
3. POST /items/actions/ship {"destination_id":106802,"is_insured":0,"method_id":106,"ddc":0,"insurance":0,"is_documents_only":0,"ids":[6186377]} (and [6186404] on Port & Parcel)

**Expected Results:** 422 with the subscription message

**Actual Results:** 500 code 10 "Unknown error" (uuids 3f4e6c30-e9b3-11f1-b83f-850034f7b184, cb3b61a0-e9b4-11f1-aa32-e7760d26785c)

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-26

**Reproducibility:** Always (2/2)
**Severity:** Medium · **Priority:** Medium
**Related Test Case(s) / Requirement(s):** TC-17, TC-67
**Technical Details:** 2026-11-26T16:05:49Z / 16:16:54Z
**Suggested assignee / Caused By:** Nada Rabea
**Status:** Filed 2026-11-26 (assignee Nada Rabea)

---

## D75 — [Mailbox][Manager][Operator] Deactivating or closing a store subscription on an old account fails with 500 "Unknown error" after about 100 seconds

**Title:** [Mailbox][Manager][Operator] Deactivating or closing a store subscription on an old account fails with 500 "Unknown error" after about 100 seconds

**Description:** On old accounts (123888, 377) customer deactivation, Manager close and Operator close of one subscription hang ~100 s and fail with 500 / time out; works on new accounts; updating the card does not help.

**Steps To Reproduce:**
1. samai.gomez → Settings → Manage Addresses → Enterprise, AL → Deactivate
2. or Manager Close Account → Enterprise only
3. or Operator close

**Expected Results:** Address deactivated in seconds

**Actual Results:** 500 code 10 after ~100 s (uuids dc6f8fb0-e9c0-11f1-b067-07c0c3fca49f, 41422860-e9bb-11f1-a68b-059e3c9abf1f)

**Attachments:** see Technical Details

**Environments:** Beta – Mailbox https://appbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2; Chrome (Playwright); 2026-11-26

**Reproducibility:** Always on old accounts
**Severity:** High · **Priority:** High
**Related Test Case(s) / Requirement(s):** TC-10, TC-11, TC-79
**Technical Details:** 2026-11-26 16:35–17:43 UTC
**Suggested assignee / Caused By:** nader.hany
**Status:** Filed 2026-11-26 (assignee nader.hany)
