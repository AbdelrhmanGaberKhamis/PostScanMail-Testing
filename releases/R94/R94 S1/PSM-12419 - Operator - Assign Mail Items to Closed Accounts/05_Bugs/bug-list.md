# PSM-12419 — Bug list

Runs: execu_2026-11-02_18-31-29 + execu_2026-11-02_19-44-52 (beta). Nothing filed in Jira. Template order: Title / Description / Steps To Reproduce / Expected Results / Actual Results / Attachments / Environments + extras.

| ID | Title | Severity | Priority | Scope | Related TC | Jira | Status |
|---|---|---|---|---|---|---|---|
| D37 | [Operator][Assign Mail] Mailbox number is cut off in the recipient dropdown at mobile width (390 px) when the "Closed" label is shown | Medium | Medium | Story | PSM-T38034 TC-59 | — | Fixed — re-tested 2026-11-05 (PASS) |
| D38 | [Operator][Figma] Upload By Customer: "Closed" label colours, column widths and divider lines do not match Figma frame 1965-1339 | Low | Low | Story | PSM-T38036 TC-61 | — | Withdrawn — design wrong, system colours apply |
| D39 | [Operator][Reports] Closed Accounts column is labelled "New Items After Closing" instead of "Assign after closing" (Figma 1965-1010) | Low | Low | Story | PSM-T38039 TC-63 | — | Withdrawn — out of scope (another story) |
| D47 | [Operator][Notifications] A push notification is dispatched when mail is assigned to a Closed account (no notification expected) | Medium | Medium | Story | PSM-T38007 TC-32 | [PSM-12603](https://softxpert.atlassian.net/browse/PSM-12603) | Fixed — re-tested 2026-11-05 (PASS) |
| D48 | [Operator][Notifications] A push notification event is dispatched for mail assigned to a Closed account (AC-G03: no push), confirm | Medium | Medium | Story | PSM-T38007 TC-32 | — | Merged into D47 / PSM-12603 (fixed together) |
| D40 | [Operator][Login] Wrong password returns HTTP 500 "Unknown error" from the operator auth API | Medium | Medium | Outside story | PSM-T38028 TC-53 | [PSM-12601](https://softxpert.atlassian.net/browse/PSM-12601) | Filed (live bug) |
| D41 | [Operator][Customers] Reopen Account submits an invalid stored email and fails with 422; the Email field is disabled until the request fails | Low | Low | Outside story | PSM-T38014 TC-39 | — | Withdrawn — out of scope |
| D42 | [Operator][Customers] Customer profile shows "Closed By: undefined undefined" for a Closed account | Low | Low | Outside story | PSM-T38014 TC-39 | — | Withdrawn — not reproducible (5 Closed accounts checked) |
| D43 | [Operator][Assign Mail] Carrier logos do not load (net::ERR_BLOCKED_BY_ORB) — broken image next to USPS/UPS | Low | Low | Outside story | PSM-T38002 TC-27 | — | Withdrawn — OK on other servers, out of scope |
| D44 | [Operator][Assign Mail] Two contradictory error toasts when the item was already assigned in another tab | Low | Low | Outside story | PSM-T38022 TC-47 | [PSM-12602](https://softxpert.atlassian.net/browse/PSM-12602) | Filed (live bug) |
| D45 | [Operator][Upload By Customer] Weight shown as 1 oz in the form is saved as 1.28 oz (candidate — needs confirmation) | Low | Low | Outside story | PSM-T37999 TC-24 | — | Candidate — re-verify |
| D46 | [Operator] Console error "WebSocket is already in CLOSING or CLOSED state" on every logout | Low | Low | Outside story | PSM-T38026 TC-51 | — | Draft — not filed |

## D37 — [Operator][Assign Mail] Mailbox number is cut off in the recipient dropdown at mobile width (390 px) when the "Closed" label is shown

**Title:** [Operator][Assign Mail] Mailbox number is cut off in the recipient dropdown at mobile width (390 px) when the "Closed" label is shown

**Description:** In the Assign Mail item popup, the new red "Closed" label is added to the right-hand column of each recipient row. At 390 px the column does not wrap, so the mailbox number is clipped (29590 shows as "2959").

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Set the browser to device mode 390 × 844 (Chrome DevTools > Toggle device toolbar > iPhone 12 Pro)
4. Click "Assign Mail" in the left menu (https://operatorbeta.postscanmail.com/mail/assign-mail) — Pending tab
5. Click any pending item card to open the item popup
6. In "Mailbox or Recipient Name" type 29590
7. Look at the right side of the rows "`Nicola Tewhare" and "Tewhare Publishing"

**Expected Results:** Recipient name, the red "Closed" label and the full mailbox number "29590" fit inside the dropdown width.

**Actual Results:** The number shows as "2959": the right column (.col-4.text-right.text-nowrap) is 88 px wide but its content is 104 px and runs past the dropdown edge (336 px vs 331 px). Desktop 1024/1366/1440 is fine.

**Attachments:** [assign-ui-183129-4d26-tc59-mobile-dropdown-zoom-number-clipped.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/assign-ui-183129-4d26-tc59-mobile-dropdown-zoom-number-clipped.png), [assign-ui-183129-4d26-tc59-mobile-390x844-29590.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/assign-ui-183129-4d26-tc59-mobile-390x844-29590.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Medium

**Priority:** Medium

**Related Test Case(s) / Requirement(s):** PSM-T38034 (TC-59) — REQ-03

**Technical Details:** CSS: .col-4.text-right.text-nowrap width 88 px, content 104 px; no console errors.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D38 — [Operator][Figma] Upload By Customer: "Closed" label colours, column widths and divider lines do not match Figma frame 1965-1339

**Title:** [Operator][Figma] Upload By Customer: "Closed" label colours, column widths and divider lines do not match Figma frame 1965-1339

**Description:** The Status column and Closed label exist, but the label uses the Bootstrap alert-danger colours and the grid uses four equal columns instead of the Figma layout.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/ at 1440 × 900
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Upload New Mail" in the left menu, then the "Upload By Customer" tab (https://operatorbeta.postscanmail.com/mail/upload-mail/customer)
4. Type 29590 in the Search box ("Name or Mailbox") and press Enter
5. Compare the "`Nicola Tewhare" row with Figma frame 1965-1339 (https://www.figma.com/design/oyfuaFqDlZ72OASHFyjsXu/PSM-Operator-web?node-id=1965-1339)

**Expected Results:** Figma: "Closed" in red text (~#D23741) on a very light pink pill (~#FAEAEB); Mailbox column widest (~33%), Customer ~27%, Status ~27%, narrow upload-icon column at the right edge; light grey divider lines.

**Actual Results:** Label text #721C24 on #F8D7DA (Bootstrap alert-danger); four equal columns (~293 px each at 1440): Status starts at x=833 (Figma ~947), upload icon at x=1125 (Figma ~1269); header/row divider lines are solid #CFCFCF instead of the lighter two-tone grey of the design.

**Attachments:** [ubc-ui-183129-4d26-s11-tc61-ui-check-actual.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/ubc-ui-183129-4d26-s11-tc61-ui-check-actual.png), [ubc-ui-183129-4d26-s11-tc61-ui-check-baseline.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/ubc-ui-183129-4d26-s11-tc61-ui-check-baseline.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38036 (TC-61) — AC-26

**Technical Details:** Computed styles: color rgb(114,28,36), background rgb(248,215,218), border-radius 12px.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D39 — [Operator][Reports] Closed Accounts column is labelled "New Items After Closing" instead of "Assign after closing" (Figma 1965-1010)

**Title:** [Operator][Reports] Closed Accounts column is labelled "New Items After Closing" instead of "Assign after closing" (Figma 1965-1010)

**Description:** The Closed Accounts report column that counts items assigned after closing has a different label from the design. It may be an intended rename — confirm with the PO/designer before filing.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Reports" in the top menu, then "Closed Accounts" in the left menu (https://operatorbeta.postscanmail.com/reports/closed-accounts)
4. Read the header of the column after "Total mail items"

**Expected Results:** Header "Assign after closing" (Figma 1965-1010).

**Actual Results:** Header "New Items After Closing" (wraps onto two lines). The count itself is correct (0 → 5 → 7 for mailbox 29590 as items were assigned).

**Attachments:** [assign-flow-183129-4d26-tc30-63-ui-check-actual.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/assign-flow-183129-4d26-tc30-63-ui-check-actual.png), [assign-flow-183129-4d26-tc30-63-ui-check-baseline.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/assign-flow-183129-4d26-tc30-63-ui-check-baseline.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38039 (TC-63) — AC-G02

**Technical Details:** API field new_items_after_closing_count.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D47 — [Operator][Notifications] A push notification is dispatched when mail is assigned to a Closed account (no notification expected)

**Title:** [Operator][Notifications] A push notification is dispatched when mail is assigned to a Closed account (no notification expected)

**Description:** Assigning mail to a Closed-account recipient succeeds, but the AssignedItemsEvent listener never completes, so no New Mail Delivered email is sent or queued (AC-22 / AC-G03: only the email is sent). After the account is reopened the same assignment sends the email at once. Also, a PushNotificationEvent is dispatched for the Closed account although no push is expected (former D48, fixed together).

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Assign Mail" (https://operatorbeta.postscanmail.com/mail/assign-mail) and open any Pending item card
4. In "Mailbox or Recipient Name" search a Closed account whose owner has an email (in this run: mailbox 17167 "??Sammy Dean", account 2670, before it was reopened), select it, choose Carrier USPS and click "Assign"
5. Open https://ml-api-beta.maillabs.com/developer-dashboard and log in as admin
6. Open Logs > Email, filter Subject "New Mail" and the minutes after the assignment, click Get
7. Open Logs > Queued Events for the complete-assign request id (here 8a563e94706e89922bbc3b777bdc99b781d8786b)

**Expected Results:** One "PostScan Mail - New Mail Delivered" email for the item is sent to the account owner (AC-22, AC-G03).

**Actual Results:** No email row for item 6181304 (Mail ID 858271) to any address between 16:37 and 16:42 UTC; AssignedItemsEvent / ActionEvent show "Before job processing" 3 times and never "After job processing". The control assignment after reopen (item 6181303, 16:42:52) sent the email at 16:42:53.

**Attachments:** [deleted-email-194452-eb26-tc31-11-email-new-mail-163700-164252.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/deleted-email-194452-eb26-tc31-11-email-new-mail-163700-164252.png), [deleted-email-194452-eb26-tc31-06-queued-events-assign-request.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/deleted-email-194452-eb26-tc31-06-queued-events-assign-request.png), [deleted-email-194452-eb26-tc31-12-email-new-mail-163700-164300-control.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/deleted-email-194452-eb26-tc31-12-email-new-mail-163700-164300-control.png), [deleted-email-194452-eb26-tc31-queued-events-assign-request.log](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/deleted-email-194452-eb26-tc31-queued-events-assign-request.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Medium

**Priority:** Medium

**Related Test Case(s) / Requirement(s):** PSM-T38007 (TC-32) — AC-22, AC-G03

**Technical Details:** Request 8a563e94706e89922bbc3b777bdc99b781d8786b; AssignedItemsEvent 6ae8bc56ed8c7 (AssignedCompletedListener, userId 2976) retried 3 times without "After"; no exception log. Caveat: the owner email at that time was "stakieddine" (invalid), but invalid addresses normally produce "Failed" rows, and none exists.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D48 — [Operator][Notifications] A push notification event is dispatched for mail assigned to a Closed account (AC-G03: no push), confirm

**Title:** [Operator][Notifications] A push notification event is dispatched for mail assigned to a Closed account (AC-G03: no push), confirm

**Description:** The PO answer (AC-G03) says only the email is sent for a Closed account, with no push or in-app notice. The assignment to Closed account 2670 dispatched a PushNotificationEvent for the owner. No push row was stored (the user has no registered device), so delivery could not be proven.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Assign a Pending item to a Closed-account recipient (e.g. mailbox 17167 before reopen) as in D47
4. Open https://ml-api-beta.maillabs.com/developer-dashboard (admin) > Logs > Queued Events for that complete-assign request id

**Expected Results:** No PushNotificationEvent for a Closed account.

**Actual Results:** PushNotificationEvent 6ae8bc5704619 dispatched at 16:37:43 with item_ids "6181304", userIdArr [2976].

**Attachments:** [deleted-email-194452-eb26-tc31-07-queued-events-assign-request-p2.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/deleted-email-194452-eb26-tc31-07-queued-events-assign-request-p2.png), [deleted-email-194452-eb26-tc31-06-queued-events-assign-request.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/deleted-email-194452-eb26-tc31-06-queued-events-assign-request.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1 (candidate — confirm before filing)

**Severity:** Medium

**Priority:** Medium

**Related Test Case(s) / Requirement(s):** PSM-T38007 (TC-32) — AC-22, AC-G03

**Technical Details:** DB push_notification / notification: no rows for users 4194/2976 after the assignments (no device registered).

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D40 — [Operator][Login] Wrong password returns HTTP 500 "Unknown error" from the operator auth API

**Title:** [Operator][Login] Wrong password returns HTTP 500 "Unknown error" from the operator auth API

**Description:** Logging in to the Operator portal with an existing email and a wrong password makes the auth endpoint answer 500 instead of a 4xx credentials error. The UI still shows "Invalid email or password."

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "stephanie@softxpertdev.com" (an existing operator) and a wrong password, e.g. "wrong-pass-1"
3. Click "Log in"
4. Open DevTools > Network and look at POST https://ml-api-beta.maillabs.com/api/v2/operators/actions/auth

**Expected Results:** 401 or 422 with an invalid-credentials error; no server error.

**Actual Results:** HTTP 500 {"status":0,"errors":[{"code":10,"msg":"Unknown error"}]}; console "Failed to load resource … 500". Reproduced on stephanie@ and zitlalli@.

**Attachments:** [auth-authz-183129-4d26-tc53-stephanie-login-invalid.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/auth-authz-183129-4d26-tc53-stephanie-login-invalid.png), [auth-authz-183129-4d26-tc53-invalid-login-500.log](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/auth-authz-183129-4d26-tc53-invalid-login-500.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 2/2

**Severity:** Medium

**Priority:** Medium

**Related Test Case(s) / Requirement(s):** PSM-T38028 (TC-53) — AC-20 — outside PSM-12419 scope

**Technical Details:** POST /api/v2/operators/actions/auth → 500 code 10 "Unknown error".

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D41 — [Operator][Customers] Reopen Account submits an invalid stored email and fails with 422; the Email field is disabled until the request fails

**Title:** [Operator][Customers] Reopen Account submits an invalid stored email and fails with 422; the Email field is disabled until the request fails

**Description:** For a Closed account whose stored email is not a valid address, the Reopen Account dialog sends the request anyway and only then lets the operator edit the email.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Customers" and search a Closed account whose email is not a valid address (account 2670 / mailbox 17167 had "stakieddine" before it was reopened in this run)
4. Click the customer row, then "Reopen Account"
5. In the dialog (Email field disabled) click "Reopen Account"

**Expected Results:** The dialog validates the email first or lets the operator edit it from the start; no 422 round-trip.

**Actual Results:** POST /api/v2/service-sites/101/accounts/2670/actions/reopen-account → 422 "The email must be a valid email address." (console error); only then the field becomes editable with "Invalid email address."

**Attachments:** [reopen-edge-183129-4d26-tc39-tab2-reopen-result.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/reopen-edge-183129-4d26-tc39-tab2-reopen-result.png), [reopen-edge-183129-4d26-tc39-reopen-account-422.log](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/reopen-edge-183129-4d26-tc39-reopen-account-422.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38014 (TC-39) — AC-G09 — outside PSM-12419 scope

**Technical Details:** 422 {"validation":{"email":["The email must be a valid email address."]}}

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D42 — [Operator][Customers] Customer profile shows "Closed By: undefined undefined" for a Closed account

**Title:** [Operator][Customers] Customer profile shows "Closed By: undefined undefined" for a Closed account

**Description:** The Account panel of a Closed customer shows "undefined undefined" when the closer is unknown.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Customers", search a Closed customer with no recorded closer (e.g. mailbox 17167 before reopen)
4. Open the customer profile and look at the Account panel "Closed By" line

**Expected Results:** The closer's name, or "N/A" / "-".

**Actual Results:** "Closed By: undefined undefined".

**Attachments:** [reopen-edge-183129-4d26-tc39-tab2-customer-2670-closed.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/reopen-edge-183129-4d26-tc39-tab2-customer-2670-closed.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38014 (TC-39) — AC-G09 — outside PSM-12419 scope

**Technical Details:** Front-end renders first/last name of a null closer.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D43 — [Operator][Assign Mail] Carrier logos do not load (net::ERR_BLOCKED_BY_ORB) — broken image next to USPS/UPS

**Title:** [Operator][Assign Mail] Carrier logos do not load (net::ERR_BLOCKED_BY_ORB) — broken image next to USPS/UPS

**Description:** Carrier icons in the item popup and Mail Management are blocked by the browser, so a broken image shows next to the carrier name.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Returned" in the left menu (https://operatorbeta.postscanmail.com/mail/returned-mail)
4. Click any card that has a carrier (e.g. Mail ID 857598)
5. Look at the Carrier field and DevTools > Network

**Expected Results:** Carrier logos load.

**Actual Results:** GET https://ml-api-beta.maillabs.com/api/v2/item-carriers/{1,2,3,4,5}/image fail with net::ERR_BLOCKED_BY_ORB; broken image icon.

**Attachments:** [assign-flow-183129-4d26-tc27-after-assign-toast.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/assign-flow-183129-4d26-tc27-after-assign-toast.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38002 (TC-27) — AC-04, AC-13, AC-14 — outside PSM-12419 scope

**Technical Details:** Likely wrong Content-Type on the image response (ORB blocks non-image MIME).

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D44 — [Operator][Assign Mail] Two contradictory error toasts when the item was already assigned in another tab

**Title:** [Operator][Assign Mail] Two contradictory error toasts when the item was already assigned in another tab

**Description:** When an item is assigned in another tab, clicking Assign shows both a generic failure and the correct "already assigned" message.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Open https://operatorbeta.postscanmail.com/mail/assign-mail in two tabs and open the same Pending card in both
4. In tab 2 select any recipient and click "Assign"
5. In tab 1 type 29590, select "`Nicola Tewhare" and click "Assign"

**Expected Results:** Only "1 item has already been assigned."

**Actual Results:** "Mail could not be assigned. Please try again later." appears together with "1 item has already been assigned." (API 403 code 91).

**Attachments:** [assign-flow-183129-4d26-tc47-tab1-after-assign.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/assign-flow-183129-4d26-tc47-tab1-after-assign.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38022 (TC-47) — AC-16 — outside PSM-12419 scope

**Technical Details:** POST /operations/actions/complete-assign → 403 {"code":91,"msg":"Operation not allowed"}.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D45 — [Operator][Upload By Customer] Weight shown as 1 oz in the form is saved as 1.28 oz (candidate — needs confirmation)

**Title:** [Operator][Upload By Customer] Weight shown as 1 oz in the form is saved as 1.28 oz (candidate — needs confirmation)

**Description:** The default envelope weight in the Upload By Customer form is 0 lb 1 oz, but the saved item weight is 0.08 lb (1.28 oz). The bundle sends no weight when it equals the default, so the server default may differ from the form default.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Click "Upload New Mail" > "Upload By Customer", search 29590 and click the upload icon of "`Nicola Tewhare"
4. Choose "Envelope", click Browse and attach any image (weight pre-fills 0 lbs 1 oz, carrier USPS)
5. Click "Upload & Assign"
6. Open "Mail Management" > "Search Mail" and search the new Mail ID (858382 in this run)

**Expected Results:** Weight 1 oz.

**Actual Results:** Weight 1.28 oz (API item_mail.weight 0.08 lb).

**Attachments:** [assign-flow-183129-4d26-tc24-mail-management-858382.png](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/assign-flow-183129-4d26-tc24-mail-management-858382.png)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1 (candidate — confirm before filing)

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T37999 (TC-24) — AC-04, AC-13, AC-14 — outside PSM-12419 scope

**Technical Details:** Front-end nulls envelope_weight_array[] when it equals DEFAULT_ENVELOP_WEIGHT_LB; server default 0.08 lb.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.

---

## D46 — [Operator] Console error "WebSocket is already in CLOSING or CLOSED state" on every logout

**Title:** [Operator] Console error "WebSocket is already in CLOSING or CLOSED state" on every logout

**Description:** Logging out of the Operator portal always logs a WebSocket console error from the app bundle.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/
2. Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"
3. Open https://operatorbeta.postscanmail.com/mail/upload-mail/customer
4. Open DevTools > Console
5. Click "anaheim admin" (user menu) > "Log out"

**Expected Results:** No console errors.

**Actual Results:** [ERROR] WebSocket is already in CLOSING or CLOSED state. (672.8c0ec2ba8e7caa56.js) on all 4 logouts.

**Attachments:** [auth-authz-183129-4d26-tc51-console.log](../04_Execution/execu_2026-11-02_19-44-52/bugs/../../execu_2026-11-02_18-31-29/bugs/screenshots/auth-authz-183129-4d26-tc51-console.log)

**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC

**Reproducibility:** 1/1

**Severity:** Low

**Priority:** Low

**Related Test Case(s) / Requirement(s):** PSM-T38026 (TC-51) — REQ-01 — outside PSM-12419 scope

**Technical Details:** Socket closed twice on logout.

**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.
