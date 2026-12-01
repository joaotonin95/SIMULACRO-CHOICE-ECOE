
/* Adaptaciones de estudio, bloque 1. */
for(const p of []){const q=EX.find(e=>e.id===p.id)?.qs.find(q=>q.n===p.n);if(!q)continue;q.q+=' [Alternativa adaptada para estudio.]';q.o[p.j]=p.opt;const a='ABCDE'[p.j],o={};q.o.forEach((_,j)=>{if(j!==p.j)o['ABCDE'[j]]=p.wrong.shift()});(KEY[p.id]??={})[p.n]={a,why:p.why,o,src:p.src,src_url:p.src_url,status:'validada',calificable:true};}




for(const p of []){const q=EX.find(e=>e.id===p.id).qs.find(q=>q.n===p.n);q.q=(p.q||q.q)+' [Adaptada para estudio.]';if(p.id==='iar-2026-completo'&&p.n===6)q.o=['18%','9%','27%','36%'];q.o[p.j]=p.opt;const o={};q.o.forEach((_,j)=>{if(j!==p.j)o['ABCDE'[j]]=p.wrong.shift()});(KEY[p.id]??={})[p.n]={a:'ABCDE'[p.j],why:p.why,o,src:p.src,src_url:p.src_url,status:'fundamentada',calificable:true};}


for(const [id,n,j,stem,opt,why,o,src,src_url] of [["iar-2026-completo",87,2,"Paciente con cáncer pulmonar, edema facial y cervical, disnea, sin estridor ni compromiso neurológico o hemodinámico. ¿Cuál es el estudio inicial de elección ante sospecha de síndrome de vena cava superior?","TC de tórax con contraste intravenoso.","La TC contrastada identifica nivel, extensión y causa de la obstrucción. El tratamiento depende de gravedad y etiología; el stent puede aliviar síntomas graves.",{"A":"La biopsia no debe preceder necesariamente a la imagen.","B":"Radioterapia inmediata no es universal.","D":"La opción no especifica el estudio contrastado de elección."},"ACR Appropriateness Criteria","https://acsearch.acr.org/"]]){const q=EX.find(e=>e.id===id).qs.find(q=>q.n===n);q.q=stem+' [Adaptada para estudio; no reproduce el enunciado original.]';q.o[j]=opt;if(id==='iar-2026-completo'&&n===87)q.o[3]='Radiografía simple como único estudio';(KEY[id]??={})[n]={a:'ABCDE'[j],why,o,src,src_url,status:'fundamentada',calificable:true};}


for(const [id,n,j,stem,opt,why,wrong,src,src_url] of []){const q=EX.find(e=>e.id===id).qs.find(q=>q.n===n);q.q=(stem||q.q)+' [Adaptada para estudio.]';q.o[j]=opt;if(id==='area-5'&&n===20)q.o[3]='Anticuerpos anti-transglutaminasa';const o={};q.o.forEach((_,i)=>{if(i!==j)o['ABCDE'[i]]=wrong.shift()});KEY[id][n]={a:'ABCDE'[j],why,o,src,src_url,status:'fundamentada',calificable:true};}



const additionalRevisions = [
];
for (const {id, n, stem, options, ...key} of additionalRevisions) {
  const question = EX.find(exam => exam.id === id).qs.find(q => q.n === n);
  question.q = stem + ' [Adaptada para estudio.]';  question.reviewVersion = 'nov26';
  if (options) question.o = options;
  KEY[id][n] = {...key, calificable:true, status:'fundamentada'};
}

const specialtyRevisions = [
];
for (const {id, n, stem, options, ...key} of specialtyRevisions) {
  const question = EX.find(exam => exam.id === id).qs.find(q => q.n === n);
  question.q = stem + ' [Adaptada para estudio.]';  question.reviewVersion = 'nov26';
  if (options) question.o = options;
  KEY[id][n] = {...key, calificable:true, status:'fundamentada'};
}

function applyDatedReviews(reviews) {
  for (const {ids, stem, options, ...key} of reviews) {
    for (const identifier of ids) {
      const [examId, n] = identifier.split(':');
      const exam = EX.find(candidate => candidate.id === examId);
      if (!exam) continue;
      const question = exam.qs.find(candidate => candidate.n === Number(n));
      if (!question) continue;
      question.q = stem + ' [Adaptada para estudio.]';
      question.reviewVersion = 'nov26';
      if (options) question.o = options;
      KEY[examId][n] = {...key, status:'fundamentada', calificable:true};
    }
  }
}

applyDatedReviews([
  {"ids":["abril-2022:67"],"stem":"¿Qué práctica de alimentación del lactante se asocia con mayor riesgo de otitis media?","a":"B","options":["Sostenerlo semierguido en brazos durante la toma","Darle la mamadera acostado en decúbito supino","Ofrecer leche materna","Retirar la mamadera al terminar"],"why":"El uso de mamadera en posición supina es una práctica modificable asociada con otitis media.","src":"College of Registered Nurses of Saskatchewan · Otitis Media: Pediatric, p. 2, Predisposing and Risk Factors","src_url":"https://www.crns.ca/wp-content/uploads/2022/05/Otitis-Media-Pediatric-CDT-2022.pdf","originalId":"abril-2022:67","verifiedOn":"2026-11-26","o":{"A":"Sostener al lactante semierguido durante la toma evita la posición supina.","C":"La lactancia materna se asocia con menor riesgo de otitis media.","D":"Retirar la mamadera al terminar evita que quede apoyada durante el sueño."}},
  {"ids": ["abril-2022:78"], "stem": "Adulto con tuberculosis pulmonar confirmada que vuelve tras interrumpir el tratamiento. ¿Qué estudio orienta la selección del nuevo esquema?", "a": "D", "options": ["PPD", "Hemograma aislado", "Serología para tuberculosis", "Prueba molecular rápida de resistencia a rifampicina y cultivo con sensibilidad"], "why": "La prueba molecular en una muestra respiratoria identifica rápidamente resistencia a rifampicina. El cultivo y las pruebas de sensibilidad complementarias permiten ajustar el esquema, especialmente tras tratamiento previo.", "src": "OMS · Consolidated guidelines on tuberculosis, módulo 3, diagnóstico, 2025", "src_url": "https://www.who.int/publications/i/item/9789240107984", "o": {"A": "La PPD informa sensibilización inmunológica y no determina sensibilidad antibiótica.", "B": "El hemograma puede orientar la evaluación general pero no identifica resistencia del bacilo.", "C": "La serología no establece el perfil de sensibilidad de Mycobacterium tuberculosis."}, "status": "fundamentada", "calificable": true, "originalId": "abril-2022:78", "verifiedOn": "2026-11-27"},
  {"ids": ["abril-2022:80"], "stem": "Adulto asintomático de 28 años, sin diagnóstico de hipertensión. Según USPSTF, ¿qué práctica corresponde para su pesquisa?", "a": "B", "options": ["Troponina", "Medición estandarizada de presión arterial", "Radiografía de tórax", "Ergometría"], "why": "En adultos asintomáticos desde los 18 años se mide la presión con técnica estandarizada en consultorio. Un resultado elevado se confirma con mediciones ambulatorias o domiciliarias antes de iniciar tratamiento en la evaluación habitual.", "src": "USPSTF · Hypertension in Adults: Screening", "src_url": "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/hypertension-in-adults-screening/", "o": {"A": "La troponina detecta lesión miocárdica y no mide presión arterial.", "C": "La radiografía de tórax no detecta de forma confiable la hipertensión.", "D": "La ergometría evalúa la respuesta al esfuerzo y no reemplaza la medición de presión en reposo."}, "status": "fundamentada", "calificable": true, "originalId": "abril-2022:80", "verifiedOn": "2026-11-27"},
  {"ids": ["abril-2022:86"], "stem": "Según el CDC, ¿qué conducta comunicativa es esperable hacia los 9 meses?", "a": "D", "options": ["Frases de dos palabras", "Relata una historia", "Usa pronombres", "Balbucea cadenas de sonidos como mamamama"], "why": "Hacia los nueve meses, la mayoría produce sílabas repetidas, como «mamama» o «bababa». Ese balbuceo todavía puede carecer de un referente específico.", "src": "CDC · Indicadores del desarrollo a los 9 meses, lenguaje y comunicación", "src_url": "https://www.cdc.gov/act-early/es/milestones/9-months.html", "originalId": "abril-2022:86", "verifiedOn": "2026-11-27", "o": {"A": "Combinar dos palabras es una adquisición posterior al balbuceo.", "B": "Narrar una historia requiere un desarrollo del lenguaje muy posterior.", "C": "Usar pronombres requiere lenguaje expresivo más avanzado que el esperable a los nueve meses."}},
  {"ids": ["abril-2022:95"], "stem": "¿Qué condición corresponde a categoría 4 para iniciar un DIU de cobre según la OMS?", "a": "C", "options": ["Anemia ferropénica", "Hipertensión controlada", "Cervicitis purulenta actual", "Antecedente remoto de gonorrea tratada sin reinfección"], "why": "La cervicitis purulenta actual es categoría 4 para iniciar un DIU. Corresponde tratar la infección y diferir la inserción. La clasificación distingue inserción de continuación.", "src": "OMS · Criterios médicos de elegibilidad anticonceptiva, 6.ª edición, tabla de DIU", "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK619474/table/ch5.tab4/", "originalId": "abril-2022:95", "verifiedOn": "2026-11-27", "o": {"A": "La anemia ferropénica es categoría 2 para DIU de cobre por la posibilidad de mayor sangrado menstrual.", "B": "La hipertensión controlada no contraindica el DIU de cobre.", "D": "Una infección tratada en el pasado sin reinfección no equivale a cervicitis actual."}},
]);

applyDatedReviews([
  {"ids":["iar-2026-completo:83"],"stem":"En trauma facial con vía aérea amenazada y hemorragia externa exanguinante, un equipo dispone de varios reanimadores. ¿Cómo organizar las intervenciones iniciales?","a":"D","options":["Esperar la TC","Inmovilizar todas las fracturas primero","Completar el examen antes de comprimir","Asignar control inmediato de hemorragia y manejo simultáneo de vía aérea"],"why":"Ambas amenazas vitales requieren intervención inmediata. La asignación de roles evita demorar el control de sangrado o el manejo de vía aérea.","src":"  - “x” is control of exsang","src_url":"https://orthosurgery.ucsf.edu/sites/default/files/2026-03/WED-1045-Colwell-PDF-HREM%202026%20-%20Trauma%20Guidelines.pdf"},
  {"ids":["iar-2026-completo:84"],"stem":"Un fisicoculturista comenzó estanozolol oral y no toma otros fármacos. Presenta ictericia intensa, prurito, transaminasas modestamente elevadas y ecografía sin obstrucción. ¿Qué exposición explica el patrón?","a":"C","why":"Los anabólicos orales 17-alfa-alquilados pueden producir colestasis intensa con elevación proporcionalmente menor de aminotransferasas.","src":"[Table, Key Points].","src_url":"https://www.ncbi.nlm.nih.gov/books/NBK548931/table/AndrogenicSteroids.Tc/"},
  {"ids":["iar-agosto-2026:11"],"stem":"Mujer con hipercalcemia repetida, PTH elevada y fósforo bajo, función renal conservada, sin litio ni hipocalciuria. ¿Qué diagnóstico y evaluación son más apropiados?","a":"B","why":"La PTH debería suprimirse ante hipercalcemia. El perfil orienta a hiperparatiroidismo primario y corresponde evaluar afectación ósea y renal.","src":"Evaluation and Management of Primary Hyperparathyroidism: Summary Statement and Guidelines from the Fifth International Workshop","src_url":"https://www.endocrinology.org/media/boodt50x/bilezikian-et-al-guidelines.pdf"},
  {"ids":["iar-agosto-2026:38"],"stem":"Adulta con primer episodio confirmado de infección por Clostridioides difficile, sin íleo, shock ni megacolon. Según IDSA/SHEA, ¿cuál es el tratamiento si se dispone de ambas opciones?","a":"C","options":["Ciprofloxacina","Vancomicina IV como monoterapia","Fidaxomicina oral preferida, con vancomicina oral como alternativa aceptada","Solo antiperistálticos"],"why":"Para el episodio inicial no fulminante se prefiere fidaxomicina por la respuesta sostenida. La vancomicina oral es una alternativa aceptada.","src":"**Revision Dates**","src_url":"https://www.idsociety.org/globalassets/idsa/practice-guidelines/cdi-2021-focused-update.pdf?tk=da781ee7047c5c266657fb0598d9077c"},
  {"ids":["iar-agosto-2026:59"],"stem":"Gestante de 37 semanas con dolor abdominal súbito, sangrado oscuro, útero hipertónico y bradicardia fetal persistente. ¿Qué diagnóstico es más probable?","a":"B","options":["Trabajo de parto normal","Desprendimiento prematuro de placenta normoinserta","Placenta previa no complicada","Amenaza de parto pretérmino"],"why":"La hipertonía dolorosa y el compromiso fetal orientan a desprendimiento. Requiere evaluación obstétrica y estabilización urgentes.","src":"Placental Abruption (Abruptio Placentae) - Gynecology and Obstetrics - Merck Manual Professional Edition","src_url":"https://www.merckmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/placental-abruption-abruptio-placentae"},
  {"ids":["iar-agosto-2026:76"],"stem":"Adulto mayor hospitalizado con neumonía hipoxémica durante circulación de influenza. La sospecha es alta, lleva cuatro días de síntomas y la PCR está pendiente. ¿Qué conducta antiviral corresponde?","a":"A","options":["Iniciar oseltamivir sin esperar la PCR y brindar soporte","Antibiótico como único tratamiento viral","Alta sin oxígeno","Omitir antiviral por haber pasado 48 horas"],"why":"En hospitalizados con influenza sospechada se inicia antiviral cuanto antes, incluso después de 48 horas. La prueba no debe retrasarlo.","src":"Influenza Antiviral Medications: Summary for Clinicians | Influenza (Flu) | CDC","src_url":"https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html"},
  {"ids":["iar-agosto-2026:89"],"stem":"Adulto mayor con ampollas tensas pruriginosas y depósitos lineales de IgG y C3 en membrana basal. Puede realizar tratamiento tópico correctamente. ¿Qué opción inicial es apropiada?","a":"D","options":["Antibiótico como monoterapia","Antifúngico","Antihistamínico solo","Corticoide tópico de alta potencia como clobetasol"],"why":"El cuadro corresponde a penfigoide ampollar. Los corticoides tópicos potentes son tratamiento principal cuando su aplicación es factible.","src":"Updated S2 K guidelines for the management of bullous pemphigoid initiated by the European Academy of Dermatology and Venereology (EADV)","src_url":"https://onlinelibrary.wiley.com/doi/full/10.1111/jdv.18220"}
]);


// Completa el fundamento de cada distractor sin alterar letras ni respuestas almacenadas.
Object.assign(KEY["iar-2026-completo"]["83"], {"o":{"A":"La tomografía se realiza luego de controlar amenazas vitales inmediatas; diferir las maniobras salvadoras puede ser fatal.","B":"La inmovilización de fracturas no debe retrasar el control de hemorragia exanguinante ni la protección de la vía aérea.","C":"La evaluación completa sigue a las intervenciones iniciales; la compresión de una hemorragia externa grave no debe esperar."},"src":"Guía de atención inicial del trauma: control de hemorragia exanguinante y vía aérea (XABCDE)"});
Object.assign(KEY["iar-2026-completo"]["84"], {"o":{"A":"La hepatitis viral aguda puede causar ictericia, pero la exposición reciente a estanozolol y el patrón predominantemente colestásico orientan a lesión por anabólicos.","B":"La sobredosis de paracetamol se asocia típicamente con lesión hepatocelular y aminotransferasas marcadamente elevadas, no con este patrón.","D":"Amoxicilina-clavulánico puede causar colestasis medicamentosa, pero el caso niega otros fármacos y documenta estanozolol oral."},"src":"LiverTox, National Library of Medicine: Androgenic Steroids"});
Object.assign(KEY["iar-agosto-2026"]["11"], {"o":{"A":"La hipercalcemia hipocalciúrica familiar suele presentar hipocalciuria; el enunciado la descarta y no permite considerarla confirmada.","C":"El hipoparatiroidismo cursa habitualmente con hipocalcemia y PTH baja o inapropiadamente normal, no con hipercalcemia y PTH elevada.","D":"El hiperparatiroidismo secundario suele ser respuesta a hipocalcemia o alteraciones de vitamina D o función renal y no explica este perfil típico."}});
Object.assign(KEY["iar-agosto-2026"]["38"], {"o":{"A":"Ciprofloxacina no es tratamiento dirigido recomendado para infección por C. difficile y puede favorecer su aparición.","B":"La vancomicina intravenosa no alcanza concentraciones luminales colónicas adecuadas para tratar por sí sola la infección por C. difficile.","D":"Los antiperistálticos aislados no erradican la infección y pueden ser peligrosos en cuadros graves."},"src":"IDSA/SHEA, Clinical Practice Guideline for Management of Clostridioides difficile Infection, 2021 focused update"});
Object.assign(KEY["iar-agosto-2026"]["59"], {"o":{"A":"El parto normal no explica por sí mismo el sangrado oscuro acompañado de hipertonía uterina y bradicardia fetal.","C":"La placenta previa suele producir hemorragia vaginal indolora y no típicamente útero hipertónico doloroso.","D":"A las 37 semanas no corresponde amenaza de parto pretérmino; además, la clínica indica una complicación placentaria aguda."}});
Object.assign(KEY["iar-agosto-2026"]["76"], {"o":{"B":"Los antibióticos tratan infecciones bacterianas; no sustituyen el antiviral contra influenza, aunque pueden ser necesarios si existe coinfección.","C":"La hipoxemia que requiere hospitalización impide indicar el alta sin evaluación y soporte adecuados.","D":"La regla de las primeras 48 horas no excluye el beneficio del oseltamivir en pacientes hospitalizados o con enfermedad grave."}});
Object.assign(KEY["iar-agosto-2026"]["89"], {"o":{"A":"Los antibióticos solo se utilizan si hay infección bacteriana secundaria; no controlan el proceso autoinmune del penfigoide ampollar.","B":"Los antifúngicos no tratan el depósito autoinmune de anticuerpos en la membrana basal.","C":"Un antihistamínico puede disminuir el prurito, pero no sustituye el tratamiento antiinflamatorio de las ampollas."}});

// Reúne las importaciones sin cambiar la identidad de las respuestas guardadas.
const pdfArea = [null, 1, 4, 11, 7, 14, 9, 10, 17, 8, 6, 3, 12, 11];
const specialtySources = new Map();
for (const exam of [...EX]) {
  if (!exam.id.startsWith('pdf-')) continue;
  const importedArea = Number(exam.id.split('-').pop());
  for (const question of exam.qs) {
    const assignedArea = {
      'pdf-novas-7:3': 18, 'pdf-novas-11:2': 9, 'pdf-novas-11:12': 9,
      'pdf-novas-11:17': 9, 'pdf-novas-12:3': 22, 'pdf-lote2-5:2': 22,
      'pdf-lote3b-12:1': 15, 'pdf-validado-12:1': 15
    };
    const target = EX.find(e => e.id === 'area-' + (assignedArea[exam.id + ':' + question.n] || pdfArea[importedArea]));
    const sources = specialtySources.get(target.id) || new Map();
    specialtySources.set(target.id, sources);
    const number = Math.max(...target.qs.map(q => q.n)) + 1;
    target.qs.push({...question, n: number});
    KEY[target.id][number] = KEY[exam.id][question.n];
    sources.set(number, {exam: exam.id, number: question.n});
  }
  EX.splice(EX.indexOf(exam), 1);
}

for (const exam of EX) {
  if (['iar-2026-completo', 'iar-agosto-2026'].includes(exam.id)) exam.year = '2026';
}

const L='ABCDE';
let S={year:null,ex:null,i:0,st:{},review:false};
const app=document.getElementById('app');
function readAnswers(id) {
  try { return JSON.parse(localStorage.getItem('sim:' + id)) || {}; }
  catch { return {}; }
}
function load(id) {
  const answers = readAnswers(id);
  const cache = new Map();
  for (const [number, source] of specialtySources.get(id) || []) {
    if (!cache.has(source.exam)) cache.set(source.exam, readAnswers(source.exam));
    const answer = cache.get(source.exam)[source.number];
    if (answer) answers[number] = answer;
  }
  for (const q of EX.find(exam => exam.id === id)?.qs || []) {
    if (q.reviewVersion && answers[q.n]?.revision !== q.reviewVersion) delete answers[q.n];
  }
  return answers;
}
function save() {
  const parts = new Map([[S.ex.id, {}]]);
  for (const q of S.ex.qs) {
    const source = specialtySources.get(S.ex.id)?.get(q.n);
    const id = source?.exam || S.ex.id;
    if (!parts.has(id)) parts.set(id, readAnswers(id));
    const part = parts.get(id), number = source?.number ?? q.n;
    if (S.st[q.n]) part[number] = S.st[q.n];
    else delete part[number];
  }
  try {
    for (const [id, answers] of parts) localStorage.setItem('sim:' + id, JSON.stringify(answers));
  } catch {}
}

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function isProvisional(k){return !k||!!(k&&(k.status==='provisional'||/Revisar con bibliografía actualizada|todavía no se ha validado individualmente/i.test(k.why||'')))}
function needsReview(k){if(k?.status==='fundamentada' && k.calificable===true && k.a && k.src_url)return false;return !k||!k.a||k.calificable===false||!!(k&&((k.status==='discutible'||k.status==='provisional'||k.status==='provisional')||/\brevisar\b|\bpregunta con error\b|\bninguna (?:opci[oó]n|fecha)\b|\bno pude acceder\b|\bcontradic\b|\banulable\b|\bpuede estar desactualizada\b|QUESTÃO (?:AMBÍGUA|SEM|INCOMPLETA|DESATUALIZADA)|PREGUNTA (?:AMBIGUA|AMBÍGUA|CON ERROR)/i.test(k.why||'')||/\brevisar\b/i.test(JSON.stringify(k.o||{}))))}
// Medical Premium: remove apenas controles de cronômetro, nunca o progresso de respostas.
function removeTimerWidgets(){
  if(!app || typeof app.querySelectorAll!=='function')return;
  const timerSelectors=[
    '[data-timer]','[data-countdown]','[data-stopwatch]',
    '.timer','.quiz-timer','.exam-timer','.timer-bar','.timer-container',
    '.countdown','.countdown-timer','.stopwatch','.temporizador','.cronometro',
    '.cronómetro','.relogio','.reloj','.elapsed-time',
    '#timer','#quiz-timer','#exam-timer','#countdown','#stopwatch','#temporizador'
  ].join(',');
  app.querySelectorAll(timerSelectors).forEach(node=>node.remove?.());
}

/* Dashboard Pro 2.0: navegación visual; preserva las claves y respuestas. */
function dashShellStart(active){
 const nav=[['home','⌂','Inicio'],['exams','▤','Simulados'],['specialty','✚','Especialidades'],];
 return '<div class="dash-shell"><aside class="dash-sidebar" aria-label="Navegación principal"><div class="dash-logo"><span class="dash-logo-mark" aria-hidden="true">+</span><span class="dash-logo-name">CHOICES<small>UAI · MEDICINA</small></span></div><p class="dash-nav-label">PLATAFORMA</p><nav class="dash-nav" aria-label="Secciones">'+nav.map(([id,icon,label])=>'<button class="dash-nav-btn'+(active===id?' active':'')+'" data-dash-nav="'+id+'" type="button"><span class="dash-nav-ico" aria-hidden="true">'+icon+'</span>'+label+'</button>').join('')+'</nav><div class="dash-sidebar-bottom"><strong>Final de Carrera · UAI</strong>Practicá a tu ritmo. Tus respuestas se guardan en este dispositivo.</div></aside><section class="dash-main">';
}
function bindDashboardNav(){
 app.querySelectorAll('[data-dash-nav]').forEach(b=>b.onclick=()=>{
  const dest=b.dataset.dashNav;
  if(dest==='lutips'){window.location.assign('lutips.html');return;}
  if(dest==='specialty')S.year='Por especialidad';
  home();
  if(dest==='exams')document.getElementById('exam-library')?.scrollIntoView?.({behavior:'smooth',block:'start'});
 });
}
function openExam(id,continueProgress=false){
 const exam=EX.find(e=>e.id===id);if(!exam)return;
 S.ex=exam;S.year=exam.year;S.st=load(exam.id);S.i=continueProgress?Math.max(0,exam.qs.findIndex(q=>!S.st[q.n]?.c)):0;S.review=false;
 try{localStorage.setItem('sim:last-exam',exam.id)}catch{}
 quiz();
}

function home(){
  S.ex=null;const ys=[...new Set(EX.map(e=>e.year))];if(!S.year||!ys.some(y=>String(y)===String(S.year)))S.year=ys.includes('Por especialidad')?'Por especialidad':ys[0];
  const total=EX.reduce((a,e)=>a+e.qs.length,0),answered=EX.reduce((a,e)=>a+Object.values(load(e.id)).filter(answer=>answer?.c).length,0);
  const graded=EX.reduce((a,e)=>{const st=load(e.id);return a+e.qs.filter(q=>st[q.n]?.c&&!needsReview((KEY[e.id]||{})[q.n])).length},0);
  const correct=EX.reduce((a,e)=>{const st=load(e.id);return a+e.qs.filter(q=>st[q.n]?.c&&!needsReview((KEY[e.id]||{})[q.n])&&st[q.n].a===(KEY[e.id]||{})[q.n].a).length},0);
  let recentId=null;try{recentId=localStorage.getItem('sim:last-exam')}catch{}
  const resume=EX.find(e=>e.id===recentId)||EX.find(e=>Object.values(load(e.id)).some(v=>v?.c))||EX.find(e=>String(e.year)===String(S.year))||EX[0];
  const resumeDone=resume?resume.qs.filter(q=>load(resume.id)[q.n]?.c).length:0;
  let h=dashShellStart('home')+'<div class="dash-topline"><span class="dash-breadcrumb">CHOICES / Panel de estudios</span><span class="dash-pill"><i class="dash-status-dot"></i> Estudio libre</span></div><header class="hero dash-welcome"><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-dot"></span> BIENVENIDO A TU ESPACIO DE ESTUDIO</div><h1>Prepará tu <span>Final de Carrera</span></h1><p class="sub">Practicá con simulacros organizados por año y especialidad. Revisá las explicaciones y seguí tu progreso a tu ritmo.</p><div class="hero-tags"><span>✓ Respuestas guardadas</span><span>✦ Correcciones fundamentadas</span></div></div></header><div class="metrics"><div class="metric"><div class="metric-icon" aria-hidden="true">▦</div><strong>'+total+'</strong><span>Preguntas disponibles</span></div><div class="metric"><div class="metric-icon" aria-hidden="true">▤</div><strong>'+EX.length+'</strong><span>Simulacros</span></div><div class="metric"><div class="metric-icon" aria-hidden="true">✓</div><strong>'+answered+'</strong><span>Respondidas</span></div><div class="metric"><div class="metric-icon" aria-hidden="true">◎</div><strong>'+(graded?Math.round(100*correct/graded)+'%':'—')+'</strong><span>Aciertos en respuestas calificadas</span></div></div>';
  // El acceso a los exámenes continúa desde la biblioteca de simulacros.
  h+='<div id="exam-library" class="section-title-row"><div><div class="section-kicker">BIBLIOTECA DE EXÁMENES</div><h2 class="section-heading">Elegí tu simulacro</h2></div><span class="section-counter">Por año y especialidad</span></div><div class="years" aria-label="Categorías de simulacros">';
  ys.forEach(y=>h+='<button class="chip'+(String(y)===String(S.year)?' on':'')+'" data-y="'+y+'">'+y+'</button>');
  h+='</div><input class="search-exams" id="search-exams" type="search" placeholder="Buscar simulacros en esta categoría…" aria-label="Buscar simulacros"><div class="exams">';
  EX.filter(e=>String(e.year)===String(S.year)).forEach(e=>{const st=load(e.id),n=Object.keys(st).length,k=Object.values(st).filter(v=>v.c).length;
    const excluded=e.qs.filter(q=>needsReview((KEY[e.id]||{})[q.n])).length;h+='<button class="ex" data-e="'+e.id+'"><b>'+e.name+'</b><span>'+e.qs.length+' preguntas · '+k+' respondidas'+(excluded?' · '+excluded+' sin puntuación definitiva':'')+'</span><div class="bar"><i style="width:'+(100*k/e.qs.length)+'%"></i></div></button>'});
  app.innerHTML=h+'</div></section></div>';removeTimerWidgets();bindDashboardNav();document.getElementById('search-exams').oninput=function(){const t=this.value.toLocaleLowerCase();app.querySelectorAll('.ex').forEach(b=>b.hidden=!b.textContent.toLocaleLowerCase().includes(t));};
  app.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{S.year=ys.find(y=>String(y)===b.dataset.y);home()});
  app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>openExam(b.dataset.e));
}
function quiz(){
  S.cf=0;
  const e=S.ex;
  const wrong=e.qs.map((x,j)=>({x,j,s:S.st[x.n]})).filter(v=>v.s&&v.s.c&&!needsReview((KEY[e.id]||{})[v.x.n])&&v.s.a!==(KEY[e.id]||{})[v.x.n].a);
  if(S.review&&wrong.length&&!wrong.some(v=>v.j===S.i))S.i=wrong[0].j;
  const q=e.qs[S.i],st=S.st[q.n]||{},k=(KEY[e.id]||{})[q.n];
  const done=e.qs.filter(x=>S.st[x.n]?.c).length;
  const graded=e.qs.filter(x=>!needsReview((KEY[e.id]||{})[x.n])&&S.st[x.n]?.c).map(x=>({ok:S.st[x.n].a===(KEY[e.id]||{})[x.n].a}));
  let h=dashShellStart('exams')+'<div class="dash-topline"><span class="dash-breadcrumb">CHOICES / '+esc(e.name)+'</span><span class="dash-pill"><i class="dash-status-dot"></i> Simulado</span></div><div class="quiz-brand"><span class="brand-mark" aria-hidden="true">+</span><span class="brand-text">CHOICES <small>DASHBOARD PRO 2.0 · UAI</small></span><span class="quiz-brand-note">Modo estudio libre</span></div><div class="top"><button class="link" id="back">← Volver a simulacros</button><span class="stats">'+done+' / '+e.qs.length+' respondidas'+(graded.length?' · '+graded.filter(v=>v.ok).length+' correctas':'')+'</span></div>';
  h+='<div class="progress-line" role="progressbar" aria-label="Progreso del examen" aria-valuenow="'+done+'" aria-valuemin="0" aria-valuemax="'+e.qs.length+'"><span style="width:'+(100*done/e.qs.length)+'%"></span></div>';
  h+='<div class="btns" style="margin:0 0 12px"><button class="btn" id="review">'+(S.review?'Mostrar todas las preguntas':'Revisar errores ('+wrong.length+')')+'</button></div>';
  h+='<div class="quiz-layout"><main class="card"><div class="qn">'+esc(e.name)+' · pregunta '+esc(q.n)+'</div>'+(needsReview(k)?'<span class="flag">⚠ '+(isProvisional(k)?'Respuesta pendiente de validación científica: no se califica':'Pregunta ambigua o clave discutible: no se califica')+'</span>':'')+'<p class="qt">'+esc(q.q)+'</p>'+(q.image&&['assets/ecg-iar-2026-03.webp','assets/ecg-iar-2026-80.png'].includes(q.image)?'<img src="'+esc(q.image)+'" alt="Electrocardiograma original de la pregunta '+esc(q.n)+'" style="width:100%;height:auto;margin:12px 0;border-radius:8px" loading="lazy">':'');
  if(q.o.length<2)h+='<div class="fb warn">El PDF original trae esta pregunta incompleta (sin opciones legibles). Usá el texto como consigna abierta.</div>';
  q.o.forEach((t,j)=>{let c='opt';if(st.a===L[j])c+=' sel';
    if(st.c&&k&&k.a&&!needsReview(k)){if(L[j]===k.a)c+=' ok';else if(st.a===L[j])c+=' ko'}
    h+='<button class="'+c+'" data-o="'+L[j]+'" aria-label="Alternativa '+L[j]+'"'+(st.c?' disabled':'')+'><b>'+L[j]+'</b><span>'+esc(t)+'</span></button>'});
  if(q.o.length&&q.o.length<4)h+='<div class="note" style="margin-top:4px">Nota: el PDF muestra solo '+q.o.length+' opciones para esta pregunta.</div>';
  if(st.c){
    if(k&&k.a){const ok=st.a===k.a,uncertain=needsReview(k);h+='<div class="fb '+(uncertain?'warn':ok?'ok':'ko')+'"><b>'+(uncertain?(isProvisional(k)?'Respuesta aún no validada científicamente: sin puntuación definitiva.':'Pregunta discutible: sin puntuación definitiva.'):ok?'Correcto.':'Incorrecto.')+' '+(uncertain?'Clave propuesta (no evaluable): ':'Clave registrada: ')+esc(k.a)+'.</b><br>'+esc(k.why||'')+(k.src?'<br><i>'+(k.src_url?'Referencia para ampliar o contrastar esta corrección: ':'Referencia bibliográfica indicada: ')+esc(k.src)+'</i>':'')+(k.src_url&&/^https:\/\//.test(k.src_url)?'<br><a href="'+esc(k.src_url)+'" target="_blank" rel="noopener noreferrer">Consultar fuente</a>':'')+'</div>'}
    else h+='<div class="fb warn">'+(k?'<b>Pregunta anulable.</b> '+esc(k.why)+(k.src?'<br><i>Fuente: '+esc(k.src)+'</i>':''):'Tu respuesta quedó registrada ('+(st.a||'—')+'). El gabarito con fundamento científico de esta pregunta todavía no está cargado.')+'</div>'}
  if(st.c&&k&&k.o&&Object.keys(k.o).length)h+='<div class="why"><b>Revisión de las otras alternativas</b>'+Object.keys(k.o).sort().map(l=>'<p><b>'+l+'.</b> '+esc(k.o[l])+'</p>').join('')+'</div>';
  h+='<p class="kbd">Atajos: teclas 1–5 para responder · ← / → para navegar. Las respuestas quedan bloqueadas después de elegir.</p>';
  h+='<div class="btns"><button class="btn" id="prev"'+(S.i?'':' disabled')+'>← Anterior</button>'+
   '<button class="btn" id="next"'+(S.i<e.qs.length-1?'':' disabled')+'>Siguiente →</button></div></main><aside class="quiz-side"><p class="section-label">Navegación por preguntas</p><div class="grid">';
  e.qs.forEach((x,j)=>{const s=S.st[x.n]||{},kk=(KEY[e.id]||{})[x.n];if(S.review&&!(s.c&&!needsReview(kk)&&s.a!==kk.a))return;let c='g';
    if(s.c&&kk&&kk.a&&!needsReview(kk))c+=s.a===kk.a?' ok':' ko';else if(s.a)c+=' a';if(j==S.i)c+=' cur';
    h+='<button class="'+c+'" data-j="'+j+'">'+x.n+'</button>'});
  if(S.review&&!wrong.length)h+='<p class="note">Todavía no hay respuestas incorrectas para revisar.</p>';
  h+='</div><div class="legend">Verde: correcta · Rojo: incorrecta<br>Azul: respondida sin calificación</div><div class="btns"><button class="link" id="reset">Reiniciar este simulacro</button></div></aside></div>';
  app.innerHTML=h+'</section></div>';removeTimerWidgets();bindDashboardNav();window.scrollTo(0,0);
  if(S.review){const ids=wrong.map(v=>v.j),pos=ids.indexOf(S.i);document.getElementById('prev').disabled=pos<=0;document.getElementById('next').disabled=pos<0||pos>=ids.length-1;}
  document.getElementById('back').onclick=home;
  document.getElementById('review').onclick=()=>{S.review=!S.review;if(S.review&&wrong.length)S.i=wrong[0].j;quiz()};
  document.getElementById('prev').onclick=()=>{if(S.review){const ids=wrong.map(v=>v.j),pos=ids.indexOf(S.i);S.i=ids[Math.max(0,pos-1)]??S.i}else S.i--;quiz()};
  document.getElementById('next').onclick=()=>{if(S.review){const ids=wrong.map(v=>v.j),pos=ids.indexOf(S.i);S.i=ids[Math.min(ids.length-1,pos+1)]??S.i}else S.i++;quiz()};
  document.getElementById('reset').onclick=function(){if(!S.cf){S.cf=1;this.textContent='¿Seguro? Tocá de nuevo para borrar tus respuestas';return}S.cf=0;S.st={};save();S.i=0;S.review=false;quiz()};
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const a=b.dataset.o;S.st[q.n]={a,c:1,revision:q.reviewVersion};if(k&&k.a&&!needsReview(k))S.st[q.n].ok=a===k.a;save();quiz()});
  app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{S.i=+b.dataset.j;quiz()});
}
document.addEventListener('keydown',ev=>{if(!S.ex||ev.altKey||ev.ctrlKey||ev.metaKey||ev.repeat||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;const q=S.ex.qs[S.i];if(/^[1-5]$/.test(ev.key)){const b=app.querySelector('[data-o="'+L[Number(ev.key)-1]+'"]');if(b&&!b.disabled){ev.preventDefault();b.click()}}else if(ev.key==='ArrowRight'){const b=document.getElementById('next');if(b&&!b.disabled){ev.preventDefault();b.click()}}else if(ev.key==='ArrowLeft'){const b=document.getElementById('prev');if(b&&!b.disabled){ev.preventDefault();b.click()}}});
home();

