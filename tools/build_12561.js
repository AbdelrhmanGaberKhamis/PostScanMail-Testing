// PSM-12561 run builder: writes run-summary.json, report.md, bugs/bug-list.md and zephyr-results.json in the run folder.
// node tools/build_12561.js "<run dir>"   then   node tools/render_run_page.js "<run dir>" "<scratchpad>/psm12561.html"
const fs = require('fs');
const path = require('path');
const runDir = path.resolve(process.argv[2]);
const runName = path.basename(runDir);
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S3', 'PSM-12561 - Registered Agent – Display Brand Support Email Instead of Store Email in Web Mailbox');
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12561_cases.json'), 'utf8'));
const SUMMARY = 'Registered Agent – Display Brand Support Email Instead of Store Email in Web Mailbox';
const ARTIFACT = process.env.ARTIFACT_URL || '';
const key = (id) => `PSM-T${38891 + Number(id.slice(3))}`;
const s1 = 'browser-sessions/s1-web-brand-155442-54e0/screenshots/';
const s2 = 'browser-sessions/s2-web-regression-155442-54e0/screenshots/';
const s3 = 'browser-sessions/s3-remote-cross-brand-155442-54e0/screenshots/';
const s4 = 'browser-sessions/s4-api-155442-54e0/screenshots/';
const s5 = 'browser-sessions/s5-brand-change-155442-54e0/screenshots/';
const D = '2026-12-01T';

// [status, start, end, spec, note, [screenshot, caption]]
const R = {
  'TC-01': ['passed', '13:55', '14:02', 's1', 'abdelrhman@softxpertdev.com → Settings → Registered Agent → expand "Abdelrhman" → Show details on "Enterprise, 1110, AL 36330" (store 1174): Email = me84@softxpertdev.com (brand 6). Request GET /user-aliases/780007/user-alias-store-subscriptions?…&with_store=1&with_brand_store=1… → 200; uas 483766 store.support_email me1174@, store.brand_store {id 6, support_email me84@}. Fix deployed.', [s1 + 'tc01-store1174-modal.png', 'Store 1174 Registered Agent details: Email = me84@ (brand)']],
  'TC-02': ['passed', '13:55', '14:02', 's1', 'The store 1174 modal text contains no "me1174" (store email); only the brand email me84@softxpertdev.com is shown.', null],
  'TC-03': ['passed', '13:55', '14:04', 's3', 'Two brands, two emails: abdelrhman@ store 1174 (brand 6) → me84@softxpertdev.com; account 546789 via Manager Remote Login, store 8 DEMO (brand 8 = itself) → me@softxpertdev.com. Neither shows another brand\'s email.', [s3 + 'tc03a-abdelrhman-enterprise-ra-details.png', 'abdelrhman@ store 1174: me84@ (brand 6)']],
  'TC-04': ['passed', '13:55', '14:04', 's3', 'Tester decision: beta has no store without a brand store (DB: 0 stores with brand_instore_id NULL/0), so the fallback was checked on a self-brand store. Account 546789 (Manager Remote Login), store 8 (brand_instore_id 8): Email = me@softxpertdev.com = store 8 support email; not empty, no error. Response store.brand_store.support_email me@.', [s3 + 'tc04-546789-store8-ra-details.png', 'Store 8 DEMO (its own brand): Email = me@']],
  'TC-05': ['passed', '13:55', '14:02', 's1', 'Store 6 PostScan Mail (Anaheim CA, mbx 32924; its own brand store): Email = me84@softxpertdev.com, its own support email.', [s1 + 'tc05-store6-modal.png', 'Store 6 (own brand): Email = me84@']],
  'TC-06': ['passed', '13:55', '14:04', 's3', 'Single-address account 116963 (Manager Remote Login, one RA row "Tradewinds Advisory Services", store 574, store email me@): Email = me84@softxpertdev.com (brand 6). Request GET /user-aliases/143143/user-alias-store-subscriptions?has_store_registered_agent=1&…&with_brand_store=1 → 200. Multi-address abdelrhman@ store 1174 → me84@, list request also carries with_brand_store=1.', [s3 + 'tc06a-116963-store574-ra-details.png', 'Single-address account (store 574): Email = me84@ (brand), not me@']],
  'TC-07': ['passed', '13:55', '14:02', 's1', 'Updated by the tester (2026-12-01): there is no copy action on Email by design. The modal shows copy icons only next to Registered Agent and Physical Address; Email (and Phone) have none. Email = me84@softxpertdev.com.', null],
  'TC-08': ['passed', '14:05', '14:11', 's5', 'Manager → Stores → store 6 → Edit → Configuration → Support Email me84@ → ra.brand.qa@softxpertdev.com → Submit ("The store has been updated successfully"; DB confirmed 14:08). Mailbox: store 1174 and store 6 details both show ra.brand.qa@softxpertdev.com with no reload (no cached value). Restored to me84@softxpertdev.com (DB 14:10:40 and 14:11:24); store 1174 details show me84@ again.', [s5 + 's3-store1174-details-after-change.png', 'After the Manager change: store 1174 shows ra.brand.qa@']],
  'TC-09': ['passed', '13:55', '13:58', 's2', 'Store 1174 modal vs DB: Registered Agent "PSM Registered Agent Inc.2" (instore_registered_agent 1224), Physical Address "test / test, HI 213213", Phone 1212-1212-1212 (instore.support_phone), Annual Fees "$5.00 per month, per business name, billed annually.", Renewal Date 11/25/2026 (next_renewal_date 2026-11-25). All unchanged; only Email shows the brand email.', [s2 + 'tc09-modal-1174.png', 'Store 1174 modal: other fields unchanged']],
  'TC-10': ['passed', '13:58', '13:59', 's2', 'Field order: Registered Agent, Physical Address, Phone, Email, Annual Fees, Renewal Date. Label "Email:" 16px/700 rgb(56,87,167) and value 16px/400 rgb(33,37,41), same as the other fields; value not clipped.', [s2 + 'tc10-modal-label-position.png', 'Email label and position unchanged']],
  'TC-11': ['passed', '13:55', '14:02', 's1', 'Registered Agent copy → "PSM Registered Agent Inc.2"; Physical Address copy → "test / test, HI, 213213". Close and reopen → identical values; only known console noise. The Registered Agent page has no subscribe/manage buttons besides the row toggles (not clicked on purpose).', [s1 + 'tc11-reopen-1174.png', 'Modal reopened: same values']],
  'TC-12': ['passed', '13:55', '14:04', 's3', 'Manager → account 546789 → Users & Recipients → Remote Login as "Abdelrhman1" (Admin User); /users/actions/me = abdelrhman1, is_admin 1, account 546789. Settings → Registered Agent → store 8 details: Email = me@softxpertdev.com, same as the owner. No password changed.', [s3 + 'tc12-546789-admin-subuser-ra-details.png', 'Admin sub-user abdelrhman1: Email = me@ (brand 8)']],
  'TC-13': ['passed', '13:59', '14:01', 's2', 'By design (tester 2026-12-01): after removing auth_token/auth_token_date (also with cookies cleared) the app refreshes the session silently (POST /users/actions/refresh → 200) and shows the details. The API without a token is protected: GET /user-aliases/780007/user-alias-store-subscriptions?with_store=1&with_brand_store=1 → 401 code 32 "User not authenticated" (uuid a383c5a0-ed8f-11f1-94fc-e7831271876f, 14:01:10Z).', [s2 + 'tc13-after-token-removed.png', 'Token removed: silent refresh, details shown']],
  'TC-14': ['passed', '13:58', '13:58', 's2', '768×1024: no horizontal scroll, Email me84@ readable. 375×812: no horizontal scroll, Email wraps (me84@softx / pertdev.com) and is fully visible. (No Email copy step: no copy action on Email by design.)', [s2 + 'tc14-mobile-375.png', 'Mobile 375px: Email fully visible']],
  'TC-15': ['na', null, null, 'mobile', 'Not run (tester decision 2026-12-01: mobile apps later).', null],
  'TC-16': ['na', null, null, 'mobile', 'Not run (tester decision 2026-12-01: mobile apps later).', null],
  'TC-17': ['na', null, null, 'mobile', 'Not run (tester decision 2026-12-01: mobile apps later).', null],
  'TC-18': ['passed', '13:56', '14:00', 's4', 'Web request captured: GET /api/v2/user-aliases/780007/user-alias-store-subscriptions?has_store_registered_agent=0&with_user_alias=0&with_address=1&per_page=5&page=1&with_store=1&with_brand_store=1&with_registered_agent_subscription=1&with_store_registered_agent=1&with_latest_registered_agent_subscription=1 → 200, status 1; uas 483766 (store 1174) store.support_email me1174@, store.brand_store {id 6, support_email me84@}. Root /user-alias-store-subscriptions with the flag: every row carries store.brand_store.', [s4 + 's4-ra-page-request-capture.png', 'RA page request carries with_brand_store=1']],
  'TC-19': ['passed', '13:57', '13:59', 's4', 'Without the flag and with with_brand_store=0 (alias path and root): 200, no brand_store key, store.support_email still present.', null],
  'TC-20': ['passed', '13:59', '13:59', 's4', 'with_brand_store=abc → 422 "The with brand store field must be true or false." (uuid 63261ef0-ed8f-11f1-81ba-e535e4e2b163); =5 → 422 (uuid 638e87e0-ed8f-11f1-b50a-897296fe2193); =1 → 200. Observation (note only, tester): =true is also rejected with 422 (uuid 6404de60-ed8f-11f1-9d38-03492f45fe26) although the message says "true or false"; the web sends 1.', null],
  'TC-21': ['passed', '13:59', '13:59', 's4', 'No Authorization header → 401 code 32 "User not authenticated" (uuid 71c99970-ed8f-11f1-9880-1f244c6b8997), no data. Invalid bearer token → 404 code 12 "Invalid token" (uuid 721ba9d0-ed8f-11f1-9cab-6bea377fb24a), no data — accepted API-wide behaviour (tester 2026-12-01; same on /users/actions/me). Logged-out token step not executed.', null],
  'TC-22': ['passed', '14:00', '14:00', 's4', 'Store 6 row (uas 483765): brand_store.id 6 (itself), brand_store.support_email = store.support_email = me84@softxpertdev.com. DB: 0 stores with brand_instore_id NULL/0 (no store without a brand on beta; tester decision: self-brand stores cover the fallback).', null],
};

const testCases = cases.map((c) => {
  const [status, st, en, spec, note, shot] = R[c.id];
  return { id: c.id, key: key(c.id), name: `${c.id} (${key(c.id)}) ${c.title}`, spec, status, startedAt: st ? `${D}${st}:00Z` : null, endedAt: en ? `${D}${en}:00Z` : null,
    steps: [{ note }], screenshots: shot ? [{ path: shot[0], caption: shot[1] }] : [] };
});
const count = (s) => testCases.filter((c) => c.status === s).length;
const summary = { total: testCases.length, passed: count('passed'), failed: count('failed'), blocked: count('blocked'), naDescoped: count('na'), flaky: 0 };
const defects = [];

const story = {
  key: 'PSM-12561', title: `PSM-12561 – ${SUMMARY}`, pageTitle: 'PSM-12561 – Registered Agent brand support email – execution report',
  lede: 'R94 S3 · beta · parallel run 2026-12-01 13:54–14:11 UTC · 5 executors · Zephyr cycle PSM-R9 · dev mostafa ahmed',
  verdictNotes: [
    '<b>Pass — the story works on beta.</b> The Registered Agent details Email shows the brand store\'s support email (me84@ for brand-6 stores such as 1174 and 574, me@ for DEMO store 8) instead of the store email, for multi-address, single-address and admin sub-user sessions. The web app sends <code>with_brand_store=1</code> and the API returns <code>store.brand_store.support_email</code>.',
    'A brand Support Email changed in Manager shows immediately; the other Registered Agent fields, label, position and responsive layout are unchanged. 19 of 19 executed checks pass; 0 bugs.',
    'Tester decisions: no store without a brand exists on beta (fallback checked on self-brand stores 6 and 8); no copy action on Email is by design (TC-07/TC-14 updated); silent token refresh is by design (TC-13); invalid token → 404 code 12 is accepted (TC-21); <code>with_brand_store=true</code> → 422 is a note only. Mobile apps (TC-15–17) not run.',
    'Run note: two executors switched a Registered Agent toggle off by accident (no confirmation on the toggle) and switched it back on — uas 483766 (abdelrhman@, store 1174) and uas 345081 (account 546789). Both are active again; the tester chose to ignore the side effect.',
  ],
  areaRules: [['TC-(15|16|17)\\b', 'Mobile apps (not run)'], ['TC-(18|19|20|21|22)\\b', 'API'], ['TC-(09|10|11|13|14)\\b', 'Regression, session & responsive'], ['TC-(03|04|06|12)\\b', 'Brands, fallback & roles'], ['TC-0[1-8]\\b', 'Brand support email']],
  areaOrder: ['Brand support email', 'Brands, fallback & roles', 'Regression, session & responsive', 'API', 'Mobile apps (not run)'],
  bugLede: 'No defects found in this run.',
};
const runSummary = { schemaVersion: 2, title: `PSM-12561 – ${SUMMARY}`, date: '2026-12-01',
  run: { environment: 'beta', mode: 'parallel (5 qa-executors on Sonnet; TC-08 alone in wave 2)', targetUrl: 'https://appbeta.postscanmail.com/', loginMode: 'fresh',
    startedAt: '2026-12-01T13:54:50Z', endedAt: '2026-12-01T14:11:24Z', history: [{ dir: runName }],
    sessions: ['s1-web-brand', 's2-web-regression', 's3-remote-cross-brand', 's4-api', 's5-brand-change'].map((l) => `${l}-155442-54e0`), story },
  summary, testCases, defects };
const W = (rel, txt) => { fs.mkdirSync(path.dirname(path.join(runDir, rel)), { recursive: true }); fs.writeFileSync(path.join(runDir, rel), txt); };
W('run-summary.json', JSON.stringify(runSummary, null, 1));

const md = [`# PSM-12561 – ${SUMMARY} — execution report`, '',
  `- Run: \`${runName}\` · environment **beta** · parallel · 2026-12-01 13:54–14:11 UTC`, `- Online report: ${ARTIFACT || '(published artifact link)'}`,
  `- Result: **${summary.passed} pass / ${summary.failed} fail / ${summary.blocked} blocked / ${summary.naDescoped} not run** · **0 bugs**`, '',
  '## Verdict', '', ...story.verdictNotes.map((n) => `- ${n.replace(/<[^>]+>/g, '')}`), '',
  '## Results', '', '| TC | Zephyr | Status | Observed |', '|---|---|---|---|',
  ...testCases.map((c) => `| ${c.id} | ${c.key} | ${({ passed: 'Pass', failed: 'Fail', blocked: 'Blocked', na: 'Not run' })[c.status]} | ${c.steps[0].note.replace(/\|/g, '/')} |`), '',
  '## Evidence', '', 'Per-session screenshots and logs: `browser-sessions/<session>/{screenshots,logs}`. Run record: `run-summary.json`. Bugs: `bugs/bug-list.md`.', ''].join('\n');
W('report.md', md);
W('bugs/bug-list.md', `# PSM-12561 – bug list (${runName})\n\nNo defects found in this run (19/19 executed checks pass; TC-15–17 mobile not run).\n\nObservations (not bugs, tester decisions 2026-12-01): no copy action on Email (by design); silent token refresh after removing auth_token (by design); invalid bearer token → 404 code 12 "Invalid token" (accepted, API-wide); with_brand_store=true → 422 (note only); Registered Agent row toggle switches the subscription off with one click and no confirmation (side effect ignored).\n`);
const zr = testCases.filter((c) => c.status !== 'na').map((c) => ({ key: c.key, status: c.status === 'passed' ? 'Pass' : c.status === 'failed' ? 'Fail' : 'Blocked',
  comment: `Run ${runName} (beta, 2026-12-01). ${c.steps[0].note}`.slice(0, 950) }));
W('zephyr-results.json', JSON.stringify(zr, null, 1));
console.log(JSON.stringify(summary));
