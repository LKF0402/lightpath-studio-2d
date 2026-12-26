// 静态自检：无依赖，Node 直接运行  node tests/selftest.js
// 校验器件字段、端口、分类覆盖，以及模板节点类型 / 边引用一致性。
const fs=require('fs'),vm=require('vm'),path=require('path');
const jsDir=path.join(__dirname,'..','js');
const ctx={uid:p=>p+'_'+Math.random().toString(36).slice(2,8),Math,JSON};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(jsDir,'types.js'),'utf8'),ctx);
vm.runInContext(fs.readFileSync(path.join(jsDir,'templates.js'),'utf8'),ctx);
const T=ctx.TYPES,CATS=ctx.CATS,TPL=ctx.TEMPLATES;
const errors=[];
const sides=['e','w','n','s'];
for(const k of Object.keys(T)){
  const t=T[k];
  if(!t.cat||!t.name||!t.en||!t.w||!t.h) errors.push(k+' missing field');
  if(!Array.isArray(t.ports)) errors.push(k+' ports not array');
  (t.ports||[]).forEach(p=>{if(!sides.includes(p))errors.push(k+' bad port '+p)});
}
const catSet=new Set(CATS);
for(const k of Object.keys(T)){ if(!catSet.has(T[k].cat)) errors.push(k+' cat not in CATS: '+T[k].cat); }
for(const [name,fn] of Object.entries(TPL)){
  const d=fn();
  const ids={}; d.nodes.forEach(n=>ids[n.id]=n);
  d.nodes.forEach(n=>{ if(!T[n.type]) errors.push(name+' unknown type '+n.type); });
  d.edges.forEach(e=>{
    const a=ids[e.from.n],b=ids[e.to.n];
    if(!a||!b){errors.push(name+' edge missing node');return;}
    if(!T[a.type].ports.includes(e.from.p)) errors.push(name+' '+a.type+' bad from '+e.from.p);
    if(!T[b.type].ports.includes(e.to.p)) errors.push(name+' '+b.type+' bad to '+e.to.p);
  });
}
console.log('TYPES count:',Object.keys(T).length);
console.log('CATS:',CATS.join(','));
console.log('templates:',Object.keys(TPL).join(','));
console.log(errors.length?('ERRORS:\n'+errors.join('\n')):'STATIC OK');
process.exit(errors.length?1:0);
