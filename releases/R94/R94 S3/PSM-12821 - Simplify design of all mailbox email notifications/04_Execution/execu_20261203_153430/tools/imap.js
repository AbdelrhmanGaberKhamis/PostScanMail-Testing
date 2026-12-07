// Minimal IMAP client. Usage:
//   node imap.js <envfile> headers <out.json>          -> [{uid,subject,to,from,date}]
//   node imap.js <envfile> fetch <uid,uid,...> <outdir> -> <outdir>/<uid>.eml
const tls = require('tls');
const fs = require('fs');
const path = require('path');
const [envFile, cmd, a1, a2] = process.argv.slice(2);
const env = {};
for (const l of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
  const m = l.match(/^([A-Z_0-9]+)=(.*)$/); if (!m) continue;
  let v = m[2].trim(); if (/^'.*'$|^".*"$/.test(v)) v = v.slice(1, -1); env[m[1]] = v;
}
const sock = tls.connect({ host: 'mail.softxpertdev.com', port: 993, servername: 'mail.softxpertdev.com' });
let buf = Buffer.alloc(0); let n = 0; let pending = null;
sock.on('data', (d) => { buf = Buffer.concat([buf, d]); if (pending) pending(); });
function cmdRun(c) {
  const tag = 'A' + (++n);
  return new Promise((resolve, reject) => {
    pending = () => {
      const s = buf.toString('latin1');
      const re = new RegExp(`(^|\\r\\n)${tag} (OK|NO|BAD)[^\\r\\n]*\\r\\n`);
      const m = s.match(re);
      if (m) { const end = m.index + m[0].length; const out = buf.slice(0, end); buf = buf.slice(end); pending = null;
        if (m[2] !== 'OK') reject(new Error(`${c.split(' ')[0]} failed: ${m[0].trim()}`)); else resolve(out); }
    };
    sock.write(`${tag} ${c}\r\n`); pending();
  });
}
// parse "* n FETCH (UID x BODY[...] {len}\r\n<literal>)" blocks
function literals(out) {
  const res = []; let i = 0; const s = out.toString('latin1');
  const re = /\* \d+ FETCH \(([^{]*)\{(\d+)\}\r\n/g; let m;
  while ((m = re.exec(s))) {
    const uid = (m[1].match(/UID (\d+)/) || [])[1];
    const start = m.index + m[0].length; const len = +m[2];
    res.push({ uid, data: out.slice(start, start + len) });
    re.lastIndex = start + len;
  }
  return res;
}
function decodeMime(v) {
  return v.replace(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=/g, (_, cs, enc, txt) => {
    const b = enc.toUpperCase() === 'B' ? Buffer.from(txt, 'base64') : Buffer.from(txt.replace(/_/g, ' ').replace(/=([0-9A-F]{2})/gi, (x, h) => String.fromCharCode(parseInt(h, 16))), 'latin1');
    return b.toString(/utf-?8/i.test(cs) ? 'utf8' : 'latin1');
  }).replace(/\?=\s+=\?/g, '');
}
(async () => {
  sock.once('secureConnect', () => {});
  await new Promise((r) => { pending = () => { if (/\r\n$/.test(buf.toString())) { buf = Buffer.alloc(0); pending = null; r(); } }; });
  const q = (x) => '"' + x.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
  await cmdRun(`LOGIN ${q(env.CATCHALL_EMAIL)} ${q(env.CATCHALL_PASSWORD)}`);
  await cmdRun('EXAMINE ' + (process.env.FOLDER || 'INBOX'));
  if (cmd === 'list') {
    const o = (await cmdRun('LIST "" "*"')).toString();
    const folders = [...o.matchAll(/\* LIST \([^)]*\) "[^"]*" "?([^"\r\n]+)"?/g)].map((x) => x[1]);
    for (const f of folders) { const s = (await cmdRun(`STATUS "${f}" (MESSAGES)`)).toString(); console.log(s.split('\r\n')[0]); }
  } else if (cmd === 'headers') {
    const out = await cmdRun('UID FETCH 1:* (UID BODY.PEEK[HEADER.FIELDS (SUBJECT TO DATE FROM)])');
    const rows = literals(out).map(({ uid, data }) => {
      const h = data.toString('utf8').replace(/\r\n[ \t]+/g, ' ');
      const g = (k) => decodeMime(((h.match(new RegExp(`^${k}:\\s*(.*)$`, 'im')) || [])[1] || '').trim());
      return { uid: +uid, subject: g('Subject'), to: g('To'), from: g('From'), date: g('Date') };
    });
    fs.writeFileSync(a1, JSON.stringify(rows, null, 1)); console.log(rows.length + ' headers');
  } else if (cmd === 'fetch') {
    fs.mkdirSync(a2, { recursive: true });
    const uids = (fs.existsSync(a1) ? fs.readFileSync(a1, 'utf8') : a1).split(/[,\s]+/).filter(Boolean)
      .filter((u) => !fs.existsSync(path.join(a2, u + '.eml')));
    let got = 0;
    for (let i = 0; i < uids.length; i += 50) {
      const out = await cmdRun(`UID FETCH ${uids.slice(i, i + 50).join(',')} (UID BODY.PEEK[])`);
      for (const l of literals(out)) { fs.writeFileSync(path.join(a2, l.uid + '.eml'), l.data); got++; }
    }
    console.log('fetched ' + got + ' of ' + uids.length);
  }
  await cmdRun('LOGOUT').catch(() => {}); sock.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
