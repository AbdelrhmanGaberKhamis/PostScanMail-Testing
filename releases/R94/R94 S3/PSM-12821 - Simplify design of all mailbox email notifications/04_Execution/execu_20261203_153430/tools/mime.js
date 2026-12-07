// Tiny MIME parser: returns { headers, html, text, attachments:[{filename,contentType}] , inline:{cid:dataUri} }
const decQP = (s) => Buffer.from(s.replace(/=\r?\n/g, '').replace(/=([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16))), 'latin1');
function splitHead(buf) {
  const s = buf.toString('latin1'); let i = s.indexOf('\r\n\r\n'); let sep = 4;
  if (i < 0) { i = s.indexOf('\n\n'); sep = 2; }
  if (i < 0) return { head: s, body: Buffer.alloc(0) };
  return { head: s.slice(0, i), body: buf.slice(i + sep) };
}
function parseHeaders(head) {
  const h = {}; for (const line of head.replace(/\r?\n[ \t]+/g, ' ').split(/\r?\n/)) {
    const m = line.match(/^([^:]+):\s*(.*)$/); if (m) h[m[1].toLowerCase()] = m[2];
  } return h;
}
const param = (v, k) => { const m = (v || '').match(new RegExp(`${k}\\*?=\\s*"?([^";]+)"?`, 'i')); return m ? m[1] : ''; };
function decodeBody(body, h) {
  const enc = (h['content-transfer-encoding'] || '').toLowerCase().trim();
  if (enc === 'base64') return Buffer.from(body.toString('latin1').replace(/\s+/g, ''), 'base64');
  if (enc === 'quoted-printable') return decQP(body.toString('latin1'));
  return body;
}
function walk(buf, out) {
  const { head, body } = splitHead(buf); const h = parseHeaders(head);
  const ct = (h['content-type'] || 'text/plain').toLowerCase();
  if (!out.headers) out.headers = h;
  if (ct.startsWith('multipart/')) {
    const b = param(h['content-type'], 'boundary'); if (!b) return;
    const parts = body.toString('latin1').split('--' + b);
    for (const p of parts.slice(1)) { if (p.startsWith('--')) break; walk(Buffer.from(p.replace(/^\r?\n/, ''), 'latin1'), out); }
    return;
  }
  const data = decodeBody(body, h); const cs = /utf-?8/i.test(param(h['content-type'], 'charset')) || !param(h['content-type'], 'charset') ? 'utf8' : 'latin1';
  const disp = h['content-disposition'] || ''; const fname = param(disp, 'filename') || param(h['content-type'], 'name');
  const cid = (h['content-id'] || '').replace(/[<>]/g, '');
  if (cid && ct.startsWith('image/')) out.inline[cid] = `data:${ct.split(';')[0]};base64,${data.toString('base64')}`;
  if (fname && !/^inline/i.test(disp) || /^attachment/i.test(disp)) { out.attachments.push({ filename: fname, contentType: ct.split(';')[0], size: data.length }); return; }
  if (ct.startsWith('text/html') && !out.html) out.html = data.toString(cs);
  else if (ct.startsWith('text/plain') && !out.text) out.text = data.toString(cs);
}
module.exports = (buf) => { const out = { headers: null, html: '', text: '', attachments: [], inline: {} }; walk(buf, out); return out; };
