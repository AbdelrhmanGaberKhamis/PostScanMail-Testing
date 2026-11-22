const fs=require('fs');
for(const f of process.argv.slice(2)){
  const t=fs.readFileSync(f,'utf8'); const i=t.indexOf('\n{'); const j=JSON.parse(t.slice(i+1));
  const d=j.data; const l=d.last_mail_operation||{};
  const a=(d.user&&d.user.account)||{};
  console.log('==',d.barcode,'item',d.id,'last_mail_operation_id',d.last_mail_operation_id);
  console.log(' last_op: id',l.id,'op',l.operation_id,'status',l.last_status_id,'cancel',l.mail_operation_cancellation_id,'created',l.created_at||l.request_date,'by',l.requested_by||l.created_by);
  console.log(' item_mail.last_status_id', d.item_mail&&d.item_mail.last_status_id);
  console.log(' account', a.id,'status',a.account_status,'sub', a.latest_account_store_subscription&&JSON.stringify((({id,subscription_status,closed_at,updated_at})=>({id,subscription_status,closed_at,updated_at}))(a.latest_account_store_subscription)));
  for(const o of (d.mail_operations||[])) console.log('  op',o.id,'type',o.operation_id,'st',o.last_status_id,'cancel',o.mail_operation_cancellation_id,'created',o.created_at,'keys:',Object.keys(o).filter(k=>/by|date|source|request/i.test(k)).map(k=>k+'='+o[k]).join(' '));
}
