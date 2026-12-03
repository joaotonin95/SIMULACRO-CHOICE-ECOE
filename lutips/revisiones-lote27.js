// Lote 27: casos cotejados con fuentes clínicas consultadas el 03/12/2026.
(function(){'use strict';
const rows=[
  [
    138,
    656,
    "Paciente con cirrosis y ascitis tratado con espironolactona 200 mg/día, creatinina 0,88 mg/dL, sodio 131 mEq/L y potasio 6,1 mEq/L. ¿Conducta prioritaria?",
    [
      "Agregar furosemida sin reevaluar el potasio",
      "Aumentar espironolactona",
      "Suspender espironolactona, realizar ECG y reevaluar potasio y estado clínico urgentemente; tratar la hiperpotasemia según gravedad",
      "Reducir el sodio dietético a 1 g/día como única medida"
    ],
    "C",
    "La hiperpotasemia de 6,1 mmol/L exige evaluación urgente, ECG y comprobación de la muestra sin retrasar tratamiento si hay riesgo. Suspender temporalmente el fármaco que retiene potasio; valorar necesidad de calcio IV ante cambios ECG y medidas para redistribuir/eliminar potasio. No indicar automáticamente furosemida 120 mg/día; el esquema de ascitis se reajusta después de estabilizar.",
    [
      "El diurético de asa puede ayudar en casos seleccionados, pero no sustituye la evaluación urgente.",
      "Puede empeorar la hiperpotasemia.",
      "La restricción de sodio no corrige la hiperpotasemia aguda."
    ],
    "UK Kidney Association · Hyperkalaemia, actualización 2026",
    "https://guidelines.ukkidney.org/hyperkalaemia/"
  ],
  [
    138,
    657,
    "Niño de 2 años con asma o sibilancias recurrentes, con indicación clínica de corticoide inhalado en una formulación de aerosol presurizado adecuada para su edad. ¿Dispositivo preferido?",
    [
      "Inhalador de polvo seco con aerocámara",
      "Inhalador presurizado de dosis medida con aerocámara valvulada y máscara facial bien ajustada",
      "Inhalador presurizado solo con boquilla en niño que no logra sellarla",
      "Inhalador de polvo seco sin aerocámara"
    ],
    "B",
    "GINA 2026 prefiere aerosol presurizado con espaciador y máscara en menores de 3 años. Administrar una pulsación por vez con respiración corriente y técnica supervisada. Elegir principio activo y formulación autorizada/disponible; no todas las presentaciones de budesonida son compatibles con aerocámara.",
    [
      "Los dispositivos de polvo seco no se utilizan con aerocámara.",
      "La boquilla puede ser apropiada cuando el niño coopera y logra sello, no en este supuesto.",
      "Los niños pequeños no suelen generar flujo inspiratorio suficiente para usar correctamente polvo seco."
    ],
    "GINA 2026 · Global Strategy for Asthma Management and Prevention, children ≤5 years",
    "https://ginasthma.org/2026-gina-strategy-report/"
  ],
  [
    139,
    665,
    "Gestante a término con VIH en tratamiento antirretroviral adherente, carga viral <50 copias/mL sostenida y documentada dentro de las últimas cuatro semanas, trabajo de parto espontáneo y sin indicación obstétrica de cesárea. Según NIH, ¿conducta?",
    [
      "Parto vaginal con zidovudina IV intraparto obligatoria",
      "Parto vaginal, continuar tratamiento materno y administrar profilaxis antirretroviral neonatal según riesgo",
      "Cesárea obligatoria con zidovudina IV",
      "Cesárea obligatoria y profilaxis neonatal"
    ],
    "B",
    "Con supresión viral documentada y adherencia, el parto vaginal es apropiado y la zidovudina IV materna no se requiere rutinariamente. El recién nacido recibe antirretrovirales según estratificación del riesgo; en bajo riesgo según NIH puede corresponder zidovudina durante dos semanas. Aplicar protocolo perinatal local y seguimiento virológico.",
    [
      "La zidovudina IV no es obligatoria si se cumplen los criterios de bajo riesgo intraparto.",
      "No se indica cesárea exclusivamente para prevenir transmisión con esa carga viral.",
      "La profilaxis neonatal no implica necesidad de cesárea."
    ],
    "NIH · Intrapartum Care for People With HIV; Antiretroviral Management of Infants, 2026",
    "https://clinicalinfo.hiv.gov/en/guidelines/perinatal/intrapartum-care"
  ],
  [
    140,
    666,
    "Niña de 2 años que tras tracción del brazo deja de movilizarlo, lo mantiene en ligera flexión y pronación, sin edema, deformidad ni dolor óseo localizado. ¿Tratamiento inicial de probable subluxación de cabeza radial?",
    [
      "Reducción mediante hiperpronación o supinación-flexión por profesional capacitado",
      "Férula posterior como primera medida en todos los casos",
      "Observación sin reducción como única conducta",
      "Cirugía ortopédica inmediata"
    ],
    "A",
    "El mecanismo de tracción y la postura típica sugieren pronación dolorosa o codo de niñera. La reducción cerrada suele restaurar la movilidad; reevaluar después. Ante traumatismo atípico, deformidad, dolor óseo focal o fracaso de reducción, considerar radiografía y otra patología.",
    [
      "No se requiere inmovilización rutinaria tras reducción exitosa.",
      "No resuelve de forma inmediata la subluxación sintomática.",
      "La cirugía no es el tratamiento habitual de esta lesión."
    ],
    "Merck Manual Professional · How to reduce a radial head subluxation",
    "https://www.merckmanuals.com/en-ca/professional/injuries-poisoning/how-to-reduce-dislocations-and-subluxations/how-to-reduce-a-radial-head-subluxation-nursemaid-elbow"
  ],
  [
    140,
    667,
    "Gestante de 38 semanas con polihidramnios y 6 cm de dilatación. Tras rotura espontánea de membranas aparece bradicardia fetal sostenida de 80 lpm. ¿Qué emergencia debe sospecharse inmediatamente?",
    [
      "Período expulsivo normal",
      "Prolapso de cordón umbilical (procidencia)",
      "Presentación de cordón con membranas íntegras como diagnóstico definitivo",
      "Inserción velamentosa aislada"
    ],
    "B",
    "La bradicardia súbita después de la rotura de membranas obliga a descartar compresión o prolapso del cordón, especialmente si la presentación no está bien aplicada. Evaluar inmediatamente mediante tacto, aliviar la compresión y coordinar nacimiento urgente cuando se confirma.",
    [
      "La bradicardia sostenida no se considera una evolución fisiológica del parto.",
      "La presentación de cordón no equivale al prolapso con membranas rotas; debe investigarse este último.",
      "Puede asociarse a complicaciones como vasa previa, pero no es el diagnóstico prioritario en este contexto."
    ],
    "RCOG · Umbilical Cord Prolapse, Green-top Guideline No. 50",
    "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/umbilical-cord-prolapse-green-top-guideline-no-50"
  ],
  [
    140,
    669,
    "Según el artículo 23 de la Ley argentina 26.657, en una internación de salud mental no comprendida en el artículo 34 del Código Penal, ¿quién decide el alta, la externación o los permisos de salida?",
    [
      "Equipo de salud sin requerir autorización judicial, cumpliendo las comunicaciones previstas por la ley",
      "Equipo de salud solo con autorización judicial previa",
      "Exclusivamente el juez",
      "Únicamente el psiquiatra con autorización del juez"
    ],
    "A",
    "El artículo 23 atribuye estas decisiones al equipo de salud y exige informar al juez en los supuestos contemplados. En internación involuntaria se debe externar o transformar en voluntaria cuando cesa el riesgo cierto e inminente, conforme a la ley. Se precisa el enunciado original: la decisión inicial de internación involuntaria tiene requisitos y control judicial específicos.",
    [
      "La comunicación judicial no equivale a autorización previa de alta.",
      "La decisión clínica de alta corresponde al equipo, sin perjuicio de funciones judiciales legales.",
      "No se limita a un único profesional ni exige autorización judicial previa en el supuesto planteado."
    ],
    "Argentina · Ley Nacional de Salud Mental 26.657, art. 23",
    "https://www.argentina.gob.ar/normativa/nacional/ley-26657-175977/texto"
  ],
  [
    141,
    670,
    "Recién nacido pretérmino de bajo peso con intolerancia alimentaria, distensión abdominal, letargia y acidosis metabólica. ¿Qué complicación digestiva grave debe sospecharse?",
    [
      "Atrofia vellositaria",
      "Reflujo gastroesofágico no complicado",
      "Vólvulo intestinal como diagnóstico ya confirmado",
      "Enterocolitis necrotizante"
    ],
    "D",
    "La enterocolitis necrotizante afecta especialmente a prematuros. Los hallazgos digestivos y sistémicos descritos son compatibles; la neumatosis intestinal o gas portal apoyan el diagnóstico. Requiere valoración neonatal urgente, suspensión de alimentación y tratamiento según estadio.",
    [
      "No explica habitualmente este deterioro agudo neonatal.",
      "No explica acidosis y compromiso sistémico.",
      "Es diagnóstico diferencial urgente, especialmente ante vómitos biliosos, pero no se confirma con los datos aportados."
    ],
    "Merck Manual Professional · Enterocolitis necrosante",
    "https://www.merckmanuals.com/es-us/professional/pediatr%C3%ADa/trastornos-gastrointestinales-en-reci%C3%A9n-nacidos-y-lactantes/enterocolitis-necrosante"
  ],
  [
    141,
    672,
    "Mujer embarazada fallece por un linfoma previo cuya evolución se agravó por los efectos fisiológicos del embarazo. ¿Clasificación etiológica de muerte materna?",
    [
      "Muerte materna indirecta",
      "Muerte materna no reducible",
      "Muerte materna directa",
      "Muerte materna precoz"
    ],
    "A",
    "OMS clasifica como indirectas las muertes por enfermedades preexistentes o desarrolladas durante el embarazo, no debidas a causas obstétricas directas, pero agravadas por la gestación. Es necesario establecer el vínculo causal con el embarazo.",
    [
      "La reducibilidad es una dimensión distinta de la clasificación etiológica directa/indirecta.",
      "Las muertes directas resultan de complicaciones obstétricas o su manejo.",
      "La clasificación temporal no responde a la etiología solicitada."
    ],
    "OMS · Maternal deaths, definiciones ICD",
    "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/4622"
  ],
  [
    141,
    673,
    "Mujer posmenopáusica de 52 años con sangrado uterino y biopsia endometrial que confirma hiperplasia atípica/neoplasia intraepitelial endometrial, candidata a cirugía. ¿Tratamiento definitivo?",
    [
      "Anexectomía bilateral aislada",
      "Histerectomía total, con evaluación de carcinoma concomitante y manejo anexial según contexto",
      "Medroxiprogesterona como tratamiento definitivo obligatorio",
      "Solo vigilancia histeroscópica sin tratamiento"
    ],
    "B",
    "La histerectomía total es el tratamiento definitivo de EIN/hiperplasia atípica. Debe evaluarse la posibilidad de carcinoma endometrial concomitante. Los progestágenos y la vigilancia estrecha se reservan para pacientes que no pueden o no desean operarse, tras evaluación apropiada.",
    [
      "No elimina la lesión endometrial.",
      "Es alternativa conservadora en casos seleccionados, no la opción definitiva en esta candidata a cirugía.",
      "La vigilancia sin tratamiento no es adecuada por riesgo de progresión y carcinoma coexistente."
    ],
    "ACOG · Clinical Consensus No. 5, EIN or atypical endometrial hyperplasia (2023)",
    "https://pubmed.ncbi.nlm.nih.gov/37590985/"
  ],
  [
    141,
    674,
    "Adulto de menos de 150 kg, no gestante, con uretritis purulenta objetivada y sospecha de gonorrea, sin exclusión de Chlamydia trachomatis. Si corresponde tratamiento empírico inmediato según CDC, ¿qué esquema?",
    [
      "Ceftriaxona 500 mg IM dosis única más doxiciclina 100 mg VO cada 12 h durante 7 días",
      "Ciprofloxacina empírica 500 mg cada 12 h durante 7 días",
      "Ciprofloxacina empírica más azitromicina",
      "Ceftriaxona 250 mg IM más azitromicina 1 g como esquema rutinario actual"
    ],
    "A",
    "CDC recomienda ceftriaxona 500 mg IM para gonorrea no complicada en personas <150 kg (1 g si ≥150 kg), con doxiciclina durante siete días si no se excluyó clamidia. Tomar muestras para NAAT, evaluar otras ITS y contactos. Ajustar a guías locales: la OMS y otras jurisdicciones pueden utilizar dosis distintas de ceftriaxona.",
    [
      "La resistencia gonocócica impide usar fluoroquinolonas empíricamente de rutina.",
      "Agregar azitromicina no soluciona el problema de resistencia ni constituye el esquema recomendado.",
      "Es un esquema histórico; CDC aumentó la dosis de ceftriaxona y dejó de recomendar azitromicina sistemática."
    ],
    "CDC · STI Treatment Guidelines, Gonococcal infections in adolescents and adults",
    "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm"
  ],
  [
    141,
    675,
    "Personal de salud comenta en un ascensor accesible a terceros el diagnóstico y tratamiento identificables de una paciente internada. ¿Qué derecho protegido por la Ley argentina 26.529 se vulnera específicamente?",
    [
      "Autonomía como decisión sobre tratamiento",
      "Confidencialidad de información sanitaria",
      "Derecho a asistencia como acceso a servicios",
      "Trato digno como única categoría aplicable"
    ],
    "B",
    "La ley 26.529, artículo 2, protege intimidad y confidencialidad de datos sanitarios. Compartir datos identificables en un lugar público sin necesidad asistencial o autorización vulnera ese deber; el acceso del personal debe limitarse a fines legítimos.",
    [
      "La autonomía concierne principalmente a decisiones informadas del paciente; la infracción específica es divulgación indebida.",
      "No se describe una negativa de asistencia.",
      "El respeto puede verse afectado, pero la divulgación de datos identifica específicamente la confidencialidad."
    ],
    "Argentina · Ley 26.529, texto actualizado, art. 2",
    "https://www.argentina.gob.ar/normativa/nacional/ley-26529-160432/actualizacion"
  ],
  [
    142,
    677,
    "Niño de 3 años previamente sano con otitis media aguda unilateral confirmada por membrana timpánica abombada y derrame, otalgia leve de 24 h y temperatura 38 °C. Si se decide iniciar antibiótico, sin alergias, amoxicilina en los últimos 30 días ni conjuntivitis purulenta, ¿primera elección?",
    [
      "Derivación obligatoria a otorrinolaringología",
      "Cefalexina",
      "Ceftriaxona IM sistemática",
      "Amoxicilina oral según dosis y duración de la guía local"
    ],
    "D",
    "La amoxicilina es primera elección habitual cuando se indica antibiótico en OMA no complicada. En mayores de dos años con síntomas leves también puede acordarse observación 48–72 horas si hay seguimiento fiable y analgesia. Se precisa la indicación para evitar que la pregunta obligue a tratar inmediatamente a todos.",
    [
      "Se reserva para complicaciones, recurrencias o situaciones específicas.",
      "No es la elección empírica preferente para los patógenos habituales.",
      "Se reserva para situaciones seleccionadas como imposibilidad de vía oral o fracaso terapéutico."
    ],
    "CDC · Outpatient Clinical Care for Pediatric Populations, AOM",
    "https://www.cdc.gov/antibiotic-use/hcp/clinical-care/pediatric-outpatient.html"
  ],
  [
    142,
    680,
    "Niña inmunocompetente de 6 años, afebril y en buen estado general, con eritema malar y exantema reticulado recurrente con exposición solar, compatible con eritema infeccioso por parvovirus B19. ¿Cuándo puede reintegrarse a la escuela?",
    [
      "Cinco días después del inicio del exantema",
      "Siete días después del inicio del exantema",
      "Solo cuando desaparece todo el exantema",
      "Puede regresar el mismo día si se encuentra bien y no hay otra restricción sanitaria"
    ],
    "D",
    "La mayor contagiosidad del eritema infeccioso ocurre antes del exantema. Una vez que aparece, el niño inmunocompetente generalmente puede volver a la escuela si se encuentra bien. Personas inmunodeprimidas o con crisis aplásica pueden seguir siendo contagiosas; orientar a contactos gestantes o vulnerables.",
    [
      "No existe ese período de exclusión rutinario para el cuadro típico.",
      "No es necesario esperar siete días.",
      "El exantema puede persistir o reaparecer sin representar contagiosidad habitual."
    ],
    "CDC · Preventing Parvovirus B19",
    "https://www.cdc.gov/parvovirus-b19/prevention-treatment/"
  ],
  [
    143,
    682,
    "Paciente de 24 años con uso de AINE y episodio de deshidratación, luego oliguria, edema, creatinina 3,4 mg/dL y sedimento con abundantes células/cilindros epiteliales tubulares y cilindros granulosos pigmentados. ¿Diagnóstico más probable?",
    [
      "Glomerulonefritis aguda",
      "Nefropatía membranosa",
      "Lesión tubular aguda (necrosis tubular aguda)",
      "Nefritis tubulointersticial aguda"
    ],
    "C",
    "El sedimento con células tubulares y cilindros granulosos pigmentados favorece lesión tubular aguda, compatible con hipoperfusión previa y exposición a AINE. FENa de 1,6% por sí sola no confirma etiología. Investigar también obstrucción, fármacos y otras causas de lesión renal aguda.",
    [
      "Se esperaría hematuria glomerular, hematíes dismórficos o cilindros hemáticos.",
      "Suele manifestarse con proteinuria, frecuentemente nefrótica, no el sedimento tubular típico.",
      "Los AINE también pueden causar nefritis intersticial, pero el sedimento aquí favorece lesión tubular; no se excluye sin evaluación."
    ],
    "Merck Manual Professional · Acute Kidney Injury, urinary sediment",
    "https://www.merckmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki"
  ],
  [
    143,
    683,
    "Niño de 2 años con fiebre y convulsión tónico-clónica generalizada que continúa durante 5 minutos, sin acceso IV inmediato. Tras medidas iniciales de seguridad y vía aérea, ¿qué tratamiento de rescate es apropiado entre las opciones?",
    [
      "Diazepam rectal según peso y protocolo",
      "Diazepam intramuscular como primera opción",
      "Lorazepam intramuscular como primera opción rutinaria",
      "Fenitoína IV como primera intervención anticonvulsiva"
    ],
    "A",
    "Una convulsión de cinco minutos o más requiere tratamiento de urgencia con benzodiacepina. Sin acceso IV, NICE contempla midazolam bucal o diazepam rectal. Si existe acceso IV y capacidad de reanimación puede usarse lorazepam IV. Valorar glucemia, causas de fiebre, ventilación y respuesta; una convulsión febril breve ya resuelta no requiere rescate.",
    [
      "La absorción IM del diazepam no es fiable para este uso.",
      "No es la vía de primera elección indicada por NICE en este supuesto.",
      "Es una opción de segunda línea en estatus persistente tras benzodiacepinas adecuadas, no la primera medida."
    ],
    "NICE NG217 · Treating status epilepticus and prolonged seizures",
    "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
  ],
  [
    143,
    685,
    "Una mujer fallece por eclampsia relacionada con el embarazo. Según la clasificación etiológica de mortalidad materna, ¿cómo se categoriza?",
    [
      "Muerte materna directa",
      "Muerte materna indirecta",
      "Muerte precoz como clasificación etiológica",
      "Muerte no reducible como clasificación etiológica"
    ],
    "A",
    "La eclampsia es una complicación obstétrica hipertensiva del embarazo y se clasifica como causa directa. La clasificación directa/indirecta se basa en la relación causal obstétrica, no en la oportunidad de prevención.",
    [
      "Corresponde a enfermedades no obstétricas agravadas por el embarazo.",
      "Es una categoría temporal y no responde a la etiología.",
      "La reducibilidad requiere evaluación separada; no sustituye clasificación etiológica."
    ],
    "OMS · Maternal deaths, definiciones ICD",
    "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/4622"
  ],
  [
    144,
    686,
    "¿Qué marcador sérico se utiliza habitualmente como apoyo para seguimiento de adenocarcinoma pancreático, sin servir como prueba diagnóstica o de tamizaje aislada?",
    [
      "Alfafetoproteína",
      "CA 125",
      "CA 15-3",
      "CA 19-9"
    ],
    "D",
    "CA 19-9 puede elevarse en adenocarcinoma pancreático y ayudar al seguimiento, junto con clínica e imágenes. También aumenta en enfermedades benignas, particularmente colestasis, y algunos pacientes no lo producen. No se recomienda como tamizaje poblacional aislado.",
    [
      "Se relaciona principalmente con hepatocarcinoma y ciertos tumores germinales.",
      "Se emplea sobre todo en determinados contextos de cáncer de ovario.",
      "Puede utilizarse en seguimiento de cáncer de mama en situaciones específicas, no es el marcador pancreático habitual."
    ],
    "NCI · Pancreatic Cancer Treatment PDQ",
    "https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq"
  ],
  [
    144,
    687,
    "¿En qué situación es especialmente apropiada una biopsia pulmonar transtorácica guiada por imagen, si el resultado determinará el tratamiento y no existe un ganglio u otra lesión más útil para estadificar?",
    [
      "Lesión pulmonar periférica accesible, próxima a pared torácica",
      "Lesión central sin acceso percutáneo seguro",
      "Lesión central visible y accesible por broncoscopia como primera elección percutánea obligatoria",
      "Cualquier lesión intraparenquimatosa central independientemente del riesgo"
    ],
    "A",
    "NICE recomienda biopsia guiada por imagen para lesiones periféricas cuando pueda orientar el tratamiento. La técnica se elige según accesibilidad, rendimiento, riesgo y necesidad de tejido. Si la estadificación ganglionar modifica el tratamiento, puede preferirse biopsiar ganglios u otras lesiones.",
    [
      "La seguridad de la trayectoria es esencial; valorar alternativas endoscópicas o multidisciplinarias.",
      "Una lesión central accesible al árbol bronquial puede estudiarse por broncoscopia.",
      "No existe indicación universal; se debe individualizar la vía y el riesgo."
    ],
    "NICE NG122 · Lung cancer: diagnosis and staging",
    "https://www.nice.org.uk/guidance/ng122/chapter/diagnosis-and-staging"
  ],
  [
    144,
    688,
    "Varón con diabetes tipo 2 diagnosticada hace dos años y creatinina sérica normal. ¿Qué determinación urinaria es preferida para detectar albuminuria precoz y evaluar riesgo renal?",
    [
      "Cociente albúmina/creatinina en muestra aislada de orina",
      "Cociente proteína total/creatinina como sustituto universal",
      "Tira reactiva convencional de proteínas como única prueba",
      "Creatinina urinaria aislada"
    ],
    "A",
    "ADA 2026 recomienda UACR y filtrado glomerular estimado al menos anualmente en toda persona con diabetes tipo 2. Una creatinina normal no descarta enfermedad renal. Confirmar albuminuria persistente con determinaciones repetidas, considerando factores transitorios.",
    [
      "La cuantificación de albúmina es preferida para detectar niveles moderadamente elevados.",
      "La tira convencional puede no detectar albuminuria moderada; requiere confirmación cuantitativa.",
      "No cuantifica pérdida de albúmina ni estima por sí sola el filtrado."
    ],
    "ADA · Standards of Care in Diabetes 2026, sección 11",
    "https://doi.org/10.2337/dc26-s011"
  ],
  [
    144,
    690,
    "Mujer asintomática de 55 años, vacunada con BCG en infancia, contacto estrecho prolongado con tuberculosis pulmonar bacilífera. ¿Conducta de evaluación inicial?",
    [
      "Prueba tuberculínica, radiografía de tórax y revacunación BCG obligatoria",
      "Prueba tuberculínica y baciloscopia como único estudio",
      "Evaluación clínica, prueba de infección TB (IGRA preferente si disponible en vacunada BCG, o tuberculina) y radiografía de tórax según protocolo de contactos",
      "Radiografía y baciloscopia como único método para detectar infección latente"
    ],
    "C",
    "Los contactos estrechos requieren evaluación de infección y exclusión de enfermedad activa. IGRA no se altera por BCG; si el resultado inicial es negativo antes de la ventana diagnóstica, repetir 8–10 semanas desde la última exposición. Solicitar esputo si síntomas, imagen sugestiva u otra indicación y evaluar tratamiento preventivo según programa local.",
    [
      "La revacunación BCG no es la intervención indicada para este contacto adulto.",
      "Omite la evaluación radiológica cuando se requiere excluir enfermedad activa.",
      "La radiografía y el esputo no sustituyen la prueba de infección tuberculosa en contactos asintomáticos."
    ],
    "CDC · Clinical testing guidance for tuberculosis: IGRA",
    "https://www.cdc.gov/tb/hcp/testing-diagnosis/interferon-gamma-release-assay.html"
  ]
];
const qs=window.LUTIPS_QUESTIONS,rs=window.LUTIPS_REVIEWS;
const keys=new Set(rs.map(r=>r.questionId||r.page+':'+r.n)),added=[];
for(const [page,n,stem,options,answer,why,reasons,source,url] of rows){
 const candidates=qs.filter(q=>q.page===page&&q.number===n);
 if(candidates.length!==1)continue;
 const q=candidates[0];if(keys.has(q.id)||keys.has(page+':'+n))continue;
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 rs.push({page,n,questionId:q.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-03',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote27',originalReview:{stem:q.stem,options:q.options.length?q.options:[q.original],why:'Transcripción histórica conservada; versión de estudio con criterios explícitos y corrección de ambigüedades cuando corresponde.'}});
 keys.add(q.id);added.push(q.id);
}
window.LUTIPS_BATCH27=added;
})();
