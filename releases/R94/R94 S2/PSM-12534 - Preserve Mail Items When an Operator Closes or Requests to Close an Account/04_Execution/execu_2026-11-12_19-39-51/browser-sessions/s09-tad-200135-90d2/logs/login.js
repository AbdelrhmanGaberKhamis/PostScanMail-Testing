// Fills operator_demo login without printing the password
const {execFileSync}=require('child_process');
const u=require(process.cwd()+'/environments/beta.json').users.operator_demo;
const s='-s=s09-tad-200135-90d2';
const run=a=>{try{execFileSync('npx',['playwright-cli',s,...a],{stdio:'ignore',shell:true});return 'ok'}catch(e){return 'err '+e.status}};
console.log('email', run(['fill','e16',u.email]));
console.log('password', run(['fill','e21',JSON.stringify(u.password)]));
console.log('submit', run(['click','e30']));
