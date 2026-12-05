// Biblioteca LUTIPS: integridade do acervo e das revisões científicas.
// node tests/lutips.test.cjs
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'lutips.html'),'utf8');
const home=fs.readFileSync(path.join(root,'app.js'),'utf8');
assert.match(home,/data-study-bank="lutips"/,'Falta acesso integrado à biblioteca LUTIPS');
assert.match(home,/src="lutips\.html\?embed=1"/,'Biblioteca deve abrir no mesmo painel');
assert.ok(!home.includes("['lutips','▤','Biblioteca LUTIPS']"),'LUTIPS não deve aparecer no menu lateral');
assert.match(html,/id="reader"/);
assert.match(html,/id="reviews"/);
assert.match(html,/id="search"/);
const paths=Array.from(html.matchAll(/<script defer src="([^"]+)"/g),m=>m[1].split('?')[0]);
const dataPaths=paths.filter(p=>/^lutips\/pages-\d{4}-\d{4}\.js$/.test(p));
assert.equal(dataPaths.length,21,'Fragmentos de acervo ausentes');
const ctx=vm.createContext({window:{}});
for(const file of paths.filter(p=>p.startsWith('lutips/') && p!=='lutips/viewer.js')){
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
 const id=r.questionId || r.page+':'+r.n;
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
const indexed=ctx.window.LUTIPS_QUESTIONS;
assert.ok(indexed.length>1000,'Question index is incomplete');
for(const r of reviews){
  const candidates=indexed.filter(q=>q.page===r.page&&q.number===r.n&&(!r.questionId||q.id===r.questionId));
  assert.equal(candidates.length,1,'Ambiguous review: '+r.page+':'+r.n);
  const [q]=candidates;
  assert.ok(q,'Scientifically reviewed question missing from question index: '+r.page+':'+r.n);
  if(!r.originalAnswer&&!r.transcriptionReviewed)assert.equal(q.options.length,r.options.length,'Option parsing mismatch on reviewed question '+r.n);
  else assert.ok(r.options.length>=(r.incomplete?1:2)&&r.options.length<=5,'Reviewed transcription missing alternatives');
}
// Las copias deben corresponder al mismo enunciado y a las mismas opciones, en orden.
const normalized = value => value.normalize('NFC').toLowerCase().trim()
  .replace(/\s+/gu, ' ').replace(/^[ .]+|[ .]+$/gu, '');
const questionAt = (page, n) => indexed.filter(q => q.page === page && q.number === n);
for (const r of reviews) {
  const letters = Array.from(r.options, (_, i) => 'ABCDE'[i]);
  if (r.status === 'validado') {
    assert.ok(letters.includes(r.answer));
    assert.deepEqual(Object.keys(r.wrong).sort(), letters.filter(letter => letter !== r.answer));
    assert.ok(Object.values(r.wrong).every(reason => reason.trim()));
  }
  if (!/^\d+:\d+$/.test(r.sourceQuestion || '')) continue;
  const [page, n] = r.sourceQuestion.split(':').map(Number);
  const [source] = questionAt(page, n);
  const [copy] = questionAt(r.page, r.n);
  assert.equal(normalized(source.stem), normalized(copy.stem));
  assert.deepEqual(source.letters, copy.letters);
  assert.deepEqual(source.options.map(normalized), copy.options.map(normalized));
}
assert.ok(reviews.length >= 413);
for (const [page, n, answer] of [[19,78,'C'],[19,81,'B'],[25,108,'A'],[57,251,'B'],[59,256,'C'],[872,23,'B']]) {
  const review = reviews.find(r => r.page === page && r.n === n);
  assert.equal(review.answer, answer);
  assert.ok(review.variant && review.originalReview);
}

assert.match(html,/id="sumario"/);assert.match(html,/id="qsection"/);assert.match(html,/lutips\/sumario\.js/);assert.match(html,/id="questions"/,'Missing questions tab');
assert.match(html,/id="qsearch"/,'Missing question search');
assert.match(html,/lutips\/questoes\.js/,'Question index script not loaded');

assert.doesNotMatch(fs.readFileSync(path.join(root,'lutips/viewer.js'),'utf8'),/setInterval|countdown|timer-toggle/);
console.log('PASS LUTIPS: 1004 páginas, '+indexed.length+' registros de questões, '+reviews.length+' revisiones, sin temporizador');

// Ejercicio del visor con dos simulacros y sus respuestas persistidas.
const dom = new Map();
function element(id) {
 if (!dom.has(id)) dom.set(id, {
  innerHTML: '',
  addEventListener(event, cb) { this[event] = cb; },
  querySelectorAll(selector) {
   if (selector !== '[data-question]') return [];
   this.buttons = Array.from(this.innerHTML.matchAll(/data-question="([^"]+)" data-answer="(.)"/g),
    m => ({dataset:{question:m[1],answer:m[2]}}));
   return this.buttons;
  },
  insertAdjacentHTML(_, value) { this.innerHTML += value; }
 });
 return dom.get(id);
}
ctx.document = {getElementById:element, querySelectorAll:()=>[]};
const first = indexed.find(q=>q.page===3 && q.number===1);
const other = indexed.find(q=>q.page===30);
let storage = JSON.stringify({[other.id]:'B',[first.id+':anterior']:'A'});
ctx.localStorage = {getItem:()=>storage,setItem:(_,value)=>{storage=value}};
ctx.window.addEventListener = ()=>{};
ctx.window.confirm = ()=>false;
vm.runInContext(fs.readFileSync(path.join(root,'lutips/viewer.js'),'utf8'),ctx);
assert.equal((element('sumariolist').innerHTML.match(/data-reset-section=/g)||[]).length, sections.length);
element('qsection').change({target:{value:sections[0].id}});
const list = element('qlist');
function select(letter) { list.buttons.find(b=>b.dataset.question===first.id && b.dataset.answer===letter).onclick(); }
select('C');
assert.match(list.innerHTML,/choice-btn selected correct/);
select('A');
assert.doesNotMatch(list.innerHTML,/choice-btn selected correct/);
select('C');
element('qreset').onclick();
assert.equal(JSON.parse(storage)[first.id],'C');
ctx.window.confirm = ()=>true;
element('qreset').onclick();
assert.deepEqual(JSON.parse(storage),{[other.id]:'B'});
assert.doesNotMatch(list.innerHTML,/choice-btn selected/);

assert.ok(reviews.length >= 548);
for (const [page, n, answer] of [[58,252,'C'],[58,253,'C'],[58,254,'A'],[58,255,'B'],[59,257,'A'],[59,258,'A'],[59,259,'C'],[60,260,'D'],[60,261,'C'],[60,262,'B']]) {
 const review = reviews.find(r=>r.page===page && r.n===n);
 assert.equal(review.answer,answer);
 assert.ok(review.referenceChecked && review.originalReview);
}

assert.equal(reviews.filter(r=>r.matchedSource && r.variant==="version-cotejada-dic-2026").length,188);

// Lote 14: claves revisadas y versiones adaptadas.
for (const [page,n,answer] of [[60,263,"A"],[60,265,"C"],[61,267,"B"],[61,268,"D"],[62,270,"A"],[62,271,"C"],[62,272,"D"],[62,273,"A"],[63,275,"B"],[63,276,"D"],[63,277,"A"],[63,278,"A"],[64,280,"B"],[64,282,"A"],[64,283,"B"],[64,284,"D"],[65,285,"B"],[65,286,"B"]]) {
 const review = reviews.find(r=>r.page===page && r.n===n);
 assert.ok(review && review.status==='validado' && review.referenceChecked);
 assert.equal(review.answer,answer);
}
assert.ok(reviews.length>=754);

// Lote 15: cobertura de claves y fuentes.
for (const [page,n,answer] of [[65,288,"A"],[66,289,"A"],[66,290,"C"],[66,291,"B"],[66,292,"B"],[66,293,"C"],[68,296,"D"],[68,297,"B"],[68,298,"A"],[69,300,"D"],[69,301,"D"],[69,302,"D"],[69,303,"A"],[71,310,"B"],[72,312,"D"],[73,316,"B"],[73,317,"D"],[74,319,"C"],[74,320,"C"],[75,328,"D"]]) { const review=reviews.find(r=>r.page===page&&r.n===n); assert.ok(review && review.status==='validado' && review.referenceChecked); assert.equal(review.answer,answer); }
assert.ok(reviews.length >= 774);

// Lote 16.
for (const [page,n,answer] of [[61,266,"D"],[61,269,"D"],[62,274,"D"],[65,287,"C"],[67,294,"C"],[68,299,"C"],[70,307,"C"],[70,308,"D"],[72,315,"C"],[73,318,"B"],[74,322,"A"],[74,323,"B"],[75,325,"B"],[75,326,"D"]]) { const review=reviews.find(r=>r.page===page&&r.n===n); assert.ok(review && review.status==='validado' && review.referenceChecked); assert.equal(review.answer,answer); }
assert.ok(reviews.length >= 788);

// Reutilización estricta: la prueba anterior verifica igualdad de enunciado y todas las opciones.
const exactCopies=reviews.filter(r=>r.exactDuplicate===true&&!r.reusedReview);
for(const r of exactCopies){const [p,n]=r.sourceQuestion.split(':').map(Number);const s=reviews.find(x=>x.page===p&&x.n===n);assert.ok(s&&s.referenceChecked&&!s.variant&&!s.adapted&&!s.incomplete);assert.equal(r.answer,s.answer);assert.deepEqual(r.wrong,s.wrong);assert.equal(r.url,s.url);}
console.log('LUTIPS copias exactas adicionales: '+exactCopies.length+'; total='+reviews.length);

// Lote 17.
for (const [page,n,answer] of [[76,329,"D"],[77,336,"B"],[77,338,"A"],[78,339,"B"],[78,341,"A"],[78,343,"D"],[79,344,"A"],[79,345,"A"],[79,346,"C"],[79,347,"B"],[80,349,"A"],[80,350,"A"],[81,355,"C"]]) { const review=reviews.find(r=>r.page===page&&r.n===n); assert.ok(review && review.status==='validado' && review.referenceChecked); assert.equal(review.answer,answer); }
assert.ok(reviews.length >= 801);

const batch18 = reviews.filter(r=>['clinica-dic-lote18','edicion-cotejada-18'].includes(r.variant));
assert.equal(batch18.length,109);
for(const r of batch18){
 assert.equal(questionAt(r.page,r.n).filter(q=>!r.questionId || q.id===r.questionId).length,1);
 if(!r.matchedSource) continue;
 const [page,n]=r.matchedSource.split(':').map(Number);
 const source=reviews.find(s=>s.page===page&&s.n===n);
 assert.equal(r.answer,source.answer);
 assert.deepEqual(r.options,source.options);
 assert.deepEqual(r.wrong,source.wrong);
 assert.equal(r.url,source.url);
}

const double281=reviews.filter(r=>r.page===995 && r.n===281);
assert.deepEqual(Array.from(double281,r=>[r.questionId,r.answer]),[['995:281:3723','B'],['995:281:3724','D']]);

const batch19 = reviews.filter(r=>r.variant==='estudio-lote19');
assert.equal(batch19.length,146);
assert.equal(batch19.filter(r=>r.reviewOrigin.startsWith('feb15-')).length,45);
for(const r of batch19){
 const original=indexed.find(q=>q.id===r.questionId);
 assert.equal(r.originalReview.stem,original.stem);
 assert.equal(r.page,original.page);
 assert.equal(r.n,original.number);
}

const batch20 = reviews.filter(r=>r.variant==='estudio-lote20');
assert.equal(batch20.length,183);
assert.equal(batch20.filter(r=>r.reviewOrigin.startsWith('feb15-')).length,18);


 // Lote 21: cobertura de los casos revisados y preservación de sus originales.
const batch21 = reviews.filter(r=>r.variant==='estudio-lote21');
assert.ok(batch21.length>0,'Lote 21 no cargado');
for(const [page,n] of [[82,357],[82,359],[82,360],[82,361],[83,362],[83,363],[83,366],[84,367],[84,369],[84,370],[85,372],[85,376],[87,381],[88,387],[88,388],[89,393],[89,394],[90,395],[90,396],[90,397],[90,398],[90,399],[91,400],[92,401],[92,402],[92,405],[93,407],[93,409],[93,410],[94,411],[94,412],[94,414],[94,416],[96,423],[97,427],[99,438],[99,442],[100,444],[100,446]]){
 const q=indexed.find(q=>q.page===page&&q.number===n);
 assert.ok(q&&reviews.some(r=>r.page===page&&r.n===n&&r.status==='validado'&&(!r.questionId||r.questionId===q.id)),'Falta revisión de '+page+':'+n);
}
for(const r of batch21){
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(q&&q.stem===r.originalReview.stem);
 assert.equal(r.status,'validado');
 assert.ok(r.referenceChecked);
}
console.log('LUTIPS lote 21: '+batch21.length+' registros nuevos; total='+reviews.length+'; pendientes='+ (indexed.length-reviews.length));

// Recuperación conservadora: los identificadores históricos no se renumeran.
assert.equal(ctx.window.LUTIPS_RECOVERED_V2.length,290);
assert.equal(new Set(indexed.map(q=>q.id)).size,indexed.length);
assert.ok(indexed.some(q=>q.number===501&&q.page===103&&q.id.endsWith(':recovered-v2')));
assert.ok(indexed.some(q=>q.number===800&&q.page===164&&q.id.endsWith(':recovered-v2')));
const q454=indexed.find(q=>q.page===102&&q.number===454);
assert.equal(q454.options.length,4);
assert.ok(q454.original.length<500);
const batch22=reviews.filter(r=>r.variant==='estudio-lote22');
assert.equal(batch22.length,28);
for(const r of batch22){
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(q&&q.stem===r.originalReview.stem);
 assert.equal(r.status,'validado');
 assert.equal(Object.keys(r.wrong).length,r.options.length-1);
 assert.ok(r.referenceChecked);
}
console.log('LUTIPS lote 22: '+batch22.length+' revisiones; recuperados='+ctx.window.LUTIPS_RECOVERED_V2.length+'; total='+indexed.length+'; pendientes='+(indexed.length-reviews.length));

const batch24=reviews.filter(r=>r.variant==='estudio-lote24');
assert.ok(batch24.length>0,'Lote 24 no cargado');
for(const r of batch24){
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(q&&q.stem===r.originalReview.stem);
 assert.equal(r.status,'validado');
 assert.equal(Object.keys(r.wrong).length,r.options.length-1);
 assert.ok(Object.values(r.wrong).every(v=>typeof v==='string'&&v.trim()));
 assert.ok(r.referenceChecked);
}
console.log('LUTIPS lote 24: '+batch24.length+' revisiones; total='+indexed.length+'; pendientes='+(indexed.length-reviews.length));

const batch25=reviews.filter(r=>r.variant==='estudio-lote25');
assert.equal(batch25.length,17,'Cobertura del lote 25');
for(const r of batch25){
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(q&&q.stem===r.originalReview.stem);
 assert.equal(r.status,'validado');
 assert.equal(Object.keys(r.wrong).length,r.options.length-1);
 assert.ok(Object.values(r.wrong).every(v=>typeof v==='string'&&v.trim()));
 assert.ok(r.referenceChecked);
}
console.log('LUTIPS lote 25: '+batch25.length+' revisiones; total='+indexed.length+'; pendientes='+(indexed.length-reviews.length));

const batch26=reviews.filter(r=>r.variant==='estudio-lote26');
assert.equal(batch26.length,24,'Cobertura del lote 26');
for(const r of batch26){
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(q&&q.stem===r.originalReview.stem);
 assert.equal(r.status,'validado');
 assert.equal(Object.keys(r.wrong).length,r.options.length-1);
 assert.ok(Object.values(r.wrong).every(v=>typeof v==='string'&&v.trim()));
 assert.ok(r.referenceChecked);
}
console.log('LUTIPS lote 26: '+batch26.length+' revisiones; total='+indexed.length+'; pendientes='+(indexed.length-reviews.length));

const batch27=reviews.filter(r=>r.variant==='estudio-lote27');
assert.equal(batch27.length,20,'Cobertura del lote 27');
for(const r of batch27){
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(q&&q.stem===r.originalReview.stem);
 assert.equal(r.status,'validado');
 assert.equal(Object.keys(r.wrong).length,r.options.length-1);
 assert.ok(Object.values(r.wrong).every(v=>typeof v==='string'&&v.trim()));
 assert.ok(r.referenceChecked);
}
console.log('LUTIPS lote 27: '+batch27.length+' revisiones; total='+indexed.length+'; pendientes='+(indexed.length-reviews.length));

const batch28=reviews.filter(r=>r.variant==='estudio-lote28');
assert.equal(batch28.length,36,'Cobertura del lote 28');
for(const r of batch28){
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(q&&q.stem===r.originalReview.stem);
 assert.equal(r.status,'validado');
 assert.equal(Object.keys(r.wrong).length,r.options.length-1);
 assert.ok(Object.values(r.wrong).every(v=>typeof v==='string'&&v.trim()));
 assert.ok(r.referenceChecked);
}
console.log('LUTIPS lote 28: '+batch28.length+' revisiones; total='+indexed.length+'; pendientes='+(indexed.length-reviews.length));

// Lote 29 y reutilización exacta V2: equivalencia textual, trazabilidad y cobertura.
const batch29=reviews.filter(r=>r.variant==='estudio-lote29');
assert.equal(batch29.length,13);
for(const r of batch29){const q=indexed.find(q=>q.id===r.questionId);assert.ok(q&&q.stem===r.originalReview.stem);assert.equal(r.status,'validado');assert.ok(r.referenceChecked);assert.equal(Object.keys(r.wrong).length,r.options.length-1);}
const reused=reviews.filter(r=>r.reusedReview===true);
assert.equal(ctx.window.LUTIPS_EXACT_REUSE_V2.length,reused.length);
for(const r of reused){
 const [p,n]=r.sourceQuestion.split(':').map(Number);
 const source=reviews.find(x=>x.page===p&&x.n===n);
 const q=indexed.find(q=>q.id===r.questionId);
 assert.ok(source&&q&&source.referenceChecked&&!source.reusedReview&&!source.exactDuplicate&&!source.adapted&&!source.incomplete);
 assert.equal(r.answer,source.answer);assert.equal(r.stem,source.stem);assert.equal(r.why,source.why);assert.equal(r.url,source.url);assert.equal(r.verified,source.verified);
 assert.deepEqual(r.options,source.options);assert.deepEqual(r.wrong,source.wrong);
 if(source.variant){assert.equal(r.variant,'version-estudio-duplicado-exacto');assert.equal(r.originalReview.stem,q.stem);assert.deepEqual(r.originalReview.options,q.options);}
}
const covered=indexed.filter(q=>reviews.some(r=>r.status==='validado'&&(r.questionId?r.questionId===q.id:r.page===q.page&&r.n===q.number))).length;
console.log('LUTIPS lote 29: '+batch29.length+' revisiones; duplicados adicionales V2='+reused.length+'; validados='+covered+'; pendientes='+(indexed.length-covered));

const batch30=reviews.filter(r=>r.variant==='estudio-lote30');
assert.equal(batch30.length,19,'Cobertura del lote 30');
for(const r of batch30){const q=indexed.find(q=>q.id===r.questionId);assert.ok(q&&q.stem===r.originalReview.stem);assert.equal(r.status,'validado');assert.ok(r.referenceChecked);assert.equal(Object.keys(r.wrong).length,r.options.length-1);}
console.log('LUTIPS lote 30: '+batch30.length+' revisiones; total='+indexed.length+'; validados='+covered+'; pendientes='+(indexed.length-covered));
