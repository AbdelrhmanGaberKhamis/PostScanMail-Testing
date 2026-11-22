// Zephyr Scale Cloud bridge: check the connection, pull test cases, push a Zephyr CSV, create test cycles, update results.
// Usage:
//   node tools/zephyr.js check
//   node tools/zephyr.js pull   --story PSM-12352 | --folder "PSM/Integrations"   [--out zephyr/x.csv]
//   node tools/zephyr.js push   --csv zephyr/X_Zephyr.csv --story PSM-12352 [--folder "Stories/PSM-12352 ..."] [--issue-id 123] [--execute]
//   node tools/zephyr.js update --csv zephyr/X_Zephyr.csv (--cases PSM-T1,PSM-T2 | --story PSM-12352) [--execute]   (replaces precondition + steps, matched by name)
//   node tools/zephyr.js rename --case PSM-T1 --name "<new name>" [--execute]   (renames one test case; keeps steps, links, history)
//   node tools/zephyr.js cycle-add --cycle PSM-R1 --cases PSM-T1,PSM-T2 [--execute]   (adds cases to an existing cycle)
//   node tools/zephyr.js cycle  --name "PSM-12352 - beta run" (--story PSM-12352 | --cases PSM-T1,PSM-T2 | --folder "...") [--cycle-folder "..."] [--execute]
//   node tools/zephyr.js results --cycle PSM-R5 --results results.json [--environment beta] [--execute]
// Writes happen only with --execute; without it the command prints the plan and changes nothing.
// results.json: [{ "key": "PSM-T1" | "name": "check that ...", "status": "Pass|Fail|Blocked|Not Executed", "comment": "..." }]
// Secrets come from .env (ZEPHYR_API_TOKEN; JIRA_EMAIL + JIRA_API_TOKEN to resolve story ids) and are never printed.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LOG = path.join(ROOT, 'zephyr', 'zephyr-log.json');

function loadEnv() {
  const p = path.join(ROOT, '.env');
  if (!fs.existsSync(p)) return;
  for (const line of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

function loadConfig() {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config', 'project.json'), 'utf8'));
  const z = cfg.zephyr || {};
  return {
    projectKey: z.projectKey || (cfg.jira && cfg.jira.project) || 'PSM',
    baseUrl: (z.baseUrl || 'https://api.zephyrscale.smartbear.com/v2').replace(/\/$/, ''),
    jiraHost: cfg.jira && cfg.jira.site ? (cfg.jira.site.includes('.') ? cfg.jira.site : `${cfg.jira.site}.atlassian.net`) : null,
  };
}

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { out._.push(argv[i]); continue; }
    const key = argv[i].slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) out[key] = true;
    else { out[key] = next; i++; }
  }
  return out;
}

const fail = (msg) => { console.error(`[zephyr] ERROR: ${msg}`); process.exit(2); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const brief = (data) => (data && (data.message || data.errorMessage || (data.errors && JSON.stringify(data.errors)) || data.raw || JSON.stringify(data)) || '').toString().slice(0, 300);

// ---- HTTP -------------------------------------------------------------------------------------------------------

async function api(cfg, method, p, body) {
  const token = process.env.ZEPHYR_API_TOKEN;
  if (!token) fail('ZEPHYR_API_TOKEN is empty in .env. Create one in Jira: your profile picture -> "Zephyr API keys" (or Zephyr -> API Access Tokens).');
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(cfg.baseUrl + p, {
      method,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 429) { await sleep((Number(res.headers.get('retry-after')) || 2 ** attempt) * 1000); continue; }
    const text = await res.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
    if (!res.ok) { const e = new Error(`${method} ${p} -> ${res.status}: ${brief(data)}`); e.status = res.status; throw e; }
    return data;
  }
  throw new Error(`${method} ${p} -> still rate limited after retries`);
}

async function listAll(cfg, p) {
  const all = [];
  for (let startAt = 0; ; startAt += 100) {
    const page = await api(cfg, 'GET', `${p}${p.includes('?') ? '&' : '?'}maxResults=100&startAt=${startAt}`);
    const values = Array.isArray(page) ? page : page.values || [];
    all.push(...values);
    if (Array.isArray(page) || page.isLast || values.length < 100) return all;
  }
}

async function jiraIssue(cfg, key) {
  const { JIRA_EMAIL: email, JIRA_API_TOKEN: tok } = process.env;
  if (!email || !tok || !cfg.jiraHost) return null;
  const res = await fetch(`https://${cfg.jiraHost}/rest/api/3/issue/${encodeURIComponent(key)}?fields=summary`, {
    headers: { Authorization: `Basic ${Buffer.from(`${email}:${tok}`).toString('base64')}`, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Jira issue ${key} -> ${res.status}`);
  const j = await res.json();
  return { id: Number(j.id), summary: j.fields && j.fields.summary };
}

async function resolveStory(cfg, args) {
  if (!args.story) return null;
  if (args['issue-id']) return { key: args.story, id: Number(args['issue-id']) };
  const issue = await jiraIssue(cfg, args.story);
  if (!issue) return { key: args.story, id: null, why: 'JIRA_EMAIL/JIRA_API_TOKEN not set; pass --issue-id' };
  return { key: args.story, id: issue.id, summary: issue.summary };
}

// ---- text helpers -----------------------------------------------------------------------------------------------

const toHtml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\r?\n/g, '<br>');
const fromHtml = (s) => String(s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>\s*<p>/gi, '\n').replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();

function parseCsv(text) {
  text = text.replace(/^﻿/, '');
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; } else if (c === '"') quoted = false; else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

// Reads the project's Zephyr CSV layout: Precondition, Name, Status, Priority, Step, Test Data, Expected Result
// [, Component, Labels] (the last two are optional; older 7-column files still work).
const COMPONENT_LABEL = 'cmp-';
const splitLabels =(s) => String(s || '').split(/[,;]/).map((l) => l.trim().replace(/\s+/g, '-')).filter(Boolean);

function casesFromCsv(file) {
  const [header, ...rows] = parseCsv(fs.readFileSync(file, 'utf8'));
  const find = (re) => header.findIndex((h) => re.test(h.trim()));
  const col = { pre: find(/^precondition$/i), name: find(/^name$/i), status: find(/^status$/i), prio: find(/^priority$/i),
    step: find(/-\s*step$/i), data: find(/-\s*test data$/i), exp: find(/-\s*expected result$/i) };
  const missing = Object.entries(col).filter(([, i]) => i < 0).map(([k]) => k);
  if (missing.length) fail(`${file}: missing CSV columns (${missing.join(', ')})`);
  col.comp = find(/^component$/i);
  col.labels = find(/^labels$/i);
  const cases = [];
  let cur = null;
  for (const r of rows) {
    const get = (i) => (i < 0 ? '' : (r[i] || '').trim());
    if (get(col.name)) {
      cur = { name: get(col.name), precondition: get(col.pre), status: get(col.status), priority: get(col.prio),
        component: get(col.comp), labels: splitLabels(get(col.labels)), steps: [] };
      cases.push(cur);
    }
    if (!cur) fail(`${file}: the first data row has no Name`);
    if (get(col.step) || get(col.exp)) {
      cur.steps.push({ description: get(col.step).replace(/^\d+\s*[.)-]\s*/, ''), testData: get(col.data).replace(/^N\/A$/i, ''), expectedResult: get(col.exp) });
    }
  }
  return cases;
}

function writeCsv(file, cases) {
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [['Precondition', 'Name', 'Status', 'Priority', 'Test Script (Step-by-Step) - Step',
    'Test Script (Step-by-Step) - Test Data', 'Test Script (Step-by-Step) - Expected Result', 'Component', 'Labels'].map(q).join(',')];
  for (const c of cases) {
    const steps = c.steps.length ? c.steps : [{ description: '', testData: '', expectedResult: '' }];
    steps.forEach((s, i) => {
      const head = i === 0 ? [c.precondition, c.name, c.status, c.priority] : ['', '', '', ''];
      const tail = i === 0 ? [c.component || '', (c.labels || []).join(', ')] : ['', ''];
      lines.push([...head, s.description ? `${i + 1}. ${s.description}` : '', s.testData, s.expectedResult, ...tail].map(q).join(','));
    });
  }
  fs.writeFileSync(file, lines.join('\r\n') + '\r\n', 'utf8');
}

function appendLog(entry) {
  const log = fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG, 'utf8')) : [];
  log.push({ at: new Date().toISOString(), ...entry });
  fs.mkdirSync(path.dirname(LOG), { recursive: true });
  fs.writeFileSync(LOG, JSON.stringify(log, null, 2));
}

// ---- lookups ----------------------------------------------------------------------------------------------------

async function names(cfg, kind, statusType) {
  const p = kind === 'priorities' ? `/priorities?projectKey=${cfg.projectKey}` : `/statuses?projectKey=${cfg.projectKey}&statusType=${statusType}`;
  return (await listAll(cfg, p)).map((v) => ({ id: v.id, name: v.name }));
}

const ALIASES = { medium: ['Normal'], critical: ['High', 'Highest'], highest: ['High'], passed: ['Pass'], pass: ['Pass'],
  failed: ['Fail'], fail: ['Fail'], blocked: ['Blocked'], 'not run': ['Not Executed'], na: ['Not Executed'], 'not executed': ['Not Executed'] };

function matchName(wanted, available) {
  if (!wanted) return { name: null };
  const exact = available.find((a) => a.name.toLowerCase() === wanted.toLowerCase());
  if (exact) return { name: exact.name };
  for (const alt of ALIASES[wanted.toLowerCase()] || []) {
    const hit = available.find((a) => a.name.toLowerCase() === alt.toLowerCase());
    if (hit) return { name: hit.name, note: `"${wanted}" -> "${hit.name}"` };
  }
  return { name: null, note: `"${wanted}" not in Zephyr (${available.map((a) => a.name).join(', ')}); project default used` };
}

async function folderLookup(cfg, folderPath, folderType) {
  const all = await listAll(cfg, `/folders?projectKey=${cfg.projectKey}&folderType=${folderType}`);
  let parentId = null;
  const parts = folderPath.split('/').map((s) => s.trim()).filter(Boolean);
  for (let i = 0; i < parts.length; i++) {
    const hit = all.find((f) => f.name === parts[i] && (f.parentId ?? null) === parentId);
    if (!hit) return { id: null, existing: parts.slice(0, i), missing: parts.slice(i), parentId };
    parentId = hit.id;
  }
  return { id: parentId, existing: parts, missing: [], parentId };
}

async function ensureFolder(cfg, lookup, folderType) {
  let parentId = lookup.parentId;
  for (const name of lookup.missing) {
    const f = await api(cfg, 'POST', '/folders', { projectKey: cfg.projectKey, name, folderType, ...(parentId ? { parentId } : {}) });
    parentId = f.id;
  }
  return parentId;
}

const keyFromSelf = (ref) => (ref && ((ref.self || '').match(/testcases\/([A-Z][A-Z0-9_]*-T\d+)/) || [])[1]) || (ref && ref.key) || null;

async function casesForStory(cfg, storyKey) {
  return (await api(cfg, 'GET', `/issuelinks/${encodeURIComponent(storyKey)}/testcases`)).map((l) => l.key);
}

async function casesInFolder(cfg, folderId) {
  return listAll(cfg, `/testcases?projectKey=${cfg.projectKey}&folderId=${folderId}`);
}

// ---- commands ---------------------------------------------------------------------------------------------------

async function cmdCheck(cfg) {
  const project = await api(cfg, 'GET', `/projects/${cfg.projectKey}`);
  console.log(`[zephyr] OK: connected to Zephyr Scale project ${project.key || cfg.projectKey} (id ${project.id}) at ${cfg.baseUrl}`);
  const [tc, ex, pr] = await Promise.all([names(cfg, 'statuses', 'TEST_CASE'), names(cfg, 'statuses', 'TEST_EXECUTION'), names(cfg, 'priorities')]);
  console.log(`[zephyr] test case statuses: ${tc.map((s) => s.name).join(', ')}`);
  console.log(`[zephyr] execution statuses: ${ex.map((s) => s.name).join(', ')}`);
  console.log(`[zephyr] priorities: ${pr.map((s) => s.name).join(', ')}`);
  console.log(`[zephyr] Jira story lookup: ${process.env.JIRA_EMAIL && process.env.JIRA_API_TOKEN ? 'available' : 'not configured (pass --issue-id)'}`);
}

async function cmdPull(cfg, args) {
  let keys;
  if (args.story) keys = await casesForStory(cfg, args.story);
  else if (args.folder) {
    const f = await folderLookup(cfg, args.folder, 'TEST_CASE');
    if (!f.id) fail(`folder "${args.folder}" not found (missing: ${f.missing.join('/')})`);
    keys = (await casesInFolder(cfg, f.id)).map((c) => c.key);
  } else fail('pull needs --story or --folder');
  const [statuses, priorities] = await Promise.all([names(cfg, 'statuses', 'TEST_CASE'), names(cfg, 'priorities')]);
  const label = (list, ref) => (list.find((x) => ref && x.id === ref.id) || {}).name || '';
  const cases = [];
  for (const key of keys) {
    const tc = await api(cfg, 'GET', `/testcases/${key}`);
    const steps = (await listAll(cfg, `/testcases/${key}/teststeps`)).map((s) => s.inline
      ? { description: fromHtml(s.inline.description), testData: fromHtml(s.inline.testData), expectedResult: fromHtml(s.inline.expectedResult) }
      : { description: `Call to test ${keyFromSelf(s.testCase) || ''}`.trim(), testData: '', expectedResult: '' });
    const labels = tc.labels || [];
    const comp = labels.find((l) => l.startsWith(COMPONENT_LABEL));
    cases.push({ key, name: tc.name, precondition: fromHtml(tc.precondition), status: label(statuses, tc.status), priority: label(priorities, tc.priority),
      component: comp ? comp.slice(COMPONENT_LABEL.length).replace(/-/g, ' ') : '', labels: labels.filter((l) => l !== comp), steps });
  }
  if (args.out) { writeCsv(path.resolve(args.out), cases); console.log(`[zephyr] wrote ${cases.length} test cases to ${args.out}`); }
  console.log(JSON.stringify(cases.map((c) => ({ key: c.key, name: c.name, steps: c.steps.length, status: c.status, priority: c.priority })), null, 2));
}

async function cmdPush(cfg, args) {
  if (!args.csv) fail('push needs --csv <file>');
  const cases = casesFromCsv(path.resolve(args.csv));
  const folderPath = args.folder || `Stories/${path.basename(args.csv).replace(/_Zephyr\.csv$/i, '').replace(/\.csv$/i, '').replace(/_/g, ' ')}`;
  const [story, folder, statuses, priorities] = await Promise.all([resolveStory(cfg, args), folderLookup(cfg, folderPath, 'TEST_CASE'),
    names(cfg, 'statuses', 'TEST_CASE'), names(cfg, 'priorities')]);
  const existing = folder.id ? await casesInFolder(cfg, folder.id) : [];
  const byName = new Map(existing.map((c) => [c.name, c.key]));
  const notes = new Set();
  const plan = cases.map((c) => {
    const st = matchName(c.status, statuses), pr = matchName(c.priority, priorities);
    [st.note, pr.note].filter(Boolean).forEach((n) => notes.add(n));
    // Jira project PSM has no components, so the CSV Component travels as a "cmp-<Name>" label.
    const labels = [...c.labels, ...(c.component ? [COMPONENT_LABEL + c.component.replace(/\s+/g, '-')] : [])];
    return { ...c, labels, statusName: st.name, priorityName: pr.name, existingKey: byName.get(c.name) || null };
  });
  const toCreate = plan.filter((c) => !c.existingKey);

  console.log(`[zephyr] PLAN push ${args.csv} -> project ${cfg.projectKey}`);
  console.log(`  folder: ${folderPath}${folder.missing.length ? ` (will create: ${folder.missing.join(' / ')})` : ' (exists)'}`);
  console.log(`  story link: ${story ? (story.id ? `${story.key}${story.summary ? ` "${story.summary}"` : ''}` : `${story.key} SKIPPED - ${story.why}`) : 'none (no --story)'}`);
  console.log(`  create: ${toCreate.length} test cases (${toCreate.reduce((n, c) => n + c.steps.length, 0)} steps); skip ${plan.length - toCreate.length} already in the folder`);
  for (const c of plan) console.log(`   ${c.existingKey ? `skip ${c.existingKey}` : 'new '}  [${c.priorityName || 'default'}] ${c.name} (${c.steps.length} steps)${c.labels.length ? ` labels: ${c.labels.join(', ')}` : ''}`);
  for (const n of notes) console.log(`  note: ${n}`);
  if (!args.execute) { console.log('[zephyr] DRY RUN - nothing written. Re-run with --execute after approval.'); return; }

  const folderId = await ensureFolder(cfg, folder, 'TEST_CASE');
  const created = [];
  try {
    for (const c of toCreate) {
      const tc = await api(cfg, 'POST', '/testcases', { projectKey: cfg.projectKey, name: c.name, folderId,
        ...(c.precondition ? { precondition: toHtml(c.precondition) } : {}),
        ...(c.statusName ? { statusName: c.statusName } : {}), ...(c.priorityName ? { priorityName: c.priorityName } : {}),
        ...(c.labels.length ? { labels: c.labels } : {}) });
      created.push({ key: tc.key, name: c.name });
      if (c.steps.length) {
        await api(cfg, 'POST', `/testcases/${tc.key}/teststeps`, { mode: 'OVERWRITE', items: c.steps.map((s) => ({ inline: {
          description: toHtml(s.description), testData: toHtml(s.testData), expectedResult: toHtml(s.expectedResult) } })) });
      }
      if (story && story.id) await api(cfg, 'POST', `/testcases/${tc.key}/links/issues`, { issueId: story.id });
      console.log(`[zephyr] created ${tc.key}  ${c.name}`);
    }
  } finally {
    appendLog({ action: 'push', csv: args.csv, story: story && story.key, folder: folderPath, created });
  }
  console.log(`[zephyr] DONE: ${created.length} created in "${folderPath}"${story && story.id ? `, linked to ${story.key}` : ''}. Log: zephyr/zephyr-log.json`);
}

// Replaces the precondition and steps of existing test cases with the CSV version, matched by name among the given
// keys (--cases) or the story's linked test cases (--story). Name, status, priority, labels and links stay as they are.
async function cmdUpdate(cfg, args) {
  if (!args.csv) fail('update needs --csv <file>');
  if (!args.cases && !args.story) fail('update needs --cases PSM-T1,PSM-T2 or --story <KEY>');
  const cases = casesFromCsv(path.resolve(args.csv));
  const keys = args.cases ? String(args.cases).split(',').map((s) => s.trim()).filter(Boolean) : await casesForStory(cfg, args.story);
  const plan = [];
  for (const key of keys) {
    const tc = await api(cfg, 'GET', `/testcases/${key}`);
    const c = cases.find((x) => x.name === tc.name);
    if (!c) { if (args.cases) console.log(`  skip ${key}: no CSV test case named "${tc.name}"`); continue; }
    const steps = (await listAll(cfg, `/testcases/${key}/teststeps`)).map((s) => (s.inline
      ? { description: fromHtml(s.inline.description), testData: fromHtml(s.inline.testData), expectedResult: fromHtml(s.inline.expectedResult) } : null));
    const same = (a, b) => a && b && a.description === b.description && a.testData === b.testData && a.expectedResult === b.expectedResult;
    const stepsChanged = steps.length !== c.steps.length || c.steps.some((s, i) => !same(steps[i], s));
    const preChanged = fromHtml(tc.precondition) !== c.precondition;
    if (stepsChanged || preChanged) plan.push({ key, tc, c, from: steps.length, preChanged, stepsChanged });
  }
  console.log(`[zephyr] PLAN update from ${args.csv}: ${plan.length} of ${keys.length} test cases differ`);
  for (const p of plan) console.log(`   ${p.key}  ${p.c.name}${p.stepsChanged ? `  steps ${p.from} -> ${p.c.steps.length} (overwrite)` : ''}${p.preChanged ? '  precondition' : ''}`);
  if (!plan.length) { console.log('[zephyr] nothing to update'); return; }
  if (!args.execute) { console.log('[zephyr] DRY RUN - nothing written. Re-run with --execute after approval.'); return; }

  const updated = [];
  try {
    for (const p of plan) {
      if (p.preChanged) await api(cfg, 'PUT', `/testcases/${p.key}`, { ...p.tc, precondition: toHtml(p.c.precondition) });
      if (p.stepsChanged) {
        await api(cfg, 'POST', `/testcases/${p.key}/teststeps`, { mode: 'OVERWRITE', items: p.c.steps.map((s) => ({ inline: {
          description: toHtml(s.description), testData: toHtml(s.testData), expectedResult: toHtml(s.expectedResult) } })) });
      }
      updated.push(p.key);
      console.log(`[zephyr] updated ${p.key}  ${p.c.name}`);
    }
  } finally {
    appendLog({ action: 'update', csv: args.csv, updated });
  }
  console.log(`[zephyr] DONE: ${updated.length} test cases updated.`);
}

// Renames one test case (keeps steps, links and history) so a later `update` can match it by its new name.
// node tools/zephyr.js rename --case PSM-T1 --name "<new name>" [--execute]
async function cmdRename(cfg, args) {
  if (!args.case || !args.name) fail('rename needs --case PSM-T1 --name "<new name>"');
  const tc = await api(cfg, 'GET', `/testcases/${args.case}`);
  console.log(`[zephyr] PLAN rename ${args.case}\n   from: ${tc.name}\n   to:   ${args.name}`);
  if (!args.execute) { console.log('[zephyr] DRY RUN - nothing written. Re-run with --execute after approval.'); return; }
  await api(cfg, 'PUT', `/testcases/${args.case}`, { ...tc, name: args.name });
  appendLog({ action: 'rename', key: args.case, from: tc.name, to: args.name });
  console.log(`[zephyr] renamed ${args.case}`);
}

// Adds test cases to an existing cycle as "Not Executed".
// node tools/zephyr.js cycle-add --cycle PSM-R1 --cases PSM-T1,PSM-T2 [--execute]
async function cmdCycleAdd(cfg, args) {
  if (!args.cycle || !args.cases) fail('cycle-add needs --cycle PSM-R1 --cases PSM-T1,PSM-T2');
  const keys = String(args.cases).split(',').map((s) => s.trim()).filter(Boolean);
  const notRun = matchName('Not Executed', await names(cfg, 'statuses', 'TEST_EXECUTION')).name;
  console.log(`[zephyr] PLAN add ${keys.length} test cases to ${args.cycle} as "${notRun || 'default status'}": ${keys.join(', ')}`);
  if (!args.execute) { console.log('[zephyr] DRY RUN - nothing written. Re-run with --execute after approval.'); return; }
  const added = [];
  try {
    for (const key of keys) {
      await api(cfg, 'POST', '/testexecutions', { projectKey: cfg.projectKey, testCaseKey: key, testCycleKey: args.cycle, ...(notRun ? { statusName: notRun } : {}) });
      added.push(key);
    }
  } finally {
    appendLog({ action: 'cycle-add', cycle: args.cycle, added });
  }
  console.log(`[zephyr] DONE: ${added.length} test cases added to ${args.cycle}.`);
}

async function cmdCycle(cfg, args) {
  if (!args.name) fail('cycle needs --name');
  const story = await resolveStory(cfg, args);
  let keys;
  if (args.cases) keys = String(args.cases).split(',').map((s) => s.trim()).filter(Boolean);
  else if (args.folder) {
    const f = await folderLookup(cfg, args.folder, 'TEST_CASE');
    if (!f.id) fail(`folder "${args.folder}" not found`);
    keys = (await casesInFolder(cfg, f.id)).map((c) => c.key);
  } else if (args.story) keys = await casesForStory(cfg, args.story);
  else fail('cycle needs --cases, --folder or --story');
  const cycleFolder = args['cycle-folder'] ? await folderLookup(cfg, args['cycle-folder'], 'TEST_CYCLE') : null;
  const exStatuses = await names(cfg, 'statuses', 'TEST_EXECUTION');
  const notRun = matchName('Not Executed', exStatuses).name;

  console.log(`[zephyr] PLAN cycle "${args.name}" in project ${cfg.projectKey}`);
  if (cycleFolder) console.log(`  cycle folder: ${args['cycle-folder']}${cycleFolder.missing.length ? ` (will create: ${cycleFolder.missing.join(' / ')})` : ' (exists)'}`);
  console.log(`  story link: ${story ? (story.id ? story.key : `${story.key} SKIPPED - ${story.why}`) : 'none'}`);
  console.log(`  add ${keys.length} test cases as "${notRun || 'default status'}": ${keys.join(', ') || '(none)'}`);
  if (!keys.length) fail('no test cases to add');
  if (!args.execute) { console.log('[zephyr] DRY RUN - nothing written. Re-run with --execute after approval.'); return; }

  const folderId = cycleFolder ? await ensureFolder(cfg, cycleFolder, 'TEST_CYCLE') : null;
  const cycle = await api(cfg, 'POST', '/testcycles', { projectKey: cfg.projectKey, name: args.name, ...(folderId ? { folderId } : {}),
    ...(args.description ? { description: args.description } : {}) });
  const added = [];
  try {
    if (story && story.id) await api(cfg, 'POST', `/testcycles/${cycle.key}/links/issues`, { issueId: story.id });
    for (const key of keys) {
      await api(cfg, 'POST', '/testexecutions', { projectKey: cfg.projectKey, testCaseKey: key, testCycleKey: cycle.key, ...(notRun ? { statusName: notRun } : {}) });
      added.push(key);
    }
  } finally {
    appendLog({ action: 'cycle', cycle: cycle.key, name: args.name, story: story && story.key, added });
  }
  console.log(`[zephyr] DONE: cycle ${cycle.key} "${args.name}" with ${added.length} test cases.`);
}

async function cmdResults(cfg, args) {
  if (!args.cycle || !args.results) fail('results needs --cycle <key> and --results <file.json>');
  const results = JSON.parse(fs.readFileSync(path.resolve(args.results), 'utf8'));
  const executions = await listAll(cfg, `/testexecutions?projectKey=${cfg.projectKey}&testCycle=${encodeURIComponent(args.cycle)}`);
  const byKey = new Map();
  for (const e of executions) { const k = keyFromSelf(e.testCase); if (k) byKey.set(k, e); }
  const nameToKey = new Map();
  if (results.some((r) => !r.key && r.name)) {
    for (const k of byKey.keys()) nameToKey.set((await api(cfg, 'GET', `/testcases/${k}`)).name, k);
  }
  const exStatuses = await names(cfg, 'statuses', 'TEST_EXECUTION');
  const plan = [], problems = [];
  for (const r of results) {
    const key = r.key || nameToKey.get(r.name);
    const st = matchName(r.status, exStatuses);
    if (!key) { problems.push(`no test case in ${args.cycle} matches "${r.name || '(no key/name)'}"`); continue; }
    if (!st.name) { problems.push(`${key}: status ${st.note}`); continue; }
    plan.push({ key, status: st.name, comment: r.comment || '', execution: byKey.get(key) || null });
  }
  console.log(`[zephyr] PLAN results -> cycle ${args.cycle}${args.environment ? ` (environment ${args.environment})` : ''}`);
  for (const p of plan) console.log(`   ${p.key}  ${p.status}${p.execution ? '' : '  (not in cycle yet - will be added)'}${p.comment ? `  "${p.comment.slice(0, 80)}"` : ''}`);
  for (const p of problems) console.log(`  problem: ${p}`);
  if (!args.execute) { console.log('[zephyr] DRY RUN - nothing written. Re-run with --execute after approval.'); return; }

  const done = [];
  try {
    for (const p of plan) {
      const body = { statusName: p.status, ...(p.comment ? { comment: toHtml(p.comment) } : {}), ...(args.environment ? { environmentName: args.environment } : {}) };
      let updated = false;
      if (p.execution) {
        try { await api(cfg, 'PUT', `/testexecutions/${p.execution.id}`, body); updated = true; } catch (e) { if (![404, 405].includes(e.status)) throw e; }
      }
      if (!updated) await api(cfg, 'POST', '/testexecutions', { projectKey: cfg.projectKey, testCaseKey: p.key, testCycleKey: args.cycle, ...body });
      done.push({ key: p.key, status: p.status });
    }
  } finally {
    appendLog({ action: 'results', cycle: args.cycle, results: done });
  }
  console.log(`[zephyr] DONE: ${done.length} results set in ${args.cycle}${problems.length ? `; ${problems.length} skipped (see problems above)` : ''}.`);
}

// ---- main -------------------------------------------------------------------------------------------------------

module.exports = { parseCsv, casesFromCsv, writeCsv, toHtml, fromHtml, matchName, keyFromSelf };

if (require.main === module) (async () => {
  loadEnv();
  const cfg = loadConfig();
  const args = parseArgs(process.argv.slice(2));
  const commands = { check: cmdCheck, pull: cmdPull, push: cmdPush, update: cmdUpdate, rename: cmdRename, "cycle-add": cmdCycleAdd, cycle: cmdCycle, results: cmdResults };
  const run = commands[args._[0]];
  if (!run) fail(`unknown command "${args._[0] || ''}". Use: ${Object.keys(commands).join(', ')}`);
  try { await run(cfg, args); } catch (e) { fail(e.message); }
})();
