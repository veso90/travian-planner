/* apply.js: app.stage.html + en_*.js -> app.html
   Obavija srpske tekstove iz rečnika u _t('...') i ugrađuje rečnik TR.en. */
const fs=require('fs'),path=require('path'),acorn=require('acorn');
const root=path.join(__dirname,'..');
const stagePath=path.join(root,'app.stage.html'),outPath=process.argv[2]||path.join(root,'app.html');
const src=fs.readFileSync(stagePath,'utf8');
const m=src.match(/<script>\n([\s\S]*?)<\/script>/);
const js=m[1],jsStart=m.index+m[0].indexOf(m[1]);

// ---- rečnik
const pairs=[];
fs.readdirSync(__dirname).filter(f=>/^en_.*\.js$/.test(f)).sort().forEach(f=>{require('./'+f).forEach(p=>pairs.push([p[0],p[1],f]));});
const EN=new Map(),dupes=[];
pairs.forEach(([k,v,f])=>{if(EN.has(k)&&EN.get(k)!==v)dupes.push(k);EN.set(k,v);});
const used=new Set();

// ---- provere parnosti
const warn=[];
function tags(s){return (s.match(/<[^>]*>/g)||[]).join('');}
function ents(s){return (s.match(/&[a-z#0-9]+;/g)||[]).sort().join('');}
function digitsOf(s){return (s.match(/\d+/g)||[]).join(',');}
pairs.forEach(([k,v,f])=>{
  if(tags(k)!==tags(v))warn.push('TAGS '+f+': '+JSON.stringify(k).slice(0,90)+'\n     -> '+JSON.stringify(v).slice(0,90));
  if(ents(k)!==ents(v))warn.push('ENT  '+f+': '+JSON.stringify(k).slice(0,90));
  const lk=k.match(/^\s*/)[0],lv=v.match(/^\s*/)[0],tk=k.match(/\s*$/)[0],tv=v.match(/\s*$/)[0];
  if(lk!==lv||tk!==tv)warn.push('SPACE '+f+': '+JSON.stringify(k).slice(0,80)+' -> '+JSON.stringify(v).slice(0,80));
  if(/[čćšžđČĆŠŽĐ]/.test(v))warn.push('SRCHAR '+f+': '+JSON.stringify(v).slice(0,90));
});

// ---- obilazak
const ast=acorn.parse(js,{ecmaVersion:2020,sourceType:'script'});
const sites=[];
function walk(n,anc,key){
  if(!n||typeof n.type!=='string')return;
  const par=anc[anc.length-1];
  if(n.type==='Literal'&&typeof n.value==='string'){
    const inFn=anc.filter(a=>/^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(a.type)).length>=2;
    let forb=false;
    if(par){
      if(par.type==='BinaryExpression'&&/^(==|===|!=|!==|<|>|<=|>=)$/.test(par.operator))forb=true;
      if(par.type==='SwitchCase'&&key==='test')forb=true;
      if(par.type==='Property'&&key==='key'&&!par.computed)forb=true;
      if(par.type==='MemberExpression'&&key==='property'&&par.computed)forb=true;
    }
    sites.push({v:n.value,s:n.start,e:n.end,inFn,forb,par:par?par.type:''});
  }
  for(const k of Object.keys(n)){if(k==='type'||k==='start'||k==='end')continue;const c=n[k];
    if(Array.isArray(c))c.forEach(x=>walk(x,anc.concat([n]),k));else if(c&&typeof c.type==='string')walk(c,anc.concat([n]),k);}
}
walk(ast,[],'');

const edits=[],top=[],forb=[];
sites.forEach(x=>{
  if(!EN.has(x.v))return;
  used.add(x.v);
  if(x.forb){forb.push(x);return;}
  if(!x.inFn){top.push(x);return;}
  edits.push(x);
});
let out=js;
edits.sort((a,b)=>b.s-a.s).forEach(x=>{out=out.slice(0,x.s)+'_t('+out.slice(x.s,x.e)+')'+out.slice(x.e);});

// ---- ugradnja rečnika
const body=[...EN.entries()].map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n');
if(out.indexOf('/*@@TR@@*/')<0)throw new Error('nema markera');
out=out.replace('/*@@TR@@*/',()=>'TR.en={\n'+body+'\n};');
const res=src.slice(0,jsStart)+out+src.slice(jsStart+js.length);
fs.writeFileSync(outPath,res);

// ---- izveštaj
const unused=[...EN.keys()].filter(k=>!used.has(k));
console.log('dictionary entries',EN.size,'| wrapped sites',edits.length,'| output bytes',res.length);
if(dupes.length)console.log('DUPES (conflicting):',dupes.length,dupes.slice(0,5));
console.log('top-level hits (not wrapped, handle manually):',[...new Set(top.map(x=>x.v))].map(v=>JSON.stringify(v).slice(0,60)));
console.log('forbidden-context hits (not wrapped):',[...new Set(forb.map(x=>x.v))].map(v=>JSON.stringify(v).slice(0,60)));
console.log('UNUSED dictionary keys:',unused.length);unused.slice(0,60).forEach(k=>console.log('   ',JSON.stringify(k).slice(0,110)));
console.log('WARNINGS',warn.length);warn.slice(0,80).forEach(w=>console.log('  ',w));
// ---- nepokriveni tekstovi
const sr=/[čćšžđČĆŠŽĐ]/;
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\b[a-zA-Z-]+="[^"]*"?/g,' ');
const seen=new Set(),unc=[];
sites.forEach(x=>{
  if(EN.has(x.v)||seen.has(x.v))return;seen.add(x.v);
  const t=strip(x.v);if(!/[A-Za-zČĆŠŽĐčćšžđ]{2}/.test(t))return;
  const code=/^[a-z][A-Za-z0-9_.|:\-#\[\]=\$,<>\/ ]*$/.test(x.v)&&!/ [a-z]+ [a-z]+/.test(x.v)&&!sr.test(x.v);
  if(code)return;
  unc.push(x.v);
});
fs.writeFileSync(path.join(__dirname,'uncovered.txt'),unc.map((v,i)=>i+'\t'+JSON.stringify(v)).join('\n'));
console.log('uncovered non-code literals:',unc.length,'(see i18n/uncovered.txt)');
