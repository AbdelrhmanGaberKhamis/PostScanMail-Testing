// BrowserStack App Automate iOS driver (W3C REST via fetch). Keys from .env, never printed.
// node tools/bs_ios.js start "<build>" "<name>"  -> prints session id (saved to .bs_session)
// node tools/bs_ios.js <cmd> ...   cmds: shot <file> | src [maxChars] | tap <using> <value> | type <using> <value> <text> | tapxy x y | back | status <passed|failed> <reason> | stop
const fs = require('fs'); const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter(l => /^[A-Z_]+=/.test(l)).map(l => [l.split('=')[0], l.slice(l.indexOf('=') + 1)]));
const AUTH = 'Basic ' + Buffer.from(env.BROWSERSTACK_USERNAME + ':' + env.BROWSERSTACK_ACCESS_KEY).toString('base64');
const HUB = 'https://hub-cloud.browserstack.com/wd/hub'; const SF = '.bs_session';
const call = async (m, path, body) => { let r; for (let i = 0; i < 4; i++) { try { r = await fetch(HUB + path, { method: m, headers: { Authorization: AUTH, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); break; } catch (e) { if (i === 3) throw e; await new Promise(z => setTimeout(z, 2000)); } } const j = await r.json().catch(() => ({})); return j.value; };
const [cmd, ...a] = process.argv.slice(2); const sid = () => fs.readFileSync(SF, 'utf8').trim(); const S = (p) => `/session/${sid()}${p}`;
const find = async (using, value) => { const v = await call('POST', S('/element'), { using, value }); const id = v && (v['element-6066-11e4-a52e-4a6f-a52e-4a6f'] || v.ELEMENT || Object.values(v)[0]); if (!id || typeof id !== 'string') throw new Error('not found: ' + using + ' ' + value + ' ' + JSON.stringify(v).slice(0, 200)); return id; };
(async () => {
  try {
    if (cmd === 'start') {
      const caps = { platformName: 'iOS', 'appium:automationName': 'XCUITest', 'appium:app': process.env.BS_APP || 'mailbox-ios-test-5.11-992',
        'bstack:options': { deviceName: process.env.BS_DEVICE || 'iPhone 15', osVersion: process.env.BS_OS || '17', projectName: 'PMM - Mailbox iOS', buildName: a[0] || 'QA iOS smoke', sessionName: a[1] || 'smoke', debug: true, networkLogs: true, appiumVersion: '2.6.0', idleTimeout: 300 } };
      const r = await fetch(HUB + '/session', { method: 'POST', headers: { Authorization: AUTH, 'Content-Type': 'application/json' }, body: JSON.stringify({ capabilities: { alwaysMatch: caps, firstMatch: [{}] } }) });
      const j = await r.json(); const id = j.value?.sessionId || j.sessionId; if (!id) throw new Error(JSON.stringify(j).slice(0, 500)); fs.writeFileSync(SF, id); console.log(JSON.stringify({ ok: true, session: id })); return;
    }
    if (cmd === 'shot') { const v = await call('GET', S('/screenshot')); fs.writeFileSync(a[0], Buffer.from(v, 'base64')); console.log(JSON.stringify({ ok: true, file: a[0] })); return; }
    if (cmd === 'src') { const x = await call('GET', S('/source')); const out = []; for (const m of x.matchAll(/<XCUIElementType(\w+)([^>]*)>/g)) { const at = Object.fromEntries([...m[2].matchAll(/(\w+)="([^"]*)"/g)].map(q => [q[1], q[2]])); if (at.visible !== 'true') continue; const t = at.label || at.name || at.value; if (!t && !/TextField|Button/.test(m[1])) continue; out.push(`${m[1]} "${t || ''}"${at.value && at.value !== t ? ' v=' + at.value : ''} @${at.x},${at.y} ${at.width}x${at.height}`); } console.log([...new Set(out)].join(String.fromCharCode(10)).slice(0, +a[0] || 6000)); return; }
    if (cmd === 'tap') { const id = await find(a[0], a[1]); await call('POST', S(`/element/${id}/click`), {}); console.log(JSON.stringify({ ok: true })); return; }
    if (cmd === 'type') { const id = await find(a[0], a[1]); await call('POST', S(`/element/${id}/click`), {}); await call('POST', S(`/element/${id}/clear`), {}); const t = a[2] === '@PW' ? (env.PSM_TEST_IOS_PASSWORD || '12345678') : a[2]; await call('POST', S(`/element/${id}/value`), { text: t }); console.log(JSON.stringify({ ok: true })); return; }
    if (cmd === 'tapxy') { await call('POST', S('/actions'), { actions: [{ type: 'pointer', id: 'f', parameters: { pointerType: 'touch' }, actions: [{ type: 'pointerMove', duration: 0, x: +a[0], y: +a[1] }, { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 100 }, { type: 'pointerUp', button: 0 }] }] }); console.log(JSON.stringify({ ok: true })); return; }
    if (cmd === 'status') { await call('POST', S('/execute/sync'), { script: 'browserstack_executor: ' + JSON.stringify({ action: 'setSessionStatus', arguments: { status: a[0], reason: a[1] || '' } }), args: [] }); console.log(JSON.stringify({ ok: true })); return; }
    if (cmd === 'stop') { await call('DELETE', S('')); fs.unlinkSync(SF); console.log(JSON.stringify({ ok: true })); return; }
    console.log('unknown cmd');
  } catch (e) { console.log(JSON.stringify({ ok: false, error: e.message })); }
})();
