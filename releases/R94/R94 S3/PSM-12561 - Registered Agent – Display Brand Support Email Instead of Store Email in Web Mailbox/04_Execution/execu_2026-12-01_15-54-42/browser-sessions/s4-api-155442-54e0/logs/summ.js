const t=require('fs').readFileSync(process.argv[2],'utf8');const m=t.match(/(\d{3}) (\{[\s\S]*\})/);console.log('HTTP',m[1]);const j=JSON.parse(m[2]);
if(j.errors){console.log(JSON.stringify(j.errors));process.exit()}
const d=j.data.data||j.data;console.log('status',j.status,'rows',d.length,'total',j.data.total,'last_page',j.data.last_page);
d.filter(r=>[600811].includes(r.account_store_subscription?.account_id)).forEach(r=>{const a=r.account_store_subscription,s=a.store||{};console.log('row',r.id,'acct',a.account_id,'instore',a.instore_id,'| store.support_email',s.support_email,'| has brand_store key',('brand_store' in s),'|',JSON.stringify(s.brand_store&&{id:s.brand_store.id,support_email:s.brand_store.support_email}))});
console.log('any row with brand_store key:',d.some(r=>r.account_store_subscription?.store&&'brand_store' in r.account_store_subscription.store),'| any row store present:',d.some(r=>r.account_store_subscription?.store))
