// Builds a PSM Zephyr CSV from qa-test-cycle test case JSON (Phase 2 / Phase 12 schema) and validates the PSM rules.
// Layout: Precondition, Name, Status, Priority, Step, Test Data, Expected Result, Component, Labels (one step per row;
// Precondition/Name/Status/Priority/Component/Labels only on a test case's first row).
// Usage: node tools/build_psm_csv.js <input.json> <output.csv> [--status Draft]
const fs = require('fs');
const path = require('path');

const [input, output] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const flag = (name, def) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : def; };
if (!input || !output) { console.error('usage: node tools/build_psm_csv.js <input.json> <output.csv> [--status Draft]'); process.exit(2); }

// Zephyr PSM only has High / Normal / Low.
const PRIORITY = { critical: 'High', highest: 'High', high: 'High', medium: 'Normal', normal: 'Normal', low: 'Low', lowest: 'Low' };
const STATUSES = ['Draft', 'Approved', 'Deprecated'];

const cases = JSON.parse(fs.readFileSync(input, 'utf8'));
if (!Array.isArray(cases) || !cases.length) { console.error(`${input}: expected a non-empty JSON array of test cases`); process.exit(1); }

const errors = [];
const names = new Set();
cases.forEach((c, n) => {
  const where = `${c.id || `#${n + 1}`}`;
  const title = String(c.title || '').trim();
  const bare = title.replace(/^(\s*\[[^\]]+\])+\s*/, '');
  if (!title) errors.push(`${where}: missing title`);
  else {
    if (!/^check that\b/.test(bare)) errors.push(`${where}: title must start with "check that" (after any [tags]): ${title}`);
    if (!/\bshould\b/.test(bare)) errors.push(`${where}: title must use "should" phrasing: ${title}`);
    if (names.has(title)) errors.push(`${where}: duplicate title: ${title}`);
    names.add(title);
  }
  if (!String(c.preconditions || '').trim()) errors.push(`${where}: missing preconditions`);
  if (!PRIORITY[String(c.priority || '').toLowerCase()]) errors.push(`${where}: invalid priority "${c.priority}" (use Critical/High/Medium/Low or High/Normal/Low)`);
  const status = c.status || flag('status', 'Draft');
  if (!STATUSES.includes(status)) errors.push(`${where}: invalid status "${status}" (${STATUSES.join(', ')})`);
  if (!Array.isArray(c.steps) || !c.steps.length) errors.push(`${where}: needs at least one step`);
  (c.steps || []).forEach((s, i) => {
    if (!String(s.action || '').trim()) errors.push(`${where} step ${i + 1}: empty action`);
    if (!String(s.expected || '').trim()) errors.push(`${where} step ${i + 1}: empty expected result`);
  });
});
if (errors.length) { console.error(`${errors.length} problem(s) — fix the JSON and rerun:\n- ${errors.join('\n- ')}`); process.exit(1); }

const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const lines = [['Precondition', 'Name', 'Status', 'Priority', 'Test Script (Step-by-Step) - Step', 'Test Script (Step-by-Step) - Test Data',
  'Test Script (Step-by-Step) - Expected Result', 'Component', 'Labels'].map(q).join(',')];
for (const c of cases) {
  const head = [c.preconditions.trim(), c.title.trim(), c.status || flag('status', 'Draft'), PRIORITY[c.priority.toLowerCase()]];
  const tail = [c.component || '', Array.isArray(c.labels) ? c.labels.join(', ') : c.labels || ''];
  c.steps.forEach((s, i) => {
    const first = i === 0;
    lines.push([...(first ? head : ['', '', '', '']), `${i + 1}. ${s.action.trim()}`, String(s.data || '').trim() || 'N/A', s.expected.trim(),
      ...(first ? tail : ['', ''])].map(q).join(','));
  });
}
fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
fs.writeFileSync(output, '﻿' + lines.join('\r\n') + '\r\n', 'utf8');

const byType = {};
cases.forEach((c) => { const t = c.type || 'Other'; byType[t] = (byType[t] || 0) + 1; });
console.log(`wrote ${cases.length} test cases (${cases.reduce((n, c) => n + c.steps.length, 0)} steps) to ${output}`);
console.log(`by type: ${Object.entries(byType).map(([t, n]) => `${t} ${n}`).join(', ')}`);
