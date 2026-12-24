// Verify the bulk search data in the beta DB (read-only) and write the search-terms CSV.
// node tools/psm_search_verify.js <outCsv> <dataDir>[,<dataDir>...]
const fs = require('fs'), path = require('path'); const { execFile } = require('child_process');
const [out, dirs] = process.argv.slice(2); const items = [];
for (const d of dirs.split(',')) {
  const st = Object.assign({}, ...fs.readdirSync(d).filter((f) => /^state-prep-.*json$/.test(f)).map((f) => JSON.parse(fs.readFileSync(path.join(d, f)))));
  for (const m of JSON.parse(fs.readFileSync(path.join(d, 'manifest.json')))) if (st[m.idx]) items.push({ ...m, ...st[m.idx] });
}
const sql = (q, t = 0) => new Promise((ok, no) => execFile('node', [path.join(__dirname, 'pma.js'), q], { encoding: 'utf8', maxBuffer: 1e8 }, (e, o) => { if (e || /^ERROR/.test(o)) return t < 3 ? ok(sql(q, t + 1)) : no(e || new Error(o)); ok(o.split(/\r?\n/).slice(1).filter((l) => l.trim()).map((l) => l.split('\t'))); }));
(async () => {
  const chunks = []; for (let i = 0; i < items.length; i += 100) chunks.push(items.slice(i, i + 100).map((x) => x.itemId).join(','));
  const op = {}, ocr = {}, pg = {}, alias = {}, nops = {};
  const work = async () => { for (let c; (c = chunks.shift());) {
    for (const r of await sql(`SELECT mail_id, last_status_id FROM mail_operation WHERE operation_id=8 AND mail_id IN (${c}) ORDER BY id`)) { op[r[0]] = r[1]; nops[r[0]] = (nops[r[0]] || 0) + 1; }
    for (const r of await sql(`SELECT id, assigned_user_alias_id FROM item WHERE id IN (${c})`)) alias[r[0]] = r[1];
    for (const r of await sql(`SELECT item_id, processing_status_id FROM item_content_ocr WHERE item_id IN (${c}) ORDER BY id`)) (ocr[r[0]] ||= []).push(r[1]);
    for (const r of await sql(`SELECT o.item_id, p.page_number, SUBSTRING(p.ocr_text, LOCATE('Document code', p.ocr_text), 48) t FROM item_content_ocr o JOIN item_content_ocr_page p ON p.item_content_ocr_id=o.id WHERE o.item_id IN (${c}) ORDER BY p.id`)) (pg[`${r[0]}/${r[1]}`] ||= []).push(r[2] || '');
  } };
  await Promise.all([work(), work(), work()]);
  const cnt = {}; const add = (k) => (cnt[k] = (cnt[k] || 0) + 1); const bad = []; const rows = [];
  for (const x of items) {
    add('items'); add('scan status ' + op[x.itemId]); if (nops[x.itemId] !== 1) add('items with !=1 scan op'); add('alias ' + alias[x.itemId]); add('ocr status ' + (ocr[x.itemId] || ['none']).join('+'));
    for (const p of x.pages) { const t = pg[`${x.itemId}/${p.page}`]; const n = (t || []).length; const s = (t || []).join(' ').replace(/\s/g, '').toLowerCase();
      const code = s.includes(p.code.toLowerCase()), word = s.includes(p.word.toLowerCase()); add('pages'); add(!t ? 'page no text' : n > 1 ? 'page duplicated' : code && word ? 'page code+keyword ok' : code ? 'page only code ok' : word ? 'page only keyword ok' : 'page mismatch');
      if (t && !(code && word) && bad.length < 12) bad.push([x.barcode, p.code, p.word, t[0]].join(' | '));
      rows.push([x.barcode, x.itemId, p.page, x.pages.length, p.code, p.word, p.ref, p.amount, x.docType, x.sender, x.recipient, !t ? 'pending' : code && word ? 'yes' : code ? 'code only' : word ? 'keyword only' : 'no']); }
  }
  const q = (v) => (/[",]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v);
  fs.writeFileSync(out, '\ufeff' + [['Mail ID', 'Item ID', 'Page', 'Pages in item', 'Code', 'Keyword', 'Reference', 'Amount', 'Document type', 'Sender', 'Recipient', 'Found in extracted text'], ...rows].map((r) => r.map(q).join(',')).join('\r\n'));
  console.log(cnt); console.log(bad.join('\n')); const b = items.map((x) => +x.barcode); console.log('mail ids', Math.min(...b), Math.max(...b), 'unique', new Set(b).size);
})();
