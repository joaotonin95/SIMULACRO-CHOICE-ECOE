// Lote 25: fuentes clínicas consultadas y versiones cotejadas el 03/12/2026.
(function(){'use strict';
const rows=[
  [
    124,
    588,
    "¿Para cuál de estos nutrientes no se ha establecido un límite superior tolerable de ingesta oral por falta de evidencia suficiente de toxicidad?",
    [
      "Vitamina A preformada",
      "Energía alimentaria",
      "Vitamina D",
      "Flúor",
      "Tiamina (vitamina B1)"
    ],
    "E",
    "Para tiamina oral no se ha establecido un límite superior tolerable por falta de datos de efectos adversos con ingestas altas. Esto no demuestra seguridad ilimitada; no se extrapola a administración parenteral. La pregunta se refiere a toxicidad nutricional reconocida, no a ausencia absoluta de riesgo.",
    [
      "El exceso de retinoides preformados puede producir toxicidad hepática y teratogenicidad.",
      "El exceso energético sostenido favorece aumento de peso y complicaciones metabólicas.",
      "La intoxicación por vitamina D puede producir hipercalcemia.",
      "El exceso crónico puede causar fluorosis dental o esquelética."
    ],
    "NIH Office of Dietary Supplements · Thiamin, health professional fact sheet",
    "https://ods.od.nih.gov/factsheets/Thiamin-HealthProfessional/"
  ],
  [
    124,
    591,
    "Varón de 70 años con adenocarcinoma estenosante de colon descendente, resecable y sin metástasis detectadas. ¿Conducta oncológica preferente?",
    [
      "Quimioterapia con fluorouracilo y levamisol como único tratamiento",
      "Resección oncológica con ganglios regionales y evaluación de tratamiento adyuvante según anatomía patológica",
      "Quimiorradioterapia neoadyuvante sistemática",
      "Resección y radioterapia complementaria sistemática",
      "Operar únicamente si aparece oclusión"
    ],
    "B",
    "En cáncer de colon localizado resecable, la cirugía oncológica es el tratamiento de base. El estudio patológico define estadio y riesgo, y orienta quimioterapia adyuvante, especialmente en estadio III y casos seleccionados de estadio II. La evaluación molecular también orienta decisiones.",
    [
      "No sustituye la resección curativa y levamisol no es el estándar actual.",
      "No es el abordaje rutinario del cáncer de colon resecable; no confundir con recto.",
      "La radioterapia no es adyuvancia habitual del colon.",
      "La indicación oncológica existe incluso sin obstrucción."
    ],
    "NCI · Colon Cancer Treatment PDQ",
    "https://www.cancer.gov/types/colorectal/hp/colon-treatment-pdq"
  ],
  [
    125,
    592,
    "Cáncer pulmonar derecho de exactamente 5 cm, sin otros criterios T avanzados, ganglios subcarinales y paratraqueales izquierdos positivos, sin metástasis a distancia. Según TNM 9.ª edición, ¿clasificación?",
    [
      "T1 N2 M0",
      "T3 N2 M0",
      "T2b N3 M0",
      "T2b N2 M0",
      "T3 N3 M0"
    ],
    "C",
    "Un tumor mayor de 4 cm y de hasta 5 cm es T2b. Los ganglios mediastínicos contralaterales corresponden a N3, aunque también existan ganglios subcarinales. Sin metástasis a distancia es M0.",
    [
      "El tamaño excluye T1 y la afectación contralateral supera N2.",
      "T3 no se justifica por 5 cm exactos sin otros criterios, y N2 no recoge la afectación contralateral.",
      "N2 no incluye ganglios mediastínicos contralaterales.",
      "T3 requiere tamaño mayor de 5 cm u otros criterios específicos."
    ],
    "NCI · Non-Small Cell Lung Cancer Treatment PDQ, TNM 9th edition",
    "https://www.cancer.gov/types/lung/hp/non-small-cell-lung-treatment-pdq"
  ],
  [
    125,
    593,
    "Paciente anticoagulado con infusión IV de heparina no fraccionada, con apendicitis que requiere cirugía dentro de 24 h. Está estable y el cirujano considera seguro esperar 4–6 h. ¿Conducta anticoagulante?",
    [
      "Suspender la infusión 4–6 h antes y comprobar recuperación de coagulación según protocolo",
      "Administrar protamina sistemáticamente aunque pueda esperar",
      "Administrar complejo protrombínico",
      "Cambiar a heparina de bajo peso molecular antes de cirugía",
      "Administrar plasma fresco congelado como reversor específico"
    ],
    "A",
    "La heparina no fraccionada intravenosa tiene vida media corta; cuando es posible, se interrumpe 4–6 horas antes del procedimiento. La protamina se reserva para necesidad de reversión rápida, sangrado o cirugía que no puede esperar. Individualizar por urgencia y riesgo trombótico.",
    [
      "Es útil para reversión urgente, pero no necesariamente si puede esperarse el aclaramiento.",
      "El complejo protrombínico no neutraliza específicamente heparina.",
      "Prolongaría la anticoagulación residual por su vida media mayor.",
      "No es el antídoto específico de heparina."
    ],
    "Sociedad Brasileña de Cardiología · Guía perioperatoria cardiovascular 2024",
    "https://www.scielo.br/j/abc/a/NPrb8bhPV5J7bMDcqKT3SQr/?lang=en"
  ],
  [
    125,
    594,
    "¿Cuál es la complicación de mayor riesgo vital que motiva considerar reparación de un aneurisma abdominal de aorta de diámetro superior a 6 cm?",
    [
      "Oclusión mesentérica",
      "Embolización distal",
      "Compresión ureteral",
      "Fístula aortocava",
      "Rotura aneurismática"
    ],
    "E",
    "El riesgo de rotura aumenta con el diámetro. La guía ACC/AHA recomienda reparación de aneurismas abdominales a partir de 5,5 cm en varones y 5,0 cm en mujeres, con decisiones individualizadas. Se precisa la pregunta original porque «más frecuente» depende de población y seguimiento.",
    [
      "Es una posible complicación vascular, pero no el principal determinante de los umbrales de reparación.",
      "Puede ocurrir por trombo mural, pero no es el riesgo que define los umbrales habituales.",
      "Es una complicación infrecuente por efecto de masa.",
      "Es una complicación poco habitual, a veces relacionada con rotura."
    ],
    "ACC/AHA · Guideline for Diagnosis and Management of Aortic Disease (2022)",
    "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001106"
  ],
  [
    125,
    595,
    "Lactante sano de 3 meses que no recibe leche materna. ¿Qué alternativa es nutricionalmente apropiada como alimentación principal?",
    [
      "Leche de vaca diluida con sacarosa",
      "Fórmula de continuación para mayores de seis meses",
      "Fórmula infantil de inicio fortificada con hierro, preparada según fabricante",
      "Leche de vaca entera diluida",
      "Cualquiera de las anteriores"
    ],
    "C",
    "La fórmula infantil de inicio está diseñada para cubrir las necesidades de lactantes pequeños cuando no reciben leche humana. Debe prepararse según instrucciones, sin diluir ni concentrar arbitrariamente. La leche de vaca como bebida principal no es adecuada a esta edad.",
    [
      "La dilución y el agregado de azúcar no corrigen el desequilibrio nutricional y pueden causar trastornos electrolíticos.",
      "La fórmula de continuación no corresponde al grupo etario de 3 meses.",
      "La leche de vaca diluida no proporciona una nutrición equilibrada para esta edad.",
      "Las otras opciones no son intercambiables."
    ],
    "CDC · Choosing an Infant Formula",
    "https://www.cdc.gov/infant-toddler-nutrition/formula-feeding/choosing-a-formula.html"
  ],
  [
    126,
    597,
    "Niño de 3 años con segundo episodio confirmado de ITU febril alta (ITU recurrente). ¿Qué seguimiento es más apropiado tras tratar la infección?",
    [
      "Ecografía renal y vesical, valoración especializada y considerar DMSA según protocolo; no cistouretrografía sistemática",
      "Cefalexina profiláctica obligatoria hasta los 6 años",
      "Urocultivos seriados de rutina en niño asintomático",
      "Profilaxis obligatoria en todos hasta consulta",
      "Ecografía con cistouretrografía y cultivos seriados obligatorios"
    ],
    "A",
    "NICE NG224 recomienda ecografía dentro de seis semanas y DMSA a los 4–6 meses para niños de tres años o más con ITU recurrente, además de evaluación especializada. No recomienda cistouretrografía sistemática; la profilaxis se individualiza y debe confirmarse qué tipo de episodios tuvo el niño.",
    [
      "La profilaxis prolongada universal no está indicada.",
      "No se realizan cultivos de seguimiento rutinario en asintomáticos.",
      "La profilaxis se considera según recurrencia, riesgos y evaluación especializada, no de forma automática.",
      "Añade estudios no indicados rutinariamente."
    ],
    "NICE NG224 · Urinary tract infection in under 16s",
    "https://www.nice.org.uk/guidance/ng224/chapter/Recommendations"
  ],
  [
    126,
    600,
    "Lactante con cianosis persistente desde los primeros meses, soplo sistólico eyectivo y escaso progreso ponderal. ¿Cuál cardiopatía congénita cianótica es más probable entre las opciones?",
    [
      "Comunicación interventricular aislada sin hipertensión pulmonar avanzada",
      "Ductus persistente aislado sin inversión del cortocircuito",
      "Comunicación interauricular aislada sin hipertensión pulmonar avanzada",
      "Tetralogía de Fallot",
      "Miocardiopatía dilatada sin cortocircuito"
    ],
    "D",
    "Fallot combina obstrucción de salida del ventrículo derecho y comunicación interventricular, entre otras alteraciones, con cortocircuito derecha-izquierda variable y cianosis. Requiere ecocardiograma para confirmar y definir anatomía.",
    [
      "Suele causar cortocircuito izquierda-derecha y sobrecarga pulmonar, sin cianosis temprana típica.",
      "El ductus aislado suele producir cortocircuito izquierda-derecha y soplo continuo.",
      "La CIA aislada suele ser acianótica en lactantes.",
      "Puede producir insuficiencia cardíaca, pero no es la cardiopatía cianótica estructural típica descrita."
    ],
    "CDC · Tetralogy of Fallot",
    "https://www.cdc.gov/heart-defects/about/tetralogy-of-fallot.html"
  ],
  [
    127,
    601,
    "Varón de 60 años con sangrado digestivo alto y masa de pared gástrica formada por células fusiformes CD117 positivas. ¿Diagnóstico más probable?",
    [
      "Neurofibroma gástrico",
      "Tumor del estroma gastrointestinal (GIST)",
      "Leiomioma",
      "Sarcoma granulocítico"
    ],
    "B",
    "La morfología fusocelular con expresión de KIT/CD117 orienta a GIST, tumor asociado a células intersticiales de Cajal. La confirmación anatomopatológica incorpora otros marcadores como DOG1 y, según contexto, análisis molecular; CD117 no es absolutamente específico.",
    [
      "Los tumores de vaina nerviosa presentan otros patrones inmunohistoquímicos.",
      "Los leiomiomas expresan marcadores musculares lisos como desmina, sin el perfil típico de GIST.",
      "El sarcoma mieloide tiene diferenciación hematopoyética, no la morfología e inmunofenotipo típicos de esta lesión."
    ],
    "NCI · Gastrointestinal Stromal Tumors Treatment PDQ",
    "https://www.cancer.gov/types/soft-tissue-sarcoma/hp/gist-treatment-pdq"
  ],
  [
    127,
    602,
    "Mujer de 65 años con dolor neuropático y alodinia persistente tres meses tras herpes zóster torácico. ¿Qué opción NO es un tratamiento dirigido de primera elección para neuralgia posherpética?",
    [
      "Gabapentina oral",
      "Ibuprofeno oral como tratamiento único",
      "Capsaicina tópica en formulación apropiada",
      "Lidocaína tópica en piel íntegra"
    ],
    "B",
    "La neuralgia posherpética es dolor neuropático; los AINE no suelen ser eficaces como tratamiento único. Se valoran gabapentinoides, otros fármacos para dolor neuropático y opciones tópicas según tolerancia, extensión y comorbilidad.",
    [
      "Es una opción sistémica para dolor neuropático; ajustar por función renal y tolerancia.",
      "La capsaicina puede ser útil; el parche de alta concentración requiere aplicación profesional.",
      "Puede ser útil en dolor localizado con alodinia y piel íntegra."
    ],
    "Topical analgesics for neuropathic pain: evidence-informed guide (2026)",
    "https://pubmed.ncbi.nlm.nih.gov/41017645/"
  ],
  [
    127,
    603,
    "Varón con esclerosis sistémica limitada, fenómeno de Raynaud, telangiectasias, anticentrómero positivo, disnea progresiva y NT-proBNP elevado, sin crepitantes. ¿Qué complicación debe sospecharse especialmente?",
    [
      "Enfermedad pulmonar intersticial",
      "Hipertensión arterial pulmonar",
      "Insuficiencia cardíaca izquierda como diagnóstico confirmado",
      "Tromboembolismo pulmonar agudo confirmado"
    ],
    "B",
    "La esclerosis sistémica aumenta el riesgo de hipertensión arterial pulmonar. Disnea y NT-proBNP elevado ameritan evaluación con ecocardiograma, pruebas funcionales y algoritmo apropiado; el cateterismo derecho confirma el diagnóstico y diferencia mecanismos. No excluir otras causas de hipertensión pulmonar.",
    [
      "Es un diferencial importante aun sin crepitantes, pero el fenotipo y biomarcador hacen prioritario valorar hipertensión pulmonar.",
      "El péptido natriurético no distingue por sí solo disfunción ventricular derecha de izquierda.",
      "No está confirmado y la evolución no es típica de un TEP agudo; considerar enfermedad tromboembólica según evaluación."
    ],
    "ESC/ERS · Guidelines for pulmonary hypertension (2022)",
    "https://academic.oup.com/eurheartj/article/43/38/3618/6673929"
  ],
  [
    127,
    604,
    "Varón de 55 años con obesidad, diabetes tipo 2, esteatosis ecográfica e hipertransaminasemia persistente sin otra causa evidente. ¿Estrategia de evaluación de fibrosis más apropiada?",
    [
      "Solo control metabólico porque no existe riesgo de cirrosis",
      "Biopsia obligatoria por hepatitis autoinmune",
      "Estratificar inicialmente con FIB-4 y realizar elastografía cuando esté indicada",
      "Sustituir metformina por pioglitazona de forma obligatoria"
    ],
    "C",
    "En MASLD, especialmente con diabetes tipo 2, debe evaluarse riesgo de fibrosis avanzada. La guía conjunta EASL/EASD/EASO propone un abordaje secuencial con FIB-4 y elastografía si corresponde. La biopsia se reserva para situaciones seleccionadas.",
    [
      "MASLD puede progresar a fibrosis, cirrosis y cáncer hepático.",
      "No hay datos que justifiquen biopsia rutinaria por autoinmunidad; una serología negativa no excluye todas las causas.",
      "El cambio farmacológico no sustituye la estratificación y no se indica universalmente."
    ],
    "EASL/EASD/EASO · MASLD guideline (2024)",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC11299976/"
  ],
  [
    128,
    607,
    "Adulto asintomático con tres glucemias plasmáticas en ayunas de 153, 118 y 136 mg/dL, medidas en distintos días con técnica válida. ¿Conducta diagnóstica?",
    [
      "Exigir PTOG de 75 g",
      "Confirmar diabetes mellitus",
      "Solicitar insulinemia o péptido C para establecer presencia de diabetes",
      "Exigir HbA1c adicional para confirmar"
    ],
    "B",
    "Dos determinaciones de glucemia plasmática en ayunas iguales o superiores a 126 mg/dL satisfacen el criterio confirmatorio de diabetes, pese a un valor intermedio inferior. Evaluar tipo, HbA1c para seguimiento y manejo individualizado.",
    [
      "No es obligatoria con dos resultados diagnósticos concordantes.",
      "Péptido C puede ayudar a clasificar casos seleccionados, no establece por sí solo el diagnóstico glucémico.",
      "HbA1c es útil para control y como criterio diagnóstico alternativo, pero no es requisito adicional aquí."
    ],
    "ADA · Standards of Care in Diabetes 2026, Diagnosis and Classification",
    "https://doi.org/10.2337/dc26-s002"
  ],
  [
    129,
    609,
    "Gestante de 33 semanas con rotura prematura pretérmino de membranas confirmada, sin infección, trabajo de parto establecido ni compromiso fetal. ¿Conducta inicial?",
    [
      "Manejo expectante vigilado, corticoides antenatales y antibióticos de latencia según protocolo",
      "Inducción inmediata sistemática con penicilina",
      "Inducción inmediata sistemática tras maduración",
      "Cesárea inmediata sistemática"
    ],
    "A",
    "Antes de 34 semanas, si no existen contraindicaciones, se favorece manejo expectante vigilado, corticoides antenatales y antibióticos de latencia. El esquema depende del protocolo; NICE recomienda eritromicina oral. Vigilar infección, desprendimiento y bienestar fetal; finalizar si aparecen indicaciones. Evitar tactos digitales innecesarios.",
    [
      "No hay indicación universal de inducción inmediata en una gestante estable a las 33 semanas.",
      "Los corticoides no obligan a inducir inmediatamente si el manejo expectante es seguro.",
      "La vía de nacimiento depende de indicaciones obstétricas, no de la rotura aislada."
    ],
    "NICE NG25 · Preterm labour and birth",
    "https://www.nice.org.uk/guidance/ng25/chapter/Recommendations"
  ],
  [
    130,
    613,
    "Varón de 23 años con WPW, fibrilación auricular preexcitada con QRS ancho irregular a 205 lpm y estabilidad hemodinámica. ¿Qué fármaco IV puede utilizarse bajo monitorización y según disponibilidad?",
    [
      "Verapamilo",
      "Digoxina",
      "Adenosina",
      "Procainamida"
    ],
    "D",
    "En FA preexcitada estable se recomienda procainamida o ibutilida IV; si existe inestabilidad, cardioversión eléctrica sincronizada. Los bloqueadores del nodo AV pueden favorecer conducción por vía accesoria y fibrilación ventricular.",
    [
      "Bloquea conducción nodal y está contraindicado en este contexto.",
      "Bloquea conducción nodal y puede acortar refractariedad de la vía accesoria.",
      "El bloqueo nodal puede acelerar conducción ventricular por la vía accesoria; no se usa en FA preexcitada irregular."
    ],
    "ACC/AHA/ACCP/HRS · Atrial Fibrillation Guideline (2023)",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC11104284/"
  ],
  [
    130,
    617,
    "¿Qué alimento transmite la infección por tenia del pescado, tradicionalmente denominada Diphyllobothrium latum?",
    [
      "Cerdo crudo",
      "Cordero crudo",
      "Pescado crudo o insuficientemente cocido infectado",
      "Aves crudas"
    ],
    "C",
    "Las tenias difilobótridas se adquieren al ingerir pescado crudo o poco cocinado que contiene larvas infectantes. La nomenclatura actual incluye Dibothriocephalus latus.",
    [
      "El cerdo se asocia a Taenia solium y otros parásitos, no a esta vía típica.",
      "No es el huésped intermediario alimentario típico de difilobótridos.",
      "Las aves no son la fuente alimentaria característica de esta infección."
    ],
    "CDC · About Diphyllobothrium",
    "https://www.cdc.gov/diphyllobothrium/about/"
  ],
  [
    131,
    622,
    "Mujer adulta capaz internada por sangrado vaginal solicita expresamente no brindar información a terceros. Su marido exige conocer el motivo de internación. Según ley argentina 26.529, ¿conducta?",
    [
      "Brindar datos generales sin autorización",
      "Entregar la historia clínica por ser cónyuge",
      "Respetar confidencialidad y no divulgar información sanitaria sin autorización ni excepción legal aplicable",
      "Pedir a servicio social que divulgue el informe"
    ],
    "C",
    "Los artículos 2 y 4 de la ley 26.529 protegen intimidad y confidencialidad; la comunicación de información sanitaria a terceros requiere autorización del paciente, salvo supuestos legales específicos. El matrimonio no anula la decisión de una paciente capaz.",
    [
      "Incluso datos generales de salud están protegidos.",
      "El vínculo familiar no otorga automáticamente acceso a una historia clínica frente a negativa de paciente capaz.",
      "Derivar la divulgación a otro servicio no elimina el deber de confidencialidad."
    ],
    "Argentina · Ley 26.529, texto actualizado",
    "https://www.argentina.gob.ar/normativa/nacional/ley-26529-160432/actualizacion"
  ]
];
const qs=window.LUTIPS_QUESTIONS,rs=window.LUTIPS_REVIEWS;
const keys=new Set(rs.map(r=>r.questionId||r.page+':'+r.n)),added=[];
for(const [page,n,stem,options,answer,why,reasons,source,url] of rows){
 const candidates=qs.filter(q=>q.page===page&&q.number===n);if(candidates.length!==1)continue;
 const q=candidates[0];if(keys.has(q.id)||keys.has(page+':'+n))continue;
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 rs.push({page,n,questionId:q.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-03',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote25',originalReview:{stem:q.stem,options:q.options.length?q.options:[q.original],why:'Transcripción histórica conservada; versión de estudio con criterios explícitos y corrección de ambigüedades cuando corresponde.'}});
 keys.add(q.id);added.push(q.id);
}
window.LUTIPS_BATCH25=added;
})();
