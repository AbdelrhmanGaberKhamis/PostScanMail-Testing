// Generate N image-based content PDFs (each page a unique document text + unique code word) for search testing.
// node tools/psm_search_gen.js <outDir> <count> [startIndex=1]   (env PW_CHANNEL=msedge)
// Writes <outDir>/pdf/SRCH-<nnnn>.pdf and <outDir>/manifest.json  [{ idx, file, docType, sender, pages:[{ page, code, word, title, amount, ref }] }]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [outDir, countArg, startArg = '1'] = process.argv.slice(2);
const COUNT = Number(countArg), START = Number(startArg);
fs.mkdirSync(path.join(outDir, 'pdf'), { recursive: true });

// deterministic PRNG
let seed = 1234567 + START * 7919; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const C = 'bcdfghjklmnprstvz', V = 'aeiou';
// keyword unique per (item, page) by construction, also across separate runs: a bijective scramble of the page number
const wordFor = (idx, p) => { const M = 85 ** 3 * 5; let k = ((idx * 3 + p) * 1299709) % M; let w = ''; for (let i = 0; i < 3; i++) { const x = k % 85; k = Math.floor(k / 85); w += C[Math.floor(x / 5)] + V[x % 5]; } w += 'nrlmx'[k]; return w[0].toUpperCase() + w.slice(1); };
const GOODS = ['copper wire', 'office chairs', 'garden hose', 'printer toner', 'steel bolts', 'winter jackets', 'coffee beans', 'laptop stands', 'ceramic tiles', 'solar panels', 'dental crowns', 'brake pads', 'violin strings', 'maple flooring', 'water filters', 'camera lenses', 'baby strollers', 'fishing nets', 'wool blankets', 'server racks', 'olive oil', 'paint rollers', 'hiking boots', 'glass bottles'];

const TYPES = ['Invoice', 'Bank Statement', 'Utility Bill', 'Insurance Notice', 'Tax Notice', 'Medical Statement', 'Legal Notice', 'Payroll Summary', 'Subscription Renewal', 'Lease Agreement', 'Credit Card Statement', 'Shipping Confirmation', 'Purchase Order', 'Court Summons', 'Donation Receipt'];
const SENDERS = ['Northwind Traders', 'Contoso Bank', 'Pacific Gas & Power', 'Blue Ridge Insurance', 'Internal Revenue Office', 'Mercy General Hospital', 'Harlow & Finch LLP', 'Summit Payroll Services', 'Daily Herald Media', 'Oakview Properties', 'Atlas Credit Union', 'Swift Freight Co', 'Granite Supply Inc', 'Orange County Court', 'Hope Children Fund', 'Evergreen Telecom', 'Lakeside Dental', 'Redwood Water District', 'Silverline Motors', 'Cedar Valley School'];
const FIRST = ['James', 'Maria', 'Robert', 'Linda', 'Ahmed', 'Sofia', 'Daniel', 'Grace', 'Omar', 'Elena', 'Victor', 'Nora', 'Samuel', 'Hana', 'Lucas', 'Fatima'];
const LAST = ['Carter', 'Nguyen', 'Hassan', 'Lopez', 'Kim', 'Fischer', 'Okafor', 'Rossi', 'Patel', 'Novak', 'Haddad', 'Moreau', 'Silva', 'Tanaka'];
const CITIES = ['Anaheim, CA 92801', 'Austin, TX 73301', 'Denver, CO 80202', 'Seattle, WA 98101', 'Miami, FL 33101', 'Boston, MA 02108', 'Phoenix, AZ 85001', 'Chicago, IL 60601'];
const SENT = ['Please review the details below and keep this document for your records.', 'Payment is due within thirty days of the statement date shown above.', 'If you have questions about this notice, call our customer service team.', 'This summary reflects all activity recorded during the current period.', 'Late payments may result in additional fees and service interruption.', 'Your account remains in good standing and no action is required today.', 'Attached schedules list each line item with its reference number.', 'We appreciate your continued business and look forward to serving you.', 'Signatures are required on the enclosed form before the deadline.', 'Contact the office listed above to update your mailing address.'];

const items = [];
for (let n = 0; n < COUNT; n++) {
  const idx = START + n; const r = rnd(); const pages = r < 0.5 ? 1 : r < 0.8 ? 2 : 3;
  const docType = pick(TYPES), sender = pick(SENDERS), person = `${pick(FIRST)} ${pick(LAST)}`, city = pick(CITIES);
  const it = { idx, file: `SRCH-${String(idx).padStart(4, '0')}.pdf`, docType, sender, recipient: person, pages: [] };
  for (let p = 1; p <= pages; p++) {
    const code = `SRCH${String(idx).padStart(4, '0')}P${p}`; const w = wordFor(idx, p);
    const amount = `$${(50 + Math.floor(rnd() * 950000) / 100).toFixed(2)}`; const ref = `REF-${Math.floor(100000 + rnd() * 899999)}`;
    const date = `2026-${String(1 + Math.floor(rnd() * 12)).padStart(2, '0')}-${String(1 + Math.floor(rnd() * 28)).padStart(2, '0')}`;
    const lines = []; for (let k = 0; k < 6; k++) lines.push(k < 4 ? `Item ${k + 1}: ${1 + Math.floor(rnd() * 400)} units of ${pick(GOODS)} for ${pick(FIRST)} ${pick(LAST)}, lot ${Math.floor(10000 + rnd() * 89999)}.` : pick(SENT));
    it.pages.push({ page: p, code, word: w, title: `${docType} ${p}/${pages}`, amount, ref, date, lines });
  }
  it.city = city; items.push(it);
}

const html = (it, pg) => `<html><body style="margin:0;width:1275px;height:1650px;background:#fff;font-family:Arial,Helvetica,sans-serif;color:#111">
<div style="padding:90px 110px">
<div style="font-size:44px;font-weight:bold">${it.sender}</div>
<div style="font-size:26px;margin-top:8px">${pick(CITIES)}</div>
<div style="font-size:40px;font-weight:bold;margin-top:60px">${pg.title}</div>
<div style="font-size:28px;margin-top:30px">To: ${it.recipient}, ${it.city}</div>
<div style="font-size:28px;margin-top:10px">Date: ${pg.date} &nbsp;&nbsp; Reference: ${pg.ref}</div>
<div style="font-size:34px;font-weight:bold;margin-top:40px">Document code: ${pg.code}</div>
<div style="font-size:34px;font-weight:bold;margin-top:14px">Keyword: ${pg.word}</div>
<div style="font-size:30px;margin-top:40px">Amount: ${pg.amount}</div>
${pg.lines.map((l) => `<p style="font-size:27px;line-height:1.5;margin:22px 0 0">${l}</p>`).join('')}
<div style="font-size:24px;margin-top:60px;color:#333">Page ${pg.page} of ${it.pages.length} &middot; ${pg.code} &middot; ${pg.word}</div>
</div></body></html>`;

// minimal PDF writer: one JPEG per page, letter size
const pdfFromJpegs = (jpegs) => {
  const objs = []; const add = (s) => { objs.push(s); return objs.length; };
  const catalog = add(null); const pagesId = add(null); const kids = [];
  for (const j of jpegs) {
    const img = add({ head: `<< /Type /XObject /Subtype /Image /Width 1275 /Height 1650 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.length} >>`, data: j });
    const cs = 'q 612 0 0 792 0 0 cm /Im0 Do Q'; const content = add({ head: `<< /Length ${cs.length} >>`, data: Buffer.from(cs) });
    kids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im0 ${img} 0 R >> >> /Contents ${content} 0 R >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>`;
  const parts = [Buffer.from('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n', 'binary')]; let off = parts[0].length; const xref = [];
  objs.forEach((o, i) => {
    xref.push(off); let b;
    if (typeof o === 'string') b = Buffer.from(`${i + 1} 0 obj\n${o}\nendobj\n`);
    else b = Buffer.concat([Buffer.from(`${i + 1} 0 obj\n${o.head}\nstream\n`), o.data, Buffer.from('\nendstream\nendobj\n')]);
    parts.push(b); off += b.length;
  });
  const x = `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${xref.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${off}\n%%EOF\n`;
  parts.push(Buffer.from(x)); return Buffer.concat(parts);
};

(async () => {
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  const p = await b.newPage({ viewport: { width: 1275, height: 1650 } });
  for (const it of items) {
    const jpegs = [];
    for (const pg of it.pages) { await p.setContent(html(it, pg)); jpegs.push(await p.screenshot({ type: 'jpeg', quality: 70 })); }
    fs.writeFileSync(path.join(outDir, 'pdf', it.file), pdfFromJpegs(jpegs));
    if (it.idx % 100 === 0) console.log('generated', it.idx);
  }
  await b.close();
  const mf = path.join(outDir, 'manifest.json'); const prev = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf, 'utf8')) : [];
  const all = [...prev.filter((x) => !items.some((y) => y.idx === x.idx)), ...items.map(({ pages, ...rest }) => ({ ...rest, pages: pages.map(({ lines, ...q }) => q) }))].sort((a, b2) => a.idx - b2.idx);
  fs.writeFileSync(mf, JSON.stringify(all, null, 1));
  console.log('done', items.length, 'items,', items.reduce((s, x) => s + x.pages.length, 0), 'pages');
})();
