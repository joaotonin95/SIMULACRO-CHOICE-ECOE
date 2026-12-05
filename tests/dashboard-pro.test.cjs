// Dashboard Pro 2.0 regression suite — node tests/dashboard-pro.test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const appJs=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'dashboard-pro.css'),'utf8');
assert.match(html,/dashboard-pro\.css\?v=2\.0\.0/,'Dashboard stylesheet not linked');
for(const selector of ['.dash-shell','.dash-sidebar','.dash-nav-btn','.dash-main','.metrics','.quiz-layout']){
  assert.ok(css.includes(selector),'Missing dashboard style '+selector);
}
assert.match(css,/@media\(max-width:760px\)/,'Responsive sidebar missing');
assert.doesNotMatch(appJs,/timerKey|timerRefresh|timerPause|timerLoad|setInterval|id="timer-toggle"/,'Timer logic returned');
const data=html.match(/<script[^>]*id=["']data["'][^>]*>([\s\S]*?)<\/script>/i);
assert.ok(data,'Question data missing');
const storage=new Map(),elements=new Map();
const app={
 innerHTML:'',
 querySelectorAll(selector){
  if(selector==='[data-dash-nav]'){
   return [...this.innerHTML.matchAll(/data-dash-nav="([^"]+)"/g)].map(m=>({dataset:{dashNav:m[1]},onclick:null}));
  }
  if(selector==='[data-e]'){
   return [...this.innerHTML.matchAll(/data-e="([^"]+)"/g)].map(m=>({dataset:{e:m[1]},onclick:null}));
  }
  if(selector==='[data-y]'){
   return [...this.innerHTML.matchAll(/data-y="([^"]+)"/g)].map(m=>({dataset:{y:m[1]},onclick:null}));
  }
  return [];
 },
 querySelector(){return null}
};
const doc={
 getElementById(id){
  if(id==='data')return {textContent:data[1]};
  if(id==='app')return app;
  if(!elements.has(id))elements.set(id,{onclick:null,oninput:null,scrollIntoView(){}});
  return elements.get(id);
 },
 addEventListener(){},activeElement:null
};
const ctx=vm.createContext({
 document:doc,window:{addEventListener(){},scrollTo(){}},
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
 console
});
for(const m of html.matchAll(/<script\s+src=["']([^"']+)["'][^>]*><\/script>/gi)){
 new vm.Script(fs.readFileSync(path.join(root,m[1]),'utf8'),{filename:m[1]}).runInContext(ctx,{timeout:15000});
}
assert.equal(vm.runInContext('EX.reduce((n,e)=>n+e.qs.length,0)',ctx),1633);
assert.equal(vm.runInContext('EX.length',ctx),33);
for(const token of ['dash-shell','dash-sidebar','dash-nav','search-exams','data-e=','data-y=']){
 assert.ok(app.innerHTML.includes(token),'Home missing '+token);
}
assert.equal((app.innerHTML.match(/class="mc-metric-card"/g)||[]).length,6,'Six performance cards missing');
assert.ok(app.innerHTML.includes('Respondidas'),'Answered question indicator missing');
const pending=vm.runInContext('EX.reduce((a,e)=>a+e.qs.filter(q=>needsReview((KEY[e.id]||{})[q.n])).length,0)+integratedExams.reduce((a,e)=>a+e.total-e.valid,0)',ctx);
assert.ok(app.innerHTML.includes('Respuestas sin puntuación definida</span>')&&app.innerHTML.includes('<strong class="mc-card-value">'+pending+'</strong>'),'Ungraded KPI differs from active answer keys');
assert.equal(vm.runInContext('EX.find(e=>e.id==="febrero-2024").qs.length',ctx),92,'Original February question missing');
const nav=app.querySelectorAll('[data-dash-nav]');
assert.deepEqual(nav.map(b=>b.dataset.dashNav),['home','exams','specialty'],'Sidebar must contain exactly Inicio, Simulados, Especialidades');
assert.doesNotMatch(app.innerHTML,/dash-continue|dash-resume|CONTINUAR PRACTICANDO|data-dash-nav="year2026"|data-dash-nav="lutips"/,'Removed UI returned');
assert.doesNotMatch(app.innerHTML,/data-study-bank=/,'Separate bank tabs must be absent');
assert.deepEqual([...app.innerHTML.matchAll(/data-y="([^"]+)"/g)].map(m=>m[1]),['2008','2013','2015','2019','2021','2022','2023','2024','2025','2026','Por especialidad']);
assert.match(app.innerHTML,/<strong class="mc-card-value">3804<\/strong>/);
assert.match(app.innerHTML,/<strong class="mc-card-value">54<\/strong>/);
assert.equal(vm.runInContext('integratedExams.reduce((a,e)=>a+e.total,0)',ctx),2171);
for(const yr of [2008,2013,2015,2019,2021,2022,2023]){vm.runInContext('S.year='+yr+';home()',ctx);assert.match(app.innerHTML,/data-integrated-exam=/);}
vm.runInContext('S.year="Por especialidad";home()',ctx);
assert.doesNotMatch(app.innerHTML,/Otros exámenes sin año identificado/);
assert.doesNotMatch(app.innerHTML,/data-study-bank=/);
vm.runInContext('openIntegratedExam("lutips-p0786")',ctx);
assert.match(app.innerHTML,/id="study-lutips-frame"/);
assert.match(app.innerHTML,/src="lutips\.html\?embed=1&amp;exam=lutips-p0786"/);
assert.match(app.innerHTML,/id="integrated-back"/);
vm.runInContext('home()',ctx);
assert.match(app.innerHTML,/data-integrated-exam="lutips-p0786"/);
assert.match(app.innerHTML,/id="search-exams"/);
const archiveSample=vm.runInContext('integratedExams.find(e=>e.id==="lutips-p0786")',ctx);
const bucket=archiveSample.buckets.find(b=>/[ABCDE]/.test(b[2]));const i=bucket[2].search(/[ABCDE]/);const id=bucket[1].split(',')[i]+(bucket[0]?':'+bucket[0]:'');
storage.set('lutips:answers',JSON.stringify({[id]:bucket[2][i]}));
assert.equal(vm.runInContext('integratedStats(integratedExams.find(e=>e.id==="lutips-p0786"),archiveAnswers()).correct',ctx),1);
vm.runInContext('home()',ctx);
assert.match(app.innerHTML,/<span>85 preguntas<\/span><span>1 respondidas<\/span>/);
storage.delete('lutips:answers');
vm.runInContext('openExam("iar-2026-completo")',ctx);
assert.equal(storage.get('sim:last-exam'),'iar-2026-completo');
for(const token of ['dash-shell','quiz-layout','quiz-side','data-o="A"','id="prev"','id="next"','id="review"','id="reset"']){
 assert.ok(app.innerHTML.includes(token),'Quiz missing '+token);
}
assert.ok(!app.innerHTML.includes('timer-toggle'),'Timer UI returned');
vm.runInContext('S.i=79;S.st={80:{a:"B",c:1,ok:true,revision:S.ex.qs[S.i].reviewVersion}};save();quiz()',ctx);
assert.equal(JSON.parse(storage.get('sim:iar-2026-completo'))[80].a,'B','Answer not saved');
assert.ok(app.innerHTML.includes('assets/ecg-iar-2026-80.png'),'ECG missing');
assert.ok(app.innerHTML.includes('1 correctas'),'Scoring missing');
vm.runInContext('home()',ctx);
assert.match(app.innerHTML,/<span>88 preguntas<\/span><span>1 respondidas<\/span>/,'Saved progress missing from exam library');
assert.doesNotMatch(app.innerHTML,/dash-continue|dash-resume/,'Removed resume card returned');
assert.ok(app.innerHTML.includes('100%'),'Accuracy KPI missing');
assert.match(app.innerHTML,/<strong class="mc-card-value">3804<\/strong>/,'Unified question count missing');
console.log('PASS Dashboard Pro 2.0: 1633 questions, 33 exams, sidebar, library link, scoring, ECG, persistence and no timer');

vm.runInContext('S.year=2025;home()',ctx);assert.match(app.innerHTML,/data-e="osce-agosto-2025"/);
vm.runInContext('openExam("osce-agosto-2025");S.st={1:{a:"A",c:1}};save();quiz()',ctx);assert.equal(JSON.parse(storage.get('sim:osce-agosto-2025'))[1].a,'A');
// Deficit shortcuts use actual saved, gradable mistakes in both question banks.
const missed=vm.runInContext('EX.find(e=>e.id==="iar-2026-completo").qs.find(q=>!needsReview(KEY["iar-2026-completo"][q.n]))',ctx);
const wrongLetter=vm.runInContext('["A","B","C","D","E"].find(a=>!answerMatches(KEY["iar-2026-completo"]['+JSON.stringify(missed.n)+'],a))',ctx);
vm.runInContext('openExam("iar-2026-completo");S.st={};S.st['+JSON.stringify(missed.n)+']={a:'+JSON.stringify(wrongLetter)+',c:1,revision:'+JSON.stringify(missed.reviewVersion)+'};save();home()',ctx);
assert.match(app.innerHTML,/data-deficit-id="iar-2026-completo"/);
vm.runInContext('practiceDeficit("main","iar-2026-completo")',ctx);
assert.equal(vm.runInContext('S.review',ctx),true);
assert.equal(vm.runInContext('S.ex.qs[S.i].n',ctx),missed.n);
storage.set('lutips:answers',JSON.stringify({[id]:bucket[2][i]==='A'?'B':'A'}));
vm.runInContext('home()',ctx);
assert.match(app.innerHTML,/data-deficit-id="lutips-p0786"/);
vm.runInContext('practiceDeficit("archive","lutips-p0786")',ctx);
assert.match(app.innerHTML,/exam=lutips-p0786&amp;errors=1/);
assert.equal(vm.runInContext('S.ex',ctx),null);
console.log('PASS: saved mistakes are counted and both deficit shortcuts open error review');
// Ordered names, unified 2021, and relocated specialty exams.
const plan={2008:[85],2013:[164],2015:[100],2019:[100],2021:[145],2022:[100,99,100],2023:[85,91],2024:[92,92,100],2025:[160,100,100],2026:[88,79]};
for(const [year,sizes] of Object.entries(plan)){
 vm.runInContext('S.year='+year+';home()',ctx);
 const cards=[...app.innerHTML.matchAll(/<b class="spec-title">([^<]+)<\/b><\/div><div class="card-stats"><span>(\d+) preguntas/g)];
 assert.deepEqual(cards.map(m=>m[1]),sizes.map((_,i)=>'Simulacro Choice '+year+(sizes.length>1?'/'+(i+1):'')));
 assert.deepEqual(cards.map(m=>Number(m[2])),sizes);
}
vm.runInContext('S.year="Por especialidad";home()',ctx);
assert.match(app.innerHTML,/Cirugía 2019/);assert.match(app.innerHTML,/Pediatría 2019/);
const combined=vm.runInContext('integratedExams.find(e=>e.id==="lutips-p0866")',ctx);
assert.equal(combined.total,145);
assert.equal(new Set(combined.buckets.flatMap(b=>b[1].split(','))).size,145);
assert.equal(vm.runInContext('integratedExams.reduce((n,e)=>n+e.total,0)',ctx),2171);
vm.runInContext('openIntegratedExam("lutips-p0866")',ctx);
assert.match(app.innerHTML,/Simulacro Choice 2021/);assert.match(app.innerHTML,/exam=lutips-p0866/);
console.log('PASS: exact annual names, chronological order, 145 merged questions, specialty relocation and preserved total');
