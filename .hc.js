const t=require('fs').readFileSync(process.argv[2],'utf8');
const m=[...t.matchAll(/"status":\{"id":(\d+),"code":"(\w+)"/g)].map(x=>x[2]);
const d=[...t.matchAll(/"created_at":"([\d\- :]+)","created_by"/g)].map(x=>x[1]);
console.log(process.argv[3],'entries='+m.length,'codes='+m.join(','),'latest='+d[0]);
