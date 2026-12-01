const B='https://ml-api-beta.maillabs.com/api/v2';
(async()=>{
const lg=async(e)=>{const r=await fetch(B+'/operators/actions/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:e,password:'12345678',rememberMe:true})});const j=await r.json();return j.data?.token||j.data};
for(const [e,id] of [['anaheim-admin@softxpertdev.com',6],['albuquerque-admin@softxpertdev.com',920]]){
const t=await lg(e);const r=await fetch(B+'/stores/'+id+'?with_extra_details=1',{headers:{Authorization:'Bearer '+t,Accept:'application/json'}});const j=await r.json();const d=j.data;
console.log(id,JSON.stringify(Object.fromEntries(Object.entries(d).filter(([k])=>/mailbox|range/i.test(k)))).slice(0,500));}
for(const u of ['/stores/6?with_extra_details=1','/stores/6','/stores/6?with_extra_details=1&x=1']){const r=await fetch(B+u,{headers:{Accept:'application/json'}});console.log(u,r.status,(await r.text()).slice(0,200));}
})();
