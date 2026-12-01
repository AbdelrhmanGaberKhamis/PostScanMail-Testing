// PSM-12773 run builder: writes run-summary.json, report.md, bugs/bug-list.md (+ bugs/reports/D76.md) in the run folder,
// the story master list 05_Bugs/bug-list.md, and zephyr-results.json (for tools/zephyr.js results).
// node tools/build_12773.js "<run dir>"   (ARTIFACT_URL env = online report link)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S3', 'PSM-12773 - Operator — Sequential Mailbox Number Display');
const runDir = path.resolve(process.argv[2]);
const runName = path.basename(runDir);
const cases = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12773_cases.json'), 'utf8'));
const rtm = JSON.parse(fs.readFileSync(path.join(STORY, '03_RTM', 'PSM-12773_rtm.json'), 'utf8'));
const keyOf = Object.fromEntries(rtm.test_cases.map((t) => [t.id, t.key]));
const SUMMARY = 'Operator — Sequential Mailbox Number Display';
const ARTIFACT = process.env.ARTIFACT_URL || '';
const T = '2026-12-01T';
const B = 'browser-sessions/';
const S6 = B + 's6-range-matrix-172517-bfcf/screenshots/', S11 = B + 's1146-hide-random-api-172517-bfcf/screenshots/',
  RO = B + 'ro-ui-auth-responsive-172517-bfcf/screenshots/', S9 = B + 's920-signup-chain-172517-bfcf/screenshots/';
const P = 'passed', F = 'failed', Q = 'warning';

// id: [status, start, end, note, [shot, caption]]
const R = {
  'TC-01': [P, '15:31', '15:33', 'Store 6, range 20–25 saved → "1950 W Corporate Way Anaheim 2 PMB 21" (20 held); API next-mailbox-number = 21; reload → still 21.', [S6 + 'TC-01.png', 'Range 20–25 → PMB 21']],
  'TC-02': [P, '15:33', '15:35', 'Range 1–10 → PMB 8 (1–7 held); range 18–22 → PMB 18. UI = API each time.', [S6 + 'TC-02b.png', 'Range 18–22 → PMB 18']],
  'TC-03': [P, '15:35', '15:36', 'Range 8–19 (none assigned) → PMB 8, the first number of the range; API 8.', [S6 + 'TC-03.png', 'Range 8–19 → PMB 8']],
  'TC-04': [P, '15:36', '15:38', 'Ranges entered 33–38 then 8–15 → PMB 8 (lowest From). Saved ascending in DB (8–15, 33–38); the page keeps the typed order until reload.', [S6 + 'TC-04.png', 'Two ranges → PMB 8']],
  'TC-05': [P, '15:38', '15:39', 'Ranges 1–7 (full) + 21–28 → PMB 21 (not 8, which is outside the ranges); API 21.', [S6 + 'TC-05.png', 'Lower range full → PMB 21']],
  'TC-06': [P, '15:50', '15:51', 'Store 6: the executor could not find 5/29/30 in Manager "Release Mailbox #" (the search lists numbers containing the digits, 182 pages); a full API scan later found 5 (status 6) is releasable, 29/30 (status 4) are not — same as prestage (Q3). Re-run on store 920: 17 (closed 2026-06-26, still held) released through POST /stores/920/actions/released-mailbox-numbers (the Manager action) → 200 ["17"]; Your Address "102 Gold Ave SW PMB 17", API 17 (next was 325 before).', [S9 + 'tc06-ui-after-release-17.png', 'Store 920 after releasing 17 → PMB 17']],
  'TC-07': [P, '15:29', '15:30', 'Baseline range 1–2 (full), 1–7 held → PMB 8 (not 1/2, not 20, not highest + 1 = 747474748). API 8.', [S6 + 'TC-07.png', 'Full range → PMB 8']],
  'TC-08': [P, '15:50', '15:58', 'Store 920, 24 released, ranges 103–999 only (325 free inside): page shows PMB 24 (outside the range) and the next customer (qa.psm12773.x2@) really got 24. Display = assignment (AC-03 OK). The backend uses released numbers before free in-range numbers; prestage (live code without PSM-12773) does the same (released 17 assigned with range 6000–6010 only) → existing behaviour, accepted by the tester (Q2).', [S9 + 'tc08-retry-ui-range103-999-released24.png', 'Range 103–999 + released 24 → PMB 24']],
  'TC-09': [P, '15:43', '15:48', 'Store 920 next = 320; Manager Add Customer with Mailbox Number 320 (qa.psm12773.m1@) → sub 467308 = 320; next → 325 (321–324 held), page shows PMB 325. Manual number skipped.', [S9 + 'tc09-2-ui-after-manual.png', 'After manual 320 → PMB 325']],
  'TC-10': [P, '15:30', '15:31', '5 reloads + navigate away and back → PMB 8 every time (before the change the number was random 1/2).', [S6 + 'TC-10.png', 'Stable PMB 8']],
  'TC-11': [P, '15:31', '15:35', 'Store 1146 (Hide unchecked): PMB 132, Ste 132, Unit 132, # 132 after each Save; API alias ids 1/5/4/2. Note: choosing Suite/Unit also ticks them in Customer Address Format Options.', [S11 + 'TC-11-Suite.png', 'Suite → "Ste 132"']],
  'TC-12': [P, '15:28', '15:29', 'Anaheim admin → PMB 8 from /stores/6/next-mailbox-number; Albuquerque admin → PMB 285 from /stores/920/…; store-6 token on /stores/920/next-mailbox-number → 403 code 15 (uuid e5115d70-ed9b-11f1-8b25-b35d5356ae61).', [RO + 'TC-12-albuquerque.png', 'Albuquerque admin sees store 920 number']],
  'TC-13': [P, '15:33', '15:35', 'Store 920 page showed PMB 285; Manager Add Customer qa.psm12773.a1@ (no card) → subscription 467305 mailbox 285. (Signup page could not be used: Account step "Service is unavailable, please contact support." — POST /stores/920/crm/leads 503, not this story.)', [S9 + 'tc13-1-ui-before-a1.png', 'Displayed 285 → assigned 285']],
  'TC-14': [P, '15:35', '15:37', 'After 285: page PMB 291 (286–290 held by active subs); qa.psm12773.a2@ got 291; next 295 (292–294 held).', [S9 + 'tc14-2-ui-after-a2.png', 'After 291 assigned → PMB 295']],
  'TC-15': [P, '15:52', '15:56', 'Range 100–200 saved (PMB 100); subs 467294/467295/467300 keep mailbox 3/4/6 (DB + Customers list identical before/after).', [S6 + 'TC-15-after-customers.png', 'Existing numbers unchanged']],
  'TC-16': [P, '15:38', '15:40', 'Page open with PMB 295; qa.psm12773.c1@ added → got 295; open page still PMB 295 without reload (accepted preview); reload → PMB 320.', [S9 + 'tc16-1-open-reloaded.png', 'After reload → PMB 320']],
  'TC-17': [P, '15:40', '15:44', 'Saved 1–2 → 8, 21–28 → 21, 31–35 → 31, each without reload; next-mailbox-number fires after every Save (200).', [S6 + 'TC-17b.png', 'After Save 21–28 → PMB 21 (no reload)']],
  'TC-18': [P, '15:44', '15:46', 'Typed 21–28 without Save → still PMB 8, no request sent; reload → range 1–2, PMB 8.', [S6 + 'TC-18b.png', 'Unsaved edit → still PMB 8']],
  'TC-19': [P, '15:38', '15:40', 'Store 1146 Random → Sequential: the page calls next-mailbox-number right on the toggle (before Save) and shows # 132; Save → POST 200 → next called again → # 132.', [S11 + 'TC-19-a-toggle.png', 'Toggle to Sequential → # 132']],
  'TC-20': [P, '15:40', '15:41', 'From 300 To 200 → "Invalid mailbox range."; Save sends nothing; number unchanged; reload → ranges unchanged.', [S11 + 'TC-20.png', '"Invalid mailbox range."']],
  'TC-21': [P, '15:41', '15:42', 'Rows 100–109 and 105–120 → "Mailbox range is overlapping."; Save sends nothing; reload → unchanged.', [S11 + 'TC-21.png', '"Mailbox range is overlapping."']],
  'TC-22': [P, '15:28', '15:30', 'Store 1146 (Hide checked on load): no "#" and no number; uncheck → "# 132" immediately; check → both gone, no Save needed.', [S11 + 'TC-22-a-loaded.png', 'Hide checked → no prefix, no number']],
  'TC-23': [P, '15:30', '15:30', '3 uncheck/check cycles → always "# 132" (next available, not random).', [S11 + 'TC-23.png', 'Unchecked → # 132']],
  'TC-24': [P, '15:30', '15:31', 'Saved Hide unchecked → reload shows number, show_mailbox_number=1; saved Hide checked → reload hidden, show_mailbox_number=0.', [S11 + 'TC-24.png', 'Hidden after Save + reload']],
  'TC-25': [P, '15:35', '15:37', 'Random 4 digits → # 3198, reloads 3945 / 8187 / 4711 (4 digits); no next-mailbox-number call while Random.', [S11 + 'TC-25.png', 'Random → 4-digit sample']],
  'TC-26': [P, '15:37', '15:38', 'Random + Hide checked → no prefix/number; uncheck → # 4711.', [S11 + 'TC-26.png', 'Random + Hide']],
  'TC-27': [P, '15:51', '15:53', 'Store 920 set to Random (4 digits) after 17 was released; Manager Add Customer qa.psm12773.rnd@ → mailbox 17 (the released number), not a 4-digit random number. Random display unchanged (UI showed a 4-digit sample PMB 3233). Released-first also applies in Random mode on prestage (live code: Random store got released 20) → existing behaviour, accepted by the tester (Q2).', [S9 + 'tc27-1-ui-random.png', 'Random display (PMB 3233) — customer got 17']],
  'TC-28': [P, '15:30', '15:31', 'Operator role (qa.psm12419.op@) opens Mailbox Settings with the same editable form; PMB value = role-token API value at that moment.', [RO + 'TC-28-operator-role.png', 'Non-admin operator view']],
  'TC-29': [P, '15:31', '15:32', 'No session → login page, no Your Address, no API call; direct API no token → 401 code 32 (uuid bdfc0900-ed9c-11f1-8c8f-6b7729d42a9d); after login PMB 8.', [RO + 'TC-29-nosession.png', 'No session → login page']],
  'TC-30': [P, '15:32', '15:34', 'auth_token = "expired" + reload → login page; re-login works. /operators/actions/me answers 404 "Invalid token" (code 12) instead of 401 — known platform behaviour, accepted on PSM-12561/PSM-12088.', [RO + 'TC-30-expired.png', 'Expired token → login page']],
  'TC-31': [P, '15:42', '15:43', 'GET /stores/1146/next-mailbox-number → 200 {"status":1,"data":{"mailbox_number":132}} (integer; shape OK). 126/128/130 (accounts closed 2026-06..11) skipped while 132 (closed 2026-05-26) offered → backend reuses closed numbers after ~6 months — accepted by the tester (Q1, existing assignment logic).', null],
  'TC-32': [P, '15:43', '15:50', '2000–2010 not free in 1146 (2004 held) → used 4000–4010: Save → API 4000, UI # 4000 (no reload); 4500–4505 + 4000–4010 entered higher first → 4000; restore → 132.', [S11 + 'TC-32.png', 'Ranges 4000–4010 → # 4000']],
  'TC-33': [P, '15:50', '15:52', '5 reads → 132 each; released_mailbox_numbers (0 rows, 0 reserved), ranges and subscription count (1390) unchanged.', null],
  'TC-34': [P, '15:28', '15:29', 'No token → 401 code 32 (uuid e6f2a7c0-ed9b-11f1-94ec-7b14c331dfb0); POST /stores/6 without token → 401, ranges unchanged. Notes: "Bearer invalid" → 404 code 12 (accepted platform behaviour); GET /stores/6?with_extra_details=1 without token → 422 "Parameter not allowed" (public store route, no extra details exposed).', null],
  'TC-35': [P, '15:29', '15:29', 'Store-6 token → /stores/920 and /stores/1146 next-mailbox-number 403 code 15; GET /stores/920?with_extra_details=1 403; POST /stores/920 403; store 920 ranges unchanged. Customer token → 403; POST/PUT/DELETE on next-mailbox-number → 405; id "abc" → 404; 3 calls 203–264 ms.', null],
  'TC-36': [F, '15:34', '15:35', '768×1024: scrollWidth 776 > innerWidth 768 (8 px horizontal scroll) from the page wrappers; Your Address itself fully visible. Defect D76 (Low; may predate the story).', [RO + 'TC-36-tablet768.png', 'Tablet 768 px — 8 px overflow']],
  'TC-37': [P, '15:35', '15:37', '375×812: radios, From/To, Hide and Save reachable; Your Address readable; Hide toggles prefix + number. Same page overflow (scrollWidth 551) — counted under D76.', [RO + 'TC-37-mobile-shown.png', 'Mobile 375 px']],
  'TC-38': [P, '15:46', '15:48', 'Store 6 range 29–35 → PMB 29 (API 29). 29/30 = subscriptions deactivated 2020/2021 (status 4), never released. Closed long ago → reused after ~6 months; tester accepted the 6-month reuse (Q1), so PMB 29 is correct.', [S6 + 'TC-38.png', 'Range 29–35 → PMB 29']],
};

const testCases = cases.map((c) => {
  const [status, s, e, note, shot] = R[c.id];
  return { id: c.id, key: keyOf[c.id], name: `${c.id} ${c.title}`, spec: c.type, status,
    startedAt: `${T}${s}:00Z`, endedAt: `${T}${e}:00Z`, steps: [{ note }], screenshots: shot ? [{ path: shot[0], caption: shot[1] }] : [], lastUpdated: runName };
});
const count = (st) => testCases.filter((c) => c.status === st).length;
const summary = { total: testCases.length, passed: count(P), failed: count(F), blocked: count('blocked'), warning: count(Q), naDescoped: 0 };

const defects = [{
  id: 76, severity: 'Low', priority: 'Low', story: 'PSM-12773', status: 'Draft — not filed',
  title: 'Operator Mailbox Settings page scrolls horizontally on tablet (768 px) and mobile (375 px) widths',
  description: 'On Operator → Settings → Mailbox Settings the page is wider than the viewport at tablet and mobile widths, so it scrolls sideways. The Your Address block itself stays visible. The Operator home page has no overflow at the same widths, so the cause is this page\'s layout wrappers (.page-container.with-side-menu / .row / .col). It may predate PSM-12773.',
  steps: ['Open https://operatorbeta.postscanmail.com/ in Chrome and log in as anaheim-admin@softxpertdev.com.',
    'Open DevTools → Toggle device toolbar → set the size to 768 × 1024.',
    'Click Settings in the top menu, then Mailbox Settings in the left menu (https://operatorbeta.postscanmail.com/settings/mailbox-settings).',
    'Scroll the page sideways, or run document.documentElement.scrollWidth and innerWidth in the Console.',
    'Change the size to 375 × 812 and repeat step 4.'],
  expected: 'The page fits the viewport width (scrollWidth ≤ innerWidth) with no horizontal scrolling, like the Operator home page.',
  actual: '768 px: scrollWidth 776 vs innerWidth 768 (8 px sideways scroll). 375 px: scrollWidth 551 vs 375 (176 px). Content is not clipped.',
  shot: RO + 'TC-36-tablet768.png', evidence: [RO + 'TC-36-tablet768.png', RO + 'TC-37-mobile-shown.png'],
  related: 'TC-36 (PSM-T38972), TC-37 (PSM-T38973) — REQ-03', reproducibility: 'Always (2/2 widths)',
  env: 'Beta — Operator https://operatorbeta.postscanmail.com/ (chunk 0.7ba6203b21063221.js, main.c071721f3f5694fe.js), Chrome (Playwright Chromium) 768×1024 and 375×812, 2026-12-01 15:34 UTC',
  tech: 'No failing request (layout only). Overflowing elements: .page-container.with-side-menu, .row, .col (right edge 776 px at 768).',
}];

const questions = [
  ['Q1 — Closed numbers reused after ~6 months (TC-31, TC-38)', 'Resolved 2026-12-01: tester accepts the ~6-month reuse (existing assignment logic); the agreed rule is updated.'],
  ['Q2 — Released numbers first, even outside the range and in Random mode (TC-08, TC-27)', 'Resolved: same on prestage (live code without PSM-12773) — store 920 with only range 6000–6010 assigned released 17; in Random mode assigned released 20 → existing behaviour, OK.'],
  ['Q3 — Manager release list (TC-06)', 'Resolved: beta and prestage both offer status 0 and 6 (deactivated) numbers, not status 4 (closed) → existing behaviour, OK. Beta #5 (status 6) is releasable; 29/30 (status 4) are not.'],
];
const notes = [
  ['Signup blocked on beta', 'The customer signup page stops at the Account step with "Service is unavailable, please contact support." (POST /stores/920/crm/leads 503). Customers for TC-13/14/16/09/27 were created with Manager → Add Customer (no card): qa.psm12773.a1@ (285), a2@ (291), c1@ (295), m1@ (320 manual), rnd@ (17), x1@ (325), x2@ (24) in store 920.'],
  ['Data changes left on beta', 'Store 920: numbers 17 and 24 released (released_mailbox_numbers rows 1342/1343) and re-assigned to rnd@/x2@; 7 QA customers added. Store settings of 6, 920 and 1146 restored and verified (6: 1–2, PMB, shown, next 8; 920: 10–99 + 103–999, PMB, shown, next 335; 1146: 100–109 + 111–1000, #, hidden, next 132).'],
  ['Prestage comparison (2026-12-01 18:36–18:40 UTC)', 'Prestage store 920 (Manager admin): released 17 and 20, saved range 6000–6010, then Random 4; Manager Add Customer qa.psm12773.pre1@ → 17, qa.psm12773.pre2@ → 20; store restored to Sequential 7–9 (verified 200). Log: browser-sessions/prestage-baseline/logs/prestage-q2.log.'],
  ['Known platform behaviour', 'Invalid/expired token → 404 code 12 "Invalid token" instead of 401 (accepted earlier on PSM-12088/PSM-12561). GET /stores/{id} without a token returns the public store profile (200) and rejects with_extra_details with 422 — public signup route, not this story.'],
  ['Customer Address Format Options', 'Selecting Suite/Unit as Default Address Type also ticks them under Customer Address Format Options (existing behaviour; the executor unticked them on restore).'],
];

const W = (rel, s) => { const f = path.join(runDir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const story = {
  key: 'PSM-12773', title: SUMMARY, pageTitle: 'PSM-12773 execution report',
  lede: 'Beta execution of the 38 PSM-12773 cases (Zephyr cycle PSM-R11): 4 parallel executors on three stores (6 Anaheim, 1146 Atlanta, read-only + API) plus an orchestrator chain on store 920 (Albuquerque) for the cases that create customers or release numbers.',
  verdictNotes: [
    'Your Address now shows the real next mailbox number from GET /stores/{id}/next-mailbox-number instead of a random one; it is stable on reload, revalidated after Save (not while typing), and equals the number the next customer actually receives (TC-13/14/16).',
    'Hide mailbox number, alias prefixes, Random display, range validation, auth and store isolation all behave as expected.',
    'The three rule differences found (6-month reuse of closed numbers, released numbers first even outside the range / in Random mode, Manager release list) are existing assignment behaviour — confirmed on prestage and accepted by the tester. One Low layout defect remains (D76, draft).',
  ],
  acsTitle: 'Acceptance criteria',
  acs: [['ok', 'AC-01 · next available / first number shown', 'TC-01, 02, 03, 07, 10, 11, 12, 13, 14, 16 — Pass'],
    ['ok', 'AC-02 · Hide mailbox number hides it', 'TC-22, 23, 24 — Pass'],
    ['ok', 'AC-03 · assignment logic unchanged (display = assignment)', 'TC-09, 13, 14, 15, 33 — Pass; TC-08/27 show display = assignment'],
    ['ok', 'AC-04 · Random unchanged', 'TC-25, 26, 27 — Pass'],
    ['ok', 'AC-05 · revalidated on range change', 'TC-17, 19, 20, 21, 32 — Pass'],
    ['ok', 'AC-G01 · selection rule (updated after Q1/Q2)', 'TC-05, 06, 08, 09, 31, 38 — Pass'],
    ['ok', 'AC-G02/G03/G04 · several ranges, after-Save, Hide scope', 'TC-04, 05, 17, 18, 22, 26 — Pass'],
    ['warn', 'REQ-03 · tablet / mobile', 'TC-36 Fail (D76, Low), TC-37 Pass with the same overflow']],
  bugLede: 'One Low layout defect (draft, not filed). The rule questions were resolved as existing behaviour (see Open questions).',
  questions: questions.map(([k, v]) => [k, v]), warningLabel: 'Question',
  areaRules: [['API', 'API'], ['Authorization|Authentication', 'Authentication / Authorization'], ['Responsiveness|Mobile', 'Responsive / Mobile'], ['Functional|UI', 'Functional']],
  areaOrder: ['Functional', 'Authentication / Authorization', 'API', 'Responsive / Mobile'],
};
const runSummary = { schemaVersion: 2, title: `PSM-12773 – ${SUMMARY}`, date: '2026-12-01',
  run: { environment: 'beta', mode: 'parallel (4 qa-executors) + orchestrator store-920 chain', loginMode: 'fresh', targetUrl: 'https://operatorbeta.postscanmail.com/', startedAt: '2026-12-01T15:25:18Z', endedAt: '2026-12-01T16:10:00Z', history: [{ dir: runName }], story },
  summary, testCases, defects, questions: questions.map(([title, detail]) => ({ title, detail })), notes };
W('run-summary.json', JSON.stringify(runSummary, null, 1));

const bugMd = (d) => `## D${d.id} – ${d.title}

| Field | Value |
|---|---|
| Story | PSM-12773 (dev: mostafa ahmed — Development PSM-12775) |
| Jira | ${d.status} |

**Title:** ${d.title}

**Description:** ${d.description}

**Steps To Reproduce:**
${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

**Expected Results:** ${d.expected}

**Actual Results:** ${d.actual}

**Attachments:** ${d.evidence.map((e) => `\`${e}\``).join(', ')}

**Environments:** ${d.env}

**Reproducibility:** ${d.reproducibility} · **Severity:** ${d.severity} · **Priority:** ${d.priority}

**Related Test Case(s) / Requirement(s):** ${d.related}

**Technical Details:** ${d.tech}

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12775 Development on the story) — to be confirmed by the tester.
`;
const list = `# PSM-12773 – bug list (updated ${runName})

| ID | Title | Severity | Jira | Status |
|---|---|---|---|---|
${defects.map((d) => `| D${d.id} | ${d.title} | ${d.severity} | — | ${d.status} |`).join('\n')}

${defects.map(bugMd).join('\n')}
## Questions for the tester (not bugs)
${questions.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

## Notes
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}
`;
W('bugs/bug-list.md', list);
defects.forEach((d) => W(`bugs/reports/D${d.id}.md`, bugMd(d)));
fs.mkdirSync(path.join(STORY, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY, '05_Bugs', 'bug-list.md'), list);

const LBL = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', warning: 'Question' };
const row = (c) => `| ${c.id} | ${c.key} | ${LBL[c.status]} | ${c.steps[0].note.replace(/\|/g, '/')} |`;
W('report.md', `# PSM-12773 execution – ${runName}

- **Story:** [PSM-12773](https://softxpert.atlassian.net/browse/PSM-12773) ${SUMMARY} (In Testing; dev mostafa ahmed)
- **Environment:** beta — Operator https://operatorbeta.postscanmail.com/ (chunk 0.7ba6203b21063221.js), API https://ml-api-beta.maillabs.com/api/v2 (new GET /stores/{id}/next-mailbox-number)
- **Mode:** parallel, 4 qa-executor sessions (s6-range-matrix, s1146-hide-random-api, ro-ui-auth-responsive, ro-api-negative) + orchestrator store-920 chain · login mode fresh
- **Zephyr:** cycle PSM-R11 · **Online report:** ${ARTIFACT || '(not published yet)'}
- **Result:** ${summary.passed} Pass · ${summary.failed} Fail · ${summary.warning} Question · ${summary.blocked} Blocked (of ${summary.total}) · 1 defect (D76, Low)

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
${testCases.map(row).join('\n')}

## Questions
${questions.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

## Notes
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
`);

const zr = testCases.filter((c) => c.status !== Q).map((c) => ({ key: c.key, status: c.status === P ? 'Pass' : c.status === F ? 'Fail' : 'Blocked', comment: (c.status === F ? 'D76 (draft). ' : '') + c.steps[0].note.slice(0, 900) }));
W('zephyr-results.json', JSON.stringify(zr, null, 1));
console.log(JSON.stringify(summary));
