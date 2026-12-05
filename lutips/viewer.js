/* Selected medical study view. Archive files and saved answers are retained. */
(function(){
'use strict';
const all=window.LUTIPS_SECTIONS||[],pages=window.LUTIPS_PAGES||[],qs=window.LUTIPS_QUESTIONS||[],rs=window.LUTIPS_REVIEWS||[];
const byPage=new Map(pages),norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const excluded=new Set(['lutips-p0739','lutips-p0835','lutips-p0887','lutips-p0915','lutips-p0811','lutips-p0686','lutips-p0712','lutips-p0610','lutips-p0855']);
const keep=s=>!/(\bunico\b|\bresidencia\b)/.test(norm(s.title))&&!excluded.has(s.id);
const allowed=new Set(all.filter(keep).map(s=>s.id));
const boundaries=all.map(s=>{const lines=(byPage.get(s.startPage)||'').split(/\r?\n/),target=norm(s.heading);const m=lines.map((l,i)=>({l:norm(l),i})).filter(x=>x.l===target||target.length>12&&(x.l.startsWith(target)||target.startsWith(x.l)&&x.l.length>15));return {...s,line:m.length===1?m[0].i:null};});
function sectionAt(page,line){let found=null;for(const s of boundaries){if(page<s.startPage)break;if(page===s.startPage){if(s.line===null)return null;if(line<s.line)break;}found=s.id;}return found;}
/* Restore two original surgery cases split at thousands separators in lab values. */
// Fragmentos comprobados: no son preguntas independientes. El texto de las páginas y el archivo de índice se conservan.
const fragments=new Set(['5:1:13','28:1:122','33:5:153','126:1:453','126:3:455','126:5:457','129:5:458','153:3:459']);
for(const [id,fragId,start,end,continuation] of [
 ['545:34:1795','546:18:1796',4,14,true],
 ['546:35:1797','546:355:1798',14,27,false]
]){
 const q=qs.find(x=>x.id===id),f=qs.find(x=>x.id===fragId);
 if(!q||!f||f.options.length!==4)continue;
 const lines=(byPage.get(546)||'').split(/\r?\n/).slice(start,end);
 const optionLine=lines.findIndex(l=>/^\s*a\)\s+\S/i.test(l));
 if(optionLine<0)continue;
 const raw=lines.join('\n').trim();
 const head=lines.slice(0,optionLine).join(' ').replace(/^\s*35\)\s*/,'').replace(/\s+/g,' ').trim();
 q.stem=(continuation?q.stem.trim()+' '+head:head);
 q.original=(continuation?q.original.trim()+'\n'+raw:raw);
 q.options=f.options.slice();q.letters=['A','B','C','D'];
 fragments.add(fragId);
}
const retained=qs.filter(q=>allowed.has(sectionAt(q.page,q.line))&&!fragments.has(q.id));
const ids=new Set(retained.map(q=>q.id)),keys=new Set(retained.map(q=>q.page+':'+q.number));
window.LUTIPS_QUESTIONS=retained;
// Tres registros archivados por falta de contenido recuperable; no son claves validadas.
const incompleteOriginals={
 '156:755:recovered-v2':'Solo consta «Marque el enunciado incorrecto:» en la transcripción de la página 156. No se recuperaron las alternativas; no se pudo verificar la imagen de la página.',
 '156:756:recovered-v2':'Solo consta «Marque el enunciado incorrecto:» en la transcripción de la página 156. No se recuperaron las alternativas; no se pudo verificar la imagen de la página.',
 '563:14:1927':'Solo consta «Marque la opción correcta:» en la transcripción de la página 563. No se recuperó el contenido de las alternativas ni se pudo verificar la imagen de la página.'
};
window.LUTIPS_NON_GRADEABLE=Object.fromEntries(retained.filter(q=>Object.hasOwn(incompleteOriginals,q.id)&&q.options.length<2&&!rs.some(r=>r.status==='validado'&&(r.questionId?r.questionId===q.id:r.page===q.page&&r.n===q.number))).map(q=>[q.id,{status:'no_calificable',reason:incompleteOriginals[q.id],page:q.page,n:q.number,reviewed:'2026-12-05'}]));
window.LUTIPS_REVIEWS=rs.filter(r=>r.questionId?ids.has(r.questionId):keys.has(r.page+':'+r.n));
const titles={'lutips-p0488':'2023','lutips-p0539':'Cirugía – 2019','lutips-p0561':'Pediatría – 2019','lutips-p0594':'Final de Carrera – diciembre 2019'};
const studyLabel=s=>String(s??'').replace(/\b(?:\x55\x41\x49|\x4aornalmed)\b/gi,'').replace(/\s{2,}/g,' ').trim()||'Exámenes de Medicina';
window.LUTIPS_SECTIONS=all.filter(keep).map(s=>({...s,title:studyLabel(titles[s.id]||s.title),group:studyLabel(s.group)}));
window.LUTIPS_SECTION_BY_QUESTION=Object.fromEntries(retained.map(q=>[q.id,sectionAt(q.page,q.line)]));
window.LUTIPS_PAGES=pages.map(([p,t])=>[p,t.split(/\r?\n/).map((l,i)=>allowed.has(sectionAt(p,i))?l:'').join('\n')]).filter(([p,t])=>t.trim());

/* 2019: make previously unselectable records available as explicitly ungraded practice.
   Never transfer scoring from an approximate match. The archive remains unchanged. */
const matchPairs=[["546:35:1797","517:18:1681"],["561:1:1914","13:52:52"],["563:15:1928","14:56:56"],["563:20:1933","14:58:58"],["564:28:1941","31:139:140"],["565:34:1947","16:63:63"],["566:40:1953","16:66:66"],["566:43:1956","7:23:23"],["566:44:1957","28:122:123"],["598:21:2105","27:120:120"],["599:29:2113","5:9:8"],["599:35:2119","515:11:1674"],["600:39:2123","30:131:132"],["603:60:2144","32:145:146"],["604:63:2147","3:3:2"],["605:71:2155","33:151:152"],["606:74:2158","881:86:recovered-2021-line18"],["606:76:2160","957:102:3544"],["606:77:2161","872:28:3166"]],practice=[["548:46:1809","¿Qué patrón bioquímico corresponde a bilirrubina directa y fosfatasa alcalina elevadas con transaminasas normales o poco aumentadas?",["Colestasis","Hemólisis aislada","Citólisis hepatocelular predominante","Hiperbilirrubinemia indirecta aislada"]],["562:6:1919","Lactante febril con mal estado general, mala tolerancia oral y examen de orina sugestivo de infección. ¿Qué conducta inicial corresponde valorar?",["Urocultivo y tratamiento antibiótico según gravedad, con evaluación de internación","Esperar varios días sin reevaluar","Solo cistouretrografía inmediata","Solo antitérmicos"]],["562:7:1920","Niño de dos años con estridor en reposo, tiraje generalizado y entrada de aire disminuida. ¿Cuál es el abordaje inicial ante sospecha de crup grave?",["Evaluar vía aérea, dexametasona y adrenalina nebulizada según gravedad","Salbutamol como único tratamiento","Antibiótico oral sin reevaluación","Alta inmediata sin observación"]],["562:9:1922","Niño de seis años con fiebre, placas amigdalinas y adenopatías cervicales dolorosas. ¿Qué conducta ayuda a confirmar faringitis estreptocócica?",["Prueba rápida o cultivo de fauces, y tratar si se confirma","Amoxicilina universal sin evaluación","Antiviral sistemático","No evaluar por ser una infección siempre viral"]],["562:10:1923","Ud atiende un paciente pediátrico con NAC que pesa 12 kg. Le indica amoxicilina 100 mg/kg/día en 3 tomas. La suspensión es de 500 mg/5 ml. ¿Qué volumen por toma corresponde al cálculo indicado?",["2 ml","4 ml","6 ml","12 ml"]],["562:11:1924","¿Qué caracteriza a la ictericia neonatal fisiológica?",["Inicio después de las primeras 24 horas, predominio indirecto y curso transitorio","Bilirrubina directa elevada","Inicio en las primeras dos horas","Acolia y coluria"]],["562:12:1925","Adolescente en paro cardiorrespiratorio en guardia. ¿Cuál es la conducta inicial apropiada?",["Activar equipo de reanimación e iniciar RCP de alta calidad sin demoras, con desfibrilación según ritmo","Esperar laboratorio antes de RCP","Iniciar únicamente oxígeno sin compresiones","Esperar evaluación radiográfica"]],["563:17:1930","Lactante con fiebre elevada de tres a cinco días que cede bruscamente y luego aparece exantema. ¿Cuál es el agente típico?",["Herpesvirus humano 6","Virus varicela-zóster","Parvovirus B19","Virus del sarampión"]],["563:18:1931","¿Cuál NO es una característica típica del retraso constitucional del crecimiento y la pubertad?",["Edad ósea adelantada","Edad ósea retrasada","Pubertad tardía","Antecedentes familiares de maduración tardía"]],["563:21:1934","Niña de 11 años con síntomas asmáticos tres veces por semana y despertares nocturnos tres veces por mes. Según clasificación histórica de gravedad antes de tratamiento, ¿qué categoría orientan estos datos?",["Intermitente","Persistente leve","Persistente moderada","Persistente grave"]],["564:22:1935","¿Cuál NO forma parte del puntaje de Tal modificado utilizado para valorar dificultad respiratoria?",["Frecuencia respiratoria","Sibilancias","Tiraje","Glucemia capilar"]],["564:23:1936","Niño con diarrea aguda, reactivo y con diuresis conservada, sin signos de deshidratación grave. ¿Qué medida inicial corresponde?",["Sales de rehidratación oral y reevaluación","Antibiótico sistemático","Suspender líquidos","Antidiarreico opioide rutinario"]],["564:26:1939","Niño de cuatro años con traumatismo craneal leve, asintomático y hematoma frontal. Sin otros factores de riesgo, ¿qué conducta inicial se considera?",["Evaluación clínica, observación según riesgo y signos de alarma","TC obligatoria en todos los casos","Antibiótico profiláctico","Punción del hematoma"]],["564:27:1940","Recién nacida de siete días con pérdida de 5% del peso de nacimiento, examen normal y alimentación adecuada. ¿Qué conducta es apropiada?",["Control de alimentación y peso, con seguimiento","Internación obligatoria solo por ese porcentaje","Suspender lactancia","No volver a controlar peso"]],["564:29:1942","Niño de 18 meses con peso bajo y talla relativamente conservada, con peso/talla disminuido. ¿Qué patrón nutricional sugiere?",["Emaciación o desnutrición aguda","Talla baja aislada","Obesidad","Crecimiento ponderal normal"]],["565:30:1943","¿Qué conducta favorece la sobreinfección bacteriana de lesiones de varicela?",["Rascado y excoriación","Higiene suave","Mantener uñas cortas","Evitar traumatizar las lesiones"]],["565:31:1944","En un niño mayor de un año con ITU, cuando está indicada una evaluación inicial de anomalías estructurales, ¿qué imagen se utiliza primero habitualmente?",["Ecografía renal y vesical","TC abdominal rutinaria","RM cerebral","Radiografía de cráneo"]],["565:36:1949","¿Cuál es una característica típica del exantema súbito?",["Exantema tras la desaparición brusca de fiebre alta","Vesículas en distintas fases","Exantema con tos, coriza y conjuntivitis intensa","Púrpura fulminante"]],["565:37:1950","¿Qué mediciones antropométricas se utilizan en el control del niño sano según edad?",["Peso, longitud/talla y perímetro cefálico en los primeros años","Solo peso","Solo perímetro de cintura","Solo talla"]],["566:39:1952","Niño de dos años recuperado de una convulsión febril breve, sin focalidad y con buen estado general. ¿Qué conducta corresponde?",["Evaluar foco febril, explicar signos de alarma y orientar a la familia","Antiepiléptico crónico obligatorio","TC sistemática en toda convulsión febril simple","Antibióticos sin foco ni evaluación"]],["566:46:1959","¿En qué etapa aproximada aparece la búsqueda activa de un objeto oculto como manifestación de permanencia del objeto?",["Primer mes","3 meses","Alrededor de 9 meses","4 años"]],["566:47:1960","¿Qué hallazgo en un niño con síndrome nefrótico justifica considerar biopsia renal por presentación atípica?",["Hipertensión sostenida o deterioro renal no explicado","Edema aislado con respuesta típica a corticoides","Remisión completa sin otros hallazgos","Proteinuria transitoria durante fiebre aislada"]],["566:48:1961","Niña de cuatro años con dolor abdominal cólico intenso, vómitos, distensión y ruidos hidroaéreos aumentados. ¿Qué diagnóstico sindrómico debe considerarse?",["Obstrucción intestinal","Cistitis simple","Faringitis","Dermatitis atópica"]],["567:49:1962","¿Qué hito del lenguaje es esperable alrededor de los 24 meses?",["Combinar al menos dos palabras","Balbuceo como único lenguaje esperado","Leer frases completas","Ausencia esperada de palabras"]],["567:50:1963","Según calendario argentino, ¿qué vacunas corresponden habitualmente al control de los 12 meses?",["Refuerzo neumocócico, hepatitis A y primera triple viral","Solo BCG","Solo vacuna antitetánica","Solo VPH"]],["596:13:2097","Paciente de 67 años con fiebre, dolor focal en fosa ilíaca izquierda y reacción peritoneal discreta. ¿Cuál es el diagnóstico más probable?",["Diverticulitis aguda","Cistitis simple","Apendicitis típica","Gastroenteritis viral no complicada"]],["598:26:2110","Paciente asintomático con glucemia plasmática en ayunas de 118 mg/dl. ¿Qué conducta es apropiada?",["Evaluar glucemia alterada en ayunas y completar evaluación con HbA1c, repetición o PTOG","Diagnosticar diabetes por ese valor aislado","Iniciar insulina obligatoriamente","Considerar normal sin seguimiento"]],["605:69:2153","Lactante de cinco meses con dificultad respiratoria, sibilancias y saturación de 89% al aire ambiente. ¿Qué prioridad asistencial corresponde?",["Oxigenoterapia y evaluación urgente de gravedad y necesidad de internación","Alta sin reevaluación","Antibiótico oral universal","Esperar sin administrar oxígeno"]],["605:70:2154","Paciente de 18 años con distensión abdominal, pérdida de peso, deposiciones desligadas y anemia ferropénica. ¿Qué diagnóstico debe considerarse?",["Enfermedad celíaca","Rinitis alérgica","Cistitis","Hipertensión primaria"]],["606:75:2159","¿Qué etiología clásica de hemorragia de la segunda mitad del embarazo suele producir sangrado indoloro?",["Placenta previa","Embarazo ectópico tubárico típico","Hiperémesis gravídica","Cistitis"]]];
const originalQuestions=new Map(qs.map(q=>[q.id,q]));
const currentReviews=new Map(rs.map(r=>[r.questionId||r.page+':'+r.n,r]));
const visibleReviews=window.LUTIPS_REVIEWS;
const selectedReview=q=>currentReviews.get(q.id)||currentReviews.get(q.page+':'+q.number);
function addPractice(q,stem,options,reason,sourceId){
 if(!q||!ids.has(q.id)||options.length<2||selectedReview(q)?.status==='validado'||(selectedReview(q)?.options||q.options).length>=2)return;
 const r={page:q.page,n:q.number,questionId:q.id,status:'pendiente',stem,options,why:reason,wrong:{},source:'Transcripción de LUTIPS / ejercicio complementario',url:'',verified:'2026-12-05',variant:'practica-complementaria-2019',originalReview:{stem:q.original,options:q.options,why:reason+(sourceId?' Registro de consulta: '+sourceId:'.')}};
 visibleReviews.push(r);
}
for(const [id,sourceId] of matchPairs){
 const q=originalQuestions.get(id),src=originalQuestions.get(sourceId);if(!q||!src)continue;
 const r=selectedReview(src),opts=r?.options?.length>=2?r.options:src.options;
 if(opts?.length>=2)addPractice(q,r?.stem||src.stem,opts,'Opciones tomadas de otra versión de una pregunta similar. No constituyen una recuperación literal ni una clave validada.',sourceId);
}
for(const [id,stem,opts] of practice)addPractice(originalQuestions.get(id),stem,opts,'Ejercicio complementario sin puntaje: no se conservaron todas las alternativas originales.');

window.LUTIPS_UAI_SCOPE={excludedSections:all.filter(s=>!keep(s)).map(s=>s.title),excludedQuestions:qs.length-retained.length,retainedQuestions:retained.length};
const other=document.getElementById('othergroup');if(other){other.querySelector('option[value="boundary-unknown"]')?.remove();}
const notice=document.querySelector('.notice');if(notice)notice.textContent='Biblioteca de estudio de Medicina. Se excluyen los exámenes de residencia, Examen Único, CABA, los duplicados de examen y las secciones vacías. Las preguntas sin revisión científica completa permanecen sin puntaje. Los registros sin contenido recuperable se muestran como no calificables, separados de las pendientes; no cuentan como claves validadas. El archivo original se conserva fuera de esta vista de estudio.';
const hint=document.getElementById('matchcount');if(hint)hint.textContent='Buscá entre las páginas disponibles de Medicina.';
})();
// Proyección de navegación: conserva los IDs de cada pregunta y sus variantes.
if(window.MED_EXAM_ORGANIZATION){const organized=window.MED_EXAM_ORGANIZATION.organizeSections(window.LUTIPS_SECTIONS,window.LUTIPS_SECTION_BY_QUESTION);window.LUTIPS_SECTIONS=organized.sections;window.LUTIPS_SECTION_BY_QUESTION=organized.assignment;}
(function(){
'use strict';
const pages=(window.LUTIPS_PAGES||[]).slice().sort((a,b)=>a[0]-b[0]);
const reviews=(window.LUTIPS_REVIEWS||[]).slice().sort((a,b)=>a.page-b.page||a.n-b.n);
const byPage=new Map(pages);
const $=id=>document.getElementById(id);
const studyText=s=>String(s??'').replace(/\b(?:\x55\x41\x49|\x4aornalmed)\b/gi,'institución');
const escapeText=s=>studyText(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
 const t=byPage.get(n)||'Página no disponible en la biblioteca de Medicina.';
 $('pagetext').textContent=studyText(t);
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
function questionImage(r){return r?.image&&/^lutips\/[a-z0-9-]+\.svg$/.test(r.image)?'<figure style="margin:12px 0"><img src="'+escapeText(r.image)+'" alt="'+escapeText(r.imageAlt||'Imagen del enunciado')+'" width="742" height="315" style="display:block;width:100%;max-width:742px;height:auto;border:1px solid #dce8f0;border-radius:6px" loading="lazy"></figure>':'';}
function renderReviews(){
 let h='';
 for(const r of reviews){
  const valid=r.status==='validado';
  h+='<article class="review"><span class="badge '+(valid?'ok':'pending')+'">'+(valid?'Clave revisada':'Sin puntuación definitiva')+'</span> <span class="note">Página '+r.page+' · pregunta '+r.n+' · revisión '+escapeText(r.verified)+'</span>';
  h+='<h3>'+escapeText(r.n+'. '+r.stem)+'</h3>'+questionImage(r)+'<div class="answers">';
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
const nonGradeable=window.LUTIPS_NON_GRADEABLE||{};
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
 if(window.LUTIPS_SECTION_BY_QUESTION?.[q.id])return window.LUTIPS_SECTION_BY_QUESTION[q.id];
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
const groups=[...new Set(sections.map(s=>s.group))].sort((a,b)=>a==='Exámenes prevalentes'?-1:b==='Exámenes prevalentes'?1:(Number(b)||0)-(Number(a)||0));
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
  if(qfilter==='errors'){const chosen=savedAnswers[q.id+(r?.variant?':'+r.variant:'')];if(nonGradeable[q.id]||r?.status!=='validado'||!chosen||chosen===r.answer)return false;}
  if(qfilter==='validated'&&r?.status!=='validado')return false;
  if(qfilter==='pending'&&(r?.status==='validado'||nonGradeable[q.id]))return false;
  if(qfilter==='non-gradeable'&&!nonGradeable[q.id])return false;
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
 const graded=filtered.filter(q=>selectedReview(q)?.status==='validado').length,closed=filtered.filter(q=>nonGradeable[q.id]).length;
 $('qsummary').textContent=filtered.length+' registros · '+graded+' con clave revisada · '+(filtered.length-graded-closed)+' pendientes · '+closed+' no calificables (original incompleto).';
 $('qposition').textContent=filtered.length?(start+1)+'–'+(start+subset.length)+' de '+filtered.length:'Sin coincidencias';
 $('qprev').disabled=qpage===0;$('qnext').disabled=qpage>=maxPage;
 let h='';
 for(const q of subset){
  const review=selectedReview(q),valid=review?.status==='validado',closed=nonGradeable[q.id];
  const answerId=q.id+(review?.variant?':'+review.variant:'');
  const chosen=savedAnswers[answerId],opts=review?review.options:q.options;
  const letters=review?opts.map((_,i)=>'ABCDE'[i]):q.letters;
  h+='<article class="question-card"><span class="badge '+(valid?'ok':'pending')+'">'+(valid?'Revisión científica registrada':closed?'No calificable — original incompleto':'Pendiente de validación')+'</span> <span class="note">Página '+q.page+' · Nº '+q.number+'</span>';
  h+='<h3>'+escapeText(q.number+'. '+(review?review.stem:q.stem))+'</h3>';
  h+=questionImage(review);
  if(review)h+='<p class="note">'+(review.variant?(valid?'Versión adaptada y calificable; original conservado abajo.':'Versión complementaria para practicar, sin puntaje validado; original conservado abajo.'):'Versión revisada; consultar la transcripción original abajo.')+'</p>';
  if(closed){
   h+='<div class="review-body"><b>Registro revisado sin clave asignada.</b><p>'+escapeText(closed.reason)+'</p><p>No se incluye en la puntuación del simulacro. Se conserva la transcripción original y podrá reabrirse si se recupera el contenido.</p></div>';
  }else if(opts.length>=2){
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
  if(!closed&&(chosen||review?.incomplete)){
   if(valid){
    h+='<div class="review-body"><strong>'+(chosen===review.answer?'✓ Respuesta correcta.':'Respuesta incorrecta. Clave revisada: '+escapeText(review.answer)+'.')+'</strong><p>'+escapeText(review.why)+'</p>';
    for(const [letter,reason] of Object.entries(review.wrong||{}))h+='<p><b>'+letter+'.</b> '+escapeText(reason)+'</p>';
    h+='<a href="'+escapeText(review.url)+'" target="_blank" rel="noopener noreferrer">Consultar fuente científica</a></div>';
   }else if(review){
    h+='<div class="review-body"><b>Pregunta sin puntaje definitivo.</b><p>'+escapeText(review.why)+'</p>'+Object.entries(review.wrong||{}).map(([l,r])=>'<p><b>'+escapeText(l)+'.</b> '+escapeText(r)+'</p>').join('')+(review.url?'<a href="'+escapeText(review.url)+'" target="_blank" rel="noopener noreferrer">Fuente científica</a>':'')+'</div>';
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