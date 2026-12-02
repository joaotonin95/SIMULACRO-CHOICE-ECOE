// Reutilización estricta de revisiones de preguntas idénticas entre exámenes.
// No crea claves nuevas ni equipara preguntas por similitud semántica.
// Solo se heredan claves ya revisadas, con referencia, si coinciden enunciado,
// cantidad, letras, texto y orden de todas las opciones del índice original.
(function(){
'use strict';
const questions=window.LUTIPS_QUESTIONS;
const reviews=window.LUTIPS_REVIEWS;
const norm=value=>value.normalize('NFC').toLowerCase().trim()
 .replace(/\s+/gu,' ').replace(/^[ .]+|[ .]+$/gu,'');
const key=q=>q.page+':'+q.number;
const groups=new Map(), occurrences=new Map();
for(const q of questions) occurrences.set(key(q),(occurrences.get(key(q))||0)+1);
for(const q of questions){
 if(occurrences.get(key(q))!==1 || q.options.length<2 || q.options.length>5)continue;
 if(q.letters.join('')!=='ABCDE'.slice(0,q.options.length))continue;
 if(!q.options.every(o=>o.trim())||/\b(foto|imagen|figura|trazado|electrocardiograma adjunto)\b/i.test(q.stem))continue;
 const signature=JSON.stringify([norm(q.stem),q.letters,q.options.map(norm)]);
 if(!groups.has(signature))groups.set(signature,[]);
 groups.get(signature).push(q);
}
const reviewed=new Map(reviews.map(r=>[r.page+':'+r.n,r]));
const additions=[];
for(const group of groups.values()){
 if(group.length<2)continue;
 const allSources=group.map(q=>[q,reviewed.get(key(q))]).filter(pair=>pair[1]);
 if(allSources.some(([,r])=>r.status!=='validado'||r.variant||r.adapted||r.incomplete))continue;
 const sources=allSources.filter(([q,r])=>r.referenceChecked===true&&r.options.length===q.options.length&&r.options.every((opt,i)=>norm(opt)===norm(q.options[i]))&&norm(r.stem)===norm(q.stem)&&q.letters.includes(r.answer));
 if(!sources.length||new Set(allSources.map(([,r])=>r.answer)).size!==1)continue;
 const [sourceQuestion,source]=sources[0];
 for(const q of group){
  if(reviewed.has(key(q)))continue;
  const r={...source,page:q.page,n:q.number,sourceQuestion:key(sourceQuestion),exactDuplicate:true,duplicateChecked:'2026-12-02'};
  delete r.matchedSource; delete r.originalReview;
  additions.push(r);
  reviewed.set(key(q),r);
 }
}
reviews.push(...additions);
window.LUTIPS_EXACT_DUPLICATES=additions.map(r=>({page:r.page,n:r.n,sourceQuestion:r.sourceQuestion}));
})();
