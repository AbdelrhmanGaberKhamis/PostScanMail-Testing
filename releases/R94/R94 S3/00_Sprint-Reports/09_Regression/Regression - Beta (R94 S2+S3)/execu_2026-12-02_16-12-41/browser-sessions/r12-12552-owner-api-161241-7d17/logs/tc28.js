const B='https://ml-api-beta.maillabs.com/api/v2';const url=B+'/items/6184232/content-ai-summaries/actions/request';
const fs=require('fs');
(async()=>{
 const call=async(l,h)=>{const r=await fetch(url,{method:'POST',headers:{Accept:'application/json',...h}});console.log(l,r.status,(await r.text()).slice(0,200));};
 await call('no-auth',{});
 // get a token, logout, reuse
 const r=await fetch(B+'/users/actions/auth',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({username:'abdelrhman@softxpertdev.com',password:'12345678',rememberMe:false,brand_id:6,recaptcha_token:null})});
 const j=await r.json();const t=typeof j.data==='string'?j.data:j.data.token;
 for(const p of ['/users/actions/logout','/users/actions/signout']){const lo=await fetch(B+p,{method:'POST',headers:{Authorization:'Bearer '+t,Accept:'application/json'}});console.log('logout',p,lo.status);if(lo.status===200)break;}
 await call('logged-out-token',{Authorization:'Bearer '+t});
 await call('malformed',{Authorization:'Bearer abc123'});
})();
