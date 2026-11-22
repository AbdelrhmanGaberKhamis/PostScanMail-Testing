const fs=require('fs');const t=fs.readFileSync(process.argv[2],'utf8');const i=t.indexOf('{"status"');
const st=(t.match(/HTTP_STATUS:(\d+)/)||[])[1];
if(i<0){console.log(process.argv[3],'HTTP',st,'no body');process.exit();}
const d=JSON.parse(t.slice(i)).data;const lo=d.last_mail_operation||{};
const acc=d.user&&d.user.account||{};const sub=acc.latest_account_store_subscription||{};
const ops=(d.mail_operations||[]).map(o=>`${o.id}:op${o.operation_id}/st${o.last_status_id}${o.mail_operation_cancellation_id?'/cx'+o.mail_operation_cancellation_id:''}@${o.created_at}`).join(' ; ');
console.log(`${process.argv[3]} HTTP ${st} | mailbox ${d.user&&d.user.user_account_number} acct ${acc.id} acct_status ${acc.account_status} sub_status ${sub.subscription_status} | item_mail.last_status ${d.item_mail&&d.item_mail.last_status_id} | last_op ${lo.id} op${lo.operation_id} st${lo.last_status_id} cx ${lo.mail_operation_cancellation_id} | ops: ${ops}`);
