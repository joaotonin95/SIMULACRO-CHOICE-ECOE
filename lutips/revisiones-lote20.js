// Casos con revisión bibliográfica y transcripciones cotejadas con el banco revisado.
{
 const cases = {
  "pdf-novas-7:4": {
    "stem": "Varón de 60 años con cefalea súbita, máxima en menos de un minuto, que comenzó hace dos horas. Está lúcido, sin focalidad, con TA de 220/110 mmHg. Ante la sospecha de hemorragia subaracnoidea, ¿qué estudio pedís primero? [Adaptada para estudio.]",
    "options": [
      "TAC de encéfalo sin contraste",
      "Punción lumbar",
      "Fondo de ojo",
      "Reposo y observación en guardia"
    ],
    "answer": "A",
    "why": "Una cefalea en trueno obliga a buscar hemorragia subaracnoidea con TC de cráneo urgente sin contraste, incluso con examen neurológico normal. La presión elevada no establece por sí sola la causa.",
    "wrong": {
      "B": "La punción lumbar no es el estudio inicial. Su indicación posterior depende del momento, resultado e interpretación de la TC.",
      "C": "El fondo de ojo puede aportar datos de lesión hipertensiva, pero no descarta una hemorragia subaracnoidea.",
      "D": "Observar sin neuroimagen demora el diagnóstico de una causa potencialmente grave."
    },
    "source": "NICE NG228, sospecha de hemorragia subaracnoidea, recomendaciones 1.1.7–1.1.11",
    "url": "https://www.nice.org.uk/guidance/ng228/resources/subarachnoid-haemorrhage-caused-by-a-ruptured-aneurysm-diagnosis-and-management-pdf-66143842385605#page=8",
    "verified": "2026-11-30"
  },
  "pdf-novas-11:14": {
    "stem": "En una espirometría válida, el VEF1 posbroncodilatador es del 76 % del predicho y el cociente VEF1/CVF medido es 0,82 (límite inferior de normalidad 0,70). ¿Qué conclusión permiten estos datos? [Adaptada para estudio.]",
    "options": [
      "Obstrucción moderada",
      "Obstrucción grave",
      "No se demuestra obstrucción espirométrica",
      "Diagnóstico de fibrosis pulmonar"
    ],
    "answer": "C",
    "why": "El cociente posbroncodilatador medido (0,82) supera el límite inferior de normalidad (0,70). No hay patrón obstructivo espirométrico. Un VEF1 bajo aislado requiere interpretar los demás volúmenes y la calidad de la prueba.",
    "wrong": {
      "A": "Un VEF1 del 76 % del predicho por sí solo no define obstrucción moderada. Primero debe demostrarse un cociente reducido.",
      "B": "Tampoco hay un cociente bajo que permita clasificar el defecto como obstructivo grave.",
      "D": "La espirometría no diagnostica fibrosis. Si se sospecha restricción se mide la capacidad pulmonar total y se estudia su causa."
    },
    "source": "ERS/ATS · Technical standard on interpretive strategies for routine lung function tests, clasificación de patrones",
    "url": "https://doi.org/10.1183/13993003.01499-2021",
    "verified": "2026-11-30"
  },
  "diciembre-2022:95": {
    "stem": "Como se clasifica una muerte de una mujer embarazada a causa de un linfoma que había sido diagnostica previamente al embarazo y se agravó a causa de este?",
    "options": [
      "Muerte materna indirecta",
      "Muerte materna no reducible",
      "Muerte materna directa",
      "Muerte materna precoz"
    ],
    "answer": "A",
    "why": "El linfoma era preexistente y se agravó por los efectos del embarazo. Ese vínculo permite clasificar el fallecimiento como muerte materna indirecta.",
    "wrong": {
      "B": "La reducibilidad se refiere a posibilidades de prevención y no clasifica la causa como directa o indirecta.",
      "C": "La muerte directa deriva de complicaciones obstétricas, intervenciones u omisiones relacionadas con su manejo.",
      "D": "El momento del fallecimiento no sustituye la clasificación etiológica solicitada."
    },
    "source": "OMS · Guía de referencia de la CIE-11, muertes obstétricas directas e indirectas",
    "url": "https://icdcdn.who.int/icd11referenceguide/en-2025-01/refguide.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:79": {
    "stem": "Varón de 75 kg con uretritis purulenta y diplococos gramnegativos intracelulares en el exudado. Se tomaron muestras para gonococo y clamidia. No tiene alergias y aún no se descartó clamidia. ¿Qué tratamiento inicial corresponde? [Adaptada para estudio.]",
    "options": [
      "Ceftriaxona 500 mg IM más una sola dosis oral de doxiciclina.",
      "Ciprofloxacina 500 mg cada 12 horas por siete días.",
      "Ciprofloxacina por siete días más azitromicina 1 g en dosis única.",
      "Ceftriaxona 500 mg IM una vez más doxiciclina 100 mg VO cada 12 horas por siete días."
    ],
    "answer": "D",
    "why": "En un adulto de 75 kg corresponde ceftriaxona 500 mg IM en dosis única para gonococo. Mientras no se descarte clamidia se agrega doxiciclina 100 mg por vía oral cada doce horas durante siete días.",
    "wrong": {
      "A": "Una única dosis de doxiciclina no completa el tratamiento recomendado para posible clamidia.",
      "B": "La ciprofloxacina empírica no ofrece cobertura confiable del gonococo sin sensibilidad documentada.",
      "C": "Agregar azitromicina a ciprofloxacina no resuelve la falta de cobertura gonocócica empírica confiable."
    },
    "source": "Guía argentina de recomendaciones de diagnóstico y tratamiento de las ITS · Infección gonocócica no complicada",
    "url": "https://sad.org.ar/wp-content/uploads/2025/06/Guia-de-recomendaciones-de-diagnostico-y-tratamiento-de-las-Infecciones-de-Transmision-Sexual.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:46": {
    "stem": "En un paciente con adenocarcinoma de páncreas confirmado, ¿qué marcador sérico puede contribuir al seguimiento si estaba elevado antes del tratamiento? [Adaptada para estudio.]",
    "options": [
      "Alfa feto proteína",
      "CA 125",
      "CA 15-3",
      "CA 19-9"
    ],
    "answer": "D",
    "why": "Si estaba elevado al diagnóstico de un adenocarcinoma pancreático, el CA 19-9 puede seguirse junto con la clínica y las imágenes para evaluar respuesta. La colestasis también puede elevarlo, por lo que un resultado aislado no diagnostica cáncer.",
    "wrong": {
      "A": "La alfafetoproteína se usa especialmente en hepatocarcinoma y algunos tumores germinales.",
      "B": "El CA 125 se utiliza sobre todo para el seguimiento del cáncer epitelial de ovario.",
      "C": "El CA 15-3 tiene aplicaciones en el seguimiento de algunos cánceres de mama."
    },
    "source": "Instituto Nacional del Cáncer de EE. UU. · Pruebas de marcadores tumorales más comunes, CA 19-9",
    "url": "https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/diagnostico/lista-marcadores-tumorales",
    "verified": "2026-11-27"
  },
  "L310:49:1020": {
    "stem": "Mujer de 30 años con dolor súbito en abdomen inferior, fiebre y vómitos. ¿Qué hallazgo orienta más directamente a irritación peritoneal? [Adaptada para estudio.]",
    "options": [
      "Dolor a la descompresión brusca (signo de Blumberg).",
      "Ruidos hidroaéreos disminuidos.",
      "Puñopercusión lumbar positiva.",
      "Equimosis periumbilical (signo de Cullen)."
    ],
    "answer": "A",
    "why": "El aumento del dolor al retirar la mano tras una palpación suave sugiere irritación peritoneal. En este cuadro justifica evaluación urgente de causas abdominales y ginecológicas.",
    "wrong": {
      "B": "Los ruidos disminuidos pueden acompañar al íleo y son poco específicos por sí solos.",
      "C": "La puñopercusión lumbar dolorosa orienta a patología renal o de la vía urinaria.",
      "D": "La equimosis periumbilical de Cullen describe un hallazgo cutáneo distinto de la irritación peritoneal."
    },
    "source": "Manual MSD profesional · Dolor abdominal agudo, examen físico",
    "url": "https://www.msdmanuals.com/es/professional/trastornos-gastrointestinales/abdomen-agudo-y-gastroenterolog%C3%ADa-quir%C3%BArgica/dolor-abdominal-agudo",
    "verified": "2026-11-27"
  },
  "L965:147:3588": {
    "stem": "Antes de iniciar corticoides sistémicos en una uveítis, ¿qué principio es correcto?",
    "options": [
      "Investigar etiologías infecciosas (sífilis, tuberculosis y toxoplasmosis según fenotipo y riesgo)",
      "Descartar únicamente sarcoidosis",
      "Descartar solo sífilis y asumir que no existe otra infección",
      "Descartar solo toxoplasmosis en todos los casos"
    ],
    "answer": "A",
    "why": "La inmunosupresión puede agravar una uveítis infecciosa. Sífilis se considera ampliamente; TB y toxoplasmosis se estudian según epidemiología, fenotipo y plan de inmunosupresión. No usar corticoides sistémicos aislados si se sospecha infección activa.",
    "wrong": {
      "B": "Sarcoidosis es inflamatoria, no excluye infección.",
      "C": "Puede omitir TB u otras causas.",
      "D": "Toxoplasmosis no es la única etiología."
    },
    "source": "AAO, Clinical Pearls for Uveitis",
    "url": "https://www.aao.org/young-ophthalmologists/yo-info/article/clinical-pearls-uveitis-five-dos-five-don-ts",
    "verified": "2026-12-01"
  },
  "pdf-novas-6:11": {
    "stem": "En un adolescente con fiebre, rigidez de nuca y petequias, el LCR tiene predominio neutrofílico, glucosa baja y diplococos gramnegativos. ¿Cuál es la etiología más probable? [Adaptada para estudio.]",
    "options": [
      "Meningitis neoplásica",
      "Enterovirus",
      "Infección aguda por VIH",
      "Neisseria meningitidis"
    ],
    "answer": "D",
    "why": "Los diplococos gramnegativos en LCR orientan al meningococo. Las petequias refuerzan esa sospecha en el adolescente febril con meningismo.",
    "wrong": {
      "A": "La infiltración neoplásica puede bajar la glucorraquia, pero no produce diplococos.",
      "B": "El enterovirus puede causar meningitis, pero no explica bacterias visibles en el Gram.",
      "C": "El VIH agudo puede dar un síndrome meníngeo aséptico. Los diplococos orientan a una causa bacteriana."
    },
    "source": "CDC, Clinical Overview of Meningococcal Disease, causa y presentación",
    "url": "https://www.cdc.gov/meningococcal/hcp/clinical/",
    "verified": "2026-11-30"
  },
  "diciembre-2022:52": {
    "stem": "Varón de 42 años con orina color té sin coágulos, edema de miembros inferiores y TA 150/95 mmHg. El sedimento muestra eritrocitos dismórficos y cilindros hemáticos. ¿Qué síndrome explica el cuadro? [Adaptada para estudio.]",
    "options": [
      "Tumor de testículo",
      "Síndrome nefrítico",
      "Gonorreae",
      "Cólico renal"
    ],
    "answer": "B",
    "why": "La hematuria glomerular con cilindros hemáticos, edema e hipertensión corresponde a un síndrome nefrítico. Los eritrocitos dismórficos ayudan a localizar el origen del sangrado.",
    "wrong": {
      "A": "El tumor testicular suele manifestarse por una masa escrotal y no produce cilindros hemáticos.",
      "C": "La uretritis gonocócica suele causar secreción y disuria, sin sedimento glomerular.",
      "D": "El cólico renal puede causar hematuria con dolor lumbar, pero no explica los cilindros hemáticos ni el edema."
    },
    "source": "Manual MSD profesional · Generalidades sobre el síndrome nefrítico, sedimento urinario",
    "url": "https://www.msdmanuals.com/es/professional/nefrolog%C3%ADa/glomerulopat%C3%ADas/generalidades-sobre-el-s%C3%ADndrome-nefr%C3%ADtico",
    "verified": "2026-11-27"
  },
  "diciembre-2022:65": {
    "stem": "Adulto estable con forúnculo drenado y celulitis circundante extensa, apto para tratamiento oral. El cultivo informa Staphylococcus aureus resistente a meticilina (SAMR), sensible a clindamicina, con D-test negativo. ¿Cuál de las opciones cubre el aislamiento? [Adaptada para estudio.]",
    "options": [
      "Cefalexina",
      "Penicilina",
      "Clindamicina",
      "Amoxicilina"
    ],
    "answer": "C",
    "why": "El drenaje controla el foco purulento. Ante celulitis extensa que requiere antibiótico, la clindamicina oral cubre el SAMR documentado como sensible y también los estreptococos. El D-test negativo descarta resistencia inducible en el aislamiento estudiado.",
    "wrong": {
      "A": "La cefalexina puede tratar infecciones por estafilococo sensible a meticilina, pero no es activa frente a este SAMR.",
      "B": "La penicilina común no ofrece cobertura eficaz contra este SAMR.",
      "D": "La amoxicilina sola tampoco es activa contra el aislamiento resistente a meticilina."
    },
    "source": "Consenso argentino · Guía de manejo de las infecciones de piel y partes blandas, infecciones purulentas",
    "url": "https://sad.org.ar/wp-content/uploads/2025/06/Guia-de-manejo-de-las-Infecciones-de-Piel-y-Partes-Blandas.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:65": {
    "stem": "¿Cuál es el diagnóstico más probable de una mujer embarazada en 38 semanas de gestación, que cursa cuarto embarazo y consulta por dolor abdominal intenso acompañado de sangrado vaginal? En el examen físico el útero en encuentra tenso y no se auscultan latidos fetales, la mujer tiene 3 hijos sanos.",
    "options": [
      "Placenta previa",
      "Vasa previa",
      "Embarazo ectópico",
      "Desprendimiento de placenta normoinserta"
    ],
    "answer": "D",
    "why": "El dolor intenso con sangrado, hipertonía uterina y compromiso fetal grave es característico de desprendimiento prematuro de placenta normoinserta. Parte de la pérdida de sangre puede quedar oculta.",
    "wrong": {
      "A": "La placenta previa suele producir sangrado indoloro con útero relajado.",
      "B": "La rotura de vasa previa puede causar sangrado fetal tras la rotura de membranas, pero no explica típicamente el útero doloroso e hipertónico.",
      "C": "El embarazo ectópico habitual se manifiesta al comienzo de la gestación y no explica este cuadro intraparto a término."
    },
    "source": "Manual MSD profesional · Desprendimiento placentario, signos y síntomas",
    "url": "https://www.msdmanuals.com/es/professional/ginecolog%C3%ADa-y-obstetricia/complicaciones-prenatales/desprendimiento-placentario",
    "verified": "2026-11-27"
  },
  "febrero-2023:66": {
    "stem": "Recién nacido de término vigoroso, sin indicación de separar de inmediato a la madre y al bebé. ¿Qué afirmación sobre el pinzamiento del cordón es correcta? [Adaptada para estudio.]",
    "options": [
      "Debe pinzarse antes del minuto para prevenir policitemia en todos los recién nacidos.",
      "Diferirlo al menos un minuto favorece los depósitos de hierro durante los primeros meses.",
      "El momento del pinzamiento no modifica el aporte de hierro al recién nacido.",
      "Diferirlo evita toda necesidad de hierro durante el primer año."
    ],
    "answer": "B",
    "why": "En un recién nacido vigoroso, diferir el pinzamiento al menos un minuto permite la transfusión placentaria y mejora las reservas de hierro durante los primeros meses. Esto no elimina la necesidad de evaluar la prevención de ferropenia según edad y riesgo.",
    "wrong": {
      "A": "No se recomienda el pinzamiento sistemático antes del minuto con el objetivo de prevenir policitemia.",
      "C": "El momento del pinzamiento sí influye en el volumen de sangre transferido y el hierro disponible.",
      "D": "El beneficio sobre las reservas de hierro no garantiza que ningún lactante necesite hierro durante todo el primer año."
    },
    "source": "OMS · Optimal timing of cord clamping for the prevention of iron deficiency anaemia in infants",
    "url": "https://www.who.int/tools/elena/interventions/cord-clamping",
    "verified": "2026-11-27"
  },
  "abril-2022:50": {
    "stem": "Paciente de 34 años, fumador, con dolor epigástrico de un mes, sin sangrado, anemia, pérdida de peso ni factores de alto riesgo para cáncer gástrico. No toma IBP ni recibió antibióticos o bismuto recientemente. Además de la cesación tabáquica, ¿cómo iniciar el estudio? [Adaptada para estudio.]",
    "options": [
      "Endoscopía digestiva alta urgente.",
      "Antiácidos como única medida, sin evaluar infección.",
      "Test de aliento con urea o antígeno fecal para H. pylori.",
      "Serología de H. pylori como prueba confirmatoria de infección activa."
    ],
    "answer": "C",
    "why": "En este adulto joven con dispepsia sin alarmas corresponde investigar infección activa por H. pylori y tratarla si se confirma. El antígeno fecal y el test de aliento son pruebas no invasivas apropiadas.",
    "wrong": {
      "A": "Sin alarmas ni riesgo aumentado no se indica endoscopía de entrada.",
      "B": "La mejoría sintomática con antiácidos no evalúa la infección.",
      "D": "La serología puede persistir positiva después de una infección pasada."
    },
    "source": "American College of Gastroenterology · Guideline Highlights 2024, When to test for H. pylori",
    "url": "https://gi.org/wp-content/uploads/2025/01/ACG-Hpylori-Guidelines-Highlights-2024-FINAL.pdf.pdf",
    "verified": "2026-11-26"
  },
  "febrero-2023:68": {
    "stem": "Niño de 11 años de una zona rural de Entre Ríos con fiebre, escalofríos y mialgias. En las últimas horas desarrolla dificultad respiratoria. Presenta hemoconcentración, trombocitopenia, leucocitosis y linfocitos atípicos. Entre las opciones disponibles, ¿qué diagnóstico es más probable? [Adaptada para estudio.]",
    "options": [
      "Síndrome pulmonar por hantavirus",
      "Intoxicación aguda por organofosforados",
      "Brucelosis aguda."
    ],
    "answer": "A",
    "why": "El pródromo febril seguido de dificultad respiratoria con hemoconcentración, trombocitopenia, leucocitosis y linfocitos reactivos orienta a síndrome cardiopulmonar por hantavirus. La exposición rural aumenta la sospecha y la progresión exige evaluación urgente.",
    "wrong": {
      "B": "En la intoxicación por organofosforados predomina un síndrome colinérgico, con secreciones, miosis o fasciculaciones.",
      "C": "La brucelosis puede causar fiebre y mialgias tras exposición rural, pero explica peor la combinación hematológica y el deterioro respiratorio rápido."
    },
    "source": "Ministerio de Salud de la Nación · Hantavirosis, diagnóstico del síndrome cardiopulmonar",
    "url": "https://www.argentina.gob.ar/sites/default/files/hantavirosis_o_infeccion_por_hantavirus_2024.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:70": {
    "stem": "Una mujer de 60 años completa una mamografía diagnóstica con vistas magnificadas. ¿Qué patrón de calcificaciones justifica una recomendación de biopsia? [Adaptada para estudio.]",
    "options": [
      "Calcificaciones gruesas típicas en palomitas de maíz.",
      "Calcificaciones redondas dispersas y estables.",
      "Microcalcificaciones finas pleomórficas de aparición reciente, agrupadas y clasificadas BI-RADS 4.",
      "Calcificaciones vasculares típicas."
    ],
    "answer": "C",
    "why": "La morfología fina pleomórfica y la distribución agrupada nueva son sospechosas. Ante una evaluación BI-RADS 4 corresponde obtener tejido, habitualmente mediante biopsia percutánea guiada por imágenes. El número de calcificaciones por sí solo no define la indicación.",
    "wrong": {
      "A": "Las calcificaciones gruesas típicas en palomitas de maíz corresponden a un patrón benigno.",
      "B": "Las calcificaciones redondas dispersas y estables sin otros signos sospechosos no justifican biopsia por sí solas.",
      "D": "Las calcificaciones que delinean los vasos con aspecto típico son benignas."
    },
    "source": "ACR · BI-RADS, léxico mamográfico de calcificaciones y categorías de evaluación",
    "url": "https://cs.acr.org/-/media/ACR/Files/RADS/BI-RADS/BIRADS-Poster.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:71": {
    "stem": "¿Cuál es el diagnóstico más probable de una niña de 2 años que en la consulta de control se encuentra con acentuada palidez, distensión abdominal y hepatomegalia? En dos oportunidades, en otro centro médico, se le solicitaron radiografías de tórax donde se le observo infiltrado intersticial errático y en los exámenes de laboratorio presentaba 28.000 glóbulos blancos/ mm3, con 58% de eosinófilos, Hb 8,9 g/100 ml y plaquetas normales?",
    "options": [
      "Hemosiderosis pulmonar idiopática",
      "Toxoplasmosis congénita",
      "Toxocariasis sistémica",
      "Leucemia eosinofílica"
    ],
    "answer": "C",
    "why": "En una niña pequeña, la eosinofilia muy marcada con hepatomegalia y lesiones pulmonares migratorias sugiere larva migrans visceral por Toxocara. La exposición a suelo contaminado y la serología ayudan a sustentar el diagnóstico.",
    "wrong": {
      "A": "La hemosiderosis pulmonar puede causar anemia e infiltrados por hemorragia alveolar, pero la eosinofilia extrema no es típica.",
      "B": "En toxoplasmosis congénita orientan más las manifestaciones oculares y neurológicas que los infiltrados erráticos eosinofílicos.",
      "D": "Una neoplasia hematológica entra en el diferencial de hipereosinofilia persistente, pero el patrón hepatopulmonar migratorio en esta edad orienta primero a parasitosis."
    },
    "source": "CDC · Clinical Overview of Toxocariasis, compromiso visceral",
    "url": "https://www.cdc.gov/toxocariasis/hcp/clinical-overview/index.html",
    "verified": "2026-11-27"
  },
  "febrero-2023:73": {
    "stem": "¿Cuál es la conducta más adecuada, según LEY 26529 con un paciente lucido de 75 años internado por insuficiencia renal que se niega a ser dializado, luego que se le explico a él y a sus familiares las características del procedimiento, los beneficios y los riesgos que conlleva?",
    "options": [
      "Aceptar la decisión del paciente de rechazar el tratamiento, aunque no exprese causa alguna de su decisión.",
      "Aceptar la decisión del paciente y solicitar que deje por escrito en la HC los motivos de esta.",
      "Solicitar al servicio social que cite a la familia para explicar los riesgos y solicitar un recurso de amparo",
      "Informar a los familiares del paciente que ellos pueden autorizar el tratamiento frente al riesgo de vida del paciente."
    ],
    "answer": "A",
    "why": "Una persona con capacidad para decidir puede rechazar la diálisis después de recibir información comprensible, sin obligación de expresar un motivo. El equipo documenta la decisión informada y ofrece seguimiento y cuidados acordes.",
    "wrong": {
      "B": "Corresponde registrar el rechazo y la información brindada. No se puede exigir al paciente que justifique su decisión por escrito.",
      "C": "La intervención social puede acompañar si el paciente lo desea, pero no corresponde buscar autorización para imponer el tratamiento.",
      "D": "La familia no sustituye la voluntad de una persona capaz que ya expresó su decisión."
    },
    "source": "Ley nacional 26.529 · Derechos del paciente, artículo 2 inciso e, autonomía de la voluntad",
    "url": "https://www4.diputados.gov.ar/dependencias/dsecretaria/Leyes/26529.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:81": {
    "stem": "Paciente mujer de 50 años concurre a control periódico de salud. Como antecedentes refiere ser hipertensa y tabaquista de 15 cigarrillos. Quiere realizar tratamiento con Bupropión, ya que su vecina tuvo éxito con ese tratamiento. ¿Cuál de las siguientes es una contraindicación absoluta para el uso de Bupropión?",
    "options": [
      "Epilepsia.",
      "Hiperglucemia en ayunas.",
      "Displasia mamaria.",
      "Dislipemia"
    ],
    "answer": "A",
    "why": "El bupropión disminuye el umbral convulsivo y está contraindicado en personas con epilepsia. En una persona hipertensa también corresponde controlar la presión al evaluar el tratamiento.",
    "wrong": {
      "B": "La hiperglucemia en ayunas aislada no es una contraindicación absoluta para el bupropión.",
      "C": "La displasia mamaria no es una contraindicación específica para este medicamento.",
      "D": "La dislipemia requiere manejo cardiovascular, pero no contraindica por sí sola el bupropión."
    },
    "source": "Ministerio de Salud de la Nación · Guía nacional de tratamiento de la adicción al tabaco, versión breve 2024, bupropión",
    "url": "https://www.argentina.gob.ar/sites/default/files/2023/10/gpc-tabaco-breve-08-2024_2392024-2.pdf",
    "verified": "2026-11-27"
  },
  "pdf-novas-3:7": {
    "stem": "En la evaluación primaria de un adulto politraumatizado, ya se descartó o controló una hemorragia externa exanguinante. ¿En qué orden continúa la evaluación? [Adaptada para estudio.]",
    "options": [
      "Protección de la vía aérea y columna cervical; circulación; daño neurológico, respiración y exposición y control ambiental.",
      "Respiración; circulación; control de vía aérea y columna cervical; neurológico, exposición y control ambiental.",
      "Protección de la vía aérea y columna cervical; respiración; circulación; daño neurológico; exposición y control ambiental.",
      "Respiración; exposición y control ambiental; circulación; protección de la vía aérea y columna cervical; daño neurológico"
    ],
    "answer": "C",
    "why": "Una vez descartada o controlada una hemorragia externa exanguinante, se evalúan vía aérea con protección cervical, respiración, circulación, estado neurológico y exposición con prevención de hipotermia. Cada amenaza se trata al identificarla.",
    "wrong": {
      "A": "Deja la respiración para después de la evaluación neurológica, con riesgo de pasar por alto hipoxia.",
      "B": "Comienza por la ventilación sin haber comprobado la permeabilidad de la vía aérea.",
      "D": "Anteponer la exposición al control de vía aérea y circulación demora intervenciones vitales."
    },
    "source": "UCSF, Trauma Guidelines 2026, evaluación primaria xABCDE de ATLS 11",
    "url": "https://orthosurgery.ucsf.edu/sites/default/files/2026-03/WED-1045-Colwell-PDF-HREM%202026%20-%20Trauma%20Guidelines.pdf#page=31",
    "verified": "2026-11-30"
  },
  "febrero-2023:75": {
    "stem": "Una paciente de 4 años es evaluada por diarrea de 3 meses de evolución. La madre refiere heces desligadas, pálidas y de olor fétido. También relata que la niña se encuentra irritable con menos apetito y que presenta distensión abdominal frecuentemente. No presenta antecedentes patológicos personales ni familiares. El examen físico es normal. Presenta peso y talla en percentilo 10. ¿Qué estudio de laboratorio es el más adecuado en esta instancia?",
    "options": [
      "Anticuerpos IgG antigliadina e IgA antirreticulina",
      "Anticuerpos IgG antiendomisio e IgG antigliadina",
      "Anticuerpos IgA antitransglutaminasa e IgA total.",
      "HLA DQ2 y DQ8"
    ],
    "answer": "C",
    "why": "Con síntomas de malabsorción, se solicitan anticuerpos IgA antitransglutaminasa tisular e IgA total mientras la niña consume gluten. Si hay déficit de IgA, se eligen pruebas específicas de tipo IgG.",
    "wrong": {
      "A": "La antigliadina convencional y la antirreticulina no integran el estudio inicial preferido.",
      "B": "Iniciar por pruebas IgG sin conocer la IgA total no es la estrategia habitual a esta edad.",
      "D": "HLA-DQ2/DQ8 tiene utilidad en situaciones seleccionadas. Un resultado positivo es frecuente y no confirma celiaquía."
    },
    "source": "Sociedad Argentina de Pediatría · Enfermedad celíaca en pediatría, algoritmo diagnóstico, 2024",
    "url": "https://www.sap.org.ar/uploads/consensos/consensos_enfermedad-celiaca-en-pediatria-caracteristicas-clinicas-y-metodologia-diagnostica-151.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:82": {
    "stem": "Concurre al Centro de salud una paciente de 20 años porque hace 12hs. Refiere rotura del preservativo durante la relación sexual con su pareja. Como antecedentes de relevancia es tabaquista de 15 cigarrillos por día y sufre de migrañas realizando tratamiento preventivo con propanolol. No utiliza otro método anticonceptivo. No tiene deseos de maternidad por el momento. Una amiga le recomendó que tomara la \"píldora del día después\". ¿Cuál es la conducta más adecuada en este momento?",
    "options": [
      "Indicar Levonorgestrel 1,5 mg en una dosis única.",
      "Indicar Levonorgestrel 0,75 mg en una dosis única.",
      "Contraindicar anticoncepción hormonal de emergencia.",
      "Solicitar laboratorio previo a la anticoncepción hormonal de emergencia."
    ],
    "answer": "A",
    "why": "Ante la rotura del preservativo hace 12 horas, puede tomar levonorgestrel 1,5 mg en una dosis cuanto antes. La migraña, el tabaquismo y el propranolol no contraindican este método de emergencia sin estrógeno.",
    "wrong": {
      "B": "Un único comprimido de 0,75 mg aporta la mitad de la dosis total.",
      "C": "Las precauciones que se aplican a ciertos anticonceptivos con estrógeno no impiden usar levonorgestrel de emergencia.",
      "D": "No se requieren análisis de rutina antes de administrarlo. Esperar demoraría el acceso."
    },
    "source": "AMAdA · Consenso de anticoncepción de emergencia 2026, anticonceptivos orales de emergencia",
    "url": "https://amada.org.ar/images/AMAdA_Consenso_de_anticoncepcion_de_emergencia_2026.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:78": {
    "stem": "Paciente de zona endémica con exposición a vinchucas, edema elástico e indoloro de los párpados superior e inferior de un solo ojo y adenopatía preauricular ipsilateral. ¿Qué diagnóstico y signo corresponden? [Adaptada para estudio.]",
    "options": [
      "Conjuntivitis viral.",
      "Chagas agudo con signo de Romaña.",
      "Dacriocistitis aguda.",
      "Blefaritis."
    ],
    "answer": "B",
    "why": "El signo de Romaña combina edema indoloro de ambos párpados de un mismo ojo con adenopatía regional. En el contexto epidemiológico apropiado sugiere puerta de entrada conjuntival de T. cruzi y requiere estudio de infección aguda.",
    "wrong": {
      "A": "La conjuntivitis viral puede dar adenopatía preauricular, pero explica peor el edema bipalpebral elástico e indoloro característico en este contexto.",
      "C": "La dacriocistitis suele producir dolor y tumefacción localizada sobre el saco lagrimal, junto al canto medial.",
      "D": "La blefaritis suele manifestarse con irritación y descamación del borde palpebral, sin este complejo ganglionar."
    },
    "source": "Ministerio de Salud de la Nación · Guía para la atención al paciente con enfermedad de Chagas, complejo oftalmoganglionar",
    "url": "https://servicios.infoleg.gob.ar/infolegInternet/anexos/320000-324999/320471/res461.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:79": {
    "stem": "Mujer de 65 años en la Argentina, sin dosis previas contra neumococo y con esquema primario antitetánico completo. Su última doble bacteriana fue hace diez años y todavía no recibió la antigripal de esta temporada. Entre estas tres inmunizaciones, ¿qué corresponde ofrecer? [Adaptada para estudio.]",
    "options": [
      "Antigripal anual y doble bacteriana cada cinco años, sin neumococo.",
      "Antigripal y neumocócica anuales, más doble bacteriana cada diez años.",
      "Antigripal de la temporada, VCN20 y refuerzo de doble bacteriana de adultos.",
      "Solo refuerzo de doble bacteriana."
    ],
    "answer": "C",
    "why": "Para esta paciente corresponden antigripal anual, una dosis de vacuna neumocócica conjugada de 20 serotipos al no tener dosis previas y refuerzo de doble bacteriana de adultos al cumplirse diez años. Se revisa además el resto del carnet.",
    "wrong": {
      "A": "El refuerzo habitual de doble bacteriana después de un esquema primario completo es cada diez años, no cada cinco.",
      "B": "La vacuna neumocócica no se indica todos los años.",
      "D": "La doble bacteriana sola deja sin cubrir las indicaciones de gripe y neumococo."
    },
    "source": "Ministerio de Salud de la Nación · Calendario nacional de vacunación, personas de 65 años y más",
    "url": "https://www.argentina.gob.ar/salud/vacunas/vacunacion-adultosmayores",
    "verified": "2026-11-27"
  },
  "diciembre-2022:87": {
    "stem": "Llega a la guardia un niño de 2 años, con fiebre de 40 °C cada 6 horas de 72 horas de evolución, rinorrea tos y conjuntivitis. Al examen físico además de lo descripto se observa un exantema maculo papular en región retroauricular, rostro y torso. Se auscultan rales subcrepitantes y el niño luce enfermo. ¿Cuál considera usted el diagnóstico más probable?",
    "options": [
      "Escarlatina.",
      "Sarampión.",
      "Varicela.",
      "Rubeola."
    ],
    "answer": "B",
    "why": "La fiebre alta con tos, coriza y conjuntivitis, seguida de un exantema que comienza en la cara y desciende al tronco, hace sospechar sarampión. El compromiso respiratorio puede acompañar la infección.",
    "wrong": {
      "A": "La escarlatina suele acompañar una faringitis y produce exantema áspero al tacto.",
      "C": "En la varicela son típicas las vesículas en brotes y en distintos estadios.",
      "D": "La rubéola suele ser más leve y puede acompañarse de adenopatías retroauriculares. Una lesión cutánea retroauricular no equivale a una adenopatía."
    },
    "source": "Ministerio de Salud de la Nación · Sarampión, síntomas y prevención",
    "url": "https://www.argentina.gob.ar/salud/sarampion/sintomas",
    "verified": "2026-11-27"
  },
  "febrero-2023:82": {
    "stem": "Adulto con EPOC y deterioro respiratorio agudo. Está obnubilado, no protege la vía aérea y presenta hipotensión con hipoperfusión pese a la reanimación inicial. FR 40/min, saturación 77 % y PaO₂ 50 mmHg pese a oxígeno suplementario. ¿Cuál es la conducta respiratoria inmediata? [Adaptada para estudio.]",
    "options": [
      "Disminuir la fracción inspirada de oxígeno.",
      "Intubar e iniciar ventilación mecánica invasiva, junto con el sostén circulatorio.",
      "Esperar otra gasometría sin modificar el soporte.",
      "Administrar bicarbonato como única medida."
    ],
    "answer": "B",
    "why": "La hipoxemia grave persistente junto con incapacidad para proteger la vía aérea y compromiso circulatorio exige intubación y ventilación invasiva con soporte hemodinámico. La ventilación no invasiva requiere condiciones de seguridad ausentes aquí.",
    "wrong": {
      "A": "Reducir el oxígeno agravaría la hipoxemia. Debe titularse y asegurarse ventilación efectiva.",
      "C": "Puede repetirse la gasometría durante el manejo, pero esperar sin sostén respiratorio expone a paro.",
      "D": "El bicarbonato no corrige la insuficiencia respiratoria ni protege la vía aérea."
    },
    "source": "GOLD 2027 · Manejo de las exacerbaciones, indicaciones de ventilación mecánica invasiva",
    "url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.0-15Nov2026_Reduced_WMV.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:90": {
    "stem": "Una persona planifica un embarazo y no presenta factores de alto riesgo para defectos del tubo neural. ¿Qué dosis diaria de ácido fólico se recomienda para prevención primaria? [Adaptada para estudio.]",
    "options": [
      "0,4 mg",
      "2 mg",
      "5 mg",
      "10 mg"
    ],
    "answer": "A",
    "why": "En riesgo habitual se recomiendan 0,4 mg diarios, equivalentes a 400 microgramos, desde antes de la concepción y durante el primer trimestre. El comienzo preconcepcional importa porque el tubo neural cierra temprano.",
    "wrong": {
      "B": "Dos miligramos superan la dosis habitual de prevención primaria en esta situación.",
      "C": "Cinco miligramos se reservan para situaciones de mayor riesgo, como un embarazo previo afectado por un defecto del tubo neural.",
      "D": "Diez miligramos no son la dosis preventiva de rutina."
    },
    "source": "Ministerio de Salud de la Nación · GPC de atención prenatal de bajo riesgo, suplementación con ácido fólico",
    "url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-07/GPC%20Atenci%C3%B3n%20Prenatal%20de%20Bajo%20Riesgo%202023.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:59": {
    "stem": "¿Cuál es la conducta más adecuada con una mujer de 30 años con diagnostico serológico de enfermedad de Chagas que trae a la consulta exámenes de laboratorio, ECG y ecocardiograma normal más una prueba de embarazo negativa?",
    "options": [
      "Indicar controles anuales cardiológicos",
      "Solicitar ergometría y esperar el resultado para decidir el seguimiento",
      "Derivar a infectología para seguimiento",
      "Indicar tratamiento con Benznidazol por 60 días"
    ],
    "answer": "D",
    "why": "En una mujer de 30 años con infección confirmada, sin embarazo ni contraindicaciones, corresponde ofrecer tratamiento etiológico. El esquema habitual de benznidazol dura 60 días y requiere seguimiento de tolerancia, controles de laboratorio y evitar el embarazo durante el tratamiento.",
    "wrong": {
      "A": "La vigilancia cardiológica es parte del seguimiento, pero no sustituye la oportunidad de tratamiento etiológico.",
      "B": "Una ergometría no es requisito para decidir el tratamiento en esta paciente sin síntomas ni alteraciones en el ECG o el ecocardiograma.",
      "C": "La interconsulta puede apoyar el manejo, pero limitar la conducta al seguimiento omite ofrecer tratamiento."
    },
    "source": "Ministerio de Salud de la Nación · Chagas, guía breve para equipos de salud, esquema de tratamiento",
    "url": "https://www.argentina.gob.ar/sites/default/files/boceto_guia_de_bolsillo_chagas-91225.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:52": {
    "stem": "Un varón previamente sano de 35 años, trabajador rural de la provincia de Entre Ríos es internado por fiebre, mialgias, cefalea, tos seca y vómitos alimentarios de 4 días de evolución. En el examen físico presenta escasos crepitantes a la auscultación pulmonar y en la radiografía de tórax no hay imágenes de consolidación. Exámenes de laboratorio: 28400 leucocitos/mm3 (neutrófilos 63%), 35000 plaquetas/mm3, LDH y transaminasas elevadas, eritrosedimentación normal. Al segundo día de internación presenta disnea, polipnea e hipoxemia. Se realiza tomografía de tórax y se observan opacidades pulmonares bilaterales e ingresa a terapia intensiva para ventilación mecánica. Evoluciona rápidamente con síndrome de distrés respiratorio del adulto y al tercer dia, con disfunción multiorgánica. ¿Cuál es el diagnostico más probable?",
    "options": [
      "Influenza H1N1",
      "Leptospirosis",
      "Hantavirus",
      "Dengue grave"
    ],
    "answer": "C",
    "why": "El pródromo febril con mialgias y síntomas digestivos seguido de hipoxemia e infiltrados bilaterales rápidamente progresivos, trombocitopenia y leucocitosis orienta a síndrome cardiopulmonar por hantavirus. La residencia y el trabajo rural aportan contexto epidemiológico.",
    "wrong": {
      "A": "La influenza puede causar distrés, pero la transición rápida a compromiso cardiopulmonar con plaquetopenia marcada y exposición rural favorece hantavirosis.",
      "B": "La leptospirosis puede comprometer pulmón y riñón. Aquí no se describen ictericia ni lesión renal temprana y predomina el patrón cardiopulmonar.",
      "D": "El dengue grave puede producir fuga capilar y plaquetopenia, pero la marcada leucocitosis y la evolución pulmonar tras el pródromo son más sugestivas de hantavirosis."
    },
    "source": "Ministerio de Salud de la Nación · Hantavirosis o infección por hantavirus, síndrome cardiopulmonar",
    "url": "https://www.argentina.gob.ar/sites/default/files/hantavirosis_o_infeccion_por_hantavirus_2024.pdf",
    "verified": "2026-11-27"
  },
  "pdf-novas-6:10": {
    "stem": "Una paciente no gestante tiene un chancro típico de inicio reciente y confirmación de sífilis primaria. ¿En qué categoría clínica de vigilancia se encuadra la infección? [Adaptada para estudio.]",
    "options": [
      "Sífilis congénita",
      "Sífilis temprana",
      "Sífilis latente tardía",
      "Control serológico sin infección activa"
    ],
    "answer": "B",
    "why": "La sífilis primaria confirmada, con chancro reciente, corresponde a sífilis temprana en la vigilancia argentina.",
    "wrong": {
      "A": "La sífilis congénita se adquiere por transmisión vertical.",
      "C": "El chancro demuestra enfermedad sintomática primaria, incompatible con una fase latente tardía.",
      "D": "La lesión y la confirmación diagnóstica documentan infección activa."
    },
    "source": "Ministerio de Salud de la Nación, BEN 782, VIII.5.A, definiciones de caso",
    "url": "https://www.argentina.gob.ar/sites/default/files/2025/01/ben_782_se_45.pdf#page=88",
    "verified": "2026-11-30"
  },
  "pdf-novas-9:19": {
    "stem": "Lactante de 6 meses con eritema en glúteos, genitales y superficies convexas de los muslos, con pliegues respetados y sin pústulas satélite. ¿Cuál es el diagnóstico más probable? [Adaptada para estudio.]",
    "options": [
      "Psoriasis del pañal",
      "Dermatitis irritativa del pañal",
      "Dermatitis seborreica",
      "Impétigo"
    ],
    "answer": "B",
    "why": "La dermatitis irritativa del pañal compromete las superficies convexas en contacto con humedad y fricción, con respeto relativo del fondo de los pliegues. La candidiasis suele involucrarlos y puede dar lesiones satélite.",
    "wrong": {
      "A": "La psoriasis del pañal suele formar placas bien delimitadas y puede afectar los pliegues. La distribución en áreas de contacto orienta primero a irritación.",
      "C": "La dermatitis seborreica suele afectar pliegues y puede acompañarse de escamas en cuero cabelludo. No es la distribución característica de este caso.",
      "D": "El impétigo produce pústulas, ampollas o costras. No suele manifestarse solo como eritema simétrico de áreas convexas."
    },
    "source": "Royal Children’s Hospital · Nappy rash, distribución clínica de la dermatitis irritativa",
    "url": "https://www.rch.org.au/clinicalguide/guideline_index/nappy_rash/",
    "verified": "2026-11-30"
  },
  "febrero-2023:60": {
    "stem": "Un niño de 11 años es traído a la guardia por presentar malestar general, cefalea, anorexia, febrícula de 3 días de evolución y desde hace 24 hs dolor e inflamación en la región preauricular derecha. En el examen físico se evidencia tumoración no eritematosa y dolorosa a la palpación que desplaza el lóbulo de la oreja y enrojecimiento del conducto de stenon. Posee el calendario de vacunas completo. ¿Cuál es el diagnostico más probable?",
    "options": [
      "Mucocele",
      "Sialolitiasis",
      "Parotiditis",
      "Adenitis submaxilar"
    ],
    "answer": "C",
    "why": "La tumefacción preauricular dolorosa que desplaza el lóbulo de la oreja y el compromiso del conducto de Stenon localizan la inflamación en la parótida. La vacunación completa reduce el riesgo de paperas, pero no las excluye. La exploración identifica parotiditis, no confirma por sí sola su etiología.",
    "wrong": {
      "A": "Un mucocele suele ser una lesión localizada de la mucosa oral y no produce esta tumefacción glandular febril.",
      "B": "La sialolitiasis suele causar dolor y aumento de volumen relacionados con las comidas, con mayor frecuencia en la glándula submandibular.",
      "D": "La adenitis submaxilar se palpa por debajo de la mandíbula y no explica el desplazamiento del lóbulo ni los cambios en el orificio de Stenon."
    },
    "source": "CDC · Clinical Features of Mumps, parotitis y presentación en vacunados",
    "url": "https://www.cdc.gov/mumps/hcp/clinical-signs/index.html",
    "verified": "2026-11-27"
  },
  "febrero-2023:61": {
    "stem": "Una niña de 20 meses de edad presenta diarrea crónica, palidez, mal progreso ponderal, deposiciones voluminosas y malolientes, sin moco ni sangre, distensión abdominal e inapetencia. ¿Cuál es la etiología más probable para la diarrea crónica de esta niña?",
    "options": [
      "Diarrea crónica inespecífica",
      "Alergia a la proteína de leche de vaca",
      "Enfermedad celiaca",
      "Intolerancia a la lactosa"
    ],
    "answer": "C",
    "why": "La diarrea crónica con deposiciones voluminosas, distensión, palidez y falla de crecimiento orienta a malabsorción por enfermedad celíaca tras la incorporación del gluten. Es una sospecha que requiere evaluación diagnóstica mientras la niña sigue consumiendo gluten.",
    "wrong": {
      "A": "En la diarrea crónica inespecífica del niño pequeño suele conservarse el crecimiento y el estado nutricional.",
      "B": "La alergia a proteínas de leche puede dar síntomas digestivos, pero la combinación de malabsorción, palidez y retraso ponderal favorece celiaquía entre las opciones.",
      "D": "La intolerancia a la lactosa suele causar distensión, gases y diarrea osmótica relacionados con lácteos y explica peor la palidez y el compromiso nutricional prolongado."
    },
    "source": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre enfermedad celíaca, manifestaciones pediátricas",
    "url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000634cnt-guia_enfermedad_celiaca_2016_web.pdf",
    "verified": "2026-11-27"
  },
  "febrero-2023:62": {
    "stem": "Según la guía argentina de rabia, tras la mordedura de un perro sano disponible para control veterinario, ¿cuánto dura la observación del animal? [Adaptada para estudio.]",
    "options": [
      "24 horas",
      "48 horas",
      "Tres días",
      "Diez días"
    ],
    "answer": "D",
    "why": "El perro sano y localizable debe observarse por un profesional veterinario durante diez días contados desde la agresión. La conducta con la persona expuesta se evalúa desde el inicio según la herida, la especie y la situación epidemiológica.",
    "wrong": {
      "A": "Un día no completa el intervalo de observación indicado para el perro.",
      "B": "Dos días siguen siendo insuficientes para cerrar el control veterinario.",
      "C": "Tres días tampoco alcanzan el plazo establecido por la guía argentina."
    },
    "source": "Ministerio de Salud de la Nación · Guía para la prevención, vigilancia y control de la rabia, observación clínica veterinaria",
    "url": "https://www.argentina.gob.ar/normativa/311546_RES1144_pdf/archivo",
    "verified": "2026-11-27"
  },
  "febrero-2023:64": {
    "stem": "Primigesta de 35 semanas con cefalea, TA 165/110 mmHg persistente al repetirla, proteinuria, creatinina de 1,9 mg/dL y transaminasas elevadas. Feto cefálico con monitoreo tranquilizador. Bishop 3. ¿Cuál es la estrategia inicial más adecuada? [Adaptada para estudio.]",
    "options": [
      "Administrar magnesio y demorar la finalización hasta completar corticoides.",
      "Tratar de inmediato la hipertensión grave, dar sulfato de magnesio y finalizar tras estabilizar, eligiendo la vía según las condiciones obstétricas.",
      "Indicar cesárea obligatoria exclusivamente por el Bishop bajo.",
      "Mantener conducta expectante hasta las 37 semanas si baja la TA."
    ],
    "answer": "B",
    "why": "La hipertensión grave persistente requiere tratamiento urgente y el sulfato de magnesio previene convulsiones. A las 35 semanas, con compromiso renal y hepático, corresponde finalizar el embarazo después de estabilizar a la madre. La vía depende de la situación obstétrica y fetal.",
    "wrong": {
      "A": "Esperar la maduración pulmonar demoraría una finalización indicada y dejaría sin tratar la hipertensión grave.",
      "C": "Un Bishop bajo puede dificultar la inducción, pero por sí solo no obliga a realizar cesárea.",
      "D": "La observación y el control de presión sin un plan de finalización son insuficientes ante este compromiso materno."
    },
    "source": "ACOG · Preeclampsia and High Blood Pressure During Pregnancy, manejo de las formas graves",
    "url": "https://www.acog.org/womens-health/faqs/preeclampsia-and-high-blood-pressure-during-pregnancy",
    "verified": "2026-11-27"
  },
  "pdf-novas-7:1": {
    "stem": "Un adulto presenta debilidad progresiva, atrofia marcada, fasciculaciones, hipotonía e hiporreflexia. Sin asignar todavía una etiología, ¿qué diagnóstico sindromático localiza mejor estos signos? [Adaptada para estudio.]",
    "options": [
      "Síndrome motoneurona superior",
      "Síndrome de polineuropatía desmielinizante inflamatoria crónica (CIDP)",
      "Síndrome de motoneurona inferior",
      "Esclerosis múltiple"
    ],
    "answer": "C",
    "why": "La debilidad flácida con atrofia marcada, fasciculaciones e hiporreflexia localiza el compromiso en la unidad motora periférica. El diagnóstico sindromático es de motoneurona inferior.",
    "wrong": {
      "A": "Una lesión piramidal establecida suele producir hiperreflexia y espasticidad.",
      "B": "La polirradiculoneuropatía desmielinizante crónica es una etiología posible de debilidad e hiporreflexia, pero esos signos solos no la diagnostican. Se necesitan criterios clínicos y electrofisiológicos.",
      "D": "La esclerosis múltiple afecta al sistema nervioso central. No es la localización que explica mejor estas fasciculaciones con atrofia."
    },
    "source": "Manual MSD, Distinguishing Upper From Lower Motor Neuron Lesions",
    "url": "https://www.msdmanuals.com/professional/multimedia/table/distinguishing-upper-from-lower-motor-neuron-lesions",
    "verified": "2026-11-30"
  },
  "febrero-2024:94": {
    "stem": "Lactante de 4 meses con bronquiolitis, nacido a las 35 semanas. Recibe fórmula y vive en un hogar numeroso. ¿Cuál de los siguientes antecedentes perinatales aumenta el riesgo biológico de evolución grave? [Adaptada para estudio.]",
    "options": [
      "Vacunación incompleta.",
      "Ausencia de lactancia materna.",
      "Hacinamiento.",
      "Prematurez."
    ],
    "answer": "D",
    "why": "Haber nacido antes de las 37 semanas es un factor biológico de riesgo de evolución grave. El riesgo aumenta cuanto menor es la edad gestacional y puede ser mayor si hay enfermedad pulmonar crónica.",
    "wrong": {
      "A": "La vacunación incompleta es un antecedente preventivo relevante, pero no es un antecedente perinatal de inmadurez pulmonar.",
      "B": "La ausencia de lactancia materna es un factor de exposición y protección posnatal. No indica inmadurez al nacer.",
      "C": "El hacinamiento aumenta el contacto con virus respiratorios. No es un antecedente biológico perinatal."
    },
    "source": "Sociedad Argentina de Pediatría · Recomendaciones para el manejo de las infecciones respiratorias agudas bajas en menores de 2 años, factores de riesgo",
    "url": "https://www.sap.org.ar/uploads/consensos/consensos_consenso-irab-2021-121.pdf",
    "verified": "2026-11-27"
  },
  "L971:175:3616": {
    "stem": "Paciente de 18 años con dolor testicular súbito intenso, irradiado a ingle, aumento de tamaño y Prehn negativo. ¿Diagnóstico más probable?",
    "options": [
      "Torsión de hidátide",
      "Varicocele trombosado",
      "Orquiepididimitis",
      "Torsión testicular"
    ],
    "answer": "D",
    "why": "Dolor súbito intenso obliga a descartar torsión; emergencia urológica. Prehn aislado no es fiable; no demorar cirugía si alta sospecha.",
    "wrong": {
      "A": "Suele dolor más localizado y menos intenso.",
      "B": "Menos frecuente y patrón distinto.",
      "C": "Inicio a menudo gradual, puede haber síntomas urinarios."
    },
    "source": "EAU, Acute scrotum",
    "url": "https://uroweb.org/guidelines/paediatric-urology/chapter/acute-scrotum",
    "verified": "2026-12-01"
  },
  "L983:229:3670": {
    "stem": "Paciente de 72 años con pólipo pediculado de sigma de 25 mm, resecable endoscópicamente, sin signos de invasión profunda. ¿Conducta?",
    "options": [
      "Control en tres meses sin resección",
      "Fotocoagulación láser sin histología",
      "Sigmoidectomía inicial sistemática",
      "Polipectomía endoscópica en bloque y anatomía patológica"
    ],
    "answer": "D",
    "why": "USMSTF recomienda asa caliente para pediculados ≥10 mm y ligadura mecánica profiláctica del tallo si cabeza ≥20 mm o tallo ≥5 mm. Histología determina conducta adicional.",
    "wrong": {
      "A": "Retrasa diagnóstico y tratamiento.",
      "B": "Impide evaluación histológica apropiada.",
      "C": "Reservar según invasión, histología o imposibilidad de resección."
    },
    "source": "US Multi-Society Task Force 2020, Endoscopic removal of colorectal lesions",
    "url": "https://gastro.org/clinical-guidance/endoscopic-removal-of-colorectal-lesions-recommendations-from-the-u-s-multi-society-task-force-on-colorectal-cancer/",
    "verified": "2026-12-01"
  },
  "L962:130:3571": {
    "stem": "Un paciente de 53 años con antecedentes de hipertensión arterial y diabetes concurre a la consulta para realizar control de salud ¿Qué estudios solicitaría inicialmente para evaluar si hay presencia de enfermedad renal?",
    "options": [
      "Proteinuria en orina de 24 hs, creatinina y urea séricas.",
      "Índice de albumina/creatinina en muestra aislada de orina; creatinina sérica para estimación del filtrado glomerular por fórmula; ecografía renal bilateral y fondo de ojo.",
      "Índice albúmina/creatinina en muestra de orina aislada; creatinina sérica para estimación de filtrado glomerular por fórmula.",
      "Tiras reactivas de orina para detectar proteinuria y microhematuria; creatinina y urea séricas; ecografía renal bilateral."
    ],
    "answer": "C",
    "why": "Evaluar ERC en personas de riesgo con cociente albúmina/creatinina urinaria y eGFR, confirmar persistencia de alteraciones.",
    "wrong": {
      "A": "Orina de 24 h no suele ser primera elección.",
      "B": "Incluye estudios adicionales no universales.",
      "D": "Tira menos sensible para albuminuria y ecografía no universal."
    },
    "source": "KDIGO 2024, CKD executive summary",
    "url": "https://doi.org/10.1016/j.kint.2023.10.016",
    "verified": "2026-12-01"
  },
  "L983:231:3672": {
    "stem": "Mujer de 45 años asintomática, IMC 32, con un único valor de glucemia en ayunas de 138 mg/dL obtenido hace un mes. ¿Conducta para confirmar el diagnóstico?",
    "options": [
      "Diagnosticar diabetes definitivamente e iniciar solo cambios de estilo de vida",
      "Solicitar PTOG obligatoriamente aunque pueda repetirse glucemia",
      "Diagnosticar definitivamente e iniciar metformina por un único valor",
      "Repetir glucemia plasmática en ayunas prontamente (u otra prueba diagnóstica válida)"
    ],
    "answer": "D",
    "why": "Sin hiperglucemia inequívoca se requieren dos resultados anormales. Glucemia en ayunas ≥126 mg/dL repetida puede confirmar diabetes; también son válidas otras pruebas diagnósticas según criterios.",
    "wrong": {
      "A": "Falta confirmación.",
      "B": "PTOG puede ser válida, pero no es obligatoria como única vía.",
      "C": "Falta confirmar diagnóstico."
    },
    "source": "ADA Standards of Care 2026, Diagnosis and classification",
    "url": "https://doi.org/10.2337/dc26-s002",
    "verified": "2026-12-01"
  },
  "pdf-novas-11:3": {
    "stem": "Paciente de 23 años con dos meses de tos, fiebre, adelgazamiento y sudoración nocturna. Vive en condiciones de hacinamiento, está estable y puede expectorar. Hay acceso a diagnóstico molecular rápido. Ante sospecha de tuberculosis pulmonar, además de las precauciones respiratorias, ¿qué evaluación inicial corresponde? [Adaptada para estudio.]",
    "options": [
      "Radiografía de tórax y esputo para prueba molecular rápida, baciloscopía y cultivo",
      "Broncoscopía de entrada para obtener la primera muestra",
      "TC de tórax con contraste y solo baciloscopía",
      "Broncoscopía y prueba tuberculínica sin estudio microbiológico"
    ],
    "answer": "A",
    "why": "La tos prolongada, la pérdida de peso, la sudoración nocturna y el hacinamiento justifican estudiar tuberculosis pulmonar con precauciones respiratorias. Si puede expectorar, corresponde estudiar esputo con prueba molecular rápida disponible, baciloscopía y cultivo, junto con radiografía de tórax.",
    "wrong": {
      "B": "La broncoscopía es invasiva y se reserva para situaciones seleccionadas cuando no se obtiene una muestra adecuada o persiste la sospecha.",
      "C": "Una TC con contraste no reemplaza la evaluación microbiológica inicial. Limitar el estudio a baciloscopía desaprovecha la prueba molecular disponible.",
      "D": "La tuberculina evalúa sensibilización y no distingue infección de enfermedad activa. No justifica omitir el estudio microbiológico de esputo."
    },
    "source": "Ministerio de Salud de la Nación · Pautas técnicas de tuberculosis en la Argentina, 5.ª edición, diagnóstico bacteriológico",
    "url": "https://panel.aam.org.ar/img_up/24042026.0.pdf",
    "verified": "2026-11-30"
  },
  "diciembre-2022:29": {
    "stem": "Una prueba diagnóstica tiene una sensibilidad del 90 % para la detección de una colagenopatía. ¿Cuál de los siguientes enunciados es correcto en referencia a este estudio?",
    "options": [
      "Será positiva en 90 de cada 100 individuos enfermos",
      "Un individuo con la prueba negativa tiene un 90 % de probabilidad de NO tener la enfermedad",
      "Será negativa en 90 de cada 100 individuos sanos",
      "Un individuo con la prueba positiva tiene un 90 % de probabilidad de tener la enfermedad"
    ],
    "answer": "A",
    "why": "Entre personas que tienen la enfermedad según el método de referencia, se espera que aproximadamente 90 de cada 100 den positivo. Las restantes son falsos negativos.",
    "wrong": {
      "B": "La probabilidad de estar sano dado un resultado negativo es el valor predictivo negativo.",
      "C": "La proporción de resultados negativos entre personas sanas es la especificidad.",
      "D": "La probabilidad de estar enfermo dado un positivo es el valor predictivo positivo y depende también de la prevalencia."
    },
    "source": "CDC · Diagnostic Sensitivity and Specificity, tabla de clasificación",
    "url": "https://reach.cdc.gov/sites/default/files/job-aids-resources/Sensitivity_and_Specificity.pdf",
    "verified": "2026-11-27"
  },
  "L979:210:3651": {
    "stem": "Mujer de 57 años asintomática sin controles preventivos durante más de una década. ¿Qué conjunto corresponde a evaluación preventiva integral según edad, riesgo y programa local?",
    "options": [
      "Colposcopía y ergometría sistemáticas",
      "Pesquisa cervical según programa, mamografía, riesgo cardiometabólico, oferta de VIH y pesquisa colorrectal según programa",
      "Pesquisa cervical y mamografía con TSH obligatoria, omitiendo pesquisa colorrectal",
      "Radiografía de tórax y colposcopía rutinarias"
    ],
    "answer": "B",
    "why": "A los 57 años corresponde evaluar tamizaje cervical, mamario y colorrectal según edad e historia; valorar riesgo cardiometabólico, ofrecer test VIH con consentimiento. FIT/TSOMFi y colonoscopía dependen de estrategia y riesgo.",
    "wrong": {
      "A": "No son estudios rutinarios en toda asintomática.",
      "C": "TSH universal no reemplaza tamizaje colorrectal.",
      "D": "No son pruebas preventivas rutinarias en bajo riesgo."
    },
    "source": "FASGO 2024, Control ginecológico de mujer sana",
    "url": "https://www.fasgo.org.ar/index.php/escuela-fasgo/quienes-somos/148-revista-fasgo/n-23-2024/3004-consenso-fasgo-2024-control-ginecologico-en-la-mujer-sana",
    "verified": "2026-12-01"
  },
  "L985:238:3679": {
    "stem": "Mujer de 46 años con IMC 30, antecedente de macrosomía fetal y glucemia en ayunas 115 mg/dL. ¿Qué prueba permite detectar intolerancia a la glucosa poscarga que podría no verse con la glucemia basal?",
    "options": [
      "Diagnosticar DM2 por 115 mg/dL",
      "PTOG con 75 g de glucosa",
      "Repetir únicamente glucemia basal como prueba de intolerancia poscarga",
      "Perfil lipídico y hormonas tiroideas"
    ],
    "answer": "B",
    "why": "Glucemia de 115 en ayunas está en rango de prediabetes. La PTOG identifica intolerancia a la glucosa mediante glucemia a 2 h de 140–199 mg/dL y diabetes si ≥200 mg/dL con confirmación según contexto.",
    "wrong": {
      "A": "No cumple umbral de DM2.",
      "C": "No mide respuesta poscarga.",
      "D": "No diagnostica intolerancia a glucosa."
    },
    "source": "ADA Standards of Care 2026, Diagnosis and classification",
    "url": "https://doi.org/10.2337/dc26-s002",
    "verified": "2026-12-01"
  },
  "L971:177:3618": {
    "stem": "Niño de 5 años y 11 meses sin documentación de vacunación recuperable. ¿Qué principio de recupero es correcto en Argentina?",
    "options": [
      "Aplicar Sabin oral como parte del esquema rutinario",
      "Verificar registros disponibles; si no hay constancia, completar esquema de rescate según edad y calendario vigente, usando IPV para polio",
      "Reiniciar siempre todas las series ya documentadas",
      "No vacunar si falta carnet"
    ],
    "answer": "B",
    "why": "El esquema antipoliomielítico nacional es inactivado (IPV), no Sabin. Buscar registros y aplicar recupero apropiado por edad; consultar límites específicos de BCG, hepatitis B, triple viral, varicela y restantes vacunas.",
    "wrong": {
      "A": "Sabin no integra esquema rutinario actual.",
      "C": "Las dosis válidas documentadas no se reinician.",
      "D": "La falta de carnet no impide recupero."
    },
    "source": "Argentina, Calendario Nacional, polio IPV",
    "url": "https://www.argentina.gob.ar/normativa/nacional/norma-431915/texto",
    "verified": "2026-12-01"
  },
  "L548:45:1808": {
    "stem": "Un varón de 18 años es traído a la consulta por tumefacción y dolor escrotal de tres horas de evolución, luego de jugar a la pelota. Se constata leve eritema y edema escrotal derecho, con dolor a la palpación que no se modifica con el ascenso testicular y reflejo cremasteriano ausente ¿Cuál es la conducta más adecuada?",
    "options": [
      "Indicar cirugía de forma inmediata",
      "Solicitar orina completa, ecografía doppler testicular y aguardar resultados para decidir conducta.",
      "Indicar reposo, hielo y antiinflamatorios con control ecográfico en 12 hs",
      "Solicitar ecografía testicular y según resultados realizar interconsulta con urología."
    ],
    "answer": "A",
    "why": "El dolor unilateral agudo con reflejo cremastérico ausente hace sospechar torsión del cordón. Hay que convocar de inmediato al equipo quirúrgico para exploración y destorsión sin demoras.",
    "wrong": {
      "B": "La orina y el Doppler no deben retrasar la cirugía ante alta sospecha clínica.",
      "C": "Esperar doce horas con analgésicos compromete la posibilidad de preservar el testículo.",
      "D": "Condicionar la evaluación urológica al resultado ecográfico puede demorar la reperfusión."
    },
    "source": "EAU · Pocket Guidelines on Paediatric Urology 2026, escroto agudo",
    "url": "https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Paediatric-Urology-2026.pdf",
    "verified": "2026-11-27"
  },
  "L982:226:3667": {
    "stem": "En la clasificación actual USPSTF, ¿qué significa una recomendación de grado A?",
    "options": [
      "Alta certeza de que el beneficio neto es sustancial",
      "Solo opinión de expertos",
      "Evidencia insuficiente para determinar balance de beneficios y daños",
      "Recomendación contra el servicio porque no tiene beneficio neto"
    ],
    "answer": "A",
    "why": "El grado A indica recomendación a favor con alta certeza de beneficio neto sustancial. La jerarquía del diseño de estudios y la fuerza de una recomendación son conceptos distintos.",
    "wrong": {
      "B": "No es el criterio de grado A.",
      "C": "Corresponde a declaración I.",
      "D": "Corresponde a grado D."
    },
    "source": "USPSTF, Grade definitions",
    "url": "https://www.uspreventiveservicestaskforce.org/uspstf/about-uspstf/methods-and-processes/grade-definitions",
    "verified": "2026-12-01"
  },
  "diciembre-2022:6": {
    "stem": "¿Cuál es el modo de transmisión que origina con mayor frecuencia brotes de leptospirosis en humanos?",
    "options": [
      "Contacto con sangre de animales infectados.",
      "Ingestión de agua o alimentos contaminados con heces de animales infectados.",
      "Contacto con agua o vegetación contaminadas con orina de animales infectados.",
      "Transmisión interhumana."
    ],
    "answer": "C",
    "why": "Los animales infectados eliminan leptospiras en la orina. El contacto de piel lesionada o mucosas con agua, barro o vegetación contaminados explica los brotes asociados a inundaciones.",
    "wrong": {
      "A": "La exposición a sangre animal no explica la vía ambiental predominante.",
      "B": "El reservorio contamina el ambiente principalmente con orina. La vía planteada atribuye la contaminación a las heces.",
      "D": "La transmisión entre personas es excepcional y no explica estos brotes."
    },
    "source": "Ministerio de Salud de la Nación · Leptospirosis, transmisión y exposición en inundaciones",
    "url": "https://www.argentina.gob.ar/salud/glosario/leptospirosis",
    "verified": "2026-11-27"
  },
  "L29:127:128": {
    "stem": "Un niño de 11 meses, presenta constipación, hipotonía, debilidad generalizada con trastornos de la succión y llanto débil de 12 horas de evolución. La madre refiere quo la noche anterior, en el patio de comidas de un shopping el hermano de 6 años, había compartido comió una hamburguesa y copos de maíz con miel. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "SUH",
      "Salmonelosis",
      "Botulismo",
      "Sepsis",
      "Meningitis por meningococo"
    ],
    "answer": "C",
    "why": "Constipación, hipotonía, succión deficiente y llanto débil orientan a botulismo infantil por bloqueo neuromuscular; evaluación urgente y antitoxina según disponibilidad.",
    "wrong": {
      "A": "Esperaría hemólisis, plaquetopenia y daño renal.",
      "B": "Suele fiebre y diarrea.",
      "D": "Diferencial grave, pero patrón favorece botulismo.",
      "E": "No explica mejor constipación y debilidad descendente."
    },
    "source": "CDC 2026, Infant botulism",
    "url": "https://www.cdc.gov/botulism/hcp/clinical-overview/infant-botulism.html",
    "verified": "2026-12-01"
  },
  "diciembre-2022:17": {
    "stem": "Mamografía completa de una mujer de 43 años. Se observan calcificaciones vasculares típicas y un nódulo oval, circunscripto, con hilio graso, identificado como ganglio intramamario normal. No hay otros hallazgos. ¿Qué categoría BI-RADS corresponde? [Adaptada para estudio.]",
    "options": [
      "BIRADS 0",
      "BIRADS 1",
      "BIRADS 2",
      "BIRADS 3"
    ],
    "answer": "C",
    "why": "Un ganglio intramamario con morfología típica e hilio graso y calcificaciones vasculares típicas son hallazgos benignos. Corresponde BI-RADS 2 y control habitual según edad y riesgo.",
    "wrong": {
      "A": "BI-RADS 0 indica evaluación incompleta que requiere imágenes o comparaciones adicionales.",
      "B": "BI-RADS 1 es una evaluación negativa sin un hallazgo benigno descrito.",
      "D": "BI-RADS 3 se usa para un hallazgo probablemente benigno que amerita seguimiento a corto plazo."
    },
    "source": "American College of Radiology · BI-RADS, mamografía, categorías de evaluación y hallazgos benignos",
    "url": "https://cs.acr.org/-/media/ACR/Files/RADS/BI-RADS/Mammography-Reporting.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:18": {
    "stem": "Varón de 25 años con seis semanas de diarrea sanguinolenta, dolor en fosa ilíaca derecha, anemia y artralgias. Está estable, sin peritonismo ni signos de colitis aguda grave. Los estudios de materia fecal para enteropatógenos, incluido C. difficile, son negativos. Ante sospecha de enfermedad inflamatoria intestinal, ¿qué procedimiento permite evaluar la mucosa y obtener histología? [Adaptada para estudio.]",
    "options": [
      "Repetir únicamente el coprocultivo.",
      "TC de abdomen y pelvis.",
      "Laparotomía exploradora.",
      "Ileocolonoscopia con biopsias segmentarias."
    ],
    "answer": "D",
    "why": "Ante sospecha de enfermedad inflamatoria intestinal se indica ileocolonoscopia con biopsias segmentarias para evaluar extensión y obtener histología. La evaluación inicial puede complementarse con ecografía intestinal o enterorresonancia.",
    "wrong": {
      "A": "Los estudios de materia fecal son importantes para excluir infección y ya fueron realizados. Repetir un cultivo no aporta histología.",
      "B": "La TC puede identificar complicaciones, pero no permite tomar biopsias mucosas.",
      "C": "Sin abdomen agudo ni complicación quirúrgica, la laparotomía agrega riesgo sin ser el método diagnóstico inicial."
    },
    "source": "ECCO–ESGAR–ESP–IBUS 2025 · Diagnóstico y seguimiento de EII, parte 1, recomendación 1",
    "url": "https://pure.amsterdamumc.nl/ws/files/155958611/Ecco-esgar-esp-ibus-guideline-on-diagnostics-and-monitoring-of-patients-with-inflammatory-bowel-disease.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:20": {
    "stem": "Varón de 70 años con disfagia progresiva y regurgitación. Se descartó una obstrucción tumoral mediante evaluación endoscópica y estudios complementarios. La manometría confirma acalasia tipo III con segmento espástico largo. Está en condiciones de recibir tratamiento definitivo en un centro experto. ¿Qué intervención permite adaptar la miotomía a la longitud de ese segmento? [Adaptada para estudio.]",
    "options": [
      "Nifedipina sublingual.",
      "Miotomía endoscópica peroral (POEM) extendida.",
      "Dilatación neumática del esfínter inferior.",
      "Inyecciones periódicas de toxina botulínica."
    ],
    "answer": "B",
    "why": "En la acalasia espástica tipo III, la POEM permite efectuar una miotomía larga adaptada al segmento espástico. SAGES favorece este abordaje cuando hay experiencia disponible. Debe explicarse el riesgo posterior de reflujo.",
    "wrong": {
      "A": "Los antagonistas del calcio suelen dar alivio limitado y transitorio.",
      "C": "La dilatación neumática actúa sobre la unión esofagogástrica y no trata en toda su longitud el segmento espástico.",
      "D": "La toxina botulínica tiene efecto transitorio y suele reservarse para quienes no pueden recibir tratamiento definitivo."
    },
    "source": "SAGES · Actualización 2024 de las guías sobre miotomía endoscópica peroral en acalasia",
    "url": "https://www.sages.org/publications/guidelines/update-to-guidelines-for-the-use-of-poem-for-achalasia/",
    "verified": "2026-11-27"
  },
  "L947:50:3492": {
    "stem": "Mujer de 78 años con demencia e institucionalizada es traída por sus cuidadores por dolor abdominal importante con deterioro del estado general y distensión abdominal. Analítica con leucocitosis, hematocrito elevado, insuficiencia renal y acidosis metabólica. El ECG muestra fibrilación auricular. La tomografía abdominal detecta asas de intestino delgado edematizadas, con neumatosis intestinal y portal. El diagnóstico más probable es: *",
    "options": [
      "Isquemia mesentérica.",
      "Perforación de ulcus gástrico o duodenal.",
      "Íleo biliar.",
      "Neoplasia obstructiva de sigma con perforación."
    ],
    "answer": "A",
    "why": "FA favorece embolia mesentérica; neumatosis, gas portal y acidosis sugieren isquemia avanzada, urgencia quirúrgica.",
    "wrong": {
      "B": "Esperaría aire libre por perforación gastroduodenal.",
      "C": "Aerobilia y cálculo ectópico son típicos.",
      "D": "No hay foco obstructivo colónico descrito."
    },
    "source": "WSES 2022, Acute mesenteric ischemia",
    "url": "https://link.springer.com/article/10.1186/s13017-022-00443-x",
    "verified": "2026-12-01"
  },
  "diciembre-2022:23": {
    "stem": "Paciente con hemorroides internas que prolapsan y requieren reducción manual, componente externo voluminoso y síntomas persistentes pese al tratamiento conservador. ¿Qué combinación de grado y tratamiento definitivo corresponde? [Adaptada para estudio.]",
    "options": [
      "Grado IV, Ligaduras elásticas",
      "Grado II, Fotocoagulación infrarroja",
      "Grado III, Hemorroidectomia",
      "Grado II, inyección esclerosante submucosa"
    ],
    "answer": "C",
    "why": "El prolapso que requiere reducción manual define grado III. Con síntomas persistentes y un componente externo importante, la hemorroidectomía escisional trata ambos componentes.",
    "wrong": {
      "A": "El grado IV es irreductible. La ligadura tampoco resuelve el componente externo.",
      "B": "En el grado II el prolapso se reduce solo. La fotocoagulación no trata el componente externo voluminoso.",
      "D": "La esclerosis se dirige a hemorroides internas. Además, el comportamiento del prolapso corresponde a grado III."
    },
    "source": "ASCRS · Management of Hemorrhoids, 2024, indicaciones de hemorroidectomía",
    "url": "https://doi.org/10.1097/DCR.0000000000003276",
    "verified": "2026-11-27"
  },
  "diciembre-2022:25": {
    "stem": "En una persona con dolor abdominal recurrente y cambios del hábito evacuatorio, ¿qué hallazgo obliga a estudiar una causa orgánica antes de atribuir el cuadro al síndrome de intestino irritable? [Adaptada para estudio.]",
    "options": [
      "Dolor que mejora al evacuar.",
      "Sangre visible en la materia fecal.",
      "Heces duras en bolitas.",
      "Alternancia entre diarrea y constipación."
    ],
    "answer": "B",
    "why": "La presencia de sangre visible en la materia fecal requiere investigar una causa orgánica antes de atribuir los síntomas al SII.",
    "wrong": {
      "A": "El dolor relacionado con la defecación forma parte del patrón clínico habitual del SII.",
      "C": "Las heces fragmentadas y duras son frecuentes en la constipación y por sí solas no indican sangrado ni inflamación.",
      "D": "La alternancia de diarrea y constipación es compatible con el subtipo mixto."
    },
    "source": "Organización Mundial de Gastroenterología · Directrices sobre síndrome de intestino irritable, signos de alarma",
    "url": "https://www.worldgastroenterology.org/UserFiles/file/guidelines/irritable-bowel-syndrome-spanish-2015.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:27": {
    "stem": "Un varón de 54 años, con antecedentes de tabaquismo (40 paq/año) y dislipemia con mala adherencia al tratamiento, recibe atención en su domicilio por el servicio de emergencias. Presenta clínica presincopal y síntomas vegetativos asociados. En el ECG se observan ondas P cercanas al QRS, inscriptas en él y sobre la Onda T; los intervalos PP y RR son regulares, la Frecuencia Auricular es de 60/min y la Frecuencia Ventricular de 40/ min, los intervalos PR variables, el QRS 0,08 seg y no presenta alteraciones en el ST-T ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Bloqueo AV de primer grado",
      "Bloqueo AV de 2do grado mobitz tipo 1",
      "Hemibloqueo anterior izquierdo y bloqueo AV de 2do grado mobitz tipo 2",
      "Bloqueo AV completo"
    ],
    "answer": "D",
    "why": "Las ondas P y los QRS siguen ritmos regulares independientes. La frecuencia auricular supera a la ventricular y el PR cambia sin conducción fija. Esto indica bloqueo AV completo, con escape de QRS estrecho.",
    "wrong": {
      "A": "En el primer grado cada onda P conduce y el PR permanece prolongado y constante.",
      "B": "En Mobitz I se observa alargamiento progresivo del PR hasta una P bloqueada.",
      "C": "En Mobitz II hay ondas P bloqueadas y un PR estable en los latidos conducidos. Tampoco se describe el eje de un hemibloqueo."
    },
    "source": "Manual MSD profesional · Bloqueo auriculoventricular de tercer grado",
    "url": "https://www.msdmanuals.com/es/professional/trastornos-cardiovasculares/arritmias-card%C3%ADacas-espec%C3%ADficas/bloqueo-auriculoventricular?langselector=1",
    "verified": "2026-11-27"
  },
  "diciembre-2022:28": {
    "stem": "Un paciente de 45 años con diagnóstico de diabetes mellitus tipo 2, consulta a la guardia por la presencia de fiebre de 40 C de 72 hs de evolución, escalofríos, artralgias, mialgias y cefalea frontal y retroocular motivo por el cual se automedicó con paracetamol. Pocas horas antes de la consulta refiere la aparición de dolor abdominal intenso y exantema máculo-papuloso generalizado que evolucionó a petequias a predominio de miembros inferiores. El laboratorio revela: Leucocitos 3.200/mm3, Plaquetas 70.000/mm3, KPTT 120” y elevación leve de transaminasas. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Dengue.",
      "Síndrome de Stevens-Johnson.",
      "Meningitis meningocócica.",
      "Endocarditis infecciosa aguda."
    ],
    "answer": "A",
    "why": "El síndrome febril con cefalea retroocular, mialgias, exantema, leucopenia y trombocitopenia orienta a dengue. El dolor abdominal intenso es un signo de alarma que exige evaluación y vigilancia urgentes.",
    "wrong": {
      "B": "Stevens-Johnson suele producir lesiones cutáneas dolorosas con erosiones mucosas o desprendimiento epidérmico.",
      "C": "La enfermedad meningocócica también puede causar petequias y exige consideración urgente. La cefalea retroocular, el exantema y la leucopenia en conjunto favorecen dengue en este caso.",
      "D": "En la endocarditis se buscan bacteriemia, hallazgos cardíacos y fenómenos embólicos. El patrón clínico global es menos característico."
    },
    "source": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento del dengue",
    "url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vc_1012025-652025.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:30": {
    "stem": "Una niña de 6 años es traída a la consulta con fiebre, malestar y formación de hematomas de 1 hora de evolución. Presenta mal estado general, con temperatura de 39,5°C. Tiene petequias generalizadas y áreas de púrpura palpable, en especial en nalgas y extremidades inferiores. Se realiza laboratorio: Hb 10,5 g/dl, leucocitos de 18500/mm3 y plaquetas de 25000/mm3. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Púrpura trombocitopénica idiopática.",
      "Meningococcemia.",
      "Leucemia linfoblástica aguda.",
      "Púrpura de schönlein-henoch."
    ],
    "answer": "B",
    "why": "La fiebre alta, el deterioro rápido y la púrpura extensa de aparición brusca hacen sospechar meningococemia. La trombocitopenia puede acompañar la coagulopatía de la sepsis. Requiere tratamiento urgente.",
    "wrong": {
      "A": "La trombocitopenia inmune suele presentarse en un niño en buen estado general con trombocitopenia aislada.",
      "C": "La leucemia puede causar fiebre y hematomas, pero explica peor el deterioro con púrpura de progresión horaria.",
      "D": "En la vasculitis por IgA suele conservarse el recuento de plaquetas, pese a la púrpura palpable."
    },
    "source": "NICE NG240 · Reconocimiento de enfermedad meningocócica, signos de alarma",
    "url": "https://www.nice.org.uk/guidance/ng240/resources/meningitis-bacterial-and-meningococcal-disease-recognition-diagnosis-and-management-pdf-66143949881029",
    "verified": "2026-11-27"
  },
  "diciembre-2022:31": {
    "stem": "Paciente no embarazada de 45 años, con biopsia cervical que informa HSIL/CIN3. En la colposcopía, la lesión se extiende al canal endocervical y no se ve su límite superior. ¿Qué conducta inicial corresponde? [Adaptada para estudio.]",
    "options": [
      "Conización cervical",
      "Histerectomía total",
      "Tratamiento destructivo local",
      "Legrado endocervical"
    ],
    "answer": "A",
    "why": "La lesión de alto grado se extiende hacia el canal y su límite superior no es visible. La escisión de la zona de transformación permite tratarla y estudiar invasión y márgenes en la pieza.",
    "wrong": {
      "B": "La histerectomía no es el tratamiento inicial de una CIN3 aislada.",
      "C": "La destrucción local impide evaluar márgenes e invasión y es inapropiada cuando la lesión no se visualiza completa.",
      "D": "El muestreo endocervical aislado no extirpa la lesión ya demostrada."
    },
    "source": "AEPCC · Guía 2022 de prevención del cáncer de cuello uterino, tratamiento de HSIL/CIN3",
    "url": "https://www.aepcc.org/wp-content/uploads/2021/11/AEPCC-Guia_Prevencion-cancer-cervix_2022.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:32": {
    "stem": "Una paciente de 24 años, G1 Ab1, cursando embarazo de 9 semanas, consulta por presentar cefalea y vómitos de 72 hs de evolución, al examen se constata piel y mucosas deshidratadas, TA 160/95 mm hg FC 120 por minuto, temperatura axilar 36.4. Tacto Vaginal: canal cervical permeable, fondo uterino a nivel de línea umbilical, anexos aumentados de tamaño y metrorragia escasa. ¿cuál es el diagnóstico más probable?",
    "options": [
      "Hiperémesis gravídica",
      "Hipertensión inducida por el embarazo",
      "Aborto incompleto",
      "Embarazo molar"
    ],
    "answer": "D",
    "why": "La combinación de sangrado, útero mucho mayor que el esperado, hiperémesis e hipertensión antes de las 20 semanas orienta a mola hidatidiforme. Una concentración elevada de hCG puede asociarse a quistes tecaluteínicos bilaterales. Se evalúa con ecografía y hCG cuantitativa.",
    "wrong": {
      "A": "La hiperémesis explica los vómitos y la deshidratación, pero no el marcado aumento del tamaño uterino ni los anexos aumentados.",
      "B": "La hipertensión gestacional típica se inicia después de las 20 semanas y no explica la discordancia de tamaño.",
      "C": "Un aborto incompleto puede producir sangrado y cuello permeable, pero no explica tan bien el útero desproporcionado y el compromiso anexial."
    },
    "source": "FIGO · Diagnosis and management of gestational trophoblastic disease, actualización 2025",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12411817/",
    "verified": "2026-11-27"
  },
  "diciembre-2022:34": {
    "stem": "Se realizó un estudio en el que se tomaron dos grupos: un grupo de tabaquistas y otro de no tabaquistas. Se los siguió prospectivamente para registrar los cambios en los exámenes funcionales respiratorios. ¿Cuál es el tipo de diseño de este estudio?",
    "options": [
      "Descriptivo",
      "Caso control",
      "Cohorte",
      "Experimental"
    ],
    "answer": "C",
    "why": "Los investigadores clasifican a los participantes por exposición previa al tabaco y siguen ambos grupos para comparar la evolución de la función pulmonar. Eso define una cohorte prospectiva.",
    "wrong": {
      "A": "El seguimiento comparativo de grupos según exposición permite evaluar una asociación y excede un diseño puramente descriptivo.",
      "B": "En casos y controles los grupos se seleccionan por el desenlace, no por el consumo de tabaco.",
      "D": "Nadie asigna la exposición al cigarrillo, por lo que el estudio es observacional."
    },
    "source": "CDC · Cohort Studies, diseño prospectivo",
    "url": "https://stacks.cdc.gov/view/cdc/6688/cdc_6688_DS1.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:35": {
    "stem": "Tras un traumatismo torácico, un conductor presenta hipotensión, pulso paradójico, ingurgitación yugular y ruidos cardíacos apagados. La ecografía a pie de cama muestra líquido pericárdico con colapso de cavidades derechas. ¿Qué lesión explica el shock? [Adaptada para estudio.]",
    "options": [
      "Taponamiento cardíaco",
      "Hemorragia interna",
      "Shock",
      "Neumotórax"
    ],
    "answer": "A",
    "why": "El hemopericardio a tensión limita el llenado ventricular y causa shock obstructivo. La hipotensión, la ingurgitación yugular, los ruidos cardíacos apagados y el colapso de cavidades derechas orientan a taponamiento.",
    "wrong": {
      "B": "Una hemorragia hipovolémica aislada suele reducir el llenado yugular y no explica el colapso cardíaco por líquido pericárdico.",
      "C": "El shock describe el estado circulatorio. El hallazgo ecográfico identifica su causa obstructiva.",
      "D": "Un neumotórax a tensión también puede distender las yugulares, pero no explica el derrame pericárdico con colapso derecho."
    },
    "source": "Manual MSD profesional · Taponamiento cardíaco traumático, clínica y ecografía",
    "url": "https://www.msdmanuals.com/professional/injuries-poisoning/thoracic-trauma/cardiac-tamponade?media=print",
    "verified": "2026-11-27"
  },
  "diciembre-2022:36": {
    "stem": "Varón de 56 años con fiebre de 39 °C, escalofríos, dolor en hipocondrio derecho e ictericia. Tiene leucocitosis, hiperbilirrubinemia directa y fosfatasa alcalina elevada. La ecografía muestra colédoco dilatado con un cálculo distal. ¿Cuál es el diagnóstico más probable? [Adaptada para estudio.]",
    "options": [
      "Pancreatitis aguda",
      "Colangitis aguda"
    ],
    "answer": "B",
    "why": "La fiebre con escalofríos indica inflamación sistémica, la ictericia y el perfil de laboratorio evidencian colestasis, y la ecografía demuestra obstrucción biliar. La combinación cumple criterios diagnósticos de colangitis aguda.",
    "wrong": {
      "A": "La pancreatitis puede ser de origen biliar, pero no explica mejor la combinación de infección, colestasis y obstrucción documentada. En el caso tampoco se demuestra elevación de lipasa ni inflamación pancreática."
    },
    "source": "Tokyo Guidelines 2018 · Initial management of acute biliary infection, criterios de colangitis",
    "url": "https://sites.duke.edu/gifellowship/files/2019/08/Tokyo-guidelines-2018-acute-cholangitis.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:37": {
    "stem": "Mujer con edema unilateral y dolor de pantorrilla después de cirugía del tendón de Aquiles. Wells para TVP de 3 puntos. Se verificó hemostasia, sin sangrado ni contraindicación para anticoagular. El resultado de la ecografía venosa estará disponible en 12 horas. Según NICE, ¿qué conducta inicial corresponde? [Adaptada para estudio.]",
    "options": [
      "Solicitar dímero D, iniciar anticoagulación terapéutica interina y obtener el resultado de la ecografía en menos de 24 horas.",
      "Dar aspirina y solicitar ecografía ambulatoria sin plazo.",
      "Indicar reposo y AINE durante 48 horas sin estudios.",
      "Indicar heparina no fraccionada 5000 UI subcutáneas cada ocho horas como tratamiento de la TVP probable."
    ],
    "answer": "A",
    "why": "Con TVP probable y ecografía no disponible dentro de cuatro horas, se solicita dímero D y se indica anticoagulación terapéutica interina si el riesgo hemorrágico lo permite. El resultado de la ecografía debe obtenerse dentro de 24 horas.",
    "wrong": {
      "B": "La aspirina no sustituye la anticoagulación terapéutica interina ante una TVP probable.",
      "C": "Atribuir el edema a la cirugía demoraría el estudio de una trombosis potencialmente embolígena.",
      "D": "La heparina de 5000 UI subcutáneas cada ocho horas es una pauta profiláctica y no alcanza intensidad terapéutica."
    },
    "source": "NICE NG158 · Diagnóstico de TVP, recomendaciones 1.1.3–1.1.4",
    "url": "https://www.nice.org.uk/guidance/NG158/chapter/recommendations",
    "verified": "2026-11-27"
  },
  "febrero-2023:14": {
    "stem": "Una persona con EPOC describe un cambio respecto de su estado habitual. ¿Qué patrón es más compatible con exacerbación aguda con posible desencadenante infeccioso? [Adaptada para estudio.]",
    "options": [
      "Fiebre y astenia aisladas, con respiración y esputo sin cambios.",
      "Ortopnea y disnea paroxística nocturna con edema en las piernas.",
      "Dolor pleurítico brusco y hemoptisis aislada.",
      "Aumento de disnea, tos y purulencia del esputo en los últimos tres días."
    ],
    "answer": "D",
    "why": "El aumento en pocos días de la disnea y de la tos con cambios en el esputo encaja en la definición clínica de exacerbación. La purulencia aumenta la sospecha de un desencadenante bacteriano. Puede no haber fiebre.",
    "wrong": {
      "A": "La fiebre y la astenia sin deterioro respiratorio no definen una exacerbación.",
      "B": "La disnea paroxística nocturna con ortopnea y edema sugiere insuficiencia cardíaca.",
      "C": "El dolor pleurítico súbito con hemoptisis obliga a descartar otras causas, como embolia pulmonar."
    },
    "source": "GOLD 2027 · Informe publicado en noviembre de 2026, capítulo sobre exacerbaciones",
    "url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.1-20Nov2026_WMV.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:39": {
    "stem": "Varón inmunocompetente de 44 años, con función renal normal y herpes zóster torácico localizado de 36 horas de evolución. Se decide iniciar aciclovir por vía oral. ¿Qué pauta corresponde? [Adaptada para estudio.]",
    "options": [
      "Aciclovir 800mg cada 12 horas por 10 días",
      "Aciclovir 400 mg cada 8 horas por 14 días",
      "Aciclovir 800mg 5 veces por día durante 7 días",
      "Aciclovir 800mg cada 6 horas por 14 dias"
    ],
    "answer": "C",
    "why": "En un adulto inmunocompetente con función renal normal, la pauta oral es de 800 mg cinco veces al día, aproximadamente cada cuatro horas durante la vigilia, por siete días.",
    "wrong": {
      "A": "Cada doce horas aporta menos tomas que la pauta estándar para función renal normal.",
      "B": "La dosis de 400 mg cada ocho horas no corresponde a la pauta oral de zóster en este adulto.",
      "D": "Cada seis horas son cuatro tomas diarias. Prolongar a catorce días no reproduce la pauta recomendada."
    },
    "source": "AEMPS · Aciclovir 800 mg, ficha técnica, posología para herpes zóster",
    "url": "https://cima.aemps.es/cima/pdfs/es/ft/62295/FichaTecnica_62295.html.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:41": {
    "stem": "Varón de 61 años, sin antecedentes familiares ni síndrome hereditario. En una colonoscopía completa de alta calidad se reseca en una pieza un único adenoma de 3 cm con displasia de alto grado, márgenes libres y sin invasión. ¿Cuándo corresponde la primera colonoscopía de vigilancia? [Adaptada para estudio.]",
    "options": [
      "A los cinco años.",
      "A los cinco años junto con TC de abdomen y pelvis.",
      "Al año.",
      "A los tres años."
    ],
    "answer": "D",
    "why": "Tras la resección completa en una pieza de un adenoma con displasia de alto grado, la primera colonoscopía de vigilancia corresponde a los tres años. Si una lesión de 20 mm o más se reseca en fragmentos, el intervalo inicial suele ser de seis meses.",
    "wrong": {
      "A": "Cinco años demora el primer control de este adenoma avanzado.",
      "B": "La TC no forma parte de la vigilancia rutinaria de un adenoma sin cáncer invasor y cinco años es un intervalo excesivo.",
      "C": "El control anual no es el intervalo indicado para un único adenoma avanzado con resección completa documentada."
    },
    "source": "US Multi-Society Task Force · Follow-up after colonoscopy and polypectomy, tabla 4",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/7672705/",
    "verified": "2026-11-27"
  },
  "diciembre-2022:43": {
    "stem": "¿Qué combinación de hallazgos manométricos caracteriza la acalasia? [Adaptada para estudio.]",
    "options": [
      "Relajación deficiente del esfínter superior y pérdida de la peristalsis normal.",
      "Relajación deficiente del esfínter inferior y pérdida de la peristalsis normal.",
      "Falla obligatoria de relajación de ambos esfínteres y pérdida de la peristalsis normal.",
      "Relajación normal del esfínter inferior y ausencia de contracciones en el cuerpo esofágico."
    ],
    "answer": "B",
    "why": "En la acalasia falla la relajación de la unión esofagogástrica y se pierde la peristalsis normal del cuerpo esofágico. En el subtipo III pueden registrarse contracciones prematuras.",
    "wrong": {
      "A": "El defecto de relajación característico afecta al esfínter inferior, no al superior.",
      "C": "La alteración simultánea de ambos esfínteres no es un requisito diagnóstico.",
      "D": "La relajación inferior conservada con ausencia de contracciones orienta a contractilidad ausente y requiere distinguirla de acalasia."
    },
    "source": "ASGE · Guideline on the management of achalasia, diagnóstico manométrico",
    "url": "https://www.asge.org/docs/default-source/guidelines/asge-guideline-on-the-management-of-achalasia-2020-february-gie.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:44": {
    "stem": "Lactante de siete meses con bronquiolitis, afebril y sin llanto durante la evaluación. FC 148/min, FR 55/min, sibilancias inspiratorias y espiratorias audibles solo con estetoscopio, tiraje generalizado y aleteo nasal. Según la tabla de Tal modificado que utiliza FC, FR por edad, sibilancias y músculos accesorios, ¿cómo se clasifica la obstrucción? [Adaptada para estudio.]",
    "options": [
      "Los datos son insuficientes para estimar puntaje.",
      "Moderado.",
      "Grave.",
      "Leve."
    ],
    "answer": "C",
    "why": "A los siete meses, la FC de 148 suma 2 puntos y la FR de 55 suma 2. Las sibilancias inspiratorias y espiratorias con estetoscopio suman 2, y el tiraje con aleteo nasal, 3. El total es 9, correspondiente a obstrucción grave.",
    "wrong": {
      "A": "Están informadas las cuatro variables de esta versión del puntaje, incluida la edad para interpretar la FR.",
      "B": "La categoría moderada abarca de 5 a 8 puntos. Contar solo el tiraje omitiría el aleteo nasal.",
      "D": "La categoría leve corresponde a 4 puntos o menos."
    },
    "source": "Revista Pediátrica Elizalde · Bronquiolitis (2024), tabla 3, Tal modificado",
    "url": "https://apelizalde.org/revistas/2024-1-ARTICULOS/RE_2024_1_PD_2.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:45": {
    "stem": "Un recién nacido de término sano permanecerá en la maternidad hasta las 72 horas. ¿En qué momento se prefiere tomar la muestra del talón para la pesquisa neonatal argentina, que incluye hipotiroidismo congénito y fenilcetonuria? [Adaptada para estudio.]",
    "options": [
      "En las primeras seis horas.",
      "Entre las 48 y las 72 horas de vida.",
      "En la segunda semana de vida.",
      "Al cumplir un mes."
    ],
    "answer": "B",
    "why": "El Ministerio recomienda tomar la muestra antes del egreso, preferentemente entre las 48 y las 72 horas. Esta ventana facilita la detección precoz y el tratamiento oportuno.",
    "wrong": {
      "A": "La toma en las primeras horas no es la ventana preferida para un recién nacido que seguirá internado hasta las 72 horas.",
      "C": "Esperar hasta la segunda semana demora el diagnóstico de enfermedades tratables.",
      "D": "Diferir la muestra al mes retrasa el inicio del tratamiento y aumenta el riesgo de secuelas."
    },
    "source": "Ministerio de Salud de la Nación · Pesquisa neonatal, prueba del talón",
    "url": "https://www.argentina.gob.ar/salud/glosario/pesquisaneonatal",
    "verified": "2026-11-27"
  },
  "diciembre-2022:46": {
    "stem": "Paciente de 38 años derivado de zona rural consulta por fiebre elevada, edema periorbitario y mialgias con astenias de 10 días de evolución, había recibido tratamiento con ampicilina sin respuesta clínica. Laboratorio: hto=39%, gb=12000 (eosinófilos:22%) CPK=310 (vn:90) VSG=10mm3, hepatograma normal. ¿Cuál es el diagnóstico clínico más probable?",
    "options": [
      "Fascitis eosenofílica",
      "Esquistosomiasis",
      "Hidatidosis",
      "Triquinosis"
    ],
    "answer": "D",
    "why": "La combinación de fiebre, edema palpebral, mialgias, eosinofilia y CPK elevada orienta a la fase muscular de la triquinosis. Conviene preguntar por consumo de carne o chacinados sin control sanitario.",
    "wrong": {
      "A": "La fascitis eosinofílica suele producir edema e induración de las extremidades más que este cuadro febril con edema palpebral.",
      "B": "La esquistosomiasis aguda puede producir fiebre y eosinofilia, pero orienta la exposición a agua dulce en zona endémica y explica peor el patrón muscular.",
      "C": "La hidatidosis suele manifestarse por quistes hepáticos o pulmonares y no por una miositis febril de este tipo."
    },
    "source": "Argentina · Ficha técnica n.º 4, Triquinosis, 2024",
    "url": "https://www.argentina.gob.ar/sites/default/files/ficha_triquino.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:49": {
    "stem": "Embarazada de 27 años, sin alergias, conviviente de una persona con meningitis meningocócica confirmada. Según el manual argentino de vigilancia, ¿qué quimioprofilaxis corresponde? [Adaptada para estudio.]",
    "options": [
      "Trimetoprima-sulfametoxazol por vía oral.",
      "Ceftriaxona 250 mg intramuscular, dosis única.",
      "Ciprofloxacina 500 mg por vía oral como primera elección en el embarazo."
    ],
    "answer": "B",
    "why": "Una embarazada conviviente de un caso de enfermedad meningocócica invasiva requiere profilaxis cuanto antes. El manual argentino indica ceftriaxona 250 mg IM en dosis única para una adulta embarazada.",
    "wrong": {
      "A": "Trimetoprima-sulfametoxazol no integra los esquemas recomendados para esta exposición.",
      "C": "La ciprofloxacina puede ser una alternativa en otros adultos según susceptibilidad. Para esta embarazada, la guía indica ceftriaxona."
    },
    "source": "Ministerio de Salud · Manual de vigilancia de eventos de notificación obligatoria 2026, quimioprofilaxis meningocócica, tabla 2",
    "url": "https://salud.neuquen.gob.ar/wp-content/uploads/2026/03/Manual-de-normas-2026_VF-1.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:54": {
    "stem": "Adulto joven asintomático con episodios de bilirrubina total de 2,4 mg/dL, de predominio indirecto, más notorios en ayunas. Transaminasas, fosfatasa alcalina, hemograma y estudios de hemólisis normales. ¿Cuál es el diagnóstico más probable? [Adaptada para estudio.]",
    "options": [
      "Síndrome de Dubin Johnson",
      "Síndrome de Gilbert",
      "Colestasis intrahepática",
      "Pancreatitis crónica"
    ],
    "answer": "B",
    "why": "La elevación leve e intermitente de bilirrubina no conjugada, con enzimas hepáticas normales y sin hemólisis, es característica de Gilbert. El ayuno puede hacerla más evidente.",
    "wrong": {
      "A": "Dubin-Johnson produce hiperbilirrubinemia predominantemente conjugada.",
      "C": "En la colestasis suelen elevarse la fosfatasa alcalina y la fracción conjugada.",
      "D": "La pancreatitis crónica no explica por sí misma la elevación indirecta aislada. Si obstruye la vía biliar, el patrón es colestásico."
    },
    "source": "Manual MSD profesional · Trastornos congénitos del metabolismo de la bilirrubina, síndrome de Gilbert",
    "url": "https://www.msdmanuals.com/es/professional/trastornos-hep%C3%A1ticos-y-biliares/abordaje-del-paciente-con-hepatopat%C3%ADas/trastornos-cong%C3%A9nitos-del-metabolismo-causantes-de-hiperbilirrubinemia",
    "verified": "2026-11-27"
  },
  "diciembre-2022:67": {
    "stem": "Mujer no embarazada con cistitis localizada, función renal conservada y sin fiebre. Se elige nitrofurantoína monohidrato/macrocristales de 100 mg. ¿Qué pauta corresponde? [Adaptada para estudio.]",
    "options": [
      "Cada 12 h por 5 días",
      "Una sola dosis",
      "Una dosis semanal",
      "Una vez al día por 24 h"
    ],
    "answer": "A",
    "why": "Para esta formulación de nitrofurantoína, en una mujer con cistitis localizada y función renal adecuada, la pauta es 100 mg por vía oral cada 12 horas durante cinco días.",
    "wrong": {
      "B": "El esquema en dosis única corresponde a otros tratamientos, como fosfomicina trometamol, no a esta formulación.",
      "C": "La administración semanal no trata un episodio agudo de cistitis.",
      "D": "Una sola toma diaria durante un día no completa el tratamiento."
    },
    "source": "EAU · Pocket Guidelines on Urological Infections 2026, esquemas para cistitis",
    "url": "https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Urological-Infections-2026_2026-04-16-075133_jpjp.pdf",
    "verified": "2026-11-27"
  },
  "L80:349:348": {
    "stem": "¿Cuál de las siguientes etiologías produce típicamente anemia regenerativa cuando la médula ósea conserva su capacidad de respuesta?",
    "options": [
      "Hemólisis",
      "Déficit de vitamina B12 o ácido fólico no tratado",
      "Infiltración medular por leucemia",
      "Déficit de eritropoyetina"
    ],
    "answer": "A",
    "why": "La destrucción periférica de eritrocitos estimula eritropoyesis y reticulocitosis si la función medular es adecuada.",
    "wrong": {
      "B": "Produce eritropoyesis ineficaz y respuesta reticulocitaria insuficiente antes de corregir el déficit.",
      "C": "Compromete la producción medular.",
      "D": "Disminuye el estímulo para eritropoyesis."
    },
    "source": "Manual MSD profesional, overview of hemolytic anemia",
    "url": "https://www.msdmanuals.com/professional/hematology/anemias-caused-by-hemolysis/overview-of-hemolytic-anemia",
    "verified": "2026-12-02"
  },
  "diciembre-2022:83": {
    "stem": "Según la cronología de los CDC, ¿en qué intervalo después de dejar de fumar cae aproximadamente a la mitad el exceso de riesgo de enfermedad coronaria atribuible al tabaco? [Adaptada para estudio.]",
    "options": [
      "A los seis meses.",
      "Al cumplirse un año.",
      "Entre los tres y los seis años.",
      "Al cumplirse quince años."
    ],
    "answer": "C",
    "why": "Los CDC estiman que, de tres a seis años después de dejar de fumar, el exceso de riesgo de enfermedad coronaria cae aproximadamente a la mitad. La referencia es el exceso atribuible al tabaco, y cada desenlace cardiovascular tiene su propia evolución.",
    "wrong": {
      "A": "Durante los primeros meses ya hay beneficios respiratorios, pero ese no es el intervalo señalado para el desenlace preguntado.",
      "B": "El riesgo de infarto comienza a bajar con rapidez en los primeros años. Eso no equivale al plazo que la fuente asigna a la mitad del exceso coronario.",
      "D": "Aproximadamente a los quince años el riesgo coronario se acerca al de una persona que no fuma."
    },
    "source": "CDC · Benefits of Quitting Smoking, cronología del riesgo coronario",
    "url": "https://www.cdc.gov/tobacco/about/benefits-of-quitting.html",
    "verified": "2026-11-27"
  },
  "diciembre-2022:84": {
    "stem": "Mujer asintomática de 70 años, de riesgo promedio, que nunca fumó, sin antecedente familiar de aneurisma aórtico ni fractura por fragilidad. Tiene tamizaje cervical previo adecuado y negativo, sin lesión de alto grado. Según la USPSTF, ¿qué conjunto de pesquisas corresponde considerar según edad e intervalos? [Adaptada para estudio.]",
    "options": [
      "Cáncer de mama y aneurisma de aorta abdominal.",
      "Cáncer de mama, cáncer colorrectal y cáncer de cuello uterino.",
      "Cáncer de mama, cáncer colorrectal y aneurisma de aorta abdominal.",
      "Cáncer de mama, cáncer colorrectal y osteoporosis."
    ],
    "answer": "D",
    "why": "A los 70 años la paciente está dentro del grupo de tamizaje mamario y colorrectal. Desde los 65 años también corresponde pesquisa de osteoporosis en mujeres. Se verifica qué estudios están pendientes según los intervalos recomendados.",
    "wrong": {
      "A": "La pesquisa de aneurisma de aorta abdominal no se recomienda en una mujer que nunca fumó y no tiene antecedente familiar.",
      "B": "Con pesquisa cervical previa adecuada y sin factores de alto riesgo, después de los 65 años no se indica continuarla de rutina.",
      "C": "Mama y colon son correctos, pero la pesquisa aórtica no se justifica con este perfil."
    },
    "source": "AAFP · Adult Preventive Health Care Schedule, recomendaciones de la USPSTF para mujeres",
    "url": "https://www.aafp.org/assets/image/upload/v1780508286/USPSTFHealthCareSchedule2024.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:85": {
    "stem": "Niño de siete años con mordedura profunda en la mano por un perro desconocido que no pudo localizarse, en un área con circulación confirmada de rabia canina. Nunca recibió vacuna antirrábica. Ya se lavó la herida y se evaluaron la profilaxis bacteriana y la antitetánica. ¿Qué profilaxis específica contra la rabia corresponde iniciar ahora? [Adaptada para estudio.]",
    "options": [
      "Únicamente vacuna antirrábica.",
      "Vacuna antirrábica más inmunoglobulina antirrábica.",
      "Solo inmunoglobulina antirrábica.",
      "Esperar diez días por si aparece el perro antes de iniciar profilaxis."
    ],
    "answer": "B",
    "why": "Una mordedura transdérmica por un animal no disponible en un área con circulación de rabia canina constituye una exposición grave. En una persona sin vacunación antirrábica previa, corresponde iniciar vacuna e inmunoglobulina, con infiltración de la herida según el protocolo.",
    "wrong": {
      "A": "La vacuna sola omite la inmunoglobulina indicada para esta exposición grave en una persona no inmunizada.",
      "C": "La inmunoglobulina aporta protección pasiva transitoria y no sustituye el esquema activo de vacunación.",
      "D": "La observación del animal no es posible. Esperar su aparición demoraría la profilaxis indicada."
    },
    "source": "Ministerio de Salud de la Nación · Lineamientos de vacuna antirrábica, profilaxis posexposición según categoría",
    "url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000794cnt-2012-03-15_lineamientos-antirrabica.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:91": {
    "stem": "Según la definición argentina de vigilancia, ¿qué cuadro corresponde a enfermedad tipo influenza (ETI)? [Adaptada para estudio.]",
    "options": [
      "Fiebre, disnea y taquipnea obligatorias, aun sin tos.",
      "Fiebre y sibilancias obligatorias, aun sin tos.",
      "Infección respiratoria aguda con fiebre ≥38 °C y tos, iniciada en los últimos diez días.",
      "Fiebre y hemoptisis como requisitos indispensables."
    ],
    "answer": "C",
    "why": "Para la vigilancia, ETI es una infección respiratoria aguda con fiebre de al menos 38 °C y tos, con inicio de síntomas dentro de los últimos diez días. La definición identifica un síndrome y no confirma por sí sola infección por virus influenza.",
    "wrong": {
      "A": "No se exige disnea ni taquipnea, que además pueden orientar a compromiso respiratorio más grave.",
      "B": "Las sibilancias no son un requisito de la definición de vigilancia.",
      "D": "La hemoptisis no define ETI y requiere evaluación específica."
    },
    "source": "Ministerio de Salud de la Nación · Guía de vigilancia de infecciones respiratorias agudas 2024, definición de ETI",
    "url": "https://www.argentina.gob.ar/sites/default/files/guia_para_la_vigilancia_prevencion_y_control_ira-2024.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:96": {
    "stem": "El cribado universal de diabetes gestacional durante el embarazo se realiza con la prueba de tolerancia oral a la glucosa (PTOG)entre las siguientes semanas:",
    "options": [
      "24 y 28 semanas solicitando una PTOG con 75 gramos de glucosa.",
      "20 y 24 semanas solicitando una PTOG con 75 gramos de glucosa.",
      "24 y 28 semanas solicitando una PTOG con 100 gramos de glucosa.",
      "30 y 32 semanas solicitando una PTOG con 75 gramos de glucosa."
    ],
    "answer": "A",
    "why": "El protocolo nacional recomienda realizar idealmente la PTOG con 75 g entre las semanas 24 y 28. Se determina la glucemia en ayunas y a las dos horas de la carga.",
    "wrong": {
      "B": "Entre las semanas 20 y 24 no se encuentra la ventana habitual completa para el rastreo programado.",
      "C": "La prueba con 100 g pertenece a otra estrategia diagnóstica y no es la carga del protocolo nacional.",
      "D": "Puede estudiarse más tarde a quien inicia tardíamente sus controles, pero la semana 30 a 32 no es el intervalo ideal de rutina."
    },
    "source": "Ministerio de Salud de la Nación · Protocolo de diagnóstico de diabetes gestacional 2023",
    "url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-08/Protocolo_de_Diabetes_Gestacional_2023.pdf",
    "verified": "2026-11-27"
  },
  "diciembre-2022:99": {
    "stem": "Llega al servicio de tocoginecología una mujer con sangrado vaginal. El equipo a partir de diversos indicadores sugiere internación. La mujer solicita expresamente que no le brinden información a nadie sobre su situación. Horas después llega su marido exigiendo explicaciones acerca de las razones de la internación. Según la ley nro. 26.529 de “derechos del paciente en su relación con los profesionales e instituciones de salud” ¿Qué debería hacer el servicio ante el pedido del esposo?",
    "options": [
      "No responder a la exigencia respetando la intimidad del paciente.",
      "Facilitar la historia clínica al marido, pues la titularidad es de la persona y su núcleo directo."
    ],
    "answer": "A",
    "why": "La paciente capaz expresó que no autoriza divulgar información. El equipo debe mantener la confidencialidad y puede explicarle al esposo que necesita autorización de ella para compartir datos clínicos.",
    "wrong": {
      "B": "El vínculo conyugal por sí solo no habilita el acceso a la historia clínica contra la voluntad expresa de una paciente capaz."
    },
    "source": "Ley nacional 26.529 · Derechos del paciente, artículos 2 y 4, texto actualizado",
    "url": "https://www.argentina.gob.ar/normativa/nacional/160432/actualizacion",
    "verified": "2026-11-27"
  },
  "diciembre-2022:100": {
    "stem": "Niña de dos años que dejó de usar el brazo después de un tirón de la mano. Mantiene el antebrazo en pronación y el codo levemente flexionado. No hay deformidad, edema ni dolor óseo focal. ¿Cuál es la conducta inicial más apropiada? [Adaptada para estudio.]",
    "options": [
      "Realizar reducción cerrada mediante hiperpronación o supinación-flexión y reevaluar la función.",
      "Colocar una férula posterior sin intentar reducción.",
      "Indicar únicamente observación domiciliaria.",
      "Derivar de rutina a cirugía antes de intentar una reducción."
    ],
    "answer": "A",
    "why": "La tracción axial seguida de rechazo a usar el brazo, sin tumefacción ni dolor óseo focal, orienta a subluxación de la cabeza radial. Corresponde reducción cerrada, por hiperpronación o supinación-flexión, y reevaluar el uso espontáneo del brazo.",
    "wrong": {
      "B": "La férula sola no corrige la subluxación. Tras una reducción exitosa con función recuperada no suele ser necesaria.",
      "C": "Esperar sin intentar reducción prolonga el dolor y la limitación funcional.",
      "D": "La derivación se reserva para reducción fallida, presentación atípica o sospecha de otra lesión."
    },
    "source": "Royal Children’s Hospital · Pulled elbow, evaluación y reducción",
    "url": "https://www.rch.org.au/clinicalguide/guideline_index/Pulled_elbow/",
    "verified": "2026-11-27"
  },
  "diciembre-2022:19": {
    "stem": "Adolescente estable con trismus, voz apagada, desviación de úvula y abombamiento periamigdalino unilateral. ¿Qué procedimiento confirma una colección al obtener pus? [Adaptada para estudio.]",
    "options": [
      "Biopsia de amígdala",
      "Cultivo del exudado amigdalino",
      "TC cuello con cortes axiales y coronales con contraste endovenoso",
      "Punción aspiración del pilar amigdalino"
    ],
    "answer": "D",
    "why": "Obtener pus por aspiración del abombamiento periamigdalino confirma una colección y ayuda a distinguir el absceso de la celulitis. Se realiza por personal entrenado tras valorar la vía aérea.",
    "wrong": {
      "A": "La biopsia no es el método inicial para confirmar la colección aguda.",
      "B": "El cultivo superficial puede identificar flora faríngea sin demostrar pus en el espacio periamigdalino.",
      "C": "La TC con contraste ayuda si hay duda diagnóstica o extensión profunda, pero no obtiene material purulento."
    },
    "source": "Manual MSD profesional · Absceso y celulitis periamigdalinos, diagnóstico",
    "url": "https://www.msdmanuals.com/es/professional/trastornos-otorrinolaringol%C3%B3gicos/trastornos-bucales-y-far%C3%ADngeos/absceso-y-celulitis-periamigdalinos",
    "verified": "2026-11-27"
  },
  "L979:211:3652": {
    "stem": "un varón de 32 años consulta a la guardia por fiebre y dolor abdominal en hemiabdomen inferior asociado a náuseas y vómitos, de 24 hs de evolución. como antecedente refiere cirugía por apendicitis hace 7 días. en el laboratorio presenta leucocitosis.en la tc abomino pelviana se visualiza en la pelvis una masa de pared irregular, con imagen borrosa adyacente, al inyectar el contraste endovenoso se evidencia realce en su pared.¿cuál es el diagnóstico más probable? caba 2018- 100",
    "options": [
      "Absceso",
      "Oblito",
      "Divertículos",
      "Enfermedad de Crohn"
    ],
    "answer": "A",
    "why": "Fiebre, leucocitosis y colección con pared que realza tras cirugía sugieren absceso posoperatorio; evaluar control de foco y antibióticos.",
    "wrong": {
      "B": "Objeto retenido puede infectarse, pero faltan signos específicos.",
      "C": "No explica por sí solo la colección posoperatoria.",
      "D": "Menos probable por temporalidad y TC."
    },
    "source": "IDSA 2024, Diagnostic imaging for intra-abdominal abscess",
    "url": "https://doi.org/10.1093/cid/ciae351",
    "verified": "2026-12-01"
  },
  "L925:21:3386": {
    "stem": "Adulto con DM2 e HTA asintomático, sin sospecha de cardiopatía. ¿Qué controles son apropiados para seguimiento de diabetes y daño de órgano?",
    "options": [
      "Radiografía de tórax y ecocardiograma transesofágico sistemáticos.",
      "HbA1c, eGFR, cociente albúmina/creatinina urinaria, evaluación retiniana y de pies, riesgo cardiovascular.",
      "PSA como estudio obligatorio de diabetes.",
      "Radiografía de tórax anual y ecocardiograma obligatorio."
    ],
    "answer": "B",
    "why": "Los controles seleccionados detectan complicaciones microvasculares y evalúan control metabólico y riesgo cardiovascular sin solicitar imágenes cardíacas indiscriminadas.",
    "wrong": {
      "A": "Son estudios de indicación específica.",
      "C": "No es control sistemático de diabetes.",
      "D": "No se indican universalmente en ausencia de sospecha clínica."
    },
    "source": "ADA 2026, Comprehensive evaluation, CKD and retinopathy/foot care",
    "url": "https://doi.org/10.2337/dc26-S004",
    "verified": "2026-12-01"
  },
  "pdf-novas-9:6": {
    "stem": "Julieta, de 5 años de edad, es traída a su consultorio para control de salud. Su madre le comenta que está preocupada porque durante el sueño la niña presenta ronquidos, pausas respiratorias y despertares por atragantamiento. Durante el día, presenta cefalea matutina, y se la nota somnolienta durante la jornada escolar. Al examen físico usted nota hipertrofia amigdalina, resto sin particularidades. ¿Cuál es el estudio complementario que confirmaría su diagnóstico presuntivo? *",
    "options": [
      "Ecocardiograma.",
      "Polisomnografía Nocturna.",
      "Espirometria.",
      "Endoscopía Respiratoria."
    ],
    "answer": "B",
    "why": "La polisomnografía nocturna registra flujo, esfuerzo respiratorio, oxigenación y sueño. Permite confirmar y graduar el síndrome de apnea obstructiva que sugieren ronquidos, pausas e hipertrofia amigdalina.",
    "wrong": {
      "A": "El ecocardiograma puede evaluar repercusión cardiovascular en casos seleccionados, pero no registra obstrucciones respiratorias durante el sueño.",
      "C": "La espirometría estudia flujos y volúmenes durante la vigilia. No cuantifica apneas nocturnas.",
      "D": "La endoscopía puede caracterizar la anatomía de la vía aérea, pero no reemplaza la medición de eventos respiratorios durante el sueño."
    },
    "source": "Guía de práctica clínica · Prevención, diagnóstico y tratamiento oportuno de apnea obstructiva del sueño en pediatría, polisomnografía",
    "url": "https://cenetec-difusion.com/CMGPC/SS-117-08/RR.pdf#page=4",
    "verified": "2026-11-30"
  },
  "L617:50:2234": {
    "stem": "Niño con costras melicéricas faciales y adenopatías regionales: diagnóstico.",
    "options": [
      "Prúrigo.",
      "Pénfigo.",
      "Impétigo.",
      "Vitiligo."
    ],
    "answer": "C",
    "why": "Las costras amarillentas o melicéricas tras lesiones superficiales son características del impétigo, infección causada principalmente por Staphylococcus aureus o Streptococcus pyogenes. El diagnóstico suele ser clínico.",
    "wrong": {
      "A": "El prúrigo produce pápulas muy pruriginosas pero no presenta típicamente costras melicéricas infecciosas.",
      "B": "El pénfigo es una enfermedad ampollar autoinmunitaria; no es la explicación más típica para las lesiones descritas.",
      "D": "El vitiligo causa máculas despigmentadas y no lesiones infecciosas costrosas."
    },
    "source": "CDC · Clinical Guidance for Group A Streptococcal Impetigo (2025)",
    "url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/impetigo.html",
    "verified": "2026-12-01"
  },
  "L899:53:3246": {
    "stem": "Señale cuál de las siguientes es la causa más frecuente de trasplante hepático en la infancia:",
    "options": [
      "Atresia biliar.",
      "Hiperoxaluria primaria tipo I.",
      "Enfermedad de Alagille.",
      "Enfermedad de Crigler-Najjar de tipo I."
    ],
    "answer": "A",
    "why": "Atresia biliar es indicación clásica más frecuente de trasplante hepático infantil; depende de registro y edad.",
    "wrong": {
      "B": "Indicación metabólica infrecuente.",
      "C": "Menos frecuente.",
      "D": "Enfermedad metabólica rara."
    },
    "source": "AASLD/AST/NASPGHAN 2026, Pediatric liver transplantation",
    "url": "https://doi.org/10.1097/HEP.0000000000001805",
    "verified": "2026-12-01"
  },
  "pdf-novas-4:6": {
    "stem": "Paciente de 23 años con epilepsia focal de reciente diagnóstico. Desea continuar su anticonceptivo oral combinado y podría buscar embarazo en el futuro. Entre estos fármacos, ¿cuál es la mejor opción inicial considerando eficacia, interacciones y riesgo reproductivo? [Adaptada para estudio.]",
    "options": [
      "Carbamazepina.",
      "Fenobarbital.",
      "Levetiracetam.",
      "Ácido valproico."
    ],
    "answer": "C",
    "why": "El levetiracetam es una opción inicial para crisis focales y no reduce la eficacia del anticonceptivo oral combinado por inducción enzimática.",
    "wrong": {
      "A": "La carbamazepina induce enzimas hepáticas y puede disminuir la eficacia del anticonceptivo combinado.",
      "B": "El fenobarbital también es inductor enzimático y puede reducir las concentraciones de hormonas anticonceptivas.",
      "D": "El valproato presenta riesgos importantes de malformaciones y alteraciones del neurodesarrollo por exposición intrauterina. Existiendo una alternativa apropiada, no es la primera elección en esta paciente."
    },
    "source": "Epilepsy Action · Contraception and epilepsy, interacción con anticonceptivos hormonales",
    "url": "https://www.epilepsy.org.uk/living/sex-and-contraception/contraception-an-epilepsy",
    "verified": "2026-11-30"
  },
  "pdf-novas-3:6": {
    "stem": "¿Cuál es el intervalo recomendado de compresiones torácicas por minuto durante la RCP de alta calidad en un adulto? [Adaptada para estudio.]",
    "options": [
      "140 a 150 por minuto",
      "100 a 120 por minuto",
      "70 a 80 por minuto",
      "50 a 60 por minuto"
    ],
    "answer": "B",
    "why": "En el adulto se recomiendan entre 100 y 120 compresiones por minuto. Deben tener profundidad adecuada y permitir el retroceso completo del tórax.",
    "wrong": {
      "A": "Una frecuencia de 140 a 150 supera el intervalo recomendado y puede comprometer la calidad de las compresiones.",
      "C": "De 70 a 80 por minuto queda por debajo del mínimo recomendado.",
      "D": "De 50 a 60 por minuto se administran aproximadamente la mitad de las compresiones buscadas."
    },
    "source": "AHA 2025, Adult Basic Life Support, frecuencia de las compresiones",
    "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support/",
    "verified": "2026-11-30"
  },
  "area-1:1": {
    "stem": "Un adulto apto para cirugía tiene un empiema organizado. Pese a antibióticos y drenaje adecuado del pus, persiste un pulmón sintomático atrapado por una corteza pleural fibrosa. Si el equipo decide liberarlo, ¿qué procedimiento trata directamente el atrapamiento? [Adaptada para estudio.]",
    "options": [
      "Inspección y lavado por videotoracoscopía sin retirar la corteza",
      "Toracocentesis aislada",
      "Colocación de otro tubo pleural como única intervención",
      "Decorticación pulmonar por el abordaje que permita una liberación adecuada"
    ],
    "answer": "D",
    "why": "La decorticación libera la superficie pulmonar de la corteza fibrosa para permitir la reexpansión. Se individualiza según estado funcional y organización del empiema. La videotoracoscopía puede ser una vía de acceso; la necesidad de toracotomía depende de los hallazgos.",
    "wrong": {
      "A": "Inspeccionar y lavar por videotoracoscopía sin liberar la corteza deja sin resolver el mecanismo de atrapamiento.",
      "B": "La punción evacua líquido libre u obtiene muestras, pero no elimina la capa fibrosa visceral.",
      "C": "Un tubo puede controlar una colección líquida; una vez evacuada, otro drenaje por sí solo no libera el pulmón atrapado."
    },
    "source": "British Thoracic Society · Guideline for pleural disease, manejo quirúrgico de infección pleural y pulmón atrapado",
    "url": "https://www.embeds.co.uk/wp-content/uploads/2021/04/bts-2023-.pdf",
    "verified": "2026-11-30"
  },
  "L896:39:3232": {
    "stem": "Un paciente colecistectomizado hace 10 años ingresa con un síndrome coledociano. La ecografía muestra vía biliar intrahepática levemente dilatada con imagen hiperecogénica en colédoco distal. ¿Cuál es el tratamiento más adecuado? *",
    "options": [
      "Colangiografía endoscópica retrógrada y eventual papilotomia endoscópica.",
      "Laparotomía exploradora y coledocotomia.",
      "Extracción de lito a través del tubo de Kehr.",
      "Laparotomía, coledocotomia y anastomosis biliodigestiva."
    ],
    "answer": "A",
    "why": "Cálculo distal visible implica alta probabilidad de coledocolitiasis y permite CPRE terapéutica.",
    "wrong": {
      "B": "Cirugía abierta se reserva a escenarios seleccionados.",
      "C": "No hay tubo de Kehr colocado.",
      "D": "Derivación biliodigestiva no es de rutina."
    },
    "source": "ASGE, Choledocholithiasis",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8594622/",
    "verified": "2026-12-01"
  },
  "L961:124:3565": {
    "stem": "¿Qué se denomina carcinoma oculto de la mama?",
    "options": [
      "A aquel que se expresa como metástasis ganglionar axilar, no evidenciable por clínica ni mamografía.",
      "A aquel que se expresa como nódulo palpable en mama, no evidenciable por mamografía.",
      "A aquel que se expresa como metástasis ganglionar axilar, solo evidenciable por mamografía, pero no por clínica.",
      "A aquel que se expresa como nódulo no palpable en mama, solo evidenciable por mamografía."
    ],
    "answer": "A",
    "why": "Carcinoma mamario oculto: metástasis axilar compatible con origen mamario sin primario detectable clínicamente ni por imágenes, completar RM según evaluación.",
    "wrong": {
      "B": "Nódulo palpable no es oculto clínicamente.",
      "C": "No establece ausencia de primario.",
      "D": "Cáncer detectado por imagen no equivale a carcinoma oculto axilar."
    },
    "source": "Occult breast carcinoma presenting as axillary metastases",
    "url": "https://pubmed.ncbi.nlm.nih.gov/10758316/",
    "verified": "2026-12-01"
  },
  "L963:135:3576": {
    "stem": "En gestante de ≥32 semanas, ¿cuál es el criterio habitual de test no estresante reactivo?",
    "options": [
      "FCF basal de 100–140 aislada",
      "Al menos dos aceleraciones ≥15 lpm durante ≥15 segundos en 20 minutos",
      "Desaceleraciones tardías repetidas",
      "Ausencia total de variabilidad"
    ],
    "answer": "B",
    "why": "La reactividad se basa en aceleraciones apropiadas a la edad gestacional; puede requerirse prolongar el registro por sueño fetal.",
    "wrong": {
      "A": "La basal aislada no define reactividad.",
      "C": "Hallazgo preocupante.",
      "D": "Hallazgo anormal."
    },
    "source": "StatPearls, Antenatal fetal surveillance: nonstress test",
    "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK537123/?report=printable",
    "verified": "2026-12-01"
  },
  "L713:4:2609": {
    "stem": "Niño afebril, un mes después de una otitis media aguda. Se observa membrana timpánica íntegra, de color ámbar, con movilidad reducida y sin abombamiento. ¿Qué diagnóstico explica mejor el hallazgo?",
    "options": [
      "Nueva otitis media aguda.",
      "Otitis media con efusión.",
      "Otitis media crónica supurada.",
      "Colesteatoma.",
      "Mastoiditis aguda."
    ],
    "answer": "B",
    "why": "Es frecuente que persista líquido en el oído medio tras resolverse la infección. La presencia de efusión sin inflamación aguda orienta al diagnóstico.",
    "wrong": {
      "A": "Faltan otalgia aguda y signos inflamatorios como el abombamiento.",
      "C": "Se esperaría otorrea persistente a través de una perforación.",
      "D": "Orienta más una bolsa de retracción con queratina que un derrame ambarino aislado.",
      "E": "Suele haber dolor, edema o eritema retroauriculares."
    },
    "source": "NICE NG233 · Otitis media with effusion",
    "url": "https://www.nice.org.uk/guidance/ng233/chapter/Recommendations",
    "verified": "2026-12-02"
  },
  "L978:207:3648": {
    "stem": "Mujer posmenopáusica con osteoporosis y alto riesgo de fractura de cadera, sin contraindicaciones. ¿Qué opción farmacológica inicial cuenta con evidencia de reducción de fractura de cadera?",
    "options": [
      "Estrógenos como primera línea universal",
      "Calcio y vitamina D como monoterapia",
      "Bisfosfonato con eficacia demostrada en cadera, como alendronato, risedronato o zoledronato",
      "Actividad física como único tratamiento farmacológico",
      "Calcitonina"
    ],
    "answer": "C",
    "why": "En osteoporosis de alto riesgo, bisfosfonatos apropiados reducen fracturas de cadera; actividad física, prevención de caídas y calcio/vitamina D según necesidad son medidas complementarias.",
    "wrong": {
      "A": "Terapia hormonal solo en pacientes seleccionadas.",
      "B": "Complemento si ingesta/déficit, no monoterapia suficiente en alto riesgo.",
      "D": "Es medida no farmacológica, muy útil pero no sustituye terapia indicada.",
      "E": "No tiene evidencia comparable para prevenir fractura de cadera."
    },
    "source": "Endocrine Society, Osteoporosis in postmenopausal women",
    "url": "https://www.endocrine.org/clinical-practice-guidelines/osteoporosis-in-postmenopausal-women",
    "verified": "2026-12-01"
  },
  "L721:33:2639": {
    "stem": "Un paciente adulto solicita su historia clínica para obtener una segunda opinión. Según el artículo 14 de la Ley argentina 26.529, ¿qué debe hacer la institución?",
    "options": [
      "Exigir autorización del comité de bioética.",
      "Rechazar la solicitud porque la institución es titular.",
      "Suministrar copia autenticada dentro de las 48 horas de solicitada, salvo emergencia.",
      "Entregar necesariamente el original.",
      "Exigir orden judicial."
    ],
    "answer": "C",
    "why": "El paciente es titular de la historia clínica. Su simple requerimiento basta para que la institución le entregue una copia autenticada. La ley contempla la excepción de emergencia.",
    "wrong": {
      "A": "El artículo 14 no exige intervención del comité.",
      "B": "La custodia institucional no altera la titularidad del paciente.",
      "D": "Lo que corresponde al requerimiento es una copia autenticada.",
      "E": "No se necesita intervención judicial para la solicitud ordinaria del propio paciente."
    },
    "source": "Argentina · Ley 26.529, artículo 14, texto actualizado",
    "url": "https://www.argentina.gob.ar/normativa/nacional/ley-26529-160432/actualizacion",
    "verified": "2026-12-02"
  },
  "pdf-lote3b-12:1": {
    "stem": "Tras una caída, la radiografía de cadera muestra un trazo extracapsular que se extiende entre el trocánter mayor y el menor. ¿Cómo se clasifica la fractura? [Adaptada para estudio.]",
    "options": [
      "Fractura del reborde acetabular",
      "Fractura de la región cervical de la cadera",
      "Luxación anterior de la cadera",
      "Fractura de las ramas ilio e isquiopubiana derechas",
      "Fractura de la región trocantérica"
    ],
    "answer": "E",
    "why": "El trazo extracapsular entre el trocánter mayor y el menor se localiza en la región trocantérica del fémur proximal.",
    "wrong": {
      "A": "El reborde acetabular pertenece a la pelvis, no al fémur proximal.",
      "B": "Una fractura cervical compromete el cuello femoral y no corresponde al trazo entre los trocánteres.",
      "C": "Una luxación implica pérdida de congruencia entre cabeza femoral y acetábulo, no el trazo óseo descripto.",
      "D": "Las ramas iliopubiana e isquiopubiana forman parte del anillo pélvico anterior."
    },
    "source": "AO Foundation, Surgery Reference, fracturas trocantéricas del fémur proximal",
    "url": "https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-femur/trochanteric-fracture-intertrochanteric/definition",
    "verified": "2026-11-30"
  },
  "L714:9:2614": {
    "stem": "Niño de 18 meses con gastroenteritis y pérdida estimada de peso del 7 %. Está alerta, perfundido, puede beber y no tiene signos de shock. ¿Cómo iniciar la rehidratación?",
    "options": [
      "Sales de rehidratación oral en tomas pequeñas y frecuentes.",
      "Sonda nasogástrica como primera medida aunque pueda beber.",
      "Leche de soja como única reposición.",
      "Expansión intravenosa de rutina.",
      "Fórmula infantil como única reposición."
    ],
    "answer": "A",
    "why": "La solución de rehidratación oral aporta agua y electrolitos en proporción adecuada. Se reevalúan hidratación, tolerancia y pérdidas.",
    "wrong": {
      "B": "La sonda se considera cuando no puede beber suficiente o vomita de forma persistente.",
      "C": "No tiene la composición de una solución de rehidratación.",
      "D": "La vía IV se reserva para shock, deterioro o fracaso de la rehidratación enteral.",
      "E": "La alimentación puede continuar o reanudarse según el caso, pero no sustituye el tratamiento del déficit."
    },
    "source": "NICE CG84 · Gastroenteritis en menores de cinco años",
    "url": "https://www.nice.org.uk/guidance/cg84/chapter/Recommendations",
    "verified": "2026-12-02"
  },
  "febrero-2023:58": {
    "stem": "Adulto estable con insuficiencia cardíaca sintomática y FEVI 30 %, función renal y potasio adecuados, sin contraindicaciones. ¿Qué combinación representa las cuatro clases fundamentales que modifican el pronóstico? [Adaptada para estudio.]",
    "options": [
      "Sacubitrilo/valsartán, carvedilol, espironolactona y dapagliflozina.",
      "Enalapril, carvedilol y mononitrato de isosorbida.",
      "Enalapril, losartán y carvedilol.",
      "Enalapril, prazosina y espironolactona."
    ],
    "answer": "A",
    "why": "Los cuatro pilares son un inhibidor del sistema renina-angiotensina, preferentemente ARNI cuando está indicado y se tolera, un betabloqueante de eficacia probada, un antagonista mineralocorticoide y un inhibidor SGLT2. Reducen el riesgo de eventos y deben ajustarse a la tolerancia clínica.",
    "wrong": {
      "B": "Un nitrato aislado no reemplaza al antagonista mineralocorticoide ni al inhibidor SGLT2.",
      "C": "La combinación de IECA y ARA II aumenta el riesgo de hiperpotasemia y deterioro renal y no forma parte del esquema básico.",
      "D": "La prazosina no sustituye al betabloqueante ni al inhibidor SGLT2 en el tratamiento que modifica el pronóstico."
    },
    "source": "ACC · Consenso 2024 sobre tratamiento de la insuficiencia cardíaca con fracción de eyección reducida",
    "url": "https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/03/06/19/22/2024-acc-expert-consensus-hfref",
    "verified": "2026-11-27"
  },
  "L982:225:3666": {
    "stem": "cuál de las siguientes es una medida de prevención primaria del cáncer de cuello uterino?",
    "options": [
      "Papanicolaou",
      "Vacunación contra VPH",
      "Colposcopía",
      "Tacto vaginal"
    ],
    "answer": "B",
    "why": "La vacunación previene infección persistente por genotipos oncogénicos antes de enfermedad; el tamizaje sigue indicado según programa.",
    "wrong": {
      "A": "Prevención secundaria mediante detección.",
      "C": "Evaluación diagnóstica de lesiones.",
      "D": "No es medida específica de prevención primaria."
    },
    "source": "WHO, Cervical cancer",
    "url": "https://www.who.int/news-room/fact-sheets/detail/cervical-cancer",
    "verified": "2026-12-01"
  },
  "L969:166:3607": {
    "stem": "Mujer que usa budesonida inhalada, con candidiasis orofaríngea leve, placas removibles, sin disfagia ni odinofagia esofágica, inmunocompetente. ¿Tratamiento local apropiado?",
    "options": [
      "Fluconazol oral como tratamiento obligatorio",
      "Nistatina local",
      "Voriconazol oral inicial",
      "Amoxicilina oral"
    ],
    "answer": "B",
    "why": "Nistatina local es alternativa para candidiasis orofaríngea leve. Moderada-grave o esofágica requiere tratamiento sistémico, típicamente fluconazol.",
    "wrong": {
      "A": "Puede indicarse según gravedad, no obligatorio en leve.",
      "C": "Reservado a escenarios refractarios específicos.",
      "D": "Antibacteriano, no trata Candida."
    },
    "source": "IDSA, Candidiasis",
    "url": "https://www.idsociety.org/practice-guideline/candidiasis/",
    "verified": "2026-12-01"
  },
  "L982:227:3668": {
    "stem": "consulta a la guardia un grupo familiar, los tres integrantes presentan taquicardia y estado nauseo. la madre presenta además cefalea y vómitos alimenticios y el niño convulsiones. su impresión diagnostica es intoxicación por",
    "options": [
      "Estafilococo",
      "Monóxido de carbono",
      "Botulismo",
      "Anticolinérgicos"
    ],
    "answer": "B",
    "why": "Síntomas neurológicos y digestivos simultáneos en convivientes sugieren CO. Retirar exposición de forma segura, oxígeno al 100%, carboxihemoglobina por cooximetría y valorar gravedad; pulsioximetría convencional no excluye intoxicación.",
    "wrong": {
      "A": "Toxina alimentaria puede causar vómitos, pero convulsiones y cefalea familiar orientan CO.",
      "C": "Predomina parálisis flácida descendente.",
      "D": "Esperar otros signos antimuscarínicos y exposición específica."
    },
    "source": "CDC, Clinical guidance for carbon monoxide poisoning",
    "url": "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/",
    "verified": "2026-12-01"
  },
  "L23:100:100": {
    "stem": "Martina tiene 6 semanas de vida y es traída a la guardia por su madre por cuadro clínico de vómitos alimenticios inmediatamente luego de las tomas, que progresaron en frecuencia desde la semana de vida. Presenta deposiciones de características conservadas. Al examen físico se encuentra masa firme, móvil, en región mesoepigástrica. En el laboratorio tiene como dato positivo alcalosis metabólica. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Insuficiencia suprarrenal",
      "Estenosis pilórica",
      "Artrésia duodenal",
      "Membrana antral EXAMEN 2"
    ],
    "answer": "B",
    "why": "Vómitos no biliosos progresivos a las seis semanas, oliva y alcalosis hipoclorémica sugieren estenosis pilórica; ecografía y corrección hidroelectrolítica.",
    "wrong": {
      "A": "Suele producir acidosis e hiperpotasemia.",
      "C": "Suele ser neonatal y bilioso.",
      "D": "Puede obstruir salida gástrica, menos típico."
    },
    "source": "Merck 2025, Hypertrophic pyloric stenosis",
    "url": "https://www.merckmanuals.com/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/hypertrophic-pyloric-stenosis",
    "verified": "2026-12-01"
  },
  "L29:128:129": {
    "stem": "Un paciente requiere una cirugía abdominal urgente. En la misma le realizan una resección de todo el duodeno y del tercio proximal del yeyuno manteniendo íntegros el estómago y todo el íleon, así como los dos tercios distales del yeyuno. ¿En el seguimiento nutricional del paciente, é qué vitamina o mineral presentará con menos probabilidad una disminución de su absorción y por tanto no produciría manifestaciones clínicas secundarias a su déficit?",
    "options": [
      "Hierro",
      "Calcio",
      "Vitamina B12",
      "Ácido fólico"
    ],
    "answer": "C",
    "why": "B12 unida a factor intrínseco se absorbe principalmente en íleon terminal conservado.",
    "wrong": {
      "A": "Hierro se absorbe en duodeno proximal.",
      "B": "Calcio tiene absorción activa proximal.",
      "D": "Folato se absorbe sobre todo en intestino proximal."
    },
    "source": "NIH ODS, Vitamin B12, absorción ileal",
    "url": "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
    "verified": "2026-12-01"
  },
  "L963:137:3578": {
    "stem": "Mujer con recidiva inguinal tras reparación anterior abierta con malla. ¿Abordaje apropiado si se dispone de experiencia laparoendoscópica?",
    "options": [
      "Repetir plano anterior de rutina",
      "Incisión de descarga aislada",
      "Abordaje posterior laparoendoscópico TAPP",
      "Sutura continua aislada"
    ],
    "answer": "C",
    "why": "Tras fracaso de reparación anterior con malla, se recomienda abordar el plano posterior no operado.",
    "wrong": {
      "A": "Repite un plano cicatricial.",
      "B": "No repara la hernia.",
      "D": "No es técnica preferida."
    },
    "source": "HerniaSurge, International guidelines for groin hernia management",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5809582/",
    "verified": "2026-12-01"
  },
  "L49:218:217": {
    "stem": "¿Cuál es el denominador de la razón de mortalidad materna convencional?",
    "options": [
      "Nacidos vivos y muertos",
      "Población femenina total",
      "Número de mujeres embarazadas",
      "Nacidos vivos"
    ],
    "answer": "D",
    "why": "OMS expresa muertes maternas por 100.000 nacidos vivos del mismo período. Se denomina razón, no tasa de mortalidad materna estricta.",
    "wrong": {
      "A": "Incluye nacidos muertos indebidamente.",
      "B": "Se usaría en otras tasas poblacionales.",
      "C": "No es denominador de esta razón."
    },
    "source": "WHO, Maternal mortality ratio indicator definition",
    "url": "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/26",
    "verified": "2026-12-01"
  },
  "L79:344:343": {
    "stem": "En insuficiencia cardíaca crónica con fracción de eyección reducida, ¿cuál es el esquema farmacológico fundamental actual, si no existen contraindicaciones?",
    "options": [
      "ARNI (o IECA/ARA II si no es posible), betabloqueante con evidencia, antagonista mineralocorticoide e inhibidor SGLT2",
      "IECA, calcioantagonista y betabloqueante",
      "IECA, prazosina y espironolactona",
      "IECA, betabloqueante y nitratos"
    ],
    "answer": "A",
    "why": "Los cuatro pilares del tratamiento modificador del pronóstico en insuficiencia cardíaca con FE reducida son bloqueo neurohormonal con ARNI/IECA/ARA II, betabloqueante específico, antagonista mineralocorticoide e inhibidor SGLT2, ajustados a tolerancia, función renal y potasio.",
    "wrong": {
      "B": "No incluye los cuatro pilares; algunos calcioantagonistas pueden resultar perjudiciales.",
      "C": "La prazosina no forma parte del tratamiento fundamental con beneficio pronóstico demostrado.",
      "D": "Los nitratos aislados no reemplazan los antagonistas mineralocorticoides ni los inhibidores SGLT2."
    },
    "source": "AHA/ACC/HFSA, Guideline for Management of Heart Failure",
    "url": "https://newsroom.heart.org/news/acc-aha-hfsa-issue-heart-failure-guideline",
    "verified": "2026-12-02"
  },
  "L76:330:329": {
    "stem": "En un adulto, ¿qué localización de un ganglio palpable inexplicado se considera especialmente sospechosa y merece evaluación dirigida?",
    "options": [
      "Supraclavicular.",
      "Axilar pequeño tras vacunación ipsilateral.",
      "Preauricular doloroso con conjuntivitis.",
      "Inguinal pequeño junto a una infección cutánea local."
    ],
    "answer": "A",
    "why": "La adenopatía supraclavicular inexplicada amerita investigación por su asociación con enfermedad significativa, incluida malignidad. Se valoran duración, consistencia y síntomas acompañantes.",
    "wrong": {
      "B": "Una vacuna reciente en ese brazo aporta una causa reactiva plausible.",
      "C": "El drenaje local puede explicar una adenopatía reactiva en conjuntivitis.",
      "D": "El foco cutáneo regional puede explicar el ganglio. La persistencia obliga a reevaluarlo."
    },
    "source": "American Family Physician · Lymphadenopathy: Evaluation and Differential Diagnosis (2025)",
    "url": "https://www.aafp.org/afp/2025/0900/lymphadenopathy",
    "verified": "2026-12-02"
  },
  "L927:40:3406": {
    "stem": "Varón de 61 años, sin antecedentes familiares ni síndrome hereditario. En una colonoscopía completa de alta calidad se reseca en una pieza un único adenoma de 3 cm con displasia de alto grado, márgenes libres y sin invasión. ¿Cuándo corresponde la primera colonoscopía de vigilancia? [Adaptada para estudio.]",
    "options": [
      "A los cinco años.",
      "A los cinco años junto con TC de abdomen y pelvis.",
      "Al año.",
      "A los tres años."
    ],
    "answer": "D",
    "why": "Tras la resección completa en una pieza de un adenoma con displasia de alto grado, la primera colonoscopía de vigilancia corresponde a los tres años. Si una lesión de 20 mm o más se reseca en fragmentos, el intervalo inicial suele ser de seis meses.",
    "wrong": {
      "A": "Cinco años demora el primer control de este adenoma avanzado.",
      "B": "La TC no forma parte de la vigilancia rutinaria de un adenoma sin cáncer invasor y cinco años es un intervalo excesivo.",
      "C": "El control anual no es el intervalo indicado para un único adenoma avanzado con resección completa documentada."
    },
    "source": "US Multi-Society Task Force · Follow-up after colonoscopy and polypectomy, tabla 4",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/7672705/",
    "verified": "2026-11-27"
  },
  "L549:5:1818": {
    "stem": "Mujer de 70 años con dolor precordial de 4 horas, elevación ST V1–V4, descenso inferior recíproco y auscultación pulmonar normal. ¿Localización y clase Killip?",
    "options": [
      "Anteroseptal, Killip I.",
      "Anterior extenso, Killip II.",
      "Lateral alto, Killip III.",
      "Inferior, Killip IV."
    ],
    "answer": "A",
    "why": "La elevación ST V1–V4 identifica un IAM anterior/anteroseptal. No se describen signos de insuficiencia cardíaca, por lo que corresponde Killip I según los datos disponibles. Requiere reperfusión urgente.",
    "wrong": {
      "B": "Killip II exige signos de insuficiencia cardíaca, como estertores basales o tercer ruido, no descritos.",
      "C": "La localización lateral alta se relaciona con I y aVL; Killip III corresponde a edema agudo de pulmón.",
      "D": "El descenso inferior es recíproco, no elevación inferior. Killip IV implica shock cardiogénico."
    },
    "source": "StatPearls, Anterior Myocardial Infarction: ECG and Killip classification",
    "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK562234/",
    "verified": "2026-12-01"
  },
  "L550:6:1819": {
    "stem": "Un varón de 62 años consulta por presentar pápulas y placas eritematosas bien delimitadas, pruriginosas, cubiertas de escamas plateadas localizadas en ambos codos y manos de 6 meses de evolución. Señala que han mejorado durante el verano, aunque a principios de este otoño han vuelto a empeorar. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Psoriasis vulgar",
      "Sarna costrosa",
      "Liquen simple crónico",
      "Pitiriasis rosada"
    ],
    "answer": "A",
    "why": "Las placas eritematosas crónicas, bien delimitadas, con escamas plateadas y distribución simétrica sobre los codos son características de psoriasis vulgar. La mejoría estival es compatible, aunque no es diagnóstica.",
    "wrong": {
      "B": "En la sarna costrosa predominan las costras hiperqueratósicas por infestación, a menudo con compromiso de manos y uñas. La morfología de las placas extensoras favorece psoriasis.",
      "C": "El liquen simple crónico produce engrosamiento con acentuación de los pliegues por rascado persistente.",
      "D": "La pitiriasis rosada suele comenzar con una placa heraldo y luego afecta el tronco durante semanas."
    },
    "source": "DermNet · Guidelines for the management of psoriasis, psoriasis crónica en placas",
    "url": "https://dermnetnz.org/topics/guidelines-for-the-treatment-of-psoriasis",
    "verified": "2026-11-27"
  },
  "L551:17:1830": {
    "stem": "Una prueba diagnóstica tiene una sensibilidad del 90 % para la detección de una colagenopatía. ¿Cuál de los siguientes enunciados es correcto en referencia a este estudio?",
    "options": [
      "Será positiva en 90 de cada 100 individuos enfermos",
      "Un individuo con la prueba negativa tiene un 90 % de probabilidad de NO tener la enfermedad",
      "Será negativa en 90 de cada 100 individuos sanos",
      "Un individuo con la prueba positiva tiene un 90 % de probabilidad de tener la enfermedad"
    ],
    "answer": "A",
    "why": "Entre personas que tienen la enfermedad según el método de referencia, se espera que aproximadamente 90 de cada 100 den positivo. Las restantes son falsos negativos.",
    "wrong": {
      "B": "La probabilidad de estar sano dado un resultado negativo es el valor predictivo negativo.",
      "C": "La proporción de resultados negativos entre personas sanas es la especificidad.",
      "D": "La probabilidad de estar enfermo dado un positivo es el valor predictivo positivo y depende también de la prevalencia."
    },
    "source": "CDC · Diagnostic Sensitivity and Specificity, tabla de clasificación",
    "url": "https://reach.cdc.gov/sites/default/files/job-aids-resources/Sensitivity_and_Specificity.pdf",
    "verified": "2026-11-27"
  },
  "L553:38:1851": {
    "stem": "Paciente con infección urinaria y formación de cálculos de estruvita. ¿Cuál es el microorganismo más probable?",
    "options": [
      "Enterobacter aerogenes (Klebsiella aerogenes)",
      "Staphylococcus aureus",
      "Yersinia enterocolitica",
      "Proteus mirabilis"
    ],
    "answer": "D",
    "why": "Proteus mirabilis produce ureasa, que hidroliza urea, alcaliniza la orina y favorece precipitación de fosfato amónico magnésico (estruvita). Otros microorganismos ureasa positivos también pueden producir cálculos.",
    "wrong": {
      "A": "Puede causar ITU, pero no es la asociación clásica más frecuente con estruvita.",
      "B": "Algunas cepas producen ureasa, pero no es el agente típico más probable en este contexto.",
      "C": "Es principalmente un enteropatógeno, no una causa habitual de litiasis infecciosa."
    },
    "source": "EAU · Urolitiasis, cálculos infecciosos y estruvita",
    "url": "https://uroweb.org/guidelines/urolithiasis/chapter/metabolic-evaluation-and-recurrence-prevention",
    "verified": "2026-12-02"
  },
  "L955:90:3532": {
    "stem": "En un traumatismo cráneo facial, cuando está contraindicado la colocación de sonda nasogástrica?",
    "options": [
      "Fractura de base de cráneo",
      "Fractura de orbita y de la rama ascendente del maxilar inferior",
      "Hemorragia nasal",
      "Fractura del piso de orbita"
    ],
    "answer": "A",
    "why": "Sospecha de fractura basal o trauma mediofacial grave contraindica vía nasal por riesgo intracraneal; considerar sonda orogástrica.",
    "wrong": {
      "B": "Depende de extensión y compromiso mediofacial.",
      "C": "Epistaxis aislada no equivale a lesión basal.",
      "D": "Fractura orbitaria aislada no siempre implica base craneal."
    },
    "source": "StatPearls, Basilar skull fractures",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK470175/?report=printable",
    "verified": "2026-12-01"
  },
  "L970:174:3615": {
    "stem": "Paciente con TB pulmonar previamente tratada, abandono y nueva confirmación bacteriológica. ¿Conducta inicial para definir retratamiento?",
    "options": [
      "Repetir esquema sin pruebas de resistencia",
      "Obtener muestra para prueba molecular rápida de TB/resistencia, cultivo y sensibilidad; iniciar tratamiento oportuno según resultados y protocolo",
      "Esperar siempre semanas hasta antibiograma fenotípico sin evaluar gravedad",
      "Continuar solo fase de mantenimiento"
    ],
    "answer": "B",
    "why": "Recaída/abandono aumenta preocupación por resistencia. Obtener pruebas rápidas y sensibilidad y definir esquema con programa de TB, sin demorar tratamiento necesario.",
    "wrong": {
      "A": "No investiga resistencia.",
      "C": "Demora universal es inapropiada.",
      "D": "Puede ser insuficiente y favorecer resistencia."
    },
    "source": "WHO 2026, Rapid molecular tests for TB diagnosis",
    "url": "https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/diagnosis-treatment/npoc-tongue-swabs-and-sputum-pooling-for-tb/npoc-naats",
    "verified": "2026-12-01"
  },
  "L78:341:340": {
    "stem": "Paciente con hipertensión arterial repetida de 160/100 mmHg, calambres e hipopotasemia de 3,2 mEq/l. ¿Qué etiología debe sospecharse especialmente?",
    "options": [
      "Hiperaldosteronismo primario",
      "Feocromocitoma",
      "Hipertiroidismo",
      "Síndrome de Cushing"
    ],
    "answer": "A",
    "why": "La combinación de hipertensión e hipopotasemia sugiere hiperaldosteronismo primario. Evaluar aldosterona y renina, corregir hipopotasemia e interpretar resultados teniendo en cuenta fármacos interferentes.",
    "wrong": {
      "B": "Suele asociarse a episodios adrenérgicos; la hipopotasemia no es su rasgo clásico.",
      "C": "Puede causar hipertensión sistólica, pero no explica típicamente esta combinación.",
      "D": "Puede producir hipertensión e hipopotasemia, pero faltan características de hipercortisolismo; el hiperaldosteronismo es la sospecha preferente."
    },
    "source": "Endocrine Society, Primary Aldosteronism Clinical Practice Guideline 2025",
    "url": "https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2",
    "verified": "2026-12-02"
  },
  "L23:99:99": {
    "stem": "¿Cuál de los siguientes son signos de alarma en un paciente con síndrome de intestino irritable (SII)? (Rotulación reconstruida a partir del texto original.)",
    "options": [
      "Dolor abdominal que solo calma al evacuar el intestino",
      "Dolor que despierta al paciente mientras duerme",
      "Heces acintadas o en forma de bolitas",
      "Presencia de diarrea alternada con constipación"
    ],
    "answer": "B",
    "why": "Síntomas que despiertan durante el sueño, especialmente diarrea nocturna, requieren valorar causa orgánica. El PDF destaca el texto nocturno pero la rotulación es defectuosa; se reconstruyen cuatro opciones en orden.",
    "wrong": {
      "A": "Dolor relacionado con defecación es compatible con SII.",
      "C": "Forma aislada de heces no es signo específico.",
      "D": "Alternancia es compatible con SII mixto."
    },
    "source": "Diagnosis and management of irritable bowel syndrome, 2026",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13268845/",
    "verified": "2026-12-01"
  },
  "pdf-lote2-10:1": {
    "stem": "Mujer de 68 años con HTA, sin diabetes. Tiene filtrado estimado de 75 mL/min/1,73 m² y cociente albúmina/creatinina de 400 mg/g confirmado en muestras separadas por cuatro meses. Potasio normal, sin contraindicación al bloqueo del sistema renina-angiotensina. Además del manejo global del riesgo cardiovascular, ¿qué intervención farmacológica ofrece nefroprotección? [Adaptada para estudio.]",
    "options": [
      "Iniciar un IECA o un ARA II y controlar creatinina y potasio",
      "Combinar un IECA y un ARA II",
      "Usar una estatina como único tratamiento de la hipertensión y la albuminuria",
      "Diferir el tratamiento hasta que el filtrado sea menor de 60"
    ],
    "answer": "A",
    "why": "La albuminuria persistente de categoría A3 establece daño renal pese al filtrado conservado. En ERC G2 A3 sin diabetes se recomienda un IECA o un ARA II, titulado según tolerancia. Se controlan presión, creatinina y potasio dentro de las 2–4 semanas del inicio o aumento de dosis.",
    "wrong": {
      "B": "Combinar IECA y ARA II aumenta el riesgo de hiperpotasemia y lesión renal aguda sin aportar el beneficio buscado.",
      "C": "Una estatina puede estar indicada para prevención cardiovascular, pero no reemplaza el tratamiento antihipertensivo y antiproteinúrico.",
      "D": "Un filtrado de 75 no descarta ERC cuando hay albuminuria persistente. La nefroprotección no debe demorarse hasta que caiga por debajo de 60."
    },
    "source": "KDIGO 2024 · CKD Guideline, recomendación 3.6.1 y punto de práctica 3.6.2",
    "url": "https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2024-CKD-Guideline-Executive-Summary.pdf",
    "verified": "2026-11-30"
  },
  "pdf-novas-11:8": {
    "stem": "Persona con VIH, CD4 de 45 células/µL y sin profilaxis. Presenta tres semanas de disnea progresiva, tos seca, hipoxemia y opacidades bilaterales difusas en vidrio esmerilado, sin cavidades. ¿Qué infección oportunista es más probable? [Adaptada para estudio.]",
    "options": [
      "Neumonía por Pneumocystis jirovecii",
      "Aspergiloma",
      "Tuberculosis",
      "Linfangitis carcinomatosa"
    ],
    "answer": "A",
    "why": "El VIH avanzado sin profilaxis, con disnea progresiva, tos seca, hipoxemia e infiltrados difusos bilaterales, orienta a neumonía por P. jirovecii. La presentación obliga a evaluar otras infecciones y obtener confirmación microbiológica cuando sea posible.",
    "wrong": {
      "B": "El aspergiloma suele ser una masa dentro de una cavidad previa y puede producir hemoptisis.",
      "C": "La tuberculosis puede coexistir y debe investigarse según el contexto. El patrón clínico y tomográfico descrito en esta persona sin profilaxis favorece neumocistosis.",
      "D": "La linfangitis carcinomatosa puede causar disnea e infiltrados intersticiales, pero es una manifestación tumoral y no una infección oportunista."
    },
    "source": "NIH · Pneumocystis Pneumonia en adultos y adolescentes con VIH, manifestaciones clínicas",
    "url": "https://clinicalinfo.hiv.gov/sites/clinicalinfo/files/guidelines/documents/adult-adolescent-oi/pneumocystis-pneumonia-adult-adolescent-oi.pdf?v=1795188449",
    "verified": "2026-11-30"
  },
  "pdf-novas-11:11": {
    "stem": "En personas que fuman, ¿qué alteración pulmonar puede aparecer antes de que se detecte obstrucción persistente por espirometría convencional? [Adaptada para estudio.]",
    "options": [
      "Derrame pleural obligatorio",
      "Parálisis diafragmática",
      "Enfermedad de las pequeñas vías aéreas",
      "Embolia pulmonar crónica como hallazgo universal"
    ],
    "answer": "C",
    "why": "El humo puede inducir inflamación, tapones mucosos y remodelado bronquiolar antes de que el cociente VEF1/CVF caiga por debajo del umbral de obstrucción.",
    "wrong": {
      "A": "El derrame pleural no es una consecuencia obligada del tabaquismo ni un marcador temprano de obstrucción bronquial.",
      "B": "La parálisis diafragmática es un problema neuromuscular y no caracteriza la lesión precoz por humo de tabaco.",
      "D": "La enfermedad tromboembólica crónica afecta la circulación pulmonar y no es un hallazgo universal en fumadores."
    },
    "source": "ERJ Open Research 2026 · Beyond spirometry: understanding COPD origins to support a new diagnostic approach",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13093653/",
    "verified": "2026-11-30"
  },
  "pdf-novas-5:7": {
    "stem": "En la evaluación de enfermedades hematológicas asociadas a prurito, ¿cuál se presenta más típicamente con falla medular aguda y blastos mieloperoxidasa positivos que con prurito como manifestación característica? [Adaptada para estudio.]",
    "options": [
      "Linfoma de hodgkin",
      "Micosis fungoide",
      "Mastositosis sistémica",
      "Leucemia aguda mieloblástica"
    ],
    "answer": "D",
    "why": "La combinación de falla medular de instalación rápida y blastos mieloperoxidasa positivos orienta a leucemia mieloide aguda. A diferencia de los otros cuadros, el prurito no es una pista clínica característica de presentación.",
    "wrong": {
      "A": "El linfoma de Hodgkin puede producir prurito generalizado. No se caracteriza por mieloblastos circulantes.",
      "B": "La micosis fungoide es un linfoma cutáneo de células T que puede dar placas pruriginosas persistentes.",
      "C": "La mastocitosis puede causar prurito y rubor por liberación de mediadores. No explica este patrón de blastos mieloides."
    },
    "source": "StatPearls, Acute Myeloid Leukemia, presentación y evaluación diagnóstica",
    "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK507875/?report=classic",
    "verified": "2026-11-30"
  },
  "feb15-25": {
    "stem": "Adulto con anemia microcítica, sin inflamación ni hepatopatía. ¿Qué perfil de hierro apoya con mayor fuerza la ferropenia absoluta?",
    "options": [
      "Transferrina y ferritina bajas.",
      "Ferremia baja y ferritina alta.",
      "Ferritina alta y microcitosis.",
      "Ferremia normal como único dato.",
      "Ferritina baja, transferrina elevada y saturación de transferrina reducida."
    ],
    "answer": "E",
    "why": "La ferritina baja refleja agotamiento de los depósitos. Aumenta la capacidad de fijar hierro y cae la proporción de transferrina saturada. La microcitosis puede aparecer tardíamente.",
    "wrong": {
      "A": "La ferritina baja apoya ferropenia, pero el descenso de transferrina no es el patrón típico de déficit aislado.",
      "B": "Este patrón orienta más a inflamación y secuestro de hierro.",
      "C": "La microcitosis con ferritina alta también se ve en otros trastornos.",
      "D": "La ferremia fluctúa y por sí sola no define el estado de los depósitos."
    },
    "source": "Manual MSD profesional · Diagnóstico diferencial de anemias microcíticas",
    "url": "https://www.msdmanuals.com/es/professional/multimedia/table/diagnósticos-diferenciales-de-anemia-microcítica-por-disminución-de-la-producción-de-eritrocitos",
    "verified": "2026-12-02"
  },
  "feb15-26": {
    "stem": "Paciente con fractura de cadera. Al octavo día de profilaxis con HBPM desarrolla TVP y las plaquetas caen de 220.000 a 39.000/µL, sin otra causa evidente ni sangrado activo. Ante alta probabilidad clínica de trombocitopenia inducida por heparina, ¿qué conducta inicial corresponde?",
    "options": [
      "Colocar solo filtro de vena cava.",
      "Aumentar la HBPM.",
      "Suspender todas las heparinas, solicitar estudios específicos y comenzar anticoagulación terapéutica con un agente no heparínico apropiado.",
      "Iniciar un antagonista de vitamina K como único tratamiento inmediato.",
      "Rotar a heparina no fraccionada y transfundir plaquetas de rutina."
    ],
    "answer": "C",
    "why": "La caída mayor del 50 %, su cronología y la nueva trombosis sugieren TIH inmunitaria. El riesgo trombótico justifica tratar mientras se completa la evaluación. El agente se selecciona según estabilidad, función renal y hepática y riesgo hemorrágico.",
    "wrong": {
      "A": "El filtro no trata el estado protrombótico y no se indica de rutina.",
      "B": "Mantener la heparina puede agravar la complicación.",
      "D": "Debe diferirse el antagonista de vitamina K hasta la recuperación plaquetaria.",
      "E": "La heparina no fraccionada también debe suspenderse. La transfusión no se indica de rutina sin sangrado."
    },
    "source": "American Society of Hematology · Heparin-induced thrombocytopenia",
    "url": "https://www.hematology.org/education/clinicians/guidelines-and-quality-care/clinical-practice-guidelines/venous-thromboembolism-guidelines/heparin-induced-thrombocytopenia",
    "verified": "2026-12-02"
  },
  "feb15-53": {
    "stem": "Adulto no embarazado con hipotiroidismo primario, asintomático y estable con levotiroxina. ¿Qué determinación se utiliza habitualmente para controlar la dosis?",
    "options": [
      "TSH sérica.",
      "TSH y T4 libre siempre, aun cuando no haya síntomas.",
      "Anticuerpos antiperoxidasa en cada control.",
      "T3 y T4 totales sin TSH.",
      "TSH, T4 libre y T3 en cada control."
    ],
    "answer": "A",
    "why": "En el hipotiroidismo primario el ajuste habitual se guía por TSH. NICE aconseja control anual una vez estable y considerar T4 libre si persisten síntomas. El hipotiroidismo central requiere otro criterio.",
    "wrong": {
      "B": "La T4 libre puede aportar información en casos seleccionados, pero no es obligatoria en este escenario.",
      "C": "Los anticuerpos orientan la causa y no titulan la dosis.",
      "D": "Las hormonas totales se ven influidas por proteínas transportadoras.",
      "E": "La T3 no es una prueba rutinaria para ajustar levotiroxina en el hipotiroidismo primario estable."
    },
    "source": "NICE NG145 · Seguimiento del hipotiroidismo primario",
    "url": "https://www.nice.org.uk/guidance/ng145/chapter/Recommendations",
    "verified": "2026-12-02"
  },
  "feb15-57": {
    "stem": "Después de vómitos profusos, un varón desarrolla dolor retroesternal súbito, shock, neumomediastino e hidroneumotórax izquierdo. La amilasa pleural está elevada. ¿Qué diagnóstico explica mejor el conjunto?",
    "options": [
      "Fístula bronquial por cuerpo extraño.",
      "Úlcera gástrica perforada.",
      "Rotura esofágica espontánea o síndrome de Boerhaave.",
      "Pancreatitis aguda.",
      "Rotura de una bulla pulmonar."
    ],
    "answer": "C",
    "why": "El aumento brusco de presión durante los vómitos puede desgarrar todo el espesor del esófago. El paso de contenido esofágico al mediastino y a la pleura explica el aire, el derrame y la amilasa. Es una urgencia.",
    "wrong": {
      "A": "No explica bien la secuencia tras el esfuerzo de vómito y la amilasa pleural.",
      "B": "Predominarían signos abdominales o neumoperitoneo.",
      "D": "Puede aumentar la amilasa pleural, pero el neumomediastino tras arcadas orienta a perforación esofágica.",
      "E": "Puede generar neumotórax, pero no explica bien el derrame rico en amilasa."
    },
    "source": "Manual MSD profesional · Rotura esofágica",
    "url": "https://www.msdmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/esophageal-rupture",
    "verified": "2026-12-02"
  },
  "feb15-77": {
    "stem": "Paciente con vómitos gástricos persistentes, deshidratación, hipocloremia, hipopotasemia y alcalosis metabólica. ¿Qué mecanismo explica mejor el trastorno ácido-base?",
    "options": [
      "Pérdida digestiva de bicarbonato por diarrea.",
      "Retención primaria de dióxido de carbono.",
      "Producción excesiva de lactato.",
      "Pérdida de ácido clorhídrico y contracción del volumen extracelular.",
      "Acumulación de cuerpos cetónicos."
    ],
    "answer": "D",
    "why": "La pérdida de HCl genera la alcalosis. La depleción de volumen, cloro y potasio dificulta la eliminación renal del bicarbonato. Este patrón no identifica por sí solo la causa anatómica de los vómitos.",
    "wrong": {
      "A": "Causa habitualmente acidosis metabólica hiperclorémica.",
      "B": "Produce acidosis respiratoria primaria.",
      "C": "Produce acidosis metabólica con aumento del anión gap.",
      "E": "La cetoacidosis también causa acidosis metabólica."
    },
    "source": "Manual MSD profesional · Causas de alcalosis metabólica",
    "url": "https://www.msdmanuals.com/professional/multimedia/table/causes-of-metabolic-alkalosis",
    "verified": "2026-12-02"
  },
  "feb15-78": {
    "stem": "Adolescente con edema facial, hipertensión, oliguria y hematíes dismórficos 15 días después de una faringitis. ¿Qué diagnóstico debe sospecharse primero?",
    "options": [
      "Glomerulonefritis posestreptocócica.",
      "Diagnóstico confirmado únicamente con ASO elevada.",
      "Nefropatía por IgA como explicación más típica de ese intervalo.",
      "Litiasis ureteral.",
      "Cistitis sin compromiso renal."
    ],
    "answer": "A",
    "why": "El síndrome nefrítico tras un período de latencia posterior a faringitis orienta a glomerulonefritis posestreptocócica. Se evalúan función renal, C3 y evidencia de infección estreptocócica previa. La hipertensión y la oliguria requieren atención pronta.",
    "wrong": {
      "B": "Una ASO elevada documenta exposición previa pero no confirma por sí sola la etiología renal.",
      "C": "La hematuria por IgA suele coincidir con la infección o aparecer en los días inmediatos.",
      "D": "Una litiasis no explica bien edema, hipertensión y hematíes dismórficos.",
      "E": "La cistitis no produce este síndrome glomerular."
    },
    "source": "CDC · Clinical Guidelines for Post-Streptococcal Glomerulonephritis",
    "url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/post-streptococcal-glomerulonephritis.html",
    "verified": "2026-12-02"
  }
};
 const links = [
  ["76:332:331", "pdf-novas-7:4"],
  ["78:342:341", "pdf-novas-11:14"],
  ["81:356:355", "diciembre-2022:95"],
  ["82:358:357", "diciembre-2022:79"],
  ["85:375:374", "febrero-2023:46"],
  ["87:382:380", "L310:49:1020"],
  ["89:392:390", "L965:147:3588"],
  ["92:404:402", "pdf-novas-6:11"],
  ["97:431:429", "diciembre-2022:52"],
  ["98:436:434", "diciembre-2022:65"],
  ["165:4:463", "febrero-2023:65"],
  ["166:8:467", "febrero-2023:66"],
  ["167:14:473", "abril-2022:50"],
  ["168:18:477", "febrero-2023:68"],
  ["172:37:496", "febrero-2023:70"],
  ["176:56:515", "febrero-2023:71"],
  ["178:65:524", "febrero-2023:73"],
  ["188:6:565", "diciembre-2022:81"],
  ["196:37:597", "pdf-novas-3:7"],
  ["197:42:602", "febrero-2023:75"],
  ["197:44:604", "diciembre-2022:82"],
  ["200:56:616", "febrero-2023:78"],
  ["204:76:637", "febrero-2023:79"],
  ["205:78:639", "diciembre-2022:87"],
  ["206:84:645", "febrero-2023:82"],
  ["210:99:660", "diciembre-2022:90"],
  ["221:52:713", "pdf-novas-7:4"],
  ["225:67:728", "febrero-2023:59"],
  ["233:100:762", "febrero-2023:52"],
  ["265:4:875", "febrero-2023:65"],
  ["266:8:879", "febrero-2023:66"],
  ["268:14:885", "abril-2022:50"],
  ["269:18:889", "febrero-2023:68"],
  ["275:37:908", "febrero-2023:70"],
  ["281:56:927", "febrero-2023:71"],
  ["283:65:936", "febrero-2023:73"],
  ["295:2:973", "pdf-novas-6:10"],
  ["306:37:1008", "pdf-novas-3:7"],
  ["308:42:1013", "febrero-2023:75"],
  ["309:44:1015", "diciembre-2022:82"],
  ["313:56:1027", "febrero-2023:78"],
  ["319:76:1047", "febrero-2023:79"],
  ["319:78:1049", "diciembre-2022:87"],
  ["321:84:1055", "febrero-2023:82"],
  ["326:99:1070", "diciembre-2022:90"],
  ["328:2:1073", "pdf-novas-7:4"],
  ["331:17:1088", "febrero-2023:59"],
  ["340:50:1121", "febrero-2023:52"],
  ["342:58:1129", "pdf-novas-9:19"],
  ["343:61:1132", "febrero-2023:60"],
  ["343:62:1133", "febrero-2023:61"],
  ["344:67:1138", "febrero-2023:62"],
  ["348:80:1151", "febrero-2023:64"],
  ["444:16:1487", "pdf-novas-7:1"],
  ["462:52:1523", "febrero-2024:94"],
  ["488:3:1575", "L971:175:3616"],
  ["489:4:1576", "L983:229:3670"],
  ["489:5:1577", "L962:130:3571"],
  ["489:6:1578", "L983:231:3672"],
  ["493:17:1589", "pdf-novas-11:3"],
  ["493:18:1590", "diciembre-2022:29"],
  ["494:22:1594", "L979:210:3651"],
  ["512:1:1664", "L985:238:3679"],
  ["513:3:1666", "L971:177:3618"],
  ["513:4:1667", "L548:45:1808"],
  ["514:5:1668", "L982:226:3667"],
  ["514:6:1669", "diciembre-2022:6"],
  ["515:11:1674", "L29:127:128"],
  ["517:17:1680", "diciembre-2022:17"],
  ["517:18:1681", "diciembre-2022:18"],
  ["518:20:1683", "diciembre-2022:20"],
  ["519:21:1684", "L947:50:3492"],
  ["519:23:1686", "diciembre-2022:23"],
  ["520:25:1688", "diciembre-2022:25"],
  ["520:27:1690", "diciembre-2022:27"],
  ["521:28:1691", "diciembre-2022:28"],
  ["521:29:1692", "diciembre-2022:29"],
  ["521:30:1693", "diciembre-2022:30"],
  ["522:31:1694", "diciembre-2022:31"],
  ["522:32:1695", "diciembre-2022:32"],
  ["523:34:1697", "diciembre-2022:34"],
  ["523:35:1698", "diciembre-2022:35"],
  ["523:36:1699", "diciembre-2022:36"],
  ["524:37:1700", "diciembre-2022:37"],
  ["524:38:1701", "febrero-2023:14"],
  ["524:39:1702", "diciembre-2022:39"],
  ["525:41:1704", "diciembre-2022:41"],
  ["525:43:1706", "diciembre-2022:43"],
  ["525:44:1707", "diciembre-2022:44"],
  ["526:45:1708", "diciembre-2022:45"],
  ["526:46:1709", "diciembre-2022:46"],
  ["526:49:1712", "diciembre-2022:49"],
  ["527:52:1715", "diciembre-2022:52"],
  ["527:54:1717", "diciembre-2022:54"],
  ["530:67:1729", "diciembre-2022:67"],
  ["531:76:1737", "L80:349:348"],
  ["533:81:1742", "diciembre-2022:81"],
  ["533:82:1743", "diciembre-2022:82"],
  ["533:83:1744", "diciembre-2022:83"],
  ["534:84:1745", "diciembre-2022:84"],
  ["534:85:1746", "diciembre-2022:85"],
  ["536:91:1752", "diciembre-2022:91"],
  ["537:95:1756", "diciembre-2022:95"],
  ["537:96:1757", "diciembre-2022:96"],
  ["538:99:1760", "diciembre-2022:99"],
  ["538:100:1761", "diciembre-2022:100"],
  ["540:7:1768", "L947:50:3492"],
  ["541:15:1776", "diciembre-2022:19"],
  ["542:17:1778", "diciembre-2022:41"],
  ["542:19:1780", "diciembre-2022:23"],
  ["545:32:1793", "diciembre-2022:20"],
  ["548:44:1807", "L979:211:3652"],
  ["551:21:1834", "L925:21:3386"],
  ["561:3:1916", "pdf-novas-9:6"],
  ["566:42:1955", "L617:50:2234"],
  ["566:45:1958", "L899:53:3246"],
  ["574:35:1998", "pdf-novas-4:6"],
  ["575:38:2001", "diciembre-2022:28"],
  ["589:104:2067", "pdf-novas-3:6"],
  ["594:1:2085", "area-1:1"],
  ["594:2:2086", "diciembre-2022:44"],
  ["596:12:2096", "L899:53:3246"],
  ["598:27:2111", "L896:39:3232"],
  ["599:30:2114", "L961:124:3565"],
  ["601:44:2128", "L963:135:3576"],
  ["610:1:2185", "area-1:1"],
  ["610:2:2186", "diciembre-2022:44"],
  ["612:12:2196", "L899:53:3246"],
  ["614:27:2211", "L896:39:3232"],
  ["614:30:2214", "L961:124:3565"],
  ["617:44:2228", "L963:135:3576"],
  ["627:9:2293", "L713:4:2609"],
  ["644:89:2370", "L978:207:3648"],
  ["645:92:2373", "L721:33:2639"],
  ["752:50:2744", "pdf-lote3b-12:1"],
  ["757:72:2765", "L714:9:2614"],
  ["776:55:2839", "pdf-lote3b-12:1"],
  ["780:77:2860", "L714:9:2614"],
  ["844:40:3095", "febrero-2023:58"],
  ["866:1:3139", "L982:225:3666"],
  ["867:7:3145", "L969:166:3607"],
  ["868:8:3146", "L982:227:3668"],
  ["871:20:3158", "L23:100:100"],
  ["871:21:3159", "L29:128:129"],
  ["871:22:3160", "L963:137:3578"],
  ["872:24:3162", "pdf-novas-6:11"],
  ["872:25:3163", "L49:218:217"],
  ["873:29:3167", "L79:344:343"],
  ["876:24:3191", "L76:330:329"],
  ["895:35:3228", "pdf-novas-4:6"],
  ["895:38:3231", "diciembre-2022:28"],
  ["910:104:3297", "pdf-novas-3:6"],
  ["918:17:3331", "L927:40:3406"],
  ["923:5:3370", "L549:5:1818"],
  ["923:6:3371", "L550:6:1819"],
  ["925:17:3382", "L551:17:1830"],
  ["927:38:3404", "L553:38:1851"],
  ["934:38:3424", "L955:90:3532"],
  ["934:41:3427", "L970:174:3615"],
  ["937:53:3440", "L78:341:340"],
  ["957:99:3541", "L23:99:99"],
  ["976:199:3640", "pdf-lote2-10:1"],
  ["1000:305:3748", "pdf-novas-11:8"],
  ["1001:311:3754", "pdf-novas-11:11"],
  ["1001:313:3756", "pdf-novas-5:7"],
  ["667:25:2451", "feb15-25"],
  ["693:25:2541", "feb15-25"],
  ["719:25:2631", "feb15-25"],
  ["667:26:2452", "feb15-26"],
  ["693:26:2542", "feb15-26"],
  ["720:26:2632", "feb15-26"],
  ["674:53:2479", "feb15-53"],
  ["700:53:2569", "feb15-53"],
  ["726:53:2659", "feb15-53"],
  ["675:57:2483", "feb15-57"],
  ["701:57:2573", "feb15-57"],
  ["727:57:2663", "feb15-57"],
  ["679:77:2492", "feb15-77"],
  ["706:77:2582", "feb15-77"],
  ["732:77:2672", "feb15-77"],
  ["680:78:2493", "feb15-78"],
  ["706:78:2583", "feb15-78"],
  ["732:78:2673", "feb15-78"]
 ];

 const indexed = new Map(window.LUTIPS_QUESTIONS.map(q => [q.id, q]));
 for (const [id, sourceId] of links) {
  const q = indexed.get(id);
  const fresh = sourceId.startsWith('feb15-');
  window.LUTIPS_REVIEWS.push({
   ...cases[sourceId], questionId:id, page:q.page, n:q.number,
   status:'validado', referenceChecked:true, transcriptionReviewed:true,
   variant:'estudio-lote20', reviewOrigin:sourceId,
   originalReview:{
    stem:q.stem, options:q.options.length ? q.options : [q.original],
    why:fresh ? 'Versión de estudio con los datos necesarios para elegir una alternativa. La transcripción del examen se conserva para consulta.' :
     'Versión de estudio recuperada de otra edición del mismo caso. Se califica el enunciado con las opciones y explicaciones reproducidas arriba.'
   }
  });
 }
}
