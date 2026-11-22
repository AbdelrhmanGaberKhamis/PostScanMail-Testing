// PSM-12437 run builder: run-summary.json (+ run.story for render_run_page.js), report.md, bugs/ (list + reports),
// 05_Bugs master list and the Zephyr results JSON.
// Usage: node tools/build_12437.js "<run dir>"
const fs = require('fs');
const path = require('path');
const RUN = process.argv[2];
const STORY_DIR = path.resolve(RUN, '..', '..');
const DIR = path.basename(RUN);
const cases = JSON.parse(fs.readFileSync(path.join(STORY_DIR, '02_Test-Cases', 'PSM-12437_cases.json'), 'utf8'));
const KEY = Object.fromEntries(cases.map((c) => [c.id, c.key]));
const TAG = '171614-ceae';
const S = { ui: `ui-${TAG}`, co: `counts-${TAG}`, so: `sorting-${TAG}`, as: `assign-${TAG}`, di: `discard-${TAG}`, re: `reclose-${TAG}`, au: `authz-${TAG}`, rs: `responsive-${TAG}`, api: `api-${TAG}`, pf: `perf-${TAG}`, or: 'orchestrator-retest', db: 'db-checks', rc: 'recheck-123342-ef11' };
const specOf = { ui: '01-ui-layout', co: '02-counts', so: '03-sorting', as: '04-assign-update', di: '05-discard', re: '06-reopen-reclose', au: '07-auth-authz', rs: '08-responsive-mobile', api: '09-api-roles + 09b-api-followup', pf: '10-performance-ui', or: 'orchestrator re-test', db: 'DB checks (orchestrator, read-only)', rc: 're-check 2026-11-05' };
const RC = '../execu_2026-11-05_12-33-42/';
const shot = (s, f) => (f ? `${s === 'rc' ? RC : ''}browser-sessions/${S[s]}/screenshots/${f}` : '');
const P = 'passed', F = 'failed', B = 'blocked', FL = 'flaky';
// [status, session, startedAt, endedAt (UTC HH:MM:SS), note, screenshot]
const R = {
  'TC-01': [P, 'ui', '15:22:46', '15:23:22', 'Header "New Items After Closing"; all 20 rows show whole numbers (no blank/null).', 'tc01-new-items-column-page1.png'],
  'TC-02': [P, 'ui', '15:23:22', '15:23:25', 'Order: checkbox, Mailbox, Area ID, Customer, Business Name, Closing Date, Total mail items, New Items After Closing, Discard.', 'tc02-column-order.png'],
  'TC-03': [P, 'ui', '15:23:36', '15:25:05', '"Total mail items" unchanged and sortable (sort_by=73).', 'tc03-total-sorted.png'],
  'TC-04': [P, 'ui', '15:25:05', '15:25:45', '22446: 0 shown grey (class new-items-after-closing-zero, opacity 0.45), no pointer, click opens nothing.', 'tc04-zero-grey-not-link.png'],
  'TC-05': [P, 'ui', '15:25:57', '15:26:50', '20666: 16 / 11, each value under its own header.', 'tc05-counts-aligned-20666.png'],
  'TC-06': [P, 'ui', '15:27:11', '15:35:36', 'At 1440 px the header wraps onto 2 lines like the other long headers in the system (user: not a bug, D49 withdrawn). 3-digit Total 187 fits.', 'tc06-header-wraps-1440.png'],
  'TC-07': [P, 'ui', '15:35:45', '15:39:06', 'Arrow style matches the other columns and follows the active column. First click sorts ascending, like every existing column (user decision: PASS; TC expectation to correct).', 'tc07-new-items-sorted-click2.png'],
  'TC-08': [P, 'co', '15:19:49', '15:26:44', '20666: New 11 = API new_items_after_closing_count 11; closed_at = deactivated_at = 2024-06-18 08:30:23. Profile has no item list.', 'tc08-search-20666.png'],
  'TC-09': [P, 'co', '15:26:55', '15:26:58', 'Total 16 and New 11 in two separate columns.', 'tc09-total-vs-new-20666.png'],
  'TC-10': [P, 'co', '15:27:06', '15:27:21', '20666: 16 = 5 before + 11 after; 29590: 2 / 2 (New ≤ Total).', 'tc10-step1-20666-16-11.png'],
  'TC-11': [P, 'as', '15:19:53', '15:31:26', 'Assigned Mail ID 858282 to 29590 (complete-assign 200) → after F5 Total 2→3, New 2→3; API 3 / 3.', 'tc11-4-after-assign-refresh-29590.png'],
  'TC-12': [P, 'as', '15:31:27', '15:32:38', 'Assigned op 20811003 via API, navigated Mail → Reports → Closed Accounts (no F5) → New 3→4.', 'tc12-4-after-nav-back-29590.png'],
  'TC-13': [P, 'co', '15:27:21', '15:27:35', '22446 Mina Kim: Total 1, New "0" (grey, not blank).', 'tc13-search-22446-zero.png'],
  'TC-14': [P, 'rc', '10:40:00', '10:47:00', 'Re-check 2026-11-05 (one attempt): 20666 Closing Date 2024-06-18 08:30:23, Total 16 / New 11; API items_count − new = 5 (items before closing not counted). (First run: FLAKY — API aborted once.)', 'tc14-recheck-search-20666.png'],
  'TC-15': [P, 'di', '15:23:00', '15:25:03', '31013 (187 / 1): dialog "Discard Account Mail Items … cannot be undone"; recycle-account-items [25894] 200 (14.5 s) → account no longer listed (0 / 0).', 'tc15-after-f5-31013.png'],
  'TC-16': [P, 'di', '15:20:46', '15:22:56', 'Cancel closes the dialog, no recycle request; 20666 still 16 / 11.', 'tc16-after-f5-20666.png'],
  'TC-17': [P, 'di', '15:31:37', '15:34:23', 'Discard Selected (2) for 21615 + 21759: dialog "Discard Accounts Mail Items", success alert, both no longer listed.', 'tc17-after-confirm.png'],
  'TC-18': [P, 'di', '15:25:11', '15:30:51', 'After the discard, a new item (858284) assigned to 31013 → Total 1 / New 1: discarded items not counted.', 'tc18-closed-accounts-31013.png'],
  'TC-19': [P, 'di', '15:34:28', '15:43:41', 'Discard requests are created and completed at once at store 101; Reports → Operations Discard: 21615 = 14, 21759 = 2, 31013 = 189 (as expected).', 'tc19-operations-report-31013.png'],
  'TC-20': [P, 'so', '15:29:42', '15:31:44', 'Ascending (sort_by=183 asc): values never decrease, first rows 0. Reached on the first click (app-wide behaviour, user decision: PASS).', 'tc20-new-items-first-click.png'],
  'TC-21': [P, 'so', '15:31:44', '15:32:46', 'Descending (second click): 11, 11, 4, 1 … 0; highest = 11.', 'tc21-new-items-desc.png'],
  'TC-22': [P, 'so', '15:32:46', '15:33:37', 'Page 2 continues the descending order (≤ last value of page 1).', 'tc22-page2-desc.png'],
  'TC-23': [P, 'so', '15:33:37', '15:34:56', 'Search "mona" + sort both directions: filtered rows only, search kept.', 'tc23-search-sort-click2.png'],
  'TC-24': [P, 'so', '15:27:19', '15:29:38', 'Default Closing Date ascending (sort_by=125 asc); new column without arrow.', 'tc24-default-sort.png'],
  'TC-25': [P, 'so', '15:37:20', '15:38:30', 'After Mail → back to the report: Closing Date ascending again.', 'tc25-after-return-default.png'],
  'TC-26': [P, 'so', '15:38:30', '15:40:38', 'Total, Business Name and Closing Date still sort; arrow follows the column (first click ascending everywhere, user decision: PASS).', 'tc26-total-sort.png'],
  'TC-27': [P, 'co', '15:28:51', '15:29:36', 'Search 20666 → 1 row 16 / 11; clear (×) → full list, page 1, Closing Date asc; no empty search parameter sent.', 'tc27-step1-search-20666-one-row.png'],
  'TC-28': [P, 'co', '15:29:42', '15:36:13', '"Mina Kim" → 22446 1 / 0; unknown name → "No closed accounts found with items to discard." (See D50 for search after ×.)', 'tc28-step1-search-mina-kim-pass.png'],
  'TC-29': [P, 'so', '15:40:38', '15:41:17', 'Pages 1, 2, 4 load ("21 - 40 of 77", "61 - 77 of 77"); both counts on every row.', 'tc29-page2.png'],
  'TC-30': [P, 'so', '15:41:25', '15:41:55', 'Discard Selected (2) → (1) → (20) select all → (0) disabled.', 'tc30-header-all.png'],
  'TC-31': [P, 'ui', '15:39:16', '15:39:27', 'Title + help "?" (tooltip text as expected), search, Discard Selected (0), grid, pagination; existing columns unchanged.', 'tc31-layout-full.png'],
  'TC-32': [P, 'au', '15:47:26', '15:48:41', 'Multi-store account 178: store-101 report shows only mailbox 13973 with 1 / 1. Re-check 2026-11-05: with 1 more item at store 1022 (mailbox 91) the store-101 count stays 1 and the store-1022 report shows its own 1 / 1 — items of other stores are not counted.', 'tc32-1-search-13973.png'],
  'TC-33': [P, 'rc', '10:50:16', '11:02:00', 'Re-check 2026-11-05: account 178 got 1 item at store 1022 (operator albuquerque-admin@, mailbox 91) and has 1 at store 101 (13973). Discard from the store-101 UI → recycle-account-items [178] 200; store 101: not listed (item status 12); store 1022: still 1 / 1 (item status 60). Only the logged-in store was discarded.', 'tc33-1-store101-13973-before.png'],
  'TC-34': [P, 'au', '15:37:31', '15:38:33', 'Report URL without login → Operator login page, no data, no API call.', 'tc34-1-login-page-no-data.png'],
  'TC-35': [P, 'or', '16:05:00', '16:08:00', 'Re-test (user decision): expired token in localStorage + reload → /operators/actions/me 401 → login page, 0 rows. (Deleting the token without reload keeps the in-memory session — by design.)', 'tc35-retest-2-after-reload-expired-token.png'],
  'TC-36': [P, 'au', '15:41:57', '15:42:51', 'Logout → login page; Back shows no report data, no API calls.', 'tc36-3-after-back.png'],
  'TC-37': [P, 'au', '15:42:55', '15:44:56', 'Other-store accounts (mailbox 63 / 91 of site 1022) not listed; API site 1022/1248 → 403.', 'tc37-2-search-91.png'],
  'TC-38': [P, 'au', '15:44:56', '15:47:22', 'Mailbox session (abdelrhman@) gives no access: Operator report → login page.', 'tc38-3-operator-report-with-mailbox-session-login-page.png'],
  'TC-39': [P, 'rs', '15:41:55', '15:43:23', '1366: all columns, no overlap; 1024: card layout, no overlap.', 'tc39-1366x768.png'],
  'TC-40': [P, 'rs', '15:43:23', '15:44:27', '768: cards show the count; Discard dialog opens and cancels.', 'tc40-768-discard-dialog.png'],
  'TC-41': [P, 'rs', '15:44:28', '15:46:56', '375: "New Items After Closing" 11 (blue) / 0 (grey) and "Total mail items" on the cards.', 'tc41-375-search-20666.png'],
  'TC-42': [P, 'rs', '15:47:05', '15:52:37', '375: Discard dialog fits and cancels. No sort control on mobile for any column — same as the existing columns (user: OK).', 'tc42-375-discard-dialog.png'],
  'TC-43': [P, 'ui', '15:39:47', '15:40:21', 'ui-check (reference) PASS (header wrap = system-wide header behaviour, accepted); clicking a count opens nothing.', 'tc43-ui-check-actual.png'],
  'TC-44': [P, 'rc', '10:40:00', '10:47:00', 'PSM-12630 verified fixed 2026-11-05: the 0 is #C5C5C5 at opacity 1 (system neutral grey, close to Figma) on desktop 1440 and mobile 375; blue 11 not clickable. (First run: FAIL, #9B9D9F.)', 'psm12630-desktop-22446-zero.png'],
  'TC-45': [P, 'api', '15:33:45', '15:34:11', 'new_items_after_closing_count + items_count on every row; closed_at = deactivated_at on all 76 rows; 20666 = 16 / 11. (First pass blocked by an empty-search catalog entry, fixed.)', ''],
  'TC-46': [P, 'api', '15:34:11', '15:34:14', 'sort_by=183 asc: non-decreasing, first 0.', ''],
  'TC-47': [P, 'api', '15:34:14', '15:34:19', 'sort_by=183 desc: 11, 11, 4, 1 …; page 2 ≤ page 1 last value.', ''],
  'TC-48': [P, 'api', '15:34:29', '15:34:45', 'All 4 pages: New ≤ Total on 76 of 76 rows; 76 unique ids = total.', ''],
  'TC-49': [P, 'api', '15:20:52', '15:21:30', 'sort_by=999/abc → 422 "The selected sort by is invalid."; sort_order=sideways → 422; page 0/-1 → page 1; no 500.', ''],
  'TC-50': [P, 'api', '15:21:39', '15:21:42', 'No token 401; invalid token 404 "Invalid token" (known, accepted on PSM-12088); expired owner/admin/sub-user tokens 401 "Token expired"; no data.', ''],
  'TC-51': [P, 'rc', '10:55:00', '10:56:00', 'Valid Mailbox owner, suspended owner, Operator-remote and (re-check 2026-11-05) Manager-remote tokens → 403 "Unauthorized access"; recycle with a Mailbox / Manager-remote token → 403; no data returned.', ''],
  'TC-52': [P, 'api', '15:21:45', '15:21:46', 'Other store site 1022 and site 999999 → 403 "Unauthorized access" (authorization before validation).', ''],
  'TC-53': [P, 'api', '15:21:59', '15:22:15', 'search=mona + sort: 5 rows, non-increasing; 20666 only 4044; special chars → 200 empty; 300 chars → 422 "may not be greater than 100". Search also matches the business name (user: intended).', ''],
  'TC-54': [P, 'di', '15:30:58', '15:31:32', 'API: 2 new items → no-token recycle 401 (nothing discarded) → operator recycle 200 → account no longer returned (0 / 0).', ''],
  'TC-55': [P, 'db', '15:46:00', '15:46:30', 'DB: account 4044 items assigned after closed_at (not deleted/trashed) = 11 = UI.', ''],
  'TC-57': [P, 'db', '15:46:30', '15:47:30', 'DB with the report filters (store 101, last status 60/4/8/70): total 16 = 5 before + 11 after = UI.', ''],
  'TC-58': [P, 'db', '15:58:00', '15:58:30', 'DB: account 25894 items assigned today now have last status 12 (Discard Completed) at site 101; no countable item left.', ''],
  'TC-59': [P, 'db', '15:44:00', '15:44:30', 'DB: new items 6181315 / 6181408 assigned_at 2026-11-04 15:29 / 15:31 > closed_at 2016-12-27; account_status 0; DB count 4 = UI.', ''],
  'TC-60': [F, 'pf', '15:50:05', '15:53:18', 'First load 14.3 s (accounts API 13.97 s, TTFB 13.8 s); F5: 5.5 / 3.8 / 3.0 s. Under parallel load: 96–131 s (D52).', 'tc60-closed-accounts-loaded.png'],
  'TC-61': [P, 'pf', '15:53:52', '15:54:21', 'Sort by New Items After Closing: 4.2 s and 4.1 s; API 2.1–2.5 s.', 'tc61-sorted-new-items-desc.png'],
  'TC-62': [F, 'pf', '15:54:21', '15:54:29', 'Search "mona" + sort: 5.37 s (request 4.8 s); API alone 0.9–1.1 s (D52).', 'tc62-search-mona-sorted.png'],
  'TC-63': [F, 'pf', '15:54:42', '15:57:59', 'Customers list 2.8 s; sort by Name 5.02 s (request 4.87 s); search 1.55 s (D52).', 'tc63-customers-loaded.png'],
  'TC-64': [P, 'ui', '15:39:27', '15:39:40', 'Count 11 not clickable: cursor auto, click opens nothing, no request.', 'tc64-count-11-not-clickable.png'],
  'TC-65': [P, 're', '15:20:00', '15:35:56', '24529: new item → New 1 → Reopen (status Suspended, as expected for a suspended account) → Close Account → new Closing Date 2026-11-04 15:34:39, count 0 (closure recycled the items; not listed).', 'tc65-6-report-after-reclose.png'],
  'TC-66': [P, 're', '15:36:39', '15:40:23', 'Item after the re-close → New 1 (Closing Date 15:34:39); TC-65 item not counted.', 'tc66-2-report-new1.png'],
  'TC-67': [P, 're', '15:35:56', '15:35:59', 'API right after the re-close: account not returned (no items left, count 0); closed_at = 15:34:39.', ''],
  'TC-68': [P, 'db', '15:42:00', '15:42:30', 'DB: closed subscriptions (status 0) at store 101: 0 of 10,476 with closed_at ≠ deactivated_at; 575510 after re-close: both 15:34:39.', ''],
};
const day = '2026-11-04T';
const iso = (t) => (t ? `${day}${t}.000Z` : null);
const ms = (a, b) => (a && b ? Math.max(0, Date.parse(iso(b)) - Date.parse(iso(a))) : 0);
const testCases = cases.map((c) => {
  const [status, s, a, b, note, sh] = R[c.id];
  return { id: c.id, key: KEY[c.id], name: `${KEY[c.id]} ${c.title}`, spec: specOf[s], type: c.type, status, steps: [{ desc: c.title, status, note }], session: S[s],
    startedAt: s === 'rc' ? `2026-11-05T${a}.000Z` : iso(a), endedAt: s === 'rc' ? `2026-11-05T${b}.000Z` : iso(b), durationMs: ms(a, b), lastRun: s === 'rc' ? { dir: 'execu_2026-11-05_12-33-42', at: `2026-11-05T${b}.000Z` } : { dir: DIR, at: iso(b) }, screenshots: sh ? [{ path: shot(s, sh), caption: path.basename(sh, '.png') }] : [] };
});
const cnt = (st) => testCases.filter((t) => t.status === st).length;
const summary = { total: testCases.length, passed: cnt(P), failed: cnt(F), blocked: cnt(B), warnings: 0, viewMismatch: 0, flaky: cnt(FL), naDescoped: 0, notRun: 0 };

const OP = 'https://operatorbeta.postscanmail.com/';
const RPT = 'https://operatorbeta.postscanmail.com/reports/closed-accounts';
const login = [`Open ${OP}`, 'Enter Email "anaheim-admin@softxpertdev.com" and the operator password, then click "Log in"'];
const openRpt = `Click "Reports" in the top menu, then "Closed Accounts" in the left menu (${RPT})`;
const ev = (s, f) => `browser-sessions/${S[s]}/${f}`;
const D = [
  { id: 49, sev: 'Low', pri: 'Low', inStory: true, tc: 'TC-06', title: '[Operator][Reports] "New Items After Closing" header wraps onto two lines at 1440 px and the gap between the lines is not clickable',
    desc: 'In Reports → Closed Accounts the new column header does not fit its 140 px column at a 1440 px window, so it wraps ("New Items After / Closing"). Figma 1965-1010 shows the header on one line, and the Technical Document (PSM-12438) says to widen the count column if the new header wraps. A click between the two text lines hits the parent cell and does not sort.',
    steps: [...login.map((s, i) => (i === 0 ? `${s} in a 1440 × 900 browser window` : s)), openRpt, 'Look at the "New Items After Closing" header', 'Click in the middle of the header cell, between the two text lines'],
    expected: 'The header is on one line (as in Figma 1965-1010; tech doc: widen the column if it wraps) and clicking anywhere on it sorts the column.',
    actual: 'The header shows on 2 lines (cell 140 px wide, 41 px high). A click at the cell middle (5 px gap between the lines) does nothing; only a click on the text sorts.',
    evidence: [ev('ui', 'screenshots/tc06-header-wraps-1440.png'), ev('ui', 'screenshots/tc43-ui-check-actual.png'), ev('ui', 'screenshots/tc43-ui-check-baseline.png'), ev('ui', 'logs/tc06-header.log')], tech: 'Header cell 140 px, 2 line boxes (304–319 / 324–339 px); click hit-test lands on the parent div. Same wrap on mobile cards (375 px).' },
  { id: 52, sev: 'Medium', pri: 'Medium', inStory: true, candidate: true, tc: 'TC-60', title: '[Operator][Reports] Closed Accounts report loads slowly: accounts API up to 14 s (and 96–131 s under load), over the 5 s target',
    desc: 'The Closed Accounts grid request (with the new new_items_after_closing_count and sort 183) is intermittently slow on beta. With no other test load the first load took 14.3 s; while several sessions used beta it took 96–131 s. The same request from a script took about 2.2 s a few minutes later, so the delay is intermittent (gap analysis risk R-02: the added count subquery on the shared accounts query). Target ≤ 5 s is an assumed target.',
    steps: [...login, 'Click "Customers" in the top menu, then "Reports" and "Closed Accounts" in the left menu (https://operatorbeta.postscanmail.com/reports/closed-accounts)', 'Open DevTools > Network and look at GET https://ml-api-beta.maillabs.com/api/v2/service-sites/101/accounts?…&with_items_count=1&sort_by=125…', 'Press F5 three times and note the request times', 'Click the "New Items After Closing" header text twice, then type "mona" in "Mailbox or Name"'],
    expected: 'The report and each sort/search show results within 5 s (assumed target).',
    actual: 'First load 14.3 s (request 13.97 s, waiting for the first byte 13.8 s); F5 5.5 / 3.8 / 3.0 s; search "mona" with the sort 5.37 s. During the parallel run: 96 s, 101 s and 131 s for the first page. Customers list sort 5.02 s.',
    evidence: [ev('pf', 'screenshots/tc60-closed-accounts-loaded.png'), ev('pf', 'logs/tc60-nav.log'), ev('pf', 'logs/tc60-reload.log'), ev('pf', 'logs/tc62-search.log'), ev('api', 'logs/fu-tc61-ca-1.log')], tech: 'GET /api/v2/service-sites/101/accounts?filter_account_statuses[]=0&filter_subscription_statuses[]=5&filter_item_last_statuses[]=60,4,8,70&with_items_count=1&with_latest_account_store_subscription=1&page=1&sort_by=125&sort_order=asc → 200 in 13,972 ms (TTFB 13,813 ms); API-only 2.1–2.5 s at 15:58 UTC.' },
  { id: 53, sev: 'Low', pri: 'Low', inStory: true, candidate: true, tc: 'TC-44', title: '[Operator][Reports] The 0 in "New Items After Closing" is darker than the Figma and system grey',
    desc: 'A 0 count is drawn as the normal dark text (#212529) at 45% opacity, which shows as #9B9D9F. Figma 1965-1010 shows a lighter grey (~#BDC1C6), and the Operator app\'s existing neutral grey for empty values is #C5C5C5 (e.g. "N/A" in the Customers list ID Verification column).',
    steps: [...login, openRpt, 'Type 22446 in "Mailbox or Name" (row "Mina Kim", New Items After Closing = 0)', 'Compare the 0 with Figma 1965-1010 (https://www.figma.com/design/oyfuaFqDlZ72OASHFyjsXu/PSM-Operator-web?node-id=1965-1010) and with "N/A" in Customers (https://operatorbeta.postscanmail.com/customers)'],
    expected: 'The 0 uses the light grey from Figma / the system neutral grey (~#BDC1C6 / #C5C5C5).',
    actual: 'The 0 shows as #9B9D9F (color rgb(33,37,41), opacity 0.45).',
    evidence: [ev('ui', 'screenshots/tc44-22446-zero-grey.png'), ev('ui', 'screenshots/tc43-ui-check-baseline.png'), ev('or', 'screenshots/tc44-retest-customers.png'), ev('or', 'logs/tc44-grey-survey.log')], tech: 'Class new-items-after-closing-zero: color rgb(33,37,41), opacity 0.45 → effective #9B9D9F. System neutral: .id-verification-neutral rgb(197,197,197).' },
  { id: 50, sev: 'Medium', pri: 'Medium', inStory: false, tc: 'TC-42', title: '[Operator][Reports] Closed Accounts search is not applied after clearing with the "×" button (the grid stays unfiltered)',
    desc: 'After the search box is cleared with its "×" button, the next search term is not sent to the server, so the grid keeps showing all closed accounts under a typed mailbox number. An operator could act on the wrong row. Reproduced by two sessions (same term typed again; a pasted term).',
    steps: [...login, openRpt, 'Type 20666 in "Mailbox or Name" → the grid shows only 20666', 'Click the "×" in the search box → the full list loads', 'Type 20666 again (or paste "Mina Kim")'],
    expected: 'A new request with filter_full_name_or_mailbox_number=20666 is sent and only 20666 is shown.',
    actual: 'No request is sent; the grid stays unfiltered (20 rows, "1 - 20 of 76") while the box shows "20666". Typing a different term key by key works.',
    evidence: [ev('rs', 'screenshots/tc42-375-search-after-X-clear-not-applied.png'), ev('rs', 'screenshots/tc42-375-search-20666-not-applied.png'), ev('rs', 'logs/tc42-search-requests-timeline.log'), ev('co', 'screenshots/defect-search-after-clear-not-applied-repro2.png'), ev('co', 'logs/defect-search-after-clear-requests.log')], tech: 'The × clear sets the model without going through the debounced distinct search stream, so the same next value is dropped (distinctUntilChanged). 2/2 + 3/3 reproductions.' },
  { id: 51, sev: 'High', pri: 'High', inStory: false, tc: 'TC-19', title: '[Operator][API] Requests API exposes customers\' 2FA secrets (created_by.two_fa_secret) to the Operator portal',
    desc: 'The operations list used by Mail → Requests returns the full customer user object in created_by, including two_fa_secret. Anyone with Operator access (or anyone who captures the response) can generate those customers\' 2FA codes. Seen in the Discard and Open & Scan queues.',
    steps: [...login, 'The Requests page opens (https://operatorbeta.postscanmail.com/mail/requests/all)', 'Open DevTools > Network and select GET https://ml-api-beta.maillabs.com/api/v2/service-sites/101/operations?…status_ids[]=9&status_ids[]=11 (Discard queue)', 'In the response look at data.data[].created_by'],
    expected: 'User objects sent to the Operator portal never include authentication secrets (two_fa_secret, password or token data).',
    actual: 'Every created_by object contains two_fa_secret; 5 of 20 (re-check) and 10 of 20 / 24 on the queue pages had a real non-null secret next to enabled_2fa_types.',
    evidence: [ev('di', 'logs/tc19-queue-60.json'), ev('di', 'logs/tc19-queue-61.json'), 'db-checks/sec-2fa-secret-recheck.log', ev('di', 'screenshots/tc19-discard-queue.png')], tech: 'GET /api/v2/service-sites/{site}/operations — the created_by relation serializes the full user model (hide two_fa_secret). Secret values were redacted in the saved evidence.' },
];
const DEC = { 49: ['Withdrawn — all header columns in the system wrap the same way (user)'], 50: ['Filed (live bug, Low) — Ctrl+V paste after × not applied', 'PSM-12636'], 51: ['Filed (live bug)', 'PSM-12631'], 52: ['Deferred — ignore for now (user)'], 53: ['Filed — verified FIXED on beta 2026-11-05', 'PSM-12630'] };
const defects = D.map((d) => ({ id: d.id, title: d.title, severity: d.sev, priority: d.pri, story: 'PSM-12437', scenario: `${KEY[d.tc]} ${d.tc}`, status: DEC[d.id] ? DEC[d.id][0] : d.candidate ? 'Draft — candidate, confirm' : 'Draft — not filed', jira: DEC[d.id] && DEC[d.id][1], inStory: d.inStory,
  steps: d.steps, expected: d.expected, actual: d.actual, evidence: d.evidence, shot: d.evidence.find((e) => e.endsWith('.png')) }));

const story = {
  key: 'PSM-12437', title: 'Operator - View Mail Items Assigned After Account Closure', pageTitle: 'PSM-12437 · Closed Accounts: New Items After Closing · beta run',
  lede: `Beta, ${summary.total} Zephyr cases (cycle "PSM-12437 - beta run"): ${summary.passed} passed, ${summary.failed} failed, ${summary.blocked} blocked, ${summary.flaky} flaky. The feature works: the "New Items After Closing" count is correct in the UI, API and DB, Discard clears both counts, sorting works like the other columns, and the count restarts after a reopen + re-close.`,
  verdictNotes: ['Filed: PSM-12630 (D53, 0 grey, Low) — verified FIXED 2026-11-05; PSM-12631 (D51, live: Requests API exposes customers 2FA secrets, High, Amr Ibrahim mohamed); PSM-12636 (D50, live: pasted search after × not applied, Low, Amr Ibrahim mohamed).', 'D49 withdrawn (system-wide header wrap), D52 deferred (performance, ignore for now).', 'Server rules hold: other stores 403, Mailbox / remote customer tokens 403, no token 401, invalid sort 422; Discard needs an Operator token.'],
  acsTitle: 'Acceptance criteria',
  acs: [['ok', 'AC-01/02/03/04', 'Column shown; count = items assigned after closing; separate from Total (Total = before + after)'], ['ok', 'AC-05/06 / AC-G05', 'Count updates after assign + refresh/navigation; 0 when nothing new'], ['ok', 'AC-07 / AC-G01/G03', 'Discard (row, selected, API) recycles all items; both counts 0; discarded items not counted'], ['ok', 'AC-08–13 / AC-G06', 'Sorting asc/desc across pages, with search, default + reset (first click ascending like all columns)'], ['ok', 'AC-14/15', 'Layout, search, pagination, selection unchanged'], ['ok', 'AC-16 / AC-G07', 'Store scoping in UI and API (other stores 403)'], ['ok', 'AC-G02 / AC-G10', 'Count from the closed date (= store closing); restarts after reopen + re-close'], ['ok', 'AC-G09', 'Count not clickable'], ['ok', 'AC-G08 / REQ-04', 'Labels and colours match (0 grey fixed — PSM-12630 verified)'], ['warn', 'REQ-05', 'Report load up to 14 s, sort/search ~5 s (D52 deferred)'], ['ok', 'REQ-01/02/06', 'Login redirect, expired token, role tokens 403, validation 422'], ['ok', 'AC-16 (multi-store)', 'Count and Discard limited to the logged-in store (TC-32/33, store 1022 seeded)']],
  blockers: ['TC-33: no multi-store Closed account has items at another store; items cannot be seeded at another store with the store-101 operator.', 'All blocked/flaky cases resolved on the 2026-11-05 re-check: TC-14 pass, TC-51 complete, TC-33 pass (store-1022 operator albuquerque-admin@softxpertdev.com used to seed data).'],
  bugLede: 'User decisions: D53 filed as PSM-12630 (verified fixed 2026-11-05), D51 live bug PSM-12631, D50 live bug PSM-12636, D49 withdrawn, D52 deferred. Suggested assignee / Caused By for story bugs: Nada Rabea (Technical Document PSM-12438, Development PSM-12439, Code Refine PSM-12440).',
  areaRules: [['01-ui-layout|TC-44', 'UI / Figma'], ['02-counts', 'Functional – counts & search'], ['03-sorting', 'Functional – sorting, paging, selection'], ['04-assign', 'Functional – count update'], ['05-discard', 'Functional – Discard'], ['06-reopen', 'Functional – reopen / re-close'], ['07-auth|TC-35', 'Authentication / Authorization'], ['08-responsive', 'Responsiveness / Mobile view'], ['09-api', 'API (every role token)'], ['DB checks', 'Database (read-only)'], ['10-performance', 'Performance']],
  areaOrder: ['UI / Figma', 'Functional – counts & search', 'Functional – sorting, paging, selection', 'Functional – count update', 'Functional – Discard', 'Functional – reopen / re-close', 'Authentication / Authorization', 'Responsiveness / Mobile view', 'API (every role token)', 'Database (read-only)', 'Performance'],
};
const tools = { node: { ok: true, version: 'v24.19.0' }, 'playwright-cli': { ok: true, version: '0.1.22' }, playwright: { ok: true }, curl: { ok: true } };
const runSummary = {
  schemaVersion: 2, title: 'PSM-12437 — Operator - View Mail Items Assigned After Account Closure (beta)', date: '2026-11-04',
  run: { startedAt: '2026-11-04T15:16:14.000Z', endedAt: '2026-11-04T16:10:00.000Z', durationMs: 3226000, mode: 'parallel', environment: 'beta', targetUrl: OP, loginMode: 'fresh',
    sessions: Object.fromEntries(Object.values(S).map((s) => [s, { label: s.replace(`-${TAG}`, '') }])), tools, story,
    history: [{ dir: DIR, at: '2026-11-04T16:10:00.000Z', note: '10 parallel executors (browser, API with every role token, ui-check) + API follow-up + orchestrator DB checks and re-tests (TC-35, TC-44).' }, { dir: 'execu_2026-11-05_12-33-42', at: '2026-11-05T10:56:00.000Z', note: 'Re-check: PSM-12630 verified fixed (TC-44 Pass), TC-14 Pass (was flaky), TC-51 Manager-remote token 403 (complete), TC-33 Pass (multi-store discard with store-1022 data).' }] },
  summary, testCases, defects,
  flakyHistory: [{ id: 'TC-14', key: KEY['TC-14'], attempts: [{ result: 'infra', symptom: 'REQUEST FAILED: This operation was aborted' }, { result: 'passed' }] }],
};
fs.writeFileSync(path.join(RUN, 'run-summary.json'), JSON.stringify(runSummary, null, 2));

// bug reports (user template)
const tpl = (d) => {
  const dd = D.find((x) => x.id === d.id);
  const tc = cases.find((c) => c.id === dd.tc);
  return `## D${d.id} — ${d.title}\n\n**Title:** ${d.title}\n\n**Description:** ${dd.desc}\n\n**Steps To Reproduce:**\n${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n**Expected Results:** ${d.expected}\n\n**Actual Results:** ${d.actual}\n\n**Attachments:** ${d.evidence.map((e) => `[${path.basename(e)}](${e})`).join(', ')}\n\n**Environments:** beta — Operator https://operatorbeta.postscanmail.com/ (API https://ml-api-beta.maillabs.com/api/v2), Chromium (Playwright), 2026-11-04 UTC\n\n**Reproducibility:** ${d.id === 50 ? '5/5 (two sessions)' : d.id === 52 ? 'Intermittent (4 of 7 loads over target)' : 'Always'}${dd.candidate ? ' (candidate — confirm before filing)' : ''}\n\n**Severity:** ${dd.sev}\n\n**Priority:** ${dd.pri}\n\n**Related Test Case(s) / Requirement(s):** ${KEY[dd.tc]} (${dd.tc}) — ${tc.covers.join(', ')}${dd.inStory ? '' : ' — outside PSM-12437 scope'}\n\n**Technical Details:** ${dd.tech}\n\n**Suggested Assignee / Caused By:** ${dd.inStory ? 'Nada Rabea (developer on PSM-12438 Technical Document / PSM-12439 Development)' : 'not from this story — please choose (Operator Closed Accounts / API team)'} — confirm before filing.\n`;
};
const rel = (from) => (e) => e;
fs.mkdirSync(path.join(RUN, 'bugs', 'reports'), { recursive: true });
for (const d of defects) fs.writeFileSync(path.join(RUN, 'bugs', 'reports', `D${d.id}.md`), `# PSM-12437 bug draft\n\n${tpl(d).replace(/\]\((?!http)/g, '](../../')}`);
const index = `| ID | Title | Severity | Priority | Scope | Related TC | Jira | Status |\n|---|---|---|---|---|---|---|---|\n${defects.map((d) => `| D${d.id} | ${d.title} | ${d.severity} | ${d.priority} | ${d.inStory ? 'Story' : 'Outside story'} | ${d.scenario} | ${d.jira ? `[${d.jira}](https://softxpert.atlassian.net/browse/${d.jira})` : '—'} | ${d.status} |`).join('\n')}`;
const known = '\n\n**Known / not new (not drafted):** carrier logos ERR_BLOCKED_BY_ORB (= D43, withdrawn earlier), Reopen Account 422 for an invalid stored email (= D41, withdrawn earlier), invalid token → 404 (accepted on PSM-12088), WebSocket console error on logout (= D46). Observations: reopened suspended account stays Suspended (expected, user); 403 on plan-subscriptions when the reopened profile loads; empty search parameter → 422 at API level (the UI omits it); sort carets show ▼ for ascending (app-wide).\n';
const list = (prefix) => `# PSM-12437 — Bug list\n\nRun: ${DIR} (beta, parallel). Filed: PSM-12630 (D53, verified fixed 2026-11-05), PSM-12631 (D51, live), PSM-12636 (D50, live). Template order: Title / Description / Steps To Reproduce / Expected Results / Actual Results / Attachments / Environments + extras.\n\n${index}${known}\n${defects.map((d) => tpl(d).replace(/\]\((?!http)/g, `](${prefix}`)).join('\n---\n\n')}`;
fs.writeFileSync(path.join(RUN, 'bugs', 'bug-list.md'), list('../'));
fs.mkdirSync(path.join(STORY_DIR, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY_DIR, '05_Bugs', 'bug-list.md'), list(`../04_Execution/${DIR}/`));

// report.md
const byType = {};
for (const t of testCases) { byType[t.type] = byType[t.type] || { passed: 0, failed: 0, blocked: 0, flaky: 0 }; byType[t.type][t.status] += 1; }
const report = `# PSM-12437 — Operator - View Mail Items Assigned After Account Closure — beta run\n\n**Online report:** https://claude.ai/artifact/PgQS4QyyXDiYpXvBHUSe63\n**Run summary (JSON):** [run-summary.json](./run-summary.json)\n**Bugs:** [bugs/bug-list.md](./bugs/bug-list.md)\n\n- Environment: beta (Operator ${OP}), mode parallel (10 executors + API follow-up), orchestrator DB checks (read-only) and re-tests, login mode fresh\n- Started 2026-11-04 15:16 UTC, ended 16:10 UTC\n- Specs: test/psm-12437/ (00-common facts + 01–10, 09b)\n\n## Summary\n\n| Total | Passed | Failed | Blocked | Flaky |\n|---|---|---|---|---|\n| ${summary.total} | ${summary.passed} | ${summary.failed} | ${summary.blocked} | ${summary.flaky} |\n\n| Type | Passed | Failed | Blocked | Flaky |\n|---|---|---|---|---|\n${Object.entries(byType).map(([k, v]) => `| ${k} | ${v.passed} | ${v.failed} | ${v.blocked} | ${v.flaky} |`).join('\n')}\n\n## Results\n\n| TC | Zephyr | Status | Result |\n|---|---|---|---|\n${testCases.map((t) => `| ${t.id} | ${t.key} | ${t.status} | ${t.steps[0].note.replace(/\|/g, '/')} |`).join('\n')}\n\n## Unstable results\n\n- TC-14 (${KEY['TC-14']}): attempt 1 infrastructure failure ("REQUEST FAILED: This operation was aborted"), passed on the one retry → FLAKY, not counted as a pass; re-run.\n\n## User decisions in this run\n\n- First click on any column sorts ascending (app-wide): PASS for TC-07/20/21/26 (behaves like the other columns); the test-case expectation should be corrected.\n- TC-35: removing the token without reload is by design; re-tested with a real expired token → login page (PASS).\n- A reopened account that was suspended stays Suspended (expected).
- The report search also matching the Business Name is intended; no sort control on mobile/tablet is OK (same as the other columns).
- The first-click wording was corrected in 8 Zephyr cases (PSM-T38210/23/24/25/26/28/29/63) with tools/zephyr.js update.\n- TC-44: the 0 grey was compared with the system greys → darker than Figma and the system neutral grey (D53 candidate).\n\n## Test data changes on beta\n\n- Items assigned: 29590 (3915) +2 (858282, op 20811003); 31013 (25894) +3 then discarded twice; 21615 (85834) +1 and 21759 (543527) +1, discarded; 24529 (575510) +2; 13973 (178) +1.\n- Discarded (recycled): all remaining items of 25894 (31013), 85834 (21615), 543527 (21759).\n- Account 575510 (24529): owner email "elenadurrani25" → "elenadurrani25@example.com", reopened (Suspended) and closed again at 2026-11-04 15:34:39 (its items were recycled by the closure).\n\n## Notes\n\n- First API pass used an empty search parameter (API answers 422); search-less catalog entries were added and the blocked API cases re-run.\n- Beta was slow under the parallel load (first grid loads 96–131 s); performance was re-measured afterwards with no other load.\n- Discard requests complete immediately (Discard - Pending → Item Discarded in the same minute).\n`;
fs.writeFileSync(path.join(RUN, 'report.md'), report);

// Zephyr results
const zs = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', flaky: 'Not Executed' };
const bugOf = {};
for (const d of D) if (d.inStory) bugOf[d.tc] = `D${d.id}`;
bugOf['TC-62'] = 'D52'; bugOf['TC-63'] = 'D52'; delete bugOf['TC-06']; bugOf['TC-44'] = 'PSM-12630 (verified fixed)';
const zres = testCases.map((t) => ({ key: t.key, status: zs[t.status], comment: `${t.status === 'flaky' ? 'FLAKY (infrastructure on attempt 1, passed on retry) — re-run. ' : ''}${t.steps[0].note}${bugOf[t.id] ? (bugOf[t.id].startsWith('PSM-') ? ` Bug ${bugOf[t.id]}.` : ` ${bugOf[t.id]} deferred (performance, not filed).`) : ''} Run ${DIR}.` }));
fs.writeFileSync(path.join(RUN, 'zephyr-results.json'), JSON.stringify(zres, null, 2));
console.log(JSON.stringify(summary), 'defects', defects.length);
