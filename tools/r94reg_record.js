// Record executor verdicts into the R94 S2+S3 Beta regression results.json (replaces rows with the same story+id).
// node tools/r94reg_record.js <rows.json>   rows: [{session, story, id, key, status: passed|failed|blocked|warning, start, end, shot, note}]
// Optional top-level { rows, questions: [{id,text}], defects: [...] } is also accepted.
const fs = require('fs'); const path = require('path');
const F = path.join(__dirname, '..', 'releases', 'R94', 'R94 S3', '00_Sprint-Reports', '09_Regression', 'data', 'results.json');
const r = JSON.parse(fs.readFileSync(F, 'utf8'));
const inp = JSON.parse(fs.readFileSync(process.argv[2], 'utf8').replace(/^﻿/, ''));
const rows = Array.isArray(inp) ? inp : inp.rows || [];
for (const x of rows) { r.rows = r.rows.filter((y) => !(y.story === x.story && y.id === x.id)); r.rows.push(x); }
for (const q of inp.questions || []) { r.questions = r.questions.filter((y) => y.id !== q.id); r.questions.push(q); }
for (const d of inp.defects || []) { r.defects = r.defects.filter((y) => y.id !== d.id); r.defects.push(d); }
fs.writeFileSync(F, JSON.stringify(r, null, 1));
const c = {}; for (const x of r.rows) c[x.status] = (c[x.status] || 0) + 1;
console.log('recorded', rows.length, '| totals', JSON.stringify(c), '| questions', r.questions.length, '| defects', r.defects.length);
