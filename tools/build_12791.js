// PSM-12791 run builder: writes run-summary.json, report.md, bugs/bug-list.md in the run folder,
// the story master list 05_Bugs/bug-list.md, and zephyr-results.json (for tools/zephyr.js results).
// node tools/build_12791.js "<run dir>"   (ARTIFACT_URL env = online report link)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S3', 'PSM-12791 - Operator - Disable Print Customer Label');
const runDir = path.resolve(process.argv[2]);
const runName = path.basename(runDir);
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12791_cases.json'), 'utf8'));
const SUMMARY = 'Operator - Disable Print Customer Label';
const ARTIFACT = process.env.ARTIFACT_URL || '';
const key = (id) => `PSM-T${38913 + Number(id.slice(3))}`;
const T = '2026-12-01T';
const B = 'browser-sessions/';
const H = B + 'header-144533-0864/screenshots/', ST = B + 'statuses-144533-0864/screenshots/', RS = B + 'responsive-144533-0864/screenshots/',
  AU = B + 'auth-144533-0864/screenshots/', RR = B + 'rerun-144533-0864/screenshots/';

// id: [status, start, end, note, [shotPath, caption]]
const R = {
  'TC-01': ['passed', '12:46', '12:48', 'anaheim-admin@ → Customers → search 25533 → /customers/236217 (QA Single12734). img.printer / img[src*="printing.png"] = 0; the h1 "QA Single12734" is the only child of its header (0 images).', [H + 'tc01-header.png', 'Header shows only the customer name']],
  'TC-02': ['passed', '12:48', '12:49', 'Clicked the name and the area right of it; Tab through the tabs and fields; Enter on each tab. No modal (dialog count 0) and page text has no "Print Customer Label".', [H + 'tc02-after-clicks.png', 'No dialog after clicking the header']],
  'TC-03': ['passed', '12:49', '12:50', 'Profile, Billing, Users, Notes, Subscription and back to Profile: 0 header images, no dialog text on every tab.', [H + 'tc03-tab-Subscription.png', 'Subscription tab — no icon']],
  'TC-04': ['passed', '12:47', '13:30', 'No icon for Active QA Single12734 (236217), Closed QA Close12734 (159797) and QA A6PSM12534 (160892, also Closed — test data said Invited), Onboarding Mark Smith (248348), Suspended Sikandar Kumar (272144) and — re-run with the tester\'s OK, read-only — Invited Noha A (24414 → /customers/223540, Status Invited). Payment Issue filter returned no rows; a Transferred row did not open a details page.', [RR + 'tc04-invited-row-click.png', 'Invited customer Noha A — no icon']],
  'TC-05': ['passed', '12:52', '12:54', 'Individual QA Single12734 and Business Abdelrhman Is1 Testing1 (900386, business "aa", Closed): Type shown correctly, 0 icons, no dialog.', [ST + 'tc05-business.png', 'Business customer — no icon']],
  'TC-06': ['passed', '12:50', '12:51', 'h1 28px / 700 / Helvetica Neue, left-aligned at x=135 directly under "< Customers" (x=135); the h1 is the only child (no placeholder/gap). Tabs in order; Add Recipient / Remote Login / Close Account on one row, not shifted.', [H + 'tc06-header-layout.png', 'Header layout after the removal']],
  'TC-07': ['passed', '12:51', '12:53', 'Account card complete (236217, Active, Startup Mailroom, Monthly, Individual). Add Recipient opens and cancels. Remote Login reaches https://appbeta.postscanmail.com/mail/inbox (slow chain /remote-login → /notfound → /login → inbox — existing behaviour, not this story). Mailbox field shows 25533, ✓ disabled while unchanged. No 4xx/5xx, no console errors besides noise.', [H + 'tc07-final.png', 'Customer details after the other actions']],
  'TC-08': ['passed', '12:55', '12:58', 'Direct URL, F5, Billing → Back → Forward: no icon, no dialog. /customers/236217/print → /notfound; /customers/236217?print=1 → normal details page, no dialog.', [ST + 'tc08-customers236217print1.png', '?print=1 opens the normal page, no dialog']],
  'TC-09': ['passed', '12:58', '13:05', 'No "Print Customer Label" and no printer image on Mail → Requests, Upload New Mail (/mail/upload-mail), Settings, Reports and the Customers list rows (row of 25533: expand arrow + status dot only).', [ST + 'tc09-customers-row.png', 'Customers list row — no print action']],
  'TC-10': ['passed', '12:46', '12:50', 'No store switcher exists (the user menu has only "Log out"; ShipDesk is a separate link). Second store checked with its own admin: albuquerque-admin@ → /customers/161469 (Abdelrhman Storage) → 0 printer icons, same build main.c071721f3f5694fe.js.', [RS + 'tc10-albuquerque-customer.png', 'Albuquerque store customer — no icon']],
  'TC-11': ['passed', '12:47', '12:48', 'Pre-deploy cache not reproducible. Main bundle main.c071721f3f5694fe.js (new hash); after reload still 0 icons.', [RS + 'tc11-after-reload.png', 'After reload — no icon']],
  'TC-12': ['passed', '12:48', '12:48', 'PASS with note (tester decision 2026-12-01): the dialog cannot be opened from the UI. Note: of the 17 loaded JS files only chunk 723.25b1612d9f36445a.js still contains the unused dialog — "Print Customer Label" 1, printCustomerFolderLabel 2, openCustomerFolderLabelPreview 1 (definition only, no caller); "assets/img/printing.png" 0. Cleanup comment sent to the developer on PSM-12791.', null],
  'TC-13': ['passed', '13:27', '13:28', 'Re-run after the tester turned on barcode labels for service site 101 (is_barcode_enabled 0 → 1; the first run found the section hidden because it was 0 — by design, not a regression). Bulk Upload tab: "1. Label Mail Items" (Barcode labels field, placeholder 1-100, Print), "2. Choose Mail Type", "3. Upload Photo".', [RR + 'tc13-bulk.png', '"1. Label Mail Items" on Upload New Mail']],
  'TC-14': ['passed', '13:28', '13:29', 'Barcode 1 → Print enabled → toast "Please install a compatible DYMO printer." (no printer on the test PC); Print stays usable. Only the expected refused calls to the local DYMO service (127.0.0.1/localhost:41951 StatusConnected); no TypeError.', [RR + 'tc14-toast.png', 'DYMO check still runs']],
  'TC-15': ['passed', '13:28', '13:28', 'Print disabled: empty = true, "5" = false, cleared = true.', [RR + 'tc15-empty.png', 'Print disabled while the field is empty']],
  'TC-16': ['passed', '12:48', '12:48', '768×1024 and 1024×768: 0 icons; scrollWidth = innerWidth (768/768, 1024/1024).', [RS + 'tc16-768x1024.png', 'Tablet 768 px']],
  'TC-17': ['passed', '12:48', '12:48', '375×667: 0 icons; scrollWidth 375 = innerWidth; h1 at y=186 h=33.6, tabs start at y=240 — no overlap, no empty icon space.', [RS + 'tc17-375x667.png', 'Mobile 375 px']],
  'TC-18': ['passed', '12:46', '12:47', 'Non-admin operator qa.psm12419.op@ (Operator role) opens /customers/236217: no printer icon, no "Print Customer Label".', [AU + 'tc18-operator-role-details.png', 'Non-admin operator — no icon']],
  'TC-19': ['passed', '12:47', '12:49', 'After logout, /customers/236217 redirects to the Operator login page; no customer data and no API call while logged out. Re-login → /mail/requests/all, no icon.', [AU + 'tc19-loggedout.png', 'Logged out → login page']],
  'TC-20': ['passed', '12:49', '12:50', 'anaheim-admin@ → /customers/161469 (Albuquerque-only customer) redirects to /customers?filter=keep; GET /service-sites/101/accounts?filter_account_number=161469 → 200 with data []; no customer data shown.', [AU + 'tc20-other-store.png', 'Other-store customer not shown']],
  'TC-21': ['passed', '12:46', '12:46', 'API (operator token): GET /service-sites/101/accounts?filter_account_number=236217&page=1&with_latest_account_store_subscription=1&with_plan=1 → 200, 1 account, name "QA Single12734", mailbox_number 25533, no errors; ~0.65 s.', null],
  'TC-22': ['passed', '12:46', '12:46', 'No token → 401 code 32 "User not authenticated" (uuid 2a870690-ed85-11f1-9ac0-e5a0d0376b52); customer token (abdelrhman@) → 403 code 15 "Unauthorized access" (uuid 2b88e240-ed85-11f1-8f9a-bf63b4b22c4e). Invalid token → 404 code 12 "Invalid token" (uuid 2ad5e920-ed85-11f1-92ae-8dd116231d6c) — known platform behaviour, accepted out of scope on PSM-12088.', null],
};

const testCases = cases.map((c) => {
  const [status, s, e, note, shot] = R[c.id];
  return { id: c.id, key: key(c.id), name: `${c.id} ${c.title}`, spec: c.type, status,
    startedAt: s ? `${T}${s}:00Z` : null, endedAt: e ? `${T}${e}:00Z` : null,
    steps: [{ note }], screenshots: shot ? [{ path: shot[0], caption: shot[1] }] : [], lastUpdated: runName };
});
const count = (st) => testCases.filter((c) => c.status === st).length;
const summary = { total: testCases.length, passed: count('passed'), failed: count('failed'), blocked: count('blocked'), warning: 0, naDescoped: 0 };
const defects = [];
const notes = [
  ['Unused dialog code (TC-12)', 'Chunk 723.25b1612d9f36445a.js still contains the Print Customer Label component and printCustomerFolderLabel (no caller). Not a bug — the dialog is unreachable; cleanup comment on PSM-12791 for the developer.'],
  ['Barcode labels (TC-13–15)', '"1. Label Mail Items" only shows for service sites with is_barcode_enabled = 1. Anaheim (101) had 0; the tester turned it on 2026-12-01 for the re-run.'],
  ['Remote Login chain (TC-07)', 'Remote Login lands on the inbox after /remote-login → /notfound → /login (~25 s). Existing behaviour, outside PSM-12791.'],
  ['Invalid token → 404 (TC-22)', 'Known platform behaviour, accepted out of scope on PSM-12088.'],
  ['Test data', 'QA A6PSM12534 (160892) is Closed, not Invited; Invited was covered with Noha A (read-only, tester OK).'],
];

const W = (rel, s) => { const f = path.join(runDir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const story = {
  key: 'PSM-12791', title: SUMMARY, pageTitle: 'PSM-12791 execution report',
  lede: 'Beta execution of the 22 PSM-12791 cases (Zephyr cycle PSM-R10): 5 parallel browser sessions + API checks, then a re-run of Upload Mail label printing after barcode labels were enabled for site 101 and of the Invited status.',
  verdictNotes: [
    'The printer icon is gone from Operator customer details (all tabs, statuses, account types, roles, stores, tablet and mobile widths) and the Print Customer Label dialog cannot be reached from the UI or by URL.',
    'Upload Mail "1. Label Mail Items" (out of scope) still works: section shown for barcode-enabled sites, Print disabled while empty, DYMO check runs.',
    'No defects. One cleanup note: the unused dialog component is still in the build.',
  ],
  acsTitle: 'Acceptance criteria',
  acs: [['ok', 'AC-01 · printer icon removed', 'TC-01, 03, 04, 05, 11, 16, 17 — Pass'],
    ['ok', 'AC-02 · dialog and printing not accessible', 'TC-02, 08, 09, 12 (note) — Pass'],
    ['ok', 'AC-G01 · every store and role', 'TC-04, 05, 10, 18 — Pass'],
    ['ok', 'AC-G02 · Label Mail Items unchanged', 'TC-13, 14, 15 — Pass (re-run)']],
  bugLede: 'No defects in this run.',
  blockers: [],
  areaRules: [['UI|Functional', 'UI / Functional'], ['Responsiveness|Mobile', 'Responsive / Mobile'], ['Authorization|Authentication', 'Authentication / Authorization'], ['API', 'API']],
  areaOrder: ['UI / Functional', 'Responsive / Mobile', 'Authentication / Authorization', 'API'],
};
const runSummary = { schemaVersion: 2, title: `PSM-12791 – ${SUMMARY}`, date: '2026-12-01',
  run: { environment: 'beta', mode: 'parallel (5 executors) + re-run', loginMode: 'fresh', targetUrl: 'https://operatorbeta.postscanmail.com/', startedAt: '2026-12-01T12:45:33Z', endedAt: '2026-12-01T13:31:00Z', history: [{ dir: runName }], story },
  summary, testCases, defects, notes };
W('run-summary.json', JSON.stringify(runSummary, null, 1));

const list = `# PSM-12791 – bug list (updated ${runName})

No defects found.

## Notes (not bugs)
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}
`;
W('bugs/bug-list.md', list);
fs.mkdirSync(path.join(STORY, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY, '05_Bugs', 'bug-list.md'), list);

const row = (c) => `| ${c.id} | ${c.key} | ${({ passed: 'Pass', failed: 'Fail', blocked: 'Blocked' })[c.status]} | ${c.steps[0].note.replace(/\|/g, '/')} |`;
W('report.md', `# PSM-12791 execution – ${runName}

- **Story:** [PSM-12791](https://softxpert.atlassian.net/browse/PSM-12791) ${SUMMARY} (Ready for Testing)
- **Environment:** beta — Operator https://operatorbeta.postscanmail.com/ (build main.c071721f3f5694fe.js), API https://ml-api-beta.maillabs.com/api/v2
- **Mode:** parallel, 5 qa-executor sessions (header, statuses, responsive, uploadmail, auth) + API checks + re-run session (rerun) · login mode fresh
- **Zephyr:** cycle PSM-R10 · **Online report:** ${ARTIFACT || '(not published yet)'}
- **Result:** ${summary.passed}/${summary.total} Pass · ${summary.failed} Fail · ${summary.blocked} Blocked · 0 defects

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
${testCases.map(row).join('\n')}

## Notes
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
`);

const zr = testCases.map((c) => ({ key: c.key, status: c.status === 'passed' ? 'Pass' : c.status === 'failed' ? 'Fail' : 'Blocked', comment: c.steps[0].note.slice(0, 900) }));
W('zephyr-results.json', JSON.stringify(zr, null, 1));
console.log(JSON.stringify(summary));
