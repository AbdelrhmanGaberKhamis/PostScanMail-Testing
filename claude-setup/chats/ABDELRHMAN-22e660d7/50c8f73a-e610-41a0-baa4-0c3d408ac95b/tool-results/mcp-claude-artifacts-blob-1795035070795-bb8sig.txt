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
