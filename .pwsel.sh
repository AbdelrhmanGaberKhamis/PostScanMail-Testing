S=bulk-143556-9fbe; P="npx playwright-cli -s=$S"
sel(){ for b in "$@"; do $P run-code "async page => { const r = page.locator('[title=\"$b\"]').first().locator('xpath=ancestor::*[.//*[@title=\"Not Selected\" or @title=\"Selected\"]][1]'); await r.locator('[title=\"Not Selected\"]').first().click(); }" 2>&1 | grep -iE "error|timeout" ; done; }
txt(){ $P eval "document.body.innerText" 2>&1 | sed -n 's/^"//p'; }
L="$(cat /c/Users/abdel/PostScanMail-Testing/.pwL)"
hc(){ tag=$1; shift; for id in "$@"; do MSYS_NO_PATHCONV=1 node tools/psm_op.js user:qa.psm12734.multi@softxpertdev.com GET "/items/$id/actions/history?page=1" > "$L/logs/hist-$tag-$id.log" 2>&1; node -e "const t=require('fs').readFileSync(process.argv[1],'utf8');try{const j=JSON.parse(t.slice(t.indexOf('{')));const d=j.data.data;console.log(process.argv[2],'n='+j.data.data.length,'latest='+d[0].status.code+'@'+d[0].created_at+' op='+d[0].mail_operation.operation_id)}catch(e){console.log(process.argv[2],'ERR',t.slice(0,80))}" "$L/logs/hist-$tag-$id.log" $id; done; }
btn(){ $P run-code "async page => { await page.getByText('$1',{exact:true}).locator('visible=true').first().click(); }" 2>&1 | grep -iE "error|timeout"; }
dlg(){ $P eval "(document.body.innerText.match(/(Please Confirm|Action Not Allowed)[\s\S]{0,500}/)||[''])[0]" 2>&1 | sed -n '/Result/{n;p}'; }
clr(){ $P run-code "async page => { for (const e of await page.locator('[title=\"Selected\"]').all()) { await e.click(); } }" 2>&1 | grep -iE "error|timeout"; }
hc () 
{ 
    tag=$1;
    shift;
    for id in "$@";
    do
        MSYS_NO_PATHCONV=1 node tools/psm_op.js user:qa.psm12734.multi@softxpertdev.com GET "/items/$id/actions/history?page=1" > "$L/logs/hist-$tag-$id.log" 2>&1;
        node .hc.js "$L/logs/hist-$tag-$id.log" $id;
    done
}
clr(){ $P run-code "async page => { await page.getByText(/mail items? selected/).locator('xpath=..').locator('i,svg,span,img').last().click({timeout:5000}).catch(()=>{}); }" 2>&1 | grep -iE "error"; $P snapshot 2>&1 | grep -m1 -E "items? selected"; }
tb(){ ref=$($P snapshot 2>&1 | grep -m1 -E "generic \[ref=e[0-9]+\]: $1\$" | sed -n 's/.*\[ref=\(e[0-9]*\)\].*/\1/p'); echo "ref=$ref"; $P click $ref >/dev/null 2>&1; }
