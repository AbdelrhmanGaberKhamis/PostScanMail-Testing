// R94 S2+S3 regression on Beta → run-summary.json, report.md, bugs/bug-list.md (+ bug reports in the tester template).
// Results live in releases/R94/R94 S3/00_Sprint-Reports/09_Regression/data/results.json (rows, defects, blockers, questions, notes).
// node tools/build_regression_r94s23_beta.js   (env ART = online report URL)
const fs = require('fs'); const path = require('path');
const REG = path.join(__dirname, '..', 'releases', 'R94', 'R94 S3', '00_Sprint-Reports', '09_Regression');
const RUN = path.join(REG, 'Regression - Prestage (R94 S2+S3)', 'execu_2026-12-07_11-58-11');
const ART = process.env.ART || '(online report link)';
const suite = JSON.parse(fs.readFileSync(path.join(REG, 'R94-S2-S3_suite-input.json'), 'utf8'));
const R = JSON.parse(fs.readFileSync(path.join(REG, 'data-prestage', 'results.json'), 'utf8'));
const setOf = (t) => (t.defect_regression ? 'Defect Regression' : t.core ? 'Smoke' : 'High');
const planned = suite.test_cases.filter((t) => t.core || t.defect_regression);
const T = (x) => (x ? `2026-12-02T${x}.000Z` : null);
const rowFor = (t) => R.rows.filter((r) => (r.key === t.key) || (t.defect_regression && r.id === t.key)).pop();
const testCases = planned.map((t) => {
  const r = rowFor(t); const st = r ? r.status : 'na';
  const shotRel = r && r.shot ? `browser-sessions/${r.session}/screenshots/${r.shot}` : null;
  const tc = { name: `${t.key} ${t.title.replace(/^TC-\d+ /, '')}`, spec: `${t.story} · ${setOf(t)}`, status: st, session: r ? r.session : null,
    screenshots: shotRel && fs.existsSync(path.join(RUN, shotRel)) ? [{ path: shotRel, caption: r.shot.replace(/\.png$/, '') }] : [],
    steps: [{ desc: t.title, status: st, note: r ? r.note : 'Not run yet' }] };
  if (r && r.start) Object.assign(tc, { startedAt: T(r.start), endedAt: T(r.end || r.start), durationMs: Math.max(0, Date.parse(T(r.end || r.start)) - Date.parse(T(r.start))), lastRun: { dir: path.basename(RUN), at: T(r.end || r.start) } });
  return tc;
});
// extra rows not in the plan (e.g. R-12707-TC-74 recorded by another executor)
for (const r of R.rows) if (!planned.some((t) => rowFor(t) === r)) testCases.push({ name: `${r.key} ${r.id}`, spec: `${r.story} · extra`, status: r.status, session: r.session, screenshots: [], steps: [{ desc: r.id, status: r.status, note: r.note }] });
const n = (s) => testCases.filter((c) => c.status === s).length;
const summary = { total: testCases.length, passed: n('passed'), failed: n('failed'), blocked: n('blocked'), warnings: n('warning'), naDescoped: 0, notRun: n('na') };
const done = summary.total - summary.notRun;
const defects = (R.defects || []).map((d) => ({ ...d, scenario: d.story, decision: d.status }));
const story = {
  key: 'R94 S2+S3', pageTitle: 'R94 S2 + S3 Regression — Prestage', title: 'R94 S2 + S3 regression on Prestage (Smoke + Defect Regression)',
  lede: `${done} of ${summary.total} selected cases run: ${summary.passed} passed, ${summary.failed} failed, ${summary.blocked} blocked${summary.notRun ? `, ${summary.notRun} still running` : ''}. Scope (prestage release check): Smoke (49) + Defect Regression (17) of the tester's Done stories; the full Smoke + DR + High run is on Beta — S2 PSM-12534, 12552, 12707, 12725, 12734; S3 PSM-12561, 12773, 12791.`,
  verdictNotes: R.verdictNotes || [],
  acsTitle: 'Stories', acs: R.storyStates || [],
  blockers: (R.blockers || []).map((b) => [b.id + ' · ' + b.story, b.cases || '', b.text, b.needed || 'Tester decision']),
  questions: (R.questions || []).map((q) => [q.id, q.text]),
  areaRules: [['PSM-12534', 'PSM-12534 Operator closure'], ['PSM-12552', 'PSM-12552 AI summary notifications'], ['PSM-12707', 'PSM-12707 Closed Accounts report'], ['PSM-12725', 'PSM-12725 Storage fees'], ['PSM-12734', 'PSM-12734 Covered items'], ['PSM-12561', 'PSM-12561 Registered Agent email'], ['PSM-12773', 'PSM-12773 Next mailbox number'], ['PSM-12791', 'PSM-12791 Print label removed'], ['PSM-12698|PSM-12419|Defect', 'Operator defect regression']],
  bugLede: defects.length ? `${defects.length} defect(s) found in this regression. Each has the steps, expected and actual results; none is filed in Jira without the tester's OK.` : 'No defects found so far.',
};
const S = { schemaVersion: 2, title: 'R94 S2 + S3 Regression — Prestage', date: '2026-12-02', summary, testCases, defects,
  run: { environment: 'prestage', mode: 'parallel', targetUrl: 'https://operator-prestage.postscanmail.com/ · https://app-prestage.postscanmail.com/', story, notes: R.notes || [],
    history: [{ dir: path.basename(RUN), at: '2026-12-02', note: 'R94 S2 + S3 regression on Prestage (Smoke + Defect Regression) (17+ executors)' }] } };
fs.writeFileSync(path.join(RUN, 'run-summary.json'), JSON.stringify(S, null, 1));

// bug list + reports in the tester template
fs.mkdirSync(path.join(RUN, 'bugs', 'reports'), { recursive: true });
const tmpl = (d) => [`## D${d.id} — ${d.title}`, '', `**Title:** ${d.title}`, '', `**Description:** ${d.description || d.actual}`, '', '**Steps To Reproduce:**', ...(d.steps || []).map((s, i) => `${i + 1}. ${s}`), '',
  `**Expected Results:** ${d.expected}`, '', `**Actual Results:** ${d.actual}`, '', `**Attachments:** ${(d.evidence || []).join(', ') || '—'}`, '', `**Environments:** Prestage — https://operator-prestage.postscanmail.com/, https://app-prestage.postscanmail.com/, API https://ml-api-prestage.maillabs.com/api/v2`, '',
  `**Reproducibility:** ${d.repro || 'Always'}`, `**Severity:** ${d.severity}`, `**Priority:** ${d.priority || d.severity}`, `**Related Test Case(s) / Requirement(s):** ${d.related || d.story}`, `**Technical Details:** ${d.tech || '—'}`, ''].join('\n');
const list = ['# Bug list — R94 S2 + S3 regression (Beta)', '', `Online report: ${ART}`, '', '| ID | Severity | Story | Title | Jira | Status |', '|---|---|---|---|---|---|',
  ...defects.map((d) => `| D${d.id} | ${d.severity} | ${d.story} | ${d.title} | ${d.jira || 'not filed'} | ${d.status} |`), '', ...defects.map(tmpl)].join('\n');
fs.writeFileSync(path.join(RUN, 'bugs', 'bug-list.md'), list);
for (const d of defects) fs.writeFileSync(path.join(RUN, 'bugs', 'reports', `D${d.id}.md`), tmpl(d));
const byStory = {}; for (const c of testCases) { const k = c.spec.split(' · ')[0]; byStory[k] = byStory[k] || { p: 0, f: 0, b: 0, n: 0 }; byStory[k][{ passed: 'p', failed: 'f', blocked: 'b' }[c.status] || 'n']++; }
fs.writeFileSync(path.join(RUN, 'report.md'), [`# R94 S2 + S3 Regression — Prestage — Summary`, '', `2026-12-02 · environment prestage · parallel executors · online report: ${ART}`, '',
  `**${summary.passed} pass / ${summary.failed} fail / ${summary.blocked} blocked / ${summary.notRun} not run yet** of ${summary.total}`, '', '| Story | Pass | Fail | Blocked | Not run |', '|---|---|---|---|---|',
  ...Object.entries(byStory).map(([k, v]) => `| ${k} | ${v.p} | ${v.f} | ${v.b} | ${v.n} |`), '', '## Blockers', ...(R.blockers || []).map((b) => `- ${b.id} (${b.story}): ${b.text}`), '', '## Notes', ...(R.notes || []).map((x) => `- ${x}`), '', `Bugs: bugs/bug-list.md · run-summary.json`].join('\n'));
console.log(JSON.stringify(summary));
