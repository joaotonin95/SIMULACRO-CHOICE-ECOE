/* Extraction index from the complete 1004-page LUTIPS text.
 * Entries are NOT automatically validated answers. Fragmented PDF items
 * retain their source text, even when some option parsing fails.
 */
(function(){
'use strict';
const pages=(window.LUTIPS_PAGES||[]).slice().sort((a,b)=>a[0]-b[0]);
const results=[];
let current=null;
const heading=/^\s*(\d{1,4})\s*[.)]\s*(.*)$/;
for(const [page,text] of pages){
 for(const [lineIndex,line] of text.split(/\r?\n/).entries()){
  const m=line.match(heading);
  // Some numbered lines are incidental references; requiring a plausible
  // question number avoids treating years and numbered paragraphs as exams.
  if(m&&Number(m[1])>0&&Number(m[1])<=500&&(m[2].trim().length>=9||!m[2].trim())){
   if(current)results.push(current);
   current={page,line:lineIndex,number:Number(m[1]),raw:(m[2]||'')+'\n'};
  }else if(current){
   current.raw+=line+'\n';
  }
 }
}
if(current)results.push(current);
const cleaned=results.map((r,i)=>{
 const raw=r.raw.replace(/\bLU CAMPOS\b/g,'').replace(/\bCAMPOS MARÍA LUCÍA – MEDICINA\.?\b/g,'').trim();
 const lines=raw.split('\n');
 const optionStart=/^\s*([A-Ea-e])\s*[.)]\s*(.*)$/;
 let stem=[],opts=[],active=null;
 for(const line of lines){
  const m=line.match(optionStart);
  if(m){
   if(active)opts.push(active);
   active={letter:m[1].toUpperCase(),text:m[2].trim()};
  }else if(active){
   active.text+=' '+line.trim();
  }else stem.push(line);
 }
 if(active)opts.push(active);
 // Ignore repeated option letters and malformed extractions.
 const unique=new Set(opts.map(o=>o.letter));
 const parsed=opts.length>=2&&opts.length<=5&&unique.size===opts.length;
 return {
  id:r.page+':'+r.number+':'+i,
  page:r.page,
  line:r.line,
  number:r.number,
  stem:(parsed?stem.join(' '):raw).replace(/\s+/g,' ').trim(),
  options:parsed?opts.map(o=>o.text.trim()):[],
  letters:parsed?opts.map(o=>o.letter):[],
  original:raw
 };
}).filter(r=>r.stem.length>12);
window.LUTIPS_QUESTIONS=cleaned;
})();
/* Recover two unnumbered questions on source page 35 without renumbering saved records. */
(function(){const qs=window.LUTIPS_QUESTIONS;for(const q of [{"id":"35:158:recovered-v1","page":35,"number":158,"line":16,"stem":"Operario con vómitos y dolor abdominal. ¿Qué metal debe ser tratado con gluconato de calcio?","options":["Plomo."],"letters":["A"],"original":"Operario con vómitos y dolor abdominal. ¿Qué metal debe ser tratado con gluconato de calcio?\nA. Plomo."},{"id":"35:159:recovered-v1","page":35,"number":159,"line":22,"stem":"Joven de 12 años premenárquica con flujo blanquecino sin olor ni síntomas, desarrollo puberal y examen normales. ¿Diagnóstico?","options":["Vaginosis bacteriana.","Vulvovaginitis por Candida sp.","Leucorrea fisiológica.","Tricomoniasis."],"letters":["A","B","C","D"],"original":"Joven de 12 años premenárquica con flujo blanquecino sin olor ni síntomas, desarrollo puberal y examen normales. ¿Diagnóstico?\nA. Vaginosis bacteriana.\nB. Vulvovaginitis por Candida sp.\nC. Leucorrea fisiológica.\nD. Tricomoniasis."}]){if(!qs.some(x=>x.page===q.page&&x.number===q.number)){const i=qs.findIndex(x=>x.page===35&&x.number===160);qs.splice(i<0?qs.length:i,0,q);}}})();

/* Recover Q199 without changing existing question identifiers. */
(function(){const qs=window.LUTIPS_QUESTIONS;const q={"id":"44:199:recovered-v1","page":44,"number":199,"line":33,"stem":"Paciente de 80 años con síncope al subir escaleras, soplo sistólico eyectivo 3/6 y ECG con ritmo sinusal e hipertrofia ventricular izquierda. ¿Qué exploración diagnóstica solicitaría primero?","options":["Test en tabla basculante","Holter de 24 horas","Ecocardiograma Doppler","Estudio electrofisiológico","Prueba de esfuerzo"],"letters":["A","B","C","D","E"],"original":"Paciente de 80 años con síncope al subir escaleras, soplo sistólico eyectivo 3/6 y ECG con ritmo sinusal e hipertrofia ventricular izquierda. ¿Qué exploración diagnóstica solicitaría primero?\nA. Test en tabla basculante\nB. Holter de 24 horas\nC. Ecocardiograma Doppler\nD. Estudio electrofisiológico\nE. Prueba de esfuerzo"};if(!qs.some(x=>x.page===44&&x.number===199)){const i=qs.findIndex(x=>x.page===45&&x.number===200);qs.splice(i<0?qs.length:i,0,q);}})();
