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
 const t=byPage.get(n)||'No se ha podido extraer texto de esta página.';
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
  h+='<article class="review"><span class="badge '+(valid?'ok':'pending')+'">'+(valid?'Clave revisada':'Clave discutible · sin puntuación')+'</span> <span class="note">Página '+r.page+' · pregunta '+r.n+' · revisión '+escapeText(r.verified)+'</span>';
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
$('prev').onclick=()=>showPage(page-1);$('next').onclick=()=>showPage(page+1);
$('pageno').addEventListener('change',e=>showPage(e.target.value));
$('search').addEventListener('input',e=>{search=e.target.value.trim();listPages()});
showPage(page);listPages();renderReviews();
})();