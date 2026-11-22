// usage: node fillpw.js <session> <ref> <userHandle>  -- fills the handle's password without printing it
const {spawnSync}=require('child_process');
const b=require(process.cwd()+'/environments/beta.json');
const [s,ref,h]=process.argv.slice(2);
const pw=b.users[h].password||b.defaults.password;
const r=spawnSync('npx',['playwright-cli','-s='+s,'fill',ref,pw],{shell:true,encoding:'utf8'});
console.log(JSON.stringify({exit:r.status,ok:r.status===0}));
