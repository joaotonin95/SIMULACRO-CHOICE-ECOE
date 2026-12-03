// Lote 28: revisión científica con fuentes consultadas 03/12/2026.
(function(){'use strict';
const S={"ada":["ADA Standards of Care 2026, diagnóstico","https://doi.org/10.2337/dc26-s002"],"giardia":["CDC, Clinical testing and diagnosis for Giardia","https://www.cdc.gov/giardia/hcp/diagnosis-testing/"],"torsion":["EAU 2026, Acute scrotum","https://uroweb.org/guidelines/paediatric-urology/chapter/acute-scrotum"],"lepto":["CDC Yellow Book 2026, leptospirosis","https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/leptospirosis.html"],"tadalafil":["DailyMed, tadalafil, contraindicaciones","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ad288e9d-020a-43a0-9c07-320c5c3bbc1e"],"uc":["ASCRS 2026, manejo quirúrgico de colitis ulcerosa","https://doi.org/10.1097/DCR.0000000000004290"],"dev":["CDC, hitos a los 9 meses","https://www.cdc.gov/act-early/milestones/9-months.html"],"bot":["CDC 2026, infant botulism","https://www.cdc.gov/botulism/hcp/clinical-overview/infant-botulism.html"],"epi":["Merck Professional, epiglottitis","https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/epiglottitis"],"law":["Argentina, Ley 26.130 actualizada","https://www.argentina.gob.ar/normativa/nacional/---119260/actualizacion"],"ec":["OMS, anticoncepción de urgencia","https://www.who.int/news-room/fact-sheets/detail/emergency-contraception/"],"teen":["Ministerio de Salud argentino, métodos anticonceptivos","https://www.argentina.gob.ar/salud/glosario/metodos-anticonceptivos"],"diarr":["IDSA, infectious diarrhea","https://www.idsociety.org/practice-guideline/infectious-diarrhea/"],"tonsil":["Merck Professional, drenaje de absceso periamigdalino","https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/how-to-do-throat-procedures/how-to-drain-a-peritonsillar-abscess"],"mes":["WSES 2022, acute mesenteric ischemia","https://doi.org/10.1186/s13017-022-00443-x"],"abs":["ASCRS 2022, absceso anorrectal","https://www.guidelinecentral.com/guideline/1971902/"],"hem":["ASCRS 2024, hemorrhoids","https://doi.org/10.1097/dcr.0000000000003276"],"av":["Merck Professional, atrioventricular block","https://www.merckmanuals.com/en-ca/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block"],"dengue":["CDC, clinical features of dengue","https://www.cdc.gov/dengue/hcp/clinical-signs/"],"men":["CDC Yellow Book, meningococcal disease","https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/meningococcal-disease.html"],"cin":["ASCCP risk-based management guidelines","https://pmc.ncbi.nlm.nih.gov/articles/PMC7147428/"],"abrupt":["Merck Professional, placental abruption","https://www.merckmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/placental-abruption-abruptio-placentae"],"jaundice":["Merck Professional, jaundice","https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/jaundice?ruleredirectid=747"],"dvt":["NICE NG158, VTE","https://www.nice.org.uk/guidance/NG158/chapter/recommendations"],"ach":["ACG, achalasia guideline","https://gi.org/guideline/diagnosis-and-management-of-achalasia"],"tri":["CDC, trichinellosis","https://www.cdc.gov/trichinellosis/hcp/clinical-overview/index.html"],"asb":["IDSA, asymptomatic bacteriuria","https://www.idsociety.org/practice-guideline/asymptomatic-bacteriuria/"],"cdiff":["IDSA/SHEA 2021, C. difficile","https://www.idsociety.org/practice-guideline/clostridioides-difficile-2021-focused-update/"],"hbv":["CDC, HBV exposures and postvaccination serology","https://www.cdc.gov/hepatitis-b/hcp/infection-control/index.html"],"strep":["CDC, clinical guidance for group A strep pharyngitis","https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"],"lichen":["Merck Professional, lichen planus","https://www.merckmanuals.com/professional/dermatologic-disorders/psoriasis-and-other-papulosquamous-disorders/lichen-planus?autoredirectid=36093"],"sodium":["Merck Professional, hypernatremia","https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypernatremia"],"vax":["Ministerio de Salud argentino, calendario nacional 2026","https://www.argentina.gob.ar/salud/vacunas?linkId=412091514"]};
const rows=[
  [
    146,
    701,
    "Mujer de 46 años, IMC 30 y antecedente de macrosomía fetal, glucemia plasmática en ayunas de 115 mg/dL. ¿Qué prueba permite específicamente detectar intolerancia a la glucosa poscarga?",
    [
      "Diagnosticar diabetes directamente",
      "PTOG de 75 g con glucemia a las 2 horas",
      "Repetir solo glucemia en ayunas",
      "Perfil lipídico y hormonas tiroideas"
    ],
    "B",
    "La glucemia en ayunas de 115 mg/dL indica glucemia alterada según ADA. La PTOG detecta intolerancia poscarga (140–199 mg/dL a las 2 horas) y puede revelar diabetes no identificada por ayuno. El enunciado se precisa porque repetir glucemia o medir HbA1c también pueden ser estrategias válidas de evaluación.",
    [
      "115 mg/dL en ayunas no cumple criterio de diabetes.",
      "Puede reevaluar glucemia basal, pero no identifica directamente intolerancia poscarga.",
      "Evalúan otras condiciones, no la respuesta glucémica a sobrecarga."
    ],
    "ada"
  ],
  [
    146,
    702,
    "Niño de 2 años con diarrea intermitente crónica, dolor cólico y mal progreso ponderal; exposición a agua no segura y sospecha de giardiasis. ¿Estudio dirigido?",
    [
      "Test del sudor",
      "Coprocultivo bacteriano habitual",
      "Detección de Giardia en heces por antígeno, método molecular o parasitológico seriado",
      "Leucocitos fecales aislados"
    ],
    "C",
    "Giardia puede producir diarrea prolongada y malabsorción. CDC recomienda recolectar tres muestras en diferentes días para mejorar rendimiento. Evaluar otras causas de falla de crecimiento si persisten síntomas.",
    [
      "Investiga fibrosis quística, no Giardia directamente.",
      "Detecta bacterias según técnica, no el protozoo mediante cultivo habitual.",
      "No identifica el agente parasitario."
    ],
    "giardia"
  ],
  [
    146,
    703,
    "Niño de casi 6 años sin carnet de vacunas ni constancia recuperable, sin cicatriz BCG. ¿Conducta general segura según calendario argentino vigente?",
    [
      "Usar Sabin oral como esquema de rescate rutinario",
      "Considerarlo completamente vacunado por relato sin documentación",
      "Buscar registro electrónico y completar esquema por edad con vacunas vigentes, incluida IPV; valorar BCG según indicación etaria y constancias",
      "Reiniciar automáticamente todas las vacunas de recién nacido aunque estén documentadas"
    ],
    "C",
    "Verificar registros nominales y aplicar esquema de recuperación según edad y dosis documentadas. La ausencia de cicatriz no demuestra falta de BCG. La vacuna antipoliomielítica inactivada reemplazó el esquema de Sabin de las alternativas históricas. No reiniciar series con dosis válidas documentadas.",
    [
      "No corresponde a la estrategia IPV vigente.",
      "Debe verificarse el estado y recuperar dosis faltantes.",
      "No se reinician automáticamente series válidas."
    ],
    "vax"
  ],
  [
    146,
    704,
    "Varón de 18 años con dolor escrotal súbito de 3 horas, edema, reflejo cremastérico ausente y alta sospecha de torsión testicular. ¿Conducta?",
    [
      "Exploración quirúrgica urgente sin retraso por estudios",
      "Esperar resultados de laboratorio y ecografía aunque demoren cirugía",
      "Reposo, hielo y control en 12 horas",
      "Realizar imágenes antes de solicitar valoración urológica aunque demore"
    ],
    "A",
    "La torsión testicular es una urgencia dependiente del tiempo; requiere exploración y destorsión/fijación según hallazgos. Doppler puede ayudar ante duda si no retrasa la cirugía. La destorsión manual por personal capacitado no reemplaza exploración.",
    [
      "No se debe demorar la intervención ante alta sospecha.",
      "Arriesga pérdida de viabilidad testicular.",
      "La consulta urológica urgente no debe esperar un estudio que retrase el tratamiento."
    ],
    "torsion"
  ],
  [
    147,
    706,
    "¿Qué mecanismo explica habitualmente los brotes de leptospirosis asociados a inundaciones?",
    [
      "Contacto exclusivamente con sangre animal",
      "Ingestión de alimentos contaminados con heces como vía típica",
      "Contacto de piel lesionada o mucosas con agua o suelo contaminados por orina de animales infectados",
      "Transmisión interpersonal habitual"
    ],
    "C",
    "Leptospira se elimina por orina de animales infectados; el contacto con agua o suelo contaminado durante inundaciones facilita exposición humana.",
    [
      "Otros fluidos pueden transmitir, pero no explican la vía ambiental típica.",
      "La contaminación urinaria es la vía destacada, no fecal.",
      "Es excepcional, no la principal explicación de brotes."
    ],
    "lepto"
  ],
  [
    147,
    708,
    "Varón con disfunción eréctil y diabetes. Antes de indicar tadalafil, ¿qué medicamento representa una contraindicación absoluta por hipotensión potencialmente grave?",
    [
      "Nitratos orgánicos",
      "Ácido acetilsalicílico",
      "Atenolol",
      "Finasterida"
    ],
    "A",
    "Los inhibidores PDE5 potencian el efecto hipotensor de nitratos mediante la vía GMPc; la combinación está contraindicada. Evaluar también riesgo cardiovascular, otros hipotensores y contraindicaciones.",
    [
      "No tiene esta contraindicación farmacodinámica específica.",
      "Puede contribuir a hipotensión, pero no es una contraindicación absoluta equivalente a nitratos.",
      "No tiene la interacción grave característica de los nitratos."
    ],
    "tadalafil"
  ],
  [
    147,
    709,
    "Paciente con colitis ulcerosa aguda grave bajo corticoides IV, deterioro, fiebre, taquicardia, dilatación colónica de 8 cm y signos peritoneales compatibles con megacolon tóxico. ¿Conducta?",
    [
      "Infliximab como única medida pese a deterioro y peritonismo",
      "Colectomía abdominal urgente con ileostomía, según equipo quirúrgico",
      "Azatioprina para resolver el cuadro agudo",
      "Ciclosporina IV pese a indicación quirúrgica",
      "Salazopirina oral en dosis altas"
    ],
    "B",
    "Megacolon tóxico con deterioro y peritonismo requiere valoración quirúrgica inmediata. La guía ASCRS 2026 indica colectomía abdominal de urgencia con ileostomía en estas complicaciones; la reconstrucción se planifica posteriormente.",
    [
      "La terapia de rescate no debe demorar cirugía indicada.",
      "Tiene inicio de acción tardío, no resuelve una emergencia.",
      "No debe retrasar el control quirúrgico cuando existe megacolon tóxico complicado.",
      "No es suficiente ni apropiada como única medida ante este cuadro."
    ],
    "uc"
  ],
  [
    148,
    710,
    "Lactante que se sienta sin apoyo, balbucea sílabas repetidas y reacciona con temor a extraños. ¿A qué edad de control son característicos estos hitos en conjunto?",
    [
      "3–4 meses",
      "5–6 meses",
      "7 meses como edad límite obligatoria",
      "9 meses aproximadamente"
    ],
    "D",
    "CDC incluye sentarse sin apoyo, múltiples sonidos como mamamama y reacción ante extraños entre los hitos de nueve meses. Son referencias poblacionales, no límites diagnósticos absolutos; los hitos pueden aparecer antes.",
    [
      "La sedestación autónoma y ansiedad ante extraños no son hitos esperables de forma conjunta a esta edad.",
      "Algunos componentes comienzan, pero el conjunto corresponde mejor al control de nueve meses.",
      "No existe un límite obligatorio de siete meses para estos hitos."
    ],
    "dev"
  ],
  [
    148,
    711,
    "Lactante de 11 meses con constipación, hipotonía, debilidad generalizada, succión deficiente y llanto débil. ¿Diagnóstico urgente a sospechar?",
    [
      "Síndrome urémico hemolítico",
      "Salmonelosis",
      "Botulismo infantil",
      "Sepsis como diagnóstico confirmado",
      "Meningitis meningocócica confirmada"
    ],
    "C",
    "La toxina botulínica bloquea liberación de acetilcolina y causa parálisis flácida descendente. La constipación y disfunción bulbar son orientadoras. El consumo de miel es un antecedente de riesgo, pero el intervalo de una noche no prueba causalidad. Evaluar ventilación y coordinar tratamiento específico urgente.",
    [
      "Se caracteriza por anemia hemolítica microangiopática, trombocitopenia y lesión renal.",
      "Predomina síndrome gastrointestinal, no parálisis flácida descendente.",
      "Debe considerarse en el diferencial, pero no está demostrada y el patrón neuromuscular es orientador de botulismo.",
      "No se aportan hallazgos que la confirmen; descartar otras emergencias según clínica."
    ],
    "bot"
  ],
  [
    148,
    712,
    "Niño no inmunizado de 4 años con fiebre alta súbita, estridor inspiratorio, sialorrea, rechazo de líquidos y aspecto tóxico. ¿Diagnóstico más probable?",
    [
      "Neumonía",
      "Resfriado común",
      "Epiglotitis aguda",
      "Sinusitis"
    ],
    "C",
    "La epiglotitis puede producir obstrucción crítica de vía aérea. Priorizar equipo experto, evitar agitación y no explorar la faringe de forma forzada en un niño con estridor.",
    [
      "Predominan signos de vía aérea inferior; no explica bien sialorrea y estridor.",
      "No suele causar toxicidad, disfagia intensa y estridor grave.",
      "No explica la obstrucción supraglótica aguda."
    ],
    "epi"
  ],
  [
    148,
    713,
    "Según la Ley argentina 26.130 actualizada, ¿qué afirmación sobre anticoncepción quirúrgica es correcta en una persona adulta que solicita el procedimiento?",
    [
      "Reconoce acceso a ligadura tubaria o vasectomía mediante consentimiento informado conforme a la ley",
      "Exige autorización de pareja",
      "Exige haber tenido hijos",
      "Exige autorización judicial rutinaria para toda persona adulta"
    ],
    "A",
    "La ley garantiza el acceso a métodos quirúrgicos con información y consentimiento de la persona, en el marco de los requisitos legales. No exige consentimiento conyugal ni paridad previa. Se reconstruyen distractores porque el original solo contiene una alternativa.",
    [
      "No se requiere autorización de la pareja.",
      "No existe requisito general de haber tenido hijos.",
      "No se exige autorización judicial rutinaria en el supuesto planteado."
    ],
    "law"
  ],
  [
    148,
    714,
    "Respecto de anticoncepción de emergencia con levonorgestrel, ¿qué afirmación es correcta?",
    [
      "No puede usarse antes de los 18 años",
      "Debe administrarse lo antes posible, hasta 120 horas según OMS, con menor eficacia al retrasar su uso",
      "Debe esperarse al menos 48 horas",
      "Es un método que interrumpe un embarazo implantado"
    ],
    "B",
    "Levonorgestrel de emergencia previene o retrasa la ovulación; no interrumpe un embarazo establecido. OMS permite su uso hasta 120 horas, cuanto antes mejor. El DIU de cobre y ulipristal son otras opciones según disponibilidad y elegibilidad.",
    [
      "No hay límite etario médico por ser adolescente.",
      "Esperar reduce la oportunidad de prevenir el embarazo.",
      "No es abortivo."
    ],
    "ec"
  ],
  [
    149,
    716,
    "Adolescente de 16 años en Argentina solicita anticoncepción, sin contraindicaciones conocidas. ¿Conducta?",
    [
      "Exigir acompañamiento adulto para brindar asesoramiento",
      "Excluir DIU por nuliparidad",
      "Informar opciones disponibles, decisión autónoma, preservativos y ofrecer pruebas de ITS según riesgo",
      "Exigir PAP previo para acceder a anticonceptivos"
    ],
    "C",
    "Desde los 16 años el Código Civil y Comercial reconoce autonomía para decisiones sobre el propio cuerpo. Brindar atención confidencial, informar métodos según elegibilidad y promover doble protección y prevención de ITS.",
    [
      "No es requisito para atención de salud sexual a esta edad.",
      "La nuliparidad no contraindica por sí sola el DIU.",
      "El PAP no es requisito previo para indicar anticoncepción hormonal."
    ],
    "teen"
  ],
  [
    149,
    718,
    "Adulto de 25 años con diarrea sanguinolenta, fiebre y dolor abdominal de 15 días, estable, sin signos peritoneales. ¿Qué estudio inicial permite investigar etiología infecciosa antes de atribuir el cuadro a enfermedad inflamatoria intestinal?",
    [
      "Estudios microbiológicos de heces dirigidos a patógenos invasores, incluida toxina Shiga/NAAT según disponibilidad",
      "TC de abdomen como único estudio etiológico",
      "Laparotomía exploradora",
      "Colonoscopia inmediata como sustituto de evaluación infecciosa"
    ],
    "A",
    "La diarrea con sangre y dolor importante requiere investigación microbiológica, incluidos Salmonella, Shigella, Campylobacter, Yersinia y STEC según contexto. Considerar internación y evaluación de anemia/deshidratación; si no se identifica infección o persiste sospecha de EII, ampliar estudio.",
    [
      "Puede ser útil ante complicaciones, no identifica adecuadamente todos los patógenos.",
      "Sin peritonitis u otra indicación quirúrgica no es la prueba inicial.",
      "Puede ser necesaria posteriormente, pero no sustituye la evaluación infecciosa."
    ],
    "diarr"
  ],
  [
    150,
    719,
    "Varón de 17 años con odinofagia, fiebre, abombamiento periamigdalino unilateral y desviación contralateral de úvula. Está estable, sin compromiso de vía aérea, con absceso periamigdalino accesible. ¿Procedimiento inicial apropiado por personal entrenado?",
    [
      "Biopsia amigdalina rutinaria",
      "Cultivo superficial como única intervención",
      "TC de cuello obligatoria antes de cualquier drenaje",
      "Aspiración con aguja o incisión y drenaje, junto a tratamiento antimicrobiano indicado"
    ],
    "D",
    "La asimetría periamigdalina y desviación de úvula sugieren absceso. El drenaje permite control del foco y puede confirmar pus; evaluar vía aérea, analgesia y antibióticos. La imagen se reserva para duda diagnóstica o sospecha de extensión profunda.",
    [
      "No es el procedimiento habitual para una colección aguda.",
      "No controla el foco.",
      "No se exige imagen sistemática en un absceso clínicamente evidente y accesible."
    ],
    "tonsil"
  ],
  [
    150,
    720,
    "Paciente con acalasia tipo II confirmada por manometría, sin pseudoacalasia, candidato a intervención definitiva. ¿Qué opción ofrece tratamiento eficaz y permite añadir funduplicatura antirreflujo?",
    [
      "Nifedipino sublingual crónico",
      "Miotomía laparoscópica de Heller con funduplicatura parcial",
      "Dilatación neumática como procedimiento con funduplicatura simultánea",
      "Toxina botulínica repetida como tratamiento definitivo preferente"
    ],
    "B",
    "Heller laparoscópica con funduplicatura es una opción definitiva eficaz. Dilatación neumática y POEM también pueden ser eficaces según subtipo y preferencias; se precisa la pregunta original para evitar una superioridad universal. En un adulto mayor con disfagia progresiva excluir cáncer/pseudoacalasia con endoscopia y estudios adicionales.",
    [
      "Tiene eficacia limitada y se reserva a casos seleccionados.",
      "La dilatación es alternativa válida, pero no incorpora funduplicatura.",
      "Se reserva especialmente a pacientes no candidatos a terapias definitivas."
    ],
    "ach"
  ],
  [
    150,
    721,
    "Mujer de 78 años con FA, dolor abdominal agudo, acidosis metabólica y TC con neumatosis intestinal y gas portal. ¿Diagnóstico más probable?",
    [
      "Isquemia mesentérica aguda con sospecha de necrosis intestinal",
      "Úlcera gastroduodenal perforada como causa confirmada",
      "Íleo biliar",
      "Neoplasia sigmoidea obstructiva con perforación confirmada"
    ],
    "A",
    "La FA favorece embolia arterial mesentérica y la combinación de acidosis, neumatosis y gas portal hace sospechar isquemia avanzada. Es una urgencia; angio-TC y evaluación quirúrgico-vascular inmediata según estabilidad.",
    [
      "Suele asociarse a neumoperitoneo y otros hallazgos; no explica mejor el patrón descrito.",
      "Se esperaría obstrucción con cálculo ectópico y otros signos biliares.",
      "No se describe una lesión obstructiva sigmoidea y el patrón de intestino delgado favorece isquemia."
    ],
    "mes"
  ],
  [
    150,
    722,
    "Varón con fiebre y masa dolorosa en fosa isquiorrectal compatible con absceso anorrectal. ¿Tratamiento principal?",
    [
      "Antibióticos aislados y observar",
      "PAAF ecoendoscópica como tratamiento definitivo",
      "Incisión y drenaje oportunos bajo anestesia adecuada",
      "TC obligatoria antes de tratar cualquier absceso clínicamente evidente"
    ],
    "C",
    "El drenaje quirúrgico oportuno es el tratamiento principal. Los antibióticos complementan en pacientes con signos sistémicos, celulitis, inmunosupresión u otras indicaciones. La imagen puede ser necesaria en colecciones ocultas o complejas.",
    [
      "No sustituye el control del foco.",
      "Una aspiración aislada puede dejar una colección no drenada.",
      "No es obligatoria si el diagnóstico y abordaje están claros; individualizar por profundidad."
    ],
    "abs"
  ],
  [
    151,
    723,
    "Paciente con hemorroides internas que prolapsan con esfuerzo y requieren reducción manual; componente externo significativo y síntomas persistentes pese a tratamiento conservador. ¿Clasificación y opción quirúrgica apropiada?",
    [
      "Grado IV, ligadura elástica",
      "Grado II, fotocoagulación",
      "Grado III, considerar hemorroidectomía excisional",
      "Grado II, escleroterapia"
    ],
    "C",
    "El grado III requiere reducción manual. ASCRS contempla hemorroidectomía en enfermedad externa o mixta sintomática grado III–IV; la ligadura puede ser opción en algunos grado III internos. Se añaden criterios para precisar indicación quirúrgica.",
    [
      "Grado IV es irreductible y la ligadura no es estrategia universal.",
      "Grado II se reduce espontáneamente.",
      "La clasificación grado II no corresponde a reducción manual."
    ],
    "hem"
  ],
  [
    151,
    727,
    "ECG con ondas P regulares a 60/min, QRS regulares a 40/min e intervalos PR variables sin relación fija entre aurículas y ventrículos. Paciente presincopal. ¿Diagnóstico?",
    [
      "Bloqueo AV de primer grado",
      "Bloqueo AV de segundo grado Mobitz I",
      "Hemibloqueo anterior y Mobitz II",
      "Bloqueo AV completo"
    ],
    "D",
    "La actividad auricular y ventricular independiente con escape ventricular más lento indica bloqueo AV de tercer grado. El paciente sintomático requiere evaluación urgente, monitorización y tratamiento de bradicardia según estabilidad.",
    [
      "Todas las P conducen con PR prolongado.",
      "Existe prolongación progresiva de PR hasta latido bloqueado.",
      "Mobitz II presenta P no conducidas con PR fijo en latidos conducidos, no disociación completa."
    ],
    "av"
  ],
  [
    152,
    728,
    "Adulto con fiebre alta de 72 h, mialgias, cefalea retroocular, exantema, petequias, leucopenia, trombocitopenia y dolor abdominal intenso en área con circulación viral. ¿Diagnóstico más probable?",
    [
      "Dengue con signos de alarma",
      "Síndrome de Stevens-Johnson",
      "Meningitis meningocócica confirmada",
      "Endocarditis infecciosa confirmada"
    ],
    "A",
    "La clínica y los datos hematológicos son compatibles con dengue. El dolor abdominal intenso es signo de alarma; evaluar hemorragia, perfusión y disfunción orgánica, confirmar según fase y mantener vigilancia. Una sepsis bacteriana sigue siendo diferencial urgente si el estado clínico lo exige.",
    [
      "Predominan erosiones mucosas y lesión epidérmica dolorosa, no este patrón.",
      "No se confirma con petequias aisladas; investigar si hay deterioro o sospecha de sepsis.",
      "Requiere datos adicionales como bacteriemia y hallazgos cardíacos; no explica mejor la asociación típica."
    ],
    "dengue"
  ],
  [
    152,
    730,
    "Niña de 6 años con fiebre 39,5 °C, deterioro rápido, petequias y púrpura de inicio brusco, leucocitosis y plaquetas 25.000/mm³. ¿Diagnóstico prioritario a sospechar?",
    [
      "Meningococcemia",
      "Vasculitis IgA",
      "Trombocitopenia inmune primaria",
      "Leucemia linfoblástica aguda como diagnóstico confirmado"
    ],
    "A",
    "La combinación de fiebre, toxicidad y púrpura rápidamente progresiva exige sospechar sepsis meningocócica, con posible coagulación intravascular diseminada. Iniciar evaluación y antimicrobianos urgentes sin retrasos injustificados; no exigir meningismo.",
    [
      "La púrpura típica de vasculitis IgA no se explica por trombocitopenia grave.",
      "Habitualmente el niño no presenta esta toxicidad séptica aguda; la trombocitopenia aislada no basta.",
      "Es diferencial hematológico, pero el inicio fulminante obliga a priorizar sepsis."
    ],
    "men"
  ],
  [
    152,
    731,
    "Mujer no gestante de 45 años con biopsia cervical que confirma HSIL/CIN 3 y lesión extensa, sin diagnóstico establecido de invasión. ¿Conducta inicial preferida?",
    [
      "Procedimiento excisional cervical (LEEP o conización según características)",
      "Histerectomía total como tratamiento primario rutinario",
      "Ablación destructiva sin valorar elegibilidad ni excluir invasión",
      "Legrado endocervical aislado como tratamiento definitivo"
    ],
    "A",
    "CIN 3 requiere tratamiento en pacientes no gestantes. Se prefiere escisión, que permite analizar márgenes y descartar invasión oculta; la técnica depende de extensión y sospecha de invasión. El seguimiento posterior se basa en riesgo.",
    [
      "No se indica como tratamiento primario rutinario exclusivamente por HSIL.",
      "La ablación solo es admisible en circunstancias seleccionadas, no de forma indiscriminada.",
      "No elimina adecuadamente la lesión cervical extensa."
    ],
    "cin"
  ],
  [
    153,
    733,
    "Gestante de 36 semanas con PA 80/40, FC 120, útero hipertónico doloroso, sin sangrado vaginal visible. Sospecha de desprendimiento placentario con hemorragia oculta. ¿Tipo de shock?",
    [
      "Hipovolémico hemorrágico",
      "Séptico como primera hipótesis",
      "Neurogénico",
      "Cardiogénico"
    ],
    "A",
    "El desprendimiento prematuro de placenta puede ocasionar hemorragia retroplacentaria no visible y shock hemorrágico. La ausencia de sangrado externo no excluye pérdida importante; requiere reanimación y resolución obstétrica urgente.",
    [
      "No se describen elementos que orienten principalmente a infección.",
      "El patrón de hemorragia obstétrica es más compatible que pérdida de tono simpático.",
      "No se aportan hallazgos de falla cardíaca primaria."
    ],
    "abrupt"
  ],
  [
    153,
    736,
    "Varón con fiebre, ictericia y dolor continuo en hipocondrio derecho, taquicardia y sospecha de obstrucción biliar. ¿Diagnóstico que debe priorizarse?",
    [
      "Pancreatitis aguda confirmada",
      "Colecistitis aislada",
      "Colangitis aguda",
      "Coledocolitiasis no complicada"
    ],
    "C",
    "La tríada de Charcot orienta a colangitis aguda. Evaluar sepsis, pruebas hepáticas e imagen, e indicar antibióticos y drenaje biliar según gravedad y obstrucción. Murphy positivo no excluye colangitis ni coexistencia de colecistitis.",
    [
      "Puede coexistir en enfermedad litiásica, pero requiere criterios diagnósticos adicionales.",
      "No explica tan bien la combinación de fiebre e ictericia obstructiva.",
      "Puede causar ictericia y dolor, pero la fiebre y respuesta sistémica sugieren infección biliar."
    ],
    "jaundice"
  ],
  [
    154,
    737,
    "Paciente tras cirugía aquiliana con edema unilateral de pantorrilla, diferencia de perímetro >3 cm y dolor, alta probabilidad clínica de TVP. Si el Doppler no estará disponible dentro de 4 horas, sin contraindicación hemorrágica tras valorar cirugía reciente, ¿conducta?",
    [
      "Solicitar ecografía venosa urgente e iniciar anticoagulación terapéutica interina individualizada mientras se obtiene diagnóstico",
      "AAS como anticoagulación",
      "AINE y reposo sin estudiar TVP",
      "Heparina subcutánea a dosis profiláctica como tratamiento suficiente"
    ],
    "A",
    "NICE indica ecografía urgente en TVP probable y anticoagulación terapéutica interina si se demora más de cuatro horas, con evaluación de riesgo de sangrado, especialmente posoperatorio. Completar algoritmo diagnóstico y ajustar tratamiento según resultado.",
    [
      "No sustituye anticoagulación terapéutica para TVP.",
      "Puede retrasar diagnóstico de trombosis potencialmente embolígena.",
      "La dosis profiláctica no equivale al tratamiento de una TVP sospechada de alta probabilidad."
    ],
    "dvt"
  ],
  [
    155,
    743,
    "¿Qué alteraciones manométricas caracterizan la acalasia clásica?",
    [
      "Relajación incompleta del esfínter superior y ausencia de peristalsis",
      "Relajación insuficiente de la unión esofagogástrica y ausencia de peristalsis normal",
      "Disfunción obligatoria de ambos esfínteres",
      "Relajación normal de la unión y peristalsis ausente como criterio suficiente"
    ],
    "B",
    "La acalasia se caracteriza por alteración de relajación del esfínter esofágico inferior y pérdida de peristalsis normal. La manometría de alta resolución define subtipos y permite distinguir otros trastornos motores.",
    [
      "El esfínter superior no es la localización principal de la alteración.",
      "No se exige compromiso de ambos esfínteres.",
      "La ausencia de peristalsis aislada puede corresponder a otro trastorno."
    ],
    "ach"
  ],
  [
    155,
    746,
    "Adulto con fiebre, edema periorbitario, mialgias intensas, eosinofilia 22% y elevación de CPK, tras consumo de carne de cerdo casera insuficientemente cocida. ¿Diagnóstico?",
    [
      "Fascitis eosinofílica",
      "Esquistosomiasis",
      "Hidatidosis",
      "Triquinosis"
    ],
    "D",
    "La migración larvaria de Trichinella hacia músculo produce fiebre, mialgias, edema facial y eosinofilia. Confirmar mediante pruebas específicas según fase y notificar conforme a vigilancia local.",
    [
      "Puede causar induración cutánea y eosinofilia, pero no explica tan bien el síndrome infeccioso tras esa exposición.",
      "Se asocia a contacto con agua dulce contaminada, no carne de cerdo.",
      "Produce lesiones quísticas, principalmente hepáticas o pulmonares, no el síndrome muscular típico."
    ],
    "tri"
  ],
  [
    156,
    749,
    "¿Qué antimicrobianos son opciones de quimioprofilaxis para contactos estrechos adultos de enfermedad meningocócica, según susceptibilidad, contraindicaciones y autoridad sanitaria?",
    [
      "Rifampicina, ceftriaxona o ciprofloxacina si la resistencia local lo permite",
      "Amoxicilina para todos",
      "Vancomicina oral",
      "Metronidazol"
    ],
    "A",
    "La quimioprofilaxis se indica a contactos estrechos independientemente de vacunación, cuanto antes. La selección considera resistencia local, embarazo y otras contraindicaciones. Se reconstruyen las opciones faltantes del original.",
    [
      "No es esquema estándar para erradicar portación meningocócica.",
      "No es régimen de profilaxis indicado.",
      "No tiene actividad apropiada contra meningococo en este contexto."
    ],
    "men"
  ],
  [
    158,
    766,
    "¿En cuál de estos grupos está indicado pesquisar y tratar bacteriuria asintomática antes del procedimiento?",
    [
      "Adultos mayores institucionalizados de rutina",
      "Personas con diabetes sin síntomas de rutina",
      "Pacientes que se someterán a procedimiento urológico endoscópico con traumatismo mucoso",
      "Personas con sonda permanente asintomáticas de rutina"
    ],
    "C",
    "IDSA recomienda pesquisa y tratamiento antes de procedimientos urológicos con lesión mucosa por riesgo de sepsis. También se pesquisa en embarazo, no incluido entre estas opciones.",
    [
      "No se recomienda pesquisa ni tratamiento sistemático en adultos mayores institucionalizados.",
      "La diabetes aislada no es indicación de pesquisa o tratamiento.",
      "La bacteriuria por catéter es frecuente y no se trata de rutina sin síntomas."
    ],
    "asb"
  ],
  [
    158,
    768,
    "Adulto de 22 años con fiebre, exudado amigdalar, ausencia de tos y adenopatías cervicales anteriores dolorosas. Según CDC, ¿conducta para confirmar faringitis estreptocócica antes de antibiótico?",
    [
      "No investigar porque necesariamente es viral",
      "Realizar prueba rápida de antígeno o cultivo; tratar si positivo; en adultos no se requiere cultivo de respaldo rutinario tras RADT negativo",
      "Administrar antibiótico empírico sistemático por Centor alto",
      "Realizar pruebas solo después de completar antibiótico"
    ],
    "B",
    "El puntaje clínico orienta la necesidad de estudio pero no confirma etiología. CDC recomienda prueba rápida o cultivo para confirmar; en adultos no exige cultivo posterior a RADT negativo rutinariamente. Adaptar a protocolo local.",
    [
      "El cuadro carece de signos virales claros y tiene probabilidad de estreptococo.",
      "La probabilidad clínica sola no demuestra infección bacteriana; el tratamiento dirigido evita antibióticos innecesarios.",
      "El antibiótico previo puede modificar resultados y se pierde la oportunidad de confirmar."
    ],
    "strep"
  ],
  [
    159,
    771,
    "Adulto con primer episodio confirmado de infección por Clostridioides difficile no fulminante. Según IDSA/SHEA, ¿tratamiento preferido si está disponible?",
    [
      "Fidaxomicina oral; vancomicina oral es alternativa aceptable",
      "Ciprofloxacina",
      "Amoxicilina",
      "Levofloxacina"
    ],
    "A",
    "IDSA/SHEA favorece fidaxomicina para episodio inicial no fulminante por menor recurrencia; vancomicina oral sigue siendo alternativa. Metronidazol ya no es primera elección rutinaria y se reserva a escenarios limitados según guía. Se reemplaza la opción histórica obsoleta.",
    [
      "Puede favorecer infección por C. difficile y no es terapia específica.",
      "No es tratamiento dirigido y puede agravar disbiosis.",
      "No es tratamiento específico recomendado."
    ],
    "cdiff"
  ],
  [
    159,
    775,
    "En personal de salud con esquema completo de vacuna hepatitis B, cuando está indicada serología posvacunal a 1–2 meses, ¿qué marcador evalúa respuesta protectora?",
    [
      "HBsAg",
      "Anti-HBs cuantitativo",
      "Anti-HBc",
      "Anti-HBe"
    ],
    "B",
    "Anti-HBs ≥10 mUI/mL tras esquema completo documentado indica respuesta protectora. La serología posvacunal se reserva a grupos donde cambia la conducta; no se exige a todas las personas vacunadas.",
    [
      "Detecta antígeno de superficie asociado a infección, no respuesta vacunal.",
      "Indica exposición al virus natural, no se induce por vacuna de superficie.",
      "Se relaciona con otros aspectos de infección natural, no es marcador de respuesta a vacuna."
    ],
    "hbv"
  ],
  [
    143,
    684,
    "Varón con hepatitis C y lesiones blancas reticulares bilaterales en mucosa yugal, no desprendibles al raspado. ¿Diagnóstico más probable?",
    [
      "Leucoplasia homogénea",
      "Traumatismo por mordedura",
      "Candidiasis pseudomembranosa",
      "Liquen plano oral"
    ],
    "D",
    "Las estrías reticulares blanquecinas de Wickham en mucosa yugal orientan a liquen plano oral; existe asociación epidemiológica con hepatitis C. Evaluar lesiones persistentes y necesidad de biopsia, especialmente si atípicas.",
    [
      "Suele formar placas no reticulares; requiere diagnóstico diferencial.",
      "La queratosis por fricción suele relacionarse con traumatismo y distribución distinta.",
      "Las pseudomembranas habitualmente se desprenden al raspado."
    ],
    "lichen"
  ],
  [
    138,
    659,
    "Niño deshidratado con intensa sed e irritabilidad, Na 150 mEq/L, K 2,3 y otros trastornos metabólicos. ¿Qué alteración explica específicamente la sed intensa asociada a hiperosmolalidad?",
    [
      "Hipernatremia",
      "Glucemia de 65 mg/dL",
      "Hipopotasemia",
      "Hipocalcemia"
    ],
    "A",
    "La hipernatremia produce hiperosmolalidad, estimula sed y puede causar síntomas neurológicos. El caso también contiene hipopotasemia grave que exige evaluación urgente; no atribuir todos los síntomas a un solo valor. La corrección de sodio debe ser monitorizada y según duración y volemia.",
    [
      "Puede requerir evaluación, pero no explica específicamente sed por hiperosmolalidad sódica.",
      "Es clínicamente importante por riesgo muscular y arrítmico, no el mecanismo directo de la sed hipertónica.",
      "Puede causar irritabilidad neuromuscular, pero no es el mecanismo osmótico principal."
    ],
    "sodium"
  ],
  [
    155,
    748,
    "Según el calendario argentino vigente en 2026, ¿a qué edad corresponde el refuerzo adolescente de triple bacteriana acelular (dTpa)?",
    [
      "11 años",
      "10 años",
      "15 años",
      "5 años"
    ],
    "A",
    "El calendario contempla refuerzo dTpa a los 11 años. No confundir con vacunas de ingreso escolar ni con indicaciones especiales como embarazo. Verificar esquema según cohorte.",
    [
      "No es la edad programática habitual del refuerzo adolescente.",
      "No es la edad establecida para ese refuerzo.",
      "El refuerzo de ingreso escolar corresponde a otra etapa del calendario y no es el adolescente preguntado."
    ],
    "vax"
  ]
];
const qs=window.LUTIPS_QUESTIONS,rs=window.LUTIPS_REVIEWS;
const keys=new Set(rs.map(r=>r.questionId||r.page+':'+r.n)),added=[];
for(const [page,n,stem,options,answer,why,reasons,sourceKey] of rows){
 const candidates=qs.filter(q=>q.page===page&&q.number===n);if(candidates.length!==1)continue;
 const q=candidates[0];if(keys.has(q.id)||keys.has(page+':'+n))continue;
 const [source,url]=S[sourceKey];
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 rs.push({page,n,questionId:q.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-03',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote28',originalReview:{stem:q.stem,options:q.options.length?q.options:[q.original],why:'Transcripción histórica conservada; versión de estudio con criterios explícitos y corrección de ambigüedades cuando corresponde.'}});
 keys.add(q.id);added.push(q.id);
}
window.LUTIPS_BATCH28=added;
})();
