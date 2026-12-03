async page => {
const ctx=page.context(); const A=await ctx.newPage(); const B=await ctx.newPage();
const rs=[]; for(const [n,p] of [['A',A],['B',B]]) p.on('response', async r=>{ if(r.url().includes('/actions/close')) rs.push(n+' '+r.request().method()+' '+r.status()+' '+(await r.text().catch(()=>'')).slice(0,300)); });
await A.goto('https://operatorbeta.postscanmail.com/customers/478453'); await B.goto('https://operatorbeta.postscanmail.com/customers/478453');
await A.getByRole('button',{name:'Close Account'}).waitFor({timeout:90000}); await B.getByRole('button',{name:'Close Account'}).waitFor({timeout:90000});
await A.screenshot({path:'C:/Users/abdel/PostScanMail-Testing/releases/R94/R94 S3/00_Sprint-Reports/09_Regression/Regression - Beta (R94 S2+S3)/execu_2026-12-02_16-12-41/browser-sessions/r01-12534-direct-close-161241-7d17/screenshots/r-tc-30a-tabA-before.png'});
await B.getByRole('button',{name:'Close Account'}).click(); await B.getByRole('dialog').getByRole('button',{name:'Close Account'}).dblclick(); await B.waitForTimeout(7000);
const tB=await B.evaluate(()=>document.body.innerText.match(/Account \[[^\]]*\][^\n]*/g)); await B.screenshot({path:'C:/Users/abdel/PostScanMail-Testing/releases/R94/R94 S3/00_Sprint-Reports/09_Regression/Regression - Beta (R94 S2+S3)/execu_2026-12-02_16-12-41/browser-sessions/r01-12534-direct-close-161241-7d17/screenshots/r-tc-30b-after-dblclick.png'});
await A.getByRole('button',{name:'Close Account'}).click(); await A.getByRole('dialog').getByRole('button',{name:'Close Account'}).click(); await A.waitForTimeout(6000);
const tA=await A.evaluate(()=>[...document.body.innerText.matchAll(/[^\n]*(closed|Closed)[^\n]*/g)].map(m=>m[0]).slice(0,6)); await A.screenshot({path:'C:/Users/abdel/PostScanMail-Testing/releases/R94/R94 S3/00_Sprint-Reports/09_Regression/Regression - Beta (R94 S2+S3)/execu_2026-12-02_16-12-41/browser-sessions/r01-12534-direct-close-161241-7d17/screenshots/r-tc-29-already-closed.png'});
return JSON.stringify({rs,tB,tA}); }
