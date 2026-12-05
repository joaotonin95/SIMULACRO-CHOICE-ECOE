// Regression test for the Medical Premium layout. Run: node tests/medical-premium.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const data = html.match(/<script[^>]*id=["']data["'][^>]*>([\s\S]*?)<\/script>/i);
assert.ok(data, 'Question data missing');
assert.match(html, /id="medical-premium"/, 'Medical Premium CSS missing');
assert.match(html, /id="no-timer-controls"/, 'Timer suppression CSS missing');
assert.match(appJs, /function removeTimerWidgets\(/, 'Timer removal function missing');
assert.ok((appJs.match(/removeTimerWidgets\(\);/g)||[]).length>=2, 'Timer removal must run on home and quiz renders');
for (const selector of ['.hero-copy','.hero-art','.metrics','.exams','.quiz-layout','.quiz-side','.quiz-brand']) {
  assert.ok(html.includes(selector), 'Missing style ' + selector);
}
assert.match(html, /@media\(max-width:540px\)/, 'Mobile layout missing');
assert.doesNotMatch(appJs, /timerKey|timerRefresh|timerPause|timerLoad|setInterval|id="timer-toggle"/, 'Timer returned');
const app = {innerHTML:'', querySelectorAll:()=>[], querySelector:()=>null};
const ctx = vm.createContext({
  document:{
    getElementById:id=>id==='data'?{textContent:data[1]}:app,
    addEventListener(){},activeElement:null
  },
  window:{addEventListener(){},scrollTo(){}},
  localStorage:{getItem(){return null},setItem(){}},
  console
});
const scripts = Array.from(html.matchAll(/<script\s+src=["']([^"']+)["'][^>]*><\/script>/gi), m=>m[1]);
assert.ok(scripts.includes('app.js'));
for(const script of scripts){
  new vm.Script(fs.readFileSync(path.join(root,script),'utf8'),{filename:script})
    .runInContext(ctx,{timeout:15000});
}
assert.equal(vm.runInContext('EX.reduce((n,e)=>n+e.qs.length,0)',ctx),1633);
assert.ok(app.innerHTML.includes('mc-hero-title'), 'New home header not rendered');
assert.ok(app.innerHTML.includes('mc-deficit-actions'), 'Home benefits not rendered');
assert.ok(app.innerHTML.includes('search-exams'), 'Search removed');
assert.ok(app.innerHTML.includes('data-y='), 'Categories removed');
assert.ok(app.innerHTML.includes('data-e='), 'Exam links removed');
vm.runInContext('S.ex=EX.find(e=>e.id==="iar-2026-completo");S.year=S.ex.year;S.st={};S.i=0;quiz()',ctx);
for(const id of ['prev','next','back','review','reset'])assert.ok(app.innerHTML.includes('id="'+id+'"'),id+' removed');
assert.ok(app.innerHTML.includes('quiz-brand'), 'Medical Premium quiz header missing');
assert.ok(app.innerHTML.includes('quiz-side'), 'Question navigation removed');
assert.ok(app.innerHTML.includes('data-o="A"'), 'Answer choices removed');
assert.ok(!app.innerHTML.includes('timer-toggle'), 'Timer controls shown');
vm.runInContext('S.st={80:{a:"B",c:1,ok:true}};S.i=79;quiz()',ctx);
assert.ok(app.innerHTML.includes('assets/ecg-iar-2026-80.png'), 'ECG image removed');
assert.ok(app.innerHTML.includes('1 correctas'), 'Correct answer score broken');
console.log('PASS Medical Premium: 1633 questions, home, mobile CSS, exam navigation, scoring, ECG and no timer');
