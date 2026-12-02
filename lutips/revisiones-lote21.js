// Lote 21: revisión individual de casos del examen prevalente, páginas 82–90.
// Se conserva la transcripción histórica; no se califican cambios sin identificar la pregunta.
(function(){
'use strict';
const rows=[
  [
    82,
    357,
    "Mujer posmenopáusica de 52 años con metrorragia y biopsia endometrial que confirma hiperplasia atípica/EIN. ¿Cuál es el tratamiento definitivo si es candidata a cirugía?",
    [
      "Anexectomía bilateral aislada",
      "Histerectomía total",
      "Medroxiprogesterona 40 mg como tratamiento definitivo",
      "Control con histeroscopia en 3–6 meses sin tratamiento"
    ],
    "B",
    "La histerectomía total es el tratamiento definitivo de EIN/hiperplasia atípica. Debe descartarse carcinoma coexistente y planificarse la cirugía según el contexto, incluida la valoración de anexos en posmenopausia.",
    [
      "La anexectomía aislada deja el endometrio con la lesión.",
      "Los progestágenos se reservan para manejo conservador cuando no se opera, con vigilancia histológica.",
      "La vigilancia aislada no trata la lesión premaligna."
    ],
    "ACOG Clinical Consensus 5 (2023)",
    "https://pubmed.ncbi.nlm.nih.gov/37590985/"
  ],
  [
    82,
    359,
    "Profesionales del hospital divulgan en el ascensor el diagnóstico y tratamiento de una paciente identificable. ¿Qué derecho de la Ley argentina 26.529 se vulnera principalmente?",
    [
      "Autonomía",
      "Confidencialidad",
      "Asistencia",
      "Trato digno y respetuoso"
    ],
    "B",
    "La información clínica identificable debe permanecer reservada. La norma pertinente es la Ley 26.529, artículo 2; el número 26.129 del original es un error.",
    [
      "La autonomía se relaciona con decisiones informadas sobre la atención.",
      "No se describe una negativa a brindar asistencia.",
      "El trato digno también puede verse afectado, pero el hecho específico es divulgar información confidencial."
    ],
    "Ley 26.529, artículo 2",
    "https://www.argentina.gob.ar/normativa/nacional/ley-26529-160432/texto"
  ],
  [
    82,
    360,
    "Varón de 69 años, previamente sin enfermedad respiratoria relevante, con tos mucopurulenta de tres días, T 37,8 °C, FR 18, FC 88, normotenso, sin signos focales pulmonares ni otros signos de alarma. ¿Qué conducta inicial es razonable?",
    [
      "Tratamiento sintomático y pautas de alarma",
      "Macrólido empírico y control en 48 h",
      "Internación y amoxicilina-clavulánico",
      "Radiografía de tórax obligatoria en todo caso"
    ],
    "A",
    "Los hallazgos favorecen bronquitis aguda no complicada; el esputo purulento no demuestra infección bacteriana. En adultos mayores mantener umbral bajo para radiografía si hay sospecha clínica de neumonía, hipoxemia, deterioro o seguimiento incierto.",
    [
      "Los antibióticos no se recomiendan rutinariamente en bronquitis no complicada.",
      "No hay criterios de internación descritos.",
      "La radiografía se individualiza; no es obligatoria ante todo cuadro de bronquitis."
    ],
    "CDC · Adult outpatient antibiotic guidance (2024)",
    "https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html"
  ],
  [
    82,
    361,
    "Paciente que realiza deporte y siente un golpe súbito, como una patada, en la pantorrilla. ¿Qué lesión se sospecha?",
    [
      "Rotura del tendón de Aquiles",
      "Lesión del tendón rotuliano",
      "Lesión del ligamento cruzado anterior",
      "Lesión del ligamento deltoideo del tobillo"
    ],
    "A",
    "La rotura aquílea puede producir sensación súbita de golpe posterior en la pierna y pérdida de fuerza de flexión plantar; el examen incluye la prueba de Thompson.",
    [
      "El tendón rotuliano se localiza en la cara anterior de la rodilla.",
      "El cruzado anterior produce síntomas predominantemente de rodilla.",
      "El deltoideo se localiza en la cara medial del tobillo."
    ],
    "StatPearls · Achilles Tendon Rupture (2023)",
    "https://www.ncbi.nlm.nih.gov/books/NBK430844/"
  ],
  [
    83,
    362,
    "Niño de 3 años con otalgia, fiebre y membrana timpánica abombada con derrame purulento. Si se decide iniciar antibiótico y no recibió amoxicilina recientemente ni presenta conjuntivitis purulenta, ¿cuál es la primera elección?",
    [
      "Derivación rutinaria a otorrinolaringología",
      "Cefalexina 100 mg",
      "Ceftriaxona intramuscular de rutina",
      "Amoxicilina 80–90 mg/kg/día"
    ],
    "D",
    "La otitis media aguda se diagnostica por abombamiento y derrame. Cuando corresponde antibiótico, la amoxicilina es primera elección en este contexto. En casos leves de mayores de dos años puede considerarse observación 48–72 h con analgesia y seguimiento.",
    [
      "La derivación se reserva para complicaciones, recurrencias u otras indicaciones.",
      "Cefalexina no es el tratamiento empírico recomendado.",
      "Ceftriaxona se reserva para escenarios específicos, como fracaso o imposibilidad de vía oral."
    ],
    "CDC · Pediatric outpatient antibiotic guidance (2024)",
    "https://www.cdc.gov/antibiotic-use/hcp/clinical-care/pediatric-outpatient.html"
  ],
  [
    83,
    363,
    "Niño sano de 3 años y 3 meses con presión arterial menor al percentilo 90 para edad, sexo y talla. ¿Cuál es el seguimiento habitual?",
    [
      "Control anual de presión arterial",
      "No volver a controlar la presión",
      "Control cada seis meses",
      "Dieta hiposódica terapéutica y control cada dos años"
    ],
    "A",
    "La presión arterial normal se controla anualmente desde los 3 años. En grupos de riesgo se mide con mayor frecuencia. El percentilo se interpreta según edad, sexo y talla, no peso aislado.",
    [
      "La detección periódica comienza a los 3 años.",
      "El control semestral corresponde a otros escenarios, como presión elevada persistente.",
      "No hay hipertensión que justifique esa intervención."
    ],
    "AAP · Pediatric blood pressure clinical practice guideline (2017)",
    "https://publications.aap.org/pediatrics/article/140/3/e20171904/38358"
  ],
  [
    83,
    366,
    "Niña de 6 años con eritema malar y exantema simétrico que reaparece con exposición solar, afebril y en buen estado general. Si se trata de eritema infeccioso por parvovirus B19, ¿cuándo puede regresar a la escuela?",
    [
      "A los cinco días del exantema",
      "A los siete días del exantema",
      "Cuando desaparezca por completo el exantema",
      "Ese mismo día si está clínicamente bien"
    ],
    "D",
    "En el eritema infeccioso típico, la mayor contagiosidad precede a la erupción. Al aparecer el exantema, el niño inmunocompetente usualmente ya no contagia y puede asistir si se encuentra bien.",
    [
      "No se requiere esperar cinco días tras la erupción.",
      "No se exige una semana de aislamiento por el exantema típico.",
      "La erupción puede reaparecer durante semanas sin implicar contagiosidad."
    ],
    "CDC · Preventing Parvovirus B19 (2025)",
    "https://www.cdc.gov/parvovirus-b19/prevention-treatment/"
  ],
  [
    84,
    367,
    "Paciente internado por pancreatitis, con consumo habitual de alcohol, temblor, diaforesis, inquietud y alucinaciones visuales tras 48 horas de abstinencia. ¿Qué tratamiento corresponde?",
    [
      "Complejo vitamínico B aislado",
      "Lorazepam y tiamina",
      "Disulfiram",
      "Hidratación y antitérmicos como único tratamiento"
    ],
    "B",
    "El cuadro sugiere abstinencia alcohólica complicada. Las benzodiacepinas reducen síntomas, convulsiones y delirium; se agrega tiamina (preferentemente parenteral si alto riesgo) y monitorización clínica.",
    [
      "Las vitaminas no controlan por sí solas la abstinencia grave.",
      "El disulfiram no trata la abstinencia aguda.",
      "Las medidas de soporte son necesarias pero insuficientes como único tratamiento."
    ],
    "ASAM · Clinical Practice Guideline on Alcohol Withdrawal Management (2020)",
    "https://doi.org/10.1097/ADM.0000000000000668"
  ],
  [
    84,
    369,
    "Paciente con deshidratación previa y uso de AINE, posteriormente oliguria, creatinina 3,4 mg/dL, FENa 1,6% y abundantes cilindros granulosos y epiteliales. ¿Diagnóstico más probable?",
    [
      "Glomerulonefritis",
      "Insuficiencia renal obstructiva",
      "Nefropatía membranosa",
      "Lesión tubular aguda (necrosis tubular aguda)"
    ],
    "D",
    "Los cilindros granulosos y de células tubulares orientan a lesión tubular aguda en contexto de hipoperfusión y exposición a AINE. La FENa es complementaria y no determina por sí sola la etiología.",
    [
      "Se esperaría un sedimento glomerular con hematuria dismórfica o cilindros hemáticos.",
      "La obstrucción se evalúa con ecografía y contexto; no explica mejor el sedimento descrito.",
      "La nefropatía membranosa suele causar proteinuria marcada o síndrome nefrótico."
    ],
    "Merck Manual Professional · Acute Tubular Necrosis",
    "https://www.merckmanuals.com/professional/nephrology/tubulointerstitial-diseases/acute-tubular-necrosis-atn"
  ],
  [
    84,
    370,
    "Niño de 2 años con fiebre y convulsión tónico-clónica generalizada que persiste cinco minutos, sin acceso intravenoso disponible. ¿Cuál de estas opciones es de primera línea?",
    [
      "Diazepam intrarrectal",
      "Diazepam intramuscular",
      "Lorazepam intramuscular",
      "Fenitoína intravenosa como primera medida"
    ],
    "A",
    "Una crisis convulsiva de al menos cinco minutos requiere tratamiento urgente con una benzodiacepina; diazepam rectal es una vía válida cuando no hay acceso IV (también midazolam por vía bucal según protocolo). Asegurar ABC y glucemia.",
    [
      "La vía intramuscular del diazepam tiene absorción impredecible.",
      "No es la vía inicial preferida en este escenario; el midazolam IM sí puede utilizarse según protocolo.",
      "La fenitoína es una alternativa de segunda línea si persiste tras benzodiacepinas."
    ],
    "NICE NG217 · Treating status epilepticus",
    "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
  ],
  [
    85,
    372,
    "Una mujer fallece por eclampsia durante el embarazo. Según la clasificación causal de mortalidad materna, ¿cómo se clasifica?",
    [
      "Muerte materna directa",
      "Muerte materna indirecta",
      "Muerte materna precoz como clasificación causal",
      "Muerte materna no reducible como clasificación causal"
    ],
    "A",
    "La eclampsia es una complicación obstétrica hipertensiva propia del embarazo y por ello causa directa de muerte materna.",
    [
      "La causa indirecta corresponde a enfermedad no obstétrica agravada por el embarazo.",
      "La clasificación temporal no determina si la causa es obstétrica directa.",
      "La evitabilidad es una dimensión distinta de la clasificación causal."
    ],
    "OMS · Maternal deaths, definitions",
    "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/4622"
  ],
  [
    85,
    376,
    "¿Para qué tipo de lesión pulmonar es especialmente útil la biopsia transtorácica percutánea guiada por imágenes?",
    [
      "Lesión pulmonar periférica próxima a la pared torácica",
      "Lesión central sin contacto con el árbol bronquial",
      "Lesión central en contacto con el árbol bronquial",
      "Lesión intraparenquimatosa central como regla general"
    ],
    "A",
    "La biopsia percutánea guiada por imágenes es particularmente útil para lesiones periféricas accesibles. La estrategia se decide según riesgo, rendimiento y necesidad de estadificación; no existe rendimiento universal del 95%.",
    [
      "Las lesiones centrales requieren selección individual de técnica por el riesgo de atravesar estructuras.",
      "Una lesión central accesible al bronquio favorece evaluación broncoscópica.",
      "La localización central no es la indicación clásica preferente de punción transtorácica."
    ],
    "NICE NG122 · Lung cancer diagnosis and staging",
    "https://www.nice.org.uk/guidance/ng122/chapter/Diagnosis-and-staging"
  ],
  [
    87,
    381,
    "Varón de 55 años con diabetes tipo 2, creatinina 0,8 mg/dL y necesidad de evaluar afectación renal precoz. ¿Qué estudio urinario se recomienda?",
    [
      "Cociente albúmina/creatinina en orina",
      "Cociente proteínas totales/creatinina como sustituto de rutina",
      "Tira reactiva de proteínas convencional",
      "Creatinina urinaria aislada"
    ],
    "A",
    "La ADA recomienda evaluar anualmente el cociente albúmina/creatinina urinario y el filtrado glomerular estimado en toda persona con DM2. Confirmar elevación persistente antes de clasificar albuminuria crónica.",
    [
      "La cuantificación de proteínas totales es menos específica para detectar albuminuria inicial.",
      "La tira convencional puede omitir incrementos moderados de albuminuria.",
      "La creatinina urinaria aislada no cuantifica pérdida de albúmina."
    ],
    "ADA Standards of Care in Diabetes 2026, sección 11",
    "https://doi.org/10.2337/dc26-s011"
  ],
  [
    88,
    387,
    "Niño de 5 años con deshidratación que luego de recibir bicarbonato presenta irritabilidad, sed intensa y sodio 150 mEq/L. ¿Qué trastorno explica mejor la sed y los síntomas neurológicos descritos?",
    [
      "Hipernatremia",
      "Hipoglucemia",
      "Hipopotasemia",
      "Hipocalcemia"
    ],
    "A",
    "El aumento de sodio eleva la tonicidad y puede causar sed e irritabilidad. El potasio de 2,3 mEq/L del caso original es además grave y requiere evaluación y corrección urgente; no debe ignorarse el resto del laboratorio.",
    [
      "La glucemia de 65 mg/dL requiere valoración y vigilancia, pero no explica tan específicamente la sed hiperosmolar.",
      "La hipopotasemia causa debilidad y riesgo arrítmico, y requiere tratamiento; no es la explicación más típica de la sed intensa.",
      "La hipocalcemia puede causar tetania y convulsiones; debe valorarse calcio ionizado, pero no explica mejor la sed."
    ],
    "Royal Children's Hospital · Hypernatraemia",
    "https://www.rch.org.au/clinicalguide/guideline_index/hypernatraemia/"
  ],
  [
    88,
    388,
    "En Argentina, ante la sospecha clínica de enfermedad febril exantemática compatible con sarampión, ¿cuál es la conducta de vigilancia epidemiológica?",
    [
      "Esperar confirmación por laboratorio antes de notificar",
      "Notificar únicamente en el informe semanal",
      "Notificar solo si se confirma un brote",
      "Notificar inmediatamente al SNVS 2.0 y a la autoridad sanitaria"
    ],
    "D",
    "La sospecha de sarampión debe notificarse inmediatamente, sin esperar confirmación de laboratorio, para iniciar investigación, aislamiento y control de contactos. El original comparaba una categoría demasiado amplia de arbovirosis, que puede incluir eventos de notificación inmediata.",
    [
      "Esperar laboratorio demora las medidas de control.",
      "El informe semanal no sustituye la notificación inmediata.",
      "Un caso sospechoso basta para activar vigilancia."
    ],
    "Ministerio de Salud de la Provincia de Buenos Aires · Sarampión, equipos de salud",
    "https://www.ms.gba.gov.ar/sitios/sarampion/equipos-de-salud/"
  ],
  [
    89,
    393,
    "¿Qué diferencia inmunológica distingue a la vacuna neumocócica conjugada PCV13 de la vacuna polisacárida no conjugada PPSV23?",
    [
      "Siempre produce más efectos adversos locales",
      "Es menos inmunógena en inmunodeprimidos como regla",
      "Genera respuesta dependiente de linfocitos T y memoria inmunológica",
      "Son inmunológicamente idénticas y solo cambia el costo"
    ],
    "C",
    "La unión del polisacárido a una proteína transportadora permite cooperación de linfocitos T y memoria inmunológica. PPSV23 es polisacárida no conjugada; el original la llamaba conjugada por error. No implica que PCV13 sea hoy el esquema preferido para todos.",
    [
      "La reactogenicidad no constituye la diferencia inmunológica esencial.",
      "La inmunogenicidad depende del contexto, pero la conjugación aporta respuesta T-dependiente.",
      "Los mecanismos de respuesta inmunitaria son diferentes."
    ],
    "CDC Pink Book · Principles of Vaccination (2024)",
    "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html"
  ],
  [
    89,
    394,
    "Una mujer con fibrosis quística (autosómica recesiva, aa) tiene descendencia con un varón no portador (AA). ¿Qué genotipo se espera en los hijos?",
    [
      "100% heterocigotos portadores, de ambos sexos",
      "100% de las nietas serán portadoras",
      "25% afectados",
      "25% homocigotos sin variante"
    ],
    "A",
    "La madre transmite siempre a y el padre siempre A. Por lo tanto, toda la descendencia directa será Aa, sin la enfermedad recesiva, independientemente del sexo.",
    [
      "El genotipo de las nietas depende también de sus otros progenitores.",
      "No puede resultar aa si el padre no transmite a.",
      "No puede resultar AA porque la madre transmite a."
    ],
    "MedlinePlus Genetics · Inheritance patterns",
    "https://www.medlineplus.gov/genetics/understanding/inheritance/inheritancepatterns/"
  ],
  [
    90,
    395,
    "¿Cuál es el hallazgo histopatológico definitorio de la enfermedad de Hirschsprung?",
    [
      "Mutación RET obligatoria en todos los pacientes",
      "Ausencia de células ganglionares en los plexos de Meissner y Auerbach del segmento afectado",
      "Ausencia de fibras colinérgicas y adrenérgicas como hallazgo definitorio",
      "Emisión normal de meconio como requisito diagnóstico"
    ],
    "B",
    "La aganglionosis distal del intestino produce obstrucción funcional. El original tenía dos afirmaciones verdaderas (la asociación posible con RET y la aganglionosis); aquí se pregunta específicamente por el criterio histológico.",
    [
      "RET puede estar implicado, pero no es una mutación obligatoria ni el criterio histológico.",
      "El defecto definitorio es la ausencia de ganglios entéricos, no de todas las fibras autonómicas.",
      "El retraso en expulsar meconio es un signo clásico, aunque no universal."
    ],
    "NIDDK · Symptoms and Causes of Hirschsprung Disease",
    "https://www.niddk.nih.gov/health-information/digestive-diseases/hirschsprung-disease/symptoms-causes"
  ],
  [
    90,
    396,
    "Según el protocolo nacional argentino, ¿cuándo se realiza idealmente la prueba universal de tolerancia oral para detectar diabetes gestacional en gestantes sin diagnóstico previo?",
    [
      "Entre 24 y 28 semanas con 75 g de glucosa",
      "Entre 20 y 24 semanas con 75 g",
      "Entre 24 y 28 semanas con 100 g como protocolo nacional",
      "Entre 30 y 32 semanas con 75 g de rutina"
    ],
    "A",
    "El protocolo nacional aprobado en 2023 recomienda la PTOG de 75 g idealmente entre las semanas 24 y 28. El estudio temprano de hiperglucemia preexistente se realiza según el protocolo prenatal y el riesgo.",
    [
      "No es la ventana universal estándar.",
      "La carga de 100 g corresponde a otras estrategias diagnósticas, no a la prueba de 75 g del protocolo argentino.",
      "No se recomienda demorar rutinariamente hasta esa edad gestacional."
    ],
    "Ministerio de Salud de Argentina · Protocolo nacional de diabetes gestacional, Resolución 3755/2023",
    "https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-3755-2023-393202/texto"
  ],
  [
    90,
    397,
    "Niño de 6 años con otalgia unilateral, fiebre y membrana timpánica abombada e inmóvil. Si se decide tratar con antibiótico y no hay factores que requieran otra cobertura, ¿qué fármaco es de elección?",
    [
      "Ceftriaxona",
      "Lincomicina",
      "Amoxicilina",
      "Tetraciclina"
    ],
    "C",
    "La amoxicilina es el antibiótico de primera línea para OMA no complicada cuando está indicado tratar y no hay exposición reciente ni conjuntivitis purulenta. En niños mayores con cuadros leves puede considerarse observación vigilada.",
    [
      "Se reserva para fracaso, intolerancia oral u otras indicaciones concretas.",
      "No es el antibiótico empírico de primera elección para OMA.",
      "No es tratamiento de elección para OMA pediátrica."
    ],
    "CDC · Pediatric outpatient antibiotic guidance (2024)",
    "https://www.cdc.gov/antibiotic-use/hcp/clinical-care/pediatric-outpatient.html"
  ],
  [
    90,
    398,
    "¿Qué diferencia inmunológica distingue a la vacuna neumocócica conjugada PCV13 de PPSV23, que es polisacárida no conjugada?",
    [
      "Siempre más efectos adversos locales",
      "Menor inmunogenicidad en inmunodeprimidos como regla",
      "Respuesta dependiente de linfocitos T y memoria inmunológica",
      "Son idénticas salvo por el costo"
    ],
    "C",
    "La conjugación a una proteína transportadora genera cooperación T y memoria inmunológica; PPSV23 es polisacárida no conjugada. Este ítem histórico no establece el esquema vigente de vacunación.",
    [
      "La reactogenicidad no es la diferencia fundamental.",
      "No es una regla general que las conjugadas sean menos inmunógenas.",
      "Los mecanismos de activación inmunitaria son distintos."
    ],
    "CDC Pink Book · Principles of Vaccination (2024)",
    "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html"
  ],
  [
    90,
    399,
    "Mujer de 31 años con implantes mamarios de silicona y sospecha de rotura intracapsular. Entre los estudios enumerados, ¿cuál caracteriza mejor la integridad de la prótesis?",
    [
      "Mamografía con tomosíntesis",
      "Resonancia magnética mamaria sin contraste",
      "TC de tórax",
      "Punción con aguja fina para detectar silicona"
    ],
    "B",
    "La RM sin contraste caracteriza la integridad de los implantes de silicona y puede detectar roturas intracapsulares. La ecografía también es apropiada y ante adenopatías o sospecha de complicación periprotésica puede ser el estudio inicial. Evaluar además signos de infección y linfoma asociado al implante cuando corresponda.",
    [
      "La mamografía está orientada al parénquima mamario y tiene menor rendimiento para rotura intracapsular.",
      "La TC no es el método preferente para evaluar la integridad del implante.",
      "La punción no es una prueba de rutina para determinar integridad protésica."
    ],
    "ACR Appropriateness Criteria · Breast Implant Evaluation: Update 2025",
    "https://pubmed.ncbi.nlm.nih.gov/41711626/"
  ],
  [
    91,
    400,
    "Según la Ley argentina 26.485, artículo 4, ¿qué caracteriza la violencia indirecta contra las mujeres?",
    [
      "Acciones, omisiones, criterios o prácticas discriminatorias que colocan a las mujeres en desventaja respecto de los varones",
      "Reproducción de dominación mediante estereotipos como definición exclusiva",
      "Uso de medios encubiertos para imponer cualquier fin",
      "Toda violencia sin contacto físico"
    ],
    "A",
    "La ley caracteriza la violencia indirecta por conductas o prácticas discriminatorias que generan desventaja respecto de los varones. No depende de que exista contacto físico ni de una intención oculta.",
    [
      "La descripción corresponde principalmente a violencia simbólica, no a la definición legal específica de indirecta.",
      "La definición legal no se limita al uso de medios encubiertos.",
      "La ausencia de contacto físico no define por sí sola violencia indirecta."
    ],
    "Ley argentina 26.485, artículos 4 y 5, texto actualizado",
    "https://www.argentina.gob.ar/normativa/nacional/152155/actualizacion"
  ],
  [
    92,
    401,
    "Paciente con taquicardia regular de QRS estrecho, de comienzo y final bruscos, que termina tras maniobras vagales. ¿Cuál es la arritmia más probable?",
    [
      "Taquicardia paroxística supraventricular dependiente del nodo AV",
      "Taquicardia ventricular",
      "Aleteo auricular",
      "Taquicardia sinusal"
    ],
    "A",
    "Las maniobras vagales aumentan transitoriamente la refractariedad del nodo AV y pueden interrumpir circuitos de reentrada dependientes de este nodo, como AVNRT y AVRT ortodrómica.",
    [
      "No es el comportamiento habitual de una taquicardia ventricular.",
      "Pueden aumentar el bloqueo AV y revelar las ondas de flutter sin terminar el circuito auricular.",
      "La frecuencia sinusal suele disminuir progresivamente, no terminar de modo paroxístico."
    ],
    "ESC · Guidelines for supraventricular tachycardia (2019)",
    "https://academic.oup.com/eurheartj/article/41/5/655/5556821"
  ],
  [
    92,
    402,
    "Paciente con sospecha de hipotiroidismo, TSH elevada y T4 libre disminuida. ¿Qué diagnóstico bioquímico corresponde?",
    [
      "Hipertiroidismo primario",
      "Hipotiroidismo secundario",
      "Hipertiroidismo terciario",
      "Hipotiroidismo primario manifiesto"
    ],
    "D",
    "La falla tiroidea primaria disminuye T4 libre y elimina retroalimentación negativa, elevando TSH. T4 libre es el parámetro más útil junto con TSH; T3 no es necesaria para el diagnóstico habitual.",
    [
      "El hipertiroidismo primario suele mostrar TSH suprimida y hormonas tiroideas elevadas.",
      "El hipotiroidismo central suele presentar T4 libre baja con TSH baja o inapropiadamente normal.",
      "El perfil hormonal no es de hiperfunción tiroidea."
    ],
    "NICE NG145 · Thyroid disease: assessment and management",
    "https://www.nice.org.uk/guidance/ng145/chapter/recommendations"
  ],
  [
    92,
    405,
    "Mujer de 36 años estable con palpitaciones, ritmo ventricular regular a 150 lpm y ondas auriculares en dientes de sierra a aproximadamente 300 lpm. ¿Cuál es el diagnóstico?",
    [
      "Taquicardia sinusal",
      "Aleteo auricular con conducción AV 2:1",
      "Fibrilación auricular paroxística",
      "Taquicardia paroxística supraventricular por reentrada nodal"
    ],
    "B",
    "La actividad auricular organizada alrededor de 300 lpm con conducción de uno de cada dos impulsos produce una frecuencia ventricular cercana a 150 lpm. La frecuencia aislada y un QRS de 120 ms del original no permiten asegurar el diagnóstico; se añaden ondas de flutter.",
    [
      "La taquicardia sinusal tiene ondas P sinusales y no actividad en dientes de sierra a 300 lpm.",
      "La fibrilación auricular tiene actividad auricular desorganizada y suele ser irregular.",
      "La reentrada nodal no genera el patrón auricular típico de flutter."
    ],
    "ESC · Guidelines for supraventricular tachycardia (2019)",
    "https://academic.oup.com/eurheartj/article/41/5/655/5556821"
  ],
  [
    93,
    407,
    "¿Cuáles son los tres componentes de la tríada clásica de Charcot de la colangitis aguda?",
    [
      "Dolor abdominal en hipocondrio derecho, fiebre e ictericia",
      "Fiebre, dolor abdominal y vómitos",
      "Dolor abdominal, vómitos e ictericia",
      "Fiebre, dolor abdominal y acolia"
    ],
    "A",
    "La tríada de Charcot describe fiebre, dolor biliar e ictericia. Es poco sensible, por lo que su ausencia no descarta colangitis. Los criterios de Tokio integran inflamación sistémica, colestasis e imágenes.",
    [
      "Falta ictericia, uno de los tres componentes clásicos.",
      "Los vómitos no sustituyen la fiebre.",
      "La acolia puede acompañar colestasis pero no reemplaza ictericia en la tríada."
    ],
    "Tokyo Guidelines 2018 · Diagnostic criteria and severity grading of acute cholangitis",
    "https://doi.org/10.1002/jhbp.512"
  ],
  [
    93,
    409,
    "¿Qué efecto del ejercicio físico regular contribuye a reducir el riesgo cardiovascular?",
    [
      "Mejora el control glucémico y reduce la presión arterial",
      "Elimina todo riesgo de taquiarritmias incluso tras un infarto reciente",
      "Aumenta necesariamente el LDL",
      "Reduce siempre el consumo de oxígeno muscular durante el ejercicio"
    ],
    "A",
    "La actividad física regular mejora la salud metabólica, la sensibilidad a la insulina y el control de la presión arterial. La intensidad debe adaptarse a la condición clínica y al riesgo.",
    [
      "No elimina el riesgo arrítmico; tras un infarto se indica actividad según evaluación y rehabilitación.",
      "La elevación de LDL no es un efecto necesario ni un beneficio preventivo.",
      "Durante el esfuerzo aumenta la demanda muscular de oxígeno."
    ],
    "OMS · Physical activity",
    "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
  ],
  [
    93,
    410,
    "¿Qué conjunto incluye exclusivamente condiciones de categoría 4 para anticoncepción hormonal combinada?",
    [
      "Diabetes con cualquier complicación crónica, dislipidemia y anemia ferropénica",
      "Migraña sin aura, dislipidemia y várices",
      "PA ≥160/100 mmHg (uno o ambos valores), tabaquismo ≥15 cigarrillos/día a partir de 35 años y migraña con aura",
      "Tabaquismo sin considerar edad, cualquier hepatopatía crónica y epilepsia"
    ],
    "C",
    "La categoría 4 significa riesgo inaceptable: hipertensión grave (PAS ≥160 o PAD ≥100), tabaquismo de 15 o más cigarrillos diarios desde los 35 años y migraña con aura son contraindicaciones para combinados.",
    [
      "La anemia ferropénica no es contraindicación absoluta y la diabetes vascular requiere clasificación según gravedad.",
      "La migraña sin aura se distingue de la migraña con aura; las várices por sí solas no contraindican.",
      "La edad, función hepática y posibles interacciones con antiepilépticos modifican la elegibilidad; no todo el grupo es categoría 4."
    ],
    "CDC · U.S. MEC 2024, combined hormonal contraceptives",
    "https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html"
  ],
  [
    94,
    411,
    "Entre las siguientes opciones, ¿qué método tiene mayor eficacia anticonceptiva con uso típico?",
    [
      "DIU",
      "Método de amenorrea de la lactancia (MELA)",
      "Píldora de progestágeno solo",
      "Píldora combinada"
    ],
    "A",
    "Los DIU tienen menos de un embarazo por cada 100 usuarias durante el primer año de uso típico; su eficacia no depende de recordar una dosis diaria. MELA tiene duración limitada y criterios específicos.",
    [
      "Requiere amenorrea, lactancia exclusiva o casi exclusiva y menos de seis meses posparto.",
      "La adherencia diaria reduce su eficacia en uso típico frente al DIU.",
      "Los olvidos de comprimidos hacen que su eficacia típica sea inferior."
    ],
    "CDC · Contraception and Birth Control Methods (2024)",
    "https://www.cdc.gov/contraception/about/"
  ],
  [
    94,
    412,
    "Se seleccionan fumadores y no fumadores y se los sigue hacia adelante para registrar cambios funcionales respiratorios, sin asignar la exposición. ¿Cuál es el diseño?",
    [
      "Ensayo clínico fase III",
      "Ensayo clínico fase II",
      "Estudio de cohorte prospectivo",
      "Estudio de casos y controles"
    ],
    "C",
    "Una cohorte parte de grupos definidos por exposición y sigue la aparición de resultados; al registrarlos hacia el futuro es prospectiva. Permite estimar incidencia y riesgo relativo si corresponde.",
    [
      "No hay intervención asignada ni evaluación confirmatoria de un producto.",
      "No se está ensayando una intervención en fase de desarrollo clínico.",
      "En casos y controles se selecciona por resultado y luego se compara exposición previa."
    ],
    "CDC · Field Epidemiology Manual: Designing and Conducting Analytic Studies (2024)",
    "https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html"
  ],
  [
    94,
    414,
    "Recién nacido con meningitis y bacilos gramnegativos en LCR. ¿Qué agente es compatible y qué antibiótico recomienda NICE para meningitis neonatal gramnegativa mientras se identifica sensibilidad?",
    [
      "Haemophilus influenzae y ceftriaxona sistemática",
      "Listeria monocytogenes y ampicilina",
      "Staphylococcus y vancomicina",
      "Escherichia coli u otro bacilo gramnegativo susceptible y cefotaxima"
    ],
    "D",
    "E. coli es un agente importante de meningitis neonatal. NICE recomienda cefotaxima para meningitis gramnegativa neonatal demostrada; adaptar a cultivo, susceptibilidad y disponibilidad. Se corrige ceftriaxona del original por sus restricciones neonatales, especialmente hiperbilirrubinemia y calcio IV.",
    [
      "La ceftriaxona no es la elección rutinaria en recién nacidos; H. influenzae no es el agente más característico de este escenario.",
      "Listeria es un bacilo grampositivo.",
      "Los estafilococos son cocos grampositivos."
    ],
    "NICE NG195 · Meningitis in neonatal units",
    "https://www.nice.org.uk/guidance/ng195/chapter/Meningitis-babies-with-early-onset-or-late-onset-infection-in-neonatal-units"
  ],
  [
    94,
    416,
    "Varón de 37 años con artritis periférica aguda tras uretritis, HLA-B27 positivo. ¿Qué diagnóstico es el más compatible?",
    [
      "Espondilitis anquilosante",
      "Artritis reumatoidea",
      "Artritis reactiva (antes síndrome de Reiter)"
    ],
    "C",
    "La artritis reactiva puede seguir a una infección genitourinaria o intestinal y asociarse a HLA-B27. La asociación clínica es orientativa; descartar artritis séptica o gonocócica cuando proceda.",
    [
      "Predomina el compromiso axial inflamatorio y sacroilíaco, aunque puede haber artritis periférica.",
      "La artritis reumatoidea tiene otro patrón articular y no se caracteriza por uretritis desencadenante.",
      ""
    ],
    "Merck Manual Professional · Reactive arthritis",
    "https://www.merckmanuals.com/es-us/professional/trastornos-de-los-tejidos-musculoesquel%C3%A9tico-y-conectivo/enfermedades-articulares/artritis-reactiva"
  ],
  [
    96,
    423,
    "Paciente con fibrilación auricular de alta respuesta ventricular e inestabilidad hemodinámica atribuible a la arritmia. ¿Cuál es el tratamiento inmediato?",
    [
      "Amiodarona como única medida inicial",
      "Cardioversión eléctrica asincrónica",
      "Adrenalina",
      "Cardioversión eléctrica sincronizada"
    ],
    "D",
    "La inestabilidad por FA exige cardioversión eléctrica sincronizada inmediata. Si es factible se seda sin retrasar el procedimiento; valorar anticoagulación tan pronto como sea seguro.",
    [
      "No debe retrasar la cardioversión cuando existe inestabilidad.",
      "La descarga asincrónica puede caer sobre la onda T y provocar fibrilación ventricular; se reserva para otros escenarios.",
      "No revierte la fibrilación auricular con respuesta ventricular rápida y puede agravar la taquicardia."
    ],
    "AHA · Atrial fibrillation occurring during acute hospitalization (2023); ESC AF 2024",
    "https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2023/03/20/14/00/atrial-fibrillation-occurring-during"
  ],
  [
    97,
    427,
    "Gestante de 34 semanas con prurito y ácidos biliares de 70 μmol/L, sin otras causas identificadas. ¿Qué enfoque corresponde?",
    [
      "Diagnosticar hepatitis A sin serología",
      "Considerar colestasis leve y dar alta sin seguimiento obstétrico",
      "Cesárea inmediata obligatoria solo por el valor de ácidos biliares",
      "Diagnosticar colestasis intrahepática del embarazo, tratar síntomas con ursodesoxicólico y planificar vigilancia y momento del parto individualizados"
    ],
    "D",
    "El prurito con elevación de ácidos biliares orienta a colestasis intrahepática. Ursodesoxicólico es primera línea para síntomas maternos. SMFM recomienda para niveles inferiores a 100 μmol/L planificar el parto entre 36 y 39 semanas, individualizando riesgo y protocolos locales. No obliga a cesárea ni internación por ese valor aislado.",
    [
      "La elevación de ácidos biliares no demuestra hepatitis A.",
      "Un valor de 70 no es una elevación leve que permita omitir seguimiento.",
      "No se indica cesárea inmediata de rutina por ese hallazgo aislado."
    ],
    "SMFM Consult Series 53 · Intrahepatic cholestasis of pregnancy (2021)",
    "https://publications.smfm.org/publications/374-society-for-maternal-fetal-medicine-consult-series-53/"
  ],
  [
    99,
    438,
    "¿Cuál es la tríada clínica clásica de mononucleosis infecciosa por virus de Epstein-Barr?",
    [
      "Fiebre, exantema y linfadenopatías",
      "Fiebre, hepatomegalia y linfadenopatías",
      "Faringoamigdalitis, fiebre y linfadenopatías",
      "Faringoamigdalitis, hepatoesplenomegalia y linfadenopatías"
    ],
    "C",
    "La presentación clásica combina fiebre, faringitis y adenopatías, frecuentemente cervicales posteriores. Puede haber esplenomegalia, fatiga y exantema, pero no son componentes indispensables de la tríada.",
    [
      "El exantema es posible, pero no sustituye a la faringitis en la tríada.",
      "La hepatomegalia puede aparecer, pero no es un componente clásico obligatorio.",
      "La hepatoesplenomegalia es variable y no reemplaza la fiebre."
    ],
    "CDC · About Infectious Mononucleosis (2024)",
    "https://www.cdc.gov/epstein-barr/about/mononucleosis.html"
  ],
  [
    99,
    442,
    "Adulto no gestante con presión arterial marcadamente elevada. ¿Cuál de las siguientes situaciones define una emergencia hipertensiva?",
    [
      "PA ≥180/120 mmHg sin daño agudo de órgano blanco",
      "PA ≥200/140 mmHg sin daño agudo de órgano blanco",
      "PA marcadamente elevada con daño agudo de órgano blanco",
      "PA ≥210/130 mmHg y solo daño crónico estable"
    ],
    "C",
    "La emergencia hipertensiva se define por hipertensión asociada a daño agudo de órgano diana, no por un número aislado. Requiere evaluación urgente, tratamiento IV y monitorización según el órgano afectado. No hay un umbral universal rígido.",
    [
      "La elevación asintomática sin daño agudo no es emergencia por sí sola.",
      "Incluso cifras muy altas requieren evaluar daño agudo para clasificar la emergencia.",
      "El daño crónico estable no equivale a lesión aguda."
    ],
    "AHA/ACC · 2025 High Blood Pressure Guideline; AHA acute care statement (2024)",
    "https://professional.heart.org/en/science-news/2025-high-blood-pressure-guideline/top-things-to-know"
  ],
  [
    100,
    444,
    "Paciente de 18 años sin alergias, faringitis confirmada por estreptococo del grupo A y buena adherencia prevista. ¿Cuál es el esquema oral de primera elección entre las opciones?",
    [
      "Penicilina V 500 mg cada 12 horas durante 10 días",
      "Eritromicina 500 mg cada 8 horas durante 10 días",
      "Penicilina benzatínica 1.200.000 UI IM en dosis única",
      "Amoxicilina 500 mg cada 8 horas durante cinco días"
    ],
    "A",
    "La penicilina V oral 500 mg dos veces al día por 10 días es una opción de primera línea en adolescentes y adultos. La penicilina benzatínica también es eficaz, pero no es oral; el original tenía dos regímenes válidos sin especificar vía.",
    [
      "Un macrólido se reserva principalmente para alergia u otras indicaciones; existe resistencia variable.",
      "Es una opción válida por vía IM, particularmente si preocupa adherencia, pero no satisface la vía oral solicitada.",
      "La amoxicilina es primera línea con un esquema de diez días según CDC; cinco días no es la pauta recomendada aquí."
    ],
    "CDC · Clinical Guidance for Group A Streptococcal Pharyngitis (2025)",
    "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"
  ],
  [
    100,
    446,
    "¿Cuál es la causa más frecuente de síntomas dispépticos cuando se realiza una evaluación apropiada?",
    [
      "Consumo crónico de alcohol",
      "Úlcera péptica",
      "Dispepsia funcional",
      "Consumo crónico de AINE"
    ],
    "C",
    "La mayoría de las personas con dispepsia presentan dispepsia funcional tras excluir enfermedad estructural relevante. Es un trastorno de interacción intestino-cerebro; evaluar edad, signos de alarma, fármacos y Helicobacter pylori según contexto.",
    [
      "El alcohol puede exacerbar síntomas, pero no explica la mayoría de los casos.",
      "La úlcera es una causa orgánica importante, pero menos frecuente.",
      "Los AINE pueden causar gastropatía o úlcera, sin ser la causa predominante en conjunto."
    ],
    "British Society of Gastroenterology · Functional dyspepsia guideline (2022)",
    "https://doi.org/10.1136/gutjnl-2022-327737"
  ]
];
const qs=window.LUTIPS_QUESTIONS, reviews=window.LUTIPS_REVIEWS;
const norm=s=>s.normalize('NFC').toLowerCase().trim().replace(/\s+/gu,' ').replace(/^[ .]+|[ .]+$/gu,'');
const sig=q=>JSON.stringify([norm(q.stem),q.letters,q.options.map(norm)]);
const reviewed=new Set(reviews.map(r=>r.questionId||r.page+':'+r.n));
const has=q=>reviewed.has(q.id)||reviewed.has(q.page+':'+q.number);
const additions=[];
for(const [page,n,stem,options,answer,why,reasons,source,url] of rows){
 const matches=qs.filter(q=>q.page===page&&q.number===n);
 if(matches.length!==1)continue;
 const q=matches[0];
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 const candidates=[q];
 // Only exact original text and option order, never approximate matching.
 if(q.options.length>=2&&q.letters.join('')==='ABCDE'.slice(0,q.options.length)&&q.options.every(o=>o.trim())&&!/\b(foto|imagen|figura|trazado)\b/i.test(q.stem)){
  for(const other of qs)if(other.id!==q.id&&sig(other)===sig(q))candidates.push(other);
 }
 for(const item of candidates){
  if(has(item))continue;
  const r={page:item.page,n:item.number,questionId:item.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-02',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote21',reviewOrigin:page+':'+n,originalReview:{stem:item.stem,options:item.options.length?item.options:[item.original],why:'Transcripción histórica conservada. La versión de estudio explicita los datos clínicos necesarios y corrige las imprecisiones cuando corresponde.'}};
  reviews.push(r); additions.push(r); reviewed.add(item.id);
 }
}
window.LUTIPS_BATCH21=additions.map(r=>r.questionId);
})();
