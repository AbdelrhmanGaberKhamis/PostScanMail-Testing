const fs=require('fs');
for(const f of process.argv.slice(2)){
 const t=fs.readFileSync(f,'utf8'); const i=t.indexOf('\n{'); const j=JSON.parse(t.slice(i+1)); const d=j.data;
 const lmo=d.last_mail_operation||{}; const acc=(d.user&&d.user.account)||{}; const sub=acc.latest_account_store_subscription||{};
 console.log(JSON.stringify({barcode:d.barcode,last_mail_operation_id:d.last_mail_operation_id,lmo:{id:lmo.id,operation_id:lmo.operation_id,last_status_id:lmo.last_status_id,cancel:lmo.mail_operation_cancellation_id,created_at:lmo.created_at,updated_at:lmo.updated_at},item_mail_status:d.item_mail&&d.item_mail.last_status_id,account_status:acc.account_status,sub:{id:sub.id,status:sub.subscription_status,closed_at:sub.closed_at||sub.close_date},ops:(d.mail_operations||[]).map(o=>[o.id,o.operation_id,o.last_status_id,o.mail_operation_cancellation_id,o.created_at])}));
}
