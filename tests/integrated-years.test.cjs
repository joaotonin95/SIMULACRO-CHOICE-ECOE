const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c=vm.createContext({window:{},document:{getElementById:()=>null,querySelector:()=>null}});
for(const m of fs.readFileSync('lutips.html','utf8').matchAll(/<script defer src="(lutips\/[^"?]+)/g))if(!m[1].includes('viewer.js'))new vm.Script(fs.readFileSync(m[1],'utf8')).runInContext(c);
const s=fs.readFileSync('lutips/viewer.js','utf8');new vm.Script(s.slice(0,s.indexOf('})();')+5)).runInContext(c);
for(const file of ['exam-catalog.js','exam-catalog-extra.js'])new vm.Script(fs.readFileSync(file,'utf8')).runInContext(c);
const w=c.window,rs=new Map(w.LUTIPS_REVIEWS.slice().sort((a,b)=>a.page-b.page||a.n-b.n).map(r=>[r.questionId||r.page+':'+r.n,r]));
const catalog=w.MED_EXAM_CATALOG,seen=new Map();
for(const exam of catalog){let n=0;for(const [variant,ids,keys] of exam.buckets){const list=ids.split(',');assert.equal(list.length,keys.length);list.forEach((id,i)=>{assert.ok(!seen.has(id),id);seen.set(id,{exam:exam.id,variant,key:keys[i]});n++});}assert.equal(n,exam.total)}
for(const q of w.LUTIPS_QUESTIONS){const r=rs.get(q.id)||rs.get(q.page+':'+q.number),item=seen.get(q.id);assert.ok(item,q.id);assert.equal(item.exam,w.LUTIPS_SECTION_BY_QUESTION[q.id]);assert.equal(item.variant,r?.variant||'');assert.equal(item.key,w.LUTIPS_NON_GRADEABLE[q.id]?'!':r?.status==='validado'?r.answer:'-')}
assert.equal(seen.size,w.LUTIPS_QUESTIONS.length);assert.equal(catalog.length,23);console.log('PASS: all 2174 existing question identities, answer variants, sections and scoring keys match the integrated catalog');
