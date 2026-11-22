const fs=require('fs');
for(const f of process.argv.slice(2)){
 const t=fs.readFileSync(f,'utf8');const i=t.indexOf('{"status"');const j=JSON.parse(t.slice(i));const d=j.data;
 const lo=d.last_mail_operation||{};const acc=(d.user&&d.user.account)||{};const sub=acc.latest_account_store_subscription||{};
 console.log(d.barcode,'item_mail.last_status_id=',d.item_mail&&d.item_mail.last_status_id,'| lastop id',lo.id,'op',lo.operation_id,'st',lo.last_status_id,'cancel',lo.mail_operation_cancellation_id,'| acct',acc.id,'account_status',acc.account_status,'sub',sub.id,'sub_status',sub.subscription_status);
 for(const o of d.mail_operations||[])console.log('   op',o.id,'type',o.operation_id,'st',o.last_status_id,'cancel',o.mail_operation_cancellation_id,'created',o.created_at,'updated',o.updated_at);
}
