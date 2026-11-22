// PSM-12534 run builder: run-summary.json (+ run.story for render_run_page.js), report.md, bugs/ (list + reports),
// 05_Bugs master list and the Zephyr results JSON.
// Usage: node tools/build_12534.js "<run dir>"
const fs = require('fs');
const path = require('path');
const RUN = process.argv[2];
const STORY_DIR = path.resolve(RUN, '..', '..');
const DIR = path.basename(RUN);
const cases = JSON.parse(fs.readFileSync(path.join(STORY_DIR, '02_Test-Cases', 'PSM-12534_cases.json'), 'utf8'));
const rtm = JSON.parse(fs.readFileSync(path.join(STORY_DIR, '03_RTM', 'PSM-12534_rtm.json'), 'utf8'));
const KEY = Object.fromEntries(rtm.test_cases.map((t) => [t.id, t.key]));
const S = { s01: 's01-ta4-193951-9374', s02: 's02-ta1-193951-9374', s03: 's03-tat1-193951-9374', s04: 's04-tat2-193951-9374', s05: 's05-tam-193951-9374', s06: 's06-ta3-193951-9374', s07: 's07-ta6-193951-9374', s08: 's08-ta5-193951-9374', s09: 's09-tad-200135-90d2', s10: 's10-ta2-193951-9374', none: '' };
const SPEC = { s01: '01-ta4-direct-close', s02: '02-ta1-blocked-and-negatives', s03: '03-tat1-request-mode', s04: '04-tat2-request-reject', s05: '05-tam-multistore', s06: '06-ta3-operator-role', s07: '07-ta6-double-click-reopen', s08: '08-ta5-self-closure-and-old', s09: '09-tad-demo-manual-shipment', s10: '10-ta2-mobile-and-discard', none: '—' };
const shot = (s, f) => (f ? `browser-sessions/${S[s]}/screenshots/${f}` : '');
const P = 'passed', F = 'failed', B = 'blocked';
const RQ = 'No beta store is in close-REQUEST mode: the mode follows the brand store\'s setting 70 (user: brand-level is expected), every PostScan Mail store (brand 6) is 1 and a store with no row also closes directly. Needs setting 70 = 0 on a brand (DB) to test.';
// [status, session, start, end (UTC HH:MM:SS), note, screenshot]
const R = {
  'TC-01': [P, 's01', '17:45:00', '17:45:54', 'ta4 (29657) closed from the profile: "Account [QA A4PSM12534 - 29657] has been closed."; reload → Closed, Closed By anaheim admin.', 'tc01-success-message.png'],
  'TC-02': [P, 's01', '17:46:01', '17:47:00', '859125/859133/859134/859135 unchanged (op 14 / 60), no Recycle created; history ends with "Item Assigned".', ''],
  'TC-03': [P, 's01', '17:46:01', '17:47:00', '859124 Scan canceled (status 2, "Scan Canceled"), item back to 60, no Recycle.', ''],
  'TC-04': [P, 's01', '17:46:01', '17:47:00', '859131 Shred canceled (status 14, "Shred (Paid) - Canceled"), no Recycle.', ''],
  'TC-05': [P, 's01', '17:46:01', '17:47:00', '859132 customer Discard still "Discard - Pending" (op 10 / 9); no extra Recycle.', ''],
  'TC-06': [P, 's02', '17:42:01', '17:43:53', 'ta1 (33885) with a pending automated shipment: close → 403 code 188, "Please complete the pending shipment request(s) for the customer and try again."; account and items unchanged.', 'tc06-after-confirm-attempt2.png'],
  'TC-07': [P, 's02', '17:44:38', '17:45:52', 'ta7 Scan locked (in progress) → close 403 code 85, "Customer account [ QA A7PSM12534 - 35778 ] has in progress operations."; unchanged.', 'tc07-after-confirm.png'],
  'TC-08': [F, 's01', '17:44:34', '17:47:30', 'Regression (Closed Accounts): no row before closure (OK); after closure Total mail items 6 instead of 7 — the item with the pending customer Discard is not counted (D56).', 'tc08-tc37-closed-accounts-row.png'],
  'TC-09': [P, 's02', '17:44:04', '17:44:32', 'Rejected closure (33885) not in Closed Accounts; API data [].', 'tc09-closed-accounts-33885.png'],
  'TC-10': [F, 's01', '17:46:01', '17:48:00', 'Only the Discard stays pending (OK), but Total mail items 6 instead of 7 (D56). No recycled/shipped/picked-up items existed to exclude.', ''],
  'TC-11': [P, 's01', '17:51:33', '17:52:10', 'Item 859263 assigned after closure → New Items After Closing 1 (Total 7 because of D56).', 'tc11-new-items-after-closing.png'],
  'TC-12': [B, 'none', '', '', RQ, ''],
  'TC-13': [B, 'none', '', '', RQ, ''],
  'TC-14': [B, 'none', '', '', RQ, ''],
  'TC-15': [B, 'none', '', '', `${RQ} (After a DIRECT closure at Atlanta the item results matched: Scan/Shred canceled, Discard pending, no Recycle.)`, ''],
  'TC-16': [B, 'none', '', '', RQ, ''],
  'TC-17': [B, 'none', '', '', `${RQ} Manager has no close-request reject action ("Operator Requests" = ShipDesk retail requests).`, ''],
  'TC-18': [F, 's03', '17:46:34', '17:47:10', 'Regression: request part blocked (no request mode); after the direct closure at Atlanta Total mail items 4 instead of 5 (D56).', 'tc18-closed-accounts-118.png'],
  'TC-19': [P, 's05', '17:41:40', '17:43:14', 'Closed tam at Anaheim: subscription 467234 → 5, account stays Active, Albuquerque subscription 1.', 'tc19-02-close-dialog.png'],
  'TC-20': [P, 's05', '17:43:14', '17:43:20', 'Albuquerque items unchanged (Scan still pending); Anaheim Discard pending, no Recycle.', ''],
  'TC-21': [F, 's05', '17:44:54', '17:46:13', 'Regression: Albuquerque report Total 3 (OK); Anaheim Total 2 instead of 3 — the pending customer Discard item is not counted (D56).', 'tc21-01-ana-closed-accounts-18182.png'],
  'TC-22': [P, 's10', '18:03:37', '18:04:43', 'Discard of ta2 → Recycle (op 10 / 12) only for its 4 items.', 'tc40-02-discard-success-375.png'],
  'TC-23': [P, 's10', '18:04:48', '18:05:09', 'After ta2 discard, ta4 items unchanged; 29657 still Total 7 / New 1.', 'tc23-01-desktop-29657.png'],
  'TC-24': [P, 's05', '17:47:07', '17:50:00', 'Discard at Albuquerque recycled only the 3 Albuquerque items; Anaheim items unchanged.', 'tc24-03-discard-toast.png'],
  'TC-25': [P, 's10', '18:05:09', '18:06:21', 'Discard Selected (2) [814100, 814102] → 9 items recycled; the 2 customer-Discard items kept a single Recycle each.', 'tc25-04-discard-selected-success-1440.png'],
  'TC-26': [P, 's10', '18:02:36', '18:03:32', 'Discard dialog → Cancel: no recycle call, counts unchanged.', 'tc26-03-after-cancel-375.png'],
  'TC-27': [P, 's01', '17:52:20', '17:54:15', 'Manager Activity Log: "anaheim admin closed the account." + system canceled scan/shred; no Recycle entries (the Operator app has no activity log).', 'tc27-manager-activity-log.png'],
  'TC-28': [P, 's08', '17:57:13', '17:59:00', 'Account 814090 (closed 2026-11-10, old behaviour): its system Recycle operations are unchanged (status 12); nothing migrated.', 'tc28-02-search-mail-857598-history.png'],
  'TC-29': [P, 's01', '17:55:52', '17:56:20', 'Closed profile offers only "Reopen Account"; Close Account not shown.', 'tc29-profile-already-closed.png'],
  'TC-30': [F, 's07', '17:53:10', '17:56:08', 'Double-click sent 2 close calls: one 200, one 401 "Account closed"; UI shows success AND "is already closed" error. Data OK (one closure) (D57).', 'tc30-03-after-dblclick.png'],
  'TC-31': [P, 's07', '17:56:11', '18:01:31', 'Manager Reopen → Active; canceled Scan stays canceled, Discard still pending; new Scan request accepted; not in Closed Accounts.', 'tc31-03-after-reopen.png'],
  'TC-32': [P, 's08', '17:52:59', '17:57:04', 'Customer self-closure still creates system Discard requests for both items (pre-story behaviour kept).', 'tc32-06-confirm-dialog.png'],
  'TC-33': [B, 'none', '', '', 'Auto-closure needs an account past its suspension period; cannot be produced on beta.', ''],
  'TC-34': [P, 's01', '17:41:27', '17:44:11', 'Close Account dialog opens; Cancel keeps the account Active. Dialog has no reason field (TC wording to update).', 'tc34-tc36-close-dialog.png'],
  'TC-35': [B, 's03', '17:43:13', '17:44:45', `${RQ} Atlanta showed the direct-close dialog.`, 'tc35-02-close-dialog-step1.png'],
  'TC-36': [F, 's01', '17:41:27', '17:44:11', 'Dialog still says "All mail items for this customer will be Discarded ." although items are now kept (D54).', 'tc34-tc36-close-dialog.png'],
  'TC-37': [F, 's01', '17:47:00', '17:48:00', 'Regression: row Mailbox / Customer / Closing Date correct; Total mail items 6 instead of 7 (D56).', 'tc08-tc37-closed-accounts-row.png'],
  'TC-38': [P, 's01', '17:56:27', '17:57:06', '1024 / 768: card layout, counts readable, no horizontal overflow.', 'tc38-closed-accounts-1024x768.png'],
  'TC-39': [P, 's10', '18:00:24', '18:02:32', '375 px: closed ta2 from the profile; dialog and success message fit; Scan canceled, no Recycle.', 'tc39-05-close-success-375.png'],
  'TC-40': [P, 's10', '18:03:37', '18:04:43', '375 px Discard: counts match desktop (4 / 0); success toast; 4 items recycled.', 'tc40-02-discard-success-375.png'],
  'TC-41': [P, 's02', '17:45:56', '17:50:44', 'Removing auth_token without reload keeps the in-memory session (same as the PSM-12437 TC-35 user decision: by design); reload → login page; logout in another tab → redirected to login. Account stays Active.', 'tc41-tab0-after-logout-in-tab1.png'],
  'TC-42': [P, 's02', '17:50:44', '17:51:21', 'Logged out: /reports/closed-accounts → Operator login, no data.', 'tc42-deeplink-logged-out.png'],
  'TC-43': [P, 's02', '17:51:25', '17:53:26', 'Atlanta operator: 33885 not found; direct profile URL redirects; site-101 API 403.', 'tc43-atlanta-search-33885.png'],
  'TC-44': [P, 's05', '17:46:13', '17:47:03', 'Atlanta operator: tam not in its Closed Accounts (UI + API 0 rows).', 'tc44-atl-search-M1PSM12534.png'],
  'TC-45': [P, 's01', '17:45:24', '17:45:30', 'POST close → 200 {"success":true,"mailbox_numbers":["29657"]}; item statuses kept.', ''],
  'TC-46': [B, 's04', '17:41:24', '17:41:29', `${RQ} At Atlanta the API call closed the account directly (200).`, ''],
  'TC-47': [P, 's02', '17:43:59', '17:44:01', 'API close with a pending automated shipment → 403 code 188 "Account has pending automated shipments".', ''],
  'TC-48': [B, 's04', '17:42:09', '17:42:11', RQ, ''],
  'TC-49': [P, 's01', '17:55:52', '17:56:20', 'Closing an already-Closed account (814102, 814090) → rejected (401 code 2 "Account closed"), nothing changed.', ''],
  'TC-50': [P, 's02', '17:53:26', '17:53:28', 'No token → 401 code 32.', ''],
  'TC-51': [P, 's02', '17:53:28', '17:53:31', 'Atlanta operator token on an Anaheim account → 403 code 15; nothing closed.', ''],
  'TC-52': [P, 's02', '17:53:41', '17:53:46', 'Customer token → 403 code 15 on close and recycle-account-items.', ''],
  'TC-53': [P, 's02', '17:53:55', '17:53:58', 'Foreign subscription id → 404 code 9412; both accounts stay Active.', ''],
  'TC-54': [P, 's02', '17:53:58', '17:54:01', 'Missing / empty account_store_subscription_ids → 422 code 19 with the field validation.', ''],
  'TC-55': [F, 's05', '17:50:31', '17:50:40', 'Scope OK (Anaheim items unchanged), but recycle-account-items on an account with no items left → 403 code 257 "Recycle not allowed for account" instead of 200 (D58, needs decision).', ''],
  'TC-56': [F, 's01', '17:47:00', '17:48:00', 'Regression: closed-accounts API items_count 6 instead of 7 (D56).', ''],
  'TC-57': [B, 'none', '', '', RQ, ''],
  'TC-58': [P, 's01', '17:46:01', '17:47:00', 'Scan and Shred canceled, Discard kept (ta4). Pickup / manual shipment covered by TC-61 at DEMO.', ''],
  'TC-59': [B, 'none', '', '', RQ, ''],
  'TC-60': [P, 's01', '17:46:01', '17:47:00', 'After closure exactly one pending operation (the Discard on 859132); no new Recycle.', ''],
  'TC-61': [P, 's09', '18:02:27', '18:05:13', 'DEMO (manual shipment): closure not blocked; shipment canceled ("Forward Canceled", op status 18, item back to 60); Discard still pending; no Recycle.', 'tc61-05-searchmail-133956-forward-canceled.png'],
  'TC-62': [P, 's09', '18:05:21', '18:05:23', 'Close → 200 success; a second call → 401 code 2; items unchanged.', ''],
  'TC-63': [F, 's06', '17:41:31', '17:47:49', 'Operator-role user (qa.psm12419.op@) has no "Close Account" on the profile and the API returns 403 code 15 (D55). Closed with the Admin token to continue: results as expected.', 'tc63-01-profile-no-close-account.png'],
  'TC-64': [P, 's06', '17:47:49', '17:51:00', 'Operator role discarded 23221 only: Recycle for its 2 items, customer Discard unchanged, other accounts unchanged.', 'tc64-04-after-discard-grid.png'],
  'TC-65': [B, 's01', '17:54:23', '17:55:45', 'Closure email sent ("Your PostScan Mail account has been closed.", Success) but the developer dashboard does not show the email body, so its wording could not be checked.', 'tc65-email-log-list.png'],
};
const day = '2026-11-12T';
const iso = (t) => (t ? `${day}${t}.000Z` : null);
const ms = (a, b) => (a && b ? Math.max(0, Date.parse(iso(b)) - Date.parse(iso(a))) : 0);
const testCases = cases.map((c) => {
  const [status, s, a, b, note, sh] = R[c.id];
  return { id: c.id, key: KEY[c.id], name: `${KEY[c.id]} ${c.title}`, spec: SPEC[s], type: c.type, status, steps: [{ desc: c.title, status, note }], session: S[s] || null,
    startedAt: iso(a), endedAt: iso(b), durationMs: ms(a, b), lastRun: { dir: DIR, at: iso(b) || `${day}18:06:27.000Z` }, screenshots: sh ? [{ path: shot(s, sh), caption: path.basename(sh, '.png') }] : [] };
});
const cnt = (st) => testCases.filter((t) => t.status === st).length;
const summary = { total: testCases.length, passed: cnt(P), failed: cnt(F), blocked: cnt(B), warnings: 0, viewMismatch: 0, flaky: 0, naDescoped: 0, notRun: 0 };

const OP = 'https://operatorbeta.postscanmail.com/';
const RPT = 'https://operatorbeta.postscanmail.com/reports/closed-accounts';
const login = (email) => [`Open ${OP}`, `Enter Email "${email}" and the operator password, then click "Log in"`];
const ev = (s, f) => `browser-sessions/${S[s]}/${f}`;
const D = [
  { id: 55, sev: 'High', pri: 'High', inStory: true, tc: 'TC-63', title: '[Operator][Customers] An operator with the Operator role cannot close a customer account (no "Close Account" action, API 403)',
    desc: 'Operators with the Operator role (not Admin) have no "Close Account" action on the customer profile, and POST /accounts/{id}/account-store-subscriptions/actions/close returns 403 "Unauthorized access" with their token. The same operator can Discard closed accounts, and the tester-confirmed rule for PSM-12534 is that both roles (Admin and Operator) can close and discard.',
    steps: [...login('qa.psm12419.op@softxpertdev.com'), 'Click "Customers" in the top menu', 'Type 23221 in Search and open "QA A3PSM12534" (https://operatorbeta.postscanmail.com/customers/108049)', 'Look for "Close Account" on the Profile, Billing, Users, Notes and Subscription tabs', 'With the same operator token, POST https://ml-api-beta.maillabs.com/api/v2/accounts/814097/account-store-subscriptions/actions/close {"account_store_subscription_ids":[467231]}'],
    expected: 'An Operator-role operator can close the account like an Admin: "Close Account" is shown and the API returns 200.',
    actual: 'No "Close Account" action on any tab; the API returns 403 {"code":15,"msg":"Unauthorized access"}. anaheim-admin@ (Admin) gets 200 for the same call.',
    evidence: [ev('s06', 'screenshots/tc63-01-profile-no-close-account.png'), ev('s06', 'logs/api-tc63-close-op_role.log'), ev('s06', 'logs/api-tc63-close-op_ana-fallback.log')], tech: 'POST /api/v2/accounts/814097/account-store-subscriptions/actions/close → 403 code 15 (operator is_admin 0). May be an older admin-only restriction rather than new code.' },
  { id: 54, sev: 'Medium', pri: 'Normal', inStory: true, tc: 'TC-36', title: '[Operator][Customers] Close Account dialog still says "All mail items for this customer will be Discarded" although the items are now kept',
    desc: 'After PSM-12534 an operator closure keeps the mail items (no Discard is created), but the confirmation dialog still tells the operator that all mail items will be discarded. The text is wrong for the new behaviour. Note: the gap-analysis answer Q9 said "no text change" — confirm whether this text should change.',
    steps: [...login('anaheim-admin@softxpertdev.com'), 'Click "Customers" in the top menu', 'Search any Active Anaheim customer (e.g. 33885) and open the profile (https://operatorbeta.postscanmail.com/customers/160159)', 'Click "Close Account"'],
    expected: 'The dialog does not promise that the mail items will be discarded/recycled automatically.',
    actual: 'The dialog reads "All mail items for this customer will be Discarded ." / "Please make sure any important mail items are forwarded or picked up before you close the account". After closing, the items are kept and no Discard is created.',
    evidence: [ev('s01', 'screenshots/tc34-tc36-close-dialog.png'), ev('s01', 'logs/api-after-close-859125.log')], tech: 'Same dialog at every store and at 375 px. It has no reason field, so the UI always sends close_account_store_subscription_reason "".' },
  { id: 56, sev: 'Medium', pri: 'Normal', inStory: false, tc: 'TC-08', title: '[Operator][Reports] Closed Accounts "Total mail items" leaves out items that have a pending customer Discard',
    desc: 'Regression area (the PO removed the Closed Accounts AC on 2026-11-11). After an operator closure, items with a pending customer Discard stay at the store (Recycle Pending), but the report counts only items in statuses 60 / 4 / 8 / 70, so they are not in Total mail items. Seen at Anaheim (29657: 6 instead of 7; 18182: 2 instead of 3) and Atlanta (118: 4 instead of 5).',
    steps: [...login('anaheim-admin@softxpertdev.com'), 'Click "Customers", search 29657 (qa.psm12534.a4@softxpertdev.com, 7 items, one with a customer Discard pending) and open the profile', 'Click "Close Account" and confirm', `Click "Reports" → "Closed Accounts" (${RPT})`, 'Type 29657 in "Mailbox or Name"'],
    expected: 'Total mail items = 7 (every item still at the store, including the one with the pending customer Discard).',
    actual: 'Total mail items = 6. The API returns items_count 6 for the same row.',
    evidence: [ev('s01', 'screenshots/tc08-tc37-closed-accounts-row.png'), ev('s01', 'logs/api-tc56-closed-accounts.log'), ev('s05', 'screenshots/tc21-01-ana-closed-accounts-18182.png'), ev('s03', 'screenshots/tc18-closed-accounts-118.png')], tech: 'GET /api/v2/service-sites/{site}/accounts?filter_account_statuses[]=0&filter_subscription_statuses[]=5&filter_item_last_statuses[]=60&[]=4&[]=8&[]=70&with_items_count=1 — status 9 (Recycle Pending) is not in the item filter. May be intended (the item is already queued for discard): PO to confirm.' },
  { id: 57, sev: 'Low', pri: 'Low', inStory: false, tc: 'TC-30', title: '[Operator][Customers] Double-clicking "Close Account" sends two close requests; the second returns 401 and shows "is already closed" next to the success message',
    desc: 'The dialog button is not disabled after the first click. A double click sends two close calls: one succeeds, the other is answered 401 "Account closed", and the UI shows the green success message together with a red error. Data is correct (one closure).',
    steps: [...login('anaheim-admin@softxpertdev.com'), 'Click "Customers", search 14913 and open "QA A6PSM12534" (https://operatorbeta.postscanmail.com/customers/160892)', 'Click "Close Account"', 'Double-click the "Close Account" button in the dialog quickly', 'Look at the messages and DevTools → Network / Console'],
    expected: 'Only one close request is sent and only the success message is shown (a duplicate, if any, gets a non-auth status such as 409 and no error is shown).',
    actual: 'Two POSTs to …/accounts/814103/account-store-subscriptions/actions/close: 200 and 401 {"code":2,"msg":"Account closed"}. UI shows "Account [QA A6PSM12534 - 14913] has been closed." and "Customer account [ QA A6PSM12534 - 14913 ] is already closed."; console logs the 401.',
    evidence: [ev('s07', 'screenshots/tc30-03-after-dblclick.png'), ev('s07', 'logs/tc30-close-requests-detail.log'), ev('s07', 'logs/tc30-console-dblclick.log')], tech: 'Probably not introduced by PSM-12534. Already-closed accounts are rejected with HTTP 401 (code 2), a business rule answered with an auth status.' },
  { id: 58, sev: 'Low', pri: 'Low', inStory: true, tc: 'TC-55', title: '[Operator][API] recycle-account-items returns 403 "Recycle not allowed for account" for a closed account with no items left at the store',
    desc: 'After the Albuquerque items of a multi-store closed account were discarded, calling recycle-account-items again for the same account returns 403 code 257 instead of a success with nothing to do. Decision needed: this may be the intended guard.',
    steps: [...login('albuquerque-admin@softxpertdev.com'), `Click "Reports" → "Closed Accounts" (${RPT}), search 52, click "Discard" and confirm`, 'With the same operator token, POST https://ml-api-beta.maillabs.com/api/v2/operations/actions/recycle-account-items {"account_ids":[814100]}'],
    expected: '200 with nothing recycled (TC-55).',
    actual: '403 {"code":257,"msg":"Recycle not allowed for account","data":[814100]}. Anaheim items of the same account stay unchanged (scope correct).',
    evidence: [ev('s05', 'logs/api-tc55-abq-recycle-814100.log')], tech: 'POST /api/v2/operations/actions/recycle-account-items → 403 code 257 when the account has no remaining items at the operator\'s store.' },
];
const defects = D.map((d) => ({ id: d.id, title: d.title, severity: d.sev, priority: d.pri, story: 'PSM-12534', scenario: `${KEY[d.tc]} ${d.tc}`, status: 'Draft — needs your approval', inStory: d.inStory,
  steps: d.steps, expected: d.expected, actual: d.actual, evidence: d.evidence, shot: d.evidence.find((e) => e.endsWith('.png')) }));

const story = {
  key: 'PSM-12534', title: 'Preserve Mail Items When an Operator Closes or Requests to Close an Account', pageTitle: 'PSM-12534 · Preserve Mail Items on Operator Closure · beta run',
  lede: `Beta, ${summary.total} Zephyr cases (cycle PSM-R4): ${summary.passed} passed, ${summary.failed} failed, ${summary.blocked} blocked. The core change works: an operator closure creates no Discard, cancels pending Scan / Shred / manual shipment, keeps the customer's Discard pending, and still blocks on automated shipments and in-progress operations.`,
  verdictNotes: ['Not ready to close: D55 (High) — Operator-role users cannot close accounts; D54 — the close dialog still says the items will be discarded.', 'Close-REQUEST mode could not be tested (11 cases blocked): no beta brand has setting 70 = 0.', 'Regression: the Closed Accounts total leaves out items with a pending customer Discard (D56, 6 cases).'],
  acsTitle: 'Acceptance criteria',
  acs: [['ok', 'AC-01/02', 'Existing validations still apply (automated shipment 188, in-progress 85); a rejected closure changes nothing'], ['ok', 'AC-03', 'Operator closure keeps item statuses and creates no Discard'], ['warn', 'AC-04', 'Close request: not testable on beta (no request-mode brand)'], ['ok', 'AC-06/07', 'Multi-store: only the operator\'s store subscription closes; other store unchanged'], ['ok', 'AC-08/09', 'Manual Discard (row, selected, 375 px) only for that account at that store'], ['warn', 'AC-10', 'Web and 375 px work; Operator-role users cannot close (D55)'], ['fail', 'REQ-08 (regression)', 'Closed Accounts total excludes pending-Discard items (D56)']],
  blockers: [RQ, 'TC-33: auto-closure needs an account past its suspension period.', 'TC-65: the developer dashboard shows the closure email metadata but not its body.'],
  bugLede: 'All bugs are drafts waiting for your approval. Suggested assignee / Caused By: mostafa ahmed (Development sub-task PSM-12536 and the story transition to Ready for Testing).',
  areaRules: [['TC-(12|13|14|15|16|17|35|46|48|57|59)\\b', 'Close request + Manager'], ['TC-(19|20|21|24|44|55)\\b', 'Multi-store'], ['TC-(22|23|25|26|40|64)\\b', 'Manual Discard'], ['TC-(41|42|43|50|51|52|53|54)\\b', 'Authentication / Authorization / API negatives'], ['TC-(08|09|10|11|18|37|38|56)\\b', 'Closed Accounts report (regression)'], ['TC-(28|32|33|31|30|29|49)\\b', 'Other closures / reopen'], ['TC-', 'Direct closure']],
  areaOrder: ['Direct closure', 'Close request + Manager', 'Multi-store', 'Manual Discard', 'Closed Accounts report (regression)', 'Other closures / reopen', 'Authentication / Authorization / API negatives'],
};
const runSummary = {
  schemaVersion: 2, title: 'PSM-12534 — Preserve Mail Items When an Operator Closes or Requests to Close an Account (beta)', date: '2026-11-12',
  run: { startedAt: '2026-11-12T17:39:51.000Z', endedAt: '2026-11-12T18:06:27.000Z', durationMs: 1596000, mode: 'parallel', environment: 'beta', targetUrl: OP, loginMode: 'fresh',
    sessions: Object.fromEntries(Object.values(S).filter(Boolean).map((s) => [s, { label: s.split('-').slice(0, 2).join('-') }])),
    tools: { node: { ok: true, version: 'v24.19.0' }, 'playwright-cli': { ok: true, version: '0.1.22' }, playwright: { ok: true }, curl: { ok: true } }, story,
    history: [{ dir: DIR, at: '2026-11-12T18:06:27.000Z', note: '10 parallel executors (browser + cataloged API calls), fresh test data (13 QA customers at Anaheim, Atlanta, Albuquerque, DEMO).' }] },
  summary, testCases, defects, flakyHistory: [],
};
fs.writeFileSync(path.join(RUN, 'run-summary.json'), JSON.stringify(runSummary, null, 2));

const tpl = (d) => {
  const dd = D.find((x) => x.id === d.id);
  return `## D${d.id} — ${d.title}\n\n**Title:** ${d.title}\n\n**Description:** ${dd.desc}\n\n**Steps To Reproduce:**\n${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n**Expected Results:** ${d.expected}\n\n**Actual Results:** ${d.actual}\n\n**Attachments:** ${d.evidence.map((e) => `[${path.basename(e)}](${e})`).join(', ')}\n\n**Environments:** beta — Operator https://operatorbeta.postscanmail.com/, API https://ml-api-beta.maillabs.com/api/v2, Chromium (headless), UTC.\n\n**Reproducibility:** 1/1 (one attempt per scenario)\n\n**Severity:** ${d.severity}\n\n**Priority:** ${d.priority}\n\n**Related Test Case(s) / Requirement(s):** ${d.scenario}${d.inStory ? ' — PSM-12534' : ' — regression / outside the story'}\n\n**Technical Details:** ${dd.tech}\n`;
};
fs.mkdirSync(path.join(RUN, 'bugs', 'reports'), { recursive: true });
for (const d of defects) fs.writeFileSync(path.join(RUN, 'bugs', 'reports', `D${d.id}.md`), `# PSM-12534 bug draft\n\n${tpl(d).replace(/\]\((?!http)/g, '](../../')}`);
const index = `| ID | Title | Severity | Priority | Scope | Related TC | Jira | Status |\n|---|---|---|---|---|---|---|---|\n${defects.map((d) => `| D${d.id} | ${d.title} | ${d.severity} | ${d.priority} | ${d.inStory ? 'Story' : 'Regression / outside story'} | ${d.scenario} | — | ${d.status} |`).join('\n')}`;
const notes = '\n\n**Questions (not drafted as bugs):** an already-closed account is rejected with HTTP 401 (code 2) instead of 409/422; system cancellations leave mail_operation_cancellation_id null (status shows the cancel); an operator closure of the last subscription sets subscription_status 0 (first of several = 5); the operator close dialog has no reason field (TCs that ask for a reason need updating).';
const list = (prefix) => `# PSM-12534 — Bug list\n\nRun: ${DIR} (beta, parallel). Template: Title / Description / Steps To Reproduce / Expected Results / Actual Results / Attachments / Environments + extras. Nothing filed yet.\n\n${index}${notes}\n\n${defects.map((d) => tpl(d).replace(/\]\((?!http)/g, `](${prefix}`)).join('\n')}`;
fs.writeFileSync(path.join(RUN, 'bugs', 'bug-list.md'), list('../'));
fs.mkdirSync(path.join(STORY_DIR, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY_DIR, '05_Bugs', 'bug-list.md'), list(`../04_Execution/${DIR}/`));

const report = `# PSM-12534 — ${story.title} — beta run\n\n**Online report:** ${process.env.REPORT_URL || '(publishing)'}\n**Run summary (JSON):** [run-summary.json](./run-summary.json)\n**Bugs:** [bugs/bug-list.md](./bugs/bug-list.md)\n\n- Environment: beta (Operator ${OP}), mode parallel (10 executors), login fresh.\n- Result: ${summary.passed} passed / ${summary.failed} failed / ${summary.blocked} blocked of ${summary.total}.\n- Test data: 02_Test-Cases/PSM-12534_test-data.md (13 QA customers, all closed/discarded by the run except ta1, ta6, ta7, tat2-closed).\n\n## Verdict\n${story.verdictNotes.map((v) => `- ${v}`).join('\n')}\n\n## Blocked\n${story.blockers.map((v) => `- ${v}`).join('\n')}\n\n## Results\n| TC | Key | Status | Note |\n|---|---|---|---|\n${testCases.map((t) => `| ${t.id} | ${t.key} | ${t.status} | ${t.steps[0].note.replace(/\|/g, '/')} |`).join('\n')}\n`;
fs.writeFileSync(path.join(RUN, 'report.md'), report);

const zs = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked' };
const bugOf = { 'TC-63': 'D55', 'TC-36': 'D54', 'TC-08': 'D56', 'TC-10': 'D56', 'TC-18': 'D56', 'TC-21': 'D56', 'TC-37': 'D56', 'TC-56': 'D56', 'TC-30': 'D57', 'TC-55': 'D58' };
const zres = testCases.map((t) => ({ key: t.key, status: zs[t.status], comment: `${t.steps[0].note}${bugOf[t.id] ? ` Bug draft ${bugOf[t.id]} (not filed).` : ''} Run ${DIR}.` }));
fs.writeFileSync(path.join(RUN, 'zephyr-results.json'), JSON.stringify(zres, null, 2));
console.log(JSON.stringify(summary), 'defects', defects.length);
