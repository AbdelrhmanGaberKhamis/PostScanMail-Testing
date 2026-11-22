// PSM-12734 test case source builder: writes 02_Test-Cases/PSM-12734_cases.json (then run tools/build_psm_csv.js).
// Usage: node tools/build_12734_cases.js
const fs = require('fs');
const path = require('path');

const STORY = 'PSM-12734 - Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations';
const OUT = path.join(__dirname, '..', 'releases', 'R94', 'R94 S2', STORY, '02_Test-Cases', 'PSM-12734_cases.json');
const COMPONENT = 'PSM-12734 Mailbox - Closed Subscription Items';

const MB = 'https://appbeta.postscanmail.com/mail/inbox';
const OP = 'https://operatorbeta.postscanmail.com/';
const MG = 'https://managerbeta.postscanmail.com/';
const API = 'https://ml-api-beta.maillabs.com/api/v2';
const PW = 'password: 12345678';
const MULTI = 'qa.psm12734.multi@softxpertdev.com';
const SINGLE = 'qa.psm12734.single@softxpertdev.com';
const SUSP = 'qa.psm12734.susp@softxpertdev.com';
const ADDR_B = 'Store B closed address shown as "<City>, <ST> <ZIP>" (recorded during data preparation)';
const MSG1 = '"Action Not Allowed" / "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."';
const REASON = '"These mail items belong to a closed or deactivated store subscription."';

const PRE_MULTI = `Beta. Account ${MULTI} (${PW}) is Active with two US store addresses: Store A Active and Store B Deactivated by the Customer. After the deactivation the Operator assigned 3 mail items (1 letter, 2 packages) to Store B (PSM-12698); Store B also holds 1 item assigned before the deactivation; Store A holds 3 active items.`;
const PRE_SUSP = `Beta. Account ${SUSP} (${PW}) is Suspended with Store A Active and Store B Deactivated; 2 mail items were assigned to Store B after the deactivation.`;

const login = (email = MULTI) => [
  { action: 'Open the Mailbox web app', data: `URL: ${MB}`, expected: 'The Mailbox login page is displayed' },
  { action: 'Log in with the test account; close the 2FA recommendation and "Share Your Feedback" popups if shown', data: `email: ${email}, ${PW}`, expected: 'Login succeeds and the Inbox (/mail/inbox) lists the account mail items' },
];
const findCovered = (what = 'a mail item of Store B assigned after the deactivation') => ({
  action: `Locate ${what} in the Inbox (Filter by address → Store B address)`, data: ADDR_B, expected: 'The item is listed with the Store B address beside it',
});
const noRequest = { action: 'Refresh the page and open the item details again', data: 'N/A', expected: 'The item status is unchanged and no new request (pending operation) is shown for the item' };
const apiLogin = (email = MULTI) => ({
  action: 'Send the Mailbox login request and copy data.token', data: `POST ${API}/users/actions/auth  body: {"username":"${email}","password":"12345678","rememberMe":false,"brand_id":6,"recaptcha_token":null}`, expected: '200 OK with data.token (Bearer token)',
});

const cases = [];
const add = (id, type, title, covers, priority, labels, preconditions, steps) =>
  cases.push({ id, covers, type, title, preconditions, priority, component: COMPONENT, labels, steps });

// ---------- UI ----------
add('TC-01', 'UI', '[Mailbox][UI] check that user should see mail items of a closed/deactivated store subscription in the inbox', ['AC-01', 'AC-G02'], 'High', 'UI, Positive', PRE_MULTI, [
  ...login(),
  { action: 'Scroll through the Inbox list', data: 'N/A', expected: 'The 4 Store B items (3 assigned after the deactivation, 1 before) are listed together with the 3 Store A items' },
  { action: 'Compare the Inbox count with the items assigned in the Operator app', data: 'Store B: 3 after + 1 before; Store A: 3', expected: 'The Inbox shows 7 items in total; no Store B item is missing or duplicated' },
]);
add('TC-02', 'UI', '[Mailbox][UI] check that user should see the closed address city, state and postal code beside each covered mail item', ['AC-02', 'AC-G03'], 'High', 'UI, Positive', PRE_MULTI, [
  ...login(),
  findCovered(),
  { action: 'Check the coloured address label beside the item in the list', data: ADDR_B, expected: 'The label shows the Store B city, state and postal code exactly as before the deactivation (same colour style as other addresses)' },
  { action: 'Open the item details', data: 'N/A', expected: 'The details show the same Store B city, state and postal code' },
  { action: 'Check a Store A item', data: 'N/A', expected: 'The Store A item shows the Store A city, state and postal code (not Store B)' },
]);
add('TC-03', 'UI', '[Mailbox][UI] check that user should see the current status of each covered mail item', ['AC-02'], 'Normal', 'UI, Positive', PRE_MULTI, [
  ...login(),
  findCovered('the 3 Store B items assigned after the deactivation'),
  { action: 'Check the status shown for each item in the list and in the details', data: 'N/A', expected: 'Each item shows its current status (e.g. "Received" / "Unopened") matching the status in Operator → Search Mail for the same Mail ID' },
  { action: 'Check the Store B item assigned before the deactivation', data: 'N/A', expected: 'It shows its current status, including the pending automatic Discard request created by the deactivation' },
]);
add('TC-04', 'UI', '[Mailbox][UI] check that user should see the operation buttons enabled and no extra badge on a covered mail item', ['AC-G09'], 'Normal', 'UI, Positive', PRE_MULTI, [
  ...login(),
  findCovered(),
  { action: 'Hover the item row and open its details', data: 'N/A', expected: 'The operation buttons (Open & Scan, Forward, Pickup, Discard, Shred, …) are displayed enabled, the same as on a Store A item' },
  { action: 'Look for any extra label on the item', data: 'N/A', expected: 'No "Closed"/"Deactivated" badge is shown; the Store B address label is the only marker' },
]);
add('TC-05', 'UI', '[Mailbox][UI] check that user should see the Action Not Allowed dialog with the exact title, text and current controls for one covered item', ['AC-05', 'AC-11'], 'High', 'UI, Negative', PRE_MULTI, [
  ...login(),
  findCovered(),
  { action: 'Open the item and click "Open & Scan"', data: 'N/A', expected: `A dialog opens with the title and text ${MSG1}` },
  { action: 'Check the dialog layout and controls', data: 'N/A', expected: 'Same layout, font and button(s) as the current single-item "Action Not Allowed" dialog of the Mailbox; no Confirm button' },
  { action: 'Close the dialog with its button, then reopen it and close with X / outside click', data: 'N/A', expected: 'The dialog closes each time and the item stays selected/unchanged' },
]);
add('TC-06', 'UI', '[Mailbox][UI] check that user should see the Please Confirm dialog with the restricted count and the subscription reason for a mixed selection', ['AC-06', 'AC-11'], 'High', 'UI, Negative', PRE_MULTI, [
  ...login(),
  { action: 'Select 2 Store A items and 2 Store B items with the list checkboxes', data: 'Store A: 2 items, Store B: 2 items', expected: 'The bulk action bar shows 4 selected' },
  { action: 'Click "Open & Scan" in the bulk action bar', data: 'N/A', expected: `A "Please Confirm" dialog shows "2 of the selected mail items cannot be processed for the following reason:" and ${REASON}` },
  { action: 'Check the dialog controls', data: 'N/A', expected: 'Cancel and Confirm/Continue buttons are shown, matching the current Please Confirm dialog' },
]);
add('TC-07', 'UI', '[Mailbox][UI] check that user should see the Action Not Allowed bulk dialog with the restricted count when all selected items are restricted', ['AC-07', 'AC-11'], 'High', 'UI, Negative', PRE_MULTI, [
  ...login(),
  { action: 'Select the 3 Store B items assigned after the deactivation', data: 'Store B: 3 items', expected: '3 selected' },
  { action: 'Click "Discard" in the bulk action bar', data: 'N/A', expected: `An "Action Not Allowed" dialog shows "3 of the selected mail items cannot be processed for the following reason:" and ${REASON}` },
  { action: 'Check the dialog controls', data: 'N/A', expected: 'Only a close/OK control is shown (no Confirm)' },
]);

// ---------- Functional: viewing and scope ----------
add('TC-08', 'Functional', '[Mailbox][Functional] check that user should open the details of a covered mail item without any error', ['AC-03', 'AC-G01'], 'High', 'Functional, Positive', PRE_MULTI, [
  ...login(),
  findCovered('an unread Store B item'),
  { action: 'Open DevTools → Network/Console, then click the item to open its details', data: 'N/A', expected: 'The details and envelope image open; the item is marked read; the "read" request returns 2xx (no error toast, no 4xx/5xx — PSM-12618 precedent)' },
  { action: 'Go back to the Inbox', data: 'N/A', expected: 'The item is shown as read' },
]);
add('TC-09', 'Functional', '[Mailbox][Functional] check that user should keep current operations on items assigned before the deactivation while new items are restricted', ['AC-G02', 'AC-G17'], 'High', 'Functional, Positive', `${PRE_MULTI} The Store B item assigned before the deactivation was scanned before the deactivation (it is in Scan Archive) and has the automatic Discard request created by the deactivation.`, [
  ...login(),
  findCovered('the Store B item assigned BEFORE the deactivation'),
  { action: 'Click "Download" on it', data: 'N/A', expected: 'The download starts as today (current behavior); no subscription dialog' },
  findCovered('a Store B item assigned AFTER the deactivation'),
  { action: 'Click "Download" on it', data: 'N/A', expected: `The dialog ${MSG1} is shown` },
  noRequest,
]);
add('TC-10', 'Functional', '[Mailbox][Functional] check that user should find the items of an Unsubscribed address restricted', ['AC-G02'], 'High', 'Functional, Negative', `Beta. Account ${MULTI}: Store C address Unsubscribed by the Customer (Settings → Mailboxes), then 1 item assigned to Store C by the Operator.`, [
  ...login(),
  { action: 'Locate the Store C item in the Inbox', data: 'Store C address', expected: 'The item is listed with the Store C address' },
  { action: 'Click "Open & Scan"', data: 'N/A', expected: `The dialog ${MSG1} is shown` },
  noRequest,
]);
add('TC-11', 'Functional', '[Mailbox][Functional] check that user should find the items of a store subscription closed by the Operator restricted', ['AC-G02'], 'High', 'Functional, Negative', `Beta. Account ${MULTI}: Store D subscription closed by the Operator (Operator → Customers → profile), then 1 item assigned to Store D.`, [
  { action: 'In the Operator app, confirm the Store D subscription status', data: `URL: ${OP} (anaheim-admin@softxpertdev.com, ${PW}) → Customers → search the account`, expected: 'The Store D subscription is shown as Closed' },
  ...login(),
  { action: 'Locate the Store D item and click "Pickup"', data: 'Store D address', expected: `The dialog ${MSG1} is shown` },
  noRequest,
]);
add('TC-12', 'Functional', '[Mailbox][Functional] check that user should find covered items restricted while the account is Active', ['AC-03'], 'High', 'Functional, Negative', PRE_MULTI, [
  ...login(),
  { action: 'Open Settings → Subscription / Mailboxes', data: 'N/A', expected: 'The account is Active; Store A Active; Store B Deactivated' },
  findCovered(),
  { action: 'Click "Shred"', data: 'N/A', expected: `The dialog ${MSG1} is shown` },
  noRequest,
]);
add('TC-13', 'Functional', '[Mailbox][Functional] check that user should see the subscription message on covered items while the account is Suspended', ['AC-03', 'AC-G16'], 'Normal', 'Functional, Negative', PRE_SUSP, [
  ...login(SUSP),
  { action: 'Locate a Store B item and click "Open & Scan"', data: ADDR_B, expected: `The subscription dialog ${MSG1} is shown (not the suspension message)` },
  { action: 'Select 1 Store A item and 1 Store B item and click "Open & Scan"', data: 'N/A', expected: 'The bulk dialog lists the subscription reason for the Store B item and the current suspension reason for the Store A item' },
  noRequest,
]);
add('TC-14', 'Functional', '[Mailbox][Functional] check that user should keep all current operations on items of the account\'s active store subscriptions', ['AC-13'], 'High', 'Functional, Positive', PRE_MULTI, [
  ...login(),
  { action: 'Locate a Store A item and click "Open & Scan", then confirm', data: 'Store A item', expected: 'The request is created with the current success message; no subscription dialog' },
  { action: 'On another Store A item click "Move to folder" and pick a folder', data: 'Folder: QA-12734', expected: 'The item moves to the folder' },
  { action: 'On another Store A item click "Add to favorites"', data: 'N/A', expected: 'The item is starred' },
  { action: 'Check the Store B items', data: 'N/A', expected: 'Store B items are unchanged (still restricted)' },
]);

// ---------- Functional: blocked single actions ----------
const blocked = (id, actionName, how, prio, extraPre = '') =>
  add(id, 'Functional', `[Mailbox][Functional] check that user should not ${actionName} a covered mail item`, ['AC-05', 'AC-G01'], prio, 'Functional, Negative', PRE_MULTI + extraPre, [
    ...login(),
    findCovered(),
    { action: how, data: 'N/A', expected: `The dialog ${MSG1} is shown and the action does not start` },
    { action: 'Close the dialog', data: 'N/A', expected: 'The dialog closes; the item stays in the same folder with the same status' },
    noRequest,
  ]);
blocked('TC-15', 'request Open & Scan on', 'Open the item and click "Open & Scan"', 'High');
add('TC-16', 'Functional', '[Mailbox][Functional] check that user should get the current Rescan behavior on a scanned item assigned before the deactivation', ['AC-G17'], 'Normal', 'Functional, Positive', `${PRE_MULTI} The Store B item assigned before the deactivation was scanned before the deactivation (it is in Scan Archive) and has the automatic Discard request created by the deactivation.`, [
  ...login(),
  findCovered('the Store B item assigned BEFORE the deactivation (scanned)'),
  { action: 'Click "Rescan"', data: 'N/A', expected: 'The same result as before this story (current validation for an item with a pending Discard request); the subscription message is NOT shown' },
  { action: 'Click "Rescan" on a Store B item assigned AFTER the deactivation (if the action is offered)', data: 'N/A', expected: `The dialog ${MSG1} is shown` },
]);
blocked('TC-17', 'request Forward on', 'Open the item and click "Forward"', 'High');
blocked('TC-18', 'request Pickup on', 'Open the item and click "Pickup"', 'High');
blocked('TC-19', 'request Discard on', 'Open the item and click "Discard"', 'High');
blocked('TC-20', 'request Shred on', 'Open the item and click "Shred"', 'High');
blocked('TC-21', 'request Return to Sender on', 'Open the item and click "Return to Sender"', 'Normal');
blocked('TC-22', 'transfer to another user', 'Open the item and click "Transfer" (to another user of the account)', 'Normal', ' The account has a second user.');
blocked('TC-23', 'consolidate or mark for consolidation', 'Open a Store B package and click "Consolidate" / "Mark for consolidation"', 'Normal');
blocked('TC-24', 'email as PDF', 'Open the item and click "Email as PDF"', 'Normal');
blocked('TC-25', 'download', 'Open the item and click "Download"', 'Normal');
blocked('TC-26', 'request an AI summary for', 'Open the item and click "AI Summary"', 'Normal');
blocked('TC-27', 'move to a folder', 'Click "Move to folder" on the item and pick a folder', 'Normal');
blocked('TC-28', 'add to favorites', 'Click the favorites (star) icon on the item', 'Low');
blocked('TC-29', 'move to trash', 'Click "Delete" / "Move to trash" on the item', 'Normal');
add('TC-30', 'Functional', '[Mailbox][Functional] check that user should get the current behavior when cancelling the automatic Discard request of an item assigned before the deactivation', ['AC-G17'], 'Normal', 'Functional, Edge', PRE_MULTI, [
  ...login(),
  findCovered('the Store B item assigned before the deactivation (pending automatic Discard)'),
  { action: 'Open the item and click "Cancel request" on the pending Discard', data: 'N/A', expected: 'The same result as before this story (current deactivation behavior); the subscription message is NOT shown' },
  { action: 'Refresh and open the item again', data: 'N/A', expected: 'The Discard request state matches the current behavior (record it)' },
]);

// ---------- Functional: bulk ----------
add('TC-31', 'Functional', '[Mailbox][Functional] check that user should process only the eligible items after confirming a mixed selection', ['AC-06', 'AC-08'], 'High', 'Functional, Positive', PRE_MULTI, [
  ...login(),
  { action: 'Select 2 Store A items and 2 Store B items assigned after the deactivation', data: 'N/A', expected: '4 selected' },
  { action: 'Click "Open & Scan" in the bulk bar', data: 'N/A', expected: '"Please Confirm" shows "2 of the selected mail items cannot be processed…"' },
  { action: 'Click Confirm', data: 'N/A', expected: 'The current success message is shown for 2 items' },
  { action: 'Open the 4 items', data: 'N/A', expected: 'Only the 2 Store A items have an Open & Scan request; the 2 Store B items have none' },
]);
add('TC-32', 'Functional', '[Mailbox][Functional] check that user should process no item after cancelling the Please Confirm dialog', ['AC-06'], 'Normal', 'Functional, Negative', PRE_MULTI, [
  ...login(),
  { action: 'Select 1 Store A item and 1 Store B item assigned after the deactivation and click "Discard"', data: 'N/A', expected: '"Please Confirm" shows "1 of the selected mail items cannot be processed…"' },
  { action: 'Click Cancel', data: 'N/A', expected: 'The dialog closes; no success message' },
  { action: 'Open both items', data: 'N/A', expected: 'Neither item has a new Discard request' },
]);
add('TC-33', 'Functional', '[Mailbox][Functional] check that the system should process no item when all selected items are restricted', ['AC-07', 'AC-10'], 'High', 'Functional, Negative', PRE_MULTI, [
  ...login(),
  { action: 'Select the 3 Store B items assigned after the deactivation and click "Forward"', data: 'N/A', expected: '"Action Not Allowed" shows "3 of the selected mail items cannot be processed…" with the subscription reason; the Forward wizard does not open' },
  { action: 'Add the Store B item assigned before the deactivation (pending Discard) to the selection and click "Forward" again', data: 'N/A', expected: '"Action Not Allowed" lists 3 items with the subscription reason and 1 item with the current pending-request reason (not the subscription reason)' },
  { action: 'Close the dialog and open the items', data: 'N/A', expected: 'No item has a new request' },
]);
add('TC-34', 'Functional', '[Mailbox][Functional] check that user should see existing exclusion reasons next to the subscription reason', ['AC-09'], 'High', 'Functional, Negative', `${PRE_MULTI} Store A also holds 1 item that already has a pending Open & Scan request.`, [
  ...login(),
  { action: 'Select the Store A item with the pending request, 1 eligible Store A item and 1 Store B item', data: 'N/A', expected: '3 selected' },
  { action: 'Click "Open & Scan"', data: 'N/A', expected: `"Please Confirm" lists the existing reason for the already-requested item AND ${REASON} for the Store B item, each with its own count (1 and 1)` },
  { action: 'Confirm', data: 'N/A', expected: 'Only the eligible Store A item gets a new request' },
]);
add('TC-35', 'Functional', '[Mailbox][Functional] check that the system should count an item excluded for two reasons only once', ['AC-G10'], 'Normal', 'Functional, Edge', `${PRE_MULTI} Form 1583 for Store B was never accepted, so Forward is also blocked there by the current verification rule.`, [
  ...login(),
  { action: 'Select 1 Store B item assigned after the deactivation and 1 eligible Store A item and click "Forward"', data: 'N/A', expected: 'The dialog counts the Store B item once (restricted total = 1) even though it fails both the subscription and the verification rules' },
  { action: 'Confirm', data: 'N/A', expected: 'The Forward wizard opens with only the Store A item' },
]);
add('TC-36', 'Functional', '[Mailbox][Functional] check that user should see the subscription validation before the Forward wizard starts for a mixed selection', ['AC-G10'], 'Normal', 'Functional, Negative', PRE_MULTI, [
  ...login(),
  { action: 'Select 1 Store A package and 1 Store B package and click "Forward"', data: 'N/A', expected: '"Please Confirm" is shown BEFORE any Forward wizard step (address, carrier)' },
  { action: 'Confirm', data: 'N/A', expected: 'The Forward wizard opens with only the Store A package' },
  { action: 'Cancel the wizard', data: 'N/A', expected: 'No request is created' },
]);
add('TC-37', 'Functional', '[Mailbox][Functional] check that user should see "1 of the selected mail items" when exactly one selected item is restricted', ['AC-06'], 'Low', 'Functional, Boundary', PRE_MULTI, [
  ...login(),
  { action: 'Select 2 Store A items and 1 Store B item and click "Shred"', data: 'N/A', expected: 'The dialog text starts with "1 of the selected mail items cannot be processed"' },
  { action: 'Cancel', data: 'N/A', expected: 'Nothing is processed' },
]);

// ---------- Functional: automations ----------
const autoPre = (rule) => `${PRE_MULTI} Automation "${rule}" is ON for the account (Settings → Automations) before the new items are assigned.`;
add('TC-38', 'Functional', '[Mailbox][Functional] check that the system should not auto-scan a covered item while scanning items of the account\'s active store', ['AC-04', 'AC-G04'], 'High', 'Functional, Negative', autoPre('Scan all incoming mail automatically'), [
  { action: 'In the Operator app assign 1 new item to Store A and 1 new item to Store B of the account', data: `URL: ${OP} → Upload New Mail → Upload By Customer`, expected: 'Both assignments succeed' },
  ...login(),
  { action: 'Open the new Store A item', data: 'N/A', expected: 'An automatic Open & Scan request exists (current behavior)' },
  { action: 'Open the new Store B item', data: 'N/A', expected: 'No Open & Scan request was created' },
  { action: 'Re-check the Store B item after the daily rules job (04:00 UTC)', data: 'N/A', expected: 'Still no request' },
]);
add('TC-39', 'Functional', '[Mailbox][Functional] check that the system should not apply a user automation rule to a covered item', ['AC-04', 'AC-G05'], 'High', 'Functional, Negative', autoPre('Sender = QA12734 → Move to folder QA-12734 + Mark as read'), [
  { action: 'In the Operator app assign 1 item from sender "QA12734" to Store A and 1 to Store B', data: 'Sender: QA12734', expected: 'Both assignments succeed' },
  ...login(),
  { action: 'Check the Store A item', data: 'N/A', expected: 'It is in folder QA-12734 and marked read' },
  { action: 'Check the Store B item', data: 'N/A', expected: 'It stays in the Inbox, unread; the rule did not run' },
]);
add('TC-40', 'Functional', '[Mailbox][Functional] check that the system should not apply auto-discard, auto-shred or avoid-storage rules to a covered item', ['AC-04', 'AC-G05'], 'High', 'Functional, Negative', autoPre('Auto-discard junk mail / Auto-shred / Avoid storage'), [
  { action: 'Assign 1 matching item to Store A and 1 to Store B', data: 'Item type matching the rules', expected: 'Both assignments succeed' },
  ...login(),
  { action: 'Check the Store A item', data: 'N/A', expected: 'The rule creates its Discard/Shred request (current behavior)' },
  { action: 'Check the Store B item', data: 'N/A', expected: 'No Discard/Shred request is created' },
  { action: 'Re-check after the daily rules job (04:00 UTC)', data: 'N/A', expected: 'Still no request on the Store B item' },
]);
add('TC-41', 'Functional', '[Mailbox][Functional] check that the system should not create an automatic AI summary for a covered item', ['AC-G05'], 'Normal', 'Functional, Negative', autoPre('AI summary for incoming mail'), [
  { action: 'Assign 1 item to Store A and 1 to Store B, then let them be scanned (Store A)', data: 'N/A', expected: 'Assignments succeed' },
  ...login(),
  { action: 'Open both items', data: 'N/A', expected: 'Store A follows the current AI-summary behavior; Store B has no AI summary and no AI-summary charge' },
]);
add('TC-42', 'Functional', '[Mailbox][Functional] check that the system should skip covered items in automations whether the account is Active, Suspended or Closed', ['AC-G04'], 'High', 'Functional, Negative', `Beta. Three accounts with "Scan all incoming mail automatically" ON and a deactivated Store B: ${MULTI} (Active), ${SUSP} (Suspended), and a Closed account prepared via Manager.`, [
  { action: 'Assign 1 item to Store B of each of the 3 accounts', data: 'N/A', expected: 'Assignments succeed' },
  { action: 'Check each item in Operator → Search Mail', data: `URL: ${OP}`, expected: 'None of the 3 items has an Open & Scan request' },
  { action: 'Re-check after the daily rules job (04:00 UTC)', data: 'N/A', expected: 'Still no request' },
]);
add('TC-43', 'Functional', '[Mailbox][Functional] check that the system should not apply an "all items" rule retroactively to items received while the address was closed after it is reactivated', ['AC-G06'], 'Normal', 'Functional, Negative', `${PRE_MULTI} Two rules set to apply to ALL mail items exist: "Add to favorites (star)" and "Open & Scan". PQ-2 answer (2026-11-12): automations are not applied retroactively after a resubscribe.`, [
  ...login(),
  { action: 'Note the state of the 3 Store B items assigned while Store B was deactivated', data: ADDR_B, expected: 'They are not starred and have no Open & Scan request' },
  { action: 'Resubscribe to the Store B address (Settings → Manage Addresses → Add Address → Store B → Starter → Add)', data: 'Store B', expected: 'Store B is Active again with the same mailbox number' },
  { action: 'Re-check the same 3 items right after the resubscribe and again after the daily rules job (04:00 UTC)', data: 'N/A', expected: 'Still not starred and no Open & Scan request: neither "all items" rule ran on them retroactively' },
  { action: 'Assign 1 new item to Store B from the Operator app, then refresh the Inbox', data: `URL: ${OP} → Upload New Mail → Upload By Customer`, expected: 'The new item is starred and gets an Open & Scan request (rules apply to items assigned after the reactivation)' },
]);
add('TC-44', 'Functional', '[Mailbox][Functional] check that the system should ignore old items with an "upcoming items" rule after the address is reactivated', ['AC-G06'], 'Normal', 'Functional, Negative', `${PRE_MULTI} A rule set to apply to UPCOMING items only (e.g. "Open & Scan incoming mail") exists.`, [
  ...login(),
  { action: 'Resubscribe to the Store B address', data: 'Store B', expected: 'Store B is Active again' },
  { action: 'Check the Store B items received while it was closed, after the daily rules job', data: 'N/A', expected: 'No rule request was created for them' },
  { action: 'Assign 1 new item to Store B from the Operator app', data: `URL: ${OP}`, expected: 'The new item is processed by the rule' },
]);

// ---------- Functional: reactivation ----------
const reactivated = (id, title, covers, prio, how) =>
  add(id, 'Functional', title, covers, prio, 'Functional, Positive', PRE_MULTI, [
    how,
    ...login(),
    findCovered('a Store B item received while Store B was deactivated'),
    { action: 'Click "Open & Scan" and confirm', data: 'N/A', expected: 'No subscription dialog; the request is created with the current success message' },
    { action: 'Select 2 Store B items and click "Move to folder"', data: 'Folder: QA-12734', expected: 'Both items move; no restriction dialog' },
  ]);
reactivated('TC-45', '[Mailbox][Functional] check that user should regain operations on old items after resubscribing to the address', ['AC-12', 'AC-G11'], 'High',
  { action: 'As the Customer, resubscribe to the Store B address (Settings → Mailboxes / Add address)', data: `${MULTI}, Store B`, expected: 'Store B is Active again' });
add('TC-46', 'Functional', '[Mailbox][Functional] check that user should regain operations after re-adding an address the Operator closed', ['AC-12', 'AC-G11'], 'High', 'Functional, Positive', `${PRE_MULTI} The Operator closed Store B from the Operator app (Customers → profile → "Close Account"); the account stays Active.`, [
  { action: 'In the Operator app confirm the Store B subscription status on the customer profile', data: `URL: ${OP}, anaheim-admin@softxpertdev.com, ${PW}`, expected: 'Store B shows Closed; the Operator app offers no reopen' },
  ...login(),
  { action: 'Settings → Manage Addresses → Add Address → pick the Store B address → Starter → Add', data: 'Plan: Starter, test card on file', expected: 'Store B is active again with the same mailbox number' },
  findCovered('a Store B item received while Store B was closed'),
  { action: 'Click "Open & Scan" and confirm', data: 'N/A', expected: 'No subscription dialog; the request is created with the current success message' },
  { action: 'Select 2 Store B items and click "Move to folder"', data: 'Folder: QA-12734', expected: 'Both items move; no restriction dialog' },
]);
add('TC-47', 'Functional', '[Mailbox][Functional] check that user should regain operations after a Manager reopens a closed single-address account', ['AC-12', 'AC-G11'], 'Normal', 'Functional, Positive', `Beta. ${SINGLE} (single Anaheim address) was closed by the Operator ("Close Account"), and the Operator assigned 2 items to it after closing (PSM-12698).`, [
  { action: 'Manager → Customers → open the account → "Reopen Account" → confirm', data: `URL: ${MG}, helmy / 1234`, expected: 'The account status changes to Active with the same mailbox number' },
  ...login(SINGLE),
  findCovered('an item assigned while the account was closed'),
  { action: 'Click "Open & Scan" and confirm', data: 'N/A', expected: 'No subscription dialog; the request is created with the current success message' },
  { action: 'Click "Add to favorites" on the other item', data: 'N/A', expected: 'The item is starred; no restriction dialog' },
]);
add('TC-48', 'Functional', '[Mailbox][Functional] check that the system should keep pending requests and item-status rules after reactivation', ['AC-12'], 'Normal', 'Functional, Edge', `${PRE_MULTI} The Store B item assigned before the deactivation has a pending automatic Discard request.`, [
  { action: 'Resubscribe to the Store B address', data: 'N/A', expected: 'Store B is Active' },
  ...login(),
  { action: 'Open the item with the pending Discard', data: 'N/A', expected: 'The Discard request is still pending (not cancelled by the reactivation)' },
  { action: 'Click "Open & Scan" on it', data: 'N/A', expected: 'The current "item already has a pending request" validation is shown (not the subscription message)' },
  { action: 'Cancel the pending Discard', data: 'N/A', expected: 'The cancellation follows the current behavior' },
]);
add('TC-49', 'Functional', '[Mailbox][Functional] check that the system should keep suspension restrictions after reactivating an address on a Suspended account', ['AC-12'], 'Normal', 'Functional, Negative', PRE_SUSP, [
  { action: 'Reactivate Store B of the Suspended account from the Operator app', data: `URL: ${OP}`, expected: 'Store B is Active; the account stays Suspended' },
  ...login(SUSP),
  { action: 'Click "Open & Scan" on a Store B item', data: 'N/A', expected: 'The current suspension behavior applies (no subscription message)' },
]);

// ---------- Functional: filter, 1583/IDV, close account ----------
add('TC-50', 'Functional', '[Mailbox][Functional] check that user should see the closed address in Filter by address like the other addresses', ['AC-14', 'AC-G15'], 'Normal', 'Functional, Positive', PRE_MULTI, [
  ...login(),
  { action: 'Open the Filter by address dropdown', data: 'N/A', expected: 'Store A and Store B addresses are both listed as city, state, postal code, in the current order, with no "Closed" label' },
]);
add('TC-51', 'Functional', '[Mailbox][Functional] check that user should see only the closed address\'s items when filtering by it', ['AC-14'], 'Normal', 'Functional, Positive', PRE_MULTI, [
  ...login(),
  { action: 'Select the Store B address in Filter by address', data: ADDR_B, expected: 'Only the 4 Store B items are listed' },
  { action: 'Switch to the Store A address', data: 'N/A', expected: 'Only the 3 Store A items are listed' },
  { action: 'Clear the filter', data: 'N/A', expected: 'All 7 items are listed' },
]);
add('TC-52', 'Functional', '[Mailbox][Functional] check that the system should not show 1583 banners or change the 1583 tab when an item is assigned to a closed US address', ['AC-15'], 'High', 'Functional, Negative', `${PRE_MULTI} Store A Form 1583 is Accepted; Store B (US) was deactivated with 1583 Blank.`, [
  ...login(),
  { action: 'Note the banners and the USPS Form 1583 tab before the assignment', data: 'N/A', expected: 'No 1583 banner; tab state recorded' },
  { action: 'In another tab, assign a new item to Store B from the Operator app', data: `URL: ${OP}`, expected: 'Assignment succeeds' },
  { action: 'Refresh the Mailbox', data: 'N/A', expected: 'No 1583 banner appears; the 1583 tab state is unchanged; no "Submit your USPS Form 1583" email/notification' },
]);
add('TC-53', 'Functional', '[Mailbox][Functional] check that user should not see the closed address as eligible in the 1583 wizard', ['AC-15'], 'Normal', 'Functional, Negative', PRE_MULTI, [
  ...login(),
  { action: 'Open Settings → USPS Form 1583 and start the wizard', data: 'N/A', expected: 'The wizard opens' },
  { action: 'Open the address selection', data: 'N/A', expected: 'The Store B address is not listed as eligible; only active US addresses are listed' },
]);
add('TC-54', 'Functional', '[Mailbox][Functional] check that the system should not trigger ID verification when an item is assigned to a closed international address', ['AC-15'], 'Normal', 'Functional, Negative', 'Beta. Account qa.psm12734.multi@ also holds an international store address (e.g. Toronto 1533) that is Deactivated; ID verification is not required yet.', [
  ...login(),
  { action: 'Assign a new item to the deactivated international address from the Operator app', data: `URL: ${OP}`, expected: 'Assignment succeeds' },
  { action: 'Refresh the Mailbox and check banners and the Identity Verification tab', data: 'N/A', expected: 'No ID-verification banner or tab appears; nothing changes' },
]);
add('TC-55', 'Functional', '[Mailbox][Functional] check that the system should not count packages of a closed address toward the ID-verification risk threshold', ['AC-G14'], 'Normal', 'Functional, Boundary', `${PRE_MULTI} The account is one package below the store's ID-verification risk threshold (packages within 30 days).`, [
  { action: 'Assign 1 package to the deactivated Store B', data: 'Package', expected: 'Assignment succeeds' },
  ...login(),
  { action: 'Check banners and the Identity Verification tab', data: 'N/A', expected: 'ID verification is NOT required (threshold not reached)' },
  { action: 'Assign 1 package to the active Store A', data: 'Package', expected: 'ID verification is now required (threshold reached by active-store packages only)' },
]);
add('TC-56', 'Functional', '[Mailbox][Functional] check that the system should apply the live 1583 / ID-verification behavior after the address is reactivated', ['AC-G13'], 'Normal', 'Functional, Edge', `Beta. ${SINGLE} (account 814091, Anaheim mailbox 25533) and ${MULTI} (account 814092, Anaheim mailbox 27199 + Cleveland OH 44113 mailbox 537), both US stores requiring Form 1583, no form submitted. Live behavior recorded 2026-11-11 (gap analysis section 8).`, [
  ...login(),
  { action: 'Settings → Manage Addresses → "Deactivate this address" on Cleveland → "Confirm Deactivation"', data: 'Cleveland, OH 44113', expected: 'Cleveland is removed from the active addresses' },
  { action: 'Settings → USPS Form 1583 → "Fill Out USPS Form 1583"', data: 'N/A', expected: 'The wizard skips "Choose Address" (only Anaheim eligible); Cleveland is not offered; no ID-verification tab or banner appears' },
  { action: 'Settings → Manage Addresses → Add Address → Ohio → Cleveland → Starter → Add', data: 'Plan: Starter $10/mo, test card on file', expected: 'Cleveland is active again with the same mailbox number 537' },
  { action: 'Open the 1583 wizard again', data: 'N/A', expected: '"Choose Address" lists Anaheim and Cleveland (normal 1583 requirement returns)' },
  { action: 'Operator app → Customers → search 27199 → profile → "Close Account" → confirm', data: `URL: ${OP}, anaheim-admin@softxpertdev.com, ${PW}`, expected: 'Anaheim subscription becomes Closed; the account stays Active (Cleveland active)' },
  { action: 'As the Customer open the 1583 wizard', data: 'N/A', expected: 'Only Cleveland is eligible (address step skipped)' },
  { action: 'As the Customer re-add Anaheim (Manage Addresses → Add Address → California → Anaheim → Starter → Add) and open the wizard', data: 'N/A', expected: 'Anaheim is active again with mailbox 27199; the wizard lists both addresses' },
  { action: 'Operator → Customers → search 25533 → "Close Account"; then Manager → Customers → 814091 → "Reopen Account"', data: `Manager: ${MG}, helmy / 1234`, expected: 'The single account is Closed (login blocked), then Active again with mailbox 25533' },
  { action: `Log in as ${SINGLE} and open Settings → USPS Form 1583 and the Inbox`, data: PW, expected: 'The 1583 tab is shown, the wizard opens at Recipients (one address) and the inbox card says "USPS Form 1583 required" (normal requirement)' },
]);
add('TC-57', 'Functional', '[Mailbox][Functional] check that the system should not create Discard requests for covered items when the account is closed', ['AC-16', 'AC-G12'], 'High', 'Functional, Positive', `${PRE_MULTI} Use a disposable copy of this setup (the account will be closed).`, [
  ...login(),
  { action: 'Open Settings → Close account and close the account', data: 'Reason: QA PSM-12734', expected: 'The account is closed with the current confirmation' },
  { action: 'In the Operator app open Search Mail for the Store B items', data: `URL: ${OP}`, expected: 'The Store B items assigned after the deactivation have NO Discard request' },
  { action: 'Check the Store A items', data: 'N/A', expected: 'Store A items follow the current close-account behavior' },
]);
add('TC-58', 'Functional', '[Mailbox][Functional] check that the system should cancel the earlier automatic Discard requests of items assigned before the deactivation when the account is closed', ['AC-G12'], 'High', 'Functional, Positive', `${PRE_MULTI} The Store B item assigned before the deactivation has a pending automatic Discard request. Disposable setup.`, [
  ...login(),
  { action: 'Close the account (Settings → Close account)', data: 'N/A', expected: 'The account is closed' },
  { action: 'Check the Store B item in Operator → Search Mail', data: `URL: ${OP}`, expected: 'Its pending automatic Discard request is cancelled; the item stays with no pending request' },
]);
add('TC-59', 'Functional', '[Mailbox][Functional] check that user should close the account while covered items exist, and still be blocked by automatic shipments or in-progress operations', ['AC-G12'], 'Normal', 'Functional, Negative', `${PRE_MULTI} Store A has one operation In Progress (locked by the Operator). Disposable setup.`, [
  ...login(),
  { action: 'Try to close the account', data: 'N/A', expected: 'Closing is blocked with the current "operations in progress" message (covered items are not the reason)' },
  { action: 'Complete the Store A operation in the Operator app and try again', data: `URL: ${OP}`, expected: 'The account closes although covered Store B items exist' },
]);

// ---------- Authorization / Authentication ----------
add('TC-60', 'Authorization', '[Mailbox][Authorization] check that a Manager through Remote Login should view covered items but get Action Not Allowed on any operation', ['AC-03', 'AC-G08'], 'High', 'Authorization, Negative', PRE_MULTI, [
  { action: 'Log in to Manager', data: `URL: ${MG}, helmy / 1234`, expected: 'Manager dashboard opens' },
  { action: 'Customers → open the account → click the green "Remote Login"', data: MULTI, expected: 'The customer Inbox opens in a new tab' },
  findCovered(),
  { action: 'Open the item details', data: 'N/A', expected: 'The item and its current status are visible' },
  { action: 'Click "Open & Scan", then "Move to folder"', data: 'N/A', expected: `${MSG1} is shown each time; no request is created` },
]);
add('TC-61', 'Authorization', '[Mailbox][Authorization] check that an Operator through Remote Login should view covered items but get Action Not Allowed on any operation', ['AC-G08'], 'High', 'Authorization, Negative', PRE_MULTI, [
  { action: 'Log in to the Operator app', data: `URL: ${OP}, anaheim-admin@softxpertdev.com, ${PW}`, expected: 'Requests page opens' },
  { action: 'Customers → search the account → click the "Remote Login" icon', data: MULTI, expected: 'The customer Inbox opens in a new tab' },
  findCovered(),
  { action: 'Click "Discard", then "Forward"', data: 'N/A', expected: `${MSG1} is shown each time; no request is created` },
]);
add('TC-62', 'Authorization', '[Mailbox][Authorization] check that a Manager through Remote Login should keep the HIPAA restrictions on covered items', ['AC-03'], 'Normal', 'Authorization, Negative', `${PRE_MULTI} HIPAA is enabled on Store B (Manager → customer → HIPAA) before the deactivation.`, [
  { action: 'Manager → Customers → account → Remote Login', data: `URL: ${MG}, helmy / 1234`, expected: 'Customer Inbox opens' },
  findCovered(),
  { action: 'Open the item', data: 'N/A', expected: 'Content/images are shown or hidden exactly per the current HIPAA permissions of this Manager role' },
  { action: 'Click "Email as PDF"', data: 'N/A', expected: 'Blocked (subscription message or the HIPAA restriction); nothing is sent' },
]);
add('TC-63', 'Authorization', '[Mailbox][Authorization] check that a non-admin sub-user should find their covered items restricted', ['AC-03', 'AC-G02'], 'Normal', 'Authorization, Negative', `${PRE_MULTI} A regular sub-user qa.psm12734.sub@softxpertdev.com exists; one Store B item was assigned to that sub-user.`, [
  ...login('qa.psm12734.sub@softxpertdev.com'),
  findCovered('the sub-user\'s Store B item'),
  { action: 'Click "Open & Scan"', data: 'N/A', expected: `${MSG1} is shown` },
  noRequest,
]);
add('TC-64', 'Authentication', '[Mailbox][Authentication] check that the system should redirect to login when the session expires before an operation on a covered item', ['REQ-01'], 'Normal', 'Authentication, Negative', PRE_MULTI, [
  ...login(),
  findCovered(),
  { action: 'Replace localStorage auth_token with an expired token (DevTools → Application) and reload', data: 'auth_token: <expired token>', expected: 'The Mailbox calls /users/actions/me → 401 and shows the login page' },
  { action: 'Log in again and open the item', data: 'N/A', expected: 'The item has no request' },
]);

// ---------- API ----------
const apiCase = (id, title, covers, prio, labels, steps, pre = PRE_MULTI) => add(id, 'API', title, covers, prio, labels, pre, steps);
const opNote = '(endpoint = the request the Mailbox sends for this action; copy it from DevTools → Network on an active Store A item)';
apiCase('TC-65', '[Mailbox][API] check that the system should return covered items with their status and closed address in the mail list', ['AC-01', 'AC-02'], 'High', 'API, Positive', [
  apiLogin(),
  { action: 'Get the mail list', data: `GET ${API}/items?page=1&is_trashed=0  Authorization: Bearer <token>`, expected: '200; the 4 Store B items are returned' },
  { action: 'Check each Store B item in the response', data: 'N/A', expected: 'Each has its current status and the Store B address (city, state, postal code) and store subscription id' },
]);
apiCase('TC-66', '[Mailbox][API] check that the system should reject an Open & Scan request on a covered item with 422', ['AC-G07'], 'High', 'API, Negative', [
  apiLogin(),
  { action: `Send the Open & Scan request for a Store B item ${opNote}`, data: 'item id: <Store B item id>', expected: '422 with the message "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."' },
  { action: 'Send the same request for a Store A item', data: 'item id: <Store A item id>', expected: '2xx; request created (control)' },
  { action: 'GET the Store B item', data: `GET ${API}/items?page=1&is_trashed=0`, expected: 'No request on the Store B item' },
]);
apiCase('TC-67', '[Mailbox][API] check that the system should reject Forward, Pickup, Discard, Shred, Return, Transfer and Consolidate on a covered item with 422', ['AC-G07'], 'High', 'API, Negative', [
  apiLogin(),
  { action: `Send each request for a Store B item ${opNote}`, data: 'Forward, Pickup, Discard, Shred, Return to Sender, Transfer, Consolidate', expected: 'Each returns 422 with the subscription message' },
  { action: 'GET the item', data: 'N/A', expected: 'No request was created' },
]);
apiCase('TC-68', '[Mailbox][API] check that the system should reject move to folder, favorite and trash on a covered item with 422', ['AC-G07'], 'Normal', 'API, Negative', [
  apiLogin(),
  { action: `Send move-to-folder, favorite and trash for a Store B item ${opNote}`, data: 'folder: QA-12734', expected: 'Each returns 422 with the subscription message' },
  { action: 'GET the item', data: 'N/A', expected: 'Folder, favorite flag and trash flag are unchanged' },
]);
apiCase('TC-69', '[Mailbox][API] check that the system should process only eligible IDs in a bulk request with covered and eligible items', ['AC-08', 'AC-G07'], 'High', 'API, Edge', [
  apiLogin(),
  { action: `Send a bulk Open & Scan with 2 Store A ids and 2 Store B ids ${opNote}`, data: 'ids: [A1, A2, B1, B2]', expected: 'Only A1 and A2 get requests; B1 and B2 are reported as excluded with the subscription reason (or 422 for them), never processed' },
  { action: 'Send the bulk request with only Store B ids', data: 'ids: [B1, B2]', expected: '422 with the subscription message; nothing processed' },
]);
apiCase('TC-70', '[Mailbox][API] check that the system should reject an Account API-key request on a covered item with 422', ['AC-G05', 'AC-G07'], 'High', 'API, Negative', [
  { action: 'Create an API key in Settings → Integrations → Developer API', data: `${MULTI}`, expected: 'The key is created' },
  { action: 'With the API key, list items (Account API documentation)', data: 'N/A', expected: 'Store B items are listed' },
  { action: 'With the API key, send open/scan, discard, rescan and shred for a Store B item', data: 'item id: <Store B item id>', expected: 'Each returns 422 with the subscription message; no request is created' },
]);
apiCase('TC-71', '[Mailbox][API] check that the system should reject an operation sent from a stale tab after the address was deactivated', ['AC-G07'], 'Normal', 'API, Edge', [
  ...login(),
  { action: 'Open a Store C item (address still Active) and keep the tab open', data: 'N/A', expected: 'The item details are shown' },
  { action: 'In another tab deactivate the Store C address (Settings → Mailboxes)', data: 'N/A', expected: 'Store C is Deactivated' },
  { action: 'In the first tab click "Open & Scan" without reloading', data: 'N/A', expected: 'The API returns 422 and the subscription message is shown; no request is created' },
], `Beta. Account ${MULTI} with an active Store C address holding 1 item (disposable).`);
apiCase('TC-72', '[Mailbox][API] check that the system should return 401 for an operation on a covered item without a token', ['REQ-01'], 'Normal', 'API, Negative', [
  { action: `Send the Open & Scan request for a Store B item without Authorization ${opNote}`, data: 'no token', expected: '401 Unauthorized; no request created' },
  { action: 'Send it with an invalid token', data: 'Authorization: Bearer invalid', expected: '401 (or the current invalid-token code); no request created' },
]);

// ---------- Responsiveness / Mobile view ----------
add('TC-73', 'Responsiveness', '[Mailbox][Responsiveness] check that user should see the closed address and both dialogs correctly at tablet and desktop widths', ['REQ-02'], 'Low', 'Responsiveness, Positive', PRE_MULTI, [
  ...login(),
  { action: 'Set the window to 1440, 1024 and 768 px wide', data: 'Widths: 1440 / 1024 / 768', expected: 'The Store B address label is fully readable (no overlap/cut) at every width' },
  { action: 'At each width, trigger the single "Action Not Allowed" and the bulk "Please Confirm" dialogs', data: 'N/A', expected: 'Both dialogs fit the screen, text wraps, buttons are reachable' },
]);
add('TC-74', 'Mobile view', '[Mailbox][Mobile view] check that user should see covered items and the Action Not Allowed dialog correctly in mobile web view', ['REQ-02'], 'Low', 'Mobile view, Positive', PRE_MULTI, [
  ...login(),
  { action: 'Switch to a 375 × 812 viewport (DevTools device mode)', data: 'iPhone X 375 px', expected: 'The Inbox shows the Store B items with their address' },
  { action: 'Open a Store B item and tap "Open & Scan"', data: 'N/A', expected: `${MSG1} fits the screen; the close button works` },
]);


// ---------- PQ-1 (PO 2026-11-11, comment 60152): items assigned before closing/deactivation keep current behavior ----------
add('TC-75', 'Functional', '[Mailbox][Functional] check that user should download and email as PDF an item assigned before the deactivation as today', ['AC-G17'], 'High', 'Functional, Positive', `${PRE_MULTI} The Store B item assigned before the deactivation was scanned before the deactivation (it is in Scan Archive) and has the automatic Discard request created by the deactivation.`, [
  ...login(),
  findCovered('the Store B item assigned BEFORE the deactivation (in Scan Archive)'),
  { action: 'Click "Download"', data: 'N/A', expected: 'The scanned content downloads as before this story; no subscription dialog' },
  { action: 'Click "Email as PDF" and send it', data: 'Email: qa.psm12734.multi@softxpertdev.com', expected: 'The current success message is shown; no subscription dialog' },
  { action: 'Repeat both actions on a Store B item assigned AFTER the deactivation', data: 'N/A', expected: `The dialog ${MSG1} is shown for each` },
]);
add('TC-76', 'Functional', '[Mailbox][Functional] check that user should move an item assigned before the deactivation to a folder and add it to favorites as today', ['AC-G17'], 'Normal', 'Functional, Positive', PRE_MULTI, [
  ...login(),
  findCovered('the Store B item assigned BEFORE the deactivation'),
  { action: 'Click "Move to folder" and pick a folder', data: 'Folder: QA-12734', expected: 'The item moves to the folder as before this story' },
  { action: 'Click the favorites (star) icon', data: 'N/A', expected: 'The item is starred' },
  { action: 'Do the same on a Store B item assigned AFTER the deactivation', data: 'N/A', expected: `The dialog ${MSG1} is shown; the item stays in the Inbox, not starred` },
]);
add('TC-77', 'Functional', '[Mailbox][Functional] check that user should see only items assigned after the deactivation counted as restricted in a mixed old and new selection', ['AC-06', 'AC-G17'], 'High', 'Functional, Negative', `${PRE_MULTI} The Store B item assigned before the deactivation was scanned before the deactivation (it is in Scan Archive) and has the automatic Discard request created by the deactivation.`, [
  ...login(),
  { action: 'Filter by the Store B address and select the item assigned before the deactivation and 2 items assigned after it', data: ADDR_B, expected: '3 selected' },
  { action: 'Click "Move to folder" and pick a folder', data: 'Folder: QA-12734', expected: `"Please Confirm" shows "2 of the selected mail items cannot be processed…" and ${REASON}` },
  { action: 'Confirm', data: 'N/A', expected: 'Only the item assigned before the deactivation moves to the folder' },
]);
add('TC-78', 'API', '[Mailbox][API] check that the system should accept actions on items assigned before the deactivation and reject them on items assigned after it', ['AC-G07', 'AC-G17'], 'High', 'API, Positive', `${PRE_MULTI} The Store B item assigned before the deactivation was scanned before the deactivation (it is in Scan Archive) and has the automatic Discard request created by the deactivation.`, [
  apiLogin(),
  { action: `Send the move-to-folder request for the Store B item assigned BEFORE the deactivation ${opNote}`, data: 'folder: QA-12734', expected: '2xx; the item is moved (current behavior)' },
  { action: 'Send the same request for a Store B item assigned AFTER the deactivation', data: 'folder: QA-12734', expected: '422 with the subscription message; the item is not moved' },
]);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(cases, null, 1));
console.log(`wrote ${cases.length} cases → ${OUT}`);
