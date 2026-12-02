// Renders an online run report page (self-contained HTML, screenshots embedded) from a run folder's run-summary.json.
// Usage: node tools/render_run_page.js "<run dir>" "<out.html>"
// Reads run.story (title, lede, verdictNotes, acs [state,label,detail], blockers, areaRules/areaOrder, bugLede) when present.
const fs = require('fs');
const path = require('path');
const [runDir, outFile] = process.argv.slice(2);
const S = JSON.parse(fs.readFileSync(path.join(runDir, 'run-summary.json'), 'utf8'));
const ST = S.run.story || {};
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const has = (rel) => rel && fs.existsSync(path.join(runDir, rel));
const img = (rel) => `data:image/png;base64,${fs.readFileSync(path.join(runDir, rel)).toString('base64')}`;
const LABEL = { passed: 'Pass', failed: 'Fail', blocked: 'Blocked', na: 'Not run', warning: (ST.warningLabel || 'Warning'), flaky: 'Flaky' };
const sum = S.summary;
const areaOf = (c) => { for (const [re, a] of ST.areaRules || []) if (new RegExp(re).test(`${c.spec || ''} ${c.name}`)) return a; return 'Other'; };
const order = ST.areaOrder || [...new Set(S.testCases.map(areaOf))];
const groups = order.map((a) => [a, S.testCases.filter((c) => areaOf(c) === a)]).filter(([, l]) => l.length);
const time = (c) => (c.startedAt ? `${c.startedAt.slice(11, 16)}–${(c.endedAt || '').slice(11, 16)}` : '—');
const caseRow = (c) => {
  const note = c.steps && c.steps[0] ? c.steps[0].note : '';
  const sh = (c.screenshots || []).find((s) => has(s.path));
  return `<details class="case s-${c.status}"><summary><span class="pill p-${c.status}">${LABEL[c.status] || c.status}</span><span class="cname">${esc(c.name)}</span><span class="ctime">${time(c)}</span></summary>
  <div class="cbody"><p>${esc(note)}</p>${sh ? `<figure><img loading="lazy" src="${img(sh.path)}" alt="${esc(sh.caption)}"><figcaption>${esc(sh.caption)}</figcaption></figure>` : ''}</div></details>`;
};
const sevOrder = ['Critical', 'High', 'Medium', 'Low'];
const defects = [...S.defects].sort((a, b) => sevOrder.indexOf(a.severity) - sevOrder.indexOf(b.severity));
const bug = (d) => {
  const sh = d.shot && has(d.shot) ? d.shot : (d.evidence || []).find((e) => /\.png$/.test(e) && has(e));
  return `<article class="bug sev-${esc(d.severity.toLowerCase())}" id="d${d.id}">
  <header><span class="sev">${esc(d.severity)}</span><span class="bid">D${d.id}${d.story ? ` · ${esc(d.story)}` : ''}${d.jira ? ` · <a href="https://softxpert.atlassian.net/browse/${esc(d.jira)}">${esc(d.jira)}</a>` : ' · not filed'}</span><span class="bstat">${esc(d.status || d.decision || '')}</span></header>
  <h3>${esc(d.title)}</h3>
  <div class="bgrid"><div class="btext"><h4>Steps to reproduce</h4><ol>${(d.steps || []).map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
  <h4>Expected</h4><p>${esc(d.expected)}</p><h4>Actual</h4><p>${esc(d.actual)}</p></div>
  ${sh ? `<figure><img loading="lazy" src="${img(sh)}" alt="${esc(d.title)}"><figcaption>${esc(path.basename(sh))}</figcaption></figure>` : ''}</div></article>`;
};
const rvState = { ok: ['Fixed / OK', 'ok'], bad: ['Still present', 'bad'], warn: ['Partial', 'warn'], block: ['Not verifiable', 'block'] };
const html = `<title>${esc(ST.pageTitle || S.title)}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Sans+Condensed:wght@600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
/* Layout: one reading column; summary strip → verdict → re-verification grid → checks by story → bug cards. */
:root{--bg:#f5f6f4;--surface:#ffffff;--ink:#1d2421;--muted:#5f6b66;--line:#dde2df;--accent:#1f6f5c;
--pass:#1f7a4d;--pass-bg:#e3f2ea;--fail:#b4362c;--fail-bg:#f9e4e1;--block:#9a6a0b;--block-bg:#f6eed9;--na:#5f6b66;--na-bg:#eceeed;
--display:"IBM Plex Sans Condensed","Arial Narrow",sans-serif;--body:"IBM Plex Sans",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,monospace}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#121715;--surface:#1a201e;--ink:#e3e8e5;--muted:#98a49f;--line:#2c3532;--accent:#5fc4a8;
--pass:#6fd39c;--pass-bg:#173326;--fail:#f08b80;--fail-bg:#3a1c19;--block:#e2b552;--block-bg:#33290f;--na:#98a49f;--na-bg:#242b29;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#121715;--surface:#1a201e;--ink:#e3e8e5;--muted:#98a49f;--line:#2c3532;--accent:#5fc4a8;
--pass:#6fd39c;--pass-bg:#173326;--fail:#f08b80;--fail-bg:#3a1c19;--block:#e2b552;--block-bg:#33290f;--na:#98a49f;--na-bg:#242b29;color-scheme:dark}
body{background:var(--bg);color:var(--ink);font:15px/1.55 var(--body)}
.wrap{max-width:1080px;margin:0 auto;padding-block:28px 64px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:grid;gap:36px}
h1,h2,h3{font-family:var(--display);text-wrap:balance;margin:0;line-height:1.15}
h1{font-size:clamp(28px,4vw,40px);font-weight:700}h2{font-size:22px;font-weight:700;margin-bottom:10px}h3{font-size:17px;font-weight:600}
h4{font:600 12px/1 var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:14px 0 6px}
.eyebrow{font:500 12px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}
.lede{color:var(--muted);max-width:72ch;margin:8px 0 0}
.meta{display:flex;flex-wrap:wrap;gap:8px 18px;font:13px var(--mono);color:var(--muted);margin-top:12px}
.tally{display:flex;flex-wrap:wrap;gap:10px}
.tile{background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:10px 16px;min-width:96px}
.tile b{display:block;font:700 26px/1.1 var(--display);font-variant-numeric:tabular-nums}.tile span{font-size:12px;color:var(--muted)}
.tile.t-pass b{color:var(--pass)}.tile.t-fail b{color:var(--fail)}.tile.t-block b{color:var(--block)}
.bar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:var(--na-bg);margin-top:4px}.bar i{display:block}
.verdict p{max-width:78ch;margin:0 0 8px}.verdict p+p{color:var(--muted)}
.rv{width:100%;border-collapse:collapse;background:var(--surface);border:1px solid var(--line);border-radius:6px;overflow:hidden}
.rv th,.rv td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:top}.rv th{font:600 12px var(--body);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.tbl{overflow-x:auto}
.pill{display:inline-block;font:600 11px/1 var(--mono);padding:5px 8px;border-radius:999px;white-space:nowrap}
.p-passed,.p-ok{background:var(--pass-bg);color:var(--pass)}.p-failed,.p-bad{background:var(--fail-bg);color:var(--fail)}
.p-blocked,.p-warn,.p-warning{background:var(--block-bg);color:var(--block)}.p-na,.p-block{background:var(--na-bg);color:var(--na)}
.group{display:grid;gap:6px;margin-bottom:22px}.group h3{display:flex;gap:10px;align-items:baseline}.group h3 small{font:13px var(--mono);color:var(--muted)}
.case{background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--na);border-radius:4px}
.case.s-passed{border-left-color:var(--pass)}.case.s-failed{border-left-color:var(--fail)}.case.s-blocked{border-left-color:var(--block)}
.case summary{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:10px 12px;cursor:pointer;list-style:none}
.case summary::-webkit-details-marker{display:none}.case summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.cname{min-width:0}.ctime{font:12px var(--mono);color:var(--muted);font-variant-numeric:tabular-nums}
.cbody{padding:0 12px 12px 12px;display:grid;gap:10px}.cbody p{margin:0;max-width:80ch}
figure{margin:0}figure img{display:block;max-width:100%;border:1px solid var(--line);border-radius:4px}figcaption{font:12px var(--mono);color:var(--muted);margin-top:4px;overflow-wrap:anywhere}
.bugs{display:grid;gap:16px}
.bug{background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:16px;display:grid;gap:8px}
.bug header{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;font:13px var(--mono);color:var(--muted)}
.sev{font:700 11px/1 var(--mono);padding:5px 8px;border-radius:3px;text-transform:uppercase;letter-spacing:.06em}
.sev-high .sev,.sev-critical .sev{background:var(--fail);color:var(--surface)}.sev-medium .sev{background:var(--block-bg);color:var(--block)}.sev-low .sev{background:var(--na-bg);color:var(--na)}
.bstat{margin-left:auto}
.bgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,0.9fr);gap:18px;align-items:start}
.btext{min-width:0}.btext ol{margin:0;padding-left:20px;display:grid;gap:4px}.btext p{margin:0;overflow-wrap:anywhere}
a{color:var(--accent)}
@media (max-width:760px){.bgrid{grid-template-columns:1fr}.case summary{grid-template-columns:auto 1fr}.ctime{display:none}.bstat{margin-left:0}}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
</style>
<main class="wrap">
<section>
  <div class="eyebrow">${esc(S.run.environment)} · ${esc(S.date)} · ${esc(S.run.mode)}</div>
  <h1>${esc(ST.key ? `${ST.key}: ${ST.title}` : S.title)}</h1>
  <p class="lede">${esc(ST.lede || '')}</p>
  <div class="meta"><span>${esc(S.run.targetUrl || '')}</span><span>${(S.run.history || []).map((h) => esc(h.dir)).join(', ')}</span></div>
</section>
<section class="tally" aria-label="Tally">
  <div class="tile"><b>${sum.total}</b><span>Checks</span></div>
  <div class="tile t-pass"><b>${sum.passed}</b><span>Pass</span></div>
  <div class="tile t-fail"><b>${sum.failed}</b><span>Fail</span></div>
  <div class="tile t-block"><b>${sum.blocked}</b><span>Blocked</span></div>
  ${sum.warning ? `<div class="tile t-block"><b>${sum.warning}</b><span>${esc(ST.warningLabel || 'Warning')}</span></div>` : ''}<div class="tile"><b>${sum.naDescoped || 0}</b><span>Not run</span></div>
  <div class="tile t-fail"><b>${defects.length}</b><span>Bugs</span></div>
  <div style="flex-basis:100%"><div class="bar" role="img" aria-label="${sum.passed} pass, ${sum.failed} fail, ${sum.blocked} blocked">
  <i style="flex:${sum.passed};background:var(--pass)"></i><i style="flex:${sum.failed};background:var(--fail)"></i><i style="flex:${sum.blocked + (sum.warning || 0)};background:var(--block)"></i><i style="flex:${sum.naDescoped || 0};background:var(--na)"></i></div></div>
</section>
<section class="verdict"><h2>Verdict</h2>${(ST.verdictNotes || []).map((n) => `<p>${n}</p>`).join('')}</section>
${ST.acs ? `<section><h2>${esc(ST.acsTitle || 'Beta bugs re-verified')}</h2><div class="tbl"><table class="rv"><thead><tr><th>Item</th><th>Result</th><th>Detail</th></tr></thead><tbody>
${ST.acs.map(([k, t, d]) => `<tr><td>${esc(t)}</td><td><span class="pill p-${rvState[k] ? rvState[k][1] : 'block'}">${esc(rvState[k] ? rvState[k][0] : k)}</span></td><td>${esc(d)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
<section><h2>Checks</h2>${groups.map(([a, l]) => `<div class="group"><h3>${esc(a)} <small>${l.filter((c) => c.status === 'passed').length}/${l.length} pass</small></h3>${l.map(caseRow).join('')}</div>`).join('')}</section>
${ST.questions && ST.questions.length ? `<section><h2>Open questions</h2><div class="tbl"><table class="rv"><thead><tr><th>Question</th><th>Detail</th></tr></thead><tbody>${ST.questions.map(([k, d]) => `<tr><td>${esc(k)}</td><td>${esc(d)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
<section><h2>Bug list</h2><p class="lede">${esc(ST.bugLede || '')}</p><div class="bugs">${defects.map(bug).join('')}</div></section>
${ST.blockers && ST.blockers.length ? `<section><h2>Not verifiable</h2><div class="tbl"><table class="rv"><thead><tr><th>Cause</th><th>Checks</th><th>Detail</th><th>Needed</th></tr></thead><tbody>${ST.blockers.map((b) => `<tr><td>${esc(b[0])}</td><td>${esc(b[1])}</td><td>${esc(b[2])}</td><td>${esc(b[4])}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
</main>`;
fs.writeFileSync(outFile, html);
console.log('wrote', outFile, (html.length / 1048576).toFixed(2), 'MB');
