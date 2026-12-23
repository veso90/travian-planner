const fs=require('fs'),acorn=require('acorn');
const src=fs.readFileSync(process.argv[2]||'../app.stage.html','utf8');
const m=src.match(/<script>\n([\s\S]*?)<\/script>/);
const js=m[1],off=src.indexOf(m[1]);
const ast=acorn.parse(js,{ecmaVersion:2020,sourceType:'script'});
const out=[];
function walk(n,par,key){
  if(!n||typeof n.type!=='string')return;
  if(n.type==='Literal'&&typeof n.value==='string'){out.push({v:n.value,s:n.start,e:n.end,raw:js.slice(n.start,n.end),p:par?par.type:'',pk:key,op:par&&par.operator||'',pn:par&&par.callee?(par.callee.name||(par.callee.property&&par.callee.property.name)||''):''});}
  for(const k of Object.keys(n)){if(k==='type'||k==='start'||k==='end')continue;const c=n[k];if(Array.isArray(c))c.forEach(x=>walk(x,n,k));else if(c&&typeof c.type==='string')walk(c,n,k);}
}
walk(ast,null,'');
fs.writeFileSync('inv.json',JSON.stringify({off,len:js.length,items:out}));
console.log('literals',out.length,'script len',js.length);
