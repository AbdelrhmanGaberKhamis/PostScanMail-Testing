async page => { const p=page.context().pages()[0]; const rs=[]; p.on('response', async r=>{ if(r.request().method()!=='GET' && r.url().includes('ml-api')) rs.push(r.request().method()+' '+r.url().replace(/.*api\/v2/,'')+' '+r.status()+' '+(await r.text().catch(()=>'')).slice(0,300)); });
await p.goto('https://managerbeta.postscanmail.com/dashboard/customers/820503'); await p.waitForTimeout(8000);
await p.getByText('Reopen Account').first().click(); await p.waitForTimeout(3000);
const d=await p.evaluate(()=>document.querySelector('[role=dialog],.modal')?.innerText||'nodialog'); await p.screenshot({path:'C:/Users/abdel/PostScanMail-Testing/releases/R94/R94 S3/00_Sprint-Reports/09_Regression/Regression - Beta (R94 S2+S3)/execu_2026-12-02_16-12-41/browser-sessions/r01-12534-direct-close-161241-7d17/screenshots/r-tc-31a-reopen-dialog.png'});
return JSON.stringify({d,rs}); }
