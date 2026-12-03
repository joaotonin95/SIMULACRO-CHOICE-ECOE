// Lote 26: fuentes clínicas verificadas, 03/12/2026.
(function(){'use strict';
const rows=[
  [
    131,
    619,
    "¿En qué edad es más frecuente el exantema súbito (roséola infantil)?",
    [
      "Menores de 3 meses",
      "Entre 6 meses y 2 años",
      "Escolares de 6–12 años",
      "Adolescentes"
    ],
    "B",
    "La primoinfección por HHV-6B (y ocasionalmente HHV-7) predomina en la primera infancia. Es típico que aparezca exantema al ceder la fiebre alta; el intervalo de 6 meses a 2 años representa la edad habitual, aunque puede ocurrir hasta los 3 años y fuera de ese rango.",
    [
      "No es el grupo de mayor incidencia.",
      "La mayoría ya adquirió inmunidad en la primera infancia.",
      "No constituye la presentación etaria habitual."
    ],
    "Merck Manual · Roseola infantum",
    "https://www.merckmanuals.com/home/children-s-health-issues/viral-infections-in-infants-and-children/roseola-infantum"
  ],
  [
    131,
    620,
    "Niño con extensa piel eritematosa dolorosa, desprendimiento epidérmico superior al 30% de superficie corporal, erosiones mucosas y signo de Nikolsky positivo. ¿Diagnóstico más probable?",
    [
      "Escabiosis",
      "Eritema infeccioso por parvovirus B19",
      "Necrólisis epidérmica tóxica",
      "Enfermedad mano-pie-boca típica"
    ],
    "C",
    "La necrólisis epidérmica tóxica causa necrosis y desprendimiento epidérmico extenso con afectación mucosa. Nikolsky positivo no es patognomónico: también puede observarse en síndrome estafilocócico de piel escaldada, entre otros. Se añaden datos para distinguir el cuadro.",
    [
      "Suele producir prurito, surcos y pápulas, no desprendimiento epidérmico extenso.",
      "Predomina exantema malar y reticulado, no necrosis epidérmica extensa.",
      "Predominan lesiones vesiculares acrales y orales, sin el patrón típico de NET."
    ],
    "Merck Manual Professional · Stevens-Johnson syndrome and TEN",
    "https://www.merckmanuals.com/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/stevens-johnson-syndrome-sjs-and-toxic-epidermal-necrolysis-ten?query=sjs"
  ],
  [
    131,
    621,
    "¿Cuál de los siguientes NO es un factor de riesgo establecido de displasia del desarrollo de cadera?",
    [
      "Sexo femenino",
      "Presentación pelviana",
      "Polihidramnios",
      "Antecedente familiar de displasia"
    ],
    "C",
    "Presentación pelviana, sexo femenino y antecedentes familiares se asocian a mayor riesgo. La asociación descrita con volumen de líquido amniótico corresponde a oligohidramnios, no polihidramnios. Se reemplaza la alternativa histórica ambigua sobre desproporción fetopélvica.",
    [
      "Aumenta el riesgo en estudios agrupados.",
      "Es un factor de riesgo importante.",
      "El antecedente familiar de primer grado aumenta el riesgo."
    ],
    "Risk Factors for Developmental Dysplasia of the Hip Before 3 Months of Age: A Meta-Analysis (2025)",
    "https://pubmed.ncbi.nlm.nih.gov/39853978/"
  ],
  [
    131,
    623,
    "Según la definición argentina vigente para vigilancia de enfermedad tipo influenza (ETI), ¿qué cuadro cumple criterio clínico?",
    [
      "Infección respiratoria con taquipnea obligatoria",
      "Infección respiratoria aguda con fiebre ≥38 °C, tos e inicio dentro de los últimos 10 días",
      "Fiebre con hemoptisis obligatoria",
      "Fiebre con sibilancias obligatorias"
    ],
    "B",
    "La vigilancia argentina y la definición de OMS utilizan fiebre, tos y comienzo reciente. El criterio no confirma influenza mediante laboratorio. Se actualiza la definición histórica de fiebre súbita y tos o dolor de garganta.",
    [
      "No exige taquipnea; su presencia puede indicar otro síndrome o gravedad.",
      "La hemoptisis no es requisito de ETI.",
      "Las sibilancias no forman parte de la definición obligatoria."
    ],
    "Ministerio de Salud de Argentina · Boletín Epidemiológico Nacional SE 46 (2026)",
    "https://www.argentina.gob.ar/noticias/actualizacion-del-boletin-epidemiologico-nacional-de-la-semana-ndeg-46"
  ],
  [
    132,
    625,
    "Niño de 6 años recibió inmunoglobulina antirrábica humana IM 20 UI/kg hace un mes. Debe recibir DPT, IPV y triple viral. Según los intervalos de CDC para productos con anticuerpos, ¿qué conducta corresponde?",
    [
      "Diferir todas las vacunas un mes",
      "Administrar todas ahora sin considerar inmunoglobulina",
      "Diferir todas seis meses",
      "Administrar DPT e IPV y diferir triple viral hasta completar cuatro meses desde la inmunoglobulina"
    ],
    "D",
    "La inmunoglobulina antirrábica humana puede interferir con la respuesta a la vacuna triple viral; CDC indica cuatro meses de intervalo con la dosis especificada. Las vacunas no vivas DPT e IPV no requieren esa espera. Verificar producto y normativa local.",
    [
      "No es necesario posponer vacunas inactivadas.",
      "No respeta el intervalo para triple viral.",
      "No corresponde suspender todo el esquema ni aplicar seis meses de manera universal."
    ],
    "CDC · Timing and Spacing of Immunobiologics, table 3-6",
    "https://www.cdc.gov/vaccines/hcp/imz-best-practices/timing-spacing-immunobiologics.html"
  ],
  [
    132,
    626,
    "Varón de 34 años con dispepsia de un mes, sin signos de alarma ni factores especiales de riesgo de cáncer gástrico. ¿Conducta inicial recomendada?",
    [
      "Endoscopia obligatoria en todos",
      "Antácidos y procinéticos sin evaluación adicional",
      "Promover cesación tabáquica, investigar H. pylori con prueba de infección activa no invasiva y tratar si es positiva",
      "Solo antiácidos durante un mes"
    ],
    "C",
    "En menores de 60 años con dispepsia no investigada se recomienda prueba no invasiva de H. pylori y tratamiento si positiva. Preferir antígeno fecal o prueba de aliento frente a serología, que no diferencia bien infección activa de pasada. Si es negativa o persisten síntomas, valorar IBP. Individualizar endoscopia por riesgo y signos de alarma.",
    [
      "No es obligatoria en un adulto joven sin alto riesgo.",
      "Los procinéticos no constituyen el primer paso estándar sin valorar H. pylori.",
      "El alivio sintomático aislado omite la estrategia diagnóstica y terapéutica preferente."
    ],
    "ACG/CAG · Clinical Guideline: Management of Dyspepsia",
    "https://pubmed.ncbi.nlm.nih.gov/28631728/"
  ],
  [
    132,
    627,
    "Mujer de 33 años con placas eritematoescamosas en codos, rodillas y cuero cabelludo; biopsia con acantosis regular, paraqueratosis y neutrófilos en estrato córneo. ¿Diagnóstico más probable?",
    [
      "Erisipela",
      "Psoriasis",
      "Eccema",
      "Liquen plano"
    ],
    "B",
    "La distribución extensora y la combinación histológica de hiperplasia psoriasiforme, paraqueratosis y microabscesos de Munro favorecen psoriasis. La correlación clínica e histológica es importante.",
    [
      "Es una infección dérmica aguda con eritema, calor y dolor, no placas descamativas crónicas típicas.",
      "El patrón histológico clásico del eccema es espongiosis.",
      "Predomina dermatitis de interfase con infiltrado liquenoide y cambios de capa basal."
    ],
    "StatPearls · Plaque Psoriasis",
    "https://www.ncbi.nlm.nih.gov/books/NBK430879/"
  ],
  [
    133,
    629,
    "Niño de 2 años no vacunado contra sarampión, con fiebre de 40 °C, tos, rinorrea, conjuntivitis y exantema maculopapular que comienza en rostro y región retroauricular y desciende al tronco. ¿Diagnóstico más probable?",
    [
      "Rubéola",
      "Varicela",
      "Sarampión",
      "Exantema súbito"
    ],
    "C",
    "La fiebre elevada, pródromo respiratorio con conjuntivitis y progresión cefalocaudal del exantema son característicos de sarampión. Ante sospecha, aislamiento respiratorio por vía aérea, notificación urgente y confirmación de laboratorio según protocolo local.",
    [
      "Suele ser más leve y acompañarse de adenopatías retroauriculares u occipitales.",
      "Predominan vesículas en distintos estadios evolutivos.",
      "El exantema suele aparecer después de la defervescencia, inicialmente en tronco."
    ],
    "CDC · Clinical Overview of Measles",
    "https://www.cdc.gov/measles/hcp/clinical-overview/"
  ],
  [
    133,
    630,
    "Mujer de 31 años con implantes mamarios de silicona y sospecha clínica de rotura intracapsular. ¿Qué método permite evaluar específicamente la integridad del implante entre estas opciones?",
    [
      "RM mamaria sin contraste intravenoso",
      "Punción con aguja fina como única prueba de integridad",
      "Mamografía con tomosíntesis como mejor prueba de rotura intracapsular",
      "TC de tórax de rutina"
    ],
    "A",
    "ACR 2025 considera apropiada la RM sin contraste en sospecha de complicación de implantes de silicona; la ecografía también puede ser apropiada. Si existen adenopatías o sospecha de seroma tardío o neoplasia asociada a implantes, se requieren evaluación adicional y ecografía, con toma de muestra según hallazgos.",
    [
      "No evalúa sistemáticamente la integridad de la envoltura.",
      "Puede evaluar tejido mamario y algunas roturas extracapsulares, pero no es el método óptimo específico para rotura intracapsular.",
      "No se indica rutinariamente para determinar integridad de silicona."
    ],
    "ACR Appropriateness Criteria · Breast Implant Evaluation, Update 2025",
    "https://pubmed.ncbi.nlm.nih.gov/41711626/"
  ],
  [
    133,
    632,
    "Varón de 69 años previamente sano con tos mucopurulenta de tres días, FR 18, FC 88, temperatura oral <38 °C, saturación normal, sin focalidad pulmonar ni deterioro general. Tras evaluación clínica no hay sospecha de neumonía ni otra infección bacteriana. ¿Conducta?",
    [
      "Tratamiento sintomático, pautas de alarma y seguimiento",
      "Macrólido empírico sistemático",
      "Internación y amoxicilina-clavulánico obligatorios",
      "Radiografía obligatoria en todos los casos"
    ],
    "A",
    "La bronquitis aguda no complicada generalmente es viral; el color del esputo no demuestra etiología bacteriana. No se recomiendan antibióticos sistemáticos. En adultos mayores considerar umbral más bajo para imagen si hay duda clínica o evolución desfavorable.",
    [
      "No está indicado en bronquitis no complicada sin sospecha de pertussis u otra infección tratable.",
      "No se aportan criterios de internación ni indicación antibiótica.",
      "La necesidad de radiografía depende de sospecha de neumonía u otra patología, no del esputo purulento aislado."
    ],
    "CDC · Outpatient Clinical Care for Adults",
    "https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html"
  ],
  [
    134,
    633,
    "Niño sano de 3 años y 3 meses, sin factores de riesgo, con presión arterial menor del percentil 90 para edad, sexo y talla. ¿Cuándo repetir el control?",
    [
      "Anualmente en controles de salud",
      "No medir presión arterial en la infancia",
      "Cada seis meses obligatoriamente",
      "Dieta hiposódica terapéutica y control bienal"
    ],
    "A",
    "AAP recomienda medición anual desde los 3 años en niños sanos y medición en cada encuentro en grupos de riesgo específicos. Los percentiles se interpretan según edad, sexo y talla, no exclusivamente peso o IMC.",
    [
      "El tamizaje está indicado desde los tres años.",
      "No se exige esa frecuencia con presión normal y ausencia de riesgo.",
      "No corresponde tratar hipertensión inexistente ni espaciar el tamizaje a dos años."
    ],
    "AAP · Clinical Practice Guideline for Screening and Management of High BP in Children and Adolescents",
    "https://publications.aap.org/pediatrics/article/140/3/e20171904/38358"
  ],
  [
    134,
    634,
    "Varón de 65 años con dolor isquémico de 4 horas y supradesnivel ST en DI, aVL y V1–V6, diagnóstico de IAM con elevación del ST, sin sospecha clínica de disección aórtica y con posibilidad de angioplastia primaria dentro del tiempo recomendado. ¿Estrategia de reperfusión?",
    [
      "Nitroglicerina, antiagregación y estatina sin reperfusión",
      "Betabloqueante, aspirina y enoxaparina sin reperfusión",
      "Fibrinólisis como estrategia preferida aunque la angioplastia esté disponible a tiempo",
      "Intervención coronaria percutánea primaria urgente"
    ],
    "D",
    "La angioplastia primaria es preferible si puede efectuarse oportunamente, con objetivo de primer contacto a dispositivo ≤90 min en centro con PCI y ≤120 min cuando requiere traslado. Si no puede alcanzarse ese plazo, considerar fibrinólisis en presentación temprana sin contraindicaciones. El tratamiento antitrombótico y otras medidas complementan reperfusión.",
    [
      "No resuelve la oclusión; nitratos además requieren valorar hipotensión.",
      "No sustituye reperfusión y el betabloqueante puede estar contraindicado si hay inestabilidad.",
      "Se considera cuando la angioplastia no puede realizarse a tiempo y no hay contraindicaciones."
    ],
    "ACC/AHA/ACEP/NAEMSP/SCAI · Acute Coronary Syndromes Guideline 2025",
    "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309"
  ],
  [
    134,
    636,
    "¿Qué hallazgo de laboratorio se observa frecuentemente en dengue?",
    [
      "Trombofilia",
      "Trombocitopenia",
      "Eosinofilia",
      "Anisocitosis como marcador característico"
    ],
    "B",
    "Son frecuentes trombocitopenia, leucopenia y elevación de transaminasas. El aumento progresivo del hematocrito con descenso plaquetario puede sugerir fuga plasmática; valorar signos de alarma, fase clínica y evolución, no solo un recuento.",
    [
      "No constituye el hallazgo hematológico típico.",
      "La eosinofilia no es característica.",
      "La variación del tamaño eritrocitario no es un marcador típico de dengue."
    ],
    "CDC · Clinical Features of Dengue",
    "https://www.cdc.gov/dengue/hcp/clinical-signs/"
  ],
  [
    134,
    637,
    "Niño de 3 años sin vacunación documentada, con tos paroxística, gallo inspiratorio al final de los accesos y vómitos postusivos, sin fiebre alta persistente. ¿Diagnóstico más probable?",
    [
      "Reflujo gastroesofágico",
      "Bronquiolitis por adenovirus",
      "Coqueluche (tos ferina)",
      "Neumonía por Haemophilus influenzae"
    ],
    "C",
    "Los accesos de tos seguidos de gallo inspiratorio y vómitos son típicos de la fase paroxística de infección por Bordetella pertussis. Se aclara que el ruido inspiratorio ocurre tras la tos, no un estridor persistente. Evaluar gravedad, confirmación, aislamiento y manejo de contactos según protocolo.",
    [
      "No explica mejor la secuencia típica de paroxismos y gallo.",
      "Predomina en menores de dos años y produce signos de obstrucción de vía aérea inferior.",
      "Suele presentar fiebre, taquipnea o focalidad respiratoria y no ese patrón clásico."
    ],
    "CDC · Clinical Features of Pertussis",
    "https://www.cdc.gov/pertussis/hcp/clinical-signs/"
  ],
  [
    135,
    638,
    "¿Cuál es un criterio diagnóstico central de anorexia nerviosa según DSM-5-TR?",
    [
      "Amenorrea obligatoria",
      "Conductas purgativas obligatorias",
      "Restricción de ingesta energética que conduce a peso significativamente bajo",
      "Depresión obligatoria"
    ],
    "C",
    "El diagnóstico requiere restricción con peso significativamente bajo, temor intenso a aumentar de peso o conductas que impiden aumentarlo, y alteración de percepción o valoración del peso/figura o falta de reconocimiento de gravedad. La amenorrea dejó de ser requisito.",
    [
      "Puede aparecer, pero no es obligatoria.",
      "Puede existir subtipo restrictivo sin purgas.",
      "La depresión puede coexistir, pero no es criterio indispensable."
    ],
    "Merck Manual Professional · Anorexia nerviosa, criterios DSM-5-TR",
    "https://www.merckmanuals.com/es-us/professional/trastornos-psiqui%C3%A1tricos/trastornos-de-la-alimentaci%C3%B3n-y-de-la-ingesta-de-alimentos/anorexia-nerviosa"
  ],
  [
    135,
    639,
    "Mujer de 26 años con mastalgia cíclica bilateral y pequeños nódulos palpables. ¿Hipótesis inicial y estudio de imagen más apropiado?",
    [
      "Cambios fibroquísticos; mamografía como primer estudio obligatorio",
      "Cambios fibroquísticos como hipótesis; ecografía mamaria dirigida a los hallazgos palpables",
      "Tumor phyllodes confirmado; biopsia inmediata sin evaluación de imagen",
      "Tumor phyllodes confirmado; marcadores tumorales"
    ],
    "B",
    "La mastalgia cíclica bilateral y nodularidad sugieren cambios benignos, pero no permiten diagnóstico definitivo. Para masas palpables en menores de 30 años se prefiere ecografía inicial. Si hay signos sospechosos o discordancia clínico-radiológica, completar estudio y biopsia según indicación.",
    [
      "La mamografía no es la primera prueba rutinaria en menores de 30 años con masa palpable.",
      "No se puede afirmar tumor phyllodes a partir de esta clínica.",
      "Los marcadores séricos no son estudio inicial apropiado para masa mamaria."
    ],
    "ACR · Appropriateness Criteria: Palpable Breast Masses",
    "https://acsearch.acr.org/docs/69495/Narrative"
  ],
  [
    135,
    641,
    "Lactante con consultas repetidas, síntomas incongruentes y episodios que parecen vincularse a la presencia del cuidador. ¿Qué hipótesis de protección infantil debe investigarse, sin darla por confirmada?",
    [
      "Trastorno de comprensión del niño",
      "Trastorno facticio impuesto a sí mismo por el lactante",
      "Posible maltrato médico infantil por fabricación o inducción de enfermedad por un cuidador",
      "Iatrogenia como única explicación"
    ],
    "C",
    "El patrón obliga a considerar fabricación o inducción de enfermedad por un cuidador, una forma de maltrato infantil. No basta para diagnosticar al cuidador. Priorizar seguridad, evaluación multidisciplinaria, documentación objetiva y notificación según ley/protocolo, sin dejar de investigar enfermedad real.",
    [
      "No explica la discordancia clínica descrita.",
      "El concepto de trastorno facticio impuesto a otro se refiere a la conducta del cuidador, no del lactante.",
      "Las intervenciones médicas pueden causar daño secundario, pero no excluyen la necesidad de investigar posible abuso."
    ],
    "Merck Manual Professional · Overview of child maltreatment",
    "https://www.merckmanuals.com/professional/pediatrics/child-maltreatment/overview-of-child-maltreatment"
  ],
  [
    136,
    643,
    "Mujer de 30 años no gestante con cistitis aguda no complicada, sin fiebre ni dolor lumbar, función renal adecuada. ¿Qué antibiótico es opción de primera línea entre estas alternativas, cuando la resistencia local a TMP-SMX es <20% y no existen contraindicaciones?",
    [
      "Ciprofloxacina",
      "Norfloxacina",
      "Cefalexina como elección universal",
      "Trimetoprima-sulfametoxazol"
    ],
    "D",
    "TMP-SMX es una opción de primera línea cuando la resistencia local es baja o se conoce sensibilidad. Nitrofurantoína y fosfomicina son otras opciones de primera línea. En Argentina se debe considerar epidemiología local y guías vigentes; no extrapolar a pielonefritis.",
    [
      "Las fluoroquinolonas se reservan cuando las opciones preferentes no son apropiadas.",
      "No es elección rutinaria por efectos adversos y presión de resistencia.",
      "Puede ser alternativa según sensibilidad y contexto, pero no es elección universal."
    ],
    "CDC · Outpatient Clinical Care for Adults",
    "https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html"
  ],
  [
    136,
    644,
    "Mujer de 73 años con diverticulitis aguda confirmada por TC y absceso localizado de 6 cm accesible por vía percutánea, estable, sin peritonitis generalizada. ¿Tratamiento inicial preferente?",
    [
      "Colostomía transversa aislada",
      "Resección urgente con colostomía en todos los casos",
      "Antibióticos y drenaje percutáneo guiado por imagen",
      "Resección urgente con anastomosis primaria en todos los casos"
    ],
    "C",
    "WSES sugiere drenaje percutáneo asociado a antibióticos en abscesos diverticulares grandes, si es factible. Para abscesos pequeños puede bastar tratamiento antibiótico; peritonitis generalizada, inestabilidad o fracaso del tratamiento pueden requerir cirugía. Se añaden tamaño, estabilidad y accesibilidad omitidos en el original.",
    [
      "No controla adecuadamente el foco por sí sola.",
      "La resección urgente se reserva para indicaciones clínicas, no todo absceso localizado estable.",
      "No es obligatoria de entrada; valorar evolución y necesidad posterior de cirugía."
    ],
    "WSES · Guidelines for acute colonic diverticulitis (2020)",
    "https://link.springer.com/article/10.1186/s13017-020-00313-4"
  ],
  [
    136,
    645,
    "Niño de 2 años con otitis media aguda y conjuntivitis purulenta bilateral. ¿Agente bacteriano especialmente asociado?",
    [
      "Haemophilus influenzae no tipificable",
      "Streptococcus pneumoniae",
      "Rinovirus",
      "Coronavirus estacional"
    ],
    "A",
    "La asociación otitis-conjuntivitis purulenta orienta especialmente a H. influenzae no tipificable. Cuando corresponde tratamiento antibiótico, considerar cobertura de betalactamasas con amoxicilina-clavulánico según guía local.",
    [
      "Es una causa frecuente de OMA, pero la combinación con conjuntivitis favorece H. influenzae.",
      "Puede preceder a OMA como infección viral, no es el agente bacteriano característico.",
      "Puede causar infección respiratoria viral, no explica el patrón bacteriano típico."
    ],
    "AAP · Diagnosis and Management of Acute Otitis Media",
    "https://publications.aap.org/pediatrics/article/131/3/e964/30912/"
  ],
  [
    136,
    646,
    "Según los criterios de elegibilidad médica de CDC 2024, ¿qué condición corresponde a categoría 4 para anticonceptivos hormonales combinados?",
    [
      "Hipertensión confirmada de 140/80 mmHg sin otros factores",
      "Cáncer de mama activo",
      "Nuliparidad",
      "Lesión intraepitelial cervical sin cáncer invasor"
    ],
    "B",
    "El cáncer mamario actual es categoría 4 (riesgo inaceptable) para anticoncepción hormonal combinada. La categoría depende de condición específica y método; no confundir antecedente remoto de cáncer con enfermedad activa.",
    [
      "La hipertensión sistólica de 140–159 mmHg es categoría 3 si está adecuadamente medida y no hay otros factores.",
      "La nuliparidad por sí misma no contraindica el método.",
      "La neoplasia intraepitelial cervical es categoría 2 para anticonceptivos combinados."
    ],
    "CDC · U.S. Medical Eligibility Criteria for Contraceptive Use 2024, Appendix D",
    "https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html"
  ],
  [
    136,
    647,
    "¿Cuál NO constituye uno de los factores clásicos que incrementan el riesgo de displasia del desarrollo de cadera?",
    [
      "Sexo femenino",
      "Presentación pelviana",
      "Antecedente familiar positivo",
      "Sexo masculino"
    ],
    "D",
    "El riesgo es mayor en niñas, presentación pelviana y antecedentes familiares positivos. Los varones también pueden presentar displasia, por lo que requieren examen clínico habitual.",
    [
      "Es un factor asociado a mayor riesgo.",
      "Aumenta significativamente el riesgo.",
      "Es un factor de riesgo reconocido."
    ],
    "Risk Factors for Developmental Dysplasia of the Hip Before 3 Months of Age: A Meta-Analysis (2025)",
    "https://pubmed.ncbi.nlm.nih.gov/39853978/"
  ],
  [
    137,
    654,
    "Varón con tuberculosis pulmonar tratada inicialmente con HRZE, interrupción de tres meses y nueva bacteriología positiva. ¿Conducta más adecuada?",
    [
      "Reiniciar HRZE sin investigar resistencia",
      "Tomar muestras para prueba molecular rápida de resistencia a rifampicina, cultivo y sensibilidad; iniciar o ajustar prontamente tratamiento según evaluación y programa TB",
      "Esperar necesariamente semanas hasta disponer de toda la sensibilidad fenotípica sin considerar tratamiento",
      "Reanudar solo isoniazida y rifampicina sin reevaluación"
    ],
    "B",
    "La exposición previa y la interrupción incrementan la preocupación por resistencia. OMS recomienda pruebas rápidas de resistencia en TB bacteriológicamente confirmada y estudios adicionales según riesgo. Coordinar el esquema con el programa de tuberculosis y medidas de control de transmisión; no asumir sensibilidad ni retrasar indebidamente el tratamiento.",
    [
      "Omite la investigación indispensable de resistencia.",
      "Puede demorar atención y control de transmisión; usar pruebas rápidas y criterio especializado.",
      "Un esquema incompleto sin reevaluación puede favorecer fracaso o resistencia."
    ],
    "OMS · Operational handbook on tuberculosis, module 3: diagnosis (2025)",
    "https://www.who.int/publications/i/item/9789240110991"
  ],
  [
    138,
    658,
    "Paciente con sospecha de hipotiroidismo, TSH elevada y T4 libre disminuida. ¿Diagnóstico bioquímico?",
    [
      "Hipertiroidismo terciario",
      "Hipotiroidismo primario manifiesto",
      "Hipertiroidismo primario",
      "Hipotiroidismo central típico"
    ],
    "B",
    "En el hipotiroidismo primario disminuye T4 libre y aumenta TSH por retroalimentación negativa. La T3 puede ser normal incluso en hipotiroidismo significativo, por lo que no se exige su descenso para el diagnóstico.",
    [
      "No corresponde a disminución de T4 libre.",
      "Generalmente cursa con TSH suprimida y T4 libre elevada.",
      "La TSH suele ser baja o inapropiadamente normal para una T4 libre baja; requiere contexto hipofisario."
    ],
    "American Thyroid Association · Las pruebas de función tiroidea",
    "https://www.thyroid.org/las-pruebas-de-funcion-tiroidea/"
  ]
];
const qs=window.LUTIPS_QUESTIONS,rs=window.LUTIPS_REVIEWS;
const keys=new Set(rs.map(r=>r.questionId||r.page+':'+r.n)),added=[];
for(const [page,n,stem,options,answer,why,reasons,source,url] of rows){
 const candidates=qs.filter(q=>q.page===page&&q.number===n);
 if(candidates.length!==1)continue;
 const q=candidates[0];if(keys.has(q.id)||keys.has(page+':'+n))continue;
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 rs.push({page,n,questionId:q.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-03',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote26',originalReview:{stem:q.stem,options:q.options.length?q.options:[q.original],why:'Transcripción histórica conservada; versión de estudio con criterios explícitos y corrección de ambigüedades cuando corresponde.'}});
 keys.add(q.id);added.push(q.id);
}
window.LUTIPS_BATCH26=added;
})();
