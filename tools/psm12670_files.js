// PSM-12670: generate image-only test PDFs/JPGs (no text layer, OCR must read pixels) into the story's 02_Test-Cases/test-files.
// node tools/psm12670_files.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'releases', 'R95', 'R95 S1', 'PSM-12670 - Make Previously Scanned Mail Content Searchable', '02_Test-Cases', 'test-files');
fs.mkdirSync(OUT, { recursive: true });

// name, pages, { pageNo: [words...] }, extra
const P = (name, pages, kw = {}) => ({ name, pages, kw });
const SPEC = [
  P('H1_historyoak_3p', 3, { 2: ['HISTORYOAK'] }),
  P('HAUTO_autostart_2p', 2, { 1: ['AUTOSTART'] }),
  P('HMULTI_a_cedarfall_2p', 2, { 1: ['CEDARFALL'] }),
  P('HMULTI_b_cedarfall_4p', 4, { 2: ['CEDARFALL'], 4: ['CEDARFALL'] }),
  P('HSA_limearch_2p', 2, { 1: ['LIMEARCH'] }),
  P('HSHK_shredkeep_2p', 2, { 1: ['SHREDKEEP'] }),
  P('HSHD_shredgone_2p', 2, { 1: ['SHREDGONE'] }),
  P('HPU_pickupelm_2p', 2, { 1: ['PICKUPELM'] }),
  P('HTR_frostgone_2p', 2, { 1: ['FROSTGONE'] }),
  P('HRET_returnpine_2p', 2, { 1: ['RETURNPINE'] }),
  P('N1_newlane_2p', 2, { 1: ['NEWLANE'] }),
  P('HHARD_b_afterhard_2p', 2, { 1: ['AFTERHARD'] }),
  P('HHARD_a_hardlark_2p', 2, { 1: ['HARDLARK'] }), // truncated below → corrupt
  P('HNEXT_nextvalid_2p', 2, { 1: ['NEXTVALID'] }),
  P('H99_ninetynine_99p', 99, { 99: ['NINETYNINE'] }),
  P('H100_onehundred_100p', 100, { 100: ['ONEHUNDRED'] }),
  P('HSPLIT_a_splitlimit_60p', 60, { 1: ['SPLITLIMIT'] }),
  P('HSPLIT_b_40p', 40, {}),
  P('HSPLIT99_a_splitok_60p', 60, { 1: ['SPLITOK'] }),
  P('HSPLIT99_b_39p', 39, {}),
  P('HAR_arabic_3p', 3, { 2: ['مستند اختبار تاريخي'] }),
  P('HMIX_mixed_2p', 2, { 1: ['MAPLEGROVE', 'شجرة القيقب'], 2: ['Château Élysée'] }),
  P('HOFF_offswitch_2p', 2, { 2: ['OFFSWITCH'] }),
  P('HSWOFF_swoff_1p', 1, { 1: ['SWOFFROW'] }),
  P('HLANE_histlane_1p', 1, { 1: ['HISTLANE'] }),
  P('NLANE_2p', 2, { 1: ['NEWLANEB'] }),
  P('NPRIO_1p', 1, { 1: ['PRIORITYNEW'] }),
  P('NOS_2p', 2, { 1: ['NOSCAN'] }),
  P('NRS_2p', 2, { 1: ['NRESCAN'] }),
  P('HRS_old_oldbirch_2p', 2, { 1: ['OLDBIRCH'] }),
  P('HRS_new_newbirch_2p', 2, { 2: ['NEWBIRCH'] }),
  P('HPENDV_pendinglark_2p', 2, { 1: ['PENDINGLARK'] }),
  P('HSECRET_secretword_2p', 2, { 1: ['SECRETWORD'] }),
  P('NEM_1p', 1, { 1: ['EMAILCHECK'] }),
  P('HARB_1p', 1, { 1: ['HARBORLINE'] }),
  P('SUSP_suspendoak_2p', 2, { 1: ['SUSPENDOAK'] }),
  P('DEACT_deactfern_2p', 2, { 1: ['DEACTFERN'] }),
  P('CLOSED1_closedash_2p', 2, { 1: ['CLOSEDASH'] }),
  P('REOPEN1_reopenash_2p', 2, { 1: ['REOPENASH'] }),
  P('REOPEN2_deletedash_2p', 2, { 1: ['DELETEDASH'] }),
  P('CLOSE2_closemid_1p', 1, { 1: ['CLOSEMID'] }),
  P('BULK_bulkrow_1p', 1, { 1: ['BULKROW'] }),
];

const pageHtml = (doc, n, total, words) => `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0;width:816px;height:1056px;font-family:Arial,'Segoe UI',Tahoma,sans-serif;background:#fff;color:#111}
  .h{padding:48px 64px 0;font-size:22px;font-weight:bold} .s{padding:6px 64px;font-size:16px;color:#333}
  .k{padding:40px 64px;font-size:40px;font-weight:bold;letter-spacing:2px} p{padding:0 64px;font-size:18px;line-height:1.6}
</style></head><body>
<div class="h">QA TEST DOCUMENT ${doc}</div><div class="s">Page ${n} of ${total} — historical OCR test (PSM-12670)</div>
${(words || []).map((w) => `<div class="k" dir="auto">${w}</div>`).join('')}
<p>This notice is a test letter used to check that previously scanned mail content becomes searchable. It contains no personal data.</p>
<p>Reference ${doc}-${n}. Please keep this notice for your records.</p></body></html>`;

(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const pg = await b.newPage({ viewport: { width: 816, height: 1056 } });
  const shot = async (doc, n, total, words) => {
    await pg.setContent(pageHtml(doc, n, total, words)); return (await pg.screenshot({ type: 'jpeg', quality: 70 })).toString('base64');
  };
  for (const s of SPEC) {
    const imgs = [];
    for (let i = 1; i <= s.pages; i++) imgs.push(await shot(s.name.split('_')[0], i, s.pages, s.kw[i]));
    const html = `<!doctype html><html><head><style>@page{size:8.5in 11in;margin:0}body{margin:0}img{width:8.5in;height:11in;display:block;page-break-after:always}</style></head><body>${imgs.map((d) => `<img src="data:image/jpeg;base64,${d}">`).join('')}</body></html>`;
    await pg.setContent(html, { waitUntil: 'load' });
    let pdf = await pg.pdf({ width: '8.5in', height: '11in', printBackground: true });
    if (s.name.startsWith('HHARD_a')) pdf = pdf.subarray(0, Math.floor(pdf.length / 2)); // corrupt (truncated) PDF → Hard failure
    fs.writeFileSync(path.join(OUT, `${s.name}.pdf`), pdf);
    console.log(s.name, s.pages, 'p', (pdf.length / 1024).toFixed(0), 'KB');
  }
  // JPG content for H-IMG
  await pg.setViewportSize({ width: 816, height: 1056 });
  await pg.setContent(pageHtml('HIMG', 1, 1, ['GREENMEADOW']));
  fs.writeFileSync(path.join(OUT, 'HIMG_greenmeadow.jpg'), await pg.screenshot({ type: 'jpeg', quality: 80 }));
  console.log('HIMG_greenmeadow.jpg');
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
