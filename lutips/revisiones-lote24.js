// Lote 24: revisión clínica individual; fuentes cotejadas 03/12/2026.
(function(){'use strict';
const rows=[
  [
    116,
    552,
    "¿Cuál es un hallazgo electrocardiográfico clásico, aunque no obligatorio ni específico, de miocardiopatía hipertrófica apical?",
    [
      "Ondas Q anteriores",
      "Ondas Q inferiores",
      "Ondas T gigantes positivas anteriores",
      "Ondas T gigantes negativas precordiales",
      "Ondas U profundas generalizadas"
    ],
    "D",
    "La hipertrofia apical puede asociarse a inversión profunda de T en precordiales. El ECG no confirma ni excluye por sí solo la enfermedad: se requiere imagen cardíaca, ecocardiograma y eventualmente RM.",
    [
      "Pueden aparecer en otros patrones de hipertrofia o necrosis y no definen el fenotipo apical.",
      "No es el patrón característico de la variante apical.",
      "El patrón clásico es inversión de T, no positividad gigante.",
      "Las ondas U no caracterizan esta miocardiopatía."
    ],
    "Apical hypertrophic cardiomyopathy: pathophysiology, diagnosis and management (2024)",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC11026226/"
  ],
  [
    117,
    556,
    "Varón de 78 años con diabetes tipo 2, coma, glucemia 1000 mg/dL e hiperosmolalidad sin cetosis significativa. ¿Qué afirmación sobre la mortalidad del estado hiperglucémico hiperosmolar es correcta?",
    [
      "Siempre supera 50%",
      "Es independiente de edad y comorbilidades",
      "Puede ser inferior al 10% en series contemporáneas, pero varía según población y gravedad",
      "La insulina desde el inicio siempre aumenta mortalidad",
      "No ha mejorado con el tratamiento moderno"
    ],
    "C",
    "El consenso internacional de 2024 describe una mortalidad hospitalaria de 5% para HHS en una serie, con variabilidad considerable. La edad, desencadenante y comorbilidades influyen. Requiere hidratación, control de electrolitos y osmolalidad e insulina según protocolo, evitando descensos rápidos. No extrapolar una tasa universal.",
    [
      "No existe una mortalidad fija superior al 50%.",
      "Edad avanzada y comorbilidades pueden empeorar pronóstico.",
      "La insulina es parte del tratamiento, con secuencia y dosis según potasio, volemia y cetosis; no se afirma causalidad universal.",
      "Los resultados han cambiado con mejoras de diagnóstico y manejo."
    ],
    "Consenso ADA/EASD/JBDS/AACE/DTS 2024",
    "https://doi.org/10.2337/dci24-0032"
  ],
  [
    117,
    557,
    "Mujer diabética de 62 años con fiebre, alteración de conciencia, parálisis de pares craneales III y VI y escara negra necrótica en paladar. ¿Diagnóstico más probable?",
    [
      "Angina fusoespirilar",
      "Vasculopatía diabética aislada",
      "Meningoencefalitis por Pseudomonas",
      "Tuberculosis diseminada",
      "Mucormicosis rinocerebral"
    ],
    "E",
    "La infección angioinvasora por mucorales produce trombosis y necrosis, especialmente en diabetes descompensada. La escara palatina y compromiso orbitocraneal son signos de alarma; requiere evaluación urgente, biopsia, antifúngico sistémico y desbridamiento según equipo tratante.",
    [
      "Una infección gingival ulceronecrosante no explica bien el compromiso de pares craneales.",
      "No explica una escara infecciosa invasiva con fiebre.",
      "No explica tan específicamente necrosis palatina asociada al cuadro orbitocraneal.",
      "Es menos compatible con evolución aguda y escara negra típica."
    ],
    "CDC · Clinical overview of mucormycosis",
    "https://www.cdc.gov/mucormycosis/hcp/clinical-overview/"
  ],
  [
    117,
    558,
    "¿Qué entidad causa típicamente shock distributivo por vasodilatación y resistencia vascular sistémica disminuida?",
    [
      "Infarto agudo de miocardio extenso",
      "Taponamiento cardíaco",
      "Embolia pulmonar de alto riesgo",
      "Anafilaxia grave",
      "Hemorragia aguda importante"
    ],
    "D",
    "La anafilaxia produce vasodilatación y aumento de permeabilidad vascular. La adrenalina intramuscular es el tratamiento de primera línea en anafilaxia.",
    [
      "Predomina falla de bomba y shock cardiogénico.",
      "Es shock obstructivo por limitación del llenado cardíaco.",
      "Es shock obstructivo por aumento agudo de poscarga del ventrículo derecho.",
      "Produce hipovolemia absoluta y vasoconstricción compensatoria."
    ],
    "Merck Manual Professional · Shock",
    "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  ],
  [
    118,
    560,
    "Paciente inmovilizada tras cirugía traumatológica con edema de todo un miembro inferior y alta probabilidad clínica de TVP. ¿Estudio inicial preferente?",
    [
      "Angiorresonancia",
      "Flebografía invasiva",
      "Ecografía venosa de compresión con Doppler",
      "Doppler arterial",
      "Pletismografía venosa"
    ],
    "C",
    "La ecografía de compresión venosa es el estudio inicial en sospecha clínica alta de TVP. Si el estudio proximal es negativo y persiste sospecha, se aplica el algoritmo con dímero D y repetición ecográfica cuando corresponda.",
    [
      "No es primera línea; puede usarse en casos seleccionados.",
      "Es invasiva y no es estudio inicial rutinario.",
      "Evalúa arterias y no es el estudio apropiado para trombosis venosa.",
      "No es la prueba inicial estándar."
    ],
    "NICE NG158 · Venous thromboembolic diseases",
    "https://www.nice.org.uk/guidance/NG158/chapter/recommendations"
  ],
  [
    118,
    561,
    "¿Qué patrón de gonadotrofinas puede observarse en SOP, sin constituir un criterio diagnóstico obligatorio?",
    [
      "LH relativamente elevada respecto de FSH",
      "FSH siempre mayor que LH",
      "FSH y LH siempre elevadas",
      "LH y FSH siempre normales",
      "FSH elevada con LH baja como requisito"
    ],
    "A",
    "En algunas pacientes existe aumento relativo de LH. El cociente LH/FSH no se exige para diagnosticar SOP. La guía 2023 utiliza, tras excluir otras causas, dos de tres componentes en adultas: hiperandrogenismo, disfunción ovulatoria y morfología poliquística (o AMH como alternativa a ecografía en adultas).",
    [
      "No caracteriza típicamente el patrón descrito.",
      "No hay elevación obligatoria de ambas gonadotrofinas.",
      "Pueden ser normales, pero no necesariamente lo son.",
      "No es un criterio del SOP; FSH elevada puede orientar a insuficiencia ovárica."
    ],
    "Guía internacional de SOP 2023",
    "https://doi.org/10.1016/j.fertnstert.2023.07.025"
  ],
  [
    118,
    562,
    "¿Qué fármaco es apropiado para candidiasis vulvovaginal no complicada por Candida albicans?",
    [
      "Imipenem",
      "Clotrimazol",
      "Metronidazol",
      "Ampicilina",
      "Fenamatos"
    ],
    "B",
    "Clotrimazol intravaginal es un azol indicado para candidiasis vulvovaginal. En embarazo se recomienda tratamiento tópico con azoles durante siete días.",
    [
      "Es antibacteriano carbapenémico, no antifúngico.",
      "Se utiliza para vaginosis bacteriana o tricomoniasis, no candidiasis.",
      "Es antibacteriano, no antifúngico.",
      "Son AINE y no erradican Candida."
    ],
    "CDC · Vulvovaginal candidiasis",
    "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm/"
  ],
  [
    118,
    564,
    "Mujer en edad reproductiva con dolor pélvico agudo y posibilidad biológica de embarazo. ¿Qué determinación debe incluirse inicialmente?",
    [
      "Fosfatasa alcalina",
      "Prueba de embarazo (hCG, cuantitativa sérica según contexto)",
      "Transaminasas",
      "CEA",
      "Amilasemia"
    ],
    "B",
    "Es esencial valorar embarazo y riesgo de ectópico. La hCG se interpreta junto a clínica y ecografía transvaginal; un valor aislado no localiza la gestación ni excluye todas las urgencias.",
    [
      "Puede ser útil en enfermedad hepatobiliar, no descarta embarazo.",
      "Orientan a daño hepático, no determinan gestación.",
      "Es un marcador tumoral sin indicación universal en dolor agudo.",
      "Puede ayudar ante sospecha pancreática, no excluye ectópico."
    ],
    "NICE NG126 · Ectopic pregnancy and miscarriage",
    "https://www.nice.org.uk/guidance/ng126/chapter/symptoms-and-signs-of-ectopic-pregnancy-and-initial-assessment"
  ],
  [
    119,
    565,
    "Gestante de 26 semanas con cefalea, dolor en hipocondrio derecho, Hb 8 g/dL, bilirrubina 1,4, LDH 670, AST 182 y plaquetas 80.000. ¿Qué complicación debe sospecharse?",
    [
      "Embolia de líquido amniótico",
      "Muerte fetal con coagulopatía demostrada",
      "Desprendimiento placentario masivo",
      "Isoinmunización eritrocitaria fetal",
      "Síndrome HELLP, manifestación grave del espectro de preeclampsia"
    ],
    "E",
    "La elevación de LDH y bilirrubina sugiere hemólisis, junto con elevación de enzimas hepáticas y trombocitopenia: tríada HELLP. Puede presentarse sin hipertensión o proteinuria documentadas. Requiere evaluación urgente, confirmación de hemólisis y diagnóstico diferencial.",
    [
      "Suele presentarse con colapso respiratorio y circulatorio abrupto.",
      "No se informa muerte fetal ni pruebas que demuestren coagulación intravascular diseminada.",
      "Suele asociarse a dolor uterino y sangrado o hipertonía; no explica mejor el patrón HELLP.",
      "Causa anemia fetal, no la tríada materna descrita."
    ],
    "Guía DGGG/OEGGG/SGGG 2024 · Hypertensive disorders in pregnancy",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC12324857/"
  ],
  [
    119,
    567,
    "Gestante de 35 semanas con preeclampsia grave pese a tratamiento, PA 180/120, cefalea intensa, epigastralgia, oliguria, cérvix cerrado y registro fetal con variabilidad ausente y desaceleraciones tardías recurrentes. ¿Conducta?",
    [
      "Perfil biofísico y esperar",
      "Inducción prolongada tras aumentar medicación",
      "Esperar madurez pulmonar por amniocentesis",
      "Estabilización materna urgente y finalización por cesárea por compromiso fetal y parto vaginal no inminente",
      "Nitritos y diazepam con conducta expectante"
    ],
    "D",
    "La hipertensión grave refractaria y el deterioro maternofetal indican finalizar el embarazo tras estabilización inicial, sin esperar pruebas de madurez pulmonar. El registro fetal patológico con cérvix cerrado favorece cesárea urgente si no revierte con medidas iniciales.",
    [
      "Demora una resolución urgente.",
      "La inducción prolongada no es apropiada ante compromiso fetal persistente y parto no inminente.",
      "No se debe retrasar una finalización indicada.",
      "No trata adecuadamente la emergencia ni justifica esperar."
    ],
    "Guía DGGG/OEGGG/SGGG 2024 · Hypertensive disorders in pregnancy",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC12324857/"
  ],
  [
    120,
    568,
    "Según FIGO 2023, carcinoma endometrioide de endometrio grado 2, invasión miometrial mayor del 50% e infiltración del estroma cervical, sin extensión extrauterina ni invasión linfovascular sustancial ni modificación molecular de estadio. ¿Estadio?",
    [
      "IA",
      "IB",
      "IIA",
      "IIB",
      "III"
    ],
    "C",
    "En FIGO 2023 la invasión del estroma cervical por histología no agresiva corresponde a IIA en las condiciones especificadas. El enunciado histórico usaba una clasificación anterior; se actualizan las alternativas y datos necesarios.",
    [
      "IA no corresponde al compromiso cervical descrito.",
      "IB incluye invasión miometrial profunda sin otros criterios que eleven estadio.",
      "IIB requiere invasión linfovascular sustancial en histología no agresiva.",
      "III implica extensión regional extrauterina o ganglionar, no documentada."
    ],
    "FIGO 2023 staging of endometrial cancer",
    "https://pubmed.ncbi.nlm.nih.gov/37337978/"
  ],
  [
    120,
    569,
    "Paciente de 35 años tras mastectomía por carcinoma invasor de 2 cm, tres ganglios axilares positivos, receptores hormonales negativos. ¿Qué tratamiento sistémico adyuvante debe evaluarse prioritariamente?",
    [
      "Solo observación",
      "Radioterapia como único tratamiento sistémico",
      "Quimioterapia adyuvante, con evaluación de HER2 y terapias adicionales según subtipo",
      "Hormonoterapia como tratamiento exclusivo",
      "Castración quirúrgica"
    ],
    "C",
    "La afectación ganglionar y ausencia de receptores hormonales favorecen quimioterapia sistémica adyuvante, individualizada según HER2 y otros factores. La radioterapia posmastectomía también debe evaluarse según riesgo; no es una alternativa excluyente a la quimioterapia.",
    [
      "El riesgo de recaída justifica evaluación adyuvante activa.",
      "La radioterapia es locorregional, no sistémica, y puede estar indicada además.",
      "La ausencia de receptores hormonales no predice beneficio de hormonoterapia endocrina.",
      "La supresión ovárica no es tratamiento adecuado aislado para cáncer con receptores negativos."
    ],
    "NICE NG101 · Early and locally advanced breast cancer",
    "https://www.nice.org.uk/guidance/ng101/chapter/Recommendations"
  ],
  [
    120,
    570,
    "Gestante de 22 semanas con dos glucemias plasmáticas en ayunas de 148 y 152 mg/dL. ¿Conducta?",
    [
      "PTOG de 100 g obligatoria para confirmar",
      "PTOG de 75 g y luego 100 g",
      "Esperar tamizaje de semana 24–28",
      "Repetir ayuno recién a las 24–28 semanas",
      "Reconocer diabetes manifiesta detectada en embarazo e iniciar evaluación y tratamiento inmediato individualizado, incluida valoración de insulinoterapia"
    ],
    "E",
    "Dos valores en ayunas ≥126 mg/dL cumplen el umbral diagnóstico habitual de diabetes. No debe posponerse el tratamiento; requiere equipo obstétrico-diabetológico, nutrición, automonitoreo y frecuentemente insulina según perfil. No se limita a dieta.",
    [
      "No se necesita una sobrecarga para confirmar dos resultados en rango de diabetes.",
      "No aporta beneficio diagnóstico obligatorio.",
      "El tamizaje posterior no corresponde cuando ya hay hiperglucemia diagnóstica.",
      "Retrasa el tratamiento de una hiperglucemia importante."
    ],
    "ADA Standards of Care 2026 · Diabetes in pregnancy",
    "https://doi.org/10.2337/dc26-s015"
  ],
  [
    120,
    572,
    "¿Cuál afirmación sobre fisiología del sueño es falsa?",
    [
      "REM representa alrededor de 20–25% del sueño adulto",
      "El sueño profundo N3 puede reducirse con la edad",
      "REM y no REM se alternan cíclicamente",
      "El sueño de ondas lentas se clasifica actualmente como N3",
      "REM ocupa menos de 10% del sueño del recién nacido"
    ],
    "E",
    "En recién nacidos el sueño activo/REM representa aproximadamente la mitad del sueño, no menos de 10%. Se moderniza la antigua clasificación de etapas 3 y 4, agrupadas actualmente en N3.",
    [
      "Es una proporción habitual aproximada.",
      "El sueño profundo suele disminuir en edad avanzada.",
      "La organización cíclica es un rasgo normal, con duración variable.",
      "N3 corresponde al sueño de ondas lentas en la clasificación moderna."
    ],
    "NHLBI · Sleep stages; AAP · Stages of newborn sleep",
    "https://www.healthychildren.org/english/ages-stages/baby/sleep/pages/phases-of-sleep.aspx"
  ],
  [
    121,
    573,
    "En un niño con sospecha de ITU, ¿qué crecimiento de un uropatógeno en muestra obtenida por punción suprapúbica es potencialmente significativo?",
    [
      "Solo ≥100.000 UFC/mL",
      "Solo ≥10.000",
      "Solo ≥1.000",
      "Solo ≥100",
      "Cualquier crecimiento de un uropatógeno, interpretado con clínica y calidad de muestra"
    ],
    "E",
    "La aspiración suprapúbica evita contaminación uretral, por lo que cualquier crecimiento de un patógeno puede ser significativo. Interpretar con síntomas, piuria y microbiología, especialmente si se trata de flora cutánea.",
    [
      "El umbral clásico de chorro medio no se aplica automáticamente a aspiración.",
      "Puede haber ITU con recuento menor.",
      "No es umbral obligatorio para aspiración.",
      "Incluso recuentos menores pueden ser relevantes."
    ],
    "Canadian Paediatric Society · Urinary tract infection in infants and children",
    "https://academic.oup.com/pch/article/19/6/315/2647459"
  ],
  [
    121,
    575,
    "¿Cuál es un patógeno clásico asociado a infecciones relacionadas con la atención sanitaria, sin ser exclusivo del hospital?",
    [
      "Neumococo resistente a penicilina",
      "E. coli resistente a ciprofloxacino",
      "Staphylococcus aureus resistente a meticilina (SARM)",
      "Streptococcus pyogenes productor de exotoxinas",
      "Estreptococo betahemolítico sin mayor especificación"
    ],
    "C",
    "SARM es un patógeno relevante en infecciones hospitalarias y vigilancia sanitaria; también existe SARM comunitario. El enunciado no permite identificar el origen de una infección únicamente por resistencia.",
    [
      "Puede encontrarse en la comunidad; no es el ejemplo clásico de este grupo.",
      "Puede ser comunitario o sanitario; la resistencia aislada no demuestra origen hospitalario.",
      "Puede causar infecciones graves y brotes, pero no es el ejemplo clásico de vigilancia de resistencia hospitalaria entre las opciones.",
      "Es una categoría amplia y no indica origen nosocomial."
    ],
    "CDC · MRSA in healthcare settings",
    "https://www.cdc.gov/mrsa/hcp/clinical-overview/"
  ],
  [
    121,
    576,
    "¿Cuál es el denominador de la razón de mortalidad materna utilizada por la OMS?",
    [
      "Mujeres de 15 a 49 años",
      "Total de mujeres embarazadas",
      "Nacidos vivos en el mismo período",
      "Nacidos vivos y muertos",
      "Población femenina total"
    ],
    "C",
    "La razón de mortalidad materna expresa muertes maternas por cada 100.000 nacidos vivos del mismo período. Se distingue de la tasa de mortalidad materna, que utiliza población femenina en edad reproductiva.",
    [
      "Se relaciona con una tasa poblacional, no con la razón solicitada.",
      "No es el denominador estandarizado de la OMS.",
      "El indicador utiliza nacidos vivos, no mortinatos.",
      "No corresponde al denominador de esta razón."
    ],
    "OMS · Maternal mortality ratio",
    "https://data.who.int/indicators/i/AC597B1"
  ],
  [
    122,
    580,
    "¿Qué vaso se lesiona clásicamente en el hematoma epidural craneal traumático asociado a fractura temporal?",
    [
      "Venas puente",
      "Vena meníngea media",
      "Arterias comunicantes cerebrales",
      "Arteria meníngea media",
      "Vasos intraparenquimatosos"
    ],
    "D",
    "El hematoma epidural se acumula entre cráneo y duramadre; clásicamente se debe a lesión de arteria meníngea media. También existen hematomas epidurales de origen venoso.",
    [
      "Su ruptura se asocia típicamente a hematoma subdural.",
      "Puede existir origen venoso, pero no es el vaso arterial clásico de fractura temporal.",
      "Se relacionan con otras lesiones vasculares, no con el patrón típico epidural.",
      "El sangrado intraparenquimatoso está dentro del tejido cerebral."
    ],
    "StatPearls · Epidural hematoma",
    "https://www.ncbi.nlm.nih.gov/sites/books/NBK518982/"
  ],
  [
    122,
    581,
    "¿En cuál de estas infecciones no debe utilizarse trimetoprima-sulfametoxazol como tratamiento estándar para erradicación del agente?",
    [
      "Neumonía por Pneumocystis jirovecii",
      "Nocardiosis susceptible",
      "Faringitis por Streptococcus pyogenes",
      "Infección urinaria por bacteria susceptible en contexto apropiado",
      "Infección cutánea purulenta por SARM susceptible"
    ],
    "C",
    "La faringitis estreptocócica confirmada se trata preferentemente con penicilina o amoxicilina; TMP-SMX no se recomienda para erradicar estreptococo faríngeo. Se sustituyen alternativas antiguas ambiguas por indicaciones dependientes de susceptibilidad.",
    [
      "Es terapia de elección habitual para neumocistosis.",
      "Es una opción importante en nocardiosis según especie y sensibilidad.",
      "Puede ser apropiado según susceptibilidad, localización y contraindicaciones.",
      "Puede ser una opción cuando se requiere antibiótico activo frente a SARM; el drenaje es fundamental en abscesos."
    ],
    "CDC · Clinical guidance for group A streptococcal pharyngitis",
    "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"
  ],
  [
    123,
    585,
    "Paciente con cierre angular agudo primario por bloqueo pupilar. ¿Cuál de estas medidas puede agravar el cuadro y debe evitarse?",
    [
      "Pilocarpina cuando se haya reducido suficientemente la presión intraocular",
      "Atropina",
      "Manitol IV cuando esté indicado",
      "Acetazolamida si no está contraindicada",
      "Iridotomía periférica láser"
    ],
    "B",
    "La atropina provoca midriasis, que puede exacerbar el bloqueo pupilar en un ángulo estrecho. Es una urgencia oftalmológica que requiere reducción rápida de la presión e intervención definitiva según mecanismo.",
    [
      "Puede ser útil tras reducir la presión en bloqueo pupilar; no en todos los mecanismos de cierre angular.",
      "Es opción hiperosmótica seleccionada según gravedad y contraindicaciones.",
      "Reduce producción de humor acuoso.",
      "Es el tratamiento definitivo frecuente del bloqueo pupilar."
    ],
    "Merck Manual · Angle-closure glaucoma",
    "https://www.merckmanuals.com/professional/eye-disorders/glaucoma/angle-closure-glaucoma"
  ],
  [
    123,
    586,
    "Joven con diarrea prolongada, meteorismo y exposición a agua no segura. ¿Qué parásito es más compatible?",
    [
      "Giardia duodenalis (lamblia)",
      "Ascaris lumbricoides",
      "Enterobius vermicularis",
      "Taenia saginata",
      "Toxocara canis"
    ],
    "A",
    "Giardia es un protozoo intestinal transmitido por vía fecal-oral que puede provocar diarrea, distensión y malabsorción. Confirmar según disponibilidad con detección antigénica, molecular o examen de heces.",
    [
      "Puede causar síntomas abdominales u obstrucción, pero no es el patrón típico de diarrea prolongada con meteorismo.",
      "Predomina prurito perianal nocturno.",
      "Puede causar molestias digestivas, pero no el cuadro característico de giardiasis.",
      "En humanos causa larva migrans visceral u ocular, no una parasitosis intestinal adulta típica."
    ],
    "CDC · Symptoms of Giardia infection",
    "https://www.cdc.gov/giardia/signs-symptoms/"
  ],
  [
    104,
    506,
    "Paciente con síntomas de hipotiroidismo, TSH elevada y T4 libre disminuida. ¿Interpretación?",
    [
      "Función tiroidea normal",
      "Hipotiroidismo central secundario",
      "Hipotiroidismo primario manifiesto",
      "Hipertiroidismo terciario",
      "Hipertiroidismo primario"
    ],
    "C",
    "La disminución de producción tiroidea de T4 reduce retroalimentación negativa y eleva TSH. El diagnóstico de hipotiroidismo primario manifiesto se basa en TSH elevada y T4 libre baja.",
    [
      "La T4 libre baja con TSH elevada es anormal.",
      "En el hipotiroidismo central la TSH es baja o inapropiadamente normal, aunque ocasionalmente puede estar levemente elevada.",
      "La T4 libre baja no caracteriza hipertiroidismo.",
      "Habitualmente presenta TSH suprimida y hormonas tiroideas elevadas."
    ],
    "American Thyroid Association · Thyroid Function Tests",
    "https://www.thyroid.org/thyroid-function-tests/"
  ],
  [
    111,
    533,
    "Paciente con estenosis mitral reumática que desarrolla fibrilación auricular. ¿Qué signo desaparece específicamente por pérdida de contracción auricular organizada?",
    [
      "Primer ruido intenso",
      "Desdoblamiento del segundo ruido",
      "Soplo diastólico de llenado",
      "Chasquido de apertura mitral",
      "Onda a del pulso venoso yugular"
    ],
    "E",
    "La onda a refleja contracción auricular derecha. En FA se pierde la contracción organizada y desaparece esa onda; también se pierde el refuerzo presistólico del soplo mitral cuando no hay contracción auricular efectiva.",
    [
      "Puede persistir según movilidad valvular; su intensidad varía.",
      "Depende de fenómenos ventriculares y respiratorios; no desaparece específicamente por FA.",
      "El gradiente de llenado diastólico puede persistir.",
      "Depende de la apertura de la válvula estenótica y no de contracción auricular."
    ],
    "Merck Manual Professional · Atrial fibrillation",
    "https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-fibrillation?autoredirectid=20568"
  ],
  [
    112,
    539,
    "Paciente de 70 años con dolor súbito basal torácico que aumenta con inspiración profunda y tos, disminuye al contener la respiración y se acompaña de frote pleural. ¿Cómo se clasifica el dolor?",
    [
      "Precordialgia anginosa típica",
      "Precordialgia atípica sin caracterización",
      "Dolor visceral torácico como clasificación específica",
      "Dolor pleurítico",
      "Dolor esplénico"
    ],
    "D",
    "El dolor de pleura parietal se exacerba con los movimientos respiratorios y puede acompañarse de frote por inflamación pleural. Identificar el síndrome no excluye TEP, neumonía, neumotórax u otras urgencias; evaluar etiología.",
    [
      "La angina típicamente no varía con inspiración o tos.",
      "Es una descripción inespecífica frente al patrón respiratorio y frote.",
      "No identifica el origen pleural parietal sugerido.",
      "El dolor esplénico puede irradiar al hombro pero no explica adecuadamente el frote pleural."
    ],
    "StatPearls · Pleurisy",
    "https://www.ncbi.nlm.nih.gov/books/NBK558958/"
  ],
  [
    113,
    543,
    "Mujer de 42 años con dolor irradiado por cara posterior del miembro inferior izquierdo y abolición del reflejo aquíleo ipsilateral. ¿Diagnóstico más probable entre estas opciones?",
    [
      "Escoliosis idiopática toracolumbar",
      "Enfermedad de Pott en L1",
      "Hernia discal posterolateral L5–S1 con radiculopatía S1",
      "Espondilitis infecciosa",
      "Enfermedad de Scheuermann"
    ],
    "C",
    "El reflejo aquíleo depende principalmente de S1; la irradiación posterior del miembro inferior y su abolición orientan a radiculopatía S1, frecuentemente por hernia L5–S1. Evaluar déficit motor, sensibilidad y signos de alarma.",
    [
      "No explica tan específicamente la radiculopatía S1 aguda.",
      "Una lesión infecciosa en L1 no es la localización típica de compresión radicular S1 aislada.",
      "Puede causar dolor y compromiso neurológico, pero el caso no aporta fiebre ni otros indicios de infección.",
      "Es una alteración estructural juvenil de la columna, generalmente cifótica, no este patrón radicular."
    ],
    "Merck Manual Professional · Lumbosacral radiculopathy",
    "https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbosacral-radiculopathy"
  ],
  [
    114,
    546,
    "Motociclista de 32 años inconsciente después de colisión, PA 80/60, FC 120, FR 34, sin hemorragia externa visible. Sin signos clínicos que indiquen específicamente una causa obstructiva, ¿qué causa de shock debe buscarse prioritariamente?",
    [
      "Hematoma epidural aislado",
      "Lesión medular con shock neurogénico como primera hipótesis",
      "Hemorragia interna torácica o abdominal, sin excluir pelvis y retroperitoneo",
      "Dolor aislado",
      "Hemorragia externa demostrada"
    ],
    "C",
    "La hipotensión y taquicardia postraumáticas obligan a sospechar hemorragia oculta y evaluar simultáneamente otras causas letales, con enfoque ABCDE y control urgente del sangrado. La ausencia de heridas externas no excluye hipovolemia.",
    [
      "El traumatismo craneal aislado raramente explica shock hemorrágico en adultos; no debe ignorarse sangrado extracraneal.",
      "El shock neurogénico clásico presenta vasodilatación y frecuencia cardíaca relativamente baja; es diferencial, no la hipótesis principal.",
      "No explica adecuadamente la hipotensión marcada postraumática.",
      "El enunciado niega evidencia de pérdida externa; buscar compartimentos ocultos."
    ],
    "Merck Manual Professional · Shock",
    "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  ],
  [
    115,
    548,
    "Paciente de 45 años con antecedente familiar de poliquistosis renal, cefalea aguda, diplopía y ptosis derecha de inicio reciente. ¿Qué diagnóstico peligroso debe excluirse prioritariamente?",
    [
      "Neuropatía oftalmopléjica recurrente",
      "Arteritis de células gigantes",
      "Cefalea en racimos",
      "Aneurisma de arteria comunicante posterior",
      "Tumor pineal"
    ],
    "D",
    "Una parálisis aguda dolorosa del III par puede deberse a compresión por aneurisma de comunicante posterior, aun sin midriasis. Requiere evaluación neurovascular urgente; la asociación con poliquistosis renal aumenta preocupación, pero el antecedente familiar no confirma enfermedad en el paciente.",
    [
      "Es diagnóstico de exclusión después de descartar aneurisma y otras lesiones.",
      "Es menos habitual antes de 50 años y no explica mejor la parálisis del III.",
      "Puede producir ptosis por síndrome de Horner, pero no explica una parálisis oculomotora típica.",
      "Suele causar síndrome de mesencéfalo dorsal o hidrocefalia, no el cuadro vascular agudo típico."
    ],
    "Merck Manual Professional · Third cranial nerve disorders",
    "https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/third-cranial-nerve-oculomotor-disorders"
  ],
  [
    116,
    555,
    "Infarto inferior con hipotensión e hipoperfusión, sospecha de infarto de VD, presión de enclavamiento pulmonar de 4 mmHg, sin edema pulmonar y evaluación clínica/ecográfica que no sugiere sobrecarga derecha significativa. ¿Qué medida hemodinámica inicial puede considerarse mientras se organiza reperfusión urgente?",
    [
      "Pequeño bolo de cristaloide IV con reevaluación inmediata",
      "Digoxina IV de rutina",
      "Noradrenalina como única intervención sin valorar precarga",
      "Dopamina de rutina",
      "Balón intraaórtico rutinario"
    ],
    "A",
    "En infarto de VD con precarga insuficiente puede considerarse una prueba cautelosa de volumen, con reevaluación inmediata de perfusión, presión y congestión. La presión auricular derecha original de 11 mmHg exige especial cautela; se explicita ausencia de sobrecarga para evitar recomendar líquidos indiscriminadamente. Si persiste shock, valorar vasopresor/inotrópico. La reperfusión es prioritaria.",
    [
      "No es tratamiento inicial habitual del shock por infarto de VD.",
      "Puede ser necesaria en hipotensión persistente, pero no sustituye evaluación de precarga ni reperfusión.",
      "No se prefiere rutinariamente por riesgo arrítmico.",
      "No se recomienda como soporte rutinario sin indicación seleccionada."
    ],
    "Acute right ventricular failure: pathophysiology, aetiology, assessment, and management (2025)",
    "https://doi.org/10.1093/eurheartj/ehaf215"
  ]
];
const qs=window.LUTIPS_QUESTIONS,rs=window.LUTIPS_REVIEWS;
const keys=new Set(rs.map(r=>r.questionId||r.page+':'+r.n)),added=[];
for(const [page,n,stem,options,answer,why,reasons,source,url] of rows){
 const candidates=qs.filter(q=>q.page===page&&q.number===n);
 if(candidates.length!==1)continue;
 const q=candidates[0];if(keys.has(q.id)||keys.has(page+':'+n))continue;
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 rs.push({page,n,questionId:q.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-03',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote24',originalReview:{stem:q.stem,options:q.options.length?q.options:[q.original],why:'Transcripción histórica conservada; versión de estudio con criterios explícitos y corrección de ambigüedades cuando corresponde.'}});
 keys.add(q.id);added.push(q.id);
}
window.LUTIPS_BATCH24=added;
})();
