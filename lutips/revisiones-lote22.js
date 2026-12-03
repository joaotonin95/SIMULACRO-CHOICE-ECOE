// Lote 22. Revisión científica individual y versiones de estudio, 03/12/2026.
(function(){'use strict';
const rows=[
  [
    102,
    452,
    "¿Cuál es el objetivo central de la farmacovigilancia?",
    [
      "Toxicidad experimental exclusivamente",
      "Bioequivalencia exclusivamente",
      "Detectar, evaluar y prevenir reacciones adversas y otros problemas relacionados con medicamentos",
      "Efectividad exclusivamente"
    ],
    "C",
    "La farmacovigilancia estudia los problemas de seguridad relacionados con medicamentos y contribuye a prevenirlos.",
    [
      "La toxicología experimental es complementaria.",
      "La bioequivalencia compara formulaciones.",
      "La efectividad no define por sí sola la farmacovigilancia."
    ],
    "OMS · Pharmacovigilance",
    "https://www.who.int/teams/regulation-prequalification/regulation-and-safety/pharmacovigilance"
  ],
  [
    102,
    454,
    "¿Qué insulina tiene acción intermedia?",
    [
      "NPH",
      "Glargina",
      "Lispro",
      "Regular cristalina"
    ],
    "A",
    "NPH contiene protamina que retrasa la absorción; se sustituye la opción histórica «protamina», redundante con NPH.",
    [
      "Glargina es de acción prolongada.",
      "Lispro es rápida.",
      "Regular es de acción corta."
    ],
    "FDA · Insulin",
    "https://www.fda.gov/consumers/free-publications-women/insulin"
  ],
  [
    103,
    501,
    "Paciente de 72 años con disnea, tos, matidez basal derecha y vibraciones vocales abolidas. ¿Síndrome más probable?",
    [
      "Neumotórax",
      "Condensación",
      "Derrame pleural",
      "Atelectasia",
      "Neumomediastino"
    ],
    "C",
    "El líquido pleural produce matidez y disminuye la transmisión de vibraciones y sonidos. Confirmar con ecografía o radiografía.",
    [
      "El aire pleural suele producir hipersonoridad.",
      "La condensación con bronquio permeable aumenta las vibraciones.",
      "La atelectasia suele presentar signos de pérdida de volumen.",
      "El aire mediastínico no explica este patrón basal."
    ],
    "Merck Manual · Pleural effusion",
    "https://www.merckmanuals.com/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pleural-effusion"
  ],
  [
    103,
    502,
    "¿Qué perfil caracteriza a la anemia ferropénica establecida sin inflamación concomitante?",
    [
      "Microcitosis con transferrina y ferritina bajas",
      "Microcitosis, transferrina elevada y ferritina baja",
      "Normocitosis, ferremia baja y saturación alta",
      "Microcitosis, ferremia baja y ferritina alta",
      "Normocitosis y ferremia normal"
    ],
    "B",
    "La ferropenia reduce ferritina y saturación de transferrina; aumenta la capacidad de fijación de hierro. La microcitosis puede faltar inicialmente.",
    [
      "La transferrina suele elevarse.",
      "La saturación suele disminuir.",
      "La ferritina elevada puede indicar inflamación y enmascarar ferropenia.",
      "No caracteriza ferropenia establecida."
    ],
    "Merck Manual · Iron deficiency anemia",
    "https://www.merckmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia"
  ],
  [
    103,
    503,
    "Neumonía con derrame pleural amarillo, pH 7,30, relación LDH pleural/sérica 0,8 y proteínas pleural/sérica 0,7. ¿Clasificación según Light?",
    [
      "Empiema demostrado",
      "Quilotórax",
      "Hidroneumotórax",
      "Trasudado",
      "Exudado"
    ],
    "E",
    "Cumple relaciones de proteínas >0,5 y LDH >0,6. Basta un criterio de Light. El pH orienta al manejo de infección pleural pero no integra esos criterios.",
    [
      "No se documenta pus; el pH aislado no demuestra empiema.",
      "Requiere análisis lipídico o quilomicrones.",
      "Requiere aire y líquido pleurales.",
      "Las relaciones superan los límites de trasudado."
    ],
    "Merck Manual · Pleural effusion, Light criteria",
    "https://www.merckmanuals.com/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pleural-effusion"
  ],
  [
    104,
    508,
    "Paciente de 25 años con disfagia progresiva a sólidos y líquidos, regurgitación y pérdida de peso. ¿Diagnóstico presuntivo?",
    [
      "Espasmo esofágico distal",
      "Trastorno psicosomático",
      "Estenosis péptica",
      "Acalasia",
      "Carcinoma esofágico"
    ],
    "D",
    "La disfagia mixta y regurgitación sugieren trastorno motor por relajación deficiente de la unión esofagogástrica. Confirmar por manometría y excluir obstrucción mediante endoscopia.",
    [
      "El espasmo suele dar disfagia intermitente y dolor torácico.",
      "Debe descartarse enfermedad orgánica.",
      "La estenosis suele iniciar con disfagia a sólidos.",
      "Es diferencial relevante por pérdida de peso, aunque el patrón favorece acalasia."
    ],
    "ACG guideline on achalasia (2020)",
    "https://pubmed.ncbi.nlm.nih.gov/32773454/"
  ],
  [
    104,
    509,
    "Paciente de 80 años con marcha de base amplia, temblor intencional, hipotonía y dismetría izquierdas. ¿Síndrome?",
    [
      "Piramidal",
      "Meníngeo",
      "Cerebeloso",
      "Vestibular periférico",
      "Parkinsoniano"
    ],
    "C",
    "Dismetría apendicular, temblor intencional y marcha atáxica son signos cerebelosos. Un cuadro nuevo requiere evaluar causas vasculares y estructurales.",
    [
      "Predominan debilidad e hiperreflexia.",
      "No explica dismetría unilateral.",
      "No explica dismetría apendicular típica.",
      "Predominan bradicinesia y rigidez."
    ],
    "Merck Manual · Cerebellar disorders",
    "https://www.merckmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/cerebellar-disorders"
  ],
  [
    105,
    511,
    "Espirometría válida con VEF1 bajo, CVF normal y cociente VEF1/CVF inferior al límite normal. ¿Patrón?",
    [
      "Restrictivo",
      "Obstructivo",
      "Intersticial confirmado",
      "Neumonía",
      "Enfermedad pleural confirmada"
    ],
    "B",
    "El cociente reducido define obstrucción. Se explicita ese dato porque un VEF1 bajo aislado no basta.",
    [
      "Restricción requiere capacidad pulmonar total reducida.",
      "No establece etiología intersticial.",
      "Neumonía requiere evaluación clínica e imágenes.",
      "No identifica enfermedad pleural específica."
    ],
    "GINA 2026 · Lung function",
    "https://ginasthma.org/2026-gina-strategy-report/"
  ],
  [
    105,
    512,
    "Varón de 50 años con síncope de esfuerzo y soplo sistólico eyectivo aórtico irradiado al cuello. ¿Diagnóstico?",
    [
      "Insuficiencia aórtica",
      "Insuficiencia mitral",
      "Estenosis pulmonar",
      "Insuficiencia tricuspídea",
      "Estenosis aórtica"
    ],
    "E",
    "La obstrucción de salida ventricular izquierda explica síncope de esfuerzo y soplo carotídeo. Indicar ecocardiograma Doppler y evaluación urgente.",
    [
      "Soplo típico diastólico.",
      "Soplo típicamente holosistólico apical.",
      "Predomina foco pulmonar.",
      "Soplo holosistólico paraesternal que aumenta con inspiración."
    ],
    "Merck Manual · Aortic stenosis",
    "https://www.merckmanuals.com/professional/cardiovascular-disorders/valvular-disorders/aortic-stenosis"
  ],
  [
    105,
    513,
    "Mujer de 25 años con hematuria, oliguria, PA 190/110, creatinina elevada y cilindros hemáticos. ¿Síndrome?",
    [
      "Nefrótico",
      "Nefrítico",
      "Hematuria traumática",
      "Cistitis",
      "Pielonefritis"
    ],
    "B",
    "Los cilindros eritrocitarios orientan a origen glomerular; hipertensión y oliguria caracterizan síndrome nefrítico. Evaluar lesión renal aguda y emergencia hipertensiva.",
    [
      "Predomina proteinuria marcada e hipoalbuminemia.",
      "No explica cilindros glomerulares.",
      "No suele producir cilindros hemáticos.",
      "Suele asociar fiebre, dolor lumbar y piuria."
    ],
    "Merck Manual · Nephritic syndrome",
    "https://www.merckmanuals.com/professional/nephrology/glomerular-disorders/overview-of-nephritic-syndrome"
  ],
  [
    105,
    514,
    "¿Qué semiología es característica del neumotórax?",
    [
      "Vibraciones aumentadas y murmullo aumentado",
      "Matidez y mayor expansión",
      "Menor expansión, hipersonoridad, murmullo y vibraciones disminuidos",
      "Menor expansión con matidez",
      "Mayor expansión y matidez"
    ],
    "C",
    "El aire pleural disminuye la transmisión sonora y aumenta la resonancia. Ante neumotórax a tensión inestable no esperar imágenes para tratar.",
    [
      "La transmisión suele disminuir.",
      "La matidez orienta a líquido o tejido.",
      "La percusión típica es hipersonora.",
      "La expansión suele disminuir."
    ],
    "Merck Manual · Pneumothorax",
    "https://www.merckmanuals.com/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pneumothorax"
  ],
  [
    106,
    515,
    "¿Cómo se diferencia la púrpura del eritema vasodilatador mediante vitropresión?",
    [
      "Desaparece",
      "No desaparece",
      "Desaparece intermitentemente",
      "Aparece solo al comprimir",
      "La presión crea nuevas lesiones"
    ],
    "B",
    "La sangre extravasada no se desplaza por presión, a diferencia del eritema vascular que suele blanquear.",
    [
      "Es típico del eritema.",
      "La persistencia es el hallazgo característico.",
      "La lesión ya existe.",
      "No es el criterio de diferenciación."
    ],
    "Merck Manual · Description of skin lesions",
    "https://www.merckmanuals.com/professional/dermatologic-disorders/approach-to-the-dermatologic-patient/description-of-skin-lesions"
  ],
  [
    106,
    517,
    "Paciente con expectoración de sangre espumosa de origen respiratorio inferior. ¿Cómo se denomina?",
    [
      "Hemorragia dental",
      "Hemoptisis",
      "Hematemesis",
      "Vómica purulenta",
      "Tos irritativa"
    ],
    "B",
    "Hemoptisis es expulsión mediante tos de sangre del tracto respiratorio inferior. Evaluar repercusión y origen.",
    [
      "Una fuente dental causa pseudohemoptisis.",
      "Es vómito de sangre digestiva.",
      "Describe expulsión brusca de líquido o pus.",
      "No identifica la presencia de sangre."
    ],
    "Merck Manual · Hemoptysis",
    "https://www.merckmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/hemoptysis"
  ],
  [
    106,
    518,
    "Adulto asintomático con glucemias plasmáticas en ayunas 133 y 130 mg/dL en días distintos. ¿Conducta?",
    [
      "Confirmar diabetes y evaluar tipo e iniciar manejo individualizado",
      "Exigir PTOG",
      "Prescribir antidiabéticos sin evaluación",
      "Iniciar NPH obligatoriamente",
      "Repetir dentro de un año"
    ],
    "A",
    "Dos glucemias en ayunas ≥126 mg/dL confirman diabetes. Clasificar tipo y decidir tratamiento según HbA1c, comorbilidades y contexto.",
    [
      "No requiere una tercera prueba concordante.",
      "La elección farmacológica requiere evaluación.",
      "No existe indicación universal de insulina con estas cifras.",
      "Demora el manejo de un diagnóstico confirmado."
    ],
    "ADA Standards of Care 2026 · Diagnosis",
    "https://doi.org/10.2337/dc26-s002"
  ],
  [
    107,
    519,
    "Carcinoma escamoso pulmonar de 5 cm con adenopatías mediastínicas de 15 mm, sin PET-TC previa y potencial tratamiento curativo. ¿Siguiente paso?",
    [
      "Lobectomía inmediata",
      "Quimioterapia definitiva sin estadificar",
      "Mediastinoscopia sistemática inicial",
      "PET-TC seguida de estadificación ganglionar por EBUS/EUS según indicación",
      "Enolasa neuroespecífica"
    ],
    "D",
    "PET-TC evalúa extensión antes de tratamiento curativo; los ganglios aumentados requieren confirmación tisular endosonográfica según accesibilidad. Valorar reserva respiratoria.",
    [
      "Operar sin estadificación completa puede ser inapropiado.",
      "Depende del estadio y evaluación multidisciplinaria.",
      "Se considera tras endosonografía negativa con sospecha persistente.",
      "No sustituye estadificación."
    ],
    "NICE NG122 · Diagnosis and staging",
    "https://www.nice.org.uk/guidance/ng122/chapter/diagnosis-and-staging"
  ],
  [
    107,
    521,
    "Varón de 60 años con cirugías abdominales previas, dolor cólico, vómitos, distensión, ausencia de gases y peristaltismo aumentado. ¿Diagnóstico?",
    [
      "Íleo paralítico",
      "Obstrucción mecánica intestinal",
      "Íleo por plomo",
      "Enterocolitis",
      "Somatización"
    ],
    "B",
    "El patrón sugiere bloqueo del tránsito; las adherencias posquirúrgicas son una causa frecuente. Requiere imágenes y evaluar estrangulación.",
    [
      "Suele disminuir globalmente el peristaltismo.",
      "No hay exposición compatible.",
      "Suele acompañarse de diarrea.",
      "No debe atribuirse a somatización un posible abdomen agudo."
    ],
    "Merck Manual · Intestinal obstruction",
    "https://www.merckmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/intestinal-obstruction"
  ],
  [
    107,
    522,
    "Tras fractura femoral y reparación arterial aparecen dolor intenso, edema tenso y parestesias distales. ¿Complicación prioritaria?",
    [
      "Gangrena establecida",
      "Síndrome compartimental agudo",
      "Neuroapraxia ciática aislada",
      "Síndrome doloroso regional complejo",
      "Embolia grasa"
    ],
    "B",
    "Trauma y reperfusión aumentan presión intracompartimental y comprometen perfusión y nervios. Emergencia quirúrgica; pulsos presentes no lo excluyen. Evaluar también la reparación arterial.",
    [
      "No se debe esperar necrosis.",
      "No explica edema tenso y dolor desproporcionado.",
      "Suele tener evolución más tardía.",
      "Suele causar manifestaciones respiratorias y neurológicas sistémicas."
    ],
    "AAOS · Compartment syndrome",
    "https://www.orthoinfo.org/en/diseases--conditions/compartment-syndrome/"
  ],
  [
    108,
    523,
    "EPOC grave con cor pulmonale y PaO2 57 mmHg persistente en aire ambiente, en situación estable. ¿Oxigenoterapia de larga duración?",
    [
      "No porque supera 55",
      "No por hipercapnia",
      "No porque empeora el cor pulmonale",
      "Solo en exacerbaciones",
      "Sí, por hipoxemia crónica con complicaciones"
    ],
    "E",
    "Se indica si PaO2 ≤55 o 56–59 mmHg con complicaciones hipóxicas como cor pulmonale. Confirmar persistencia, titular y reevaluar; uso al menos 15 h/día.",
    [
      "El umbral aumenta ante complicaciones.",
      "La PaCO2 original de 35 no demuestra hipercapnia.",
      "El cor pulmonale apoya la indicación.",
      "Es tratamiento de hipoxemia crónica estable."
    ],
    "ATS · Home oxygen therapy guideline (2020)",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7667898/"
  ],
  [
    108,
    524,
    "En exacerbación asmática, ¿qué medición objetiva cuantifica obstrucción espiratoria si puede realizarse sin demorar tratamiento?",
    [
      "Frecuencia respiratoria aislada",
      "Frecuencia cardíaca aislada",
      "Intensidad de sibilancias",
      "PEF o VEF1",
      "Radiografía"
    ],
    "D",
    "PEF o VEF1 cuantifican limitación al flujo; gravedad integra además clínica y saturación. La gasometría no mide directamente obstrucción.",
    [
      "Indica gravedad, no mide flujo.",
      "Es inespecífica.",
      "Un tórax silencioso puede indicar obstrucción extrema.",
      "Busca complicaciones, no cuantifica flujo."
    ],
    "GINA 2026 · Managing exacerbations",
    "https://ginasthma.org/2026-gina-summary-guide/"
  ],
  [
    108,
    525,
    "Paciente con enfermedad renal terminal y ondas T picudas nuevas compatibles con hiperpotasemia. ¿Qué medida urgente protege el miocardio?",
    [
      "Potasio IV",
      "Esperar todos los resultados",
      "Nitroglicerina",
      "Calcio IV según protocolo y medidas para reducir potasio",
      "Cloruro de potasio"
    ],
    "D",
    "El calcio estabiliza la membrana cardíaca, sin bajar el potasio. Monitorizar, confirmar urgentemente y tratar mediante redistribución y eliminación de potasio, incluida diálisis cuando corresponda.",
    [
      "Agrava hiperpotasemia.",
      "Retrasar tratamiento ante cambios ECG de alto riesgo puede ser peligroso.",
      "No trata hiperpotasemia.",
      "Aumenta potasio."
    ],
    "UK Kidney Association · Acute hyperkalaemia",
    "https://guidelines.ukkidney.org/hyperkalaemia/"
  ],
  [
    108,
    526,
    "Asma con disnea intensa pese a salbutamol repetido, FR 35, tiraje, tórax casi silencioso, PaO2 58 y PaCO2 44 mmHg. ¿Interpretación?",
    [
      "Crisis leve para alta",
      "Solo abuso de salbutamol",
      "Ansiedad para benzodiacepina",
      "Exacerbación grave con amenaza vital y posible necesidad de soporte ventilatorio",
      "Somatización"
    ],
    "D",
    "Hipoxemia, tórax silencioso y trabajo respiratorio indican amenaza vital. PaCO2 normal-alta puede indicar fatiga. Requiere tratamiento urgente y evaluación intensiva. Se omiten pH y bicarbonato históricos por inconsistencia.",
    [
      "No reúne criterios de alta.",
      "No explica el compromiso objetivo.",
      "Sedantes pueden deprimir ventilación.",
      "Hay evidencia de insuficiencia respiratoria."
    ],
    "GINA 2026 · Managing exacerbations",
    "https://ginasthma.org/2026-gina-summary-guide/"
  ],
  [
    109,
    527,
    "Mujer con FA y aparición súbita de hemianopsia homónima derecha y alexia sin agrafia. ¿Arteria afectada?",
    [
      "Cerebral posterior izquierda",
      "Cerebral media izquierda",
      "Coroidea anterior derecha",
      "Cerebral media derecha",
      "Cerebral posterior derecha"
    ],
    "A",
    "La lesión occipital izquierda y del esplenio explica alexia pura con escritura preservada y hemianopsia derecha. Es urgencia cerebrovascular.",
    [
      "Puede causar afasia, pero no es el territorio típico de alexia pura.",
      "La lateralidad derecha no concuerda.",
      "Suele producir déficit visual izquierdo o negligencia.",
      "Suele producir hemianopsia izquierda."
    ],
    "StatPearls · Alexia",
    "https://www.ncbi.nlm.nih.gov/books/NBK557669/"
  ],
  [
    109,
    528,
    "Colecistectomía hace seis meses, fiebre, escalofríos, ictericia y dolor en hipocondrio derecho. ¿Causa obstructiva a considerar especialmente?",
    [
      "Estenosis tumoral",
      "Coledocolitiasis residual",
      "Lesión iatrogénica como única posibilidad",
      "Colangitis esclerosante primaria",
      "Disfunción de Oddi sin obstrucción"
    ],
    "B",
    "La tríada sugiere colangitis aguda por cálculo residual. Una estenosis posquirúrgica es diferencial; confirmar etiología. Requiere antibióticos y evaluación urgente de drenaje.",
    [
      "Posible, pero el contexto favorece investigar litiasis.",
      "Es diferencial, no certeza.",
      "Causa estenosis crónicas multifocales.",
      "No explica por sí sola el cuadro infeccioso obstructivo."
    ],
    "Merck Manual · Choledocholithiasis and cholangitis",
    "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/choledocholithiasis-and-cholangitis"
  ],
  [
    109,
    529,
    "Mujer joven con diferencia marcada de PA entre brazos y soplo carotídeo. ¿Vasculitis más probable?",
    [
      "Poliarteritis nodosa",
      "Takayasu",
      "Kawasaki",
      "Coartación aórtica",
      "Buerger"
    ],
    "B",
    "Takayasu compromete aorta y grandes ramas; asimetría tensional y soplos orientan a estenosis. Confirmar con imágenes vasculares.",
    [
      "Predomina en arterias medianas.",
      "Predomina en niños y tiene manifestaciones mucocutáneas.",
      "Suele generar diferencia entre miembros superiores e inferiores y no es vasculitis.",
      "Afecta vasos distales y se asocia con tabaco."
    ],
    "Merck Manual · Takayasu arteritis",
    "https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/takayasu-arteritis"
  ],
  [
    110,
    530,
    "Gota tofácea con litiasis de ácido úrico, monoartritis aguda por urato y función renal normal. ¿Estrategia integral?",
    [
      "Tratar crisis con AINE, colchicina a dosis bajas o corticoide; iniciar alopurinol a dosis baja, titular y dar profilaxis",
      "Colchicina IV y alopurinol 300 mg de inicio",
      "Colchicina a dosis altas y uricosúrico de primera elección",
      "Solo tratamiento de crisis y profilaxis indefinida",
      "Corticoide intraarticular y alopurinol 300 mg de inicio sin profilaxis"
    ],
    "A",
    "La gota tofácea indica hipouricemiante. Alopurinol de primera línea, inicio habitualmente ≤100 mg/día (menos en ERC), titulado a urato <6 mg/dL; profilaxis al menos 3–6 meses. Puede iniciarse durante crisis tratada.",
    [
      "Colchicina IV no es estrategia segura de rutina y la dosis inicial de alopurinol es elevada.",
      "Dosis altas aumentan toxicidad y litiasis desaconseja uricosúrico.",
      "No reduce el depósito crónico de urato.",
      "La infiltración puede servir, pero falta titulación y profilaxis."
    ],
    "ACR · Gout guideline (2020)",
    "https://pubmed.ncbi.nlm.nih.gov/32390306/"
  ],
  [
    110,
    531,
    "Lesión renal aguda prerrenal por hipoperfusión con túbulos conservados y sin diuréticos. ¿Patrón urinario clásico?",
    [
      "Oliguria, sodio alto y osmolalidad alta",
      "Sodio bajo y osmolalidad baja",
      "Oliguria, sodio bajo y osmolalidad alta",
      "Sodio alto y osmolalidad alta",
      "Oliguria y FENa alta"
    ],
    "C",
    "La conservación de agua y sodio causa orina concentrada con sodio bajo y frecuente oliguria. FENa suele ser <1%, con limitaciones en diuréticos y ERC.",
    [
      "La reabsorción reduce sodio urinario.",
      "Con túbulos conservados se concentra orina.",
      "El sodio urinario suele ser bajo.",
      "FENa típicamente baja, no criterio absoluto."
    ],
    "Merck Manual · Acute kidney injury",
    "https://www.merckmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki"
  ],
  [
    134,
    635,
    "En adultos con diabetes tipo 2, ¿cuál de estas situaciones es un criterio para considerar iniciar insulina según ADA 2026, aun si ya reciben otros hipoglucemiantes?",
    [
      "HbA1c superior a 10%",
      "Baja adherencia aislada",
      "Glucemia al azar de 201 mg/dL sin síntomas ni otros datos",
      "Glucosuria aislada"
    ],
    "A",
    "ADA recomienda considerar insulina ante hiperglucemia sintomática, HbA1c >10% o glucemia ≥300 mg/dL. No es un criterio absoluto aislado: la presencia de catabolismo, crisis hiperglucémica o sospecha de diabetes tipo 1 modifica la urgencia y estrategia. Se corrige la palabra «absoluto» del original.",
    [
      "Es necesario investigar barreras de adherencia; no obliga por sí sola a insulinizar.",
      "No alcanza el umbral de hiperglucemia muy marcada citado por ADA y no se describen síntomas.",
      "La glucosuria depende del umbral renal y algunos fármacos; no determina indicación de insulina."
    ],
    "ADA Standards of Care 2026 · Pharmacologic Approaches, recomendación 9.20",
    "https://doi.org/10.2337/dc26-s009"
  ],
  [
    157,
    761,
    "Paciente de 30 años con exantema eritematoso asintomático en tronco y miembros y antecedente de lesión genital un mes antes. ¿Qué sospecha y estudio inicial son más adecuados?",
    [
      "Sífilis secundaria; prueba no treponémica cuantitativa y prueba treponémica, más evaluación de otras ITS",
      "Sífilis primaria como explicación del exantema generalizado; ambas pruebas",
      "Sífilis terciaria como primera sospecha; ambas pruebas",
      "Urticaria sin relación con el antecedente genital"
    ],
    "A",
    "La diseminación de Treponema pallidum puede causar exantema semanas después de una lesión primaria. La sospecha se investiga con pruebas treponémicas y no treponémicas; ofrecer evaluación de VIH y otras ITS. La clínica sola no confirma el diagnóstico.",
    [
      "La etapa primaria se caracteriza por lesión de inoculación, no por el exantema sistémico típico.",
      "La etapa terciaria suele ocurrir años después de infección no tratada, con otros patrones de afectación.",
      "La urticaria suele producir habones transitorios y pruriginosos; no justifica ignorar el antecedente genital."
    ],
    "CDC · STI Treatment Guidelines: Syphilis",
    "https://www.cdc.gov/std/treatment-guidelines/syphilis.htm"
  ]
];
const qs=window.LUTIPS_QUESTIONS, reviews=window.LUTIPS_REVIEWS;
const keys=new Set(reviews.map(r=>r.questionId||r.page+':'+r.n)),added=[];
for(const [page,n,stem,options,answer,why,reasons,source,url] of rows){
 const candidates=qs.filter(q=>q.page===page&&q.number===n);if(candidates.length!==1)continue;
 const q=candidates[0];if(keys.has(q.id)||keys.has(page+':'+n))continue;
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 reviews.push({page,n,questionId:q.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-03',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote22',originalReview:{stem:q.stem,options:q.options.length?q.options:[q.original],why:'Transcripción histórica conservada; versión de estudio con criterios explícitos y corrección de ambigüedades cuando corresponde.'}});
 keys.add(q.id);added.push(q.id);
}
window.LUTIPS_BATCH22=added;
})();
