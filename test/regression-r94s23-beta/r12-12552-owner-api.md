Target: https://appbeta.postscanmail.com/login
Type: R94 regression — PSM-12552 owner summaries + API (smoke TC-01/02/04/25)
env: beta

# Regression run rules (R94 S2 + R94 S3 regression on BETA, 2026-12-02)
- This is a REGRESSION re-run of already-tested stories. Run ONLY the R-lines listed under "Cases to run", in the listed order. Every other TC in the reference files below is OUT OF SCOPE — skip it.
- For each R-line, the procedure is the matching TC section in the story spec files (reference below) and the full steps / expected results in the story's cases JSON. When a section names accounts, items, barcodes or mailbox numbers from the original run, REPLACE them with the DATA block of this file. Original data (qa.psm12534.* etc.) is used only where the DATA block says so.
- Business rules that CHANGED after the story runs (they override the reference files):
  - PSM-12734 (tester 2026-11-26): on a closed/deactivated/unsubscribed store subscription, Move to folder, Star (favorite), Download and Email as PDF are ALLOWED (UI + API) on items assigned before AND after the deactivation; every other operation is restricted for both. The old K1 (403 code 123 consent) is FIXED: the API now rejects a restricted operation with **422 code 9499** (PSM-12810, 12813–12819, 12834 retested fixed 2026-12-01/02). Transfer of a covered item shows the subscription restriction, not "no active mailboxes".
  - PSM-12707: an operator-closed or Manager-closed subscription keeps its items with NO Discard requests (PSM-12534); a customer unsubscribe/close creates automatic Discard - Pending requests.
- Data you may change: ONLY the accounts in your DATA block (destructive steps approved by the tester for them). Never touch other accounts, team accounts (mona/nada/Rafik/Amr/Mostafa or containing "team"), or another executor's accounts. Never create accounts, never pay.
- Developer dashboard: logs only (Queued Events, Email, Automation Triggers). NEVER run any command (Renew Storage etc.) unless your DATA block explicitly allows a specific command for a specific accountId.
- Beta is slow (page loads up to 60–150 s, occasional 500 on /login): wait; ONE retry = infra. Close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups.
- Every console error / failed network call is a defect except known noise (404 on item images / store logo / favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me). Screenshot every case (pass and fail). For every failure record the request, the HTTP status + body, errors[].uuid and the UTC time.
- Verdict per R-line: PASS / FAIL (defect, with evidence) / BLOCKED (reason) / QUESTION (expected looks wrong vs the rules — give what you observed). Return a table: R-id | Zephyr key | verdict | one-line evidence (ids, values, times).
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail | user:<customerEmail>> <METHOD> "<path>" ['<json>'] > "<SESSION_DIR>/logs/<name>.log"` (base https://ml-api-beta.maillabs.com/api/v2). Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"` (SELECT only). Passwords: environments/beta.json defaults.password (all qa.r94reg.* accounts use it).

## Cases to run (9)
- R-TC-04 (PSM-T38380) — [Mailbox][Functional] check that user should see the generated AI summary on the item details screen after requesting it
- R-TC-01 (PSM-T38377) — [Mailbox][Functional] check that the system should not send an "AI Summary Ready" push notification when user requests an AI summary on a scanned item
- R-TC-02 (PSM-T38378) — [Mailbox][Functional] check that the system should not create an in-app notification when an AI summary is ready
- R-TC-03 (PSM-T38379) — [Mailbox][Functional] check that the system should not send an "AI summary ready" email when an AI summary is ready
- R-TC-05 (PSM-T38381) — [Mailbox][Functional] check that the system should not send any ready notification when user re-summarizes an item
- R-TC-11 (PSM-T38387) — [Mailbox][Functional] check that the system should not send any notification when AI summary generation fails or is refused
- R-TC-25 (PSM-T38401) — [Mailbox][API] check that the system should return the summary on the item and queue no PushNotificationEvent after an AI summary request
- R-TC-27 (PSM-T38403) — [Mailbox][API] check that the system should reject an AI summary request for another account's item and send no notification
- R-TC-28 (PSM-T38404) — [Mailbox][API] check that the system should return 401 for an AI summary request with no token or an expired token

## DATA
Existing accounts of the PSM-12552 run (non-destructive: AI summary requests, scans, notifications): aiowner = abdelrhman@softxpertdev.com (account 600811), owner/subuser of account 377 as in the reference. Use scanned items of aiowner that have NO AI summary yet (find them in the Inbox); if none is left, request Open & Scan on an unscanned item first and wait for the scan (operator anaheim-admin@ may complete it in Operator → Requests), or mark BLOCKED. AI summary fees on aiowner are accepted by the tester.
Cross-check push/email via the developer dashboard Logs (read-only) and DB (`push_notification`, SELECT only).



# Reference — test/psm-12552/a-owner-summary.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com
env: beta
Type: PSM-12552 Zephyr execution (story: Stop Sending Push Notifications When an AI Summary Is Ready)

# Run rules for every scenario in this file
- Login handles (from TEST_DATA / environments/beta.json roles): **aiowner** = Mailbox owner abdelrhman@softxpertdev.com (account 600811, user 577211); **owner** = tj@softxpertdev.com (account 377); **subuser** = mollylgreene@softxpertdev.com (account 377); **operatorAdmin** = anaheim-admin@softxpertdev.com (Operator portal https://operatorbeta.postscanmail.com); **devdash** = Developer dashboard https://ml-api-beta.maillabs.com/developer-dashboard. Wherever a step says "owner account (beta): abdelrhman@…" use aiowner. Never print passwords or tokens.
- Developer dashboard is READ-ONLY: only open Logs pages (Queued Events, Email, Automation Triggers). NEVER click/run anything under Commands or any button that changes data.
- Close the "2FA recommendation" and "Share Your Feedback" popups when shown.
- For EVERY scenario record in your report: the exact start and end time (with timezone), the item id(s) and barcode(s) used, and the URL of each screen. The orchestrator uses them for a database cross-check of the push_notification table.
- If a precondition item does not exist (e.g. no scanned item without a summary), find another suitable item of the same account through the UI; if none exists, mark the scenario BLOCKED with the reason. Never create accounts.
- AI summary generation can take up to 5 minutes; poll by refreshing every 30 seconds.

> Owner-requested AI summaries. Stateful — run in order, in one session. Use a DIFFERENT scanned item (no summary yet) for each test case that requests a summary; TC-31 may reuse an item summarized earlier in this file.

## PSM-T38380 (TC-04) [Mailbox][Functional] check that user should see the generated AI summary on the item details screen after requesting it

**Precondition:** Account owner abdelrhman@softxpertdev.com is active and has a scanned item without an AI summary in the Inbox.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
6. Read the AI Summary section and compare it with the scanned PDF content
   - Expected: The summary text describes the document content (sender, purpose, key amounts/dates) and has no error or placeholder text
7. Go back to the Inbox, open another folder, then reopen the same item
   - Expected: The AI summary is still shown on the item details screen (it is saved, not only shown once)

## PSM-T38377 (TC-01) [Mailbox][Functional] check that the system should not send an "AI Summary Ready" push notification when user requests an AI summary on a scanned item

**Precondition:** Account owner abdelrhman@softxpertdev.com (account 600811) is active, has the mobile app registered for push, and has a scanned item without an AI summary in the Inbox. The PSM-12552 build is deployed on beta.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account

## PSM-T38378 (TC-02) [Mailbox][Functional] check that the system should not create an in-app notification when an AI summary is ready

**Precondition:** Account owner abdelrhman@softxpertdev.com is active and has a scanned item without an AI summary in the Inbox. Note the current in-app notification count before starting.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the in-app notifications (bell) list and note the latest entries and the unread count
   - Expected: The current notifications and unread count are recorded
4. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
5. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
6. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
7. Open the in-app notifications (bell) list again
   - Expected: No new "AI Summary Ready" (or similar) notification is added and the unread count has not increased because of the summary

## PSM-T38379 (TC-03) [Mailbox][Functional] check that the system should not send an "AI summary ready" email when an AI summary is ready

**Precondition:** Account owner abdelrhman@softxpertdev.com is active, all email notifications are enabled in Settings > Notifications, and a scanned item without an AI summary is in the Inbox.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Email and filter by the account and the same time window — Data: Account: 600811 (abdelrhman@softxpertdev.com)
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account
8. Check the owner's mailbox inbox for emails received in the same time window — Data: Inbox: abdelrhman@softxpertdev.com
   - Expected: No email about the AI summary being ready is received

## PSM-T38390 (TC-14) [Mailbox][Functional] check that the system should still record the AI summary fee in current monthly usage

**Precondition:** Account owner abdelrhman@softxpertdev.com is active with a plan that charges for AI summaries (or has used the free allowance) and has a scanned item without an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Go to Settings > Current Monthly Usage and note the AI summary count and amount
   - Expected: The current AI summary usage is recorded
4. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
5. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
6. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
7. Go back to Settings > Current Monthly Usage
   - Expected: The AI summary count increased by 1 and the fee follows the plan price, exactly as before the change

## PSM-T38391 (TC-15) [Mailbox][UI] check that user should see the Notifications settings unchanged with no AI Summary option

**Precondition:** Account owner abdelrhman@softxpertdev.com is active.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Go to Settings > Notifications
   - Expected: The Notifications settings page loads with no error
4. Review all notification options on the page
   - Expected: The page shows the same options as before the release and has no "AI Summary" notification option
5. Toggle one existing option off and on again and save — Data: Option: any existing email notification
   - Expected: The settings save successfully with a success message

## PSM-T38406 (TC-30) [Mailbox][Authentication] check that the system should send no ready notification and show the summary after user's session expires during generation and user logs in again

**Precondition:** Account owner abdelrhman@softxpertdev.com has a scanned item without an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Log out in another tab (or clear the auth_token in localStorage) to end the session while the summary is generating
   - Expected: The session ends
6. Refresh the item details screen
   - Expected: The user is redirected to the login page
7. Log in again and open the same item — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The item shows the generated AI summary
8. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
9. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account

## PSM-T38407 (TC-31) [Mailbox][Responsiveness] check that user should see the AI summary section on item details correctly at tablet and mobile widths

**Precondition:** Account owner abdelrhman@softxpertdev.com has a scanned item with an AI summary generated after the release.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the item with the AI summary at desktop width — Data: Viewport: 1440x900
   - Expected: The AI Summary section is fully visible and readable
4. Resize to tablet width and reopen the item — Data: Viewport: 768x1024
   - Expected: The AI Summary section wraps correctly with no overlap, cut-off text or horizontal scroll
5. Resize to mobile width and reopen the item — Data: Viewport: 375x812
   - Expected: The AI Summary section stacks under the item and the full text is readable


# Reference — test/psm-12552/b-resummarize-failure.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com
env: beta
Type: PSM-12552 Zephyr execution (story: Stop Sending Push Notifications When an AI Summary Is Ready)

# Run rules for every scenario in this file
- Login handles (from TEST_DATA / environments/beta.json roles): **aiowner** = Mailbox owner abdelrhman@softxpertdev.com (account 600811, user 577211); **owner** = tj@softxpertdev.com (account 377); **subuser** = mollylgreene@softxpertdev.com (account 377); **operatorAdmin** = anaheim-admin@softxpertdev.com (Operator portal https://operatorbeta.postscanmail.com); **devdash** = Developer dashboard https://ml-api-beta.maillabs.com/developer-dashboard. Wherever a step says "owner account (beta): abdelrhman@…" use aiowner. Never print passwords or tokens.
- Developer dashboard is READ-ONLY: only open Logs pages (Queued Events, Email, Automation Triggers). NEVER click/run anything under Commands or any button that changes data.
- Close the "2FA recommendation" and "Share Your Feedback" popups when shown.
- For EVERY scenario record in your report: the exact start and end time (with timezone), the item id(s) and barcode(s) used, and the URL of each screen. The orchestrator uses them for a database cross-check of the push_notification table.
- If a precondition item does not exist (e.g. no scanned item without a summary), find another suitable item of the same account through the UI; if none exists, mark the scenario BLOCKED with the reason. Never create accounts.
- AI summary generation can take up to 5 minutes; poll by refreshing every 30 seconds.

> Re-summarize and failed/refused summaries. Run in order.

## PSM-T38381 (TC-05) [Mailbox][Functional] check that the system should not send any ready notification when user re-summarizes an item

**Precondition:** Account owner abdelrhman@softxpertdev.com is active and has a scanned item that already has an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the scanned item that already has an AI summary — Data: Item: scanned item with an existing summary (note its barcode)
   - Expected: The item details screen shows the existing AI summary
4. Click the "Re-summarize" action and confirm
   - Expected: The request is accepted with no error message
5. Wait until re-generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the regenerated summary in place of the old one
6. Open the in-app notifications (bell) list
   - Expected: No "AI Summary Ready" entry is added
7. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
8. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account
9. Open Logs > Email and filter by the account and the same time window — Data: Account: 600811 (abdelrhman@softxpertdev.com)
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account

## PSM-T38387 (TC-11) [Mailbox][Functional] check that the system should not send any notification when AI summary generation fails or is refused

**Precondition:** Account owner abdelrhman@softxpertdev.com has a scanned item whose content cannot be summarized (blank page or very large document).

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the scanned item that cannot be summarized — Data: Item: blank or very large scanned document (note its barcode)
   - Expected: The item details screen opens
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait and refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The item shows no summary, or a clear error/refusal message; no summary text is invented
6. Open the in-app notifications (bell) list
   - Expected: No AI summary notification (ready or failed) is added
7. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
8. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account (neither ready nor failed)
9. Open Logs > Email and filter by the account and the same time window — Data: Account: 600811 (abdelrhman@softxpertdev.com)
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account


# Reference — test/psm-12552/f-api.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com
env: beta
Type: PSM-12552 Zephyr execution (story: Stop Sending Push Notifications When an AI Summary Is Ready)

# Run rules for every scenario in this file
- Login handles (from TEST_DATA / environments/beta.json roles): **aiowner** = Mailbox owner abdelrhman@softxpertdev.com (account 600811, user 577211); **owner** = tj@softxpertdev.com (account 377); **subuser** = mollylgreene@softxpertdev.com (account 377); **operatorAdmin** = anaheim-admin@softxpertdev.com (Operator portal https://operatorbeta.postscanmail.com); **devdash** = Developer dashboard https://ml-api-beta.maillabs.com/developer-dashboard. Wherever a step says "owner account (beta): abdelrhman@…" use aiowner. Never print passwords or tokens.
- Developer dashboard is READ-ONLY: only open Logs pages (Queued Events, Email, Automation Triggers). NEVER click/run anything under Commands or any button that changes data.
- Close the "2FA recommendation" and "Share Your Feedback" popups when shown.
- For EVERY scenario record in your report: the exact start and end time (with timezone), the item id(s) and barcode(s) used, and the URL of each screen. The orchestrator uses them for a database cross-check of the push_notification table.
- If a precondition item does not exist (e.g. no scanned item without a summary), find another suitable item of the same account through the UI; if none exists, mark the scenario BLOCKED with the reason. Never create accounts.
- AI summary generation can take up to 5 minutes; poll by refreshing every 30 seconds.

> API test cases. Capture the AI summary request endpoint and the item-details endpoint from the Mailbox web app network calls (log in as aiowner in the browser, open a scanned item, watch the network tab), then call them with curl/node fetch using a token obtained from POST https://ml-api-beta.maillabs.com/api/v2/users/actions/auth (body as in step 1, password from TEST_DATA, never printed). Record method, URL, status code and the error body for every call.

## PSM-T38401 (TC-25) [Mailbox][API] check that the system should return the summary on the item and queue no PushNotificationEvent after an AI summary request

**Precondition:** Account owner abdelrhman@softxpertdev.com has a scanned item without an AI summary. The AI summary request endpoint has been captured from the web app network calls.

1. Log in through the API and keep the Bearer token — Data: POST https://ml-api-beta.maillabs.com/api/v2/users/actions/auth {"username":"abdelrhman@softxpertdev.com","rememberMe":false,"brand_id":6,"recaptcha_token":null}
   - Expected: HTTP 200; data.token is returned
2. Send the AI summary request for the scanned item with the Bearer token — Data: AI summary request endpoint (captured from the web app network calls), item id of a scanned item
   - Expected: HTTP 200/201 with a success body; no error code
3. After up to 5 minutes, get the item details through the API — Data: GET item details endpoint used by the web app for the same item id
   - Expected: HTTP 200; the response contains the AI summary text
4. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
5. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account

## PSM-T38403 (TC-27) [Mailbox][API] check that the system should reject an AI summary request for another account's item and send no notification

**Precondition:** Token of abdelrhman@softxpertdev.com (account 600811) and the id of a scanned item that belongs to account 377 (tj@softxpertdev.com).

1. Log in through the API and keep the Bearer token — Data: POST https://ml-api-beta.maillabs.com/api/v2/users/actions/auth {"username":"abdelrhman@softxpertdev.com","rememberMe":false,"brand_id":6,"recaptcha_token":null}
   - Expected: HTTP 200; data.token is returned
2. Send the AI summary request for account 377's item with the 600811 token — Data: AI summary request endpoint (captured from the web app network calls), item id of a scanned item (item of account 377)
   - Expected: HTTP 403 or 404 with an error message; no summary is generated
3. Log in as tj@softxpertdev.com and open the item — Data: email: tj@softxpertdev.com
   - Expected: The item has no new AI summary
4. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
5. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 377 and 600811; time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account

## PSM-T38404 (TC-28) [Mailbox][API] check that the system should return 401 for an AI summary request with no token or an expired token

**Precondition:** A scanned item of abdelrhman@softxpertdev.com without an AI summary; an expired or logged-out token of the same user.

1. Send the AI summary request with no Authorization header — Data: AI summary request endpoint (captured from the web app network calls), item id of a scanned item
   - Expected: HTTP 401 Unauthorized; no summary is generated
2. Send the same request with an expired / logged-out Bearer token — Data: AI summary request endpoint (captured from the web app network calls), item id of a scanned item; Authorization: Bearer <expired token>
   - Expected: HTTP 401 Unauthorized; no summary is generated
3. Send the same request with a malformed token — Data: Authorization: Bearer abc123
   - Expected: HTTP 401 Unauthorized
4. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
5. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account

## PSM-T38405 (TC-29) [Mailbox][API] check that the system should reject an AI summary request for an item that is not scanned

**Precondition:** Account owner abdelrhman@softxpertdev.com has an unscanned item (envelope image only).

1. Log in through the API and keep the Bearer token — Data: POST https://ml-api-beta.maillabs.com/api/v2/users/actions/auth {"username":"abdelrhman@softxpertdev.com","rememberMe":false,"brand_id":6,"recaptcha_token":null}
   - Expected: HTTP 200; data.token is returned
2. Send the AI summary request for the unscanned item — Data: AI summary request endpoint (captured from the web app network calls), item id of a scanned item (unscanned item id)
   - Expected: HTTP 4xx (e.g. 422) with a clear validation message; no summary is generated
3. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
4. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
5. Open the unscanned item in the web app
   - Expected: The AI Summary action is not available (or disabled) and no summary is shown
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account
