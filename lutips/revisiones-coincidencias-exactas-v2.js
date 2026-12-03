// Reutilización de revisiones por coincidencia exacta del texto original.
// No genera respuestas por similitud semántica ni realiza una nueva revisión clínica.
// Conserva el origen y fecha de la revisión, también en versiones de estudio.
(function(){'use strict';
const qs=window.LUTIPS_QUESTIONS,rs=window.LUTIPS_REVIEWS;
const norm=s=>s.normalize('NFC').toLowerCase().trim().replace(/\s+/gu,' ').replace(/^[ .]+|[ .]+$/gu,'');
const key=q=>q.page+':'+q.number;
const counts=new Map(),groups=new Map();
for(const q of qs)counts.set(key(q),(counts.get(key(q))||0)+1);
for(const q of qs){
 if(counts.get(key(q))!==1||q.stem.trim().length<30||q.options.length<2||q.options.length>5||q.letters.join('')!=='ABCDE'.slice(0,q.options.length)||q.options.some(o=>!o.trim())||/\b(foto|imagen|figura|trazado|adjunt[oa]s?|gr[aá]fico|tabla|anterior|siguiente pregunta)\b/i.test(q.stem))continue;
 if(new Set(q.options.map(norm)).size!==q.options.length)continue;
 const signature=JSON.stringify([norm(q.stem),q.letters,q.options.map(norm)]);
 if(!groups.has(signature))groups.set(signature,[]);
 groups.get(signature).push(q);
}
const index=new Map(rs.map(r=>[r.questionId||r.page+':'+r.n,r]));
const at=q=>index.get(q.id)||index.get(key(q));
const same=(a,b)=>Array.isArray(a)&&a.length===b.length&&a.every((v,i)=>typeof v==='string'&&norm(v)===norm(b[i]));
const eligible=(q,r)=>{
 if(!r||r.status!=='validado'||r.referenceChecked!==true||r.incomplete||r.adapted||r.exactDuplicate||!r.why||!r.source||!/^https:\/\//.test(r.url||'')||!Array.isArray(r.options)||r.options.length<2||r.options.length>5)return false;
 const letters='ABCDE'.slice(0,r.options.length).split('');
 if(!letters.includes(r.answer)||Object.keys(r.wrong||{}).sort().join('')!==letters.filter(l=>l!==r.answer).join('')||!Object.values(r.wrong).every(v=>typeof v==='string'&&v.trim()))return false;
 if(r.variant)return !!r.originalReview&&norm(r.originalReview.stem)===norm(q.stem)&&same(r.originalReview.options,q.options);
 return norm(r.stem)===norm(q.stem)&&same(r.options,q.options);
};
const added=[];
for(const group of groups.values()){
 if(group.length<2)continue;
 const all=group.map(q=>({q,r:at(q)})).filter(x=>x.r);
 if(!all.length||all.some(x=>x.r.status!=='validado'))continue;
 const sources=all.filter(({q,r})=>eligible(q,r));
 if(!sources.length)continue;
 const signature=r=>JSON.stringify([norm(r.stem),r.options.map(norm),r.answer]);
 if(new Set(all.map(({r})=>signature(r))).size!==1)continue;
 const {q:sourceQ,r:source}=sources[0];
 for(const q of group){
  if(at(q))continue;
  const copy={...source,page:q.page,n:q.number,questionId:q.id,sourceQuestion:key(sourceQ),exactDuplicate:true,duplicateChecked:'2026-12-03',reusedReview:true};
  delete copy.matchedSource;
  if(source.variant){copy.variant='version-estudio-duplicado-exacto';copy.originalReview={...source.originalReview,stem:q.stem,options:q.options.slice()};}
  else delete copy.originalReview;
  rs.push(copy);index.set(q.id,copy);added.push({id:q.id,sourceQuestion:key(sourceQ)});
 }
}
window.LUTIPS_EXACT_REUSE_V2=added;
})();