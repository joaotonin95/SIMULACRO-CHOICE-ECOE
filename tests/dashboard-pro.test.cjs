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
assert.equal((app.innerHTML.match(/class="metric metric-card"/g)||[]).length,5,'Five performance indicators missing');
assert.ok(app.innerHTML.includes('Respondidas'),'Answered question indicator missing');
const pending=vm.runInContext('EX.reduce((a,e)=>a+e.qs.filter(q=>needsReview((KEY[e.id]||{})[q.n])).length,0)',ctx);
assert.ok(app.innerHTML.includes('Respuestas sin puntuación definida</span>')&&app.innerHTML.includes('<strong class="metric-value">'+pending+'</strong>'),'Ungraded KPI differs from active answer keys');
assert.equal(vm.runInContext('EX.find(e=>e.id==="febrero-2024").qs.length',ctx),92,'Original February question missing');
const nav=app.querySelectorAll('[data-dash-nav]');
assert.deepEqual(nav.map(b=>b.dataset.dashNav),['home','exams','specialty'],'Sidebar must contain exactly Inicio, Simulados, Especialidades');
assert.doesNotMatch(app.innerHTML,/dash-continue|dash-resume|CONTINUAR PRACTICANDO|data-dash-nav="year2026"|data-dash-nav="lutips"/,'Removed UI returned');
assert.match(app.innerHTML,/data-study-bank="lutips"/,'Integrated LUTIPS tab missing');
assert.doesNotMatch(app.innerHTML,/\bUAI\b/i,'Old institution visible on home');
vm.runInContext('selectStudyBank("lutips")',ctx);
assert.match(app.innerHTML,/id="study-lutips-frame"/);
assert.match(app.innerHTML,/src="lutips\.html\?embed=1"/);
assert.doesNotMatch(app.innerHTML,/\bUAI\b/i);
vm.runInContext('selectStudyBank("main")',ctx);
assert.match(app.innerHTML,/id="search-exams"/);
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
assert.ok(app.innerHTML.includes('1.633')===false || app.innerHTML.includes('1633'),'Unexpected question count format');
console.log('PASS Dashboard Pro 2.0: 1633 questions, 33 exams, sidebar, library link, scoring, ECG, persistence and no timer');

vm.runInContext('S.year=2025;home()',ctx);assert.match(app.innerHTML,/data-e="osce-agosto-2025"/);
vm.runInContext('openExam("osce-agosto-2025");S.st={1:{a:"A",c:1}};save();quiz()',ctx);assert.equal(JSON.parse(storage.get('sim:osce-agosto-2025'))[1].a,'A');
