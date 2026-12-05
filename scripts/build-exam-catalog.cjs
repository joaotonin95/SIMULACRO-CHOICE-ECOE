const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c=vm.createContext({window:{},document:{getElementById:()=>null,querySelector:()=>null}});
for(const m of fs.readFileSync('lutips.html','utf8').matchAll(/<script defer src="(lutips\/[^"?]+)/g))if(!m[1].includes('viewer.js'))new vm.Script(fs.readFileSync(m[1],'utf8')).runInContext(c);
const s=fs.readFileSync('lutips/viewer.js','utf8');new vm.Script(s.slice(0,s.indexOf('})();')+5)).runInContext(c);
const w=c.window, reviews=new Map(w.LUTIPS_REVIEWS.slice().sort((a,b)=>a.page-b.page||a.n-b.n).map(r=>[r.questionId||r.page+':'+r.n,r]));
const cards=w.LUTIPS_SECTIONS.map(s=>{const questions=w.LUTIPS_QUESTIONS.filter(q=>w.LUTIPS_SECTION_BY_QUESTION[q.id]===s.id);const buckets={};let valid=0,closed=0;for(const q of questions){const r=reviews.get(q.id)||reviews.get(q.page+':'+q.number);const variant=r?.variant||'';const b=buckets[variant]||(buckets[variant]={ids:[],keys:''});b.ids.push(q.id);const key=w.LUTIPS_NON_GRADEABLE[q.id]?'!':r?.status==='validado'?r.answer:'-';if(key==='!')closed++;else if(key!=='-')valid++;b.keys+=key;}
let name=s.title.replace(/\s+-\s*$/,'').replace(/\s+/g,' ').trim();
if(s.group==='Exámenes prevalentes'&&/^EXAMEN \d+$/.test(name))name='Examen prevalente '+name.match(/\d+/)[0];
if(s.id==='lutips-p0938')name='Preguntas prevalentes — recopilación';
if(s.id==='lutips-p0567')name='Exámenes de Medicina — sin año identificado';
return {id:s.id,year:s.year==null?'Por especialidad':Number(s.year),group:s.group,name,total:questions.length,valid,closed,buckets:Object.entries(buckets).map(([variant,b])=>[variant,b.ids.join(','),b.keys])};}).filter(s=>s.total);
assert.equal(cards.reduce((a,s)=>a+s.total,0),2174);assert.equal(cards.reduce((a,s)=>a+s.valid,0),2171);assert.equal(cards.reduce((a,s)=>a+s.closed,0),3);
const ids=cards.flatMap(s=>s.buckets.flatMap(b=>b[1].split(',')));assert.equal(new Set(ids).size,2174);
for(const [file,group] of [['exam-catalog.js',cards.filter(e=>typeof e.year==='number')],['exam-catalog-extra.js',cards.filter(e=>typeof e.year!=='number')]])fs.writeFileSync(file,'/* Índice de exámenes integrados; conserva los identificadores de respuestas. */\nwindow.MED_EXAM_CATALOG=(window.MED_EXAM_CATALOG||[]).concat('+JSON.stringify(group)+');\n');
console.log(cards.map(x=>[x.year,x.name,x.total]));console.log('bytes',fs.statSync('exam-catalog.js').size)
