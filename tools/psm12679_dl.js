// PSM-12679: download a mail item's PDF through the Mailbox API (same call as the web app), never prints the token.
// node tools/psm12679_dl.js <customerEmail> <itemId> <searchable 1|0|-> <cover 1|0|-> <outFile> [tokenOverride=none|bad]
// Prints: status, content-type, content-disposition, bytes (+ error body when not 200).
const B = process.env.PSM_API || 'https://ml-api-beta.maillabs.com/api/v2'; const fs = require('fs');
const [email, id, searchable, cover, out, tokMode] = process.argv.slice(2);
(async () => {
  let tok = 'x';
  if (tokMode !== 'none' && tokMode !== 'bad') {
    const j = await (await fetch(B + '/users/actions/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ username: email, password: process.env.PSM_PW || '12345678', rememberMe: false, brand_id: 6, recaptcha_token: null }) })).json();
    tok = j.data?.token; if (!tok) { console.log('login failed', JSON.stringify(j).slice(0, 200)); return; }
  }
  const H = { Accept: 'application/json, application/pdf, */*', 'Content-Type': 'application/json' };
  if (tokMode !== 'none') H.Authorization = 'Bearer ' + (tokMode === 'bad' ? 'abc' : tok);
  const body = { use_ai_generated_filename: 0 }; if (cover !== '-') body.include_cover_image = cover === '1'; if (searchable !== '-') body.searchable_pdf = searchable === '1';
  const t0 = new Date().toISOString();
  const r = await fetch(`${B}/items/${id}/actions/download`, { method: 'POST', headers: H, body: JSON.stringify(body) });
  const buf = Buffer.from(await r.arrayBuffer());
  console.log(`${t0} POST /items/${id}/actions/download ${JSON.stringify(body)} -> ${r.status} type=${r.headers.get('content-type')} disp=${r.headers.get('content-disposition')} bytes=${buf.length}${r.status !== 200 ? ' body=' + buf.toString().slice(0, 300) : ''}`);
  if (r.status === 200 && out) fs.writeFileSync(out, buf);
})();
