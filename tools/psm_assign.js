// Assign pending ops to a customer: node tools/psm_assign.js <operatorEmail> <site> <searchName> <opId,opId,...>
const B = 'https://ml-api-beta.maillabs.com/api/v2';
const [email, site, name, ops] = process.argv.slice(2);
(async () => {
  const a = await (await fetch(B + '/operators/actions/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, password: '12345678', rememberMe: false }) })).json();
  const H = { Authorization: 'Bearer ' + a.data, Accept: 'application/json', 'Content-Type': 'application/json' };
  const al = (await (await fetch(`${B}/service-sites/${site}/users-aliases?per_page=20&search=${encodeURIComponent(name)}`, { headers: H })).json()).data.data;
  if (al.length !== 1) { console.log('ALIASES', al.map((x) => `${x.id}/${x.user_id}/${x.full_name}`).join(' ; ')); if (!al.length) return; }
  const { id: aliasId, user_id: userId } = al[0];
  for (const op of ops.split(',').map(Number)) {
    const l = await fetch(`${B}/operations/actions/lock`, { method: 'POST', headers: H, body: JSON.stringify({ ids: [op], paginate: false }) });
    const c = await fetch(`${B}/operations/actions/complete-assign`, { method: 'POST', headers: H, body: JSON.stringify({ ids: [op], user_id: userId, user_alias_id: aliasId, carrier_ids: [1] }) });
    console.log(name, 'op', op, 'lock', l.status, 'assign', c.status, c.status !== 200 ? (await c.text()).slice(0, 200) : '');
  }
})();
