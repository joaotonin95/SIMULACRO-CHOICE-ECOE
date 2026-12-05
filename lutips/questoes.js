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


/* LUTIPS 2008: restore source option boundaries, preserving question IDs. */
(function(){
'use strict';
const qs=window.LUTIPS_QUESTIONS,pages=new Map(window.LUTIPS_PAGES||[]);
const flat=s=>s.replace(/\s+/g,' ').trim();
const find=(p,n)=>qs.find(q=>q.page===p&&q.number===n);
function assign(q,stem,opts,letters){Object.assign(q,{stem:flat(stem),options:opts.map(flat),letters:letters||opts.map((_,i)=>'ABCDE'[i])});}
function parse(raw){
 const ms=[...raw.matchAll(/(?:^|\s)([a-e])\s*[.)-]\s*/gi)];
 if(ms.length<2||ms.length>5||ms.map(m=>m[1].toUpperCase()).join('')!=='ABCDE'.slice(0,ms.length))return null;
 return {stem:flat(raw.slice(0,ms[0].index)),options:ms.map((m,i)=>flat(raw.slice(m.index+m[0].length,ms[i+1]?.index??raw.length))),letters:ms.map(m=>m[1].toUpperCase())};
}
let q=find(792,19);
if(q)assign(q,q.stem,['enf. Autosomica dominante','enf. Autosomica recesiva','enf. Ligada al cromosoma x','poligenica','ligada al grupo hla']);
q=find(793,22);
if(q)assign(q,q.stem,['Cáncer de esófago superior.','Divertículo faringoesofagico.','Parálisis de cuerda vocal','Parálisis recurrencial','Tumor lingual']);
q=find(795,30);
if(q){
 const pieces=q.original.split(/^\s*(3[1-5])-\s*/m),first=parse(pieces[0]);
 if(first&&pieces.length===11){
  const recovered=[];
  for(let i=1;i<pieces.length;i+=2){
   const n=Number(pieces[i]),raw=pieces[i+1],p=parse(raw);if(!p)break;
   let page=q.page,line=q.line;
   for(let pg=q.page;pg<=797;pg++){
    const idx=(pages.get(pg)||'').split(/\r?\n/).findIndex(l=>new RegExp('^\\s*'+n+'-').test(l));
    if(idx>=0){page=pg;line=idx;break;}
   }
   recovered.push({id:page+':'+n+':recovered-2008-v1',page,line,number:n,original:raw,...p});
  }
  if(recovered.length===5){Object.assign(q,first,{original:pieces[0]});qs.push(...recovered.filter(x=>!qs.some(y=>y.page===x.page&&y.number===x.number)));}
 }
}
for(const [p,n] of [[797,36],[798,38],[798,39],[800,46],[800,47],[801,48],[801,49],[801,50],[804,60]]){
 q=find(p,n);if(q){const result=parse(q.original);if(result)Object.assign(q,result);}
}
q=find(800,44);
if(q){
 const opts=['Angioplastia coronaria.','Tratamiento médico.','By-pass aortocoronario.','Inhibidores de la ECA.','Trasplante cardíaco.'];
 const fragments=opts.map((o,i)=>qs.find(x=>x.page===800&&x.number===i+1&&flat(x.stem)===o));
 if(fragments.every(Boolean)){assign(q,q.stem,opts,['1','2','3','4','5']);q.original+='\n'+opts.map((o,i)=>(i+1)+'. '+o).join('\n');for(const f of fragments)qs.splice(qs.indexOf(f),1);}
}
q=find(812,11);
if(q)assign(q,q.original.split(/^\s*f\)/m)[0],['Clamidia trachomatis.','Neisseria gonorrea','Ureoplasma Urealiticum','E. coli','Pseudomona Aeruginosa'],['F','G','H','I','J']);
q=find(812,12);
if(q)assign(q,q.stem,['Muestra venosa','Enfisema pulmonar','Bronquitis crónica','Neumonía','Embolia pulmonar'],['A','B','F','G','H']);
qs.sort((a,b)=>a.page-b.page||a.line-b.line);
})();

/* Medicina 2022: split source questions 65/66 and 69/70 without changing existing IDs. */
(function(){
const qs=window.LUTIPS_QUESTIONS,pages=new Map(window.LUTIPS_PAGES||[]);
for(const [id,n,p,stem,opts] of [
 ['529:65:1728',66,530,'¿En qué pacientes se aconseja rastreo de bacteriuria asintomática (BA)?',['Pacientes institucionalizados y/o mayores de 65 años','Diabéticos','Pacientes que serán sometidos a procedimientos urológicos','Pacientes con alteraciones del tracto urinario y/o que requieren cateterización intermitente o sondaje vesical']],
 ['531:69:1731',70,531,'¿cuál de los siguientes fármacos tiene una acción inespecífica?',['Metoclopramida','Ranitidina','Omeprazol','Sucralfato']]
]){
 const q=qs.find(x=>x.id===id);if(!q)continue;
 const match=q.original.match(new RegExp('^\\s*'+n+'\\s+¿','m'));if(!match)continue;
 const raw=q.original.slice(match.index).trim(),head=q.original.slice(0,match.index).trim();
 const line=(pages.get(p)||'').split(/\r?\n/).findIndex(l=>new RegExp('^\\s*'+n+'\\s+¿').test(l));
 if(line<0)continue;
 if(!qs.some(x=>x.page===p&&x.number===n)){
  qs.push({id:p+':'+n+':recovered-2022-v1',page:p,number:n,line,stem,options:opts,letters:['A','B','C','D'],original:raw});
 }
 q.original=head;
 if(n===66){q.stem='¿Cuál de los siguientes antibióticos orales utilizaría en el tratamiento de un forúnculo con celulitis?';q.options=['Cefalexina','Penicilina','Clindamicina','Amoxicilina'];q.letters=['A','B','C','D'];}
 else{q.stem='cual de los siguientes No forma parte del examen fisico en la evaluacion del paciente con vértigo?';}
}
qs.sort((a,b)=>a.page-b.page||a.line-b.line);
})();

/* Recover March 2021 source items swallowed by the preceding question 26.
   Keep original identifiers for existing records; new IDs use source page and line. */
(function(){
const qs=window.LUTIPS_QUESTIONS,pages=new Map(window.LUTIPS_PAGES||[]);
const anchor=qs.find(x=>x.id==='877:26:3193');
if(!anchor)return;
const lines=[];
for(let p=877;p<=887;p++){
 const rows=(pages.get(p)||'').split(/\r?\n/);
 for(let i=0;i<rows.length;i++){
  if(p===877&&i<=18)continue;
  if(p===887&&i>=21)break;
  lines.push({p,i,t:rows[i]});
 }
}
const starts=lines.map((x,i)=>({i,m:x.t.match(/^\s*(\d{1,3})\s*-\s*(\S.*)$/)})).filter(x=>x.m);
function recover(p,line,n,raw){
 if(qs.some(q=>q.page===p&&q.line===line))return;
 const a=raw.split(/\r?\n/),opts=[],stem=[];
 let current=null;
 for(let i=0;i<a.length;i++){
  let l=a[i].trim();if(!l||l==='.'||/^CAMPOS MARÍA LUCÍA\s*[–-]\s*MEDICINA\.?$/i.test(l))continue;
  if(i===0)l=l.replace(/^\d{1,3}\s*-\s*/,'');
  const m=l.match(/^([a-h])\s*[-.)]\s*(.+)$/i);
  if(m){current={letter:m[1].toUpperCase(),text:m[2]};opts.push(current);}
  else if(current)current.text+=' '+l;else stem.push(l);
 }
 qs.push({id:p+':'+n+':recovered-2021-line'+line,page:p,number:n,line,stem:stem.join(' '),options:opts.map(o=>o.text),letters:opts.map(o=>o.letter),original:raw});
}
for(let j=0;j<starts.length;j++){
 const x=starts[j],loc=lines[x.i],n=Number(x.m[1]),raw=lines.slice(x.i,starts[j+1]?.i??lines.length).map(l=>l.t).join('\n').trim();
 recover(loc.p,loc.i,n,raw);
}
const marker=anchor.original.indexOf('Examen Choice – Marzo 2021');
if(marker>=0){anchor.original=anchor.original.slice(0,marker).trim();anchor.stem='Cual es emergencia hipertensiva?';}
const prior=qs.find(x=>x.id==='876:22:3190');
if(prior){
 const m=prior.original.match(/^\s*23\s*-\s*outra Causa/m);
 if(m){const raw=prior.original.slice(m.index).trim();recover(876,36,23,raw);prior.original=prior.original.slice(0,m.index).trim();prior.stem='Paciente 65, con perdida de equilibrio hace 2 meses y ahora con perdida de la voz, cual dx?';prior.options=['parkinson','meniere'];prior.letters=['A','B'];}
}
qs.sort((a,b)=>a.page-b.page||a.line-b.line);
})();

/* March 2021: restore three questions introduced by en-dash numbering. */
(function(){
const qs=window.LUTIPS_QUESTIONS,pages=new Map(window.LUTIPS_PAGES||[]);
for(const [id,p,n,stem,options,letters,parentStem,parentOptions,parentLetters] of [
['884:116:recovered-2021-line23',884,59,'Paciente COVID, dímero-D de 750 y PaFi en 112 con ARm. Cuál es la conducta adecuada?',['Posición prono','Agrega anticoagulante','Cambia la FiO2'],['D','E','F'],'Tratamiento paciente con insuficiencia cardiaca',['IECA, betabloqueante y espironolactona'],['B']],
['884:62:recovered-2021-line42',884,63,'Antígeno Carcinoembrionario (CEA)',['Seguimiento para detectar recurrencia luego de resección'],['B'],'Lesiones costrosas en rostro',['Impétigo'],['B']],
['885:66:recovered-2021-line11',885,67,'Flujo vaginal',['Leucorrea fisiológica'],['B'],'Erupción espalda',['Enfermedad celíaca (dermatitis herpetiforme)'],['B']]
]){
const q=qs.find(x=>x.id===id);if(!q)continue;
const re=new RegExp('^\\s*'+n+'\\s+[–—]\\s*','m');
const match=q.original.match(re);if(!match)continue;
const line=(pages.get(p)||'').split(/\r?\n/).findIndex(l=>re.test(l));
if(line<0)continue;
if(!qs.some(x=>x.page===p&&x.line===line))qs.push({id:p+':'+n+':recovered-2021-extra',page:p,number:n,line,stem,options,letters,original:q.original.slice(match.index).trim()});
q.original=q.original.slice(0,match.index).trim();q.stem=parentStem;q.options=parentOptions;q.letters=parentLetters;
}
qs.sort((a,b)=>a.page-b.page||a.line-b.line);
})();

/* February 2015: restore the 59–70 sequence and join a lab/dose numeric fragment to question 12. */
(function(){
 const qs=window.LUTIPS_QUESTIONS,pages=new Map(window.LUTIPS_PAGES||[]);
 const head=qs.find(q=>q.id==='675:59:2485');
 const clean=s=>s.replace(/\n\s*\.\s*(?=\n|$)/g,' ').replace(/\s+/g,' ').trim();
 if(head){
 const raw=head.original, ms=[...raw.matchAll(/^\s*(6[0-9]|70)\s*-\s*/gm)];
 const starts=[[59,0,0],...ms.map(m=>[Number(m[1]),m.index,m[0].length])];
 const locs={59:[675,34],60:[676,7],61:[676,21],62:[676,28],63:[676,39],64:[677,3],65:[677,10],66:[677,20],67:[677,26],68:[677,32],69:[677,39],70:[677,45]};
 const records=starts.map(([n,start,skip],i)=>{
 const rawPart=raw.slice(start,starts[i+1]?.[1]??raw.length).trim();
 const body=n===59?rawPart:rawPart.replace(/^\d+\s*-\s*/,'');
 const opts=[...body.matchAll(/^\s*([A-E])\s*-\s*/gm)];
 if(opts.map(m=>m[1]).join('')!=='ABCDE')return null;
 const [page,line]=locs[n];
 return {id:n===59?head.id:page+':'+n+':recovered-2015-line'+line,page,number:n,line,stem:clean(body.slice(0,opts[0].index)),options:opts.map((m,j)=>clean(body.slice(m.index+m[0].length,opts[j+1]?.index??body.length))),letters:['A','B','C','D','E'],original:rawPart};
 });
 if(records.length===12&&records.every(Boolean)){
 Object.assign(head,records[0]);for(const q of records.slice(1))if(!qs.some(x=>x.id===q.id))qs.push(q);
 }
 }
 const q=qs.find(x=>x.id==='663:12:2437'),f=qs.find(x=>x.id==='663:300:2438');
 if(q&&f){
 const raw=(pages.get(663)||'').split(/\r?\n/).slice(23,43).join('\n').trim(),body=raw.replace(/^12\.\s*/,'');
 const opts=[...body.matchAll(/^\s*([A-E])\.\s+/gm)];
 if(opts.map(m=>m[1]).join('')==='ABCDE'){
 q.stem=clean(body.slice(0,opts[0].index));q.options=opts.map((m,i)=>clean(body.slice(m.index+m[0].length,opts[i+1]?.index??body.length)));q.letters=['A','B','C','D','E'];q.original=raw;qs.splice(qs.indexOf(f),1);
 }
 }
 qs.sort((a,b)=>a.page-b.page||a.line-b.line);
})();

/* 2008: split unnumbered peritonitis question and join esophageal rupture case split by page break. */
(function(){
const qs=window.LUTIPS_QUESTIONS;
const a=qs.find(q=>q.id==='797:37:2917');
if(a){const m=a.original.match(/cual de los siguientes\s+esquemas antibióticos/i);if(m){const raw=a.original.slice(m.index).trim(),head=a.original.slice(0,m.index).trim();const re=/\b([a-e])-\s*/gi,ms=[...raw.matchAll(re)];if(ms.map(m=>m[1].toUpperCase()).join('')==='ABCDE'){const clean=t=>t.replace(/\s+/g,' ').trim();const id='798:37:recovered-2008-peritonitis';if(!qs.some(q=>q.id===id))qs.push({id,page:798,number:37,line:5,stem:clean(raw.slice(0,ms[0].index)),options:ms.map((m,i)=>clean(raw.slice(m.index+m[0].length,ms[i+1]?.index??raw.length))),letters:['A','B','C','D','E'],original:raw});a.original=head;a.options=['tumor hepático','colecistitis aguda','pancreatitis','vólvulo de colonizquierdo','dilatación gástrica aguda'];a.letters=['A','B','C','D','E'];}}}
const b=qs.find(q=>q.id==='806:68:2952'),c=qs.find(q=>q.id==='807:69:2953');
if(b&&c&&b.options.length===0&&c.options.length===4){b.stem=b.stem.replace(/\s*\.\s*$/,'')+' '+c.stem;b.original=b.original+'\n'+c.original;b.options=c.options.slice();b.letters=c.letters.slice();qs.splice(qs.indexOf(c),1);}
qs.sort((a,b)=>a.page-b.page||a.line-b.line);
})();

/* 2013: restore questions 36–39 from the merged 35th record. */
(function(){
const qs=window.LUTIPS_QUESTIONS,q=qs.find(x=>x.id==='633:35:2319');if(!q)return;
const raw=q.original,marks=[...raw.matchAll(/^\s*(36|37|38|39)\s+(?=\S)/gm)];
if(marks.map(m=>m[1]).join(',')!=='36,37,38,39')return;
const starts=[{n:35,i:0,len:0},...marks.map(m=>({n:+m[1],i:m.index,len:m[0].length}))],clean=x=>x.replace(/\s+/g,' ').trim(),loc={36:18,37:26,38:40,39:49};
const records=starts.map((m,i)=>{let original=raw.slice(m.i,starts[i+1]?.i??raw.length).trim(),body=raw.slice(m.i+m.len,starts[i+1]?.i??raw.length).trim(),opts=[...body.matchAll(/^\s*([A-E])\)\s+/gm)];if(opts.map(x=>x[1]).join('')!=='ABCDE')return null;return {id:m.n===35?q.id:'633:'+m.n+':recovered-2013-line'+loc[m.n],page:633,number:m.n,line:m.n===35?q.line:loc[m.n],stem:clean(body.slice(0,opts[0].index)),options:opts.map((o,j)=>clean(body.slice(o.index+o[0].length,opts[j+1]?.index??body.length))),letters:['A','B','C','D','E'],original};});
if(records.every(Boolean)){Object.assign(q,records[0]);for(let x of records.slice(1))if(!qs.some(y=>y.id===x.id))qs.push(x);qs.sort((a,b)=>a.page-b.page||a.line-b.line);}
})();

/* 2013: join the original septic arthritis question split at a laboratory reference value. */
(function(){const qs=window.LUTIPS_QUESTIONS,a=qs.find(q=>q.id==='642:80:2360'),b=qs.find(q=>q.id==='643:11:2361');if(a&&b&&!a.options.length&&b.options.length===5){a.stem=a.stem.trim()+' '+b.stem.trim();a.original=a.original.trim()+'\n'+b.original.trim();a.options=b.options.slice();a.letters=b.letters.slice();qs.splice(qs.indexOf(b),1);}})();

/* 2013: recover separate questions from three concatenated source records. */
(function(){
const qs=window.LUTIPS_QUESTIONS,pages=window.LUTIPS_PAGES||[];
const plans=[['651:30:2405',[0,11,23]],['655:43:2423',[0,14,28,39,59,74]],['657:61:2424',[0,12,20,41,47,60,74,83,91,100,108,121,129,136]]];
const clean=s=>s.replace(/^\s*\.\s*$/gm,'').replace(/\s+/g,' ').trim();
for(const [id,starts] of plans){const q=qs.find(x=>x.id===id);if(!q||q.options.length)continue;const lines=q.original.split(/\r?\n/);const records=starts.map((start,i)=>{
const original=lines.slice(start,starts[i+1]??lines.length).join('\n').trim();
const ms=[...original.matchAll(/^[ \t]*(?:\(([A-E])\)|([a-e])\.\s*|([a-e])\s+)(?=\S|\s*\S)/gm)];
const letters=ms.map(m=>(m[1]||m[2]||m[3]).toUpperCase());if(!['ABCD','ABCDE'].includes(letters.join('')))return null;
const first=lines[start].trim(),loc=pages.filter(([p])=>p>=q.page&&p<=q.page+5).flatMap(([p,t])=>t.split(/\r?\n/).map((l,line)=>({page:p,line,l:l.trim()}))).find(x=>x.l===first);
const number=i===0?q.number:(Number(first.match(/^(\d+)\s*-/)?.[1])||Number((q.number+i/100).toFixed(2)));
return {id:i===0?id:id+':split'+i,page:loc?.page??q.page,number,line:loc?.line??q.line+i/100,stem:clean(original.slice(0,ms[0].index)),options:ms.map((m,j)=>clean(original.slice(m.index+m[0].length,ms[j+1]?.index??original.length))),letters,original,sourceNumber:i===0?q.number:(first.match(/^(\d+)\s*-/)?.[1]??null)};
});if(records.every(Boolean)){Object.assign(q,records[0]);for(const x of records.slice(1))if(!qs.some(y=>y.id===x.id))qs.push(x);}}
qs.sort((a,b)=>a.page-b.page||a.line-b.line);
})();
