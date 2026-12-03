// Recupera numeración de los exámenes 6–8 sin renumerar registros históricos.
// Los rangos y páginas se cotejaron con los encabezados del PDF.
(function(){
'use strict';
const qs=window.LUTIPS_QUESTIONS, pages=window.LUTIPS_PAGES;
const selected=pages.filter(([p])=>p>=103&&p<=165).sort((a,b)=>a[0]-b[0]);
const recovered=[];let cur=null;
const strip=t=>t.replace(/CAMPOS MARÍA LUCÍA – MEDICINA\.?/g,'').replace(/\bLU CAMPOS\b/g,'').trim();
function parse(raw){
 const s=strip(raw);
 const re=/(?:^|\s)([A-Ea-e])[.)-]\s+/g;
 const matches=[...s.matchAll(re)];
 const valid=matches.length>=2&&matches.length<=5&&matches.map(m=>m[1].toUpperCase()).join('')==='ABCDE'.slice(0,matches.length);
 const stem=(valid?s.slice(0,matches[0].index):s).replace(/\s+/g,' ').trim();
 return {stem,options:valid?matches.map((m,i)=>s.slice(m.index+m[0].length,matches[i+1]?.index??s.length).replace(/\s+/g,' ').trim()):[],letters:valid?matches.map(m=>m[1].toUpperCase()):[],original:s};
}
function flush(){if(!cur)return;const p=parse(cur.raw);if(p.stem.length>12&&!qs.some(q=>q.page===cur.page&&q.number===cur.number)){const q={id:cur.page+':'+cur.number+':recovered-v2',page:cur.page,number:cur.number,line:cur.line,...p};recovered.push(q);}cur=null;}
for(const [page,text] of selected){
 const repaired=page===134?text.replace(/(primario)\s+(635\.)/i,'$1\n$2'):page===157?text.replace(/(\(igg-iga\))\s+(761-)/i,'$1\n$2'):text;
 for(const [line,l] of repaired.split(/\r?\n/).entries()){
  const m=l.match(/^\s*(\d{3})\s*[.)-]\s*(.*)$/);
  const n=m?Number(m[1]):0;
  const expected=(page>=103&&page<=145&&n>=501&&n<=690)||(page>=146&&page<=164&&n>=701&&n<=800);
  if(expected){flush();cur={page,number:n,line,raw:m[2]+'\n'};}
  else if(cur){if(/^\s*EXAMEN\s+\d+/i.test(l)||page>164){flush();continue;}cur.raw+=l+'\n';}
 }
}
flush();
// La pregunta 454 absorbía texto de las páginas siguientes por el límite previo de 500.
const q454=qs.find(q=>q.page===102&&q.number===454);
const page102=pages.find(p=>p[0]===102)?.[1];
if(q454&&page102){const m=page102.match(/^\s*454[.)]\s*([\s\S]*)/m);if(m)Object.assign(q454,parse(m[1]));}
qs.push(...recovered);qs.sort((a,b)=>a.page-b.page||a.line-b.line);
window.LUTIPS_RECOVERED_V2=recovered.map(q=>q.id);
})();
