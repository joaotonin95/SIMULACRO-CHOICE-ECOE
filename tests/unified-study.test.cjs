const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const html=fs.readFileSync('lutips.html','utf8'),viewer=fs.readFileSync('lutips/viewer.js','utf8');const ctx=vm.createContext({window:{},document:{getElementById:()=>null,querySelector:()=>null}});
for(const m of html.matchAll(/<script defer src="(lutips\/[^"?]+)/g))if(!m[1].includes('viewer.js'))new vm.Script(fs.readFileSync(m[1],'utf8')).runInContext(ctx);
new vm.Script(viewer.slice(0,viewer.indexOf('})();')+5)).runInContext(ctx);
const w=ctx.window,rs=new Map(w.LUTIPS_REVIEWS.slice().sort((a,b)=>a.page-b.page||a.n-b.n).map(r=>[r.questionId||r.page+':'+r.n,r]));
const qs=w.LUTIPS_QUESTIONS;assert.equal(qs.length,2174);assert.equal(qs.filter(q=>(rs.get(q.id)||rs.get(q.page+':'+q.number))?.status==='validado').length,2171);assert.equal(Object.keys(w.LUTIPS_NON_GRADEABLE).length,3);assert.ok(w.LUTIPS_SECTIONS.every(s=>!/\bUAI\b/i.test(s.title+' '+s.group)));
const dom=new Map();function el(id){if(!dom.has(id))dom.set(id,{innerHTML:'',textContent:'',addEventListener(e,cb){this[e]=cb},querySelectorAll(){return []},insertAdjacentHTML(_,s){this.innerHTML+=s}});return dom.get(id);}
ctx.document={getElementById:el,querySelectorAll:()=>[]};ctx.window.addEventListener=()=>{};ctx.localStorage={getItem:()=>null,setItem:()=>{}};new vm.Script(viewer.slice(viewer.indexOf('})();')+5)).runInContext(ctx);
for(const id of ['qlist','reviewlist','sumariolist','qsection','results','pagetext','pagetitle','reviewhint','qsummary'])assert.doesNotMatch(el(id).innerHTML+' '+el(id).textContent,/\bUAI\b/i,id);
for(const q of qs.filter(q=>/\bUAI\b/i.test(q.original)).slice(0,15)){el('qsearch').input({target:{value:q.stem.slice(0,40)}});assert.doesNotMatch(el('qlist').innerHTML,/\bUAI\b/i);}
console.log('PASS: same 2174 records, 2171 reviewed and 3 non-gradeable; neutral labels and rendered content');
