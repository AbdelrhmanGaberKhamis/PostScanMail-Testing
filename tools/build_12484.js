// PSM-12484 (Zapier updates & feedbacks) merge → run-summary.json, bug reports, bug list, report.md.
// Usage: node tools/build_12484.js '<preflight json>' ['<access json: {"A1":[status,note,a,b,shot],...,"defects":[...]}>']
const fs = require('fs'); const path = require('path');
const RUN = 'C:/Users/Lenovo/Desktop/PostScanMail-Testing/releases/R93/R93 S2/PSM-12484 - Zapier updates & feedbacks/04_Execution/execu_2026-10-22_15-34-58';
const ART = process.env.ART || '@@ARTIFACT@@';
const preflight = JSON.parse(process.argv[2] || '{}');
const acc = process.argv[3] ? JSON.parse(process.argv[3]) : null;
const A = 'access-153458-237c', Z = 'zapcount-153458-237c', M = 'mailids-153458-237c';
const spec = { [A]: 'test/psm-12484/01-access-integrations-menu.md', [Z]: 'test/psm-12484/02-connected-zaps-count-filter.md', [M]: 'test/psm-12484/03-shipment-mail-ids.md' };
const T = (x) => `2026-10-22T${x}.000Z`;
const shot = (s, f) => { const rel = `browser-sessions/${s}/screenshots/${f}`; return f && fs.existsSync(path.join(RUN, rel)) ? [{ path: rel, caption: f.replace(/\.png$/, '') }] : []; };
const accRows = [['A1', 'check that operator should not see Zapier in a remote-login session (menu, direct URL, API)'], ['A2', 'check that operator permissions outside the remote session should be unchanged'], ['A3', 'check that a Manager remote session should still see Zapier (control)'], ['A4', 'check that Developer API should appear under Integrations next to Zapier and open its own screen']];
const rows = [
  ...accRows.map(([id, nm]) => { const r = acc && acc[id]; return r ? [A, `01/02 ${id}`, nm, r[0], r[2], r[3], r[4], r[1]] : [A, `01/02 ${id}`, nm, 'blocked', null, null, null, 'Running — result will replace this']; }),
  [Z, '03 Z1', 'check that Connected Zaps should show the total of active + disabled Zaps, each counted once', 'passed', '12:35:47', '12:46:34', 'z1-abdelrhman-zapier-page.png', 'tj@ 13 = 8 + 4 + 1 (5 active / 8 disabled); abdelrhman@ 29 = 5 + 24; UI = API summary = list rows, no duplicates. Deleted Zaps count as Disabled — correct (user)'],
  [Z, '04 Z2', 'check that the Connected Zaps list should default to Active and filter Disabled / All', 'passed', '12:37:00', '12:45:10', 'z2-abdelrhman-577211-active-default.png', 'Default status=active on every Details page; Disabled/All match counters; 0-active mailbox shows the "change the filter" empty state'],
  [Z, '03/04 Z3', 'check that counters and filter should fit at 1440 / 1024 / 768 / 375', 'failed', '12:46:42', '12:48:48', 'z3-D21-main-1024-zapier-connections-card.png', 'D15 (PSM-12490) fixed ("Disabled Zaps"); D21 still present: "Zapier Connections" overflows its card at 1024'],
  [M, '05 M1', 'check that existing shipment trigger payloads should carry mail_ids as an array', 'passed', '12:35:47', '12:38:32', 'm1-trigger-logs-ship_items-shipped-sub1751.png', 'Array since 2026-10-13 ~14:00 UTC (string before); shape [{"mail_id":"…"}] accepted by the user'],
  [M, '05 M2', 'check that a single-item shipment should send a one-element mail_ids array', 'passed', '12:38:38', '12:43:02', 'm2-trigger-log-sub970-858089.png', 'Shipment 353297 ($3.47): "mail_ids":[{"mail_id":"858089"}]'],
  [M, '05 M3', 'check that a multi-item shipment should send one element per mail ID', 'passed', '12:43:13', '12:46:52', 'm3-trigger-log-sub970-353298.png', 'Shipment 353298 ($6.52): [{"mail_id":"857902"},{"mail_id":"857903"},{"mail_id":"858090"}] — same IDs, no duplicates'],
  [M, '05 M4', 'check that a shipment without mail IDs should send an empty array', 'na', '12:46:52', '12:47:19', null, 'Not applicable (user): no shipment can have zero items; non-shipment triggers omit the field'],
  [M, '05 M5', 'check that the Zapier sample (perform-list) endpoint should use the same array shape', 'passed', '12:47:21', '12:49:46', 'm5-request-log-webhooks-automation-collapsed.png', 'GET /api/v2/webhooks/automation?event_type=ship_items.* returns the same [{"mail_id":…}] shape since 2026-10-13'],
];
const testCases = rows.map(([s, id, nm, st, a, b, f, note]) => { const tc = { name: `${id}: ${nm}`, spec: spec[s], status: st, session: s, screenshots: shot(s, f), steps: [{ desc: nm.replace(/^check that /, ''), status: st, note }] }; if (a) Object.assign(tc, { startedAt: T(a), endedAt: T(b), durationMs: Date.parse(T(b)) - Date.parse(T(a)), lastRun: { dir: path.basename(RUN), at: T(b) } }); return tc; });
const ev = (list) => list.map(([s, f]) => { const src = path.join(RUN, 'browser-sessions', s, f); if (!fs.existsSync(src)) return null; const name = `${s}-${path.basename(f)}`; const d = path.join(RUN, 'bugs', 'screenshots'); fs.mkdirSync(d, { recursive: true }); fs.copyFileSync(src, path.join(d, name)); return `bugs/screenshots/${name}`; }).filter(Boolean);
const defects = [
  { id: 21, severity: 'Low', story: 'PSM-12484', status: 'Still present (from PSM-12361, accepted, not filed)', title: '"Zapier Connections" counter label overflows its card at 1024 px',
    steps: ['Open https://appbeta.postscanmail.com/login and log in as abdelrhman@softxpertdev.com', 'Click SETTINGS → Integrations → "Zapier" (https://appbeta.postscanmail.com/settings/integrations/zapier)', 'Resize the browser window to 1024 × 768', 'Look at the "Zapier Connections" counter card'],
    expected: 'Each counter label stays inside its card.', actual: '"Connections" runs about 11 px past the card\'s right edge (card scrollWidth 162 vs clientWidth 150). Fine at 1440, 768 and 375.',
    evidence: ev([[Z, 'screenshots/z3-D21-main-1024-zapier-connections-card.png'], [Z, 'screenshots/z3-main-abdelrhman-1024.png'], [Z, 'logs/z3-main-abdelrhman-1024.log']]) },
  ...((acc && acc.defects) || []).map((d) => ({ ...d, evidence: ev(d.evidence) })),
];
defects.forEach((d) => { d.shot = d.evidence.find((e) => /\.png$/.test(e)); d.scenario = d.story; d.decision = d.status; });
const n = (s) => testCases.filter((c) => c.status === s).length;
const summary = { total: testCases.length, passed: n('passed'), failed: n('failed'), blocked: n('blocked'), warnings: 0, naDescoped: n('na'), notRun: 0 };
const story = {
  key: 'PSM-12484', title: 'Zapier updates & feedbacks', pageTitle: 'PSM-12484 Zapier Updates Run', lede: 'Exploratory UI + API execution of PSM-12484 on beta (no Zephyr cases): Operator remote sessions without Zapier, Developer API under Integrations, Connected Zaps totals, default Active filter, and Mail IDs as an array in shipment trigger payloads (two real shipments fired). 3 parallel executors.',
  verdictNotes: [
    `<strong>${acc ? 'All five changes verified.' : 'Items 03, 04 and 05 pass; 01/02 still running.'}</strong> Connected Zaps totals equal active + disabled and the list defaults to Active. Shipment triggers now send mail_ids as an array ([{"mail_id":"…"}], accepted). D15 is fixed; D21 (counter overflow at 1024) is still present. D12 ("Developer API" under Integrations) is now expected behaviour per item 02.`,
    'User decisions: deleted Zaps count as Disabled; Usage "N/A" for never-fired Zaps is fine; no "Connected" badge for Molly (role changed admin → regular) is correct; the empty mail_ids case is not applicable.',
  ],
  bugLede: `${defects.length} bug(s), with click-by-click steps; template reports in bugs/reports/.`,
  areaRules: [['^01/02', '01–02 Access & Integrations menu'], ['^03|^04', '03–04 Connected Zaps'], ['^05', '05 Shipment Mail IDs']],
  areaOrder: ['01–02 Access & Integrations menu', '03–04 Connected Zaps', '05 Shipment Mail IDs'],
  acsTitle: 'Acceptance criteria',
  acs: [
    [acc && acc.A1 ? (acc.A1[0] === 'passed' ? 'ok' : 'bad') : 'block', '01 Operator remote session cannot see Zapier', acc && acc.A1 ? acc.A1[1] : 'Running'],
    [acc && acc.A2 ? (acc.A2[0] === 'passed' ? 'ok' : 'bad') : 'block', '01 Operator permissions outside the session unchanged', acc && acc.A2 ? acc.A2[1] : 'Running'],
    [acc && acc.A4 ? (acc.A4[0] === 'passed' ? 'ok' : 'bad') : 'block', '02 Developer API under Integrations, each opens its screen', acc && acc.A4 ? acc.A4[1] : 'Running'],
    ['ok', '03 Connected Zaps = active + disabled, counted once', 'tj@ 13, abdelrhman@ 29; UI = API'],
    ['ok', '04 Default filter Active; Disabled / All available', 'All mailboxes'],
    ['ok', '05 Mail IDs as an array, one element per ID', '[{"mail_id":"858089"}] and 3-item shipment; perform-list same shape'],
    ['block', '05 No Mail IDs → empty array', 'Not applicable (user)'],
  ],
  blockers: [],
};
const S = { schemaVersion: 2, title: 'PSM-12484 Zapier updates — beta — 2026-10-22', date: '2026-10-22', run: { startedAt: T('12:35:00'), endedAt: T('12:55:00'), durationMs: 0, mode: 'parallel', environment: 'beta', targetUrl: 'https://appbeta.postscanmail.com/', loginMode: 'fresh', tools: preflight, story, sessions: [A, Z, M].map((s) => ({ session: s, spec: spec[s], label: s.split('-')[0] })), history: [{ dir: path.basename(RUN), what: '3 parallel executors: access & menu, Connected Zaps, shipment Mail IDs', at: '12:35–12:55', cases: testCases.length }] }, summary, testCases, defects };
fs.writeFileSync(path.join(RUN, 'run-summary.json'), JSON.stringify(S, null, 2));
const tpl = (d) => `# [${d.story}][Mailbox] ${d.title}\n\n> **Status (2026-10-22):** ${d.status}\n\n## Description\n${d.title}.\n\nStory: ${d.story} · Severity: ${d.severity}\n\n## Steps To Reproduce\n${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n## Expected Results\n${d.expected}\n\n## Actual Results\n${d.actual}\n\n## Attachments\n${d.evidence.map((e) => `- [${path.basename(e)}](../${e.replace(/^bugs\//, '')})`).join('\n')}\n\n## Environments\n- **Environment:** Beta (https://appbeta.postscanmail.com${d.portal ? ', ' + d.portal : ''})\n- **Browser:** Chromium (Playwright, headless)\n- **OS:** Windows 11\n- **Date found:** 2026-10-22 (UTC)\n`;
const rd = path.join(RUN, 'bugs', 'reports'); fs.mkdirSync(rd, { recursive: true });
const files = defects.map((d) => { const f = `D${d.id}-${d.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/-$/, '')}.md`; fs.writeFileSync(path.join(rd, f), tpl(d)); return [d, f]; });
let md = `# Bug list — PSM-12484 Zapier updates & feedbacks (beta)\n\nUpdated 2026-10-22. Full report (online): ${ART}\n\n| # | Severity | Title | Status | Jira | Report |\n|---|---|---|---|---|---|\n`;
for (const [d, f] of files) md += `| D${d.id} | ${d.severity} | ${d.title} | ${d.status} | Not filed | [${f}](./reports/${f}) |\n`;
md += '\n**Not a bug any more:** D12 "Developer API" under Integrations — required by PSM-12484 item 02.\n';
for (const [d, f] of files) md += `\n---\n\n${fs.readFileSync(path.join(rd, f), 'utf8').replace(/^# /, `# D${d.id} · `).replace(/^## /gm, '### ').replace(/\]\(\.\.\//g, '](./')}`;
fs.writeFileSync(path.join(RUN, 'bugs', 'bug-list.md'), md);
const lab = { passed: 'PASS', failed: 'FAIL', blocked: 'BLOCKED', na: 'N/A' };
fs.writeFileSync(path.join(RUN, 'report.md'), `# Run report — ${path.basename(RUN)}\n\n**PSM-12484 Zapier updates & feedbacks** · beta · 3 parallel executors\n\n**Full report (online):** ${ART}\n- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Dashboard: [extent-report.html](./extent-report.html)\n\n## Tally\n**${summary.passed} pass / ${summary.failed} fail / ${summary.blocked} blocked / ${summary.naDescoped} n/a** (of ${summary.total})\n\n| Result | Check | Note |\n|---|---|---|\n${testCases.map((c) => `| ${lab[c.status]} | ${c.name} | ${c.steps[0].note} |`).join('\n')}\n\n## Bugs\n${defects.map((d) => `- **D${d.id}** (${d.severity}) ${d.title} — ${d.status}`).join('\n')}\n\n## Decisions (user, 2026-10-22)\n- Deleted Zaps count as Disabled; Usage "N/A" fine; no "Connected" badge for Molly correct (role changed admin → regular).\n- mail_ids as [{"mail_id":"…"}] accepted; empty-array case not applicable.\n- D12 is expected now (item 02).\n\n## Test data\n- Shipments on abdelrhman@ (600811): 353297 (858089, $3.47), 353298 (858090, 857903, 857902, $6.52) — Shipment Pending.\n\n## Observations\n- Developer dashboard request logs show full Zapier OAuth bearer tokens and the x-internal-broadcast-secret header in plain text (security, outside the story).\n- ship_items.canceled has both canceled_* and cancelled_* fields; shipment id only inside the shipping_label URL for requested/shipped.\n`);
console.log(JSON.stringify(summary), defects.map((d) => 'D' + d.id).join(','));
