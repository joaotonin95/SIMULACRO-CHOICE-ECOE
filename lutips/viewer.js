/* UAI-only study view. Archive files and saved answers are retained. */
(function(){
'use strict';
const all=window.LUTIPS_SECTIONS||[],pages=window.LUTIPS_PAGES||[],qs=window.LUTIPS_QUESTIONS||[],rs=window.LUTIPS_REVIEWS||[];
const byPage=new Map(pages),norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const excluded=new Set(['lutips-p0739','lutips-p0835','lutips-p0887','lutips-p0915']);
const keep=s=>!/(\bunico\b|\bresidencia\b)/.test(norm(s.title))&&!excluded.has(s.id);
const allowed=new Set(all.filter(keep).map(s=>s.id));
const boundaries=all.map(s=>{const lines=(byPage.get(s.startPage)||'').split(/\r?\n/),target=norm(s.heading);const m=lines.map((l,i)=>({l:norm(l),i})).filter(x=>x.l===target||target.length>12&&(x.l.startsWith(target)||target.startsWith(x.l)&&x.l.length>15));return {...s,line:m.length===1?m[0].i:null};});
function sectionAt(page,line){let found=null;for(const s of boundaries){if(page<s.startPage)break;if(page===s.startPage){if(s.line===null)return null;if(line<s.line)break;}found=s.id;}return found;}
const retained=qs.filter(q=>allowed.has(sectionAt(q.page,q.line)));
const ids=new Set(retained.map(q=>q.id)),keys=new Set(retained.map(q=>q.page+':'+q.number));
window.LUTIPS_QUESTIONS=retained;
window.LUTIPS_REVIEWS=rs.filter(r=>r.questionId?ids.has(r.questionId):keys.has(r.page+':'+r.n));
window.LUTIPS_SECTIONS=all.filter(keep);
window.LUTIPS_PAGES=pages.map(([p,t])=>[p,t.split(/\r?\n/).map((l,i)=>allowed.has(sectionAt(p,i))?l:'').join('\n')]).filter(([p,t])=>t.trim());
window.LUTIPS_UAI_SCOPE={excludedSections:all.filter(s=>!keep(s)).map(s=>s.title),excludedQuestions:qs.length-retained.length,retainedQuestions:retained.length};
const other=document.getElementById('othergroup');if(other){other.querySelector('option[value="boundary-unknown"]')?.remove();}
const notice=document.querySelector('.notice');if(notice)notice.textContent='Biblioteca de estudio UAI. Se excluyen los exámenes de residencia, Examen Único, CABA y los bloques de procedencia no identificada. Las preguntas sin revisión científica completa permanecen sin puntaje. El archivo original se conserva fuera de esta vista de estudio.';
const hint=document.getElementById('matchcount');if(hint)hint.textContent='Buscá entre las páginas disponibles de UAI.';
})();

(function(){
'use strict';
const pages=(window.LUTIPS_PAGES||[]).slice().sort((a,b)=>a[0]-b[0]);
const reviews=(window.LUTIPS_REVIEWS||[]).slice().sort((a,b)=>a.page-b.page||a.n-b.n);
const byPage=new Map(pages);
const $=id=>document.getElementById(id);
const escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lc=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let page=3,search='',hits=[];
$('totalpages').textContent=pages.length.toLocaleString('es-AR');
$('reviewcount').textContent=reviews.length;
$('validcount').textContent=reviews.filter(r=>r.status==='validado').length;
function tab(id){
 document.querySelectorAll('[data-tab]').forEach(b=>{let yes=b.dataset.tab===id;b.classList.toggle('on',yes);b.setAttribute('aria-selected',String(yes));});
 document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id===id));
}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
function showPage(n){
 n=Math.min(1004,Math.max(1,Number(n)||1));page=n;
 $('pageno').value=n;$('pagetitle').textContent='Página '+n+' / 1004';
 const t=byPage.get(n)||'Página no disponible en la biblioteca UAI.';
 $('pagetext').textContent=t;
 const related=reviews.filter(r=>r.page===n);
 $('reviewhint').textContent=related.length?'Revisiones disponibles en esta página: '+related.map(x=>'pregunta '+x.n).join(', ')+'. Abrí «Respuestas revisadas» para consultar fuentes y alternativas.':'Transcripción del texto original. La respuesta marcada en el PDF no equivale a una clave validada.';
 $('prev').disabled=n<=1;$('next').disabled=n>=1004;
 document.querySelectorAll('.pagepick').forEach(b=>b.classList.toggle('active',Number(b.dataset.page)===n));
}
function listPages(){
 const list=$('results');
 hits=search?pages.filter(p=>lc(p[1]).includes(lc(search))):pages;
 $('matchcount').textContent=search?hits.length+' páginas contienen «'+search+'».':'Acceso a las '+pages.length+' páginas del PDF.';
 const top=hits.length>120?hits.slice(0,120):hits;
 list.innerHTML=top.map(([n,t])=>'<button type="button" data-page="'+n+'" class="pagepick'+(n===page?' active':'')+'">Página '+n+'<span style="display:block;font-size:.68rem;color:#6c8294">'+escapeText(t.trim().replace(/\s+/g,' ').slice(0,52))+'</span></button>').join('');
 if(hits.length>120){list.insertAdjacentHTML('beforeend','<p class="note">Mostrando las primeras 120 coincidencias. Escribí más términos para acotar la búsqueda.</p>');}
 list.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>showPage(Number(b.dataset.page)));
}
function renderReviews(){
 let h='';
 for(const r of reviews){
  const valid=r.status==='validado';
  h+='<article class="review"><span class="badge '+(valid?'ok':'pending')+'">'+(valid?'Clave revisada':'Sin puntuación definitiva')+'</span> <span class="note">Página '+r.page+' · pregunta '+r.n+' · revisión '+escapeText(r.verified)+'</span>';
  h+='<h3>'+escapeText(r.n+'. '+r.stem)+'</h3><div class="answers">';
  r.options.forEach((opt,i)=>{
   const letter='ABCDE'[i],best=valid&&letter===r.answer;
   h+='<div class="answer'+(best?' best':'')+'"><b>'+letter+'</b><div>'+escapeText(opt)+(best?' <strong>✓ Respuesta correcta</strong>':'')+'</div></div>';
  });
  h+='</div><div class="reason"><strong>'+(!valid?'Por qué no se califica':'Fundamento de la respuesta')+'</strong><p>'+escapeText(r.why)+'</p>';
  for(const [letter,reason] of Object.entries(r.wrong||{}))h+='<p class="wrong"><b>'+letter+'.</b> '+escapeText(reason)+'</p>';
  h+='<p class="ref"><b>Fuente:</b> <a href="'+escapeText(r.url)+'" target="_blank" rel="noopener noreferrer">'+escapeText(r.source)+'</a></p></div>';
  h+='<button class="pagepick" data-reviewpage="'+r.page+'" type="button" style="margin-top:12px">Ver en el PDF · página '+r.page+'</button></article>';
 }
 $('reviewlist').innerHTML=h||'<div class="empty">Todavía no se completaron revisiones individuales.</div>';
 document.querySelectorAll('[data-reviewpage]').forEach(b=>b.onclick=()=>{tab('reader');showPage(Number(b.dataset.reviewpage));});
}

/* Lectura individual de preguntas. Las no revisadas quedan SIN calificar. */
const questions=(window.LUTIPS_QUESTIONS||[]);
const reviewMap=new Map(reviews.map(r=>[r.questionId || r.page+':'+r.n,r]));
let qquery='',qfilter='all',qpage=0,qsection='all';
const QPAGE=15;
const sections=(window.LUTIPS_SECTIONS||[]);
const norm=s=>lc(s).replace(/[^a-z0-9]+/g,' ').trim();
const boundaries=sections.map(s=>{
 const lines=(byPage.get(s.startPage)||'').split(/\r?\n/);
 const target=norm(s.heading);
 const matches=lines.map((l,i)=>({l:norm(l),i})).filter(x=>x.l===target||target.length>12&&(x.l.startsWith(target)||target.startsWith(x.l)&&x.l.length>15));
 return {...s,line:matches.length===1?matches[0].i:null};
});
function sectionFor(q){
 let found=null;
 for(const s of boundaries){
  if(q.page<s.startPage)break;
  if(q.page===s.startPage){
   if(s.line===null)return 'boundary-unknown';
   if(q.line<s.line)break;
  }
  found=s.id;
 }
 return found||'boundary-unknown';
}
const sectionMap=new Map(questions.map(q=>[q.id,sectionFor(q)]));
const groups=[...new Set(sections.map(s=>s.group))].sort((a,b)=>a==='Exámenes prevalentes UAI'?-1:b==='Exámenes prevalentes UAI'?1:(Number(b)||0)-(Number(a)||0));
function renderSumario(){
 let h='';
 $('qsection').innerHTML='<option value="all">Todos los exámenes</option>'+groups.map(g=>'<optgroup label="'+escapeText(g)+'">'+sections.filter(s=>s.group===g).map(s=>'<option value="'+s.id+'">'+escapeText(s.title)+' · pág. '+s.startPage+'</option>').join('')+'</optgroup>').join('');
 for(const g of groups){
 h+='<article class="review"><h2>'+escapeText(g)+'</h2>'+sections.filter(s=>s.group===g).map(s=>'<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:9px 0;border-bottom:1px solid #dce8f0"><div style="flex:1;min-width:180px"><b>'+escapeText(s.title)+'</b><br><span class="note">Pág. '+s.startPage+'–'+s.endPage+' · '+questions.filter(q=>sectionMap.get(q.id)===s.id).length+' registros</span></div><button class="pagepick" data-open-section="'+s.id+'">Preguntas</button><button type="button" class="pagepick" data-reset-section="'+s.id+'">Reiniciar simulacro</button><button class="pagepick" data-read-section="'+s.startPage+'">Texto original</button></div>').join('')+'</article>';
 }
 $('sumariolist').innerHTML=h;
 $('sumariolist').querySelectorAll('[data-open-section]').forEach(b=>b.onclick=()=>{qsection=b.dataset.openSection;$('qsection').value=qsection;qquery='';$('qsearch').value='';qfilter='all';$('qstatus').value='all';qpage=0;tab('questions');renderQuestions()});
 $('sumariolist').querySelectorAll('[data-reset-section]').forEach(b=>b.onclick=()=>resetSection(b.dataset.resetSection));
 $('sumariolist').querySelectorAll('[data-read-section]').forEach(b=>b.onclick=()=>{tab('reader');showPage(Number(b.dataset.readSection))});
}
function readAnswers(){
 try{return JSON.parse(localStorage.getItem('lutips:answers')||'{}')||{}}
 catch{return {}}
}
let savedAnswers=readAnswers();
function saveAnswers(){
 try{localStorage.setItem('lutips:answers',JSON.stringify(savedAnswers))}catch{}
}
window.addEventListener('storage',event=>{
 if(event.key==='lutips:answers'||event.key===null){savedAnswers=readAnswers();renderQuestions()}
});
function selectedReview(q){return reviewMap.get(q.id) || reviewMap.get(q.page+':'+q.number)}
function filteredQuestions(){
 const term=lc(qquery);
 return questions.filter(q=>{
  if(qsection!=='all'&&sectionMap.get(q.id)!==qsection)return false;
  const r=selectedReview(q);
  if(qfilter==='validated'&&r?.status!=='validado')return false;
  if(qfilter==='pending'&&r?.status==='validado')return false;
  return !term||lc(q.number+' '+q.stem+' '+q.original).includes(term);
 });
}
function resetSection(id){
 const section=sections.find(s=>s.id===id);
 if(!section||!window.confirm('¿Reiniciar «'+section.title+'» y borrar sus respuestas guardadas?'))return;
 const ids=new Set(questions.filter(q=>sectionMap.get(q.id)===id).map(q=>q.id));
 for(const key of Object.keys(savedAnswers)){
  // El identificador de la pregunta tiene tres campos. Las versiones agregan un sufijo.
  if(ids.has(key.split(':').slice(0,3).join(':')))delete savedAnswers[key];
 }
 saveAnswers();
 if(qsection===id)qpage=0;
 renderQuestions();
}
$('qreset').onclick=()=>resetSection(qsection);
function renderQuestions(){
 $('qreset').hidden=!sections.some(section=>section.id===qsection);
 const filtered=filteredQuestions();
 const maxPage=Math.max(0,Math.ceil(filtered.length/QPAGE)-1);
 qpage=Math.min(qpage,maxPage);
 const start=qpage*QPAGE,subset=filtered.slice(start,start+QPAGE);
 $('qsummary').textContent=filtered.length+' registros de preguntas identificados automáticamente por su numeración. Los textos fragmentados deben cotejarse con la página original. Solo '+reviews.filter(r=>r.status==='validado').length+' claves tienen revisión inicial.';
 $('qposition').textContent=filtered.length?(start+1)+'–'+(start+subset.length)+' de '+filtered.length:'Sin coincidencias';
 $('qprev').disabled=qpage===0;$('qnext').disabled=qpage>=maxPage;
 let h='';
 for(const q of subset){
  const review=selectedReview(q),valid=review?.status==='validado';
  const answerId=q.id+(review?.variant?':'+review.variant:'');
  const chosen=savedAnswers[answerId],opts=review?review.options:q.options;
  const letters=review?opts.map((_,i)=>'ABCDE'[i]):q.letters;
  h+='<article class="question-card"><span class="badge '+(valid?'ok':'pending')+'">'+(valid?'Revisión científica registrada':'Pendiente de validación')+'</span> <span class="note">Página '+q.page+' · Nº '+q.number+'</span>';
  h+='<h3>'+escapeText(q.number+'. '+(review?review.stem:q.stem))+'</h3>';
  if(review)h+='<p class="note">'+(review.variant?'Versión adaptada y calificable; original conservado abajo.':'Versión revisada; consultar la transcripción original abajo.')+'</p>';
  if(opts.length>=2){
   h+='<div class="answers">';
   opts.forEach((option,i)=>{
    const letter=letters[i],selected=chosen===letter;
    const correct=selected&&valid&&letter===review.answer;
    h+='<button class="answer choice-btn'+(selected?' selected':'')+(correct?' correct':'')+'" aria-pressed="'+selected+'" type="button" data-question="'+escapeText(answerId)+'" data-answer="'+letter+'"><b>'+letter+'</b><span>'+escapeText(option)+(correct?' ✓':'')+'</span></button>';
   });
   h+='</div>';
  }else{
   h+='<p class="note">No se recuperaron todas las alternativas en la extracción automática. Consultá el texto completo de la página original.</p>';
  }
  if(chosen||review?.incomplete){
   if(valid){
    h+='<div class="review-body"><strong>'+(chosen===review.answer?'✓ Respuesta correcta.':'Respuesta incorrecta. Clave revisada: '+escapeText(review.answer)+'.')+'</strong><p>'+escapeText(review.why)+'</p>';
    for(const [letter,reason] of Object.entries(review.wrong||{}))h+='<p><b>'+letter+'.</b> '+escapeText(reason)+'</p>';
    h+='<a href="'+escapeText(review.url)+'" target="_blank" rel="noopener noreferrer">Consultar fuente científica</a></div>';
   }else if(review){
    h+='<div class="review-body"><b>Pregunta sin puntaje definitivo.</b><p>'+escapeText(review.why)+'</p>'+Object.entries(review.wrong||{}).map(([l,r])=>'<p><b>'+escapeText(l)+'.</b> '+escapeText(r)+'</p>').join('')+'<a href="'+escapeText(review.url)+'" target="_blank" rel="noopener noreferrer">Fuente científica</a></div>';
   }else{
    h+='<div class="review-body">Tu respuesta ('+escapeText(chosen)+') quedó guardada en este dispositivo. <b>Sin puntuación:</b> todavía no existe revisión individual de la clave con evidencia actual.</div>';
   }
  }
  if(review?.adapted&&review.referenceChecked!==false){const a=review.adapted;h+='<details class="review-body"><summary>Versión adaptada para estudio (no es el enunciado original)</summary><h3>'+escapeText(a.stem)+'</h3>'+a.options.map((o,i)=>'<p><b>'+('ABCDE'[i])+'.</b> '+escapeText(o)+'</p>').join('')+'<p><b>Clave: '+escapeText(a.answer)+'</b> '+escapeText(a.why)+'</p>'+Object.entries(a.wrong).map(([l,r])=>'<p><b>'+escapeText(l)+'.</b> '+escapeText(r)+'</p>').join('')+'</details>';}
  if(review?.originalReview){const o=review.originalReview;h+='<details class="review-body"><summary>Pregunta original y explicación de sus limitaciones</summary><h3>'+escapeText(o.stem)+'</h3>'+o.options.map((opt,i)=>'<p><b>'+('ABCDE'[i])+'.</b> '+escapeText(opt)+'</p>').join('')+'<p>Clave histórica: '+escapeText(o.answer??'No recuperada')+'</p><p>'+escapeText(o.why)+'</p>'+Object.entries(o.wrong||{}).map(([l,r])=>'<p><b>'+escapeText(l)+'.</b> '+escapeText(r)+'</p>').join('')+'</details>';}
  h+='<div class="choice-footer"><button class="pagepick" type="button" data-qpage="'+q.page+'">Consultar transcripción original · pág. '+q.page+'</button> '+(q.options.length<2?' <span>Enunciado incompleto o mal extraído.</span>':'')+'</div></article>';
 }
 $('qlist').innerHTML=h||'<div class="empty">No hay preguntas que coincidan con la búsqueda.</div>';
 $('qlist').querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>{
  savedAnswers[b.dataset.question]=b.dataset.answer;
  saveAnswers();
  renderQuestions();
 });
 $('qlist').querySelectorAll('[data-qpage]').forEach(b=>b.onclick=()=>{tab('reader');showPage(Number(b.dataset.qpage));window.scrollTo({top:0,behavior:'smooth'});});
}
$('qsearch').addEventListener('input',e=>{qquery=e.target.value.trim();qpage=0;renderQuestions()});
$('qsection').addEventListener('change',e=>{qsection=e.target.value;qpage=0;renderQuestions()});
$('qstatus').addEventListener('change',e=>{qfilter=e.target.value;qpage=0;renderQuestions()});
$('qprev').onclick=()=>{qpage=Math.max(0,qpage-1);renderQuestions()};
$('qnext').onclick=()=>{qpage++;renderQuestions()};

$('prev').onclick=()=>showPage(page-1);$('next').onclick=()=>showPage(page+1);
$('pageno').addEventListener('change',e=>showPage(e.target.value));
$('search').addEventListener('input',e=>{search=e.target.value.trim();listPages()});
renderSumario();showPage(page);listPages();renderReviews();renderQuestions();
})();