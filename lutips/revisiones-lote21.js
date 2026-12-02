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
