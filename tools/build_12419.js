// PSM-12419 run builder: run-summary.json (+ run.story for render_run_page.js), report.md, bugs/ (list + reports),
// 05_Bugs master list and the Zephyr results JSON for cycle PSM-R1.
// Usage: node tools/build_12419.js "<run dir>"
const fs = require('fs');
const path = require('path');
const RUN = process.argv[2];
const STORY_DIR = path.resolve(RUN, '..', '..');
const cases = JSON.parse(fs.readFileSync(path.join(STORY_DIR, '02_Test-Cases', 'PSM-12419_cases.json'), 'utf8'));
const rtm = JSON.parse(fs.readFileSync(path.join(STORY_DIR, '03_RTM', 'PSM-12419_rtm.json'), 'utf8'));
const KEY = Object.fromEntries(rtm.test_cases.map((t) => [t.id, t.key]));
const S = { ubc: 'ubc-ui-183129-4d26', aui: 'assign-ui-183129-4d26', sf: 'search-func-183129-4d26', af: 'assign-flow-183129-4d26', re: 'reopen-edge-183129-4d26', au: 'auth-authz-183129-4d26', or: 'orchestrator-retest' };
const R1 = '../execu_2026-11-02_18-31-29/', R2 = '../execu_2026-11-02_19-44-52/';
const S2 = { op: 'operators-194452-eb26', md: 'manager-data-194452-eb26', de: 'deleted-email-194452-eb26' };
const shot = (s, f) => (S2[s] ? `${R2}browser-sessions/${S2[s]}/screenshots/${f}` : `${R1}browser-sessions/${S[s]}/screenshots/${f}`);
const P = 'passed', F = 'failed', B = 'blocked', N = 'na';
// [status, session, startedAt, endedAt, note, screenshot]
const R = {
  'TC-01': [P, 'ubc', '16:35:21', '16:36:59', 'Header Mailbox | Customer | Status | upload icon; ui-check (reference) PASS + warning (column widths/pill colours, see D38).', shot('ubc', 's1-tc01-02-search-29590.png')],
  'TC-02': [P, 'ubc', '16:35:21', '16:36:59', '29590 → "`Nicola Tewhare" and "Tewhare Publishing" both show the red "Closed" pill.', shot('ubc', 's1-tc01-02-search-29590.png')],
  'TC-03': [P, 'ubc', '16:36:59', '16:40:48', 'Suspended "Jamie Syed" 22987 and Active "Kenneth Hurd" 89166 show no label. Payment Issue part not verifiable (no status-3 account at store 101).', shot('ubc', 's2-tc03-search-22987-suspended.png')],
  'TC-04': [P, 'aui', '16:35:21', '16:37:15', 'Pending dropdown: red "Closed" (rgb 210,55,65) before 29590.', shot('aui', 'tc04-pending-29590-closed-label.png')],
  'TC-05': [P, 'aui', '16:43:15', '16:44:29', 'Flagged dropdown shows the Closed label.', shot('aui', 'tc05-flagged-29590-closed-label.png')],
  'TC-06': [P, 'aui', '16:44:32', '16:45:48', 'Returned dropdown shows the Closed label.', shot('aui', 'tc06-returned-29590-closed-label.png')],
  'TC-07': [P, 'ubc', '16:40:53', '16:41:05', 'Mailbox 33103: all 9 recipients show "Closed".', shot('ubc', 's3-tc07-search-33103.png')],
  'TC-08': [P, 'ubc', '16:41:12', '16:41:47', 'Shortened at 1024 px with …; title attribute holds the full name.', shot('ubc', 's4-tc08-29631-1024-hover.png')],
  'TC-09': [P, 'aui', '16:37:19', '16:38:06', 'Pending dropdown: title tooltip with the full name.', shot('aui', 'tc09-pending-29631-hover-fullname.png')],
  'TC-10': [P, 'aui', '16:43:15', '16:44:29', 'Flagged dropdown: title tooltip with the full name.', shot('aui', 'tc10-flagged-29631-hover-fullname.png')],
  'TC-11': [P, 'aui', '16:44:32', '16:45:48', 'Returned dropdown: title tooltip with the full name.', shot('aui', 'tc11-returned-29631-hover-fullname.png')],
  'TC-12': [P, 'ubc', '16:41:59', '16:42:47', 'A→Z (case-insensitive) with Closed rows mixed in; leading punctuation follows MySQL collation.', shot('ubc', 's5-tc12-search-pay-az.png')],
  'TC-13': [P, 'ubc', '16:42:47', '16:43:06', 'Mailbox 10043: accounts 1771 and 73846, all Closed, A→Z.', shot('ubc', 's6-tc13-search-10043.png')],
  'TC-14': [P, 'or', '16:50:26', '16:50:56', 'Re-tested with mailbox 23690 (spec data "Rhonda Hurd" is Transferred): Closed "Daniel Tull" + Active "Julie Kahler"/"Specialized Psychology Services, LLC", same number, A→Z.', shot('or', 'tc14-retest-23690.png')],
  'TC-15': [P, 'aui', '16:38:06', '16:38:49', 'Load More appends page 2 (5 per page); labels and A→Z kept.', shot('aui', 'tc15-after-load-more.png')],
  'TC-16': [P, 'ubc', '16:44:19', '16:44:56', '"There are no records to display." / dropdown "No Results."', shot('ubc', 's8-tc16-empty-state.png')],
  'TC-17': [P, 'sf', '16:35:25', '16:39:35', '"Tewhare" returns the Closed recipient with the pill.', shot('sf', 'tc17-ubc-search-tewhare.png')],
  'TC-18': [P, 'sf', '16:35:25', '16:39:35', '29590 returns the Closed recipient.', shot('sf', 'tc18-ubc-search-29590.png')],
  'TC-19': [P, 'sf', '16:39:42', '16:41:59', 'Pending popup by name.', shot('sf', 'tc19-pending-popup-tewhare.png')],
  'TC-20': [P, 'sf', '16:39:42', '16:41:59', 'Pending popup by mailbox number.', shot('sf', 'tc20-pending-popup-29590.png')],
  'TC-21': [P, 'sf', '16:42:02', '16:43:27', 'Flagged popup by name and number.', shot('sf', 'tc21-flagged-popup-29590.png')],
  'TC-22': [P, 'sf', '16:43:31', '16:45:08', 'Returned popup by name and number.', shot('sf', 'tc22-returned-popup-29590.png')],
  'TC-23': [P, 'sf', '16:45:15', '16:46:01', '"tewh", "TEWHARE", "2959" all include 29590 Closed.', shot('sf', 'tc23-ubc-2959.png')],
  'TC-24': [P, 'af', '17:04:50', '17:07:48', 'Upload & Assign → upload 200, lock 200, complete-assign 200; new item 6181431 (barcode 858382) on 29590. (Weight candidate D45.)', shot('af', 'tc24-mail-management-858382.png')],
  'TC-25': [P, 'af', '16:39:03', '16:42:41', 'Pending item 6181299 assigned; toast "Mail assigned to `Nicola Tewhare - 29590."', shot('af', 'tc25-after-assign-toast.png')],
  'TC-26': [P, 'af', '16:42:45', '16:44:28', 'Flagged item 6181316 assigned.', shot('af', 'tc26-after-assign-toast.png')],
  'TC-27': [P, 'af', '16:44:31', '16:46:14', 'Returned item 6127844 assigned.', shot('af', 'tc27-after-assign-toast.png')],
  'TC-28': [P, 'af', '16:46:20', '16:47:04', 'Still Closed (UI pill + API account_status 0; DB unchanged).', shot('af', 'tc28-ubc-29590-still-closed.png')],
  'TC-29': [P, 'af', '16:47:04', '16:50:43', 'No discard/recycle request; Mail Management shows "Item Assigned" (DB: only upload + assign operations).', shot('af', 'tc29-mail-management-858266.png')],
  'TC-30': [P, 'af', '16:35:27', '17:07:48', 'Count went 0 → 5 → 7, rising exactly with the assignments (incl. 2 API assignments).', shot('af', 'tc30-part2-closed-accounts-29590-after.png')],
  'TC-31': [P, 'de', '17:46:39', '17:55:23', 'Requirement updated 2026-11-05 (no notification for Closed accounts): no New Mail email while Closed for item 6181304 (account 2670) nor for the 12 recipient-type items (accounts 809453 and 377, 2026-11-03). Note: suppression relies on a User not found exception (see PSM-12603).', shot('de', 'tc31-11-email-new-mail-163700-164252.png')],
  'TC-32': [P, 'de', '17:46:39', '17:55:23', 'Re-test 2026-11-05 (PSM-12603 fixed): item 6182310 assigned 12:28:10 UTC to Closed account 3915 (29590, alias 6630) -> no PushNotificationEvent, no AssignedItemsEvent, no New Mail email (only ActionEvent / statistics / lock events). Active control 809453 item 6181462 still got its push and email. Evidence: ../execu_2026-11-05_13-39-36/browser-sessions/notif-retest-142853-9c4d/', shot('de', 'tc31-06-queued-events-assign-request.png')],
  'TC-33': [P, 'sf', '16:46:01', '16:47:39', 'Closed & Deleted 6033 (15541) never listed.', shot('sf', 'tc33-ubc-15541.png')],
  'TC-34': [P, 'sf', '16:47:47', '16:48:44', 'Inactive 1220 (30094) never listed.', shot('sf', 'tc34-ubc-30094.png')],
  'TC-35': [B, 'md', '17:46:21', '17:50:41', 'Completion run: no Payment Issue account at store 101 and no Manager/Operator action can set status 3.', shot('md', 'tc35-manager-2670-profile-no-payment-issue-action.png')],
  'TC-36': [P, 'sf', '16:48:53', '16:54:13', 'Suspended and Active (Justin Miller 10009) listed without labels and selectable; Active assign verified in TC-47.', shot('sf', 'tc36-pending-selected-justin-miller.png')],
  'TC-37': [P, 'md', '17:50:44', '17:57:40', 'Completion run: Active account 173 with only its Store 6 subscription closed (mailbox 28298) is not labelled Closed; it is not listed at all (question raised).', shot('md', 'tc37-operator-ubc-search-28298.png')],
  'TC-38': [P, 'sf', '16:54:27', '16:56:22', '"fdgdfg" (removed 2014-05-14, account closed 2014-11-03) not listed.', shot('sf', 'tc38-ubc-30444.png')],
  'TC-39': [P, 're', '16:38:26', '16:43:22', 'Account 2670 reopened in tab 2, then Assign in tab 1 succeeded.', shot('re', 'tc39-tab1-assign-after-reopen.png')],
  'TC-40': [P, 're', '16:47:36', '16:47:36', 'Follow-up 2026-11-03: existing Closed & Deleted account 550048 (mailbox 15318) is not found by mailbox, names or business name; direct complete-assign of item 20810366 -> 404 "User not found"; item stays Pending (no new deletion needed). Evidence: ../execu_2026-11-02_22-09-44/api-checks/tc40-assign-550048.txt', ''],
  'TC-41': [P, 'af', '17:02:43', '17:04:45', 'Mocked 500 → inline error, item stays Pending, account still Closed (DB: item unassigned).', shot('af', 'tc41-after-failed-assign.png')],
  'TC-42': [P, 're', '16:35:12', '16:47:36', 'Item 6181304 assigned while Closed shows in the owner Inbox after reopen.', shot('re', 'tc42p2-mailbox-inbox-2670.png')],
  'TC-43': [P, 'sf', '16:56:27', '16:57:04', 'Bulk Upload has no recipient lookup; unchanged.', shot('sf', 'tc43-bulk-upload.png')],
  'TC-44': [P, 'sf', '16:57:04', '16:59:36', 'No Closed label on Mail Management / Search Mail.', shot('sf', 'tc44-assigned-mail-29590.png')],
  'TC-45': [P, 'sf', '16:59:36', '17:00:09', 'Customers list keeps its existing status display.', shot('sf', 'tc45-customers-29590.png')],
  'TC-46': [P, 'af', '16:54:57', '16:56:38', 'Double-click sent one complete-assign; one assignment.', shot('af', 'tc46-after-dblclick.png')],
  'TC-47': [P, 'af', '16:56:38', '17:02:40', '403 "Operation not allowed" + "1 item has already been assigned."; no second assignment (extra toast D44).', shot('af', 'tc47-tab1-after-assign.png')],
  'TC-48': [P, 'au', '16:34:44', '16:36:53', 'No session → login page, no API calls.', shot('au', 'tc48-upload-customer-no-session.png')],
  'TC-49': [P, 'au', '16:36:53', '16:38:43', 'After logout both URLs → login page.', shot('au', 'tc49-after-logout-login-page.png')],
  'TC-50': [P, 'au', '16:39:05', '16:50:40', 'Logout in another tab closes the popup and redirects; item stays Pending; old token → 404 (known).', shot('au', 'tc50-after-relogin-still-pending.png')],
  'TC-51': [P, 'au', '16:50:51', '16:52:13', 'Back after logout keeps the login page, no data.', shot('au', 'tc51-after-logout-back.png')],
  'TC-52': [B, 'op', '17:51:19', '17:53:02', 'Only roles exist (Admin / Operator), no upload/assign permission or setting; Operator-role menu not checkable: new QA operator 107240 has no password.', shot('op', 'tc52-add-operator-role-options.png')],
  'TC-53': [B, 'op', '17:48:32', '17:51:19', 'QA operator qa.psm12419.op@softxpertdev.com created (id 107240) but no password can be set (invite/reset by email only), so it cannot log in.', shot('op', 'tc53-login-attempt.png')],
  'TC-54': [P, 'sf', '17:00:09', '17:08:59', 'UI: mailbox 40 (store 1022) never listed; API: other-store-only Closed 599316 not returned and assign rejected 403.', shot('sf', 'tc54-ubc-40.png')],
  'TC-55': [P, 'ubc', '16:44:56', '16:46:15', '1920/1366/1024: aligned, pill not cut, no overlap.', shot('ubc', 's9-tc55-29590-1366x768.png')],
  'TC-56': [P, 'ubc', '16:44:56', '16:46:15', '1024: upload form usable.', shot('ubc', 's9-tc56-upload-form-1024.png')],
  'TC-57': [P, 'aui', '16:40:16', '16:41:53', 'Dropdown at 1366/1024: no overlap, ellipsis, Load More reachable.', shot('aui', 'tc57-1024x768-payday.png')],
  'TC-58': [P, 'ubc', '16:46:29', '16:47:34', '390 px: card layout, Closed pill visible.', shot('ubc', 's10-tc58-mobile-390-search-29590.png')],
  'TC-59': [P, 'aui', '16:41:57', '16:43:12', 'Re-test 2026-11-05 (D37 fixed): at 390x844, 360x740 and 412x915 the red "Closed" label and the full mailbox number 29590 fit inside the dropdown (status 52/52 px, mailbox 56/56 px, 10 px to the edge); long names truncate with an ellipsis; 1366x768 unchanged. Evidence: ../execu_2026-11-05_13-39-36/browser-sessions/d37-retest-133936-6f70/', shot('aui', 'tc59-mobile-dropdown-zoom-number-clipped.png')],
  'TC-60': [P, 'ubc', '16:46:29', '16:47:34', 'At 390 px the long name wraps and is fully visible.', shot('ubc', 's10-tc60-mobile-390-search-29631.png')],
  'TC-61': [P, 'ubc', '16:47:43', '16:49:12', 'Colours/columns differ from Figma 1965-1339, but the user confirmed the design is wrong and the system colours apply (D38 withdrawn).', shot('ubc', 's11-tc61-ui-check-actual.png')],
  'TC-62': [P, 'aui', '16:39:00', '16:40:10', 'ui-check reference PASS (name left, red Closed, number right, Load More).', shot('aui', 'tc62-ui-check-actual.png')],
  'TC-63': [P, 'af', '16:35:27', '16:38:58', 'Columns and Discard match Figma 1965-1010; the "New Items After Closing" label belongs to another story (D39 out of scope).', shot('af', 'tc30-63-ui-check-actual.png')],
};
const api = (st, note) => [st, 'api', '16:38:00', '16:58:00', note, ''];
Object.assign(R, {
  'TC-64': api(P, 'search 29590 with filter 1,0,2,3 → 200, alias 6630 account_status 0, mailbox 29590.'),
  'TC-65': api(P, 'Closed & Deleted 6033 not returned with filter 0 or 1,0,2,3.'),
  'TC-66': api(P, 'Inactive 1220 not returned with 1,0,2,3 (returned only when -1 is requested explicitly — note).'),
  'TC-67': api(P, 'No filter and [1,2,3] → no Closed rows.'),
  'TC-68': api(P, 'Mobile headers without filter → no Closed rows. Note: server still honours an explicit filter 0 from a mobile client.'),
  'TC-69': api(P, 'Pages 1–2 A→Z for letters/digits; leading punctuation in MySQL collation order.'),
  'TC-70': api(P, 'lock + complete-assign {ids, user_id 4194, user_alias_id 6630, carrier_ids [1]} → 200; op left Returned list. (Without lock → 403 code 91.)'),
  'TC-71': api(P, 'After assign: account_status 0, closed_at 2016-12-27 23:15:37, allow_reopen 1, subscription_status 0, deactivated_at unchanged.'),
  'TC-72': api(P, 'Assign to Closed & Deleted 6033 → 404 "User not found".'),
  'TC-73': api(P, 'Other store: GET service-sites/1022/users-aliases → 403; assign to other-store-only Closed 599316 → 403 "Unauthorized access".'),
  'TC-74': api(P, 'No token → 401 "User not authenticated" (search + assign).'),
  'TC-75': api(F, 'Invalid / forged token → 404 "Invalid token" instead of 401 (known behaviour accepted on PSM-12088; no new bug).'),
  'TC-76': api(P, 'Mailbox tokens (owner, admin, sub-user, not-eligible, suspended): assign → 403; search → 404 "Operator not found"; no data exposed.'),
  'TC-77': api(P, 'Two parallel assigns → one 200, one 403 code 91.'),
  'TC-78': api(P, 'Missing fields / bad ids / bad carrier / foreign alias → 422 or 404 with messages; per_page 21 → 422.'),
});
const db = (note) => [P, 'db', '17:10:00', '17:12:00', note, ''];
Object.assign(R, {
  'TC-79': db('item 6181299/6181316/6127844/6181300/6181431: assigned_user_alias_id 6630, assigned_at set, assigned_by 188, is_assigned_by_ocr 0.'),
  'TC-80': db('account 3915: account_status 0, closed_at 2016-12-27 23:15:37, allow_reopen 1, deleted_at NULL — unchanged.'),
  'TC-81': db('account_instore_subscription 3625 (29590): subscription_status 0, deactivated_at 2016-12-27 23:15:37; no new row.'),
  'TC-82': db('mail_operation for the items: only upload (27) and assign (14, status 60); no discard/recycle operation.'),
  'TC-83': db('3915 eligible (status 0, info kept) → returned; 6033 (is_delete_account_info 1) → not returned.'),
  'TC-84': db('Mailbox 23690: account 66 Closed + 526007 Active (subscription 1); both shown in search.'),
  'TC-85': db('Failed item 6181302: assigned_user_alias_id NULL; account 3915 still 0.'),
  'TC-86': db('"fdgdfg" deleted_at 2014-05-14 < closed_at 2014-11-03 → not listed (UI TC-38).'),
});
R['TC-93'] = [P, 'de', '17:46:39', '17:55:23', 'Active account 377: item 6181314 (858281) assigned 2026-11-03 23:47:17 → New Mail email to support@ 23:47:21 (Success), AssignedItemsEvent Before→After, push event as before; control 2026-11-02 item 6181303 → email 16:42:53.', ''];
for (const id of ['TC-87', 'TC-88', 'TC-89', 'TC-90', 'TC-91', 'TC-92']) R[id] = [N, 'perf', null, null, 'Performance skipped in this run (user decision 2026-11-02).', ''];

const day = '2026-11-02T';
const iso = (t) => (t ? `${day}${t}.000Z` : null);
const ms = (a, b) => (a && b ? Math.max(0, Date.parse(iso(b)) - Date.parse(iso(a))) : 0);
const specOf = { ubc: '01-upload-by-customer-ui', aui: '02-assign-dropdown-ui', sf: '03-search-functional', af: '04-assign-flow', re: '05-reopen-edge', au: '06-auth-authz', or: 'orchestrator re-test', api: 'API checks (orchestrator)', db: 'DB checks (orchestrator, read-only)', perf: 'performance (skipped)' };
const testCases = cases.map((c) => {
  const [status, s, a, b, note, sh] = R[c.id];
  return { id: c.id, key: KEY[c.id], name: `${KEY[c.id]} ${c.title}`, spec: specOf[s], type: c.type, status, steps: [{ desc: c.title, status, note }], session: S[s] || s,
    startedAt: iso(a), endedAt: iso(b), durationMs: ms(a, b), lastRun: { dir: 'execu_2026-11-02_18-31-29', at: iso(b) }, screenshots: sh ? [{ path: sh, caption: path.basename(sh, '.png') }] : [] };
});
const cnt = (st) => testCases.filter((t) => t.status === st).length;
const summary = { total: testCases.length, passed: cnt(P), failed: cnt(F), blocked: cnt(B), warnings: 0, viewMismatch: 0, flaky: 0, naDescoped: cnt(N), notRun: 0 };

const OP = 'https://operatorbeta.postscanmail.com/';
const login = [`Open ${OP}`, 'Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"'];
const D = [
  { id: 37, sev: 'Medium', pri: 'Medium', inStory: true, tc: 'TC-59', title: '[Operator][Assign Mail] Mailbox number is cut off in the recipient dropdown at mobile width (390 px) when the "Closed" label is shown',
    desc: 'In the Assign Mail item popup, the new red "Closed" label is added to the right-hand column of each recipient row. At 390 px the column does not wrap, so the mailbox number is clipped (29590 shows as "2959").',
    steps: [...login, 'Set the browser to device mode 390 × 844 (Chrome DevTools > Toggle device toolbar > iPhone 12 Pro)', 'Click "Assign Mail" in the left menu (https://operatorbeta.postscanmail.com/mail/assign-mail) — Pending tab', 'Click any pending item card to open the item popup', 'In "Mailbox or Recipient Name" type 29590', 'Look at the right side of the rows "`Nicola Tewhare" and "Tewhare Publishing"'],
    expected: 'Recipient name, the red "Closed" label and the full mailbox number "29590" fit inside the dropdown width.', actual: 'The number shows as "2959": the right column (.col-4.text-right.text-nowrap) is 88 px wide but its content is 104 px and runs past the dropdown edge (336 px vs 331 px). Desktop 1024/1366/1440 is fine.',
    evidence: ['bugs/screenshots/assign-ui-183129-4d26-tc59-mobile-dropdown-zoom-number-clipped.png', 'bugs/screenshots/assign-ui-183129-4d26-tc59-mobile-390x844-29590.png'], tech: 'CSS: .col-4.text-right.text-nowrap width 88 px, content 104 px; no console errors.' },
  { id: 38, sev: 'Low', pri: 'Low', inStory: true, tc: 'TC-61', title: '[Operator][Figma] Upload By Customer: "Closed" label colours, column widths and divider lines do not match Figma frame 1965-1339',
    desc: 'The Status column and Closed label exist, but the label uses the Bootstrap alert-danger colours and the grid uses four equal columns instead of the Figma layout.',
    steps: [...login.map((s, i) => (i === 0 ? `${s} at 1440 × 900` : s)), 'Click "Upload New Mail" in the left menu, then the "Upload By Customer" tab (https://operatorbeta.postscanmail.com/mail/upload-mail/customer)', 'Type 29590 in the Search box ("Name or Mailbox") and press Enter', 'Compare the "`Nicola Tewhare" row with Figma frame 1965-1339 (https://www.figma.com/design/oyfuaFqDlZ72OASHFyjsXu/PSM-Operator-web?node-id=1965-1339)'],
    expected: 'Figma: "Closed" in red text (~#D23741) on a very light pink pill (~#FAEAEB); Mailbox column widest (~33%), Customer ~27%, Status ~27%, narrow upload-icon column at the right edge; light grey divider lines.', actual: 'Label text #721C24 on #F8D7DA (Bootstrap alert-danger); four equal columns (~293 px each at 1440): Status starts at x=833 (Figma ~947), upload icon at x=1125 (Figma ~1269); header/row divider lines are solid #CFCFCF instead of the lighter two-tone grey of the design.',
    evidence: ['bugs/screenshots/ubc-ui-183129-4d26-s11-tc61-ui-check-actual.png', 'bugs/screenshots/ubc-ui-183129-4d26-s11-tc61-ui-check-baseline.png'], tech: 'Computed styles: color rgb(114,28,36), background rgb(248,215,218), border-radius 12px.' },
  { id: 39, sev: 'Low', pri: 'Low', inStory: true, tc: 'TC-63', title: '[Operator][Reports] Closed Accounts column is labelled "New Items After Closing" instead of "Assign after closing" (Figma 1965-1010)',
    desc: 'The Closed Accounts report column that counts items assigned after closing has a different label from the design. It may be an intended rename — confirm with the PO/designer before filing.',
    steps: [...login, 'Click "Reports" in the top menu, then "Closed Accounts" in the left menu (https://operatorbeta.postscanmail.com/reports/closed-accounts)', 'Read the header of the column after "Total mail items"'],
    expected: 'Header "Assign after closing" (Figma 1965-1010).', actual: 'Header "New Items After Closing" (wraps onto two lines). The count itself is correct (0 → 5 → 7 for mailbox 29590 as items were assigned).',
    evidence: ['bugs/screenshots/assign-flow-183129-4d26-tc30-63-ui-check-actual.png', 'bugs/screenshots/assign-flow-183129-4d26-tc30-63-ui-check-baseline.png'], tech: 'API field new_items_after_closing_count.' },
  { id: 47, sev: 'Medium', pri: 'Medium', inStory: true, tc: 'TC-32', title: '[Operator][Notifications] A push notification is dispatched when mail is assigned to a Closed account (no notification expected)', tc2: 'TC-32',
    desc: 'Assigning mail to a Closed-account recipient succeeds, but the AssignedItemsEvent listener never completes, so no New Mail Delivered email is sent or queued (AC-22 / AC-G03: only the email is sent). After the account is reopened the same assignment sends the email at once. Also, a PushNotificationEvent is dispatched for the Closed account although no push is expected (former D48, fixed together).',
    steps: [...login, 'Click "Assign Mail" (https://operatorbeta.postscanmail.com/mail/assign-mail) and open any Pending item card', 'In "Mailbox or Recipient Name" search a Closed account whose owner has an email (in this run: mailbox 17167 "??Sammy Dean", account 2670, before it was reopened), select it, choose Carrier USPS and click "Assign"', 'Open https://ml-api-beta.maillabs.com/developer-dashboard and log in as admin', 'Open Logs > Email, filter Subject "New Mail" and the minutes after the assignment, click Get', 'Open Logs > Queued Events for the complete-assign request id (here 8a563e94706e89922bbc3b777bdc99b781d8786b)'],
    expected: 'One "PostScan Mail - New Mail Delivered" email for the item is sent to the account owner (AC-22, AC-G03).', actual: 'No email row for item 6181304 (Mail ID 858271) to any address between 16:37 and 16:42 UTC; AssignedItemsEvent / ActionEvent show "Before job processing" 3 times and never "After job processing". The control assignment after reopen (item 6181303, 16:42:52) sent the email at 16:42:53.',
    evidence: ['bugs/screenshots/deleted-email-194452-eb26-tc31-11-email-new-mail-163700-164252.png', 'bugs/screenshots/deleted-email-194452-eb26-tc31-06-queued-events-assign-request.png', 'bugs/screenshots/deleted-email-194452-eb26-tc31-12-email-new-mail-163700-164300-control.png', 'bugs/screenshots/deleted-email-194452-eb26-tc31-queued-events-assign-request.log'], tech: 'Request 8a563e94706e89922bbc3b777bdc99b781d8786b; AssignedItemsEvent 6ae8bc56ed8c7 (AssignedCompletedListener, userId 2976) retried 3 times without "After"; no exception log. Caveat: the owner email at that time was "stakieddine" (invalid), but invalid addresses normally produce "Failed" rows, and none exists.' },
  { id: 48, sev: 'Medium', pri: 'Medium', inStory: true, candidate: true, tc: 'TC-32', title: '[Operator][Notifications] A push notification event is dispatched for mail assigned to a Closed account (AC-G03: no push), confirm',
    desc: 'The PO answer (AC-G03) says only the email is sent for a Closed account, with no push or in-app notice. The assignment to Closed account 2670 dispatched a PushNotificationEvent for the owner. No push row was stored (the user has no registered device), so delivery could not be proven.',
    steps: [...login, 'Assign a Pending item to a Closed-account recipient (e.g. mailbox 17167 before reopen) as in D47', 'Open https://ml-api-beta.maillabs.com/developer-dashboard (admin) > Logs > Queued Events for that complete-assign request id'],
    expected: 'No PushNotificationEvent for a Closed account.', actual: 'PushNotificationEvent 6ae8bc5704619 dispatched at 16:37:43 with item_ids "6181304", userIdArr [2976].',
    evidence: ['bugs/screenshots/deleted-email-194452-eb26-tc31-07-queued-events-assign-request-p2.png', 'bugs/screenshots/deleted-email-194452-eb26-tc31-06-queued-events-assign-request.png'], tech: 'DB push_notification / notification: no rows for users 4194/2976 after the assignments (no device registered).' },
  { id: 40, sev: 'Medium', pri: 'Medium', inStory: false, tc: 'TC-53', title: '[Operator][Login] Wrong password returns HTTP 500 "Unknown error" from the operator auth API',
    desc: 'Logging in to the Operator portal with an existing email and a wrong password makes the auth endpoint answer 500 instead of a 4xx credentials error. The UI still shows "Invalid email or password."',
    steps: [`Open ${OP}`, 'Enter Email "stephanie@softxpertdev.com" (an existing operator) and a wrong password, e.g. "wrong-pass-1"', 'Click "Log in"', 'Open DevTools > Network and look at POST https://ml-api-beta.maillabs.com/api/v2/operators/actions/auth'],
    expected: '401 or 422 with an invalid-credentials error; no server error.', actual: 'HTTP 500 {"status":0,"errors":[{"code":10,"msg":"Unknown error"}]}; console "Failed to load resource … 500". Reproduced on stephanie@ and zitlalli@.',
    evidence: ['bugs/screenshots/auth-authz-183129-4d26-tc53-stephanie-login-invalid.png', 'bugs/screenshots/auth-authz-183129-4d26-tc53-invalid-login-500.log'], tech: 'POST /api/v2/operators/actions/auth → 500 code 10 "Unknown error".' },
  { id: 41, sev: 'Low', pri: 'Low', inStory: false, tc: 'TC-39', title: '[Operator][Customers] Reopen Account submits an invalid stored email and fails with 422; the Email field is disabled until the request fails',
    desc: 'For a Closed account whose stored email is not a valid address, the Reopen Account dialog sends the request anyway and only then lets the operator edit the email.',
    steps: [...login, 'Click "Customers" and search a Closed account whose email is not a valid address (account 2670 / mailbox 17167 had "stakieddine" before it was reopened in this run)', 'Click the customer row, then "Reopen Account"', 'In the dialog (Email field disabled) click "Reopen Account"'],
    expected: 'The dialog validates the email first or lets the operator edit it from the start; no 422 round-trip.', actual: 'POST /api/v2/service-sites/101/accounts/2670/actions/reopen-account → 422 "The email must be a valid email address." (console error); only then the field becomes editable with "Invalid email address."',
    evidence: ['bugs/screenshots/reopen-edge-183129-4d26-tc39-tab2-reopen-result.png', 'bugs/screenshots/reopen-edge-183129-4d26-tc39-reopen-account-422.log'], tech: '422 {"validation":{"email":["The email must be a valid email address."]}}' },
  { id: 42, sev: 'Low', pri: 'Low', inStory: false, tc: 'TC-39', title: '[Operator][Customers] Customer profile shows "Closed By: undefined undefined" for a Closed account',
    desc: 'The Account panel of a Closed customer shows "undefined undefined" when the closer is unknown.',
    steps: [...login, 'Click "Customers", search a Closed customer with no recorded closer (e.g. mailbox 17167 before reopen)', 'Open the customer profile and look at the Account panel "Closed By" line'],
    expected: 'The closer\'s name, or "N/A" / "-".', actual: '"Closed By: undefined undefined".', evidence: ['bugs/screenshots/reopen-edge-183129-4d26-tc39-tab2-customer-2670-closed.png'], tech: 'Front-end renders first/last name of a null closer.' },
  { id: 43, sev: 'Low', pri: 'Low', inStory: false, tc: 'TC-27', title: '[Operator][Assign Mail] Carrier logos do not load (net::ERR_BLOCKED_BY_ORB) — broken image next to USPS/UPS',
    desc: 'Carrier icons in the item popup and Mail Management are blocked by the browser, so a broken image shows next to the carrier name.',
    steps: [...login, 'Click "Returned" in the left menu (https://operatorbeta.postscanmail.com/mail/returned-mail)', 'Click any card that has a carrier (e.g. Mail ID 857598)', 'Look at the Carrier field and DevTools > Network'],
    expected: 'Carrier logos load.', actual: 'GET https://ml-api-beta.maillabs.com/api/v2/item-carriers/{1,2,3,4,5}/image fail with net::ERR_BLOCKED_BY_ORB; broken image icon.', evidence: ['bugs/screenshots/assign-flow-183129-4d26-tc27-after-assign-toast.png'], tech: 'Likely wrong Content-Type on the image response (ORB blocks non-image MIME).' },
  { id: 44, sev: 'Low', pri: 'Low', inStory: false, tc: 'TC-47', title: '[Operator][Assign Mail] Two contradictory error toasts when the item was already assigned in another tab',
    desc: 'When an item is assigned in another tab, clicking Assign shows both a generic failure and the correct "already assigned" message.',
    steps: [...login, 'Open https://operatorbeta.postscanmail.com/mail/assign-mail in two tabs and open the same Pending card in both', 'In tab 2 select any recipient and click "Assign"', 'In tab 1 type 29590, select "`Nicola Tewhare" and click "Assign"'],
    expected: 'Only "1 item has already been assigned."', actual: '"Mail could not be assigned. Please try again later." appears together with "1 item has already been assigned." (API 403 code 91).', evidence: ['bugs/screenshots/assign-flow-183129-4d26-tc47-tab1-after-assign.png'], tech: 'POST /operations/actions/complete-assign → 403 {"code":91,"msg":"Operation not allowed"}.' },
  { id: 45, sev: 'Low', pri: 'Low', inStory: false, tc: 'TC-24', candidate: true, title: '[Operator][Upload By Customer] Weight shown as 1 oz in the form is saved as 1.28 oz (candidate — needs confirmation)',
    desc: 'The default envelope weight in the Upload By Customer form is 0 lb 1 oz, but the saved item weight is 0.08 lb (1.28 oz). The bundle sends no weight when it equals the default, so the server default may differ from the form default.',
    steps: [...login, 'Click "Upload New Mail" > "Upload By Customer", search 29590 and click the upload icon of "`Nicola Tewhare"', 'Choose "Envelope", click Browse and attach any image (weight pre-fills 0 lbs 1 oz, carrier USPS)', 'Click "Upload & Assign"', 'Open "Mail Management" > "Search Mail" and search the new Mail ID (858382 in this run)'],
    expected: 'Weight 1 oz.', actual: 'Weight 1.28 oz (API item_mail.weight 0.08 lb).', evidence: ['bugs/screenshots/assign-flow-183129-4d26-tc24-mail-management-858382.png'], tech: 'Front-end nulls envelope_weight_array[] when it equals DEFAULT_ENVELOP_WEIGHT_LB; server default 0.08 lb.' },
  { id: 46, sev: 'Low', pri: 'Low', inStory: false, tc: 'TC-51', title: '[Operator] Console error "WebSocket is already in CLOSING or CLOSED state" on every logout',
    desc: 'Logging out of the Operator portal always logs a WebSocket console error from the app bundle.',
    steps: [...login, 'Open https://operatorbeta.postscanmail.com/mail/upload-mail/customer', 'Open DevTools > Console', 'Click "anaheim admin" (user menu) > "Log out"'],
    expected: 'No console errors.', actual: '[ERROR] WebSocket is already in CLOSING or CLOSED state. (672.8c0ec2ba8e7caa56.js) on all 4 logouts.', evidence: ['bugs/screenshots/auth-authz-183129-4d26-tc51-console.log'], tech: 'Socket closed twice on logout.' },
];
const DEC = { 37: ['Fixed — re-tested 2026-11-05 (PASS)'], 38: ['Withdrawn — design wrong, system colours apply'], 39: ['Withdrawn — out of scope (another story)'], 40: ['Filed (live bug)', 'PSM-12601'], 41: ['Withdrawn — out of scope'], 42: ['Withdrawn — not reproducible (5 Closed accounts checked)'], 43: ['Withdrawn — OK on other servers, out of scope'], 44: ['Filed (live bug)', 'PSM-12602'], 47: ['Fixed — re-tested 2026-11-05 (PASS)', 'PSM-12603'], 48: ['Merged into D47 / PSM-12603 (fixed together)'] };
const defects = D.map((d) => ({ id: d.id, title: d.title, severity: d.sev, priority: d.pri, story: 'PSM-12419', scenario: `${KEY[d.tc]} ${d.tc}`, status: DEC[d.id] ? DEC[d.id][0] : d.candidate ? 'Candidate — re-verify' : 'Draft — not filed', jira: DEC[d.id] && DEC[d.id][1], inStory: d.inStory, steps: d.steps, expected: d.expected, actual: d.actual, evidence: d.evidence.map((e) => (e.startsWith('../') ? e : R1 + e)), shot: d.evidence.map((e) => (e.startsWith('../') ? e : R1 + e)).find((e) => e.endsWith('.png')) }));

const story = {
  key: 'PSM-12419', title: 'Operator - Assign Mail Items to Closed Accounts', pageTitle: 'PSM-12419 · Assign Mail to Closed Accounts · beta run',
  lede: `Beta, ${summary.total} Zephyr cases (cycle PSM-R1): ${summary.passed} passed, ${summary.failed} failed, ${summary.blocked} blocked, ${summary.naDescoped} performance cases skipped. The core feature works: Closed-account recipients are listed with a "Closed" label on Upload By Customer, Pending, Flagged and Returned, assignment succeeds and the account stays Closed.`,
  verdictNotes: ['2 open story defects: New Mail email not sent and push still dispatched for a Closed account (PSM-12603 / D47, Medium, includes D48); mobile number clipping (D37, will be fixed without a ticket). Live bugs filed: PSM-12601 (D40), PSM-12602 (D44).', 'Server-side rules hold: Closed & Deleted, Inactive and other-store accounts are excluded and rejected; Mailbox tokens cannot search or assign.', 'Still blocked: Payment Issue (no way to set status 3), operator roles (no password for an Operator-role login).'],
  acsTitle: 'Acceptance criteria',
  acs: [['ok', 'AC-02/05/09–11', 'Closed recipients listed with the label on all 4 screens'], ['ok', 'AC-08 / AC-G05', 'Closed & Deleted and Inactive hidden'], ['ok', 'AC-13–15 / AC-G01', 'Assignment works, normal mailbox item, account stays Closed (UI + API + DB)'], ['ok', 'AC-G04 / AC-07', 'A→Z sort, shared mailbox numbers shown with own status'], ['ok', 'AC-G09 / AC-G10', 'Reopen between search and assign; item in Inbox after reopen'], ['ok', 'AC-26', 'Figma: system colours apply (design wrong); report label belongs to another story'], ['bad', 'REQ-03', 'Mobile view clips the mailbox number (D37)'], ['bad', 'AC-22 / AC-G03', 'New Mail email not sent for a Closed account (D47); push event dispatched (D48)'], ['ok', 'AC-G06', 'Active account with only its store mailbox closed is not labelled Closed (not listed)'], ['block', 'AC-19/20', 'No Operator-role login available (roles only, no password setting)'], ['warn', 'REQ-05', 'Invalid token → 404 instead of 401 (known, accepted on PSM-12088)']],
  blockers: ['TC-35 / TC-03 part: no Payment Issue account at store 101 and no Manager/Operator action sets status 3.', 'TC-52/53: operators only have roles; the new QA operator (qa.psm12419.op@softxpertdev.com) has no password and none can be set from the UI.'],
  bugLede: 'Requirement change 2026-11-05: no notification at all for Closed accounts; PSM-12603 rewritten as the push bug (TC-32). User decisions 2026-11-03: D47 Medium (D48 merged), D37 fixed without a ticket, D38/D39/D41/D42/D43 withdrawn, D40 and D44 filed as live bugs (PSM-12601, PSM-12602).',
  areaRules: [['upload-by-customer|TC-0[1-3]|TC-0[78]|TC-1[2-4]|TC-16', 'UI – Upload By Customer'], ['assign-dropdown', 'UI – Assign dropdown'], ['search-functional', 'Functional – search'], ['assign-flow', 'Functional – assignment'], ['reopen-edge', 'Functional – reopen / blocked'], ['auth-authz', 'Authentication / Authorization'], ['orchestrator re-test', 'UI – Upload By Customer'], ['API checks', 'API'], ['DB checks', 'Database'], ['performance', 'Performance (skipped)']],
  areaOrder: ['UI – Upload By Customer', 'UI – Assign dropdown', 'Functional – search', 'Functional – assignment', 'Functional – reopen / blocked', 'Authentication / Authorization', 'API', 'Database', 'Performance (skipped)'],
};
const preflight = JSON.parse(fs.readFileSync(path.join(RUN, 'preflight.json'), 'utf8'));
const runSummary = {
  schemaVersion: 2, title: 'PSM-12419 — Operator - Assign Mail Items to Closed Accounts (beta)', date: '2026-11-02',
  run: { startedAt: '2026-11-02T16:31:29.000Z', endedAt: '2026-11-02T17:58:00.000Z', durationMs: 3500000, mode: 'parallel', environment: 'beta', targetUrl: OP, loginMode: 'fresh',
    sessions: Object.fromEntries(Object.values(S).map((s) => [s, { label: s.replace(/-183129-4d26$/, '') }])), tools: preflight, story,
    history: [{ dir: 'execu_2026-11-02_18-31-29', at: '2026-11-02T17:15:00.000Z', note: 'First full run: 6 parallel browser executors + API (all role tokens) + DB (read-only).' }, { dir: 'execu_2026-11-02_19-44-52', at: '2026-11-02T17:58:00.000Z', note: 'Completion run of blocked cases: TC-37 pass, TC-31/32 fail (D47, D48), TC-35/52/53 still blocked; TC-40 waits for approval (irreversible delete).' }, { dir: 'execu_2026-11-02_22-09-44', at: '2026-11-03T09:00:00.000Z', note: 'Follow-up: D42 re-check (not reproducible); TC-40 pass on existing Closed & Deleted account 550048.' }] },
  summary, testCases, defects,
};
fs.writeFileSync(path.join(RUN, 'run-summary.json'), JSON.stringify(runSummary, null, 2));

// bug reports (user template)
const tpl = (d) => {
  const dd = D.find((x) => x.id === d.id);
  return `## D${d.id} — ${d.title}\n\n**Title:** ${d.title}\n\n**Description:** ${dd.desc}\n\n**Steps To Reproduce:**\n${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n**Expected Results:** ${d.expected}\n\n**Actual Results:** ${d.actual}\n\n**Attachments:** ${d.evidence.map((e) => `[${path.basename(e)}](${path.relative(path.join(RUN, 'bugs'), path.join(RUN, e)).split(path.sep).join('/')})`).join(', ')}\n\n**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-02 UTC\n\n**Reproducibility:** ${d.id === 40 ? '2/2' : '1/1'}${dd.candidate ? ' (candidate — confirm before filing)' : ''}\n\n**Severity:** ${dd.sev}\n\n**Priority:** ${dd.pri}\n\n**Related Test Case(s) / Requirement(s):** ${KEY[dd.tc]} (${dd.tc}) — ${(cases.find((c) => c.id === dd.tc) || {}).covers.join(', ')}${dd.inStory ? '' : ' — outside PSM-12419 scope'}\n\n**Technical Details:** ${dd.tech}\n\n**Suggested Assignee / Caused By:** nader.hany (developer on PSM-12420 Technical Document / PSM-12421 Development) — confirm before filing.\n`;
};
fs.mkdirSync(path.join(RUN, 'bugs', 'reports'), { recursive: true });
for (const d of defects) fs.writeFileSync(path.join(RUN, 'bugs', 'reports', `D${d.id}.md`), `# PSM-12419 bug draft\n\n${tpl(d).replace(/\]\((?!http)/g, '](../')}`);
const index = `| ID | Title | Severity | Priority | Scope | Related TC | Jira | Status |\n|---|---|---|---|---|---|---|---|\n${defects.map((d) => `| D${d.id} | ${d.title} | ${d.severity} | ${d.priority} | ${d.inStory ? 'Story' : 'Outside story'} | ${d.scenario} | ${d.jira ? `[${d.jira}](https://softxpert.atlassian.net/browse/${d.jira})` : '—'} | ${d.status} |`).join('\n')}`;
const list = (rel) => `# PSM-12419 — Bug list\n\nRuns: execu_2026-11-02_18-31-29 + execu_2026-11-02_19-44-52 (beta). Nothing filed in Jira. Template order: Title / Description / Steps To Reproduce / Expected Results / Actual Results / Attachments / Environments + extras.\n\n${index}\n\n${defects.map((d) => tpl(d).replace(/\]\((?!http)/g, `](${rel}`)).join('\n---\n\n')}`;
fs.writeFileSync(path.join(RUN, 'bugs', 'bug-list.md'), list(''));
fs.mkdirSync(path.join(STORY_DIR, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY_DIR, '05_Bugs', 'bug-list.md'), list(path.relative(path.join(STORY_DIR, '05_Bugs'), path.join(RUN, 'bugs')).split(path.sep).join('/') + '/'));

// report.md
const byType = {};
for (const t of testCases) { byType[t.type] = byType[t.type] || { passed: 0, failed: 0, blocked: 0, na: 0 }; byType[t.type][t.status] += 1; }
const report = `# PSM-12419 — Operator - Assign Mail Items to Closed Accounts — beta run\n\n**Online report:** {{ONLINE_URL}}\n**Run summary (JSON):** [run-summary.json](./run-summary.json)\n**Bugs:** [bugs/bug-list.md](./bugs/bug-list.md)\n\n- Environment: beta (Operator ${OP}), mode parallel (6 browser executors) + orchestrator API and DB checks, login mode fresh\n- Started 2026-11-02 16:31 UTC, ended 17:15 UTC\n- Zephyr: cycle PSM-R1 "PSM-12419 - beta run" (results push prepared, dry run)\n\n## Summary\n\n| Total | Passed | Failed | Blocked | Not run (performance skipped) |\n|---|---|---|---|---|\n| ${summary.total} | ${summary.passed} | ${summary.failed} | ${summary.blocked} | ${summary.naDescoped} |\n\n| Type | Passed | Failed | Blocked | Not run |\n|---|---|---|---|---|\n${Object.entries(byType).map(([k, v]) => `| ${k} | ${v.passed} | ${v.failed} | ${v.blocked} | ${v.na} |`).join('\n')}\n\n## Results\n\n| TC | Zephyr | Status | Result |\n|---|---|---|---|\n${testCases.map((t) => `| ${t.id} | ${t.key} | ${t.status} | ${t.steps[0].note.replace(/\|/g, '/')} |`).join('\n')}\n\n## Unstable results\n\nNone (no flaky scenarios, no retries).\n\n## Test data changes on beta\n\n- Items assigned to Closed account 3915 (29590): 6181299, 6181316, 6127844, 6181300, 6181417, 6181418, new upload 6181431. Item 6181301 assigned to Active Justin Miller (10009). Flagged ops 20810384–86 were flagged for the run.\n- Account 2670 (17167) reopened (now Active); owner email set to sammydean.2670@softxpertdev.com and password to the beta default; items 6181303/6181304 assigned to it.\n\n## Notes\n\n- Spec test data "Rhonda Hurd" (mailbox 1000) is Transferred, not Active; TC-14 re-tested with mailbox 23690.\n- Popup "Mail ID" shows the barcode, not the item id.\n- Search API answers slowly (3–12 s; Mail Management "Assigned Mail" search 67 s+).\n- Mobile clients still get Closed rows if they explicitly send filter 0 (server honours the client filter).\n`;
fs.writeFileSync(path.join(RUN, 'report.md'), report);

// Zephyr results
const zs = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', na: 'Not Executed' };
const bugOf = Object.fromEntries(D.filter((d) => d.inStory && ![38, 39, 48].includes(d.id)).map((d) => [d.tc, DEC[d.id] && DEC[d.id][1] ? `Bug ${DEC[d.id][1]}` : `Bug draft D${d.id} (not filed)`]));
const zres = testCases.map((t) => ({ key: t.key, status: zs[t.status], comment: `${t.steps[0].note}${bugOf[t.id] ? ` ${bugOf[t.id]}.` : ''} Run execu_2026-11-02_18-31-29.` }));
fs.writeFileSync(path.join(RUN, 'zephyr-results.json'), JSON.stringify(zres, null, 2));
console.log(JSON.stringify(summary), 'defects', defects.length);
