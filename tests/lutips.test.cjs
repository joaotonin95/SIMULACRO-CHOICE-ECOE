// Biblioteca LUTIPS: integridade do acervo e das revisões científicas.
// node tests/lutips.test.cjs
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'lutips.html'),'utf8');
const home=fs.readFileSync(path.join(root,'app.js'),'utf8');
assert.match(home,/href="lutips\.html"/,'Falta acesso à biblioteca LUTIPS na área de simulados');
assert.ok(!home.includes("['lutips','▤','Biblioteca LUTIPS']"),'LUTIPS não deve aparecer no menu lateral');
assert.match(html,/id="reader"/);
assert.match(html,/id="reviews"/);
assert.match(html,/id="search"/);
const paths=Array.from(html.matchAll(/<script defer src="([^"]+)"/g),m=>m[1].split('?')[0]);
const dataPaths=paths.filter(p=>/^lutips\/pages-\d{4}-\d{4}\.js$/.test(p));
assert.equal(dataPaths.length,21,'Fragmentos de acervo ausentes');
const ctx=vm.createContext({window:{}});
for(const file of [...dataPaths,...paths.filter(p=>/^lutips\/revisiones(?:-lote\d+)?\.js$/.test(p)),'lutips/sumario.js']){
  const content=fs.readFileSync(path.join(root,file),'utf8');
  new vm.Script(content,{filename:file}).runInContext(ctx,{timeout:20000});
}
const pages=ctx.window.LUTIPS_PAGES;
assert.equal(pages.length,1004,'Nem todas as páginas foram importadas');
pages.sort((a,b)=>a[0]-b[0]);
for(let i=0;i<1004;i++){
  assert.equal(pages[i][0],i+1,'Página ausente ou duplicada');
  assert.equal(typeof pages[i][1],'string');
}
assert.ok(pages[2][1].includes('EXAMEN 1'),'Primeira seção não corresponde ao PDF');
const reviews=ctx.window.LUTIPS_REVIEWS;
assert.ok(reviews.length>=242);
for(let n=143;n<=242;n++)assert.ok(reviews.some(r=>r.n===n&&r.page>=32&&r.page<=55&&r.status==='validado'),'Missing gradeable question '+n);
for(let n=143;n<=192;n++)assert.ok(reviews.some(r=>r.n===n&&r.page>=32&&r.page<=43),'Missing new review '+n);
for(let n=1;n<=142;n++){const r=reviews.find(r=>r.n===n&&r.page<=31);assert.ok(r&&r.status==='validado','Missing gradeable question '+n);}
for(const r of reviews.filter(r=>r.page<=31&&r.n<=142))assert.equal(r.status,'validado','Previously reviewed item is not gradeable: '+r.n);
const sections=ctx.window.LUTIPS_SECTIONS;assert.equal(sections.length,43);assert.equal(new Set(sections.map(s=>s.id)).size,43);assert.equal(sections[0].startPage,3);assert.equal(sections.at(-1).endPage,1004);assert.ok(sections.some(s=>s.year===2013));
for(const s of sections)assert.ok(s.startPage<=s.endPage&&s.endPage<=1004);
const seen=new Set();
for(const r of reviews){
 const id=r.page+':'+r.n;
 assert.ok(!seen.has(id),'Revisão duplicada: '+id);seen.add(id);
 assert.ok(r.page>=1&&r.page<=1004);
 assert.ok(r.stem&&r.why&&r.source&&/^https:\/\//.test(r.url));
 assert.ok(['validado','discutible'].includes(r.status));
 if(r.status==='validado')assert.ok('ABCDE'.includes(r.answer),'Clave validada sin respuesta');
 else assert.equal(r.answer,null,'Pregunta discutible no debe ser calificada');
 assert.ok(Array.isArray(r.options)&&r.options.length>=(r.incomplete?1:2));
 assert.equal(Object.keys(r.wrong).length,r.options.length-(r.status==='validado'?1:0),'Faltan explicaciones de alternativas');
 if(r.variant){assert.equal(r.status,'validado');assert.ok(r.originalReview?.stem&&r.originalReview?.options?.length);assert.ok(r.referenceChecked);}
 if(r.adapted){assert.ok('ABCDE'.includes(r.adapted.answer));assert.equal(Object.keys(r.adapted.wrong).length,r.adapted.options.length-1);assert.ok(r.adapted.why);}
}
const questionScript=fs.readFileSync(path.join(root,'lutips/questoes.js'),'utf8');
new vm.Script(questionScript,{filename:'lutips/questoes.js'}).runInContext(ctx,{timeout:20000});
const indexed=ctx.window.LUTIPS_QUESTIONS;
assert.ok(indexed.length>1000,'Question index is incomplete');
for(const r of reviews){
  const q=indexed.find(q=>q.page===r.page&&q.number===r.n);
  assert.ok(q,'Scientifically reviewed question missing from question index: '+r.page+':'+r.n);
  if(!r.originalAnswer&&!r.transcriptionReviewed)assert.equal(q.options.length,r.options.length,'Option parsing mismatch on reviewed question '+r.n);
  else assert.ok(r.options.length>=(r.incomplete?1:2)&&r.options.length<=5,'Reviewed transcription missing alternatives');
}
assert.match(html,/id="sumario"/);assert.match(html,/id="qsection"/);assert.match(html,/lutips\/sumario\.js/);assert.match(html,/id="questions"/,'Missing questions tab');
assert.match(html,/id="qsearch"/,'Missing question search');
assert.match(html,/lutips\/questoes\.js/,'Question index script not loaded');

assert.doesNotMatch(fs.readFileSync(path.join(root,'lutips/viewer.js'),'utf8'),/setInterval|countdown|timer-toggle/);
console.log('PASS LUTIPS: 1004 páginas, '+indexed.length+' registros de questões, '+reviews.length+' revisiones, sin temporizador');
