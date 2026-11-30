
/* Adaptaciones de estudio, bloque 1. */
for(const p of [{"id":"pdf-novas-7","n":7,"j":3,"opt":"Sedación y depresión del sistema nervioso central, incluida depresión respiratoria.","why":"Alcohol y gabapentina pueden potenciar efectos depresores centrales. Evaluar somnolencia, coordinación y respiración; ajustar dosis a función renal.","wrong":["Infarto no es la interacción característica.","La eliminación renal no implica nefrotoxicidad directa típica.","No se caracteriza por toxicidad hepática aditiva específica."],"src":"FDA Neurontin, sección 5.8","src_url":"https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/1129s060%3B20235s080%3B20882s061lbl.pdf"}]){const q=EX.find(e=>e.id===p.id)?.qs.find(q=>q.n===p.n);if(!q)continue;q.q+=' [Alternativa adaptada para estudio.]';q.o[p.j]=p.opt;const a='ABCDE'[p.j],o={};q.o.forEach((_,j)=>{if(j!==p.j)o['ABCDE'[j]]=p.wrong.shift()});(KEY[p.id]??={})[p.n]={a,why:p.why,o,src:p.src,src_url:p.src_url,status:'validada',calificable:true};}




for(const p of [{"id":"pdf-novas-12","n":2,"j":0,"q":"Mujer posmenopáusica con aplastamientos vertebrales atraumáticos, sin antecedentes oncológicos ni signos de infección. ¿Cuál es la causa frecuente que debe investigarse?","opt":"Osteoporosis.","why":"Las fracturas vertebrales por fragilidad son una manifestación típica de osteoporosis; deben evaluarse causas secundarias según contexto.","wrong":["Las metástasis son un diagnóstico diferencial, no la causa típica en este escenario.","Paget puede afectar vértebras, pero no es la causa habitual.","El osteoblastoma es un tumor infrecuente."],"src":"NOGG 2024","src_url":"https://www.nogg.org.uk/full-guideline"},{"id":"iar-2026-completo","n":6,"j":0,"q":"En un adulto, según la regla de los nueve, ¿qué porcentaje corresponde al tronco anterior completo?","opt":"18%.","why":"El tronco anterior representa 18% de la superficie corporal adulta según la regla de los nueve.","wrong":["9% corresponde a la mitad del tronco anterior.","27% no corresponde al tronco anterior aislado.","36% corresponde a ambos lados del tronco."],"src":"American Burn Association","src_url":"https://ameriburn.org/resources/burnreferral/"}]){const q=EX.find(e=>e.id===p.id).qs.find(q=>q.n===p.n);q.q=(p.q||q.q)+' [Adaptada para estudio.]';if(p.id==='iar-2026-completo'&&p.n===6)q.o=['18%','9%','27%','36%'];q.o[p.j]=p.opt;const o={};q.o.forEach((_,j)=>{if(j!==p.j)o['ABCDE'[j]]=p.wrong.shift()});(KEY[p.id]??={})[p.n]={a:'ABCDE'[p.j],why:p.why,o,src:p.src,src_url:p.src_url,status:'fundamentada',calificable:true};}


for(const [id,n,j,stem,opt,why,o,src,src_url] of [["iar-2026-completo",3,2,"Hombre de 34 años con dolor torácico pleurítico que mejora al inclinarse hacia adelante y ECG con elevación difusa del ST y descenso del PR. ¿Diagnóstico más probable?","Pericarditis aguda","El dolor típico y los cambios electrocardiográficos difusos apoyan pericarditis aguda.",{"A":"El infarto suele presentar cambios regionales.","B":"El dolor muscular no explica los cambios del ECG.","D":"La disección suele presentar dolor abrupto intenso y no este patrón típico."},"ESC 2025 pericarditis","https://www.escardio.org/Guidelines"],["iar-2026-completo",87,2,"Paciente con cáncer pulmonar, edema facial y cervical, disnea, sin estridor ni compromiso neurológico o hemodinámico. ¿Cuál es el estudio inicial de elección ante sospecha de síndrome de vena cava superior?","TC de tórax con contraste intravenoso.","La TC contrastada identifica nivel, extensión y causa de la obstrucción. El tratamiento depende de gravedad y etiología; el stent puede aliviar síntomas graves.",{"A":"La biopsia no debe preceder necesariamente a la imagen.","B":"Radioterapia inmediata no es universal.","D":"La opción no especifica el estudio contrastado de elección."},"ACR Appropriateness Criteria","https://acsearch.acr.org/"]]){const q=EX.find(e=>e.id===id).qs.find(q=>q.n===n);q.q=stem+' [Adaptada para estudio; no reproduce el enunciado original.]';q.o[j]=opt;if(id==='iar-2026-completo'&&n===87)q.o[3]='Radiografía simple como único estudio';(KEY[id]??={})[n]={a:'ABCDE'[j],why,o,src,src_url,status:'fundamentada',calificable:true};}


for(const [id,n,j,stem,opt,why,wrong,src,src_url] of []){const q=EX.find(e=>e.id===id).qs.find(q=>q.n===n);q.q=(stem||q.q)+' [Adaptada para estudio.]';q.o[j]=opt;if(id==='area-5'&&n===20)q.o[3]='Anticuerpos anti-transglutaminasa';const o={};q.o.forEach((_,i)=>{if(i!==j)o['ABCDE'[i]]=wrong.shift()});KEY[id][n]={a:'ABCDE'[j],why,o,src,src_url,status:'fundamentada',calificable:true};}

const clinicalRevisions = [
  {
    ids: [['area-10',11]],
    stem: 'Adulto con FA sin anticoagulación, hemiparesia incapacitante de dos horas, glucemia normal y TA 160/90. La TC excluye hemorragia y la angio-TC no muestra oclusión de gran vaso. Es elegible para reperfusión. ¿Qué tratamiento corresponde ahora?',
    options: ['Heparina intravenosa inmediata','Trombólisis intravenosa','Aspirina como único tratamiento inicial','Esperar una RM cerebral antes de tratar'],
    a: 'B', why: 'El déficit incapacitante, la ventana de dos horas y la exclusión de hemorragia permiten indicar trombólisis IV sin demora.',
    o: {A:'La heparina no reperfunde el tejido isquémico y aumenta el riesgo hemorrágico.',C:'La aspirina sola pierde la oportunidad de reperfusión.',D:'La TC ya permitió decidir la elegibilidad.'},
    src: 'AHA/ASA 2026, manejo inicial del ACV isquémico', src_url:'https://doi.org/10.1161/STR.0000000000000513'
  },
  {
    ids: [['area-16',1]],
    stem:'Adolescente con escroto agudo. La evaluación clínica deja dudas sobre torsión y se dispone de imagen inmediata sin demorar la evaluación quirúrgica. ¿Qué estudio permite valorar la perfusión testicular?',
    options:['Ecografía Doppler','Radiografía simple','TC sin contraste','RM sin contraste'],a:'A',
    why:'El Doppler compara el flujo de ambos testículos. Puede persistir flujo en una torsión parcial. Si la sospecha clínica es alta, se indica exploración quirúrgica urgente.',
    o:{B:'La radiografía no muestra flujo intratesticular.',C:'La TC no es el estudio inicial del escroto agudo.',D:'La RM demora la evaluación y no es la primera elección.'},
    src:'EAU, Paediatric Urology 2026, Acute scrotum',src_url:'https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Paediatric-Urology-2026.pdf'
  },
  {
    ids:[['area-16',3]],stem:'Varón de 22 años con dolor epididimario progresivo, secreción uretral y nueva pareja sexual. Se descartó torsión. Sin alergias ni factores de riesgo para enterobacterias. Se toman muestras para gonococo y clamidia. ¿Qué tratamiento iniciar?',
    options:['Exploración quirúrgica','Ceftriaxona IM más doxiciclina oral y analgesia','Orquiectomía','Drenaje de absceso'],a:'B',
    why:'La epididimitis probablemente gonocócica o clamidial requiere cobertura empírica para ambos microorganismos mientras se esperan los resultados.',
    o:{A:'Se descartó torsión y la presentación es infecciosa.',C:'La epididimitis no complicada se trata con antibióticos.',D:'No se describe una colección.'},
    src:'Guía europea de epididimoorquitis 2024, publicada en 2025',src_url:'https://doi.org/10.1111/jdv.20865'
  },
  {
    ids:[['area-17',1]],stem:'Una paciente con panuveítis, exantema palmoplantar y pruebas treponémica y no treponémica reactivas sin tratamiento previo presenta pérdida visual. ¿Qué infección explica el cuadro y requiere tratamiento específico urgente?',
    options:['Tuberculosis','Sarcoidosis','Sífilis ocular','Toxoplasmosis ocular'],a:'C',
    why:'La panuveítis puede ser manifestación de sífilis. El exantema y ambas pruebas reactivas orientan el diagnóstico. Requiere evaluación oftalmológica y tratamiento según el esquema de neurosífilis.',
    o:{A:'La tuberculosis puede causar uveítis, pero no explica esta combinación de exantema y serología.',B:'Es una enfermedad inflamatoria granulomatosa.',D:'Es otra causa de uveítis posterior, pero el cuadro sistémico y la serología orientan a sífilis.'},
    src:'CDC, Neurosyphilis, Ocular Syphilis, & Otosyphilis, 2026',src_url:'https://www.cdc.gov/syphilis/hcp/neurosyphilis-ocular-syphilis-otosyphilis/'
  },
  {
    ids:[['area-17',2]],stem:'En un adolescente con queratocono, ¿qué hábito conviene identificar y desalentar por su asociación con la progresión de la ectasia?',
    options:['Usar anteojos para leer','Frotarse los ojos con frecuencia','Leer con luz artificial','Usar lentes con filtro ultravioleta'],a:'B',
    why:'El frotamiento ocular repetido se asocia con progresión del queratocono. Conviene preguntar por prurito y tratar la causa que favorece el frotamiento.',
    o:{A:'La corrección óptica no provoca la ectasia.',C:'La iluminación de lectura no es el factor mecánico asociado.',D:'El uso de filtro ultravioleta no se considera un factor de progresión.'},
    src:'American Academy of Ophthalmology, Corneal Ectasia Preferred Practice Pattern, 2024',src_url:'https://www.aaojournal.org/article/S0161-6420(24)00010-1/fulltext'
  },
  {
    ids:[['area-9',6]],stem:'Un trabajador rural del norte bonaerense presenta fiebre, petequias, leucopenia y plaquetopenia tras exposición a roedores. Se detecta ARN del virus Junín. ¿Cuál es el diagnóstico?',
    options:['Fiebre hemorrágica argentina','Hantavirosis','Leptospirosis','Dengue'],a:'A',
    why:'El virus Junín causa fiebre hemorrágica argentina. La exposición rural en la zona endémica orienta la sospecha y la identificación del agente distingue esta infección de otras zoonosis.',
    o:{B:'Los hantavirus son agentes distintos del virus Junín.',C:'La leptospirosis es bacteriana.',D:'El dengue es una arbovirosis transmitida principalmente por mosquitos Aedes.'},
    src:'Ministerio de Salud de la Nación, Boletín Epidemiológico Nacional, SE 39 de 2026',src_url:'https://www.argentina.gob.ar/node/517597'
  },
  {
    ids:[['area-20',4]],stem:'Se prescribe vancomicina IV 1 g, diluida hasta un volumen final de 200 mL, a pasar en 2 horas. ¿A qué velocidad se programa la bomba?',
    options:['200 mL/h','50 mL/h','100 mL/h','150 mL/h'],a:'C',
    why:'200 mL divididos por 2 horas dan 100 mL/h. La concentración es 5 mg/mL y se administran aproximadamente 8,3 mg/min.',
    o:{A:'Completaría la infusión en una hora.',B:'Demoraría cuatro horas.',D:'Demoraría 80 minutos.'},
    src:'FDA, Vancomycin Injection, sección 2',src_url:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/050671s032lbl.pdf'
  },
  {
    ids:[['area-20',8]],stem:'Varón de 62 años con diabetes tipo 2, hipertensión confirmada y cociente albúmina/creatinina urinario persistentemente en 410 mg/g. Potasio normal. ¿Qué clase debe integrar el tratamiento inicial por su beneficio renal?',
    options:['Betabloqueante','IECA o ARA II','Tiazida como única medida de protección renal','Solo cambios del estilo de vida'],a:'B',
    why:'En diabetes con hipertensión y albuminuria grave, la ADA recomienda un IECA o un ARA II a la máxima dosis tolerada, con control de creatinina y potasio.',
    o:{A:'Puede tener una indicación cardíaca, pero no aporta la protección renal específica solicitada.',C:'Sirve para controlar la presión y puede combinarse, pero no sustituye el bloqueo del sistema renina-angiotensina en este caso.',D:'Los cambios de hábitos acompañan al tratamiento farmacológico.'},
    src:'ADA Standards of Care in Diabetes 2026, recomendación 10.10',src_url:'https://doi.org/10.2337/dc26-S010'
  }
];
for (const {ids, stem, options, ...key} of clinicalRevisions) {
  for (const [id, number] of ids) {
    const question = EX.find(exam => exam.id === id).qs.find(q => q.n === number);
    question.q = stem + ' [Adaptada para estudio.]';    question.reviewVersion = 'nov26';
    question.o = options;
    KEY[id][number] = {...key, status:'fundamentada', calificable:true};
  }
}

const additionalRevisions = [
{"id":"pdf-novas-11","n":17,"stem":"Adulto con faringitis por estreptococo del grupo A confirmada, sin alergias y con buena adherencia. ¿Cuál es el esquema oral de penicilina V recomendado?","options":["500 mg cada 12 h por 10 días","500 mg en dosis única","250 mg una vez por semana","500 mg diarios por 48 h"],"a":"A","why":"El esquema oral de diez días permite erradicar el estreptococo. Los otros intervalos o duraciones no corresponden al régimen recomendado.","src":"CDC, Clinical Guidance for Group A Streptococcal Pharyngitis","src_url":"https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"},
{"id":"pdf-novas-13","n":3,"stem":"¿Qué antagonista H2 fue objeto de retiro en EE. UU. en 2020 por NDMA y volvió a ser aprobado por la FDA en una formulación modificada en 2025?","a":"A","why":"La decisión histórica afectó a la ranitidina. Omeprazol, pantoprazol y esomeprazol pertenecen a los inhibidores de la bomba de protones.","src":"FDA Approves Reformulated Ranitidine Following Comprehensive Safety Review | FDA","src_url":"https://www.fda.gov/drugs/drug-safety-and-availability/fda-approves-reformulated-ranitidine-following-comprehensive-safety-review"},
{"id":"pdf-lote3b-6","n":1,"stem":"Tras beber agua de arroyo sin tratar, un joven presenta meteorismo y diarrea grasosa y maloliente. En heces se observan trofozoítos binucleados con disco ventral. ¿Cuál es el agente?","a":"A","why":"Giardia produce malabsorción y esteatorrea. La morfología descrita corresponde a un protozoo flagelado. Las otras opciones son helmintos.","src":"CDC - DPDx - Giardiasis","src_url":"https://www.cdc.gov/dpdx/giardiasis/"},
{"id":"pdf-novas-6","n":11,"stem":"En un adolescente con fiebre, rigidez de nuca y petequias, el LCR tiene predominio neutrofílico, glucosa baja y diplococos gramnegativos. ¿Cuál es la etiología más probable?","options":["Meningitis neoplásica","Enterovirus","Infección aguda por VIH","Neisseria meningitidis"],"a":"D","why":"Los diplococos gramnegativos en LCR con este cuadro orientan a meningococo. Una causa viral o neoplásica no explica el hallazgo bacteriológico.","src":"Chapter 14: Meningococcal Disease | Pink Book | CDC","src_url":"https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-14-meningococcal-disease.html"},
{"id":"iar-2026-completo","n":21,"stem":"Un estudiante de 19 años presenta fiebre, meningismo y púrpura de rápida progresión. El Gram del LCR informa diplococos gramnegativos. ¿Cuál es el agente más probable?","a":"C","why":"Neisseria meningitidis es un diplococo gramnegativo. El neumococo es grampositivo, Listeria es un bacilo grampositivo y H. influenzae es un cocobacilo.","src":"Chapter 14: Meningococcal Disease | Pink Book | CDC","src_url":"https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-14-meningococcal-disease.html"},
{"id":"pdf-lote3b-7","n":2,"stem":"Tras un traumatismo, un adulto sin sedación no abre los ojos, no emite sonidos y retira el miembro ante la presión sin localizar el estímulo. ¿Cuál es su puntuación de Glasgow?","a":"D","why":"La apertura ocular ausente suma 1, la respuesta verbal ausente suma 1 y la retirada motora suma 4. El total es 6/15.","src":"GLASGOW COMA SCALE : Do it this way","src_url":"https://www.glasgowcomascale.org/downloads/GCS-Assessment-Aid-English.pdf"},
{"id":"pdf-novas-7","n":6,"stem":"Adulto con polineuropatía dolorosa, abstinencia de alcohol sostenida y función renal normal. ¿Cuál de estos fármacos figura en NICE como opción inicial para el dolor neuropático distinto de la neuralgia del trigémino?","options":["Paracetamol","Carbamazepina","Codeína","Gabapentina"],"a":"D","why":"Gabapentina es una de las opciones iniciales de NICE. Carbamazepina se recomienda inicialmente para neuralgia del trigémino. Paracetamol y codeína no figuran entre las opciones iniciales para este cuadro.","src":"Neuropathic pain in adults: pharmacological management in non-specialist settings","src_url":"https://www.nice.org.uk/guidance/cg173/resources/neuropathic-pain-in-adults-pharmacological-management-in-nonspecialist-settings-pdf-35109750554053"},
{"id":"iar-2026-completo","n":54,"stem":"Mujer de 24 años con dolor pélvico agudo, prueba de embarazo positiva y estabilidad hemodinámica. Se sospecha una causa ginecológica. ¿Qué imagen inicial corresponde?","options":["TC con contraste","Radiografía simple de abdomen","Ecografía pélvica transvaginal y transabdominal con Doppler","TC sin contraste"],"a":"C","why":"La ecografía evalúa la localización de la gestación y los anexos. La radiografía no responde estas preguntas y el uso inicial de TC no se justifica en este escenario.","src":"Preview","src_url":"https://acsearch.acr.org/list/TopicNarrativePdf?topicId=161"},
{"id":"iar-2026-completo","n":22,"stem":"En un adulto con sospecha de asma, ¿qué parámetro espirométrico, reducido respecto del límite inferior normal, demuestra limitación obstructiva al flujo espiratorio?","options":["Relación VEF1/CVF","Volumen residual","Volumen de reserva espiratorio","Capacidad pulmonar total"],"a":"A","why":"El cociente VEF1/CVF reducido demuestra obstrucción. Para diagnosticar asma se integra con síntomas y variabilidad del flujo. Los otros volúmenes no definen la obstrucción.","src":"TABLE 1. Criteria for initial diagnosis of asthma in adults (≥18 years) and children (6–17 years)","src_url":"https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf"},
{"id":"area-18","n":4,"stem":"¿Cómo puede modificarse el apetito durante un episodio depresivo mayor?","options":["Siempre se conserva","Puede disminuir o aumentar","Solo puede aumentar","Solo puede disminuir"],"a":"B","why":"La alteración puede darse en ambos sentidos. La dirección del cambio por sí sola no permite excluir depresión.","src":"Symptoms - Depression in adults - NHS","src_url":"https://www.nhs.uk/mental-health/conditions/depression-in-adults/symptoms/"},
{"id":"pdf-lote2-7","n":1,"stem":"Varón de 52 años con déficit focal súbito y estupor. La TC sin contraste muestra una colección hiperdensa aguda intraparenquimatosa en ganglios basales. ¿Cuál es el diagnóstico?","options":["Tumor sin sangrado","Hemorragia intracerebral","Infarto isquémico sin transformación hemorrágica","Hematoma subdural"],"a":"B","why":"La localización intraparenquimatosa y la hiperdensidad aguda corresponden a sangre. El hematoma subdural es extraaxial. El infarto isquémico sin transformación no produce una colección hemática.","src":"Cerebrovascular Disease","src_url":"https://acsearch.acr.org/docs/69478/Narrative"},
{"id":"area-12","n":9,"stem":"Mujer de 48 años con artritis reumatoide activa recién diagnosticada, sin embarazo ni contraindicaciones para metotrexato. ¿Cuál de estas estrategias incluye un fármaco modificador de la enfermedad de primera línea?","a":"A","why":"El metotrexato debe integrar la primera estrategia de tratamiento cuando es adecuado. Los AINE, glucocorticoides y ejercicio no sustituyen al fármaco modificador de la enfermedad.","src":"EULAR recommendations for the management of rheumatoid arthritis with synthetic and biologic disease-modifying antirheumatic drugs: 2025 update","src_url":"https://ora.ox.ac.uk/objects/uuid%3Ae7ee7330-50e0-4b2d-9a13-4576004c2e35/files/r47429c703"}
];
for (const {id, n, stem, options, ...key} of additionalRevisions) {
  const question = EX.find(exam => exam.id === id).qs.find(q => q.n === n);
  question.q = stem + ' [Adaptada para estudio.]';  question.reviewVersion = 'nov26';
  if (options) question.o = options;
  KEY[id][n] = {...key, calificable:true, status:'fundamentada'};
}

const specialtyRevisions = [
{"id":"pdf-lote4-9","n":1,"stem":"¿Qué entidad cromosómica asociada con discapacidad intelectual se debe habitualmente a una copia adicional del cromosoma 21?","a":"B","why":"El síndrome de Down suele deberse a trisomía 21. Las otras entidades no se definen por esta alteración cromosómica.","src":"Down Syndrome | Birth Defects | CDC","src_url":"https://www.cdc.gov/birth-defects/about/down-syndrome.html"},
{"id":"area-9","n":5,"stem":"Según la definición epidemiológica histórica de California de agosto de 2023 para grandes ambientes interiores de más de 400.000 pies cúbicos por planta, ¿qué exposición calificaba como contacto cercano con un caso infeccioso de COVID-19?","options":["Estar a menos de 6 pies durante al menos 15 minutos acumulados en 24 horas","Vivir en la misma ciudad","Cruzar la calle al aire libre sin acercamiento","Compartir edificio sin coincidencia temporal"],"a":"A","why":"La norma combinaba distancia, tiempo acumulado y período infeccioso. La jurisdicción y la fecha delimitan el alcance de esta definición.","src":"Isolation and Quarantine Q&A","src_url":"https://www.cdph.ca.gov/Programs/CID/DCDC/Pages/COVID-19/Isolation-Quarantine-QA-8-21-23.aspx"},
{"id":"pdf-novas-6","n":2,"stem":"En un niño con varicela no complicada, ¿qué medida de cuidado de la piel ayuda a evitar lesiones por rascado y sobreinfección bacteriana?","options":["Antibiótico oral profiláctico","Prohibir el baño","Mantener las uñas cortas, reducir el rascado y lavar las manos","Destapar cada vesícula con una aguja"],"a":"C","why":"Mantener uñas cortas y manos limpias reduce el daño cutáneo por rascado. La profilaxis antibiótica rutinaria no está indicada.","src":"How to Treat Chickenpox | Chickenpox (Varicella) | CDC","src_url":"https://www.cdc.gov/chickenpox/treatment/?CDC_AAref_Val=https%3A%2F%2Fwww.cdc.gov%2Fchickenpox%2Fabout%2Fprevention-treatment.html"},
{"id":"pdf-novas-6","n":4,"stem":"Según CDC, una embarazada susceptible con IgG negativa tuvo contacto estrecho significativo con varicela ayer. Está asintomática. ¿Qué profilaxis posexposición se recomienda en EE. UU. cuando está disponible?","options":["Vacuna viva contra la varicela","Antibióticos","Esperar la aparición de vesículas para indicar profilaxis","Inmunoglobulina específica contra varicela-zóster lo antes posible"],"a":"D","why":"La embarazada susceptible tiene riesgo de enfermedad grave y la vacuna viva está contraindicada. La inmunoglobulina puede administrarse dentro de los diez días posteriores a la exposición.","src":"CDC, Clinical Guidance for People at Risk for Severe Varicella","src_url":"https://www.cdc.gov/chickenpox/hcp/clinical-guidance/index.html"},
{"id":"pdf-novas-6","n":10,"stem":"Una paciente no gestante tiene un chancro típico de inicio reciente y confirmación de sífilis primaria. ¿En qué categoría clínica de vigilancia se encuadra la infección?","options":["Sífilis congénita","Sífilis temprana","Sífilis latente tardía","Control serológico sin infección activa"],"a":"B","why":"La sífilis primaria es una forma temprana. El chancro documenta enfermedad sintomática y la paciente no corresponde a vigilancia de sífilis congénita.","src":"Eventos contemplados en el manual de normas y procedimientos de vigilancia y control de eventos de notificación obligatoria","src_url":"https://www.ms.gba.gov.ar/sitios/hiv/wp-content/uploads/sites/184/2024/02/GUIA-SIFILIS-2024.pdf"},
{"id":"pdf-novas-7","n":3,"stem":"Adulto con convicción persecutoria fija desde hace seis meses, funcionamiento conservado fuera del tema delirante y sin síntomas negativos, desorganización, episodio afectivo ni consumo de sustancias. ¿Cuál es el diagnóstico más probable?","options":["Delirium","Episodio maníaco","Trastorno psicótico breve","Trastorno delirante"],"a":"D","why":"El delirio persistente y circunscrito con funcionamiento relativamente conservado orienta al trastorno delirante. La duración y la ausencia de síndrome confusional o afectivo descartan las otras opciones.","src":"Delusional disorder (Concept Id: C0011251) - MedGen - NCBI","src_url":"https://www.ncbi.nlm.nih.gov/medgen/8276"},
{"id":"pdf-novas-3","n":2,"stem":"Adulto estable que refiere haber tragado una moneda metálica. Sin obstrucción de la vía aérea, sialorrea ni signos de perforación. ¿Qué estudio inicial localiza el objeto radiopaco antes de decidir su extracción?","options":["Ingesta forzada de agua","Prueba terapéutica con antiespasmódico","RM corporal","Radiografías simples que incluyan cuello, tórax y abdomen según la localización sospechada"],"a":"D","why":"La radiografía permite localizar un objeto radiopaco y estimar su tamaño. La necesidad y urgencia de endoscopia dependen de localización, síntomas y tipo de objeto.","src":"ASGE | Management of ingested foreign bodies and food impactions","src_url":"https://www.asge.org/home/resources/publications/guidelines/management-of-ingested-foreign-bodies-and-food-impactions"},
{"id":"pdf-lote4-3","n":2,"stem":"Adulto con traumatismo torácico, drenaje pleural inicial de 1.800 mL de sangre y shock persistente pese a reanimación y drenaje permeable. ¿Qué intervención permite controlar la hemorragia intratorácica?","options":["Observación clínica","Esperar una radiografía antes de intervenir","Exploración quirúrgica torácica urgente","Pericardiocentesis diagnóstica","Retirar el drenaje"],"a":"C","why":"El shock persistente por sangrado intratorácico masivo exige control quirúrgico urgente. Los datos hemodinámicos y el débito sustentan la indicación.","src":"Thoracic trauma WSES-AAST guidelines","src_url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC12522690/"},
{"id":"area-12","n":1,"stem":"Dos semanas después de una uretritis por clamidia, un joven presenta oligoartritis asimétrica de rodilla y tobillo, entesitis y conjuntivitis. El cultivo del líquido articular es negativo. ¿Qué diagnóstico integra el cuadro?","options":["Artritis reumatoidea","Artritis reactiva","Artrosis primaria","Lupus eritematoso sistémico"],"a":"B","why":"La artritis estéril posinfecciosa con entesitis y manifestaciones oculares orienta a artritis reactiva. El HLA-B27 puede asociarse pero no se requiere para el diagnóstico.","src":"Reactive Arthritis","src_url":"https://www.ncbi.nlm.nih.gov/sites/books/NBK499831/?report=reader"},
{"id":"area-13","n":6,"stem":"Paciente con alopecia parcheada de aspecto apolillado, adenopatías generalizadas, exantema palmoplantar y pruebas treponémica y no treponémica reactivas sin tratamiento previo. ¿Qué diagnóstico integra el cuadro?","a":"C","why":"La combinación de alopecia, exantema y adenopatías con serología compatible orienta a sífilis secundaria. Las otras causas de alopecia no explican los hallazgos sistémicos.","src":"The Diagnosis, Management and Prevention of Syphilis","src_url":"https://stacks.cdc.gov/view/cdc/112320/cdc_112320_DS1.pdf"},
{"id":"area-14","n":2,"stem":"Paciente oncológico internado durante quimioterapia, con Hb de 5,9 g/dL, disnea y taquicardia atribuibles a la anemia. ¿Qué intervención corrige de inmediato el déficit de transporte de oxígeno?","a":"C","why":"La transfusión de concentrado eritrocitario aumenta de inmediato la masa eritrocitaria. Hierro, ácido fólico y agentes estimulantes de la eritropoyesis no corrigen rápidamente la anemia sintomática.","src":"Red Blood Cell Transfusion: 2023 AABB International Guidelines","src_url":"https://pubmed.ncbi.nlm.nih.gov/37824153/"},
{"id":"area-15","n":2,"stem":"Mujer posmenopáusica con osteoporosis que requiere tratamiento farmacológico, función renal conservada, sin enfermedad esofágica ni riesgo muy alto que justifique iniciar un anabólico. ¿Qué fármaco oral de primera línea reduce el riesgo de fractura de cadera?","options":["Calcitonina intranasal","Calcio como monoterapia","Alendronato","Paracetamol"],"a":"C","why":"El alendronato es un bisfosfonato con eficacia para prevenir fracturas de cadera. Calcio y vitamina D pueden complementar el tratamiento cuando corresponda.","src":"NOGG 2024: Clinical guideline for the prevention and treatment of osteoporosis","src_url":"https://www.nogg.org.uk/sites/nogg/download/NOGG-Guideline-2024.pdf?v5="},
{"id":"pdf-lote3b-12","n":1,"stem":"Tras una caída, la radiografía de cadera muestra un trazo extracapsular que se extiende entre el trocánter mayor y el menor. ¿Cómo se clasifica la fractura?","a":"E","why":"La localización entre ambos trocánteres define una fractura intertrocantérica. Las fracturas del cuello femoral son más proximales.","src":"Hip Fractures - OrthoInfo - AAOS","src_url":"https://www.orthoinfo.org/bodypart/hip-thigh/hip-fractures/"},
{"id":"area-19","n":3,"stem":"¿Qué medición antropométrica, expresada en centímetros y obtenida con una cinta alrededor del abdomen, permite valorar adiposidad central sin calcular un cociente?","a":"A","why":"La circunferencia de cintura cuantifica la distribución abdominal de grasa. La relación cintura-cadera requiere dos mediciones y el IMC emplea peso y talla.","src":"Screening, Diagnosis, Evaluation, and Staging of Obesity in Adults: Standards of Care in Overweight and Obesity—2026","src_url":"https://drc.bmj.com/content/bmjdrc/13/Suppl_1/e006247.full.pdf"},
{"id":"area-19","n":5,"stem":"Adulto de 28 años sin síntomas ni diagnóstico previo de hipertensión. Según USPSTF, ¿qué práctica de pesquisa cardiovascular está indicada en esta consulta?","options":["Medir la presión arterial con técnica estandarizada","Solicitar ergometría de rutina","Solicitar TC coronaria de rutina","Pedir troponina de alta sensibilidad"],"a":"A","why":"La pesquisa de hipertensión se recomienda a partir de los 18 años. Ante valores elevados se confirma fuera del consultorio antes de iniciar tratamiento en situaciones no urgentes.","src":"Recommendation: Hypertension in Adults: Screening | United States Preventive Services Taskforce","src_url":"https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/hypertension-in-adults-screening/"},
{"id":"area-19","n":11,"stem":"Un fumador que aún consume cigarrillos fijó una fecha de abandono dentro de dos semanas y armó un plan para ese día. En el modelo de etapas de cambio, ¿en qué etapa se encuentra respecto del abandono completo?","a":"B","why":"La intención de actuar en los próximos 30 días acompañada de un plan concreto corresponde a preparación. La etapa de acción comienza con el cambio de conducta definido, aquí el abandono completo.","src":"## 3. ASSESS READINESS TO QUIT","src_url":"https://smokingcessationleadership.ucsf.edu/sites/smokingcessationleadership.ucsf.edu/files/2023-08/KS-Tobacco-Guideline-Behavioral-Health-Care-Implementation-Toolkit.pdf"},
{"id":"area-19","n":12,"stem":"En el proceso argentino de donación, durante la selección de un potencial donante fallecido, ¿cómo se establece qué órganos pueden ofrecerse para trasplante?","options":["Mediante evaluación médica de viabilidad, función y riesgos de los órganos","Por edad cronológica como único criterio","Por el grupo sanguíneo como único dato","Ofreciendo todos los órganos sin evaluación clínica"],"a":"A","why":"La selección requiere valorar las condiciones del donante y la viabilidad de cada órgano. Los criterios aislados no bastan para determinar la aptitud.","src":"Etapas del proceso | Argentina.gob.ar","src_url":"https://www.argentina.gob.ar/salud/incucai/comunidad-hospitalaria/pasos-operativos"},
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
  {"ids":["iar-2026-completo:55"],"stem":"Paciente con colitis ulcerosa aguda grave y megacolon tóxico que desarrolla peritonitis y neumoperitoneo. ¿Cuál es el tratamiento definitivo urgente?","a":"A","why":"La perforación exige control quirúrgico. La operación habitual es colectomía subtotal con ileostomía terminal. El rescate farmacológico no controla la perforación.","src":"The American Society of Colon and Rectal Surgeons Clinical Practice Guidelines for the Surgical Management of Ulcerative Colitis","src_url":"https://fascrs.org/getattachment/Healthcare-Providers/Education/Clinical-Practice-Guidelines/2021-Ulcerative-Colitis-CPG.pdf?lang=en-US"},
]);

applyDatedReviews([
  {"ids":["iar-2026-completo:64"],"stem":"Tras una laparotomía sale líquido serohemático por la herida. En la evaluación quirúrgica se comprueba separación de la fascia con piel intacta y vísceras contenidas. ¿Qué complicación presenta?","a":"B","options":["Íleo","Dehiscencia fascial contenida","Evisceración","Seroma con fascia íntegra"],"why":"La discontinuidad fascial define la dehiscencia. La salida de vísceras a través de la piel indicaría evisceración.","src":"Fascial Dehiscence","src_url":"https://www.ncbi.nlm.nih.gov/books/NBK551644/"},
]);

applyDatedReviews([
  {"ids":["iar-2026-completo:8"],"stem":"Paciente con VIH avanzado y encefalitis toxoplásmica. ¿Qué esquema inicial incluye ácido folínico para reducir la toxicidad medular de pirimetamina?","a":"B","why":"La pirimetamina se combina con sulfadiazina y leucovorina. Trimetoprima-sulfametoxazol es otra opción inicial, pero no requiere ese rescate.","src":"Toxoplasma gondi Encephalitis: Adult and Adolescent OIs | NIH","src_url":"https://clinicalinfo.hiv.gov/sites/clinicalinfo/files/guidelines/documents/adult-adolescent-oi/toxoplasma-gondii-encephalitis-adult-adolescent-oi.pdf?v=1795102723"},
  {"ids":["iar-2026-completo:20"],"stem":"Paciente con lesión por presión sacra, celulitis en expansión y signos de sepsis. Junto con reanimación y evaluación del foco, ¿qué intervención debe iniciarse sin demora?","a":"A","why":"Sepsis y celulitis progresiva justifican antibióticos sistémicos. El exudado aislado no bastaría para indicarlos.","src":"Pressure ulcers: prevention and management","src_url":"https://www.nice.org.uk/guidance/cg179/resources/pressure-ulcers-prevention-and-management-pdf-35109760631749"},
  {"ids":["iar-2026-completo:31"],"stem":"En un hospital del GCBA se constata una muerte traumática violenta. ¿Qué acción institucional corresponde respecto de la causa de muerte?","a":"C","options":["Certificar causa natural","Entregar directamente el cuerpo","Solicitar intervención policial o judicial y preservar los elementos periciales","Omitir la notificación"],"why":"El protocolo de CABA exige intervención policial o judicial ante muerte traumática o sospecha de ilícito.","src":"Los plazos establecidos son los siguientes, contando desde el día del fallecimiento:","src_url":"https://buenosaires.gob.ar/sites/default/files/2024-05/Protocolo%20para%20el%20tratamiento%20de%20cad%C3%A1veres%2C%20nacidos%20muertos%2C%20segmentos%20y%20partes%20anat%C3%B3micas%20en%20hospitales%20del%20GCBA.pdf"},
  {"ids":["iar-2026-completo:36"],"stem":"Paciente con enfermedad avanzada, pronóstico de meses y sin evento cardiovascular reciente toma estatina para prevención primaria. Decide junto con su médico reducir tratamientos de escaso beneficio en ese plazo. ¿Qué intervención ejemplifica prevención cuaternaria?","a":"D","why":"La deprescripción compartida pondera beneficio, carga y preferencias cuando la expectativa de vida es limitada.","src":"Safety and benefit of discontinuing statin therapy in the setting of advanced, life-limiting illness: a randomized clinical trial","src_url":"https://pubmed.ncbi.nlm.nih.gov/25798575/"},
  {"ids":["iar-2026-completo:59"],"stem":"Niño vacunado de 2 años, primera convulsión febril generalizada de dos minutos, única en 24 h, con recuperación completa y sin signos meníngeos. ¿Cuál es la conducta inicial?","a":"D","why":"En una convulsión febril simple se busca la causa de la fiebre y se comprueba la recuperación. Neuroimagen, punción lumbar y anticonvulsivantes crónicos no se indican de rutina.","src":"Clinical Practice Guidelines : Febrile seizure","src_url":"https://www.rch.org.au/clinicalguide/guideline_index/Febrile_seizure/"},
  {"ids":["iar-2026-completo:63"],"stem":"Lactante sano de cuatro meses con bronquiolitis, saturación persistente de 87 % en aire ambiente y dificultad para alimentarse. ¿Cuál es la conducta inicial?","a":"C","why":"La hipoxemia persistente requiere oxígeno y se evalúan hidratación y necesidad de soporte. Salbutamol, corticoides y antibióticos no se indican de rutina.","src":"Recommendations | Bronchiolitis in children: diagnosis and management | Guidance | NICE","src_url":"https://www.nice.org.uk/guidance/ng9/chapter/Recommendations"},
  {"ids":["iar-2026-completo:67"],"stem":"Adulta lúcida y estable en un espacio seguro tras una agresión sexual. ¿Qué corresponde antes de examinarla y tomar muestras?","a":"C","options":["Exigir denuncia","Retirar la ropa sin explicación","Escucharla, explicar las prácticas y obtener consentimiento","Condicionar la atención a peritaje judicial"],"why":"Cada práctica requiere información y consentimiento. La atención sanitaria es oportuna e independiente de la decisión de denunciar.","src":"Aclaración sobre Protocolo para la atención integral","src_url":"https://www.argentina.gob.ar/sites/default/files/senaf/materiales-otros-organismos/Protocolo%20para%20la%20atenci%C3%B3n%20integral%20de%20v%C3%ADctimas%20de%20violaciones%20sexuales_.pdf"},
  {"ids":["iar-2026-completo:71"],"stem":"En la primera consulta por posible hipertensión, ¿cómo se eligen los brazos para medir la presión arterial?","a":"A","options":["Medir ambos al inicio y usar el de mayor presión si se confirma la diferencia","Usar siempre el izquierdo","Usar el de menor presión","Alternar al azar"],"why":"La comparación inicial identifica diferencias persistentes y evita subestimar la presión en los controles.","src":"2024 ESC Guidelines for the management of elevated blood pressure and hypertension","src_url":"https://cprv.fr/hta-esc-2024.pdf"},
  {"ids":["iar-2026-completo:83"],"stem":"En trauma facial con vía aérea amenazada y hemorragia externa exanguinante, un equipo dispone de varios reanimadores. ¿Cómo organizar las intervenciones iniciales?","a":"D","options":["Esperar la TC","Inmovilizar todas las fracturas primero","Completar el examen antes de comprimir","Asignar control inmediato de hemorragia y manejo simultáneo de vía aérea"],"why":"Ambas amenazas vitales requieren intervención inmediata. La asignación de roles evita demorar el control de sangrado o el manejo de vía aérea.","src":"  - “x” is control of exsang","src_url":"https://orthosurgery.ucsf.edu/sites/default/files/2026-03/WED-1045-Colwell-PDF-HREM%202026%20-%20Trauma%20Guidelines.pdf"},
  {"ids":["iar-2026-completo:84"],"stem":"Un fisicoculturista comenzó estanozolol oral y no toma otros fármacos. Presenta ictericia intensa, prurito, transaminasas modestamente elevadas y ecografía sin obstrucción. ¿Qué exposición explica el patrón?","a":"C","why":"Los anabólicos orales 17-alfa-alquilados pueden producir colestasis intensa con elevación proporcionalmente menor de aminotransferasas.","src":"[Table, Key Points].","src_url":"https://www.ncbi.nlm.nih.gov/books/NBK548931/table/AndrogenicSteroids.Tc/"},
  {"ids":["iar-agosto-2026:11"],"stem":"Mujer con hipercalcemia repetida, PTH elevada y fósforo bajo, función renal conservada, sin litio ni hipocalciuria. ¿Qué diagnóstico y evaluación son más apropiados?","a":"B","why":"La PTH debería suprimirse ante hipercalcemia. El perfil orienta a hiperparatiroidismo primario y corresponde evaluar afectación ósea y renal.","src":"Evaluation and Management of Primary Hyperparathyroidism: Summary Statement and Guidelines from the Fifth International Workshop","src_url":"https://www.endocrinology.org/media/boodt50x/bilezikian-et-al-guidelines.pdf"},
  {"ids":["iar-agosto-2026:38"],"stem":"Adulta con primer episodio confirmado de infección por Clostridioides difficile, sin íleo, shock ni megacolon. Según IDSA/SHEA, ¿cuál es el tratamiento si se dispone de ambas opciones?","a":"C","options":["Ciprofloxacina","Vancomicina IV como monoterapia","Fidaxomicina oral preferida, con vancomicina oral como alternativa aceptada","Solo antiperistálticos"],"why":"Para el episodio inicial no fulminante se prefiere fidaxomicina por la respuesta sostenida. La vancomicina oral es una alternativa aceptada.","src":"**Revision Dates**","src_url":"https://www.idsociety.org/globalassets/idsa/practice-guidelines/cdi-2021-focused-update.pdf?tk=da781ee7047c5c266657fb0598d9077c"},
  {"ids":["iar-agosto-2026:59"],"stem":"Gestante de 37 semanas con dolor abdominal súbito, sangrado oscuro, útero hipertónico y bradicardia fetal persistente. ¿Qué diagnóstico es más probable?","a":"B","options":["Trabajo de parto normal","Desprendimiento prematuro de placenta normoinserta","Placenta previa no complicada","Amenaza de parto pretérmino"],"why":"La hipertonía dolorosa y el compromiso fetal orientan a desprendimiento. Requiere evaluación obstétrica y estabilización urgentes.","src":"Placental Abruption (Abruptio Placentae) - Gynecology and Obstetrics - Merck Manual Professional Edition","src_url":"https://www.merckmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/placental-abruption-abruptio-placentae"},
  {"ids":["iar-agosto-2026:76"],"stem":"Adulto mayor hospitalizado con neumonía hipoxémica durante circulación de influenza. La sospecha es alta, lleva cuatro días de síntomas y la PCR está pendiente. ¿Qué conducta antiviral corresponde?","a":"A","options":["Iniciar oseltamivir sin esperar la PCR y brindar soporte","Antibiótico como único tratamiento viral","Alta sin oxígeno","Omitir antiviral por haber pasado 48 horas"],"why":"En hospitalizados con influenza sospechada se inicia antiviral cuanto antes, incluso después de 48 horas. La prueba no debe retrasarlo.","src":"Influenza Antiviral Medications: Summary for Clinicians | Influenza (Flu) | CDC","src_url":"https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html"},
  {"ids":["iar-agosto-2026:89"],"stem":"Adulto mayor con ampollas tensas pruriginosas y depósitos lineales de IgG y C3 en membrana basal. Puede realizar tratamiento tópico correctamente. ¿Qué opción inicial es apropiada?","a":"D","options":["Antibiótico como monoterapia","Antifúngico","Antihistamínico solo","Corticoide tópico de alta potencia como clobetasol"],"why":"El cuadro corresponde a penfigoide ampollar. Los corticoides tópicos potentes son tratamiento principal cuando su aplicación es factible.","src":"Updated S2 K guidelines for the management of bullous pemphigoid initiated by the European Academy of Dermatology and Venereology (EADV)","src_url":"https://onlinelibrary.wiley.com/doi/full/10.1111/jdv.18220"}
]);

applyDatedReviews([
  {"ids":["area-14:1"],"stem":"Adulto con dolor óseo, lesiones osteolíticas, componente monoclonal y 35 % de células plasmáticas clonales en médula. ¿Qué diagnóstico integra los hallazgos?","a":"B","why":"La proliferación clonal mayor de 10 % y las lesiones óseas atribuibles a ella cumplen criterios de mieloma activo.","src":"May 20-21, 2025 Meeting of the Oncologic Drugs Advisory Committee","src_url":"https://www.fda.gov/media/186527/download"},
  {"ids":["area-9:22"],"stem":"Persona con VIH avanzado, tos seca, disnea subaguda e infiltrados bilaterales difusos. ¿Qué neumonía oportunista ocurre en la gran mayoría de los casos con CD4 menores de 200/µL?","a":"D","why":"La neumonía por Pneumocystis jirovecii se concentra en personas con inmunodeficiencia celular avanzada. Puede ocurrir por encima de ese umbral.","src":"Pneumocystis Pneumonia: Adult and Adolescent OIs | NIH","src_url":"https://clinicalinfo.hiv.gov/sites/clinicalinfo/files/guidelines/documents/adult-adolescent-oi/pneumocystis-pneumonia-adult-adolescent-oi.pdf?v=1795188449"},
  {"ids":["iar-2026-completo:14"],"stem":"Un adulto con neumonía y sepsis, tras reposición de volumen adecuada, necesita vasopresores para mantener PAM de 65 mmHg y tiene lactato de 4 mmol/L. ¿Cuál es la clasificación más específica según Sepsis-3?","a":"C","why":"La dependencia de vasopresores y lactato superior a 2 mmol/L pese a reposición adecuada cumplen los criterios clínicos de shock séptico.","src":"Criterios Sepsis-3 de shock séptico","src_url":"https://psgim.net/storage/2024/04/2020-CPG-for-Sepsis-in-Adults-Executive-Summary.pdf"},
]);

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
let S={year:null,ex:null,i:0,st:{},review:false,timer:null};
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
function timerKey(id){return 'sim:timer:'+id}
function timerLoad(id){let t;try{t=JSON.parse(localStorage.getItem(timerKey(id)))}catch(e){};return {elapsed:Math.max(0,Number(t?.elapsed)||0),running:false,started:Date.now()}}
function timerSave(){if(S.ex&&S.timer)try{localStorage.setItem(timerKey(S.ex.id),JSON.stringify(S.timer))}catch(e){}}
function timerMs(){if(!S.timer)return 0;return S.timer.elapsed+(S.timer.running?Math.max(0,Date.now()-S.timer.started):0)}
function timerFmt(ms){const sec=Math.floor(ms/1000),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return [h,m,s].map(x=>String(x).padStart(2,'0')).join(':')}
function timerPause(){if(S.timer?.running){S.timer.elapsed=timerMs();S.timer.running=false;timerSave()}}
function timerResume(){if(S.timer&&!S.timer.running){S.timer.started=Date.now();S.timer.running=true;timerSave()}}
function timerRefresh(){const clock=document.getElementById('clock'),btn=document.getElementById('timer-toggle');if(clock)clock.textContent=timerFmt(timerMs());if(btn)btn.textContent=S.timer?.running?'Pausar':'Retomar'}
setInterval(timerRefresh,500);

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function isProvisional(k){return !k||!!(k&&(k.status==='provisional'||/Revisar con bibliografía actualizada|todavía no se ha validado individualmente/i.test(k.why||'')))}
function needsReview(k){if(k?.status==='fundamentada' && k.calificable===true && k.a && k.src_url)return false;return !k||!k.a||k.calificable===false||!!(k&&((k.status==='discutible'||k.status==='provisional'||k.status==='provisional')||/\brevisar\b|\bpregunta con error\b|\bninguna (?:opci[oó]n|fecha)\b|\bno pude acceder\b|\bcontradic\b|\banulable\b|\bpuede estar desactualizada\b|QUESTÃO (?:AMBÍGUA|SEM|INCOMPLETA|DESATUALIZADA)|PREGUNTA (?:AMBIGUA|AMBÍGUA|CON ERROR)/i.test(k.why||'')||/\brevisar\b/i.test(JSON.stringify(k.o||{}))))}
function home(){
  timerPause();S.ex=null;const ys=[...new Set(EX.map(e=>e.year))];if(!S.year||!ys.some(y=>String(y)===String(S.year)))S.year=ys.includes('Por especialidad')?'Por especialidad':ys[0];
  const total=EX.reduce((a,e)=>a+e.qs.length,0),answered=EX.reduce((a,e)=>a+Object.values(load(e.id)).filter(answer=>answer?.c).length,0);
  let h='<header class="hero"><div class="eyebrow">Medicina · UAI</div><h1>CHOICES Final de Carrera – UAI</h1><p class="sub">Prepará tu examen final con simulacros y correcciones fundamentadas.</p></header><div class="metrics"><div class="metric"><strong>'+total+'</strong><span>Preguntas disponibles</span></div><div class="metric"><strong>'+EX.length+'</strong><span>Simulacros</span></div><div class="metric"><strong>'+answered+'</strong><span>Respondidas</span></div></div><h2 class="section-heading">Elegí tu simulacro</h2><div class="years">';
  ys.forEach(y=>h+='<button class="chip'+(String(y)===String(S.year)?' on':'')+'" data-y="'+y+'">'+y+'</button>');
  h+='</div><input class="search-exams" id="search-exams" type="search" placeholder="Buscar simulacros en esta categoría…" aria-label="Buscar simulacros"><div class="exams">';
  EX.filter(e=>String(e.year)===String(S.year)).forEach(e=>{const st=load(e.id),n=Object.keys(st).length,k=Object.values(st).filter(v=>v.c).length;
    const excluded=e.qs.filter(q=>needsReview((KEY[e.id]||{})[q.n])).length;h+='<button class="ex" data-e="'+e.id+'"><b>'+e.name+'</b><span>'+e.qs.length+' preguntas · '+k+' respondidas'+(excluded?' · '+excluded+' sin puntuación definitiva':'')+'</span><div class="bar"><i style="width:'+(100*k/e.qs.length)+'%"></i></div></button>'});
  app.innerHTML=h+'</div>';document.getElementById('search-exams').oninput=function(){const t=this.value.toLocaleLowerCase();app.querySelectorAll('.ex').forEach(b=>b.hidden=!b.textContent.toLocaleLowerCase().includes(t));};
  app.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{S.year=ys.find(y=>String(y)===b.dataset.y);home()});
  app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{S.ex=EX.find(e=>e.id==b.dataset.e);S.st=load(S.ex.id);S.i=0;S.review=false;S.timer=timerLoad(S.ex.id);timerResume();quiz()});
}
function quiz(){
  S.cf=0;
  const e=S.ex;
  const wrong=e.qs.map((x,j)=>({x,j,s:S.st[x.n]})).filter(v=>v.s&&v.s.c&&!needsReview((KEY[e.id]||{})[v.x.n])&&v.s.a!==(KEY[e.id]||{})[v.x.n].a);
  if(S.review&&wrong.length&&!wrong.some(v=>v.j===S.i))S.i=wrong[0].j;
  const q=e.qs[S.i],st=S.st[q.n]||{},k=(KEY[e.id]||{})[q.n];
  const done=e.qs.filter(x=>S.st[x.n]?.c).length;
  const graded=e.qs.filter(x=>!needsReview((KEY[e.id]||{})[x.n])&&S.st[x.n]?.c).map(x=>({ok:S.st[x.n].a===(KEY[e.id]||{})[x.n].a}));
  let h='<div class="top"><button class="link" id="back">← Simulacros</button><span class="stats">'+done+' / '+e.qs.length+' respondidas'+(graded.length?' · '+graded.filter(v=>v.ok).length+' correctas':'')+'</span></div>';
  h+='<div class="progress-line" role="progressbar" aria-label="Progreso del examen" aria-valuenow="'+done+'" aria-valuemin="0" aria-valuemax="'+e.qs.length+'"><span style="width:'+(100*done/e.qs.length)+'%"></span></div>';
  h+='<div class="timer"><span>⏱ Tiempo: <span class="timer-time" id="clock">'+timerFmt(timerMs())+'</span></span><button class="btn" id="timer-toggle">'+(S.timer?.running?'Pausar':'Retomar')+'</button><span class="timer-note">Tiempo efectivo de resolución</span></div>';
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
  app.innerHTML=h;window.scrollTo(0,0);
  if(S.review){const ids=wrong.map(v=>v.j),pos=ids.indexOf(S.i);document.getElementById('prev').disabled=pos<=0;document.getElementById('next').disabled=pos<0||pos>=ids.length-1;}
  document.getElementById('back').onclick=home;
  document.getElementById('timer-toggle').onclick=()=>{if(S.timer.running)timerPause();else timerResume();timerRefresh()};
  document.getElementById('review').onclick=()=>{S.review=!S.review;if(S.review&&wrong.length)S.i=wrong[0].j;quiz()};
  document.getElementById('prev').onclick=()=>{if(S.review){const ids=wrong.map(v=>v.j),pos=ids.indexOf(S.i);S.i=ids[Math.max(0,pos-1)]??S.i}else S.i--;quiz()};
  document.getElementById('next').onclick=()=>{if(S.review){const ids=wrong.map(v=>v.j),pos=ids.indexOf(S.i);S.i=ids[Math.min(ids.length-1,pos+1)]??S.i}else S.i++;quiz()};
  document.getElementById('reset').onclick=function(){if(!S.cf){S.cf=1;this.textContent='¿Seguro? Tocá de nuevo para borrar tus respuestas';return}S.cf=0;S.st={};save();S.i=0;S.review=false;S.timer={elapsed:0,running:true,started:Date.now()};timerSave();quiz()};
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const a=b.dataset.o;S.st[q.n]={a,c:1,revision:q.reviewVersion};if(k&&k.a&&!needsReview(k))S.st[q.n].ok=a===k.a;save();quiz()});
  app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{S.i=+b.dataset.j;quiz()});
}
document.addEventListener('keydown',ev=>{if(!S.ex||ev.altKey||ev.ctrlKey||ev.metaKey||ev.repeat||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;const q=S.ex.qs[S.i];if(/^[1-5]$/.test(ev.key)){const b=app.querySelector('[data-o="'+L[Number(ev.key)-1]+'"]');if(b&&!b.disabled){ev.preventDefault();b.click()}}else if(ev.key==='ArrowRight'){const b=document.getElementById('next');if(b&&!b.disabled){ev.preventDefault();b.click()}}else if(ev.key==='ArrowLeft'){const b=document.getElementById('prev');if(b&&!b.disabled){ev.preventDefault();b.click()}}});
window.addEventListener('pagehide',timerPause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)timerPause();else timerRefresh()});
home();

