async page => {
const pages=page.context().pages(); const out=[];
for(const [i,p] of pages.entries()){ out.push(i+' '+p.url()+' closeBtn='+(await p.getByRole('button',{name:'Close Account'}).count())+' dialog='+(await p.getByRole('dialog').count())); }
return JSON.stringify(out); }
