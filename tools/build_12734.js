// PSM-12734 run builder: run-summary.json, report.md, bugs/bug-list.md + bugs/reports/*.md (run folder),
// the story master list 05_Bugs/bug-list.md, and zephyr-results.json (for tools/zephyr.js results).
// node tools/build_12734.js "<run dir>"   — results live in tools/psm12734_results.js (edit there).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SUMMARY = 'Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations';
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S2', `PSM-12734 - ${SUMMARY}`);
const runDir = path.resolve(process.argv[2]);
const runName = path.basename(runDir);
const raw = JSON.parse(fs.readFileSync(path.join(STORY, '02_Test-Cases', 'PSM-12734_cases.json'), 'utf8'));
const cases = raw.cases || raw;
const KEYX = { 'TC-79': 'PSM-T38890', 'TC-80': 'PSM-T38891' };
const keyOf = (id) => { if (KEYX[id]) return KEYX[id]; const n = Number(id.slice(3)); return `PSM-T${n <= 46 ? 38407 + n : 38408 + n}`; };
const { R, defects, notes, questions, story } = require('./psm12734_results.js');
const T = '2026-11-25T';
for (const c of cases) if (!R[c.id]) R[c.id] = ['na', null, null, 'Not run yet in this cycle (executor still running).', null, null];

const testCases = cases.map((c) => {
  const [status, s, e, note, shot, session] = R[c.id];
  return { id: c.id, key: keyOf(c.id), name: `${c.id} ${c.title}`, spec: c.type, status,
    startedAt: s ? `${T}${s}:00Z` : null, endedAt: e ? `${T}${e}:00Z` : null,
    steps: [{ note }], screenshots: shot ? [{ path: shot[0], caption: shot[1] }] : [], lastUpdated: s ? runName : '—', session: session || '' };
});
const count = (st) => testCases.filter((c) => c.status === st).length;
const summary = { total: testCases.length, passed: count('passed'), failed: count('failed'), blocked: count('blocked'), warning: count('warning'), naDescoped: count('na') + count('warning') };

const W = (rel, s) => { const f = path.join(runDir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const runSummary = { schemaVersion: 2, title: `PSM-12734 – ${SUMMARY}`, date: '2026-11-25 + re-test 2026-11-26',
  run: { environment: 'beta', mode: 'parallel (9 + 2 qa-executors, Sonnet)', targetUrl: 'https://appbeta.postscanmail.com/', history: [{ dir: 'execu_2026-11-25_14-35-56' }, { dir: runName }], story },
  summary, testCases, defects };
W('run-summary.json', JSON.stringify(runSummary, null, 1));

const bugMd = (d) => `## D${d.id} — ${d.title}

**Title:** ${d.title}

**Description:** ${d.description}

**Steps To Reproduce:**
${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

**Expected Results:** ${d.expected}

**Actual Results:** ${d.actual}

**Attachments:** ${d.shots.map((x) => `\`${x}\``).join(', ') || 'see Technical Details'}

**Environments:** ${d.environment}

**Reproducibility:** ${d.reproducibility}
**Severity:** ${d.severity} · **Priority:** ${d.priority}
**Related Test Case(s) / Requirement(s):** ${d.tcs}
**Technical Details:** ${d.tech}
**Suggested assignee / Caused By:** ${d.assignee}
**Status:** ${d.status}
`;
const list = `# PSM-12734 – bug list (updated ${runName})

| ID | Severity | Status | Jira | Title |
|---|---|---|---|---|
${defects.map((d) => `| D${d.id} | ${d.severity} | ${d.status} | ${d.jira || 'not filed'} | ${d.title} |`).join('\n')}

## Questions for the tester / PO
${questions.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

## Notes
${notes.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}

---

${defects.map(bugMd).join('\n---\n\n')}`;
W('bugs/bug-list.md', list);
for (const d of defects) W(`bugs/reports/D${d.id}.md`, bugMd(d));
fs.mkdirSync(path.join(STORY, '05_Bugs'), { recursive: true });
fs.writeFileSync(path.join(STORY, '05_Bugs', 'bug-list.md'), list.replace(/`browser-sessions\//g, `\`04_Execution/${runName}/browser-sessions/`));

const LBL = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', warning: 'Question', na: 'Not run' };
W('report.md', `# PSM-12734 execution – ${runName}

Online report: ${process.env.ARTIFACT_URL || '(published after this build)'}
Zephyr story cycle: PSM-R6 · Environment: beta · Mode: parallel

**Totals:** ${summary.total} cases · ${summary.passed} Pass · ${summary.failed} Fail · ${summary.blocked} Blocked · ${summary.warning} Question · ${count('na')} Not run · bugs ${defects.map((d) => 'D' + d.id).join(', ')} + known issue K1

| TC | Zephyr | Status | Session | Evidence / note |
|---|---|---|---|---|
${testCases.map((c) => `| ${c.id} | ${c.key} | ${LBL[c.status]} | ${c.session} | ${c.steps[0].note.replace(/\|/g, '/').replace(/\n/g, ' ')} |`).join('\n')}

Bug list: bugs/bug-list.md
`);
const zr = testCases.filter((c) => ['passed', 'failed', 'blocked'].includes(c.status)).map((c) => ({ key: c.key, status: LBL[c.status], comment: c.steps[0].note.slice(0, 1900) }));
W('zephyr-results.json', JSON.stringify(zr, null, 1));
console.log(JSON.stringify(summary), '| zephyr results:', zr.length);
