// PSM-12734 item operations → cURL list (.txt) + Postman collection v2.1 (.json) in the story's 02_Test-Cases folder.
// node tools/build_12734_postman.js
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..');
const STORY = path.join(ROOT, 'releases', 'R94', 'R94 S2', fs.readdirSync(path.join(ROOT, 'releases', 'R94', 'R94 S2')).find((d) => d.startsWith('PSM-12734')));
const OUT = path.join(STORY, '02_Test-Cases');
const BASE = 'https://ml-api-beta.maillabs.com/api/v2';
const OPS = [
  ['Login (get token)', 'POST', '/users/actions/auth', { username: '{{email}}', password: '{{password}}', rememberMe: false, brand_id: 6, recaptcha_token: null }, false],
  ['Open & Scan', 'POST', '/items/actions/open', { ids: ['{{item_id}}'] }],
  ['Cancel Open & Scan', 'POST', '/items/actions/cancel-open', { ids: ['{{item_id}}'] }],
  ['Rescan', 'POST', '/items/actions/rescan', { rescan_items: [{ id: '{{item_id}}', rescan_type: '{{rescan_type}}', comment: 'qa' }] }],
  ['Cancel Rescan', 'POST', '/items/actions/cancel-rescan', { ids: ['{{item_id}}'] }],
  ['Pickup', 'POST', '/items/actions/pickup', { ids: ['{{item_id}}'] }],
  ['Cancel Pickup', 'POST', '/items/actions/cancel-pickup', { ids: ['{{item_id}}'] }],
  ['Discard (recycle)', 'POST', '/items/actions/recycle', { ids: ['{{item_id}}'], ddc: 0 }],
  ['Cancel Discard', 'POST', '/items/actions/cancel-recycle', { ids: ['{{item_id}}'] }],
  ['Shred', 'POST', '/items/actions/shred', { ids: ['{{item_id}}'], ddc: 0 }],
  ['Cancel Shred', 'POST', '/items/actions/cancel-shred', { ids: ['{{item_id}}'] }],
  ['Return to Sender', 'POST', '/items/actions/return', { ids: ['{{item_id}}'], comment: 'qa' }],
  ['Transfer', 'POST', '/items/actions/transfer', { ids: ['{{item_id}}'], to_user_id: '{{to_user_id}}', comment: 'qa' }],
  ['Consolidate (mark)', 'PATCH', '/items/actions/mark-for-consolidation', { ids: ['{{item_id}}'] }],
  ['Unmark from consolidation', 'PATCH', '/items/actions/unmark-from-consolidation', { ids: ['{{item_id}}'] }],
  ['Add shipping address', 'POST', '/users/{{user_id}}/shipment-destinations', { first_name: 'QA', shipment_destination_phone: '2025550177', country_code: 'US', zip_code: '78701', state: 'TX', city: 'Austin', address1: '100 Congress Ave' }],
  ['Forward (ship)', 'POST', '/items/actions/ship', { destination_id: '{{destination_id}}', is_insured: 0, method_id: 106, ddc: 0, insurance: 0, is_documents_only: 0, ids: ['{{item_id}}'] }],
  ['AI Summary (request)', 'POST', '/items/{{item_id}}/content-ai-summaries/actions/request', null],
  ['AI Summary (retry)', 'POST', '/items/{{item_id}}/content-ai-summaries/actions/retry', null],
  ['AI Summary (resummarize)', 'POST', '/items/{{item_id}}/content-ai-summaries/actions/resummarize', null],
  ['Delete Scanned Copy', 'POST', '/items/actions/delete-digital', { ids: ['{{item_id}}'] }],
  ['Email as PDF', 'POST', '/items/{{item_id}}/actions/email', { aliases: ['{{alias_id}}'], to_email: '{{email}}', subject: 'Mail item', message: 'qa' }],
  ['Download content', 'POST', '/items/{{item_id}}/actions/download', {}],
  ['Download file name', 'GET', '/items/{{item_id}}/actions/download-file-name?use_ai_generated_filename=0', null],
  ['Star (favorite)', 'PATCH', '/items/actions/mark', { ids: ['{{item_id}}'] }],
  ['Unstar', 'PATCH', '/items/actions/unmark', { ids: ['{{item_id}}'] }],
  ['Move to folder', 'POST', '/items/actions/move?user_folder_id={{folder_id}}&ids[]={{item_id}}', {}],
  ['Restore from Trash', 'POST', '/items/actions/restore-trashed', { ids: ['{{item_id}}'] }],
  ['Delete permanently', 'DELETE', '/items/actions/delete-permanent', { ids: ['{{item_id}}'] }],
  ['Mark as read', 'POST', '/items/{{item_id}}/actions/read', null],
  ['Item history', 'GET', '/items/{{item_id}}/actions/history?page=1', null],
  ['Items list (Inbox)', 'GET', '/items?page=1&is_trashed=0', null],
];
// numeric placeholders must stay JSON numbers in Postman: write "{{x}}" then unquote ids
const bodyStr = (b) => JSON.stringify(b).replace(/"(\{\{(item_id|to_user_id|destination_id|alias_id|rescan_type)\}\})"/g, '$1');
const curl = ([name, m, p, b, auth = true]) => `# ${name}\ncurl --location --request ${m} '${BASE}${p}' \\\n  --header 'Accept: application/json' \\\n  --header 'Content-Type: application/json'${auth ? " \\\n  --header 'Authorization: Bearer {{token}}'" : ''}${b !== null ? ` \\\n  --data-raw '${bodyStr(b)}'` : ''}\n`;
fs.writeFileSync(path.join(OUT, 'PSM-12734_item-operations_curl.txt'), `# PSM-12734 – Mailbox item operations (beta). Replace {{token}} / {{item_id}} … or import the Postman collection next to this file.\n# Prestage: replace ml-api-beta with ml-api-prestage.\n\n${OPS.map(curl).join('\n')}`);
const url = (p) => { const [pp, q] = p.split('?'); return { raw: '{{baseUrl}}' + p, host: ['{{baseUrl}}'], path: pp.replace(/^\//, '').split('/'), ...(q ? { query: q.split('&').map((kv) => { const [key, value] = kv.split('='); return { key, value }; }) } : {}) }; };
const coll = { info: { name: 'PSM-12734 – Mailbox item operations', schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json', description: 'Item operations used to test PSM-12734 (beta). Run "Login (get token)" first; it stores {{token}}.' },
  variable: [['baseUrl', BASE], ['email', 'qa.psm12734.pickup@softxpertdev.com'], ['password', '12345678'], ['token', ''], ['item_id', '6186376'], ['user_id', '806751'], ['to_user_id', '0'], ['destination_id', '106802'], ['alias_id', '837612'], ['folder_id', '0'], ['rescan_type', '1']].map(([key, value]) => ({ key, value })),
  item: OPS.map(([name, m, p, b, auth = true]) => ({ name, ...(name.startsWith('Login') ? { event: [{ listen: 'test', script: { type: 'text/javascript', exec: ['const j = pm.response.json();', 'const t = (j.data && j.data.token) || j.data;', "if (typeof t === 'string') pm.collectionVariables.set('token', t);"] } }] } : {}),
    request: { method: m, header: [{ key: 'Accept', value: 'application/json' }, { key: 'Content-Type', value: 'application/json' }, ...(auth ? [{ key: 'Authorization', value: 'Bearer {{token}}' }] : [])], ...(b !== null ? { body: { mode: 'raw', raw: bodyStr(b), options: { raw: { language: 'json' } } } } : {}), url: url(p) } })) };
fs.writeFileSync(path.join(OUT, 'PSM-12734_item-operations.postman_collection.json'), JSON.stringify(coll, null, 2));
console.log('wrote', OPS.length, 'requests to', OUT);
