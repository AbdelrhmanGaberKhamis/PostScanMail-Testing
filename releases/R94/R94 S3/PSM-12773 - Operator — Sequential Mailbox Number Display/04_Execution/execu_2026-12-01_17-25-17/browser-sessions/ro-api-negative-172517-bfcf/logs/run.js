const fs=require('fs');const B='https://ml-api-beta.maillabs.com/api/v2';
const out=process.argv[2];const L=[];
async function login(email,user){const r=await fetch(B+(user?'/users/actions/auth':'/operators/actions/auth'),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(user?{username:email,password:'12345678',rememberMe:true,brand_id:6,recaptcha_token:null}:{email,password:'12345678',rememberMe:true})});const j=await r.json();return typeof j.data==='string'?j.data:j.data?.token;}
async function req(name,method,p,tok,form){const h={Accept:'application/json'};if(tok)h.Authorization='Bearer '+tok;let body;if(form){body=new FormData();for(const [k,v] of form)body.append(k,v);}
const t0=Date.now();let r,txt;try{r=await fetch(B+p,{method,headers:h,body});txt=await r.text();}catch(e){r={status:'ERR'};txt=String(e)}
const ms=Date.now()-t0;const line=`${new Date().toISOString()} | ${name} | ${method} ${p} | ${r.status} | ${ms}ms | ${txt.slice(0,350).replace(/\s+/g,' ')}`;console.log(line);L.push(line);return {s:r.status,t:txt};}
(async()=>{
const a=await login('anaheim-admin@softxpertdev.com'),al=await login('albuquerque-admin@softxpertdev.com'),np=await login('qa.psm12419.op@softxpertdev.com'),cu=await login('abdelrhman@softxpertdev.com',true);
console.log('tokens',!!a,!!al,!!np,!!cu);
const rng=[['_method','PUT'],['mailbox_ranges_from[]','21'],['mailbox_ranges_to[]','28']];
await req('TC34a','GET','/stores/6/next-mailbox-number');
await req('TC34b','GET','/stores/6/next-mailbox-number','invalid');
await req('TC34c','GET','/stores/6?with_extra_details=1');
await req('TC34d','POST','/stores/6',null,rng);
await req('TC34e-verify','GET','/stores/6?with_extra_details=1',a);
await req('TC35a','GET','/stores/920/next-mailbox-number',a);
await req('TC35b','GET','/stores/1146/next-mailbox-number',a);
await req('TC35c','GET','/stores/920?with_extra_details=1',a);
await req('TC35d','POST','/stores/920',a,[['_method','PUT'],['mailbox_ranges_from[]','1'],['mailbox_ranges_to[]','5']]);
await req('TC35e-verify','GET','/stores/920?with_extra_details=1',al);
await req('C1-customer','GET','/stores/6/next-mailbox-number',cu);
await req('C2-nonadmin','GET','/stores/6/next-mailbox-number',np);
await req('C3-missing','GET','/stores/99999999/next-mailbox-number',a);
await req('C3-abc','GET','/stores/abc/next-mailbox-number',a);
for(const m of ['POST','PUT','DELETE'])await req('C4-'+m,m,'/stores/6/next-mailbox-number',a);
for(let i=0;i<3;i++)await req('C5-'+i,'GET','/stores/6/next-mailbox-number',a);
await req('C6-after','GET','/stores/6?with_extra_details=1',a);
fs.writeFileSync(out,L.join('\n'));
})();
