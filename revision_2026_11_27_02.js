// Verificaciones individuales en el orden del banco activo.
{
  const reviews = [
  {
    "originalId": "abril-2022:82",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Para los primeros tres meses, la OMS recomienda entre 14 y 17 horas de sueño por cada 24 horas, incluidas las siestas. El intervalo orienta el cuidado de un recién nacido sano.",
    "o": {
      "A": "Diez a doce horas queda por debajo del intervalo recomendado a esta edad.",
      "B": "Doce a trece horas tampoco alcanza el límite inferior de la recomendación.",
      "C": "Ocho a diez horas es una duración marcadamente menor que la esperable."
    },
    "src": "OMS · Actividad física, comportamiento sedentario y sueño en menores de 5 años, grupo de 0 a 3 meses",
    "src_url": "https://iris.who.int/bitstream/handle/10665/311664/9789241550536-eng.pdf?sequence=1",
    "stem": "Juan tiene cinco días, se despierta para alimentarse y su examen es normal. Según la OMS, ¿qué duración total de sueño se recomienda en 24 horas, incluidas las siestas?",
    "options": [
      "10 a 12 horas",
      "12 a 13 horas",
      "8 a 10 horas",
      "14 a 17 horas"
    ]
  },
  {
    "originalId": "abril-2022:83",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El aspecto de mejillas abofeteadas y el exantema reticulado que reaparece con el calor sugieren eritema infeccioso. En un niño inmunocompetente que se siente bien, el período de mayor contagio precede al exantema y puede volver hoy a la escuela.",
    "o": {
      "A": "El exantema puede reaparecer durante semanas. Su desaparición no determina el regreso.",
      "C": "No se indica esperar siete días desde la aparición de las lesiones.",
      "D": "Tampoco corresponde exclusión por cinco días en un niño afebril en esta fase."
    },
    "src": "CDC · Prevención del parvovirus B19, período de contagio",
    "src_url": "https://www.cdc.gov/parvovirus-b19/prevention-treatment/index.html"
  },
  {
    "originalId": "abril-2022:84",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Un registro aislado de 150/90 mmHg en un adulto asintomático requiere mediciones estandarizadas repetidas. El monitoreo ambulatorio o domiciliario validado permite confirmar hipertensión sostenida y detectar el efecto de guardapolvo blanco.",
    "o": {
      "A": "La PTOG evalúa el metabolismo de la glucosa y no confirma hipertensión.",
      "B": "Elegir un diurético a partir de una sola medición omite la confirmación diagnóstica.",
      "C": "Reducir el sodio y mejorar los hábitos es apropiado desde ahora, pero no determina si la presión está persistentemente elevada."
    },
    "src": "Ministerio de Salud de la Nación · GPC nacional de hipertensión arterial, actualización 2024, diagnóstico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/salud-guia-practica-clinica-nacional-hta-2024.pdf",
    "stem": "Varón de 48 años asintomático, sin diagnóstico de hipertensión ni signos de lesión aguda de órgano blanco. En un control se obtiene por primera vez una TA de 150/90 mmHg. ¿Qué conducta permite confirmar o descartar hipertensión sostenida?",
    "options": [
      "Solicitar una PTOG.",
      "Iniciar hidroclorotiazida basándose en esa única toma.",
      "Indicar solamente cambios de hábitos y dieta hiposódica.",
      "Repetir mediciones con técnica estandarizada y confirmar preferentemente con MAPA o monitoreo domiciliario validado."
    ]
  },
  {
    "originalId": "abril-2022:85",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Una lesión periférica en contacto con la pleura ofrece un trayecto percutáneo corto. Si obtener tejido modifica la conducta, la biopsia guiada por imágenes es una opción apropiada.",
    "o": {
      "A": "En una lesión central sin acceso endobronquial hay que planificar la vía según su relación con bronquios, vasos y ganglios. No ofrece el acceso periférico descrito.",
      "B": "La ubicación central profunda exige atravesar más parénquima que un nódulo subpleural.",
      "C": "Una lesión central visible desde el árbol bronquial puede muestrearse por broncoscopia."
    },
    "src": "NICE NG122 · Lung cancer: diagnosis and management, elección del procedimiento diagnóstico",
    "src_url": "https://www.nice.org.uk/guidance/ng122/chapter/diagnosis-and-staging",
    "stem": "Ante sospecha de cáncer de pulmón se necesita tejido para definir el tratamiento. No hay adenopatías ni metástasis accesibles. ¿Qué localización ofrece el acceso más favorable para una biopsia pulmonar percutánea transtorácica guiada por imágenes?"
  },
  {
    "originalId": "abril-2022:87",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Los cilindros de células epiteliales tubulares y los granulosos abundantes favorecen lesión tubular aguda. Una FeNa de 1,6 % por sí sola no establece el diagnóstico ni demuestra que los AINE sean la causa.",
    "o": {
      "A": "En glomerulonefritis orientarían más los eritrocitos dismórficos y los cilindros hemáticos.",
      "C": "La obstrucción se evalúa buscando retención o dilatación de la vía urinaria. No explica tan bien este sedimento.",
      "D": "La nefropatía membranosa se presenta típicamente con proteinuria importante, con frecuencia nefrótica."
    },
    "src": "Manual Merck profesional · Sedimento urinario en necrosis tubular aguda y azoemia prerrenal",
    "src_url": "https://www.merckmanuals.com/professional/multimedia/table/laboratory-findings-distinguishing-acute-tubular-necrosis-from-prerenal-azotemia"
  },
  {
    "originalId": "abril-2022:88",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una convulsión que persiste a los cinco minutos requiere una benzodiacepina de rescate junto con sostén respiratorio y control de glucemia. Si se dispone de diazepam rectal y no hay vía venosa, puede usarse 0,5 mg/kg.",
    "o": {
      "B": "La absorción IM del diazepam es errática y 5 mg/kg es una dosis excesiva.",
      "C": "El lorazepam IV es una opción con acceso venoso. La vía IM propuesta no es la vía de rescate preferida.",
      "D": "La fenitoína es una opción de segunda línea ante persistencia de la crisis después de benzodiacepinas."
    },
    "src": "OMS/OPS · Atención de niños y adolescentes, cuadro 12, tratamiento de las convulsiones",
    "src_url": "https://www.paho.org/sites/default/files/who_2022_phc_children_adolescents_1.pdf",
    "stem": "Niño de dos años con fiebre y convulsión tónico-clónica generalizada que lleva seis minutos. Se inicia el ABC, se controla glucemia y se solicita traslado. Sin acceso venoso ni midazolam disponible, ¿qué fármaco de rescate está indicado entre las opciones?",
    "options": [
      "Diazepam rectal 0,5 mg/kg.",
      "Diazepam intramuscular 5 mg/kg.",
      "Lorazepam intramuscular 0,1 mg/kg.",
      "Fenitoína endovenosa como primer fármaco."
    ]
  },
  {
    "originalId": "abril-2022:89",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Cuando la presión ventricular supera a la de la aorta y la arteria pulmonar, se abren las válvulas semilunares. Termina la contracción isovolumétrica y comienza la eyección.",
    "o": {
      "A": "El llenado comienza al abrirse las válvulas auriculoventriculares durante la diástole.",
      "B": "Al comienzo de la contracción isovolumétrica las cuatro válvulas están cerradas.",
      "C": "El cierre de las semilunares marca el final de la eyección, después de su apertura."
    },
    "src": "OpenStax · Anatomy and Physiology 2e, 19.3 Cardiac Cycle",
    "src_url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle"
  },
  {
    "originalId": "abril-2022:90",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El aumento del dolor al retirar la mano tras una palpación suave sugiere irritación peritoneal. En este cuadro justifica evaluación urgente de causas abdominales y ginecológicas.",
    "o": {
      "B": "Los ruidos disminuidos pueden acompañar al íleo y son poco específicos por sí solos.",
      "C": "La puñopercusión lumbar dolorosa orienta a patología renal o de la vía urinaria.",
      "D": "La equimosis periumbilical de Cullen describe un hallazgo cutáneo distinto de la irritación peritoneal."
    },
    "src": "Manual MSD profesional · Dolor abdominal agudo, examen físico",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-gastrointestinales/abdomen-agudo-y-gastroenterolog%C3%ADa-quir%C3%BArgica/dolor-abdominal-agudo",
    "stem": "Mujer de 30 años con dolor súbito en abdomen inferior, fiebre y vómitos. ¿Qué hallazgo orienta más directamente a irritación peritoneal?",
    "options": [
      "Dolor a la descompresión brusca (signo de Blumberg).",
      "Ruidos hidroaéreos disminuidos.",
      "Puñopercusión lumbar positiva.",
      "Equimosis periumbilical (signo de Cullen)."
    ]
  },
  {
    "originalId": "abril-2022:91",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Las estrías blanquecinas que forman una red en la mucosa yugal son características del liquen plano oral reticular. Puede ser asintomático.",
    "o": {
      "A": "La leucoplasia suele verse como una placa blanca persistente sin la trama fina característica.",
      "B": "La mordedura reiterada deja una superficie irregular o desflecada sobre la línea de oclusión.",
      "C": "En la candidiasis seudomembranosa las placas suelen desprenderse al raspado."
    },
    "src": "DermNet · Oral lichen planus, variante reticular",
    "src_url": "https://dermnetnz.org/topics/oral-lichen-planus"
  },
  {
    "originalId": "abril-2022:92",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una HbA1c mayor de 10 % es uno de los umbrales de hiperglucemia marcada que justifican considerar insulina. También pesan la clínica y el catabolismo. El porcentaje aislado no es una indicación absoluta.",
    "o": {
      "B": "La baja adherencia requiere identificar barreras y acordar un plan que la persona pueda sostener.",
      "C": "Una glucemia al azar apenas superior a 200 mg/dL puede apoyar el diagnóstico si hay síntomas clásicos, pero por sí sola no es el umbral de hiperglucemia marcada para iniciar insulina.",
      "D": "La glucosuria depende del umbral renal y también puede aparecer con inhibidores de SGLT2."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 9, inicio de insulinoterapia",
    "src_url": "https://diabetesjournals.org/care/article/49/Supplement_1/S183/163934",
    "stem": "En una persona adulta con DM2 sin crisis hiperglucémica, ¿qué dato aislado alcanza uno de los umbrales de hiperglucemia marcada que la ADA propone para considerar iniciar insulina?",
    "options": [
      "HbA1c de 10,5 %.",
      "Dificultad para cumplir el tratamiento oral.",
      "Una glucemia al azar de 205 mg/dL.",
      "Glucosuria en una tira reactiva."
    ]
  },
  {
    "originalId": "abril-2022:93",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El descenso del recuento de plaquetas es frecuente en el dengue. Su evolución se interpreta con el hematocrito, el sangrado y los signos de alarma.",
    "o": {
      "A": "Trombofilia describe predisposición a trombosis, no un recuento hematológico típico del dengue.",
      "C": "La eosinofilia orienta, entre otras causas, a alergia o parasitosis.",
      "D": "La anisocitosis expresa variación del tamaño eritrocitario y no orienta específicamente a dengue."
    },
    "src": "Ministerio de Salud de la Nación · GPC sobre diagnóstico y tratamiento del dengue, versión breve",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vb_1012025.pdf"
  },
  {
    "originalId": "abril-2022:94",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Los accesos de tos seguidos de gallo inspiratorio y vómitos postusivos, después de una fase catarral, orientan a coqueluche. La falta de vacunación documentada aumenta la sospecha.",
    "o": {
      "A": "El reflujo puede causar tos o regurgitación, pero no suele seguir este patrón catarral y paroxístico.",
      "B": "En la bronquiolitis predominan la dificultad respiratoria y las sibilancias en menores de dos años.",
      "D": "En la neumonía bacteriana orientan más la fiebre alta, la taquipnea y los hallazgos focales."
    },
    "src": "Ministerio de Salud de la Nación · Guía de coqueluche, diciembre de 2025, presentación clínica",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/20251215-guiacoqueluche_23122025.pdf",
    "stem": "Niño de tres años sin vacunación documentada. Después de un catarro, lleva dos semanas con accesos repetidos de tos, seguidos de un gallo inspiratorio y vómitos. Está afebril y sin estridor entre los episodios. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "abril-2022:96",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Los flebotónicos, como diosmina con hesperidina, pueden aliviar sangrado y prurito en algunos pacientes. Son un complemento de la fibra, la hidratación y la corrección del pujo.",
    "o": {
      "A": "Los AINE pueden aliviar dolor, pero no son flebotónicos ni tratan específicamente el sangrado.",
      "C": "La simeticona se usa para gases y la trimebutina para síntomas digestivos funcionales.",
      "D": "La heparina es un anticoagulante y no está indicada para controlar sangrado hemorroidal."
    },
    "src": "ASCRS · Guía de enfermedad hemorroidal 2024, tratamiento médico",
    "src_url": "https://www.ascrsu.com/ascrs/view/ASCRS-Evidence-Based-Guidelines-and-Expert-Consensus/3982022/3/Management_of_Hemorrhoids__2024_",
    "stem": "Adulto con hemorroides internas confirmadas, prurito y sangrado leve ya evaluado, sin trombosis. Además de fibra y medidas defecatorias, ¿qué opción es un flebotónico con evidencia de alivio sintomático?"
  },
  {
    "originalId": "abril-2022:97",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La restricción del aporte energético que conduce a un peso significativamente bajo integra los criterios diagnósticos. Se evalúan también el temor a engordar o las conductas que impiden ganar peso y la alteración en la vivencia del peso o la figura.",
    "o": {
      "A": "La amenorrea puede aparecer, pero no se exige para el diagnóstico.",
      "B": "Las purgas pueden ocurrir en un subtipo y no son necesarias en la presentación restrictiva.",
      "D": "La depresión puede coexistir y requiere evaluación independiente."
    },
    "src": "Manual MSD profesional · Anorexia nerviosa, criterios DSM-5-TR",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-psiqui%C3%A1tricos/trastornos-de-la-alimentaci%C3%B3n-y-de-la-ingesta-de-alimentos/anorexia-nerviosa?autoredirectid=35992&ruleredirectid=751",
    "stem": "Según el DSM-5-TR, ¿cuál de estos hallazgos integra los criterios diagnósticos de anorexia nerviosa?",
    "options": [
      "Amenorrea obligatoria.",
      "Conductas purgativas en todos los casos.",
      "Restricción energética que conduce a un peso significativamente bajo.",
      "Episodio depresivo mayor."
    ]
  },
  {
    "originalId": "abril-2022:98",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La mastalgia cíclica y la nodularidad bilateral sugieren cambios fibroquísticos. A los 26 años, la ecografía dirigida a las zonas palpables es el estudio inicial para caracterizar los nódulos.",
    "o": {
      "A": "La mamografía no es el primer estudio de una masa palpable en una mujer de 26 años con esta presentación.",
      "C": "El tumor filodes suele presentarse como una masa dominante que aumenta de tamaño. La biopsia se decide según la evaluación clínica y por imágenes.",
      "D": "El patrón bilateral cíclico orienta a cambios fibroquísticos. Los marcadores tumorales no caracterizan una masa mamaria palpable."
    },
    "src": "ACR/RSNA · Appropriateness Criteria: Palpable Breast Masses, menores de 30 años",
    "src_url": "https://www.radiologyinfo.org/en/info/acs-palpable-breast-masses"
  },
  {
    "originalId": "abril-2022:99",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La rectificación de la lordosis cervical es un hallazgo inespecífico. No se ha demostrado que este hallazgo aislado explique el vértigo y corresponde evaluar causas vestibulares.",
    "o": {
      "A": "La laberintitis puede provocar vértigo agudo prolongado con hipoacusia.",
      "B": "Ménière produce episodios de vértigo acompañados de síntomas auditivos fluctuantes.",
      "D": "El vértigo posicional paroxístico benigno causa episodios breves desencadenados por cambios de posición de la cabeza."
    },
    "src": "Bárány Society · Position on cervical dizziness, documento de consenso",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9837683/"
  },
  {
    "originalId": "abril-2022:100",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El RDW o ADE mide la variabilidad del tamaño de los eritrocitos. Un valor alto indica anisocitosis, incluso si el volumen corpuscular medio está dentro del rango habitual.",
    "o": {
      "A": "La macrocitosis se define por aumento del volumen corpuscular medio.",
      "C": "La hipocromía describe menor contenido o concentración de hemoglobina en el eritrocito.",
      "D": "La poiquilocitosis indica variación de forma, una característica distinta del tamaño."
    },
    "src": "MedlinePlus · Amplitud de distribución eritrocitaria",
    "src_url": "https://medlineplus.gov/spanish/pruebas-de-laboratorio/amplitud-de-distribucion-eritrocitaria/"
  },
  {
    "originalId": "diciembre-2022:1",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Con 115 mg/dL en ayunas, obesidad y antecedente de macrosomía, la guía nacional indica una PTOG con 75 g para evaluar la glucemia a las dos horas y detectar diabetes o tolerancia alterada.",
    "o": {
      "A": "Una glucemia en ayunas de 115 mg/dL no alcanza el umbral diagnóstico de 126 mg/dL.",
      "C": "Repetir la glucemia basal puede ser una alternativa si la PTOG no está disponible, pero no detecta por sí sola una alteración poscarga aislada.",
      "D": "El perfil lipídico puede aportar a la evaluación cardiovascular. Los estudios tiroideos no clasifican la alteración glucémica."
    },
    "src": "Ministerio de Salud de la Nación · GPC nacional de DM2, algoritmo diagnóstico de glucemia alterada en ayunas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2021-01/guia-nacional-practica-clinica-diabetes-mellitius-tipo2_version-abreviada.pdf",
    "stem": "Mujer asintomática de 46 años, IMC 30 kg/m², antecedente de un recién nacido de 4600 g y glucemia plasmática de 115 mg/dL tras ocho horas de ayuno. Según la guía nacional argentina de DM2, si se dispone de todas las pruebas, ¿cuál se prefiere para completar la evaluación glucémica?"
  },
  {
    "originalId": "diciembre-2022:2",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La detección del antígeno específico o la identificación del parásito en materia fecal confirma la infección. La eliminación puede ser intermitente, por lo que los CDC aconsejan recoger tres muestras en días distintos.",
    "o": {
      "A": "El cloruro en sudor evalúa fibrosis quística, que también puede causar esteatorrea.",
      "B": "El hemocultivo identifica microorganismos en sangre y no diagnostica esta infección intestinal.",
      "D": "Los leucocitos fecales indican inflamación inespecífica y no identifican Giardia."
    },
    "src": "CDC · Pruebas y diagnóstico clínicos de la infección por Giardia",
    "src_url": "https://www.cdc.gov/giardia/es/hcp/diagnosis-testing/index.html",
    "stem": "Niño de dos años con diarrea prolongada, meteorismo y heces grasas tras beber agua de arroyo. ¿Qué estudio permite confirmar giardiasis?",
    "options": [
      "Cloruro en sudor",
      "Hemocultivo",
      "Antígeno de Giardia o demostración del parásito en heces",
      "Leucocitos fecales"
    ]
  },
  {
    "originalId": "diciembre-2022:3",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Ante la ausencia de dosis comprobables se inicia el recupero con vacuna antipoliomielítica inactivada (IPV) y se programan las dosis pendientes según edad e intervalos. En la Argentina se usa un esquema exclusivo con IPV desde 2020.",
    "o": {
      "A": "La Sabin oral ya no integra el esquema regular argentino.",
      "B": "No se posterga el inicio del recupero a la espera de la adolescencia.",
      "C": "La edad escolar no permite presumir que completó el esquema."
    },
    "src": "Ministerio de Salud de la Nación · Recomendaciones de vacunación contra la poliomielitis, recupero de esquemas atrasados",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2018/02/2024_recomendaciones_vacuna_contra_la_polio_27112024.pdf",
    "stem": "Pedro tiene 5 años y 11 meses. Se revisaron el registro nominal y los vacunatorios previos sin encontrar dosis documentadas. Al planificar el recupero según el calendario argentino, ¿qué corresponde específicamente para poliomielitis?",
    "options": [
      "Iniciar con vacuna Sabin oral.",
      "Esperar hasta la adolescencia para iniciar el esquema.",
      "Considerarlo inmunizado por haber alcanzado la edad escolar.",
      "Iniciar el recupero con vacuna IPV y programar las dosis restantes."
    ]
  },
  {
    "originalId": "diciembre-2022:4",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor unilateral súbito y la ausencia del reflejo cremastérico hacen sospechar torsión testicular. Corresponde activar de inmediato la evaluación quirúrgica y la exploración para intentar preservar el testículo.",
    "o": {
      "B": "Esperar la orina y el Doppler retrasa la exploración cuando la sospecha clínica es alta.",
      "C": "El reposo y el control a las doce horas consumen tiempo crítico de viabilidad testicular.",
      "D": "Condicionar la consulta quirúrgica a una ecografía puede retrasar la destorsión."
    },
    "src": "EAU · Pocket Guidelines on Paediatric Urology 2026, escroto agudo",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Paediatric-Urology-2026.pdf"
  },
  {
    "originalId": "diciembre-2022:5",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En la clasificación histórica de Oxford, un ensayo aleatorizado individual con un intervalo de confianza estrecho corresponde al nivel 1b para una pregunta terapéutica. El diseño y la precisión importan al interpretar el resultado.",
    "o": {
      "B": "La opinión de expertos sin evaluación crítica explícita corresponde a un nivel inferior.",
      "C": "El diseño de casos y controles parte del desenlace y no asigna el tratamiento al azar.",
      "D": "Una cohorte puede ser prospectiva y aun así carecer de asignación aleatoria."
    },
    "src": "Oxford CEBM · Tabla de niveles de evidencia de marzo de 2009, columna Therapy/Prevention",
    "src_url": "https://www.cebm.ox.ac.uk/resources/levels-of-evidence/oxford-centre-for-evidence-based-medicine-levels-of-evidence-march-2009",
    "stem": "Para interpretar un estudio del efecto de una estatina en pacientes coronarios se usa la tabla histórica de Oxford CEBM de 2009. ¿Qué diseño corresponde al nivel 1b para una intervención terapéutica?",
    "options": [
      "Ensayo clínico aleatorizado individual con intervalo de confianza estrecho.",
      "Opinión de expertos sin evaluación crítica explícita.",
      "Estudio individual de casos y controles.",
      "Estudio individual de cohortes sin asignación aleatoria."
    ]
  },
  {
    "originalId": "diciembre-2022:6",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Los animales infectados eliminan leptospiras en la orina. El contacto de piel lesionada o mucosas con agua, barro o vegetación contaminados explica los brotes asociados a inundaciones.",
    "o": {
      "A": "La exposición a sangre animal no explica la vía ambiental predominante.",
      "B": "El reservorio contamina el ambiente principalmente con orina. La vía planteada atribuye la contaminación a las heces.",
      "D": "La transmisión entre personas es excepcional y no explica estos brotes."
    },
    "src": "Ministerio de Salud de la Nación · Leptospirosis, transmisión y exposición en inundaciones",
    "src_url": "https://www.argentina.gob.ar/salud/glosario/leptospirosis"
  },
  {
    "originalId": "diciembre-2022:7",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El corte de piedra expone a sílice cristalina respirable. Los nódulos de predominio superior y la calcificación ganglionar periférica apoyan silicosis en ese contexto.",
    "o": {
      "A": "La sarcoidosis también puede dar adenopatías hiliares, pero no es una neumoconiosis por exposición a sílice.",
      "C": "El timoma suele presentarse como una masa del mediastino anterior.",
      "D": "El linfoma puede producir adenopatías, pero explica peor la asociación entre exposición y patrón nodular pulmonar."
    },
    "src": "Manual MSD profesional · Silicosis, exposición ocupacional y hallazgos por imágenes",
    "src_url": "https://www.msdmanuals.com/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/silicosis",
    "stem": "Un trabajador del corte de piedra presenta nódulos pulmonares de predominio superior y adenopatías hiliares con calcificación periférica en cáscara de huevo. ¿Qué neumoconiosis es más probable?",
    "options": [
      "Sarcoidosis",
      "Silicosis",
      "Timoma",
      "Linfoma"
    ]
  },
  {
    "originalId": "diciembre-2022:8",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El tadalafilo potencia el efecto vasodilatador de los nitratos y puede causar hipotensión grave. El uso de cualquier nitrato orgánico, aun intermitente, contraindica la combinación.",
    "o": {
      "B": "El losartán puede contribuir al descenso de presión, pero no tiene la contraindicación absoluta propia de los nitratos.",
      "C": "Los tricíclicos pueden causar hipotensión ortostática y disfunción sexual. No comparten la interacción específica con los nitratos.",
      "D": "Los betabloqueantes requieren valorar presión y tolerancia, pero su uso aislado no contraindica tadalafilo."
    },
    "src": "DailyMed · Tadalafil, contraindicaciones, sección 4.1",
    "src_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7976c4ec-ecc4-4a49-a4fe-f990aece2d3c",
    "stem": "Varón de 51 años con DM2 y disfunción eréctil. Antes de indicar tadalafilo, ¿qué medicación hay que descartar porque la combinación está contraindicada? Las opciones se recuperaron de la versión de febrero de 2024."
  },
  {
    "originalId": "diciembre-2022:9",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La dilatación del colon con toxicidad sistémica, deterioro e irritación peritoneal indica megacolon tóxico complicado. Requiere reanimación y colectomía abdominal subtotal urgente con ileostomía terminal. La ausencia de aire libre no descarta la urgencia.",
    "o": {
      "A": "El infliximab es una alternativa de rescate en colitis grave seleccionada, pero diferiría la cirugía ante peritonismo.",
      "C": "La azatioprina actúa lentamente y no es un tratamiento de rescate agudo.",
      "D": "La ciclosporina puede emplearse en colitis grave refractaria sin indicación quirúrgica inmediata.",
      "E": "La sulfasalazina oral no trata un megacolon tóxico con deterioro sistémico."
    },
    "src": "ASCRS · Clinical Practice Guidelines for the Surgical Management of Ulcerative Colitis, megacolon tóxico",
    "src_url": "https://fascrs.org/getattachment/Healthcare-Providers/Education/Clinical-Practice-Guidelines/2021-Ulcerative-Colitis-CPG.pdf?lang=en-US",
    "stem": "Varón con colitis ulcerosa grave internado por diez deposiciones sanguinolentas diarias. Pese a corticoides EV y reposición de volumen, presenta fiebre de 38,7 °C, FC 124/min, distensión progresiva, cese de las deposiciones y signos peritoneales. La radiografía muestra colon transverso de 8 cm sin aire libre. ¿Qué tratamiento requiere con urgencia?"
  },
  {
    "originalId": "diciembre-2022:10",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Sentarse sin apoyo, emitir cadenas de sílabas y mostrarse tímido ante extraños figuran juntos en la lista de los nueve meses. Es una referencia para vigilancia del desarrollo y admite variabilidad individual.",
    "o": {
      "A": "A los cuatro meses se evalúan habilidades más tempranas, como sostener la cabeza y gorjear. La sedestación independiente no integra esa lista."
    },
    "src": "CDC · Indicadores del desarrollo a los 9 meses, áreas social, comunicativa y motora",
    "src_url": "https://www.cdc.gov/act-early/es/milestones/9-months.html",
    "stem": "Un lactante se sienta sin apoyo, repite «bababa» y se muestra tímido cuando se acerca un desconocido. Según las listas de los CDC, ¿en cuál de estos controles figuran los tres indicadores?",
    "options": [
      "Control de los cuatro meses.",
      "Control de los nueve meses."
    ]
  },
  {
    "originalId": "diciembre-2022:11",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La constipación seguida de debilidad flácida, mala succión y llanto débil en un menor de un año orienta a botulismo del lactante. La exposición a miel es un antecedente posible. La sospecha requiere derivación urgente por riesgo respiratorio.",
    "o": {
      "A": "En el SUH se buscan anemia hemolítica, trombocitopenia y lesión renal, a menudo después de diarrea.",
      "B": "La salmonelosis entérica suele dar diarrea y fiebre, sin este patrón de debilidad bulbar.",
      "D": "Una sepsis puede producir decaimiento y mala alimentación, pero la secuencia de constipación y parálisis flácida es más orientadora.",
      "E": "La meningitis meningocócica suele producir fiebre, compromiso neurológico central o signos meníngeos."
    },
    "src": "Ministerio de Salud de la Nación · Botulismo infantil, síntomas y prevención",
    "src_url": "https://www.argentina.gob.ar/node/109377",
    "stem": "Lactante de 11 meses con constipación de varios días, succión progresivamente débil, llanto apagado e hipotonía simétrica. Está afebril y alerta. La familia refiere consumo reciente de miel. ¿Qué diagnóstico se debe sospechar?"
  },
  {
    "originalId": "diciembre-2022:12",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Fiebre alta, disfagia con babeo, aspecto tóxico y estridor en un niño sin inmunización contra Hib orientan a epiglotitis. Se evita agitarlo o forzar el examen faríngeo mientras se convoca al equipo de vía aérea.",
    "o": {
      "A": "En el crup predominan la tos perruna y la disfonía. El babeo con incapacidad para deglutir es atípico.",
      "C": "La laringitis simple causa disfonía y explica peor la obstrucción grave con fiebre alta y babeo."
    },
    "src": "Royal Children’s Hospital · Acute upper airway obstruction, diagnóstico diferencial",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/acute_upper_airway_obstruction/",
    "stem": "Niño de cuatro años no vacunado con inicio rápido de fiebre alta, aspecto tóxico, estridor inspiratorio, babeo y dificultad para tragar. Permanece sentado e inclinado hacia adelante, sin tos perruna. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "diciembre-2022:13",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Para una persona adulta que solicita anticoncepción quirúrgica, la ley exige información y consentimiento de la propia persona. La solicitud no requiere autorización de su pareja.",
    "o": {
      "B": "La persona cónyuge no tiene poder de veto ni debe firmar el consentimiento de la solicitante."
    },
    "src": "Ley nacional 26.130 · texto actualizado, artículos 2 y 4",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/ley-26130-119260/actualizacion",
    "stem": "En la Argentina, una adulta solicita una ligadura tubaria después de recibir información sobre sus efectos, riesgos y alternativas. Según la Ley 26.130, ¿qué requisito corresponde?",
    "options": [
      "Consentimiento informado de la propia solicitante.",
      "Consentimiento informado de la solicitante y autorización escrita de su cónyuge."
    ]
  },
  {
    "originalId": "diciembre-2022:14",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El levonorgestrel debe tomarse cuanto antes tras una relación sin protección. Puede utilizarse hasta cinco días después, con mayor eficacia cuanto menor sea la demora.",
    "o": {
      "A": "La edad de la adolescente no impide el acceso a anticoncepción de emergencia.",
      "C": "Esperar al tercer día reduce la oportunidad de prevenir el embarazo.",
      "D": "Un porcentaje fijo no permite calcular la eficacia individual. El tiempo transcurrido y el momento del ciclo influyen."
    },
    "src": "Ministerio de Salud de la Nación · Anticoncepción hormonal de emergencia, oportunidad de uso",
    "src_url": "https://www.argentina.gob.ar/node/90649",
    "stem": "Una adolescente consulta 12 horas después de la rotura del preservativo y elige anticoncepción de emergencia con levonorgestrel. ¿Qué indicación le das?",
    "options": [
      "Esperar hasta cumplir 18 años.",
      "Tomarlo ahora, lo antes posible.",
      "Postergar la toma hasta que pasen 72 horas.",
      "Elegir cualquier día de la semana porque la eficacia es siempre del 75 %."
    ]
  },
  {
    "originalId": "diciembre-2022:15",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Tiene entre 50 y 80 años, fuma actualmente y acumula al menos 20 paquetes-año. Según la USPSTF corresponde ofrecer TC de baja dosis anual luego de conversar sobre los beneficios y posibles daños.",
    "o": {
      "A": "La radiografía de tórax no es el método recomendado para reducir la mortalidad en esta población.",
      "C": "La broncoscopia es invasiva y puede tener indicación diagnóstica, pero no para pesquisa anual.",
      "D": "La citología de esputo no sustituye la TC de baja dosis en el programa recomendado."
    },
    "src": "USPSTF · Lung Cancer: Screening, población y modalidad",
    "src_url": "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/lung-cancer-screening",
    "stem": "Mujer asintomática de 62 años, fumadora actual de 30 paquetes-año, apta para tratamiento curativo. Según USPSTF, ¿qué pesquisa de cáncer pulmonar corresponde?",
    "options": [
      "Radiografía anual",
      "TC anual de tórax de baja dosis",
      "Broncoscopia anual",
      "Citología de esputo"
    ]
  },
  {
    "originalId": "diciembre-2022:16",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "A los 16 años puede decidir sobre el cuidado de su cuerpo. La consulta debe ser confidencial e incluir elección informada del método, preservativo para prevención de ITS y oferta voluntaria de pruebas de VIH y sífilis.",
    "o": {
      "A": "Exigir que vuelva con un adulto crea una barrera y desconoce su autonomía.",
      "B": "La nuliparidad no contraindica el DIU. Descartarlo de entrada limita la elección.",
      "D": "Un PAP no es requisito para iniciar anticoncepción hormonal y no debe demorar el acceso."
    },
    "src": "Ministerio de Salud de la Nación · Guía sobre derechos de adolescentes para el acceso al sistema de salud",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/guia_sobre_derechos_de_adolescentes_para_el_acceso_al_sistema_de_salud.pdf"
  },
  {
    "originalId": "diciembre-2022:17",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Un ganglio intramamario con morfología típica e hilio graso y calcificaciones vasculares típicas son hallazgos benignos. Corresponde BI-RADS 2 y control habitual según edad y riesgo.",
    "o": {
      "A": "BI-RADS 0 indica evaluación incompleta que requiere imágenes o comparaciones adicionales.",
      "B": "BI-RADS 1 es una evaluación negativa sin un hallazgo benigno descrito.",
      "D": "BI-RADS 3 se usa para un hallazgo probablemente benigno que amerita seguimiento a corto plazo."
    },
    "src": "American College of Radiology · BI-RADS, mamografía, categorías de evaluación y hallazgos benignos",
    "src_url": "https://cs.acr.org/-/media/ACR/Files/RADS/BI-RADS/Mammography-Reporting.pdf",
    "stem": "Mamografía completa de una mujer de 43 años. Se observan calcificaciones vasculares típicas y un nódulo oval, circunscripto, con hilio graso, identificado como ganglio intramamario normal. No hay otros hallazgos. ¿Qué categoría BI-RADS corresponde?"
  },
  {
    "originalId": "diciembre-2022:18",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Ante sospecha de enfermedad inflamatoria intestinal se indica ileocolonoscopia con biopsias segmentarias para evaluar extensión y obtener histología. La evaluación inicial puede complementarse con ecografía intestinal o enterorresonancia.",
    "o": {
      "A": "Los estudios de materia fecal son importantes para excluir infección y ya fueron realizados. Repetir un cultivo no aporta histología.",
      "B": "La TC puede identificar complicaciones, pero no permite tomar biopsias mucosas.",
      "C": "Sin abdomen agudo ni complicación quirúrgica, la laparotomía agrega riesgo sin ser el método diagnóstico inicial."
    },
    "src": "ECCO–ESGAR–ESP–IBUS 2025 · Diagnóstico y seguimiento de EII, parte 1, recomendación 1",
    "src_url": "https://pure.amsterdamumc.nl/ws/files/155958611/Ecco-esgar-esp-ibus-guideline-on-diagnostics-and-monitoring-of-patients-with-inflammatory-bowel-disease.pdf",
    "stem": "Varón de 25 años con seis semanas de diarrea sanguinolenta, dolor en fosa ilíaca derecha, anemia y artralgias. Está estable, sin peritonismo ni signos de colitis aguda grave. Los estudios de materia fecal para enteropatógenos, incluido C. difficile, son negativos. Ante sospecha de enfermedad inflamatoria intestinal, ¿qué procedimiento permite evaluar la mucosa y obtener histología?",
    "options": [
      "Repetir únicamente el coprocultivo.",
      "TC de abdomen y pelvis.",
      "Laparotomía exploradora.",
      "Ileocolonoscopia con biopsias segmentarias."
    ]
  },
  {
    "originalId": "diciembre-2022:19",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Obtener pus por aspiración del abombamiento periamigdalino confirma una colección y ayuda a distinguir el absceso de la celulitis. Se realiza por personal entrenado tras valorar la vía aérea.",
    "o": {
      "A": "La biopsia no es el método inicial para confirmar la colección aguda.",
      "B": "El cultivo superficial puede identificar flora faríngea sin demostrar pus en el espacio periamigdalino.",
      "C": "La TC con contraste ayuda si hay duda diagnóstica o extensión profunda, pero no obtiene material purulento."
    },
    "src": "Manual MSD profesional · Absceso y celulitis periamigdalinos, diagnóstico",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-otorrinolaringol%C3%B3gicos/trastornos-bucales-y-far%C3%ADngeos/absceso-y-celulitis-periamigdalinos",
    "stem": "Adolescente estable con trismus, voz apagada, desviación de úvula y abombamiento periamigdalino unilateral. ¿Qué procedimiento confirma una colección al obtener pus?",
    "options": [
      "Biopsia de amígdala",
      "Cultivo del exudado amigdalino",
      "TC cuello con cortes axiales y coronales con contraste endovenoso",
      "Punción aspiración del pilar amigdalino"
    ]
  },
  {
    "originalId": "diciembre-2022:20",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En la acalasia espástica tipo III, la POEM permite efectuar una miotomía larga adaptada al segmento espástico. SAGES favorece este abordaje cuando hay experiencia disponible. Debe explicarse el riesgo posterior de reflujo.",
    "o": {
      "A": "Los antagonistas del calcio suelen dar alivio limitado y transitorio.",
      "C": "La dilatación neumática actúa sobre la unión esofagogástrica y no trata en toda su longitud el segmento espástico.",
      "D": "La toxina botulínica tiene efecto transitorio y suele reservarse para quienes no pueden recibir tratamiento definitivo."
    },
    "src": "SAGES · Actualización 2024 de las guías sobre miotomía endoscópica peroral en acalasia",
    "src_url": "https://www.sages.org/publications/guidelines/update-to-guidelines-for-the-use-of-poem-for-achalasia/",
    "stem": "Varón de 70 años con disfagia progresiva y regurgitación. Se descartó una obstrucción tumoral mediante evaluación endoscópica y estudios complementarios. La manometría confirma acalasia tipo III con segmento espástico largo. Está en condiciones de recibir tratamiento definitivo en un centro experto. ¿Qué intervención permite adaptar la miotomía a la longitud de ese segmento?",
    "options": [
      "Nifedipina sublingual.",
      "Miotomía endoscópica peroral (POEM) extendida.",
      "Dilatación neumática del esfínter inferior.",
      "Inyecciones periódicas de toxina botulínica."
    ]
  },
  {
    "originalId": "diciembre-2022:21",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor intenso con acidosis y neumatosis intestinal asociada a gas portal orienta a isquemia mesentérica avanzada. La fibrilación auricular aumenta la sospecha de embolia arterial, aunque por sí sola no demuestra el mecanismo.",
    "o": {
      "B": "En una úlcera gastroduodenal perforada es más típico el neumoperitoneo que el gas en las ramas portales con lesión de intestino delgado.",
      "C": "El íleo biliar suele combinar obstrucción mecánica, cálculo ectópico y neumobilia. La neumobilia es distinta del gas portal.",
      "D": "Una neoplasia de sigma suele mostrar una lesión colónica obstructiva con dilatación proximal, ausente en la descripción."
    },
    "src": "WSES · Acute mesenteric ischemia: updated guidelines, diagnóstico clínico y por angio-TC",
    "src_url": "https://link.springer.com/article/10.1186/s13017-022-00443-x"
  },
  {
    "originalId": "diciembre-2022:22",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Una masa fluctuante dolorosa con fiebre en la fosa isquioanal indica un absceso. La incisión y el drenaje oportunos controlan el foco. La anestesia se elige según profundidad y extensión.",
    "o": {
      "A": "Los antibióticos pueden agregarse ante signos sistémicos, pero solos dejan la colección sin drenar.",
      "B": "La aspiración con aguja no sustituye el drenaje adecuado de este absceso clínicamente evidente.",
      "D": "La TC es útil si la colección es oculta o compleja. En el escenario descripto no debe demorar el control del foco."
    },
    "src": "ASCRS · Guía sobre absceso anorrectal, 2022, diagnóstico y drenaje",
    "src_url": "https://doi.org/10.1097/dcr.0000000000002473",
    "stem": "Varón de 35 años con dolor perianal y fiebre. La evaluación quirúrgica identifica un absceso isquioanal fluctuante, bien localizado y accesible, sin sospecha de extensión profunda. ¿Qué conducta permite controlar el foco?"
  },
  {
    "originalId": "diciembre-2022:23",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El prolapso que requiere reducción manual define grado III. Con síntomas persistentes y un componente externo importante, la hemorroidectomía escisional trata ambos componentes.",
    "o": {
      "A": "El grado IV es irreductible. La ligadura tampoco resuelve el componente externo.",
      "B": "En el grado II el prolapso se reduce solo. La fotocoagulación no trata el componente externo voluminoso.",
      "D": "La esclerosis se dirige a hemorroides internas. Además, el comportamiento del prolapso corresponde a grado III."
    },
    "src": "ASCRS · Management of Hemorrhoids, 2024, indicaciones de hemorroidectomía",
    "src_url": "https://doi.org/10.1097/DCR.0000000000003276",
    "stem": "Paciente con hemorroides internas que prolapsan y requieren reducción manual, componente externo voluminoso y síntomas persistentes pese al tratamiento conservador. ¿Qué combinación de grado y tratamiento definitivo corresponde?"
  },
  {
    "originalId": "diciembre-2022:24",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En el escalón 3 de la vía preferida se usa corticoide inhalado con formoterol a dosis baja como mantenimiento y alivio (MART). Así cada uso de rescate también aporta antiinflamatorio.",
    "o": {
      "B": "Budesonida de mantenimiento y salbutamol de rescate no constituyen el esquema MART del escalón 3."
    },
    "src": "GINA 2026 · Adultos y adolescentes, vía preferida, escalón 3",
    "src_url": "https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf",
    "stem": "Adulto con asma que necesita tratamiento de escalón 3 tras verificar técnica inhalatoria y adherencia. Hay budesonida-formoterol disponible. Según la vía preferida de GINA, ¿qué esquema corresponde?",
    "options": [
      "Budesonida-formoterol a dosis baja como mantenimiento y como rescate.",
      "Budesonida sola de mantenimiento y salbutamol como rescate."
    ]
  },
  {
    "originalId": "diciembre-2022:25",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La presencia de sangre visible en la materia fecal requiere investigar una causa orgánica antes de atribuir los síntomas al SII.",
    "o": {
      "A": "El dolor relacionado con la defecación forma parte del patrón clínico habitual del SII.",
      "C": "Las heces fragmentadas y duras son frecuentes en la constipación y por sí solas no indican sangrado ni inflamación.",
      "D": "La alternancia de diarrea y constipación es compatible con el subtipo mixto."
    },
    "src": "Organización Mundial de Gastroenterología · Directrices sobre síndrome de intestino irritable, signos de alarma",
    "src_url": "https://www.worldgastroenterology.org/UserFiles/file/guidelines/irritable-bowel-syndrome-spanish-2015.pdf",
    "stem": "En una persona con dolor abdominal recurrente y cambios del hábito evacuatorio, ¿qué hallazgo obliga a estudiar una causa orgánica antes de atribuir el cuadro al síndrome de intestino irritable?",
    "options": [
      "Dolor que mejora al evacuar.",
      "Sangre visible en la materia fecal.",
      "Heces duras en bolitas.",
      "Alternancia entre diarrea y constipación."
    ]
  },
  {
    "originalId": "diciembre-2022:26",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La cinitaprida estimula la motilidad gastrointestinal. Su ficha técnica contempla la dispepsia tipo dismotilidad leve a moderada. La elección clínica depende de la evaluación previa y la respuesta al tratamiento.",
    "o": {
      "A": "El sucralfato actúa principalmente como protector de la mucosa.",
      "B": "La famotidina reduce la secreción de ácido al bloquear receptores H2.",
      "D": "El omeprazol inhibe la bomba de protones y no es un procinético."
    },
    "src": "AEMPS · Cinitaprida, ficha técnica, indicaciones y propiedades farmacodinámicas",
    "src_url": "https://cima.aemps.es/cima/pdfs/es/ft/78321/FT_78321.html.pdf",
    "stem": "En un adulto con dispepsia funcional de predominio posprandial ya evaluada, se considera un procinético. ¿Cuál de estos fármacos pertenece a ese grupo?",
    "options": [
      "Sucralfato",
      "Famotidina",
      "Cinitaprida",
      "Omeprazol"
    ]
  },
  {
    "originalId": "diciembre-2022:27",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Las ondas P y los QRS siguen ritmos regulares independientes. La frecuencia auricular supera a la ventricular y el PR cambia sin conducción fija. Esto indica bloqueo AV completo, con escape de QRS estrecho.",
    "o": {
      "A": "En el primer grado cada onda P conduce y el PR permanece prolongado y constante.",
      "B": "En Mobitz I se observa alargamiento progresivo del PR hasta una P bloqueada.",
      "C": "En Mobitz II hay ondas P bloqueadas y un PR estable en los latidos conducidos. Tampoco se describe el eje de un hemibloqueo."
    },
    "src": "Manual MSD profesional · Bloqueo auriculoventricular de tercer grado",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-cardiovasculares/arritmias-card%C3%ADacas-espec%C3%ADficas/bloqueo-auriculoventricular?langselector=1"
  },
  {
    "originalId": "diciembre-2022:28",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El síndrome febril con cefalea retroocular, mialgias, exantema, leucopenia y trombocitopenia orienta a dengue. El dolor abdominal intenso es un signo de alarma que exige evaluación y vigilancia urgentes.",
    "o": {
      "B": "Stevens-Johnson suele producir lesiones cutáneas dolorosas con erosiones mucosas o desprendimiento epidérmico.",
      "C": "La enfermedad meningocócica también puede causar petequias y exige consideración urgente. La cefalea retroocular, el exantema y la leucopenia en conjunto favorecen dengue en este caso.",
      "D": "En la endocarditis se buscan bacteriemia, hallazgos cardíacos y fenómenos embólicos. El patrón clínico global es menos característico."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento del dengue",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vc_1012025-652025.pdf"
  },
  {
    "originalId": "diciembre-2022:29",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Entre personas que tienen la enfermedad según el método de referencia, se espera que aproximadamente 90 de cada 100 den positivo. Las restantes son falsos negativos.",
    "o": {
      "B": "La probabilidad de estar sano dado un resultado negativo es el valor predictivo negativo.",
      "C": "La proporción de resultados negativos entre personas sanas es la especificidad.",
      "D": "La probabilidad de estar enfermo dado un positivo es el valor predictivo positivo y depende también de la prevalencia."
    },
    "src": "CDC · Diagnostic Sensitivity and Specificity, tabla de clasificación",
    "src_url": "https://reach.cdc.gov/sites/default/files/job-aids-resources/Sensitivity_and_Specificity.pdf"
  },
  {
    "originalId": "diciembre-2022:30",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La fiebre alta, el deterioro rápido y la púrpura extensa de aparición brusca hacen sospechar meningococemia. La trombocitopenia puede acompañar la coagulopatía de la sepsis. Requiere tratamiento urgente.",
    "o": {
      "A": "La trombocitopenia inmune suele presentarse en un niño en buen estado general con trombocitopenia aislada.",
      "C": "La leucemia puede causar fiebre y hematomas, pero explica peor el deterioro con púrpura de progresión horaria.",
      "D": "En la vasculitis por IgA suele conservarse el recuento de plaquetas, pese a la púrpura palpable."
    },
    "src": "NICE NG240 · Reconocimiento de enfermedad meningocócica, signos de alarma",
    "src_url": "https://www.nice.org.uk/guidance/ng240/resources/meningitis-bacterial-and-meningococcal-disease-recognition-diagnosis-and-management-pdf-66143949881029"
  },
  {
    "originalId": "diciembre-2022:31",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La lesión de alto grado se extiende hacia el canal y su límite superior no es visible. La escisión de la zona de transformación permite tratarla y estudiar invasión y márgenes en la pieza.",
    "o": {
      "B": "La histerectomía no es el tratamiento inicial de una CIN3 aislada.",
      "C": "La destrucción local impide evaluar márgenes e invasión y es inapropiada cuando la lesión no se visualiza completa.",
      "D": "El muestreo endocervical aislado no extirpa la lesión ya demostrada."
    },
    "src": "AEPCC · Guía 2022 de prevención del cáncer de cuello uterino, tratamiento de HSIL/CIN3",
    "src_url": "https://www.aepcc.org/wp-content/uploads/2021/11/AEPCC-Guia_Prevencion-cancer-cervix_2022.pdf",
    "stem": "Paciente no embarazada de 45 años, con biopsia cervical que informa HSIL/CIN3. En la colposcopía, la lesión se extiende al canal endocervical y no se ve su límite superior. ¿Qué conducta inicial corresponde?"
  },
  {
    "originalId": "diciembre-2022:32",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La combinación de sangrado, útero mucho mayor que el esperado, hiperémesis e hipertensión antes de las 20 semanas orienta a mola hidatidiforme. Una concentración elevada de hCG puede asociarse a quistes tecaluteínicos bilaterales. Se evalúa con ecografía y hCG cuantitativa.",
    "o": {
      "A": "La hiperémesis explica los vómitos y la deshidratación, pero no el marcado aumento del tamaño uterino ni los anexos aumentados.",
      "B": "La hipertensión gestacional típica se inicia después de las 20 semanas y no explica la discordancia de tamaño.",
      "C": "Un aborto incompleto puede producir sangrado y cuello permeable, pero no explica tan bien el útero desproporcionado y el compromiso anexial."
    },
    "src": "FIGO · Diagnosis and management of gestational trophoblastic disease, actualización 2025",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12411817/"
  },
  {
    "originalId": "diciembre-2022:33",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El shock con útero hipertónico en el tercer trimestre sugiere desprendimiento prematuro de placenta normoinserta. La sangre puede acumularse detrás de la placenta y provocar hipovolemia sin sangrado vaginal visible.",
    "o": {
      "A": "El shock séptico también puede causar hipotensión y taquicardia. La hipertonía uterina y el contexto obstétrico favorecen hemorragia retroplacentaria."
    },
    "src": "Manual MSD profesional · Desprendimiento placentario, hemorragia oculta",
    "src_url": "https://www.msdmanuals.com/es/professional/ginecolog%C3%ADa-y-obstetricia/complicaciones-prenatales/desprendimiento-placentario"
  },
  {
    "originalId": "diciembre-2022:34",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Los investigadores clasifican a los participantes por exposición previa al tabaco y siguen ambos grupos para comparar la evolución de la función pulmonar. Eso define una cohorte prospectiva.",
    "o": {
      "A": "El seguimiento comparativo de grupos según exposición permite evaluar una asociación y excede un diseño puramente descriptivo.",
      "B": "En casos y controles los grupos se seleccionan por el desenlace, no por el consumo de tabaco.",
      "D": "Nadie asigna la exposición al cigarrillo, por lo que el estudio es observacional."
    },
    "src": "CDC · Cohort Studies, diseño prospectivo",
    "src_url": "https://stacks.cdc.gov/view/cdc/6688/cdc_6688_DS1.pdf"
  },
  {
    "originalId": "diciembre-2022:35",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El hemopericardio a tensión limita el llenado ventricular y causa shock obstructivo. La hipotensión, la ingurgitación yugular, los ruidos cardíacos apagados y el colapso de cavidades derechas orientan a taponamiento.",
    "o": {
      "B": "Una hemorragia hipovolémica aislada suele reducir el llenado yugular y no explica el colapso cardíaco por líquido pericárdico.",
      "C": "El shock describe el estado circulatorio. El hallazgo ecográfico identifica su causa obstructiva.",
      "D": "Un neumotórax a tensión también puede distender las yugulares, pero no explica el derrame pericárdico con colapso derecho."
    },
    "src": "Manual MSD profesional · Taponamiento cardíaco traumático, clínica y ecografía",
    "src_url": "https://www.msdmanuals.com/professional/injuries-poisoning/thoracic-trauma/cardiac-tamponade?media=print",
    "stem": "Tras un traumatismo torácico, un conductor presenta hipotensión, pulso paradójico, ingurgitación yugular y ruidos cardíacos apagados. La ecografía a pie de cama muestra líquido pericárdico con colapso de cavidades derechas. ¿Qué lesión explica el shock?"
  },
  {
    "originalId": "diciembre-2022:36",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La fiebre con escalofríos indica inflamación sistémica, la ictericia y el perfil de laboratorio evidencian colestasis, y la ecografía demuestra obstrucción biliar. La combinación cumple criterios diagnósticos de colangitis aguda.",
    "o": {
      "A": "La pancreatitis puede ser de origen biliar, pero no explica mejor la combinación de infección, colestasis y obstrucción documentada. En el caso tampoco se demuestra elevación de lipasa ni inflamación pancreática."
    },
    "src": "Tokyo Guidelines 2018 · Initial management of acute biliary infection, criterios de colangitis",
    "src_url": "https://sites.duke.edu/gifellowship/files/2019/08/Tokyo-guidelines-2018-acute-cholangitis.pdf",
    "stem": "Varón de 56 años con fiebre de 39 °C, escalofríos, dolor en hipocondrio derecho e ictericia. Tiene leucocitosis, hiperbilirrubinemia directa y fosfatasa alcalina elevada. La ecografía muestra colédoco dilatado con un cálculo distal. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "diciembre-2022:37",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Con TVP probable y ecografía no disponible dentro de cuatro horas, se solicita dímero D y se indica anticoagulación terapéutica interina si el riesgo hemorrágico lo permite. El resultado de la ecografía debe obtenerse dentro de 24 horas.",
    "o": {
      "B": "La aspirina no sustituye la anticoagulación terapéutica interina ante una TVP probable.",
      "C": "Atribuir el edema a la cirugía demoraría el estudio de una trombosis potencialmente embolígena.",
      "D": "La heparina de 5000 UI subcutáneas cada ocho horas es una pauta profiláctica y no alcanza intensidad terapéutica."
    },
    "src": "NICE NG158 · Diagnóstico de TVP, recomendaciones 1.1.3–1.1.4",
    "src_url": "https://www.nice.org.uk/guidance/NG158/chapter/recommendations",
    "stem": "Mujer con edema unilateral y dolor de pantorrilla después de cirugía del tendón de Aquiles. Wells para TVP de 3 puntos. Se verificó hemostasia, sin sangrado ni contraindicación para anticoagular. El resultado de la ecografía venosa estará disponible en 12 horas. Según NICE, ¿qué conducta inicial corresponde?",
    "options": [
      "Solicitar dímero D, iniciar anticoagulación terapéutica interina y obtener el resultado de la ecografía en menos de 24 horas.",
      "Dar aspirina y solicitar ecografía ambulatoria sin plazo.",
      "Indicar reposo y AINE durante 48 horas sin estudios.",
      "Indicar heparina no fraccionada 5000 UI subcutáneas cada ocho horas como tratamiento de la TVP probable."
    ]
  },
  {
    "originalId": "diciembre-2022:38",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La exacerbación consiste en un empeoramiento agudo, en hasta 14 días, de la disnea y/o de la tos con esputo. Puede ocurrir sin fiebre. La mayor purulencia orienta a un posible desencadenante bacteriano y no identifica por sí sola al patógeno.",
    "o": {
      "A": "La fiebre aislada obliga a buscar su causa y no demuestra empeoramiento respiratorio.",
      "B": "La disnea paroxística nocturna con ortopnea y edema orienta más a insuficiencia cardíaca.",
      "C": "La tos y la expectoración crónicas sin cambios describen el estado basal."
    },
    "src": "GOLD 2027 · Exacerbaciones de EPOC, definición clínica, informe publicado en noviembre de 2026",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.0-15Nov2026_WMV.pdf",
    "stem": "En una persona con EPOC, ¿qué cambio es más compatible con una exacerbación aguda posiblemente infecciosa?",
    "options": [
      "Fiebre aislada con disnea, tos y esputo sin cambios.",
      "Ortopnea, disnea paroxística nocturna y edema bilateral sin cambios de la tos.",
      "Tos productiva habitual sin variación durante meses.",
      "Aumento de la disnea, de la tos y de la purulencia del esputo durante los últimos tres días."
    ]
  },
  {
    "originalId": "diciembre-2022:39",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En un adulto inmunocompetente con función renal normal, la pauta oral es de 800 mg cinco veces al día, aproximadamente cada cuatro horas durante la vigilia, por siete días.",
    "o": {
      "A": "Cada doce horas aporta menos tomas que la pauta estándar para función renal normal.",
      "B": "La dosis de 400 mg cada ocho horas no corresponde a la pauta oral de zóster en este adulto.",
      "D": "Cada seis horas son cuatro tomas diarias. Prolongar a catorce días no reproduce la pauta recomendada."
    },
    "src": "AEMPS · Aciclovir 800 mg, ficha técnica, posología para herpes zóster",
    "src_url": "https://cima.aemps.es/cima/pdfs/es/ft/62295/FichaTecnica_62295.html.pdf",
    "stem": "Varón inmunocompetente de 44 años, con función renal normal y herpes zóster torácico localizado de 36 horas de evolución. Se decide iniciar aciclovir por vía oral. ¿Qué pauta corresponde?"
  },
  {
    "originalId": "diciembre-2022:40",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Una HbA1c mayor de 10 % es un criterio para considerar el inicio de insulina por hiperglucemia marcada. Los síntomas, la pérdida involuntaria de peso y la presencia de cetosis también influyen en la decisión.",
    "o": {
      "A": "Las dificultades con la alimentación requieren abordar barreras concretas y no determinan por sí solas insulinoterapia.",
      "B": "Una glucemia en ayunas de 155 mg/dL está sobre la meta habitual, pero no alcanza el umbral de hiperglucemia marcada propuesto por la ADA.",
      "D": "El tabaquismo eleva el riesgo cardiovascular y requiere intervención específica, pero no determina la indicación de insulina."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 9, tratamiento farmacológico",
    "src_url": "https://diabetesjournals.org/care/article/49/Supplement_1/S183/163934",
    "stem": "En un adulto con DM2 sin crisis hiperglucémica, ¿qué dato por sí solo alcanza uno de los umbrales de la ADA para considerar iniciar insulina por hiperglucemia marcada?",
    "options": [
      "Dificultad para sostener el plan alimentario.",
      "Glucemia en ayunas de 155 mg/dL.",
      "HbA1c de 10,8 %.",
      "Tabaquismo de 40 paquetes-año."
    ]
  },
  {
    "originalId": "diciembre-2022:41",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Tras la resección completa en una pieza de un adenoma con displasia de alto grado, la primera colonoscopía de vigilancia corresponde a los tres años. Si una lesión de 20 mm o más se reseca en fragmentos, el intervalo inicial suele ser de seis meses.",
    "o": {
      "A": "Cinco años demora el primer control de este adenoma avanzado.",
      "B": "La TC no forma parte de la vigilancia rutinaria de un adenoma sin cáncer invasor y cinco años es un intervalo excesivo.",
      "C": "El control anual no es el intervalo indicado para un único adenoma avanzado con resección completa documentada."
    },
    "src": "US Multi-Society Task Force · Follow-up after colonoscopy and polypectomy, tabla 4",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/7672705/",
    "stem": "Varón de 61 años, sin antecedentes familiares ni síndrome hereditario. En una colonoscopía completa de alta calidad se reseca en una pieza un único adenoma de 3 cm con displasia de alto grado, márgenes libres y sin invasión. ¿Cuándo corresponde la primera colonoscopía de vigilancia?",
    "options": [
      "A los cinco años.",
      "A los cinco años junto con TC de abdomen y pelvis.",
      "Al año.",
      "A los tres años."
    ]
  },
  {
    "originalId": "diciembre-2022:42",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Richmond explora el interés, la intención y la expectativa de lograr dejar de fumar. Sus respuestas orientan la conversación sobre un intento de cesación.",
    "o": {
      "A": "La dependencia física a la nicotina se explora con el test de Fagerström.",
      "C": "El monóxido de carbono espirado requiere una medición con cooxímetro.",
      "D": "El riesgo cardiovascular requiere datos clínicos y metabólicos que Richmond no recoge."
    },
    "src": "Ministerio de Salud de Colombia · Directrices de cesación del tabaco, anexo 6, test de Richmond",
    "src_url": "https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/VS/PP/ENT/directrices-cesacion-consumo-atencion-tabaco.pdf",
    "stem": "En una consulta de cesación tabáquica, ¿qué evalúa el test de Richmond? Las alternativas fueron reconstruidas porque no figuran en el PDF."
  },
  {
    "originalId": "diciembre-2022:43",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En la acalasia falla la relajación de la unión esofagogástrica y se pierde la peristalsis normal del cuerpo esofágico. En el subtipo III pueden registrarse contracciones prematuras.",
    "o": {
      "A": "El defecto de relajación característico afecta al esfínter inferior, no al superior.",
      "C": "La alteración simultánea de ambos esfínteres no es un requisito diagnóstico.",
      "D": "La relajación inferior conservada con ausencia de contracciones orienta a contractilidad ausente y requiere distinguirla de acalasia."
    },
    "src": "ASGE · Guideline on the management of achalasia, diagnóstico manométrico",
    "src_url": "https://www.asge.org/docs/default-source/guidelines/asge-guideline-on-the-management-of-achalasia-2020-february-gie.pdf",
    "stem": "¿Qué combinación de hallazgos manométricos caracteriza la acalasia?",
    "options": [
      "Relajación deficiente del esfínter superior y pérdida de la peristalsis normal.",
      "Relajación deficiente del esfínter inferior y pérdida de la peristalsis normal.",
      "Falla obligatoria de relajación de ambos esfínteres y pérdida de la peristalsis normal.",
      "Relajación normal del esfínter inferior y ausencia de contracciones en el cuerpo esofágico."
    ]
  },
  {
    "originalId": "diciembre-2022:44",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "A los siete meses, la FC de 148 suma 2 puntos y la FR de 55 suma 2. Las sibilancias inspiratorias y espiratorias con estetoscopio suman 2, y el tiraje con aleteo nasal, 3. El total es 9, correspondiente a obstrucción grave.",
    "o": {
      "A": "Están informadas las cuatro variables de esta versión del puntaje, incluida la edad para interpretar la FR.",
      "B": "La categoría moderada abarca de 5 a 8 puntos. Contar solo el tiraje omitiría el aleteo nasal.",
      "D": "La categoría leve corresponde a 4 puntos o menos."
    },
    "src": "Revista Pediátrica Elizalde · Bronquiolitis (2024), tabla 3, Tal modificado",
    "src_url": "https://apelizalde.org/revistas/2024-1-ARTICULOS/RE_2024_1_PD_2.pdf",
    "stem": "Lactante de siete meses con bronquiolitis, afebril y sin llanto durante la evaluación. FC 148/min, FR 55/min, sibilancias inspiratorias y espiratorias audibles solo con estetoscopio, tiraje generalizado y aleteo nasal. Según la tabla de Tal modificado que utiliza FC, FR por edad, sibilancias y músculos accesorios, ¿cómo se clasifica la obstrucción?"
  },
  {
    "originalId": "diciembre-2022:45",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El Ministerio recomienda tomar la muestra antes del egreso, preferentemente entre las 48 y las 72 horas. Esta ventana facilita la detección precoz y el tratamiento oportuno.",
    "o": {
      "A": "La toma en las primeras horas no es la ventana preferida para un recién nacido que seguirá internado hasta las 72 horas.",
      "C": "Esperar hasta la segunda semana demora el diagnóstico de enfermedades tratables.",
      "D": "Diferir la muestra al mes retrasa el inicio del tratamiento y aumenta el riesgo de secuelas."
    },
    "src": "Ministerio de Salud de la Nación · Pesquisa neonatal, prueba del talón",
    "src_url": "https://www.argentina.gob.ar/salud/glosario/pesquisaneonatal",
    "stem": "Un recién nacido de término sano permanecerá en la maternidad hasta las 72 horas. ¿En qué momento se prefiere tomar la muestra del talón para la pesquisa neonatal argentina, que incluye hipotiroidismo congénito y fenilcetonuria?",
    "options": [
      "En las primeras seis horas.",
      "Entre las 48 y las 72 horas de vida.",
      "En la segunda semana de vida.",
      "Al cumplir un mes."
    ]
  },
  {
    "originalId": "diciembre-2022:46",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La combinación de fiebre, edema palpebral, mialgias, eosinofilia y CPK elevada orienta a la fase muscular de la triquinosis. Conviene preguntar por consumo de carne o chacinados sin control sanitario.",
    "o": {
      "A": "La fascitis eosinofílica suele producir edema e induración de las extremidades más que este cuadro febril con edema palpebral.",
      "B": "La esquistosomiasis aguda puede producir fiebre y eosinofilia, pero orienta la exposición a agua dulce en zona endémica y explica peor el patrón muscular.",
      "C": "La hidatidosis suele manifestarse por quistes hepáticos o pulmonares y no por una miositis febril de este tipo."
    },
    "src": "Argentina · Ficha técnica n.º 4, Triquinosis, 2024",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/ficha_triquino.pdf"
  },
  {
    "originalId": "diciembre-2022:47",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En la fiebre hemorrágica argentina por virus Junín, el plasma inmune de personas recuperadas reduce la mortalidad si se administra durante los primeros ocho días de enfermedad.",
    "o": {
      "A": "En dengue grave se prioriza sostén hemodinámico y manejo del sangrado según indicación.",
      "C": "El plasma inmune contra Junín no trata el síndrome cardiopulmonar por hantavirus.",
      "D": "El tratamiento de la fiebre amarilla es de sostén. El plasma específico de Junín no tiene indicación."
    },
    "src": "Ministerio de Salud de la Nación · Boletín Epidemiológico Nacional 775, fiebre hemorrágica argentina",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2025/01/ben-775-se_38.pdf",
    "stem": "En la Argentina, ¿para cuál de estas enfermedades se indica plasma inmune específico de convalecientes como tratamiento temprano con beneficio demostrado?"
  },
  {
    "originalId": "diciembre-2022:48",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El calendario argentino indica una dosis de triple bacteriana acelular de formulación para adolescentes y adultos (dTpa) en el año en que se cumplen los 11 años.",
    "o": {
      "A": "A los seis meses el componente contra coqueluche forma parte del esquema primario del lactante.",
      "B": "Los doce meses no corresponden al refuerzo adolescente con dTpa.",
      "C": "El refuerzo del ingreso escolar corresponde a otra etapa y formulación."
    },
    "src": "Ministerio de Salud de la Nación · Vacuna triple bacteriana acelular, indicaciones del calendario",
    "src_url": "https://www.argentina.gob.ar/salud/vacunas/triplebacterianaacelular",
    "stem": "Según el calendario nacional argentino, ¿a qué edad corresponde el refuerzo adolescente de rutina con dTpa?"
  },
  {
    "originalId": "diciembre-2022:49",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Una embarazada conviviente de un caso de enfermedad meningocócica invasiva requiere profilaxis cuanto antes. El manual argentino indica ceftriaxona 250 mg IM en dosis única para una adulta embarazada.",
    "o": {
      "A": "Trimetoprima-sulfametoxazol no integra los esquemas recomendados para esta exposición.",
      "C": "La ciprofloxacina puede ser una alternativa en otros adultos según susceptibilidad. Para esta embarazada, la guía indica ceftriaxona."
    },
    "src": "Ministerio de Salud · Manual de vigilancia de eventos de notificación obligatoria 2026, quimioprofilaxis meningocócica, tabla 2",
    "src_url": "https://salud.neuquen.gob.ar/wp-content/uploads/2026/03/Manual-de-normas-2026_VF-1.pdf",
    "stem": "Embarazada de 27 años, sin alergias, conviviente de una persona con meningitis meningocócica confirmada. Según el manual argentino de vigilancia, ¿qué quimioprofilaxis corresponde?",
    "options": [
      "Trimetoprima-sulfametoxazol por vía oral.",
      "Ceftriaxona 250 mg intramuscular, dosis única.",
      "Ciprofloxacina 500 mg por vía oral como primera elección en el embarazo."
    ]
  },
  {
    "originalId": "diciembre-2022:50",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En una primera convulsión se solicita ayuda de emergencia, se apartan objetos peligrosos, se protege la cabeza y se controla la duración. Al ceder las sacudidas se evalúa la respiración y, si respira, se coloca a la persona de costado.",
    "o": {
      "B": "Forzar la apertura de la boca puede lesionar dientes y tejidos, además de exponer al rescatista a mordeduras.",
      "C": "Sujetar las extremidades no interrumpe la descarga y puede causar lesiones.",
      "D": "Dar comprimidos o líquidos durante la crisis implica riesgo de aspiración."
    },
    "src": "Epilepsy Foundation · Primeros auxilios para crisis epilépticas",
    "src_url": "https://www.epilepsy.com/espanol/primeros-auxilios-para-crisis-epilepticas",
    "stem": "Presenciás la primera crisis tónico-clónica de un adulto en la vía pública. ¿Cuál es la conducta inicial de primeros auxilios?"
  },
  {
    "originalId": "diciembre-2022:51",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La exposición al humo con cefalea y mareos justifica retirar al paciente de la fuente y administrar oxígeno al 100 % con máscara con reservorio, mientras se evalúan vía aérea, respiración y circulación. La lucidez no excluye intoxicación.",
    "o": {
      "B": "Un broncodilatador puede ayudar si hay broncoespasmo, pero no acelera la eliminación del CO.",
      "C": "La persistencia de síntomas tras el incendio exige oxígeno y evaluación médica.",
      "D": "La determinación de carboxihemoglobina ayuda a confirmar la exposición, pero no debe demorar la oxigenoterapia."
    },
    "src": "CDC · Clinical Guidance for Carbon Monoxide Poisoning, tratamiento inicial",
    "src_url": "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/index.html"
  },
  {
    "originalId": "diciembre-2022:52",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La hematuria glomerular con cilindros hemáticos, edema e hipertensión corresponde a un síndrome nefrítico. Los eritrocitos dismórficos ayudan a localizar el origen del sangrado.",
    "o": {
      "A": "El tumor testicular suele manifestarse por una masa escrotal y no produce cilindros hemáticos.",
      "C": "La uretritis gonocócica suele causar secreción y disuria, sin sedimento glomerular.",
      "D": "El cólico renal puede causar hematuria con dolor lumbar, pero no explica los cilindros hemáticos ni el edema."
    },
    "src": "Manual MSD profesional · Generalidades sobre el síndrome nefrítico, sedimento urinario",
    "src_url": "https://www.msdmanuals.com/es/professional/nefrolog%C3%ADa/glomerulopat%C3%ADas/generalidades-sobre-el-s%C3%ADndrome-nefr%C3%ADtico",
    "stem": "Varón de 42 años con orina color té sin coágulos, edema de miembros inferiores y TA 150/95 mmHg. El sedimento muestra eritrocitos dismórficos y cilindros hemáticos. ¿Qué síndrome explica el cuadro?"
  },
  {
    "originalId": "diciembre-2022:53",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Una CVF baja con relación VEF1/CVF conservada sugiere restricción. Para confirmarla se necesita una capacidad pulmonar total por debajo del límite inferior de normalidad.",
    "o": {
      "A": "La CVF está por debajo del límite inferior de normalidad.",
      "B": "La obstrucción se identifica por una relación VEF1/CVF reducida.",
      "C": "Un trastorno mixto requiere obstrucción y una capacidad pulmonar total reducida. Ninguna de las dos está documentada aquí."
    },
    "src": "ERS/ATS · Technical standard on interpretive strategies for routine lung function tests, volúmenes pulmonares",
    "src_url": "https://erj.ersjournals.com/content/erj/60/1/2101499.full.pdf",
    "stem": "Espirometría aceptable y reproducible: CVF por debajo del límite inferior de normalidad y relación VEF1/CVF por encima de ese límite. No se midieron volúmenes pulmonares. ¿Cómo informás el hallazgo?",
    "options": [
      "Espirometría normal.",
      "Defecto obstructivo confirmado.",
      "Trastorno mixto confirmado.",
      "Posible restricción que requiere medir la capacidad pulmonar total."
    ]
  },
  {
    "originalId": "diciembre-2022:54",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La elevación leve e intermitente de bilirrubina no conjugada, con enzimas hepáticas normales y sin hemólisis, es característica de Gilbert. El ayuno puede hacerla más evidente.",
    "o": {
      "A": "Dubin-Johnson produce hiperbilirrubinemia predominantemente conjugada.",
      "C": "En la colestasis suelen elevarse la fosfatasa alcalina y la fracción conjugada.",
      "D": "La pancreatitis crónica no explica por sí misma la elevación indirecta aislada. Si obstruye la vía biliar, el patrón es colestásico."
    },
    "src": "Manual MSD profesional · Trastornos congénitos del metabolismo de la bilirrubina, síndrome de Gilbert",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-hep%C3%A1ticos-y-biliares/abordaje-del-paciente-con-hepatopat%C3%ADas/trastornos-cong%C3%A9nitos-del-metabolismo-causantes-de-hiperbilirrubinemia",
    "stem": "Adulto joven asintomático con episodios de bilirrubina total de 2,4 mg/dL, de predominio indirecto, más notorios en ayunas. Transaminasas, fosfatasa alcalina, hemograma y estudios de hemólisis normales. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "diciembre-2022:55",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Es incorrecto atribuirle origen en el facial. El schwannoma vestibular suele originarse en la porción vestibular del VIII par. El VII par puede afectarse por compresión cuando el tumor crece.",
    "o": {
      "A": "La hipoacusia neurosensorial unilateral o asimétrica de instalación progresiva es una presentación habitual.",
      "C": "Los acúfenos pueden acompañar la pérdida auditiva del mismo lado.",
      "D": "El compromiso vestibular puede causar inestabilidad. La intensidad es variable."
    },
    "src": "EANO · Guideline on the diagnosis and treatment of vestibular schwannoma, presentación clínica",
    "src_url": "https://www.eano.eu/publications/eano-guidelines/eano-guideline-on-the-diagnosis-and-treatment-of-vestibular-schwannoma/",
    "stem": "Acerca del schwannoma vestibular, también llamado neurinoma acústico, ¿cuál es el enunciado INCORRECTO?",
    "options": [
      "Puede presentarse con hipoacusia neurosensorial unilateral progresiva.",
      "Se origina habitualmente en el nervio facial (VII par).",
      "Puede producir acúfenos ipsilaterales.",
      "Puede acompañarse de alteración del equilibrio."
    ]
  },
  {
    "originalId": "diciembre-2022:56",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Es incorrecto afirmar que el seno cavernoso carece de estructuras nerviosas relevantes. Las lesiones de esta región pueden asociar oftalmoplejía y trastornos sensitivos faciales.",
    "o": {
      "A": "La afectación de III, IV o VI puede alterar los movimientos oculares y causar diplopía.",
      "B": "La afectación de V1 puede reducir la sensibilidad corneal y frontal.",
      "C": "III, IV, V1 y V2 se relacionan con la pared lateral. El VI discurre junto a la carótida interna dentro del seno."
    },
    "src": "StatPearls · Cavernous Sinus Syndromes, anatomía y manifestaciones clínicas",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK532976/",
    "stem": "En relación con una lesión del seno cavernoso, ¿cuál de los siguientes enunciados es INCORRECTO?",
    "options": [
      "Puede provocar alteraciones de los movimientos oculares.",
      "Puede disminuir la sensibilidad corneal y frontal.",
      "Puede comprometer los pares III, IV, VI y las divisiones V1 y V2 del trigémino.",
      "No guarda relación con nervios craneales y no produce signos neurológicos."
    ]
  },
  {
    "originalId": "diciembre-2022:57",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La marcha magnética asociada a deterioro cognitivo, incontinencia y ventriculomegalia orienta a hidrocefalia normotensiva. La mejoría tras evacuar LCR refuerza el diagnóstico. El traumatismo es una causa secundaria posible.",
    "o": {
      "A": "Una hemorragia subaracnoidea aguda suele debutar de manera brusca. No explica por sí sola este patrón crónico con respuesta al drenaje.",
      "C": "En Alzheimer suelen predominar inicialmente las alteraciones de memoria y no se espera esta respuesta de la marcha al drenaje.",
      "D": "Un hematoma subdural crónico puede aparecer después de un traumatismo, pero la imagen mostraría una colección extraaxial."
    },
    "src": "Manual MSD profesional · Normal Pressure Hydrocephalus, diagnóstico y respuesta al drenaje",
    "src_url": "https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus",
    "stem": "Meses después de un traumatismo craneal, un adulto presenta marcha magnética, deterioro cognitivo e incontinencia. Hay ventriculomegalia y mejoría de la marcha tras evacuar LCR. ¿Diagnóstico más probable?",
    "options": [
      "Hemorragia subaracnoidea",
      "Hidrocefalia normotensiva",
      "Demencia tipo Enfermedad de Alzheimer de inicio tardío",
      "Hematoma subdural crónico"
    ]
  },
  {
    "originalId": "diciembre-2022:58",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La TC de cráneo sin contraste es el estudio inicial urgente para detectar sangre subaracnoidea. La sensibilidad es mayor durante las primeras seis horas; ante una TC negativa se considera el tiempo transcurrido y la sospecha clínica.",
    "o": {
      "A": "La radiografía evalúa estructuras óseas y no permite excluir sangrado subaracnoideo.",
      "C": "La RM lumbar no evalúa el sangrado intracraneal agudo.",
      "D": "El Doppler carotídeo estudia los vasos del cuello y no detecta la sangre subaracnoidea."
    },
    "src": "NICE NG228 · Hemorragia subaracnoidea aneurismática, evaluación e imagen diagnóstica",
    "src_url": "https://www.nice.org.uk/guidance/NG228/chapter/recommendations",
    "stem": "Adulta estabilizada tras cefalea en trueno y deterioro de conciencia. ¿Qué imagen solicitar inicialmente ante sospecha de hemorragia subaracnoidea?",
    "options": [
      "Radiografía de cráneo",
      "TC de cráneo sin contraste",
      "RM lumbar",
      "Doppler carotídeo"
    ]
  },
  {
    "originalId": "diciembre-2022:59",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La afasia y la hemiparesia de una hora son déficits potencialmente discapacitantes. Se activa el código ACV, se evalúa NIHSS, elegibilidad y oclusión de gran vaso. Para trombólisis IV hay que reducir la TA por debajo de 185/110 mmHg antes de administrarla.",
    "o": {
      "B": "Llevar la TA rápidamente a valores normales puede perjudicar la perfusión cerebral y demorar la reperfusión.",
      "C": "La heparina inmediata por fibrilación auricular no reemplaza la reperfusión y aumenta el riesgo de sangrado.",
      "D": "La observación aislada pierde tiempo dentro de la ventana terapéutica."
    },
    "src": "AHA/ASA · Guía 2026 de manejo temprano del ACV isquémico, trombólisis IV y presión arterial",
    "src_url": "https://www.ahajournals.org/doi/10.1161/STR.0000000000000513",
    "stem": "Paciente de 68 años con fibrilación auricular, sin anticoagulación, afasia y hemiparesia derecha de inicio hace una hora. Glucemia normal, TA 200/120 mmHg y TC sin hemorragia. ¿Qué conducta inicial permite evaluar reperfusión de manera segura?",
    "options": [
      "Activar código ACV, cuantificar el déficit y evaluar reperfusión. Si es candidata a trombólisis IV, reducir antes la TA a menos de 185/110 mmHg.",
      "Normalizar la TA antes de activar el equipo de ACV.",
      "Administrar heparina terapéutica de inmediato por la fibrilación auricular.",
      "Esperar la evolución clínica y solicitar solo laboratorio."
    ]
  },
  {
    "originalId": "diciembre-2022:60",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La IgA antitransglutaminasa tisular (TG2) puede detectarse en suero por la asociación con enfermedad celíaca. El hallazgo confirmatorio típico es el depósito granular de IgA en piel perilesional por inmunofluorescencia directa.",
    "o": {
      "A": "Los anticuerpos frente a componentes de los hemidesmosomas, como BP180, orientan a penfigoide ampollar.",
      "C": "Los anti-ADN de doble cadena se asocian con lupus eritematoso sistémico.",
      "D": "Los anticuerpos antimitocondriales se asocian con colangitis biliar primaria."
    },
    "src": "EADV · Guía S2k de dermatitis herpetiforme, serología e inmunofluorescencia directa",
    "src_url": "https://onlinelibrary.wiley.com/doi/full/10.1111/jdv.17183"
  },
  {
    "originalId": "diciembre-2022:61",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una úlcera genital previa seguida de exantema no pruriginoso con compromiso palmoplantar orienta a sífilis secundaria. Se solicitan pruebas treponémicas y no treponémicas, se ofrece test de VIH y se evalúa tratamiento oportuno y atención de las parejas.",
    "o": {
      "B": "Una micosis superficial suele presentar descamación u otros signos locales y no explica esta secuencia clínica.",
      "C": "La biopsia puede ser útil si persisten dudas, pero los antecedentes y la distribución justifican evaluar sífilis de entrada.",
      "D": "Los antihistamínicos no tratan la infección ni permiten interrumpir su transmisión."
    },
    "src": "Ministerio de Salud de la Nación · Abordaje de la sífilis en personas adultas, diagnóstico serológico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/04/abordaje_de_la_sifilis_en_personas_adultas_2662024_0.pdf",
    "stem": "Paciente de 30 años con exantema no pruriginoso en tronco, palmas y plantas. Refiere una úlcera indolora en el glande que desapareció espontáneamente semanas atrás. ¿Cuál es la sospecha y el abordaje diagnóstico inicial?"
  },
  {
    "originalId": "diciembre-2022:62",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Eritroplasia de Queyrat es el nombre clínico histórico del carcinoma escamoso in situ del glande. Se presenta típicamente como una placa roja, bien delimitada y aterciopelada.",
    "o": {
      "A": "Bowen es la denominación clásica empleada para la lesión in situ sobre piel del cuerpo del pene.",
      "C": "El melanoma es una neoplasia melanocítica. La biopsia del caso identifica una lesión escamosa.",
      "D": "El condiloma acuminado suele ser una lesión exofítica por VPH y no equivale a carcinoma escamoso in situ."
    },
    "src": "National Cancer Institute · Penile Cancer Treatment (PDQ), carcinoma in situ",
    "src_url": "https://www.cancer.gov/types/penile/hp/penile-treatment-pdq",
    "stem": "La biopsia de una placa roja aterciopelada del glande muestra carcinoma escamoso in situ. ¿Cuál es la denominación clínica clásica para esta localización?"
  },
  {
    "originalId": "diciembre-2022:63",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Las pápulas perladas con depresión central son características del molusco contagioso. El rascado puede favorecer su extensión por autoinoculación y algunas lesiones se inflaman.",
    "o": {
      "B": "La varicela da brotes agudos de vesículas, pápulas y costras en diferentes estadios.",
      "C": "En el impétigo no ampollar se esperan erosiones y costras melicéricas.",
      "D": "La escabiosis suele dar prurito nocturno y surcos. La umbilicación de pápulas perladas orienta a otro diagnóstico."
    },
    "src": "CDC · Clinical Overview of Molluscum Contagiosum, presentación clínica",
    "src_url": "https://www.cdc.gov/molluscum-contagiosum/hcp/clinical-overview/",
    "stem": "Niña de cinco años con un mes de evolución de pápulas perladas con umbilicación central en cuello, tórax y cara. Algunas están eritematosas y pican. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "diciembre-2022:64",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El zóster suele comenzar con dolor, ardor o prurito localizado y luego aparecen vesículas agrupadas en un dermatoma, habitualmente de un solo lado y sin cruzar la línea media.",
    "o": {
      "B": "Las vesículas generalizadas en distintos estadios son típicas de varicela primaria.",
      "C": "Un exantema maculopapular difuso con descamación no reproduce la distribución segmentaria del zóster.",
      "D": "Las pápulas perladas umbilicadas sugieren molusco contagioso."
    },
    "src": "CDC · Clinical Features of Shingles, distribución del exantema",
    "src_url": "https://www.cdc.gov/shingles/hcp/clinical-signs/"
  },
  {
    "originalId": "diciembre-2022:65",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El drenaje controla el foco purulento. Ante celulitis extensa que requiere antibiótico, la clindamicina oral cubre el SAMR documentado como sensible y también los estreptococos. El D-test negativo descarta resistencia inducible en el aislamiento estudiado.",
    "o": {
      "A": "La cefalexina puede tratar infecciones por estafilococo sensible a meticilina, pero no es activa frente a este SAMR.",
      "B": "La penicilina común no ofrece cobertura eficaz contra este SAMR.",
      "D": "La amoxicilina sola tampoco es activa contra el aislamiento resistente a meticilina."
    },
    "src": "Consenso argentino · Guía de manejo de las infecciones de piel y partes blandas, infecciones purulentas",
    "src_url": "https://sad.org.ar/wp-content/uploads/2025/06/Guia-de-manejo-de-las-Infecciones-de-Piel-y-Partes-Blandas.pdf",
    "stem": "Adulto estable con forúnculo drenado y celulitis circundante extensa, apto para tratamiento oral. El cultivo informa Staphylococcus aureus resistente a meticilina (SAMR), sensible a clindamicina, con D-test negativo. ¿Cuál de las opciones cubre el aislamiento?"
  },
  {
    "originalId": "diciembre-2022:66",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Antes de un procedimiento endourológico que lesione la mucosa se indica urocultivo y, si hay bacteriuria, tratamiento dirigido perioperatorio para reducir el riesgo de sepsis.",
    "o": {
      "A": "La edad avanzada y la institucionalización solas no justifican buscar bacteriuria en una persona asintomática.",
      "B": "La diabetes por sí sola no es indicación de pesquisa ni tratamiento de bacteriuria asintomática.",
      "D": "La colonización es frecuente con sonda crónica. Sin síntomas ni procedimiento traumático previsto, buscarla de rutina lleva a tratamientos innecesarios."
    },
    "src": "IDSA · Asymptomatic Bacteriuria, secciones IV, VI y XIII",
    "src_url": "https://www.idsociety.org/practice-guideline/asymptomatic-bacteriuria/",
    "stem": "Entre estas personas adultas no embarazadas, sin síntomas urinarios, ¿en quién está indicado buscar bacteriuria asintomática?",
    "options": [
      "Persona de 80 años institucionalizada.",
      "Persona con diabetes tipo 2 en control.",
      "Paciente que va a ser sometido a resección transuretral de próstata.",
      "Paciente con sonda vesical crónica sin intervención urológica prevista."
    ]
  },
  {
    "originalId": "diciembre-2022:67",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Para esta formulación de nitrofurantoína, en una mujer con cistitis localizada y función renal adecuada, la pauta es 100 mg por vía oral cada 12 horas durante cinco días.",
    "o": {
      "B": "El esquema en dosis única corresponde a otros tratamientos, como fosfomicina trometamol, no a esta formulación.",
      "C": "La administración semanal no trata un episodio agudo de cistitis.",
      "D": "Una sola toma diaria durante un día no completa el tratamiento."
    },
    "src": "EAU · Pocket Guidelines on Urological Infections 2026, esquemas para cistitis",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Urological-Infections-2026_2026-04-16-075133_jpjp.pdf",
    "stem": "Mujer no embarazada con cistitis localizada, función renal conservada y sin fiebre. Se elige nitrofurantoína monohidrato/macrocristales de 100 mg. ¿Qué pauta corresponde?",
    "options": [
      "Cada 12 h por 5 días",
      "Una sola dosis",
      "Una dosis semanal",
      "Una vez al día por 24 h"
    ]
  },
  {
    "originalId": "diciembre-2022:68",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El paciente reúne los cuatro criterios de Centor. En un adulto sin signos virales claros, los CDC recomiendan confirmación microbiológica. Un test rápido positivo indica tratamiento y, si es negativo, no se requiere cultivo de respaldo de rutina.",
    "o": {
      "A": "El exudado, la fiebre y las adenopatías dolorosas sin tos justifican investigar estreptococo del grupo A.",
      "B": "El puntaje estima probabilidad y no confirma por sí solo la etiología.",
      "D": "Un test rápido positivo ya confirma la infección. Esperar además un cultivo retrasa innecesariamente el tratamiento."
    },
    "src": "CDC · Clinical Guidance for Group A Streptococcal Pharyngitis, pruebas y tratamiento",
    "src_url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html",
    "stem": "Adulto de 22 años con fiebre de 38,5 °C, exudado amigdalino, adenopatías cervicales anteriores dolorosas y ausencia de tos. Sin síntomas virales claros ni complicaciones. Hay test rápido de antígeno disponible. Según los CDC, ¿qué conducta corresponde?",
    "options": [
      "Descartar etiología estreptocócica solo por la edad.",
      "Indicar antibiótico sin realizar prueba por el puntaje de Centor.",
      "Realizar el test rápido y tratar si es positivo.",
      "Si el test rápido es positivo, esperar siempre un cultivo confirmatorio antes de tratar."
    ]
  },
  {
    "originalId": "diciembre-2022:69",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La radiografía cervical es un estudio por imágenes y no forma parte del examen físico. La evaluación clínica se elige según la duración, los desencadenantes y los signos acompañantes.",
    "o": {
      "A": "Romberg es una prueba clínica de equilibrio en bipedestación.",
      "B": "Dix-Hallpike es una maniobra posicional para investigar VPPB del canal posterior cuando el cuadro es compatible.",
      "C": "La evaluación de la marcha ayuda a reconocer inestabilidad y posibles signos centrales."
    },
    "src": "Diagnosis and treatment of vertigo and dizziness · Guía interdisciplinaria de práctica clínica, examen a pie de cama",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12672759/"
  },
  {
    "originalId": "diciembre-2022:70",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El sucralfato forma un complejo adherente sobre la superficie ulcerada y la protege del contenido gástrico. Esa acción local permite distinguirlo de los fármacos antisecretores.",
    "o": {
      "A": "La metoclopramida es antiemética y procinética, con antagonismo dopaminérgico.",
      "B": "La famotidina bloquea receptores H2 y reduce la secreción ácida.",
      "C": "El omeprazol inhibe la bomba de protones de la célula parietal."
    },
    "src": "Servizo Galego de Saúde · Sucralfato, ficha de producto, mecanismo de acción",
    "src_url": "https://www.sergas.gal/Asistencia-sanitaria/Documents/296/SUCRALFATO.pdf",
    "stem": "¿Cuál de estos fármacos protege una úlcera por formación de una barrera adherente sobre la lesión?",
    "options": [
      "Metoclopramida",
      "Famotidina",
      "Omeprazol",
      "Sucralfato"
    ]
  },
  {
    "originalId": "diciembre-2022:71",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En el primer episodio no fulminante se prefiere fidaxomicina cuando está disponible. La vancomicina oral, 125 mg cada seis horas durante diez días, es una alternativa aceptada.",
    "o": {
      "A": "El metronidazol no es de elección cuando se dispone de vancomicina oral.",
      "C": "La ciprofloxacina no trata esta infección y las fluoroquinolonas pueden favorecerla.",
      "D": "La amoxicilina tampoco constituye tratamiento específico y puede agravar la alteración de la microbiota."
    },
    "src": "IDSA/SHEA · Guía de infección por Clostridioides difficile, actualización 2021, episodio inicial",
    "src_url": "https://www.idsociety.org/practice-guideline/clostridioides-difficile-2021-focused-update/",
    "stem": "Adulto con primer episodio confirmado de infección por Clostridioides difficile, sin shock, íleo ni megacolon. No hay fidaxomicina, pero se dispone de vancomicina oral. ¿Qué tratamiento corresponde?",
    "options": [
      "Metronidazol como primera elección pese a disponer de vancomicina oral.",
      "Vancomicina oral 125 mg cada seis horas durante diez días.",
      "Ciprofloxacina oral.",
      "Amoxicilina oral."
    ]
  },
  {
    "originalId": "diciembre-2022:72",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Con CD4 de 75 células/mm³ está indicada la profilaxis primaria de neumonía por Pneumocystis jirovecii. La trimetoprima-sulfametoxazol es la opción preferida si se tolera.",
    "o": {
      "B": "La prevención de tuberculosis utiliza otros esquemas y requiere evaluar exposición, infección y enfermedad activa.",
      "C": "La prevención específica frente a neumococo incluye vacunación. El recuento de CD4 señalado no indica profilaxis primaria dirigida a neumococo con este esquema.",
      "D": "Puede usarse profilaxis antibiótica en personas seleccionadas con ITU recurrente, pero ese antecedente está ausente en este caso."
    },
    "src": "NIH · Pneumocystis Pneumonia, prevención del primer episodio en adultos con VIH",
    "src_url": "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/pneumocystis",
    "stem": "Adulto con VIH recién diagnosticado, CD4 de 75 células/mm³, sin síntomas respiratorios ni antecedentes de infecciones urinarias recurrentes. ¿Qué infección se busca prevenir específicamente por este grado de inmunosupresión al iniciar profilaxis primaria con trimetoprima-sulfametoxazol?"
  },
  {
    "originalId": "diciembre-2022:73",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Después de la infección mucocutánea, el virus herpes simple establece latencia en neuronas de ganglios sensitivos, como el trigeminal o los ganglios sacros, según el territorio afectado.",
    "o": {
      "B": "La médula ósea no es el reservorio neuronal característico del herpes simple.",
      "C": "El hígado puede afectarse en enfermedad diseminada, pero no es el sitio típico de latencia.",
      "D": "Los ganglios linfáticos participan en la respuesta inmunitaria. Son estructuras distintas de los ganglios sensitivos."
    },
    "src": "Medical Microbiology · Persistent Viral Infections, latencia de herpes simple",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK8538/",
    "stem": "Tras la primoinfección mucocutánea por el virus herpes simple, ¿dónde establece su latencia característica?"
  },
  {
    "originalId": "diciembre-2022:74",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El antígeno es el toxoide tetánico: toxina inactivada que conserva capacidad de inducir anticuerpos neutralizantes. Esto genera inmunidad activa contra los efectos de la toxina.",
    "o": {
      "B": "La vacuna no administra bacterias vivas atenuadas.",
      "C": "No se utiliza la bacteria entera inactivada como componente antitetánico.",
      "D": "La inmunoglobulina aporta anticuerpos ya formados y confiere protección pasiva transitoria."
    },
    "src": "Ministerio de Salud de la Nación · Recomendaciones Nacionales de Vacunación, vacunas con componente antitetánico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000451cnt-2013-06_recomendaciones-vacunacion-argentina-2012.pdf"
  },
  {
    "originalId": "diciembre-2022:75",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Cuando está indicado documentar respuesta, se cuantifica anti-HBs uno a dos meses después de la última dosis. Tras un esquema completo, un resultado de al menos 10 mUI/mL indica respuesta protectora.",
    "o": {
      "B": "El HBsAg es un marcador de infección actual, no de respuesta protectora a la vacuna.",
      "C": "El anti-HBc indica exposición al virus. La vacuna de antígeno de superficie no lo induce.",
      "D": "El HBeAg se relaciona con replicación viral y no evalúa inmunidad posvacunal."
    },
    "src": "Academia Nacional de Medicina de Buenos Aires · Vacunación contra hepatitis virales en la Argentina, serología posvacunación",
    "src_url": "https://anm.edu.ar/recurso/vacunacion-contra-hepatitis-virales-en-la-argentina/",
    "stem": "En una trabajadora de salud con exposición ocupacional a sangre, se necesita documentar la respuesta tras completar la vacunación contra hepatitis B. ¿Qué marcador se solicita?"
  },
  {
    "originalId": "diciembre-2022:76",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Si la médula conserva su capacidad de respuesta, la destrucción periférica de eritrocitos estimula la eritropoyesis y eleva el recuento de reticulocitos. Ese aumento caracteriza una anemia regenerativa.",
    "o": {
      "B": "La carencia de folato o vitamina B12 produce eritropoyesis ineficaz y una respuesta reticulocitaria inadecuada antes del tratamiento.",
      "C": "La infiltración leucémica puede desplazar la hematopoyesis normal y reducir la producción eritroide.",
      "D": "La falta de eritropoyetina disminuye el estímulo para producir eritrocitos."
    },
    "src": "Manual MSD profesional · Generalidades sobre la anemia hemolítica, respuesta reticulocitaria",
    "src_url": "https://www.msdmanuals.com/es/professional/hematolog%C3%ADa/anemias-causadas-por-hem%C3%B3lisis/generalidades-sobre-la-anemia-hemol%C3%ADtica"
  },
  {
    "originalId": "diciembre-2022:77",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La TA de 140/90 mmHg confirmada en dos controles antes de las 20 semanas se clasifica como hipertensión crónica, aunque la paciente desconociera el antecedente.",
    "o": {
      "A": "El valor alcanza el umbral diagnóstico y se repite al día siguiente.",
      "B": "La hipertensión gestacional se inicia a partir de las 20 semanas en una paciente previamente normotensa.",
      "D": "La presentación habitual de preeclampsia es desde las 20 semanas, con proteinuria o signos de disfunción orgánica. El caso no aporta esos hallazgos."
    },
    "src": "SAHA, SAC y FAC · Consenso Argentino de Hipertensión Arterial 2025, hipertensión en el embarazo",
    "src_url": "https://www.saha.org.ar/uploads/pdf/1760367723.pdf"
  },
  {
    "originalId": "diciembre-2022:78",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Los episodios súbitos de dolor con flexión de las piernas, palidez y somnolencia entre crisis a los diez meses sugieren invaginación intestinal. Los vómitos y las deposiciones inicialmente blandas pueden preceder al sangrado. Requiere evaluación urgente y ecografía.",
    "o": {
      "A": "La alergia a la proteína de leche puede producir síntomas digestivos, pero explica peor los accesos bruscos con palidez y letargo.",
      "C": "Los cólicos habituales comienzan en los primeros meses y no justifican este cuadro agudo a los diez meses.",
      "D": "La apendicitis suele causar dolor progresivo y más persistente. El patrón paroxístico favorece invaginación."
    },
    "src": "Royal Children’s Hospital Melbourne · Intussusception, presentación clínica",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/intussusception_guideline/"
  },
  {
    "originalId": "diciembre-2022:79",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En un adulto de 75 kg corresponde ceftriaxona 500 mg IM en dosis única para gonococo. Mientras no se descarte clamidia se agrega doxiciclina 100 mg por vía oral cada doce horas durante siete días.",
    "o": {
      "A": "Una única dosis de doxiciclina no completa el tratamiento recomendado para posible clamidia.",
      "B": "La ciprofloxacina empírica no ofrece cobertura confiable del gonococo sin sensibilidad documentada.",
      "C": "Agregar azitromicina a ciprofloxacina no resuelve la falta de cobertura gonocócica empírica confiable."
    },
    "src": "Guía argentina de recomendaciones de diagnóstico y tratamiento de las ITS · Infección gonocócica no complicada",
    "src_url": "https://sad.org.ar/wp-content/uploads/2025/06/Guia-de-recomendaciones-de-diagnostico-y-tratamiento-de-las-Infecciones-de-Transmision-Sexual.pdf",
    "stem": "Varón de 75 kg con uretritis purulenta y diplococos gramnegativos intracelulares en el exudado. Se tomaron muestras para gonococo y clamidia. No tiene alergias y aún no se descartó clamidia. ¿Qué tratamiento inicial corresponde?",
    "options": [
      "Ceftriaxona 500 mg IM más una sola dosis oral de doxiciclina.",
      "Ciprofloxacina 500 mg cada 12 horas por siete días.",
      "Ciprofloxacina por siete días más azitromicina 1 g en dosis única.",
      "Ceftriaxona 500 mg IM una vez más doxiciclina 100 mg VO cada 12 horas por siete días."
    ]
  },
  {
    "originalId": "diciembre-2022:80",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El IAM con elevación persistente del ST de cuatro horas requiere reperfusión inmediata. Con hemodinamia disponible en el plazo indicado, corresponde activar angioplastia primaria junto con el tratamiento antitrombótico apropiado.",
    "o": {
      "A": "El betabloqueante, la aspirina y la enoxaparina no sustituyen la apertura urgente de la arteria ocluida.",
      "B": "La antiagregación y la estatina forman parte del manejo. Los nitratos alivian síntomas, pero esta combinación sola no reperfunde la arteria.",
      "C": "Se considera fibrinólisis si no puede realizarse angioplastia primaria a tiempo y no hay contraindicaciones."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de emergencias cardiovasculares, mayo de 2026, algoritmo de SCACEST",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/05/Consenso-emergencias-cardiovasculares-8.pdf",
    "stem": "Varón de 65 años con cuatro horas de dolor precordial opresivo y elevación persistente del ST en DI, aVL y V1 a V6. Se confirma IAM con elevación del ST. El centro puede realizar angioplastia dentro de los 90 minutos del primer contacto médico. ¿Cuál es la estrategia de reperfusión preferida?"
  },
  {
    "originalId": "diciembre-2022:81",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El bupropión disminuye el umbral convulsivo y está contraindicado en personas con epilepsia. En una persona hipertensa también corresponde controlar la presión al evaluar el tratamiento.",
    "o": {
      "B": "La hiperglucemia en ayunas aislada no es una contraindicación absoluta para el bupropión.",
      "C": "La displasia mamaria no es una contraindicación específica para este medicamento.",
      "D": "La dislipemia requiere manejo cardiovascular, pero no contraindica por sí sola el bupropión."
    },
    "src": "Ministerio de Salud de la Nación · Guía nacional de tratamiento de la adicción al tabaco, versión breve 2024, bupropión",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2023/10/gpc-tabaco-breve-08-2024_2392024-2.pdf"
  },
  {
    "originalId": "diciembre-2022:82",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Ante la rotura del preservativo hace 12 horas, puede tomar levonorgestrel 1,5 mg en una dosis cuanto antes. La migraña, el tabaquismo y el propranolol no contraindican este método de emergencia sin estrógeno.",
    "o": {
      "B": "Un único comprimido de 0,75 mg aporta la mitad de la dosis total.",
      "C": "Las precauciones que se aplican a ciertos anticonceptivos con estrógeno no impiden usar levonorgestrel de emergencia.",
      "D": "No se requieren análisis de rutina antes de administrarlo. Esperar demoraría el acceso."
    },
    "src": "AMAdA · Consenso de anticoncepción de emergencia 2026, anticonceptivos orales de emergencia",
    "src_url": "https://amada.org.ar/images/AMAdA_Consenso_de_anticoncepcion_de_emergencia_2026.pdf"
  },
  {
    "originalId": "diciembre-2022:83",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Los CDC estiman que, de tres a seis años después de dejar de fumar, el exceso de riesgo de enfermedad coronaria cae aproximadamente a la mitad. La referencia es el exceso atribuible al tabaco, y cada desenlace cardiovascular tiene su propia evolución.",
    "o": {
      "A": "Durante los primeros meses ya hay beneficios respiratorios, pero ese no es el intervalo señalado para el desenlace preguntado.",
      "B": "El riesgo de infarto comienza a bajar con rapidez en los primeros años. Eso no equivale al plazo que la fuente asigna a la mitad del exceso coronario.",
      "D": "Aproximadamente a los quince años el riesgo coronario se acerca al de una persona que no fuma."
    },
    "src": "CDC · Benefits of Quitting Smoking, cronología del riesgo coronario",
    "src_url": "https://www.cdc.gov/tobacco/about/benefits-of-quitting.html",
    "stem": "Según la cronología de los CDC, ¿en qué intervalo después de dejar de fumar cae aproximadamente a la mitad el exceso de riesgo de enfermedad coronaria atribuible al tabaco?",
    "options": [
      "A los seis meses.",
      "Al cumplirse un año.",
      "Entre los tres y los seis años.",
      "Al cumplirse quince años."
    ]
  },
  {
    "originalId": "diciembre-2022:84",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "A los 70 años la paciente está dentro del grupo de tamizaje mamario y colorrectal. Desde los 65 años también corresponde pesquisa de osteoporosis en mujeres. Se verifica qué estudios están pendientes según los intervalos recomendados.",
    "o": {
      "A": "La pesquisa de aneurisma de aorta abdominal no se recomienda en una mujer que nunca fumó y no tiene antecedente familiar.",
      "B": "Con pesquisa cervical previa adecuada y sin factores de alto riesgo, después de los 65 años no se indica continuarla de rutina.",
      "C": "Mama y colon son correctos, pero la pesquisa aórtica no se justifica con este perfil."
    },
    "src": "AAFP · Adult Preventive Health Care Schedule, recomendaciones de la USPSTF para mujeres",
    "src_url": "https://www.aafp.org/assets/image/upload/v1780508286/USPSTFHealthCareSchedule2024.pdf",
    "stem": "Mujer asintomática de 70 años, de riesgo promedio, que nunca fumó, sin antecedente familiar de aneurisma aórtico ni fractura por fragilidad. Tiene tamizaje cervical previo adecuado y negativo, sin lesión de alto grado. Según la USPSTF, ¿qué conjunto de pesquisas corresponde considerar según edad e intervalos?",
    "options": [
      "Cáncer de mama y aneurisma de aorta abdominal.",
      "Cáncer de mama, cáncer colorrectal y cáncer de cuello uterino.",
      "Cáncer de mama, cáncer colorrectal y aneurisma de aorta abdominal.",
      "Cáncer de mama, cáncer colorrectal y osteoporosis."
    ]
  },
  {
    "originalId": "diciembre-2022:85",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Una mordedura transdérmica por un animal no disponible en un área con circulación de rabia canina constituye una exposición grave. En una persona sin vacunación antirrábica previa, corresponde iniciar vacuna e inmunoglobulina, con infiltración de la herida según el protocolo.",
    "o": {
      "A": "La vacuna sola omite la inmunoglobulina indicada para esta exposición grave en una persona no inmunizada.",
      "C": "La inmunoglobulina aporta protección pasiva transitoria y no sustituye el esquema activo de vacunación.",
      "D": "La observación del animal no es posible. Esperar su aparición demoraría la profilaxis indicada."
    },
    "src": "Ministerio de Salud de la Nación · Lineamientos de vacuna antirrábica, profilaxis posexposición según categoría",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000794cnt-2012-03-15_lineamientos-antirrabica.pdf",
    "stem": "Niño de siete años con mordedura profunda en la mano por un perro desconocido que no pudo localizarse, en un área con circulación confirmada de rabia canina. Nunca recibió vacuna antirrábica. Ya se lavó la herida y se evaluaron la profilaxis bacteriana y la antitetánica. ¿Qué profilaxis específica contra la rabia corresponde iniciar ahora?",
    "options": [
      "Únicamente vacuna antirrábica.",
      "Vacuna antirrábica más inmunoglobulina antirrábica.",
      "Solo inmunoglobulina antirrábica.",
      "Esperar diez días por si aparece el perro antes de iniciar profilaxis."
    ]
  },
  {
    "originalId": "diciembre-2022:86",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Con una colonoscopía completa y normal hace cinco años no corresponde repetir ahora el tamizaje de rutina. Entre los 76 y 85 años la decisión futura es individual y considera salud general, estudios previos y preferencias.",
    "o": {
      "B": "La edad por sí sola no imposibilita una colonoscopía ni indica un colon por enema.",
      "C": "La hipertensión y el tabaquismo no ubican al paciente en un programa de vigilancia por pólipos, enfermedad intestinal o predisposición hereditaria.",
      "D": "Agregar sangre oculta durante el intervalo de una colonoscopía normal de calidad no es la estrategia habitual seleccionada."
    },
    "src": "USPSTF · Screening for Colorectal Cancer, adultos de 76 a 85 años e intervalos",
    "src_url": "https://www.uspreventiveservicestaskforce.org/Home/GetFile/1/522/rec-statement-colorectal-cancer-final/pdf",
    "stem": "Varón asintomático de 79 años sin antecedente personal de pólipos, cáncer colorrectal ni enfermedad inflamatoria intestinal, y sin antecedente familiar relevante. Tuvo colonoscopía completa, con preparación adecuada y sin lesiones, hace cinco años. Según la USPSTF, ¿qué conducta corresponde hoy?",
    "options": [
      "No solicitar otro tamizaje ahora y conversar sobre futuros controles según salud, antecedentes de pesquisa y preferencias.",
      "Solicitar colon por enema porque a esta edad está contraindicada la colonoscopía.",
      "Iniciar vigilancia intensiva por ser hipertenso y fumador.",
      "Agregar sangre oculta en materia fecal cada dos años desde ahora."
    ]
  },
  {
    "originalId": "diciembre-2022:87",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La fiebre alta con tos, coriza y conjuntivitis, seguida de un exantema que comienza en la cara y desciende al tronco, hace sospechar sarampión. El compromiso respiratorio puede acompañar la infección.",
    "o": {
      "A": "La escarlatina suele acompañar una faringitis y produce exantema áspero al tacto.",
      "C": "En la varicela son típicas las vesículas en brotes y en distintos estadios.",
      "D": "La rubéola suele ser más leve y puede acompañarse de adenopatías retroauriculares. Una lesión cutánea retroauricular no equivale a una adenopatía."
    },
    "src": "Ministerio de Salud de la Nación · Sarampión, síntomas y prevención",
    "src_url": "https://www.argentina.gob.ar/salud/sarampion/sintomas"
  },
  {
    "originalId": "diciembre-2022:88",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Para una persona adulta, la ley reconoce el acceso a las intervenciones previstas mediante su consentimiento informado. El equipo debe brindarle información suficiente sobre el procedimiento, riesgos y alternativas para que pueda decidir.",
    "o": {
      "A": "Una evaluación psiquiátrica para acreditar la identidad no es una condición legal de acceso.",
      "B": "El artículo 11 no exige un diagnóstico de disforia para habilitar el derecho de una persona adulta.",
      "C": "No se requiere autorización judicial ni administrativa para la intervención de una persona adulta."
    },
    "src": "Ley nacional 26.743 · Identidad de género, artículo 11, texto actualizado",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/ley-26743-197860/actualizacion"
  },
  {
    "originalId": "diciembre-2022:89",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una lesión periférica accesible por vía percutánea, especialmente en contacto con la pleura, permite obtener tejido mediante una biopsia transtorácica guiada por imágenes. La elección también depende de la seguridad del trayecto y del material necesario.",
    "o": {
      "B": "Una lesión central vecina a grandes vasos exige valorar otras vías y no ofrece el trayecto corto del nódulo subpleural.",
      "C": "Una lesión central visible por vía endobronquial suele ser accesible por broncoscopía.",
      "D": "Un ganglio mediastínico accesible por ecografía endobronquial puede estudiarse por EBUS y aportar información de estadio."
    },
    "src": "NICE NG122 · Lung cancer: diagnosis and management, elección de biopsia",
    "src_url": "https://www.nice.org.uk/guidance/ng122/chapter/diagnosis-and-staging",
    "stem": "Debe obtenerse tejido de una lesión sospechosa de cáncer de pulmón. ¿Cuál de estas localizaciones favorece una biopsia percutánea transtorácica guiada por imágenes, si el trayecto es seguro?",
    "options": [
      "Nódulo pulmonar periférico en contacto con la pleura costal.",
      "Masa hiliar central adyacente a grandes vasos.",
      "Lesión endobronquial central visible por broncoscopía.",
      "Adenopatía mediastínica accesible por ecografía endobronquial."
    ]
  },
  {
    "originalId": "diciembre-2022:90",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En riesgo habitual se recomiendan 0,4 mg diarios, equivalentes a 400 microgramos, desde antes de la concepción y durante el primer trimestre. El comienzo preconcepcional importa porque el tubo neural cierra temprano.",
    "o": {
      "B": "Dos miligramos superan la dosis habitual de prevención primaria en esta situación.",
      "C": "Cinco miligramos se reservan para situaciones de mayor riesgo, como un embarazo previo afectado por un defecto del tubo neural.",
      "D": "Diez miligramos no son la dosis preventiva de rutina."
    },
    "src": "Ministerio de Salud de la Nación · GPC de atención prenatal de bajo riesgo, suplementación con ácido fólico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-07/GPC%20Atenci%C3%B3n%20Prenatal%20de%20Bajo%20Riesgo%202023.pdf",
    "stem": "Una persona planifica un embarazo y no presenta factores de alto riesgo para defectos del tubo neural. ¿Qué dosis diaria de ácido fólico se recomienda para prevención primaria?"
  },
  {
    "originalId": "diciembre-2022:91",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Para la vigilancia, ETI es una infección respiratoria aguda con fiebre de al menos 38 °C y tos, con inicio de síntomas dentro de los últimos diez días. La definición identifica un síndrome y no confirma por sí sola infección por virus influenza.",
    "o": {
      "A": "No se exige disnea ni taquipnea, que además pueden orientar a compromiso respiratorio más grave.",
      "B": "Las sibilancias no son un requisito de la definición de vigilancia.",
      "D": "La hemoptisis no define ETI y requiere evaluación específica."
    },
    "src": "Ministerio de Salud de la Nación · Guía de vigilancia de infecciones respiratorias agudas 2024, definición de ETI",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/guia_para_la_vigilancia_prevencion_y_control_ira-2024.pdf",
    "stem": "Según la definición argentina de vigilancia, ¿qué cuadro corresponde a enfermedad tipo influenza (ETI)?",
    "options": [
      "Fiebre, disnea y taquipnea obligatorias, aun sin tos.",
      "Fiebre y sibilancias obligatorias, aun sin tos.",
      "Infección respiratoria aguda con fiebre ≥38 °C y tos, iniciada en los últimos diez días.",
      "Fiebre y hemoptisis como requisitos indispensables."
    ]
  },
  {
    "originalId": "diciembre-2022:92",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La trama de estrías blancas persistentes en la mucosa yugal, que no se desprenden al raspado, es típica del liquen plano oral reticular. Puede ser asintomático.",
    "o": {
      "A": "La leucoplasia suele manifestarse como una placa blanca sin el patrón reticular fino característico.",
      "B": "La mordedura repetida produce una mucosa irregular o desflecada en la línea de oclusión.",
      "C": "Las placas del muguet seudomembranoso suelen desprenderse con el raspado."
    },
    "src": "DermNet · Oral lichen planus, variante reticular",
    "src_url": "https://dermnetnz.org/topics/oral-lichen-planus"
  },
  {
    "originalId": "diciembre-2022:93",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La ecocardiografía que demuestra regurgitación valvular significativa de aparición nueva, comparada con imágenes previas, constituye un criterio mayor. El mero cambio de intensidad de una insuficiencia preexistente no alcanza este criterio.",
    "o": {
      "B": "La temperatura documentada mayor de 38 °C es un criterio menor.",
      "C": "La glomerulonefritis por inmunocomplejos corresponde a un fenómeno inmunológico, criterio menor.",
      "D": "Una cardiopatía predisponente reconocida se contabiliza como criterio menor."
    },
    "src": "Duke–ISCVID 2023 · Criterios clínicos de endocarditis infecciosa, tabla 2",
    "src_url": "https://thevalveclub.com.br/wp-content/uploads/2024/03/Post513_ciad271.pdf",
    "stem": "Ante sospecha de endocarditis infecciosa, ¿cuál de estos hallazgos es un criterio mayor según Duke–ISCVID 2023?",
    "options": [
      "Regurgitación valvular significativa nueva documentada por ecocardiografía respecto de un estudio previo.",
      "Fiebre documentada mayor de 38 °C.",
      "Glomerulonefritis por inmunocomplejos.",
      "Cardiopatía predisponente."
    ]
  },
  {
    "originalId": "diciembre-2022:94",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La OMS recomienda entre 14 y 17 horas totales de sueño por día para los primeros tres meses, incluidas las siestas. El intervalo orienta el cuidado y se interpreta junto con la alimentación y la facilidad para despertar al bebé.",
    "o": {
      "A": "Diez a doce horas está por debajo del intervalo recomendado para un recién nacido.",
      "B": "Doce a trece horas tampoco alcanza el límite inferior de la recomendación.",
      "C": "Ocho a diez horas corresponde a una duración mucho menor que la esperada a esta edad."
    },
    "src": "OMS · Sueño en recién nacidos y menores de cinco años, grupo de 0 a 3 meses",
    "src_url": "https://www.who.int/tools/your-life-your-health/life-phase/newborns-and-children-under-5-years/making-sure-newborns-and-children-under-5-years-sleep-safely",
    "stem": "Juan tiene cinco días, se despierta para alimentarse y su examen es normal. Según la OMS, ¿qué duración total de sueño se recomienda en 24 horas, incluidas las siestas?",
    "options": [
      "10 a 12 horas.",
      "12 a 13 horas.",
      "8 a 10 horas.",
      "14 a 17 horas."
    ]
  },
  {
    "originalId": "diciembre-2022:95",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El linfoma era preexistente y se agravó por los efectos del embarazo. Ese vínculo permite clasificar el fallecimiento como muerte materna indirecta.",
    "o": {
      "B": "La reducibilidad se refiere a posibilidades de prevención y no clasifica la causa como directa o indirecta.",
      "C": "La muerte directa deriva de complicaciones obstétricas, intervenciones u omisiones relacionadas con su manejo.",
      "D": "El momento del fallecimiento no sustituye la clasificación etiológica solicitada."
    },
    "src": "OMS · Guía de referencia de la CIE-11, muertes obstétricas directas e indirectas",
    "src_url": "https://icdcdn.who.int/icd11referenceguide/en-2025-01/refguide.pdf"
  },
  {
    "originalId": "diciembre-2022:96",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El protocolo nacional recomienda realizar idealmente la PTOG con 75 g entre las semanas 24 y 28. Se determina la glucemia en ayunas y a las dos horas de la carga.",
    "o": {
      "B": "Entre las semanas 20 y 24 no se encuentra la ventana habitual completa para el rastreo programado.",
      "C": "La prueba con 100 g pertenece a otra estrategia diagnóstica y no es la carga del protocolo nacional.",
      "D": "Puede estudiarse más tarde a quien inicia tardíamente sus controles, pero la semana 30 a 32 no es el intervalo ideal de rutina."
    },
    "src": "Ministerio de Salud de la Nación · Protocolo de diagnóstico de diabetes gestacional 2023",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-08/Protocolo_de_Diabetes_Gestacional_2023.pdf"
  },
  {
    "originalId": "diciembre-2022:97",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En una internación regida por esta ley, el equipo de salud decide el alta, la externación y los permisos de salida. Si corresponde comunicar la decisión al juez, esa notificación no equivale a solicitar autorización previa.",
    "o": {
      "A": "La decisión no queda exclusivamente en manos del psiquiatra ni exige autorización judicial previa.",
      "B": "El equipo está facultado para decidir sin esperar el permiso del juez.",
      "D": "La ley atribuye la decisión asistencial al equipo de salud. El caso excluye las internaciones en el marco del artículo 34 del Código Penal."
    },
    "src": "Ley nacional 26.657 · Salud mental, artículo 23",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/s2d1.libro_.ley_26.657_salud_mentalweb.pdf",
    "stem": "En una internación de salud mental que no fue dispuesta en el marco del artículo 34 del Código Penal, ¿quién decide el alta, la externación o los permisos de salida según el artículo 23 de la Ley 26.657?",
    "options": [
      "Únicamente el psiquiatra, con autorización del juez.",
      "El equipo de salud, previa autorización judicial.",
      "El equipo de salud, sin autorización judicial previa.",
      "El juez, a propuesta de la familia."
    ]
  },
  {
    "originalId": "diciembre-2022:99",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La paciente capaz expresó que no autoriza divulgar información. El equipo debe mantener la confidencialidad y puede explicarle al esposo que necesita autorización de ella para compartir datos clínicos.",
    "o": {
      "B": "El vínculo conyugal por sí solo no habilita el acceso a la historia clínica contra la voluntad expresa de una paciente capaz."
    },
    "src": "Ley nacional 26.529 · Derechos del paciente, artículos 2 y 4, texto actualizado",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/160432/actualizacion"
  },
  {
    "originalId": "diciembre-2022:100",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La tracción axial seguida de rechazo a usar el brazo, sin tumefacción ni dolor óseo focal, orienta a subluxación de la cabeza radial. Corresponde reducción cerrada, por hiperpronación o supinación-flexión, y reevaluar el uso espontáneo del brazo.",
    "o": {
      "B": "La férula sola no corrige la subluxación. Tras una reducción exitosa con función recuperada no suele ser necesaria.",
      "C": "Esperar sin intentar reducción prolonga el dolor y la limitación funcional.",
      "D": "La derivación se reserva para reducción fallida, presentación atípica o sospecha de otra lesión."
    },
    "src": "Royal Children’s Hospital · Pulled elbow, evaluación y reducción",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Pulled_elbow/",
    "stem": "Niña de dos años que dejó de usar el brazo después de un tirón de la mano. Mantiene el antebrazo en pronación y el codo levemente flexionado. No hay deformidad, edema ni dolor óseo focal. ¿Cuál es la conducta inicial más apropiada?",
    "options": [
      "Realizar reducción cerrada mediante hiperpronación o supinación-flexión y reevaluar la función.",
      "Colocar una férula posterior sin intentar reducción.",
      "Indicar únicamente observación domiciliaria.",
      "Derivar de rutina a cirugía antes de intentar una reducción."
    ]
  },
  {
    "originalId": "febrero-2023:1",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El bupropión puede provocar insomnio. Cuando se indican dos tomas, programar la segunda por la tarde, con la separación prescripta y lejos de la hora de acostarse, ayuda a reducirlo.",
    "o": {
      "A": "Los calambres no explican la recomendación específica sobre el horario de la segunda dosis.",
      "C": "La cefalea puede presentarse, pero la medida sobre el horario apunta a evitar alteraciones del sueño.",
      "D": "La diarrea no es el efecto que se busca prevenir al evitar una toma nocturna."
    },
    "src": "Ministerio de Salud de la Nación · Guía de tratamiento de la adicción al tabaco, bupropión de liberación prolongada",
    "src_url": "https://www.asat.org.ar/images/comunidad/publicaciones/guia_nacional.pdf",
    "stem": "Una persona inicia bupropión de liberación prolongada para dejar de fumar. ¿Qué efecto adverso frecuente se intenta reducir al evitar la segunda toma cerca de la hora de acostarse?"
  },
  {
    "originalId": "febrero-2023:2",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El etambutol puede causar neuropatía óptica con disminución de la agudeza visual y de la discriminación de colores, clásicamente rojo y verde. Un cambio visual nuevo durante el tratamiento requiere evaluación urgente y revisión del fármaco.",
    "o": {
      "A": "La hipoacusia irreversible orienta más a ototoxicidad por aminoglucósidos.",
      "C": "La hepatotoxicidad se asocia más con isoniazida, rifampicina o pirazinamida. La clave para etambutol es la toxicidad visual.",
      "D": "La necrosis tubular es más característica de fármacos nefrotóxicos como los aminoglucósidos. La función renal sí influye en la eliminación del etambutol."
    },
    "src": "Ministerio de Salud de la Nación · Pautas técnicas de tuberculosis en la Argentina, reacciones adversas al etambutol",
    "src_url": "https://panel.aam.org.ar/img_up/24042026.0.pdf",
    "stem": "En una persona que recibe etambutol por tuberculosis, ¿qué toxicidad característica justifica vigilar la agudeza visual y la discriminación de colores?"
  },
  {
    "originalId": "febrero-2023:3",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La rifampicina puede teñir de naranja rojizo la orina, el sudor y las lágrimas. Es un efecto esperado que conviene anticipar, incluso por la posibilidad de que manche las lentes de contacto blandas.",
    "o": {
      "A": "La hepatotoxicidad puede ocurrir y requiere evaluación. No explica por sí sola la coloración anaranjada habitual de varios fluidos.",
      "B": "La lesión renal aguda es una complicación infrecuente y no un cambio benigno esperado.",
      "D": "La alteración de la visión de colores orienta a toxicidad óptica por etambutol."
    },
    "src": "CDC · Questions and Answers About Tuberculosis, efectos de las rifamicinas",
    "src_url": "https://cdc.gov/tb/media/Question_Answers_About_TB_English.pdf",
    "stem": "Una persona comienza un esquema antituberculoso con rifampicina. ¿Qué cambio benigno y característico de este fármaco conviene anticipar durante la consejería?"
  },
  {
    "originalId": "febrero-2023:4",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La elevación del ST en V1 a V4 corresponde al territorio anteroseptal en la nomenclatura electrocardiográfica clásica. La ausencia de congestión y de hipoperfusión corresponde a Killip I.",
    "o": {
      "B": "El infarto anterior extenso suele alcanzar más derivaciones precordiales y laterales. Killip II requiere signos de insuficiencia cardíaca.",
      "C": "La cara lateral alta corresponde a DI y aVL. Killip III supone edema agudo de pulmón.",
      "D": "La cara inferior corresponde a DII, DIII y aVF. Killip IV exige shock cardiogénico."
    },
    "src": "Guía para diagnóstico y tratamiento de las personas con síndrome coronario agudo · localización electrocardiográfica y clasificación clínica",
    "src_url": "https://www.binasss.sa.cr/protocolos/sindromecoronario.pdf",
    "stem": "Paciente con IAM con elevación del ST en V1 a V4 y descenso recíproco inferior. Está normotensa y bien perfundida, sin rales, tercer ruido ni ingurgitación yugular. ¿Qué localización electrocardiográfica clásica y clase de Killip corresponden?"
  },
  {
    "originalId": "febrero-2023:5",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Las placas eritematosas crónicas, bien delimitadas, con escamas plateadas y distribución simétrica sobre los codos son características de psoriasis vulgar. La mejoría estival es compatible, aunque no es diagnóstica.",
    "o": {
      "B": "En la sarna costrosa predominan las costras hiperqueratósicas por infestación, a menudo con compromiso de manos y uñas. La morfología de las placas extensoras favorece psoriasis.",
      "C": "El liquen simple crónico produce engrosamiento con acentuación de los pliegues por rascado persistente.",
      "D": "La pitiriasis rosada suele comenzar con una placa heraldo y luego afecta el tronco durante semanas."
    },
    "src": "DermNet · Guidelines for the management of psoriasis, psoriasis crónica en placas",
    "src_url": "https://dermnetnz.org/topics/guidelines-for-the-treatment-of-psoriasis"
  },
  {
    "originalId": "febrero-2023:6",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La fiebre con dolor retroocular, mialgias, exantema, leucopenia y trombocitopenia orienta a dengue. El dolor abdominal intenso es un signo de alarma y requiere evaluación urgente.",
    "o": {
      "B": "Stevens-Johnson suele presentar lesiones cutáneas dolorosas, erosiones mucosas y desprendimiento epidérmico.",
      "C": "La infección meningocócica también puede producir fiebre y petequias y debe considerarse con urgencia. La combinación de síntomas y citopenias favorece dengue en esta viñeta.",
      "D": "La endocarditis puede producir fiebre y fenómenos cutáneos, pero faltan datos que orienten a un foco endovascular."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento del dengue",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vc_1012025-652025.pdf"
  },
  {
    "originalId": "febrero-2023:7",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El colesterol total, el HDL y los triglicéridos, junto con el LDL calculado o medido según corresponda, caracterizan la dislipidemia. Para estimar el riesgo cardiovascular global también se necesitan datos clínicos.",
    "o": {
      "A": "El hemograma informa sobre células sanguíneas y no cuantifica lipoproteínas.",
      "B": "La glucemia aporta información sobre riesgo metabólico, pero no caracteriza la dislipidemia.",
      "C": "La orina completa puede orientar a enfermedad renal y no mide el perfil lipídico."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de prevención cardiovascular, evaluación de lípidos",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-F-19.pdf",
    "stem": "Adulto de 30 años sin evaluación lipídica previa. ¿Qué estudio caracteriza mejor su perfil de riesgo por dislipidemia?",
    "options": [
      "Hemograma",
      "Glucemia aislada",
      "Orina completa",
      "Perfil lipídico con colesterol total, HDL, triglicéridos y LDL"
    ]
  },
  {
    "originalId": "febrero-2023:8",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En un recién nacido de término sano suele aparecer después de las primeras 24 horas, predomina la bilirrubina no conjugada y el cuadro es transitorio. La valoración depende de la edad en horas, la bilirrubina y los factores de riesgo.",
    "o": {
      "A": "La ictericia en las primeras 24 horas exige evaluación. El predominio directo también es anormal.",
      "B": "La hiperbilirrubinemia conjugada o el compromiso del estado general requieren investigar enfermedad.",
      "C": "Corresponde sostener y evaluar la lactancia. No se indica suspenderla de rutina."
    },
    "src": "Manual MSD profesional · Hiperbilirrubinemia neonatal, ictericia fisiológica",
    "src_url": "https://www.msdmanuals.com/es/professional/pediatr%C3%ADa/trastornos-metab%C3%B3licos-electrol%C3%ADticos-y-t%C3%B3xicos-en-reci%C3%A9n-nacidos/hiperbilirrubinemia-neonatal"
  },
  {
    "originalId": "febrero-2023:9",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La otitis media aguda acompañada de conjuntivitis purulenta orienta especialmente a Haemophilus influenzae no tipificable. La secreción ocular cambia la probabilidad etiológica respecto de una otitis aislada.",
    "o": {
      "B": "El neumococo es frecuente en otitis media, pero la asociación con conjuntivitis purulenta favorece H. influenzae.",
      "C": "El rinovirus puede preceder a una otitis como causa de infección respiratoria alta, pero no es el agente típico del síndrome.",
      "D": "El coronavirus puede producir un catarro, pero explica peor la combinación de ambas infecciones purulentas."
    },
    "src": "Canadian Paediatric Society · Management of acute otitis media, síndrome otitis-conjuntivitis",
    "src_url": "https://cps.ca/en/documents/position/acute-otitis-media"
  },
  {
    "originalId": "febrero-2023:10",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Para evitar reinfestaciones se trata simultáneamente a los convivientes y contactos estrechos. Se lava y seca con calor la ropa, toallas y ropa de cama usadas en los tres días previos. Lo que no pueda lavarse se guarda en una bolsa cerrada durante varios días a una semana.",
    "o": {
      "A": "Cambiar el tipo de fibra no elimina los ácaros ni aborda el contagio entre contactos.",
      "B": "Evitar el baño no previene la reinfestación. Es importante respetar las indicaciones de aplicación del escabicida.",
      "D": "La escabiosis humana se transmite principalmente entre personas. Tratar al perro no sustituye el manejo de los contactos."
    },
    "src": "CDC · Preventing Scabies, tratamiento de convivientes y manejo de ropa",
    "src_url": "https://www.cdc.gov/scabies/prevention/index.html",
    "stem": "Un paciente con escabiosis clásica inicia tratamiento. ¿Qué indicación al hogar reduce el riesgo de reinfestación?",
    "options": [
      "Usar únicamente ropa de algodón.",
      "Evitar los baños durante una semana.",
      "Tratar al mismo tiempo a convivientes y contactos estrechos y descontaminar los textiles de uso reciente.",
      "Tratar solo al perro de la casa."
    ]
  },
  {
    "originalId": "febrero-2023:11",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La actitud describe cómo se disponen las partes del feto entre sí. La flexión de la cabeza sobre el tórax es un ejemplo.",
    "o": {
      "A": "La posición se refiere a la orientación del punto de referencia fetal respecto de la pelvis materna.",
      "C": "La presentación identifica qué parte fetal se encuentra sobre el estrecho superior.",
      "D": "La situación relaciona el eje longitudinal fetal con el eje longitudinal materno."
    },
    "src": "Oxorn-Foote Human Labor & Birth · Fetopelvic Relationships, actitud fetal",
    "src_url": "https://obgyn.mhmedical.com/content.aspx?bookid=1247&sectionid=75161617"
  },
  {
    "originalId": "febrero-2023:12",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La detección de antígeno específico o la identificación del parásito en materia fecal confirma giardiasis. Como la eliminación puede ser intermitente, se recomienda recolectar tres muestras en días distintos.",
    "o": {
      "A": "El cloruro en sudor se utiliza para evaluar fibrosis quística, otra causa de malabsorción.",
      "B": "El hemocultivo no es el método para identificar este parásito intestinal.",
      "D": "Los leucocitos fecales no identifican al agente causal."
    },
    "src": "CDC · Pruebas y diagnóstico clínicos de la infección por Giardia",
    "src_url": "https://www.cdc.gov/giardia/es/hcp/diagnosis-testing/index.html",
    "stem": "Niño de dos años con diarrea prolongada, meteorismo y heces grasas tras beber agua de arroyo. ¿Qué estudio permite confirmar giardiasis?",
    "options": [
      "Cloruro en sudor",
      "Hemocultivo",
      "Antígeno de Giardia o demostración del parásito en heces",
      "Leucocitos fecales"
    ]
  },
  {
    "originalId": "febrero-2023:13",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La carga viral plasmática cuantifica el ARN del VIH. Su descenso y posterior supresión permiten evaluar directamente la respuesta virológica al tratamiento.",
    "o": {
      "A": "El antígeno p24 se utiliza en pruebas diagnósticas combinadas y no es el marcador habitual para medir respuesta al tratamiento.",
      "C": "La presencia de anticuerpos en un inmunoblot no cuantifica replicación viral.",
      "D": "Una serología por ELISA puede permanecer reactiva pese a una carga viral suprimida."
    },
    "src": "NIH · Plasma HIV-1 RNA and CD4 Count Monitoring, seguimiento del tratamiento antirretroviral",
    "src_url": "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-arv/plasma-hiv-1-rna-cd4-monitoring"
  },
  {
    "originalId": "febrero-2023:14",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El aumento en pocos días de la disnea y de la tos con cambios en el esputo encaja en la definición clínica de exacerbación. La purulencia aumenta la sospecha de un desencadenante bacteriano. Puede no haber fiebre.",
    "o": {
      "A": "La fiebre y la astenia sin deterioro respiratorio no definen una exacerbación.",
      "B": "La disnea paroxística nocturna con ortopnea y edema sugiere insuficiencia cardíaca.",
      "C": "El dolor pleurítico súbito con hemoptisis obliga a descartar otras causas, como embolia pulmonar."
    },
    "src": "GOLD 2027 · Informe publicado en noviembre de 2026, capítulo sobre exacerbaciones",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.1-20Nov2026_WMV.pdf",
    "stem": "Una persona con EPOC describe un cambio respecto de su estado habitual. ¿Qué patrón es más compatible con exacerbación aguda con posible desencadenante infeccioso?",
    "options": [
      "Fiebre y astenia aisladas, con respiración y esputo sin cambios.",
      "Ortopnea y disnea paroxística nocturna con edema en las piernas.",
      "Dolor pleurítico brusco y hemoptisis aislada.",
      "Aumento de disnea, tos y purulencia del esputo en los últimos tres días."
    ]
  },
  {
    "originalId": "febrero-2023:15",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Las pápulas pequeñas, perladas y con depresión central en la cara y el cuello de un niño son típicas de molusco contagioso.",
    "o": {
      "A": "Las verrugas vulgares suelen tener una superficie áspera e hiperqueratósica.",
      "C": "Las verrugas planas pueden aparecer en la cara, pero tienen una superficie aplanada sin el ombligo central característico.",
      "D": "Los condilomas suelen ser papilomatosos y de localización anogenital."
    },
    "src": "CDC · Clinical Overview of Molluscum Contagiosum, manifestaciones clínicas",
    "src_url": "https://www.cdc.gov/molluscum-contagiosum/hcp/clinical-overview/index.html"
  },
  {
    "originalId": "febrero-2023:16",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Apertura ocular a la presión E2, sonidos incomprensibles V2 y localización del estímulo M5 suman Glasgow 9. Tras estabilizar al paciente, el Glasgow inicial de 12 o menos indica TC de cráneo dentro de una hora de reconocer el criterio.",
    "o": {
      "A": "Un Glasgow de 15 exige apertura ocular espontánea, orientación verbal y obediencia a órdenes. El alta sería inapropiada.",
      "C": "La suma no es 4 y una radiografía no descarta una lesión intracraneal traumática.",
      "D": "La suma no es 12. Aun con Glasgow 12 inicial estaría indicada la TC urgente."
    },
    "src": "NICE NG232 · Head injury, recomendación 1.5.8, TC en personas de 16 años o más",
    "src_url": "https://www.nice.org.uk/guidance/ng232/chapter/recommendations",
    "stem": "Tras un traumatismo craneal, un adulto abre los ojos a la presión, emite sonidos incomprensibles y localiza el estímulo. ¿Cuál es su Glasgow y qué imagen corresponde tras estabilizarlo?",
    "options": [
      "15 y alta",
      "9 y TC de cráneo urgente",
      "4 y radiografía de cráneo",
      "12 y control ambulatorio"
    ]
  },
  {
    "originalId": "febrero-2023:17",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El inicio súbito de dolor unilateral intenso en un adolescente con testículo aumentado y doloroso exige sospechar torsión del cordón espermático y activar la evaluación quirúrgica urgente. El signo de Prehn aislado no permite confirmar ni excluir torsión.",
    "o": {
      "A": "La torsión de un apéndice testicular suele generar dolor focal en el polo superior y a veces un punto azulado.",
      "B": "Un varicocele suele palparse como venas dilatadas del cordón. Su trombosis es una explicación menos probable.",
      "C": "La orquiepididimitis puede acompañarse de síntomas urinarios, fiebre o dolor epididimario. No se debe demorar la exclusión de torsión."
    },
    "src": "EAU · Paediatric Urology, Acute Scrotum, diagnóstico y conducta",
    "src_url": "https://uroweb.org/guidelines/paediatric-urology/chapter/acute-scrotum"
  },
  {
    "originalId": "febrero-2023:18",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El antecedente de infarto junto con diabetes coloca al paciente en prevención secundaria de muy alto riesgo en este consenso. Se busca LDL menor de 55 mg/dL y una reducción de al menos 50 % respecto del basal.",
    "o": {
      "B": "Una meta de 100 mg/dL es insuficiente para este perfil de muy alto riesgo.",
      "C": "Aceptar hasta 130 mg/dL deja un LDL muy superior al objetivo.",
      "D": "Un descenso de solo 10 % no satisface el componente relativo ni garantiza alcanzar la meta absoluta."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de prevención cardiovascular, tabla de metas lipídicas en prevención secundaria",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/Consenso-de-prevencion-cardiovascular.-version-resumida-1-1.pdf",
    "stem": "Varón de 58 años con infarto previo y diabetes tipo 2, tratado con estatina de alta intensidad. Según el Consenso de Prevención Cardiovascular de la Sociedad Argentina de Cardiología, ¿qué meta de LDL corresponde a este perfil de muy alto riesgo?",
    "options": [
      "Menos de 55 mg/dL y una reducción de al menos 50 % respecto del basal.",
      "Menos de 100 mg/dL sin considerar la reducción respecto del basal.",
      "Hasta 130 mg/dL.",
      "Una reducción del 10 % sin meta absoluta."
    ]
  },
  {
    "originalId": "febrero-2023:19",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "A los ocho meses la ansiedad por separación puede ser esperable. Durante la vigilia, un objeto familiar seguro, un cuidador conocido y despedidas breves y previsibles ayudan al bebé a tolerar la ausencia.",
    "o": {
      "A": "Retirar progresivamente todo contacto no favorece una transición segura.",
      "B": "La ansiedad esperable a esta edad no es indicación de estimulación intensiva ni de disminuir el apego.",
      "D": "El consuelo sensible del cuidador ayuda a regular la angustia. No corresponde negarlo de manera sistemática."
    },
    "src": "NHS · Separation anxiety, cómo acompañar las separaciones",
    "src_url": "https://www.nhs.uk/baby/babys-development/behaviour/separation-anxiety/"
  },
  {
    "originalId": "febrero-2023:20",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La construcción y reparación naval implicaron exposición ocupacional a materiales aislantes con asbesto. Tras una latencia prolongada pueden aparecer placas o engrosamiento pleural difuso. El antecedente orienta la evaluación, sin establecer por sí solo malignidad.",
    "o": {
      "B": "El tabaco se asocia con EPOC y cáncer de pulmón, pero no explica específicamente este patrón pleural ocupacional.",
      "C": "Una pleuritis tuberculosa puede dejar secuelas pleurales, aunque el caso no aporta ese antecedente y sí una exposición laboral característica.",
      "D": "El humo de leña se asocia principalmente a enfermedad de la vía aérea, no a la afección pleural típica del asbesto."
    },
    "src": "ATSDR · Toxicological Profile for Asbestos, exposición ocupacional y efectos pleurales",
    "src_url": "https://www.atsdr.cdc.gov/toxprofiles/tp61.pdf"
  },
  {
    "originalId": "febrero-2023:21",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El VII par inerva la musculatura de la expresión facial. Su compromiso puede producir escape de líquidos por la comisura y alteración del gusto en los dos tercios anteriores de la lengua por afectación de la cuerda del tímpano.",
    "o": {
      "A": "El IV par inerva el oblicuo superior. Su lesión causa diplopía, no debilidad de la comisura.",
      "B": "El V par participa en la sensibilidad facial y la masticación. No inerva los músculos de la expresión facial.",
      "C": "El VI par inerva el recto lateral y su lesión limita la abducción ocular."
    },
    "src": "Manual MSD profesional · Facial Nerve Palsy, signos y localización",
    "src_url": "https://www.msdmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/facial-nerve-palsy?ruleredirectid=742"
  },
  {
    "originalId": "febrero-2023:22",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "A los dos años, si el niño todavía no sella una boquilla, se prefiere el inhalador presurizado con aerocámara valvulada y máscara facial ajustada. El cuidador administra un disparo por vez y permite varias respiraciones corrientes.",
    "o": {
      "A": "Un dispositivo de polvo seco no se conecta a una aerocámara.",
      "C": "La boquilla requiere un sello labial que este niño todavía no logra.",
      "D": "El polvo seco requiere un flujo inspiratorio que no puede asegurarse a esta edad."
    },
    "src": "GINA 2026 · Niños de cinco años o menos, elección del dispositivo y técnica inhalatoria",
    "src_url": "https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf",
    "stem": "Niño de dos años con indicación de budesonida en aerosol presurizado para tratamiento preventivo. No logra sellar los labios alrededor de una boquilla. ¿Qué dispositivo permite administrar la dosis durante la respiración corriente?",
    "options": [
      "Inhalador de polvo seco conectado a aerocámara.",
      "Inhalador de dosis medida con aerocámara valvulada y máscara facial ajustada.",
      "Inhalador de dosis medida con espaciador y boquilla sin máscara.",
      "Inhalador de polvo seco solo."
    ]
  },
  {
    "originalId": "febrero-2023:23",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Tras descartar urgencias orgánicas, se explica lo ocurrido, se contiene a la paciente y se acuerda seguimiento en atención primaria. Una primera crisis aislada no basta para diagnosticar trastorno de pánico.",
    "o": {
      "A": "Indicar alprazolam a demanda al alta expone a sedación y dependencia sin resolver el seguimiento.",
      "B": "La fluoxetina no aborta la crisis y no hay indicación automática de tratamiento preventivo tras un solo episodio.",
      "C": "La terapia cognitivo-conductual puede ser útil si se confirma un trastorno de pánico. Indicarla como única medida omite la intervención inmediata y la reevaluación."
    },
    "src": "NICE CG113 · Ataque de pánico en guardia, recomendación 1.3.6",
    "src_url": "https://www.nice.org.uk/guidance/cg113/resources/generalised-anxietydisorder-and-panic-disorder-in-adults-management-pdf-35109387756997",
    "stem": "Mujer de 26 años con primer episodio de miedo intenso, palpitaciones, hiperventilación y dolor torácico, con pico en diez minutos. La evaluación clínica dirigida descarta causas urgentes y consumo de sustancias. Los síntomas ceden, está estable y sin riesgo para sí misma. ¿Cuál es la conducta inicial más adecuada?",
    "options": [
      "Dar el alta con alprazolam a demanda como única indicación.",
      "Iniciar fluoxetina de forma sistemática.",
      "Indicar únicamente terapia cognitivo-conductual intensiva.",
      "Brindar contención e información, acordar control en atención primaria y explicar cuándo volver a la guardia."
    ]
  },
  {
    "originalId": "febrero-2023:24",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La resección endoscópica en una pieza conserva la muestra para evaluar histología, invasión y margen. Con una cabeza de 25 mm se considera profilaxis del sangrado del pedículo.",
    "o": {
      "A": "La mera vigilancia demora el diagnóstico histológico y deja la lesión que pudo haber sangrado.",
      "B": "La ablación destruye tejido necesario para evaluar invasión y márgenes.",
      "C": "La colectomía se valora si hay criterios de invasión profunda, resección no curativa u otra indicación. No es el primer paso en este escenario."
    },
    "src": "ESGE · Colorectal polypectomy and endoscopic mucosal resection, actualización 2024, pólipos pediculados",
    "src_url": "https://www.thieme-connect.de/products/ejournals/pdf/10.1055/a-2304-3219.pdf",
    "stem": "Paciente estable de 72 años con episodio de proctorragia. La colonoscopía muestra un pólipo sigmoideo pediculado de 25 mm, técnicamente resecable en una pieza y sin signos endoscópicos de invasión profunda. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "febrero-2023:25",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En la fase aguda el ARN plasmático puede detectarse antes de que el inmunoensayo combinado se vuelva reactivo. La sospecha clínica en el embarazo justifica solicitar ARN de VIH ahora.",
    "o": {
      "A": "Esperar un año dejaría sin evaluar una infección con implicancias maternas y perinatales inmediatas.",
      "B": "Los CD4 informan sobre el estado inmunológico y no confirman una infección aguda.",
      "D": "Un resultado no reactivo durante el período de ventana no excluye primoinfección."
    },
    "src": "NIH · Pregnancy and Postpartum HIV Testing, sospecha de infección aguda",
    "src_url": "https://clinicalinfo.hiv.gov/en/guidelines/perinatal/maternal-hiv-testing-identification-exposure",
    "stem": "Gestante con exposición reciente y síndrome compatible con primoinfección por VIH. El inmunoensayo de antígeno y anticuerpos es no reactivo. ¿Qué prueba pedir ahora?",
    "options": [
      "Repetir únicamente serología al año",
      "CD4 aislados",
      "ARN del VIH",
      "Descartar VIH sin más estudios"
    ]
  },
  {
    "originalId": "febrero-2023:26",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En una persona asintomática, una glucemia plasmática en ayunas de 138 mg/dL supera el umbral de 126 mg/dL y debe confirmarse. El algoritmo nacional indica repetir la glucemia en ayunas.",
    "o": {
      "A": "Es pertinente conversar sobre hábitos, pero una única medición en una paciente asintomática no confirma el diagnóstico.",
      "B": "La PTOG es especialmente útil ante glucemia alterada por debajo de 126 mg/dL. Para el valor de este caso, el algoritmo indica repetir la glucemia basal.",
      "C": "Comunicar un diagnóstico definitivo e iniciar metformina antes de confirmarlo adelanta la decisión terapéutica."
    },
    "src": "Ministerio de Salud de la Nación · GPC nacional de diabetes tipo 2, algoritmo diagnóstico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2021-01/guia-nacional-practica-clinica-diabetes-mellitius-tipo2_version-abreviada.pdf",
    "stem": "Mujer de 45 años, asintomática, sin diagnóstico previo de diabetes. En una muestra de plasma venoso tras ocho horas de ayuno tiene glucemia de 138 mg/dL. Según la guía nacional argentina de DM2, ¿qué estudio corresponde para confirmar el hallazgo?"
  },
  {
    "originalId": "febrero-2023:27",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La cintura por encima del umbral poblacional, los triglicéridos de al menos 150 mg/dL y la glucemia en ayunas de al menos 100 mg/dL aportan tres componentes distintos. Los otros dos son presión elevada y HDL bajo.",
    "o": {
      "A": "El LDL alto y el tabaquismo aumentan el riesgo cardiovascular, pero no integran los cinco componentes.",
      "B": "La edad y el sedentarismo influyen en el riesgo, pero no son componentes diagnósticos de esta definición.",
      "D": "El colesterol total y el antecedente familiar no cuentan como dos componentes del síndrome."
    },
    "src": "American Heart Association · Statistical Update, síndrome metabólico, definición armonizada",
    "src_url": "https://www.heart.org/en/-/media/Files/Professional/Quality-Improvement/Get-With-the-Guidelines/Get-With-The-Guidelines-AFIB/AFib-Month/2024-AHA-Statistical-Update.pdf",
    "stem": "Según la definición armonizada de síndrome metabólico, ¿qué combinación reúne tres componentes diagnósticos distintos?",
    "options": [
      "LDL alto y tabaquismo",
      "Sedentarismo y edad avanzada",
      "Cintura elevada para la población, TG 220 mg/dL y glucemia en ayunas 118 mg/dL",
      "Colesterol total elevado y antecedente familiar"
    ]
  },
  {
    "originalId": "febrero-2023:28",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor unilateral agudo con reflejo cremastérico ausente hace sospechar torsión del cordón. Hay que convocar de inmediato al equipo quirúrgico para exploración y destorsión sin demoras.",
    "o": {
      "B": "La orina y el Doppler no deben retrasar la cirugía ante alta sospecha clínica.",
      "C": "Esperar doce horas con analgésicos compromete la posibilidad de preservar el testículo.",
      "D": "Condicionar la evaluación urológica al resultado ecográfico puede demorar la reperfusión."
    },
    "src": "EAU · Pocket Guidelines on Paediatric Urology 2026, escroto agudo",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Paediatric-Urology-2026.pdf"
  },
  {
    "originalId": "febrero-2023:29",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Un mioma intramural sin síntomas clínicamente relevantes puede observarse. Se acuerda seguimiento y reevaluación si aparece sangrado importante, anemia, dolor o síntomas compresivos.",
    "o": {
      "A": "La histerectomía es definitiva y desproporcionada para un hallazgo que no afecta la calidad de vida.",
      "B": "La miomectomía no se indica solo por el diámetro informado en una paciente sin síntomas ni otra indicación.",
      "C": "Los análogos de GnRH tienen efectos adversos y su uso suele ser temporal, por ejemplo ante situaciones preoperatorias seleccionadas."
    },
    "src": "NIH · Uterine Fibroids, manejo según síntomas",
    "src_url": "https://health.nih.gov/health-topics-a-z/uterine-fibroids",
    "stem": "Mujer de 41 años con mioma intramural de 3,5 cm hallado por ecografía. Tiene ciclos habituales sin sangrado que afecte su vida diaria, hemoglobina normal y ausencia de dolor o compresión. Prefiere evitar intervenciones. ¿Cuál es la conducta más apropiada?"
  },
  {
    "originalId": "febrero-2023:30",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Elegir una fecha cercana y organizar cómo afrontar el primer día sin fumar son pasos concretos de preparación. Todavía no comenzó la abstinencia.",
    "o": {
      "B": "En contemplación la persona considera dejar de fumar, pero aún no concretó un plan inmediato.",
      "C": "En precontemplación no hay intención próxima de cambio.",
      "D": "La acción comienza cuando pone en práctica el cambio y deja de fumar."
    },
    "src": "Ministerio de Salud de la Nación · Guía de tratamiento de la adicción al tabaco, versión breve 2024, preparación del día D",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/gpc-tabaco-breve-08-2024.pdf",
    "stem": "Un paciente que aún fuma decide dejar el cigarrillo dentro de dos semanas, fija el cumpleaños de su hija como día D y organiza apoyo para esa fecha. Según el modelo de etapas del cambio, ¿en qué etapa está?"
  },
  {
    "originalId": "febrero-2023:31",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La presentación de cara con mentón posterior persistente impide el mecanismo de desprendimiento por vía vaginal. Si no rota ni desciende con dinámica adecuada, corresponde cesárea.",
    "o": {
      "A": "El vacuum está contraindicado en la presentación de cara de un feto vivo.",
      "B": "Aumentar la dinámica no corrige el obstáculo mecánico de un mentón posterior persistente.",
      "C": "No corresponde esperar un descenso que no ocurre para intentar fórceps con la cabeza alta y el mentón posterior."
    },
    "src": "Médicos Sin Fronteras · Guía obstétrica, 7.9, presentación de cara",
    "src_url": "https://medicalguidelines.msf.org/en/viewport/ONC/english/7-9-face-presentation-51417589.html",
    "stem": "Gestante de término con dilatación completa y presentación de cara. En evaluaciones sucesivas persiste el mentón posterior, con cabeza alta y sin descenso pese a dinámica adecuada. Hay disponibilidad inmediata de quirófano. ¿Cuál es la vía de finalización indicada?"
  },
  {
    "originalId": "febrero-2023:32",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La espirometría, la calidad de vida y la adherencia se registraron en una misma evaluación de cada participante. El período de reclutamiento y el muestreo sistemático no convierten la medición en longitudinal.",
    "o": {
      "A": "La selección aleatoria de participantes no equivale a asignar una intervención al azar.",
      "B": "Una cohorte requeriría seguir a los individuos para observar cambios o desenlaces posteriores.",
      "C": "La muestra proviene de una población definida y se miden variables de forma sistemática en un corte, más específico que una descripción de casos."
    },
    "src": "OMS · Epidemiología de la salud ocupacional, diseño transversal",
    "src_url": "https://iris.who.int/bitstream/handle/10665/70570/WHO_SDE_OEH_01.3_eng.pdf"
  },
  {
    "originalId": "febrero-2023:33",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El dolor pleurítico que mejora al inclinarse hacia adelante, el roce y los cambios difusos del ST y del PR orientan a pericarditis aguda. La troponina ayuda a evaluar si hay compromiso miocárdico asociado.",
    "o": {
      "A": "Un infarto anteroseptal suele producir cambios regionales en precordiales, no el patrón difuso con roce descrito.",
      "B": "El dolor de pared no explica el roce pericárdico ni el descenso del PR.",
      "D": "La angina inestable no explica el patrón pleurítico-posicional con roce y cambios difusos."
    },
    "src": "ESC 2025 · Guidelines for the management of myocarditis and pericarditis, presentación pericárdica",
    "src_url": "https://academic.oup.com/eurheartj/article/46/40/3952/8234483",
    "stem": "Deportista de 34 años con cuatro días de dolor torácico que empeora con la inspiración y mejora al sentarse inclinado hacia adelante. Está estable. Se ausculta roce pericárdico. El ECG muestra supradesnivel difuso del ST y descenso del PR. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Infarto anteroseptal",
      "Dolor de pared con repolarización precoz del deportista",
      "Pericarditis aguda",
      "Angina inestable"
    ]
  },
  {
    "originalId": "febrero-2023:34",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La hipotensión y el compromiso respiratorio con hipersonoridad y ausencia unilateral de murmullo vesicular indican neumotórax a tensión. Requiere descompresión inmediata por personal entrenado y drenaje pleural definitivo.",
    "o": {
      "A": "Un derrame produce matidez. Esperar una placa y dar diuréticos no resuelve el shock obstructivo.",
      "C": "El TEP puede causar disnea e hipotensión, pero no suele abolir el murmullo vesicular con hipersonoridad unilateral.",
      "D": "La neumonía suele producir fiebre y signos de condensación. Los antibióticos no alivian una tensión intrapleural."
    },
    "src": "NICE NG39 · Major trauma, manejo del neumotórax a tensión",
    "src_url": "https://www.nice.org.uk/guidance/ng39/resources/major-trauma-assessment-and-initial-management-pdf-1837400761285",
    "stem": "Tras un traumatismo torácico, un adulto presenta disnea intensa, TA 75/45 mmHg, ingurgitación yugular, hipersonoridad y ausencia de murmullo vesicular derechos. ¿Qué diagnóstico y conducta corresponden?",
    "options": [
      "Derrame pleural: esperar radiografía y administrar diuréticos.",
      "Neumotórax a tensión: descomprimir inmediatamente sin esperar imágenes y completar el drenaje pleural.",
      "TEP: anticoagular de inmediato.",
      "Neumonía: administrar antibióticos."
    ]
  },
  {
    "originalId": "febrero-2023:35",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "E1, V2 y M5 suman Glasgow 8. Deben asegurarse la vía aérea y la oxigenación, evitar hipotensión y coordinar evacuación neuroquirúrgica urgente. Tanto el espesor mayor de 10 mm como la desviación mayor de 5 mm son criterios quirúrgicos.",
    "o": {
      "A": "La sala general no permite el manejo inicial de este TEC grave y la observación demoraría la evacuación.",
      "B": "La dextrosa al 5 % no es el líquido de reanimación indicado para mantener perfusión cerebral. No sustituye la cirugía.",
      "D": "Reducir de forma brusca la presión con nitroprusiato puede comprometer la perfusión cerebral y no evacúa el hematoma."
    },
    "src": "Brain Trauma Foundation · Guidelines for the Surgical Management of TBI, hematoma subdural agudo",
    "src_url": "https://braintrauma.org/coma/guidelines/surgical",
    "stem": "Adulto con TEC. No abre los ojos, emite sonidos incomprensibles y localiza la presión. La TC muestra hematoma subdural agudo de 12 mm y desviación de la línea media de 7 mm. ¿Qué conducta inicial corresponde?",
    "options": [
      "Observar en sala general y repetir la TC al día siguiente.",
      "Expandir con dextrosa al 5 % y diferir la interconsulta neuroquirúrgica.",
      "Asegurar la vía aérea y perfusión, activar neurocirugía para evacuación urgente y coordinar cuidados intensivos.",
      "Normalizar de inmediato la TA con nitroprusiato como tratamiento principal."
    ]
  },
  {
    "originalId": "febrero-2023:36",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La exposición a suelo contaminado, la eosinofilia, la hepatomegalia y el compromiso pulmonar en un preescolar orientan a larva migrans visceral por Toxocara. Los infiltrados migratorios solos no bastan para el diagnóstico.",
    "o": {
      "A": "La neumonía bacteriana puede dar condensación y fiebre, pero explica peor la eosinofilia marcada con compromiso hepático.",
      "B": "La tuberculosis puede tener evolución subaguda, pero la exposición y el patrón eosinofílico favorecen una helmintiasis tisular.",
      "D": "La aspergilosis invasiva es mucho más probable en huéspedes inmunocomprometidos y no explica el antecedente de geofagia."
    },
    "src": "CDC · Clinical Overview of Toxocariasis, enfermedad visceral",
    "src_url": "https://www.cdc.gov/toxocariasis/hcp/clinical-overview/index.html",
    "stem": "Niño de cuatro años con geofagia y exposición frecuente a tierra donde defecan cachorros. Presenta fiebre, tos, dolor abdominal, hepatomegalia, eosinofilia marcada e infiltrados pulmonares que cambian de localización. ¿Qué diagnóstico integra mejor estos datos?"
  },
  {
    "originalId": "febrero-2023:37",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Se solicita IgA antitransglutaminasa tisular junto con IgA total mientras el paciente consume gluten. La IgA total permite reconocer un déficit que podría producir serología IgA falsamente negativa.",
    "o": {
      "A": "El antiendomisio IgA es muy específico y puede complementar el estudio, pero no es la primera determinación habitual.",
      "C": "Los ANA se usan en otras enfermedades autoinmunes y no son marcadores específicos de celiaquía.",
      "D": "Los anticuerpos antimitocondriales orientan a colangitis biliar primaria."
    },
    "src": "Guía de práctica clínica sobre enfermedad celíaca · Algoritmo de diagnóstico serológico, Argentina",
    "src_url": "https://www.assal.gov.ar/celiaquia/materiales/guia-practica-clinica-enfermedad-celiaca.pdf"
  },
  {
    "originalId": "febrero-2023:38",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La fosfomicina trometamol oral de 3 g en dosis única es una opción para la mujer no embarazada. En el varón con aislamiento sensible, TMP-SMX 160/800 mg cada doce horas durante siete días es un esquema recomendado.",
    "o": {
      "A": "Una dosis única de nitrofurantoína no completa el tratamiento habitual de cistitis en ninguno de los dos casos.",
      "B": "La pauta de fosfomicina oral en dosis única no se extrapola automáticamente al varón.",
      "D": "Tres días de amoxicilina en el varón no constituyen el esquema recomendado y la sensibilidad no está documentada."
    },
    "src": "EAU 2026 · Pocket Guidelines on Urological Infections, tratamiento de la cistitis",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Urological-Infections-2026.pdf",
    "stem": "Dos adultos tienen cistitis localizada, sin fiebre, dolor lumbar ni signos de prostatitis. La mujer no está embarazada. En el varón, el urocultivo informa E. coli sensible a trimetoprima-sulfametoxazol. Ambos tienen función renal normal y no presentan alergias ni contraindicaciones. Según EAU, ¿qué combinación es apropiada?",
    "options": [
      "Una dosis única de nitrofurantoína para ambos.",
      "Fosfomicina trometamol en dosis única para ambos.",
      "Mujer: fosfomicina trometamol 3 g en dosis única. Varón: TMP-SMX 160/800 mg cada 12 horas por siete días.",
      "Mujer: cefalexina tres días. Varón: amoxicilina tres días."
    ]
  },
  {
    "originalId": "febrero-2023:39",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La furosemida puede provocar pérdidas renales de potasio. La hipopotasemia aumenta la susceptibilidad a los efectos tóxicos de la digoxina, lo que concuerda con náuseas y bradiarritmia.",
    "o": {
      "A": "La hipernatremia aislada no es el trastorno que explica esta susceptibilidad.",
      "C": "La hiperventilación voluntaria no explica el vínculo farmacológico entre el diurético, el potasio bajo y la digoxina.",
      "D": "La hipoglucemia puede causar síntomas autonómicos, pero no es el factor predisponente demostrado en el caso."
    },
    "src": "FDA · Digoxina, ficha de prescripción, toxicidad digitálica",
    "src_url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/021648s015lbl.pdf",
    "stem": "Paciente tratada con digoxina y furosemida con náuseas, bradiarritmia y potasio de 2,7 mmol/L. ¿Qué alteración favorece la toxicidad digitálica?",
    "options": [
      "Hipernatremia aislada",
      "Hipopotasemia por el diurético de asa",
      "Hiperventilación voluntaria",
      "Hipoglucemia"
    ]
  },
  {
    "originalId": "febrero-2023:40",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "A los cinco años corresponde viajar en el asiento trasero con un sistema de retención infantil homologado, instalado correctamente y elegido según peso y talla.",
    "o": {
      "A": "El cinturón de adulto por sí solo no garantiza un ajuste adecuado y no corresponde ubicarlo adelante.",
      "B": "Los brazos de un adulto no pueden retenerlo de forma segura durante una colisión.",
      "D": "Viajar de pie deja al niño sin sujeción y aumenta el riesgo de lesiones."
    },
    "src": "Agencia Nacional de Seguridad Vial · Seguridad vial infantil, sistemas de retención",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/6-seguridad-vial-infantil.pdf",
    "stem": "Según la orientación nacional argentina, ¿cómo debe viajar en automóvil particular un niño de cinco años?",
    "options": [
      "Delante con cinturón de adulto",
      "En brazos de un adulto",
      "Atrás con sistema de retención adecuado a su tamaño",
      "De pie detrás del conductor"
    ]
  },
  {
    "originalId": "febrero-2023:41",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Los permisos de salida son facultad del equipo de salud. Cuando corresponde informar al juez, se trata de una comunicación y no de pedir autorización previa. La ley contempla una excepción para internaciones del artículo 34 del Código Penal.",
    "o": {
      "B": "Exigir autorización judicial previa para cada salida no es la regla del artículo 23.",
      "C": "El juez no reemplaza al equipo tratante en esta decisión clínica ordinaria.",
      "D": "La decisión no se reserva al psiquiatra individual ni requiere el permiso judicial propuesto."
    },
    "src": "Ley nacional 26.657 · Artículo 23, alta, externación y permisos de salida",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/s2d1.libro_.ley_26.657_salud_mentalweb.pdf",
    "stem": "En una internación regida por la Ley Nacional de Salud Mental, ajena al artículo 34 del Código Penal, ¿quién decide un permiso de salida según el artículo 23?"
  },
  {
    "originalId": "febrero-2023:42",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En una cirugía electiva, la información y la decisión libre del paciente deben quedar documentadas mediante consentimiento informado escrito y firmado. La aceptación verbal durante la consulta no completa la instrumentación exigida.",
    "o": {
      "A": "Una persona adulta capaz no necesita autorización judicial para consentir esta cirugía.",
      "C": "La firma de un familiar no sustituye la del paciente capaz.",
      "D": "El carácter programado de la intervención no la exime del consentimiento escrito."
    },
    "src": "Ley nacional 26.529 · Artículos 5 a 7, consentimiento informado e instrumentación",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/ley-26529-160432/texto",
    "stem": "Adulto capaz de 55 años acepta verbalmente una cirugía electiva de hernia luego de recibir información sobre riesgos, beneficios y alternativas. ¿Qué paso falta antes de la intervención?",
    "options": [
      "Solicitar autorización judicial.",
      "Documentar el consentimiento informado por escrito con la firma del paciente.",
      "Reemplazar el consentimiento del paciente por la firma de un familiar.",
      "Operar sin otra constancia por tratarse de cirugía programada."
    ]
  },
  {
    "originalId": "febrero-2023:43",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El sangrado activo y las 35.000 plaquetas/µL en un síndrome HELLP implican alto riesgo hemorrágico. Se evita la punción y se coordina con anestesia y obstetricia la alternativa más segura y la evaluación de la coagulopatía.",
    "o": {
      "A": "La epidural puede originar un hematoma en un espacio cerrado. El recuento y el sangrado impiden proceder sin evaluación.",
      "C": "La vía raquídea también implica una punción neuroaxial y no elimina el riesgo hemorrágico.",
      "D": "La aspirina inhibe la función plaquetaria y no corrige el recuento."
    },
    "src": "SOAP · Consenso interdisciplinario sobre procedimientos neuroaxiales en obstetricia con trombocitopenia",
    "src_url": "https://www.soap.org/assets/docs/SOAP_Thrombocytopenia_Consensus_Statement_FINAL_STATEMENT.pdf",
    "stem": "Gestante con HELLP, sangrado clínico y 35.000 plaquetas/µL. ¿Qué conducta corresponde ante una solicitud de analgesia neuroaxial?",
    "options": [
      "Realizar epidural sin más evaluación",
      "Evitar la punción por el riesgo hemorrágico y coordinar alternativa con anestesia",
      "Realizar raquídea sin evaluar hemostasia",
      "Administrar aspirina para elevar las plaquetas"
    ]
  },
  {
    "originalId": "febrero-2023:44",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La llegada de la leche suele acompañarse de aumento bilateral y difuso del volumen mamario entre los días tres y cinco. La tensión simétrica, sin eritema focal ni deterioro general, orienta a ingurgitación.",
    "o": {
      "A": "En la endometritis se esperan fiebre, dolor uterino o loquios anormales. No explica la tensión mamaria bilateral aislada.",
      "B": "La mastitis suele producir dolor e inflamación localizados y puede acompañarse de fiebre y malestar general.",
      "D": "Una infección de la episiorrafia daría dolor, eritema o secreción en la herida perineal."
    },
    "src": "ACOG · Breastfeeding Challenges, ingurgitación mamaria posparto",
    "src_url": "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2021/02/breastfeeding-challenges",
    "stem": "Al cuarto día posparto, la paciente nota ambas mamas tensas y doloridas coincidiendo con la bajada de la leche. Tiene temperatura de 37,6 °C, buen estado general, sin eritema focal, dolor uterino ni signos de infección perineal. ¿Qué causa explica mejor el cuadro?"
  },
  {
    "originalId": "febrero-2023:45",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El liquen plano oral reticular produce estrías blancas entrecruzadas en la mucosa yugal. Puede ser asintomático y persiste al raspado. La morfología tiene más valor diagnóstico que el antecedente de hepatitis C aislado.",
    "o": {
      "A": "Una leucoplasia también puede persistir al raspado, pero suele verse como una placa sin la trama reticular fina.",
      "B": "La fricción por mordedura produce una superficie irregular o desflecada sobre la línea de oclusión.",
      "C": "El muguet seudomembranoso suele desprenderse al raspar y dejar una base eritematosa."
    },
    "src": "DermNet · Oral lichen planus, presentación reticular",
    "src_url": "https://dermnetnz.org/topics/oral-lichen-planus"
  },
  {
    "originalId": "febrero-2023:46",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Si estaba elevado al diagnóstico de un adenocarcinoma pancreático, el CA 19-9 puede seguirse junto con la clínica y las imágenes para evaluar respuesta. La colestasis también puede elevarlo, por lo que un resultado aislado no diagnostica cáncer.",
    "o": {
      "A": "La alfafetoproteína se usa especialmente en hepatocarcinoma y algunos tumores germinales.",
      "B": "El CA 125 se utiliza sobre todo para el seguimiento del cáncer epitelial de ovario.",
      "C": "El CA 15-3 tiene aplicaciones en el seguimiento de algunos cánceres de mama."
    },
    "src": "Instituto Nacional del Cáncer de EE. UU. · Pruebas de marcadores tumorales más comunes, CA 19-9",
    "src_url": "https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/diagnostico/lista-marcadores-tumorales",
    "stem": "En un paciente con adenocarcinoma de páncreas confirmado, ¿qué marcador sérico puede contribuir al seguimiento si estaba elevado antes del tratamiento?"
  },
  {
    "originalId": "febrero-2023:47",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Un adulto con traumatismo cervical cerrado y dolor en la línea media requiere imágenes. Para detectar una lesión ósea cervical, el estudio inicial indicado es la TC cervical sin contraste.",
    "o": {
      "A": "Las radiografías de tórax y abdomen no evalúan las vértebras cervicales.",
      "C": "Una TC de cráneo aislada no estudia adecuadamente toda la columna cervical.",
      "D": "Una única proyección cervical lateral puede pasar por alto fracturas, especialmente en las zonas de transición."
    },
    "src": "ACR Appropriateness Criteria · Acute Spinal Trauma, variante 2, revisión 2024",
    "src_url": "https://acsearch.acr.org/docs/69359/Narrative/",
    "stem": "Varón de 35 años, hemodinámicamente estable tras un choque de alta energía, con dolor a la palpación en la línea media cervical. Se mantiene protección cervical y hay tomografía disponible. ¿Qué estudio inicial evalúa mejor una lesión ósea cervical?",
    "options": [
      "Radiografías de tórax y abdomen.",
      "TC de columna cervical sin contraste.",
      "TC de cráneo como único estudio.",
      "Radiografía lateral de columna cervical como único estudio."
    ]
  },
  {
    "originalId": "febrero-2023:48",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Los vómitos posprandiales progresivos a las seis semanas, la masa epigástrica en oliva y la alcalosis por pérdida de ácido gástrico orientan a estenosis hipertrófica de píloro. La ecografía permite confirmarla.",
    "o": {
      "A": "Una crisis suprarrenal por pérdida de sal suele producir deshidratación con hiponatremia, hiperpotasemia y acidosis, sin oliva palpable.",
      "C": "La atresia duodenal suele manifestarse desde las primeras tomas y con frecuencia produce vómitos biliosos.",
      "D": "Una membrana antral puede obstruir la salida gástrica, pero no produce la oliva muscular palpable característica."
    },
    "src": "Royal Children’s Hospital Melbourne · Pyloric stenosis, presentación y evaluación",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Pyloric_Stenosis/"
  },
  {
    "originalId": "febrero-2023:49",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El dolor que aumenta al retirar la mano después de la palpación sugiere irritación peritoneal. En este contexto obliga a valorar con urgencia causas abdominales y ginecológicas, sin identificar por sí solo la etiología.",
    "o": {
      "A": "La disminución de los ruidos hidroaéreos puede observarse en íleo y es inespecífica.",
      "B": "La puñopercusión lumbar dolorosa orienta más a enfermedad renal o urinaria.",
      "C": "El signo de Cullen es una equimosis periumbilical. Es distinto de las venas colaterales de la cabeza de Medusa y del dolor a la descompresión."
    },
    "src": "Manual MSD profesional · Acute Abdominal Pain, exploración abdominal",
    "src_url": "https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/acute-abdominal-pain",
    "stem": "Mujer de 30 años con dolor súbito en abdomen inferior, fiebre y vómitos. ¿Qué hallazgo orienta más directamente a irritación peritoneal?",
    "options": [
      "Disminución de los ruidos hidroaéreos.",
      "Puñopercusión lumbar positiva.",
      "Equimosis periumbilical (signo de Cullen).",
      "Dolor a la descompresión (signo de Blumberg)."
    ]
  },
  {
    "originalId": "febrero-2023:50",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El dolor orbitario unilateral intenso de 30 a 60 minutos con lagrimeo y congestión nasal del mismo lado es típico de cefalea en racimos. El alcohol puede precipitar ataques durante un período activo.",
    "o": {
      "A": "La neuralgia trigeminal suele dar descargas de segundos a pocos minutos desencadenadas por estímulos en la cara.",
      "C": "Sin tratamiento, la migraña suele durar horas a días. La duración breve y los signos autonómicos ipsilaterales favorecen cefalea en racimos.",
      "D": "La neuralgia glosofaríngea provoca descargas en faringe, base de la lengua u oído, a menudo al tragar."
    },
    "src": "International Headache Society · ICHD-3, 3.1 Cluster headache",
    "src_url": "https://ichd-3.org/3-trigeminal-autonomic-cephalalgias/3-1-cluster-headache/"
  },
  {
    "originalId": "febrero-2023:51",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En el control prenatal habitual, la ventana ideal para la PTOG es de 24 a 28 semanas. El protocolo argentino utiliza 75 g de glucosa y mide glucemia en ayunas y a las dos horas.",
    "o": {
      "B": "Las semanas 20 a 24 no constituyen la ventana habitual completa. El estudio temprano se decide según el contexto.",
      "C": "La prueba de 100 g corresponde a otro esquema diagnóstico y no es la carga recomendada por el protocolo argentino."
    },
    "src": "Ministerio de Salud de la Nación · Protocolo nacional de diagnóstico de diabetes gestacional, 2023",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-08/Protocolo_de_Diabetes_Gestacional_2023.pdf"
  },
  {
    "originalId": "febrero-2023:52",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El pródromo febril con mialgias y síntomas digestivos seguido de hipoxemia e infiltrados bilaterales rápidamente progresivos, trombocitopenia y leucocitosis orienta a síndrome cardiopulmonar por hantavirus. La residencia y el trabajo rural aportan contexto epidemiológico.",
    "o": {
      "A": "La influenza puede causar distrés, pero la transición rápida a compromiso cardiopulmonar con plaquetopenia marcada y exposición rural favorece hantavirosis.",
      "B": "La leptospirosis puede comprometer pulmón y riñón. Aquí no se describen ictericia ni lesión renal temprana y predomina el patrón cardiopulmonar.",
      "D": "El dengue grave puede producir fuga capilar y plaquetopenia, pero la marcada leucocitosis y la evolución pulmonar tras el pródromo son más sugestivas de hantavirosis."
    },
    "src": "Ministerio de Salud de la Nación · Hantavirosis o infección por hantavirus, síndrome cardiopulmonar",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/hantavirosis_o_infeccion_por_hantavirus_2024.pdf"
  },
  {
    "originalId": "febrero-2023:53",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La estimulación simpática puede producir agitación, taquicardia, hipertensión, midriasis e hipertermia. La hipertermia por estimulantes es una urgencia y se distingue del síndrome de hipertermia maligna asociado a determinados anestésicos.",
    "o": {
      "A": "La somnolencia aislada no es la manifestación típica de la fase estimulante aguda.",
      "B": "La depresión respiratoria con disminución de conciencia orienta especialmente a opioides u otros depresores.",
      "C": "La miosis no es el signo pupilar habitual del síndrome simpaticomimético."
    },
    "src": "Ministerio de Salud y Protección Social de Colombia · Guías para el manejo de emergencias toxicológicas, cocaína",
    "src_url": "https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/GT/guias-manejo-emergencias-toxicologicas-outpout.pdf",
    "stem": "Durante la fase estimulante de una intoxicación aguda por cocaína, ¿qué conjunto de hallazgos es más característico?",
    "options": [
      "Somnolencia aislada.",
      "Bradipnea y depresión del sensorio.",
      "Miosis e inyección conjuntival como únicos hallazgos.",
      "Agitación, taquicardia, midriasis e hipertermia."
    ]
  },
  {
    "originalId": "febrero-2023:54",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Las calcificaciones vasculares típicas y un ganglio intramamario con hilio graso conservado son hallazgos benignos. La evaluación global es BI-RADS 2 y corresponde el control habitual según edad y riesgo.",
    "o": {
      "A": "BI-RADS 0 indica que hacen falta estudios adicionales o comparaciones para completar la evaluación.",
      "B": "BI-RADS 1 se usa para una evaluación negativa sin hallazgos descriptos.",
      "D": "BI-RADS 3 indica un hallazgo probablemente benigno con control a corto plazo. No corresponde para un ganglio de morfología inequívocamente benigna."
    },
    "src": "American College of Radiology · BI-RADS, mamografía, evaluación final de hallazgos benignos",
    "src_url": "https://cs.acr.org/-/media/ACR/Files/RADS/BI-RADS/Mammography-Reporting.pdf",
    "stem": "Mamografía completa en una mujer de 43 años con calcificaciones vasculares típicas y un nódulo oval circunscripto, con hilio graso, identificado como ganglio intramamario normal. Sin otros hallazgos. ¿Qué categoría de evaluación corresponde?",
    "options": [
      "BI-RADS 0",
      "BI-RADS 1",
      "BI-RADS 2",
      "BI-RADS 3"
    ]
  },
  {
    "originalId": "febrero-2023:55",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La dermatitis herpetiforme es la manifestación cutánea característica de la enfermedad celíaca. Suele causar intenso prurito y lesiones agrupadas, simétricas, sobre superficies extensoras.",
    "o": {
      "A": "La dermatitis atópica puede producir prurito, pero su asociación típica es con la atopia.",
      "C": "El granuloma anular produce pápulas en anillo y no es la manifestación cutánea específica de enteropatía por gluten.",
      "D": "La rosácea afecta predominantemente el centro de la cara y no explica esta asociación característica."
    },
    "src": "Sociedad Argentina de Dermatología · Consenso de diagnóstico y tratamiento de dermatitis herpetiforme",
    "src_url": "https://sad.org.ar/wp-content/uploads/2024/12/SAD-Consenso-de-Diagnostico-y-Tratamiento-de-Dermatitis-Herpetiforme-GF.pdf"
  },
  {
    "originalId": "febrero-2023:56",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "A los 57 años corresponden las pesquisas de mama, cuello uterino y colon en una mujer de riesgo habitual con tamizajes vencidos. Se ofrece mamografía, prueba de VPH o PAP según el programa y pesquisa colorrectal, por ejemplo con test inmunoquímico de materia fecal.",
    "o": {
      "A": "Una ergometría en una mujer asintomática de bajo riesgo no sustituye la mamografía.",
      "C": "La ecografía tiroidea no es una pesquisa poblacional de rutina y omite el tamizaje colorrectal indicado.",
      "D": "No se indica colposcopía como rastreo primario ni radiografía de tórax para detección de cáncer pulmonar en una persona que nunca fumó."
    },
    "src": "Ministerio de Salud de la Nación · Manual para el cuidado de personas con enfermedades crónicas no transmisibles, prácticas preventivas y tamizaje oncológico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/manualcuidadoent4_-1-.pdf",
    "stem": "Mujer de 57 años con cuello uterino, asintomática, sin antecedentes familiares relevantes y sin pesquisas de cáncer desde hace más de diez años. Nunca fumó. En el control de salud, ¿qué conjunto de tamizajes oncológicos corresponde ofrecerle en la Argentina?",
    "options": [
      "Tamizaje cervical, colorrectal y ergometría en reemplazo de la mamografía.",
      "Tamizaje cervical, mamografía y tamizaje colorrectal.",
      "Tamizaje cervical, mamografía y ecografía tiroidea de rutina en lugar del tamizaje colorrectal.",
      "Colposcopía primaria, tamizaje colorrectal y radiografía de tórax."
    ]
  },
  {
    "originalId": "febrero-2023:57",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Una glucemia plasmática en ayunas de 138 mg/dL supera el umbral de 126 mg/dL. En ausencia de síntomas inequívocos se necesita confirmación. La guía nacional indica repetir la glucemia plasmática en ayunas.",
    "o": {
      "A": "Los hábitos saludables son pertinentes, pero la primera determinación aislada no confirma el diagnóstico.",
      "B": "La PTOG es particularmente útil con glucemia basal alterada por debajo del umbral de diabetes. No es el siguiente paso preferido en este algoritmo.",
      "C": "Iniciar metformina como tratamiento de una diabetes ya confirmada se adelanta a la segunda determinación."
    },
    "src": "Ministerio de Salud de la Nación · GPC nacional de diabetes tipo 2, algoritmo diagnóstico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2021-01/guia-nacional-practica-clinica-diabetes-mellitius-tipo2_version-abreviada.pdf",
    "stem": "Paciente de 45 años con obesidad, sin síntomas de hiperglucemia. Primera glucemia plasmática venosa de 138 mg/dL luego de ocho horas de ayuno. Según el algoritmo nacional argentino de DM2, ¿qué conducta diagnóstica corresponde?"
  },
  {
    "originalId": "febrero-2023:58",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Los cuatro pilares son un inhibidor del sistema renina-angiotensina, preferentemente ARNI cuando está indicado y se tolera, un betabloqueante de eficacia probada, un antagonista mineralocorticoide y un inhibidor SGLT2. Reducen el riesgo de eventos y deben ajustarse a la tolerancia clínica.",
    "o": {
      "B": "Un nitrato aislado no reemplaza al antagonista mineralocorticoide ni al inhibidor SGLT2.",
      "C": "La combinación de IECA y ARA II aumenta el riesgo de hiperpotasemia y deterioro renal y no forma parte del esquema básico.",
      "D": "La prazosina no sustituye al betabloqueante ni al inhibidor SGLT2 en el tratamiento que modifica el pronóstico."
    },
    "src": "ACC · Consenso 2024 sobre tratamiento de la insuficiencia cardíaca con fracción de eyección reducida",
    "src_url": "https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/03/06/19/22/2024-acc-expert-consensus-hfref",
    "stem": "Adulto estable con insuficiencia cardíaca sintomática y FEVI 30 %, función renal y potasio adecuados, sin contraindicaciones. ¿Qué combinación representa las cuatro clases fundamentales que modifican el pronóstico?",
    "options": [
      "Sacubitrilo/valsartán, carvedilol, espironolactona y dapagliflozina.",
      "Enalapril, carvedilol y mononitrato de isosorbida.",
      "Enalapril, losartán y carvedilol.",
      "Enalapril, prazosina y espironolactona."
    ]
  },
  {
    "originalId": "febrero-2023:59",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En una mujer de 30 años con infección confirmada, sin embarazo ni contraindicaciones, corresponde ofrecer tratamiento etiológico. El esquema habitual de benznidazol dura 60 días y requiere seguimiento de tolerancia, controles de laboratorio y evitar el embarazo durante el tratamiento.",
    "o": {
      "A": "La vigilancia cardiológica es parte del seguimiento, pero no sustituye la oportunidad de tratamiento etiológico.",
      "B": "Una ergometría no es requisito para decidir el tratamiento en esta paciente sin síntomas ni alteraciones en el ECG o el ecocardiograma.",
      "C": "La interconsulta puede apoyar el manejo, pero limitar la conducta al seguimiento omite ofrecer tratamiento."
    },
    "src": "Ministerio de Salud de la Nación · Chagas, guía breve para equipos de salud, esquema de tratamiento",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/boceto_guia_de_bolsillo_chagas-91225.pdf"
  },
  {
    "originalId": "febrero-2023:60",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La tumefacción preauricular dolorosa que desplaza el lóbulo de la oreja y el compromiso del conducto de Stenon localizan la inflamación en la parótida. La vacunación completa reduce el riesgo de paperas, pero no las excluye. La exploración identifica parotiditis, no confirma por sí sola su etiología.",
    "o": {
      "A": "Un mucocele suele ser una lesión localizada de la mucosa oral y no produce esta tumefacción glandular febril.",
      "B": "La sialolitiasis suele causar dolor y aumento de volumen relacionados con las comidas, con mayor frecuencia en la glándula submandibular.",
      "D": "La adenitis submaxilar se palpa por debajo de la mandíbula y no explica el desplazamiento del lóbulo ni los cambios en el orificio de Stenon."
    },
    "src": "CDC · Clinical Features of Mumps, parotitis y presentación en vacunados",
    "src_url": "https://www.cdc.gov/mumps/hcp/clinical-signs/index.html"
  },
  {
    "originalId": "febrero-2023:61",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La diarrea crónica con deposiciones voluminosas, distensión, palidez y falla de crecimiento orienta a malabsorción por enfermedad celíaca tras la incorporación del gluten. Es una sospecha que requiere evaluación diagnóstica mientras la niña sigue consumiendo gluten.",
    "o": {
      "A": "En la diarrea crónica inespecífica del niño pequeño suele conservarse el crecimiento y el estado nutricional.",
      "B": "La alergia a proteínas de leche puede dar síntomas digestivos, pero la combinación de malabsorción, palidez y retraso ponderal favorece celiaquía entre las opciones.",
      "D": "La intolerancia a la lactosa suele causar distensión, gases y diarrea osmótica relacionados con lácteos y explica peor la palidez y el compromiso nutricional prolongado."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre enfermedad celíaca, manifestaciones pediátricas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000634cnt-guia_enfermedad_celiaca_2016_web.pdf"
  },
  {
    "originalId": "febrero-2023:62",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El perro sano y localizable debe observarse por un profesional veterinario durante diez días contados desde la agresión. La conducta con la persona expuesta se evalúa desde el inicio según la herida, la especie y la situación epidemiológica.",
    "o": {
      "A": "Un día no completa el intervalo de observación indicado para el perro.",
      "B": "Dos días siguen siendo insuficientes para cerrar el control veterinario.",
      "C": "Tres días tampoco alcanzan el plazo establecido por la guía argentina."
    },
    "src": "Ministerio de Salud de la Nación · Guía para la prevención, vigilancia y control de la rabia, observación clínica veterinaria",
    "src_url": "https://www.argentina.gob.ar/normativa/311546_RES1144_pdf/archivo",
    "stem": "Según la guía argentina de rabia, tras la mordedura de un perro sano disponible para control veterinario, ¿cuánto dura la observación del animal?",
    "options": [
      "24 horas",
      "48 horas",
      "Tres días",
      "Diez días"
    ]
  },
  {
    "originalId": "febrero-2023:63",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Los vómitos no biliosos cada vez más intensos después de las tomas, con hambre posterior y alcalosis por pérdida de ácido gástrico, orientan a estenosis hipertrófica del píloro. La buena ganancia de peso previa no excluye una presentación temprana.",
    "o": {
      "A": "La atresia duodenal suele manifestarse desde las primeras tomas, a menudo con vómito bilioso.",
      "B": "El reflujo fisiológico suele causar regurgitación sin esfuerzo. La progresión a vómitos en proyectil obliga a descartar obstrucción.",
      "C": "Una crisis suprarrenal suele acompañarse de deshidratación y alteraciones electrolíticas, típicamente con acidosis en la forma perdedora de sal."
    },
    "src": "Royal Children’s Hospital · Pyloric stenosis, presentación clínica",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Pyloric_stenosis/"
  },
  {
    "originalId": "febrero-2023:64",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La hipertensión grave persistente requiere tratamiento urgente y el sulfato de magnesio previene convulsiones. A las 35 semanas, con compromiso renal y hepático, corresponde finalizar el embarazo después de estabilizar a la madre. La vía depende de la situación obstétrica y fetal.",
    "o": {
      "A": "Esperar la maduración pulmonar demoraría una finalización indicada y dejaría sin tratar la hipertensión grave.",
      "C": "Un Bishop bajo puede dificultar la inducción, pero por sí solo no obliga a realizar cesárea.",
      "D": "La observación y el control de presión sin un plan de finalización son insuficientes ante este compromiso materno."
    },
    "src": "ACOG · Preeclampsia and High Blood Pressure During Pregnancy, manejo de las formas graves",
    "src_url": "https://www.acog.org/womens-health/faqs/preeclampsia-and-high-blood-pressure-during-pregnancy",
    "stem": "Primigesta de 35 semanas con cefalea, TA 165/110 mmHg persistente al repetirla, proteinuria, creatinina de 1,9 mg/dL y transaminasas elevadas. Feto cefálico con monitoreo tranquilizador. Bishop 3. ¿Cuál es la estrategia inicial más adecuada?",
    "options": [
      "Administrar magnesio y demorar la finalización hasta completar corticoides.",
      "Tratar de inmediato la hipertensión grave, dar sulfato de magnesio y finalizar tras estabilizar, eligiendo la vía según las condiciones obstétricas.",
      "Indicar cesárea obligatoria exclusivamente por el Bishop bajo.",
      "Mantener conducta expectante hasta las 37 semanas si baja la TA."
    ]
  },
  {
    "originalId": "febrero-2023:65",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El dolor intenso con sangrado, hipertonía uterina y compromiso fetal grave es característico de desprendimiento prematuro de placenta normoinserta. Parte de la pérdida de sangre puede quedar oculta.",
    "o": {
      "A": "La placenta previa suele producir sangrado indoloro con útero relajado.",
      "B": "La rotura de vasa previa puede causar sangrado fetal tras la rotura de membranas, pero no explica típicamente el útero doloroso e hipertónico.",
      "C": "El embarazo ectópico habitual se manifiesta al comienzo de la gestación y no explica este cuadro intraparto a término."
    },
    "src": "Manual MSD profesional · Desprendimiento placentario, signos y síntomas",
    "src_url": "https://www.msdmanuals.com/es/professional/ginecolog%C3%ADa-y-obstetricia/complicaciones-prenatales/desprendimiento-placentario"
  },
  {
    "originalId": "febrero-2023:66",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En un recién nacido vigoroso, diferir el pinzamiento al menos un minuto permite la transfusión placentaria y mejora las reservas de hierro durante los primeros meses. Esto no elimina la necesidad de evaluar la prevención de ferropenia según edad y riesgo.",
    "o": {
      "A": "No se recomienda el pinzamiento sistemático antes del minuto con el objetivo de prevenir policitemia.",
      "C": "El momento del pinzamiento sí influye en el volumen de sangre transferido y el hierro disponible.",
      "D": "El beneficio sobre las reservas de hierro no garantiza que ningún lactante necesite hierro durante todo el primer año."
    },
    "src": "OMS · Optimal timing of cord clamping for the prevention of iron deficiency anaemia in infants",
    "src_url": "https://www.who.int/tools/elena/interventions/cord-clamping",
    "stem": "Recién nacido de término vigoroso, sin indicación de separar de inmediato a la madre y al bebé. ¿Qué afirmación sobre el pinzamiento del cordón es correcta?",
    "options": [
      "Debe pinzarse antes del minuto para prevenir policitemia en todos los recién nacidos.",
      "Diferirlo al menos un minuto favorece los depósitos de hierro durante los primeros meses.",
      "El momento del pinzamiento no modifica el aporte de hierro al recién nacido.",
      "Diferirlo evita toda necesidad de hierro durante el primer año."
    ]
  },
  {
    "originalId": "febrero-2023:67",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La fiebre, la tos, la taquipnea y el hallazgo unilateral orientan a neumonía basal con posible irritación diafragmática o derrame. Ante dificultad respiratoria que requiere atención hospitalaria, la radiografía de tórax permite evaluar consolidación y complicaciones.",
    "o": {
      "A": "La TC no es la imagen inicial habitual para una neumonía con posible derrame.",
      "B": "Las pruebas hepáticas y renales pueden ser útiles según la evolución, pero no localizan la causa pulmonar.",
      "C": "Los reactantes inflamatorios no muestran consolidación ni identifican un derrame."
    },
    "src": "PIDS/IDSA · Neumonía adquirida en la comunidad en pediatría, indicaciones de radiografía de tórax",
    "src_url": "https://academic.oup.com/cid/article/53/7/e25/424286",
    "stem": "Niño de seis años con fiebre, tos, dolor en hipocondrio derecho, FR 50/min y tiraje. Tiene murmullo vesicular disminuido en la base derecha y requiere evaluación hospitalaria. No hay signos peritoneales. Una vez iniciada la estabilización, ¿qué estudio inicial permite evaluar el foco sospechado?"
  },
  {
    "originalId": "febrero-2023:68",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El pródromo febril seguido de dificultad respiratoria con hemoconcentración, trombocitopenia, leucocitosis y linfocitos reactivos orienta a síndrome cardiopulmonar por hantavirus. La exposición rural aumenta la sospecha y la progresión exige evaluación urgente.",
    "o": {
      "B": "En la intoxicación por organofosforados predomina un síndrome colinérgico, con secreciones, miosis o fasciculaciones.",
      "C": "La brucelosis puede causar fiebre y mialgias tras exposición rural, pero explica peor la combinación hematológica y el deterioro respiratorio rápido."
    },
    "src": "Ministerio de Salud de la Nación · Hantavirosis, diagnóstico del síndrome cardiopulmonar",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/hantavirosis_o_infeccion_por_hantavirus_2024.pdf",
    "stem": "Niño de 11 años de una zona rural de Entre Ríos con fiebre, escalofríos y mialgias. En las últimas horas desarrolla dificultad respiratoria. Presenta hemoconcentración, trombocitopenia, leucocitosis y linfocitos atípicos. Entre las opciones disponibles, ¿qué diagnóstico es más probable?"
  },
  {
    "originalId": "febrero-2023:69",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Al confirmarse el embarazo se debe suspender el IECA y ofrecer un antihipertensivo compatible, como labetalol, nifedipina o metildopa según el caso. Corresponde controlar la presión y revisar la exposición con obstetricia.",
    "o": {
      "B": "Que la presión esté controlada no justifica continuar un fármaco con riesgo fetal.",
      "C": "Agregar metildopa sin retirar el IECA mantiene la exposición que debe evitarse.",
      "D": "Aumentar la dosis no previene la preeclampsia y aumenta una exposición inapropiada."
    },
    "src": "NICE NG133 · Hipertensión crónica en el embarazo, medicación antenatal",
    "src_url": "https://www.nice.org.uk/guidance/ng133/resources/chronic-hypertension-antenatal-care-pdf-8720711393"
  },
  {
    "originalId": "febrero-2023:70",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La morfología fina pleomórfica y la distribución agrupada nueva son sospechosas. Ante una evaluación BI-RADS 4 corresponde obtener tejido, habitualmente mediante biopsia percutánea guiada por imágenes. El número de calcificaciones por sí solo no define la indicación.",
    "o": {
      "A": "Las calcificaciones gruesas típicas en palomitas de maíz corresponden a un patrón benigno.",
      "B": "Las calcificaciones redondas dispersas y estables sin otros signos sospechosos no justifican biopsia por sí solas.",
      "D": "Las calcificaciones que delinean los vasos con aspecto típico son benignas."
    },
    "src": "ACR · BI-RADS, léxico mamográfico de calcificaciones y categorías de evaluación",
    "src_url": "https://cs.acr.org/-/media/ACR/Files/RADS/BI-RADS/BIRADS-Poster.pdf",
    "stem": "Una mujer de 60 años completa una mamografía diagnóstica con vistas magnificadas. ¿Qué patrón de calcificaciones justifica una recomendación de biopsia?",
    "options": [
      "Calcificaciones gruesas típicas en palomitas de maíz.",
      "Calcificaciones redondas dispersas y estables.",
      "Microcalcificaciones finas pleomórficas de aparición reciente, agrupadas y clasificadas BI-RADS 4.",
      "Calcificaciones vasculares típicas."
    ]
  },
  {
    "originalId": "febrero-2023:71",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En una niña pequeña, la eosinofilia muy marcada con hepatomegalia y lesiones pulmonares migratorias sugiere larva migrans visceral por Toxocara. La exposición a suelo contaminado y la serología ayudan a sustentar el diagnóstico.",
    "o": {
      "A": "La hemosiderosis pulmonar puede causar anemia e infiltrados por hemorragia alveolar, pero la eosinofilia extrema no es típica.",
      "B": "En toxoplasmosis congénita orientan más las manifestaciones oculares y neurológicas que los infiltrados erráticos eosinofílicos.",
      "D": "Una neoplasia hematológica entra en el diferencial de hipereosinofilia persistente, pero el patrón hepatopulmonar migratorio en esta edad orienta primero a parasitosis."
    },
    "src": "CDC · Clinical Overview of Toxocariasis, compromiso visceral",
    "src_url": "https://www.cdc.gov/toxocariasis/hcp/clinical-overview/index.html"
  },
  {
    "originalId": "febrero-2023:72",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Ante un trazado patológico durante la infusión, se suspende la oxitocina, se solicita evaluación obstétrica urgente y se corrigen causas reversibles. Si el patrón persiste o el estado fetal empeora, se acelera el nacimiento.",
    "o": {
      "B": "Aumentar oxitocina puede agravar el compromiso de la oxigenación fetal.",
      "C": "La vía y urgencia del nacimiento dependen de la evaluación. Prepararlo cuando corresponde no debe demorar la suspensión de la infusión.",
      "D": "Mantener la misma infusión sin intervención desatiende el deterioro del registro."
    },
    "src": "NICE NG229 · Fetal monitoring in labour, medidas conservadoras y revisión obstétrica urgente",
    "src_url": "https://www.nice.org.uk/guidance/ng229/resources/fetal-monitoring-in-labour-pdf-66143844065221",
    "stem": "Durante una inducción con oxitocina, una gestante de término presenta seis contracciones en diez minutos y desaceleraciones tardías repetidas. Está a 6 cm y el parto no es inminente. Mientras se convoca al equipo obstétrico y se evalúa el nacimiento expedito, ¿qué medida debe tomarse inmediatamente con la infusión?",
    "options": [
      "Suspender la oxitocina.",
      "Aumentar la dosis de oxitocina.",
      "Mantener la infusión hasta llegar al quirófano.",
      "Continuar la misma dosis y reevaluar recién en una hora."
    ]
  },
  {
    "originalId": "febrero-2023:73",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una persona con capacidad para decidir puede rechazar la diálisis después de recibir información comprensible, sin obligación de expresar un motivo. El equipo documenta la decisión informada y ofrece seguimiento y cuidados acordes.",
    "o": {
      "B": "Corresponde registrar el rechazo y la información brindada. No se puede exigir al paciente que justifique su decisión por escrito.",
      "C": "La intervención social puede acompañar si el paciente lo desea, pero no corresponde buscar autorización para imponer el tratamiento.",
      "D": "La familia no sustituye la voluntad de una persona capaz que ya expresó su decisión."
    },
    "src": "Ley nacional 26.529 · Derechos del paciente, artículo 2 inciso e, autonomía de la voluntad",
    "src_url": "https://www4.diputados.gov.ar/dependencias/dsecretaria/Leyes/26529.pdf"
  },
  {
    "originalId": "febrero-2023:74",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La PCR positiva para CMV en orina del segundo día documenta infección congénita. La toma dentro de las primeras tres semanas permite distinguirla de una adquisición posnatal. Microcefalia y petequias son compatibles.",
    "o": {
      "A": "El Chagas congénito requiere pruebas dirigidas a T. cruzi. No explica la detección específica de CMV.",
      "C": "El VIH perinatal se diagnostica con pruebas virológicas específicas para VIH.",
      "D": "Zika también puede causar microcefalia, pero el resultado virológico del caso identifica CMV."
    },
    "src": "CDC · Laboratory Testing for CMV and Congenital CMV, PCR neonatal",
    "src_url": "https://www.cdc.gov/cytomegalovirus/php/laboratories/index.html",
    "stem": "Recién nacido con microcefalia y petequias. En orina del segundo día de vida se detecta CMV por PCR. ¿Cuál es la etiología?",
    "options": [
      "Chagas",
      "Citomegalovirus",
      "Virus de la inmunodeficiencia humana",
      "Zika"
    ]
  },
  {
    "originalId": "febrero-2023:75",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Con síntomas de malabsorción, se solicitan anticuerpos IgA antitransglutaminasa tisular e IgA total mientras la niña consume gluten. Si hay déficit de IgA, se eligen pruebas específicas de tipo IgG.",
    "o": {
      "A": "La antigliadina convencional y la antirreticulina no integran el estudio inicial preferido.",
      "B": "Iniciar por pruebas IgG sin conocer la IgA total no es la estrategia habitual a esta edad.",
      "D": "HLA-DQ2/DQ8 tiene utilidad en situaciones seleccionadas. Un resultado positivo es frecuente y no confirma celiaquía."
    },
    "src": "Sociedad Argentina de Pediatría · Enfermedad celíaca en pediatría, algoritmo diagnóstico, 2024",
    "src_url": "https://www.sap.org.ar/uploads/consensos/consensos_enfermedad-celiaca-en-pediatria-caracteristicas-clinicas-y-metodologia-diagnostica-151.pdf"
  },
  {
    "originalId": "febrero-2023:76",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Tras la rotura del preservativo hace 12 horas puede tomar levonorgestrel 1,5 mg cuanto antes. El tabaquismo, la migraña y el propranolol no contraindican esta anticoncepción de emergencia sin estrógeno.",
    "o": {
      "B": "Una dosis aislada de 0,75 mg no alcanza la dosis total recomendada.",
      "C": "No hay en el caso una contraindicación para el levonorgestrel de emergencia.",
      "D": "Los análisis de rutina no son requisito previo y demorarían una intervención cuya eficacia depende del tiempo."
    },
    "src": "AMAdA · Consenso de anticoncepción de emergencia 2026, levonorgestrel oral",
    "src_url": "https://amada.org.ar/images/AMAdA_Consenso_de_anticoncepcion_de_emergencia_2026.pdf"
  },
  {
    "originalId": "febrero-2023:77",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El dolor al retirar la mano después de la palpación sugiere irritación del peritoneo. En este contexto justifica evaluar con urgencia causas quirúrgicas y ginecológicas. No determina por sí mismo cuál es la causa.",
    "o": {
      "A": "Los ruidos disminuidos son inespecíficos y pueden aparecer en un íleo.",
      "B": "La puñopercusión lumbar dolorosa orienta más a patología renal o urinaria.",
      "C": "La equimosis periumbilical de Cullen es un signo cutáneo y no equivale al dolor a la descompresión."
    },
    "src": "Manual MSD profesional · Dolor abdominal agudo, examen físico",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-gastrointestinales/abdomen-agudo-y-gastroenterolog%C3%ADa-quir%C3%BArgica/dolor-abdominal-agudo",
    "stem": "Mujer de 30 años con dolor agudo en abdomen inferior, fiebre y vómitos. ¿Qué hallazgo orienta de manera más directa a irritación peritoneal?",
    "options": [
      "Disminución de ruidos hidroaéreos.",
      "Puñopercusión lumbar positiva.",
      "Equimosis periumbilical (signo de Cullen).",
      "Dolor a la descompresión (signo de Blumberg)."
    ]
  },
  {
    "originalId": "febrero-2023:78",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El signo de Romaña combina edema indoloro de ambos párpados de un mismo ojo con adenopatía regional. En el contexto epidemiológico apropiado sugiere puerta de entrada conjuntival de T. cruzi y requiere estudio de infección aguda.",
    "o": {
      "A": "La conjuntivitis viral puede dar adenopatía preauricular, pero explica peor el edema bipalpebral elástico e indoloro característico en este contexto.",
      "C": "La dacriocistitis suele producir dolor y tumefacción localizada sobre el saco lagrimal, junto al canto medial.",
      "D": "La blefaritis suele manifestarse con irritación y descamación del borde palpebral, sin este complejo ganglionar."
    },
    "src": "Ministerio de Salud de la Nación · Guía para la atención al paciente con enfermedad de Chagas, complejo oftalmoganglionar",
    "src_url": "https://servicios.infoleg.gob.ar/infolegInternet/anexos/320000-324999/320471/res461.pdf",
    "stem": "Paciente de zona endémica con exposición a vinchucas, edema elástico e indoloro de los párpados superior e inferior de un solo ojo y adenopatía preauricular ipsilateral. ¿Qué diagnóstico y signo corresponden?",
    "options": [
      "Conjuntivitis viral.",
      "Chagas agudo con signo de Romaña.",
      "Dacriocistitis aguda.",
      "Blefaritis."
    ]
  },
  {
    "originalId": "febrero-2023:79",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Para esta paciente corresponden antigripal anual, una dosis de vacuna neumocócica conjugada de 20 serotipos al no tener dosis previas y refuerzo de doble bacteriana de adultos al cumplirse diez años. Se revisa además el resto del carnet.",
    "o": {
      "A": "El refuerzo habitual de doble bacteriana después de un esquema primario completo es cada diez años, no cada cinco.",
      "B": "La vacuna neumocócica no se indica todos los años.",
      "D": "La doble bacteriana sola deja sin cubrir las indicaciones de gripe y neumococo."
    },
    "src": "Ministerio de Salud de la Nación · Calendario nacional de vacunación, personas de 65 años y más",
    "src_url": "https://www.argentina.gob.ar/salud/vacunas/vacunacion-adultosmayores",
    "stem": "Mujer de 65 años en la Argentina, sin dosis previas contra neumococo y con esquema primario antitetánico completo. Su última doble bacteriana fue hace diez años y todavía no recibió la antigripal de esta temporada. Entre estas tres inmunizaciones, ¿qué corresponde ofrecer?",
    "options": [
      "Antigripal anual y doble bacteriana cada cinco años, sin neumococo.",
      "Antigripal y neumocócica anuales, más doble bacteriana cada diez años.",
      "Antigripal de la temporada, VCN20 y refuerzo de doble bacteriana de adultos.",
      "Solo refuerzo de doble bacteriana."
    ]
  },
  {
    "originalId": "febrero-2023:80",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El contacto estrecho con tuberculosis pulmonar bacilífera requiere evaluación aunque el niño esté asintomático. La radiografía busca enfermedad pulmonar y la prueba de infección ayuda a orientar el manejo. Una prueba temprana negativa no descarta infección reciente.",
    "o": {
      "A": "Esperar síntomas demora el estudio del contacto y la oportunidad de prevención.",
      "C": "Solicitar solo baciloscopías de esputo no reemplaza la evaluación clínica, radiográfica y de infección en un niño asintomático.",
      "D": "Antes de dar tratamiento preventivo hay que descartar enfermedad activa y considerar la sensibilidad del caso fuente."
    },
    "src": "Ministerio de Salud de la Nación · Pautas técnicas de tuberculosis en la Argentina, estudio de contactos pediátricos",
    "src_url": "https://panel.aam.org.ar/img_up/24042026.0.pdf",
    "stem": "Niño de cinco años, asintomático, contacto estrecho diario de una cuidadora con tuberculosis pulmonar bacilífera confirmada. Ya se realizó anamnesis y examen físico. ¿Qué evaluación inicial corresponde antes de decidir tratamiento preventivo?",
    "options": [
      "Esperar y estudiar únicamente si aparece tos.",
      "Solicitar radiografía de tórax y prueba de infección tuberculosa (PPD o IGRA según disponibilidad).",
      "Solicitar solo esputo seriado para baciloscopía.",
      "Iniciar isoniacida como única intervención sin evaluar enfermedad activa."
    ]
  },
  {
    "originalId": "febrero-2023:81",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Fumó 20 cigarrillos diarios, equivalentes a un paquete estándar por día, durante 70 menos 18, es decir, 52 años. La exposición acumulada es de 52 paquetes-año.",
    "o": {
      "A": "Dieciocho es la edad de inicio y no la duración de la exposición.",
      "C": "Setenta es la edad actual e incluye años en los que no fumaba.",
      "D": "Contar cada atado de diez como un paquete estándar duplica la exposición real."
    },
    "src": "National Cancer Institute · Dictionary of Cancer Terms, pack year",
    "src_url": "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/pack-year"
  },
  {
    "originalId": "febrero-2023:82",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La hipoxemia grave persistente junto con incapacidad para proteger la vía aérea y compromiso circulatorio exige intubación y ventilación invasiva con soporte hemodinámico. La ventilación no invasiva requiere condiciones de seguridad ausentes aquí.",
    "o": {
      "A": "Reducir el oxígeno agravaría la hipoxemia. Debe titularse y asegurarse ventilación efectiva.",
      "C": "Puede repetirse la gasometría durante el manejo, pero esperar sin sostén respiratorio expone a paro.",
      "D": "El bicarbonato no corrige la insuficiencia respiratoria ni protege la vía aérea."
    },
    "src": "GOLD 2027 · Manejo de las exacerbaciones, indicaciones de ventilación mecánica invasiva",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.0-15Nov2026_Reduced_WMV.pdf",
    "stem": "Adulto con EPOC y deterioro respiratorio agudo. Está obnubilado, no protege la vía aérea y presenta hipotensión con hipoperfusión pese a la reanimación inicial. FR 40/min, saturación 77 % y PaO₂ 50 mmHg pese a oxígeno suplementario. ¿Cuál es la conducta respiratoria inmediata?",
    "options": [
      "Disminuir la fracción inspirada de oxígeno.",
      "Intubar e iniciar ventilación mecánica invasiva, junto con el sostén circulatorio.",
      "Esperar otra gasometría sin modificar el soporte.",
      "Administrar bicarbonato como única medida."
    ]
  },
  {
    "originalId": "febrero-2023:83",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En pacientes sintomáticos con fracción de eyección ≤35 %, enalapril redujo la mortalidad frente a placebo en el ensayo SOLVD. El paciente tiene disnea de esfuerzo y una fracción de eyección del 34 %.",
    "o": {
      "A": "La digoxina puede reducir internaciones, pero no demostró prolongar la supervivencia global.",
      "C": "La furosemida alivia la congestión. La mejoría de la disnea no demuestra un beneficio sobre la mortalidad.",
      "D": "El dinitrato aislado no tiene la evidencia pronóstica de la combinación hidralazina–dinitrato en pacientes seleccionados."
    },
    "src": "SOLVD Treatment · Análisis de mortalidad en insuficiencia cardíaca sistólica",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/22257685/"
  },
  {
    "originalId": "febrero-2023:84",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Ante una mordedura transdérmica por un perro con rabia confirmada, el chico sin vacunación antirrábica previa necesita vacuna e inmunoglobulina antirrábica infiltrada en la herida y alrededor de ella. El calendario infantil habitual no confiere inmunidad antirrábica.",
    "o": {
      "A": "Esperar síntomas pierde la oportunidad de prevenir la enfermedad.",
      "C": "La vacuna induce inmunidad activa, pero en esta exposición grave también corresponde protección pasiva inmediata.",
      "D": "La inmunoglobulina sola aporta protección transitoria y no reemplaza el esquema de vacunación."
    },
    "src": "Ministerio de Salud de la Nación · Guía para la prevención, vigilancia y control de la rabia, profilaxis posexposición",
    "src_url": "https://servicios.infoleg.gob.ar/infolegInternet/anexos/310000-314999/311546/RES1144.pdf",
    "stem": "Un chico de 7 años sin vacunación antirrábica previa consulta el mismo día de una mordedura profunda en la pierna. Zoonosis confirma rabia en el perro. Después del lavado de la herida, ¿qué profilaxis específica contra la rabia corresponde iniciar?",
    "options": [
      "Vigilar al niño e iniciar profilaxis si aparece fiebre.",
      "Iniciar vacuna e infiltrar inmunoglobulina antirrábica en la herida y sus bordes.",
      "Administrar únicamente vacuna antirrábica.",
      "Administrar únicamente inmunoglobulina antirrábica."
    ]
  },
  {
    "originalId": "febrero-2023:85",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La necesidad de vasopresores por shock asociado a la neumonía es un criterio mayor de gravedad. Requiere UTI junto con antibióticos y soporte respiratorio y hemodinámico inmediatos.",
    "o": {
      "A": "El paciente depende de un vasopresor. Un esquema oral ambulatorio es insuficiente.",
      "B": "La observación en guardia puede servir durante la estabilización, pero no es el destino definitivo adecuado.",
      "C": "En sala general no se brinda el nivel de monitorización y titulación del vasopresor que exige este cuadro."
    },
    "src": "BMJ · Management of pneumonia in critically ill patients, criterios de neumonía grave",
    "src_url": "https://www.bmj.com/content/375/bmj-2021-065871",
    "stem": "Varón de 67 años con fiebre, disnea, confusión e infiltrado basal derecho de adquisición comunitaria. Tras la reposición inicial adecuada de volumen persiste hipotenso y requiere noradrenalina para sostener la presión arterial. Ya inició antibióticos. ¿Qué nivel de atención corresponde?"
  },
  {
    "originalId": "febrero-2024:1",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El aislamiento se cuenta desde el inicio de la tumefacción parotídea. El chico debe permanecer fuera de la escuela hasta que hayan transcurrido cinco días desde ese inicio.",
    "o": {
      "A": "Siete días prolongan el plazo indicado por los CDC para este cuadro.",
      "B": "Nueve días corresponden a una recomendación histórica de aislamiento.",
      "D": "Cuarenta días exceden ampliamente el período indicado desde el inicio de la tumefacción."
    },
    "src": "CDC · Clinical Overview of Mumps, aislamiento",
    "src_url": "https://www.cdc.gov/mumps/hcp/clinical-overview/index.html",
    "stem": "Un escolar tiene parotiditis por virus de las paperas. Según los CDC, ¿cuántos días debe permanecer fuera de la escuela desde que comenzó la tumefacción parotídea?"
  },
  {
    "originalId": "febrero-2024:2",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El corte de piedra expone a sílice cristalina. La combinación de nódulos en lóbulos superiores y calcificación periférica ganglionar orienta a silicosis.",
    "o": {
      "A": "La sarcoidosis también puede comprometer ganglios hiliares, pero la exposición ocupacional y el patrón nodular favorecen silicosis.",
      "C": "El timoma suele presentarse como una masa del mediastino anterior.",
      "D": "Un linfoma puede producir adenopatías, pero no explica tan bien el patrón pulmonar en este trabajador."
    },
    "src": "MSD Manual Professional · Silicosis, eggshell calcifications",
    "src_url": "https://www.msdmanuals.com/professional/multimedia/image/silicosiseggshell-calcifications",
    "stem": "Un trabajador del corte de piedra presenta nódulos pulmonares de predominio superior y adenopatías hiliares con calcificación periférica en cáscara de huevo. ¿Qué neumoconiosis es más probable?",
    "options": [
      "Sarcoidosis",
      "Silicosis",
      "Timoma",
      "Linfoma"
    ]
  },
  {
    "originalId": "febrero-2024:3",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El tadalafilo inhibe la PDE5 y potencia la vasodilatación mediada por GMP cíclico. La combinación con nitratos orgánicos puede provocar hipotensión profunda y está contraindicada.",
    "o": {
      "B": "Con losartán corresponde evaluar la presión arterial, pero no hay la contraindicación propia de los nitratos.",
      "C": "Los tricíclicos pueden favorecer hipotensión ortostática y disfunción sexual, sin constituir la interacción específica preguntada.",
      "D": "Los betabloqueantes requieren valorar tolerancia hemodinámica, pero no son nitratos ni comparten esa contraindicación."
    },
    "src": "DailyMed · Tadalafil, contraindicaciones e interacciones con nitratos",
    "src_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ad288e9d-020a-43a0-9c07-320c5c3bbc1e"
  },
  {
    "originalId": "febrero-2024:4",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Sentarse sin apoyo, balbucear cadenas de sonidos y reaccionar ante desconocidos integran la lista de los 9 meses. La lista expresa lo que alcanza la mayoría a esa edad, no la fecha exacta de aparición en cada chico.",
    "o": {
      "A": "A los 2 meses todavía se evalúan habilidades más tempranas, como mirar caras.",
      "B": "A los 4 meses sostener la cabeza es esperable, pero no se exige sedestación autónoma.",
      "C": "A los 6 meses puede apoyarse con las manos al sentarse. El conjunto descrito integra la lista posterior."
    },
    "src": "CDC · Indicadores en acción a los 9 meses",
    "src_url": "https://www.cdc.gov/act-early/es/milestones-in-action/9-months.html",
    "stem": "¿En cuál de estas listas de indicadores del desarrollo de los CDC figuran juntos sentarse sin apoyo, repetir sonidos como «mamamama» y mostrarse tímido o temeroso ante desconocidos?",
    "options": [
      "2 meses.",
      "4 meses.",
      "6 meses.",
      "9 meses."
    ]
  },
  {
    "originalId": "febrero-2024:5",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Un absceso isquiorrectal evidente requiere incisión y drenaje oportunos. La profundidad y la tolerancia del paciente orientan la elección de la anestesia.",
    "o": {
      "B": "La TC puede servir si la colección es oculta o compleja. En este caso ya está localizada.",
      "C": "Con fiebre pueden agregarse antibióticos, pero solos no evacúan la colección.",
      "D": "La punción aislada no asegura el vaciamiento adecuado de un absceso anorrectal."
    },
    "src": "ASCRS · Clinical Practice Guidelines for the Management of Anorectal Abscess, 2022",
    "src_url": "https://doi.org/10.1097/dcr.0000000000002473",
    "stem": "Varón de 35 años con fiebre y dolor perianal. El examen quirúrgico confirma un absceso isquiorrectal izquierdo bien localizado. ¿Qué intervención permite controlar el foco?",
    "options": [
      "Incisión y drenaje bajo anestesia adecuada.",
      "Diferir el tratamiento hasta obtener una TC de rutina.",
      "Indicar únicamente antibióticos y observar.",
      "Realizar solamente una punción aspirativa."
    ]
  },
  {
    "originalId": "febrero-2024:6",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Las ondas P y los QRS mantienen ritmos regulares independientes. La frecuencia auricular supera a la ventricular y el PR cambia porque existe disociación AV con ritmo de escape.",
    "o": {
      "A": "En el primer grado cada P conduce con un PR prolongado y constante.",
      "B": "En Mobitz I el PR se alarga antes de una P bloqueada. Se mantiene conducción en parte de los latidos.",
      "D": "En Mobitz II los latidos conducidos mantienen una relación PR estable. Un hemibloqueo no explica la independencia completa de ambos ritmos."
    },
    "src": "Manual MSD profesional · Bloqueo auriculoventricular, bloqueo de tercer grado",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-cardiovasculares/arritmias-card%C3%ADacas-espec%C3%ADficas/bloqueo-auriculoventricular"
  },
  {
    "originalId": "febrero-2024:15",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Persisten exacerbaciones pese a dos broncodilatadores de acción prolongada. Con 350 eosinófilos/µL se espera beneficio al agregar un corticoide inhalado y mantener LABA y LAMA.",
    "o": {
      "A": "El salbutamol es de rescate y no sustituye el tratamiento de mantenimiento para prevenir exacerbaciones.",
      "B": "Dejar sólo tiotropio retira el LABA sin agregar tratamiento antiinflamatorio.",
      "C": "Salmeterol y formoterol son ambos LABA. Combinarlos duplica el mecanismo y omite el LAMA."
    },
    "src": "GOLD 2027 Pocket Guide · Follow-up pharmacological treatment",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-2027-POCKET-GUIDE-v1.1-20Nov2026_WMV.pdf",
    "stem": "Paciente con EPOC y exacerbaciones persistentes pese a LABA/LAMA, técnica correcta y eosinófilos de 350/µL. Según GOLD, ¿cómo escalar el tratamiento inhalatorio?",
    "options": [
      "Salbutamol a demanda.",
      "Tiotropio cada 24 horas.",
      "Combinación de salmeterol con formoterol.",
      "Combinación de budesonide con formoterol y tiotropio."
    ]
  },
  {
    "originalId": "febrero-2024:16",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La diarrea crónica con sangre y la inflamación mucosa continua desde el recto, con distorsión de criptas, favorecen colitis ulcerosa una vez evaluadas las causas infecciosas.",
    "o": {
      "B": "El intestino irritable no causa sangrado inflamatorio ni distorsión histológica de las criptas.",
      "C": "La amebiasis puede producir disentería, pero la prueba específica negativa y la distribución continua con cambios crónicos favorecen colitis ulcerosa.",
      "D": "La colitis por C. difficile suele ser aguda. La prueba negativa y el patrón histológico crónico orientan a otra causa."
    },
    "src": "ACG Clinical Guideline Update · Ulcerative Colitis in Adults, diagnóstico, 2025",
    "src_url": "https://gi.org/journals-publications/ebgi/alkazzi_aug2025/",
    "stem": "Mujer de 32 años con seis meses de diarrea con moco y sangre. Los estudios de materia fecal, incluidos C. difficile y E. histolytica, son negativos. La colonoscopía muestra inflamación continua desde el recto y las biopsias muestran distorsión de criptas. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2024:17",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Un pH pleural ≤7,20 en un derrame paraneumónico no purulento indica alto riesgo de infección pleural complicada. Si existe una ventana segura, corresponde drenaje además del antibiótico.",
    "o": {
      "A": "Los criterios de Light distinguen exudado de trasudado mediante proteínas y LDH. No responden la decisión inmediata planteada por este pH.",
      "B": "El pH no permite excluir insuficiencia cardíaca concomitante.",
      "D": "El pH orienta al control del foco. No establece por sí solo una duración fija del antibiótico."
    },
    "src": "British Thoracic Society · Guideline for pleural disease, pleural infection, 2023",
    "src_url": "https://thorax.bmj.com/content/thoraxjnl/early/2023/08/08/thorax-2023-220304.full.pdf",
    "stem": "Paciente con neumonía y derrame pleural. Se obtiene líquido no purulento con pH 7,12 medido correctamente. La ecografía muestra una colección accesible para drenaje. ¿Qué decisión orienta principalmente este resultado?",
    "options": [
      "Clasificar el líquido por los criterios de Light exclusivamente con el pH.",
      "Descartar insuficiencia cardíaca concomitante.",
      "Indicar drenaje por derrame paraneumónico complicado.",
      "Fijar la duración del antibiótico en exactamente 21 días."
    ]
  },
  {
    "originalId": "febrero-2024:18",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En pacientes con cirrosis candidatos a tratamiento del hepatocarcinoma se recomienda vigilancia semestral con ecografía y alfafetoproteína. Una elevación aislada no confirma el diagnóstico.",
    "o": {
      "A": "El CEA se utiliza principalmente en el seguimiento de algunos tumores colorrectales.",
      "C": "El CA 19-9 puede elevarse en enfermedad pancreatobiliar. No es el marcador indicado para esta vigilancia.",
      "D": "El CA 125 puede elevarse incluso por ascitis y no se recomienda para vigilar hepatocarcinoma."
    },
    "src": "ACG · Clinical Guideline: Preventive Care for Patients With Cirrhosis, recomendación 7",
    "src_url": "https://doi.org/10.14309/ajg.0000000000004186",
    "stem": "En un adulto con cirrosis candidato a tratamiento si se detecta un hepatocarcinoma, ¿qué marcador se combina con la ecografía hepática en la vigilancia semestral recomendada por el ACG?"
  },
  {
    "originalId": "febrero-2024:19",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La necrosis rápidamente progresiva del periné y los genitales después de una intervención proctológica es característica de la gangrena de Fournier, una fascitis necrosante que exige evaluación quirúrgica urgente.",
    "o": {
      "A": "La localización perineogenital define el cuadro. Sin cultivo no corresponde atribuirlo a un único anaerobio.",
      "B": "Una celulitis superficial no explica la necrosis fulminante con extensión por planos fasciales.",
      "D": "El tétanos produce rigidez y espasmos musculares, no necrosis perineogenital progresiva."
    },
    "src": "EAU Guidelines on Urological Infections 2026 · Fournier’s gangrene",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Urological-Infections-2026.pdf"
  },
  {
    "originalId": "febrero-2024:20",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En la hiponatremia crónica el cerebro pierde osmoles para adaptarse. Una suba demasiado rápida del sodio puede lesionar la mielina pontina o extrapontina, con deterioro neurológico a veces diferido.",
    "o": {
      "A": "Un ACV focal no es la complicación osmótica característica de la sobrecorrección.",
      "B": "La encefalopatía por edema cerebral se asocia especialmente al descenso agudo del sodio.",
      "D": "La sobrecorrección eleva la natremia. No define un síndrome de hiponatremia refractaria."
    },
    "src": "Guía europea de hiponatremia · Clinical practice guideline on diagnosis and treatment of hyponatraemia",
    "src_url": "https://academic.oup.com/ejendo/article/170/3/G1/6668028?login=false",
    "stem": "Paciente con hiponatremia crónica, sodio inicial de 112 mmol/L y desnutrición. La natremia aumenta 18 mmol/L en 24 horas. ¿Qué complicación neurológica se debe sospechar si aparecen disartria y disfagia días después?"
  },
  {
    "originalId": "febrero-2024:21",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Corresponde tratar la bacteriuria asintomática del embarazo para reducir el riesgo de pielonefritis. La cefalexina según sensibilidad por siete días es una opción. El consenso argentino recomienda urocultivo de control una semana después de terminar.",
    "o": {
      "A": "La ausencia de síntomas define la bacteriuria asintomática y no elimina la indicación de tratarla en el embarazo.",
      "B": "La norfloxacina no es de elección durante el embarazo cuando hay un betalactámico activo.",
      "D": "La nitrofurantoína no cubriría esta cepa resistente y ya se confirmó la bacteriuria."
    },
    "src": "Consenso Argentino Intersociedades de Infección Urinaria · Bacteriuria asintomática en embarazadas, Medicina (B Aires) 2020",
    "src_url": "https://smiba.org.ar/downloads/cursos2024/infectologia_03.pdf",
    "stem": "Embarazada de 16 semanas sin síntomas urinarios ni alergias. Dos urocultivos de chorro medio bien tomados aíslan ≥100.000 UFC/mL de la misma E. coli, sensible a cefalexina y resistente a nitrofurantoína. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "febrero-2024:22",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El absceso tuboovárico requiere internación, antibióticos parenterales iniciales de amplio espectro y cobertura anaerobia. Se controla la respuesta clínica y se reevalúa la necesidad de drenaje si no mejora.",
    "o": {
      "A": "La analgesia no trata la infección y el alta inicial omite la observación hospitalaria.",
      "B": "Un antifúngico oral no cubre la flora bacteriana involucrada.",
      "C": "Retirar un DIU, si lo hubiera, no trata el absceso ni sustituye los antibióticos."
    },
    "src": "CDC · Sexually Transmitted Infections Treatment Guidelines, enfermedad inflamatoria pélvica, absceso tuboovárico",
    "src_url": "https://www.cdc.gov/std/treatment-guidelines/STI-Guidelines-2021.pdf",
    "stem": "Paciente con enfermedad inflamatoria pélvica y absceso tuboovárico, estable, sin rotura ni peritonitis. ¿Cuál es el tratamiento inicial?",
    "options": [
      "Analgésicos y alta",
      "Antifúngico oral",
      "Retirar el DIU como única medida",
      "Internación y antibióticos de amplio espectro con cobertura anaerobia"
    ]
  },
  {
    "originalId": "febrero-2024:23",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Un adulto inconsciente con respiración agónica y sin pulso identificable en hasta diez segundos debe recibir RCP de inmediato. Con testigos disponibles se delegan la llamada y la búsqueda del DEA para no demorar las compresiones.",
    "o": {
      "A": "Esperar al servicio de emergencias prolonga el tiempo sin circulación.",
      "B": "Las boqueadas agónicas no son respiración normal. Ante la ausencia de pulso, la posición lateral no reemplaza la RCP.",
      "C": "Las ventilaciones aisladas corresponden al paro respiratorio con pulso. En este caso también se necesitan compresiones."
    },
    "src": "AHA 2025 · Adult Basic Life Support Algorithm for Health Care Professionals",
    "src_url": "https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-BLS-Adult-Healthcare-250701.pdf?sc_lang=es",
    "stem": "En la vía pública de CABA, con la escena segura, un adulto se desploma. Como profesional de salud comprobás que no responde, sólo boquea y no identificás pulso en diez segundos. Hay dos testigos disponibles. ¿Qué hacés?",
    "options": [
      "Pedir que llamen al 107 y esperar a la ambulancia.",
      "Colocarlo de costado porque las boqueadas indican respiración eficaz.",
      "Dar sólo ventilaciones hasta que recupere el conocimiento.",
      "Delegar la llamada al 107 y la búsqueda de un DEA e iniciar RCP comenzando por compresiones."
    ]
  },
  {
    "originalId": "febrero-2024:24",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La definición incluye causas vinculadas al embarazo o agravadas por éste o su atención, durante la gestación o hasta 42 días después de su terminación, independientemente de la duración y el sitio del embarazo. Excluye causas accidentales o incidentales.",
    "o": {
      "A": "La edad fértil no demuestra relación temporal ni causal con un embarazo.",
      "B": "Limitarse a la gestación omite el puerperio e incluye fallecimientos por causas incidentales.",
      "D": "Contar sólo el parto omite muertes durante la gestación y después de su terminación."
    },
    "src": "OMS · Global Health Observatory, número de muertes maternas",
    "src_url": "https://www.who.int/data/gho/data/indicators/indicator-details/gho/number-of-maternal-deaths",
    "stem": "Según la OMS, ¿qué defunción se cuenta como muerte materna?",
    "options": [
      "Toda muerte de una mujer en edad fértil.",
      "Toda muerte durante la gestación, cualquiera sea la causa.",
      "Muerte durante el embarazo o hasta 42 días después de su terminación, por una causa relacionada con el embarazo o su atención, o agravada por ellos.",
      "Sólo la muerte que ocurre durante el parto."
    ]
  },
  {
    "originalId": "febrero-2024:25",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La fiebre y la salida de pus por el conducto de Stenon al masajear la parótida localizan una infección bacteriana supurativa en esa glándula.",
    "o": {
      "A": "La neuralgia del trigémino causa descargas breves de dolor. No produce fiebre ni secreción purulenta.",
      "B": "La parotiditis viral puede producir tumefacción y fiebre, pero la salida de pus orienta a sobreinfección o etiología bacteriana.",
      "D": "Un quiste maxilar no infectado no explica la fiebre ni la secreción por un conducto salival."
    },
    "src": "Manual MSD profesional · Sialoadenitis, manifestaciones clínicas",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-otorrinolaringol%C3%B3gicos/trastornos-bucales-y-far%C3%ADngeos/sialoadenitis?ruleredirectid=756",
    "stem": "Paciente con fiebre, parótida aumentada de tamaño y salida de pus por el conducto de Stenon al masajear la glándula. ¿Qué diagnóstico explica mejor el cuadro?",
    "options": [
      "Neuralgia del trigémino",
      "Parotiditis viral",
      "Sialoadenitis bacteriana supurativa de la parótida",
      "Quiste maxilar no infectado"
    ]
  },
  {
    "originalId": "febrero-2024:26",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Un tumor de 2 cm es T1b. Una sola estación mediastínica ipsilateral o subcarinal corresponde a N2a. En la tabla de la novena edición, T1 N2a M0 se agrupa en IIB.",
    "o": {
      "B": "El estadio IA requiere N0. Aquí hay metástasis ganglionar regional.",
      "C": "El estadio IVB requiere metástasis a distancia múltiples. Este caso es M0.",
      "D": "El estadio IIIC corresponde a T3–4 con N3 y M0. El tumor es T1b y la estación subcarinal es N2a."
    },
    "src": "IASLC · Tabla de grupos de estadio TNM pulmonar, 9.ª edición",
    "src_url": "https://www.iaslc.org/file/10870/download?token=ZdsZFnAS",
    "stem": "Según la novena edición TNM de cáncer pulmonar, un tumor de 2 cm sin invasión, con una única estación mediastínica subcarinal comprometida y sin metástasis, corresponde a T1b N2a M0. ¿En qué grupo de estadio anatómico se ubica?",
    "options": [
      "IIB",
      "IA",
      "IVB",
      "IIIC"
    ]
  },
  {
    "originalId": "febrero-2024:27",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Tras una diabetes gestacional se recomienda una PTOG con 75 g entre las semanas 4 y 12 posparto, con glucemia basal y a las dos horas e interpretación con criterios de población no embarazada. Tanto la semana 6 como la 8 están dentro del intervalo.",
    "o": {
      "A": "La glucemia basal aislada puede pasar por alto una alteración manifiesta sólo a las dos horas.",
      "B": "La carga de 50 g sin ayuno corresponde a una estrategia de tamizaje prenatal.",
      "C": "Esperar seis meses posterga la reclasificación inicial. La HbA1c también puede verse afectada por el recambio eritrocitario y la pérdida de sangre recientes."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 15, recomendación 15.30",
    "src_url": "https://doi.org/10.2337/dc26-s015",
    "stem": "Una paciente con diabetes gestacional consulta después del parto. Según la ADA, ¿qué estudio y qué intervalo se recomiendan para detectar diabetes o prediabetes persistentes?",
    "options": [
      "Sólo glucemia en ayunas a las seis semanas.",
      "Prueba de carga de 50 g sin ayuno entre las semanas 4 y 12.",
      "Esperar seis meses y solicitar únicamente HbA1c.",
      "PTOG con 75 g entre las semanas 4 y 12 posparto."
    ]
  },
  {
    "originalId": "febrero-2024:28",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Tras un traumatismo, la combinación de shock, disnea intensa, timpanismo y ausencia unilateral de murmullo vesicular obliga a descomprimir de inmediato un neumotórax a tensión. Con personal entrenado se realiza toracostomía abierta seguida de drenaje pleural.",
    "o": {
      "A": "Preparar una videotoracoscopía demoraría el alivio de la presión que está comprometiendo la circulación.",
      "B": "La radiografía puede confirmar el diagnóstico en un paciente estable. Aquí no debe preceder a la descompresión.",
      "D": "Esperar la ecografía prolongaría el shock obstructivo cuando el diagnóstico clínico exige actuar."
    },
    "src": "NICE NG39 · Major trauma, recomendaciones 1.4.1 y 1.4.2",
    "src_url": "https://www.nice.org.uk/guidance/ng39/resources/major-trauma-assessment-and-initial-management-pdf-1837400761285",
    "stem": "En guardia, tras un traumatismo torácico cerrado, un adulto presenta disnea intensa, TA 75/45 mmHg, ingurgitación yugular, timpanismo y ausencia de murmullo vesicular a derecha. Hay un equipo entrenado en toracostomía. ¿Qué conducta tiene prioridad?",
    "options": [
      "Videotoracoscopía diagnóstica.",
      "Radiografía antes de intervenir.",
      "Descompresión torácica inmediata seguida de drenaje pleural.",
      "Esperar la ecografía pleural."
    ]
  },
  {
    "originalId": "febrero-2024:29",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El inicio súbito de dolor testicular intenso en un adolescente orienta a torsión del cordón espermático y exige evaluación quirúrgica urgente. El signo de Prehn aislado carece de precisión para confirmarla o excluirla.",
    "o": {
      "A": "Un varicocele suele palparse como venas dilatadas del cordón. La trombosis es infrecuente y no es la primera sospecha en este cuadro.",
      "B": "Una hernia complicada suele asociarse a una masa inguinoescrotal irreducible. El dolor se localiza aquí en el testículo.",
      "C": "La orquiepididimitis suele comenzar de forma más gradual y puede acompañarse de síntomas urinarios o fiebre."
    },
    "src": "Irish Association for Emergency Medicine · Clinical Guideline: Testicular Torsion in Adults and Paediatrics",
    "src_url": "https://www.iaem.ie/wp-content/uploads/2022/08/Clinical-Guideline-Testicular-Torsion-in-Adults-and-Peadiatrics.pdf"
  },
  {
    "originalId": "febrero-2024:30",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Un pólipo pediculado resecable se extrae con asa en una pieza para valorar histología y margen. Con una cabeza de 25 mm se debe prever hemostasia del pedículo para reducir el riesgo de sangrado.",
    "o": {
      "B": "Esperar crecimiento retrasa el diagnóstico histológico de una lesión ya resecable y sintomática.",
      "C": "El seguimiento clínico deja sin tratar la posible fuente de sangrado y no aporta tejido.",
      "D": "La fotocoagulación destruiría tejido sin proporcionar una pieza íntegra para el análisis."
    },
    "src": "ESGE · Colorectal polypectomy and endoscopic mucosal resection, actualización 2024, pólipos pediculados",
    "src_url": "https://www.thieme-connect.de/products/ejournals/pdf/10.1055/a-2304-3219.pdf",
    "stem": "Varón de 72 años con rectorragia autolimitada. La colonoscopía muestra un pólipo sigmoideo pediculado de 25 mm, sin signos endoscópicos de invasión profunda y técnicamente resecable en bloque. ¿Cuál es la conducta más adecuada?"
  },
  {
    "originalId": "febrero-2024:31",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La colangiorresonancia permite buscar cálculos sin instrumentar la papila ni usar rayos X. La ecoendoscopía también es útil en riesgo intermedio, pero implica endoscopía.",
    "o": {
      "B": "La CPRE requiere endoscopía y habitualmente fluoroscopía. Se reserva principalmente para intervención terapéutica.",
      "C": "La colangiografía transhepática percutánea requiere punción y utiliza fluoroscopía.",
      "D": "La tomografía emplea radiación ionizante y puede pasar por alto cálculos pequeños."
    },
    "src": "ASGE · Role of endoscopy in choledocholithiasis, recomendación para probabilidad intermedia",
    "src_url": "https://www.asge.org/docs/default-source/guidelines/asge-guideline-on-the-role-of-endoscopy-in-the-evaluation-and-management-of-choledocholithiasis-2019-june-gie.pdf",
    "stem": "Paciente con probabilidad intermedia de coledocolitiasis sin colangitis. ¿Qué estudio permite evaluar la vía biliar sin endoscopia ni radiación ionizante?",
    "options": [
      "Colangiografía por resonancia nuclear magnética.",
      "Colangiopancreatografía retrógrada endoscópica.",
      "Colangiografía transparietal.",
      "Tomografía de abdomen con contraste oral y endovenoso."
    ]
  },
  {
    "originalId": "febrero-2024:32",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La videotoracoscopía permite ver la pleura y elegir las zonas que se biopsian. En un derrame recurrente, una citología negativa no descarta enfermedad pleural maligna.",
    "o": {
      "B": "La toracotomía permite inspeccionar y biopsiar, pero requiere una apertura quirúrgica mayor.",
      "C": "La biopsia percutánea puede dirigirse por imágenes, pero no permite inspección endoscópica de la cavidad.",
      "D": "La TC caracteriza el engrosamiento y orienta dónde tomar muestras, pero por sí sola no obtiene tejido."
    },
    "src": "British Thoracic Society · Quality Standard for Pleural Disease, biopsia pleural en derrame sin diagnóstico",
    "src_url": "https://www.brit-thoracic.org.uk/document-library/quality-standards/pleural-disease/bts-quality-standard-for-pleural-disease",
    "stem": "Derrame pleural exudativo recurrente con citología negativa. Se requiere inspeccionar directamente toda la superficie pleural accesible y obtener biopsias dirigidas. ¿Qué procedimiento mínimamente invasivo lo permite?",
    "options": [
      "Videotoracoscopia.",
      "Toracotomía.",
      "Punción biopsia pleural.",
      "TAC de tórax con contraste endovenoso."
    ]
  },
  {
    "originalId": "febrero-2024:33",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La anhedonia, el insomnio, la fatiga, la concentración disminuida, el aumento de peso y las ideas de muerte persisten más de dos semanas y afectan el funcionamiento. Corresponde evaluar el riesgo suicida aun cuando no exista un plan.",
    "o": {
      "A": "No refiere episodios de manía ni hipomanía que orienten a un trastorno bipolar.",
      "B": "El trastorno esquizoafectivo requiere síntomas psicóticos, incluso durante un período sin episodio afectivo mayor.",
      "C": "No hay delirios, alucinaciones ni desorganización que sustenten esquizofrenia."
    },
    "src": "Manual MSD profesional · Trastornos depresivos, criterios de episodio depresivo mayor",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-psiqui%C3%A1tricos/trastornos-del-estado-de-%C3%A1nimo/trastornos-depresivos?ruleredirectid=750",
    "stem": "Varón de 41 años con tres meses de pérdida de interés, insomnio, fatiga, dificultad para concentrarse, aumento significativo de peso e ideas recurrentes de muerte sin plan actual. Los síntomas son casi diarios y afectan su trabajo. No hay síntomas psicóticos, antecedentes de manía o hipomanía, consumo de sustancias ni otra causa médica identificada. ¿Qué diagnóstico explica mejor el cuadro?"
  },
  {
    "originalId": "febrero-2024:34",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Una glucemia plasmática en ayunas de 138 mg/dL supera el umbral de 126. En una persona asintomática con una sola determinación se requiere confirmación. Repetir la glucemia plasmática en ayunas es una forma válida de obtenerla.",
    "o": {
      "A": "Los hábitos saludables son pertinentes, pero con un solo resultado y sin hiperglucemia inequívoca todavía no se confirma diabetes.",
      "B": "Una glucemia capilar domiciliaria aislada no sustituye la confirmación diagnóstica de laboratorio.",
      "D": "Indicar metformina como tratamiento de una diabetes ya confirmada se adelanta al segundo resultado diagnóstico."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 2, confirmación diagnóstica",
    "src_url": "https://doi.org/10.2337/dc26-S002?trk=article-ssr-frontend-pulse_little-text-block",
    "stem": "Mujer de 45 años, asintomática, con IMC de 32 kg/m². La única medición diagnóstica disponible es una glucemia plasmática de laboratorio de 138 mg/dL tras ocho horas de ayuno. ¿Cuál de estas conductas permite confirmar el diagnóstico?",
    "options": [
      "Comunicar diagnóstico definitivo e iniciar cambios en los hábitos.",
      "Confirmarlo sólo con una medición capilar domiciliaria.",
      "Repetir sin demora la glucemia plasmática en ayunas en el laboratorio.",
      "Comunicar diagnóstico definitivo e iniciar metformina."
    ]
  },
  {
    "originalId": "febrero-2024:35",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Una cohorte prospectiva mide la exposición en participantes libres del desenlace y registra los casos nuevos durante el seguimiento. Esto establece el orden temporal y permite comparar incidencias entre expuestos y no expuestos.",
    "o": {
      "A": "En casos y controles se selecciona por desenlace y se reconstruye la exposición. No es el seguimiento prospectivo descripto.",
      "B": "En una cohorte observacional el investigador registra la exposición sin asignarla al azar.",
      "D": "Un estudio transversal mide exposición y desenlace en un corte temporal. Ajustar por confusores no recupera por sí solo la secuencia temporal."
    },
    "src": "CDC · Unit II, Analytic Epidemiology, diseño de cohortes",
    "src_url": "https://stacks.cdc.gov/view/cdc/11226/cdc_11226_DS1.pdf",
    "stem": "Se quiere medir la incidencia de enfermedad en personas inicialmente libres de ella, clasificadas según una exposición observada al inicio. ¿Qué diseño permite documentar de forma directa que la exposición se registró antes del desenlace?"
  },
  {
    "originalId": "febrero-2024:36",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La finalidad que pregunta el caso es detectar un cáncer colorrectal antes de que produzca síntomas. Ese diagnóstico precoz es prevención secundaria. La eventual resección de adenomas también puede prevenir casos futuros de cáncer.",
    "o": {
      "A": "La prevención terciaria busca reducir secuelas de una enfermedad ya establecida. No se describe cáncer diagnosticado.",
      "C": "La prevención cuaternaria procura evitar intervenciones innecesarias y no define el objetivo de detección precoz.",
      "D": "La prevención primaria evita la aparición de enfermedad. Aquí se pregunta por la búsqueda de cáncer ya presente en una persona asintomática."
    },
    "src": "National Cancer Institute · Screening Tests to Detect Colorectal Cancer and Polyps, personas con riesgo aumentado",
    "src_url": "https://www.cancer.gov/types/colorectal/screening-fact-sheet"
  },
  {
    "originalId": "febrero-2024:37",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Al no considerar dejar de fumar en los próximos seis meses, se encuentra en precontemplación. Conviene dar consejo breve personalizado, explorar qué le preocupa de dejar el cigarrillo y retomar el tema en otro control.",
    "o": {
      "A": "Indicar de entrada tres parches sin acordar un objetivo ni evaluar dependencia no responde a la disposición que expresa.",
      "B": "Reconocer un daño no basta para clasificarlo como contemplativo. Dice que no considera dejar en los próximos seis meses.",
      "D": "Un parche como única intervención omite el consejo y la exploración motivacional que necesita en esta consulta."
    },
    "src": "Ministerio de Salud de la Nación · Algoritmo para la cesación tabáquica, consejo breve e intervención motivacional",
    "src_url": "https://www.fmed.uba.ar/sites/default/files/2024-12/GPC%20Tabaco%20breve.pdf",
    "stem": "Un hombre de 35 años que fuma consulta por un apto laboral. Sabe que fumar le hace mal y dice que no considera dejarlo en los próximos seis meses. Según el modelo de Prochaska, ¿en qué etapa está y qué intervención inicial corresponde?"
  },
  {
    "originalId": "febrero-2024:38",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La gingivorragia persistente en un caso compatible con dengue es un signo de alarma. Requiere internación con vigilancia de perfusión, diuresis y hematocrito, e hidratación según evolución. El recuento plaquetario inicial no descarta progresión.",
    "o": {
      "A": "El control diferido en domicilio no permite detectar a tiempo deterioro durante la fase crítica.",
      "B": "No hay shock, sangrado grave ni disfunción orgánica que exijan terapia intensiva de entrada.",
      "C": "La confirmación etiológica puede solicitarse, pero no corresponde dar el alta mientras presenta un signo de alarma."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento de dengue, signos de alarma",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vb_1012025.pdf",
    "stem": "Varón de 68 años con diabetes y viaje reciente a Misiones durante un brote de dengue. Al bajar la fiebre presenta gingivorragia espontánea persistente de escasa cuantía. Está normotenso, bien perfundido, sin dificultad respiratoria ni disfunción orgánica. Plaquetas 160.000/mm³. ¿Qué nivel de atención corresponde?"
  },
  {
    "originalId": "febrero-2024:39",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La evolución subaguda con tos seca, hipoxemia e infiltrados intersticiales bilaterales en VIH avanzado orienta a neumonía por P. jirovecii. Se indica trimetoprima-sulfametoxazol por 21 días y, con PaO₂ de 67 mmHg en aire ambiente, corticoide adyuvante precoz, idealmente dentro de las primeras 72 horas.",
    "o": {
      "B": "La amoxicilina con clavulánico no es activa contra Pneumocystis.",
      "C": "Amoxicilina con ciprofloxacina no trata esta infección oportunista ni cubre la indicación de corticoide por hipoxemia.",
      "D": "La levofloxacina puede utilizarse en determinadas neumonías bacterianas, pero carece de eficacia frente a Pneumocystis."
    },
    "src": "NIH · Guidelines for Opportunistic Infections in Adults and Adolescents With HIV, Pneumocystis Pneumonia",
    "src_url": "https://clinicalinfo.hiv.gov/sites/clinicalinfo/files/guidelines/documents/adult-adolescent-oi/pneumocystis-pneumonia-adult-adolescent-oi.pdf",
    "stem": "Paciente con VIH sin tratamiento, CD4 de 65/µL, tres semanas de disnea progresiva, tos seca e infiltrados intersticiales bilaterales. La PaO₂ es de 67 mmHg en aire ambiente a nivel del mar. Ante la sospecha de neumonía por Pneumocystis, ¿qué tratamiento corresponde iniciar?",
    "options": [
      "Trimetoprima-sulfametoxazol más corticoide sistémico adyuvante.",
      "Amoxicilina con ácido clavulánico.",
      "Amoxicilina más ciprofloxacina.",
      "Levofloxacina."
    ]
  },
  {
    "originalId": "febrero-2024:40",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En enfermedad renal crónica con albuminuria A3, un IECA o un ARA II reduce la albuminuria y el riesgo de progresión. Se controlan presión, creatinina y potasio dentro de las dos a cuatro semanas de iniciar o aumentar la dosis.",
    "o": {
      "A": "Un betabloqueante puede tener indicación cardíaca, pero no sustituye el beneficio renal del bloqueo del sistema renina-angiotensina en A3.",
      "B": "Combinar IECA y ARA II aumenta el riesgo de lesión renal aguda e hiperpotasemia y debe evitarse.",
      "C": "Un calcioantagonista puede ayudar a alcanzar el objetivo tensional, pero como monoterapia omite el bloqueo indicado por la albuminuria marcada."
    },
    "src": "KDIGO 2024 · CKD Guideline, recomendaciones 3.6 y control del bloqueo del sistema renina-angiotensina",
    "src_url": "https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf",
    "stem": "Paciente hipertenso con enfermedad renal crónica y albuminuria A3 persistente, sin hiperpotasemia. ¿Cuál es la estrategia con beneficio renal específico?",
    "options": [
      "Betabloqueante como única opción",
      "Combinar un IECA y un ARA II",
      "Calcioantagonista como única medida",
      "Un IECA o un ARA II con control de creatinina y potasio"
    ]
  },
  {
    "originalId": "febrero-2024:41",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La tira positiva obliga a cuantificar proteinuria, por ejemplo con la relación proteína/creatinina en una muestra aislada. A las 36 semanas se evalúan síntomas, función renal y hepática, plaquetas y bienestar fetal. Si se confirma preeclampsia estable sin criterios para finalizar antes, se planifica el nacimiento desde las 37 semanas.",
    "o": {
      "B": "La presión no está en rango grave. Sin compromiso materno o fetal no se indica cesárea urgente ni sulfato de magnesio de rutina.",
      "C": "Una tira positiva aislada no justifica sulfato de magnesio. Omitir la evaluación fetal dejaría incompleta la valoración.",
      "D": "A las 36 semanas, en ausencia de deterioro, la tira reactiva por sí sola no obliga a inducir de inmediato."
    },
    "src": "NICE NG133 · Hypertension in pregnancy, evaluación de proteinuria y tabla 3 de momento del nacimiento",
    "src_url": "https://www.nice.org.uk/guidance/ng133/resources/hypertension-in-pregnancydiagnosis-and-management-pdf-66141717671365",
    "stem": "Primigesta de 36 semanas con hipertensión gestacional tratada, TA 140/90 mmHg y proteinuria 2+ en tira reactiva. Está asintomática, sin signos clínicos de gravedad y con movimientos fetales conservados. Durante la evaluación obstétrica, ¿cuál es la conducta inicial más adecuada?",
    "options": [
      "Evaluar a la madre y al feto, solicitar plaquetas, creatinina y hepatograma, y cuantificar la proteinuria con relación proteína/creatinina.",
      "Realizar cesárea urgente y administrar sulfato de magnesio.",
      "Administrar sulfato de magnesio por la tira positiva y omitir la evaluación fetal.",
      "Inducir de inmediato sólo por el resultado de la tira."
    ]
  },
  {
    "originalId": "febrero-2024:42",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Una lesión esplénica aislada de bajo grado en un paciente estable, sin peritonitis ni sangrado activo, permite manejo no operatorio con vigilancia clínica, signos vitales y hemoglobina seriada. En bajo grado se repiten imágenes si la evolución lo justifica.",
    "o": {
      "A": "Un hematoma subcapsular pequeño y no complicado no requiere drenaje percutáneo.",
      "B": "La esplenectomía urgente se reserva para situaciones como inestabilidad persistente o fracaso del manejo conservador.",
      "C": "La TC ya documentó una lesión de bajo grado sin extravasación. La laparotomía sistemática agregaría riesgo sin indicación."
    },
    "src": "WSES · Follow-up strategies for patients with splenic trauma managed non-operatively, consenso 2022",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9560023/",
    "stem": "Tras un traumatismo abdominal cerrado, un adulto está estable y sin peritonismo. La TC con contraste muestra sólo un hematoma esplénico subcapsular grado I sin extravasación ni lesión vascular. El hospital puede monitorizarlo e intervenir si se deteriora. ¿Cuál es la conducta inicial?",
    "options": [
      "Drenaje percutáneo del hematoma.",
      "Esplenectomía de urgencia.",
      "Laparotomía sistemática para evacuar el hematoma.",
      "Manejo no operatorio con controles clínicos y de hemoglobina, e imágenes según evolución."
    ]
  },
  {
    "originalId": "febrero-2024:43",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El coágulo adherente sobre el lecho ulceroso se clasifica como Forrest IIb. El estado hemodinámico y la presentación con melena no cambian la categoría endoscópica.",
    "o": {
      "A": "Forrest IIc corresponde a una mancha plana pigmentada, sin el relieve de un coágulo adherente.",
      "B": "Forrest III describe una úlcera con base limpia, sin estigmas de hemorragia reciente.",
      "D": "Forrest Ia implica sangrado arterial activo en chorro, ausente en esta endoscopía."
    },
    "src": "ESGE · Guía de hemorragia digestiva alta por úlcera péptica, actualización 2026, clasificación de Forrest",
    "src_url": "https://www.esge.com/assets/downloads/pdfs/guidelines/2026_a-2863-8314.pdf"
  },
  {
    "originalId": "febrero-2024:44",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La lesión livedoide con centro violáceo, halo pálido y posterior necrosis tras un contacto domiciliario orienta a loxoscelismo cutáneo. Sin identificación del ejemplar, el diagnóstico es presuntivo.",
    "o": {
      "A": "Phoneutria suele causar dolor local inmediato e intenso y manifestaciones autonómicas. La placa livedoide evolutiva favorece Loxosceles.",
      "C": "Latrodectus se asocia con dolor muscular, contracturas y sudoración, más que con necrosis cutánea progresiva.",
      "D": "Steatoda puede producir dolor local y síntomas semejantes a un latrodectismo leve. La placa dermonecrótica orienta a otro género."
    },
    "src": "Ministerio de Salud de la Nación · Guía de prevención, diagnóstico, tratamiento y vigilancia epidemiológica de los envenenamientos por arañas, loxoscelismo",
    "src_url": "https://salud.neuquen.gob.ar/wp-content/uploads/2024/09/Aranas-MSAL-Nacion.pdf",
    "stem": "En Buenos Aires, una persona siente una picadura al ponerse un guante guardado y observa salir una araña que no logra capturar. En las horas siguientes aparece una placa dolorosa violácea con halo pálido que evoluciona a necrosis. ¿Qué araña se sospecha principalmente?"
  },
  {
    "originalId": "febrero-2024:45",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La disfagia favorece aspiración. La aparición progresiva de fiebre, tos purulenta y una consolidación en un segmento dependiente tres días después apoya neumonía aspirativa. La neumonitis química suele presentarse de forma más brusca tras aspirar contenido gástrico.",
    "o": {
      "B": "Un tromboembolismo puede causar disnea y fiebre, pero explica peor la expectoración purulenta y el infiltrado dependiente después de la aspiración.",
      "C": "El neumotórax muestra aire pleural con colapso pulmonar. No suele producir una consolidación infecciosa dependiente.",
      "D": "El edema cardiogénico suele asociarse a congestión bilateral. La secuencia tras aspiración y la tos purulenta favorecen infección focal."
    },
    "src": "British Thoracic Society · Clinical statement on aspiration pneumonia, diagnóstico clínico y por imágenes",
    "src_url": "https://www.brit-thoracic.org.uk/document-library/clinical-statements/aspiration-pneumonia/bts-clinical-statement-on-aspiration-pneumonia/",
    "stem": "Paciente con disfagia que tres días después de aspirar alimento presenta fiebre, tos purulenta y un nuevo infiltrado en un segmento pulmonar dependiente. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Neumonía por aspiración",
      "TEP",
      "Neumotórax",
      "Edema cardiogénico"
    ]
  },
  {
    "originalId": "febrero-2024:46",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Ante hiperpotasemia con cambios electrocardiográficos, el calcio EV estabiliza rápidamente la membrana miocárdica y reduce el riesgo de arritmia. Su efecto es transitorio y se necesitan medidas adicionales para bajar la potasemia.",
    "o": {
      "A": "La insulina con glucosa y los agonistas beta-2 favorecen la entrada de potasio a la célula. El calcio no produce ese desplazamiento.",
      "B": "El gluconato de calcio no quela potasio ni induce su eliminación hepática.",
      "D": "La protección cardíaca ocurre sin aumentar la excreción renal de potasio."
    },
    "src": "Royal Children’s Hospital Melbourne · Clinical Practice Guidelines, Hyperkalaemia",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/hyperkalaemia/",
    "stem": "Un chico de 5 años con enfermedad renal crónica presenta palpitaciones, potasemia de 6,8 mmol/L y ondas T picudas de aparición reciente. Se inicia gluconato de calcio EV bajo monitorización. ¿Qué efecto inmediato se busca?",
    "options": [
      "Desplazar potasio al espacio intracelular.",
      "Quelarlo para favorecer su eliminación hepática.",
      "Antagonizar el efecto de la hiperpotasemia sobre la membrana miocárdica.",
      "Quelarlo para favorecer su eliminación renal."
    ]
  },
  {
    "originalId": "febrero-2024:48",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor vertebral progresivo acompañado de fiebre obliga a investigar infección vertebral y discal. La RM detecta cambios tempranos y permite evaluar extensión epidural aunque la radiografía inicial sea normal.",
    "o": {
      "B": "Una fractura por compresión puede doler, pero no explica bien la fiebre. La TC dirigida sólo a buscar aplastamiento no evalúa tan bien una infección temprana.",
      "C": "Una metástasis es un diferencial, pero la gammagrafía no es el primer estudio para la asociación de fiebre y dolor vertebral reciente.",
      "D": "La hiperostosis suele ser crónica. Una segunda radiografía simple no permite descartar una espondilodiscitis inicial."
    },
    "src": "IDSA · Native Vertebral Osteomyelitis in Adults, recomendaciones 1 y 8",
    "src_url": "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/"
  },
  {
    "originalId": "febrero-2024:49",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La dobutamina no se usa de rutina como primera medida ante hipotensión séptica. Se considera si persiste hipoperfusión con disfunción cardíaca pese a volumen y presión adecuados. En esta paciente se inician antimicrobianos y reanimación sin demora, con noradrenalina si requiere vasopresor.",
    "o": {
      "A": "Corresponde tomar hemocultivos cuanto antes, idealmente antes del antibiótico si no retrasa su administración.",
      "B": "Los cristaloides forman parte de la reanimación inicial con reevaluación de perfusión y tolerancia.",
      "D": "El lactato ayuda a valorar hipoperfusión y respuesta al tratamiento desde el inicio."
    },
    "src": "Surviving Sepsis Campaign 2026 · Manejo de sepsis y shock séptico en adultos",
    "src_url": "https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"
  },
  {
    "originalId": "febrero-2024:50",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La regurgitación sistólica hacia la aurícula derecha genera ondas yugulares v o c-v prominentes. Su soplo holosistólico en el borde esternal inferior aumenta al inspirar por el incremento del retorno venoso derecho.",
    "o": {
      "A": "La estenosis aórtica produce un soplo sistólico eyectivo que suele irradiar a las carótidas.",
      "B": "La insuficiencia pulmonar genera un soplo diastólico, no holosistólico.",
      "C": "La regurgitación mitral se escucha mejor en el ápex y puede irradiar a la axila. No explica las ondas yugulares prominentes."
    },
    "src": "Manual MSD profesional · Insuficiencia tricuspídea, signos y síntomas",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-cardiovasculares/enfermedades-valvulares/insuficiencia-tricusp%C3%ADdea"
  },
  {
    "originalId": "febrero-2024:51",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La reticulocitosis, el aumento de bilirrubina indirecta y la caída de haptoglobina orientan a hemólisis. La antiglobulina directa detecta inmunoglobulina o complemento fijados a los glóbulos rojos del paciente.",
    "o": {
      "A": "Los anticuerpos anti-ADN ayudan a evaluar lupus, pero no demuestran sensibilización del eritrocito.",
      "B": "El dosaje de B12 evalúa una causa de anemia megaloblástica, no la presencia de anticuerpos sobre los eritrocitos.",
      "C": "Los anticuerpos antinucleares pueden orientar a una enfermedad autoinmune, pero no identifican por sí mismos hemólisis inmunitaria."
    },
    "src": "Manual MSD profesional · Generalidades sobre la anemia hemolítica, prueba de antiglobulina directa",
    "src_url": "https://www.msdmanuals.com/es/professional/hematolog%C3%ADa/anemias-causadas-por-hem%C3%B3lisis/generalidades-sobre-la-anemia-hemol%C3%ADtica?autoredirectid=49481",
    "stem": "Paciente con anemia, reticulocitosis, bilirrubina indirecta elevada y haptoglobina baja. ¿Qué prueba identifica inmunoglobulina o complemento adheridos al eritrocito?",
    "options": [
      "Anticuerpos anti-DNA.",
      "Vitamina B12.",
      "Anticuerpos antinucleares.",
      "Test de Coombs directa."
    ]
  },
  {
    "originalId": "febrero-2024:52",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En un incendio en un ambiente cerrado, la alteración neurológica, la hipotensión y un lactato ≥10 mmol/L apoyan intoxicación por cianuro. La hidroxocobalamina EV capta el cianuro y se agrega al oxígeno al 100 % y al sostén vital sin esperar la confirmación.",
    "o": {
      "A": "La cámara hiperbárica puede considerarse en ciertos casos de intoxicación por monóxido de carbono, pero no neutraliza el cianuro.",
      "B": "Reducir el oxígeno al 50 % es inadecuado ante posible exposición concomitante a monóxido de carbono y no aporta el antídoto.",
      "C": "Los líquidos pueden contribuir al sostén hemodinámico, pero no revierten el bloqueo de la respiración celular por cianuro."
    },
    "src": "EMA · Cyanokit, ficha técnica, sección 4.4: inhalación de humo",
    "src_url": "https://www.ema.europa.eu/en/documents/product-information/cyanokit-epar-product-information_en.pdf",
    "stem": "Tras un incendio en un ambiente cerrado con combustión de poliuretano, un adulto presenta hollín en la boca, confusión, hipotensión y lactato plasmático de 12 mmol/L. Mientras recibe oxígeno al 100 % y soporte vital, ¿qué tratamiento específico corresponde agregar ante la sospecha de intoxicación por cianuro?"
  },
  {
    "originalId": "febrero-2024:53",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Después de la primera descarga se reinicia RCP de inmediato, comenzando por compresiones. Se minimiza la pausa y se reevalúa el ritmo después de dos minutos, salvo signos claros de retorno de circulación.",
    "o": {
      "B": "La amiodarona se reserva para FV o TV sin pulso refractaria a descargas. Una dosis de 150 mg no sustituye la RCP inmediata.",
      "C": "En la secuencia de la AHA para ritmo desfibrilable se incorpora adrenalina después de la segunda descarga. Tener vía venosa no modifica la prioridad tras la primera.",
      "D": "La atropina no está indicada en el paro por fibrilación ventricular."
    },
    "src": "American Heart Association 2025 · Adult Cardiac Arrest Algorithm, rama FV/TV sin pulso",
    "src_url": "https://professional.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-CA-250527.pdf",
    "stem": "Una mujer de 22 años presenta fibrilación ventricular sin pulso. Se administra la primera descarga y ya tiene acceso venoso. Sin signos de retorno de la circulación, ¿qué corresponde hacer inmediatamente según el algoritmo de la AHA?",
    "options": [
      "Retomar RCP inmediatamente durante dos minutos.",
      "Administrar 150 mg de amiodarona intravenosa.",
      "Administrar 1 mg de adrenalina intravenosa.",
      "Administrar 7 mg de atropina intravenosa."
    ]
  },
  {
    "originalId": "febrero-2024:54",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El colgajo corresponde a una disección. Toda disección que compromete la aorta ascendente se clasifica como Stanford A, aunque se extienda al arco o el desgarro de entrada esté en otro segmento.",
    "o": {
      "A": "Un pseudoaneurisma es una rotura contenida que se comunica con la luz. No se define por un colgajo que divide dos luces.",
      "C": "Una úlcera penetrante atraviesa una placa aterosclerótica hacia la media. La imagen descripta es un colgajo de disección.",
      "D": "El hematoma intramural típico engrosa la pared aórtica sin un colgajo visible que separe luces."
    },
    "src": "ACC/AHA · Guideline for the Diagnosis and Management of Aortic Disease, clasificación anatómica de la disección",
    "src_url": "https://www.ahajournals.org/doi/pdf/10.1161/CIR.0000000000001106",
    "stem": "La angio-TC demuestra un colgajo de disección en aorta ascendente que se extiende al arco. ¿Cómo se clasifica?",
    "options": [
      "Pseudoaneurisma de aorta.",
      "Disección de aorta tipo A de Stanford.",
      "Úlcera penetrante arteriosclerótica.",
      "Hematoma intramural maligno."
    ]
  },
  {
    "originalId": "febrero-2024:55",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El trabajo en contacto con agua dulce en el delta, la fiebre con mialgias y la sufusión conjuntival orientan a leptospirosis. La elevación de creatinina y CPK y la hematuria refuerzan la sospecha.",
    "o": {
      "A": "Faltan antecedentes de exposición en una zona de transmisión de malaria. El compromiso conjuntival y renal tras contacto con agua dulce favorece leptospirosis.",
      "B": "El dengue también causa fiebre y mialgias, pero no se describen datos de dengue grave. La leucocitosis neutrofílica y el contexto de exposición orientan a otra causa.",
      "D": "La fiebre hemorrágica argentina es un diferencial regional. La leucopenia y la trombocitopenia tempranas serían más características que esta leucocitosis con plaquetas conservadas."
    },
    "src": "Ministerio de Salud de la Nación · Guía para el equipo de salud: leptospirosis, sospecha clínica",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000489cnt-guia-medica-leptospirosis.pdf"
  },
  {
    "originalId": "febrero-2024:56",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La diarrea persistente y fétida tras ingerir agua no potable, con quistes de Giardia en materia fecal, indica giardiasis sintomática. Entre las opciones propuestas, el metronidazol por vía oral tiene actividad contra el protozoo.",
    "o": {
      "A": "La vancomicina parenteral se dirige a bacterias grampositivas, no a Giardia.",
      "B": "La ciprofloxacina puede usarse en determinadas diarreas bacterianas. No erradica Giardia.",
      "D": "La vancomicina oral se usa principalmente en infección intestinal por C. difficile y carece de indicación para este parásito."
    },
    "src": "CDC · Patient Care for Giardia Infection, opciones terapéuticas",
    "src_url": "https://www.cdc.gov/giardia/hcp/clinical-care/"
  },
  {
    "originalId": "febrero-2024:57",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Con CD4 de 50 células/µL, las convulsiones y las lesiones múltiples con realce en anillo, edema y compromiso de ganglios basales sugieren encefalitis toxoplásmica. La imagen orienta el diagnóstico presuntivo, pero no es exclusiva.",
    "o": {
      "B": "La meningococemia suele producir sepsis aguda y puede acompañarse de meningitis o púrpura. No es la explicación típica de múltiples lesiones anulares.",
      "C": "Pneumocystis jirovecii causa principalmente neumonía. Las lesiones focales encefálicas múltiples no son su presentación habitual.",
      "D": "La encefalitis herpética suele comprometer regiones temporales y no suele formar múltiples lesiones anulares en ganglios basales."
    },
    "src": "NIH · Toxoplasma gondii Encephalitis, guías de infecciones oportunistas en adultos y adolescentes con VIH",
    "src_url": "https://clinicalinfo.hiv.gov/sites/clinicalinfo/files/guidelines/documents/adult-adolescent-oi/toxoplasma-gondii-encephalitis-adult-adolescent-oi.pdf?v=1795102723"
  },
  {
    "originalId": "febrero-2024:58",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La pielonefritis durante el embarazo requiere manejo inicial hospitalario. La ceftriaxona EV es una opción empírica en una paciente sin alergia grave ni riesgo identificado de resistencia. Se toma urocultivo y se ajusta según sensibilidad.",
    "o": {
      "A": "La doxiciclina oral no es tratamiento empírico apropiado para pielonefritis gestacional.",
      "B": "La amikacina se reserva para situaciones seleccionadas según sensibilidad y riesgo. No es preferible a una cefalosporina adecuada en este escenario.",
      "D": "La ciprofloxacina no es de primera elección en el embarazo cuando se dispone de un betalactámico activo."
    },
    "src": "Consenso Argentino Intersociedades de Infección Urinaria · Pielonefritis en el embarazo, Medicina (B Aires) 2020",
    "src_url": "https://smiba.org.ar/downloads/cursos2024/infectologia_03.pdf",
    "stem": "Gestante de 14 semanas con pielonefritis aguda de adquisición comunitaria que se interna. Está estable, sin alergias ni antecedentes de microorganismos resistentes. Tras tomar urocultivo, ¿cuál de estos antibióticos es apropiado como tratamiento empírico inicial?"
  },
  {
    "originalId": "febrero-2024:59",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Una infección ótica con primera convulsión y déficit focal obliga a buscar extensión intracraneal, incluido un absceso. La RM con difusión es preferible. Si no está disponible de inmediato, corresponde TC con contraste urgente y evaluación hospitalaria especializada.",
    "o": {
      "A": "Los corticoides no sustituyen la investigación de la lesión intracraneal. Se reservan para indicaciones concretas como edema grave con efecto de masa.",
      "B": "La convulsión y el déficit focal hacen insegura una derivación ambulatoria.",
      "C": "Agregar vancomicina por presunta resistencia neumocócica sin estudiar la complicación no explica ni resuelve los signos neurológicos."
    },
    "src": "ESCMID · Guidelines on diagnosis and treatment of brain abscess in children and adults, neuroimagen",
    "src_url": "https://doi.org/10.1016/j.cmi.2023.08.016",
    "stem": "Mujer de 65 años con diabetes, fiebre, otalgia y otorrea persistentes. Durante la evaluación presenta una primera convulsión y luego un déficit facial central. Tras estabilizarla se sospecha una complicación intracraneal de la infección ótica. No hay RM disponible de inmediato. ¿Qué conducta diagnóstica tiene prioridad?",
    "options": [
      "Agregar corticoides sin solicitar imágenes.",
      "Derivar a consultorio de otorrinolaringología.",
      "Agregar vancomicina por presunto neumococo resistente como única conducta.",
      "Solicitar TC de encéfalo con contraste de urgencia para buscar un absceso u otra complicación."
    ]
  },
  {
    "originalId": "febrero-2024:60",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El drenaje de 400 mL/h durante cuatro horas suma 1.600 mL y supera el criterio de sangrado persistente de más de 200 mL/h durante tres horas. Se requiere evaluación quirúrgica inmediata para control de la hemorragia mientras continúa la reanimación.",
    "o": {
      "A": "Un hematocrito aislado puede subestimar la pérdida aguda y no debe demorar el control del sangrado.",
      "B": "Clampear el tubo retiene sangre y aire en el tórax y no controla el vaso lesionado.",
      "C": "La transfusión puede ser necesaria durante la reanimación, pero una unidad aislada no detiene la hemorragia."
    },
    "src": "WSES–AAST · Thoracic trauma guidelines, hemotórax y criterios de intervención, 2025",
    "src_url": "https://link.springer.com/article/10.1186/s13017-025-00651-1",
    "stem": "Adulto con hemoneumotórax traumático y drenaje pleural permeable. Durante cuatro horas consecutivas salen 400 mL/h de sangre por el tubo. Además de continuar la reanimación, ¿qué conducta tiene prioridad?"
  },
  {
    "originalId": "febrero-2024:61",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El colon derecho tiene luz amplia y contenido más líquido. Sus tumores pueden sangrar de forma oculta durante meses y manifestarse por ferropenia antes de causar obstrucción. Esta asociación no permite localizar un tumor con certeza sin estudiar el colon.",
    "o": {
      "A": "En el colon izquierdo son más característicos el cambio del ritmo evacuatorio y los síntomas obstructivos, aunque también puede haber anemia.",
      "C": "Los tumores transversos también pueden sangrar. La presentación clásica con ferropenia aislada se asocia más al colon derecho.",
      "D": "El cáncer de recto suele dar rectorragia o tenesmo. La ferropenia por pérdida oculta no es su presentación más característica."
    },
    "src": "Manual MSD profesional · Colorectal Cancer, manifestaciones según localización",
    "src_url": "https://www.msdmanuals.com/professional/oncology/tumors-of-the-gastrointestinal-tract/colorectal-cancer?query=colorectal+cancer&ruleredirectid=742autoredirectid%3D37264",
    "stem": "En un adulto mayor con cáncer colorrectal, ¿qué localización se asocia clásicamente con anemia ferropénica por pérdida oculta crónica como primera manifestación, sin síntomas obstructivos?"
  },
  {
    "originalId": "febrero-2024:62",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El dolor que aumenta al retirar la mano tras la palpación sugiere irritación del peritoneo parietal. En un paciente con dolor agudo en fosa ilíaca derecha justifica evaluación quirúrgica urgente, entre otras causas por posible apendicitis.",
    "o": {
      "A": "Los vómitos pueden acompañar muchas causas de abdomen agudo y por sí solos no demuestran irritación peritoneal.",
      "C": "La leucocitosis es inespecífica y puede faltar incluso en una apendicitis.",
      "D": "La fiebre orienta a inflamación o infección, pero no identifica por sí sola compromiso peritoneal."
    },
    "src": "American Family Physician · Acute Abdominal Pain in Adults: Evaluation and Diagnosis, 2023",
    "src_url": "https://www.aafp.org/afp/2023/0600/acute-abdominal-pain-adults.pdf",
    "stem": "Adulto de 32 años con 12 horas de dolor intenso en fosa ilíaca derecha. ¿Cuál de estos hallazgos es un signo de irritación peritoneal que refuerza la necesidad de evaluación quirúrgica urgente?"
  },
  {
    "originalId": "febrero-2024:63",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En un embarazo de bajo riesgo sin diabetes diagnosticada previamente, la ventana habitual para la PTOG con 75 g es entre las semanas 24 y 28, cuando aumenta la resistencia a la insulina.",
    "o": {
      "A": "Entre las semanas 18 y 22 todavía no se alcanzó la ventana habitual para esta prueba.",
      "B": "La evaluación glucémica temprana puede detectar diabetes preexistente, pero no reemplaza la PTOG habitual de las semanas 24 a 28.",
      "D": "Si se perdió la oportunidad puede evaluarse más tarde. Las semanas 30 a 36 no son el intervalo programado de primera elección."
    },
    "src": "Ministerio de Salud de la Nación · Protocolo de diagnóstico de diabetes gestacional, PTOG de 75 g",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-08/Protocolo_de_Diabetes_Gestacional_2023.pdf"
  },
  {
    "originalId": "febrero-2024:64",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En una puérpera RhD negativa no sensibilizada con recién nacido RhD positivo, la inmunoglobulina anti-D se administra cuanto antes, idealmente dentro de las primeras 72 horas. Si se omitió ese plazo corresponde consultar el protocolo de administración tardía.",
    "o": {
      "A": "Administrarla a las 48 horas es adecuado, pero 48 horas no es el límite de la ventana recomendada.",
      "C": "Puede administrarse en las primeras dos horas. No es necesario considerar perdida la oportunidad al superarlas.",
      "D": "Dar la profilaxis el primer día es apropiado, pero el plazo habitual se extiende más allá de las 24 horas."
    },
    "src": "Ministerio de Salud de la Nación · Control prenatal, prevención de la isoinmunización RhD",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000158cnt-g02.control-prenatal.pdf",
    "stem": "Puérpera RhD negativa sin anticuerpos anti-D inmunes, con recién nacido RhD positivo. ¿Cuál es el límite superior de la ventana habitual recomendada para administrar la profilaxis anti-D posparto sin demora?"
  },
  {
    "originalId": "febrero-2024:65",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La doble viral contiene virus vivos atenuados de sarampión y rubéola. Está contraindicada durante la gestación. Si corresponde completar el esquema, se indica en el puerperio.",
    "o": {
      "A": "La vacuna antigripal inyectable inactivada está indicada durante el embarazo.",
      "B": "La vacuna inactivada contra hepatitis A puede administrarse si existe indicación por riesgo de exposición.",
      "D": "La vacuna contra hepatitis B es recombinante y el embarazo no contraindica iniciar o completar el esquema."
    },
    "src": "Ministerio de Salud de la Nación · Vacunas recomendadas para la mujer, embarazo y puerperio",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2023/07/rr_vacunas_recomendadas_para_la_mujer.pdf",
    "stem": "¿Cuál de estas formulaciones está contraindicada durante el embarazo?",
    "options": [
      "Vacuna antigripal inyectable inactivada.",
      "Vacuna inactivada contra hepatitis A.",
      "Vacuna doble viral contra sarampión y rubéola.",
      "Vacuna recombinante contra hepatitis B."
    ]
  },
  {
    "originalId": "febrero-2024:66",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La exposición rural en el sur santafesino, la fiebre con congestión conjuntival, las adenopatías, la leucopenia, la trombocitopenia y la eritrosedimentación muy baja orientan a fiebre hemorrágica argentina. Corresponde evaluar y notificar la sospecha de inmediato.",
    "o": {
      "B": "La leptospirosis también causa sufusión conjuntival, pero suele asociarse a mialgias intensas y puede comprometer riñón e hígado. El patrón hematológico y la zona orientan más a FHA.",
      "C": "Para fiebre amarilla se buscaría exposición en área de transmisión y compromiso hepático, ausentes en este relato.",
      "D": "El dengue también puede producir ambas citopenias. La actividad rural en la zona endémica de FHA y la eritrosedimentación muy baja obligan a priorizar esa sospecha sin descartar dengue sólo por el hemograma."
    },
    "src": "Ministerio de Salud de Santa Fe · Informe epidemiológico, semana 36 de 2025, fiebre hemorrágica argentina",
    "src_url": "https://www.santafe.gov.ar/index.php/web/content/download/282575/1462528/file/INFORME_EPIDEMIOLOGICO_SE36_2025.pdf"
  },
  {
    "originalId": "febrero-2024:67",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La dipirona o metamizol puede producir agranulocitosis idiosincrásica incluso después de exposiciones bien toleradas. Fiebre, odinofagia o úlceras mucosas durante su uso requieren suspenderla y solicitar evaluación urgente con hemograma.",
    "o": {
      "A": "El ketorolac requiere especial atención al sangrado digestivo y a la toxicidad renal. No es el fármaco de la alerta consultada.",
      "B": "El ibuprofeno puede producir efectos digestivos y renales. La revisión de la EMA se refiere específicamente al metamizol.",
      "D": "Celecoxib es un inhibidor selectivo de COX-2. El riesgo cardiovascular forma parte de su evaluación y no es el objeto de esta alerta."
    },
    "src": "EMA · Revisión de seguridad de metamizol, agranulocitosis, 2024",
    "src_url": "https://www.ema.europa.eu/en/documents/referral/metamizole-containing-medicinal-products-article-107i-referral-ema-recommends-measures-minimise-serious-outcomes-known-side-effect-painkiller-metamizole_en.pdf-0",
    "stem": "¿A qué analgésico se refiere la revisión de la EMA sobre el riesgo de agranulocitosis que puede comenzar durante el tratamiento o poco después de suspenderlo?"
  },
  {
    "originalId": "febrero-2024:68",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La esteatorrea y la falla de crecimiento sugieren insuficiencia pancreática. Sumadas a infecciones respiratorias recurrentes justifican medir cloruro en sudor obtenido por iontoforesis con pilocarpina. Un resultado ≥60 mmol/L en este contexto es compatible con fibrosis quística y requiere confirmación según el algoritmo diagnóstico.",
    "o": {
      "B": "El hemograma puede mostrar inflamación o anemia, pero no evalúa la función de CFTR.",
      "C": "La ecografía permite estudiar órganos abdominales y no mide el transporte de cloruro.",
      "D": "Los leucocitos fecales orientan a inflamación intestinal y no identifican la alteración del transporte iónico."
    },
    "src": "Sociedad Argentina de Pediatría · Guía de diagnóstico y tratamiento de pacientes con fibrosis quística, prueba del sudor",
    "src_url": "https://sap.org.ar/docs/pdf/consensos_guia-de-diagnostico-y-tratamiento-de-pacientes-con-fibrosis-quistica-actualizacion-114.pdf",
    "stem": "Lactante con esteatorrea, escasa ganancia de peso e infecciones respiratorias recurrentes. ¿Qué prueba funcional específica se usa ante sospecha de fibrosis quística?",
    "options": [
      "Determinación cuantitativa del cloruro en sudor",
      "Hemograma",
      "Ecografía abdominal",
      "Leucocitos fecales"
    ]
  },
  {
    "originalId": "febrero-2024:69",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Cuando se indica antibiótico en una otitis media aguda no complicada, la amoxicilina oral cubre el neumococo y es de primera elección si no hay alergia, amoxicilina reciente ni conjuntivitis purulenta.",
    "o": {
      "B": "La cefuroxima es una alternativa en situaciones seleccionadas, como determinadas alergias a penicilinas.",
      "C": "El clavulanato agrega cobertura frente a productores de betalactamasa y se reserva para escenarios como conjuntivitis purulenta concomitante o amoxicilina reciente.",
      "D": "La ceftriaxona parenteral puede considerarse si no tolera la vía oral o ante ciertos fracasos terapéuticos."
    },
    "src": "Ministerio de Salud de la Nación · Infecciones prevalentes en el primer nivel, otitis media aguda",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/infecciones-prevalentes_uni-1.pdf",
    "stem": "Chico de 18 meses con otitis media aguda bilateral confirmada por abombamiento timpánico. Tolera la vía oral, no tiene alergias, conjuntivitis purulenta ni uso de amoxicilina en los últimos 30 días. ¿Cuál es el antibiótico inicial de elección?"
  },
  {
    "originalId": "febrero-2024:70",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La ecografía es el estudio inicial para buscar litiasis y signos de inflamación vesicular. El hemograma y el perfil hepático complementan la evaluación de inflamación y colestasis.",
    "o": {
      "A": "El laboratorio aislado no permite ver cálculos, la pared de la vesícula ni la vía biliar.",
      "C": "La TC puede ser útil si la ecografía no aclara el cuadro o se sospechan complicaciones. No es el primer estudio dirigido en este caso.",
      "D": "La CPRE es invasiva y sirve principalmente para tratar obstrucción de la vía biliar. El cuadro no aporta indicación para realizarla de entrada."
    },
    "src": "ACR Appropriateness Criteria · Right Upper Quadrant Pain, sospecha de enfermedad biliar, imagen inicial",
    "src_url": "https://acsearch.acr.org/docs/69474/narrative/",
    "stem": "Mujer de 55 años, estable, con dolor persistente en hipocondrio derecho, vómitos y sospecha clínica de enfermedad biliar. No tiene ictericia ni signos peritoneales. ¿Qué evaluación inicial corresponde?",
    "options": [
      "Solicitar únicamente hemograma y perfil hepático.",
      "Solicitar laboratorio dirigido y ecografía hepatobiliar.",
      "Realizar TC abdominopélvica con contraste oral como primera imagen.",
      "Realizar una CPRE diagnóstica de entrada."
    ]
  },
  {
    "originalId": "febrero-2024:71",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El engrosamiento parietal apoya inflamación vesicular en el contexto clínico adecuado, sobre todo con Murphy ecográfico o líquido perivesicular. Aislado es inespecífico y también puede observarse en estados edematosos.",
    "o": {
      "A": "Varios cálculos demuestran litiasis, que puede ser asintomática y no implica inflamación aguda.",
      "B": "El diámetro de un cálculo por sí solo no establece colecistitis.",
      "D": "El barro biliar refleja estasis y también puede aparecer sin inflamación aguda."
    },
    "src": "Tokyo Guidelines 2018 · Diagnostic criteria and severity grading of acute cholecystitis, hallazgos por imágenes",
    "src_url": "https://doi.org/10.1002/jhbp.515"
  },
  {
    "originalId": "febrero-2024:72",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La TC abdominopélvica con contraste EV permite confirmar inflamación diverticular y buscar absceso, perforación u otra causa del dolor. No es necesario exigir contraste oral de rutina.",
    "o": {
      "B": "Una TC sin contraste puede servir si el contraste EV está contraindicado. En este caso la función renal es normal y se buscan complicaciones.",
      "C": "La colonoscopía durante la inflamación aguda aumenta el riesgo de perforación y no es el estudio inicial.",
      "D": "La ecografía renal estudia las vías urinarias y no permite caracterizar con la misma amplitud la enfermedad colónica y sus complicaciones."
    },
    "src": "ACR Appropriateness Criteria · Left Lower Quadrant Pain, variante 2, sospecha de diverticulitis",
    "src_url": "https://acsearch.acr.org/docs/69356/Narrative/",
    "stem": "Adulto no gestante con primer episodio de dolor intenso en fosa ilíaca izquierda y fiebre. Se sospecha diverticulitis y se necesita evaluar complicaciones. Está estable, tiene función renal normal y no tiene alergia al contraste. ¿Qué estudio por imágenes se prefiere?",
    "options": [
      "TC de abdomen y pelvis con contraste endovenoso.",
      "TC sin contraste por una supuesta insuficiencia renal.",
      "Colonoscopía urgente.",
      "Ecografía renal aislada."
    ]
  },
  {
    "originalId": "febrero-2024:73",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En un adenocarcinoma resecable del colon descendente sin metástasis se indica resección oncológica con evaluación ganglionar regional. La anatomía patológica define el estadio y orienta la necesidad de quimioterapia adyuvante, en particular si hay ganglios positivos.",
    "o": {
      "A": "La radioquimioterapia previa no es el tratamiento inicial habitual del cáncer de colon descendente localizado.",
      "B": "Esperar oclusión posterga una resección potencialmente curativa en un tumor ya diagnosticado.",
      "D": "La quimioterapia sola no constituye el tratamiento curativo estándar de este tumor localizado y resecable."
    },
    "src": "National Cancer Institute · Colon Cancer Treatment (PDQ), tratamiento por estadio",
    "src_url": "https://www.cancer.gov/types/colorectal/hp/colon-treatment-pdq"
  },
  {
    "originalId": "febrero-2024:74",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Se parte del desenlace: se eligen casos con la enfermedad y controles de la población que les dio origen. Luego se compara la exposición previa entre ambos grupos.",
    "o": {
      "A": "En el corte transversal se evalúan exposición y desenlace en un mismo período, habitualmente sin seleccionar participantes según enfermedad.",
      "B": "En un estudio ecológico la unidad de análisis es un grupo o población, no cada caso y control.",
      "D": "Una cohorte clasifica participantes por exposición y compara la aparición del desenlace."
    },
    "src": "Reference Manual on Scientific Evidence · Reference Guide on Epidemiology, case-control studies",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK621603/"
  },
  {
    "originalId": "febrero-2024:75",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Cuando el cólera produce síntomas, el cuadro típico es diarrea acuosa aguda. Puede ser profusa y causar deshidratación rápida. Muchas infecciones son asintomáticas o leves.",
    "o": {
      "B": "La sangre y el moco orientan más a diarrea inflamatoria o disentería que a la diarrea secretora del cólera.",
      "C": "La cefalea y las mialgias no son la manifestación cardinal de la infección intestinal sintomática.",
      "D": "El meningismo de inicio súbito requiere investigar compromiso meníngeo y no constituye la presentación típica del cólera."
    },
    "src": "ANMAT · Ficha técnica sobre cólera, manifestaciones clínicas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/anmat_ficha_tecnica_colera.pdf",
    "stem": "Durante un brote confirmado de cólera, ¿qué presentación clínica es característica de los pacientes que desarrollan enfermedad intestinal sintomática?"
  },
  {
    "originalId": "febrero-2024:76",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La prevención poblacional se apoya en controlar la infección del rodeo mediante medidas sanitarias veterinarias. La pasteurización y la protección al manipular animales o productos de parto reducen la exposición humana.",
    "o": {
      "B": "La transmisión habitual es zoonótica o alimentaria. El aislamiento respiratorio sistemático de pacientes no controla el reservorio.",
      "C": "Tratar a personas enfermas no interrumpe la infección del rodeo. Ceftriaxona sola durante 14 días tampoco es el esquema habitual de brucelosis humana.",
      "D": "Las vacunas de los programas ganaderos se aplican a animales. No existe una vacuna humana de uso rutinario para trabajadores."
    },
    "src": "SENASA · Brucelosis, prevención de la zoonosis en animales y personas",
    "src_url": "https://www.argentina.gob.ar/node/489356",
    "stem": "En una región ganadera con casos humanos de brucelosis, ¿qué estrategia de salud pública actúa sobre el reservorio y ayuda a prevenir nuevos casos?",
    "options": [
      "Control sanitario de la brucelosis en los animales, integrado con medidas de inocuidad alimentaria y protección laboral.",
      "Aislamiento respiratorio de todos los casos humanos.",
      "Tratamiento de los casos humanos con ceftriaxona durante 14 días como única estrategia.",
      "Vacunación antibrucélica rutinaria de trabajadores rurales."
    ]
  },
  {
    "originalId": "febrero-2024:77",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Las manos pueden transferir microorganismos entre pacientes, superficies y dispositivos. La higiene en los cinco momentos de la OMS incluye antes de tocar al paciente y después del contacto. Se realiza aun cuando se hayan usado guantes.",
    "o": {
      "B": "La limpieza ambiental es necesaria, pero no interrumpe por sí sola la transmisión a través de las manos del personal.",
      "C": "Fijar una frecuencia de limpieza no reemplaza la higiene al pasar de un paciente a otro o antes de una tarea aséptica.",
      "D": "Los guantes pueden contaminarse. Usarlos de rutina para todo examen no sustituye la higiene antes y después del contacto."
    },
    "src": "OMS · Los guantes no sustituyen a la higiene de las manos, 2025",
    "src_url": "https://www.who.int/es/news/item/05-05-2025-gloves-do-not-replace-hand-hygiene---reminder-from-who",
    "stem": "En una UTI, ¿qué práctica del equipo de salud es fundamental para prevenir la transmisión cruzada por contacto durante la atención?",
    "options": [
      "Higiene de manos en los momentos indicados, antes y después del contacto con cada paciente.",
      "Usar detergente y lavandina en superficies como única medida.",
      "Limpiar superficies cada cuatro horas como única medida.",
      "Examinar a cada paciente con guantes estériles y omitir la higiene de manos."
    ]
  },
  {
    "originalId": "febrero-2024:78",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La diabetes y la enfermedad cardiovascular son comorbilidades relevantes para valorar el riesgo y planificar el seguimiento de un paciente con dengue. La edad, el embarazo y las barreras de acceso también se evalúan, aunque no son comorbilidades.",
    "o": {
      "B": "El grupo sanguíneo y la lateralidad manual no definen este grupo clínico de riesgo.",
      "C": "La distancia al centro puede dificultar el seguimiento, pero constituye una barrera de acceso, no una comorbilidad.",
      "D": "La miopía corregida y una fractura antigua consolidada no son las enfermedades crónicas que destaca la guía para esta evaluación."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento de dengue, poblaciones de riesgo",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vc_1012025-652025.pdf",
    "stem": "Al evaluar a una persona con dengue, ¿qué par de comorbilidades se asocia con mayor riesgo de mala evolución y debe tenerse en cuenta al decidir su seguimiento?",
    "options": [
      "Diabetes y enfermedad cardiovascular.",
      "Grupo sanguíneo O y lateralidad zurda.",
      "Vivir lejos del centro de salud y carecer de transporte.",
      "Miopía corregida y antecedente de fractura consolidada."
    ]
  },
  {
    "originalId": "febrero-2024:79",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor abdominal intenso y sostenido, los vómitos persistentes y la acumulación clínica de líquido son signos de alarma. Pueden aparecer al descender la fiebre y requieren reevaluación inmediata del nivel de atención.",
    "o": {
      "B": "Cefalea y dolor retroocular son frecuentes durante la fase febril. Por sí solos no constituyen signos de alarma.",
      "C": "El exantema y el prurito pueden aparecer durante la evolución, incluso en la recuperación.",
      "D": "Las mialgias, las artralgias y la astenia son frecuentes y no equivalen por sí mismas a signos de alarma."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento de dengue, signos de alarma",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vc_1012025-652025.pdf",
    "stem": "Paciente con dengue al inicio de la defervescencia. ¿Cuál de estos conjuntos está integrado exclusivamente por signos de alarma?",
    "options": [
      "Dolor abdominal intenso y sostenido, vómitos persistentes y acumulación clínica de líquido.",
      "Cefalea y dolor retroocular aislados.",
      "Exantema y prurito sin otros hallazgos.",
      "Mialgias, artralgias y astenia aisladas."
    ]
  },
  {
    "originalId": "febrero-2024:80",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En el shock séptico se deben iniciar antimicrobianos empíricos de inmediato, idealmente dentro de la primera hora desde que se reconoce el cuadro. Se obtienen cultivos antes si esto no retrasa el tratamiento y se busca el foco en paralelo.",
    "o": {
      "A": "Los hemocultivos ayudan a identificar el patógeno y ajustar el esquema. No corresponde esperar su resultado para tratar el shock.",
      "C": "Los inotrópicos no reemplazan los antimicrobianos y se reservan para indicaciones hemodinámicas concretas.",
      "D": "Localizar y controlar el foco es importante, pero exigir identificación definitiva antes de tratar puede demorar una intervención urgente."
    },
    "src": "Surviving Sepsis Campaign · International Guidelines for Management of Sepsis and Septic Shock 2026, tiempo hasta antimicrobianos",
    "src_url": "https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026",
    "stem": "Un adulto presenta shock séptico de probable origen bacteriano. Desde el momento en que se reconoce el shock, ¿qué conducta respecto del tratamiento antiinfeccioso recomiendan las guías?",
    "options": [
      "Tomar hemocultivos y esperar el resultado antes de tratar.",
      "Iniciar antimicrobianos empíricos de inmediato, idealmente dentro de la primera hora.",
      "Iniciar primero un inotrópico y diferir los antimicrobianos hasta normalizar el lactato.",
      "Esperar a identificar el foco con certeza antes de iniciar antibióticos."
    ]
  },
  {
    "originalId": "febrero-2024:81",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Con 40 latidos por minuto y síntomas, el bloqueo beta puede agravar la bradicardia y el bajo gasto. Corresponde evaluar la causa antes de iniciar un fármaco que reduzca aún más la frecuencia.",
    "o": {
      "A": "La enfermedad arterial periférica y la diabetes exigen evaluación y seguimiento, pero no son por sí solas la contraindicación absoluta planteada.",
      "B": "Un infarto reciente en un paciente estable no contraindica por sí mismo el metoprolol. Importan la frecuencia, la conducción, la perfusión y la función ventricular.",
      "D": "El bloqueo aislado de rama derecha es intraventricular. No equivale a un bloqueo AV avanzado."
    },
    "src": "DailyMed · Metoprolol tartrate, contraindicaciones y advertencias",
    "src_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5fd16fbd-be05-49aa-86a9-0f775c1b5a37",
    "stem": "¿Cuál de estas situaciones contraindica iniciar metoprolol por su efecto sobre la frecuencia cardíaca en un adulto sin marcapasos?",
    "options": [
      "Diabetes con enfermedad arterial periférica estable.",
      "Infarto reciente con estabilidad hemodinámica y frecuencia normal.",
      "Bradicardia sinusal sintomática de 40 latidos por minuto.",
      "Bloqueo aislado de rama derecha con conducción AV conservada."
    ]
  },
  {
    "originalId": "febrero-2024:82",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La fibrilación ventricular produce actividad eléctrica caótica sin contracción ventricular coordinada ni pulso eficaz. Es un ritmo de paro desfibrilable que exige RCP y descarga precoz.",
    "o": {
      "A": "La taquicardia sinusal conserva activación ventricular organizada y obliga a buscar su causa.",
      "B": "Un bloqueo AV de segundo grado puede progresar y causar síncope o paro, pero el bloqueo por sí mismo no es un ritmo desfibrilable.",
      "C": "Las extrasístoles supraventriculares son latidos prematuros que se originan por encima de los ventrículos. No constituyen fibrilación ventricular."
    },
    "src": "American Heart Association · Ventricular Fibrillation, paro cardíaco y desfibrilación",
    "src_url": "https://www.heart.org/en/health-topics/arrhythmia/about-arrhythmia/ventricular-fibrillation",
    "stem": "¿Cuál de las siguientes arritmias constituye en sí misma un ritmo de paro cardíaco desfibrilable?"
  },
  {
    "originalId": "febrero-2024:83",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El hemotímpano y la salida de líquido compatible con LCR por el oído tras un traumatismo son signos de fractura de base de cráneo, a menudo con compromiso temporal. Justifican TC urgente. La otorragia aislada también puede deberse a una lesión del conducto.",
    "o": {
      "A": "Un hematoma subdural puede coexistir, pero no es la lesión que explica directamente una fístula de LCR al oído.",
      "C": "Una fractura facial aislada no explica tan bien hemotímpano y otorraquia.",
      "D": "Un hematoma extradural puede asociarse a fractura temporal, pero requiere demostración por imágenes y no es sinónimo de esos signos otológicos."
    },
    "src": "NICE NG232 · Head injury, signos de fractura de base de cráneo y criterios de TC en adultos",
    "src_url": "https://www.nice.org.uk/guidance/NG232/chapter/recommendations",
    "stem": "Un motociclista de 23 años sufre un traumatismo craneal. En la guardia se observa hemotímpano y pérdida de líquido claro compatible con LCR por el oído. ¿Qué lesión sugieren específicamente estos hallazgos?"
  },
  {
    "originalId": "febrero-2024:84",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Cuando se dispone de acceso periférico, los catéteres cortos y de gran calibre permiten administrar volumen con rapidez. El flujo aumenta con el diámetro interno y disminuye al aumentar la longitud.",
    "o": {
      "A": "Un catéter largo y fino ofrece mayor resistencia al flujo y retrasa la reposición rápida.",
      "C": "Colocar un catéter subclavio convencional puede demorar la reanimación y agrega riesgo de complicaciones. No es la primera opción con buenas venas periféricas.",
      "D": "Un catéter femoral convencional puede ser útil si faltan accesos, pero no supera de rutina a los periféricos cortos de gran calibre para esta indicación."
    },
    "src": "Manual Merck profesional · Shock, acceso vascular para reanimación inicial",
    "src_url": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  },
  {
    "originalId": "febrero-2024:85",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La dilatación y la sobrecarga aguda del ventrículo derecho pueden acompañarse de bloqueo incompleto o completo de rama derecha. El hallazgo no es específico y un ECG sin ese patrón no descarta TEP.",
    "o": {
      "A": "Un bloqueo AV congénito altera la conducción auriculoventricular desde el nacimiento. No se origina por sobrecarga pulmonar aguda.",
      "B": "La preexcitación se debe a una vía accesoria, no al aumento brusco de la poscarga ventricular derecha.",
      "C": "El ritmo estimulado indica actividad de un marcapasos y no constituye un signo de TEP."
    },
    "src": "ESC/ERS · Guidelines for the diagnosis and management of acute pulmonary embolism, electrocardiografía",
    "src_url": "https://publications.ersnet.org/lookup/doi/10.1183/13993003.01647-2019",
    "stem": "En un TEP agudo con sobrecarga ventricular derecha, ¿cuál de estos trastornos de conducción puede aparecer en el ECG?",
    "options": [
      "Bloqueo AV congénito",
      "Preexcitación de Wolff-Parkinson-White",
      "Ritmo de marcapasos como signo específico",
      "Bloqueo de rama derecha"
    ]
  },
  {
    "originalId": "febrero-2024:86",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La naloxona antagoniza los receptores opioides y revierte la depresión respiratoria. Se sostiene la ventilación mientras se administra y se vigila la reaparición de los síntomas porque el opioide puede durar más que el antídoto.",
    "o": {
      "A": "La deferoxamina es un quelante empleado en intoxicación por hierro.",
      "B": "La D-penicilamina es un quelante de metales, por ejemplo cobre, y no antagoniza receptores opioides.",
      "D": "El flumazenil antagoniza benzodiacepinas. No revierte la depresión ventilatoria causada por opioides."
    },
    "src": "Asociación Toxicológica Argentina · Recomendaciones para la atención de intoxicaciones por opioides, antídoto",
    "src_url": "https://toxicologia.org.ar/wp-content/uploads/2022/02/Recomendaciones-para-la-Atenci%C3%B3n-de-Intoxicaciones-por-Opioides-2022-2.pdf"
  },
  {
    "originalId": "febrero-2024:87",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una crisis convulsiva que alcanza los cinco minutos requiere tratamiento inmediato. Mientras se evalúan vía aérea, ventilación y glucemia, se administra una benzodiacepina de rescate por la vía disponible.",
    "o": {
      "B": "La fenitoína es una opción de segunda línea si persisten las convulsiones pese a benzodiacepinas adecuadas.",
      "C": "El fenobarbital no es la primera elección en este adulto sin tratamiento de rescate previo.",
      "D": "El tiopental requiere soporte anestésico y puede emplearse en cuadros refractarios."
    },
    "src": "NICE NG217 · Estado epiléptico convulsivo, recomendaciones 7.1.1 a 7.1.5",
    "src_url": "https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
    "stem": "Adulto con una crisis tónico-clónica generalizada que continúa a los seis minutos, sin medicación de rescate previa. Mientras se inicia el sostén vital, ¿qué grupo farmacológico corresponde administrar primero?"
  },
  {
    "originalId": "febrero-2024:88",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La apertura ocular al dolor vale 2 puntos, los sonidos incomprensibles 2 y la flexión anormal 3. Glasgow 7 tras un traumatismo obliga a priorizar la protección de la vía aérea con intubación por personal entrenado, ventilación y protección cervical.",
    "o": {
      "A": "Observar sin asegurar la vía aérea expone a aspiración e hipoxia secundaria.",
      "B": "La TC es urgente una vez estabilizado. El traslado no debe preceder al control de la vía aérea en este chico.",
      "C": "El acceso venoso y la analgesia son parte de la atención, pero no resuelven la pérdida de protección de la vía aérea."
    },
    "src": "NICE NG232 · Head injury, manejo de la vía aérea e indicaciones de intubación",
    "src_url": "https://www.nice.org.uk/guidance/ng232/resources/head-injury-assessment-and-early-management-pdf-66143892774085"
  },
  {
    "originalId": "febrero-2024:89",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La combinación de acolia persistente e hiperbilirrubinemia directa indica colestasis y obliga a descartar con urgencia atresia biliar. Corresponde derivación temprana sin esperar al próximo control. El cuadro clínico solo no confirma la etiología.",
    "o": {
      "A": "La hepatitis neonatal también causa colestasis, pero la acolia persistente obliga a priorizar la búsqueda de obstrucción biliar.",
      "B": "La incompatibilidad sanguínea produce hemólisis con predominio de bilirrubina indirecta y no explica la acolia.",
      "C": "El déficit de G6PD puede provocar hemólisis neonatal, típicamente con bilirrubina no conjugada elevada."
    },
    "src": "AAP · Identifying Infants With Biliary Atresia by 2–4 Weeks of Life, informe clínico 2025",
    "src_url": "https://publications.aap.org/pediatrics/article-pdf/doi/10.1542/peds.2024-070077/1774919/pediatrics.2024070077.pdf"
  },
  {
    "originalId": "febrero-2024:90",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En un chico estable que tolera la vía oral puede utilizarse cefalexina para una ITU por E. coli sensible. La elección inicial depende de la resistencia local y se revisa al recibir el urocultivo.",
    "o": {
      "B": "La claritromicina no tiene actividad clínica adecuada contra E. coli en la vía urinaria.",
      "C": "No corresponde ciprofloxacina para esta cepa resistente. En pediatría se reserva para indicaciones seleccionadas.",
      "D": "La penicilina V se usa principalmente frente a ciertos grampositivos y no es tratamiento adecuado de esta infección."
    },
    "src": "Sociedad Argentina de Pediatría · Guía para el diagnóstico, estudio y tratamiento de la infección urinaria, actualización 2022",
    "src_url": "https://www.sap.org.ar/uploads/consensos/consensos_guia-para-el-diagnostico-estudio-y-tratamiento-de-la-infeccion-urinaria-actualizacion-2022-139.pdf",
    "stem": "Chico de 5 años con disuria y fiebre, buen estado general y tolerancia oral. El urocultivo confirma E. coli sensible a cefalexina y resistente a ciprofloxacina. No tiene alergias. ¿Qué antibiótico oral corresponde entre estas opciones?",
    "options": [
      "Cefalexina.",
      "Claritromicina.",
      "Ciprofloxacina.",
      "Penicilina V."
    ]
  },
  {
    "originalId": "febrero-2024:91",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Las manifestaciones digestivas y respiratorias justifican medir cloruro en sudor por método cuantitativo tras estimulación con pilocarpina. Un valor de 60 mmol/L o más en contexto compatible apoya el diagnóstico y requiere confirmación según el algoritmo.",
    "o": {
      "B": "El hemograma no evalúa el transporte de cloruro ni confirma fibrosis quística.",
      "C": "La ecografía puede detectar complicaciones abdominales, pero no mide la función de CFTR.",
      "D": "Los leucocitos fecales sugieren inflamación intestinal, no disfunción de CFTR."
    },
    "src": "Sociedad Argentina de Pediatría · Guía de diagnóstico y tratamiento de pacientes con fibrosis quística, actualización 2021",
    "src_url": "https://sap.org.ar/docs/pdf/consensos_guia-de-diagnostico-y-tratamiento-de-pacientes-con-fibrosis-quistica-actualizacion-114.pdf",
    "stem": "Lactante con esteatorrea, escasa ganancia de peso e infecciones respiratorias recurrentes. ¿Qué prueba funcional específica se usa ante sospecha de fibrosis quística?",
    "options": [
      "Determinación cuantitativa del cloruro en sudor",
      "Hemograma",
      "Ecografía abdominal",
      "Leucocitos fecales"
    ]
  },
  {
    "originalId": "febrero-2024:92",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El percentilo 75 es la longitud que deja aproximadamente al 75 % de la población de referencia de igual edad y sexo en ese valor o por debajo. El 25 % restante queda por encima.",
    "o": {
      "B": "Si 10 % estuviera por encima, el valor correspondería aproximadamente al percentilo 90.",
      "C": "Ubicar al 75 % por encima invierte el sentido del percentilo.",
      "D": "Si sólo el 25 % estuviera por debajo, correspondería aproximadamente al percentilo 25."
    },
    "src": "CDC · Growth Charts: What to know, definición de percentil",
    "src_url": "https://www.cdc.gov/growthcharts/information-for-healthcare-professionals.htm",
    "stem": "Supongamos que en una población de referencia el percentilo 75 de longitud para niñas de 6 meses es de 67 cm. ¿Cómo se interpreta ese dato?",
    "options": [
      "Aproximadamente 75% de las niñas mide 67 cm o menos.",
      "10% de las niñas de 6 meses de edad miden más de 67 cm.",
      "75% de las niñas de 6 meses de edad miden más de 67 cm.",
      "25% de las niñas de 6 meses de edad miden menos de 67 cm."
    ]
  },
  {
    "originalId": "febrero-2024:93",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El flumazenil antagoniza el efecto de las benzodiacepinas. Puede considerarse con Toxicología en una exposición accidental aislada con depresión grave del sensorio o la ventilación. La prioridad es sostener vía aérea y ventilación. El riesgo de convulsiones limita su uso.",
    "o": {
      "B": "La atropina trata manifestaciones muscarínicas y algunas bradicardias, pero no revierte el clonazepam.",
      "C": "La N-acetilcisteína es el antídoto de la intoxicación por paracetamol.",
      "D": "La naloxona revierte opioides y puede ser útil si hay coingesta. En la exposición aislada confirmada no antagoniza la benzodiacepina."
    },
    "src": "Royal Children’s Hospital Melbourne · Benzodiazepine poisoning, atención de sostén y antídoto",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Benzodiazepine_Poisoning/",
    "stem": "Chico de 3 años con ingesta accidental presenciada de clonazepam como única sustancia, sin epilepsia ni uso crónico de benzodiacepinas. Se asegura la ventilación por depresión respiratoria. Tras consultar a Toxicología, ¿qué antagonista específico puede considerarse?"
  },
  {
    "originalId": "febrero-2024:94",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Haber nacido antes de las 37 semanas es un factor biológico de riesgo de evolución grave. El riesgo aumenta cuanto menor es la edad gestacional y puede ser mayor si hay enfermedad pulmonar crónica.",
    "o": {
      "A": "La vacunación incompleta es un antecedente preventivo relevante, pero no es un antecedente perinatal de inmadurez pulmonar.",
      "B": "La ausencia de lactancia materna es un factor de exposición y protección posnatal. No indica inmadurez al nacer.",
      "C": "El hacinamiento aumenta el contacto con virus respiratorios. No es un antecedente biológico perinatal."
    },
    "src": "Sociedad Argentina de Pediatría · Recomendaciones para el manejo de las infecciones respiratorias agudas bajas en menores de 2 años, factores de riesgo",
    "src_url": "https://www.sap.org.ar/uploads/consensos/consensos_consenso-irab-2021-121.pdf",
    "stem": "Lactante de 4 meses con bronquiolitis, nacido a las 35 semanas. Recibe fórmula y vive en un hogar numeroso. ¿Cuál de los siguientes antecedentes perinatales aumenta el riesgo biológico de evolución grave?"
  },
  {
    "originalId": "febrero-2024:95",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Dar algunos pasos sin ayuda integra la lista de hitos de los 15 meses. Es una referencia para la vigilancia del desarrollo y no fija una fecha exacta para todos los chicos.",
    "o": {
      "B": "A los seis meses se evalúan destrezas como apoyarse con las manos para sentarse. Los pasos independientes son posteriores.",
      "C": "A los cuatro meses predominan logros de control cefálico y apoyo sobre los antebrazos.",
      "D": "A los dos meses se observa, entre otros indicadores, si levanta la cabeza boca abajo. No se espera marcha independiente."
    },
    "src": "CDC · Indicadores en acción a los 15 meses, desarrollo físico",
    "src_url": "https://www.cdc.gov/act-early/es/milestones-in-action/15-months.html",
    "stem": "Según la lista de hitos del CDC, ¿a qué edad corresponde dar algunos pasos de forma independiente como hito motor de vigilancia?",
    "options": [
      "15 meses",
      "6 meses",
      "4 meses",
      "2 meses"
    ]
  },
  {
    "originalId": "febrero-2024:96",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El total nacional fue 34,7 % entre personas de 18 años o más que alguna vez se habían medido la presión. La tabla informa autorreporte en 2018, que debe distinguirse de la medición objetiva durante la encuesta.",
    "o": {
      "B": "El 18,9 % queda por debajo del total nacional informado para ese indicador.",
      "C": "El 52,4 % no corresponde al total por autorreporte del grupo consultado.",
      "D": "El 68,2 % implicaría que más de dos tercios refirieron presión elevada, mientras que la encuesta registró cerca de un tercio."
    },
    "src": "Ministerio de Salud e INDEC · 4.ª Encuesta Nacional de Factores de Riesgo, informe definitivo, tabla 8.4",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2020-01/4ta-encuesta-nacional-factores-riesgo_2019_informe-definitivo.pdf",
    "stem": "En la cuarta Encuesta Nacional de Factores de Riesgo argentina (2018), entre adultos que alguna vez se habían medido la presión, ¿qué porcentaje refirió presión elevada por autorreporte?",
    "options": [
      "34,7 %",
      "18,9 %",
      "52,4 %",
      "68,2 %"
    ]
  },
  {
    "originalId": "febrero-2024:97",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Para un lactante sano nacido a término con lactancia materna exclusiva, la AAP sitúa el inicio de la estrategia farmacológica preventiva de hierro elemental, 1 mg/kg/día, hacia los cuatro meses. La pregunta especifica la guía y la estrategia.",
    "o": {
      "B": "Esperar hasta los dos años deja sin cubrir el período de rápida expansión de la masa eritrocitaria durante la lactancia.",
      "C": "La prevención se indica antes de que aparezca anemia. Tratar anemia documentada es otra intervención.",
      "D": "La adolescencia es otro período de riesgo, pero iniciar allí no previene la deficiencia del lactante."
    },
    "src": "American Academy of Pediatrics · Prevention, Screening, Diagnosis, and Treatment of Iron Deficiency and Iron Deficiency Anemia, 2026",
    "src_url": "https://publications.aap.org/pediatrics/article-pdf/doi/10.1542/peds.2026-077414/1941198/pediatrics.2026077414.pdf",
    "stem": "Según el informe AAP 2026, si se opta por suplementación farmacológica en un lactante sano de término con lactancia materna exclusiva, ¿hacia qué edad se inicia el hierro a 1 mg/kg/día?",
    "options": [
      "Cuatro meses",
      "Dos años",
      "Solo después de documentar anemia",
      "Al comenzar la adolescencia"
    ]
  },
  {
    "originalId": "febrero-2024:98",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El calendario indica vacunación antigripal infantil a partir de los seis meses. A los cuatro meses todavía no corresponde aplicarla.",
    "o": {
      "B": "Elegir el deltoides no resuelve la limitación por edad. En lactantes con indicación se prefiere el muslo anterolateral.",
      "C": "Puede causar dolor local o fiebre, por lo que no corresponde afirmar que carece de efectos adversos.",
      "D": "La región glútea no es el sitio recomendado y el niño aún no alcanzó la edad mínima."
    },
    "src": "Ministerio de Salud de la Ciudad de Buenos Aires · Campaña de vacunación antigripal 2026, población pediátrica",
    "src_url": "https://buenosaires.gob.ar/salud/vacunas-e-inmunizacion/campana-de-vacunacion-contra-la-gripe"
  },
  {
    "originalId": "febrero-2024:99",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Una lesión cervical exofítica que sangra en una paciente sintomática requiere diagnóstico histológico mediante biopsia dirigida y derivación oportuna. Un resultado de tamizaje no descarta invasión en este contexto.",
    "o": {
      "A": "Un legrado endometrial estudia la cavidad uterina y no toma una muestra dirigida de la masa cervical.",
      "B": "El PAP es una prueba de tamizaje. No debe demorar la biopsia de una lesión macroscópica sospechosa.",
      "C": "La ecografía puede complementar la evaluación, pero no determina la histología de la lesión visible."
    },
    "src": "Ministerio de Salud de la Nación · Programa Nacional de Prevención de Cáncer Cervicouterino, Guía Programática Abreviada",
    "src_url": "https://iah.msal.gov.ar/doc/Documento51.pdf"
  },
  {
    "originalId": "febrero-2024:100",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La metrorragia del tercer trimestre acompañada de dolor, hipertonía uterina y bradicardia fetal sugiere desprendimiento prematuro de placenta normoinserta. La hipertensión aumenta el riesgo y el compromiso fetal exige evaluación obstétrica inmediata.",
    "o": {
      "A": "La rotura uterina puede producir dolor y bradicardia, pero suele asociarse con trabajo de parto, cicatriz uterina u otros signos de rotura. El patrón descripto orienta más a desprendimiento.",
      "C": "La placenta previa suele causar sangrado indoloro con útero blando.",
      "D": "Un sangrado marginal limitado explica peor la hipertonía marcada con deterioro fetal agudo."
    },
    "src": "Manual MSD profesional · Desprendimiento placentario, signos y síntomas",
    "src_url": "https://www.msdmanuals.com/es/professional/ginecolog%C3%ADa-y-obstetricia/complicaciones-prenatales/desprendimiento-placentario?ruleredirectid=753"
  },
  {
    "originalId": "julio-2024:1",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La fiebre alta con tos, conjuntivitis y exantema maculopapular que progresa desde la cara hacia el tronco y las extremidades es característica del sarampión. Es una sospecha clínica que requiere notificación y confirmación.",
    "o": {
      "A": "La varicela suele presentar vesículas pruriginosas en distintos estadios, no este exantema maculopapular con conjuntivitis.",
      "B": "La rubéola también puede comenzar en la cara, pero suele causar fiebre más leve y adenopatías retroauriculares u occipitales.",
      "D": "La escarlatina suele acompañar una faringitis y dar exantema áspero al tacto. La tos y la conjuntivitis favorecen sarampión."
    },
    "src": "Ministerio de Salud de la Nación · Sarampión, manifestaciones clínicas",
    "src_url": "https://www.argentina.gob.ar/salud/sarampion/sintomas"
  },
  {
    "originalId": "julio-2024:2",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La asociación de confusión, ataxia y nistagmo en una persona con consumo crónico de alcohol orienta a encefalopatía de Wernicke por déficit de tiamina. La sospecha justifica tiamina parenteral urgente sin esperar un dosaje.",
    "o": {
      "A": "La neuropatía periférica alcohólica produce síntomas distales y no integra confusión aguda con signos oculomotores.",
      "B": "La degeneración cerebelosa alcohólica puede causar ataxia crónica, pero explica peor la confusión aguda asociada.",
      "C": "La abstinencia grave suele producir hiperactividad autonómica, agitación y temblor tras reducir el consumo. La tríada clínica orienta a Wernicke."
    },
    "src": "Department of Health and Social Care · Clinical guidelines for alcohol treatment, sección 16, encefalopatía de Wernicke",
    "src_url": "https://www.gov.uk/guidance/clinical-guidelines-for-alcohol-treatment/16-alcohol-care-in-acute-hospitals?trk=article-ssr-frontend-pulse_little-text-block",
    "stem": "Hombre de 50 años con consumo crónico de alcohol y malnutrición. Consulta por confusión de inicio reciente, ataxia de la marcha y nistagmo. ¿Qué síndrome explica mejor el conjunto?",
    "options": [
      "Neuropatía periférica alcohólica.",
      "Degeneración cerebelosa alcohólica crónica aislada.",
      "Delirium por abstinencia alcohólica.",
      "Encefalopatía de Wernicke."
    ]
  },
  {
    "originalId": "julio-2024:3",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Bocio difuso y orbitopatía sugieren Graves. TSH suprimida y T4 libre elevada confirman hipertiroidismo manifiesto, y los anticuerpos contra el receptor de TSH apoyan la etiología. En una adulta no gestante que elige tratamiento farmacológico, el metimazol inhibe la síntesis hormonal.",
    "o": {
      "A": "La levotiroxina aporta hormona y agravaría la tirotoxicosis.",
      "C": "La ecografía sola no demuestra exceso hormonal. El radioyodo no es el antitiroideo farmacológico consultado y puede agravar la orbitopatía.",
      "D": "La T3 aislada no es la evaluación inicial completa. El propranolol alivia síntomas adrenérgicos sin controlar por sí solo la síntesis hormonal."
    },
    "src": "Endotext · Diagnosis and Treatment of Graves’ Disease, diagnóstico bioquímico y antitiroideos",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK285548/",
    "stem": "Mujer de 30 años no embarazada, con pérdida de peso, palpitaciones, bocio difuso y orbitopatía. Está estable y prefiere tratamiento farmacológico. ¿Qué evaluación confirma el hipertiroidismo y qué fármaco inhibe la síntesis hormonal en el probable Graves?"
  },
  {
    "originalId": "julio-2024:4",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En un adulto con dolor en fosa ilíaca derecha, fiebre y leucocitosis, la TC abdominopélvica con contraste EV permite evaluar el apéndice y las complicaciones. Es apropiada ante una ecografía inicial no concluyente.",
    "o": {
      "A": "La radiografía simple no permite descartar apendicitis ni caracterizar bien un absceso.",
      "C": "Ya se realizaron evaluación clínica, laboratorio y ecografía sin resolver el diagnóstico. Repetir sólo esos pasos no aporta el estudio solicitado.",
      "D": "La colonoscopía no es el método indicado para evaluar un posible abdomen quirúrgico agudo."
    },
    "src": "ACR Appropriateness Criteria · Right Lower Quadrant Pain, variante 2, sospecha de apendicitis",
    "src_url": "https://acsearch.acr.org/docs/69357/Narrative/",
    "stem": "Varón de 28 años, estable, con fiebre, leucocitosis y dolor persistente en fosa ilíaca derecha. La ecografía no visualizó el apéndice. No tiene contraindicaciones para contraste y sigue la sospecha de apendicitis. ¿Cuál es el siguiente estudio por imágenes?",
    "options": [
      "Radiografía simple de abdomen.",
      "TC de abdomen y pelvis con contraste endovenoso.",
      "Repetir únicamente el examen físico, el hemograma y la misma ecografía.",
      "Colonoscopía."
    ]
  },
  {
    "originalId": "julio-2024:5",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una masa pulmonar con hemoptisis y pérdida de peso en un fumador exige estudiar cáncer de pulmón. La TC con contraste orienta la extensión y la elección del sitio de biopsia. La histología, el estadio y, cuando corresponde, los biomarcadores guían el tratamiento.",
    "o": {
      "B": "La acalasia se manifiesta principalmente por disfagia y regurgitación. Una manometría no caracteriza la masa pulmonar.",
      "C": "La tuberculosis puede causar hemoptisis y adelgazamiento, pero estos datos no justifican asumir ese diagnóstico y omitir el estudio de la masa.",
      "D": "La EPOC puede coexistir con cáncer. La espirometría no determina la naturaleza de una masa ni explica por sí sola la hemoptisis."
    },
    "src": "NICE NG122 · Lung cancer, diagnóstico y estadificación, recomendaciones 1.3.1 a 1.3.4",
    "src_url": "https://www.nice.org.uk/guidance/ng122/chapter/Diagnosis-and-staging",
    "stem": "Varón de 60 años con tabaquismo prolongado, tos, hemoptisis y pérdida de peso. La radiografía muestra una masa pulmonar nueva de contorno espiculado. Está estable y es candidato a tratamiento. ¿Qué estrategia corresponde?",
    "options": [
      "Investigar cáncer pulmonar con TC contrastada, obtener tejido según los hallazgos y elegir el tratamiento según histología y estadio.",
      "Asumir acalasia y realizar manometría esofágica.",
      "Asumir tuberculosis e iniciar tratamiento sin estudiar la masa.",
      "Atribuir el cuadro a EPOC e indicar sólo espirometría y broncodilatadores."
    ]
  },
  {
    "originalId": "julio-2024:6",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Con síntomas clásicos y glucemia plasmática al azar ≥200 mg/dL se diagnostica diabetes. La pérdida de peso y los autoanticuerpos positivos orientan a tipo 1 autoinmune. Requiere insulina desde el diagnóstico. La ausencia de acidosis permite distinguir este caso del tratamiento EV de una cetoacidosis.",
    "o": {
      "B": "La metformina sola no reemplaza la insulina en la diabetes autoinmune con manifestaciones catabólicas.",
      "C": "La edad por sí sola no clasifica la diabetes. El contexto y los autoanticuerpos apoyan tipo 1 aunque ambos tipos puedan requerir insulina.",
      "D": "La diabetes insípida causa poliuria por alteración del balance de agua. No explica la hiperglucemia marcada y los autoanticuerpos de islote."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 2, diagnóstico y clasificación",
    "src_url": "https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926/2-Diagnosis-and-Classification-of-Diabetes",
    "stem": "Mujer de 22 años con poliuria, polidipsia, adelgazamiento, glucemia plasmática al azar de 320 mg/dL y anticuerpos anti-GAD e IA-2 positivos. Está estable, sin cetosis ni acidosis. ¿Qué diagnóstico y tratamiento inicial corresponden?",
    "options": [
      "Diabetes tipo 1 autoinmune: iniciar insulina y educación para su uso.",
      "Diabetes tipo 2: iniciar sólo metformina.",
      "Diabetes tipo 2 por la edad: iniciar insulina sin considerar la autoinmunidad.",
      "Diabetes insípida: iniciar desmopresina."
    ]
  },
  {
    "originalId": "julio-2024:7",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor aumenta con la carga y la actividad, cede con el reposo y se acompaña de rigidez matinal breve. Estos datos orientan a un patrón mecánico sin identificar una lesión anatómica específica.",
    "o": {
      "B": "El dolor inflamatorio suele mejorar con el ejercicio y persistir en reposo, con rigidez matinal más prolongada.",
      "C": "Una hernia puede causar dolor mecánico, pero el caso no aporta irradiación radicular ni déficit que permitan atribuírselo específicamente.",
      "D": "Sin traumatismo, fragilidad ósea ni dolor vertebral focal, la fractura es menos probable."
    },
    "src": "American College of Physicians · Rheumatology Update for the Internist, patrones de dolor lumbar",
    "src_url": "https://www.acponline.org/sites/default/files/documents/about_acp/chapters/al/26mtg/Rheumatology%20Update%20for%20the%20Internist.pdf",
    "stem": "Obrero de 35 años con dolor lumbar difuso que empeora al levantar cargas y mejora con el reposo. Tiene diez minutos de rigidez matinal, sin traumatismo, irradiación, fiebre ni déficit neurológico. ¿Cuál es la caracterización clínica más apropiada?"
  },
  {
    "originalId": "julio-2024:8",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La hepatitis aguda con aminotransferasas elevadas e IgM anti-VHA positiva, en ausencia de vacunación reciente, apoya infección aguda por virus de hepatitis A. La clínica aislada no diferencia los virus hepatotropos.",
    "o": {
      "B": "Para hepatitis B aguda se buscarían HBsAg e IgM anti-HBc. La serología informada corresponde a otro virus.",
      "C": "La cirrosis es un diagnóstico de enfermedad hepática crónica. Por sí sola no explica la IgM anti-VHA positiva en este cuadro agudo.",
      "D": "La litiasis vesicular aislada no explica la IgM anti-VHA ni el patrón de hepatitis aguda."
    },
    "src": "CDC · Clinical Screening and Diagnosis for Hepatitis A, interpretación serológica",
    "src_url": "https://www.cdc.gov/hepatitis-a/hcp/diagnosis-testing/index.html",
    "stem": "Adulto de 30 años con cinco días de ictericia, astenia, hepatomegalia y marcada elevación de aminotransferasas. No recibió recientemente vacuna contra hepatitis A. La IgM anti-VHA es positiva. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "julio-2024:9",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La hemoglobina baja con microcitosis, ferritina de 7 ng/mL y saturación de transferrina de 10 % indica anemia por déficit de hierro. En un varón adulto corresponde investigar la causa de la ferropenia.",
    "o": {
      "A": "El déficit de B12 produce típicamente macrocitosis y no explica por sí mismo los depósitos de hierro agotados.",
      "B": "La anemia inflamatoria suele cursar con ferritina normal o elevada. Una ferritina tan baja demuestra déficit absoluto de hierro.",
      "D": "La púrpura trombocitopénica afecta las plaquetas y no explica esta combinación de microcitosis y ferropenia."
    },
    "src": "British Society of Gastroenterology · Guidelines for the management of iron deficiency anaemia in adults, estudios de hierro",
    "src_url": "https://www.bsg.org.uk/getmedia/3e13dd5c-8e7b-4110-87c5-dcc1feee495d/Iron-Deficiency-Anaemia-in-Adults.pdf",
    "stem": "Varón de 25 años con Hb 10,9 g/dL, VCM 76 fL, ferritina 7 ng/mL y saturación de transferrina 10 %. ¿Qué etiología explica mejor la anemia?",
    "options": [
      "Déficit aislado de vitamina B12.",
      "Anemia inflamatoria sin ferropenia.",
      "Déficit de hierro.",
      "Púrpura trombocitopénica inmune."
    ]
  },
  {
    "originalId": "julio-2024:10",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En sífilis primaria no complicada de un adulto no gestante con alergia inmediata a penicilina, la alternativa oral es doxiciclina 100 mg cada 12 horas durante 14 días, con seguimiento clínico y serológico.",
    "o": {
      "A": "La levofloxacina no es un esquema recomendado contra la sífilis primaria.",
      "B": "La eritromicina durante tres días carece de eficacia establecida para esta indicación.",
      "D": "La amoxicilina pertenece a las penicilinas y el esquema ofrecido tampoco es adecuado para sífilis temprana."
    },
    "src": "Ministerio de Salud de la Nación · Algoritmo de manejo ambulatorio de las ITS, sífilis temprana",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-12/algoritmo-manejo-infecciones-de-transmisioin-sexual.pdf",
    "stem": "Adulto de 23 años, no gestante, con sífilis primaria, antecedente de anafilaxia a penicilina y seguimiento asegurado. Sin síntomas neurológicos, oculares ni auditivos. ¿Qué alternativa corresponde?",
    "options": [
      "Levofloxacina 750 mg por día por 7 días.",
      "Eritromicina 500 mg por día por 3 días.",
      "Doxiciclina 100 mg por vía oral cada 12 horas por 14 días.",
      "Amoxicilina 500 mg por día por 7 días."
    ]
  },
  {
    "originalId": "julio-2024:11",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En diabetes tipo 2 una HbA1c mayor del 10 % es un criterio para considerar iniciar insulina, especialmente con síntomas o catabolismo. La decisión integra la situación clínica y no depende de un valor aislado en todos los pacientes.",
    "o": {
      "B": "Las dificultades con la alimentación requieren explorar barreras y ajustar el plan, pero no indican por sí solas insulinización.",
      "C": "Una glucemia en ayunas de 155 mg/dL está por encima de la meta habitual, pero no alcanza el criterio de hiperglucemia muy elevada de 300 mg/dL.",
      "D": "El tabaquismo aumenta el riesgo cardiovascular y requiere abordaje específico. No determina la indicación de insulina."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, recomendación 9.20",
    "src_url": "https://ada.silverchair-cdn.com/ada/content_public/journal/care/issue/49/supplement_1/6/standards-of-care-2026.pdf",
    "stem": "En un adulto con diabetes tipo 2, ¿cuál de estos hallazgos constituye por sí mismo un criterio de hiperglucemia muy elevada para considerar iniciar insulina según la ADA?",
    "options": [
      "HbA1c de 11 %.",
      "Dificultad para sostener el plan alimentario.",
      "Una glucemia en ayunas de 155 mg/dL.",
      "Tabaquismo intenso."
    ]
  },
  {
    "originalId": "julio-2024:12",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El contacto de piel lesionada con agua de inundación, las mialgias en pantorrillas, la sufusión conjuntival y el deterioro renal orientan a leptospirosis. La trombocitopenia puede acompañarla y requiere valoración de gravedad.",
    "o": {
      "A": "El dengue puede producir fiebre y trombocitopenia, pero la exposición hídrica, la sufusión conjuntival y la neutrofilia orientan más a leptospirosis.",
      "C": "La leucocitosis neutrofílica en una enfermedad febril aguda no demuestra leucemia. El cuadro epidemiológico y clínico orienta a infección.",
      "D": "El paludismo exige considerar exposición en zona de transmisión y buscar parasitemia. No explica tan bien estos hallazgos tras la inundación."
    },
    "src": "Ministerio de Salud de la Nación · Guía para el equipo de salud: leptospirosis, sospecha clínica",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000489cnt-guia-medica-leptospirosis.pdf",
    "stem": "Pescador de 22 años del delta del Paraná sin viajes recientes, con exposición de heridas de piel a agua de inundación. Presenta fiebre, mialgias intensas en pantorrillas, sufusión conjuntival, neutrofilia, plaquetopenia y aumento de creatinina. ¿Cuál es la primera sospecha?",
    "options": [
      "Dengue.",
      "Leptospirosis.",
      "Leucemia aguda.",
      "Paludismo."
    ]
  },
  {
    "originalId": "julio-2024:13",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La pielonefritis gestacional requiere internación inicial, urocultivo e inicio oportuno de un antibiótico parenteral. La ceftriaxona EV es una opción empírica en ausencia de alergia grave o riesgo de resistencia, con ajuste posterior al antibiograma.",
    "o": {
      "B": "La clindamicina no cubre adecuadamente los bacilos gramnegativos urinarios habituales.",
      "C": "La penicilina IM propuesta no brinda cobertura empírica adecuada frente a enterobacterias.",
      "D": "La norfloxacina oral no es una opción inicial apropiada en la pielonefritis gestacional."
    },
    "src": "Consenso Argentino Intersociedades de Infección Urinaria · Pielonefritis en el embarazo, Medicina (B Aires) 2020",
    "src_url": "https://smiba.org.ar/downloads/cursos2024/infectologia_03.pdf"
  },
  {
    "originalId": "julio-2024:14",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La mejoría clínica con estabilidad respiratoria y hemodinámica apoya continuar el antibiótico indicado y controlar la evolución. Si empeora o no mejora como se espera, se revisan el diagnóstico, el germen y las posibles complicaciones.",
    "o": {
      "A": "Sin derrame complicado ni empiema no existe una colección pleural que deba drenarse.",
      "C": "La consolidación con evolución favorable al tratamiento de la neumonía no indica anticoagulación terapéutica.",
      "D": "La toracotomía no tiene indicación ante una neumonía sin complicación quirúrgica."
    },
    "src": "NICE NG250 · Pneumonia: diagnosis and management, reevaluación y seguimiento",
    "src_url": "https://www.nice.org.uk/guidance/ng250/resources/pneumonia-diagnosis-and-management-pdf-66144010347205",
    "stem": "Varón de 75 años con neumonía adquirida en la comunidad. Tras 48 horas de antibiótico acorde a gravedad y antecedentes mejora la disnea, está afebril, normotenso y sin hipoxemia. La imagen muestra consolidación sin derrame pleural. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "julio-2024:15",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En personas con VIH, la tos actual, la fiebre, la pérdida de peso o los sudores nocturnos activan la evaluación de tuberculosis. Un tamizaje positivo requiere pruebas diagnósticas y coordinación con el inicio del tratamiento antirretroviral.",
    "o": {
      "B": "El CMV puede causar enfermedad en inmunosupresión avanzada, pero estos cuatro síntomas no conforman un tamizaje específico para CMV.",
      "C": "La faringitis se evalúa por síntomas y examen orofaríngeos. No es el objetivo de este algoritmo.",
      "D": "La anemia se investiga con hemograma. La combinación propuesta no es una prueba de detección de anemia."
    },
    "src": "OMS · Guidelines on the management of advanced HIV disease, detección sistemática de tuberculosis",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/n/who384543/pdf/",
    "stem": "Al evaluar a un adulto con VIH avanzado para iniciar tratamiento antirretroviral, ¿qué infección se busca sistemáticamente con el interrogatorio de la OMS sobre tos, fiebre, pérdida de peso y sudores nocturnos?"
  },
  {
    "originalId": "julio-2024:16",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor isquémico persistente y la supradesnivelación en derivaciones anteriores contiguas justifican activar reperfusión inmediata. Con hemodinamia disponible en tiempo oportuno se realiza coronariografía urgente con intención de angioplastia primaria.",
    "o": {
      "B": "Los antiinflamatorios no reperfunden la arteria y observar retrasaría el tratamiento.",
      "C": "La ergometría no corresponde ante un infarto en curso y demoraría la reperfusión.",
      "D": "El alta expone a arritmias, extensión del infarto y muerte."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de emergencias cardiovasculares 2026, IAM con elevación del ST",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/05/Consenso-emergencias-cardiovasculares-8.pdf",
    "stem": "Varón de 45 años con dos horas de dolor precordial opresivo y sudoración. El ECG cumple criterios de IAM con elevación persistente del ST en V1–V3. El centro puede realizar angioplastia primaria de inmediato. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "julio-2024:17",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La presión sistólica en consultorio supera 140 mmHg y los promedios ambulatorios superan los umbrales de 130/80 en 24 horas y 135/85 durante la vigilia. La elevación en ambos ámbitos corresponde a hipertensión sostenida.",
    "o": {
      "A": "La concordancia entre consultorio y MAPA define el patrón tensional. No identifica una causa secundaria.",
      "C": "En hipertensión de guardapolvo blanco la presión ambulatoria es normal, a diferencia de este MAPA.",
      "D": "En hipertensión oculta la presión de consultorio no alcanza el umbral diagnóstico. Aquí la sistólica es de 154 mmHg."
    },
    "src": "Consenso Argentino de Hipertensión Arterial 2025 · Diagnóstico en consultorio y por MAPA",
    "src_url": "https://www.saha.org.ar/uploads/pdf/1760367723.pdf",
    "stem": "Varón de 44 años sin antecedentes personales ni familiares, presenta en el consultorio cifras de tensión arterial 154/76 mmHg. Se realiza MAPA que evidencia: promedio 24 hs: 150/95, promedio diurno 152/92. ¿Cuál sería el diagnóstico?",
    "options": [
      "Hipertensión arterial secundaria.",
      "Hipertensión arterial sostenida.",
      "Hipertensión arterial del guardapolvo blanco",
      "Hipertensión arterial oculta."
    ]
  },
  {
    "originalId": "julio-2024:18",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En un adulto con síndrome nefrótico, los anticuerpos anti-PLA2R orientan fuertemente a nefropatía membranosa asociada a ese antígeno. Corresponde evaluar también condiciones asociadas según el contexto.",
    "o": {
      "A": "La enfermedad de cambios mínimos también produce síndrome nefrótico, pero no se caracteriza por anti-PLA2R.",
      "C": "La glomeruloesclerosis focal y segmentaria se define por su patrón histológico y no por este autoanticuerpo.",
      "D": "La nefropatía diabética se interpreta según historia de diabetes, albuminuria y otros hallazgos. Anti-PLA2R no es su marcador."
    },
    "src": "KDIGO · Clinical Practice Guideline for the Management of Glomerular Diseases, capítulo 3, nefropatía membranosa",
    "src_url": "https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2021-Glomerular-Diseases-Guideline_English_LN-2024-Update.pdf",
    "stem": "Adulto con síndrome nefrótico y anticuerpos anti-PLA2R séricos positivos. ¿Qué glomerulopatía se asocia específicamente con el marcador?",
    "options": [
      "Enfermedad de cambios mínimos",
      "Nefropatía membranosa",
      "Glomeruloesclerosis focal y segmentaria",
      "Nefropatía diabética"
    ]
  },
  {
    "originalId": "julio-2024:19",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La diarrea crónica con distensión, adelgazamiento y ferropenia sugiere malabsorción. Corresponde estudiar enfermedad celíaca con anticuerpos antitransglutaminasa IgA e IgA total mientras la paciente sigue consumiendo gluten.",
    "o": {
      "B": "La pérdida involuntaria de peso y la ferropenia son signos de alarma que no deben atribuirse de entrada a intestino irritable.",
      "C": "Una gastroenteritis viral aguda no explica tres meses de síntomas con ferropenia.",
      "D": "La intolerancia a lactosa puede producir distensión y diarrea tras su consumo, pero no suele explicar por sí sola la ferropenia."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento de la enfermedad celíaca, sospecha clínica",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000634cnt-guia_enfermedad_celiaca_2016_web.pdf",
    "stem": "Mujer de 38 años con tres meses de diarrea intermitente, distensión abdominal, pérdida de peso involuntaria y anemia ferropénica. Consume gluten. ¿Cuál de estas enfermedades conviene investigar por posible malabsorción?"
  },
  {
    "originalId": "julio-2024:20",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La inflamación glomerular produce hematuria con eritrocitos dismórficos y a veces cilindros hemáticos. La disminución del filtrado y la retención de sodio pueden causar deterioro renal, edema e hipertensión.",
    "o": {
      "B": "La proteinuria masiva con hipoalbuminemia predomina en el síndrome nefrótico, aunque hay cuadros mixtos.",
      "C": "La glucosuria, la cetonuria y la acidosis orientan a descompensación metabólica diabética.",
      "D": "Una hematuria microscópica aislada puede tener diversas causas y no constituye por sí sola el conjunto típico del síndrome nefrítico."
    },
    "src": "Manual MSD profesional · Generalidades sobre el síndrome nefrítico, manifestaciones y sedimento",
    "src_url": "https://www.msdmanuals.com/es/professional/nefrolog%C3%ADa/glomerulopat%C3%ADas/generalidades-sobre-el-s%C3%ADndrome-nefr%C3%ADtico?autoredirectid=47196&autoredirectid=48323&ruleredirectid=760"
  },
  {
    "originalId": "julio-2024:21",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La disnea que progresa en días, los despertares nocturnos por falta de aire y el edema bilateral sugieren congestión pulmonar y sistémica por insuficiencia cardíaca. Se evalúan gravedad, función cardíaca y posibles desencadenantes.",
    "o": {
      "B": "El tabaquismo aumenta el riesgo de EPOC, pero la disnea paroxística nocturna y la congestión periférica orientan primero a insuficiencia cardíaca.",
      "C": "La neumonía suele acompañarse de síntomas infecciosos y no explica bien el edema bilateral.",
      "D": "El TEP puede causar disnea aguda, pero el conjunto de edema simétrico y disnea nocturna recurrente favorece congestión cardíaca."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de emergencias cardiovasculares 2026, insuficiencia cardíaca aguda",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/05/Consenso-emergencias-cardiovasculares-8.pdf"
  },
  {
    "originalId": "julio-2024:22",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El agotamiento respiratorio, la incapacidad para proteger la vía aérea y la hipoxemia que persiste pese a soporte optimizado requieren intubación y ventilación invasiva. La decisión integra el estado clínico y la respuesta al soporte.",
    "o": {
      "A": "Un paciente lúcido con saturación normal en aire ambiente no requiere intubación por el diagnóstico de COVID-19 solo.",
      "B": "La fiebre con buena ventilación, oxigenación y estado mental no es una indicación de intubación.",
      "D": "Si disminuye el trabajo respiratorio y mejora sostenidamente la oxigenación, corresponde continuar el soporte y la vigilancia."
    },
    "src": "OMS · Management of critical COVID-19: acute hypoxaemic respiratory failure, indicaciones urgentes de intubación",
    "src_url": "https://www.who.int/publications/m/item/management-of-critical-covid-19--acute-hypoxaemic-respiratory-failure-and-covid-19",
    "stem": "En adultos con COVID-19 bajo evaluación en guardia, ¿qué cuadro indica intubación inmediata?",
    "options": [
      "Paciente lúcido, sin disnea y con saturación de 97 % en aire ambiente.",
      "Fiebre con ventilación eficaz, oxigenación normal y sensorio conservado.",
      "Hipoxemia refractaria pese a alto flujo optimizado, agotamiento y pérdida de la capacidad de proteger la vía aérea.",
      "Mejoría clínica y de la oxigenación con bajo flujo, sin fatiga ni deterioro del sensorio."
    ]
  },
  {
    "originalId": "julio-2024:23",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La recomendación nacional para personas con inmunocompromiso es una dosis cada seis meses. En este adulto con esquema inicial completo y siete meses desde la última dosis corresponde administrar la siguiente.",
    "o": {
      "A": "El inmunocompromiso mantiene la indicación de dosis periódicas aun en un adulto joven.",
      "B": "El intervalo transcurrido no requiere reiniciar el esquema completo.",
      "D": "La serología no se utiliza para decidir la aplicación programada en este grupo."
    },
    "src": "Ministerio de Salud de la Nación · Vacuna COVID-19, esquema para personas con inmunocompromiso",
    "src_url": "https://www.argentina.gob.ar/node/234523",
    "stem": "En Argentina, un adulto de 30 años con inmunocompromiso persistente completó su esquema inicial contra COVID-19. Recibió la última dosis hace siete meses y no tiene contraindicaciones ni una indicación especial de revacunación. ¿Qué corresponde?"
  },
  {
    "originalId": "julio-2024:24",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La tuberculina y los ensayos de liberación de interferón gamma detectan sensibilización inmunitaria a antígenos micobacterianos. Ninguna prueba distingue por sí sola infección de enfermedad activa, que se evaluó por separado en este contacto.",
    "o": {
      "A": "El hemograma y la VSG son inespecíficos y no demuestran infección tuberculosa.",
      "C": "La serología comercial no es una prueba recomendada para detectar infección tuberculosa en contactos.",
      "D": "La investigación de micobacterias en orina se reserva para indicaciones específicas. No sirve como tamizaje de infección en un conviviente asintomático."
    },
    "src": "Ministerio de Salud de la Nación · Pautas técnicas de tuberculosis en la Argentina, estudio de contactos e infección tuberculosa",
    "src_url": "https://panel.aam.org.ar/img_up/24042026.0.pdf",
    "stem": "Adulto conviviente de paciente con tuberculosis bacilífera. No tiene síntomas y se descartó enfermedad activa. ¿Qué pruebas pueden detectar infección tuberculosa?",
    "options": [
      "Hemograma y VSG",
      "Tuberculina o IGRA",
      "Serología comercial",
      "Baciloscopía de orina como tamizaje"
    ]
  },
  {
    "originalId": "julio-2024:25",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La disentería bacilar grave con fiebre, tenesmo y deposiciones frecuentes, escasas y sanguinolentas sugiere Shigella y es una excepción en la que puede iniciarse antibiótico empírico tras obtener muestras. La sangre sola no basta: ante sospecha de STEC se evitan antibióticos por riesgo de síndrome urémico hemolítico.",
    "o": {
      "A": "La diarrea acuosa leve sin viaje ni factores de riesgo suele requerir hidratación y seguimiento.",
      "C": "Los vómitos aislados sin diarrea no documentan una enteritis bacteriana susceptible de antibióticos.",
      "D": "Un cuadro leve en resolución espontánea no justifica exponer al paciente a efectos adversos de antibióticos."
    },
    "src": "IDSA · Clinical Practice Guidelines for Infectious Diarrhea, tratamiento empírico de diarrea sanguinolenta",
    "src_url": "https://www.idsociety.org/practice-guideline/infectious-diarrhea",
    "stem": "En un adulto inmunocompetente, ¿en qué situación se justifica considerar antibióticos empíricos para diarrea infecciosa mientras se estudia la materia fecal?",
    "options": [
      "Diarrea acuosa leve, afebril, sin viaje reciente.",
      "Disentería bacilar grave con fiebre documentada, cólicos, tenesmo y deposiciones sanguinolentas escasas y frecuentes, sugestiva de shigelosis.",
      "Vómitos aislados sin diarrea.",
      "Diarrea leve que se resuelve espontáneamente."
    ]
  },
  {
    "originalId": "julio-2024:26",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La afectación del sistema de conducción en la miocardiopatía chagásica suele producir bloqueo completo de rama derecha, solo o asociado a hemibloqueo anterior izquierdo. Esta asociación es característica, aunque no confirma por sí sola la etiología.",
    "o": {
      "B": "El bloqueo de rama izquierda aislado puede verse en cardiopatía estructural, pero es menos característico de Chagas.",
      "C": "La taquicardia sinusal tiene numerosas causas y no identifica el patrón de daño de conducción chagásico.",
      "D": "Las extrasístoles supraventriculares son inespecíficas y no representan el patrón bifascicular característico."
    },
    "src": "Ministerio de Salud de la Nación · Chagas, guía para equipos de salud, alteraciones electrocardiográficas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2021/07/chagas.-guia-para-equipos-de-salud.pdf"
  },
  {
    "originalId": "julio-2024:27",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La debilidad bilateral progresiva con arreflexia y parestesias después de una infección digestiva orienta a una polirradiculoneuropatía aguda. Requiere evaluación hospitalaria urgente con vigilancia respiratoria y autonómica.",
    "o": {
      "B": "La esclerosis múltiple afecta el sistema nervioso central y no suele dar una parálisis ascendente simétrica con arreflexia generalizada.",
      "C": "La polineuropatía diabética distal suele evolucionar lentamente y predomina el compromiso sensitivo.",
      "D": "La miastenia produce debilidad fatigable con sensibilidad conservada. Las parestesias y la arreflexia no son típicas."
    },
    "src": "EAN/PNS · Guía de diagnóstico y tratamiento del síndrome de Guillain-Barré, 2023",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/37814552/",
    "stem": "Mujer de 32 años que tuvo diarrea autolimitada hace dos semanas. En tres días desarrolla parestesias en ambos pies, debilidad ascendente simétrica y dificultad para caminar. Tiene arreflexia en miembros inferiores, sin nivel sensitivo. ¿Cuál es el diagnóstico presuntivo?"
  },
  {
    "originalId": "julio-2024:28",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La hipopotasemia altera la repolarización ventricular: disminuye la amplitud de la onda T y puede hacer prominente la onda U, con depresión del ST. El diagnóstico se confirma midiendo la potasemia.",
    "o": {
      "B": "La elevación del ST orienta a otros diagnósticos, como lesión miocárdica aguda, según la distribución.",
      "C": "Las ondas T altas, acuminadas y simétricas son características de hiperpotasemia.",
      "D": "Un QRS ancho tiene múltiples causas y puede verse en hiperpotasemia grave. No es el hallazgo de repolarización típico consultado."
    },
    "src": "Manual MSD profesional · Interpretación de los ECG anormales, onda T y onda U",
    "src_url": "https://www.msdmanuals.com/es/professional/multimedia/table/interpretaci%C3%B3n-de-los-ecg-anormales"
  },
  {
    "originalId": "julio-2024:29",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Para la mayoría de los adultos con diabetes se recomiendan al menos 150 minutos semanales de actividad aeróbica moderada a vigorosa, distribuidos en tres días o más y evitando más de dos días consecutivos sin actividad. Se adapta la progresión a la capacidad individual.",
    "o": {
      "B": "La hipertensión controlada y la diabetes sin complicaciones no justifican indicar sedentarismo.",
      "C": "Una única sesión de 30 minutos semanales no alcanza el volumen habitual recomendado.",
      "D": "Los ejercicios de fuerza complementan el componente aeróbico. No corresponde excluirlo en este caso."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, recomendación 5.36",
    "src_url": "https://diabetesjournals.org/care/article/49/Supplement_1/S89/163932",
    "stem": "Adulto con diabetes tipo 2 e hipertensión controlada, sin complicaciones ni limitaciones para caminar. ¿Cuál de estas metas de actividad aeróbica semanal es apropiada?"
  },
  {
    "originalId": "julio-2024:30",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En una persona mayor, una caída desde su altura con dolor de cadera, acortamiento y rotación externa del miembro sugiere fractura proximal de fémur. Se confirma con imágenes y requiere evaluación urgente.",
    "o": {
      "B": "La luxación de rodilla produce deformidad centrada en esa articulación y obliga a evaluar las estructuras vasculares locales.",
      "C": "Un esguince de tobillo no explica el acortamiento ni la rotación externa de todo el miembro.",
      "D": "Una fractura de tibia suele producir dolor y deformidad en la pierna, no el patrón proximal característico."
    },
    "src": "BMJ Best Practice · Hip fractures, presentación y diagnóstico",
    "src_url": "https://bestpractice.bmj.com/topics/en-us/387"
  },
  {
    "originalId": "julio-2024:31",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El bupropión disminuye el umbral convulsivo. Una epilepsia conocida contraindica su uso para cesación tabáquica, aun si el paciente lleva tiempo sin crisis.",
    "o": {
      "B": "La presión debe controlarse durante el tratamiento, pero la hipertensión controlada por sí sola no constituye esta contraindicación.",
      "C": "La diabetes exige considerar factores como hipoglucemias y tratamientos concomitantes. El diagnóstico por sí solo no equivale a epilepsia.",
      "D": "La dislipidemia no es una contraindicación para bupropión."
    },
    "src": "Ministerio de Salud · Guía de práctica clínica nacional de tratamiento de la adicción al tabaco, bupropión",
    "src_url": "https://www.santafe.gov.ar/index.php/web/content/download/249038/1309109/",
    "stem": "¿Cuál de estos antecedentes contraindica el bupropión para dejar de fumar?",
    "options": [
      "Epilepsia diagnosticada.",
      "Hipertensión arterial controlada.",
      "Diabetes tipo 2 estable sin hipoglucemias.",
      "Dislipidemia."
    ]
  },
  {
    "originalId": "julio-2024:32",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La fiebre, la voz apagada, la dificultad para manejar secreciones y la postura en trípode sugieren epiglotitis con obstrucción de la vía aérea superior. Hay que evitar agitar al chico o forzar la inspección faríngea y convocar a personal experto en vía aérea.",
    "o": {
      "B": "En el crup predominan tos perruna y disfonía. La sialorrea marcada y la postura en trípode favorecen epiglotitis.",
      "C": "El asma produce obstrucción bronquial con sibilancias espiratorias. No explica el estridor con sialorrea.",
      "D": "La neumonía compromete el parénquima pulmonar y no suele producir voz apagada con dificultad para tragar secreciones."
    },
    "src": "Royal Children’s Hospital Melbourne · Acute upper airway obstruction, diagnóstico diferencial",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/acute_upper_airway_obstruction/",
    "stem": "Niño febril con voz apagada, sialorrea, estridor y postura en trípode sin tos perruna. ¿Cuál es el diagnóstico prioritario?",
    "options": [
      "Epiglotitis aguda",
      "Laringotraqueítis (crup)",
      "Asma bronquial",
      "Neumonía"
    ]
  },
  {
    "originalId": "julio-2024:33",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Si hay lesiones herpéticas activas en una mama, se suspende temporalmente la alimentación desde ese lado y se descarta la leche extraída de allí hasta que cicatricen. Puede ofrecerse la mama sana, cubriendo las lesiones y cuidando la higiene de manos.",
    "o": {
      "B": "La mastitis no complicada suele permitir continuar la lactancia según tolerancia.",
      "C": "La gripe materna no contraindica la leche. Se refuerzan las medidas para reducir el contagio respiratorio.",
      "D": "El uso de un antibiótico compatible con lactancia no requiere suspender las tomas."
    },
    "src": "CDC · Herpes Simplex Virus and Breastfeeding, lesiones en la mama",
    "src_url": "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/illnesses-conditions/herpes.html",
    "stem": "¿En qué situación se debe interrumpir temporalmente la alimentación desde la mama afectada, aunque pueda continuarse desde la contralateral sana?",
    "options": [
      "Lesiones activas por herpes simple en el pezón.",
      "Mastitis no complicada sin lesiones herpéticas.",
      "Gripe materna.",
      "Tratamiento materno con un antibiótico compatible con la lactancia."
    ]
  },
  {
    "originalId": "julio-2024:34",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En un niño de cinco años, la renguera progresiva y la limitación de abducción y rotación interna orientan a necrosis avascular de la cabeza femoral. La línea radiolúcida subcondral en semiluna corresponde a una fractura subcondral en la epífisis comprometida.",
    "o": {
      "B": "La epifisiólisis suele presentarse en adolescentes con desplazamiento a través de la fisis, no con esta lesión epifisaria subcondral.",
      "C": "La artritis séptica suele tener comienzo agudo con dolor marcado y limitación intensa. La imagen descripta favorece Perthes.",
      "D": "La sinovitis transitoria puede causar renguera, pero no produce fractura subcondral epifisaria."
    },
    "src": "StatPearls · Legg-Calvé-Perthes Disease, examen físico y evaluación radiográfica",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK513230/",
    "stem": "Niño de 5 años con varias semanas de renguera, sin fiebre ni traumatismo. La abducción y la rotación interna de la cadera están limitadas. En la radiografía de perfil se observa una línea radiolúcida subcondral en semiluna en la cabeza femoral. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "julio-2024:35",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La epistaxis recurrente y las equimosis fáciles sugieren un trastorno de la hemostasia primaria. Con plaquetas normales y antecedentes familiares en ambos sexos, la enfermedad de von Willebrand es la primera sospecha entre estas opciones. Se estudian antígeno y actividad del factor von Willebrand y factor VIII.",
    "o": {
      "A": "En la hemofilia A grave predominan hemartrosis y hematomas profundos por déficit de factor VIII.",
      "B": "El déficit de vitamina K altera factores de coagulación y suele prolongar el tiempo de protrombina. No explica tan bien el patrón familiar.",
      "C": "La hemofilia B se debe a déficit de factor IX y típicamente produce sangrado profundo, no este patrón mucocutáneo familiar."
    },
    "src": "ASH/ISTH/NHF/WFH · Guía de diagnóstico de enfermedad de von Willebrand, evaluación del sangrado mucocutáneo",
    "src_url": "https://www.hematology.org/-/media/hematology/files/clinicians/guidelines/update-vwd-resources-01_2024/diagnosis-executive-summary/vwd-guidelines_diagnosis-summary_english_sept-2023.pdf",
    "stem": "Niña de 4 años con epistaxis recurrente, algunas veces con necesidad de taponamiento, y equimosis fáciles. Su madre y su abuelo materno tienen sangrado mucoso similar. Recuento de plaquetas y tiempo de protrombina normales. ¿Cuál es la primera sospecha?"
  },
  {
    "originalId": "julio-2024:36",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El meningismo febril con pleocitosis neutrofílica, glucosa baja y bacterias en el Gram indica meningitis bacteriana. Los diplococos grampositivos orientan a neumococo y justifican antibióticos urgentes sin esperar el cultivo.",
    "o": {
      "A": "La trombocitopenia inmune suele causar petequias o sangrado y no explica bacterias en el LCR.",
      "C": "El síndrome urémico hemolítico combina anemia hemolítica microangiopática, plaquetopenia y lesión renal. No produce este patrón infeccioso del LCR.",
      "D": "La leucemia puede afectar el sistema nervioso central, pero no explica diplococos en un LCR con datos de infección aguda."
    },
    "src": "OMS · Guidelines on meningitis diagnosis, treatment and care, 2025, tabla 3.1",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK614844/table/ch3.tab1/",
    "stem": "Niño con fiebre, meningismo y convulsión. El LCR muestra neutrofilia, hipoglucorraquia y diplococos grampositivos. ¿Cuál es el diagnóstico?",
    "options": [
      "Púrpura trombocitopénica idiopática",
      "Meningitis bacteriana",
      "Síndrome urémico hemolítico",
      "Leucemia aguda"
    ]
  },
  {
    "originalId": "julio-2024:37",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El exantema que aparece al ceder la fiebre en un lactante que recupera el buen estado general es típico de exantema súbito. Corresponden hidratación, observación y pautas de alarma.",
    "o": {
      "B": "Un antibiótico no acorta esta infección viral y no hay datos de foco bacteriano.",
      "C": "La roséola habitual del lactante inmunocompetente no requiere antivirales sistémicos.",
      "D": "La internación no se indica de rutina si está afebril, se hidrata y conserva buen estado general."
    },
    "src": "Manual MSD · Roséola infantil, evolución clínica y tratamiento",
    "src_url": "https://www.msdmanuals.com/es/hogar/salud-infantil/infecciones-v%C3%ADricas-frecuentes-en-lactantes-y-ni%C3%B1os/ros%C3%A9ola-infantil?ruleredirectid=760"
  },
  {
    "originalId": "julio-2024:38",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "A las 33 semanas, la hipertensión gestacional persistente sin criterios de gravedad requiere evaluación obstétrica, tratamiento antihipertensivo según las cifras y vigilancia materno-fetal estrecha. NICE no indica internación sistemática con estas cifras si la evaluación es tranquilizadora y el seguimiento está garantizado.",
    "o": {
      "B": "Antes de las 37 semanas, con TA menor de 160/110 y sin otra indicación materna o fetal, no corresponde inducir el parto de inmediato.",
      "C": "Diferir los controles hasta el término omite el riesgo de progresión a preeclampsia.",
      "D": "Sin infección ni otra indicación de profilaxis, los antibióticos no tratan la hipertensión."
    },
    "src": "NICE NG133 · Hypertension in pregnancy, tabla 1, hipertensión gestacional",
    "src_url": "https://www.nice.org.uk/guidance/ng133/chapter/recommendations",
    "stem": "Primigesta de 33 semanas, previamente normotensa, con TA persistente de 150/100 mmHg confirmada en evaluación obstétrica. No tiene síntomas de alarma, proteinuria ni disfunción orgánica. La evaluación fetal es normal y se garantiza seguimiento estrecho. Según NICE, ¿cuál es la conducta?",
    "options": [
      "Ofrecer antihipertensivo si persisten estas cifras y programar vigilancia materno-fetal estrecha.",
      "Inducir el parto de inmediato sólo por esta presión.",
      "Dar el alta sin controles hasta el término.",
      "Indicar antibióticos profilácticos."
    ]
  },
  {
    "originalId": "julio-2024:39",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "A término se puede ofrecer inducción temprana o una espera inicial acordada en pacientes de bajo riesgo. Si pasan unas 24 horas sin trabajo de parto, se ofrece inducción por el riesgo infeccioso creciente.",
    "o": {
      "B": "El alta sin un plan de finalización ni reevaluación no aborda la rotura prolongada a término.",
      "C": "La rotura de membranas por sí sola no indica cesárea urgente con presentación cefálica y evaluación fetal normal.",
      "D": "La tocolisis no tiene indicación a término y en este caso ni siquiera hay contracciones."
    },
    "src": "NICE NG207 · Inducing labour, rotura de membranas antes del trabajo de parto a término",
    "src_url": "https://www.nice.org.uk/guidance/ng207/resources/inducing-labour-pdf-66143719773637",
    "stem": "Gestante de 37 semanas con rotura de membranas confirmada hace 24 horas, líquido claro y sin contracciones. Está afebril, sin sangrado ni signos de infección. Presentación cefálica, monitoreo fetal normal y sin contraindicación para parto vaginal. ¿Qué conducta corresponde ofrecer ahora?"
  },
  {
    "originalId": "julio-2024:40",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El sangrado con hipertonía uterina dolorosa y muerte fetal sugiere desprendimiento placentario grave. El sangrado visible puede ser escaso si la hemorragia queda oculta. Se inicia estabilización materna, se evalúa la coagulación y se procede a la finalización; si está estable y no hay contraindicación, suele preferirse la vía vaginal.",
    "o": {
      "B": "La placenta previa suele producir sangrado indoloro con útero blando. La conducta expectante no es apropiada en este contexto.",
      "C": "La amenaza de parto pretérmino no explica el útero persistentemente hipertónico con muerte fetal. La tocolisis demoraría el manejo.",
      "D": "Una hipertensión sin criterios de gravedad no explica por sí sola el cuadro. El sangrado y la muerte fetal impiden manejo ambulatorio."
    },
    "src": "Handbook of Obstetrics Guideline · Management of antepartum haemorrhage secondary to placental abruption, algoritmo 22",
    "src_url": "https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/perkhidmatan-OG-dan-pediatrik/FINAL_DRAF_LAYOUT_Handbook_of_Obstetrics_Guideline_PDF_compressed.pdf",
    "stem": "Gestante de 34 semanas con hipertensión, dolor uterino de comienzo brusco, hipertonía persistente y sangrado vaginal escaso. La ecografía confirma muerte fetal. ¿Qué diagnóstico y conducta son más apropiados?"
  },
  {
    "originalId": "julio-2024:41",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El calendario argentino indica una dosis de dTpa a partir de la semana 20 en cada embarazo, independientemente de las dosis previas. Además de la protección antitetánica, los anticuerpos maternos protegen al recién nacido frente a la tos convulsa. Se revisa el carnet para completar las dosis faltantes.",
    "o": {
      "B": "Las dosis válidas documentadas se cuentan. Un intervalo prolongado no obliga a reiniciar el esquema.",
      "C": "Las dosis anteriores no reemplazan la indicación de dTpa en cada embarazo.",
      "D": "Esperar al puerperio pierde la oportunidad de transferir anticuerpos al feto durante esta gestación."
    },
    "src": "Ministerio de Salud de la Nación · Vacuna triple bacteriana acelular, indicación durante el embarazo",
    "src_url": "https://www.argentina.gob.ar/node/8941",
    "stem": "En Argentina, una gestante de 20 semanas tiene dos dosis documentadas de vacuna con componente antitetánico en un embarazo anterior hace tres años. Aún no recibió dTpa en el embarazo actual. ¿Cuál es la conducta hoy?",
    "options": [
      "Administrar una dosis de triple bacteriana acelular (dTpa) y registrar la dosis en su esquema.",
      "Reiniciar todas las dosis desde cero.",
      "Omitir toda vacunación por las dos dosis previas.",
      "Postergar la dTpa hasta el puerperio."
    ]
  },
  {
    "originalId": "julio-2024:42",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La sospecha de torsión anexial requiere laparoscopía oportuna para confirmar el diagnóstico y destorcer el anexo. Se procura preservar el ovario incluso si inicialmente tiene aspecto oscuro, porque puede recuperar función.",
    "o": {
      "A": "Esperar seis meses prolonga la isquemia y puede causar pérdida ovárica.",
      "B": "Los anticonceptivos no revierten la torsión del pedículo vascular.",
      "D": "La ooforectomía bilateral sistemática es innecesaria y causaría pérdida endocrina y reproductiva."
    },
    "src": "ACOG · Committee Opinion 783, Adnexal Torsion in Adolescents",
    "src_url": "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2019/08/adnexal-torsion-in-adolescents",
    "stem": "Adolescente con masa ovárica, dolor unilateral súbito intenso y vómitos. Se sospecha torsión anexial. ¿Qué conducta se prefiere?",
    "options": [
      "Ecografía de control en seis meses",
      "Anticonceptivos como tratamiento urgente",
      "Laparoscopia urgente con detorsión y preservación del ovario cuando sea posible",
      "Ooforectomía bilateral sistemática"
    ]
  },
  {
    "originalId": "julio-2024:43",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Ante citología de alto grado y un área anormal visible, la biopsia dirigida permite establecer el diagnóstico histológico. Si corresponde muestreo endocervical o tratamiento escisional se decide según el riesgo y los hallazgos completos.",
    "o": {
      "B": "Repetir la citología en seis meses sin estudiar la lesión visible puede demorar el diagnóstico de una lesión de alto grado o invasora.",
      "C": "Los antibióticos no caracterizan ni tratan una lesión escamosa intraepitelial de alto grado.",
      "D": "La histerectomía inmediata sin histología no es la conducta diagnóstica inicial adecuada."
    },
    "src": "IARC · Handbooks of Cancer Prevention, Cervical Cancer Screening, evaluación colposcópica y biopsia",
    "src_url": "https://publications.iarc.who.int/media/download/6556"
  },
  {
    "originalId": "julio-2024:44",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "BI-RADS 0 significa evaluación incompleta. Si ya se hicieron las proyecciones diagnósticas y falta caracterizar el correlato del nódulo palpable, corresponde ecografía dirigida y verificar la concordancia clínica e imagenológica antes de definir una biopsia.",
    "o": {
      "B": "La eventual biopsia se decide según sospecha y concordancia. No se indica exéresis inmediata sólo por BI-RADS 0.",
      "C": "El control a seis meses exige haber completado la evaluación y asignado una categoría final apropiada.",
      "D": "El tratamiento hormonal empírico no caracteriza la lesión ni excluye malignidad."
    },
    "src": "American College of Radiology · BI-RADS Atlas, Mammography FAQ, categoría 0 e imágenes adicionales",
    "src_url": "https://cs.acr.org/-/media/ACR/Files/RADS/BI-RADS/Mammography-FAQ.pdf",
    "stem": "Mujer de 46 años con nódulo palpable en el cuadrante superoexterno derecho. Tras las proyecciones mamográficas diagnósticas, el informe BI-RADS 0 solicita caracterizar con imágenes adicionales la zona palpable y diferenciar una lesión sólida de un quiste. ¿Cuál es el siguiente estudio?"
  },
  {
    "originalId": "julio-2024:45",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Los miomas submucosos protruyen hacia la cavidad y alteran la superficie endometrial, por lo que se asocian especialmente a sangrado abundante. La localización se determina por imágenes y el sangrado aislado no prueba que un mioma sea la causa.",
    "o": {
      "B": "Un mioma enteramente intramural se ubica en el espesor del miometrio y no protruye en la cavidad.",
      "C": "Un mioma subseroso crece hacia la superficie externa del útero y suele producir síntomas de masa.",
      "D": "El pediculado externo se proyecta hacia el peritoneo. No corresponde al nódulo intracavitario descripto."
    },
    "src": "FIGO · The two FIGO systems for abnormal uterine bleeding, revisión 2018, subclasificación de leiomiomas",
    "src_url": "https://advi.com/wp-content/uploads/2024/10/Munro-Int-J-Gynaecol-Obstet-2018.pdf",
    "stem": "Mujer de 40 años con sangrado uterino abundante. La ecografía identifica un mioma que protruye en la cavidad endometrial. ¿Qué localización explica mejor ese hallazgo y su relación con el sangrado?"
  },
  {
    "originalId": "julio-2024:46",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La hemorragia obstétrica con shock puede causar isquemia de la adenohipófisis. La falta de prolactina explica la agalactia y el déficit de ACTH puede causar hipotensión, hipoglucemia e hiponatremia. La sospecha de insuficiencia suprarrenal aguda requiere tratamiento urgente.",
    "o": {
      "B": "La depresión posparto no explica el patrón endocrino agudo asociado a shock hemorrágico previo.",
      "C": "El hipotiroidismo primario no integra adecuadamente el antecedente de hipoperfusión con déficit agudo de lactancia e hipoglucemia.",
      "D": "El síndrome antifosfolípido predispone a trombosis y morbilidad obstétrica. No es la explicación típica de este cuadro tras hemorragia masiva."
    },
    "src": "Pituitary · Sheehan syndrome: a current approach to a dormant disease, manifestaciones agudas",
    "src_url": "https://link.springer.com/content/pdf/10.1007/s11102-024-01481-1.pdf",
    "stem": "Mujer con hemorragia posparto masiva por atonía y shock que requirió transfusión. Tras controlar el sangrado y reponer volumen, persisten hipotensión y astenia, con hipoglucemia, hiponatremia y ausencia de producción de leche. ¿Qué complicación endocrina se debe sospechar?"
  },
  {
    "originalId": "julio-2024:47",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El hemoperitoneo con compromiso circulatorio inicial sugiere rotura y exige control quirúrgico urgente junto con reanimación y disponibilidad de hemoderivados. En esta paciente estabilizada con trompa contralateral sana es apropiada la salpingectomía laparoscópica. La vía se ajusta si reaparece inestabilidad.",
    "o": {
      "A": "El metotrexato se reserva para casos seleccionados sin rotura ni sangrado activo significativo.",
      "B": "La conducta expectante expondría a nueva hemorragia ante una masa tubaria de 5 cm con abundante sangre libre.",
      "D": "Un legrado uterino no controla el sangrado de la trompa afectada."
    },
    "src": "NICE NG126 · Embarazo ectópico tubario, indicaciones de cirugía y elección de la vía",
    "src_url": "https://www.nice.org.uk/guidance/ng126/evidence/full-guideline-pdf-6772587518",
    "stem": "Mujer de 32 años con amenorrea de ocho semanas, dolor abdominal, taquicardia y palidez. Ecografía: embarazo tubario derecho de 5 cm y abundante hemoperitoneo. Hb 7 g/dL. Tras iniciar reanimación recupera estabilidad suficiente para laparoscopía. La trompa contralateral es normal y hay equipo quirúrgico disponible. ¿Cuál es la conducta definitiva urgente?"
  },
  {
    "originalId": "julio-2024:48",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Después de la rotura del preservativo se ofrece anticoncepción de emergencia cuanto antes. Si la paciente elige una píldora, el levonorgestrel 1,5 mg por vía oral en dosis única es adecuado. La migraña y el tabaquismo no contraindican esta dosis sin estrógeno.",
    "o": {
      "B": "Un ciclo habitual de anticonceptivos combinados por 21 días no es un esquema de anticoncepción de emergencia para la relación previa.",
      "C": "El DIU de cobre colocado dentro de la ventana de emergencia es otra opción eficaz. Posponerlo fuera de esa ventana no protege para esta exposición.",
      "D": "La migraña no justifica dejarla sin anticoncepción de emergencia con levonorgestrel."
    },
    "src": "AMAdA · Consenso de anticoncepción de emergencia 2026, píldoras de levonorgestrel",
    "src_url": "https://amada.org.ar/images/AMAdA_Consenso_de_anticoncepcion_de_emergencia_2026.pdf",
    "stem": "Mujer de 20 años consulta 12 horas después de la rotura de un preservativo. Fuma y tiene migraña en tratamiento con propranolol. Luego de recibir información sobre píldoras y DIU, elige anticoncepción de emergencia oral. ¿Qué conducta corresponde?",
    "options": [
      "Ofrecer levonorgestrel 1,5 mg por vía oral en dosis única ahora.",
      "Iniciar un ciclo convencional de anticonceptivos combinados durante 21 días como única medida.",
      "Diferir la colocación del DIU de cobre hasta la próxima menstruación como única medida.",
      "Descartar anticoncepción de emergencia por la migraña."
    ]
  },
  {
    "originalId": "julio-2024:49",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor en fosa ilíaca izquierda con fiebre y neutrofilia concuerda con inflamación diverticular. La TC localiza el foco en los divertículos y muestra un absceso pericolónico, de modo que se trata de una diverticulitis aguda complicada.",
    "o": {
      "B": "La TC debería identificar inflamación apendicular. El foco demostrado aquí es peridiverticular.",
      "C": "La colitis ulcerosa afecta la mucosa de manera continua y no explica tan bien el absceso centrado en un divertículo inflamado.",
      "D": "Una obstrucción mecánica se reconoce por dilatación proximal y punto de transición. Esos no son los hallazgos descriptos."
    },
    "src": "Swiss consensus on the management of acute diverticulitis · BJS Open 2024, diverticulitis complicada",
    "src_url": "https://academic.oup.com/bjsopen/article/8/1/zrad165/7611303"
  },
  {
    "originalId": "julio-2024:50",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Ranson combina criterios del ingreso con otros que se registran durante las primeras 48 horas. Por eso no puede completarse al recibir al paciente y tampoco debe esperarse el puntaje para tratar una falla orgánica.",
    "o": {
      "B": "La amilasa contribuye al diagnóstico, pero su magnitud no constituye la escala pronóstica solicitada.",
      "C": "La ecografía sirve ante sospecha de litiasis biliar. No suma las variables clínicas y bioquímicas de Ranson.",
      "D": "El hemograma aporta algunos datos, pero se necesitan variables adicionales y su evolución para completar el puntaje."
    },
    "src": "South Eastern Sydney Local Health District · Assessing the severity of acute pancreatitis, Ranson criteria",
    "src_url": "https://www.seslhd.health.nsw.gov.au/sites/default/files/groups/POWHED/docs/Tintinalli_Summary/Gastroenterology_and_GS/PANCREATITISANDCHOLECYSTITIS.pdf",
    "stem": "¿Qué escala pronóstica clásica de pancreatitis aguda suma variables iniciales y otras de las primeras 48 horas?",
    "options": [
      "Escala de Ranson al ingreso y a las 48 horas",
      "Niveles de amilasa sérica",
      "Ecografía abdominal seriada",
      "Hemograma completo"
    ]
  },
  {
    "originalId": "julio-2024:51",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La TC multifásica con protocolo pancreático permite evaluar contacto arterial, compromiso venoso y posibilidad de reconstrucción. Junto con la búsqueda de metástasis y la aptitud clínica, estos datos orientan si es posible una resección con intención curativa.",
    "o": {
      "A": "El tamaño aislado no establece si el tumor invade vasos mayores ni si puede extirparse por completo.",
      "B": "El CA 19-9 aporta información biológica, pero no define por sí solo los planos vasculares ni la resecabilidad.",
      "D": "El dolor no determina la extensión anatómica ni la posibilidad de obtener márgenes libres."
    },
    "src": "NCCN · Pancreatic Adenocarcinoma, versión 2.2026, criterios anatómicos de resecabilidad",
    "src_url": "https://new2026.epc-pancreasacademy.com/wp-content/uploads/2026/07/NCCN-2.2026.pdf",
    "stem": "Paciente en condiciones clínicas de cirugía mayor con adenocarcinoma de cabeza pancreática, sin metástasis a distancia. ¿Cuál de estos datos tiene mayor peso para decidir si el tumor es anatómicamente resecable mediante duodenopancreatectomía?"
  },
  {
    "originalId": "julio-2024:52",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor cortante al evacuar tras el paso de materia fecal dura, con espasmo esfinteriano, es típico de fisura aguda. Inicialmente se busca ablandar las heces con fibra y líquidos, aliviar el dolor y usar baños de asiento. No corresponde forzar un tacto muy doloroso.",
    "o": {
      "B": "Un absceso suele causar dolor continuo y progresivo, a veces con tumefacción o fiebre. El patrón ligado a la defecación favorece fisura.",
      "C": "Las hemorroides internas suelen producir sangrado indoloro. La ligadura no trata una fisura aguda.",
      "D": "La proctitis suele acompañarse de tenesmo, secreción o sangrado y requiere evaluación etiológica antes de seleccionar antibióticos."
    },
    "src": "American Society of Colon and Rectal Surgeons · Anal Fissure, manejo inicial de la fisura aguda",
    "src_url": "https://fascrs.org/Web/Patients/Diseases-and-Conditions/A-Z/Anal-Fissure-Expanded-Information.aspx"
  },
  {
    "originalId": "julio-2024:53",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La disfagia para líquidos y sólidos con regurgitación y retención esofágica sugiere acalasia. La endoscopía descarta una obstrucción mecánica o pseudoacalasia y la manometría de alta resolución confirma y clasifica el trastorno para elegir tratamiento.",
    "o": {
      "B": "El adelgazamiento obliga a descartar cáncer por endoscopía, pero no se indica esofagectomía sin diagnóstico histológico y estadificación.",
      "C": "Un ensayo aislado con inhibidor de bomba no evalúa la disfagia progresiva ni la retención esofágica.",
      "D": "El espasmo distal puede causar disfagia, pero el vaciamiento deficiente con estrechamiento distal liso favorece acalasia. Se requiere manometría antes de tratar."
    },
    "src": "American College of Gastroenterology · Clinical Guidelines: Diagnosis and Management of Achalasia",
    "src_url": "https://socgastro.org.br/novo/wp-content/uploads/2021/01/ACG_Clinical_Guidelines__Diagnosis_and_Management.18-1.pdf",
    "stem": "Mujer de 43 años con disfagia para líquidos y sólidos, regurgitación nocturna y adelgazamiento. El esofagograma muestra dilatación con retención de contraste y estrechamiento distal liso en pico de pájaro. ¿Cuál es el diagnóstico presuntivo y cómo se completa el estudio?",
    "options": [
      "Acalasia: endoscopía alta para descartar obstrucción y manometría esofágica de alta resolución.",
      "Cáncer esofágico: indicar esofagectomía sin tomar biopsia.",
      "Reflujo gastroesofágico: indicar sólo un inhibidor de bomba.",
      "Espasmo esofágico: comenzar calcioantagonistas sin otros estudios."
    ]
  },
  {
    "originalId": "julio-2024:54",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Ocho horas equivalen a 480 minutos. Con este equipo, 1.200 mL × 20 gotas/mL ÷ 480 minutos = 50 gotas/min, equivalentes a 150 mL/h.",
    "o": {
      "A": "A 25 gotas/min pasarían 600 mL en ocho horas con este equipo.",
      "C": "A 75 gotas/min pasarían 1.800 mL en ocho horas.",
      "D": "A 100 gotas/min pasarían 2.400 mL, el doble del volumen indicado."
    },
    "src": "OpenStax · Clinical Nursing Skills, sección 13.3, cálculo de infusión por gravedad",
    "src_url": "https://openstax.org/books/clinical-nursing-skills/pages/13-3-intravenous-infusion",
    "stem": "Se indican 1.200 mL de solución fisiológica en ocho horas por gravedad con un equipo cuyo factor es de 20 gotas/mL. ¿A cuántas gotas por minuto se regula la infusión?"
  },
  {
    "originalId": "julio-2024:55",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La fase II estudia actividad terapéutica preliminar en personas con la enfermedad y sigue evaluando seguridad y dosis. El objetivo y el momento del desarrollo permiten clasificar el ensayo; el cegamiento o el tamaño muestral por sí solos no definen la fase.",
    "o": {
      "A": "La fase I se centra en farmacología humana inicial, tolerabilidad y dosis. Esa etapa ya se completó en el caso.",
      "C": "La fase III procura confirmar el beneficio y caracterizar el balance beneficio-riesgo antes de solicitar aprobación. Aquí se exploran dosis y una señal inicial de eficacia.",
      "D": "Los investigadores asignan las dosis al azar, por lo que es un estudio experimental."
    },
    "src": "FDA · Drug Development and Review Definitions, Phase 1, Phase 2 and Phase 3",
    "src_url": "https://www.fda.gov/drugs/investigational-new-drug-application-ind/drug-development-and-review-definitions",
    "stem": "Tras completar los estudios iniciales de seguridad y farmacocinética, se asignan al azar cuatro dosis de un fármaco a 60 pacientes con la enfermedad objetivo. El ensayo busca una señal preliminar de eficacia, estimar efectos adversos y seleccionar la dosis para un ensayo confirmatorio. ¿A qué fase corresponde?"
  },
  {
    "originalId": "julio-2024:56",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La imagen anecoica en el receso de Morrison corresponde a líquido libre intraperitoneal. En el contexto traumático se presume sangre hasta demostrar otra causa, pero la imagen aislada no identifica el órgano lesionado.",
    "o": {
      "B": "El FAST no demuestra con certeza perforación de víscera hueca por la sola presencia de líquido.",
      "C": "El receso hepatorrenal no muestra directamente la integridad ósea de la pelvis.",
      "D": "La ventana hepatorrenal no permite atribuir el líquido al bazo ni graduar una lesión esplénica."
    },
    "src": "ACEP · Emergency Ultrasound Imaging Criteria Compendium, ecografía en trauma",
    "src_url": "https://www.acep.org/siteassets/sites/acep/media/ultrasound/usimagingcriteriacompendium.pdf",
    "stem": "En el FAST de un traumatizado aparece una banda anecoica en el receso hepatorrenal. ¿Qué muestra directamente la imagen?",
    "options": [
      "Líquido libre en la cavidad peritoneal",
      "Lesión de víscera hueca con certeza",
      "Fractura de pelvis",
      "Lesión esplénica leve con exactitud anatómica"
    ]
  },
  {
    "originalId": "julio-2024:57",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El gastrinoma es un tumor neuroendocrino, habitualmente duodenal o pancreático, que secreta gastrina. La hipersecreción ácida resultante puede causar úlceras recurrentes y diarrea.",
    "o": {
      "A": "El síndrome carcinoide se asocia con mediadores como serotonina y puede causar rubor y diarrea. No define hipersecreción ácida por gastrina.",
      "C": "El insulinoma produce insulina y causa episodios de hipoglucemia.",
      "D": "El adenocarcinoma gástrico es una neoplasia epitelial y no es la causa del síndrome de Zollinger-Ellison."
    },
    "src": "NIDDK · Zollinger-Ellison Syndrome, causas y fisiopatología",
    "src_url": "https://www.niddk.nih.gov/health-information/digestive-diseases/zollinger-ellison-syndrome"
  },
  {
    "originalId": "julio-2024:58",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Un hermano con cáncer colorrectal diagnosticado antes de los 60 años es un familiar de primer grado que modifica el riesgo. Con colonoscopía completa normal y sin síndrome hereditario identificado, corresponde repetirla a los cinco años.",
    "o": {
      "A": "Diez años es el intervalo habitual después de una colonoscopía normal en personas de riesgo promedio.",
      "C": "El test de sangre oculta anual no reemplaza la colonoscopía periódica recomendada para este patrón familiar.",
      "D": "Una colonoscopía normal no elimina el incremento de riesgo por el antecedente del hermano."
    },
    "src": "Ministerio de Salud de la Nación · Cáncer colorrectal en la Argentina, estrategias según antecedentes familiares",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000001001cnt-2017-09-08-diagnostico-situacional-cancer-colorrectal-argentina.pdf",
    "stem": "Varón de 60 años asintomático, con colonoscopía completa de buena calidad normal. Su hermano tuvo cáncer colorrectal diagnosticado a los 55 años. No hay síndrome hereditario identificado, antecedentes de pólipos ni enfermedad inflamatoria intestinal. ¿Qué estrategia corresponde?"
  },
  {
    "originalId": "julio-2024:59",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La afirmación incorrecta es que el megacolon tóxico sea la complicación más frecuente. Puede ocurrir en una colitis grave, pero en Crohn son característicos los fenotipos estenosante y penetrante, con obstrucciones, abscesos o fístulas.",
    "o": {
      "A": "La afirmación es verdadera: Crohn puede afectar desde la boca hasta el ano, con predilección por íleon terminal y colon.",
      "B": "La inflamación puede comprometer todo el espesor de la pared intestinal, lo que explica parte de sus complicaciones.",
      "C": "Las fístulas enterales o perianales son una manifestación reconocida de enfermedad penetrante."
    },
    "src": "Manual MSD profesional · Enfermedad de Crohn, distribución y complicaciones",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-gastrointestinales/enfermedad-inflamatoria-intestinal-ibd/enfermedad-de-crohn?sccamp=sccamp"
  },
  {
    "originalId": "julio-2024:60",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La infección crónica por VHB aumenta el riesgo de carcinoma hepatocelular incluso sin cirrosis. La cirrosis sigue siendo un factor mayor de riesgo global y la vigilancia se individualiza según el perfil del paciente.",
    "o": {
      "B": "La hepatitis A no evoluciona a infección crónica y no tiene esa asociación oncológica.",
      "C": "La litiasis vesicular no es un factor mayor de carcinoma hepatocelular.",
      "D": "Una exposición aguda aislada a alcohol no equivale al daño hepático crónico por alcohol que puede conducir a cirrosis."
    },
    "src": "AASLD · Practice Guideline on Treatment of Chronic Hepatitis B, grupos de riesgo para vigilancia de hepatocarcinoma",
    "src_url": "https://www.aasld.org/sites/default/files/2025-11/CHB%20Educational%20Slide%20Set%20Final%202.pdf",
    "stem": "¿Cuál de estos antecedentes aumenta de manera reconocida el riesgo de carcinoma hepatocelular aun en ausencia de cirrosis?"
  },
  {
    "originalId": "julio-2024:61",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La remodelación desorganizada produce focos densos y parcheados que, en la bóveda craneal, recuerdan copos de algodón. El aspecto varía según predomine la fase lítica, mixta o esclerótica.",
    "o": {
      "A": "El patrón granular en sal y pimienta se asocia típicamente con hiperparatiroidismo.",
      "C": "El cráneo en cepillo refleja expansión de la médula hematopoyética y puede verse en anemias hemolíticas crónicas.",
      "D": "Las lesiones líticas en sacabocados son clásicas del mieloma múltiple y no corresponden a la esclerosis parcheada de Paget."
    },
    "src": "RadioGraphics · Paget Disease of Bone: Review of Radiographic Features, compromiso craneal",
    "src_url": "https://geiselmed.dartmouth.edu/radiology/wp-content/uploads/sites/47/2019/04/PagetsDisease_of_Bone_Radiologic_and_Pathologic_Correlation.pdf",
    "stem": "¿Qué signo radiográfico es característico de Paget óseo en el cráneo durante la fase mixta o esclerótica?",
    "options": [
      "Cráneo en sal y pimienta",
      "Esclerosis parcheada en copos de algodón",
      "Cráneo en cepillo",
      "Lesiones en sacabocados sin esclerosis"
    ]
  },
  {
    "originalId": "julio-2024:62",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El esquema habitual con vacuna antimeningocócica conjugada tetravalente incluye dos dosis en la serie primaria, a los tres y cinco meses, y un refuerzo a los quince meses.",
    "o": {
      "A": "El calendario no inicia esta serie al nacer y a los dos meses.",
      "C": "Una sola dosis a los doce meses omite la serie primaria del lactante y el refuerzo.",
      "D": "Limitarse a edades escolares deja sin cobertura el esquema recomendado durante la primera infancia."
    },
    "src": "Ministerio de Salud de la Nación · Calendario Nacional de Vacunación, esquema antimeningocócico",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2025-12-23_infografia_calendario_vacunas.pdf",
    "stem": "Según el calendario argentino de 2026, ¿cuál es el esquema antimeningocócico habitual de la primera infancia?",
    "options": [
      "Recién nacido y dos meses",
      "Tres y cinco meses con refuerzo a los quince meses",
      "Una dosis a los doce meses",
      "Seis y doce años únicamente"
    ]
  },
  {
    "originalId": "julio-2024:63",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La primera dosis programada de triple viral corresponde a los doce meses. La modificación de 2026 establece la segunda entre los quince y los dieciocho meses para las cohortes alcanzadas.",
    "o": {
      "A": "Los dos meses no son la edad de inicio de la triple viral en el calendario habitual.",
      "B": "En ciertos brotes o viajes puede indicarse una dosis adicional antes del año. Eso no cambia la edad de la primera dosis del esquema habitual.",
      "D": "Los dieciocho meses pueden estar dentro de la ventana de la segunda dosis. Esperar hasta entonces demoraría la primera."
    },
    "src": "Ministerio de Salud de la Nación · Resolución 339/2026, calendario de vacuna triple viral",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-339-2026-423397"
  },
  {
    "originalId": "julio-2024:64",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "A los quince meses se inicia el esquema habitual contra varicela. La pregunta distingue comenzar una serie de recibir otras dosis o refuerzos que también pueden corresponder en esta visita.",
    "o": {
      "A": "La triple viral se inicia a los doce meses. Desde 2026 la segunda dosis puede coincidir con la visita de los quince meses.",
      "C": "La vacunación contra hepatitis B se inicia al nacer.",
      "D": "La serie de vacuna conjugada antineumocócica se inicia durante los primeros meses, no a los quince."
    },
    "src": "Ministerio de Salud de la Nación · Vacunación hasta los dos años, dosis correspondientes a los 15 meses",
    "src_url": "https://www.argentina.gob.ar/salud/vacunas/vacunacion-niniosyninias",
    "stem": "En Argentina, un chico sano de 15 meses tiene todas las dosis previas del calendario al día. De estas vacunas, ¿para cuál le corresponde ahora la primera dosis del esquema habitual?"
  },
  {
    "originalId": "julio-2024:65",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La atropina antagoniza los efectos muscarínicos que causan broncorrea y broncoespasmo. Se administra junto con soporte respiratorio y se titula según secreciones y ventilación. La pralidoxima puede complementar el tratamiento del organofosforado.",
    "o": {
      "B": "La naloxona revierte depresión respiratoria por opioides y no controla el exceso colinérgico.",
      "C": "El flumazenil antagoniza benzodiacepinas y no resuelve la broncorrea colinérgica.",
      "D": "La vitamina K se usa en situaciones como intoxicación por anticoagulantes cumarínicos, no en el síndrome colinérgico."
    },
    "src": "Ministerio de Salud de la Nación · Manual de Atención Primaria de Intoxicaciones, insecticidas organofosforados",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/manual_toxi.pdf",
    "stem": "Adulto con exposición accidental a un insecticida organofosforado, miosis, broncorrea y broncoespasmo. Mientras se sostiene la vía aérea y la ventilación, ¿qué antídoto se administra inicialmente para controlar los efectos muscarínicos?"
  },
  {
    "originalId": "julio-2024:66",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La concentración por encima de la línea de tratamiento indica iniciar N-acetilcisteína sin demora. La vía oral o EV se elige según la situación clínica, la tolerancia y el protocolo disponible. Se controlan paracetamol, aminotransferasas y coagulación para decidir cuándo suspenderla.",
    "o": {
      "B": "La observación sin antídoto deja progresar una lesión hepática prevenible.",
      "C": "La hemodiálisis se reserva para situaciones excepcionales de intoxicación muy grave y no sustituye la N-acetilcisteína.",
      "D": "El carbón activado puede disminuir absorción en casos seleccionados, pero no reemplaza el antídoto cuando la concentración indica tratar."
    },
    "src": "Dart y colaboradores · Management of Acetaminophen Poisoning in the US and Canada, consenso toxicológico 2023",
    "src_url": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808062",
    "stem": "Adulta con ingesta aguda única de paracetamol de liberación inmediata y horario conocido. A las cuatro horas la concentración supera la línea de tratamiento del nomograma. Está estable, sin acidosis ni alteración del sensorio. ¿Cuál es la conducta indicada?"
  },
  {
    "originalId": "julio-2024:67",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una carboxihemoglobina elevada por cooximetría en sangre venosa o arterial respalda el diagnóstico en un contexto compatible. El tiempo fuera de la exposición y el oxígeno recibido pueden bajar el valor; una determinación tardía baja no descarta el cuadro.",
    "o": {
      "B": "La PaO₂ refleja el oxígeno disuelto y puede ser normal pese a una reducción grave del transporte de oxígeno por la hemoglobina.",
      "C": "El dosaje de metahemoglobina identifica otra dishemoglobinemia, no la unión del monóxido de carbono a la hemoglobina.",
      "D": "El hemograma informa concentraciones y recuentos celulares, sin medir la fracción de carboxihemoglobina."
    },
    "src": "CDC · Clinical Guidance for Carbon Monoxide Poisoning, confirmación diagnóstica",
    "src_url": "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/index.html"
  },
  {
    "originalId": "julio-2024:68",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La hidroxocobalamina se une al cianuro y forma cianocobalamina. Se administra por vía intravenosa en la intoxicación conocida o fuertemente sospechada, junto con oxígeno y sostén cardiorrespiratorio.",
    "o": {
      "A": "La pralidoxima se utiliza en intoxicaciones seleccionadas por organofosforados para reactivar la acetilcolinesterasa.",
      "C": "La naloxona antagoniza los receptores opioides y no capta cianuro.",
      "D": "La atropina antagoniza efectos muscarínicos del síndrome colinérgico. No es el antídoto del cianuro."
    },
    "src": "EMA · Cyanokit, ficha técnica: indicación y mecanismo de acción",
    "src_url": "https://www.ema.europa.eu/en/documents/product-information/cyanokit-epar-product-information_en.pdf"
  },
  {
    "originalId": "julio-2024:69",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El metanol se metaboliza primero a formaldehído, intermediario de vida breve, y luego a ácido fórmico. La acumulación de formiato explica principalmente la acidosis con brecha aniónica elevada y contribuye a la toxicidad óptica.",
    "o": {
      "B": "Los cuerpos cetónicos predominan en la cetoacidosis, no constituyen el metabolito responsable de este cuadro.",
      "C": "Una alteración aislada del manejo renal de bicarbonato no explica la acumulación del anión orgánico del metanol.",
      "D": "Puede elevarse el lactato por disfunción mitocondrial, pero el metabolito ácido característico es el formiato."
    },
    "src": "StatPearls · Methanol Toxicity, fisiopatología de la acidosis",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK482121/?report=reader",
    "stem": "En la intoxicación por metanol, ¿cuál es el mecanismo principal de la acidosis metabólica con brecha aniónica elevada?",
    "options": [
      "Acumulación de ácido fórmico generado al metabolizarse el metanol.",
      "Producción excesiva de cuerpos cetónicos.",
      "Pérdida renal aislada de bicarbonato.",
      "Producción primaria de lactato sin acumulación de ácidos derivados del metanol."
    ]
  },
  {
    "originalId": "julio-2024:70",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Una crisis generalizada única, de un minuto, asociada a fiebre y con recuperación completa es compatible con convulsión febril simple. Se evalúa la causa de la fiebre y se explica a la familia cómo actuar si recurre. El antitérmico alivia el malestar, pero no previene las crisis.",
    "o": {
      "B": "Los riesgos de medicación anticonvulsivante crónica superan sus beneficios en una convulsión febril simple aislada.",
      "C": "Con recuperación completa, sin foco neurológico ni traumatismo, no se indica TC urgente de rutina.",
      "D": "Sin meningismo, compromiso persistente del sensorio ni inestabilidad, no corresponden UCI ni punción lumbar sistemáticas."
    },
    "src": "Manual Merck profesional · Convulsiones febriles, evaluación y tratamiento",
    "src_url": "https://www.merckmanuals.com/es-us/professional/pediatr%C3%ADa/trastornos-neurol%C3%B3gicos-infantiles/convulsiones-febriles",
    "stem": "Niña sana de 3 años, con vacunas al día y fiebre documentada de 38,8 °C, presenta una única convulsión generalizada de un minuto en las últimas 24 horas. Recuperó su estado habitual, sin signos meníngeos ni focalidad. Tras evaluar la causa de la fiebre, ¿qué conducta corresponde?"
  },
  {
    "originalId": "julio-2024:71",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En un lactante pequeño, el tiraje persistente y la ingesta menor de la mitad de la habitual con menor diuresis justifican internación para vigilancia y sostén de la hidratación. Una saturación de 94 % en aire ambiente no neutraliza estos criterios.",
    "o": {
      "B": "Los lavados nasales pueden facilitar las tomas, pero el aporte insuficiente y el esfuerzo respiratorio persistente hacen insegura el alta.",
      "C": "La bronquiolitis habitual es viral. No se describen signos que indiquen una infección bacteriana concomitante.",
      "D": "Una radiografía normal no corrige la dificultad para alimentarse ni modifica la necesidad de vigilancia."
    },
    "src": "Sociedad Argentina de Pediatría · Consenso de infecciones respiratorias agudas bajas, bronquiolitis: criterios de internación",
    "src_url": "https://www.sap.org.ar/uploads/consensos/consensos_consenso-irab-2021-121.pdf",
    "stem": "Lactante de 2 meses con primer episodio de sibilancias tras un catarro, FR 60/min y saturación de 94 % en aire ambiente. Persiste con tiraje luego de despejar la nariz. En las últimas 12 horas tomó menos de la mitad de lo habitual y mojó menos pañales. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "julio-2024:72",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En un lactante mayor de seis meses, vacunado y con evaluación clínica de bajo riesgo, una causa viral es frecuente. Con examen de orina normal, buena hidratación y seguimiento accesible se puede observar sin antibióticos e indicar reevaluación si persiste la fiebre o empeora.",
    "o": {
      "A": "El buen estado general, la respuesta social normal y la ausencia de signos meníngeos o de alarma no sustentan meningitis bacteriana ni antibióticos EV de rutina.",
      "B": "Sin datos clínicos o urinarios de ITU no se justifica iniciar antibióticos empíricos en este escenario de bajo riesgo.",
      "D": "Sin taquipnea, hipoxemia ni hallazgos respiratorios no se indica radiografía o antibióticos por presunta neumonía oculta."
    },
    "src": "NICE NG143 · Fever in under 5s, evaluación de fiebre sin foco y pautas de seguimiento",
    "src_url": "https://www.nice.org.uk/guidance/ng143/resources/fever-inunder-%205s-assessment-and-initial-management-pdf-66141778137541",
    "stem": "Lactante de 9 meses, vacunado, con 24 horas de fiebre sin foco. Está alerta, sonríe, toma líquidos y orina normalmente. Tiene signos vitales apropiados, sin signos de alarma ni hallazgos respiratorios. La orina bien obtenida no muestra leucocituria ni nitritos. Se garantiza seguimiento. ¿Cuál es el enfoque inicial más apropiado?"
  },
  {
    "originalId": "julio-2024:73",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Después de diarrea sanguinolenta, la palidez y la oliguria hacen sospechar SUH. La lesión microvascular fragmenta eritrocitos y consume plaquetas, produciendo anemia hemolítica microangiopática y trombocitopenia junto con lesión renal aguda.",
    "o": {
      "A": "La leucocitosis puede acompañar el cuadro, pero no define la microangiopatía.",
      "B": "La hipercalcemia y la hipofosfatemia no integran el patrón diagnóstico de SUH.",
      "D": "La hemólisis provoca anemia. Una posible hemoconcentración por deshidratación no explica la microangiopatía."
    },
    "src": "Ministerio de Salud de la Nación · Circular de vigilancia del síndrome urémico hemolítico, 2025",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/05/circular_vigilancia_suh_17092025_2.pdf"
  },
  {
    "originalId": "julio-2024:82",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La razón de verosimilitud negativa es (1 − 0,80)/0,90 = 0,22. Con una probabilidad previa del 90 %, las chances previas son 9 a 1 y las posteriores, 2 a 1. Por eso la probabilidad posterior es 2/3, aproximadamente 67 %.",
    "o": {
      "A": "El 10 % es el complemento de la probabilidad previa, no la probabilidad posterior a un resultado negativo.",
      "C": "La sensibilidad del 80 % describe la proporción de positivos entre quienes tienen enfermedad. No es la probabilidad posterior individual.",
      "D": "Un resultado negativo sí modifica las chances, porque la razón de verosimilitud negativa es menor que uno."
    },
    "src": "UCSF Hospital Handbook · Likelihood Ratios, aplicación de la razón de verosimilitud negativa",
    "src_url": "https://hospitalhandbook.ucsf.edu/content/04-likelihood-ratios",
    "stem": "Para este ejercicio, la probabilidad preprueba de estenosis coronaria es del 90 %. La ergometría resulta negativa. Si la sensibilidad es del 80 % y la especificidad del 90 %, ¿qué probabilidad de enfermedad queda aproximadamente?",
    "options": [
      "10 %, por ser el complemento de la probabilidad previa.",
      "67 %, todavía demasiado alta para excluir estenosis.",
      "80 %, igual a la sensibilidad.",
      "90 %, sin cambios tras una prueba negativa."
    ]
  },
  {
    "originalId": "julio-2024:83",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La PO₂ de 41 mmHg y la saturación de 74 % son compatibles con sangre venosa. La marcada discordancia con una oximetría confiable de 98 % obliga a verificar el origen de la muestra y repetir una extracción arterial si se necesita conocer la PaO₂.",
    "o": {
      "A": "El pH casi normal con PCO₂ de 46 mmHg no respalda una descompensación hipercápnica aguda que explique esa discrepancia.",
      "B": "El TEP puede causar hipoxemia, pero no debe diagnosticarse por una muestra de origen incierto con oximetría normal.",
      "D": "Una EPOC grave descompensada suele manifestarse clínicamente y no explica por sí sola dos saturaciones simultáneas tan discordantes."
    },
    "src": "AARC · Clinical practice guideline: blood gas analysis and hemoximetry, evaluación de la oxigenación",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/23901131/",
    "stem": "Varón asintomático en un preoperatorio, con saturación de 98 % en aire ambiente y buena señal de pulso. Una muestra rotulada arterial obtenida por punción dificultosa informa pH 7,37, PO₂ 41 mmHg, PCO₂ 46 mmHg y saturación de 74 %. ¿Qué posibilidad corresponde verificar primero?"
  },
  {
    "originalId": "julio-2024:84",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Un filtrado de 21 mL/min/1,73 m² persistente durante más de tres meses corresponde a ERC G4 (15–29). La progresión y la proteinuria requieren evaluación nefrológica prioritaria, estudio etiológico y de complicaciones, y planificación según el riesgo. La diálisis no se indica sólo por esa cifra.",
    "o": {
      "B": "La categoría G2 corresponde a filtrado de 60 a 89 y no describe esta pérdida avanzada de función.",
      "C": "La proteinuria y el filtrado marcadamente reducido indican enfermedad avanzada. Una intervención dietaria aislada sería insuficiente.",
      "D": "La evolución sostenida, sin hipovolemia, no permite atribuir el cuadro a una lesión prerrenal reversible con hidratación."
    },
    "src": "KDIGO 2024 · CKD Guideline, categorías de filtrado, derivación a nefrología y comienzo de diálisis",
    "src_url": "https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2024-CKD-Guideline-Executive-Summary.pdf",
    "stem": "Adulto con diabetes tipo 2, hipertensión y proteinuria progresiva. El filtrado estimado por CKD-EPI permanece en 21 mL/min/1,73 m² desde hace cuatro meses. Está euvolémico y no presenta hiperpotasemia, acidosis refractaria ni síntomas urémicos. ¿Qué clasificación y conducta corresponden?",
    "options": [
      "ERC G4: evaluación nefrológica prioritaria y manejo de progresión y complicaciones.",
      "ERC G2: controles de rutina sin evaluación adicional.",
      "Nefropatía diabética inicial: indicar sólo dieta hipoproteica.",
      "Lesión renal prerrenal: administrar volumen como única medida."
    ]
  },
  {
    "originalId": "julio-2024:85",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El sangrado externo que amenaza la vida exige control inmediato con presión directa y, si ésta no basta, torniquete en la extremidad. En paralelo se evalúan vía aérea y ventilación. Si se usa un sello torácico ventilado, se reevalúa la respiración y se afloja o retira si empeora. Se prioriza el traslado urgente.",
    "o": {
      "A": "La vía aérea requiere evaluación inmediata, pero demorar el control de una hemorragia exanguinante mientras se prepara una intubación puede ser fatal.",
      "B": "Explorar quirúrgicamente las heridas en el lugar retrasa el control inicial y el acceso a tratamiento definitivo.",
      "C": "Esperar una estabilización completa en el lugar demora el traslado a un centro de trauma."
    },
    "src": "AHA y American Red Cross · Guidelines for First Aid 2024, hemorragia grave y heridas torácicas abiertas",
    "src_url": "https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines",
    "stem": "Un equipo prehospitalario atiende a un adolescente con hemorragia abundante de una extremidad y una herida torácica abierta. Hay personal para actuar en simultáneo y un centro de trauma accesible. ¿Qué estrategia inicial corresponde?",
    "options": [
      "Diferir el control del sangrado hasta terminar la intubación.",
      "Explorar quirúrgicamente las heridas en el lugar.",
      "Esperar en el lugar hasta normalizar todos los signos vitales.",
      "Controlar de inmediato la hemorragia, sostener vía aérea y ventilación, atender la herida torácica con reevaluación continua y trasladar sin demora."
    ]
  },
  {
    "originalId": "julio-2024:86",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La consolidación febril con shock que requiere vasopresor define neumonía adquirida en la comunidad grave. Requiere terapia intensiva y antibióticos empíricos inmediatos. Sin factores de riesgo de SAMR o Pseudomonas, ceftriaxona más azitromicina es una combinación apropiada.",
    "o": {
      "A": "La amoxicilina ambulatoria no ofrece el soporte ni la cobertura inicial necesarios ante shock.",
      "B": "El alta con tratamiento sintomático no trata la infección ni la falla circulatoria.",
      "D": "Diferir antibióticos en una neumonía con shock expone a mayor deterioro."
    },
    "src": "IDSA · Community-Acquired Pneumonia Clinical Pathway, tabla 4: tratamiento inicial de la neumonía grave",
    "src_url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/community-acquired-pneumonia-in-adults/cap-clinical-pathway-overview.pdf",
    "stem": "Mujer de 65 años con EPOC, fiebre, tos purulenta, confusión y consolidación basal derecha adquirida en la comunidad. Tras la reanimación inicial requiere noradrenalina. No hay antecedentes de aislamiento de SAMR o Pseudomonas ni factores locales que indiquen cubrirlos. ¿Qué conducta inicial es más adecuada?"
  },
  {
    "originalId": "julio-2024:87",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La furosemida aumenta la pérdida renal de potasio y el abuso de laxantes puede agregar pérdidas digestivas. Las T aplanadas y las U prominentes pueden fusionarse y dar un aspecto de QT prolongado que en realidad corresponde al intervalo QU. Se confirma con potasemia.",
    "o": {
      "A": "La hiperpotasemia suele producir inicialmente ondas T altas y picudas, no el patrón descripto.",
      "C": "La hipercalcemia típicamente acorta el intervalo QT.",
      "D": "El equilibrio ácido-base requiere evaluación independiente. Una acidosis no explica específicamente las ondas U prominentes en este contexto."
    },
    "src": "Manual Merck profesional · Hypokalemia, pérdidas renales y digestivas y cambios electrocardiográficos",
    "src_url": "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypokalemia?autoredirectid=37387&qt=hypertension",
    "stem": "Mujer que toma furosemida y bisacodilo para adelgazar. Presenta debilidad y calambres. En el ECG se observan T aplanadas y ondas U prominentes. ¿Qué alteración debe investigarse primero?"
  },
  {
    "originalId": "julio-2024:88",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La diarrea de nueva aparición tras clindamicina obliga a sospechar infección por C. difficile. Se estudia materia fecal no formada en el paciente sintomático y se interpreta la prueba según el cuadro, porque puede existir colonización.",
    "o": {
      "B": "Una gastroenteritis viral es posible, pero la exposición antibiótica reciente obliga a priorizar C. difficile.",
      "C": "El intestino irritable no explica adecuadamente el inicio agudo de diarrea profusa tras un antibiótico.",
      "D": "La intolerancia a lactosa se vincula a su ingesta y suele acompañarse de distensión, sin la asociación específica con clindamicina."
    },
    "src": "CDC · Clinical Testing and Diagnosis for C. diff Infection",
    "src_url": "https://www.cdc.gov/c-diff/hcp/diagnosis-testing/"
  },
  {
    "originalId": "julio-2024:89",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En el adulto, el tronco anterior completo representa 18 % y un miembro inferior entero, incluidas ambas caras, otro 18 %. La quemadura de espesor parcial se incluye en la estimación. El total es 36 %.",
    "o": {
      "A": "El 18 % corresponde al tronco anterior solo o a un miembro inferior entero solo.",
      "B": "El 27 % resultaría de sumar al tronco anterior únicamente una cara de la pierna.",
      "D": "El 45 % añade un 9 % que no figura entre las regiones quemadas."
    },
    "src": "NSW Agency for Clinical Innovation · Burn assessment in adults, regla de los nueves",
    "src_url": "https://aci.health.nsw.gov.au/ecat/adult/assessment/burn",
    "stem": "Adulto con quemaduras de espesor parcial en todo el tronco anterior y en todo un miembro inferior. Según la regla de los nueves, ¿qué porcentaje de superficie corporal está afectado?",
    "options": [
      "18%",
      "27%",
      "36%",
      "45%"
    ]
  },
  {
    "originalId": "julio-2024:90",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Un tumor neuroendocrino apendicular bien diferenciado, pequeño, distal y extirpado por completo sin rasgos adversos se trata con la apendicectomía realizada. No se indica ampliar la resección ni agregar tratamiento oncológico.",
    "o": {
      "A": "Una hemicolectomía no aporta una indicación oncológica en esta lesión pequeña y completamente resecada.",
      "B": "La quimioterapia adyuvante no está indicada tras resección completa de un tumor localizado de estas características.",
      "D": "La radioterapia local no forma parte del manejo de esta lesión de bajo riesgo."
    },
    "src": "ENETS · Guidance paper for appendiceal neuroendocrine tumours, 2023",
    "src_url": "https://onlinelibrary.wiley.com/doi/abs/10.1111/jne.13332",
    "stem": "Tras apendicectomía, la anatomía patológica informa tumor neuroendocrino bien diferenciado G1 de 8 mm, limitado a la submucosa de la punta, con margen libre y sin invasión linfovascular ni mesoapendicular. ¿Qué conducta oncológica corresponde?",
    "options": [
      "Hemicolectomía derecha.",
      "Quimioterapia adyuvante.",
      "Dar por suficiente la apendicectomía, sin tratamiento oncológico adicional.",
      "Radioterapia local."
    ]
  },
  {
    "originalId": "julio-2024:91",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La salida brusca de líquido serohemático por una laparotomía tras un acceso de tos hace sospechar separación de la fascia, incluso con piel aún aproximada. Requiere valoración quirúrgica urgente por riesgo de evisceración.",
    "o": {
      "A": "El íleo puede explicar distensión, pero no la salida súbita de líquido por la herida tras aumentar la presión abdominal.",
      "C": "Un absceso puede causar fiebre y dolor, pero explica peor este cambio súbito de la herida después de toser.",
      "D": "La infección superficial suele acompañarse de eritema o supuración y no descarta una falla aponeurótica más profunda."
    },
    "src": "StatPearls · Fascial Dehiscence, presentación posoperatoria",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK551644/"
  },
  {
    "originalId": "julio-2024:92",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El neumoperitoneo y la peritonitis indican perforación. Junto con reanimación y antibióticos, corresponde colectomía abdominal subtotal urgente con ileostomía terminal y manejo del muñón rectal. La reconstrucción se difiere hasta la recuperación.",
    "o": {
      "B": "La mesalazina no controla una perforación ni la contaminación peritoneal.",
      "C": "El cambio de corticoides y el manejo ambulatorio dejan sin tratar una emergencia quirúrgica.",
      "D": "Los antibióticos son complementarios. El alta con tratamiento oral omite el control del foco."
    },
    "src": "ASCRS · Clinical Practice Guidelines for the Surgical Management of Ulcerative Colitis, perforación y megacolon tóxico",
    "src_url": "https://fascrs.org/getattachment/Healthcare-Providers/Education/Clinical-Practice-Guidelines/2021-Ulcerative-Colitis-CPG.pdf?lang=en-US",
    "stem": "Paciente con colitis ulcerosa aguda grave y megacolon tóxico que desarrolla peritonitis y neumoperitoneo. ¿Cuál es el tratamiento definitivo urgente?",
    "options": [
      "Colectomía subtotal de urgencia",
      "Aumentar dosis de mesalazina",
      "Suspender corticoides y control ambulatorio",
      "Antibióticos orales y alta"
    ]
  },
  {
    "originalId": "julio-2024:93",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La antigripal inyectable inactivada no contiene virus con capacidad de replicarse. Puede indicarse en inmunosupresión grave, aunque la respuesta puede ser menor y se procura elegir el momento más adecuado del tratamiento.",
    "o": {
      "A": "La triple viral contiene virus vivos atenuados y está contraindicada durante inmunosupresión celular grave.",
      "B": "La BCG contiene micobacterias vivas atenuadas y puede causar infección diseminada en inmunodeficiencia celular grave.",
      "C": "La vacuna contra fiebre amarilla contiene virus vivo atenuado y está contraindicada en inmunosupresión grave."
    },
    "src": "Ministerio de Salud de la Nación · Vacunación en huéspedes especiales, vacunas inactivadas y vivas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000442cnt-2014-04_lineamientos-huespedes-especiales.pdf",
    "stem": "En un adulto con inmunosupresión celular grave, ¿cuál de estas vacunas puede administrarse por ser inactivada?"
  },
  {
    "originalId": "julio-2024:94",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El drenaje controla el foco purulento. Si está indicado agregar un antibiótico oral para SAMR comunitario y la sensibilidad local lo permite, trimetoprima-sulfametoxazol es una opción. La conducta sería distinta en celulitis no purulenta de probable origen estreptocócico.",
    "o": {
      "B": "La vancomicina EV se reserva para cuadros que requieren tratamiento parenteral. Por vía oral no logra niveles sistémicos útiles para tratar piel.",
      "C": "La ciprofloxacina no es una opción empírica confiable frente a SAMR comunitario.",
      "D": "El metronidazol actúa contra anaerobios y no cubre Staphylococcus aureus."
    },
    "src": "Ministerio de Salud de la Nación · Algoritmo de manejo ambulatorio de infección de piel y tejidos blandos, infecciones supuradas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-12/algoritmo-infeccion-piel-tejidos-blandos-comunidad-parte-1-supuradas-y-no-supuradas.pdf",
    "stem": "Adulto estable con múltiples abscesos cutáneos ya drenados. Se tomaron cultivos y se indicó agregar un antibiótico oral ambulatorio con cobertura para SAMR comunitario mientras se aguarda el resultado. No tiene alergias y la sensibilidad local permite esta opción. ¿Cuál elegirías?"
  },
  {
    "originalId": "julio-2024:95",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La infección desencadena una respuesta desregulada que lesiona órganos y pone en riesgo la vida. En adultos, un aumento agudo de al menos dos puntos de SOFA atribuible a la infección permite operacionalizar esa disfunción.",
    "o": {
      "B": "Puede haber fiebre y hemocultivos positivos sin disfunción orgánica. La bacteriemia tampoco es requisito para diagnosticar sepsis.",
      "C": "La respuesta inflamatoria aislada no alcanza la definición si no hay disfunción orgánica que amenace la vida.",
      "D": "La hipotensión por pérdidas de volumen tiene otra causa. La definición requiere una infección relacionada con el deterioro orgánico."
    },
    "src": "Singer y colaboradores · Tercer consenso internacional de definiciones de sepsis y shock séptico (Sepsis-3)",
    "src_url": "https://jamanetwork.com/journals/jama/fullarticle/2492881?trk=article-ssr-frontend-pulse_little-text-block",
    "stem": "Según Sepsis-3, ¿qué define la sepsis?",
    "options": [
      "Disfunción orgánica que amenaza la vida por una respuesta desregulada a la infección",
      "Cualquier fiebre con bacteriemia",
      "Inflamación sin disfunción orgánica",
      "Hipotensión transitoria por deshidratación"
    ]
  },
  {
    "originalId": "julio-2024:96",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El PSA es una proteína producida por células prostáticas normales y malignas. Su evolución en sangre ayuda a evaluar la respuesta al tratamiento y a detectar una posible recaída. También puede elevarse en procesos benignos.",
    "o": {
      "A": "El CA 19-9 se utiliza principalmente en tumores pancreatobiliares y no es el marcador habitual en este seguimiento.",
      "B": "La AFP tiene aplicación en hepatocarcinoma y en ciertos tumores germinales.",
      "D": "El CEA se utiliza, entre otros contextos, en el seguimiento del cáncer colorrectal. No es el marcador de elección para esta finalidad."
    },
    "src": "National Cancer Institute · Prostate-Specific Antigen (PSA) Test, usos e interpretación",
    "src_url": "https://www.cancer.gov/types/prostate/psa-fact-sheet",
    "stem": "¿Qué marcador sérico producido por el epitelio prostático se utiliza habitualmente para el seguimiento después del tratamiento de un adenocarcinoma de próstata?"
  },
  {
    "originalId": "julio-2024:97",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La pérdida de la marcha independiente en la primera semana es indicación de inmunoterapia con inmunoglobulina EV o recambio plasmático. Se elige una de las dos estrategias y se vigilan la función respiratoria y la estabilidad autonómica.",
    "o": {
      "A": "Los corticoides no han demostrado beneficio como tratamiento modificador del síndrome.",
      "C": "Los antibióticos pueden ser necesarios para una infección concomitante, pero no tratan la polirradiculoneuropatía inmunomediada.",
      "D": "La levodopa se utiliza en síndromes parkinsonianos y no modifica esta neuropatía."
    },
    "src": "EAN/PNS · Guideline on diagnosis and treatment of Guillain–Barré syndrome, inmunoterapia",
    "src_url": "https://aanfiles.blob.core.windows.net/guidelines/61598405-ac04-42cf-898c-5eb582e55ebc/J%20Peripheral%20Nervous%20Sys%20-%202023%20-%20Doorn%20-%20European%20Academy%20of%20Neurology%20Peripheral%20Nerve%20Society%20Guideline%20on%20diagnosis%20and.pdf",
    "stem": "Adulto con síndrome de Guillain-Barré de cinco días de evolución que ya no puede caminar sin ayuda. Además del sostén y la vigilancia, ¿qué inmunoterapia corresponde?"
  },
  {
    "originalId": "julio-2024:98",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En la fase inicial puede observarse supradesnivel difuso del ST, a menudo cóncavo y acompañado por descenso del PR. La distribución abarca varios territorios y el patrón puede estar ausente.",
    "o": {
      "B": "El infradesnivel localizado en derivaciones contiguas orienta más a isquemia. Los cambios recíprocos en aVR no equivalen a ese patrón regional.",
      "C": "Las ondas Q patológicas sugieren necrosis miocárdica y no son el hallazgo inicial clásico de pericarditis.",
      "D": "El bloqueo AV completo requiere buscar compromiso del sistema de conducción y otras causas."
    },
    "src": "European Society of Cardiology · Guía de miocarditis y pericarditis 2025, electrocardiografía",
    "src_url": "https://academic.oup.com/eurheartj/article/46/40/3952/8234483?searchresult=1"
  },
  {
    "originalId": "julio-2024:99",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Con vómitos persistentes e intolerancia oral se mantiene ayuno transitorio, se repone volumen EV según el estado clínico y se ofrece analgesia. Estas medidas acompañan la evaluación quirúrgica y el tratamiento antibiótico cuando corresponde.",
    "o": {
      "B": "La intolerancia oral y el cuadro inflamatorio vesicular hacen inapropiada el alta con dieta.",
      "C": "El antibiótico oral en domicilio no garantiza absorción en quien sigue vomitando ni reemplaza la evaluación del foco.",
      "D": "Los laxantes no alivian la inflamación vesicular y pueden agravar la depleción de volumen."
    },
    "src": "Manual MSD profesional · Colecistitis aguda, tratamiento inicial",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-hep%C3%A1ticos-y-biliares/trastornos-de-la-ves%C3%ADcula-biliar-y-los-conductos-biliares/colecistitis-aguda?ruleredirectid=756",
    "stem": "Varón de 56 años con sospecha fundada de colecistitis aguda, vómitos reiterados e intolerancia oral, ya en evaluación en guardia. Mientras se organiza el tratamiento específico, ¿qué medidas iniciales de sostén corresponden?"
  },
  {
    "originalId": "julio-2024:100",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El comienzo súbito de dolor pleurítico y la disminución unilateral del murmullo vesicular sugieren neumotórax. Una línea pleural visceral con ausencia de trama vascular periférica demuestra aire en la cavidad pleural. Sin trauma ni enfermedad pulmonar conocida, es compatible con neumotórax espontáneo primario.",
    "o": {
      "A": "La neumonía suele producir fiebre y consolidación. No explica una línea pleural sin marcas vasculares periféricas.",
      "B": "El TEP puede producir disnea y dolor pleurítico, pero no ese hallazgo radiográfico.",
      "D": "La isquemia miocárdica no produce el patrón pleural descripto ni la asimetría auscultatoria."
    },
    "src": "StatPearls · Spontaneous Pneumothorax, presentación y diagnóstico radiográfico",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK459302/",
    "stem": "Varón de 20 años sin traumatismo ni enfermedad pulmonar conocida, con dolor pleurítico súbito a derecha y disnea. Está estable, con murmullo vesicular disminuido a derecha. La radiografía muestra una línea pleural visceral sin trama vascular por fuera de ella. ¿Cuál es el diagnóstico?"
  },
  {
    "originalId": "diciembre-2024:1",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Un tumor neuroendocrino bien diferenciado y pequeño de la punta apendicular, resecado con márgenes libres y sin invasión de riesgo, se considera tratado con la apendicectomía. No se requiere cirugía oncológica adicional.",
    "o": {
      "B": "La radioterapia no tiene indicación después de la extirpación completa de esta lesión de bajo riesgo.",
      "C": "La hemicolectomía aumentaría la morbilidad sin una indicación basada en los hallazgos anatomopatológicos del caso.",
      "D": "La linfadenectomía regional aislada no se recomienda ante una lesión subcentimétrica G1 completamente resecada."
    },
    "src": "ENETS · Guidance paper for appendiceal neuroendocrine tumours, 2023",
    "src_url": "https://onlinelibrary.wiley.com/doi/10.1111/jne.13332",
    "stem": "Tras apendicectomía, la pieza muestra un tumor neuroendocrino bien diferenciado G1 de 9 mm en la punta, limitado a la submucosa, con margen libre y sin invasión linfovascular ni del mesoapéndice. ¿Hace falta otro tratamiento oncológico?",
    "options": [
      "La apendicectomía es suficiente.",
      "Radioterapia local.",
      "Hemicolectomía derecha.",
      "Linfadenectomía regional aislada."
    ]
  },
  {
    "originalId": "diciembre-2024:2",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La infusión requiere 150 mL/h. Con 20 gotas/mL son 3.000 gotas por hora, equivalentes a 50 gotas por minuto. El factor impreso en el equipo es indispensable para el cálculo.",
    "o": {
      "B": "Con 35 gotas/min se administrarían 840 mL en ocho horas, por debajo de la indicación.",
      "C": "Con 75 gotas/min se administrarían 1.800 mL, más de lo indicado.",
      "D": "Con 20 gotas/min se administrarían 480 mL, muy por debajo del volumen prescripto."
    },
    "src": "OpenStax · Clinical Nursing Skills, sección 13.3, cálculo del goteo por gravedad",
    "src_url": "https://openstax.org/books/clinical-nursing-skills/pages/13-3-intravenous-infusion",
    "stem": "Se indican 1.200 mL de solución fisiológica EV en ocho horas por gravedad. El equipo entrega 20 gotas/mL. ¿Qué velocidad se debe regular?"
  },
  {
    "originalId": "diciembre-2024:3",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La separación de la aponeurosis con cobertura cutánea íntegra corresponde a dehiscencia fascial contenida. La salida de líquido serohemático alerta sobre esta complicación y justifica valoración quirúrgica.",
    "o": {
      "A": "El íleo produce distensión y alteración del tránsito, pero no separa los planos fasciales.",
      "C": "En la evisceración hay exteriorización de vísceras. El enunciado especifica que siguen contenidas.",
      "D": "Un seroma puede drenar líquido, pero no explica el defecto fascial comprobado."
    },
    "src": "StatPearls · Fascial Dehiscence, hallazgos posoperatorios y evaluación",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK551644/",
    "stem": "Tras una laparotomía sale líquido serohemático por la herida. En la evaluación quirúrgica se comprueba separación de la fascia con piel intacta y vísceras contenidas. ¿Qué complicación presenta?",
    "options": [
      "Íleo",
      "Dehiscencia fascial contenida",
      "Evisceración",
      "Seroma con fascia íntegra"
    ]
  },
  {
    "originalId": "diciembre-2024:4",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La retención de bario y el estrechamiento distal liso en una paciente con disfagia y regurgitación sugieren acalasia. La endoscopía permite excluir obstrucción mecánica o pseudoacalasia y la manometría de alta resolución confirma el trastorno y define el subtipo.",
    "o": {
      "A": "El espasmo distal puede dar disfagia, pero la retención y el estrechamiento distal regular orientan a acalasia. No corresponde indicar miotomía sin caracterizar la motilidad.",
      "B": "Un divertículo por tracción se vería como una evaginación focal. No se describen ni ese hallazgo ni datos de tuberculosis.",
      "D": "Una hernia hiatal implica desplazamiento del estómago a través del hiato y no explica el afilamiento distal con retención esofágica."
    },
    "src": "ACG · Clinical Guidelines: Diagnosis and Management of Achalasia, 2020",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/32773454/"
  },
  {
    "originalId": "diciembre-2024:5",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El deterioro respiratorio, circulatorio o renal exige adaptar el soporte y el nivel de atención en cuanto aparece. La falla orgánica que persiste más de 48 horas define pancreatitis grave. La evolución de la urea, el hematocrito y la respuesta inflamatoria complementa la valoración.",
    "o": {
      "A": "La magnitud de elevación de amilasa y lipasa no mide en forma fiable la gravedad.",
      "B": "La necrosis puede no apreciarse en una TC muy temprana. Esperarla demora la respuesta a una disfunción orgánica ya evidente.",
      "D": "La PCR aporta información pronóstica, pero un valor aislado no sustituye la reevaluación clínica ni justifica postergar el soporte."
    },
    "src": "ACG · Guidelines: Management of Acute Pancreatitis, evaluación de riesgo durante las primeras 48 horas",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13221274/",
    "stem": "En una paciente con pancreatitis aguda confirmada, ¿qué evaluación debe guiar de inmediato el nivel de vigilancia y soporte durante las primeras 48 horas?",
    "options": [
      "La magnitud de la elevación inicial de amilasa y lipasa.",
      "Esperar que una TC temprana demuestre necrosis.",
      "Reevaluar en serie la perfusión y la función respiratoria, cardiovascular y renal para detectar falla orgánica.",
      "Decidir sólo por el primer valor de proteína C reactiva."
    ]
  },
  {
    "originalId": "diciembre-2024:6",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La hipertensión venosa crónica produce edema, depósito de hemosiderina y cambios tróficos. La localización medial por encima del maléolo y los bordes irregulares de una lesión superficial son típicos. Se evalúa además la circulación arterial antes de indicar compresión.",
    "o": {
      "B": "Una úlcera por isquemia crítica suele ser distal, dolorosa y de bordes más netos, con signos de mala perfusión.",
      "C": "Una lesión por presión sacra tendría otra localización y antecedente de presión prolongada.",
      "D": "La congelación requiere exposición al frío y no explica el patrón de estasis crónica."
    },
    "src": "Wounds Australia · Clinical Practice Guideline for Venous Leg Ulcers, Assessment, 2025",
    "src_url": "https://d122d2wjqead0l.cloudfront.net/AP/Int/woundsaus/uploads/Publications/venous%20leg%20ulcer%20assessment%20section-2025.pdf",
    "stem": "Úlcera perimaleolar medial superficial con bordes irregulares, edema crónico, hiperpigmentación ocre y pulsos conservados. ¿Cuál es su origen más probable?",
    "options": [
      "Venoso",
      "Isquemia arterial crítica",
      "Presión sacra",
      "Congelación"
    ]
  },
  {
    "originalId": "diciembre-2024:7",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Para un adenocarcinoma localizado y resecable de la cabeza pancreática, la duodenopancreatectomía cefálica o cirugía de Whipple permite resección oncológica con intención curativa. El plan sistémico se individualiza en equipo multidisciplinario.",
    "o": {
      "A": "El stent y la derivación digestiva alivian obstrucciones, pero no resecan el tumor.",
      "B": "La enucleación o tumorectomía aislada no asegura una resección oncológica adecuada del adenocarcinoma ductal.",
      "C": "El bloqueo del plexo celíaco es analgésico. Una pancreatectomía total no se justifica de rutina para un tumor limitado a la cabeza."
    },
    "src": "National Cancer Institute · Pancreatic Cancer Treatment (PDQ), cirugía del adenocarcinoma resecable",
    "src_url": "https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq?cid=eb_govdel",
    "stem": "Paciente de 66 años apto para cirugía mayor con adenocarcinoma ductal de cabeza pancreática, estadificado como resecable, sin compromiso vascular relevante ni metástasis. ¿Qué operación ofrece intención curativa?"
  },
  {
    "originalId": "diciembre-2024:8",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En el trauma abdominal penetrante con peritonitis generalizada se requiere laparotomía urgente mientras continúa la reanimación. La estabilidad tensional no excluye perforación ni hace seguro demorar la cirugía.",
    "o": {
      "A": "Suturar la piel no identifica ni controla una lesión visceral intraperitoneal.",
      "B": "La TC ayuda a seleccionar el manejo en pacientes estables sin peritonitis. En este cuadro demoraría el control quirúrgico.",
      "C": "Las radiografías simples no resuelven la indicación de exploración ante peritonitis franca."
    },
    "src": "EAST · Penetrating Abdominal Trauma, Selective Non-Operative Management, indicaciones de laparotomía urgente",
    "src_url": "https://www.east.org/education-resources/practice-management-guidelines/details/penetrating-abdominal-trauma%2C-selective-non-operative-management-of",
    "stem": "Adulto con herida penetrante abdominal y exteriorización de epiplón. Tras la evaluación inicial está lúcido, con TA 110/70 mmHg, defensa involuntaria difusa y dolor a la descompresión alejados de la herida. ¿Qué conducta corresponde ante estos signos de peritonitis generalizada?"
  },
  {
    "originalId": "diciembre-2024:9",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En un derrame paraneumónico, pH de 6,95, glucosa baja y LDH alta señalan infección pleural complicada. Con líquido accesible por ecografía se coloca drenaje pleural además de ajustar los antibióticos. Un Gram negativo no excluye infección.",
    "o": {
      "B": "El perfil bioquímico es el de un derrame inflamatorio complicado. No hay indicación de punzar el lado opuesto.",
      "C": "La observación aislada deja una colección que requiere control del foco.",
      "D": "Revisar la cobertura antibiótica es apropiado, pero cambiar fármacos sin drenar el derrame accesible resulta insuficiente."
    },
    "src": "British Thoracic Society · Guideline for pleural disease, infección pleural y drenaje, 2023",
    "src_url": "https://thorax.bmj.com/content/thoraxjnl/early/2023/08/08/thorax-2023-220304.full.pdf",
    "stem": "Adulto con neumonía en tratamiento y deterioro clínico. Tiene derrame pleural ipsilateral accesible para drenaje ecoguiado, con pH 6,95 medido correctamente, glucosa baja y LDH 2.000 U/L. Gram sin microorganismos visibles. Además del antibiótico, ¿qué intervención corresponde?"
  },
  {
    "originalId": "diciembre-2024:10",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En varones con aneurisma abdominal de 40 a 49 mm, la ESVS recomienda considerar ecografía anual. El seguimiento se adelanta si aparecen síntomas o se detecta crecimiento acelerado.",
    "o": {
      "B": "El control mensual no es el intervalo habitual para este aneurisma estable de 40 mm.",
      "C": "Diez años exceden el intervalo recomendado y podrían permitir que un crecimiento relevante pase inadvertido.",
      "D": "A partir de este diámetro se necesita vigilancia aun cuando no haya síntomas."
    },
    "src": "ESVS · Clinical Practice Guidelines on the Management of Abdominal Aorto-Iliac Artery Aneurysms, 2024",
    "src_url": "https://iris.unito.it/retrieve/6f776ee6-73cf-4149-bb9a-ea9fb6303188/ESVS%20Guidelines%20AAA%202024.pdf",
    "stem": "Varón con aneurisma aórtico infrarrenal asintomático de 40 mm sin crecimiento rápido. Según ESVS 2024, ¿qué intervalo de vigilancia ecográfica corresponde?",
    "options": [
      "Anual",
      "Mensual",
      "Cada diez años",
      "No necesita seguimiento"
    ]
  },
  {
    "originalId": "diciembre-2024:11",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La fiebre con dolor y rebote focal en fosa ilíaca derecha en un adolescente sugiere inflamación apendicular con irritación peritoneal. Requiere valoración urgente; el examen orienta y se completa según el riesgo clínico.",
    "o": {
      "B": "Una obstrucción suele manifestarse con dolor cólico, vómitos y distensión. La irritación focal febril orienta más a apendicitis.",
      "C": "La colecistitis suele localizar el dolor en hipocondrio derecho, no en fosa ilíaca derecha.",
      "D": "Aunque existe diverticulitis derecha, es menos habitual a esta edad y el cuadro es más característico de apendicitis."
    },
    "src": "WSES · Diagnosis and Treatment of Acute Appendicitis, Jerusalem Guidelines, edición 2025",
    "src_url": "https://doi.org/10.1001/jamasurg.2025.6218"
  },
  {
    "originalId": "diciembre-2024:12",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La TC muestra diverticulitis sigmoidea. Aunque no hay absceso ni perforación, la inmunosupresión aumenta el riesgo de complicaciones y justifica iniciar antibióticos con cobertura para gramnegativos y anaerobios y realizar control clínico estrecho.",
    "o": {
      "B": "No se describe dilatación con punto de transición. Una sonda nasogástrica no trata el foco diverticular.",
      "C": "El proceso está centrado en el sigmoides y no en el apéndice.",
      "D": "No se describe una masa obstructiva ni perforación que indique cirugía oncológica urgente. La evaluación colónica ulterior se decide tras resolver la inflamación."
    },
    "src": "AGA · Clinical Practice Update on Medical Management of Colonic Diverticulitis, consejos 6 y 7",
    "src_url": "https://www.giboardreview.com/wp-content/uploads/2021/12/Guidelines-AGA-diverticulitis-2021.pdf",
    "stem": "Adulto de 60 años en tratamiento inmunosupresor, con fiebre y dolor en fosa ilíaca izquierda. La TC muestra inflamación de divertículos sigmoideos, sin absceso, obstrucción ni perforación. ¿Cuál es el diagnóstico y la conducta inicial apropiada?",
    "options": [
      "Diverticulitis aguda: iniciar antibióticos y vigilancia clínica estrecha.",
      "Obstrucción intestinal: colocar únicamente sonda nasogástrica.",
      "Apendicitis aguda: realizar apendicectomía.",
      "Cáncer de colon: realizar resección oncológica urgente."
    ]
  },
  {
    "originalId": "diciembre-2024:13",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Con ritmo sinusal estable, una P que súbitamente no conduce, entre latidos con PR fijo antes y después de la pausa, caracteriza el Mobitz II. Asociado a síncope exige evaluación urgente por riesgo de progresión.",
    "o": {
      "A": "En el bloqueo completo las aurículas y los ventrículos laten de manera independiente, en vez de alternar conducción normal y fallas aisladas.",
      "C": "En el primer grado todas las ondas P conducen con PR prolongado.",
      "D": "En el Wenckebach clásico el PR se prolonga progresivamente antes del latido bloqueado y se acorta al reiniciar la secuencia."
    },
    "src": "SOLAECE · Curso de electrocardiografía, criterios para bloqueo AV de segundo grado Mobitz II",
    "src_url": "https://www.cardiolatina.com/wp-content/uploads/2022/08/SOLAECE-Virtual-Course-Clase-15-esp.pdf",
    "stem": "Adulto con síncope. El ECG muestra ritmo sinusal con PP constante. Después de varios latidos conducidos aparece una P sin QRS. El PR es idéntico en todos los latidos conducidos antes y después de la pausa. ¿Cuál es el diagnóstico?"
  },
  {
    "originalId": "diciembre-2024:14",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Las fluctuaciones cognitivas, las alucinaciones visuales recurrentes y el parkinsonismo espontáneo son características centrales de demencia con cuerpos de Lewy. Que el deterioro cognitivo aparezca antes o casi al mismo tiempo que los signos motores apoya este diagnóstico.",
    "o": {
      "A": "En la demencia frontotemporal predominan cambios conductuales o del lenguaje. La tríada de fluctuaciones, alucinaciones visuales y parkinsonismo temprano favorece cuerpos de Lewy.",
      "C": "El Alzheimer típico comienza con deterioro amnésico progresivo. Alucinaciones y parkinsonismo precoces orientan a otro perfil.",
      "D": "Para atribuir la demencia a Parkinson se espera una enfermedad motora establecida más de un año antes del comienzo de la demencia."
    },
    "src": "DLB Consortium · Diagnosis and management of dementia with Lewy bodies, cuarto informe de consenso",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/5496518/"
  },
  {
    "originalId": "diciembre-2024:15",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Un tumor de más de 5 cm sin criterios de T4 es T3. Al combinar T3 con N1 y M0, la tabla anatómica lo ubica en IIIA. No se necesitan receptores ni grado histológico para responder sobre el estadio anatómico.",
    "o": {
      "A": "El estadio anatómico IA corresponde a un tumor pequeño sin compromiso ganglionar regional.",
      "C": "El grupo IIIC requiere N3. En este caso se especifica N1.",
      "D": "El estadio IV exige metástasis a distancia, mientras que M0 indica su ausencia."
    },
    "src": "Alberta Health Services · Staging Investigations for Newly Diagnosed Breast Cancer, apéndice A, grupos anatómicos AJCC 8",
    "src_url": "https://www.albertahealthservices.ca/assets/info/hp/cancer/if-hp-cancer-guide-br012-staging-investigations.pdf?Mobile=1&Source=%2Fassets%2F_layouts%2F15%2Fmobile%2Fviewa.aspx%3FList%3D3ccf9404-77ed-45f4-a5cc-5ce14ecbffb7%26View%3D5e55ff97-6586-4968-b81a-cef1097df8e4%26RootFolder%3D%252Fassets%252Finfo%252Fhp%252Fcancer%26ViewMode%3DDetail%26PageFirstRow%3D1%26wdFCCState%3D1",
    "stem": "Un carcinoma mamario invasor de 6 cm sin invasión de piel ni pared torácica se clasifica T3 N1 M0. ¿Cuál es su estadio anatómico?",
    "options": [
      "IA",
      "IIIA",
      "IIIC",
      "IV"
    ]
  },
  {
    "originalId": "diciembre-2024:16",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El grupo de grado 3 corresponde a Gleason 4 + 3 = 7: predomina el patrón 4, con glándulas fusionadas, mal formadas o cribiformes, y hay un componente menor de glándulas individuales bien formadas de patrón 3.",
    "o": {
      "B": "Mencionar fusión glandular sin precisar los patrones predominante y secundario no identifica al grupo 3.",
      "C": "El predominio de glándulas bien formadas con menor cantidad de patrón 4 corresponde a Gleason 3 + 4, grupo 2.",
      "D": "La ausencia de formación glandular o la comedonecrosis corresponden a patrón 5, que no integra el puntaje 4 + 3."
    },
    "src": "International Collaboration on Cancer Reporting · Prostate histopathology reporting, tabla de grupos de grado ISUP",
    "src_url": "https://www.iccr-cancer.org/wp-content/uploads/2024/12/ICCR-Prostate-CoreBx-Part2-SpecLevel-1st-ed-v1.1-bookmark.pdf"
  },
  {
    "originalId": "diciembre-2024:17",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La aftosis oral recurrente, la uveítis y las lesiones papulopustulosas, asociadas a oligoartritis, orientan a enfermedad de Behçet. La ausencia de úlceras genitales no la excluye. El HLA-B51 es una asociación epidemiológica y no confirma el diagnóstico.",
    "o": {
      "A": "En Sjögren predominan la sequedad ocular y bucal. La uveítis con lesiones papulopustulosas y aftas recurrentes favorece Behçet.",
      "B": "La artritis reumatoide suele producir poliartritis simétrica, especialmente de manos, y no integra tan bien la afectación mucocutánea y ocular.",
      "D": "El lupus puede causar úlceras orales y artritis, pero este conjunto de aftosis recurrente, uveítis y pústulas estériles orienta más a Behçet."
    },
    "src": "International Society for Behçet’s Disease · International Classification Criteria, manifestaciones orales, oculares y cutáneas",
    "src_url": "https://behcetdiseasesociety.org/menu/15/international-classification-criteria",
    "stem": "Varón de 36 años con oligoartritis inflamatoria, cuatro episodios de aftas orales dolorosas en el último año, lesiones papulopustulosas estériles y uveítis anterior confirmada por oftalmología. Niega úlceras genitales. Se evaluaron causas infecciosas alternativas. ¿Qué enfermedad explica mejor el cuadro?"
  },
  {
    "originalId": "diciembre-2024:18",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La sensación de arenilla, la xerostomía persistente que obliga a beber para tragar y las artralgias sugieren Sjögren. La sospecha se estudia con evaluación objetiva de ojos y glándulas salivales y anticuerpos anti-Ro/SSA, entre otros datos.",
    "o": {
      "A": "El síndrome poliglandular tipo II requiere insuficiencia suprarrenal primaria autoinmune junto con autoinmunidad tiroidea o diabetes tipo 1. La sequedad no lo define.",
      "B": "La rigidez y el antecedente familiar no demuestran artritis reumatoide; faltan sinovitis objetiva y otros datos articulares. Predomina el síndrome seco.",
      "C": "El lupus puede coexistir con sequedad, pero no se describen hallazgos que lo apoyen mejor que Sjögren."
    },
    "src": "British Society for Rheumatology · Guideline on management of adult and juvenile onset Sjögren disease, evaluación diagnóstica",
    "src_url": "https://researchportal.northumbria.ac.uk/files/134519902/Sjogren_s_guideline_2023_full_guideline_FINAL_revised_Feb_2024_CLEAN_002_.pdf"
  },
  {
    "originalId": "diciembre-2024:19",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El dolor súbito en el flanco que irradia hacia la ingle y se acompaña de náuseas es típico de cólico por un cálculo en el uréter. La ausencia de fiebre hace menos probable una infección asociada, que siempre debe evaluarse.",
    "o": {
      "A": "La apendicitis suele dar dolor focal en fosa ilíaca derecha; la irradiación desde el flanco a la ingle favorece litiasis.",
      "B": "Una úlcera perforada suele causar dolor abdominal brusco con irritación peritoneal. El abdomen es blando y la topografía es otra.",
      "D": "La colecistitis suele localizarse en hipocondrio derecho y puede irradiar al hombro o dorso, no característicamente a la ingle."
    },
    "src": "Indian Council of Medical Research · Standard Treatment Workflow: Renal and Ureteric Stones, presentación clínica",
    "src_url": "https://stw.icmr.org.in/pdfs/1725952325_urology_renal_and_ureteric_stones.pdf"
  },
  {
    "originalId": "diciembre-2024:20",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La epigastralgia de esfuerzo con diaforesis puede ser una presentación isquémica. El supradesnivel del ST en DII, DIII y aVF con cambios recíprocos orienta a infarto inferior y requiere activar de inmediato la estrategia de reperfusión.",
    "o": {
      "A": "La litiasis ureteral suele irradiar desde el flanco a la ingle y no explica el patrón electrocardiográfico regional.",
      "B": "Una úlcera puede causar epigastralgia, pero no explica el supradesnivel persistente en derivaciones inferiores con cambios recíprocos.",
      "C": "El antecedente de litiasis biliar no basta para atribuirle el cuadro. El ECG y los síntomas vegetativos obligan a priorizar el infarto."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso para el manejo de pacientes con dolor precordial, evaluación electrocardiográfica",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2017/10/consenso-para-el-manejo-de-pacientes-con-dolor-precordial.pdf",
    "stem": "Varón de 67 años con hipertensión y dislipidemia. Presenta dos horas de epigastralgia iniciada durante un esfuerzo, náuseas y sudoración. El abdomen no tiene signos peritoneales. El ECG muestra supradesnivel persistente del ST en DII, DIII y aVF con infradesnivel recíproco en aVL. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "diciembre-2024:21",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La candidiasis mucocutánea crónica, a menudo de inicio infantil, integra con el hipoparatiroidismo y la insuficiencia suprarrenal primaria la tríada clásica del síndrome poliglandular autoinmune tipo 1 (APECED).",
    "o": {
      "A": "La diabetes tipo 1 puede coexistir, pero no integra la tríada clásica que se pregunta.",
      "B": "La tiroiditis autoinmune puede asociarse a autoinmunidad poliglandular, pero no es uno de los tres componentes clásicos de APECED.",
      "C": "La miastenia no integra la tríada diagnóstica clásica; su presencia no sustituye a la candidiasis, el hipoparatiroidismo o la insuficiencia suprarrenal."
    },
    "src": "Endotext · Autoimmune Polyglandular Syndromes, síndrome poliglandular tipo 1",
    "src_url": "https://www.endotext.org/wp-content/uploads/pdfs/autoimmune%20polyglandular%20syndromes.pdf",
    "stem": "¿Cuál de estas manifestaciones integra la tríada clásica del síndrome poliglandular autoinmune tipo 1 y suele aparecer ya en la infancia?"
  },
  {
    "originalId": "diciembre-2024:22",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La combinación de Addison autoinmune con tiroiditis autoinmune que causa hipotiroidismo primario corresponde al tipo II. Puede asociarse también a diabetes tipo 1. La alopecia acompaña la tendencia autoinmune, pero no determina el subtipo.",
    "o": {
      "A": "El tipo I suele comenzar en la infancia y se caracteriza por candidiasis mucocutánea, hipoparatiroidismo y Addison.",
      "B": "El tipo IV agrupa combinaciones que no encajan en los tipos clásicos. Addison con tiroiditis ya define una combinación del tipo II.",
      "C": "El tipo III incluye autoinmunidad tiroidea con otras enfermedades autoinmunes en ausencia de Addison."
    },
    "src": "NIH GARD · Polyglandular autoimmune syndrome, type 2, enfermedades asociadas",
    "src_url": "https://www.rarediseases.info.nih.gov/diseases/7611/polyglandular-autoimmune-syndrome-type-2",
    "stem": "Mujer de 42 años con enfermedad de Addison autoinmune confirmada, en tratamiento sustitutivo, y alopecia areata. Se documenta además hipotiroidismo primario con TSH elevada, T4 libre baja y anticuerpos antiperoxidasa positivos. ¿Qué tipo de síndrome poliglandular autoinmune corresponde?"
  },
  {
    "originalId": "diciembre-2024:23",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Para una adulta con SOP que desea anticoncepción y controlar irregularidad menstrual e hirsutismo, un anticonceptivo oral combinado de baja dosis es una opción inicial si no hay contraindicaciones. Se acuerdan medidas de estilo de vida y se valora metformina por el perfil metabólico.",
    "o": {
      "B": "La espironolactona no es anticonceptiva. Se considera con anticoncepción eficaz si persiste el hirsutismo pese al tratamiento inicial.",
      "C": "La metformina puede beneficiar el metabolismo, pero por sí sola no brinda anticoncepción y no es la primera elección para hirsutismo.",
      "D": "La inducción de la ovulación se reserva para quien busca embarazo, objetivo contrario al expresado por la paciente."
    },
    "src": "International Evidence-based Guideline for PCOS 2023 · Recomendaciones 4.2 a 4.6, anticonceptivos, metformina y antiandrógenos",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10477934/",
    "stem": "Mujer de 32 años con SOP confirmado, ciclos muy espaciados e hirsutismo. No busca embarazo, quiere anticoncepción oral y no tiene contraindicaciones para estrógenos. ¿Cuál es la estrategia inicial más apropiada para sus objetivos?",
    "options": [
      "Ofrecer anticonceptivo oral combinado de baja dosis, acordar hábitos saludables y valorar metformina según el riesgo metabólico.",
      "Indicar espironolactona sola como anticonceptivo.",
      "Indicar únicamente metformina como método anticonceptivo.",
      "Iniciar inducción de la ovulación."
    ]
  },
  {
    "originalId": "diciembre-2024:24",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El compromiso de casi toda la superficie cutánea con hipotermia constituye una urgencia. Se retira el fármaco sospechoso, se interna para controlar temperatura, líquidos y electrolitos y se busca daño orgánico. El edema facial y la eosinofilia obligan a valorar también DRESS.",
    "o": {
      "A": "Continuar el fármaco sospechoso puede agravar la reacción. Un corticoide no sustituye su retiro.",
      "B": "La tamsulosina estable durante años tiene una relación temporal menos sugestiva que el captopril recién iniciado. Retirar sólo la primera deja la exposición más sospechosa.",
      "D": "Con hipotermia y deterioro sistémico no alcanza el manejo tópico ambulatorio."
    },
    "src": "Ministry of Health, Kenya · Clinical Guidelines for Management, niveles 4–6, eritrodermia",
    "src_url": "https://health.go.ke/sites/default/files/2025-04/Clinical%20Guidelines%20for%20Management%20Level%204%20Primary%20Care%20Hospitals%20Level%205%20Secondary%20Hospitals%20Level%206%20Tertiary%20Hospitals%20%E2%80%93%20National%20Hospitals.pdf",
    "stem": "Adulto con eritrodermia aguda que afecta más del 90 % de la piel, hipotermia, edema facial y eosinofilia. Comenzó captopril hace tres semanas y toma tamsulosina sin cambios desde hace años. ¿Qué conducta inicial es prioritaria?",
    "options": [
      "Continuar ambas drogas y administrar únicamente corticoide.",
      "Suspender sólo tamsulosina y mantener captopril.",
      "Suspender el fármaco sospechoso, internar, iniciar soporte y evaluar compromiso sistémico y gravedad.",
      "Indicar sólo tratamiento tópico y control ambulatorio."
    ]
  },
  {
    "originalId": "diciembre-2024:25",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Las erosiones mucosas con desprendimiento epidérmico tras una exposición compatible obligan a retirar de inmediato el fármaco sospechoso. Corresponde internación con control de líquidos, dolor, temperatura, mucosas y compromiso ocular, y atención especializada según gravedad.",
    "o": {
      "B": "La biopsia puede ayudar a confirmar el diagnóstico, pero no debe prolongar la exposición al posible causante.",
      "C": "Un antihistamínico no trata la pérdida de barrera cutánea ni protege las mucosas. El alta es insegura.",
      "D": "La reexposición puede desencadenar una reacción grave y no se utiliza como prueba de confirmación."
    },
    "src": "Standard Treatment Guidelines and Essential Medicines List, edición 2024 · Sección 5.10.6.1, Stevens-Johnson y necrólisis epidérmica tóxica",
    "src_url": "https://sahivsoc.org/Files/PHC-Standard-Treatment-Guidelines-and-EML-8th-Edition-2024.pdf",
    "stem": "Paciente con erosiones mucosas y desprendimiento epidérmico tras comenzar un fármaco. Ante sospecha de Stevens-Johnson, ¿qué conducta es prioritaria?",
    "options": [
      "Suspender el fármaco sospechoso e iniciar soporte especializado en internación",
      "Continuarlo hasta tener biopsia",
      "Alta con antihistamínico",
      "Reexposición para confirmar causalidad"
    ]
  },
  {
    "originalId": "diciembre-2024:26",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La parálisis facial periférica junto con otalgia intensa y vesículas auriculares del mismo lado constituye la presentación clásica de herpes zóster ótico con compromiso facial, o síndrome de Ramsay Hunt.",
    "o": {
      "A": "La parálisis de Bell suele ser idiopática. Las vesículas dolorosas en el pabellón orientan a reactivación del virus varicela-zóster.",
      "B": "La enfermedad de Lyme puede producir parálisis facial, pero no explica típicamente un exantema vesicular ótico doloroso.",
      "D": "La neurosarcoidosis puede comprometer el facial, pero no produce esta erupción dermatomérica característica."
    },
    "src": "StatPearls · Ramsay Hunt Syndrome, presentación clínica",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK557409/?report=reader",
    "stem": "Adulto con otalgia intensa seguida de parálisis facial periférica derecha y vesículas sobre base eritematosa en el pabellón auricular derecho. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Parálisis de Bell idiopática.",
      "Enfermedad de Lyme.",
      "Síndrome de Ramsay Hunt.",
      "Neurosarcoidosis."
    ]
  },
  {
    "originalId": "diciembre-2024:27",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La sífilis ocular se trata con el esquema de neurosífilis aun si el LCR es normal. Se administra penicilina G cristalina acuosa EV, 18 a 24 millones de unidades al día en dosis divididas o infusión continua, por 10 a 14 días, con evaluación oftalmológica urgente.",
    "o": {
      "B": "La penicilina benzatínica IM sola no alcanza las concentraciones necesarias para tratar este compromiso.",
      "C": "El metronidazol no es un tratamiento eficaz de la infección ocular por Treponema pallidum.",
      "D": "La penicilina V oral no es el esquema indicado para sífilis ocular."
    },
    "src": "CDC · Sexually Transmitted Infections Treatment Guidelines, neurosífilis, sífilis ocular y otosífilis",
    "src_url": "https://www.cdc.gov/std/treatment-guidelines/STI-Guidelines-2021.pdf?btItpQrAuB=dwxLH",
    "stem": "Adulto con sífilis ocular confirmada y sin alergia a penicilina. ¿Qué esquema recomienda CDC?",
    "options": [
      "Penicilina G cristalina acuosa IV, 18–24 millones de unidades diarias por 10–14 días",
      "Penicilina benzatínica IM como único tratamiento",
      "Metronidazol oral",
      "Penicilina V oral"
    ]
  },
  {
    "originalId": "diciembre-2024:28",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La TSH alta con T4 libre baja confirma hipotiroidismo primario manifiesto. Si el litio mantiene estable el trastorno bipolar, se puede continuar y tratar con levotiroxina, ajustándola según TSH y evolución clínica.",
    "o": {
      "B": "Suspender litio y observar deja sin tratar el hipotiroidismo manifiesto y puede desestabilizar el ánimo.",
      "C": "El cambio a quetiapina no es obligatorio para corregir una alteración tiroidea que admite sustitución hormonal.",
      "D": "Iniciar levotiroxina es adecuado, pero retirar un litio eficaz no es sistemáticamente necesario."
    },
    "src": "CANMAT/ISBD · Guías de manejo del trastorno bipolar, vigilancia de función tiroidea durante tratamiento con litio",
    "src_url": "https://www.kenniscentrumbipolairestoornissen.nl/wp-content/uploads/2019/01/2018-CANMAT-ISBD-Bipolar-Disorders-guideline.pdf",
    "stem": "Mujer de 27 años, clínicamente estable de su trastorno bipolar con litio en rango terapéutico. Presenta cansancio, xerosis y constipación. TSH 8,5 mUI/L y T4 libre 0,6 ng/dL, por debajo del rango del laboratorio. No hay otros motivos para suspender litio. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "diciembre-2024:29",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El hipertiroidismo bioquímico junto con bocio difuso, orbitopatía y anticuerpos contra el receptor de TSH orienta a enfermedad de Graves. Los anticuerpos estimulan la síntesis de hormona tiroidea.",
    "o": {
      "B": "El bocio multinodular tóxico tiene nódulos autónomos y no suele dar orbitopatía ni anticuerpos estimulantes.",
      "C": "La tiroiditis subaguda provoca liberación transitoria de hormona, a menudo con dolor cervical, y no explica este perfil inmunológico.",
      "D": "El adenoma tóxico corresponde a un nódulo autónomo, no a una estimulación difusa con orbitopatía."
    },
    "src": "Endotext · Diagnosis and Treatment of Graves’ Disease, diagnóstico diferencial",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK285548/",
    "stem": "Mujer con pérdida de peso, bocio difuso, orbitopatía, TSH suprimida, T4 libre alta y anticuerpos contra el receptor de TSH positivos. ¿Cuál es el diagnóstico?",
    "options": [
      "Enfermedad de Graves.",
      "Bocio multinodular tóxico.",
      "Tiroiditis subaguda.",
      "Adenoma tóxico."
    ]
  },
  {
    "originalId": "diciembre-2024:30",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En la clasificación de Keith-Wagener-Barker, el grado III combina alteraciones arteriolares con hemorragias retinianas, exudados o manchas algodonosas. El edema de papila separa al grado IV.",
    "o": {
      "A": "El grado II incluye estrechamiento arteriolar más marcado y alteraciones en los cruces arteriovenosos, sin las lesiones exudativas o hemorrágicas del grado III.",
      "B": "El grado I corresponde a estrechamiento arteriolar leve y no explica las hemorragias.",
      "C": "El grado IV agrega edema de papila, ausente en el caso."
    },
    "src": "European Society of Hypertension · Assessment of Preclinical Organ Damage in Hypertension, tabla 11.1, clasificación de Keith-Wagener-Barker",
    "src_url": "https://www.eshonline.org/esh-content/uploads/2019/07/1.-Assessment-of-Preclinical-Organ-Damage-in-Hypertension.pdf",
    "stem": "En un adulto con hipertensión marcada, el oftalmólogo atribuye a retinopatía hipertensiva el estrechamiento arteriolar, los cruces arteriovenosos patológicos, las hemorragias en llama y los exudados. No hay edema de papila. ¿Qué grado corresponde según Keith-Wagener-Barker?"
  },
  {
    "originalId": "diciembre-2024:31",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Etanercept es una proteína de fusión que inhibe TNF y pertenece a los FAME biológicos. Es la opción que queda fuera de los FAME sintéticos convencionales.",
    "o": {
      "A": "La sulfasalazina sí es un FAME sintético convencional utilizado en artritis reumatoide.",
      "C": "La leflunomida es un FAME sintético convencional que inhibe la síntesis de pirimidinas.",
      "D": "La hidroxicloroquina pertenece al grupo convencional y se utiliza, entre otros escenarios, en enfermedad de baja actividad."
    },
    "src": "American College of Rheumatology · Guideline for the Treatment of Rheumatoid Arthritis, clases de DMARD",
    "src_url": "https://acrjournals.onlinelibrary.wiley.com/doi/10.1002/art.41752"
  },
  {
    "originalId": "diciembre-2024:32",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En el cuello de cisne la interfalángica proximal se hiperextiende y la distal se flexiona. Reconocer la dirección de cada articulación permite distinguirla de la deformidad en ojal.",
    "o": {
      "A": "La interfalángica distal está en flexión, no en hiperextensión.",
      "B": "La flexión de ambas articulaciones no reproduce la hiperextensión proximal del cuello de cisne.",
      "D": "La flexión proximal con hiperextensión distal describe la deformidad en ojal o boutonnière."
    },
    "src": "Manual MSD profesional · Swan-Neck Deformity, definición anatómica",
    "src_url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/swan-neck-deformity"
  },
  {
    "originalId": "diciembre-2024:33",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En un estudio de 24 horas sin supresión ácida, un tiempo de exposición ácida mayor del 6 % constituye evidencia concluyente de reflujo patológico. Más de 80 episodios diarios y una impedancia basal menor de 1.500 ohmios aportan evidencia complementaria.",
    "o": {
      "B": "La litiasis biliar suele provocar cólico en hipocondrio derecho y no explica una exposición ácida esofágica patológica.",
      "C": "La úlcera péptica puede causar epigastralgia, pero no se diagnostica con estos parámetros esofágicos.",
      "D": "La gastritis se evalúa en el estómago. No explica mejor la pirosis posicional con reflujo documentado."
    },
    "src": "Consenso de Lyon 2.0 · Updates to the modern diagnosis of GERD, interpretación de pH-impedanciometría sin tratamiento",
    "src_url": "https://gut.bmj.com/content/gutjnl/73/2/361.full.pdf",
    "stem": "Varón de 50 años con pirosis posprandial y al acostarse. Ya se evaluó la disfagia por endoscopía sin lesión obstructiva. La pH-impedanciometría de 24 horas, realizada sin inhibidores de la bomba de protones, muestra exposición ácida esofágica del 8 %, 92 episodios de reflujo e impedancia basal de 1.200 ohmios. ¿Qué diagnóstico apoyan estos hallazgos?"
  },
  {
    "originalId": "diciembre-2024:34",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El asma, la rinosinusitis crónica con pólipos nasales y las reacciones respiratorias reproducibles a inhibidores de COX-1 forman la tríada de enfermedad respiratoria exacerbada por AINE, también llamada síndrome de Samter.",
    "o": {
      "B": "El asma alérgica por ácaros puede coexistir con rinitis, pero no explica por sí sola las reacciones repetidas a aspirina e ibuprofeno.",
      "C": "La granulomatosis con poliangeítis puede afectar nariz y pulmón, pero aquí no se describen signos de vasculitis y la relación con AINE es característica.",
      "D": "La rinitis alérgica estacional aislada no integra el asma, la poliposis y los episodios de broncoespasmo tras AINE."
    },
    "src": "EAACI · Updated Treatment of NSAID-Exacerbated Respiratory Disease, Task Force Report, 2026",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13466261/",
    "stem": "Adulto con asma, anosmia y rinosinusitis crónica con pólipos bilaterales confirmados. Presentó broncoespasmo en dos oportunidades después de tomar aspirina o ibuprofeno. ¿Qué síndrome integra los tres hallazgos?",
    "options": [
      "Enfermedad respiratoria exacerbada por AINE (síndrome de Samter).",
      "Asma alérgica por ácaros como única explicación.",
      "Granulomatosis con poliangeítis.",
      "Rinitis alérgica estacional aislada."
    ]
  },
  {
    "originalId": "diciembre-2024:35",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El shock hemorrágico puede causar necrosis isquémica de la adenohipófisis. La falta de prolactina explica la agalactia y la insuficiencia corticotropa puede producir hipotensión e hipoglucemia aun después de corregir la pérdida de volumen.",
    "o": {
      "A": "La tiroiditis posparto puede causar alteraciones del ánimo y del metabolismo, pero no explica la asociación inmediata con shock y agalactia.",
      "B": "El prolactinoma suele producir galactorrea por exceso de prolactina. No explica la pérdida aguda de función hipofisaria tras la hemorragia.",
      "D": "Las sinequias uterinas del síndrome de Asherman pueden producir amenorrea e infertilidad, pero no agalactia ni insuficiencia suprarrenal."
    },
    "src": "Acute Sheehan’s syndrome · Presentación clínica e hipopituitarismo posparto, 2025",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/40117256/",
    "stem": "Mujer de 30 años con hemorragia posparto masiva por atonía uterina, hipotensión sostenida y necesidad de transfusión. Tras controlar la hemorragia y reponer volumen persisten astenia, hipotensión e hipoglucemia. No logró producir leche. ¿Qué complicación endocrina se debe sospechar?",
    "options": [
      "Tiroiditis posparto.",
      "Prolactinoma.",
      "Síndrome de Sheehan.",
      "Síndrome de Asherman."
    ]
  },
  {
    "originalId": "diciembre-2024:36",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La poliuria y la polidipsia con glucemia plasmática al azar ≥200 mg/dL permiten diagnosticar diabetes. El adelgazamiento y los anticuerpos de islote positivos apoyan diabetes tipo 1 autoinmune e indican insulinoterapia. No hace falta esperar la HbA1c para comenzar.",
    "o": {
      "B": "El síndrome metabólico por sí solo no explica la autoinmunidad de islote ni el cuadro catabólico. Una prueba de tolerancia no agrega información diagnóstica aquí.",
      "C": "La hipoglucemia reactiva exige glucemia baja durante los síntomas. Administrar glucosa agravaría la hiperglucemia.",
      "D": "La metformina sola es insuficiente ante el déficit de insulina por diabetes tipo 1."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 2: diagnóstico y clasificación",
    "src_url": "https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926",
    "stem": "Mujer de 22 años con poliuria, polidipsia y adelgazamiento. Glucemia plasmática al azar de 320 mg/dL y anticuerpos anti-GAD e IA-2 positivos. Está estable, sin acidosis ni cetosis. ¿Qué interpretación y tratamiento corresponden?",
    "options": [
      "Diabetes tipo 1: la glucemia con los síntomas permite el diagnóstico y corresponde iniciar insulina.",
      "Síndrome metabólico: hacer prueba de tolerancia oral y tratar sólo con dieta.",
      "Hipoglucemia reactiva: iniciar suplementos de glucosa.",
      "Diabetes tipo 2: iniciar únicamente metformina."
    ]
  },
  {
    "originalId": "diciembre-2024:37",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El defecto en la pared del apéndice sugiere perforación y la colección localizada con realce periférico indica un absceso. Ambos hallazgos definen una apendicitis complicada.",
    "o": {
      "A": "El cólico biliar suele provocar dolor en hipocondrio derecho y no ocasiona discontinuidad de la pared apendicular.",
      "C": "La cistitis puede producir dolor suprapúbico y disuria, pero no explica la colección periappendicular.",
      "D": "La pancreatitis suele dar dolor epigástrico y alteraciones pancreáticas, no una colección centrada en el apéndice."
    },
    "src": "WSES · Jerusalem Guidelines, diagnóstico y tratamiento de apendicitis aguda, edición 2025",
    "src_url": "https://doi.org/10.1001/jamasurg.2025.6218",
    "stem": "Paciente febril con dolor en fosa ilíaca derecha. La TC muestra discontinuidad de la pared apendicular y colección periappendicular con realce periférico. ¿Cuál es el diagnóstico?",
    "options": [
      "Cólico biliar",
      "Apendicitis complicada con absceso",
      "Cistitis",
      "Pancreatitis"
    ]
  },
  {
    "originalId": "diciembre-2024:38",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La fiebre y la leucocitosis indican inflamación sistémica. Con ictericia, colestasis y dilatación del colédoco por un cálculo, se reúnen los tres componentes diagnósticos de colangitis aguda.",
    "o": {
      "A": "Una colecistitis aislada afecta la vesícula. No explica tan bien la infección con obstrucción demostrada del colédoco.",
      "B": "Una hepatitis aguda puede elevar transaminasas y bilirrubina, pero no causa dilatación obstructiva de la vía biliar por un cálculo.",
      "D": "La pancreatitis suele causar dolor epigástrico y elevación de lipasa. En este cuadro predomina una infección de la vía biliar."
    },
    "src": "Tokyo Guidelines 2018 · Manejo inicial de infección biliar, tabla 1 de criterios diagnósticos de colangitis",
    "src_url": "https://sites.duke.edu/gifellowship/files/2019/08/Tokyo-guidelines-2018-acute-cholangitis.pdf",
    "stem": "Hombre de 65 años con fiebre de 38,5 °C, dolor en hipocondrio derecho e ictericia. Presenta leucocitosis, bilirrubina de 4 mg/dL y fosfatasa alcalina elevada. La ecografía muestra colédoco dilatado con un cálculo distal, sin engrosamiento vesicular ni líquido perivesicular. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "diciembre-2024:39",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La hipertensión portal favorece el desarrollo de várices. En este caso la endoscopía identifica directamente la fuente esofágica. El manejo incluye reanimación, vasoactivo, profilaxis antibiótica y hemostasia endoscópica con ligadura.",
    "o": {
      "B": "La rotura de un aneurisma aórtico suele sangrar hacia el retroperitoneo o peritoneo y no explica el foco endoscópico.",
      "C": "Una perforación duodenal suele dar peritonismo y aire libre, no sangrado activo desde una columna venosa esofágica.",
      "D": "La úlcera péptica también puede sangrar en personas con cirrosis. Aquí se identifica otro foco y no hay úlcera gastroduodenal."
    },
    "src": "Baveno VII · Consenso sobre hipertensión portal, hemorragia variceal aguda",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11090185/",
    "stem": "Varón con cirrosis e hipertensión portal presenta hematemesis, melena e hipotensión. Tras iniciar reanimación, la endoscopía muestra sangrado activo desde una columna venosa dilatada en el esófago distal, sin úlcera gastroduodenal. ¿Cuál es el origen de la hemorragia?"
  },
  {
    "originalId": "diciembre-2024:40",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La angio-TC abdominopélvica urgente con contraste EV y fases arterial y venosa permite evaluar la permeabilidad de los vasos mesentéricos y el realce intestinal. La anticoagulación previa no descarta isquemia mesentérica.",
    "o": {
      "A": "La radiografía puede mostrar signos tardíos o ser normal al inicio. No permite valorar adecuadamente los vasos.",
      "C": "La ecografía convencional tiene limitaciones por gas intestinal y no descarta una oclusión mesentérica aguda.",
      "D": "Sin contraste no se caracteriza adecuadamente la perfusión intestinal ni se visualiza de forma confiable la oclusión vascular."
    },
    "src": "WSES · Acute mesenteric ischemia: updated guidelines, recomendación de angio-TC sin demora",
    "src_url": "https://doi.org/10.1186/s13017-022-00443-x",
    "stem": "Paciente de 72 años con fibrilación auricular y dolor abdominal súbito intenso, desproporcionado a la palpación. Está estable, sin peritonitis. Ante sospecha de isquemia mesentérica aguda, ¿qué estudio corresponde solicitar de inmediato?",
    "options": [
      "Radiografía simple de abdomen.",
      "Angio-TC de abdomen y pelvis con contraste EV, con fases arterial y venosa.",
      "Ecografía abdominal convencional.",
      "TC sin contraste."
    ]
  },
  {
    "originalId": "diciembre-2024:41",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El pH de 7,28 indica acidemia y la PaCO₂ de 60 mmHg identifica retención de CO₂. El bicarbonato de 26 mEq/L es compatible con compensación aguda. La exacerbación de EPOC explica la ventilación alveolar insuficiente.",
    "o": {
      "A": "En la alcalosis respiratoria primaria disminuye la PaCO₂, mientras que aquí está elevada.",
      "B": "La alcalosis metabólica cursa con elevación primaria del bicarbonato y tendencia a alcalemia.",
      "C": "En la acidosis metabólica el bicarbonato disminuye y la compensación respiratoria reduce la PaCO₂. El patrón informado es el inverso."
    },
    "src": "Manual Merck profesional · Respiratory Acidosis, diagnóstico gasométrico",
    "src_url": "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/respiratory-acidosis"
  },
  {
    "originalId": "diciembre-2024:42",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El deterioro neurológico junto con daño retiniano agudo y presión muy elevada indica una emergencia hipertensiva. Requiere monitorización y descenso controlado con fármacos EV titulables para evitar hipoperfusión por una caída brusca.",
    "o": {
      "B": "El ajuste oral ambulatorio es insuficiente cuando ya existe daño agudo de órgano blanco.",
      "C": "La confusión aislada no establece un infarto cerebral susceptible de trombólisis. Se necesita evaluación neurológica específica y la presión actual tampoco permite trombólisis inmediata.",
      "D": "La glucemia normal descarta hipoglucemia en este episodio; la glucosa EV no trata la emergencia hipertensiva."
    },
    "src": "Consenso Argentino de Hipertensión Arterial 2025 · Emergencias hipertensivas con daño de órgano blanco",
    "src_url": "https://www.saha.org.ar/uploads/pdf/1760367723.pdf",
    "stem": "Adulto con TA 220/130 mmHg, cefalea, visión borrosa y confusión sin focalidad. Glucemia normal, hemorragias retinianas nuevas y edema de papila bilateral. La evaluación urgente no muestra hemorragia cerebral ni otra causa del deterioro. ¿Cuál es el diagnóstico y manejo inicial?",
    "options": [
      "Emergencia hipertensiva con compromiso cerebral y retiniano: tratamiento EV titulado bajo monitorización.",
      "Hipertensión sin daño agudo: ajustar medicación oral y dar el alta.",
      "ACV isquémico: iniciar trombólisis sin más evaluación.",
      "Hipoglucemia: administrar glucosa EV."
    ]
  },
  {
    "originalId": "diciembre-2024:43",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La disección de aorta ascendente requiere cirugía de emergencia. Mientras se activa el equipo quirúrgico se inicia analgesia y control de la fuerza de eyección y la frecuencia con betabloqueante EV, agregando vasodilatador si hace falta y manteniendo la perfusión.",
    "o": {
      "A": "La pericarditis suele causar dolor pleurítico y posicional. Los AINE no tratan un colgajo de disección aórtica.",
      "C": "La imagen ubica la lesión en la aorta ascendente. Anticoagular puede agravar el sangrado y no trata la disección.",
      "D": "La trombólisis ante una disección puede causar hemorragia catastrófica. El cuadro no se maneja como un infarto primario."
    },
    "src": "ACC/AHA · Guideline for the Diagnosis and Management of Aortic Disease, síndrome aórtico agudo y disección tipo A",
    "src_url": "https://www.ahajournals.org/doi/pdf/10.1161/CIR.0000000000001106?download=true",
    "stem": "Mujer hipertensa con dolor torácico súbito irradiado a la espalda, TA 200/110 mmHg y FC 105/min. La angio-TC muestra un colgajo en aorta ascendente. No hay shock, bradicardia ni insuficiencia aórtica grave. ¿Cuál es el diagnóstico y la conducta inicial?"
  },
  {
    "originalId": "diciembre-2024:44",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La disnea persistente en la EPOC estable se trata con broncodilatación inhalada de acción prolongada. En pacientes sintomáticos del grupo B suele indicarse LABA más LAMA, junto con revisión de técnica y medidas no farmacológicas.",
    "o": {
      "A": "Los antibióticos no son tratamiento de mantenimiento habitual de la disnea estable. Se valoran en circunstancias específicas.",
      "B": "Los corticoides sistémicos crónicos producen toxicidad y no se recomiendan como mantenimiento de la EPOC estable.",
      "C": "El oxígeno domiciliario prolongado requiere criterios de hipoxemia crónica. La disnea aislada no lo indica."
    },
    "src": "GOLD 2027 · Pocket Guide, broncodilatadores en EPOC estable, noviembre de 2026",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-2027-POCKET-GUIDE-v1.1-20Nov2026_WMV.pdf",
    "stem": "Adulta con EPOC confirmada por espirometría, disnea diaria, saturación basal de 96 % en aire ambiente y sin exacerbaciones en el último año. ¿Qué clase de tratamiento inhalado de mantenimiento corresponde priorizar?"
  },
  {
    "originalId": "diciembre-2024:45",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La pérdida visual monocular subaguda con dolor que aumenta al mover el ojo y defecto pupilar aferente orienta a inflamación del nervio óptico. La alteración de la percepción de colores puede acompañarla.",
    "o": {
      "A": "En el glaucoma agudo suelen predominar ojo rojo, halos, presión intraocular elevada y pupila media poco reactiva.",
      "B": "El desprendimiento de retina típicamente es indoloro y puede manifestarse con fotopsias o una cortina en el campo visual.",
      "C": "La catarata produce pérdida visual progresiva e indolora, sin dolor con los movimientos oculares."
    },
    "src": "Manual MSD profesional · Neuritis óptica, presentación y diagnóstico",
    "src_url": "https://www.msdmanuals.com/es/professional/trastornos-oft%C3%A1lmicos/trastornos-del-nervio-%C3%B3ptico/neuritis-%C3%B3ptica?ruleredirectid=750"
  },
  {
    "originalId": "diciembre-2024:46",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El aumento de peso, los edemas y la ingurgitación yugular indican sobrecarga de volumen. En una descompensación internada con perfusión conservada corresponde un diurético de asa EV, con control de diuresis, función renal y electrolitos.",
    "o": {
      "A": "Los vasopresores se reservan para hipotensión con hipoperfusión y no corrigen la sobrecarga en este paciente estable.",
      "B": "Un IECA puede modificar el pronóstico en pacientes seleccionados, pero no es la intervención inicial para retirar exceso de volumen.",
      "D": "Los betabloqueantes tienen un rol crónico; aumentar su dosis no produce la descongestión que se necesita ahora."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de insuficiencia cardíaca, manejo de la congestión aguda",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-H_22082023.pdf",
    "stem": "Hombre de 70 años internado por insuficiencia cardíaca con disnea progresiva, aumento de peso, edema bilateral e ingurgitación yugular. Está normotenso y bien perfundido. ¿Qué grupo de fármacos se prioriza para la descongestión inicial?"
  },
  {
    "originalId": "diciembre-2024:47",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La pérdida brusca de fuerza con recuperación completa y sin evidencia de infarto agudo es compatible con AIT. La resolución de los síntomas no evita la evaluación urgente del territorio vascular y de la causa por el riesgo temprano de ACV.",
    "o": {
      "B": "El aura suele tener síntomas positivos de progresión gradual. Aquí el déficit motor fue negativo y máximo desde el comienzo.",
      "C": "Si hubiera infarto agudo atribuible al episodio se clasificaría como ACV isquémico aun con síntomas transitorios. No se observa lesión aguda en este caso.",
      "D": "La neuroimagen no muestra sangrado y la evolución clínica orienta más a isquemia transitoria."
    },
    "src": "American Heart Association · Diagnosis, Workup, Risk Reduction of Transient Ischemic Attack in the Emergency Department, 2023",
    "src_url": "https://www.ahajournals.org/doi/pdf/10.1161/STR.0000000000000418",
    "stem": "Varón de 60 años con hipertensión y dislipidemia presenta hemiparesia derecha de inicio brusco, máxima desde el comienzo y resuelta por completo en una hora. Glucemia normal. No hay hemorragia en la TC ni infarto agudo en la RM con difusión. ¿Cuál es el diagnóstico clínico más probable?"
  },
  {
    "originalId": "diciembre-2024:48",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El VPP responde qué probabilidad tiene de presentar la condición una persona cuyo resultado fue positivo. Se calcula dividiendo los verdaderos positivos por el total de resultados positivos, verdaderos más falsos.",
    "o": {
      "B": "La proporción de personas sanas entre quienes tuvieron resultado negativo es el valor predictivo negativo.",
      "C": "La proporción de sanos entre los positivos es el complemento del VPP. Su numerador está formado por falsos positivos.",
      "D": "La proporción de enfermos entre los negativos es el complemento del valor predictivo negativo."
    },
    "src": "AHRQ · Tabla 2 × 2 para cálculo de medidas de rendimiento diagnóstico, valor predictivo positivo",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK98249/table/appendix.t1/"
  },
  {
    "originalId": "diciembre-2024:49",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Para pasar un volumen final de 200 mL en dos horas se programan 100 mL/h. Con 1 g en 200 mL, la concentración es de 5 mg/mL y se administran unos 8,3 mg/min, dentro de la velocidad prescripta.",
    "o": {
      "A": "A 200 mL/h la bolsa terminaría en una hora y la velocidad sería de unos 16,7 mg/min, superior al máximo fijado en el caso.",
      "B": "A 50 mL/h se necesitarían cuatro horas para completar el volumen.",
      "D": "A 150 mL/h la infusión duraría 80 minutos y aportaría 12,5 mg/min, por encima del máximo indicado."
    },
    "src": "FDA · Vancomycin Injection, ficha técnica, administración EV y reacciones relacionadas con la infusión",
    "src_url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/050671s032lbl.pdf",
    "stem": "Se prescribe vancomicina EV 1 g en un volumen final de 200 mL para administrar en dos horas, sin superar 10 mg/min. ¿A qué velocidad se debe programar la bomba?"
  },
  {
    "originalId": "diciembre-2024:50",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Para depositar la vacuna en el músculo deltoides se introduce la aguja perpendicular a la superficie cutánea, a 90°. Se eligen el sitio y la longitud de aguja adecuados al adulto.",
    "o": {
      "B": "Quince grados es un ángulo superficial, propio de una técnica intradérmica y no del acceso al deltoides.",
      "C": "Treinta grados dirige la aguja en forma oblicua y no es la técnica recomendada para una vacuna intramuscular.",
      "D": "Una trayectoria paralela a la piel no permite alcanzar de manera adecuada el plano muscular."
    },
    "src": "Ministerio de Salud de la Nación · Vacunación segura: vía de administración y vacunas, técnica intramuscular",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2023/07/via_de_administracion_y_vacunas.pdf",
    "stem": "En la administración de una vacuna intramuscular en el deltoides de un adulto, ¿qué ángulo forma la aguja con la piel?",
    "options": [
      "90 grados",
      "15 grados",
      "30 grados",
      "Paralelo a la piel"
    ]
  },
  {
    "originalId": "diciembre-2024:51",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La intención de dejar de fumar dentro de los próximos 30 días, sumada a pasos concretos como fijar fecha y reducir el consumo, corresponde a preparación. La persona todavía fuma.",
    "o": {
      "A": "En contemplación considera dejarlo, pero aún no asumió este compromiso próximo con un plan concreto.",
      "C": "En precontemplación no plantea abandonar el tabaco en el futuro cercano.",
      "D": "En este modelo aplicado a la cesación, la acción comienza cuando efectivamente deja de fumar, no sólo al reducir los cigarrillos."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica de tratamiento de la adicción al tabaco, versión breve 2024, etapas de cambio",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/gpc-tabaco-breve-08-2024.pdf",
    "stem": "Una persona que todavía fuma decidió abandonar el tabaco dentro de dos semanas, fijó una fecha y ya está reduciendo el número de cigarrillos. Según Prochaska y DiClemente, ¿en qué etapa se encuentra?"
  },
  {
    "originalId": "diciembre-2024:52",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La evaluación del donante y de cada órgano integra antecedentes clínicos, función, hallazgos y riesgos de transmisión. Con esa información se decide qué órganos pueden ofrecerse y el equipo receptor valora la aceptación para su paciente.",
    "o": {
      "A": "La edad puede influir en el riesgo o en la asignación, pero no establece por sí sola la viabilidad de cada órgano.",
      "C": "El grupo sanguíneo interviene en la compatibilidad; no mide la función del órgano ni excluye riesgos transmisibles.",
      "D": "Ofrecer todo sin evaluación clínica omitiría alteraciones funcionales y contraindicaciones relevantes."
    },
    "src": "INCUCAI · Resolución 375/2026, criterios de distribución y asignación de órganos de donantes fallecidos",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/norma-431594/texto",
    "stem": "Según el proceso argentino de donación, ¿cómo se determina qué órganos de un potencial donante fallecido pueden ofrecerse?",
    "options": [
      "Solo por la edad",
      "Por evaluación médica de función, viabilidad y riesgos de los órganos",
      "Solo por el grupo sanguíneo",
      "Se ofrecen todos sin evaluación clínica"
    ]
  },
  {
    "originalId": "diciembre-2024:53",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "En adultos, los CDC recomiendan evitar el sitio femoral para un catéter venoso central cuando hay alternativas apropiadas. La selección integra riesgo infeccioso, complicaciones mecánicas y necesidades individuales, sin asumir un orden de riesgo universal.",
    "o": {
      "A": "La yugular interna es una alternativa central válida. La recomendación específica de evitar un sitio de rutina entre estas opciones se refiere al femoral.",
      "B": "La vía intraósea es un acceso de emergencia y no constituye un sitio venoso central para insertar este catéter.",
      "C": "La subclavia suele preferirse para reducir infecciones en catéteres centrales no tunelizados cuando el riesgo mecánico y la preservación vascular lo permiten."
    },
    "src": "CDC · Guidelines for the Prevention of Intravascular Catheter-Related Infections, selección del sitio de inserción",
    "src_url": "https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infection/prevention-strategies.html",
    "stem": "En un adulto que necesita un catéter venoso central no tunelizado, sin urgencia ni contraindicación para otros accesos, ¿qué sitio recomiendan evitar los CDC cuando hay alternativas adecuadas?"
  },
  {
    "originalId": "diciembre-2024:54",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Una vez obtenida una señal inicial de eficacia, el ensayo de búsqueda de dosis compara varias dosis en pacientes para caracterizar respuesta y tolerabilidad y seleccionar el esquema confirmatorio. Es la finalidad convencional de la fase IIb.",
    "o": {
      "A": "La fase IV corresponde al estudio posterior a la autorización de comercialización, que aquí todavía no se obtuvo.",
      "C": "La fase III tiene finalidad confirmatoria con dosis ya seleccionadas. Aquí se decide cuál llevar a esa fase.",
      "D": "La fase IIa suele buscar la primera prueba de concepto en pacientes; el enunciado especifica que esa etapa ya se completó."
    },
    "src": "Food, Medicine and Healthcare Administration and Control Authority · Guidelines for Registration of Biotherapeutic Protein Products, desarrollo clínico en fase II",
    "src_url": "https://www.efda.gov.et/wp-content/uploads/2019/03/Guidelines-for-Registration-of-Biotherapeutic-Proteint-Products.pdf",
    "stem": "Un fármaco en investigación ya superó la fase I y mostró una señal inicial de eficacia en una prueba de concepto en pacientes. Antes del ensayo confirmatorio se comparan al azar cuatro dosis y placebo para caracterizar la relación dosis-respuesta y seleccionar la dosis según eficacia y tolerabilidad. Según la subdivisión convencional de fase II, ¿qué etapa es?"
  },
  {
    "originalId": "diciembre-2024:55",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El juez que entiende en la causa autoriza la ablación previa intervención del médico forense. El informe debe establecer que la extracción no afectará el examen autopsiano.",
    "o": {
      "A": "El consentimiento familiar no sustituye la autorización judicial exigida ante una muerte violenta.",
      "B": "El médico tratante no tiene competencia para autorizar la ablación en la causa judicial.",
      "C": "El organismo de procuración recibe la decisión judicial. La autorización corresponde al juez."
    },
    "src": "Argentina · Ley 27.447, art. 35, supuesto de muerte violenta",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/norma-312715/texto"
  },
  {
    "originalId": "diciembre-2024:56",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La N-acetilcisteína repone las reservas de glutatión, que permiten detoxificar el metabolito reactivo del paracetamol.",
    "o": {
      "A": "La naloxona revierte la depresión respiratoria por opioides.",
      "B": "El flumazenilo antagoniza los efectos de las benzodiacepinas y no protege frente al daño hepático por paracetamol.",
      "C": "La atropina trata manifestaciones muscarínicas, como la broncorrea de una intoxicación por organofosforados."
    },
    "src": "Dart y cols. · Management of Acetaminophen Poisoning in the US and Canada, consenso 2023",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/37552484/",
    "stem": "¿Cuál es el antídoto indicado ante una sobredosis de paracetamol con riesgo de hepatotoxicidad?"
  },
  {
    "originalId": "diciembre-2024:57",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El salicilato estimula el centro respiratorio. La hiperventilación baja la PaCO₂ y produce alcalosis respiratoria, a la que puede sumarse acidosis metabólica con brecha aniónica elevada.",
    "o": {
      "A": "La acidosis metabólica puede formar parte del cuadro, pero su presencia aislada no describe el efecto ventilatorio temprano.",
      "C": "Puede alterarse la disponibilidad cerebral de glucosa aun con glucemia normal. La hipoglucemia persistente no define el patrón inicial.",
      "D": "La bradicardia marcada no explica la hiperventilación característica del salicilismo."
    },
    "src": "American College of Medical Toxicology · Guidance Document: Management Priorities in Salicylate Toxicity",
    "src_url": "https://www.acmt.net/wp-content/uploads/2022/06/PRS_130313_Management-Priorities-in-Salicylate-Toxicity.pdf",
    "stem": "En un adulto con intoxicación aguda por salicilatos, ¿qué hallazgo es característico en la etapa inicial?"
  },
  {
    "originalId": "diciembre-2024:58",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El metabolito activo del sacubitrilo inhibe la neprilisina y reduce la degradación de péptidos natriuréticos. Se administra combinado con valsartán.",
    "o": {
      "A": "La digoxina inhibe la Na⁺/K⁺-ATPasa y enlentece la conducción auriculoventricular.",
      "C": "El enalapril inhibe la enzima convertidora de angiotensina.",
      "D": "La furosemida inhibe el cotransportador Na⁺/K⁺/2Cl⁻ en el asa de Henle."
    },
    "src": "FDA · Entresto, información para prescribir, sección 12.1",
    "src_url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/207620s025%2C218591s000lbl.pdf"
  },
  {
    "originalId": "diciembre-2024:59",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El bloqueo de los canales rápidos de sodio enlentece la despolarización ventricular y ensancha el QRS. Su duración orienta la evaluación de la cardiotoxicidad.",
    "o": {
      "B": "El acortamiento del PR no refleja el retraso de conducción intraventricular propio de estos fármacos.",
      "C": "Puede prolongarse el QT. Su acortamiento no es el signo característico.",
      "D": "La elevación difusa del ST orienta, entre otros diagnósticos, a pericarditis y no identifica el bloqueo de sodio."
    },
    "src": "FDA · Tofranil (imipramina), sobredosis y cambios electrocardiográficos",
    "src_url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/014399s071lbl.pdf"
  },
  {
    "originalId": "diciembre-2024:60",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El metanol se metaboliza a formiato. Su acumulación produce acidosis con brecha aniónica elevada y puede lesionar la retina y el nervio óptico.",
    "o": {
      "A": "Amanita phalloides produce gastroenteritis diferida y lesión hepática por amatoxinas.",
      "B": "El paracetamol puede causar necrosis hepática por su metabolito reactivo NAPQI.",
      "C": "El monóxido de carbono altera el transporte y el uso de oxígeno. No genera formiato."
    },
    "src": "Médecins Sans Frontières · International Methanol Poisoning Protocol, versión 2",
    "src_url": "https://methanolpoisoning.msf.org/wp-content/uploads/2023/03/MSF_International_Methanol-Poisoning_Protocol_v2_20230110_EN.pdf",
    "stem": "¿Cuál de los siguientes tóxicos produce característicamente acidosis metabólica con anión gap elevado y toxicidad ocular por acumulación de formiato?",
    "options": [
      "Amanita phalloides",
      "Paracetamol",
      "Monóxido de carbono",
      "Metanol"
    ]
  },
  {
    "originalId": "diciembre-2024:61",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El sistema nervioso en desarrollo es especialmente vulnerable. La exposición puede afectar el aprendizaje, la atención y el rendimiento cognitivo aun sin signos de intoxicación aguda.",
    "o": {
      "A": "El plomo puede afectar la presión arterial, pero una crisis hipertensiva no es la manifestación pediátrica característica.",
      "C": "La ictericia con coluria orienta a hiperbilirrubinemia conjugada y no identifica la neurotoxicidad por plomo.",
      "D": "Un exantema vesicular generalizado orienta a otras causas, entre ellas infecciones virales."
    },
    "src": "OMS · Intoxicación por plomo y salud, efectos en la infancia",
    "src_url": "https://www.who.int/es/news-room/fact-sheets/detail/lead-poisoning-and-health"
  },
  {
    "originalId": "diciembre-2024:62",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "A las 32 semanas, con bienestar maternofetal, se indica internación, antibióticos de latencia, corticoides antenatales y vigilancia. La aparición de infección, compromiso fetal u otra indicación obstétrica obliga a reevaluar la continuidad del embarazo.",
    "o": {
      "A": "El control semanal ambulatorio es insuficiente para vigilar infección, inicio del parto o deterioro fetal en este escenario.",
      "B": "La inducción inmediata expone a prematuridad sin una indicación actual de finalización.",
      "C": "La rotura de membranas por sí sola no exige una cesárea urgente."
    },
    "src": "FASGO · Actualización del consenso de rotura prematura de membranas, manejo antes de las 34 semanas",
    "src_url": "https://fasgo.org.ar/images/Actualizacion_Consenso_de_RPM.pdf",
    "stem": "Una primigesta de 32 semanas presenta salida de líquido amniótico a través del orificio cervical al examen con espéculo estéril. Está afebril, sin dinámica uterina, sangrado ni dolor uterino. El monitoreo fetal es normal y no recibió corticoides antenatales. ¿Cuál es la conducta inicial?",
    "options": [
      "Vigilancia ambulatoria con control ecográfico semanal y antibióticos orales",
      "Inducción inmediata del parto",
      "Cesárea de urgencia",
      "Internación y conducta expectante con antibióticos de latencia, corticoides antenatales y vigilancia maternofetal"
    ]
  },
  {
    "originalId": "diciembre-2024:63",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La variabilidad ausente y las desaceleraciones recurrentes persisten pese a corregir causas reversibles. Se requiere acelerar el nacimiento y, con 3 cm de dilatación, la vía vaginal no permite una extracción inmediata.",
    "o": {
      "B": "Esperar 24 horas prolongaría la exposición fetal a una posible hipoxia en curso.",
      "C": "Iniciar prostaglandinas y control ambulatorio demoraría el nacimiento ante un trazado patológico persistente.",
      "D": "El alta interrumpiría la vigilancia fetal cuando ya hay indicación de intervenir."
    },
    "src": "NICE NG229 · Fetal monitoring in labour, decisiones ante un trazado patológico",
    "src_url": "https://www.nice.org.uk/guidance/ng229/chapter/recommendations",
    "stem": "Una gestante de 39 semanas está en trabajo de parto, con 3 cm de dilatación y oligohidramnios severo. El registro muestra variabilidad ausente y desaceleraciones variables profundas recurrentes. Pese a corregir las causas reversibles, el trazado sigue siendo patológico. El nacimiento vaginal no es inminente. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "diciembre-2024:64",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Tras respuesta insuficiente a los tratamientos iniciales puede considerarse un agonista de GnRH. Se evalúa asociar terapia hormonal complementaria para reducir síntomas hipoestrogénicos y pérdida ósea.",
    "o": {
      "B": "El clomifeno se utiliza para inducir la ovulación, sin indicación para suprimir el dolor por endometriosis.",
      "C": "La oxitocina estimula la contracción uterina y no suprime la función ovárica.",
      "D": "La gonadotrofina coriónica puede utilizarse para desencadenar la ovulación en reproducción asistida."
    },
    "src": "ESHRE · Guideline: Endometriosis, tratamiento hormonal del dolor",
    "src_url": "https://www.eshre.eu/-/media/sitecore-files/Guidelines/Endometriosis/ESHRE-GUIDELINE-ENDOMETRIOSIS-2022_2.pdf",
    "stem": "Paciente con dolor por endometriosis que persiste pese a anticoncepción combinada y progestágenos. Según ESHRE, ¿qué fármaco hormonal puede considerarse de segunda línea con evaluación de terapia complementaria para reducir hipoestrogenismo?",
    "options": [
      "Agonista de GnRH",
      "Clomifeno",
      "Oxitocina",
      "Gonadotrofina coriónica"
    ]
  },
  {
    "originalId": "diciembre-2024:65",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Después del alumbramiento, la contracción del miometrio comprime los vasos del lecho placentario. La falla de este mecanismo, llamada atonía, es la causa más frecuente de hemorragia posparto primaria.",
    "o": {
      "B": "Una coagulopatía congénita puede agravar el sangrado, pero es una causa mucho menos frecuente.",
      "C": "La retención de tejido placentario puede provocar hemorragia y dificultar la contracción, pero no es la causa más frecuente.",
      "D": "La inversión uterina es una emergencia infrecuente que se reconoce por la alteración de la posición del fondo uterino."
    },
    "src": "OMS · Consolidated guidelines for the prevention, diagnosis and treatment of postpartum haemorrhage, masaje uterino y atonía",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK619233/table/ch3.tab27/"
  },
  {
    "originalId": "diciembre-2024:66",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La bacteriuria asintomática confirmada durante el embarazo requiere tratamiento dirigido para reducir el riesgo de pielonefritis. La cefalexina es activa según el antibiograma. Se controla la erradicación con un urocultivo posterior.",
    "o": {
      "A": "La norfloxacina no es de elección durante el embarazo cuando hay un betalactámico sensible y adecuado.",
      "C": "La bacteriuria ya está confirmada y el aislamiento es resistente a nitrofurantoína.",
      "D": "La ausencia de síntomas define el cuadro. En el embarazo persiste la indicación de tratar."
    },
    "src": "Consenso argentino intersociedades de infección urinaria · Bacteriuria asintomática en la embarazada",
    "src_url": "https://smiba.org.ar/downloads/cursos2024/infectologia_03.pdf",
    "stem": "Embarazada de 16 semanas, sin síntomas urinarios ni alergias. Dos urocultivos de chorro medio muestran más de 100.000 UFC/ml de la misma E. coli, sensible a cefalexina y resistente a nitrofurantoína. ¿Cuál es la conducta?",
    "options": [
      "Norfloxacina durante 3 días",
      "Cefalexina 500 mg por vía oral cada 6 horas durante 7 días y urocultivo de control una semana después de finalizar",
      "Esperar un tercer cultivo y, si resulta positivo, indicar nitrofurantoína",
      "Control clínico sin antibióticos"
    ]
  },
  {
    "originalId": "diciembre-2024:67",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La presentación de pies aumenta el riesgo de prolapso de cordón y desaconseja planificar un parto vaginal. Ante la rotura de membranas a término, corresponde evaluar de inmediato a la madre y al feto y proceder con la cesárea acordada.",
    "o": {
      "A": "Esperar 24 horas para inducir no resuelve la presentación de pies ni respeta la vía de nacimiento acordada.",
      "B": "Aguardar 48 horas agrega exposición a infección tras la rotura de membranas y no facilita una vía vaginal segura.",
      "D": "Diferir 72 horas para inducir prolonga el período de membranas rotas sin beneficio en este escenario."
    },
    "src": "RCOG · Breech baby at the end of pregnancy, selección de la vía del parto en presentación de pies",
    "src_url": "https://www.rcog.org.uk/for-the-public/browse-our-patient-information/breech-baby-at-the-end-of-pregnancy",
    "stem": "Gestante de 37 semanas con rotura de membranas confirmada desde hace 2 horas. La ecografía confirma presentación pelviana de pies. La frecuencia cardíaca fetal es normal, no hay prolapso de cordón y el parto no es inminente. La paciente había optado por cesárea luego del asesoramiento y ratifica su decisión. ¿Cuál es la conducta?"
  },
  {
    "originalId": "diciembre-2024:68",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Tras la rotura del preservativo hace 12 horas puede tomar levonorgestrel 1,5 mg en una sola dosis cuanto antes. La migraña y el tabaquismo no contraindican esta anticoncepción de emergencia sin estrógenos.",
    "o": {
      "B": "La migraña y el tabaquismo no justifican denegar el levonorgestrel de emergencia.",
      "C": "Una única toma de 0,75 mg aporta sólo la mitad de la dosis total indicada.",
      "D": "El laboratorio de rutina no es requisito y su espera demoraría la toma."
    },
    "src": "AMAdA · Consenso de anticoncepción de emergencia 2026, levonorgestrel",
    "src_url": "https://amada.org.ar/images/AMAdA_Consenso_de_anticoncepcion_de_emergencia_2026.pdf"
  },
  {
    "originalId": "diciembre-2024:69",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La coluria y las deposiciones pálidas son signos de alarma de colestasis. Hay que medir de inmediato bilirrubina total y directa, aun con buen aumento de peso, y avanzar con evaluación urgente si la directa está elevada.",
    "o": {
      "A": "El Coombs investiga hemólisis inmunitaria y no permite identificar colestasis.",
      "B": "Se puede continuar la lactancia, pero atribuir la ictericia a la leche materna sin fraccionar la bilirrubina demoraría el diagnóstico.",
      "C": "La ecografía forma parte de la evaluación etiológica de la colestasis y no reemplaza la determinación inicial de bilirrubina directa."
    },
    "src": "NASPGHAN/ESPGHAN · Guideline for the Evaluation of Cholestatic Jaundice in Infants",
    "src_url": "https://naspghan.org/files/documents/pdfs/training/curriculum-resources/biliary-disease/naspghan-guidelines/Biliary%20NASPGHAN%20Guidelines%201%20PMID%2027429428.pdf",
    "stem": "Un recién nacido de término de 15 días, alimentado al pecho y con buen aumento de peso, presenta ictericia persistente. La familia refiere deposiciones muy pálidas y orina oscura que tiñe el pañal. ¿Qué estudio priorizás?"
  },
  {
    "originalId": "diciembre-2024:70",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Lo primero es valorar conciencia, perfusión, pulsos, relleno capilar y signos de deshidratación o shock. Esa evaluación determina la urgencia y la vía de reposición de líquidos.",
    "o": {
      "A": "El coprocultivo se reserva para indicaciones específicas y no evalúa el compromiso circulatorio inmediato.",
      "B": "El ionograma y la función renal pueden ser necesarios según la gravedad y la necesidad de fluidos intravenosos. No reemplazan la evaluación inicial.",
      "C": "La ecografía puede orientar ante signos de abdomen quirúrgico. No permite establecer la prioridad de rehidratación."
    },
    "src": "NICE CG84 · Diarrhoea and vomiting caused by gastroenteritis in under 5s, evaluación de la deshidratación",
    "src_url": "https://www.nice.org.uk/guidance/cg84/resources/diarrhoea-and-vomiting-caused-by-gastroenteritis-in-under-5s-diagnosis-and-management-pdf-975688889029"
  },
  {
    "originalId": "diciembre-2024:71",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La distribución oral, palmar y plantar con fiebre es típica de enfermedad mano-pie-boca. En una niña en buen estado se indican líquidos y analgesia, con reconsulta si no puede beber, disminuye la diuresis o empeora el estado general.",
    "o": {
      "A": "Las serologías no orientan la conducta en una presentación clínica típica y leve.",
      "B": "El hisopado faríngeo no es necesario de rutina ante este patrón de lesiones.",
      "C": "Los antibióticos no actúan contra enterovirus y no hay signos de sobreinfección bacteriana."
    },
    "src": "CDC · About Hand, Foot, and Mouth Disease, síntomas y tratamiento",
    "src_url": "https://www.cdc.gov/hand-foot-mouth/about/",
    "stem": "Una niña de 18 meses presenta dos días de fiebre, pequeñas úlceras orales y vesículas en palmas y plantas. Está en buen estado general, toma líquidos y conserva la diuresis. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "diciembre-2024:72",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Un contacto estrecho pediátrico requiere evaluación clínica, radiografía de tórax y prueba de infección tuberculosa. Una prueba inicial negativa durante el período de ventana puede requerir repetición. Para decidir el tratamiento preventivo primero hay que descartar enfermedad activa.",
    "o": {
      "B": "Iniciar isoniacida sola antes de descartar tuberculosis activa puede dejar insuficientemente tratada una enfermedad no reconocida.",
      "C": "La ausencia de síntomas no permite descartar infección o enfermedad en un contacto infantil.",
      "D": "El cultivo de esputo como único estudio no evalúa infección latente. Los estudios bacteriológicos se orientan por los hallazgos clínicos y radiológicos."
    },
    "src": "Ministerio de Salud de la Nación · Pautas técnicas de tuberculosis en la Argentina, estudio de contactos",
    "src_url": "https://panel.aam.org.ar/img_up/24042026.0.pdf",
    "stem": "Benicio tiene 9 años, es inmunocompetente y convive con un tío con tuberculosis pulmonar bacilífera de diagnóstico reciente. Está asintomático, con examen físico normal. ¿Qué evaluación inicial indicás?",
    "options": [
      "Radiografía de tórax y prueba de infección tuberculosa (PPD o IGRA)",
      "Iniciar isoniacida sin otros estudios",
      "Esperar hasta que presente síntomas",
      "Solicitar únicamente cultivo de esputo"
    ]
  },
  {
    "originalId": "diciembre-2024:73",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Los episodios recurrentes de sibilancias y disnea con mejoría previa tras salbutamol orientan a asma. El tiraje y la taquipnea actuales obligan a valorar de inmediato la gravedad y la oxigenación.",
    "o": {
      "B": "La fibrosis quística puede causar obstrucción, pero son más sugerentes la tos crónica, las infecciones recurrentes y otros signos multisistémicos.",
      "C": "La tuberculosis suele tener un curso más persistente. Explica peor los episodios reversibles con broncodilatador.",
      "D": "La bronquiolitis afecta principalmente a lactantes. A los 8 años, las sibilancias recurrentes favorecen asma."
    },
    "src": "GINA · Global Strategy for Asthma Management and Prevention 2026, diagnóstico y exacerbaciones en niños de 6 a 11 años",
    "src_url": "https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf"
  },
  {
    "originalId": "diciembre-2024:74",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La edad, la crisis generalizada breve y única y la recuperación completa corresponden a una convulsión febril simple. Se observa la evolución y se busca el foco de la fiebre. El antitérmico alivia el malestar, sin prevenir nuevas convulsiones.",
    "o": {
      "A": "No hay signos meníngeos, deterioro de conciencia persistente ni otros datos que hagan sospechar infección del sistema nervioso central.",
      "B": "El electroencefalograma de rutina no modifica el manejo de una primera convulsión febril simple.",
      "D": "Sin traumatismo, focalidad ni alteración persistente del sensorio, la tomografía no está indicada."
    },
    "src": "AEPap · Algoritmo de crisis convulsiva, convulsión febril simple",
    "src_url": "https://algoritmos.aepap.org/adjuntos/81_Crisis_convulsiva.pdf",
    "stem": "Una niña sana de 2 años, con vacunas al día, presenta fiebre de 39 °C y su primera convulsión generalizada, de 3 minutos, sin repetición en 24 horas. Recuperó su estado habitual y no tiene signos meníngeos ni déficit focal. ¿Cuál es la conducta inicial?",
    "options": [
      "Realizar punción lumbar de rutina",
      "Solicitar electroencefalograma urgente",
      "Observar la evolución clínica, buscar el foco de la fiebre y ofrecer antitérmico si hay malestar",
      "Solicitar tomografía cerebral urgente"
    ]
  },
  {
    "originalId": "diciembre-2024:75",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La combinación de cansancio y sudoración durante las tomas, tiraje, soplo y falta de recuperación del peso de nacimiento hace sospechar insuficiencia cardíaca. Necesita evaluación hospitalaria urgente, aun con saturación normal.",
    "o": {
      "B": "Una ingesta insuficiente puede explicar el peso, pero no explica por sí sola el soplo con tiraje y diaforesis durante las tomas.",
      "C": "Sin pródromo respiratorio ni sibilancias, la bronquiolitis explica peor el cuadro. Demorar la evaluación por 24 horas es riesgoso.",
      "D": "Observar la técnica de lactancia es útil, pero el asesoramiento aislado demoraría la evaluación cardiorrespiratoria."
    },
    "src": "MCAI · Pocketbook of hospital care for neonates and infants, sección 26, insuficiencia cardíaca del lactante",
    "src_url": "https://www.mcai.org.uk/_files/ugd/dd2ba4_acad01f97ecc4c24a33b3c535db9c427.pdf"
  },
  {
    "originalId": "diciembre-2024:76",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La edad, el comienzo agudo después de una virosis y la rápida mejoría del dolor y del apoyo favorecen una sinovitis transitoria. Si reaparece la imposibilidad de apoyar, tiene fiebre o empeora, requiere reevaluación urgente.",
    "o": {
      "A": "Guillain-Barré suele causar debilidad progresiva e hiporreflexia, en vez de dolor localizado con limitación de una sola cadera.",
      "B": "Perthes suele producir renguera de evolución más prolongada. Hay que reconsiderarlo si los síntomas persisten.",
      "D": "La artritis séptica suele producir dolor intenso y gran limitación. Estar afebril por sí solo no la descarta, pero el apoyo recuperado y la evolución favorable la hacen menos probable."
    },
    "src": "Royal Children’s Hospital Melbourne · The limping or non-weight bearing child, diagnóstico diferencial y signos de alarma",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Child_with_limp/",
    "stem": "Un nene de 5 años renguea desde ayer, una semana después de una infección respiratoria. Está afebril y en buen estado, con fuerza y reflejos conservados y dolor leve a la rotación de la cadera. Tras analgesia camina sin dificultad y al control del día siguiente mejora. ¿Qué diagnóstico es más probable?",
    "options": [
      "Síndrome de Guillain Barré",
      "Enfermedad de Perthes",
      "Sinovitis transitoria de cadera",
      "Artritis séptica de cadera"
    ]
  },
  {
    "originalId": "diciembre-2024:77",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Se puntúan de 0 a 2 la frecuencia cardíaca, el esfuerzo respiratorio, el tono muscular, la respuesta refleja al estímulo y el color. El esfuerzo respiratorio se valora por la calidad de la respiración o del llanto.",
    "o": {
      "A": "La saturación, la presión arterial y el aspecto del cordón no forman parte del puntaje.",
      "C": "La temperatura y la presión arterial son signos clínicos útiles, pero no son componentes del Apgar.",
      "D": "La edad gestacional y el diámetro pupilar no se puntúan en esta prueba."
    },
    "src": "NYC REMAC · Unified Prehospital Protocols, apéndice K, Apgar Scoring System",
    "src_url": "https://nycremsco.org/wp-content/uploads/2024/07/2024-REMAC-Unified-Prehospital-Protocols-2024-01-004.pdf",
    "stem": "¿Qué cinco parámetros se valoran al calcular el puntaje de Apgar del recién nacido?",
    "options": [
      "Saturación de oxígeno, pulso, presión arterial, reflejos primitivos y coloración del cordón umbilical.",
      "Frecuencia cardíaca, esfuerzo respiratorio, tono muscular, respuesta refleja y coloración de la piel",
      "Temperatura, tono muscular, coloración de la piel, presión arterial y coloración del cordón umbilical.",
      "Edad gestacional, frecuencia respiratoria, tono muscular, coloración de extremidades y tamaño de las pupilas."
    ]
  },
  {
    "originalId": "diciembre-2024:78",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Con la estrategia ALAD, una primera glucemia en ayunas de 105 mg/dl requiere una segunda determinación, preferentemente dentro de la semana. Dos valores en ayunas de 100 a 125 mg/dl confirman diabetes gestacional.",
    "o": {
      "A": "Un único resultado de 105 mg/dl no confirma el diagnóstico con la estrategia indicada en el caso.",
      "B": "La confirmación inicial se hace con otra glucemia en ayunas, sin carga oral inmediata.",
      "C": "Esperar hasta las 24–28 semanas dejaría sin evaluar durante meses el hallazgo del primer trimestre."
    },
    "src": "FASGO · Consenso de diabetes gestacional 2024, estrategia ALAD",
    "src_url": "https://fasgo.org.ar/images/Consenso_Diabetes_Gestacional_2024.pdf",
    "stem": "Gestante de 10 semanas con primera glucemia plasmática en ayunas de 105 mg/dL. El servicio emplea la estrategia ALAD descrita por FASGO. ¿Qué corresponde hacer primero?"
  },
  {
    "originalId": "diciembre-2024:79",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En un niño inmunocompetente con dos meses de síntomas, sin brote ni episodio febril reciente, un test de rotavirus aporta poco al estudio inicial. El descenso de peso orienta a buscar una causa persistente y valorar el estado nutricional.",
    "o": {
      "A": "La giardiasis puede causar diarrea persistente, distensión y pérdida de peso. Corresponde investigar parásitos según la exposición.",
      "C": "La diarrea crónica con deterioro ponderal amerita pesquisa de celiaquía mientras el niño consume gluten. La IgA total permite interpretar la antitransglutaminasa IgA.",
      "D": "El hemograma y la albúmina pueden detectar anemia o compromiso nutricional y orientar el estudio de malabsorción."
    },
    "src": "SEGHNP/AEP · Protocolos de gastroenterología pediátrica, orientación diagnóstica de la diarrea crónica",
    "src_url": "https://www.aeped.es/sites/default/files/documentos/protocolos_seghnp-aep_2023.pdf",
    "stem": "Un niño inmunocompetente de 3 años presenta diarrea de dos meses de evolución, distensión abdominal y descenso de peso. Consume gluten, toma agua de pozo y no hay fiebre reciente ni brote de gastroenteritis. ¿Qué estudio tiene menor prioridad en la evaluación inicial?",
    "options": [
      "Estudio de materia fecal para parásitos, incluida Giardia",
      "Antígeno de rotavirus en materia fecal",
      "Antitransglutaminasa IgA e IgA total",
      "Hemograma y albúmina plasmática"
    ]
  },
  {
    "originalId": "diciembre-2024:80",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "A los 3 años, usar sólo unas pocas palabras y depender de gestos para comunicarse justifica evaluar audición, lenguaje y desarrollo. Señalar lo que quiere no descarta hipoacusia ni un trastorno del lenguaje.",
    "o": {
      "A": "La evaluación puede realizarse mientras asiste al jardín. Posponer el ingreso no trata la dificultad.",
      "B": "Esperar al próximo control anual demora una evaluación indicada en la consulta actual.",
      "C": "El nacimiento de una hermana no basta para atribuirle el retraso ni para diferir la evaluación seis meses."
    },
    "src": "American Family Physician · Speech and Language Delay in Children, recomendaciones de derivación",
    "src_url": "https://www.aafp.org/afp/2023/0800/speech-language-delay-children"
  },
  {
    "originalId": "diciembre-2024:81",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Con edema e hipoalbuminemia, un cociente proteína/creatinina urinaria de al menos 2 g/g documenta proteinuria de rango nefrótico en pediatría. La cuantificación permite establecer si cumple ese criterio.",
    "o": {
      "B": "Una radiografía puede mostrar derrames, pero no cuantifica la pérdida urinaria de proteínas.",
      "C": "Hay que medir la presión arterial para valorar gravedad y otras formas de enfermedad glomerular. Por sí sola no demuestra proteinuria nefrótica.",
      "D": "Los antecedentes familiares orientan la etiología, pero no establecen si la paciente presenta proteinuria de rango nefrótico."
    },
    "src": "KDIGO 2025 · Nephrotic Syndrome in Children, figura 1, definiciones clínicas",
    "src_url": "https://kdigo.org/wp-content/uploads/2025/04/KDIGO-2025-Guideline-for-Nephrotic-Syndrome-in-Children.pdf",
    "stem": "Una chica de 12 años consulta por edema generalizado y oliguria. La albúmina plasmática es de 2 g/dl. ¿Cuál de los siguientes datos permite establecer si cumple el criterio urinario de síndrome nefrótico?",
    "options": [
      "Cociente proteína/creatinina en una muestra de orina",
      "Radiografía de tórax",
      "Valores de presión arterial",
      "Antecedentes familiares de enfermedad renal"
    ]
  },
  {
    "originalId": "diciembre-2024:82",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Tiene pancitopenia y unos 160 neutrófilos/µl. La fiebre con mal estado general y neutropenia grave requiere atención hospitalaria inmediata, evaluación de sepsis, hemocultivo sin demorar el antibiótico empírico y estudio hematológico.",
    "o": {
      "A": "La hemólisis puede investigarse según el frotis y los reticulocitos, pero no explica por sí sola el descenso de las tres series ni resuelve el riesgo infeccioso inmediato.",
      "B": "Una mala absorción de hierro no explica adecuadamente la neutropenia profunda y la trombocitopenia.",
      "D": "Aumentar los suplementos demoraría la atención de una urgencia infecciosa y hematológica."
    },
    "src": "Canadian Paediatric Society · Management of febrile neutropenia in immunocompetent children and youth, pacientes con factores de riesgo",
    "src_url": "https://cps.ca/en/documents/position/management-of-febrile-neutropenia-in-immunocompetent-children-and-youth",
    "stem": "Helena, de 3 años, recibe hierro y ácido fólico desde hace dos meses. Hoy tiene 38,8 °C y mal estado general. El hemograma informa Hb 7,9 g/dl, VCM 89 fl, leucocitos 3.200/µl con 5 % de neutrófilos y plaquetas 50.000/µl. ¿Qué conducta priorizás?"
  },
  {
    "originalId": "diciembre-2024:83",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Las tallas previas con sus fechas permiten calcular cuántos centímetros creció por año y ver si descendió de carril en la curva. Una talla aislada indica posición para la edad, pero no velocidad.",
    "o": {
      "B": "La talla de los hermanos aporta contexto familiar sin medir la evolución del propio niño.",
      "C": "El perímetro cefálico mide otra dimensión del crecimiento y no permite calcular la velocidad de crecimiento lineal.",
      "D": "Los pesos anteriores sirven para valorar el estado nutricional, pero no indican cuántos centímetros creció."
    },
    "src": "Pediatric Endocrine Society · Child with Suspected Short Stature, velocidad de crecimiento y registros previos",
    "src_url": "https://pedsendo.org/clinical-resource/child-with-suspected-short-stature/",
    "stem": "Santino tiene 5 años. Su talla está por debajo del percentilo 3 para edad y sexo y su IMC es adecuado. ¿Qué dato necesitás para valorar su velocidad de crecimiento lineal?"
  },
  {
    "originalId": "diciembre-2024:84",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "A los 2 años, la Hb de 8,5 g/dl y el VCM de 65 fl indican anemia microcítica. Por frecuencia y por la conservación de las otras series, la ferropenia es la primera hipótesis. La ferritina, interpretada en el contexto inflamatorio, ayuda a confirmarla.",
    "o": {
      "A": "Tanto la hemoglobina como el VCM son bajos para la edad.",
      "B": "En la hemólisis suelen encontrarse reticulocitosis y otros signos de destrucción eritrocitaria. La microcitosis aislada orienta primero a ferropenia.",
      "C": "La aplasia medular suele comprometer también leucocitos y plaquetas, que aquí están conservados."
    },
    "src": "Sociedad Argentina de Pediatría · Deficiencia de hierro y anemia ferropénica, diagnóstico y diagnóstico diferencial",
    "src_url": "https://www.sap.org.ar/uploads/consensos/consensos_deficiencia-de-hierro-y-anemia-ferropenica-guia-para-su-prevencion-diagnostico-y-tratamiento--71.pdf"
  },
  {
    "originalId": "diciembre-2024:85",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Para varones adultos, el intervalo de referencia de FEVI por ecocardiografía bidimensional con el método biplano es 52–72 % según ASE/EACVI. Se debe interpretar con el método y los valores de referencia del laboratorio.",
    "o": {
      "A": "Un intervalo de 75–90 % queda por encima de la referencia masculina para este método.",
      "C": "Una FEVI de 35–45 % indica disfunción sistólica, aunque el grado depende del valor exacto.",
      "D": "Una FEVI de 25–34 % es claramente reducida."
    },
    "src": "ASE/EACVI · Recommendations for Cardiac Chamber Quantification in Adults, tablas 2 y 4",
    "src_url": "https://www.asecho.org/wp-content/uploads/2015/01/ChamberQuantification2015.pdf",
    "stem": "Un varón de 35 años se realiza un ecocardiograma. Según las tablas ASE/EACVI de cuantificación de cámaras, ¿qué intervalo de FEVI corresponde a la referencia masculina por el método biplano bidimensional?",
    "options": [
      "75–90 %",
      "52–72 %",
      "35–45 %",
      "25–34 %"
    ]
  },
  {
    "originalId": "diciembre-2024:86",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El anti-Sm es altamente específico de LES, aunque poco sensible. Su presencia respalda el diagnóstico si la clínica es compatible y su ausencia no lo excluye.",
    "o": {
      "A": "Los anticuerpos antifosfolípidos también pueden aparecer en el síndrome antifosfolípido primario.",
      "B": "Los ANA son muy sensibles, pero también se detectan en otras enfermedades y en personas sanas.",
      "C": "El factor reumatoide puede aparecer en artritis reumatoidea, infecciones y otras condiciones. Tiene escasa especificidad para LES."
    },
    "src": "Manual MSD profesional · Lupus eritematoso sistémico, autoanticuerpos",
    "src_url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/systemic-rheumatic-diseases/systemic-lupus-erythematosus-sle?ruleredirectid=742autoredirectid%3D25469&sccamp=sccamp",
    "stem": "Ante una sospecha clínica de lupus eritematoso sistémico, ¿cuál de estos marcadores tiene mayor especificidad para la enfermedad?",
    "options": [
      "Anticuerpos antifosfolípidos",
      "Anticuerpos antinucleares",
      "Factor reumatoide",
      "Anticuerpos anti-Smith"
    ]
  },
  {
    "originalId": "diciembre-2024:87",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La elevación de PaCO₂ con pH menor de 7,35 indica acidosis respiratoria y compromiso ventilatorio agudo. En una exacerbación de EPOC exige valorar de inmediato soporte ventilatorio.",
    "o": {
      "A": "Un pH alcalino con hipocapnia indica alcalosis respiratoria y no demuestra retención aguda de CO₂.",
      "B": "Una PaCO₂ normal con pH normal no demuestra insuficiencia ventilatoria hipercápnica.",
      "C": "La caída del bicarbonato con hipocapnia compensadora indica un trastorno metabólico primario y obliga a buscar su causa."
    },
    "src": "GOLD · Global Strategy for COPD 2026, clasificación de la gravedad de las exacerbaciones",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/01/GOLD-REPORT-2026-v1.3-8Dec2025_WMV2.pdf",
    "stem": "En un paciente con exacerbación de EPOC, ¿qué gasometría demuestra insuficiencia ventilatoria hipercápnica con acidemia?",
    "options": [
      "pH 7,49 y PaCO₂ 30 mmHg",
      "pH 7,40 y PaCO₂ 40 mmHg",
      "pH 7,30, HCO₃⁻ 14 mmol/l y PaCO₂ 29 mmHg",
      "pH 7,28 y PaCO₂ 66 mmHg"
    ]
  },
  {
    "originalId": "diciembre-2024:88",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El hipotálamo integra señales térmicas y coordina las respuestas de producción y pérdida de calor. Durante la fiebre aumenta el punto de ajuste hipotalámico, en parte por acción de la prostaglandina E₂.",
    "o": {
      "A": "La corteza interviene en la percepción consciente de frío o calor, pero no fija el punto de ajuste térmico.",
      "B": "El tálamo transmite información sensorial y no es el principal centro termorregulador.",
      "C": "La amígdala participa en respuestas emocionales y autonómicas, sin ser el centro que regula la temperatura."
    },
    "src": "Manual MSD profesional · Fiebre, fisiopatología",
    "src_url": "https://www.msdmanuals.com/professional/infectious-diseases/biology-of-infectious-disease/fever"
  },
  {
    "originalId": "diciembre-2024:89",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La reposición inicial con cristaloides restaura la perfusión. Con potasio de 4,6 mmol/l puede iniciarse insulina regular intravenosa para frenar la cetogénesis, con control y reposición de potasio según la evolución.",
    "o": {
      "A": "Una modificación de la dieta no corrige la hipovolemia ni detiene la cetogénesis aguda.",
      "C": "Con glucemia de 470 mg/dl, la glucosa sola no es la medida inicial. Se agrega dextrosa al descender la glucemia para poder continuar la insulina hasta resolver la cetoacidosis.",
      "D": "La insulina basal sola no repone volumen ni permite titular el tratamiento de esta cetoacidosis grave."
    },
    "src": "Cleveland Clinic Journal of Medicine · Hyperglycemic crises in adults: A look at the 2024 consensus report, reposición de volumen, insulina y potasio",
    "src_url": "https://www.ccjm.org/content/ccjom/92/3/152.full.pdf",
    "stem": "Una adulta con diabetes tipo 1 presenta cetoacidosis, deshidratación marcada, pH 7,08, glucemia de 470 mg/dl y potasio de 4,6 mmol/l. No tiene insuficiencia cardíaca ni renal. ¿Qué esquema inicial corresponde?",
    "options": [
      "Dieta baja en hidratos de carbono",
      "Iniciar cristaloides isotónicos e insulina regular intravenosa con vigilancia del potasio",
      "Administrar sólo glucosa intravenosa",
      "Indicar únicamente insulina basal de acción prolongada"
    ]
  },
  {
    "originalId": "diciembre-2024:90",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "Entre estas bacterias, el neumococo es la causa clásica más frecuente de neumonía adquirida en la comunidad en adultos. Los hallazgos focales apoyan neumonía, pero el color del esputo no identifica el microorganismo.",
    "o": {
      "A": "Mycoplasma puede producir neumonía comunitaria y brotes, pero no desplaza al neumococo como respuesta epidemiológica en este caso.",
      "B": "Haemophilus influenzae es relevante, sobre todo en personas con enfermedad pulmonar crónica, pero no es el más frecuente de la lista.",
      "C": "Staphylococcus aureus cobra especial importancia en neumonía grave posterior a influenza. No se describen esas circunstancias."
    },
    "src": "Ministerio de Salud de la Nación · Infecciones prevalentes, neumonía adquirida en la comunidad en adultos, etiología",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/infecciones-prevalentes_uni-3.pdf"
  },
  {
    "originalId": "diciembre-2024:91",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "Si se elige dabigatrán para una TVP proximal, primero se anticoagula con heparina de bajo peso molecular a dosis terapéuticas durante al menos cinco días. Apixabán y rivaroxabán tienen esquemas iniciales distintos.",
    "o": {
      "B": "Iniciar dabigatrán directamente omite la fase parenteral requerida para este fármaco.",
      "C": "Un diurético puede modificar el balance de agua, pero no trata la trombosis venosa.",
      "D": "La antiagregación no proporciona la anticoagulación terapéutica necesaria para una TVP proximal aguda."
    },
    "src": "NICE NG158 · Venous thromboembolic diseases, recomendación 1.3.8",
    "src_url": "https://www.nice.org.uk/guidance/ng158/resources/venous-thromboembolic-diseases-diagnosis-management-and-thrombophilia-testing-pdf-66141847001797",
    "stem": "Una mujer de 65 años tiene TVP proximal confirmada, función renal normal y bajo riesgo de sangrado. Apixabán y rivaroxabán no son opciones adecuadas y se acuerda usar dabigatrán. ¿Cómo debe iniciarse la anticoagulación?",
    "options": [
      "Heparina de bajo peso molecular a dosis terapéuticas durante al menos cinco días antes de pasar a dabigatrán",
      "Dabigatrán desde la primera dosis sin anticoagulación parenteral previa",
      "Diurético de asa",
      "Aspirina como único tratamiento"
    ]
  },
  {
    "originalId": "diciembre-2024:92",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "La combinación de macroovalocitos, neutrófilos hipersegmentados y baja respuesta reticulocitaria orienta a eritropoyesis ineficaz por alteración de la síntesis de ADN. Corresponde investigar déficit de vitamina B12 y folato.",
    "o": {
      "B": "En una hemólisis con médula competente se espera aumento de reticulocitos. La hipersegmentación no es el hallazgo característico.",
      "C": "La aplasia puede causar reticulocitopenia, pero suele afectar varias series y no explica bien el patrón megaloblástico del frotis.",
      "D": "En la ferropenia predomina la microcitosis y no son típicos los macroovalocitos."
    },
    "src": "Manual MSD profesional · Anemias macrocíticas megaloblásticas, diagnóstico",
    "src_url": "https://www.msdmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/megaloblastic-macrocytic-anemias?ruleredirectid=746autoredirectid%3D37881",
    "stem": "Un hombre de 47 años tiene anemia macrocítica con índice de reticulocitos bajo. El frotis muestra macroovalocitos y neutrófilos hipersegmentados. ¿Qué tipo de anemia sugiere este patrón?",
    "options": [
      "Anemia megaloblástica",
      "Anemia hemolítica",
      "Anemia aplásica",
      "Anemia ferropénica"
    ]
  },
  {
    "originalId": "diciembre-2024:93",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En una sedación iatrogénica aislada y de bajo riesgo, el flumazenilo puede revertir el efecto de la benzodiacepina. El sostén ventilatorio sigue siendo prioritario. En sobredosis mixtas o dependencia puede precipitar convulsiones.",
    "o": {
      "A": "La N-acetilcisteína se usa para prevenir o tratar la lesión hepática por paracetamol.",
      "C": "La naloxona revierte opioides y no antagoniza el midazolam administrado como único sedante.",
      "D": "La atropina bloquea receptores muscarínicos y no revierte la sedación por benzodiacepinas."
    },
    "src": "American Heart Association · Focused Update on Management of Poisoning, benzodiazepines",
    "src_url": "https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2023-Toxicology-Updates/Hghlghts_2023FUTox_230915.pdf?sc_lang%253Den=",
    "stem": "Tras una sedación monitorizada sólo con midazolam, un adulto presenta depresión respiratoria y recibe asistencia ventilatoria. No usa benzodiacepinas crónicas, no tiene epilepsia ni recibió sustancias proconvulsivantes. ¿Qué antagonista específico puede considerarse?"
  },
  {
    "originalId": "diciembre-2024:94",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La acumulación de ácido fórmico y formiato produce acidosis metabólica con brecha aniónica elevada. También puede aparecer toxicidad visual por lesión retiniana y del nervio óptico.",
    "o": {
      "A": "La neutropenia no es un efecto característico de los metabolitos del metanol.",
      "B": "El metabolismo es hepático, pero el daño hepatocelular no es el hallazgo tóxico distintivo.",
      "D": "Puede haber deterioro circulatorio en cuadros graves, pero una miocardiopatía primaria no caracteriza la intoxicación."
    },
    "src": "MSF y Hospital Universitario de Oslo · Methanol Poisoning Protocol, fisiopatología y pronóstico",
    "src_url": "https://methanolpoisoning.msf.org/wp-content/uploads/2023/03/MSF_International_Methanol-Poisoning_Protocol_v2_20230110_EN.pdf"
  },
  {
    "originalId": "diciembre-2024:95",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La asplenia anatómica aumenta el riesgo de enfermedad neumocócica invasiva. En un adulto de este grupo sin vacunación antineumocócica previa, el esquema argentino con VCN20 consiste en una dosis. La protección contra meningococo y Hib se evalúa por separado.",
    "o": {
      "A": "La VPN23 aislada no es el esquema nacional indicado para iniciar la vacunación en este caso.",
      "B": "No corresponde diferir la protección hasta los 65 años cuando ya existe asplenia.",
      "D": "La VCN20 no se indica anualmente. La indicación anual corresponde, entre otras vacunas, a la antigripal."
    },
    "src": "Ministerio de Salud de la Nación · Lineamientos técnicos de vacunación con VCN20 en mayores de 5 años, población objetivo y esquemas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2018/02/lineamiento_tecnico_vcn20_2024.pdf",
    "stem": "Un adulto de 42 años con esplenectomía previa nunca recibió vacunas antineumocócicas. Al actualizar su protección frente a bacterias encapsuladas, ¿qué esquema específico contra el neumococo corresponde según los lineamientos argentinos con VCN20?",
    "options": [
      "Una dosis de VPN23 como único esquema",
      "Esperar hasta los 65 años para comenzar",
      "Una dosis de vacuna conjugada de 20 serotipos (VCN20)",
      "Una dosis anual de VCN20"
    ]
  },
  {
    "originalId": "diciembre-2024:96",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La dificultad para hablar, la taquipnea y la hipoxemia indican una exacerbación grave. Se trata de inmediato con oxígeno titulado, salbutamol inhalado repetido, ipratropio y corticoide sistémico temprano, con reevaluación estrecha.",
    "o": {
      "A": "El magnesio intravenoso puede considerarse si la respuesta al manejo inicial es insuficiente. Un broncodilatador de acción prolongada aislado no es el rescate indicado.",
      "C": "El oxígeno corrige la hipoxemia y el corticoide trata la inflamación, pero ambos dejan sin tratar de inmediato el broncoespasmo si se omite el broncodilatador.",
      "D": "La intubación se considera si hay deterioro, agotamiento o falla del tratamiento. En una paciente alerta y ventilando se inicia el rescate mientras se prepara la escalada si hiciera falta."
    },
    "src": "GINA 2026 · Manejo de exacerbaciones de asma en servicios de urgencias",
    "src_url": "https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf",
    "stem": "Una adulta con asma presenta disnea intensa, habla entrecortada, FR 32/min, saturación de 88 % respirando aire y sibilancias difusas. Está alerta y mantiene el esfuerzo respiratorio. ¿Qué tratamiento inicial corresponde en la guardia?",
    "options": [
      "Magnesio intravenoso y un broncodilatador de acción prolongada como único rescate",
      "Oxígeno titulado, salbutamol inhalado repetido, ipratropio y corticoide sistémico temprano",
      "Oxígeno y corticoide intravenoso sin broncodilatadores",
      "Intubación inmediata como primera medida en todos los casos"
    ]
  },
  {
    "originalId": "diciembre-2024:97",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "El déficit de aldosterona favorece pérdida de sodio, hipotensión e hiperpotasemia. La ACTH elevada por falta de cortisol explica la hiperpigmentación mucosa y de los pliegues, característica de insuficiencia suprarrenal primaria.",
    "o": {
      "A": "El exceso de cortisol suele asociarse con hipertensión y otros signos de hipercortisolismo.",
      "B": "El exceso de aldosterona favorece hipertensión e hipopotasemia, el patrón inverso al del caso.",
      "D": "El hipotiroidismo puede provocar cansancio e hiponatremia, pero no explica bien la combinación de hiperpotasemia y pigmentación gingival."
    },
    "src": "Endocrine Society · Primary Adrenal Insufficiency, recomendación 1.1",
    "src_url": "https://www.endocrine.org/clinical-practice-guidelines/primary-adrenal-insufficiency",
    "stem": "Una mujer de 30 años refiere semanas de astenia y calambres. Tiene TA 90/60 mmHg, hiperpigmentación en pliegues palmares y encías, hiponatremia e hiperpotasemia. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "diciembre-2024:98",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "El dolor de esfuerzo que cede con reposo sugiere claudicación. El pie frío y pálido, la úlcera distal y los pulsos disminuidos respaldan un déficit de perfusión arterial que requiere evaluación vascular.",
    "o": {
      "B": "La neuropatía puede coexistir y favorecer úlceras, pero por sí sola no explica los pulsos disminuidos y la claudicación reproducible.",
      "C": "Una trombosis venosa profunda suele provocar edema y dolor, sin este patrón de claudicación y pérdida de pulsos.",
      "D": "La celulitis suele producir eritema, calor y dolor local. La frialdad y la hipoperfusión orientan a otra causa."
    },
    "src": "ACC/AHA 2024 · Guideline for Lower Extremity Peripheral Artery Disease, tabla 6",
    "src_url": "https://professional.heart.org/-/media/PHD-Files-2/Science-News/2/2024/2024-PAD-guideline-slide-set.pdf?sc_lang=en",
    "stem": "Un hombre con diabetes tipo 2 tiene dolor de pantorrilla al caminar que cede al detenerse. Presenta una úlcera distal que no cicatriza, pie frío y pálido y pulsos pedios disminuidos. ¿Qué diagnóstico explica mejor estos hallazgos?"
  },
  {
    "originalId": "diciembre-2024:99",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En un adulto sin sospecha de enfermedad hipofisaria se mide TSH. Si está baja, se determinan T4 libre y T3 libre. TSH suprimida con hormona tiroidea libre elevada confirma tirotoxicosis manifiesta. Los anticuerpos contra el receptor de TSH ayudan a confirmar la etiología de Graves.",
    "o": {
      "A": "La glucemia no mide la función tiroidea ni confirma exceso de hormonas tiroideas.",
      "B": "Cortisol y ACTH evalúan el eje suprarrenal y no demuestran tirotoxicosis.",
      "D": "El ECG permite detectar taquicardia o fibrilación auricular, pero no confirma la alteración hormonal."
    },
    "src": "NICE NG145 · Thyroid disease, evaluación de disfunción tiroidea y estudio de la tirotoxicosis",
    "src_url": "https://www.nice.org.uk/guidance/ng145/resources/thyroid-disease-assessment-and-management-pdf-66141781496773",
    "stem": "Una mujer de 28 años tiene palpitaciones, pérdida de peso, temblor fino y exoftalmos. No hay sospecha de disfunción hipofisaria. ¿Qué estrategia de laboratorio permite confirmar si tiene tirotoxicosis manifiesta?",
    "options": [
      "Nivel de glucosa en sangre",
      "Cortisol y ACTH",
      "Medir TSH y, si está baja, T4 libre y T3 libre",
      "Electrocardiograma"
    ]
  },
  {
    "originalId": "diciembre-2024:100",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En la cetoacidosis diabética se acumulan aniones no medidos, principalmente beta-hidroxibutirato y acetoacetato. Al consumirse bicarbonato, aumenta la brecha aniónica.",
    "o": {
      "A": "La alcalosis respiratoria se debe a una caída primaria de la PaCO₂ y no es una causa de acumulación de cetoácidos.",
      "C": "La acidosis tubular renal suele generar acidosis metabólica hiperclorémica con brecha aniónica normal.",
      "D": "La pérdida intestinal de bicarbonato por diarrea suele producir acidosis hiperclorémica con brecha normal."
    },
    "src": "Manual MSD profesional · Causas de acidosis metabólica, clasificación según brecha aniónica",
    "src_url": "https://www.msdmanuals.com/professional/multimedia/table/causes-of-metabolic-acidosis",
    "stem": "¿Cuál de estas condiciones produce típicamente acidosis metabólica con brecha aniónica elevada?"
  },
  {
    "originalId": "febrero-2025:1",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El dolor persistente en hipocondrio derecho, el Murphy positivo y la respuesta inflamatoria se acompañan de cálculos y signos ecográficos de inflamación vesicular. En conjunto sostienen el diagnóstico de colecistitis aguda litiásica.",
    "o": {
      "A": "La apendicitis suele localizarse en la fosa ilíaca derecha y no explica el Murphy ecográfico con pared vesicular engrosada.",
      "C": "En pancreatitis predomina el dolor epigástrico, a menudo irradiado al dorso. La lipasa normal y la inflamación localizada en la vesícula favorecen colecistitis.",
      "D": "La hepatitis puede causar dolor e ictericia, pero suele acompañarse de elevación de aminotransferasas y no explica el conjunto de hallazgos vesiculares."
    },
    "src": "WSES 2020 · Guía de colecistitis aguda litiásica, sección 1, diagnóstico",
    "src_url": "https://link.springer.com/article/10.1186/s13017-020-00336-x",
    "stem": "Un hombre de 47 años presenta dolor continuo en hipocondrio derecho desde hace 10 horas, fiebre de 38,8 °C, Murphy positivo y leucocitosis. Bilirrubina, aminotransferasas y lipasa normales. La ecografía muestra cálculos, pared vesicular de 5 mm, líquido perivesicular y vía biliar no dilatada. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:2",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Una vez iniciados el sostén hemodinámico, el fármaco vasoactivo y el antibiótico, la ligadura endoscópica es el tratamiento hemostático de elección para várices esofágicas sangrantes.",
    "o": {
      "A": "La vitamina K puede corregir una deficiencia específica, pero no controla directamente el sangrado de una várice.",
      "C": "No se indican plaquetas de rutina sólo por tener cirrosis y su transfusión no reemplaza la hemostasia endoscópica.",
      "D": "La profilaxis antibiótica ya iniciada reduce complicaciones infecciosas, pero no controla por sí sola la hemorragia activa."
    },
    "src": "Baveno VII · Consenso sobre hipertensión portal, sección 6, hemorragia variceal aguda",
    "src_url": "https://socgastro.org.br/novo/wp-content/uploads/2022/04/a0952fc4-9be2-4bcf-a2e2-0f810b9f1b1c.pdf",
    "stem": "Un hombre con cirrosis consulta por hematemesis y shock. Tras iniciar reanimación, tratamiento vasoactivo y profilaxis antibiótica, se logra estabilidad suficiente para la endoscopia urgente. Se observan várices esofágicas con sangrado activo. ¿Qué intervención permite controlar el sitio de sangrado?"
  },
  {
    "originalId": "febrero-2025:3",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El estridor, la ronquera y la hipoxemia indican amenaza de obstrucción. Se administra oxígeno de alta concentración y se asegura precozmente la vía aérea por personal entrenado, antes de que progrese el edema.",
    "o": {
      "A": "La máscara aporta oxígeno mientras se prepara la intubación, pero no mantiene permeable una vía aérea que se está cerrando.",
      "C": "Los líquidos son necesarios para la reanimación del gran quemado y no resuelven la obstrucción de la vía aérea superior.",
      "D": "El monitoreo detecta complicaciones, pero no evita la pérdida de la vía aérea."
    },
    "src": "Victorian State Trauma System · Burns guideline, evaluación y protección de la vía aérea",
    "src_url": "https://trauma.reach.vic.gov.au/wp-content/uploads/2024/08/Burns-guideline_V2-16102017-update-poster-201118.pdf"
  },
  {
    "originalId": "febrero-2025:4",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Con sospecha de rotura y deterioro que impide trasladarlo a tomografía, la prioridad es el control urgente de la hemorragia por cirugía vascular. La reanimación se titula a perfusión suficiente, evitando grandes cargas de cristaloides para normalizar la presión antes del control.",
    "o": {
      "A": "La analgesia es complementaria y no controla la hemorragia retroperitoneal.",
      "C": "La angio-TC es de elección si el estado permite obtenerla sin una demora peligrosa. El caso especifica que no tolera el traslado.",
      "D": "Ya hay shock hemorrágico. Reducir farmacológicamente la presión agravaría la hipoperfusión."
    },
    "src": "ESVS 2024 · Abdominal Aorto-Iliac Artery Aneurysms, sección 6, aneurisma roto",
    "src_url": "https://pure.amsterdamumc.nl/ws/files/156657105/Editors-choice--european-society-for-vascular-surgery-esvs-2024-clinical-practice-guidelines-on-the-management-of-ab.pdf",
    "stem": "Un hombre de 72 años presenta dolor abdominal y lumbar súbito, masa pulsátil y shock. La ecografía al pie de cama muestra un aneurisma aórtico abdominal de 8 cm. Pese a la reanimación inicial se deteriora y no tolera el traslado a tomografía. Hay equipo vascular y quirófano disponibles. ¿Cuál es la prioridad?",
    "options": [
      "Administrar sólo analgésicos",
      "Activar la reparación vascular inmediata y continuar la reanimación controlada",
      "Trasladar a tomografía antes de avisar al equipo vascular",
      "Administrar antihipertensivos"
    ]
  },
  {
    "originalId": "febrero-2025:5",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Glasgow 8 tras un traumatismo craneal grave obliga a priorizar protección de la vía aérea y ventilación adecuada, con protección cervical. La anisocoria exige evaluación simultánea de herniación y atención neuroquirúrgica urgente.",
    "o": {
      "A": "Una radiografía simple no identifica de forma adecuada una lesión intracraneal y no precede al control de la vía aérea.",
      "B": "Los fluidos se titulan si hay compromiso circulatorio, pero no protegen de aspiración ni corrigen la ventilación.",
      "D": "La osmoterapia puede ser necesaria si se sospecha herniación. No sustituye la protección inmediata de la vía aérea en el paciente comatoso."
    },
    "src": "NICE NG232 · Head injury, secciones 1.4 y 1.8, manejo avanzado de la vía aérea",
    "src_url": "https://www.nice.org.uk/guidance/ng232/resources/head-injury-assessment-%20and-early-management-pdf-66143892774085"
  },
  {
    "originalId": "febrero-2025:6",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Una vez compensado, se indican las cuatro familias que mejoran el pronóstico, ajustadas a tolerancia: inhibición del sistema renina-angiotensina con preferencia por ARNI si es posible, betabloqueante con evidencia, antagonista mineralocorticoide e inhibidor de SGLT2. Se controlan presión, función renal y potasio.",
    "o": {
      "A": "La digoxina puede tener un papel en pacientes seleccionados, pero no reemplaza el tratamiento que reduce morbimortalidad.",
      "C": "Sin una arritmia que lo justifique, la amiodarona no trata la disfunción sistólica ni sustituye la terapia de base.",
      "D": "La nitroglicerina puede aliviar síntomas en escenarios agudos. Como monoterapia no brinda el beneficio pronóstico de los cuatro grupos."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de insuficiencia cardíaca, tratamiento de la IC con fracción de eyección reducida",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-H_22082023.pdf",
    "stem": "Un hombre con infarto previo e insuficiencia cardíaca con FEVI de 25 % ya está euvolémico y estable después de la descongestión. TA 118/74 mmHg, filtrado estimado 65 ml/min/1,73 m² y potasio 4,2 mmol/l. Sin contraindicaciones, ¿qué estrategia de fondo mejora el pronóstico?",
    "options": [
      "Digoxina como único tratamiento",
      "Incorporar sacubitrilo/valsartán, un betabloqueante con evidencia, espironolactona y un inhibidor de SGLT2 según tolerancia",
      "Amiodarona como tratamiento de base",
      "Nitroglicerina como único tratamiento"
    ]
  },
  {
    "originalId": "febrero-2025:7",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La glucemia supera 600 mg/dl y la osmolalidad efectiva supera 300 mOsm/kg. La ausencia de cetonemia significativa y de acidosis completa el patrón de estado hiperosmolar hiperglucémico.",
    "o": {
      "A": "La cetoacidosis requiere cetosis significativa y acidosis metabólica. Ambos componentes faltan.",
      "C": "Una glucemia de 720 mg/dl es hiperglucemia marcada y descarta hipoglucemia en esta muestra.",
      "D": "La diabetes insípida causa pérdida de agua libre, pero no explica la hiperglucemia intensa con diuresis osmótica."
    },
    "src": "Cleveland Clinic Journal of Medicine · Hyperglycemic crises in adults, tabla de criterios de estado hiperosmolar del consenso 2024",
    "src_url": "https://www.ccjm.org/content/ccjom/92/3/152.full.pdf",
    "stem": "Una mujer con diabetes tipo 2 presenta poliuria, deshidratación y letargo. Glucemia 720 mg/dl, sodio medido 145 mmol/l, osmolalidad efectiva calculada 330 mOsm/kg, beta-hidroxibutirato 0,6 mmol/l, pH 7,38 y bicarbonato 24 mmol/l. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:8",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El aumento agudo de disnea, tos y expectoración respecto del estado habitual con sibilancias es compatible con exacerbación. La hipercapnia con acidemia e hipoxemia indica compromiso respiratorio grave.",
    "o": {
      "A": "La neumonía puede coexistir, pero la ausencia de un infiltrado nuevo o signos focales la hace menos probable como explicación principal.",
      "C": "No se describen ortopnea, edemas ni congestión radiográfica que apoyen descompensación cardíaca.",
      "D": "El tromboembolismo puede simular una exacerbación. La progresión con aumento del esputo y broncoobstrucción favorece EPOC, sin excluir otras causas si la evolución es atípica."
    },
    "src": "GOLD 2026 · Capítulo 4, exacerbaciones de EPOC y diagnósticos diferenciales",
    "src_url": "https://goldcopd.org/wp-content/uploads/2025/12/GOLD-REPORT-2026-v1.3-8Dec2025_WMV.pdf",
    "stem": "Un hombre de 68 años con EPOC tiene tres días de aumento de disnea, tos y volumen de esputo. Presenta sibilancias difusas, sin edema ni ortopnea. La radiografía no muestra infiltrado nuevo ni congestión. En aire ambiente: pH 7,32, PaCO₂ 60 mmHg, PaO₂ 55 mmHg y bicarbonato 30 mmol/l. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Neumonía",
      "Exacerbación de EPOC",
      "Insuficiencia cardíaca congestiva",
      "Tromboembolismo pulmonar"
    ]
  },
  {
    "originalId": "febrero-2025:10",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "En la afasia de Wernicke el habla conserva fluidez, pero contiene parafasias y puede transmitir poco significado. Se alteran tanto la comprensión como la repetición.",
    "o": {
      "A": "El habla no fluida con repetición conservada no corresponde a Wernicke.",
      "B": "La combinación de fluidez, comprensión conservada y dificultad para repetir orienta a afasia de conducción.",
      "D": "La falta de fluidez con comprensión y repetición conservadas orienta más a una afasia transcortical motora."
    },
    "src": "Manual MSD profesional · Afasia, tabla de síndromes afásicos",
    "src_url": "https://www.msdmanuals.com/professional/neurologic-disorders/function-and-dysfunction-of-the-cerebral-lobes/aphasia",
    "stem": "¿Qué combinación de fluidez, comprensión y repetición caracteriza a la afasia de Wernicke?",
    "options": [
      "Habla no fluida, comprensión alterada, repetición preservada",
      "Habla fluida, comprensión preservada, repetición alterada",
      "Habla fluida con parafasias, comprensión alterada y repetición alterada",
      "Habla no fluida, comprensión preservada, repetición preservada"
    ]
  },
  {
    "originalId": "febrero-2025:11",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En un primer episodio no complicado se usa aspirina o un AINE a dosis antiinflamatorias asociado a colchicina, que reduce las recurrencias. Se restringe el ejercicio hasta la remisión clínica y se indica gastroprotección con el AINE.",
    "o": {
      "A": "Sin sospecha de infección bacteriana no corresponde iniciar antibióticos empíricos.",
      "C": "Los corticoides se reservan para indicaciones específicas, contraindicación o respuesta insuficiente al tratamiento inicial.",
      "D": "El drenaje está indicado ante taponamiento o en circunstancias diagnósticas o terapéuticas seleccionadas. No hay derrame significativo ni compromiso hemodinámico."
    },
    "src": "ESC 2025 · Guía de miocarditis y pericarditis, tratamiento médico de la pericarditis aguda",
    "src_url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Slide%20sets/2025/2025%20official%20slides_MyoPeri.pdf",
    "stem": "Una mujer de 35 años presenta un primer episodio de pericarditis aguda tras una infección respiratoria. Tiene dolor posicional, roce, elevación difusa del ST y descenso del PR. Está estable, con troponina normal, sin derrame significativo ni datos de etiología bacteriana. No está embarazada ni tiene contraindicaciones a AINE o colchicina. ¿Qué tratamiento inicial indicás?",
    "options": [
      "Antibióticos y reposo",
      "Ibuprofeno a dosis antiinflamatoria con gastroprotección, colchicina y restricción transitoria del ejercicio",
      "Corticoide como único antiinflamatorio de primera línea",
      "Pericardiocentesis urgente"
    ]
  },
  {
    "originalId": "febrero-2025:12",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El shock que persiste pese a la reanimación y el líquido libre intraperitoneal tras trauma cerrado indican control quirúrgico urgente de la hemorragia. La reanimación continúa en paralelo.",
    "o": {
      "A": "La observación es inadecuada ante sangrado con inestabilidad persistente.",
      "C": "La tomografía requiere estabilidad suficiente y demoraría el control del foco hemorrágico.",
      "D": "El alta expone a progresión inmediata del shock sin control del sangrado."
    },
    "src": "Washington State Department of Health · Blunt Abdominal Injury, algoritmo del paciente inestable con FAST positivo",
    "src_url": "https://doh.wa.gov/sites/default/files/legacy/Documents/Pubs/530168.pdf",
    "stem": "Trauma abdominal cerrado con shock persistente pese a reanimación y hemoperitoneo en el FAST. ¿Qué conducta corresponde?",
    "options": [
      "Observación en sala",
      "Exploración quirúrgica urgente para controlar el sangrado",
      "TC electiva",
      "Alta"
    ]
  },
  {
    "originalId": "febrero-2025:13",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La fibrilación auricular sin anticoagulación favorece embolia arterial mesentérica. El dolor súbito desproporcionado al examen es característico de la etapa temprana. El lactato elevado aumenta la preocupación, pero no confirma el diagnóstico: se requiere angio-TC urgente.",
    "o": {
      "A": "La obstrucción suele producir dolor cólico, vómitos y distensión. No explica tan bien el inicio súbito con riesgo embólico y dolor intenso pese al abdomen poco expresivo.",
      "C": "La diverticulitis suele producir dolor y sensibilidad localizada, en general en fosa ilíaca izquierda.",
      "D": "La colitis ulcerosa suele manifestarse con diarrea sanguinolenta y urgencia evacuatoria. El cuadro favorece isquemia arterial."
    },
    "src": "WSES 2022 · Acute mesenteric ischemia, presentación clínica y diagnóstico por angio-TC",
    "src_url": "https://doi.org/10.1186/s13017-022-00443-x"
  },
  {
    "originalId": "febrero-2025:14",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "El dolor intenso, el eritema, la irreductibilidad y la sepsis hacen sospechar estrangulación con isquemia intestinal. Se requiere exploración quirúrgica de emergencia junto con reanimación y antibióticos.",
    "o": {
      "A": "La reducción manual se considera sólo sin sospecha de isquemia. En este caso podría reintroducir intestino no viable en el abdomen.",
      "B": "La tomografía puede ayudar si el diagnóstico es incierto, pero no debe demorar la cirugía ante estrangulación clínicamente evidente.",
      "C": "Los antibióticos son un complemento y no restauran la perfusión del intestino estrangulado."
    },
    "src": "HerniaSurge 2023 · Actualización internacional, manejo de la hernia inguinal aguda irreductible",
    "src_url": "https://scientiasalut.gencat.cat/bitstream/handle/11351/10571/update_international_herniasurge_guidelines_groin_hernia_management_2023.pdf?isAllowed=y&sequence=1"
  },
  {
    "originalId": "febrero-2025:15",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La tomografía permite localizar la transición, investigar la causa y buscar asa cerrada, isquemia o líquido libre. Estos hallazgos ayudan a decidir si hace falta cirugía urgente además de las medidas iniciales de sostén.",
    "o": {
      "A": "La radiografía puede mostrar asas dilatadas y niveles hidroaéreos, pero no caracteriza bien la causa, un asa cerrada o la isquemia.",
      "B": "La ecografía puede ser útil si no hay tomografía o en circunstancias especiales, pero es menos completa para evaluar la causa y las complicaciones en esta adulta.",
      "C": "El enema estudia principalmente el colon y no permite evaluar de manera integral el punto de transición del intestino delgado ni su perfusión."
    },
    "src": "WSES · Guías de Bolonia sobre obstrucción intestinal por adherencias, evaluación inicial e imágenes",
    "src_url": "https://link.springer.com/article/10.1186/s13017-018-0185-2",
    "stem": "Una mujer de 60 años con cirugía abdominal previa tiene vómitos, distensión y falta de eliminación de gases y materia fecal. Está estable y sin peritonismo. Ya se indicó ayuno, hidratación IV y descompresión nasogástrica. Hay tomografía disponible. ¿Qué estudio priorizás para evaluar la causa y buscar complicaciones de una obstrucción mecánica?",
    "options": [
      "Radiografía simple de abdomen como único estudio",
      "Realizar ecografía de abdomen",
      "Estudio contrastado del colon por enema",
      "Tomografía de abdomen y pelvis"
    ]
  },
  {
    "originalId": "febrero-2025:16",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Ante una TVP probable corresponde una ecografía venosa proximal con compresión. La falta de compresibilidad de la vena es el hallazgo clave. Un resultado negativo se interpreta junto con el dímero D para decidir si se repite el estudio.",
    "o": {
      "A": "La radiografía puede detectar una fractura, pero no demuestra la permeabilidad de las venas profundas.",
      "C": "La angio-TC pulmonar se utiliza ante sospecha de embolia pulmonar. No es el estudio inicial para esta pierna sintomática.",
      "D": "La resonancia no es de primera línea cuando las venas proximales pueden evaluarse de inmediato mediante ecografía."
    },
    "src": "NICE NG158 · Diagnóstico de TVP probable, recomendaciones 1.1.3–1.1.6",
    "src_url": "https://www.nice.org.uk/guidance/NG158/chapter/recommendations",
    "stem": "Una mujer con cirugía ortopédica reciente presenta edema unilateral, dolor sobre el trayecto venoso profundo y pantorrilla 4 cm mayor que la contralateral. Tiene probabilidad clínica alta de TVP y ecografía disponible de inmediato. ¿Cuál es el estudio inicial?",
    "options": [
      "Radiografía de pierna",
      "Ecografía venosa proximal con compresión",
      "Angio-TC pulmonar",
      "Resonancia magnética de la pierna"
    ]
  },
  {
    "originalId": "febrero-2025:17",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Un recuento de 90.000 plaquetas/µl demuestra trombocitopenia y está por debajo del umbral de 100.000/µl del criterio hematológico. Para atribuirla al lupus hay que evaluar otras causas.",
    "o": {
      "A": "La neutropenia se identifica mediante el recuento absoluto de neutrófilos.",
      "C": "La policitemia implica aumento de la masa eritrocitaria y se evalúa con hemoglobina y hematocrito.",
      "D": "La linfocitosis corresponde a un aumento de los linfocitos, un dato que el caso no aporta."
    },
    "src": "EULAR/ACR · Criterios de clasificación de LES 2019, definición del dominio hematológico",
    "src_url": "https://ard.bmj.com/content/annrheumdis/early/2019/08/01/annrheumdis-2018-214819.full.pdf",
    "stem": "Paciente con lupus y recuento de plaquetas confirmado de 90.000/µL. ¿Qué alteración hematológica demuestra este resultado?",
    "options": [
      "Neutropenia",
      "Trombocitopenia",
      "Policitemia",
      "Linfocitosis"
    ]
  },
  {
    "originalId": "febrero-2025:18",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La bacteriemia por S. aureus asociada a una vegetación tricuspídea localiza la infección en el corazón derecho. Los émbolos sépticos que llegan a los pulmones explican los nódulos cavitados y el dolor pleurítico.",
    "o": {
      "A": "Las vegetaciones izquierdas embolizan habitualmente hacia la circulación sistémica. Aquí la lesión demostrada es tricuspídea.",
      "C": "Una miocarditis puede alterar la función ventricular, pero no explica una vegetación valvular con bacteriemia persistente.",
      "D": "La pericarditis puede producir dolor pleurítico, pero no explica la vegetación tricuspídea ni los émbolos sépticos pulmonares."
    },
    "src": "ESC 2023 · Guía de endocarditis, sección 12.6 sobre endocarditis derecha",
    "src_url": "https://academic.oup.com/eurheartj/article/44/39/3948/7243107?login=true",
    "stem": "Un hombre que se inyecta drogas tiene fiebre persistente y dolor pleurítico. Dos juegos de hemocultivos dan positivos para S. aureus. La TC muestra nódulos pulmonares periféricos cavitados y el ecocardiograma una vegetación tricuspídea, sin lesiones izquierdas. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:19",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La orina permanece concentrada pese a la hipotonicidad plasmática. La euvolemia y el sodio urinario mayor de 30 mmol/l, sin diuréticos ni insuficiencia renal, tiroidea o suprarrenal, respaldan SIAD. El carcinoma microcítico es una causa paraneoplásica reconocida.",
    "o": {
      "A": "Las metástasis podrían causar confusión, pero por sí solas no explican tan directamente el patrón de osmolalidad y sodio urinarios.",
      "C": "La calcemia es normal. La hipercalcemia no explica esta hiponatremia hipotónica con orina concentrada.",
      "D": "La obstrucción de la vena cava superior suele causar edema facial y congestión venosa, sin este patrón de balance hídrico."
    },
    "src": "Guía europea de hiponatremia · Criterios diagnósticos de antidiuresis inapropiada, tabla 6 de la guía completa",
    "src_url": "https://www.european-renal-best-practice.org/sites/default/files/u33/short%20version%20hyponatraemia%20English%20FINAL.pdf",
    "stem": "Un hombre con carcinoma pulmonar microcítico consulta por náuseas y confusión. Está clínicamente euvolémico. Tiene sodio 118 mmol/l, osmolalidad plasmática 250 mOsm/kg, urinaria 500 mOsm/kg y sodio urinario 65 mmol/l. La glucemia, calcemia y función renal, tiroidea y suprarrenal son normales. No usa diuréticos. ¿Qué síndrome explica mejor los hallazgos?"
  },
  {
    "originalId": "febrero-2025:20",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La trombocitopenia grave aislada con sangrado mucocutáneo, sin esquistocitos y con tiempos de coagulación normales orienta a trombocitopenia inmune. Es un diagnóstico de exclusión. El sangrado activo con 8.000 plaquetas/µl requiere evaluación urgente.",
    "o": {
      "A": "La hemofilia produce un déficit de factores de coagulación y suele cursar con plaquetas normales y sangrado profundo.",
      "C": "Una leucemia puede causar sangrado, pero la conservación de las otras series y la ausencia de blastos favorecen PTI en este caso.",
      "D": "En la CID se consumen plaquetas y factores. Un INR y un TTPa normales con trombocitopenia aislada hacen menos probable una coagulopatía de consumo manifiesta."
    },
    "src": "International Consensus Report · Investigation and management of primary immune thrombocytopenia, diagnóstico en adultos",
    "src_url": "https://doi.org/10.1182/bloodadvances.2019000812",
    "stem": "Un hombre de 38 años presenta equimosis, epistaxis y hematuria. Tiene 8.000 plaquetas/µl en dos muestras, Hb 13 g/dl, leucocitos 7.500/µl, INR y TTPa normales. El frotis no muestra agregados, blastos ni esquistocitos. ¿Cuál es la primera hipótesis diagnóstica?",
    "options": [
      "Hemofilia",
      "Trombocitopenia inmune (PTI)",
      "Leucemia aguda",
      "Coagulación intravascular diseminada"
    ]
  },
  {
    "originalId": "febrero-2025:21",
    "verifiedOn": "2026-11-27",
    "a": "D",
    "why": "La dapagliflozina inhibe SGLT2 y aumenta la excreción urinaria de glucosa. La diabetes insípida es un trastorno de la regulación del agua y no es una indicación aprobada de este fármaco.",
    "o": {
      "A": "La dapagliflozina está indicada para el tratamiento de la diabetes tipo 2 en pacientes seleccionados.",
      "B": "La insuficiencia cardíaca crónica sintomática en adultos es una indicación, aun sin diabetes.",
      "C": "La enfermedad renal crónica en adultos es otra indicación. La selección clínica depende, entre otros factores, de la función renal."
    },
    "src": "Agencia Europea de Medicamentos · Forxiga, indicaciones terapéuticas",
    "src_url": "https://www.ema.europa.eu/en/medicines/human/EPAR/forxiga"
  },
  {
    "originalId": "febrero-2025:22",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El frotamiento ocular repetido se asocia con el queratocono y su progresión. Conviene preguntar específicamente por el hábito, desalentar el frotamiento y tratar la alergia o el prurito que lo desencadenan.",
    "o": {
      "A": "Los anteojos corrigen defectos refractivos y su uso para leer no aplica presión repetida sobre la córnea.",
      "C": "La lectura con iluminación artificial no produce el microtrauma asociado al frotamiento.",
      "D": "Los filtros ultravioleta brindan protección frente a radiación. No se consideran un hábito que favorezca la ectasia."
    },
    "src": "ERN-EYE 2026 · Paediatric Keratoconus, consenso clínico sobre diagnóstico, tratamiento y seguimiento",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13518778/",
    "stem": "En un adolescente con queratocono, ¿qué hábito conviene identificar y desalentar por su asociación con la progresión de la ectasia?",
    "options": [
      "Usar anteojos para leer",
      "Frotarse los ojos con frecuencia",
      "Leer con luz artificial",
      "Usar lentes con filtro ultravioleta"
    ]
  },
  {
    "originalId": "febrero-2025:23",
    "verifiedOn": "2026-11-27",
    "a": "A",
    "why": "En la poliartritis periférica se inicia pronto un fármaco convencional modificador de la enfermedad. EULAR prefiere metotrexato si hay psoriasis cutánea clínicamente relevante y no existen contraindicaciones.",
    "o": {
      "B": "El adalimumab es eficaz, pero en la estrategia escalonada de EULAR suele indicarse tras respuesta insuficiente a un modificador convencional.",
      "C": "La prednisona sistémica no es la terapia de base para controlar la evolución articular y cutánea.",
      "D": "La hidroxicloroquina no integra los modificadores convencionales preferidos para la artritis psoriásica y puede exacerbar las lesiones cutáneas."
    },
    "src": "EULAR · Recomendaciones farmacológicas para artritis psoriásica, actualización 2023, recomendación 3",
    "src_url": "https://ard.bmj.com/content/early/2024/03/18/ard-2024-225531?versioned=true",
    "stem": "Un varón de 40 años tiene artritis psoriásica confirmada, con sinovitis en seis articulaciones de las manos y placas cutáneas extensas. No recibió modificadores de la enfermedad y no tiene contraindicaciones para ellos. Según EULAR, ¿qué fármaco convencional se prefiere inicialmente?"
  },
  {
    "originalId": "febrero-2025:24",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El dolor de cuatro horas y la elevación persistente del ST indican reperfusión inmediata. La angioplastia primaria es la estrategia preferida cuando el centro puede realizarla oportunamente.",
    "o": {
      "A": "Una prueba de esfuerzo demora la reperfusión y está contraindicada durante un infarto agudo en evolución.",
      "C": "Con clínica y ECG diagnósticos no se esperan mediciones seriadas de troponina para activar hemodinamia.",
      "D": "La fibrinólisis se reserva para situaciones en las que no se logra angioplastia en tiempo adecuado. Después requiere traslado y evaluación invasiva, no alta inmediata."
    },
    "src": "ACC/AHA 2025 · Guía de síndromes coronarios agudos, reperfusión en IAM con elevación del ST",
    "src_url": "https://www.jacc.org/doi/10.1016/j.jacc.2024.11.009",
    "stem": "Adulto con dolor isquémico de cuatro horas y elevación persistente del ST en derivaciones contiguas. Está en un centro con hemodinamia disponible inmediatamente. ¿Qué estrategia de reperfusión se prefiere?",
    "options": [
      "Ergometría",
      "Angioplastia coronaria primaria",
      "Esperar troponinas seriadas",
      "Fibrinólisis seguida de alta"
    ]
  },
  {
    "originalId": "febrero-2025:25",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La metrorragia, el tamaño uterino mayor de lo esperado, los vómitos y la imagen intrauterina multiquística sin embrión sugieren mola hidatidiforme completa. El material evacuado debe estudiarse por anatomía patológica.",
    "o": {
      "A": "La hiperémesis explica los vómitos y la deshidratación, pero no el patrón ecográfico ni el útero mayor que la edad gestacional.",
      "C": "Una amenaza de aborto puede causar sangrado, pero no explica el tejido intrauterino multiquístico y la marcada discordancia de tamaño.",
      "D": "Un ectópico puede sangrar, pero no explica esta masa de aspecto molar dentro de la cavidad uterina."
    },
    "src": "FIGO · Diagnosis and management of gestational trophoblastic disease, actualización 2025",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12411817/",
    "stem": "Una gestante de 10 semanas por fecha confiable consulta por vómitos intensos y metrorragia. El útero es mayor que lo esperado y la ecografía muestra tejido intrauterino heterogéneo con múltiples espacios quísticos, sin embrión. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:26",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El desprendimiento puede provocar un hematoma retroplacentario que no drena por vagina. El dolor súbito, la hipertonía uterina y el shock con escaso o nulo sangrado externo son característicos y requieren atención obstétrica inmediata.",
    "o": {
      "A": "En la rotura suelen existir factores como cicatriz uterina o trabajo de parto y pueden perderse la presentación y el contorno uterino. El útero hipertónico y doloroso orienta a desprendimiento.",
      "C": "La placenta previa suele causar sangrado visible e indoloro con útero relajado.",
      "D": "Un ectópico roto es una causa de hemorragia temprana. No explica la hipertonía de una gestación intrauterina confirmada en el tercer trimestre."
    },
    "src": "Manual MSD profesional · Desprendimiento prematuro de placenta, hemorragia oculta",
    "src_url": "https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/placental-abruption-abruptio-placentae?autoredirectid=20197&ruleredirectid=742autoredirectid%3D23514",
    "stem": "Una mujer con gestación intrauterina de 34 semanas, sin cicatriz uterina ni trabajo de parto, presenta dolor abdominal súbito, útero hipertónico y doloroso, TA 80/40 mmHg y pulso de 120/min. No hay sangrado vaginal visible. ¿Qué complicación sospechás primero?"
  },
  {
    "originalId": "febrero-2025:27",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "A las 12 horas se puede administrar levonorgestrel 1,5 mg por vía oral en dosis única. La migraña y el tabaquismo no impiden usar este método de emergencia sin estrógeno.",
    "o": {
      "A": "Iniciar un anticonceptivo combinado de uso diario no protege retroactivamente esta relación. El esquema combinado de emergencia tiene menor eficacia y más efectos adversos que el levonorgestrel.",
      "C": "El DIU de cobre es una alternativa de emergencia muy eficaz, pero la paciente lo rechazó luego del asesoramiento.",
      "D": "La rotura del preservativo implica riesgo de embarazo. Todavía está dentro de la ventana para anticoncepción de emergencia."
    },
    "src": "AMAdA · Consenso de anticoncepción de emergencia 2026, levonorgestrel y DIU de cobre",
    "src_url": "https://amada.org.ar/images/AMAdA_Consenso_de_anticoncepcion_de_emergencia_2026.pdf",
    "stem": "Una mujer de 20 años consulta 12 horas después de la rotura del preservativo. Fuma y tiene migraña en tratamiento con propranolol. Desea evitar un embarazo y, tras recibir información sobre las opciones, elige un método oral y descarta el DIU. ¿Cuál de estas conductas corresponde?"
  },
  {
    "originalId": "febrero-2025:28",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "La atonía es la causa más frecuente de hemorragia posparto primaria. Al no contraerse eficazmente el miometrio tras el alumbramiento, quedan abiertos los vasos del lecho placentario.",
    "o": {
      "A": "El desgarro puede producir sangrado importante incluso con útero firme, pero es menos frecuente que la atonía.",
      "B": "El tejido placentario retenido dificulta la contracción y puede causar sangrado. No encabeza la frecuencia global.",
      "D": "Una coagulopatía puede causar o agravar la hemorragia, pero es menos habitual como causa inicial."
    },
    "src": "FEBRASGO · Postpartum hemorrhage: prevention, diagnosis and non-surgical management, etiología",
    "src_url": "https://www.febrasgo.org.br/images/pec/FPS---Ediicao-Especial-2024_1_Ingles.pdf"
  },
  {
    "originalId": "febrero-2025:29",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "El sacubitrilo se convierte en LBQ657, que inhibe la neprilisina y reduce la degradación de péptidos natriuréticos. Se utiliza combinado con valsartán, que bloquea el receptor AT1.",
    "o": {
      "A": "El enalapril inhibe la enzima convertidora de angiotensina.",
      "C": "La espironolactona antagoniza el receptor de mineralocorticoides.",
      "D": "La furosemida es un diurético de asa que inhibe el cotransportador Na⁺/K⁺/2Cl⁻."
    },
    "src": "EMA · Entresto, ficha técnica, sección 5.1, mecanismo de acción",
    "src_url": "https://www.ema.europa.eu/en/documents/product-information/entresto-epar-product-information_en.pdf"
  },
  {
    "originalId": "febrero-2025:30",
    "verifiedOn": "2026-11-27",
    "a": "C",
    "why": "Después de una prueba de concepto positiva, el ensayo compara dosis para elegir la que ofrezca un balance adecuado entre efecto y toxicidad antes de la fase confirmatoria. Ese objetivo es típico de fase IIb. El número de participantes, por sí solo, no define la fase.",
    "o": {
      "A": "La fase I se centra en la evaluación inicial de seguridad, tolerabilidad y farmacocinética. El caso ya superó esa etapa.",
      "B": "La fase IIa busca habitualmente la primera señal de eficacia en pacientes, que aquí ya se obtuvo.",
      "D": "La fase III evalúa de forma confirmatoria la estrategia seleccionada. Este ensayo todavía está eligiendo la dosis."
    },
    "src": "JACC: Basic to Translational Science · Derisking Phase II Clinical Trials in Heart Failure, prueba de concepto y selección de dosis",
    "src_url": "https://www.jacc.org/doi/10.1016/j.jacbts.2025.04.003",
    "stem": "Un fármaco para insuficiencia cardíaca ya completó la evaluación inicial de seguridad y mostró una señal de eficacia en la prueba de concepto. Ahora se comparan cuatro dosis frente a placebo para seleccionar el esquema que pasará al ensayo confirmatorio. En la subdivisión convencional del desarrollo clínico, ¿qué fase describe mejor este objetivo?",
    "options": [
      "Fase I",
      "Fase IIa",
      "Fase IIb",
      "Fase III"
    ]
  },
  {
    "originalId": "febrero-2025:31",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Una mamografía negativa no descarta una lesión palpable. El siguiente estudio indicado es la ecografía dirigida al sitio exacto del nódulo para buscar un correlato y definir si corresponde biopsia.",
    "o": {
      "A": "La biopsia excisional no es el primer paso en un nódulo móvil sin signos clínicos de alta sospecha. Si hay discordancia persistente o una lesión sospechosa se evalúa biopsia percutánea.",
      "C": "La resonancia no es el siguiente estudio de rutina para caracterizar este nódulo palpable.",
      "D": "La mamografía diagnóstica ya está completa. Repetir las mismas proyecciones aporta menos que estudiar el sitio palpable con ecografía."
    },
    "src": "ACR Appropriateness Criteria · Palpable Breast Masses, variante 5, mamografía negativa en mayores de 40 años",
    "src_url": "https://acsearch.acr.org/docs/69495/narrative/",
    "stem": "Una mujer de 44 años tiene un nódulo palpable móvil de 2 cm en el cuadrante superoexterno derecho, sin adenopatías. La mamografía diagnóstica, con proyecciones completas, es BI-RADS 1 y no muestra correlato. ¿Qué estudio por imágenes corresponde ahora?"
  },
  {
    "originalId": "febrero-2025:32",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En una presentación pelviana de pies se desaconseja planificar el parto vaginal. La rotura de membranas aumenta la preocupación por prolapso de cordón. Con nacimiento no inminente, se evalúa el bienestar fetal y se procede a la cesárea acordada.",
    "o": {
      "A": "La inducción no resuelve la presentación desfavorable y contradice la vía elegida tras el asesoramiento.",
      "C": "A las 37 semanas no corresponde demorar el nacimiento sólo para maduración pulmonar en este escenario.",
      "D": "La amniocentesis no aporta información necesaria para decidir la vía de nacimiento."
    },
    "src": "RCOG · Breech baby at the end of pregnancy, elección de la vía de nacimiento",
    "src_url": "https://www.rcog.org.uk/for-the-public/browse-our-patient-information/breech-baby-at-the-end-of-pregnancy",
    "stem": "Una gestante de 37 semanas con rotura de membranas confirmada tiene presentación pelviana de pies, sin prolapso de cordón, con frecuencia fetal normal y parto no inminente. Había elegido cesárea tras el asesoramiento y mantiene su decisión. ¿Qué conducta corresponde?"
  },
  {
    "originalId": "febrero-2025:33",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "Con hipertensión persistente de 150/100 mmHg tras reposo y reevaluación, corresponde iniciar antihipertensivo oral y controlar la respuesta. Si se alcanza el objetivo, los estudios son normales y hay acceso a controles, se puede organizar vigilancia ambulatoria estrecha de la madre y del feto.",
    "o": {
      "A": "Dar el alta sin tratar ni verificar la respuesta deja sin abordar cifras persistentemente elevadas.",
      "C": "A las 33 semanas, sin criterios de gravedad ni compromiso fetal, no se indica finalizar de inmediato sólo por esta cifra de presión.",
      "D": "La nifedipina sublingual puede provocar una caída brusca de presión. No corresponde como estrategia para hipertensión persistente no severa."
    },
    "src": "Ministerio de Salud de la Provincia de Buenos Aires · Guía para el abordaje integral de la hipertensión en el embarazo, HTA no severa",
    "src_url": "https://normas.gba.gob.ar/anexos/descargar/dV9LrRoB.pdf",
    "stem": "Una primigesta de 33 semanas, normotensa antes de las 20 semanas, mantiene TA de 150/100 mmHg en controles seriados durante cuatro horas. Está asintomática, sin proteinuria ni alteraciones de plaquetas, creatinina o transaminasas. La evaluación fetal es normal. Según la guía bonaerense, ¿cuál es la conducta?",
    "options": [
      "Alta sin medicación ni control de la respuesta tensional",
      "Iniciar antihipertensivo oral, comprobar respuesta y planificar seguimiento maternofetal estrecho si se estabiliza",
      "Interrumpir inmediatamente el embarazo",
      "Administrar nifedipina sublingual"
    ]
  },
  {
    "originalId": "febrero-2025:34",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "La debilidad progresiva relativamente simétrica, las parestesias y la arreflexia después de una diarrea orientan a Guillain-Barré. Requiere evaluación hospitalaria urgente, incluida la vigilancia respiratoria y autonómica.",
    "o": {
      "A": "La esclerosis múltiple afecta el sistema nervioso central y suele dar signos focales o piramidales, más que una parálisis flácida ascendente con arreflexia.",
      "C": "La mielitis transversa suele acompañarse de nivel sensitivo o disfunción esfinteriana. El patrón periférico bilateral posinfeccioso favorece Guillain-Barré.",
      "D": "La polineuropatía diabética distal suele ser crónica y de predominio sensitivo. No explica bien la rápida progresión en 48 horas."
    },
    "src": "EAN/PNS 2023 · Guideline on diagnosis and treatment of Guillain–Barré syndrome, criterios clínicos",
    "src_url": "https://aanfiles.blob.core.windows.net/guidelines/61598405-ac04-42cf-898c-5eb582e55ebc/J%20Peripheral%20Nervous%20Sys%20-%202023%20-%20Doorn%20-%20European%20Academy%20of%20Neurology%20Peripheral%20Nerve%20Society%20Guideline%20on%20diagnosis%20and.pdf",
    "stem": "Una mujer de 32 años tuvo diarrea autolimitada hace dos semanas. En las últimas 48 horas desarrolló parestesias y debilidad simétrica progresiva en ambas piernas que se extendió a las manos. Tiene arreflexia, sin nivel sensitivo ni trastorno esfinteriano. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:35",
    "verifiedOn": "2026-11-27",
    "a": "B",
    "why": "En la referencia de la OMS para 5 a 19 años, un IMC para edad y sexo por encima de +2 desvíos estándar se clasifica como obesidad. El puntaje +2,4 supera ese umbral.",
    "o": {
      "A": "El IMC está por encima del rango de peso adecuado para edad y sexo.",
      "C": "La delgadez corresponde a un IMC para la edad inferior a −2 desvíos estándar.",
      "D": "La talla baja se determina mediante talla para la edad. No puede clasificarse con este valor de IMC."
    },
    "src": "OMS · Referencia de crecimiento de 5 a 19 años, interpretación del IMC para la edad",
    "src_url": "https://www.who.int/tools/growth-Reference-Data-for-5to19-years/indicators/bmi-for-Age",
    "stem": "Niño de 11 años con IMC para edad y sexo de +2,4 desvíos estándar según OMS. ¿Cuál es la clasificación?",
    "options": [
      "Peso adecuado",
      "Obesidad",
      "Delgadez",
      "Talla baja"
    ]
  },
  {
    "originalId": "febrero-2025:36",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La regurgitación sin esfuerzo en una lactante que crece bien y se alimenta sin dolor es compatible con reflujo fisiológico. Se acompaña la lactancia y se explica cuándo reconsultar, por ejemplo ante vómitos biliosos, sangre o mal progreso de peso.",
    "o": {
      "A": "Una serie contrastada puede estudiar anomalías anatómicas, pero no está indicada ante regurgitación aislada con evolución favorable.",
      "B": "Los inhibidores de la bomba de protones no corrigen la regurgitación fisiológica y no se indican por este síntoma aislado.",
      "C": "La alergia a la proteína de leche de vaca se reconsideraría ante otros hallazgos, como sangre en las heces. El cuadro no justifica estudiarla de rutina."
    },
    "src": "NICE NG1 · Reflujo gastroesofágico en pediatría, recomendaciones 1.1.1 y 1.1.2",
    "src_url": "https://www.nice.org.uk/guidance/ng1/chapter/Recommendations",
    "stem": "Una lactante de 4 meses devuelve pequeñas cantidades de leche sin esfuerzo después de las tomas desde las primeras semanas. Toma el pecho sin dolor, crece bien y no tiene vómitos en proyectil, biliosos ni con sangre. ¿Cuál es la conducta inicial?",
    "options": [
      "Solicitar una serie esófago-gastro- duodenal.",
      "Indicar tratamiento con inhibidores de la bomba de protones.",
      "Solicitar estudios para descartar alergia a la proteína de leche de vaca.",
      "Continuar la lactancia, explicar el reflujo fisiológico y dar pautas de reconsulta sin pedir estudios"
    ]
  },
  {
    "originalId": "febrero-2025:37",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La abducción unilateral limitada obliga a investigar displasia del desarrollo de la cadera. A los 7 meses corresponde una radiografía de pelvis para valorar la relación entre la cabeza femoral y el acetábulo, con evaluación por traumatología infantil.",
    "o": {
      "A": "La asimetría de pliegues aislada es poco específica, pero aquí se suma limitación de la abducción. Diferir el estudio puede retrasar el diagnóstico.",
      "B": "Los ejercicios domiciliarios no permiten establecer la anatomía de la cadera ni sustituyen la evaluación especializada.",
      "D": "La ecografía es especialmente útil antes de la osificación de la cabeza femoral. A esta edad se prefiere la radiografía como estudio inicial."
    },
    "src": "ACR Appropriateness Criteria · Developmental Dysplasia of the Hip–Child, evaluación después de los 6 meses",
    "src_url": "https://acsearch.acr.org/docs/69437/Narrative/"
  },
  {
    "originalId": "febrero-2025:38",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La fatiga y la sudoración durante las tomas, el tiraje y la falta de recuperación del peso de nacimiento, junto con un soplo, hacen sospechar insuficiencia cardíaca. Necesita evaluación hospitalaria urgente y ecocardiografía. La saturación normal no excluye cardiopatía.",
    "o": {
      "A": "Esperar 72 horas demora la evaluación de una recién nacida con dificultad respiratoria y alimentaria.",
      "B": "La sudoración con las tomas y el tiraje asociados a soplo no son hallazgos atribuibles sin más a la adaptación neonatal.",
      "D": "Una radiografía puede aportar información durante la evaluación hospitalaria, pero pedirla en forma aislada no resuelve el riesgo inmediato."
    },
    "src": "Royal Cornwall Hospitals NHS Trust · Heart Murmur Neonatal Clinical Guideline, signos de alarma y evaluación urgente",
    "src_url": "https://doclibrary-rcht.cornwall.nhs.uk/DocumentsLibrary/RoyalCornwallHospitalsTrust/Clinical/Neonatal/HeartMurmurNeonatalClinicalGuideline..pdf"
  },
  {
    "originalId": "febrero-2025:39",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El ataque reproduce la migraña habitual salvo por su duración e intensidad, es debilitante y supera las 72 horas. Sin otra causa que lo explique, cumple criterios de estado migrañoso.",
    "o": {
      "A": "El aura típica sin cefalea consiste en síntomas neurológicos reversibles sin la fase de dolor que domina este caso.",
      "B": "La cefalea en racimos produce crisis más breves de dolor unilateral con signos autonómicos o inquietud, no este ataque migrañoso continuo.",
      "D": "La cefalea tensional no explica un episodio debilitante idéntico al patrón migrañoso previo, salvo por duración e intensidad."
    },
    "src": "International Headache Society · ICHD-3, criterio 1.4.1, estado migrañoso",
    "src_url": "https://ichd-3.org/1-migraine/1-4-complications-of-migraine/1-4-1-status-migrainosus/",
    "stem": "Adolescente con migraña conocida y ataque debilitante típico salvo duración e intensidad, de 80 horas continuas. No hay sobreuso de medicación ni una causa secundaria. ¿Qué complicación presenta?",
    "options": [
      "Aura típica sin cefalea",
      "Cefalea en racimos",
      "Estado migrañoso",
      "Cefalea tensional"
    ]
  },
  {
    "originalId": "febrero-2025:40",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La combinación de enfermedad respiratoria recurrente, deposiciones grasas y mal crecimiento orienta a fibrosis quística con insuficiencia pancreática exocrina. Corresponde investigarla con determinación de cloruro en sudor.",
    "o": {
      "A": "El asma puede causar sibilancias, pero no explica bien la esteatorrea ni el deterioro nutricional.",
      "B": "La aspiración puede provocar síntomas respiratorios recurrentes, pero no explica la mala digestión de grasas.",
      "D": "Algunas inmunodeficiencias producen infecciones y diarrea crónica. Las deposiciones aceitosas junto con el patrón respiratorio orientan primero a fibrosis quística."
    },
    "src": "Sociedad Argentina de Pediatría · Guía de diagnóstico y tratamiento de pacientes con fibrosis quística, actualización 2021",
    "src_url": "https://sap.org.ar/docs/pdf/consensos_guia-de-diagnostico-y-tratamiento-de-pacientes-con-fibrosis-quistica-actualizacion-114.pdf",
    "stem": "Un nene de 3 años tiene episodios respiratorios recurrentes con tos y sibilancias, escaso aumento de peso y deposiciones voluminosas, aceitosas y malolientes. ¿Qué enfermedad explica mejor el conjunto?",
    "options": [
      "Asma de difícil control",
      "Reflujo gastroesofágico con aspiraciones",
      "Fibrosis quística",
      "Inmunodeficiencia primaria"
    ]
  },
  {
    "originalId": "febrero-2025:41",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La dosis de BCG documentada en el carnet se considera válida aunque no haya cicatriz. La ausencia de cicatriz no demuestra pérdida de protección ni justifica repetir la vacuna.",
    "o": {
      "A": "La revacunación por ausencia de cicatriz no está indicada si hay constancia de aplicación.",
      "B": "La PPD sirve para evaluar infección tuberculosa en contextos indicados. No verifica la validez de una dosis documentada.",
      "C": "La serología no permite certificar la protección conferida por BCG ni está indicada para esta decisión."
    },
    "src": "Ministerio de Salud de la Nación · Resolución 195/2007, eliminación del refuerzo de BCG",
    "src_url": "https://www.argentina.gob.ar/normativa/nacional/125834/texto",
    "stem": "Un niño sano de 5 años tiene una dosis de BCG registrada en el carnet, sin cicatriz visible, síntomas ni contacto conocido con tuberculosis. ¿Qué le explicás a la familia?",
    "options": [
      "Corresponde revacunarlo hoy",
      "Necesita una PPD antes de decidir si repetir la BCG",
      "Necesita una serología para comprobar que la vacuna lo protege",
      "La dosis documentada es válida y no requiere revacunación"
    ]
  },
  {
    "originalId": "febrero-2025:42",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La quimioterapia reciente con neutrófilos de 200/µl convierte la fiebre en una emergencia por riesgo de infección invasiva. Corresponde evaluación inmediata y antibiótico empírico oportuno aunque inicialmente se vea compensada.",
    "o": {
      "A": "Dos días de fiebre por sí solos no definen el riesgo de infección invasiva que implica la neutropenia grave.",
      "B": "Los vómitos ya resueltos requieren valorar hidratación, pero no explican por sí solos ese riesgo infeccioso.",
      "D": "La cefalea debe evaluarse, especialmente si hay alteración de conciencia o signos meníngeos. Una cefalea leve aislada no determina el circuito de neutropenia febril."
    },
    "src": "Royal Children’s Hospital Melbourne · Fever and suspected or confirmed neutropenia, criterios y manejo urgente",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/febrile_neutropenia/",
    "stem": "Una niña de 3 años consulta por fiebre de 39 °C, cefalea leve y vómitos ya resueltos. Está alerta y sin signos meníngeos. ¿Cuál de estos datos, si se confirma, obliga a activar de inmediato el manejo de neutropenia febril?",
    "options": [
      "La fiebre empezó hace dos días",
      "Vomita sólo al inicio de los episodios febriles",
      "Recibió quimioterapia hace una semana y tiene 200 neutrófilos/µl",
      "Tiene cefalea leve sin focalidad"
    ]
  },
  {
    "originalId": "febrero-2025:43",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Primero hay que estimar la gravedad de las pérdidas y la perfusión mediante estado general, diuresis, mucosas, frecuencia cardíaca, pulsos y relleno capilar. Esa valoración permite elegir vía y urgencia de la reposición.",
    "o": {
      "A": "La rehidratación oral es apropiada en muchos niños, pero la vía y el seguimiento dependen del estado de hidratación y de la tolerancia oral.",
      "B": "El estudio de materia fecal se reserva para situaciones específicas. No determina si el niño necesita reanimación o rehidratación inmediata.",
      "D": "Tratar sólo el dolor no corrige la pérdida de agua y electrolitos ni permite reconocer shock."
    },
    "src": "NICE CG84 · Gastroenteritis en menores de 5 años, tabla 1 de deshidratación clínica y shock",
    "src_url": "https://www.nice.org.uk/guidance/cg84/resources/diarrhoea-and-vomiting-caused-by-gastroenteritis-in-under-5s-diagnosis-and-management-975688889029",
    "stem": "Un nene de 4 años consulta por vómitos y diarrea acuosa de 48 horas. Está despierto y tiene cólicos, sin sangre en las heces, dolor localizado ni defensa. ¿Qué evaluación priorizás antes de elegir la vía de rehidratación?",
    "options": [
      "Indicar hidratación oral y citarlo mañana sin evaluar la perfusión",
      "Solicitar coprocultivo de rutina",
      "Evaluar hidratación y perfusión con examen clínico, signos vitales y diuresis",
      "Administrar un antiespasmódico y esperar la respuesta"
    ]
  },
  {
    "originalId": "febrero-2025:44",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La pérdida es de 150 g sobre 3.200 g, aproximadamente 4,7 %. En una recién nacida sana con buena transferencia observada, diuresis y deposiciones acordes a la edad, corresponde continuar el pecho a demanda y controlar la evolución del peso y las tomas.",
    "o": {
      "A": "No hay deshidratación, mala transferencia ni otra indicación clínica de suplementar con fórmula.",
      "B": "En una recién nacida de término asintomática, de peso adecuado y sin factores de riesgo, este descenso ponderal aislado no indica glucemia de rutina.",
      "C": "Ya se observó una toma eficaz. Suspender el pecho a la espera de otra evaluación interrumpiría innecesariamente la alimentación."
    },
    "src": "Academy of Breastfeeding Medicine · Protocolo clínico 3, suplementación del recién nacido de término sano",
    "src_url": "https://www.bfmed.org/assets/DOCUMENTS/PROTOCOLS/3-supplementation-protocol-english.pdf",
    "stem": "Zoe nació de término con peso adecuado de 3.200 g y a las 36 horas pesa 3.050 g. Está alerta, sin factores de riesgo de hipoglucemia, con diuresis y deposiciones acordes a su edad. Observás una toma con buen agarre y deglución. ¿Qué plan alimentario indicás?",
    "options": [
      "Agregar fórmula después de cada toma",
      "Suspender las tomas hasta medir la glucemia",
      "Suspender la lactancia hasta repetir la evaluación de agarre",
      "Continuar lactancia materna exclusiva a demanda con seguimiento habitual"
    ]
  },
  {
    "originalId": "febrero-2025:45",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La mucosa traqueal normal está revestida por epitelio cilíndrico pseudoestratificado ciliado. Las células caliciformes producen moco y los cilios lo desplazan hacia la faringe.",
    "o": {
      "A": "El epitelio plano simple facilita el intercambio, por ejemplo en alvéolos, pero no es el revestimiento traqueal normal.",
      "B": "El epitelio cúbico simple aparece en segmentos pequeños de la vía aérea y en túbulos renales. No presenta la arquitectura traqueal característica.",
      "D": "El epitelio de transición o urotelio permite distensión en las vías urinarias."
    },
    "src": "Universidad Carolina, Facultad de Medicina de Pilsen · Special histology, sección Trachea",
    "src_url": "https://histologie.lfp.cuni.cz/wp-content/uploads/sites/2/2025/03/2_schemes_exam_histology_embryology_microscopic-anatomy_10_2018.pdf"
  },
  {
    "originalId": "febrero-2025:46",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "El infiltrado mononuclear con macrófagos y linfocitos, a menudo acompañado de células plasmáticas, es característico. Puede coexistir con destrucción tisular y reparación por fibrosis.",
    "o": {
      "A": "El predominio de neutrófilos es típico de inflamación aguda, aunque pueden persistir en algunos procesos crónicos activos.",
      "C": "El tejido de granulación expresa reparación. No define por sí solo el tipo de infiltrado que caracteriza a la inflamación crónica.",
      "D": "Los eosinófilos pueden predominar en alergias o parasitosis, pero no son la característica general de este patrón."
    },
    "src": "Robbins Basic Pathology · Inflamación y reparación, características morfológicas de la inflamación crónica",
    "src_url": "https://elsevier-elibrary.com/contents/fullcontent/58994/epubcontent_v2/OEBPS/B9781437717815000027.htm"
  },
  {
    "originalId": "febrero-2025:47",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En la enteropatía celíaca con lesión vellositaria son característicos la atrofia de las vellosidades, la hiperplasia de criptas y el aumento de linfocitos intraepiteliales. El resultado se interpreta junto con serología y exposición al gluten.",
    "o": {
      "A": "El aumento de células caliciformes aislado no identifica la enteropatía por gluten.",
      "B": "Los granulomas orientan a otras causas, entre ellas enfermedad de Crohn o infecciones.",
      "D": "El depósito extracelular de amiloide corresponde a amiloidosis, no a la lesión duodenal característica de la celiaquía."
    },
    "src": "British Society of Gastroenterology 2026 · Diagnóstico de enfermedad celíaca, recomendación 5",
    "src_url": "https://doi.org/10.1136/gutjnl-2025-337747"
  },
  {
    "originalId": "febrero-2025:48",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La adenopatía indolora y las células de Reed-Sternberg en un fondo inflamatorio, con expresión de CD30 y CD15, orientan al linfoma de Hodgkin clásico. Importan la arquitectura y el inmunofenotipo, ya que pueden verse células similares en otras entidades.",
    "o": {
      "B": "Los linfomas no Hodgkin comprenden diversas neoplasias linfoides. El conjunto morfológico e inmunofenotípico descrito favorece Hodgkin clásico.",
      "C": "Una metástasis de carcinoma mostraría células neoplásicas con diferenciación epitelial, habitualmente positivas para citoqueratinas.",
      "D": "La tuberculosis ganglionar suele producir inflamación granulomatosa, a menudo con necrosis caseosa."
    },
    "src": "National Cancer Institute · Hodgkin Lymphoma Treatment (PDQ), clasificación celular e inmunofenotipo",
    "src_url": "https://www.cancer.gov/types/lymphoma/hp/adult-hodgkin-treatment-pdq",
    "stem": "Un paciente tiene una adenopatía cervical indolora y progresiva. La biopsia excisional muestra células de Reed-Sternberg CD30 positivas, CD15 positivas y CD45 negativas, dispersas en un fondo inflamatorio mixto. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:49",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La acolia indica que llega poco pigmento biliar al intestino. La coluria y la bilirrubina directa elevada confirman un patrón colestásico. A esta edad es prioritario descartar atresia biliar mediante evaluación especializada urgente.",
    "o": {
      "A": "La hemólisis produce sobre todo hiperbilirrubinemia indirecta. Un Coombs negativo no excluye toda hemólisis, pero ésta no explica la acolia.",
      "C": "La ictericia fisiológica es de predominio indirecto y no causa deposiciones acólicas.",
      "D": "La deficiencia grave de UGT1A1 causa hiperbilirrubinemia no conjugada, sin el patrón obstructivo del caso."
    },
    "src": "American Academy of Pediatrics 2025 · Identifying Infants With Biliary Atresia by 2–4 Weeks of Life",
    "src_url": "https://publications.aap.org/pediatrics/article/155/3/e2024070077/201020/",
    "stem": "Un lactante de 3 semanas tiene ictericia persistente, orina oscura y deposiciones blancas. La bilirrubina directa es de 4 mg/dl y el Coombs directo es negativo. ¿Cuál de estas causas es prioritario descartar?",
    "options": [
      "Enfermedad hemolítica",
      "Obstrucción biliar por atresia de vías biliares",
      "Ictericia fisiológica",
      "Síndrome de Crigler-Najjar tipo I"
    ]
  },
  {
    "originalId": "febrero-2025:50",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La aspirina acetila de manera irreversible la COX-1 plaquetaria y disminuye la formación de tromboxano A₂. El efecto persiste durante la vida de la plaqueta afectada.",
    "o": {
      "B": "El ibuprofeno ocupa el sitio catalítico de forma reversible.",
      "C": "El celecoxib inhibe preferentemente COX-2 y no reproduce la acetilación irreversible de COX-1 plaquetaria.",
      "D": "El paracetamol tiene acción analgésica y antipirética y no produce el efecto antiagregante irreversible característico de la aspirina."
    },
    "src": "American College of Cardiology 2026 · Antiplatelet Therapy in the Management of Atherosclerotic Cardiovascular Disease, farmacología de aspirina",
    "src_url": "https://www.jacc.org/doi/10.1016/j.jacc.2026.05.037"
  },
  {
    "originalId": "febrero-2025:51",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La carga de yodo inhibe transitoriamente la organificación y la síntesis hormonal por el efecto Wolff-Chaikoff. Si la tiroides no escapa de ese efecto, puede aparecer hipotiroidismo primario con TSH alta y T4 libre baja.",
    "o": {
      "A": "La recaptación aumentada de hormonas tiroideas no explica la inhibición de la síntesis causada por la carga de yodo.",
      "C": "El bloqueo del receptor de TSH no es el mecanismo farmacológico característico de la amiodarona.",
      "D": "La amiodarona también disminuye la conversión de T4 a T3. Esto puede bajar la T3 aun con eutiroidismo y no explica por sí solo el patrón de TSH marcadamente alta con T4 libre baja."
    },
    "src": "European Thyroid Association · Guidelines for the Management of Amiodarone-Associated Thyroid Dysfunction, hipotiroidismo manifiesto",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5869486/",
    "stem": "Un paciente tratado con amiodarona desde hace seis meses presenta intolerancia al frío, bradicardia, TSH de 28 mUI/l y T4 libre baja. ¿Qué mecanismo tiroideo explica mejor el hipotiroidismo primario manifiesto?",
    "options": [
      "Aumento de la recaptación de T3 y T4",
      "Falta de escape a la inhibición de la síntesis hormonal por exceso de yodo",
      "Bloqueo de los receptores de TSH",
      "Disminución aislada de la conversión periférica de T4 a T3"
    ]
  },
  {
    "originalId": "febrero-2025:52",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "A las seis horas la concentración puede interpretarse con el nomograma según la hora de ingesta. Si alcanza o supera la línea de tratamiento, corresponde iniciar N-acetilcisteína. En este caso el resultado estará disponible antes de las ocho horas.",
    "o": {
      "A": "La ipecacuana no tiene un rol en la descontaminación de rutina y provocar vómitos puede causar daño.",
      "C": "El carbón activado aislado no guía ni reemplaza el antídoto. A las seis horas, en una ingesta convencional sin absorción retardada, no es la prioridad.",
      "D": "El lavado gástrico no está indicado de rutina y no modifica la necesidad de estratificar el riesgo de hepatotoxicidad."
    },
    "src": "Dart y cols. · Management of Acetaminophen Poisoning in the US and Canada, consenso 2023, ingesta aguda de hora conocida",
    "src_url": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808062",
    "stem": "Un adulto de 60 kg ingirió 10 g de paracetamol de liberación inmediata en una sola toma hace exactamente seis horas. Está alerta, sin coingestas. La concentración plasmática se informa en 30 minutos. ¿Cuál es la conducta más adecuada?",
    "options": [
      "Inducir el vómito con ipecacuana",
      "Medir paracetamol ahora e iniciar N-acetilcisteína si el valor alcanza o supera la línea de tratamiento del nomograma",
      "Administrar únicamente carbón activado",
      "Realizar lavado gástrico"
    ]
  },
  {
    "originalId": "febrero-2025:53",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La broncorrea y la bradicardia son manifestaciones muscarínicas. La atropina bloquea esos receptores y se titula según la respuesta respiratoria, junto con aspiración de secreciones y soporte ventilatorio cuando corresponde.",
    "o": {
      "B": "La naloxona revierte opioides. La miosis aislada no explica el conjunto de broncorrea, sialorrea y exposición a un organofosforado.",
      "C": "El flumazenil antagoniza benzodiacepinas y no trata el síndrome colinérgico.",
      "D": "La pralidoxima puede complementar a la atropina al reactivar la acetilcolinesterasa y mejorar el compromiso nicotínico. No sustituye a la atropina para el control inmediato de la broncorrea."
    },
    "src": "Ministerio de Salud de Neuquén · Formulario terapéutico provincial, intoxicación con organofosforados",
    "src_url": "https://salud.neuquen.gob.ar/wp-content/uploads/2024/09/Formulario-Terapeutico-de-Medicamentos-de-la-Provincia-de-Neuquen-Enero-2020-copia.pdf",
    "stem": "Tras exposición accidental a un insecticida organofosforado, un trabajador presenta miosis, bradicardia, sialorrea y broncorrea profusa. Mientras se asegura la ventilación, ¿qué fármaco se titula para controlar de inmediato las secreciones bronquiales?"
  },
  {
    "originalId": "febrero-2025:54",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El clonus y la hiperreflexia junto con diaforesis y agitación tras una interacción serotoninérgica orientan a toxicidad serotoninérgica. Se suspenden los agentes causales, se brinda sostén y se titula una benzodiacepina para controlar la agitación y la actividad muscular.",
    "o": {
      "A": "El carbón activado no controla el clonus ni la agitación. Su posible uso depende de la ingesta, del tiempo transcurrido y de la seguridad de la vía aérea.",
      "B": "La naloxona trata la depresión respiratoria por opioides, que no explica este cuadro de hiperactividad neuromuscular.",
      "D": "La fisostigmina puede considerarse en ciertos síndromes antimuscarínicos. La diaforesis y el clonus favorecen un síndrome serotoninérgico."
    },
    "src": "Austin Clinical Toxicology Service · Serotonin (5HT) Toxicity, manejo de la excitación neuromuscular",
    "src_url": "https://www.austin.org.au/Assets/Files/Serotonin%20Toxicity%20Guidelines.March2024.pdf",
    "stem": "Un adulto que usa sertralina comienza tramadol y desarrolla agitación, diaforesis, hiperreflexia y clonus inducible. Está ventilando adecuadamente, sin hipertermia grave. Además de suspender ambos fármacos y dar sostén, ¿cuál de estas opciones ayuda a controlar la agitación y el clonus?"
  },
  {
    "originalId": "febrero-2025:55",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La aldosterona elevada pese a una renina suprimida orienta a secreción autónoma. La retención de sodio favorece hipertensión y el aumento de la excreción renal de potasio e hidrogeniones explica la hipopotasemia y la alcalosis.",
    "o": {
      "B": "La estenosis renal suele activar la renina y producir hiperaldosteronismo secundario, a diferencia del patrón analítico del caso.",
      "C": "El exceso de cortisol puede tener efectos mineralocorticoides, pero no explica la secreción elevada de aldosterona con renina suprimida.",
      "D": "Un feocromocitoma produce exceso de catecolaminas y no suele causar esta combinación de aldosterona alta, renina suprimida y pérdida renal de potasio."
    },
    "src": "Endocrine Society 2025 · Primary Aldosteronism, interpretación de aldosterona y renina",
    "src_url": "https://www.sochob.cl/web1/wp-content/uploads/2025/08/Primary-Aldosteronism-An-Endocrine-Society-Clinical-Practice-Guideline.pdf",
    "stem": "Un hombre de 60 años con hipertensión, hipopotasemia espontánea y alcalosis metabólica es estudiado después de corregir el potasio y revisar la medicación. La aldosterona plasmática está elevada y la renina, suprimida. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Aldosteronismo primario",
      "Estenosis de la arteria renal",
      "Síndrome de Cushing",
      "Feocromocitoma"
    ]
  },
  {
    "originalId": "febrero-2025:56",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La cirrosis, la desorientación y la asterixis tras varios días de constipación sugieren encefalopatía hepática manifiesta. Es un diagnóstico clínico: se buscan precipitantes y otras causas de alteración del sensorio. La asterixis aislada no es específica.",
    "o": {
      "B": "La meningitis viral suele acompañarse de cefalea, fiebre o signos meníngeos. Aquí el patrón y el precipitante apuntan a una causa metabólica.",
      "C": "La encefalitis herpética puede causar confusión, pero la fiebre, las convulsiones o la focalidad aumentarían la sospecha. El caso aporta un contexto más típico de encefalopatía hepática.",
      "D": "La infiltración meníngea suele tener evolución subaguda y déficits multifocales. No explica tan bien este deterioro fluctuante asociado con constipación."
    },
    "src": "American College of Gastroenterology · Guía clínica de encefalopatía hepática, 2026",
    "src_url": "https://doi.org/10.14309/AJG.0000000000003899",
    "stem": "Un hombre con cirrosis presenta desorientación fluctuante y asterixis bilateral después de cinco días sin evacuar. Está afebril, sin meningismo ni focalidad. La glucemia, el sodio y la función renal no explican el cuadro y no recibió sedantes. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:57",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Las exacerbaciones moderadas pese a LABA/LAMA y los eosinófilos de 350/µl favorecen agregar un corticoide inhalado y mantener ambos broncodilatadores. En este escalón GOLD utiliza un umbral orientativo de 100 eosinófilos/µl.",
    "o": {
      "A": "Ya recibe la dosis de mantenimiento indicada y se comprobó la técnica. Aumentarla por encima de la recomendada no es la estrategia de escalada.",
      "C": "La teofilina tiene un margen terapéutico estrecho y no es el agregado preferido para prevenir exacerbaciones en este perfil.",
      "D": "La oxigenoterapia crónica se decide por hipoxemia persistente en estabilidad. No reemplaza la escalada inhalatoria y aquí la saturación es normal."
    },
    "src": "GOLD 2027 · Informe publicado en noviembre de 2026, figura 3.9, tratamiento de seguimiento",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.0-15Nov2026_WMV.pdf",
    "stem": "Un paciente con EPOC tiene dos exacerbaciones moderadas en un año pese a buena adherencia y técnica con LABA/LAMA a dosis de mantenimiento. En estabilidad tiene 350 eosinófilos/µl y saturación de 96 % en aire ambiente, sin antecedentes de neumonías recurrentes. ¿Cómo ajustás el tratamiento inhalatorio para prevenir nuevas exacerbaciones?"
  },
  {
    "originalId": "febrero-2025:58",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "En sífilis primaria de duración conocida, el algoritmo argentino indica penicilina G benzatínica 2.400.000 UI intramusculares. La penicilina trata la infección materna y previene la transmisión congénita.",
    "o": {
      "B": "La doxiciclina no es el esquema recomendado para tratar la sífilis durante el embarazo.",
      "C": "La azitromicina no brinda tratamiento fetal confiable y existe resistencia de T. pallidum a macrólidos.",
      "D": "La ceftriaxona no sustituye al esquema de elección durante el embarazo. Si hay alergia verdadera a penicilina se evalúa desensibilización."
    },
    "src": "Ministerio de Salud de la Nación · ETMI-Plus, algoritmo de tratamiento de sífilis en la persona gestante",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/etmi_-plus_algoritmos_d_diag_y_trat_ip_vih_sifilis_vhb_y_chagas_2662024_0.pdf",
    "stem": "Una embarazada tiene un chancro compatible con sífilis primaria, VDRL reactiva y prueba treponémica positiva. No tiene alergia a penicilina. Según el algoritmo nacional argentino, ¿qué fármaco y vía corresponden?"
  },
  {
    "originalId": "febrero-2025:59",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Un cultivo de esputo positivo con identificación del complejo M. tuberculosis confirma bacteriológicamente la enfermedad pulmonar. En la evaluación inicial se priorizan las pruebas moleculares rápidas cuando están disponibles, sin esperar el resultado del cultivo para actuar.",
    "o": {
      "A": "La serología de anticuerpos no confirma enfermedad tuberculosa activa.",
      "B": "Los granulomas orientan a tuberculosis, pero sin identificación del agente también son compatibles con otras causas.",
      "D": "La PPD refleja sensibilización inmunitaria y puede ser positiva en infección latente. No distingue por sí sola infección de enfermedad activa."
    },
    "src": "Ministerio de Salud de la Nación · Pautas técnicas de tuberculosis en la Argentina, quinta edición, diagnóstico bacteriológico",
    "src_url": "https://panel.aam.org.ar/img_up/24042026.0.pdf",
    "stem": "Un joven tiene tos productiva, fiebre, sudoración nocturna y pérdida de peso. La radiografía muestra infiltrados apicales y la PPD mide 15 mm. ¿Cuál de estos resultados confirma bacteriológicamente tuberculosis pulmonar activa?",
    "options": [
      "Serología positiva de anticuerpos contra tuberculosis",
      "Granulomas en biopsia ganglionar sin identificación microbiológica",
      "Cultivo de esputo positivo con identificación del complejo Mycobacterium tuberculosis",
      "PPD de 15 mm"
    ]
  },
  {
    "originalId": "febrero-2025:60",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La respuesta se evalúa comparando títulos cuantitativos de la misma prueba no treponémica, idealmente en el mismo laboratorio. Con VDRL basal de 1:64, una caída a 1:16 equivale a dos diluciones, un descenso de cuatro veces.",
    "o": {
      "A": "FTA-Abs es treponémica y puede permanecer reactiva aun después de tratamiento exitoso.",
      "B": "TPHA también es treponémica. La persistencia de anticuerpos no demuestra fracaso terapéutico.",
      "D": "El inmunoblot detecta anticuerpos treponémicos y no permite vigilar la respuesta mediante los títulos cuantitativos recomendados."
    },
    "src": "Ministerio de Salud de la Nación · Abordaje de la sífilis en personas adultas, seguimiento serológico con pruebas no treponémicas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/04/abordaje_de_la_sifilis_en_personas_adultas_2662024_0.pdf",
    "stem": "Un hombre con sífilis secundaria tuvo VDRL basal de 1:64 y prueba treponémica positiva. Recibió penicilina G benzatínica. ¿Qué estudio pedís para comparar la respuesta serológica con su título basal?",
    "options": [
      "FTA-Abs",
      "TPHA",
      "VDRL cuantitativa",
      "Inmunoblot treponémico"
    ]
  },
  {
    "originalId": "febrero-2025:61",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "El dolor isquémico con elevación del ST en las derivaciones contiguas DII, DIII y aVF localiza la lesión en la cara inferior y obliga a activar la evaluación para reperfusión.",
    "o": {
      "B": "La angina inestable no explica una elevación persistente y territorial del ST en este contexto.",
      "C": "En la pericarditis la elevación del ST suele ser difusa y el dolor, pleurítico o posicional.",
      "D": "La embolia pulmonar puede provocar dolor y alteraciones de sobrecarga derecha, pero no explica tan bien este patrón regional con irradiación al brazo."
    },
    "src": "Sociedad Argentina de Cardiología · Consenso de infarto agudo de miocardio con elevación del segmento ST",
    "src_url": "https://sae-emergencias.org.ar/wp-content/uploads/2021/07/Consenso-SCA-CEST.-SAC-2020.pdf"
  },
  {
    "originalId": "febrero-2025:62",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La proteinuria con hematuria sugiere lesión glomerular. En una paciente con LES, edema e hipertensión hay que cuantificar la proteinuria, medir función renal y examinar el sedimento en busca de acantocitos o cilindros hemáticos.",
    "o": {
      "B": "La glucosuria se relaciona con hiperglucemia, fármacos o disfunción tubular y no indica por sí sola glomerulonefritis.",
      "C": "La cetonuria refleja el metabolismo de cuerpos cetónicos, por ejemplo durante ayuno o descompensación diabética.",
      "D": "Los cilindros hialinos aislados son inespecíficos y pueden aparecer incluso después del ejercicio o con orina concentrada."
    },
    "src": "KDIGO 2024 · Guía de nefritis lúpica, figura 1, evaluación del compromiso renal",
    "src_url": "https://kdigo.org/wp-content/uploads/2024/01/KDIGO-2024-Lupus-Nephritis-Guideline.pdf"
  },
  {
    "originalId": "febrero-2025:63",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Tras el criterio de entrada de ANA positivos, se requiere al menos una manifestación clínica y una suma de 10 puntos o más. En cada dominio se cuenta sólo el criterio de mayor peso y se descartan manifestaciones mejor explicadas por otra causa.",
    "o": {
      "A": "La clasificación no exige cuatro criterios inmunológicos. Sin manifestaciones clínicas no se cumple el requisito.",
      "B": "Los ANA habilitan la aplicación de los criterios, pero por sí solos no alcanzan para clasificar LES.",
      "D": "Los anti-ADN de doble cadena pueden sumar puntos, pero no son obligatorios si se alcanza el umbral por otros criterios."
    },
    "src": "EULAR/ACR 2019 · Criterios de clasificación de lupus eritematoso sistémico, figura 2",
    "src_url": "https://ard.bmj.com/content/annrheumdis/78/9/1151.full.pdf?with-ds=yes",
    "stem": "Según EULAR/ACR 2019, una vez cumplido el criterio de entrada de ANA positivos y excluidas explicaciones más probables, ¿qué se requiere para clasificar lupus sistémico?",
    "options": [
      "Cuatro criterios inmunológicos",
      "ANA aislado",
      "Al menos un criterio clínico y diez o más puntos ponderados",
      "Anti-DNA obligatorio"
    ]
  },
  {
    "originalId": "febrero-2025:64",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La confusión, la ataxia y el trastorno oculomotor en una persona con consumo crónico de alcohol sugieren encefalopatía de Wernicke. Ante la sospecha se administra tiamina parenteral de inmediato para limitar el daño neurológico.",
    "o": {
      "A": "La naloxona revierte la depresión respiratoria por opioides y no corrige el déficit de vitamina B1.",
      "C": "La glucosa por sí sola no trata Wernicke. Si hay hipoglucemia se corrige de inmediato y se administra tiamina cuanto antes.",
      "D": "El flumazenil antagoniza benzodiacepinas. No repone tiamina ni trata el síndrome neurológico descrito."
    },
    "src": "NICE CG100 · Complicaciones físicas por consumo de alcohol, recomendación 1.2.1.4",
    "src_url": "https://www.nice.org.uk/guidance/cg100/resources/alcoholuse-disorders-diagnosis-and-management-of-physical-complications-pdf-35109322251973"
  },
  {
    "originalId": "febrero-2025:65",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Los macroovalocitos, la hipersegmentación de neutrófilos y la respuesta reticulocitaria baja orientan a anemia megaloblástica. La neuropatía aumenta la sospecha de déficit de B12. Se miden B12 y folato, sin demorar el tratamiento de un déficit de B12 con compromiso neurológico.",
    "o": {
      "A": "La serología para VIH puede indicarse según los antecedentes, pero no identifica directamente la carencia sugerida por el frotis.",
      "B": "La punción lumbar no es el estudio inicial de una polineuropatía acompañada de anemia megaloblástica.",
      "D": "La colonoscopia puede indicarse por otros motivos, pero no confirma el déficit de cobalamina o folato."
    },
    "src": "Manual MSD profesional · Anemias macrocíticas megaloblásticas, evaluación de vitamina B12 y folato",
    "src_url": "https://www.msdmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/megaloblastic-macrocytic-anemias?autoredirectid=37881",
    "stem": "Un adulto de 56 años presenta astenia, glositis, parestesias y pérdida de sensibilidad vibratoria en los pies. Tiene Hb de 9 g/dl, VCM de 112 fl, reticulocitos bajos, macroovalocitos y neutrófilos hipersegmentados. ¿Qué determinación corresponde pedir inicialmente?"
  },
  {
    "originalId": "febrero-2025:66",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "El dolor torácico abrupto irradiado al dorso exige descartar disección aórtica. La hipertensión aumenta el riesgo y la subluxación del cristalino orienta a una posible enfermedad hereditaria del tejido conectivo con compromiso aórtico.",
    "o": {
      "B": "El infarto también es una emergencia, pero el inicio brusco con irradiación dorsal y la posible aortopatía hacen más sugestiva una disección.",
      "C": "El tromboembolismo pulmonar suele acompañarse de disnea, taquipnea o dolor pleurítico. No se describe un contexto tromboembólico.",
      "D": "En pericarditis suele predominar dolor pleurítico o posicional. La combinación de dolor súbito dorsal y predisposición aórtica apunta a otro diagnóstico."
    },
    "src": "ACC/AHA 2022 · Guía de enfermedad aórtica, presentación y evaluación de síndromes aórticos agudos",
    "src_url": "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001106"
  },
  {
    "originalId": "febrero-2025:67",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "Entre los tipos enumerados, el carcinoma anaplásico tiene el peor pronóstico global. Es indiferenciado, crece rápidamente e invade estructuras cervicales, con riesgo de compromiso de la vía aérea y metástasis tempranas.",
    "o": {
      "A": "El carcinoma papilar suele ser diferenciado y de evolución más favorable, especialmente cuando está localizado.",
      "B": "El folicular puede diseminarse por vía hematógena, pero en conjunto tiene mejor pronóstico que el anaplásico.",
      "C": "El medular se origina en las células C y su pronóstico depende del estadio. En general no tiene la evolución fulminante típica del anaplásico."
    },
    "src": "National Cancer Institute · Thyroid Cancer Treatment (PDQ), carcinoma anaplásico y pronóstico",
    "src_url": "https://www.cancer.gov/types/thyroid/hp/thyroid-treatment-pdq"
  },
  {
    "originalId": "febrero-2025:68",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "El salbutamol estimula receptores beta₂ y relaja rápidamente el músculo liso bronquial. En una exacerbación asmática con sibilancias trata el componente de broncoespasmo. El plan de control del asma debe incluir tratamiento antiinflamatorio.",
    "o": {
      "A": "En el derrame pleural el líquido ocupa el espacio pleural y no se elimina con broncodilatación.",
      "C": "El neumotórax a tensión causa compromiso mecánico y circulatorio y requiere descompresión urgente.",
      "D": "El edema glótico obstruye la vía aérea superior. El salbutamol no resuelve esa obstrucción ni reemplaza la adrenalina intramuscular si hay anafilaxia."
    },
    "src": "GINA 2026 · Summary Guide, broncodilatadores inhalados de acción corta y manejo de exacerbaciones",
    "src_url": "https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf",
    "stem": "¿En cuál de estos escenarios el salbutamol inhalado alivia rápidamente el broncoespasmo?",
    "options": [
      "Derrame pleural",
      "Exacerbación de asma con sibilancias",
      "Neumotórax a tensión",
      "Edema de glotis como único tratamiento"
    ]
  },
  {
    "originalId": "febrero-2025:69",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "El contacto con agua dulce que puede estar contaminada con orina animal, seguido de fiebre, mialgias intensas e ictericia, orienta a leptospirosis. La ictericia obliga a evaluar gravedad, incluida la función renal.",
    "o": {
      "B": "Una hepatitis viral puede causar ictericia, pero la exposición cutaneomucosa durante el canotaje y las mialgias intensas favorecen leptospirosis.",
      "C": "La fiebre tifoidea se asocia a ingestión de agua o alimentos contaminados. La combinación clínica descrita es menos característica.",
      "D": "La malaria se transmite por mosquitos en áreas con transmisión. La inmersión en agua dulce no es su vía de adquisición."
    },
    "src": "Ministerio de Salud de la Nación · Leptospirosis, transmisión, síntomas y formas graves",
    "src_url": "https://www.argentina.gob.ar/salud/glosario/leptospirosis"
  },
  {
    "originalId": "febrero-2025:70",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En insuficiencia cardíaca sintomática con FEVI reducida, la espironolactona disminuye mortalidad y hospitalizaciones. El filtrado mayor de 30 ml/min/1,73 m² y el potasio menor de 5 mmol/l permiten iniciarla con control posterior de ambos.",
    "o": {
      "A": "La dosis de diurético de asa se ajusta a la congestión. Intensificarla en un paciente euvolémico no aporta el beneficio pronóstico buscado.",
      "B": "La digoxina puede reducir internaciones en pacientes seleccionados, pero no demostró reducir la mortalidad.",
      "D": "El trasplante se considera en insuficiencia avanzada refractaria tras evaluación especializada. Aquí aún falta un tratamiento farmacológico con beneficio pronóstico."
    },
    "src": "AHA/ACC/HFSA · Guía de insuficiencia cardíaca, sección 7.3.3, antagonistas mineralocorticoides",
    "src_url": "https://www.jacc.org/guidelines/doi/10.1016/j.jacc.2021.12.012",
    "stem": "Un hombre de 65 años con FEVI de 30 % y síntomas NYHA III está estable y euvolémico. Recibe sacubitrilo/valsartán, carvedilol, dapagliflozina y furosemida. No recibe un antagonista mineralocorticoide. Filtrado estimado 56 ml/min/1,73 m² y potasio 4,3 mmol/l. ¿Qué intervención agregarías para reducir la mortalidad?"
  },
  {
    "originalId": "febrero-2025:71",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "Los iSGLT2 con beneficio demostrado reducen el riesgo de internación por insuficiencia cardíaca y favorecen el control glucémico mediante glucosuria. La indicación cardíaca se considera independientemente de la HbA1c.",
    "o": {
      "A": "Los IECA son útiles en determinadas indicaciones cardiovasculares y renales, pero no son hipoglucemiantes.",
      "B": "Los betabloqueantes con evidencia mejoran el pronóstico en insuficiencia cardíaca con FEVI reducida, pero no se usan para bajar la glucemia.",
      "C": "Los antagonistas mineralocorticoides tienen indicaciones cardíacas o renales específicas. No proporcionan el efecto hipoglucemiante buscado."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 9, tratamiento farmacológico en diabetes tipo 2 con insuficiencia cardíaca",
    "src_url": "https://doi.org/10.2337/dc26-s009",
    "stem": "Un hombre de 75 años con diabetes tipo 2 e insuficiencia cardíaca crónica confirmada está clínicamente estable. Tiene filtrado estimado de 65 ml/min/1,73 m². ¿Cuál de estas familias ofrece beneficio en insuficiencia cardíaca y además contribuye a bajar la glucemia?"
  },
  {
    "originalId": "febrero-2025:72",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La persona de 42 años reúne varios factores de alto riesgo de progresión: IMC de 37 kg/m², glucemia en ayunas superior a 110 mg/dl y HbA1c mayor de 6 %. En este perfil la ADA recomienda considerar metformina además de cambios de hábitos.",
    "o": {
      "A": "Con glucemia y HbA1c normales no se establece prediabetes por esos datos ni se describe el perfil de alto riesgo de la recomendación.",
      "B": "La diabetes tipo 1 ya establecida requiere insulina y no es el escenario de prevención de diabetes tipo 2.",
      "C": "La acidosis metabólica activa contraindica la metformina. Corresponde evaluar y tratar la causa de la acidosis."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 3, recomendación 3.7",
    "src_url": "https://doi.org/10.2337/dc26-s003",
    "stem": "Según ADA 2026, ¿en qué persona con prediabetes se justifica especialmente considerar metformina junto con cambios de hábitos?",
    "options": [
      "Adulto con glucemia y HbA1c normales",
      "Paciente con diabetes tipo 1 establecida",
      "Paciente con acidosis metabólica activa",
      "Persona de 42 años con IMC 37, HbA1c 6,2 % y glucemia en ayunas 116 mg/dL sin contraindicaciones"
    ]
  },
  {
    "originalId": "febrero-2025:73",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La epistaxis recurrente, las telangiectasias en sitios típicos y una malformación arteriovenosa visceral ya reúnen tres criterios de Curaçao para diagnóstico clínico definido. Una madre con diagnóstico confirmado aporta el criterio familiar.",
    "o": {
      "A": "La PTI causa sangrado por trombocitopenia, pero no explica las telangiectasias típicas ni una malformación arteriovenosa pulmonar.",
      "C": "Una vasculitis puede afectar varios órganos, pero este patrón vascular mucocutáneo y familiar favorece una malformación vascular hereditaria.",
      "D": "La crioglobulinemia suele manifestarse con púrpura palpable, artralgias o compromiso renal, no con este conjunto de malformaciones arteriovenosas."
    },
    "src": "GeneReviews · Hereditary Hemorrhagic Telangiectasia, diagnóstico clínico por criterios de Curaçao",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK1351/?report=printable",
    "stem": "Epistaxis recurrentes, telangiectasias en labios y lengua, malformación arteriovenosa pulmonar y madre afectada. ¿Cuál es el diagnóstico?",
    "options": [
      "Púrpura trombocitopénica idiopática (PTI)",
      "Síndrome de Rendu – Osler – Weber (telangiectasia hemorrágica hereditaria – THH)",
      "Vasculitis sistémica",
      "Crioglobulinemia mixta"
    ]
  },
  {
    "originalId": "febrero-2025:74",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La oligoartritis asimétrica de miembros inferiores después de una uretritis, con conjuntivitis y queratodermia blenorrágica, orienta a artritis reactiva. Una infección genitourinaria puede actuar como desencadenante aunque no haya diarrea previa.",
    "o": {
      "A": "La artritis reumatoidea suele comprometer en forma simétrica pequeñas articulaciones y no reúne típicamente esta secuencia posinfecciosa.",
      "B": "La espondilitis anquilosante explica dolor axial inflamatorio, pero no tan bien la oligoartritis tras uretritis con queratodermia.",
      "C": "La artritis psoriásica puede producir cambios ungueales y artritis periférica. La relación temporal con uretritis y la conjuntivitis acompañante favorecen artritis reactiva."
    },
    "src": "StatPearls · Reactive Arthritis, presentación articular y manifestaciones extraarticulares",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK499831/",
    "stem": "Un adulto de 33 años presentó uretritis por clamidia hace tres semanas y luego conjuntivitis. Ahora tiene artritis asimétrica de rodilla y tobillo y queratodermia blenorrágica en plantas. El líquido sinovial es inflamatorio, sin cristales, con cultivo negativo. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:75",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "Una HbA1c menor de 8 % no garantiza que se haya alcanzado la meta individual. Para muchos adultos no gestantes es razonable una meta menor de 7 %, con ajustes según preferencias, comorbilidades, riesgo de hipoglucemia y carga terapéutica.",
    "o": {
      "A": "Individualizar la meta según situación clínica, tratamiento y preferencias concuerda con la recomendación.",
      "B": "En muchos adultos no gestantes puede buscarse una HbA1c menor de 7 % si se alcanza de forma segura.",
      "C": "La fragilidad y el riesgo de hipoglucemia son motivos para considerar metas menos estrictas cuando los riesgos superan los beneficios."
    },
    "src": "ADA · Standards of Care in Diabetes 2026, sección 6, recomendaciones 6.3a y 6.5 sobre metas de HbA1c",
    "src_url": "https://doi.org/10.2337/dc26-s006",
    "stem": "Según la ADA 2026, ¿cuál de estas afirmaciones sobre las metas glucémicas en adultos no gestantes con diabetes tipo 2 es incorrecta?",
    "options": [
      "La meta de HbA1c se acuerda de manera individualizada",
      "Una HbA1c menor de 7 % es una meta razonable para muchos adultos si se alcanza de forma segura",
      "Se pueden considerar metas menos estrictas ante fragilidad o alto riesgo de hipoglucemia",
      "Una HbA1c menor de 8 % siempre indica que se alcanzó la meta individual"
    ]
  },
  {
    "originalId": "febrero-2025:76",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Una masa umbilical firme, irregular, fija y progresiva con pérdida de peso hace sospechar una metástasis umbilical de un tumor abdominal o pelviano. El aspecto orienta al nódulo de la hermana María José y requiere confirmación histológica y búsqueda del primario.",
    "o": {
      "A": "Un lipoma suele ser blando y móvil y no explica el síndrome constitucional.",
      "B": "Una hernia incarcerada puede ser irreductible, pero se espera un defecto de pared con contenido herniario. El crecimiento nodular irregular con pérdida de peso favorece neoplasia.",
      "D": "Un absceso suele ser doloroso, con calor, eritema o fluctuación. La evolución indolora durante meses lo hace menos probable."
    },
    "src": "Clinical Case Reports · Sister Mary Joseph nodule, presentación clínica de metástasis umbilical",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4736531/"
  },
  {
    "originalId": "febrero-2025:77",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La aparición de tenesmo, diarrea y sangrado durante la irradiación pelviana, con inflamación limitada al recto expuesto, orienta a proctitis actínica aguda.",
    "o": {
      "A": "La colitis ulcerosa también puede limitarse al recto, pero el inicio durante la irradiación y los hallazgos confinados al campo tratado favorecen una causa actínica.",
      "B": "La infección por C. difficile suele provocar diarrea y puede afectar segmentos más extensos. No explica tan bien la distribución ni el momento de aparición.",
      "D": "Un tumor rectal podría sangrar, pero aquí predomina inflamación difusa sin lesión focal y el inicio coincide con la radioterapia."
    },
    "src": "National Cancer Institute · Radiation Proctitis, síntomas y relación temporal con la radioterapia",
    "src_url": "https://www.cancer.gov/about-cancer/treatment/side-effects/radiation-proctitis",
    "stem": "Un hombre de 68 años recibe radioterapia pelviana por cáncer de próstata desde hace cuatro semanas. Presenta tenesmo, diarrea, moco y escasa sangre roja. La rectosigmoidoscopia muestra eritema y friabilidad difusos en el recto irradiado, sin masa ni lesiones proximales. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:78",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Con la glucemia en ayunas en meta y persistencia de hiperglucemia posprandial, la ADA recomienda considerar un agonista de GLP-1 antes de sumar insulina prandial. La liraglutida puede mejorar HbA1c y peso. Se reevalúa la dosis de insulina según las glucemias.",
    "o": {
      "A": "Subir la glargina cuando la glucemia en ayunas ya está en meta aumenta el riesgo de hipoglucemia sin corregir selectivamente los picos posprandiales.",
      "B": "La insulina prandial es una alternativa si el tratamiento incretínico no alcanza o no puede utilizarse, pero agrega riesgo de hipoglucemia y aumento de peso.",
      "D": "La insulina premezclada ofrece menor flexibilidad con las comidas y no aporta el beneficio ponderal buscado."
    },
    "src": "ADA 2026 · Standards of Care, sección 9, intensificación de la terapia inyectable combinada",
    "src_url": "https://ucsdim.com/wp-content/uploads/2026/01/ADA-Pharmacologic-Approach-to-Diabetes-2026-1.pdf",
    "stem": "Una mujer de 58 años con diabetes tipo 2 e IMC de 32 usa metformina y glargina titulada. En ayunas registra 95–120 mg/dl, pero después de las comidas llega a 250 mg/dl y su HbA1c es de 8,7 %. Desea bajar de peso, tiene acceso a un agonista de GLP-1 y no tiene contraindicaciones ni síntomas catabólicos. ¿Qué opción se prefiere antes de iniciar insulina prandial?",
    "options": [
      "Aumentar la glargina hasta normalizar las glucemias posprandiales",
      "Agregar directamente insulina rápida en todas las comidas",
      "Agregar liraglutida y reevaluar la dosis de insulina basal",
      "Reemplazar la glargina por insulina premezclada"
    ]
  },
  {
    "originalId": "febrero-2025:79",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La candidiasis mucocutánea desde la infancia, el hipoparatiroidismo y la insuficiencia suprarrenal primaria forman la tríada clásica del síndrome poliglandular autoinmune tipo 1. La PTH baja explica la hipocalcemia con fósforo alto.",
    "o": {
      "A": "Addison explica la hiperpigmentación y la alteración de sodio y potasio, pero no reúne por sí sola el hipoparatiroidismo y la candidiasis crónica.",
      "C": "La malabsorción puede producir hipocalcemia, pero habitualmente induce aumento compensador de PTH y no explica la ACTH alta con cortisol bajo.",
      "D": "El síndrome de Cushing implica exceso de cortisol, en sentido contrario al laboratorio.",
      "E": "El hipertiroidismo puede causar pérdida de peso, pero no explica los déficits paratiroideo y suprarrenal documentados."
    },
    "src": "Endotext · Autoimmune Polyglandular Syndromes, presentación de APS-1/APECED",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK279152/",
    "stem": "Una adolescente de 16 años tiene candidiasis oral recurrente desde la infancia, parestesias, calambres e hiperpigmentación. Presenta calcio bajo, fósforo alto, PTH indetectable, hiponatremia e hiperpotasemia. El cortisol matinal está bajo y la ACTH elevada. ¿Qué diagnóstico integra el cuadro?"
  },
  {
    "originalId": "febrero-2025:80",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La colonoscopia diagnóstica con biopsias mucosas convencionales es de bajo riesgo hemorrágico. Se continúa la aspirina de prevención secundaria para evitar una interrupción innecesaria de la protección antitrombótica.",
    "o": {
      "A": "Suspenderla dos meses dejaría al paciente sin prevención secundaria durante un período prolongado sin beneficio para esta biopsia.",
      "B": "La heparina anticoagula, pero no sustituye la acción antiagregante de la aspirina. El puente no corresponde.",
      "D": "El plasma no revierte la inhibición plaquetaria por aspirina y no está indicado antes de una biopsia convencional."
    },
    "src": "BSG/ESGE · Endoscopia en pacientes con antiagregantes o anticoagulantes, actualización 2021, biopsia diagnóstica",
    "src_url": "https://socgastro.org.br/novo/wp-content/uploads/2022/03/BSG_ESGE-antiplatelet-and-anticoagulant-update-2021.pdf",
    "stem": "Paciente en monoterapia con aspirina por prevención secundaria. Se planifica colonoscopia diagnóstica con biopsias mucosas convencionales. ¿Qué se hace con la aspirina en condiciones habituales?",
    "options": [
      "Suspenderla dos meses",
      "Cambiarla por heparina",
      "Continuarla",
      "Revertirla con plasma"
    ]
  },
  {
    "originalId": "febrero-2025:81",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "En la cistitis aguda no complicada de una mujer adulta, si no hay alternativas apropiadas, el esquema aprobado con ciprofloxacina de liberación inmediata es 250 mg cada 12 horas durante tres días. Se reserva por sus posibles efectos adversos graves.",
    "o": {
      "A": "La monodosis corresponde a otros esquemas, como fosfomicina trometamol, no al de ciprofloxacina elegido.",
      "C": "Siete días prolongan innecesariamente la exposición en esta infección vesical no complicada.",
      "D": "Diez días exceden la duración indicada. No hay datos de pielonefritis ni de compromiso sistémico."
    },
    "src": "FDA · Ciprofloxacina de liberación inmediata, ficha técnica de CIPRO, secciones 1.11 y 2.1",
    "src_url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/019537s095%2C020780s050lbl.pdf",
    "stem": "Una mujer de 42 años, no embarazada, tiene disuria y polaquiuria sin fiebre, dolor lumbar ni anomalías urológicas. El cultivo muestra E. coli sensible a ciprofloxacina. Tras revisar alergias, susceptibilidad y disponibilidad, no hay alternativas apropiadas y se elige ciprofloxacina oral de liberación inmediata, 250 mg cada 12 horas. ¿Durante cuánto tiempo?",
    "options": [
      "Una sola dosis",
      "Tres días",
      "Siete días",
      "Diez días"
    ]
  },
  {
    "originalId": "febrero-2025:83",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La flecainida bloquea canales rápidos de sodio y pertenece a la clase Ic de Vaughan Williams. Los agentes de clase II ejercen su efecto antiarrítmico mediante bloqueo betaadrenérgico.",
    "o": {
      "A": "El propranolol es un betabloqueante no selectivo y sí pertenece a la clase II.",
      "B": "El metoprolol bloquea preferentemente receptores beta₁ y se clasifica en el grupo II.",
      "D": "El esmolol es un betabloqueante beta₁ selectivo intravenoso de acción muy corta, también de clase II."
    },
    "src": "EHRA/ESC · Antiarrhythmic drugs: clinical use and clinical decision making, clasificación de los antiarrítmicos",
    "src_url": "https://www.hrsonline.org/wp-content/uploads/2025/02/2018-EHRA-Antiarrhythmic-Drugs.pdf"
  },
  {
    "originalId": "febrero-2025:84",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La afasia y la debilidad braquial transitorias localizan el episodio en el cerebro. Requiere evaluación urgente por posible AIT con imágenes cerebrales y vasculares y búsqueda de una fuente cardioembólica. Una RM lumbar no estudia ese territorio.",
    "o": {
      "A": "El ECG puede detectar fibrilación auricular u otra arritmia relevante para la prevención secundaria.",
      "B": "El monitoreo del ritmo puede detectar fibrilación auricular paroxística que pasó inadvertida en el ECG inicial.",
      "D": "Las imágenes del cerebro y de los vasos de cabeza y cuello ayudan a detectar infarto, descartar imitadores e identificar enfermedad arterial tratable."
    },
    "src": "Canadian Stroke Best Practices · Acute Stroke Management, evaluación inicial de AIT, neuroimágenes y monitoreo cardíaco",
    "src_url": "https://www.pratiquesoptimalesavc.ca/-/media/1-stroke-best-practices/acute-stroke-management/csbpr7-acute-stroke-evidence-table2-final.pdf?rev=-1",
    "stem": "Una mujer de 72 años con hipertensión presentó afasia y debilidad del brazo derecho durante 15 minutos, ya resueltas. No hubo traumatismo, lumbalgia ni síntomas radiculares. En la evaluación urgente por probable AIT, ¿qué estudio carece de indicación para explicar este episodio?",
    "options": [
      "Electrocardiograma de 12 derivaciones",
      "Monitoreo del ritmo cardíaco para buscar fibrilación auricular",
      "Resonancia magnética de columna lumbar",
      "Neuroimágenes cerebrales y estudio vascular de cabeza y cuello"
    ]
  },
  {
    "originalId": "febrero-2025:85",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La fiebre, la disuria, las náuseas y el dolor en flanco derecho orientan a pielonefritis. La puñopercusión dolorosa en el ángulo costovertebral del mismo lado es un hallazgo compatible.",
    "o": {
      "B": "El edema periférico puede acompañar retención de líquido o proteinuria importante, pero no localiza una infección renal aguda.",
      "C": "Un exantema generalizado orienta, entre otras causas, a infección viral o reacción medicamentosa y no es característico de pielonefritis.",
      "D": "La ictericia sugiere alteración hepatobiliar o hemólisis. No es el hallazgo esperado en este contexto."
    },
    "src": "European Association of Urology · Guía de infecciones urológicas 2026, diagnóstico clínico de pielonefritis",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Urological-Infections-2026_2026-04-16-083720_boic.pdf"
  },
  {
    "originalId": "febrero-2025:86",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Las manchas de Koplik son puntos blanquecinos sobre una base eritematosa en la mucosa de las mejillas. Pueden verse al final del pródromo y al comienzo del exantema sarampionoso. Su ausencia no excluye sarampión.",
    "o": {
      "A": "Las vesículas del paladar blando orientan a herpangina por enterovirus.",
      "B": "Las úlceras dolorosas con halo rojo son compatibles con aftas y no constituyen el enantema característico del sarampión.",
      "D": "La lengua aframbuesada se asocia a escarlatina, cuyo exantema suele comenzar en el tronco y tiene textura de lija."
    },
    "src": "Ministerio de Salud de la Provincia de Buenos Aires · Sarampión, período prodrómico y manchas de Koplik",
    "src_url": "https://www.ms.gba.gov.ar/sitios/media/files/2021/12/Sarampi%C3%B3n-1.pdf",
    "stem": "Un niño de 6 años sin vacunación documentada presenta fiebre alta, tos, coriza y conjuntivitis, seguidas de un exantema maculopapular que empieza en la cara y desciende al tronco. ¿Qué hallazgo en la boca apoyaría la sospecha de sarampión?"
  },
  {
    "originalId": "febrero-2025:87",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El dolor reproducible con el esfuerzo que cede al detenerse es claudicación. Si la lesión es aortoilíaca, disminuye el flujo que llega a la femoral y puede palparse un pulso menor en la ingle del lado afectado.",
    "o": {
      "A": "El edema con fóvea es más propio de enfermedad venosa o sobrecarga de volumen. No localiza una obstrucción arterial proximal.",
      "B": "Las várices visibles orientan a insuficiencia venosa superficial y no explican la claudicación arterial típica.",
      "D": "La cianosis distal es inespecífica y no es necesaria en la claudicación estable. No localiza la lesión aortoilíaca."
    },
    "src": "ACC/AHA 2024 · Guía de enfermedad arterial periférica, tabla 6, hallazgos en la anamnesis y el examen físico",
    "src_url": "https://professional.heart.org/-/media/PHD-Files-2/Science-News/2/2024/2024-PAD-guideline-slide-set.pdf?sc_lang=",
    "stem": "Un hombre de 65 años tiene dolor de glúteo y muslo izquierdos al caminar que cede con el reposo. Se sospecha enfermedad arterial aortoilíaca izquierda. ¿Qué hallazgo apoya mejor esa localización?"
  },
  {
    "originalId": "febrero-2025:88",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "En un fumador con disnea progresiva y tos crónica, una relación VEF₁/CVF posbroncodilatador persistentemente menor de 0,70 demuestra obstrucción y apoya el diagnóstico de EPOC. El patrón se interpreta junto con la clínica y las exposiciones.",
    "o": {
      "B": "El asma puede producir obstrucción, incluso persistente. La progresión sostenida, el tabaquismo y la falta de variabilidad clínica favorecen EPOC.",
      "C": "Las bronquiectasias suelen sugerirse por infecciones recurrentes y expectoración abundante y se demuestran con TC. El cuadro presentado favorece EPOC.",
      "D": "La fibrosis pulmonar suele producir restricción con relación VEF₁/CVF conservada o aumentada."
    },
    "src": "GOLD 2027 · Informe publicado en noviembre de 2026, capítulo de diagnóstico y figura 2.6",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.0-15Nov2026_Reduced_WMV.pdf",
    "stem": "Un hombre de 65 años con tabaquismo de 45 paquetes-año tiene tos crónica y disnea progresiva durante años, sin variabilidad marcada ni infecciones respiratorias recurrentes. En estabilidad, la relación VEF₁/CVF posbroncodilatador es de 0,54. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Enfermedad pulmonar obstructiva crónica (EPOC)",
      "Asma bronquial",
      "Bronquiectasias",
      "Fibrosis pulmonar"
    ]
  },
  {
    "originalId": "febrero-2025:90",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La rigidez de nuca y el LCR con neutrofilia, glucosa baja y proteínas elevadas sugieren meningitis bacteriana aguda. Las petequias hacen sospechar enfermedad meningocócica invasiva y exigen tratamiento urgente.",
    "o": {
      "B": "En la meningitis viral suelen predominar linfocitos con glucosa conservada. El conjunto del caso favorece etiología bacteriana.",
      "C": "En la encefalitis predominan alteraciones de la función cerebral como convulsiones, focalidad o trastorno del sensorio. Aquí predomina un síndrome meníngeo con LCR bacteriano.",
      "D": "La meningitis tuberculosa puede disminuir la glucosa, pero suele tener curso subagudo y predominio linfocitario. Las petequias con inicio febril agudo favorecen otra etiología."
    },
    "src": "OMS 2025 · Guidelines on meningitis diagnosis, treatment and care, tabla 3.1",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK614844/table/ch3.tab1/"
  },
  {
    "originalId": "febrero-2025:91",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La troponina cardíaca de alta sensibilidad es el biomarcador de elección. Un ascenso o descenso con al menos un valor sobre el percentilo 99, junto con evidencia de isquemia, sostiene el diagnóstico de infarto. En un IAM con elevación persistente del ST no se espera el resultado para reperfundir.",
    "o": {
      "A": "Las enzimas hepáticas no son marcadores específicos de lesión miocárdica.",
      "B": "El dímero D refleja degradación de fibrina y se usa en algoritmos de tromboembolia, no para confirmar necrosis miocárdica.",
      "D": "El BNP refleja estrés de pared y puede aportar información pronóstica, pero no documenta infarto."
    },
    "src": "ESC 2023 · Guía de síndromes coronarios agudos, sección 3.3.1, biomarcadores",
    "src_url": "https://www.psmuopisa.it/wp-content/uploads/2024/01/ESC2023_SCA.pdf",
    "stem": "Un hombre de 55 años tiene dolor torácico isquémico y elevación persistente del ST inferior. Ya se activó la reperfusión. ¿Qué biomarcador se mide para documentar lesión miocárdica sin demorar el tratamiento?"
  },
  {
    "originalId": "febrero-2025:92",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "En un IAM con elevación del ST tratado con fibrinólisis, se asocian aspirina, clopidogrel y anticoagulación parenteral, por ejemplo enoxaparina ajustada según edad y función renal. Estas medidas complementan la reperfusión y el traslado a un centro con hemodinamia.",
    "o": {
      "A": "Con saturación normal no se indica oxígeno de rutina. Además, no sustituye la antiagregación y la anticoagulación.",
      "C": "La nitroglicerina puede aliviar síntomas en pacientes seleccionados, pero no evita la reoclusión tras la fibrinólisis.",
      "D": "Un betabloqueante intravenoso no sustituye los antitrombóticos y puede ser perjudicial si existe riesgo de shock."
    },
    "src": "NHFA/CSANZ 2025 · Comprehensive Australian Clinical Guideline for Acute Coronary Syndromes, terapia antitrombótica junto con fibrinólisis",
    "src_url": "https://www.csanz.edu.au/Common/Uploaded%20files/Smart%20Suite/Smart%20Library/27eaa826-3ee2-4eae-a5a4-1da05ca08eed/NHFA-CSANZ-Comprehensive%20Australian%20Clinical%20Guideline%20for%20Diagnosing-Managing%20Acute%20Coronary%20Syndromes%202025%20%28April%202025%29.pdf",
    "stem": "Un hombre de 56 años con IAM con elevación del ST de dos horas de evolución no puede acceder a angioplastia primaria a tiempo. Se inicia fibrinólisis y se organiza el traslado. Está estable, con saturación de 97 %, función renal normal y sin contraindicaciones hemorrágicas. ¿Qué esquema antitrombótico acompaña la fibrinólisis?",
    "options": [
      "Oxígeno suplementario como única medida",
      "Aspirina, clopidogrel y anticoagulación parenteral",
      "Nitroglicerina sublingual como única medida",
      "Betabloqueante intravenoso como única medida"
    ]
  },
  {
    "originalId": "febrero-2025:93",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Ante síntomas y exposición compatibles, una relación VEF₁/CVF baja antes del broncodilatador requiere medición posbroncodilatadora. La persistencia de una relación menor de 0,70 apoya la confirmación de EPOC en ese contexto.",
    "o": {
      "A": "La radiografía ayuda a detectar diagnósticos alternativos, pero no mide obstrucción al flujo aéreo.",
      "B": "La gasometría evalúa oxigenación, ventilación y equilibrio ácido-base. No mide el cociente espirométrico.",
      "D": "La TC caracteriza enfisema, bronquiectasias u otras lesiones estructurales, pero no reemplaza la confirmación funcional."
    },
    "src": "GOLD 2027 · Pocket Guide, figura 2.6, confirmación espirométrica de EPOC",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-2027-POCKET-GUIDE-v1.1-20Nov2026_WMV.pdf",
    "stem": "Un hombre de 60 años con tabaquismo, tos productiva crónica y disnea progresiva tiene VEF₁/CVF de 0,58 en la espirometría previa al broncodilatador. ¿Qué prueba corresponde para confirmar la obstrucción persistente ante la sospecha de EPOC?"
  },
  {
    "originalId": "febrero-2025:94",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La TC multifásica de abdomen con contraste permite valorar realce, tamaño, extensión local y relación con vasos de una masa renal sólida. La caracterización radiológica orienta el manejo; la confirmación del subtipo histológico requiere tejido.",
    "o": {
      "A": "La citología urinaria es más útil para lesiones uroteliales y no caracteriza el realce de una masa del parénquima renal.",
      "C": "La biopsia permite estudiar tejido en casos seleccionados, pero no reemplaza las imágenes iniciales para definir extensión anatómica.",
      "D": "La RM es una alternativa valiosa si el contraste yodado está contraindicado o se necesita aclarar invasión venosa. En este escenario se prefiere TC multifásica."
    },
    "src": "EAU 2026 · Guidelines on Renal Cell Carcinoma, evaluación diagnóstica y estadificación",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Renal-Cell-Carcinoma-2026.pdf",
    "stem": "Una ecografía por hematuria muestra una masa sólida en el parénquima renal derecho. El paciente tiene función renal conservada, sin alergia al contraste yodado. ¿Qué estudio de primera elección permite caracterizar el realce y evaluar la extensión local?",
    "options": [
      "Citología urinaria",
      "TC abdominal multifásica con contraste intravenoso",
      "Biopsia percutánea como primer estudio anatómico",
      "RM sin contraste como única evaluación inicial"
    ]
  },
  {
    "originalId": "febrero-2025:95",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Una TC obtenida más de seis horas después del inicio puede pasar por alto una hemorragia subaracnoidea. Si persiste la sospecha, NICE propone considerar punción lumbar al menos 12 horas después del comienzo. La bilirrubina elevada en LCR por espectrofotometría sustenta el diagnóstico.",
    "o": {
      "A": "El electroencefalograma estudia la actividad eléctrica cerebral y no detecta bilirrubina en el LCR.",
      "C": "La angiografía puede identificar un aneurisma, incluso incidental. No es la prueba que busca productos de degradación de la sangre en este algoritmo.",
      "D": "La resonancia puede aportar datos en situaciones seleccionadas, pero no sustituye el estudio de LCR que recomienda considerar NICE en este escenario."
    },
    "src": "NICE NG228 · Hemorragia subaracnoidea, recomendaciones 1.1.12–1.1.15",
    "src_url": "https://www.nice.org.uk/guidance/ng228/chapter/Recommendations",
    "stem": "Una mujer de 30 años presenta cefalea en trueno. La TC de cráneo sin contraste, realizada 14 horas después del inicio, es normal. Persiste alta sospecha de hemorragia subaracnoidea y no hay contraindicación para punción lumbar. Según NICE, ¿qué estudio corresponde considerar para buscar evidencia de sangrado?",
    "options": [
      "Electroencefalograma",
      "Punción lumbar con análisis espectrofotométrico de bilirrubina en LCR",
      "Angiografía cerebral para buscar un aneurisma incidental",
      "Resonancia magnética de cerebro como único estudio"
    ]
  },
  {
    "originalId": "febrero-2025:96",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "En una gestante con hipertensión de nueva aparición después de las 20 semanas, una proteinuria de al menos 300 mg en 24 horas cumple el criterio de proteinuria significativa. También se acepta la relación proteína/creatinina en muestra aislada. Si hay daño orgánico, puede existir preeclampsia sin proteinuria.",
    "o": {
      "A": "El hemograma identifica trombocitopenia, pero un recuento plaquetario no cuantifica la pérdida urinaria de proteínas.",
      "C": "El ácido úrico puede aumentar en preeclampsia, pero no mide proteinuria ni establece el diagnóstico por sí solo.",
      "D": "El Doppler evalúa la circulación uteroplacentaria o fetal y no cuantifica proteínas en orina."
    },
    "src": "FASGO · Consenso de trastornos hipertensivos del embarazo 2025, diagnóstico de preeclampsia y proteinuria significativa",
    "src_url": "https://www.fasgo.org.ar/images/Consenso_THE_FASGO_Diciembre_2025.pdf",
    "stem": "Una gestante de 32 semanas, normotensa antes del embarazo, presenta TA de 148/96 mmHg confirmada en controles separados. No tiene signos de gravedad y la tira de orina sugiere proteínas. No está disponible la relación proteína/creatinina. ¿Qué resultado documentaría proteinuria significativa?",
    "options": [
      "Hemograma con plaquetas normales",
      "Proteínas en orina de 24 horas de 300 mg o más",
      "Ácido úrico sérico elevado",
      "Doppler de arterias uterinas anormal"
    ]
  },
  {
    "originalId": "febrero-2025:97",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "Las aftas orales recurrentes junto con uveítis documentada y pseudofoliculitis forman un patrón típico de Behçet. El diagnóstico es clínico y exige considerar otras causas; la disminución visual por inflamación ocular requiere atención especializada.",
    "o": {
      "B": "Stevens-Johnson suele producir un cuadro agudo con erosiones mucosas extensas y lesiones cutáneas, a menudo después de un fármaco. No explica la evolución recurrente descrita.",
      "C": "El lupus puede causar úlceras orales, pero la combinación con pseudofoliculitis y uveítis es más característica de Behçet.",
      "D": "Crohn puede asociarse con aftas y uveítis. Sin manifestaciones digestivas y con las lesiones cutáneas descritas, Behçet integra mejor el cuadro."
    },
    "src": "International Society for Behçet’s Disease · Criterios internacionales, manifestaciones orales, oculares y cutáneas",
    "src_url": "https://behcetdiseasesociety.org/menu/15/%C4%B1nternational-classification-criteria",
    "stem": "Una mujer de 32 años tuvo cuatro episodios de aftas orales dolorosas en el último año. Tiene lesiones papulopustulosas tipo pseudofoliculitis y una uveítis confirmada por oftalmología. No tiene diarrea crónica ni recibió fármacos nuevos. ¿Cuál es el diagnóstico más probable?"
  },
  {
    "originalId": "febrero-2025:98",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La TSH elevada con T4 libre baja establece hipotiroidismo primario manifiesto. Los anti-TPO apoyan la etiología autoinmune y son los anticuerpos que se recomienda considerar ante una TSH elevada.",
    "o": {
      "A": "Los anticuerpos antitransglutaminasa se usan en la evaluación de celiaquía. No identifican autoinmunidad tiroidea.",
      "C": "Los TRAb se utilizan principalmente para identificar enfermedad de Graves en pacientes con tirotoxicosis.",
      "D": "Los anticuerpos contra el factor intrínseco orientan a gastritis autoinmune con déficit de vitamina B12."
    },
    "src": "NICE NG145 · Thyroid disease, recomendación 1.3.1",
    "src_url": "https://www.nice.org.uk/guidance/ng145/chapter/Recommendations",
    "stem": "Una mujer de 45 años con bocio difuso, fatiga y piel seca tiene TSH elevada y T4 libre baja. ¿Qué anticuerpo recomienda considerar NICE para evaluar si el hipotiroidismo es de origen autoinmune?",
    "options": [
      "Anticuerpos antitransglutaminasa",
      "Anticuerpos antiperoxidasa tiroidea (anti-TPO)",
      "Anticuerpos contra el receptor de TSH (TRAb)",
      "Anticuerpos contra el factor intrínseco"
    ]
  },
  {
    "originalId": "febrero-2025:99",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Los cuerpos de Nissl son agrupaciones de retículo endoplásmico rugoso y ribosomas del soma y las dendritas. Sus ribosomas traducen ARN mensajero para producir proteínas.",
    "o": {
      "A": "La conducción del impulso depende de canales iónicos de la membrana, especialmente a lo largo del axón.",
      "C": "La reserva de neurotransmisores listos para la liberación se encuentra en vesículas presinápticas.",
      "D": "El aislamiento eléctrico lo proporciona la mielina, producida por células gliales."
    },
    "src": "Snell · Clinical Neuroanatomy, capítulo 2, sustancia de Nissl",
    "src_url": "https://bpb-us-e1.wpmucdn.com/sites.uw.edu/dist/b/8770/files/2022/09/Richard_S_Snell_Clinical_Neuroanatomy_7-1.pdf"
  },
  {
    "originalId": "febrero-2025:100",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El borde en cepillo está formado por microvellosidades apicales que amplían la superficie de reabsorción del túbulo proximal. Sus mitocondrias aportan energía al transporte de solutos.",
    "o": {
      "A": "El túbulo distal también tiene epitelio cúbico y mitocondrias, pero carece de un borde en cepillo prominente.",
      "B": "El colector presenta límites celulares bien definidos y no tiene el borde en cepillo típico del túbulo proximal.",
      "D": "La rama delgada del asa tiene epitelio plano y la ascendente gruesa carece de un borde en cepillo desarrollado."
    },
    "src": "Digital Histology · Túbulos y sistema colector, comparación de túbulos corticales",
    "src_url": "https://digitalhistology.org/organs-systems/urinary/tubules-and-collecting-system/tubules-and-collecting-system-3/"
  },
  {
    "originalId": "febrero-2025:101",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "El carcinoma papilar es el tipo más frecuente de cáncer de tiroides. Se origina en las células foliculares y pertenece al grupo de carcinomas diferenciados.",
    "o": {
      "B": "El carcinoma folicular también es diferenciado, pero es menos frecuente que el papilar.",
      "C": "El medular deriva de las células C productoras de calcitonina y representa una proporción menor de los tumores tiroideos.",
      "D": "El anaplásico es particularmente agresivo, pero infrecuente."
    },
    "src": "National Cancer Institute · Thyroid Cancer, descripción de los tipos histológicos",
    "src_url": "https://www.cancer.gov/types/thyroid"
  },
  {
    "originalId": "febrero-2025:102",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El antecedente de displasia del desarrollo de la cadera en un familiar de primer grado justifica una evaluación por imágenes antes de los seis meses, aun con examen neonatal normal. También importan la presentación pelviana y la inestabilidad clínica previa.",
    "o": {
      "A": "La presentación cefálica habitual no aporta el riesgo asociado a la presentación pelviana.",
      "B": "Haber nacido de término no constituye por sí solo una indicación de imagen selectiva por displasia.",
      "D": "La lactancia exclusiva no aumenta el riesgo de displasia ni modifica la indicación de imágenes."
    },
    "src": "AAOS · Detection and Nonoperative Management of Pediatric Developmental Dysplasia of the Hip, evaluación de lactantes con factores de riesgo",
    "src_url": "https://new.aaos.org/globalassets/quality-and-practice-resources/pddh/pddhcpg.pdf",
    "stem": "Un recién nacido tiene examen de caderas normal. Según la AAOS, ¿cuál de estos antecedentes justifica una imagen selectiva antes de los seis meses?",
    "options": [
      "Presentación cefálica durante todo el tercer trimestre",
      "Nacimiento a las 39 semanas",
      "Madre tratada en la infancia por displasia del desarrollo de la cadera",
      "Lactancia materna exclusiva"
    ]
  },
  {
    "originalId": "febrero-2025:103",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "A los siete meses, la limitación unilateral de la abducción amerita estudiar la cadera. La radiografía de pelvis permite valorar el acetábulo y la posición del fémur proximal. Corresponde además evaluación por traumatología infantil.",
    "o": {
      "A": "Diferir la evaluación pese a la limitación de abducción puede demorar el diagnóstico.",
      "B": "Los ejercicios en casa no establecen el diagnóstico ni reemplazan la evaluación de una cadera posiblemente displásica.",
      "D": "La ecografía es especialmente útil en los primeros meses, cuando predominan las estructuras cartilaginosas. A esta edad la radiografía es el estudio inicial de elección."
    },
    "src": "ACR Appropriateness Criteria · Developmental Dysplasia of the Hip–Child, sospecha clínica después de los seis meses",
    "src_url": "https://acsearch.acr.org/docs/69437/Narrative/",
    "stem": "Un lactante de siete meses presenta asimetría de pliegues glúteos y limitación de la abducción de la cadera derecha. ¿Qué estudio inicial indicás ante la sospecha de displasia del desarrollo?",
    "options": [
      "Control clínico diferido sin imágenes",
      "Ejercicios domiciliarios sin imágenes",
      "Radiografía de pelvis",
      "Ecografía bilateral de caderas"
    ]
  },
  {
    "originalId": "febrero-2025:104",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La hipertrofia pilórica obstruye la salida del estómago antes de la desembocadura biliar. Por eso los vómitos posprandiales son no biliosos y se vuelven progresivamente más enérgicos, a veces en proyectil.",
    "o": {
      "A": "La diarrea explosiva no se explica por una obstrucción de la salida gástrica.",
      "B": "El vómito verde bilioso obliga a evaluar urgentemente otras causas de obstrucción intestinal.",
      "D": "Puede haber distensión gástrica, pero la distensión abdominal generalizada no es el hallazgo típico de presentación."
    },
    "src": "Royal Children’s Hospital Melbourne · Pyloric stenosis, presentación clínica",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Pyloric_Stenosis/"
  },
  {
    "originalId": "febrero-2025:105",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La dosis neonatal de hepatitis B debe administrarse dentro de las primeras 12 horas para prevenir la transmisión perinatal. La BCG también corresponde al recién nacido, pero su plazo en el calendario es antes del egreso de la maternidad.",
    "o": {
      "B": "La primera dosis de triple viral corresponde a los 12 meses.",
      "C": "La quíntuple o pentavalente inicia su esquema a los dos meses. No sustituye la dosis neonatal monovalente de hepatitis B.",
      "D": "La vacuna contra rotavirus se inicia a los dos meses."
    },
    "src": "Ministerio de Salud de la Nación · Calendario Nacional de Vacunación 2026, recién nacidos",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2025-12-23_infografia_calendario_vacunas.pdf",
    "stem": "Según el Calendario Nacional de Vacunación argentino de 2026, ¿qué vacuna tiene como plazo explícito las primeras 12 horas de vida?",
    "options": [
      "Hepatitis B monovalente",
      "Triple viral",
      "Quíntuple o pentavalente",
      "Rotavirus"
    ]
  },
  {
    "originalId": "febrero-2025:106",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "En el lactante pequeño la infección urinaria puede presentarse sólo con fiebre. Es una causa bacteriana frecuente que requiere análisis de orina y urocultivo con una muestra apropiada, dentro de la evaluación urgente según edad y riesgo.",
    "o": {
      "B": "La meningitis es una posibilidad grave. Se evalúa según edad, examen y marcadores de riesgo, pero es menos frecuente que la infección urinaria.",
      "C": "La otitis se diagnostica por hallazgos otoscópicos y aquí la otoscopia es normal.",
      "D": "Una infección viral también puede causar fiebre, pero no es una causa bacteriana y su presencia no descarta infección urinaria."
    },
    "src": "Canadian Paediatric Society · Management of well-appearing febrile young infants aged ≤90 days, evaluación inicial e infección urinaria",
    "src_url": "https://cps.ca/en/documents/position/management-of-well-appearing-febrile-young-infants-aged-90-days",
    "stem": "Un lactante de término de 45 días tiene fiebre rectal de 38,4 °C sin foco al examen, incluida otoscopia normal. Está en buen estado general. ¿Qué causa bacteriana frecuente puede manifestarse así y debe investigarse aun sin síntomas urinarios?"
  },
  {
    "originalId": "febrero-2025:107",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La fiebre con una erupción que no blanquea, especialmente si hay lesiones purpúricas, obliga a evaluar de inmediato enfermedad meningocócica y sepsis. No hace falta esperar rigidez de nuca para actuar.",
    "o": {
      "A": "La irritabilidad transitoria que cede al consuelo es inespecífica. La irritabilidad persistente o la alteración del sensorio sí requieren atención.",
      "B": "Un llanto breve al iniciar una toma no identifica por sí solo enfermedad meningocócica.",
      "D": "El pulso puede subir con fiebre o llanto. La taquicardia persistente en reposo y la mala perfusión serían señales adicionales de alarma."
    },
    "src": "NICE NG143 · Fever in under 5s, recomendación 1.2.18",
    "src_url": "https://www.nice.org.uk/guidance/ng143/chapter/recommendations",
    "stem": "Un niño de 3 años tiene fiebre. ¿Cuál de estos hallazgos obliga a sospechar especialmente enfermedad meningocócica y a realizar una evaluación inmediata?",
    "options": [
      "Irritabilidad breve que cede al consuelo",
      "Llanto breve al iniciar una toma",
      "Petequias y lesiones purpúricas que no blanquean con la presión",
      "Pulso que aumenta mientras llora y se normaliza al calmarse"
    ]
  },
  {
    "originalId": "febrero-2025:108",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "Cuando la otitis media aguda requiere antibiótico, la amoxicilina oral es la primera elección si no hubo exposición reciente al fármaco, conjuntivitis purulenta ni alergia. También corresponde analgesia para el dolor.",
    "o": {
      "B": "La ciprofloxacina sistémica no es la opción inicial habitual para una otitis media aguda no complicada.",
      "C": "La azitromicina no es de primera elección en un niño que tolera betalactámicos, entre otros motivos por resistencia de patógenos respiratorios.",
      "D": "Los corticoides no erradican la infección del oído medio ni reemplazan el antibiótico indicado."
    },
    "src": "CDC · Outpatient Clinical Care for Pediatric Populations, sección Acute otitis media",
    "src_url": "https://www.cdc.gov/antibiotic-use/hcp/clinical-care/pediatric-outpatient.html",
    "stem": "Un niño de 18 meses tiene otitis media aguda bilateral con tímpanos abombados y otalgia. No tiene alergia a penicilina, conjuntivitis purulenta ni uso de amoxicilina en los últimos 30 días. Además de analgesia, ¿qué antibiótico indicás de primera elección?"
  },
  {
    "originalId": "febrero-2025:109",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Mycoplasma pneumoniae puede producir cuadros respiratorios de evolución gradual y brotes escolares. Carece de pared celular, de modo que los antibióticos que actúan sobre el peptidoglucano no son eficaces contra este agente.",
    "o": {
      "A": "El neumococo posee pared de peptidoglucano. Aunque es una causa frecuente de neumonía, no cumple el rasgo microbiológico preguntado.",
      "C": "Haemophilus influenzae es un cocobacilo gramnegativo con pared celular y membrana externa.",
      "D": "Staphylococcus aureus es un coco grampositivo con pared celular y puede causar neumonía, por ejemplo después de influenza."
    },
    "src": "CDC · Clinical Overview of Mycoplasma pneumoniae Infection, actualización de mayo de 2026",
    "src_url": "https://www.cdc.gov/mycoplasma/hcp/clinical-overview/index.html",
    "stem": "Escolar con neumonía subaguda y tos prolongada durante un brote escolar. ¿Qué agente atípico carece de pared celular?",
    "options": [
      "Streptococcus pneumoniae",
      "Mycoplasma pneumoniae",
      "Haemophilus influenzae",
      "Staphylococcus aureus"
    ]
  },
  {
    "originalId": "febrero-2025:110",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La pérdida de proteínas en rango nefrótico se asocia con hipoalbuminemia y retención de líquido. El edema suele empezar alrededor de los ojos y puede extenderse a extremidades y abdomen.",
    "o": {
      "A": "La hematuria macroscópica orienta más a un cuadro nefrítico. No define el síndrome nefrótico.",
      "B": "La hipertensión puede coexistir y debe medirse, pero es menos característica que el edema generalizado.",
      "D": "La poliuria no forma parte de la definición. Cuando hay retención de líquido, la diuresis incluso puede disminuir."
    },
    "src": "KDIGO 2025 · Guía de síndrome nefrótico en niños, figura 1, definiciones clínicas",
    "src_url": "https://kdigo.org/wp-content/uploads/2025/04/KDIGO-2025-Guideline-for-Nephrotic-Syndrome-in-Children.pdf"
  },
  {
    "originalId": "febrero-2025:111",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "En la primera consulta se explica que el niño no lo hace a propósito y se acuerdan micciones regulares, ingesta de líquidos suficiente durante el día y refuerzo positivo por las conductas que puede controlar. Si estas medidas no alcanzan, se considera una alarma u otra intervención según preferencias.",
    "o": {
      "A": "La desmopresina es útil cuando se necesita sequedad rápida o la alarma no es adecuada. El caso pregunta por las medidas iniciales antes de un fármaco.",
      "B": "La imipramina se reserva para situaciones refractarias con supervisión especializada por sus riesgos, incluida la toxicidad en sobredosis.",
      "C": "La oxibutinina no se usa como monoterapia inicial en la enuresis monosintomática sin síntomas diurnos."
    },
    "src": "NICE CG111 · Bedwetting in under 19s, consejo inicial, alarmas y desmopresina",
    "src_url": "https://www.nice.org.uk/guidance/cg111/ifp/chapter/Initial-treatment",
    "stem": "Un niño de 7 años con enuresis nocturna primaria no tiene síntomas diurnos, constipación, poliuria ni otros signos de enfermedad. Es su primera consulta y no busca sequedad inmediata. ¿Qué medida inicial se conversa con la familia antes de indicar alarma o medicación?",
    "options": [
      "Iniciar desmopresina todas las noches",
      "Iniciar imipramina",
      "Iniciar oxibutinina",
      "Acordar hábitos de ingesta y micción, refuerzo positivo y ausencia de castigos"
    ]
  },
  {
    "originalId": "febrero-2025:112",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La aparición reproducible de habones pruriginosos minutos después de ingerir leche sugiere alergia inmediata a sus proteínas. La historia orienta el estudio alergológico; la dermatitis atópica aislada no basta para atribuir síntomas a la leche.",
    "o": {
      "A": "Los vómitos biliosos obligan a descartar de forma urgente una obstrucción intestinal. No son un signo típico de alergia inmediata.",
      "B": "La constipación puede asociarse a otros cuadros, incluso a algunas reacciones tardías. No es el patrón cutáneo inmediato que se pregunta.",
      "D": "La ictericia expresa acumulación de bilirrubina y no es una manifestación habitual de hipersensibilidad inmediata a leche."
    },
    "src": "NICE CG116 · Food allergy in children and young people, signos de alergia alimentaria mediada por IgE",
    "src_url": "https://www.nice.org.uk/guidance/cg116/resources/full-guideline-pdf-136470061",
    "stem": "En un lactante con sospecha de alergia a proteínas de leche de vaca, ¿qué manifestación reproducible pocos minutos después de tomar fórmula orienta a un mecanismo mediado por IgE?",
    "options": [
      "Vómitos verdes biliosos",
      "Constipación de varias semanas",
      "Urticaria aguda con habones pruriginosos",
      "Ictericia"
    ]
  },
  {
    "originalId": "febrero-2025:113",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Después de los primeros meses crecen los requerimientos de hierro. Una dieta con escasos alimentos ricos en hierro y exceso de leche de vaca que desplaza otras comidas favorece el déficit y la anemia microcítica.",
    "o": {
      "A": "La inflamación crónica puede producir anemia por restricción del hierro disponible, pero el caso no aporta datos inflamatorios.",
      "B": "La malabsorción es una causa posible de ferropenia, especialmente si no hay respuesta al hierro, pero no es lo que sugiere esta historia alimentaria.",
      "D": "Las pérdidas digestivas pueden agotar las reservas. Sin datos de sangrado y con una dieta claramente deficitaria, la baja ingesta es la primera hipótesis."
    },
    "src": "Sociedad Argentina de Pediatría · Deficiencia de hierro y anemia ferropénica, factores alimentarios y prevención",
    "src_url": "https://www.sap.org.ar/uploads/consensos/consensos_deficiencia-de-hierro-y-anemia-ferropenica-guia-para-su-prevencion-diagnostico-y-tratamiento--71.pdf",
    "stem": "Un niño de 20 meses tiene anemia microcítica y ferritina baja. Toma grandes cantidades de leche de vaca, casi no come carnes, legumbres ni alimentos fortificados y no presenta signos de inflamación, diarrea ni sangrado. ¿Qué factor de su historia explica mejor la ferropenia?"
  },
  {
    "originalId": "febrero-2025:114",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La trombocitopenia inmune infantil suele manifestarse con sangrado cutáneo o mucoso, como petequias y moretones, en un niño por lo demás en buen estado. La trombocitopenia aislada y el frotis ayudan a orientar el diagnóstico.",
    "o": {
      "A": "Las adenopatías generalizadas obligan a considerar infecciones o enfermedades hematológicas alternativas.",
      "B": "La esplenomegalia significativa no es típica de PTI primaria y requiere buscar otra causa.",
      "D": "El dolor articular sugiere otras enfermedades, como vasculitis por IgA si se acompaña de púrpura palpable."
    },
    "src": "Royal Children’s Hospital Melbourne · Immune thrombocytopenic purpura, presentación y signos de alarma",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/immune_thrombocytopenic_purpura/"
  },
  {
    "originalId": "febrero-2025:115",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "El salbutamol inhalado mediante aerosol dosificador y aerocámara relaja rápidamente el músculo liso bronquial. En la guardia se reevalúa el trabajo respiratorio, la entrada de aire y la saturación para ajustar el tratamiento a la respuesta.",
    "o": {
      "A": "Los corticoides sistémicos pueden ser necesarios según gravedad y respuesta, pero su efecto antiinflamatorio no produce broncodilatación inmediata.",
      "C": "Los antibióticos no revierten el broncoespasmo y no se indican de rutina en una exacerbación asmática.",
      "D": "El oxígeno trata la hipoxemia si existe. No revierte el estrechamiento bronquial y este niño tiene saturación normal."
    },
    "src": "GINA 2026 · Global Strategy for Asthma Management and Prevention, manejo inicial de exacerbaciones pediátricas",
    "src_url": "https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf",
    "stem": "Un niño de 8 años con asma presenta sibilancias y disnea en la guardia. Está alerta, habla en frases completas y satura 97 % en aire ambiente. ¿Qué tratamiento inhalado de rescate se usa para revertir rápidamente el broncoespasmo?",
    "options": [
      "Corticoide oral",
      "Salbutamol inhalado con aerocámara",
      "Antibiótico oral",
      "Oxígeno suplementario"
    ]
  },
  {
    "originalId": "febrero-2025:116",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La lesión de la mucosa del intestino delgado puede causar malabsorción. En la presentación clásica infantil pueden coexistir diarrea crónica, distensión abdominal y escaso progreso de peso después de la incorporación del gluten.",
    "o": {
      "A": "La constipación puede aparecer en presentaciones no clásicas, pero no es el patrón de malabsorción que se pregunta.",
      "B": "El peso normal o elevado no excluye celiaquía, pero el aumento de peso no caracteriza la forma malabsortiva clásica.",
      "D": "La hiperactividad aislada es inespecífica y no permite reconocer el síndrome intestinal clásico."
    },
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento de enfermedad celíaca, forma clásica",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2018-10/0000000634cnt-guia_enfermedad_celiaca_2016_web.pdf",
    "stem": "¿Qué combinación es más característica de la presentación intestinal clásica con malabsorción de la enfermedad celíaca en la infancia?"
  },
  {
    "originalId": "febrero-2025:117",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Un familiar de primer grado con diabetes tipo 1 aumenta el riesgo de autoinmunidad de los islotes y diabetes tipo 1. El antecedente orienta la estimación de riesgo, aunque la mayoría de los niños que debutan no tienen un familiar afectado conocido.",
    "o": {
      "A": "La obesidad se vincula estrechamente con insulinorresistencia, pero no es el antecedente familiar específico de riesgo autoinmune preguntado.",
      "B": "El sedentarismo favorece riesgo cardiometabólico e insulinorresistencia. No identifica la predisposición familiar a diabetes tipo 1.",
      "D": "Una dieta rica en grasas no establece por sí sola un riesgo familiar de autoinmunidad contra células beta."
    },
    "src": "ISPAD 2024 · Screening, Staging, and Strategies to Preserve Beta-Cell Function, riesgo en familiares de primer grado",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11854978/",
    "stem": "En la entrevista pediátrica, ¿qué antecedente identifica específicamente a un niño de mayor riesgo familiar de diabetes tipo 1 autoinmune?",
    "options": [
      "Obesidad del niño",
      "Actividad física insuficiente",
      "Padre o hermano con diabetes tipo 1",
      "Dieta rica en grasas"
    ]
  },
  {
    "originalId": "febrero-2025:118",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La pérdida involuntaria de peso y la sangre en la materia fecal acompañando el dolor recurrente justifican investigar enfermedad orgánica, incluida enfermedad inflamatoria intestinal. La trayectoria del crecimiento ayuda a establecer la gravedad.",
    "o": {
      "A": "El carácter cólico por sí solo es inespecífico y no discrimina entre causas funcionales y orgánicas.",
      "B": "El alivio al defecar puede aparecer en trastornos de la interacción intestino-cerebro y, aislado, no es un signo de alarma.",
      "D": "La relación con determinadas comidas orienta la anamnesis, pero sin otros hallazgos no tiene el mismo peso que el sangrado con descenso ponderal."
    },
    "src": "Royal Children’s Hospital Melbourne · Abdominal pain – chronic, evaluación de signos de alarma",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/abdominal_pain_-_chronic/",
    "stem": "Un escolar consulta por dolor abdominal recurrente desde hace tres meses. ¿Qué dato acompañante justifica investigar con prioridad una causa orgánica?",
    "options": [
      "Dolor de tipo cólico aislado",
      "Mejoría después de defecar",
      "Pérdida de peso involuntaria y sangre visible en materia fecal",
      "Molestias ocasionales después de comidas abundantes"
    ]
  },
  {
    "originalId": "febrero-2025:119",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Los emolientes ayudan a restaurar la barrera cutánea. Durante el brote se agrega un corticoide tópico sobre las lesiones activas, con potencia y duración acordes a la edad, la localización y la intensidad.",
    "o": {
      "A": "Sin signos de sobreinfección, un antibiótico tópico no trata la inflamación atópica.",
      "B": "El uso rutinario de corticoides sistémicos en un brote localizado expone a efectos adversos y rebote.",
      "D": "Un antihistamínico oral no reemplaza la hidratación ni el tratamiento antiinflamatorio de las lesiones."
    },
    "src": "Sociedad Argentina de Dermatología · Guía argentina de práctica clínica de dermatitis atópica 2024, tratamiento tópico",
    "src_url": "https://sad.org.ar/wp-content/uploads/2024/04/Guia-Argentina-de-practica-clinica-orientada-a-la-terapeutica-de-ninosas-adolescentes-y-adultos-con-Dermatitis-Atopica-2024.pdf",
    "stem": "Un niño con dermatitis atópica presenta un brote leve a moderado en los pliegues, sin costras melicéricas, fiebre ni otros signos de infección. ¿Cuál es el tratamiento inicial?"
  },
  {
    "originalId": "febrero-2025:120",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Las papilas prominentes sobre una lengua eritematosa dan el aspecto aframbuesado. Junto con faringitis y exantema áspero al tacto orienta a escarlatina por estreptococo del grupo A.",
    "o": {
      "A": "Las vesículas no son propias del exantema escarlatiniforme, que tiene textura de lija.",
      "C": "El exantema suele comenzar en el tronco y respetar palmas y plantas al inicio, aunque luego puede haber descamación.",
      "D": "Las adenopatías retroauriculares orientan más a rubéola que a escarlatina."
    },
    "src": "CDC · Clinical Guidance for Scarlet Fever, signos clínicos, febrero de 2026",
    "src_url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/scarlet-fever.html"
  },
  {
    "originalId": "febrero-2025:121",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "En la pediculosis activa, la permetrina tópica al 1 % es una opción inicial cuando se espera sensibilidad local. Se aplica según el prospecto y se controla la persistencia de piojos vivos para decidir si corresponde repetir o cambiar el tratamiento.",
    "o": {
      "A": "Los antibióticos no eliminan los piojos y no se justifican sin infección bacteriana secundaria.",
      "C": "La ivermectina oral no es la primera opción para este primer episodio susceptible de manejo tópico.",
      "D": "Los corticoides tópicos pueden disminuir inflamación, pero no eliminan la infestación."
    },
    "src": "Médecins Sans Frontières · Medicamentos esenciales, ficha de permetrina al 1 % en loción",
    "src_url": "https://www.msf.org.ar/wp-content/uploads/sites/3/2023/09/medicamentos_esenciales.pdf",
    "stem": "Una nena de 8 años tiene piojos vivos en el cuero cabelludo. Es su primer episodio, sin sobreinfección, fallas previas ni resistencia local conocida a piretroides. Además del peine fino, ¿qué pediculicida tópico es apropiado?"
  },
  {
    "originalId": "febrero-2025:122",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Un Glasgow menor de 15 a las dos horas del golpe es indicación de TC de cráneo dentro de la hora posterior a reconocer el hallazgo. Hay que reevaluar también pupilas, focalidad y evolución clínica.",
    "o": {
      "A": "Una cefalea leve en mejoría, aislada y con examen neurológico normal, no cumple ese criterio de TC urgente.",
      "B": "Un solo vómito sin otros factores de riesgo no equivale a deterioro persistente de conciencia. Se interpreta junto con la evolución.",
      "D": "Un hematoma pequeño y aislado en la frente de un escolar alerta no tiene el mismo valor de alarma que el Glasgow alterado."
    },
    "src": "NICE NG232 · Head injury, recomendación 1.5.10 para menores de 16 años",
    "src_url": "https://www.nice.org.uk/guidance/ng232/resources/head-injury-assessment-and-early-management-pdf-66143892774085",
    "stem": "Un escolar es evaluado después de un traumatismo de cráneo. Según NICE, ¿cuál de los siguientes hallazgos, por sí solo, indica TC de cráneo dentro de la hora de su identificación?",
    "options": [
      "Cefalea leve que mejora",
      "Un único vómito con examen neurológico normal",
      "Glasgow de 14 a las dos horas del traumatismo",
      "Pequeño hematoma frontal con Glasgow de 15"
    ]
  },
  {
    "originalId": "febrero-2025:123",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La crisis ya cedió y el niño volvió a su estado habitual. Corresponde evaluar la causa de la fiebre, observar la recuperación y orientar a la familia. El antitérmico se usa para el malestar y no previene recurrencias.",
    "o": {
      "B": "La profilaxis anticonvulsivante continua no se indica de rutina después de una crisis febril simple.",
      "C": "Una benzodiacepina de rescate se usa si la convulsión persiste, habitualmente a partir de cinco minutos. Aquí terminó espontáneamente.",
      "D": "La fenitoína intravenosa no aporta beneficio para una crisis breve que ya cesó."
    },
    "src": "Royal Children’s Hospital Melbourne · Febrile seizure, manejo de una convulsión febril simple",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Febrile_seizure/",
    "stem": "Un niño de 20 meses, previamente sano y con vacunas completas, tuvo una convulsión generalizada de dos minutos con fiebre. Fue la única en 24 horas, recuperó su estado habitual y no tiene signos meníngeos. ¿Cuál es la conducta inicial?",
    "options": [
      "Evaluar el foco febril y la recuperación, y ofrecer antitérmico si hay malestar",
      "Iniciar anticonvulsivante diario para prevenir recurrencias",
      "Administrar diazepam rectal ahora aunque esté despierto y sin crisis",
      "Cargar fenitoína intravenosa"
    ]
  },
  {
    "originalId": "febrero-2025:124",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Las dosis faltantes contra Hib y neumococo dejan al niño sin la protección esperada frente a causas prevenibles de meningitis bacteriana. Ese antecedente modifica la sospecha clínica ante un cuadro compatible.",
    "o": {
      "A": "Un esquema al día reduce el riesgo de enfermedad por los agentes y serotipos cubiertos.",
      "B": "La lactancia materna exclusiva no es un factor de riesgo reconocido de meningitis bacteriana.",
      "D": "El lavado habitual de manos es una medida de prevención de infecciones, no un antecedente de mayor susceptibilidad."
    },
    "src": "NICE NG240 · Meningitis bacteriana y enfermedad meningocócica, recomendación 1.1.8",
    "src_url": "https://www.nice.org.uk/guidance/ng240/chapter/recommendations",
    "stem": "Ante un niño con fiebre y signos meníngeos, ¿qué antecedente aumenta la sospecha de meningitis bacteriana por microorganismos prevenibles mediante vacunación?",
    "options": [
      "Vacunación completa para la edad",
      "Lactancia materna exclusiva en los primeros meses",
      "Esquema incompleto contra Hib y neumococo",
      "Lavado de manos habitual"
    ]
  },
  {
    "originalId": "febrero-2025:125",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La definición clásica exige artritis objetiva en al menos una articulación, inicio antes de los 16 años, duración mínima de seis semanas y exclusión de otras causas. El número y la distribución de articulaciones ayudan luego a clasificar el subtipo.",
    "o": {
      "A": "La artralgia migratoria sin sinovitis demostrada no satisface la definición de artritis persistente.",
      "B": "La AIJ puede afectar articulaciones grandes o pequeñas. El compromiso de una articulación grande no es obligatorio.",
      "D": "La fiebre en picos es propia del subtipo sistémico y no es un requisito general para todas las formas."
    },
    "src": "ACR/Arthritis Foundation · Guía sobre artritis idiopática juvenil, definición clínica de AIJ",
    "src_url": "https://acrjournals.onlinelibrary.wiley.com/doi/10.1002/art.40884",
    "stem": "En un menor de 16 años, luego de excluir infecciones y otras causas de sinovitis, ¿qué dato integra la definición clásica de artritis idiopática juvenil?",
    "options": [
      "Artralgia migratoria sin inflamación objetiva",
      "Compromiso obligatorio de una articulación grande",
      "Artritis de una o más articulaciones durante al menos seis semanas",
      "Fiebre alta intermitente obligatoria"
    ]
  },
  {
    "originalId": "febrero-2025:126",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "Una curva idiopática de 15° en una adolescente que todavía crece se controla clínicamente y con radiografías seriadas, habitualmente cada cuatro a seis meses durante el crecimiento. La progresión puede cambiar la conducta.",
    "o": {
      "B": "La fisioterapia puede ser un complemento según el caso. Indicada como único seguimiento no permite detectar progresión angular.",
      "C": "El corsé se reserva habitualmente para curvas de mayor magnitud o con progresión en pacientes con crecimiento remanente.",
      "D": "La cirugía no está indicada para una curva leve y estable de 15°."
    },
    "src": "Scoliosis Research Society · Observation, indicaciones y seguimiento de curvas leves",
    "src_url": "https://www.srs.org/Patients/Diagnosis-And-Treatment/Observation",
    "stem": "Una adolescente en crecimiento presenta escoliosis idiopática, ángulo de Cobb de 15°, sin dolor, déficit neurológico ni progresión documentada. ¿Qué conducta corresponde inicialmente?",
    "options": [
      "Observación con controles clínicos y radiográficos programados",
      "Fisioterapia sin más controles del ángulo",
      "Corsé inmediato",
      "Corrección quirúrgica"
    ]
  },
  {
    "originalId": "febrero-2025:127",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El antecedente de depresión en familiares cercanos aumenta el riesgo y debe explorarse al evaluar el ánimo de un adolescente. No determina que el adolescente tenga o vaya a desarrollar un trastorno depresivo.",
    "o": {
      "A": "La actividad física regular no constituye el antecedente de vulnerabilidad planteado y puede contribuir al bienestar.",
      "B": "El apoyo familiar y social suele ser un recurso protector ante situaciones de estrés.",
      "D": "Una autoestima conservada no es el factor de riesgo descrito entre estas alternativas."
    },
    "src": "NICE NG134 · Depresión en niños y adolescentes, identificación de antecedentes y factores de riesgo",
    "src_url": "https://www.nice.org.uk/guidance/ng134/resources/depression-in-children-and-young-people-identification-and-management-pdf-66141719350981"
  },
  {
    "originalId": "febrero-2025:128",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La desnutrición puede acompañarse de bradicardia marcada. Los trastornos electrolíticos, especialmente la hipopotasemia, aumentan el riesgo de arritmias potencialmente graves y justifican valorar ECG y estabilidad clínica.",
    "o": {
      "A": "La obesidad no es una complicación de la restricción sostenida. Puede existir malnutrición grave con distintos pesos de presentación.",
      "B": "En la inestabilidad por restricción son más características la hipotensión y la intolerancia ortostática que la hipertensión arterial.",
      "D": "La diabetes tipo 2 no es una complicación característica de la desnutrición por anorexia nerviosa."
    },
    "src": "Society for Adolescent Health and Medicine · Medical Management of Restrictive Eating Disorders in Adolescents and Young Adults, criterios de inestabilidad médica",
    "src_url": "https://adolescenthealth.org/wp-content/uploads/2023/05/Medical-Management-of-Restrictive-ED-in-AYA.pdf"
  },
  {
    "originalId": "febrero-2025:129",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El contacto habitual con pares que consumen sustancias aumenta la exposición y la probabilidad de inicio o consumo problemático. Es un factor de riesgo contextual y no permite diagnosticar un trastorno por consumo.",
    "o": {
      "A": "La participación en actividades supervisadas con adultos de referencia puede brindar apoyo y pertenencia.",
      "B": "La comunicación familiar abierta facilita detectar dificultades y pedir ayuda.",
      "D": "La conexión positiva con la escuela suele ser protectora frente al consumo problemático."
    },
    "src": "CDC · Substance Use and Sexual Risk Behaviors, factores de riesgo familiares, escolares y del grupo de pares",
    "src_url": "https://www.cdc.gov/youth-behavior/risk-behaviors/substance-use-sexual-risk-behaviors.html",
    "stem": "En una entrevista preventiva con adolescentes, ¿cuál de estas circunstancias se asocia con mayor riesgo de consumo problemático de sustancias?",
    "options": [
      "Participación en actividades recreativas supervisadas",
      "Comunicación abierta con adultos de confianza",
      "Grupo de pares con consumo habitual de sustancias",
      "Buena vinculación con la escuela"
    ]
  },
  {
    "originalId": "febrero-2025:130",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Entre las opciones ofrecidas, el DIU de cobre tiene mayor eficacia anticonceptiva con el uso habitual porque, una vez colocado, no depende de una acción diaria ni en cada relación. La elección debe respetar las preferencias de la adolescente.",
    "o": {
      "A": "El preservativo externo requiere uso correcto en cada relación. También reduce el riesgo de ITS y puede combinarse con el DIU.",
      "B": "Las pastillas son eficaces, pero los olvidos reducen su eficacia en el uso habitual.",
      "D": "El diafragma depende de la colocación correcta en cada relación y tiene mayor tasa de falla que el DIU."
    },
    "src": "Ministerio de Salud de la Nación · Métodos anticonceptivos, guía práctica, sección 10.1.2 sobre eficacia del DIU",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-08/Guia_MAC_2023_8_8_1082023.pdf",
    "stem": "Una adolescente compara métodos para prevenir embarazos. Entre estas opciones, ¿cuál tiene la menor tasa de falla durante el primer año de uso habitual?",
    "options": [
      "Preservativo externo",
      "Pastillas anticonceptivas",
      "DIU de cobre",
      "Diafragma"
    ]
  },
  {
    "originalId": "febrero-2025:131",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La dificultad persistente para sostener la atención en tareas o juegos es un síntoma de inatención. Un síntoma aislado no establece el diagnóstico: se evalúan duración, repercusión funcional, desarrollo y presencia en más de un contexto.",
    "o": {
      "A": "La timidez describe una forma de relacionarse y no integra los criterios nucleares de TDAH.",
      "C": "El letargo obliga a valorar sueño, enfermedad u otras causas y no es un síntoma definitorio de inatención.",
      "D": "El aislamiento social puede tener múltiples explicaciones y no define el TDAH."
    },
    "src": "SAMHSA · Criterios DSM-5 de TDAH, tabla 1, síntomas de inatención",
    "src_url": "https://library.samhsa.gov/sites/default/files/sma15-4925.pdf"
  },
  {
    "originalId": "febrero-2025:132",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La evidencia identifica una contribución genética importante, con múltiples variantes y posibles interacciones con otros factores del desarrollo. No existe una única causa que explique todos los casos.",
    "o": {
      "A": "Los estudios poblacionales no muestran que las vacunas causen autismo.",
      "B": "Los estilos de crianza no explican el origen del autismo. Atribuírselo a la familia carece de fundamento.",
      "D": "El nivel socioeconómico puede afectar el acceso a evaluación y apoyos, pero no constituye por sí mismo una causa demostrada."
    },
    "src": "Organización Mundial de la Salud · Autismo, factores asociados y evidencia sobre vacunación",
    "src_url": "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders",
    "stem": "¿Cuál de los siguientes factores tiene una contribución respaldada por la evidencia al origen multifactorial del autismo?",
    "options": [
      "Recibir las vacunas del calendario",
      "El estilo de crianza",
      "Variantes genéticas que influyen en el neurodesarrollo",
      "El nivel socioeconómico bajo por sí solo"
    ]
  },
  {
    "originalId": "febrero-2025:133",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Un mecanismo relatado que cambia de manera importante o que el niño no podría realizar según su desarrollo es una señal de alarma. Corresponde documentar los hallazgos, valorar su seguridad y activar la evaluación de protección según el contexto.",
    "o": {
      "A": "Un moretón aislado en la espinilla de un niño que camina, con mecanismo concordante, es frecuente en el juego. La localización y el desarrollo importan.",
      "C": "El retraso del desarrollo requiere estudio y apoyo. Por sí solo, sin otros datos, no atribuye una lesión a maltrato.",
      "D": "El temor transitorio a personas desconocidas puede ser esperable según la edad y no explica el origen de una lesión."
    },
    "src": "NICE CG89 · Child maltreatment, definición de explicación inadecuada y evaluación de lesiones",
    "src_url": "https://www.nice.org.uk/guidance/cg89/resources/child-maltreatment-when-to-suspect-maltreatment-in-under-18s-pdf-975697287109",
    "stem": "Al evaluar una lesión en pediatría, ¿qué dato aumenta específicamente la preocupación por un posible maltrato físico?",
    "options": [
      "Equimosis en la espinilla tras un golpe presenciado en un niño que camina",
      "Relatos incompatibles entre sí y mecanismo imposible para el desarrollo del niño",
      "Retraso del lenguaje aislado",
      "Temor transitorio a personas desconocidas"
    ]
  },
  {
    "originalId": "febrero-2025:134",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "El equipo acuerda con el niño y su familia objetivos significativos de función, participación y calidad de vida. Pueden incluir comunicarse, desplazarse con apoyos, aliviar dolor o realizar actividades elegidas.",
    "o": {
      "A": "La rehabilitación y los apoyos no eliminan la lesión cerebral que originó el cuadro.",
      "C": "Prevenir contracturas y otras complicaciones es importante, pero constituye una parte del plan integral.",
      "D": "La independencia total no es una meta universal. Las metas se individualizan según necesidades, capacidades y preferencias."
    },
    "src": "NICE NG62 · Cerebral palsy in under 25s, programa funcional individualizado y atención multidisciplinaria",
    "src_url": "https://www.nice.org.uk/guidance/ng62/evidence/full-guideline-pdf-4357166226",
    "stem": "¿Qué objetivo general debe orientar el plan interdisciplinario de atención de un niño con parálisis cerebral?",
    "options": [
      "Eliminar por completo la lesión cerebral",
      "Mejorar función, participación y calidad de vida según metas acordadas",
      "Limitar el plan a evitar contracturas",
      "Exigir independencia total como criterio de éxito"
    ]
  },
  {
    "originalId": "febrero-2025:135",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La fibrosis quística es autosómica recesiva. Si ambos progenitores son portadores de variantes causantes en CFTR, cada embarazo tiene una probabilidad de uno en cuatro de que el hijo herede ambas y tenga la enfermedad.",
    "o": {
      "A": "El humo del tabaco puede empeorar la salud respiratoria, pero no transmite las variantes de CFTR.",
      "C": "La prematuridad puede asociarse a otros problemas pulmonares y no explica la herencia de la fibrosis quística.",
      "D": "El bajo peso al nacer no establece la condición genética ni determina el riesgo de recurrencia familiar."
    },
    "src": "GeneReviews · Cystic Fibrosis, asesoramiento genético y riesgo para los hermanos",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK1250/",
    "stem": "¿Qué antecedente identifica de manera más específica un mayor riesgo de fibrosis quística en un recién nacido?",
    "options": [
      "Exposición ambiental al humo de tabaco",
      "Hermano con fibrosis quística y ambos progenitores portadores confirmados",
      "Nacimiento prematuro",
      "Bajo peso al nacer"
    ]
  },
  {
    "originalId": "febrero-2025:136",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La inyección conjuntival bilateral, habitualmente indolora y sin exudado, es uno de los hallazgos principales de Kawasaki. Se interpreta junto con la fiebre y los cambios mucocutáneos y de las extremidades.",
    "o": {
      "A": "La secreción purulenta abundante sugiere una causa infecciosa de conjuntivitis y no es típica de Kawasaki.",
      "C": "Las vesículas agrupadas en el párpado orientan a una lesión herpética y no son el signo ocular clásico.",
      "D": "Una hemorragia subconjuntival aislada no corresponde a la inyección conjuntival bilateral típica."
    },
    "src": "Royal Children’s Hospital Melbourne · Kawasaki disease, manifestaciones clínicas principales",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/Kawasaki_disease/",
    "stem": "Un niño tiene cinco días de fiebre, labios fisurados, exantema polimorfo y edema de manos. ¿Qué hallazgo ocular apoyaría la sospecha de enfermedad de Kawasaki?",
    "options": [
      "Secreción conjuntival purulenta abundante",
      "Inyección conjuntival bilateral sin exudado",
      "Vesículas agrupadas en un párpado",
      "Hemorragia subconjuntival aislada"
    ]
  },
  {
    "originalId": "febrero-2025:137",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En un niño sano con varicela típica y leve se ofrecen líquidos, medidas para aliviar el prurito y prevenir lesiones por rascado, y paracetamol si hay malestar. Se reevalúa si aparecen signos de sobreinfección, dificultad respiratoria o deterioro general.",
    "o": {
      "A": "Los antibióticos no actúan contra el virus varicela-zóster. Se reservan para una sobreinfección bacteriana cuando corresponde.",
      "B": "El aciclovir intravenoso se reserva para enfermedad grave o pacientes de alto riesgo. No se indica de rutina en este caso.",
      "D": "Los corticoides sistémicos no son tratamiento de la varicela no complicada y pueden aumentar el riesgo de enfermedad grave."
    },
    "src": "CDC · How to Treat Chickenpox, cuidados domiciliarios e indicaciones de antivirales",
    "src_url": "https://www.cdc.gov/chickenpox/treatment/",
    "stem": "Un niño inmunocompetente de 5 años presenta varicela típica, prurito y febrícula, sin complicaciones ni factores de riesgo de enfermedad grave. ¿Cuál es el manejo inicial?",
    "options": [
      "Antibiótico oral de rutina",
      "Aciclovir intravenoso",
      "Cuidados sintomáticos, hidratación y medidas para aliviar el prurito",
      "Corticoide sistémico"
    ]
  },
  {
    "originalId": "febrero-2025:138",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El dolor súbito en el hipocondrio izquierdo irradiado al hombro y el presíncope sugieren sangrado por rotura de un bazo aumentado de tamaño. Requiere evaluación de urgencia.",
    "o": {
      "A": "Una neumonía puede causar fiebre y síntomas respiratorios, pero no explica bien este episodio tras el golpe.",
      "B": "La hepatitis puede acompañar a la mononucleosis y alterar las transaminasas. No explica el dolor izquierdo súbito con presíncope.",
      "D": "La meningitis se sospecha ante cefalea, fiebre y signos meníngeos."
    },
    "src": "AAFP · Infectious Mononucleosis: Rapid Evidence Review, complicaciones esplénicas",
    "src_url": "https://www.aafp.org/afp/2023/0100/infectious-mononucleosis",
    "stem": "Un adolescente con mononucleosis presenta dolor súbito en el hipocondrio izquierdo irradiado al hombro y presíncope tras un golpe leve. ¿Qué complicación debe descartarse de urgencia?",
    "options": [
      "Neumonía",
      "Hepatitis",
      "Esplenomegalia y rotura esplénica",
      "Meningitis"
    ]
  },
  {
    "originalId": "febrero-2025:139",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El consumo habitual de bebidas azucaradas suma energía a la alimentación y favorece el aumento excesivo de peso. Para la hidratación cotidiana se recomienda agua.",
    "o": {
      "A": "La actividad física regular favorece un balance energético saludable.",
      "B": "Las frutas y verduras forman parte de la alimentación recomendada para esta edad.",
      "D": "Dormir lo suficiente es un hábito saludable. El riesgo se asocia con el sueño insuficiente."
    },
    "src": "Ministerio de Salud de la Nación · Alimentación de 6 a 10 años, bebidas y hábitos saludables",
    "src_url": "https://www.argentina.gob.ar/salud/crecerconsalud/seisadiez/alimentacion"
  },
  {
    "originalId": "febrero-2025:140",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La preocupación excesiva sobre varios temas, difícil de controlar durante al menos seis meses y con repercusión funcional, caracteriza el trastorno. Puede acompañarse de inquietud o irritabilidad.",
    "o": {
      "A": "El ánimo deprimido y la pérdida de interés orientan a un trastorno depresivo.",
      "B": "La inatención persistente sin preocupación excesiva requiere evaluar otras causas, entre ellas el TDAH.",
      "D": "El temor limitado a la evaluación por pares sugiere ansiedad social."
    },
    "src": "Manual MSD profesional · Trastorno de ansiedad generalizada en niños y adolescentes, síntomas y diagnóstico",
    "src_url": "https://www.msdmanuals.com/professional/pediatrics/psychiatric-disorders-in-children-and-adolescents/generalized-anxiety-disorder-in-children-and-adolescents",
    "stem": "¿Qué patrón orienta específicamente a un trastorno de ansiedad generalizada en un adolescente?",
    "options": [
      "Tristeza y pérdida de interés como síntomas centrales",
      "Inatención crónica sin preocupaciones excesivas",
      "Preocupación difícil de controlar por varias áreas durante seis meses, con inquietud e interferencia escolar",
      "Evitación limitada a situaciones de exposición social"
    ]
  },
  {
    "originalId": "febrero-2025:141",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Un intento previo aumenta el riesgo de conducta suicida futura. Ante este antecedente corresponde explorar la situación actual y los apoyos disponibles.",
    "o": {
      "A": "El apoyo familiar y social puede ser protector al facilitar la búsqueda de ayuda.",
      "B": "Las habilidades de afrontamiento ayudan a manejar situaciones estresantes.",
      "D": "Una valoración personal positiva no constituye el antecedente de riesgo señalado."
    },
    "src": "CDC · Risk and Protective Factors for Suicide, factores individuales y relacionales",
    "src_url": "https://www.cdc.gov/suicide/risk-factors/index.html",
    "stem": "¿Cuál de estos antecedentes aumenta el riesgo de suicidio en adolescentes?",
    "options": [
      "Apoyo familiar y social",
      "Habilidades de afrontamiento efectivas",
      "Intento de suicidio previo",
      "Autoestima alta"
    ]
  },
  {
    "originalId": "febrero-2025:142",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Corresponde escuchar con calma, registrar las palabras espontáneas y comunicar la situación a la autoridad local de protección para coordinar seguridad y atención integral. La asistencia clínica continúa en paralelo.",
    "o": {
      "A": "El interrogatorio detallado o sugestivo puede revictimizar. Se pregunta solo lo necesario para la atención y la seguridad.",
      "C": "Esperar lesiones retrasa la protección. El examen se ofrece con personal capacitado y un examen normal no descarta abuso.",
      "D": "La confrontación puede exponer al niño a represalias y comprometer su seguridad."
    },
    "src": "Ministerio de Salud de la Nación · Atención integral de la salud ante situaciones de violencias por motivos de género, abordaje de niñas, niños y adolescentes",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/08/atencion_integral_de_la_salud_ante_situaciones_de_violencias_por_motivos_de_genero_2982024.pdf",
    "stem": "En una guardia argentina, un niño clínicamente estable relata espontáneamente una situación de abuso sexual. Cubiertas sus necesidades médicas urgentes, ¿qué conducta corresponde ante el relato?",
    "options": [
      "Interrogarlo repetidamente para reconstruir los detalles",
      "Escucharlo sin inducir respuestas, registrar el relato y activar el sistema local de protección",
      "Esperar a encontrar lesiones físicas antes de comunicar la situación",
      "Confrontar al presunto agresor en presencia del niño"
    ]
  },
  {
    "originalId": "febrero-2025:143",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Las crisis recurrentes de horas de duración con dolor pulsátil, náuseas y fotofobia, seguidas de recuperación completa, orientan a migraña.",
    "o": {
      "A": "Un tumor preocupa ante progresión sostenida, vómitos matinales o signos neurológicos focales.",
      "B": "La meningitis suele ser aguda y puede asociar fiebre, rigidez de nuca y deterioro general.",
      "D": "El glaucoma agudo suele acompañarse de ojo rojo doloroso y alteraciones visuales."
    },
    "src": "Royal Children’s Hospital Melbourne · Migraine, presentación clínica pediátrica",
    "src_url": "https://www.rch.org.au/kidsinfo/fact_sheets/Migraine/",
    "stem": "Un adolescente tiene crisis de cefalea pulsátil de varias horas, con náuseas y fotofobia. Está asintomático entre episodios y el examen neurológico es normal. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Tumor cerebral",
      "Meningitis",
      "Migraña",
      "Glaucoma"
    ]
  },
  {
    "originalId": "febrero-2025:144",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En la costra láctea leve se pueden ablandar las escamas con un emoliente apto para bebés y retirarlas suavemente durante el lavado, sin arrancarlas.",
    "o": {
      "A": "El corticoide tópico puede considerarse ante inflamación importante bajo indicación médica.",
      "B": "Un antifúngico tópico puede considerarse en formas persistentes y no es necesario de entrada en este caso.",
      "D": "Las escamas sin signos de infección bacteriana no justifican antibióticos."
    },
    "src": "NHS · Rashes in babies and children, cradle cap",
    "src_url": "https://www.nhs.uk/symptoms/rashes-babies-and-children/",
    "stem": "Un lactante sano presenta escamas grasosas limitadas al cuero cabelludo, sin inflamación importante ni sobreinfección. ¿Qué cuidado inicial se recomienda?",
    "options": [
      "Corticoide tópico de rutina",
      "Antifúngico tópico de rutina",
      "Emoliente apto para bebés, lavado y cepillado suave",
      "Antibiótico oral"
    ]
  },
  {
    "originalId": "febrero-2025:145",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El estridor en reposo con aumento del trabajo respiratorio indica posible obstrucción de la vía aérea superior y requiere evaluación urgente.",
    "o": {
      "A": "Una tos seca aislada no indica por sí sola obstrucción de la vía aérea.",
      "B": "La tos nocturna orienta el diagnóstico, pero por sí sola no establece dificultad respiratoria aguda.",
      "D": "La mejoría con el reposo no equivale a un signo de obstrucción en reposo."
    },
    "src": "Royal Children’s Hospital Melbourne · Clinical Practice Guidelines: Cough, red flags",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/cough/",
    "stem": "En un niño con tos persistente, ¿qué hallazgo obliga a evaluar de urgencia la permeabilidad de la vía aérea?",
    "options": [
      "Tos seca aislada",
      "Tos de predominio nocturno sin dificultad respiratoria",
      "Estridor en reposo con tiraje",
      "Tos que mejora con el reposo"
    ]
  },
  {
    "originalId": "febrero-2025:146",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En el pulmón inmaduro, la ventilación invasiva prolongada y la exposición al oxígeno pueden contribuir a lesión e inflamación pulmonar y aumentar el riesgo de displasia broncopulmonar.",
    "o": {
      "A": "La leche humana es una medida de soporte nutricional del prematuro.",
      "B": "El surfactante se utiliza para tratar el síndrome de dificultad respiratoria por déficit de surfactante.",
      "D": "Los corticoides antenatales se indican para favorecer la maduración pulmonar cuando se prevé un nacimiento prematuro."
    },
    "src": "Manual MSD profesional · Bronchopulmonary Dysplasia, etiología y factores de riesgo",
    "src_url": "https://www.msdmanuals.com/professional/pediatrics/respiratory-problems-in-neonates/bronchopulmonary-dysplasia-bpd"
  },
  {
    "originalId": "febrero-2025:147",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En un recién nacido de término, la ausencia de expulsión de meconio a las 48 horas obliga a evaluar obstrucción distal, incluida la enfermedad de Hirschsprung. El dato es orientador y requiere estudio.",
    "o": {
      "A": "La diarrea puede presentarse con enterocolitis asociada, pero no describe el retraso de la primera deposición.",
      "B": "El vómito bilioso también es una urgencia y puede acompañar una obstrucción. No informa cuándo se eliminó meconio.",
      "D": "La distensión puede acompañar la obstrucción, pero no establece el momento de la primera deposición."
    },
    "src": "OMS Europa · Manual de atención neonatal 2025, retraso en la eliminación del meconio",
    "src_url": "https://iris.who.int/bitstream/handle/10665/382855/WHO-EURO-2025-12067-51839-79447-eng.pdf?sequence=1",
    "stem": "¿Qué alteración del momento de la primera deposición orienta a enfermedad de Hirschsprung en un recién nacido de término?",
    "options": [
      "Diarrea explosiva",
      "Vómitos biliosos",
      "Falta de eliminación de meconio en las primeras 48 horas",
      "Distensión abdominal leve"
    ]
  },
  {
    "originalId": "febrero-2025:148",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La hipoglucemia grave con convulsiones requiere glucosa intravenosa inmediata junto con la estabilización. Se continúa con una infusión y controles precoces de glucemia para ajustar el aporte.",
    "o": {
      "B": "La alimentación sola es insuficiente ante convulsiones e hipoglucemia grave.",
      "C": "Demorar el tratamiento prolonga la exposición cerebral a la hipoglucemia.",
      "D": "Suspender la glucosa agrava el déficit energético. "
    },
    "src": "Canadian Paediatric Society · The screening and management of newborns at risk for low blood glucose, recién nacidos sintomáticos",
    "src_url": "https://cps.ca/en/documents/position/newborns-at-risk-for-low-blood-glucose",
    "stem": "Recién nacido con convulsiones e hipoglucemia grave confirmada, con acceso venoso disponible. ¿Qué tratamiento debe iniciarse de inmediato junto con la estabilización?",
    "options": [
      "Glucosa intravenosa",
      "Solo leche",
      "Esperar el siguiente control",
      "Suspender el aporte de glucosa"
    ]
  },
  {
    "originalId": "febrero-2025:149",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La incompatibilidad maternofetal con anticuerpos eritrocitarios, prueba de antiglobulina directa positiva y datos de hemólisis orienta a destrucción inmune de glóbulos rojos, con mayor producción de bilirrubina.",
    "o": {
      "A": "Una ingesta insuficiente puede aumentar la bilirrubina por un mecanismo no inmunológico.",
      "B": "El sexo femenino no demuestra hemólisis mediada por anticuerpos.",
      "D": "La menor edad gestacional aumenta el riesgo de hiperbilirrubinemia, pero no identifica su origen inmune."
    },
    "src": "AAP · Clinical Practice Guideline Revision: Management of Hyperbilirubinemia, 2022, enfermedad hemolítica isoinmune",
    "src_url": "https://publications.aap.org/pediatrics/article/150/3/e2022058859/188443",
    "stem": "¿Qué hallazgo orienta específicamente a hiperbilirrubinemia neonatal por hemólisis isoinmune?",
    "options": [
      "Lactancia con ingesta insuficiente",
      "Sexo femenino",
      "Incompatibilidad sanguínea con antiglobulina directa positiva y evidencia de hemólisis",
      "Prematuridad"
    ]
  },
  {
    "originalId": "febrero-2025:150",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La ictericia visible en las primeras 24 horas requiere medir la bilirrubina sérica dentro de las dos horas y evaluar causas patológicas, incluida la hemólisis.",
    "o": {
      "A": "La aparición después del primer día también requiere cuantificación según la edad y el contexto, pero no cumple el criterio temporal preguntado.",
      "B": "La extensión facial no permite estimar con precisión la concentración de bilirrubina.",
      "D": "La resolución durante la primera semana no expresa ese signo de aparición precoz."
    },
    "src": "NICE CG98 · Jaundice in newborn babies under 28 days, recomendación 1.2.10",
    "src_url": "https://www.nice.org.uk/guidance/cg98/resources/jaundice-in-newborn-babies-under-28-days-pdf-975756073669",
    "stem": "¿Qué dato temporal obliga a medir la bilirrubina sérica dentro de las dos horas por ictericia neonatal de inicio precoz?",
    "options": [
      "Comienzo después de las primeras 24 horas",
      "Color amarillo limitado a la cara a las 72 horas",
      "Ictericia visible a las 12 horas de vida",
      "Desaparición en la primera semana"
    ]
  },
  {
    "originalId": "febrero-2025:151",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "Se inicia fototerapia intensiva cuando la bilirrubina sérica total alcanza el umbral correspondiente a edad en horas, edad gestacional y factores de neurotoxicidad. Se controla la evolución con mediciones seriadas.",
    "o": {
      "B": "La exanguinotransfusión se reserva para su umbral específico o signos de encefalopatía bilirrubínica aguda intermedia o avanzada.",
      "C": "La inmunoglobulina puede considerarse en situaciones seleccionadas de hemólisis isoinmune al alcanzar el umbral de escalamiento.",
      "D": "El fenobarbital no reduce con la rapidez necesaria la bilirrubina en este escenario."
    },
    "src": "AAP · Clinical Practice Guideline Revision: Management of Hyperbilirubinemia, 2022, indicación de fototerapia intensiva",
    "src_url": "https://publications.aap.org/pediatrics/article/150/3/e2022058859/188443",
    "stem": "Un recién nacido de 38 semanas sin signos de encefalopatía tiene bilirrubina total por encima del umbral de fototerapia para sus horas de vida y por debajo del umbral de escalamiento. ¿Qué tratamiento corresponde?",
    "options": [
      "Fototerapia intensiva",
      "Exanguinotransfusión",
      "Inmunoglobulina intravenosa",
      "Fenobarbital"
    ]
  },
  {
    "originalId": "febrero-2025:152",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La exposición al humo de tabaco aumenta el riesgo de muerte súbita del lactante. Se aconseja mantener el embarazo, el hogar y el entorno del bebé libres de humo.",
    "o": {
      "A": "Acostarlo boca arriba para cada sueño es una medida protectora.",
      "B": "La lactancia materna se asocia con menor riesgo.",
      "C": "Compartir la habitación con el bebé en su propia cuna es una medida de sueño seguro."
    },
    "src": "Ministerio de Salud de la Nación · Sueño seguro, recomendaciones para el primer año",
    "src_url": "https://www.argentina.gob.ar/salud/crecerconsalud/suenioseguro/recomendaciones",
    "stem": "¿Qué exposición aumenta el riesgo de síndrome de muerte súbita del lactante?",
    "options": [
      "Dormir boca arriba",
      "Lactancia materna",
      "Dormir en su propia cuna en la habitación de los cuidadores",
      "Exposición al humo de tabaco"
    ]
  },
  {
    "originalId": "febrero-2025:153",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "En este paciente que requiere internación, la radiografía de tórax es la imagen inicial para evaluar compromiso pulmonar y buscar complicaciones como derrame. No determina por sí sola el agente causal.",
    "o": {
      "B": "En un lactante es difícil obtener esputo representativo y el cultivo no es un estudio por imágenes.",
      "C": "La gasometría puede valorar el intercambio gaseoso en cuadros graves, pero no localiza una consolidación.",
      "D": "La tomografía no es el estudio inicial habitual y se reserva para problemas específicos."
    },
    "src": "Sociedad Argentina de Pediatría · Recomendaciones para el manejo de las infecciones respiratorias agudas bajas en menores de 2 años, 2021, neumonía",
    "src_url": "https://www.sap.org.ar/docs/pdf/consensos_consenso-irab-2021-121.pdf",
    "stem": "Un niño de 16 meses con sospecha de neumonía, hipoxemia y dificultad respiratoria requiere internación. Tras la estabilización, ¿cuál es el estudio por imágenes inicial?",
    "options": [
      "Radiografía de tórax",
      "Cultivo de esputo",
      "Gasometría arterial",
      "Tomografía computarizada de tórax"
    ]
  },
  {
    "originalId": "febrero-2025:154",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "El edema de la vía aérea superior produce estridor predominantemente inspiratorio, acompañado a menudo de tos perruna y disfonía.",
    "o": {
      "A": "La tos típica del crup es perruna. La expectoración no es su rasgo característico.",
      "C": "Las sibilancias orientan más a obstrucción de la vía aérea inferior.",
      "D": "El dolor faríngeo intenso, sobre todo con babeo o dificultad para tragar, obliga a considerar otros diagnósticos."
    },
    "src": "Royal Children’s Hospital Melbourne · Croup, signos clínicos",
    "src_url": "https://www.rch.org.au/kidsinfo/fact_sheets/croup/"
  },
  {
    "originalId": "febrero-2025:155",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "A los cinco meses y sin comorbilidades, una saturación persistentemente menor al 90 % indica oxígeno suplementario. También se evalúan hidratación, alimentación y trabajo respiratorio.",
    "o": {
      "A": "Los antibióticos no tratan la bronquiolitis viral y se reservan para infección bacteriana concomitante.",
      "B": "Los broncodilatadores no se recomiendan de rutina en la bronquiolitis.",
      "D": "Los corticoides inhalados o sistémicos no se recomiendan para este cuadro."
    },
    "src": "NICE NG9 · Bronchiolitis in children, recomendaciones 1.4.3 y 1.4.4",
    "src_url": "https://www.nice.org.uk/guidance/ng9/chapter/Recommendations",
    "stem": "Un lactante previamente sano de cinco meses con bronquiolitis presenta saturación persistente de 87 % en aire ambiente, confirmada con buena señal. ¿Qué intervención está indicada para corregir la hipoxemia?",
    "options": [
      "Antibióticos",
      "Broncodilatadores",
      "Oxígeno suplementario",
      "Corticoides"
    ]
  },
  {
    "originalId": "febrero-2025:156",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La tomografía multifásica con contraste permite evaluar el realce de la masa y su extensión local y vascular. La confirmación histológica, cuando corresponde, requiere tejido.",
    "o": {
      "A": "La ecografía puede detectar la masa, pero la ecografía convencional sola tiene limitaciones para caracterizarla y estadificarla.",
      "C": "La resonancia es una alternativa útil si la tomografía es indeterminada, existe contraindicación al contraste yodado o se necesita precisar compromiso venoso.",
      "D": "La urografía intravenosa no caracteriza adecuadamente el realce ni la extensión de la masa."
    },
    "src": "European Association of Urology · Renal Cell Carcinoma, Diagnostic Evaluation, evaluación radiológica",
    "src_url": "https://uroweb.org/guidelines/renal-cell-carcinoma/chapter/diagnostic-evaluation",
    "stem": "En un adulto con una masa renal sólida hallada en la ecografía, función renal conservada y sin contraindicación al contraste yodado, ¿qué estudio se recomienda de entrada para caracterizarla y evaluar su extensión abdominal?",
    "options": [
      "Ecografía abdominal convencional sin contraste",
      "Tomografía abdominal multifásica con contraste intravenoso",
      "Resonancia magnética como única estrategia inicial obligatoria",
      "Urografía intravenosa"
    ]
  },
  {
    "originalId": "febrero-2025:157",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "Una excreción de al menos 300 mg de proteínas en 24 horas define proteinuria significativa. Puede evaluarse también con una relación proteína/creatinina en muestra aislada. La atención de la hipertensión grave no debe esperar la recolección.",
    "o": {
      "A": "La presión arterial establece hipertensión, pero no cuantifica la pérdida urinaria de proteínas.",
      "C": "El edema puede aparecer en embarazos normales y no mide proteinuria.",
      "D": "La trombocitopenia puede indicar compromiso hematológico en la preeclampsia, pero no demuestra proteinuria."
    },
    "src": "FASGO · Consenso de trastornos hipertensivos del embarazo, diciembre de 2025, criterios diagnósticos",
    "src_url": "https://www.fasgo.org.ar/images/Consenso_THE_FASGO_Diciembre_2025.pdf",
    "stem": "En una embarazada con hipertensión de comienzo después de la semana 20, ¿qué resultado documenta proteinuria significativa al evaluar preeclampsia?",
    "options": [
      "Hipertensión arterial mayor a 140/90 mmHg",
      "Proteinuria mayor o igual a 300 mg en orina de 24 horas",
      "Edema generalizado",
      "Trombocitopenia"
    ]
  },
  {
    "originalId": "febrero-2025:158",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La asociación de aftas orales, lesiones papulopustulosas tipo pseudofoliculitis y uveítis orienta a Behçet. Conviene preguntar por recurrencias, úlceras genitales y otros órganos afectados.",
    "o": {
      "A": "Stevens-Johnson suele presentarse en forma aguda con compromiso general, erosiones mucosas extensas y lesiones epidérmicas, a menudo tras un fármaco.",
      "C": "El lupus puede causar úlceras orales, pero la combinación de pseudofoliculitis y uveítis favorece Behçet.",
      "D": "Crohn también puede asociar aftas y uveítis. Sin síntomas intestinales y con estas lesiones cutáneas, Behçet integra mejor los hallazgos."
    },
    "src": "Manual MSD profesional · Enfermedad de Behçet, manifestaciones y diagnóstico",
    "src_url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/beh%C3%A7et-disease"
  },
  {
    "originalId": "febrero-2025:159",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La TSH alta con T4 libre baja establece hipotiroidismo primario manifiesto. Los anticuerpos anti-TPO apoyan una etiología autoinmune y son los que se recomienda considerar en este contexto.",
    "o": {
      "A": "Los anti-tiroglobulina también pueden estar presentes en Hashimoto, pero no son la determinación inicial recomendada por esta guía.",
      "C": "Los anticuerpos contra el receptor de TSH se solicitan principalmente al evaluar enfermedad de Graves.",
      "D": "Los anticuerpos antitransglutaminasa se utilizan en la evaluación de enfermedad celíaca."
    },
    "src": "NICE NG145 · Thyroid disease, recomendación 1.3.1",
    "src_url": "https://www.nice.org.uk/guidance/NG145/chapter/recommendations",
    "stem": "Una mujer de 45 años tiene fatiga, bocio difuso, TSH elevada y T4 libre baja. Según NICE, ¿qué anticuerpo conviene solicitar inicialmente para evaluar una causa autoinmune del hipotiroidismo?",
    "options": [
      "Anti-tiroglobulina",
      "Anti-peroxidasa tiroidea (anti-TPO)",
      "Anti-receptor de TSH",
      "Anti-transglutaminasa tisular"
    ]
  },
  {
    "originalId": "febrero-2025:160",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "Los cuerpos de Nissl contienen retículo endoplasmático rugoso y ribosomas. Allí se sintetizan proteínas que la neurona necesita, entre ellas proteínas de membrana y de secreción.",
    "o": {
      "B": "Los neurotransmisores destinados a la liberación se almacenan en vesículas sinápticas.",
      "C": "El aislamiento del axón depende de la mielina producida por células gliales.",
      "D": "El impulso se propaga mediante cambios de potencial a través de la membrana del axón."
    },
    "src": "StatPearls · Histology, Rough Endoplasmic Reticulum, sustancia de Nissl",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK563126/",
    "stem": "¿Cuál es la función principal de los cuerpos de Nissl en la neurona?",
    "options": [
      "Síntesis de proteínas",
      "Almacenamiento vesicular de neurotransmisores",
      "Aislamiento eléctrico del axón",
      "Conducción del impulso nervioso"
    ]
  },
  {
    "originalId": "febrero-2025:161",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "El borde en cepillo prominente corresponde a las microvellosidades apicales del túbulo proximal, que amplían la superficie de reabsorción. Las mitocondrias sostienen el transporte activo.",
    "o": {
      "A": "El túbulo distal tiene epitelio cúbico y mitocondrias, pero carece del borde en cepillo prominente.",
      "B": "El colector presenta límites celulares más definidos y carece del borde en cepillo típico del proximal.",
      "D": "La rama delgada tiene epitelio plano simple y la rama ascendente gruesa no exhibe este borde en cepillo."
    },
    "src": "Universidad de Michigan · Urinary Tract Histology, comparación entre túbulos proximal y distal",
    "src_url": "https://open.umich.edu/sites/default/files/downloads/120808.mhortsch.urinarytracthistology.handout.pdf",
    "stem": "En la corteza renal se observa un túbulo contorneado con epitelio cúbico simple, abundantes mitocondrias y borde en cepillo prominente. ¿Qué estructura es?",
    "options": [
      "Túbulo contorneado distal",
      "Túbulo colector",
      "Túbulo contorneado proximal",
      "Asa de Henle"
    ]
  },
  {
    "originalId": "febrero-2025:162",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En la ficha argentina de GLOBOCAN 2022, próstata ocupa el primer puesto por casos nuevos estimados en varones de todas las edades. El indicador es incidencia, no mortalidad.",
    "o": {
      "A": "Pulmón figura tercero en la clasificación masculina por casos.",
      "B": "El cáncer colorrectal figura segundo en esa clasificación.",
      "D": "El melanoma cutáneo no encabeza la incidencia estimada en varones."
    },
    "src": "IARC · GLOBOCAN 2022, Argentina, principales tumores por número estimado de casos en varones",
    "src_url": "https://gco.iarc.who.int/media/globocan/factsheets/populations/32-argentina-fact-sheet.pdf",
    "stem": "Según GLOBOCAN 2022, ¿qué localización ocupó el primer puesto por número estimado de casos nuevos de cáncer en varones en la Argentina, excluido el cáncer de piel no melanoma?",
    "options": [
      "Pulmón",
      "Colorrecto",
      "Próstata",
      "Melanoma cutáneo"
    ]
  },
  {
    "originalId": "febrero-2025:163",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "La pérdida de interés o placer es anhedonia. Para diagnosticar un episodio depresivo mayor debe estar presente al menos uno de los dos síntomas centrales: ánimo deprimido o anhedonia, además de los demás criterios.",
    "o": {
      "B": "El apetito puede aumentar o disminuir. Ese cambio cuenta como síntoma, pero no es uno de los dos centrales.",
      "C": "La fatiga es frecuente y puede sumar un criterio, aunque no sustituye a los síntomas centrales.",
      "D": "La inutilidad y la culpa excesiva pueden formar parte del episodio, pero no definen por sí solas el criterio central."
    },
    "src": "VA/DoD · Clinical Practice Guideline for the Management of Major Depressive Disorder, criterios del episodio depresivo mayor",
    "src_url": "https://www.healthquality.va.gov/guidelines/MH/mdd/VADoDMDDCPGFinal508.pdf",
    "stem": "Además del ánimo deprimido, ¿cuál de estos síntomas es el otro síntoma central de un episodio depresivo mayor?",
    "options": [
      "Pérdida de interés o placer en actividades",
      "Aumento del apetito",
      "Fatiga o pérdida de energía",
      "Sentimientos de culpa o inutilidad"
    ]
  },
  {
    "originalId": "diciembre-2025:1",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Dos filtrados estimados menores de 60 separados por seis meses, en situación estable, documentan enfermedad renal crónica. Ambos valores corresponden a G3b (30–44 mL/min/1,73 m²).",
    "o": {
      "A": "Un filtrado persistentemente cercano a 40 está reducido.",
      "B": "Una lesión renal aguda requiere un cambio reciente de creatinina o diuresis. El caso documenta cronicidad.",
      "D": "El filtrado aislado no demuestra proteinuria nefrótica ni hipoalbuminemia."
    },
    "src": "KDIGO 2024 · Evaluación y manejo de la enfermedad renal crónica, definición, cronicidad y categoría G3b",
    "src_url": "https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf",
    "stem": "Paciente con eGFR de 42 y 40 mL/min/1,73 m² en mediciones separadas por seis meses, estable y sin lesión renal aguda intercurrente. ¿Qué diagnóstico establece esa persistencia?",
    "options": [
      "Función renal normal",
      "Lesión renal aguda de horas",
      "Enfermedad renal crónica",
      "Síndrome nefrótico demostrado"
    ]
  },
  {
    "originalId": "diciembre-2025:2",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "El dolor lumbar inflamatorio mejora con ejercicio. La columna en caña de bambú por puentes óseos entre vértebras orienta a espondiloartritis axial radiográfica, tradicionalmente llamada espondilitis anquilosante. La uveítis y la psoriasis son manifestaciones asociadas.",
    "o": {
      "A": "La artritis reumatoidea suele predominar en articulaciones periféricas y no explica este patrón de anquilosis lumbar.",
      "C": "El lupus puede causar artritis, pero la columna en caña de bambú no es característica.",
      "D": "El dolor mecánico de la artrosis suele empeorar con la carga y no integra las manifestaciones oculares y cutáneas."
    },
    "src": "NIAMS · Ankylosing Spondylitis, manifestaciones axiales y extraarticulares",
    "src_url": "https://www.niams.nih.gov/health-topics/ankylosing-spondylitis"
  },
  {
    "originalId": "diciembre-2025:3",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La otorrea por perforación en una otitis media puede inclinar la decisión hacia el antibiótico inmediato. Una vez tomada esa decisión, NICE indica amoxicilina 500 mg por vía oral cada 8 horas durante 5 a 7 días a esta edad, además de analgesia.",
    "o": {
      "A": "La analgesia es necesaria, pero no cumple la indicación de antibiótico ya acordada.",
      "C": "La asociación con clavulanato se reserva como segunda elección ante empeoramiento pese al tratamiento inicial.",
      "D": "Las gotas anestésicas no sustituyen el antibiótico indicado y deben evitarse cuando hay perforación u otorrea."
    },
    "src": "NICE NG91 · Otitis media aguda, tabla 1, antibiótico oral de primera elección entre 5 y 17 años",
    "src_url": "https://www.nice.org.uk/guidance/ng91/resources/otitis-media-acute-antimicrobial-prescribing-pdf-1837750121413",
    "stem": "Un adolescente de 17 años presenta otitis media aguda con otorrea por perforación espontánea. Está estable, sin complicaciones ni alergia a penicilina. Se decide iniciar antibiótico oral hoy. Según NICE NG91, ¿cuál es el esquema de primera elección?",
    "options": [
      "Solo ibuprofeno y observación",
      "Amoxicilina 500 mg cada 8 horas durante 5 a 7 días",
      "Amoxicilina-clavulánico como primera opción sistemática",
      "Solo gotas óticas anestésicas"
    ]
  },
  {
    "originalId": "diciembre-2025:4",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La inflamación dolorosa localizada sobre el saco lagrimal, en el canto medial, con salida de pus por los puntos lagrimales localiza el foco en el saco. La conjuntivitis puede ser secundaria.",
    "o": {
      "A": "Una conjuntivitis aislada causa hiperemia y secreción conjuntival, pero no explica la tumefacción focal del saco.",
      "B": "La blefaritis afecta los márgenes palpebrales, frecuentemente con costras en las pestañas.",
      "C": "El orzuelo es un nódulo palpebral localizado y no produce reflujo purulento desde el saco lagrimal."
    },
    "src": "Manual MSD · Dacryocystitis, signos y síntomas",
    "src_url": "https://www.msdmanuals.com/home/eye-disorders/eyelid-and-tearing-disorders/dacryocystitis"
  },
  {
    "originalId": "diciembre-2025:5",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "En una persona mayor con prurito intenso y ampollas tensas, la separación subepidérmica y el depósito lineal de IgG y C3 en la membrana basal apoyan penfigoide ampolloso.",
    "o": {
      "A": "El pénfigo vulgar presenta acantólisis intraepidérmica y depósitos intercelulares de IgG.",
      "B": "La dermatitis herpetiforme suele mostrar depósitos granulares de IgA en las papilas dérmicas.",
      "D": "La psoriasis produce placas eritematoescamosas y no este patrón ampollar inmunológico."
    },
    "src": "DermNet · Direct immunofluorescence, patrones de penfigoide ampolloso, pénfigo y dermatitis herpetiforme",
    "src_url": "https://dermnetnz.org/topics/direct-immunofluorescence",
    "stem": "Una mujer de 67 años presenta prurito intenso, ampollas tensas y erosiones en tronco y extremidades. La biopsia muestra una ampolla subepidérmica. En piel perilesional se observa depósito lineal de IgG y C3 en la unión dermoepidérmica. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Pénfigo vulgar",
      "Dermatitis herpetiforme",
      "Penfigoide ampolloso",
      "Psoriasis"
    ]
  },
  {
    "originalId": "diciembre-2025:6",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La doxiciclina es una opción preferida para la angiomatosis bacilar no complicada. En personas con VIH, la guía recomienda al menos tres meses de tratamiento para reducir las recaídas.",
    "o": {
      "A": "El aciclovir actúa contra determinados herpesvirus y no trata Bartonella.",
      "C": "El fluconazol es un antifúngico sin indicación para esta infección bacteriana.",
      "D": "La isoniazida se utiliza contra micobacterias y no es un esquema específico para angiomatosis bacilar."
    },
    "src": "NIH · Bartonellosis, guía de infecciones oportunistas en adultos y adolescentes con VIH, tratamiento preferido",
    "src_url": "https://clinicalinfo.hiv.gov/sites/clinicalinfo/files/guidelines/documents/adult-adolescent-oi/bartonellosis-adult-adolescent-oi.pdf",
    "stem": "Paciente con VIH avanzado y angiomatosis bacilar por Bartonella confirmada. ¿Cuál es un antibiótico específico recomendado para la enfermedad no complicada?",
    "options": [
      "Aciclovir",
      "Doxiciclina",
      "Fluconazol",
      "Isoniazida"
    ]
  },
  {
    "originalId": "diciembre-2025:7",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "El patrón de crisis orbitarias breves, intensas, repetidas y con signos autonómicos ipsilaterales orienta a cefalea en racimos. Para abortar una crisis se ofrece oxígeno al 100 % a por lo menos 12 L/min con máscara con reservorio sin reinhalación y/o un triptán subcutáneo o nasal si corresponde.",
    "o": {
      "B": "El paracetamol oral actúa demasiado lentamente para esta crisis y no se recomienda como abortivo en racimos.",
      "C": "El propranolol es preventivo en ciertos pacientes con migraña y no aborta esta crisis.",
      "D": "La amitriptilina tiene usos preventivos en otras cefaleas y no proporciona alivio inmediato en racimos."
    },
    "src": "NICE CG150 · Headaches in over 12s, recomendaciones 1.3.35–1.3.37",
    "src_url": "https://www.nice.org.uk/guidance/cg150/resources/headaches-in-over-12s-diagnosis-and-management-pdf-35109624582853",
    "stem": "Un adulto con cefalea en racimos conocida presenta otra crisis idéntica: dolor orbitario unilateral intenso de 45 minutos, inquietud, lagrimeo y congestión nasal ipsilaterales. ¿Qué tratamiento abortivo corresponde?",
    "options": [
      "Oxígeno al 100 % de alto flujo y/o sumatriptán subcutáneo si no está contraindicado",
      "Paracetamol oral y reposo en ambiente oscuro",
      "Propranolol oral",
      "Amitriptilina por la noche"
    ]
  },
  {
    "originalId": "diciembre-2025:8",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La desorientación y la asterixis en una persona con cirrosis, luego de evaluar otras causas, son compatibles con encefalopatía hepática manifiesta. La constipación puede precipitarla.",
    "o": {
      "A": "Una infección puede precipitar encefalopatía y debe buscarse, pero el caso no aporta datos que establezcan sepsis.",
      "B": "La hiponatremia puede alterar el sensorio y se comprueba con el sodio sérico. El caso ya excluyó otras causas.",
      "C": "Un sangrado digestivo puede actuar como precipitante, pero no se describen hematemesis, melena ni otros datos de sangrado."
    },
    "src": "Universidad de Washington · Diagnosis and Management of Hepatic Encephalopathy, clínica y factores precipitantes",
    "src_url": "https://www.hepatitisc.uw.edu/pdf/management-cirrhosis-related-complications/hepatic-encephalopathy-diagnosis-management/core-concept/all",
    "stem": "Paciente con cirrosis, constipación reciente, desorientación y asterixis. Se descartaron otras causas de alteración de conciencia. ¿Qué diagnóstico es más probable?",
    "options": [
      "Sepsis",
      "Hiponatremia",
      "Hemorragia digestiva",
      "Encefalopatía hepática"
    ]
  },
  {
    "originalId": "diciembre-2025:9",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "La etosuximida es de primera elección para ausencias típicas aisladas. La presencia de otros tipos de crisis cambia la elección porque la etosuximida no los cubre adecuadamente.",
    "o": {
      "A": "El valproato puede ser útil en epilepsias generalizadas con varios tipos de crisis, pero no es la primera elección para las ausencias aisladas del caso.",
      "C": "La carbamazepina puede exacerbar las ausencias.",
      "D": "La fenitoína tampoco está indicada y puede agravar estas crisis generalizadas."
    },
    "src": "NICE NG217 · Epilepsies, apartado 5.3, tratamiento de las crisis de ausencia",
    "src_url": "https://www.nice.org.uk/guidance/ng217/resources/epilepsies-in-children-young-people-and-adults-pdf-66143780239813",
    "stem": "Una niña con epilepsia de ausencias infantil tiene exclusivamente ausencias típicas, sin otros tipos de crisis. ¿Qué fármaco se recomienda como primera elección?",
    "options": [
      "Ácido valproico",
      "Etosuximida",
      "Carbamazepina",
      "Fenitoína"
    ]
  },
  {
    "originalId": "diciembre-2025:10",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "Los episodios de segundos provocados por cambios de posición y el nistagmo torsional con componente vertical superior en Dix-Hallpike identifican VPPB del canal posterior.",
    "o": {
      "A": "La neuritis vestibular produce un síndrome vestibular agudo sostenido, no crisis de segundos desencadenadas por posición.",
      "B": "Ménière suele producir crisis espontáneas más prolongadas asociadas a síntomas auditivos fluctuantes.",
      "D": "La migraña vestibular puede producir vértigo posicional, pero este nistagmo reproducible en la maniobra es característico del canal posterior."
    },
    "src": "AAO-HNSF · Guía clínica de vértigo posicional paroxístico benigno, actualización, diagnóstico del canal posterior",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/28248609/",
    "stem": "Una mujer de 27 años refiere vértigo de segundos al acostarse o mirar hacia arriba. En la maniobra de Dix-Hallpike aparece vértigo con nistagmo torsional y vertical hacia arriba que cede en menos de un minuto. ¿Cuál es el diagnóstico?",
    "options": [
      "Neuronitis vestibular",
      "Enfermedad de Ménière",
      "Vértigo posicional paroxístico benigno (VPPB)",
      "Migraña vestibular"
    ]
  },
  {
    "originalId": "diciembre-2025:11",
    "verifiedOn": "2026-11-29",
    "a": "C",
    "why": "La fase catarral seguida de más de dos semanas de tos paroxística con inspiración ruidosa y escasa fiebre sugiere coqueluche. A los 18 días está dentro de la ventana habitual para tratar a un adulto con azitromicina. El beneficio tardío es principalmente reducir la transmisión.",
    "o": {
      "A": "La bronquitis viral no se beneficia de amoxicilina y la evolución en fases con accesos orienta a coqueluche.",
      "B": "Una neumonía resulta menos probable con radiografía normal y sin signos focales. La levofloxacina no es la primera elección para coqueluche.",
      "D": "El asma puede causar tos nocturna, pero no explica tan bien la secuencia catarral y los paroxismos con inspiración ruidosa. El salbutamol no reduce el contagio."
    },
    "src": "Sociedad Argentina de Infectología · Coqueluche, actualización epidemiológica y recomendaciones 2025, diagnóstico y tratamiento",
    "src_url": "https://www.rehueong.com.ar/sites/default/files/2025-12/Coqueluche%20.2025-2026%20%20Actualizaci%C3%B3n%20epidemiol%C3%B3gica%20y%20recomendaciones%20para%20los%20profesionales%20de%20la%20Salud.pdf"
  },
  {
    "originalId": "diciembre-2025:12",
    "verifiedOn": "2026-11-29",
    "a": "A",
    "why": "Ante una exposición percutánea significativa, se inicia la profilaxis cuanto antes y se completa durante 28 días. Tenofovir disoproxil, lamivudina y dolutegravir constituyen un esquema preferido en una adulta con función renal conservada. Se realiza evaluación basal y seguimiento.",
    "o": {
      "B": "Lopinavir potenciado puede ser una alternativa en circunstancias particulares, pero no es el tercer fármaco preferido cuando puede usarse dolutegravir.",
      "C": "Dos fármacos durante siete días no constituyen el esquema ni la duración recomendados.",
      "D": "Limitarse al seguimiento omite la oportunidad de prevenir la infección tras una exposición significativa reciente."
    },
    "src": "Ministerio de Salud de la Nación · Atención integral de la salud, tabla 10, esquema y dosis de profilaxis posexposición en adultos",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/08/atencion_integral_de_la_salud_ante_situaciones_de_violencias_por_motivos_de_genero_2982024.pdf",
    "stem": "Una odontóloga adulta con función renal normal sufrió hace una hora una punción profunda con instrumental contaminado con sangre de una persona con VIH y viremia detectable. ¿Cuál es el esquema preferido de profilaxis posexposición si no hay contraindicaciones?",
    "options": [
      "Tenofovir 300 mg/día + lamivudina 300 mg/día + dolutegravir 50 mg/día por 28 días",
      "Tenofovir 300 mg/día + lamivudina 300 mg/día + lopinavir 400 mg/12 hs + ritonavir 100 mg/12 hs por 28 días",
      "Zidovudina + lamivudina por 7 días",
      "No iniciar tratamiento y realizar solo seguimiento serológico"
    ]
  },
  {
    "originalId": "diciembre-2025:13",
    "verifiedOn": "2026-11-29",
    "a": "D",
    "why": "La difenhidramina atraviesa la barrera hematoencefálica y puede producir somnolencia y menor atención. Se debe evitar conducir si hay sueño, mareo o dificultad para concentrarse.",
    "o": {
      "A": "La fibrosis pulmonar no es el efecto habitual que limita la conducción con este antihistamínico.",
      "B": "La formación de cálculos de urato no explica la advertencia sobre la atención al volante.",
      "C": "La ototoxicidad irreversible no es el efecto esperado que fundamenta esta precaución."
    },
    "src": "NHS · About diphenhydramine, efectos sedantes y conducción",
    "src_url": "https://www.nhs.uk/medicines/diphenhydramine/about-diphenhydramine/",
    "stem": "¿Qué efecto adverso de la difenhidramina debe advertirse especialmente antes de conducir?",
    "options": [
      "Fibrosis pulmonar habitual",
      "Nefrolitiasis por uratos",
      "Ototoxicidad irreversible habitual",
      "Somnolencia y disminución de la atención"
    ]
  },
  {
    "originalId": "diciembre-2025:14",
    "verifiedOn": "2026-11-29",
    "a": "B",
    "why": "El dolor localizado en la tuberosidad tibial durante el crecimiento, que aumenta al saltar y con la extensión resistida, indica apofisitis por tracción del tendón rotuliano. La fragmentación radiográfica apoya el diagnóstico en este contexto.",
    "o": {
      "A": "El dolor femoropatelar suele ser perirrotuliano o retropatelar, no focal en la apófisis tibial.",
      "C": "La tendinopatía rotuliana del saltador suele localizarse en el polo inferior de la rótula. Aquí el máximo dolor y la alteración radiográfica están en la tuberosidad tibial.",
      "D": "La osteocondritis disecante afecta hueso subcondral articular y puede dar derrame o bloqueo, sin esta lesión apofisaria."
    },
    "src": "American Academy of Orthopaedic Surgeons · Lesiones por sobrecarga en niños, enfermedad de Osgood-Schlatter",
    "src_url": "https://www.orthoinfo.org/es/diseases--conditions/sports-injuries/overuse-injuries-in-children/"
  },
  {
    "originalId": "diciembre-2025:15",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "StatPearls · Adult T-Cell Leukemia/Lymphoma, presentación clínica y evaluación",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK558968/",
    "why": "Las células con núcleo multilobulado en flor, el fenotipo T CD4 y la infección por HTLV-1 orientan a leucemia/linfoma T del adulto. La hipercalcemia, las lesiones cutáneas y las adenopatías refuerzan esa interpretación.",
    "o": {
      "A": "En Hodgkin clásico se esperan células de Reed-Sternberg en un fondo inflamatorio, no esta población leucémica de linfocitos T.",
      "B": "La leucemia linfocítica crónica habitual corresponde a un clon B maduro. La biopsia documenta linaje T.",
      "D": "La micosis fungoide también puede ser CD4 positiva, pero la combinación de células en flor, hipercalcemia e infección por HTLV-1 favorece leucemia/linfoma T del adulto."
    }
  },
  {
    "originalId": "diciembre-2025:16",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "American Family Physician · Cervical Radiculopathy, tabla 1, patrones por raíz",
    "src_url": "https://www.aafp.org/afp/2010/0101/p33.pdf",
    "why": "La debilidad para flexionar el codo y extender la muñeca, junto con hipoestesia en antebrazo radial y pulgar y menor reflejo braquiorradial, localiza mejor la lesión en C6.",
    "o": {
      "B": "C5 suele comprometer la abducción del hombro y la sensibilidad del brazo lateral. No explica tan bien la alteración del pulgar y de la extensión de muñeca.",
      "C": "C7 afecta sobre todo el tríceps, el reflejo tricipital y el dedo medio.",
      "D": "C8 compromete la flexión de los dedos y la sensibilidad hacia el borde cubital de la mano."
    },
    "stem": "Una mujer de 37 años consulta por cervicalgia irradiada al pulgar derecho. Tiene hipoestesia en el antebrazo lateral y el pulgar, debilidad de la flexión del codo y de la extensión de la muñeca, y reflejo braquiorradial disminuido. ¿Qué raíz está más probablemente afectada?",
    "options": [
      "C6",
      "C5",
      "C7",
      "C8"
    ]
  },
  {
    "originalId": "diciembre-2025:17",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica sobre diagnóstico y tratamiento de dengue, hallazgos que aumentan la sospecha",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/09/gpc_dengue_vb_1012025.pdf",
    "why": "Durante circulación local, la fiebre aguda con dolor retroocular, mialgias, leucopenia y descenso de plaquetas orienta a dengue. Los vómitos y la diarrea pueden acompañarlo. Es una sospecha clínica que requiere evaluar signos de alarma y seguimiento.",
    "o": {
      "A": "El norovirus suele producir un cuadro predominantemente digestivo y explica peor la combinación de dolor retroocular y citopenias.",
      "C": "La fiebre tifoidea puede causar fiebre y síntomas digestivos, pero el contexto del brote y los hallazgos asociados favorecen dengue.",
      "D": "La leptospirosis puede simular dengue. Cobran valor la exposición a agua contaminada, la sufusión conjuntival o el compromiso renal."
    },
    "stem": "Durante un brote local de dengue en el conurbano bonaerense, un adulto consulta por tres días de fiebre, dolor retroocular, mialgias intensas, vómitos y diarrea, sin síntomas respiratorios. Presenta leucopenia y descenso de plaquetas en controles sucesivos. ¿Qué diagnóstico se debe sospechar en primer término?",
    "options": [
      "Gastroenteritis por norovirus",
      "Dengue",
      "Fiebre tifoidea",
      "Leptospirosis"
    ]
  },
  {
    "originalId": "diciembre-2025:18",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "American Academy of Ophthalmology · Recommendations on Screening for Hydroxychloroquine Retinopathy, revisión 2025 publicada en 2026",
    "src_url": "https://www.aao.org/Assets/ca005314-383a-4c1b-bcfc-b8e4bb00a02c/639098636376870000/recommendations-on-screening-for-hyd",
    "why": "La toxicidad retiniana puede ser irreversible y comenzar antes de que haya síntomas. Tras la evaluación basal, la pesquisa incluye tomografía de coherencia óptica y autofluorescencia de fondo de ojo. A los siete años corresponde control anual.",
    "o": {
      "A": "El hemograma aporta información hematológica y no evalúa la retina.",
      "B": "El perfil hepático no permite detectar daño en los fotorreceptores.",
      "D": "La función renal influye en el riesgo de toxicidad, pero su medición no detecta retinopatía."
    },
    "stem": "Una mujer con artritis reumatoidea toma hidroxicloroquina desde hace siete años, sin síntomas visuales. ¿Qué control anual corresponde para detectar precozmente la toxicidad retiniana del fármaco?",
    "options": [
      "Hemograma",
      "Perfil hepático",
      "Evaluación oftalmológica con OCT y autofluorescencia de fondo de ojo",
      "Creatinina como único estudio"
    ]
  },
  {
    "originalId": "diciembre-2025:19",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "FDA · FLAGYL, ficha de metronidazol, interacciones con warfarina y otros anticoagulantes orales",
    "src_url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/012623s072lbl.pdf",
    "why": "El metronidazol puede potenciar el efecto de la warfarina, elevar el INR y aumentar el riesgo de sangrado. Corresponde controlar el INR y ajustar la anticoagulación según el resultado y el contexto clínico.",
    "o": {
      "A": "Las lágrimas artificiales lubrican la superficie ocular y no explican esta interacción sistémica.",
      "B": "La lactulosa es un laxante y no es el antimicrobiano que potencia la warfarina en este caso.",
      "C": "La solución salina no tiene esa interacción farmacológica."
    },
    "stem": "Paciente con dosis estable de warfarina presenta aumento del INR tras agregar un antimicrobiano. ¿Qué fármaco tiene una interacción reconocida que potencia la anticoagulación?",
    "options": [
      "Lágrimas artificiales",
      "Lactulosa",
      "Solución salina",
      "Metronidazol"
    ]
  },
  {
    "originalId": "diciembre-2025:20",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Endocrine Society · Pharmacological Management of Osteoporosis in Postmenopausal Women, recomendaciones 4.1 y 4.2",
    "src_url": "https://www.endocrine.org/clinical-practice-guidelines/osteoporosis-in-postmenopausal-women",
    "why": "Las fracturas vertebrales múltiples por fragilidad indican riesgo muy alto. La teriparatida estimula la formación ósea. Tras el ciclo se recomienda un antirresortivo para conservar la ganancia de densidad ósea.",
    "o": {
      "A": "Calcio y vitamina D cubren necesidades nutricionales, pero por sí solos son insuficientes ante fracturas vertebrales múltiples.",
      "B": "El denosumab es un antirresortivo que inhibe RANKL. No es la opción anabólica solicitada.",
      "C": "El alendronato reduce la resorción osteoclástica. Puede formar parte de una estrategia secuencial, pero no es un osteoformador."
    },
    "stem": "Una mujer posmenopáusica de 70 años tuvo varias fracturas vertebrales recientes por fragilidad. Se elige una estrategia inicial osteoformadora por su riesgo muy alto, sin contraindicaciones. ¿Qué opción cumple ese objetivo?",
    "options": [
      "Calcio + vitamina D como monoterapia",
      "Denosumab",
      "Bifosfonatos (alendronato semanal)",
      "Teriparatida (análogo de PTH)"
    ]
  },
  {
    "originalId": "diciembre-2025:21",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Bone Health and Osteoporosis Foundation · The clinician’s guide to prevention and treatment of osteoporosis, prevención primaria con FRAX de EE. UU.",
    "src_url": "https://doi.org/10.1007/s00198-021-05900-y",
    "why": "Con baja masa ósea en cuello femoral o cadera total, la BHOF propone considerar tratamiento si el FRAX estadounidense alcanza 3 % para cadera o 20 % para fractura osteoporótica mayor a diez años. Esta paciente supera ambos umbrales. Se especifica el modelo porque los umbrales dependen del país.",
    "o": {
      "A": "Un T-score de −1,9 en cuello femoral corresponde a baja masa ósea y no alcanza por sí solo el umbral densitométrico de osteoporosis.",
      "C": "Los dos criterios son alternativos: una probabilidad alta de fractura mayor también puede justificar tratamiento aunque el riesgo de cadera sea menor al 3 %.",
      "D": "La prevención primaria permite tratar a pacientes de alto riesgo antes de que sufran la primera fractura."
    },
    "stem": "Una mujer posmenopáusica de 67 años evaluada en Estados Unidos no tiene fracturas previas. Tiene T-score de −1,9 en cuello femoral y un FRAX estadounidense a diez años de 22 % para fractura osteoporótica mayor y 4,5 % para cadera. Según la BHOF, ¿qué interpretación corresponde?",
    "options": [
      "Tiene osteoporosis densitométrica por el T-score de −1,9",
      "Corresponde considerar tratamiento por baja masa ósea y FRAX elevado",
      "El único umbral aceptado es el de cadera, independientemente del riesgo de fractura mayor",
      "Debe esperarse una fractura antes de ofrecer tratamiento"
    ]
  },
  {
    "originalId": "diciembre-2025:22",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Chest imaging using signs, symbols, and naturalistic images · apartado Golden S-sign",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6893008/",
    "why": "La atelectasia eleva la cisura menor y una masa hiliar deforma su porción medial, generando la S de Golden. En un exfumador con pérdida de peso y hemoptisis hay que investigar un tumor bronquial obstructivo. El signo no determina la histología.",
    "o": {
      "A": "La tuberculosis puede causar hemoptisis y lesiones en lóbulos superiores, pero la deformación de la cisura sugiere una masa central con colapso distal.",
      "B": "Una consolidación neumónica simple no suele asociar esta pérdida de volumen y convexidad hiliar.",
      "D": "El derrame produce una opacidad pleural, habitualmente basal, y no el contorno de la cisura descrito."
    }
  },
  {
    "originalId": "diciembre-2025:23",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "American Society of Hematology · Porphyria cutanea tarda: a unique iron-related disorder, diagnóstico bioquímico",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11665602/",
    "why": "La fragilidad y las ampollas en dorso de manos fotoexpuestas, con hipertricosis y predominio urinario de uroporfirina, son típicas de porfiria cutánea tarda. El alcohol y la sobrecarga de hierro son factores asociados. El porfobilinógeno urinario suele ser normal.",
    "o": {
      "A": "En la protoporfiria eritropoyética predomina el dolor rápido tras la luz y aumenta la protoporfirina eritrocitaria, no la uroporfirina urinaria.",
      "C": "La porfiria aguda intermitente produce crisis neuroviscerales con porfobilinógeno elevado durante la crisis y no suele causar ampollas fotosensibles.",
      "D": "El lupus puede asociar fotosensibilidad, pero no explica el perfil de porfirinas y la fragilidad cutánea característica."
    },
    "stem": "Un hombre de 43 años con consumo crónico de alcohol presenta fragilidad cutánea y ampollas en dorso de manos fotoexpuestas, hiperpigmentación e hipertricosis facial. Tiene ferritina elevada, uroporfirina urinaria marcadamente aumentada y porfobilinógeno urinario normal. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Protoporfiria eritropoyética",
      "Porfiria cutánea tarda",
      "Porfiria aguda intermitente",
      "Lupus eritematoso sistémico"
    ]
  },
  {
    "originalId": "diciembre-2025:24",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Sociedad Argentina de Cardiología · Consenso de emergencias cardiovasculares 2026, algoritmo de síndrome coronario con elevación del ST",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/05/Consenso-emergencias-cardiovasculares-8.pdf",
    "why": "Ante un infarto con elevación persistente del ST se activa de inmediato la reperfusión. Si el centro puede realizar angioplastia primaria sin demora, es la estrategia preferida. La evaluación y el tratamiento antitrombótico se realizan en paralelo.",
    "o": {
      "A": "Los nitratos pueden aliviar el dolor si están indicados, pero observar la evolución posterga la reperfusión.",
      "B": "El ecocardiograma y los betabloqueantes no deben retrasar la apertura de la arteria en este escenario.",
      "D": "La antiagregación es parte del manejo, pero como única intervención ambulatoria deja al paciente sin reperfusión ni monitorización."
    },
    "stem": "Un hombre de 70 años tiene 30 minutos de dolor opresivo con sudoración y elevación persistente del ST en derivaciones anteriores contiguas. Está en un centro con hemodinamia que puede intervenir de inmediato. ¿Qué estrategia corresponde?",
    "options": [
      "Nitratos y observación",
      "Betabloqueante y esperar el ecocardiograma",
      "Activar el código infarto y realizar angioplastia primaria urgente",
      "Antiagregación sola y control ambulatorio"
    ]
  },
  {
    "originalId": "diciembre-2025:25",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Ministerio de Salud de la Nación · Algoritmo de manejo ambulatorio de neumonía adquirida en la comunidad, tratamiento en adultos sin comorbilidades",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-12/algoritmo-neumonia-adquirida-comunidad-reagudizacion-de-epoc-bronquitis.pdf",
    "why": "La clínica y el infiltrado nuevo son compatibles con neumonía adquirida en la comunidad. La estabilidad clínica, adecuada oxigenación, tolerancia oral y posibilidad de seguimiento permiten tratar con amoxicilina oral y pautas de alarma.",
    "o": {
      "A": "La radiografía no identifica por sí sola el germen. Esperar un cultivo en este paciente demora el tratamiento empírico indicado.",
      "B": "La ausencia de hipoxemia permite manejo ambulatorio, pero no justifica omitir el antibiótico en esta presentación.",
      "C": "Sin gravedad, comorbilidades ni factores de resistencia, la internación y el tratamiento endovenoso de amplio espectro son innecesarios."
    },
    "stem": "Un adulto de 45 años sin comorbilidades ni alergias tiene fiebre, tos con expectoración e infiltrado lobar nuevo. Está lúcido, normotenso, con FR 18/min, SpO₂ 97 % en aire ambiente y tolerancia oral. Puede regresar a control. ¿Cuál es la conducta inicial?",
    "options": [
      "Esperar cultivo de esputo antes de iniciar antibiótico",
      "Observación sin antibiótico porque la saturación es normal",
      "Internación y antibióticos endovenosos de amplio espectro",
      "Amoxicilina oral ambulatoria con seguimiento y pautas de alarma"
    ]
  },
  {
    "originalId": "diciembre-2025:26",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Ministerio de Salud de la Nación · Algoritmo de manejo ambulatorio de infección del tracto urinario en mujeres, cistitis aguda",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-12/algoritmo-itu-mujeres.pdf",
    "why": "La disuria y la polaquiuria sin flujo vaginal, fiebre ni dolor lumbar, con nitritos y leucocitos en orina, orientan a cistitis. En una adulta no gestante con función renal conservada, la nitrofurantoína oral por cinco días es una opción empírica recomendada.",
    "o": {
      "A": "La pielonefritis suele asociar fiebre, dolor lumbar o compromiso general. La nitrofurantoína no alcanza niveles adecuados en parénquima renal.",
      "C": "La uretritis puede causar disuria, pero los síntomas vesicales y los nitritos favorecen cistitis. Si hay exposición sexual de riesgo se evalúan ITS.",
      "D": "En vaginitis suelen predominar prurito, flujo o irritación vulvovaginal. Un antifúngico no trata una infección vesical bacteriana."
    },
    "stem": "Una mujer de 26 años no gestante, con función renal conservada, presenta disuria, polaquiuria y urgencia, sin fiebre, dolor lumbar ni síntomas vaginales. Hay leucocituria y nitritos positivos. ¿Cuál es el diagnóstico y tratamiento empírico más adecuado?",
    "options": [
      "Pielonefritis y antibiótico endovenoso",
      "Cistitis aguda y nitrofurantoína oral",
      "Uretritis gonocócica y ceftriaxona",
      "Vaginitis candidiásica y antifúngico"
    ]
  },
  {
    "originalId": "diciembre-2025:27",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "World Society of Emergency Surgery · Guía de colecistitis aguda litiásica, diagnóstico y colecistectomía laparoscópica temprana",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7643471/",
    "why": "El dolor persistente, la fiebre y la inflamación vesicular alrededor de un cálculo impactado orientan a colecistitis aguda. En un paciente apto para cirugía se indica internación, analgesia, antibiótico perioperatorio y colecistectomía laparoscópica temprana durante el mismo ingreso.",
    "o": {
      "A": "El cólico biliar simple no explica la fiebre ni la inflamación perivesicular. El alta dejaría sin tratar la complicación.",
      "C": "La colangitis afecta la vía biliar principal. Sin datos de obstrucción ductal o colangitis no corresponde CPRE de rutina.",
      "D": "Diferir sistemáticamente la cirugía expone a recurrencias y reingresos. Se prefiere resolverla en este ingreso si hay condiciones."
    },
    "stem": "Un hombre de 55 años, apto para cirugía, tiene 18 horas de dolor en hipocondrio derecho, fiebre y leucocitosis. La ecografía muestra cálculo impactado en cuello vesicular, pared de 5 mm, Murphy ecográfico y líquido perivesicular. Colédoco de calibre normal y bilirrubina normal. ¿Cuál es el diagnóstico y la conducta?",
    "options": [
      "Cólico biliar → analgesia y alta ambulatoria",
      "Colecistitis aguda → hospitalización, antibióticos y colecistectomía temprana (urgente/ precoz)",
      "Colangitis → antibióticos y CPRE inmediata",
      "Colecistitis aguda → hospitalizar, antibiótico y colecistectomía electiva"
    ]
  },
  {
    "originalId": "diciembre-2025:28",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "NOGG · Sección 8, manejo de las fracturas vertebrales osteoporóticas sintomáticas",
    "src_url": "https://www.nogg.org.uk/full-guideline/section-8-management-symptomatic-osteoporotic-vertebral-fractures",
    "why": "En una fractura estable sin compromiso neurológico se controla el dolor para permitir movilización progresiva y se inicia o ajusta la prevención secundaria de fracturas. La ortesis no es obligatoria y su uso se individualiza.",
    "o": {
      "B": "Sin déficit neurológico ni inestabilidad no hay indicación sistemática de fijación urgente.",
      "C": "El reposo prolongado favorece pérdida muscular y complicaciones de inmovilidad. El dolor debe tratarse.",
      "D": "Asegurar calcio y vitamina D es parte del cuidado, pero no sustituye la analgesia ni el tratamiento farmacológico antifractura indicado."
    },
    "stem": "Una mujer de 72 años con osteoporosis presenta una fractura por compresión de L2 tras caer de su altura. La fractura es estable, sin compromiso del canal ni déficit neurológico. ¿Qué manejo inicial corresponde?",
    "options": [
      "Analgesia, movilización según tolerancia y tratamiento para prevenir nuevas fracturas",
      "Cirugía urgente con fijación vertebral",
      "Reposo absoluto prolongado sin analgesia",
      "Solo calcio y vitamina D"
    ]
  },
  {
    "originalId": "diciembre-2025:29",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "American College of Gastroenterology · Acute Pancreatitis, guía 2024, hidratación y nutrición",
    "src_url": "https://webfiles.gi.org/links/journals/AJG-Clinical-Guidelines-Highlights-Acute-Pancreatitis-2024-FINAL.pdf",
    "why": "El dolor típico y la lipasa superior a tres veces el límite normal cumplen dos criterios diagnósticos de pancreatitis aguda. Se indica analgesia, hidratación con cristaloides ajustada a la volemia y reevaluación frecuente. En enfermedad leve se reinicia alimentación oral precoz según tolerancia.",
    "o": {
      "A": "Una gastritis no explica adecuadamente el dolor transfixiante con esa elevación de lipasa; el tratamiento ambulatorio aislado sería insuficiente.",
      "C": "La colecistitis suele dar dolor en hipocondrio derecho. Debe buscarse litiasis como causa de pancreatitis, pero el caso no demuestra infección vesicular.",
      "D": "La perforación suele producir irritación peritoneal. El cuadro descripto reúne criterios de pancreatitis y no justifica cirugía urgente por sí mismo."
    },
    "stem": "Un adulto de 48 años consulta por dolor epigástrico intenso irradiado a la espalda, vómitos y lipasa cinco veces el límite superior normal. Está estable, sin signos peritoneales ni falla orgánica. ¿Cuál es el diagnóstico y el manejo inicial?",
    "options": [
      "Gastritis y alta con inhibidor de la bomba de protones",
      "Pancreatitis aguda: analgesia, cristaloides con reevaluación y alimentación oral precoz según tolerancia",
      "Colecistitis y antibióticos como único tratamiento",
      "Úlcera perforada y cirugía inmediata"
    ]
  },
  {
    "originalId": "diciembre-2025:30",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Practical Neurology · Diagnosing ALS: the Gold Coast criteria and the role of EMG",
    "src_url": "https://pn.bmj.com/content/practneurol/early/2022/01/05/practneurol-2021-003256.full.pdf",
    "why": "La progresión motora combina signos de motoneurona superior (hiperreflexia y Babinski) e inferior (atrofia, fasciculaciones y denervación en la EMG). La distribución multirregional y la exclusión de otras causas apoyan ELA.",
    "o": {
      "B": "La miastenia causa debilidad fluctuante y fatigable sin signos piramidales ni denervación multirregional típica.",
      "C": "Una neuropatía desmielinizante periférica suele disminuir los reflejos. No explica el Babinski y se caracteriza por alteraciones desmielinizantes en la conducción.",
      "D": "La compresión cervical puede combinar signos segmentarios y de vía larga. Requiere correlato anatómico y se excluyó una causa estructural en este caso."
    },
    "stem": "Paciente con debilidad motora progresiva, atrofia, fasciculaciones, hiperreflexia y Babinski. La EMG confirma denervación activa y crónica en múltiples regiones y se excluyeron otras causas. ¿Cuál es el diagnóstico?",
    "options": [
      "Esclerosis lateral amiotrófica (ELA)",
      "Miastenia gravis",
      "Neuropatía periférica desmielinizante",
      "Mielopatía cervical compresiva"
    ]
  },
  {
    "originalId": "diciembre-2025:31",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "European Association of Urology · Non-muscle-invasive Bladder Cancer, diagnóstico e investigación de la hematuria",
    "src_url": "https://uroweb.org/guidelines/non-muscle-invasive-bladder-cancer/chapter/diagnosis",
    "why": "La hematuria visible indolora en un fumador exige descartar neoplasia urotelial. La cistoscopia permite inspeccionar la vejiga y orientar la resección o biopsia de una lesión. La evaluación también incluye la vía urinaria superior mediante imágenes.",
    "o": {
      "A": "La hiperplasia prostática puede sangrar, pero el tacto rectal y el PSA no evalúan el urotelio vesical.",
      "B": "La litiasis puede causar hematuria, pero una ecografía aislada no descarta tumor vesical en este contexto.",
      "D": "Sin datos de infección, atribuir el sangrado a cistitis y limitar la evaluación al urocultivo puede demorar el diagnóstico."
    },
    "stem": "Un fumador de 64 años presenta hematuria macroscópica indolora sin infección. Además de estudiar la vía urinaria superior, ¿qué diagnóstico prioritario y qué estudio para evaluar directamente la vejiga corresponden?",
    "options": [
      "Hiperplasia prostática y PSA",
      "Litiasis y ecografía aislada",
      "Tumor urotelial vesical y cistoscopia",
      "Infección urinaria y urocultivo como único estudio"
    ]
  },
  {
    "originalId": "diciembre-2025:32",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "National Cancer Institute · Hodgkin Lymphoma Treatment (PDQ), tratamiento del Hodgkin clásico en estadio temprano favorable",
    "src_url": "https://www.cancer.gov/types/lymphoma/hp/adult-hodgkin-treatment-pdq",
    "why": "El Hodgkin clásico localizado de riesgo favorable puede tratarse con quimioterapia ABVD y radioterapia del sitio comprometido. La elección de modalidad y duración depende del estadio, la respuesta y el balance entre control y toxicidad tardía.",
    "o": {
      "B": "R-CHOP es un esquema habitual de ciertos linfomas B no Hodgkin, no el tratamiento estándar del Hodgkin clásico localizado.",
      "C": "La observación aislada deja sin tratamiento un linfoma clásico potencialmente curable.",
      "D": "Los corticoides solos pueden reducir síntomas, pero no constituyen tratamiento curativo."
    },
    "stem": "Una mujer de 28 años tiene biopsia compatible con linfoma de Hodgkin clásico, con células de Reed-Sternberg. El PET-TC y la evaluación clínica indican estadio IIA favorable, sin masa voluminosa. ¿Cuál es una estrategia inicial de intención curativa respaldada para este estadio?",
    "options": [
      "Quimioterapia ABVD y radioterapia del sitio comprometido",
      "R-CHOP por tratarse de un linfoma no Hodgkin",
      "Observación exclusiva",
      "Corticoides como monoterapia"
    ]
  },
  {
    "originalId": "diciembre-2025:33",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Manual MSD profesional · Hemorragia subaracnoidea, etiología del sangrado espontáneo",
    "src_url": "https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage",
    "why": "La rotura de un aneurisma intracraneal sacular es la causa más frecuente de hemorragia subaracnoidea espontánea. La cefalea de inicio súbito y el meningismo son compatibles. Se requiere estudio vascular urgente para localizar el origen.",
    "o": {
      "A": "La hipertensión es un factor de riesgo vascular y una causa frecuente de hemorragia intraparenquimatosa profunda, pero no es la lesión causal más probable aquí.",
      "C": "Una malformación arteriovenosa puede sangrar al espacio subaracnoideo, aunque es menos frecuente que la rotura aneurismática.",
      "D": "La trombosis venosa puede producir hemorragia cortical o infarto venoso, pero explica con menor frecuencia este patrón basal."
    },
    "stem": "Un adulto de 50 años sin traumatismo presenta cefalea en trueno, vómitos y rigidez de nuca. La TC muestra sangre en las cisternas basales. ¿Qué causa debe sospecharse en primer término?",
    "options": [
      "Hipertensión arterial",
      "Rotura de aneurisma sacular (berry)",
      "Malformación arteriovenosa",
      "Trombosis venosa cerebral"
    ]
  },
  {
    "originalId": "diciembre-2025:34",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Sociedad Argentina de Reumatología · Recomendaciones para el tratamiento de la artritis reumatoidea, algoritmo 2025",
    "src_url": "https://ojs.reumatologia.org.ar/index.php/revistaSAR/article/download/933/662",
    "why": "La sinovitis simétrica persistente de pequeñas articulaciones, con rigidez prolongada y serología compatible, sugiere artritis reumatoidea. El metotrexato semanal con ácido fólico es una opción inicial preferida de tratamiento modificador en enfermedad activa, con evaluación basal y controles.",
    "o": {
      "A": "El lupus puede causar poliartritis, pero faltan manifestaciones que lo apoyen y los anti-CCP favorecen artritis reumatoidea.",
      "B": "La artrosis no explica bien la sinovitis inflamatoria persistente ni la rigidez prolongada. Un AINE solo no previene daño estructural en la artritis reumatoidea.",
      "D": "Una espondiloartritis suele presentar otro patrón clínico. No corresponde iniciar directamente un anti-TNF en esta paciente sin tratamiento modificador previo."
    },
    "stem": "Una mujer de 35 años tiene diez semanas de sinovitis simétrica en muñecas, metacarpofalángicas e interfalángicas proximales, rigidez matinal de 90 minutos, factor reumatoideo y anti-CCP positivos, con actividad moderada. No está embarazada ni busca embarazo, y no hay contraindicación para metotrexato. ¿Qué diagnóstico y tratamiento modificador inicial corresponden?",
    "options": [
      "Lupus e hidroxicloroquina",
      "Artrosis y AINE como único tratamiento",
      "Artritis reumatoidea y metotrexato semanal con ácido fólico",
      "Espondiloartritis y anti-TNF de inicio"
    ]
  },
  {
    "originalId": "diciembre-2025:35",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Sociedad Argentina de Cardiología · Emergencias cardiovasculares en guardia, 2026, insuficiencia cardíaca aguda",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/05/Consenso-emergencias-cardiovasculares-8.pdf",
    "why": "La ortopnea, los edemas y la congestión pulmonar con cardiomegalia indican insuficiencia cardíaca descompensada con sobrecarga de volumen. Un diurético de asa intravenoso permite iniciar la descongestión. Se controlan diuresis, presión, electrolitos y función renal.",
    "o": {
      "A": "Una exacerbación de EPOC suele asociar sibilancias y cambios en la tos o el esputo. Los broncodilatadores no resuelven la sobrecarga de volumen.",
      "C": "La neumonía suele causar un infiltrado infeccioso y no explica tan bien la ortopnea y los edemas bilaterales.",
      "D": "La embolia pulmonar puede causar disnea, pero el cuadro de congestión bilateral y cardiomegalia orienta a insuficiencia cardíaca. No hay indicación de anticoagular solo por estos hallazgos."
    },
    "stem": "Un hombre de 60 años ingresa por ortopnea, edemas bilaterales y disnea progresiva. La radiografía muestra cardiomegalia y congestión pulmonar bilateral. Está normotenso, bien perfundido y con sobrecarga de volumen. ¿Cuál es el diagnóstico y el tratamiento inicial dirigido a la congestión?",
    "options": [
      "EPOC exacerbado y broncodilatadores",
      "Insuficiencia cardíaca descompensada y diurético de asa intravenoso",
      "Neumonía y antibióticos intravenosos",
      "Embolia pulmonar y anticoagulación"
    ]
  },
  {
    "originalId": "diciembre-2025:36",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "RCOG · Green-top Guideline 69, 2024, manejo de hiperémesis gravídica",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/38311315/",
    "why": "Los vómitos del primer trimestre con intolerancia a líquidos, deshidratación y pérdida de peso orientan a hiperémesis. Se indica solución salina intravenosa, corrección de electrolitos según controles y antieméticos. Con ingesta marcadamente reducida se aporta tiamina, en particular antes de administrar dextrosa. La cetonuria no mide la gravedad.",
    "o": {
      "A": "Una gastroenteritis suele acompañarse de diarrea o contexto infeccioso. La hidratación oral sola es insuficiente si no retiene líquidos.",
      "C": "El reflujo causa principalmente pirosis y regurgitación. Un inhibidor de la bomba de protones solo no corrige la deshidratación.",
      "D": "La preeclampsia se presenta habitualmente después de la semana 20 y requiere hipertensión de novo."
    },
    "stem": "Una embarazada de diez semanas presenta vómitos persistentes, pérdida del 5 % de su peso previo y signos clínicos de deshidratación. No retiene líquidos ni medicación oral. Está afebril, sin diarrea ni dolor abdominal. ¿Cuál es el diagnóstico más probable y la conducta inicial?",
    "options": [
      "Gastroenteritis aguda → hidratación oral",
      "Hiperemesis gravídica → hidratación IV y antieméticos",
      "Reflujo gastroesofágico → inhibidores de bomba de protones",
      "Preeclampsia → control ambulatorio"
    ]
  },
  {
    "originalId": "diciembre-2025:37",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "American Diabetes Association · Standards of Care in Diabetes 2026, sección 12, retinopatía diabética",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690177/",
    "why": "Los microaneurismas retinianos son una lesión temprana de la microangiopatía diabética. Los exudados y la caída de agudeza visual justifican valoración oftalmológica pronta para evaluar, entre otras causas, edema macular. Alcanzar metas individualizadas de glucemia y presión reduce el riesgo de progresión.",
    "o": {
      "A": "El glaucoma daña el nervio óptico y produce defectos del campo visual. No explica los microaneurismas.",
      "C": "La degeneración macular puede reducir la visión central, pero son más característicos las drusas y los cambios pigmentarios maculares.",
      "D": "La catarata puede coexistir y reducir la visión, pero la opacidad está en el cristalino y no explica las lesiones vasculares retinianas."
    }
  },
  {
    "originalId": "diciembre-2025:38",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "British Thoracic Society · Guía de nódulos pulmonares, algoritmo de nódulos sólidos y riesgo posterior al PET-TC",
    "src_url": "https://www.brit-thoracic.org.uk/document-library/guidelines/pulmonary-nodules/bts-guidelines-for-the-investigation-and-management-of-pulmonary-nodules/",
    "why": "Un riesgo de malignidad del 40 % tras PET-TC es intermedio. Si el diagnóstico histológico modificará el tratamiento y la paciente prefiere obtener tejido, una biopsia percutánea guiada por TC es apropiada para esta lesión periférica accesible.",
    "o": {
      "A": "Esperar doce meses no responde al riesgo ya cuantificado ni a la decisión informada de obtener diagnóstico ahora.",
      "B": "Sin hallazgos de infección, un antibiótico empírico no caracteriza el nódulo ni sustituye el estudio oncológico.",
      "D": "Ni el tamaño ni el riesgo estimado permiten cerrar el seguimiento como si el nódulo fuera benigno."
    },
    "stem": "Una mujer de 68 años con antecedente de tabaquismo tiene un nódulo sólido periférico de 2 cm accesible por vía percutánea. Tras la TC y el PET-TC, el equipo estima un riesgo de malignidad del 40 %. El resultado cambiará el tratamiento y, discutidas las alternativas, la paciente prefiere una biopsia sin cirugía. ¿Cuál es el siguiente paso?",
    "options": [
      "Nueva TC en doce meses como única medida",
      "Antibióticos empíricos sin datos de infección",
      "Biopsia percutánea guiada por TC",
      "Alta sin seguimiento"
    ]
  },
  {
    "originalId": "diciembre-2025:39",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "ESC/EACTS · Guía 2025 de valvulopatías, intervención en insuficiencia mitral primaria grave",
    "src_url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Slide%20sets/2025/2025%20official%20slides_VHD.pdf",
    "why": "La regurgitación mitral primaria grave que produce síntomas es indicación de cirugía en una paciente operable. Si puede lograrse un resultado durable, se prefiere la reparación sobre el reemplazo.",
    "o": {
      "A": "Los fármacos pueden aliviar síntomas congestivos, pero no corrigen el defecto valvular degenerativo.",
      "B": "La vigilancia aislada es insuficiente una vez que la lesión grave produce disnea atribuible a la valvulopatía.",
      "D": "La anticoagulación puede estar indicada por otro motivo, como fibrilación auricular, pero no corrige la regurgitación."
    },
    "stem": "Una mujer de 50 años presenta disnea de esfuerzo atribuible a insuficiencia mitral primaria grave por prolapso degenerativo. El equipo valvular la considera operable, de bajo riesgo y con alta probabilidad de reparación durable. ¿Qué conducta corresponde?",
    "options": [
      "Solo vasodilatadores y betabloqueantes",
      "Observación sin intervención",
      "Cirugía valvular, con preferencia por reparación mitral",
      "Anticoagulación como único tratamiento"
    ]
  },
  {
    "originalId": "diciembre-2025:40",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Ministerio de Salud de la Nación · Guía de recomendaciones para la atención en situaciones de posaborto, aborto detenido y opciones de manejo",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2022-04/GuiaPosAborto_25042022.pdf",
    "why": "Confirmada la pérdida gestacional intrauterina, una paciente estable sin signos de infección ni hemorragia puede elegir, con información y seguimiento, conducta expectante, tratamiento medicamentoso o aspiración uterina. Una ecografía precoz aislada sin actividad cardíaca puede ser insuficiente para establecer el diagnóstico.",
    "o": {
      "A": "La localización intrauterina embrionaria está documentada y no hay signos que sugieran un ectópico concomitante.",
      "B": "En la amenaza de aborto la gestación puede seguir siendo viable. Aquí se confirmó la pérdida y el reposo no revierte el cuadro.",
      "D": "No se describen hallazgos ecográficos o clínicos de enfermedad trofoblástica."
    },
    "stem": "Una mujer con embarazo intrauterino presenta manchado leve, cuello cerrado y permanece estable, sin fiebre. Dos ecografías transvaginales separadas por ocho días muestran un embrión con longitud céfalo-caudal de 9 mm sin actividad cardíaca. No expulsó tejido. ¿Cuál es el diagnóstico y qué opciones corresponde ofrecer?",
    "options": [
      "Embarazo ectópico y cirugía urgente",
      "Amenaza de aborto y reposo",
      "Aborto detenido: discutir manejo expectante, medicamentoso o aspiración uterina",
      "Mola hidatidiforme y seguimiento como enfermedad trofoblástica"
    ]
  },
  {
    "originalId": "diciembre-2025:41",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Manual MSD profesional · Lumbar Disc Herniation, manifestaciones radiculares y diagnóstico",
    "src_url": "https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbar-disc-herniation",
    "why": "El dolor lumbar irradiado por el muslo anterior, la debilidad del cuádriceps y la pérdida del reflejo rotuliano localizan una radiculopatía lumbar. La extrusión L3-L4 que comprime la raíz L4 derecha concuerda con la clínica.",
    "o": {
      "B": "La lumbalgia mecánica inespecífica no explica el déficit motor segmentario ni la arreflexia unilateral.",
      "C": "La estenosis central suele producir claudicación neurógena. La imagen identifica aquí una compresión discal focal concordante.",
      "D": "La polineuropatía diabética habitual causa alteraciones distales y simétricas, no este patrón unilateral con compresión radicular documentada."
    },
    "stem": "Un varón de 45 años presenta dolor lumbar que irradia a la cara anterior del muslo derecho, debilidad para extender la rodilla y reflejo rotuliano derecho ausente. La RM muestra una extrusión discal paracentral derecha L3-L4 en contacto con la raíz descendente, que está desplazada. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Hernia de disco lumbar con radiculopatía",
      "Lumbalgia mecánica inespecífica",
      "Estenosis del canal lumbar",
      "Neuropatía periférica diabética"
    ]
  },
  {
    "originalId": "diciembre-2025:42",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Sociedad Europea de Cardiología · Guía 2025 de miocarditis y pericarditis, tratamiento médico de la pericarditis aguda",
    "src_url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Slide%20sets/2025/2025%20official%20slides_MyoPeri.pdf",
    "why": "El dolor pleurítico y posicional, el roce y los cambios difusos del ECG orientan a pericarditis aguda. En un primer episodio sin contraindicaciones se indica un AINE o aspirina a dosis antiinflamatorias con gastroprotección y colchicina para reducir recurrencias.",
    "o": {
      "A": "En un infarto con elevación del ST se espera una distribución territorial. El roce y el descenso difuso del PR favorecen pericarditis.",
      "B": "El dolor pleurítico también ocurre en embolia, pero esta no explica el conjunto de roce, alivio posicional y ECG típico.",
      "D": "La función ventricular y la troponina normales, junto con el roce, favorecen afectación pericárdica predominante. Un betabloqueante no trata la inflamación."
    },
    "stem": "Un adulto de 22 años tiene dolor torácico pleurítico que mejora al inclinarse hacia adelante, roce pericárdico, elevación difusa del ST y descenso del PR. Está estable, con troponina y función ventricular normales, sin derrame importante ni contraindicaciones farmacológicas. ¿Cuál es el diagnóstico y tratamiento inicial?",
    "options": [
      "Síndrome coronario agudo → antiagregación y reperfusión",
      "Embolia pulmonar → anticoagulación",
      "Pericarditis aguda → AINEs + colchicina",
      "Miocarditis → reposo y betabloqueantes"
    ]
  },
  {
    "originalId": "diciembre-2025:43",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "European Association of Urology · Urological Infections, pielonefritis e infección urinaria sistémica, manejo ambulatorio",
    "src_url": "https://uroweb.org/guidelines/urological-infections/chapter/the-guideline",
    "why": "La fiebre, la disuria y la puñopercusión lumbar positiva orientan a pielonefritis. En un paciente estable, sin obstrucción, que tolera la vía oral y puede volver a control, es posible tratar en forma ambulatoria. Se toma urocultivo antes del antibiótico y se ajusta al antibiograma, con reevaluación precoz.",
    "o": {
      "A": "Un esquema corto para cistitis no es adecuado para una infección febril con compromiso renal.",
      "C": "La vía endovenosa y la internación se reservan, entre otras situaciones, para sepsis, obstrucción, intolerancia oral o imposibilidad de seguimiento.",
      "D": "Una infección urinaria febril requiere tratamiento oportuno; la observación sola permite la progresión."
    },
    "stem": "Un varón de 28 años presenta fiebre, disuria, dolor en flanco y puñopercusión positiva. Tiene piuria, función renal normal, signos vitales estables, sin sepsis ni obstrucción en la ecografía. Tolera medicación oral y tiene seguimiento asegurado. ¿Qué manejo inicial corresponde?",
    "options": [
      "Tratar como cistitis durante tres días",
      "Tomar urocultivo e iniciar antibiótico oral con penetración renal según resistencia local, con control en 48–72 horas",
      "Internar a todo paciente varón para antibióticos endovenosos",
      "Esperar sin antibiótico hasta que desaparezca la fiebre"
    ]
  },
  {
    "originalId": "diciembre-2025:44",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "American Thyroid Association · Guidelines for the Treatment of Hypothyroidism, apartado 4b, ajuste y monitoreo de levotiroxina",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4267409/",
    "why": "Con hipotiroidismo primario, TSH persistentemente elevada y T4 libre baja pese a la toma correcta, la dosis de reemplazo es insuficiente. Se aumenta gradualmente y se controla TSH unas cuatro a seis semanas después del ajuste.",
    "o": {
      "A": "Reducir la dosis agravaría el déficit hormonal.",
      "B": "Suspender la levotiroxina mantendría y podría empeorar el hipotiroidismo.",
      "D": "Los corticoides no sustituyen hormona tiroidea y no hay indicios de insuficiencia suprarrenal ni de una emergencia que los justifique."
    },
    "stem": "Una mujer de 55 años con hipotiroidismo primario mantiene la misma dosis de levotiroxina desde hace tres meses. Se verificaron adherencia y toma correcta, sin interferencias conocidas. Persiste sintomática, con TSH elevada y T4 libre baja. ¿Qué ajuste corresponde?",
    "options": [
      "Disminuir la dosis de levotiroxina",
      "Suspender el tratamiento y reevaluar",
      "Aumentar la dosis de levotiroxina",
      "Iniciar tratamiento con corticoides"
    ]
  },
  {
    "originalId": "diciembre-2025:45",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "The Atlas of Emergency Medicine · Acute Inferior Myocardial Infarction, territorio electrocardiográfico y anatomía coronaria",
    "src_url": "https://accessmedicine.mhmedical.com/content.aspx?bookid=2969&sectionid=250462997",
    "why": "La elevación del ST en II, III y aVF con descenso recíproco en aVL localiza un infarto inferior. La coronaria derecha es la arteria culpable más frecuente; también puede ser la circunfleja según la dominancia. La angiografía identifica el vaso.",
    "o": {
      "A": "Un infarto anterior suele producir elevación del ST en precordiales anteriores y relacionarse con la descendente anterior.",
      "B": "El territorio lateral se expresa en I, aVL, V5 y V6. El descenso en aVL es recíproco en este cuadro.",
      "D": "El infarto posterior aislado puede manifestarse con descenso del ST en V1–V3 y elevación en derivaciones posteriores. Las derivaciones aportadas localizan la cara inferior."
    }
  },
  {
    "originalId": "diciembre-2025:46",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "BMJ Best Practice · Limited cutaneous systemic sclerosis, distribución cutánea y manifestaciones CREST",
    "src_url": "https://bestpractice.bmj.com/topics/en-us/593",
    "why": "El Raynaud de larga evolución, la esclerodactilia distal, la calcinosis, las telangiectasias y el compromiso esofágico caracterizan el fenotipo CREST de la esclerosis sistémica cutánea limitada. La distribución de la fibrosis distingue el subtipo.",
    "o": {
      "A": "El lupus puede asociar Raynaud, pero no explica tan bien la fibrosis digital con calcinosis y telangiectasias.",
      "B": "La dermatomiositis puede dar pápulas de Gottron y debilidad proximal; la esclerodactilia con compromiso esofágico favorece esclerosis sistémica.",
      "C": "En la forma cutánea difusa, el engrosamiento se extiende proximalmente a codos o rodillas y puede comprometer el tronco."
    },
    "stem": "Una mujer de 47 años tiene Raynaud desde hace años, esclerodactilia, telangiectasias faciales, calcinosis y dismotilidad esofágica documentada. El engrosamiento de piel se limita a los dedos, sin afectación proximal ni del tronco. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Lupus eritematoso sistémico",
      "Dermatomiositis",
      "Esclerodermia sistémica difusa",
      "Esclerosis sistémica limitada (síndrome CREST)"
    ]
  },
  {
    "originalId": "diciembre-2025:47",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "ECCO · Guidelines on Extraintestinal Manifestations in Inflammatory Bowel Disease, espondiloartritis axial",
    "src_url": "https://academic.oup.com/ecco-jcc/article/18/1/1/7205776",
    "why": "El dolor lumbar inflamatorio con rigidez matinal que mejora con actividad, junto con sacroilitis en la RM, orienta a espondiloartritis axial asociada a colitis ulcerosa. No hace falta asumir que ya existe daño estructural radiográfico.",
    "o": {
      "A": "La artritis periférica compromete articulaciones de los miembros y no localiza la inflamación en las sacroilíacas.",
      "B": "La uveítis anterior se manifiesta con dolor ocular, fotofobia y ojo rojo.",
      "D": "La colangitis esclerosante primaria afecta las vías biliares y suele expresarse con un patrón bioquímico colestásico."
    },
    "stem": "Una persona de 37 años con colitis ulcerosa presenta seis meses de dolor lumbar y rigidez matinal que mejoran con ejercicio. La RM de sacroilíacas muestra sacroilitis activa bilateral. ¿Qué manifestación extraintestinal explica mejor el cuadro?",
    "options": [
      "Artritis periférica",
      "Uveítis anterior",
      "Espondiloartritis axial asociada a enfermedad inflamatoria intestinal",
      "Colangitis esclerosante primaria"
    ]
  },
  {
    "originalId": "diciembre-2025:48",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Endocrine Society · Primary Adrenal Insufficiency, reemplazo de glucocorticoides y mineralocorticoides",
    "src_url": "https://www.endocrine.org/clinical-practice-guidelines/primary-adrenal-insufficiency",
    "why": "El cortisol bajo con ACTH alta e hiperpigmentación localiza el déficit en la corteza suprarrenal. La aldosterona baja contribuye a la hiponatremia e hiperpotasemia. Para mantenimiento se reemplazan glucocorticoides y mineralocorticoides, habitualmente con hidrocortisona y fludrocortisona.",
    "o": {
      "A": "El síndrome de Cushing implica exceso de cortisol. Inhibir su síntesis agravaría el cuadro.",
      "B": "El hipotiroidismo no explica el patrón de ACTH y cortisol ni la deficiencia de aldosterona.",
      "D": "El hiperaldosteronismo suele causar hipertensión e hipopotasemia; bloquear el receptor mineralocorticoide empeoraría la pérdida salina."
    },
    "stem": "Una mujer de 22 años presenta fatiga, hiperpigmentación y pérdida de peso. Tiene cortisol bajo, ACTH elevada, hiponatremia, hiperpotasemia y déficit de aldosterona confirmado. Actualmente está estable y tolera la vía oral. ¿Qué diagnóstico y tratamiento de mantenimiento corresponden?",
    "options": [
      "Síndrome de Cushing → inhibidores de cortisol",
      "Hipotiroidismo → levotiroxina",
      "Insuficiencia suprarrenal primaria (Enfermedad de Addison) → glucocorticoides + mineralocorticoides",
      "Hiperaldosteronismo → espironolactona"
    ]
  },
  {
    "originalId": "diciembre-2025:49",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "AASLD · Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma, evaluación de nódulos de al menos 1 cm",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/10663390/",
    "why": "Un nódulo nuevo de 2 cm en un hígado cirrótico obliga a investigar hepatocarcinoma mediante TC multifásica o RM dinámica con contraste. La ecografía de vigilancia sola no confirma el diagnóstico. Una vez caracterizada la lesión, la extensión y la reserva hepática orientan el tratamiento.",
    "o": {
      "A": "No hay un primario extrahepático conocido ni caracterización de la lesión que justifique quimioterapia para metástasis.",
      "B": "Presumir un hemangioma y limitarse al control ecográfico demora la evaluación indicada por tamaño y contexto.",
      "D": "Sin fiebre ni otros datos infecciosos, no corresponde tratar empíricamente un absceso."
    },
    "stem": "Un hombre de 50 años con cirrosis por hepatitis C tiene un nódulo sólido nuevo de 2 cm en una ecografía de vigilancia. ¿Qué diagnóstico debe investigarse y cuál es el siguiente estudio?",
    "options": [
      "Metástasis y quimioterapia inmediata",
      "Hemangioma y ecografía anual sin caracterización",
      "Hepatocarcinoma y TC multifásica o RM hepática dinámica con contraste",
      "Absceso y antibióticos sin estudios adicionales"
    ]
  },
  {
    "originalId": "diciembre-2025:50",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "EBJIS · Guideline for management of septic arthritis in native joints (SANJO), muestras, antibióticos y drenaje",
    "src_url": "https://jbji.copernicus.org/articles/8/29/2023/index.html",
    "why": "Una monoartritis aguda febril con líquido turbio rico en neutrófilos obliga a tratar la posibilidad de artritis séptica. En una paciente estable se obtienen líquido para Gram y cultivo y hemocultivos antes del antibiótico empírico intravenoso, sin esperar los resultados. Se coordina drenaje urgente de la rodilla.",
    "o": {
      "A": "La gota también puede causar líquido neutrofílico. Incluso encontrar cristales no excluye infección ni permite omitir cultivos.",
      "B": "La presentación monoarticular febril es atípica como inicio de artritis reumatoidea; los corticoides solos pueden agravar una infección.",
      "C": "La artrosis puede causar derrame mecánico, pero no explica adecuadamente la fiebre y el líquido intensamente inflamatorio."
    },
    "stem": "Una mujer de 79 años, hemodinámicamente estable, tiene fiebre de 38,5 °C y monoartritis aguda de rodilla nativa. Se obtiene líquido turbio con predominio neutrofílico. ¿Qué diagnóstico debe priorizarse y qué conducta corresponde?",
    "options": [
      "Gota y tratar solo con colchicina",
      "Artritis reumatoidea e iniciar corticoides",
      "Artrosis y analgesia aislada",
      "Artritis séptica: cultivos sin demorar el antibiótico empírico intravenoso y drenaje articular urgente"
    ]
  },
  {
    "originalId": "diciembre-2025:51",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ESC/ERS · Guía de hipertensión pulmonar, diagnóstico hemodinámico e hipertensión arterial pulmonar asociada a conectivopatías",
    "src_url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Essential%20Messages/2022%20Gls%20EM/2022%20PH%20Guidelines_Essential%20messages.pdf",
    "why": "La esclerosis sistémica puede asociarse a hipertensión arterial pulmonar del grupo 1. En este caso la hemodinamia precapilar y la evaluación cardíaca, pulmonar y tromboembólica apoyan esa atribución. El ecocardiograma aislado solo estima la probabilidad.",
    "o": {
      "B": "Una centellografía de ventilación/perfusión normal hace poco probable enfermedad tromboembólica crónica en ausencia de enfermedad parenquimatosa importante.",
      "C": "La hipertensión por cardiopatía izquierda suele tener presión de enclavamiento elevada. El estudio muestra un perfil precapilar.",
      "D": "No hay obstrucción espirométrica ni enfermedad pulmonar importante que justifique atribuir el cuadro a EPOC."
    },
    "stem": "Una mujer de 42 años con esclerosis sistémica cutánea limitada consulta por disnea. El cateterismo derecho muestra presión pulmonar media de 36 mmHg, enclavamiento de 9 mmHg y resistencia vascular pulmonar de 5 unidades Wood. No hay enfermedad intersticial significativa, obstrucción espirométrica ni defectos de perfusión en la centellografía. ¿Qué diagnóstico integra los hallazgos?",
    "options": [
      "Hipertensión arterial pulmonar asociada a esclerosis sistémica",
      "Hipertensión pulmonar tromboembólica crónica",
      "Hipertensión pulmonar por cardiopatía izquierda",
      "Hipertensión pulmonar por EPOC"
    ]
  },
  {
    "originalId": "diciembre-2025:52",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Manual MSD profesional · Fluoroquinolones, espectro de actividad y diferencias entre agentes",
    "src_url": "https://www.msdmanuals.com/professional/infectious-diseases/bacteria-and-antibacterial-medications/fluoroquinolones",
    "why": "La ciprofloxacina tiene actividad predominante frente a bacilos gramnegativos aerobios y puede cubrir Pseudomonas aeruginosa sensible. La resistencia varía, de modo que el espectro teórico no sustituye los datos locales ni el antibiograma.",
    "o": {
      "B": "La actividad frente al neumococo es menos confiable que la de las fluoroquinolonas respiratorias.",
      "C": "La cobertura de anaerobios estrictos es insuficiente para considerarlos su blanco principal.",
      "D": "Aunque tiene actividad frente a algunos patógenos intracelulares, también actúa sobre bacilos gramnegativos extracelulares."
    },
    "stem": "¿Cuál de estas descripciones representa mejor el espectro de la ciprofloxacina cuando se consideran microorganismos sensibles?",
    "options": [
      "Actividad predominante frente a bacilos gramnegativos aerobios, con actividad frente a Pseudomonas aeruginosa sensible",
      "Actividad exclusiva frente a grampositivos, en particular neumococo",
      "Cobertura predominante de anaerobios estrictos",
      "Acción limitada a patógenos intracelulares, sin actividad frente a bacilos gramnegativos"
    ]
  },
  {
    "originalId": "diciembre-2025:53",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Society for Endocrinology · Emergency management of acute hypocalcaemia in adult patients, hipocalcemia grave",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/32022081/",
    "why": "La tetania con hipocalcemia grave requiere gluconato de calcio intravenoso con monitorización electrocardiográfica y controles de calcio. La PTH inapropiadamente baja tras tiroidectomía orienta a hipoparatiroidismo posquirúrgico. Tras el rescate se ajustan calcio oral y vitamina D activa y se controla el magnesio.",
    "o": {
      "B": "La levotiroxina repone hormona tiroidea, pero no corrige la hipocalcemia sintomática.",
      "C": "En el déficit aislado de vitamina D suele aumentar la PTH. El colecalciferol solo no actúa con la rapidez necesaria ante tetania.",
      "D": "El hiperparatiroidismo primario suele cursar con calcio alto y PTH elevada o inapropiadamente normal. Una cirugía paratiroidea agravaría el déficit."
    },
    "stem": "Una mujer con tiroidectomía total previa presenta tetania, calcio corregido de 6,5 mg/dL, fósforo alto y PTH baja. ¿Qué diagnóstico y tratamiento inmediato corresponden?",
    "options": [
      "Hipoparatiroidismo posquirúrgico y gluconato de calcio intravenoso con monitorización electrocardiográfica",
      "Hipotiroidismo y levotiroxina oral",
      "Déficit de vitamina D y colecalciferol oral como única medida",
      "Hiperparatiroidismo primario y paratiroidectomía"
    ]
  },
  {
    "originalId": "diciembre-2025:54",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Royal College of Pathologists of Australasia · Manual, Polycythaemia vera, presentación e investigaciones",
    "src_url": "https://www.rcpa.edu.au/manuals/rcpa-manual/clinical-presentations-and-diagnoses/p/polycythaemia-vera",
    "why": "La eritrocitosis con eritropoyetina suprimida, leucocitosis, trombocitosis y prurito acuagénico orienta a policitemia vera. Corresponde estudiar mutaciones de JAK2 y completar los criterios diagnósticos hematológicos.",
    "o": {
      "A": "En la eritrocitosis por hipoxia, la EPO suele estar elevada o ser inapropiadamente normal y no se espera proliferación de varias líneas.",
      "C": "La hemocromatosis se caracteriza por sobrecarga de hierro. No explica la combinación de panmielosis, EPO baja y prurito tras el baño.",
      "D": "En la leucemia mieloide crónica predominan la leucocitosis granulocítica y la alteración BCR::ABL1. Aquí domina la eritrocitosis con EPO suprimida."
    }
  },
  {
    "originalId": "diciembre-2025:55",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Ministerio de Salud de la Nación · Guía de práctica clínica: abordaje inicial de la endometriosis, tratamiento hormonal del dolor",
    "src_url": "https://servicios.infoleg.gob.ar/infolegInternet/anexos/390000-394999/393253/res3795.pdf",
    "why": "La dismenorrea intensa, el dolor cíclico y las lesiones extrauterinas son compatibles con endometriosis. Si el objetivo actual es aliviar el dolor y no busca embarazo, se puede ofrecer un anticonceptivo combinado o un progestágeno según preferencias y contraindicaciones. La supresión hormonal no trata la infertilidad mientras se busca concebir.",
    "o": {
      "A": "La enfermedad inflamatoria pélvica suele manifestarse con dolor a la movilización cervical o anexial y un contexto infeccioso; los antibióticos no tratan estos implantes.",
      "B": "Los miomas son tumores del músculo uterino y no explican los implantes peritoneales.",
      "D": "Un quiste funcional aislado no explica las lesiones distribuidas fuera del útero ni el patrón de dolor recurrente."
    },
    "stem": "Una mujer de 29 años con dismenorrea intensa y dolor pélvico cíclico tiene implantes peritoneales compatibles con endometriosis en una laparoscopía previa. Tiene antecedente de infertilidad, pero actualmente desea postergar el embarazo y prioriza aliviar el dolor. ¿Qué diagnóstico y opción médica inicial corresponden?",
    "options": [
      "Enfermedad inflamatoria pélvica y antibióticos",
      "Miomatosis uterina y miomectomía",
      "Endometriosis y anticonceptivo combinado o progestágeno",
      "Quiste ovárico funcional y observación como única medida"
    ]
  },
  {
    "originalId": "diciembre-2025:56",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "KDIGO 2024 · Lupus Nephritis, figura 1, evaluación del compromiso renal en lupus",
    "src_url": "https://kdigo.org/wp-content/uploads/2024/01/KDIGO-2024-Lupus-Nephritis-Guideline.pdf",
    "why": "La proteinuria requiere cuantificación y evaluación del sedimento y del filtrado glomerular. Anti-ADN de doble cadena y complemento ayudan a valorar actividad en el contexto clínico. Los resultados orientan la evaluación nefrológica y la eventual biopsia, sin reemplazarla cuando está indicada.",
    "o": {
      "B": "El factor reumatoideo y la VSG no cuantifican la proteinuria ni caracterizan el sedimento.",
      "C": "La tomografía no mide la actividad glomerular ni sustituye los estudios de sangre y orina.",
      "D": "Las serologías pueden ser pertinentes en el diagnóstico diferencial o antes de inmunosuprimir, pero no evalúan por sí solas una nefritis lúpica."
    },
    "stem": "Una paciente con lupus eritematoso sistémico, artralgias y eritema malar tiene proteinuria nueva en la tira reactiva. ¿Qué estudios iniciales permiten evaluar el posible compromiso renal mientras se coordina la derivación?",
    "options": [
      "Creatinina y filtrado estimado, orina con sedimento, relación proteína/creatinina urinaria, anti-ADN de doble cadena y C3/C4",
      "Solo factor reumatoideo y VSG",
      "TC de tórax y abdomen sin laboratorio",
      "Solo serologías para VIH y hepatitis"
    ]
  },
  {
    "originalId": "diciembre-2025:57",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "European Society for the Study of Coeliac Disease · Guía actualizada 2025, parte 2, enfermedad refractaria y linfoma asociado a enteropatía",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13097674/",
    "why": "La malabsorción, la serología celíaca positiva con IgA total normal y la atrofia vellositaria apoyan enfermedad celíaca. El linfoma T asociado a enteropatía es una complicación infrecuente pero grave, particularmente relacionada con la enfermedad refractaria tipo II.",
    "o": {
      "A": "Las fístulas son propias de la inflamación transmural de Crohn y no explican bien la serología específica con atrofia duodenal.",
      "B": "El intestino irritable no causa atrofia vellositaria ni carencias nutricionales por malabsorción.",
      "D": "La insuficiencia pancreática puede causar esteatorrea, pero no explica la combinación de anti-transglutaminasa positivos y lesión vellositaria."
    },
    "stem": "Un hombre de 30 años con diarrea crónica, pérdida de peso y esteatorrea tiene IgA anti-transglutaminasa positiva, IgA total normal y biopsias duodenales con atrofia vellositaria mientras consume gluten. ¿Qué par diagnóstico–complicación neoplásica reconocida corresponde?",
    "options": [
      "Enfermedad de Crohn → fístulas intestinales",
      "Síndrome de intestino irritable → dolor funcional crónico",
      "Enfermedad celíaca → riesgo aumentado de linfoma intestinal (linfoma T asociado a enteropatía)",
      "Insuficiencia pancreática exocrina → cáncer pancreático"
    ]
  },
  {
    "originalId": "diciembre-2025:58",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "JCEM · Diagnostic Tests for Cushing Syndrome, pruebas bioquímicas iniciales",
    "src_url": "https://www.endocrine.org/journals/jcem/diagnostic-tests-for-cushing-syndrome",
    "why": "Las estrías violáceas anchas y la debilidad muscular proximal aumentan la sospecha de hipercortisolismo. Tras descartar glucocorticoides exógenos, la supresión nocturna con 1 mg de dexametasona es una prueba inicial válida. Un resultado anormal requiere corroboración bioquímica antes de localizar la causa.",
    "o": {
      "A": "El hipotiroidismo puede causar aumento de peso, pero no explica bien las estrías anchas y la miopatía proximal con hiperglucemia.",
      "C": "El síndrome metabólico puede coexistir, pero un perfil lipídico no estudia el exceso de cortisol.",
      "D": "El feocromocitoma suele producir crisis adrenérgicas. Las metanefrinas no evalúan la secreción de cortisol."
    },
    "stem": "Una mujer de 50 años tiene hipertensión, obesidad centrípeta, miopatía proximal, cara redondeada, estrías violáceas anchas e hiperglucemia. Niega uso de glucocorticoides por cualquier vía. ¿Cuál es la sospecha y una prueba bioquímica inicial apropiada?",
    "options": [
      "Hipotiroidismo y TSH",
      "Síndrome de Cushing y prueba nocturna con 1 mg de dexametasona",
      "Síndrome metabólico y perfil lipídico como único estudio",
      "Feocromocitoma y metanefrinas plasmáticas"
    ]
  },
  {
    "originalId": "diciembre-2025:59",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "GOLD · Pocket Guide 2027, disponible en noviembre de 2026, tratamiento farmacológico inicial del grupo B",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-2027-POCKET-GUIDE-v1.0-15Nov2026_WMV.pdf",
    "why": "La exposición al tabaco y la relación VEF1/CVF posbroncodilatador menor de 0,70 apoyan EPOC. La disnea significativa sin exacerbaciones moderadas o graves recientes corresponde al grupo B. Se recomienda LABA más LAMA, junto con apoyo para dejar de fumar y enseñanza de la técnica inhalatoria.",
    "o": {
      "A": "Sin datos de asma concomitante, un corticoide inhalado solo no es el tratamiento inicial de este perfil de EPOC.",
      "C": "La insuficiencia cardíaca puede producir disnea, pero no explica la obstrucción persistente con hiperinsuflación.",
      "D": "La neumonía no explica la obstrucción crónica y no hay datos que indiquen antibióticos prolongados."
    },
    "stem": "Un fumador de 68 años presenta disnea mMRC 2, hiperinsuflación y VEF1/CVF posbroncodilatador de 0,58. No tiene asma ni exacerbaciones moderadas o graves en el último año. Nunca recibió tratamiento inhalado de mantenimiento. ¿Qué estrategia inicial corresponde?",
    "options": [
      "Asma y corticoide inhalado solo",
      "EPOC y broncodilatación prolongada con LABA más LAMA, junto con cesación tabáquica",
      "Insuficiencia cardíaca y diurético",
      "Neumonía y antibiótico prolongado"
    ]
  },
  {
    "originalId": "diciembre-2025:60",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Endocrine Society · Primary Aldosteronism, guía 2025, lateralización y tratamiento quirúrgico",
    "src_url": "https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2",
    "why": "La aldosterona alta con renina suprimida orienta a producción autónoma. Con secreción unilateral documentada, una paciente operable que elige cirugía puede tratarse con adrenalectomía laparoscópica del lado responsable. El perfil hormonal solo no distingue enfermedad unilateral de bilateral.",
    "o": {
      "A": "En el feocromocitoma se evalúa exceso de catecolaminas mediante metanefrinas. No explica el patrón de aldosterona y renina.",
      "B": "No se documentó hipercortisolismo ni una fuente hipofisaria que justifique cirugía selar.",
      "D": "En la estenosis de arteria renal se espera activación de renina, en contraste con la renina suprimida del caso."
    },
    "stem": "Una paciente de 39 años con hipertensión resistente e hipopotasemia tiene hiperaldosteronismo primario confirmado. El muestreo venoso suprarrenal demuestra secreción unilateral izquierda. Es candidata quirúrgica y elige cirugía. ¿Qué tratamiento corresponde?",
    "options": [
      "Bloqueo alfa y cirugía por feocromocitoma",
      "Resección hipofisaria por enfermedad de Cushing",
      "Adrenalectomía laparoscópica izquierda por hiperaldosteronismo primario lateralizado",
      "Angioplastia de arteria renal"
    ]
  },
  {
    "originalId": "diciembre-2025:61",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Sociedad Argentina de Cardiología · Consenso de insuficiencia cardíaca, tratamiento de la insuficiencia cardíaca con fracción de eyección reducida",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-H_22082023.pdf",
    "why": "La FEVI de 30 % con síntomas identifica insuficiencia cardíaca con fracción de eyección reducida. El tratamiento de base integra bloqueo del sistema renina-angiotensina, betabloqueante con evidencia, antagonista mineralocorticoide e inhibidor SGLT2. Se inicia y titula según presión, función renal, potasio y tolerancia.",
    "o": {
      "B": "Una FEVI de 30 % no es preservada. Los diuréticos alivian congestión, pero no sustituyen el tratamiento que modifica el pronóstico.",
      "C": "No se aportan hallazgos de constricción pericárdica y los AINE pueden empeorar la retención hidrosalina.",
      "D": "La disfunción sistólica posinfarto no sugiere miocardiopatía hipertrófica. La digoxina no constituye el tratamiento de base para mejorar la supervivencia."
    },
    "stem": "Meses después de un infarto, un hombre de 60 años presenta disnea de esfuerzo y FEVI de 30 %. Está estable, euvolémico, normotenso, con función renal y potasio compatibles con tratamiento completo. ¿Qué diagnóstico y esquema de base mejoran el pronóstico?",
    "options": [
      "IC con FE reducida: ARNI (o IECA/ARA II si no puede usarse), betabloqueante con evidencia, antagonista mineralocorticoide e inhibidor SGLT2",
      "IC con FE preservada y diurético como única terapia",
      "Pericarditis constrictiva y AINE",
      "Miocardiopatía hipertrófica y digoxina"
    ]
  },
  {
    "originalId": "diciembre-2025:62",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "American College of Gastroenterology · Guía 2025 de colitis ulcerosa en adultos, inducción en colitis izquierda leve a moderada",
    "src_url": "https://gi.org/journals-publications/ebgi/alkazzi_aug2025/",
    "why": "La inflamación superficial y continua desde el recto favorece colitis ulcerosa. En enfermedad izquierda leve a moderada, la mesalazina oral asociada a mesalazina rectal permite tratar tanto el segmento distal como el resto del colon afectado. La gravedad y la respuesta orientan el escalamiento.",
    "o": {
      "A": "En Crohn suele haber lesiones discontinuas y puede existir afectación transmural. Metotrexato no es la inducción apropiada para este cuadro.",
      "C": "Con evolución subaguda, biopsia compatible y estudios infecciosos negativos, no corresponden antibióticos empíricos como tratamiento de la colitis ulcerosa.",
      "D": "El intestino irritable no causa sangrado ni inflamación endoscópica e histológica."
    },
    "stem": "Un adulto de 29 años presenta diarrea con sangre y estudios de infección negativos, incluido C. difficile. La colonoscopía y la biopsia muestran inflamación crónica superficial continua desde el recto hasta el colon descendente. La actividad es leve a moderada y no hay toxicidad sistémica. ¿Cuál es el diagnóstico y la inducción inicial más apropiada?",
    "options": [
      "Crohn y metotrexato",
      "Colitis ulcerosa izquierda y mesalazina oral más rectal",
      "Colitis infecciosa y antibióticos empíricos",
      "Intestino irritable y antiespasmódicos"
    ]
  },
  {
    "originalId": "diciembre-2025:63",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Endocrine Society · Pheochromocytoma and Paraganglioma, preparación farmacológica preoperatoria",
    "src_url": "https://academic.oup.com/jcem/article/99/6/1915/2537399",
    "why": "Las crisis adrenérgicas, las metanefrinas elevadas y la masa suprarrenal sugieren feocromocitoma funcionante. Antes de la resección se controla la presión con bloqueo alfa. Si persiste taquicardia, el betabloqueante se agrega solo después de establecer el bloqueo alfa para evitar vasoconstricción no contrarrestada.",
    "o": {
      "A": "La hiperplasia suprarrenal congénita no explica la producción de metanefrinas por una masa medular funcional.",
      "C": "El adenoma productor de aldosterona suele dar renina baja y puede generar hipopotasemia. No explica el exceso de metanefrinas.",
      "D": "El síndrome de Cushing requiere demostrar exceso de cortisol; no hay evidencia de origen hipofisario en este caso."
    }
  },
  {
    "originalId": "diciembre-2025:64",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "AHA/ACC y sociedades colaboradoras · Guía 2026 de embolia pulmonar aguda, estratificación y tratamiento inicial",
    "src_url": "https://professional.heart.org/en/science-news/2026-guideline-for-the-evaluation-and-management-of-acute-pulmonary-embolism-in-adults/top-things-to-know",
    "why": "La angio-TC confirma un TEP segmentario sintomático. Se inicia anticoagulación terapéutica si no hay contraindicación y se administra oxígeno por la hipoxemia. La presión, el estado respiratorio, los biomarcadores y la función del ventrículo derecho orientan la vigilancia y el nivel de cuidados.",
    "o": {
      "A": "La hipoxemia requiere atención, pero en ausencia de shock, deterioro hemodinámico o falla ventricular derecha no justifica fibrinólisis sistémica de rutina.",
      "C": "Sin evidencia de infección, los antibióticos no tratan la obstrucción vascular.",
      "D": "Los broncodilatadores y corticoides inhalados tratan enfermedad de la vía aérea; no impiden la progresión del trombo."
    },
    "stem": "Un hombre de 55 años tiene disnea súbita, dolor pleurítico y PaO₂ de 55 mmHg. La angio-TC confirma TEP segmentario. Está normotenso, bien perfundido, sin disfunción del ventrículo derecho ni contraindicación para anticoagular. ¿Cuál es el manejo inicial?",
    "options": [
      "Fibrinólisis sistémica de rutina",
      "Oxígeno, anticoagulación terapéutica pronta y valoración de gravedad para definir vigilancia",
      "Antibióticos de amplio espectro",
      "Broncodilatadores y corticoides inhalados"
    ]
  },
  {
    "originalId": "diciembre-2025:65",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Guía europea de hiponatremia · Evaluación de osmolaridad urinaria y sodio urinario en hiponatremia hipotónica",
    "src_url": "https://academic.oup.com/ejendo/article/170/3/G1/6668028",
    "why": "Las pérdidas extrarrenales reducen el volumen circulante efectivo. La vasopresina se libera pese a la hipotonicidad y concentra la orina. El riñón conserva sodio, por eso el sodio urinario es bajo. El ortostatismo y las mucosas secas apoyan la depleción.",
    "o": {
      "A": "La polidipsia aislada con supresión apropiada de vasopresina suele acompañarse de orina muy diluida, no de 480 mOsm/kg.",
      "B": "En el SIADH se espera euvolemia y, con ingesta habitual, sodio urinario generalmente superior a 30 mmol/L. Los datos favorecen pérdidas digestivas.",
      "C": "La pseudohiponatremia no explica una osmolaridad plasmática medida baja junto con signos de hipovolemia."
    },
    "stem": "Paciente con pérdidas digestivas, ortostatismo y mucosas secas. Sodio 122 mmol/L, osmolaridad plasmática baja, orina de 480 mOsm/kg y sodio urinario de 12 mmol/L. Sin diuréticos. ¿Qué mecanismo integra los hallazgos?",
    "options": [
      "Polidipsia con orina máximamente diluida",
      "SIADH con euvolemia",
      "Pseudohiponatremia",
      "Hiponatremia hipovolémica con liberación no osmótica de vasopresina"
    ]
  },
  {
    "originalId": "diciembre-2025:66",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "NICE NG85 · Pancreatic cancer in adults, recomendaciones 1.1.1 y 1.1.2",
    "src_url": "https://www.nice.org.uk/guidance/ng85/resources/pancreatic-cancer-in-adults-diagnosis-and-management-pdf-1837696373701",
    "why": "La ictericia obstructiva indolora con adelgazamiento y dilatación biliar sin litiasis obliga a evaluar una lesión de cabeza de páncreas. En el paciente estable sin colangitis corresponde TC con protocolo pancreático antes del drenaje. Si persisten dudas puede requerir ecoendoscopía con muestra. El CA 19-9 también puede elevarse en colestasis benigna.",
    "o": {
      "A": "En hepatitis aguda predomina el daño hepatocelular y la dilatación biliar orienta a obstrucción mecánica.",
      "B": "Una ecografía negativa no excluye cálculos en el colédoco, pero la presentación progresiva, indolora y con pérdida de peso obliga a caracterizar una posible masa antes de una CPRE.",
      "C": "La pancreatitis crónica también puede causar estenosis, pero faltan antecedentes o hallazgos característicos y hay que descartar malignidad."
    },
    "stem": "Un varón de 52 años consulta por ictericia progresiva indolora, coluria, acolia y pérdida de peso. La ecografía muestra dilatación biliar sin cálculos y el CA 19-9 está elevado. Está estable y no presenta colangitis. ¿Qué diagnóstico prioritario y estudio inicial corresponden?",
    "options": [
      "Hepatitis viral y serologías como único estudio",
      "Coledocolitiasis y CPRE diagnóstica inmediata",
      "Pancreatitis crónica y control sin estudiar una posible masa",
      "Cáncer de cabeza de páncreas y TC contrastada con protocolo pancreático"
    ]
  },
  {
    "originalId": "diciembre-2025:67",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "International Menopause Society · Recomendaciones 2026, terapia hormonal en insuficiencia ovárica prematura",
    "src_url": "https://www.imsociety.org/wp-content/uploads/2026/03/IMS-Recommendations-Full-Document.pdf",
    "why": "En insuficiencia ovárica antes de los 40 años, el reemplazo estrogénico sistémico alivia los sofocos y ayuda a preservar masa ósea. Con útero se agrega progestágeno para proteger el endometrio. Si no hay contraindicaciones se suele mantener al menos hasta la edad habitual de menopausia y luego reevaluar.",
    "o": {
      "A": "Los bisfosfonatos no alivian los síntomas vasomotores ni reemplazan los estrógenos faltantes en esta situación.",
      "C": "Asegurar calcio y vitamina D contribuye a la salud ósea, pero no trata los sofocos ni corrige el hipoestrogenismo.",
      "D": "El raloxifeno no alivia los sofocos y puede agravarlos."
    },
    "stem": "Una mujer de 39 años con insuficiencia ovárica prematura confirmada, útero conservado, sofocos intensos y baja densidad mineral ósea no tiene contraindicaciones para terapia hormonal. ¿Qué tratamiento aborda tanto los síntomas vasomotores como la protección ósea?",
    "options": [
      "Bisfosfonato como único tratamiento",
      "Estrógeno sistémico con progestágeno para protección endometrial",
      "Calcio y vitamina D como único tratamiento",
      "Raloxifeno para controlar los sofocos"
    ]
  },
  {
    "originalId": "diciembre-2025:68",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Argentina · Cuadernillo de lactancia, prendida y evaluación de alimentación al pecho",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/lactancia_cuadernillo.pdf",
    "why": "Mateo ya recuperó el peso de nacimiento y progresa 27 g por día. Observar una toma permite valorar posición, prendida, deglución y las dudas de la madre. Con buen estado clínico y diuresis adecuada corresponde acompañar la lactancia exclusiva a libre demanda y controlar la evolución.",
    "o": {
      "A": "La preocupación materna merece evaluación, pero con transferencia y crecimiento adecuados no hay indicación automática de fórmula.",
      "C": "El destete no aporta un beneficio a este recién nacido y reduce el estímulo para la producción de leche.",
      "D": "El recién nacido amamantado no necesita agua ni té. Pueden desplazar tomas nutritivas."
    },
    "stem": "Mateo tiene 15 días, nació de 37 semanas y 5 días y recibe solo leche materna. Recuperó el peso de nacimiento, aumenta 27 g por día, moja al menos seis pañales por día y está clínicamente bien. Su mamá teme que quede con hambre. ¿Cuál es la primera conducta?",
    "options": [
      "Indicar fórmula complementaria inmediata",
      "Evaluar técnica de lactancia y continuar lactancia materna exclusiva",
      "Iniciar destete progresivo",
      "Indicar agua o té entre tomas"
    ]
  },
  {
    "originalId": "diciembre-2025:69",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "American Academy of Pediatrics · Physical Development in Girls: What to Expect During Puberty, telarca y estirón",
    "src_url": "https://www.healthychildren.org/English/ages-stages/gradeschool/puberty/pages/Physical-Development-Girls-What-to-Expect.aspx",
    "why": "La secuencia más frecuente comienza con el botón mamario, seguido de la aparición de vello pubiano. El pico de velocidad de crecimiento suele ocurrir antes de la menarca. Hay variación individual, en particular en el momento de la pubarca.",
    "o": {
      "A": "El vello puede preceder a la telarca en algunas niñas, pero ubicar el pico de crecimiento después de la menarca no describe el patrón habitual.",
      "C": "La menarca no suele preceder al desarrollo mamario y del vello pubiano.",
      "D": "La primera menstruación es un hito relativamente tardío y no suele iniciar la pubertad."
    },
    "stem": "¿Qué secuencia describe el patrón más frecuente del desarrollo puberal femenino, admitiendo variaciones individuales?",
    "options": [
      "Vello pubiano → botón mamario → menarca → pico de crecimiento",
      "Botón mamario → vello pubiano → pico de crecimiento → menarca",
      "Pico de crecimiento → menarca → botón mamario → vello pubiano",
      "Menarca → botón mamario → vello pubiano → pico de crecimiento"
    ]
  },
  {
    "originalId": "diciembre-2025:70",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Ministerio de Salud de la Nación · PROSANE, análisis antropométrico de escolares de 5 a 13 años, puntos de corte de IMC/edad según OMS",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2025/01/anuario_prosane_2023_532025.pdf",
    "why": "En escolares evaluados con la referencia OMS, la obesidad corresponde a un IMC para edad y sexo superior a +2 desvíos estándar. Se especifican edad y referencia porque los puntos de corte difieren en menores de cinco años y entre sistemas.",
    "o": {
      "A": "El promedio de la referencia es el puntaje Z cero, no el umbral de obesidad.",
      "B": "Superar +1 DE es el umbral de sobrepeso en esta referencia y no basta para clasificar obesidad.",
      "D": "Un valor inferior a −2 DE indica delgadez, en el extremo opuesto de la distribución."
    },
    "stem": "En un escolar de ocho años evaluado con la referencia OMS de IMC para edad y sexo utilizada por PROSANE en Argentina, ¿cuál es el punto de corte para obesidad?",
    "options": [
      "Z igual a 0",
      "Z mayor de +1 DE",
      "Z mayor de +2 DE",
      "Z menor de −2 DE"
    ]
  },
  {
    "originalId": "diciembre-2025:71",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Pediatría en Red, Ministerio de Salud de la Provincia de Buenos Aires · Evaluación de baja estatura, rango genético y velocidad de crecimiento",
    "src_url": "https://www.ms.gba.gov.ar/ssps/repositorio/libros/elec187.pdf",
    "why": "Una talla de −2,3 DE cumple el criterio poblacional de talla baja. La trayectoria paralela a su canal, velocidad conservada y concordancia con la talla familiar apoyan una variante familiar. Se mantiene el seguimiento longitudinal y se reevalúa si cambia la velocidad o aparecen signos de enfermedad.",
    "o": {
      "A": "La talla baja poblacional no implica siempre enfermedad. Importan la trayectoria y el contexto familiar.",
      "B": "Estar dentro del rango familiar no cambia que la talla esté por debajo de −2 DE respecto de la población.",
      "D": "Una medición baja no demuestra desaceleración grave; los controles seriados muestran velocidad conservada."
    },
    "stem": "Pablo tiene siete años y mide −2,3 DE para su edad y sexo. Su talla es compatible con la talla blanco parental. Crece con velocidad normal, sin descenso de canal, con examen clínico y edad ósea acordes. ¿Cuál es la mejor interpretación?",
    "options": [
      "Baja talla patológica siempre",
      "Talla normal para la edad",
      "Baja talla para la población, dentro del rango familiar (variación normal)",
      "Retraso de crecimiento severo"
    ]
  },
  {
    "originalId": "diciembre-2025:72",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Ministerio de Salud de la Nación · Manual de cánula nasal de alto flujo, tabla 1, puntaje de Tal modificado",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2022-04/Manual-CNAF-2022.pdf",
    "why": "En la versión del manual argentino se puntúan frecuencia cardíaca, frecuencia respiratoria, sibilancias y retracciones. Las sibilancias se caracterizan según su presencia durante el ciclo respiratorio y las retracciones por su intensidad.",
    "o": {
      "A": "La temperatura y el peso son datos clínicos útiles, pero no forman parte de esta tabla.",
      "B": "La diuresis y la presión arterial orientan sobre hidratación y perfusión y no son las variables respiratorias solicitadas.",
      "D": "El apetito y la fiebre pueden influir en la valoración global del lactante, pero no integran este puntaje."
    },
    "stem": "En el Tal modificado del manual argentino de cánula nasal de alto flujo, además de frecuencia cardíaca y respiratoria, ¿qué variables se puntúan?",
    "options": [
      "Temperatura y peso",
      "Diuresis y tensión arterial",
      "Sibilancias y retracciones",
      "Apetito y fiebre"
    ]
  },
  {
    "originalId": "diciembre-2025:73",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "NICE NG250 · Pneumonia: diagnosis and management, evolución esperada y reevaluación en niños",
    "src_url": "https://www.nice.org.uk/guidance/NG250/chapter/recommendations",
    "why": "A las 36 horas, la ausencia de mejoría sin deterioro no demuestra fracaso terapéutico. Corresponde continuar la amoxicilina y acordar un control cercano. Si empeora antes o no empieza a mejorar en unas 72 horas, se reevalúan diagnóstico, complicaciones y necesidad de cambiar el manejo.",
    "o": {
      "A": "Cambiar de antibiótico solo por el tiempo transcurrido expone a tratamiento innecesario sin investigar una causa de fracaso.",
      "C": "La persistencia aislada a las 36 horas, con adecuada oxigenación, hidratación y seguimiento, no obliga a internar.",
      "D": "Los corticoides no son un agregado de rutina en una neumonía pediátrica no complicada."
    },
    "stem": "Un niño sano de ocho años lleva 36 horas de amoxicilina correctamente indicada por neumonía adquirida en la comunidad. Aún no hay mejoría clara, pero está lúcido y bien hidratado, con saturación de 97 % en aire ambiente, sin tiraje ni deterioro. La familia puede volver a control. ¿Qué conducta corresponde?",
    "options": [
      "Suspender antibiótico y cambiar esquema inmediatamente",
      "Continuar mismo tratamiento y reevaluar en 24 h si estable clínicamente",
      "Internación obligatoria",
      "Agregar corticoides"
    ]
  },
  {
    "originalId": "diciembre-2025:74",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Ministerio de Salud de la Nación · Guía rápida para el recupero de esquemas de vacunación, tabla de edades y componente pertussis celular",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2018/02/guia-rapida-para-el-recupero-de-esquemas-de-vacunacion-en-ninasninos-y-adolescentes-2024.pdf",
    "why": "Para el recupero del esquema, la vacuna con componente pertussis celular puede aplicarse hasta el día anterior al séptimo cumpleaños: 6 años, 11 meses y 29 días según la guía nacional. El límite de uso es distinto de la edad programada para el refuerzo.",
    "o": {
      "A": "El año de vida no es el límite superior para usar el componente celular.",
      "B": "Después de los dos años aún puede corresponder el componente celular según el esquema y las dosis previas.",
      "D": "A los diez años ya se superó el límite para la formulación celular; corresponde seleccionar la formulación indicada para la edad."
    },
    "stem": "Según la guía argentina de recupero de esquemas, ¿cuál es la edad máxima de uso de la triple bacteriana celular (DPT)?",
    "options": [
      "1 año",
      "2 años",
      "6 años, 11 meses y 29 días",
      "10 años"
    ]
  },
  {
    "originalId": "diciembre-2025:75",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Ministerio de Salud de la Nación · Circular de vigilancia 2025: SUH, diarreas por STEC e infección asintomática, presentación clínica",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/2024/05/circular_vigilancia_suh_17092025_2.pdf",
    "why": "Tras una diarrea con sangre aparecen anemia marcada, trombocitopenia y lesión renal aguda con oliguria. Esa secuencia orienta a SUH posdiarreico. Corresponde evaluación hospitalaria urgente y documentar la hemólisis con frotis y marcadores, además del estudio etiológico.",
    "o": {
      "A": "La gastroenteritis puede preceder al SUH, pero por sí sola no explica simultáneamente la caída de plaquetas, la anemia intensa y el compromiso renal.",
      "C": "La vasculitis por IgA puede causar dolor abdominal y nefritis, pero suele haber púrpura palpable con recuento plaquetario conservado.",
      "D": "Una enfermedad renal crónica congénita no integra la aparición aguda de trombocitopenia y anemia tras diarrea sanguinolenta."
    }
  },
  {
    "originalId": "diciembre-2025:76",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "KDIGO · Guía 2025 de síndrome nefrótico en niños, correlato histológico en las formas corticosensibles",
    "src_url": "https://kdigo.org/wp-content/uploads/2025/04/KDIGO-2025-Guideline-for-Nephrotic-Syndrome-in-Children.pdf",
    "why": "La enfermedad de cambios mínimos es la lesión más frecuente en niños con síndrome nefrótico idiopático típico y corticosensible. La respuesta clínica esperada permite diferir la biopsia en la presentación habitual.",
    "o": {
      "A": "La glomeruloesclerosis focal y segmentaria cobra mayor importancia en las formas resistentes a corticoides.",
      "B": "La nefropatía por IgA suele presentarse con hematuria, a veces macroscópica durante una infección, más que con este cuadro típico.",
      "D": "El lupus puede causar proteinuria nefrótica, pero requiere considerar hallazgos sistémicos o inmunológicos y no es la causa habitual del cuadro descripto."
    },
    "stem": "Un niño de cuatro años tiene un primer síndrome nefrótico idiopático típico que entra en remisión con corticoides. ¿Qué lesión histológica es la más probable?",
    "options": [
      "Glomeruloesclerosis focal y segmentaria",
      "Nefropatía por IgA",
      "Enfermedad de cambios mínimos",
      "Nefritis lúpica"
    ]
  },
  {
    "originalId": "diciembre-2025:77",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Academia Española de Dermatología y Venereología · Guía para pacientes con dermatitis atópica, fase del lactante",
    "src_url": "https://aedv.fundacionpielsana.es/wp-content/uploads/2020/06/Gui%CC%81a-dermatitis-ato%CC%81pica-VF.pdf",
    "why": "Durante la lactancia son características las placas eccematosas pruriginosas en mejillas, frente, cuero cabelludo y caras extensoras. La distribución cambia con la edad y también puede afectarse el tronco.",
    "o": {
      "A": "El predominio en pliegues antecubitales y poplíteos es más característico de niños mayores.",
      "B": "Una erupción confinada al área del pañal orienta más a dermatitis irritativa o candidiasis.",
      "C": "El compromiso exclusivo de palmas y plantas no es la distribución habitual del eccema atópico del lactante."
    },
    "stem": "En un lactante de seis meses con dermatitis atópica, ¿qué distribución de las lesiones es más característica de esta edad?",
    "options": [
      "Predominio en pliegues antecubitales y poplíteos",
      "Lesiones limitadas al área del pañal",
      "Compromiso exclusivo de palmas y plantas",
      "Mejillas, cuero cabelludo y caras extensoras de las extremidades"
    ]
  },
  {
    "originalId": "diciembre-2025:78",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "European Association of Urology · Paediatric Urology 2026, escroto agudo y torsión de apéndice testicular",
    "src_url": "https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Paediatric-Urology-2026.pdf",
    "why": "El punto azul y el dolor focal en el polo superior localizan la lesión en el apéndice testicular. En este caso, el Doppler identifica directamente el apéndice torsionado. Si hay dudas sobre torsión del cordón, corresponde evaluación quirúrgica urgente.",
    "o": {
      "A": "La torsión testicular compromete el cordón espermático. El flujo intratesticular conservado por sí solo no la excluye; aquí se identifica otra estructura como origen del dolor.",
      "B": "La epididimitis suele localizar el dolor en el epidídimo y puede mostrar hiperemia, sin un apéndice torsionado.",
      "C": "El hidrocele representa líquido alrededor del testículo y habitualmente causa aumento de volumen indoloro."
    },
    "stem": "Niño con dolor focal en el polo testicular superior y signo del punto azul. El Doppler identifica un apéndice torsionado adyacente al testículo. ¿Cuál es el diagnóstico?",
    "options": [
      "Torsión testicular",
      "Epididimitis",
      "Hidrocele",
      "Torsión de apéndice testicular (hidátide de Morgagni)"
    ]
  },
  {
    "originalId": "diciembre-2025:79",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Royal Children’s Hospital Melbourne · Clinical Practice Guidelines: Intussusception, presentación y estudio inicial",
    "src_url": "https://www.rch.org.au/clinicalguide/guideline_index/intussusception_guideline/",
    "why": "A esta edad, los episodios bruscos de llanto con flexión de piernas y palidez, intercalados con un abdomen blando, sugieren invaginación. Los vómitos y el sangrado rectal refuerzan la sospecha. Requiere evaluación urgente y ecografía.",
    "o": {
      "A": "La gastroenteritis puede dar vómitos o diarrea, pero los paroxismos dolorosos con palidez y sangre son señales para buscar invaginación.",
      "B": "La apendicitis suele producir dolor progresivo y más persistente, a menudo con sensibilidad localizada.",
      "D": "Una fisura asociada a constipación puede sangrar, pero no explica este patrón de dolor paroxístico intenso, vómito y palidez."
    }
  },
  {
    "originalId": "diciembre-2025:80",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "ATS/IDSA · Neumonía adquirida en la comunidad en adultos, pregunta 9 y tabla 4, tratamiento empírico en sala general",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6812437/",
    "why": "Para una NAC no grave que requiere internación, la combinación de un betalactámico como ceftriaxona con un macrólido como azitromicina cubre bacterias habituales y agentes atípicos. Otra alternativa de la guía es una fluoroquinolona respiratoria, tras valorar sus riesgos.",
    "o": {
      "A": "Ceftriaxona sola no aporta la cobertura de atípicos del esquema empírico propuesto por esta guía para pacientes internados.",
      "B": "La amoxicilina oral ambulatoria no corresponde a la situación clínica ya valorada, con internación e intolerancia oral.",
      "D": "La azitromicina sola no asegura cobertura neumocócica suficiente para el tratamiento empírico en sala."
    },
    "stem": "Un hombre de 67 años con EPOC y diabetes tiene NAC confirmada, sin criterios de NAC grave. Se decide internación en sala por intolerancia oral. No tiene alergias, QT prolongado ni factores de riesgo de SARM o Pseudomonas. Según ATS/IDSA, ¿cuál de estos esquemas empíricos iniciales corresponde?",
    "options": [
      "Ceftriaxona sola",
      "Alta con amoxicilina oral",
      "Ceftriaxona más azitromicina",
      "Azitromicina sola"
    ]
  },
  {
    "originalId": "diciembre-2025:81",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Sociedad Argentina de Cardiología · Consenso de insuficiencia cardíaca, tratamiento de la IC con fracción de eyección reducida y evidencia de PARADIGM-HF",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-H_22082023.pdf",
    "why": "En pacientes seleccionados con insuficiencia cardíaca sintomática y FE reducida, sacubitrilo/valsartán redujo la mortalidad cardiovascular frente a enalapril. Integra el tratamiento que modifica el pronóstico, junto con otras clases según tolerancia.",
    "o": {
      "A": "La furosemida alivia la congestión; no es el tratamiento que demostró esa ventaja frente a enalapril.",
      "B": "La digoxina puede reducir internaciones en pacientes seleccionados, sin beneficio demostrado sobre mortalidad global.",
      "D": "Los nitratos solos pueden aliviar síntomas; su uso aislado no equivale al esquema combinado de hidralazina y nitrato utilizado en ciertos pacientes."
    },
    "stem": "En adultos con insuficiencia cardíaca crónica sintomática y fracción de eyección reducida, ¿cuál de estos tratamientos demostró reducir la mortalidad cardiovascular frente a enalapril?",
    "options": [
      "Furosemida",
      "Digoxina",
      "Sacubitrilo/valsartán",
      "Nitratos en monoterapia"
    ]
  },
  {
    "originalId": "diciembre-2025:82",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "AHA/ACC y sociedades colaboradoras · Guía 2026 para evaluación y manejo de la embolia pulmonar aguda, diagnóstico por imágenes",
    "src_url": "https://www.jacc.org/doi/full/10.1016/j.jacc.2025.11.005",
    "why": "Con alta probabilidad clínica de TEP, corresponde pasar directamente a imágenes. En una paciente estable y sin contraindicación al contraste, la angio-TC pulmonar permite identificar defectos de relleno en las arterias pulmonares.",
    "o": {
      "A": "Un dímero D negativo no es la estrategia de exclusión indicada cuando la probabilidad preprueba es alta.",
      "C": "La radiografía puede mostrar diagnósticos alternativos, pero no confirma ni excluye TEP.",
      "D": "El ecocardiograma ayuda a valorar el ventrículo derecho y tiene un papel especial en la inestabilidad. En esta paciente no reemplaza la angio-TC."
    },
    "stem": "Una mujer de 36 años no embarazada, hemodinámicamente estable, tiene disnea aguda y alta probabilidad clínica de TEP. La función renal es normal, no tiene alergia al contraste y hay tomografía disponible. ¿Cuál es el estudio indicado para confirmar o descartar el diagnóstico?",
    "options": [
      "Dímero D",
      "Angiotomografía de tórax (angio-TAC pulmonar)",
      "Radiografía de tórax",
      "Ecocardiograma transtorácico"
    ]
  },
  {
    "originalId": "diciembre-2025:83",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "KDIGO · Guía de presión arterial en enfermedad renal crónica, recomendación 3.1.1",
    "src_url": "https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2021-Blood-Pressure-in-CKD-Guideline.pdf",
    "why": "KDIGO sugiere una presión sistólica menor de 120 mmHg, si se tolera, en adultos con hipertensión y ERC no dialítica, usando medición estandarizada en consultorio. Es una meta sistólica; la recomendación no fija una meta diastólica de 70 mmHg.",
    "o": {
      "A": "Menos de 140 mmHg no es el objetivo sistólico específico que propone esta recomendación para el paciente descripto.",
      "B": "Menos de 130 mmHg aparece en otros marcos de tratamiento, pero no reproduce la meta KDIGO para este método de medición.",
      "C": "La medición casual no es intercambiable con la estandarizada y extrapolarle automáticamente la meta puede causar sobretratamiento."
    },
    "stem": "En un adulto con hipertensión y ERC G3 con albuminuria, sin diálisis ni trasplante renal, ¿qué objetivo sugiere KDIGO si el tratamiento se tolera?",
    "options": [
      "Presión sistólica menor de 140 mmHg en consultorio estandarizado",
      "Presión sistólica menor de 130 mmHg en consultorio estandarizado",
      "Presión sistólica menor de 120 mmHg basada en una toma casual sin reposo",
      "Presión sistólica menor de 120 mmHg en consultorio con técnica estandarizada"
    ]
  },
  {
    "originalId": "diciembre-2025:84",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "British Society of Gastroenterology/BASL · Guidelines on the management of ascites in cirrhosis, recomendación 6.1",
    "src_url": "https://gut.bmj.com/content/70/1/9",
    "why": "Tras extraer más de 5 litros se recomienda albúmina intravenosa para reducir la disfunción circulatoria posparacentesis. La guía indica 8 g por litro total extraído; para 7 litros corresponden 56 g. Con volúmenes menores puede considerarse en personas seleccionadas de alto riesgo.",
    "o": {
      "A": "Calcularla solo sobre los litros que exceden cinco subestima la dosis. Se usa el volumen total extraído.",
      "C": "La indicación tras una paracentesis de gran volumen no depende de que exista peritonitis bacteriana espontánea.",
      "D": "Omitir la expansión con albúmina tras extraer siete litros aumenta el riesgo de disfunción circulatoria."
    },
    "stem": "A un adulto con cirrosis y ascitis se le extraen 7 litros mediante paracentesis evacuadora. Según la guía BSG/BASL, ¿cómo se indica la albúmina para prevenir disfunción circulatoria posparacentesis?",
    "options": [
      "8 g por litro que exceda los primeros cinco (16 g)",
      "8 g por litro total extraído (56 g por vía intravenosa)",
      "Solo si el cultivo del líquido es positivo",
      "Omitirla porque el paciente está estable"
    ]
  },
  {
    "originalId": "diciembre-2025:85",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Society for Endocrinology · Emergency management of acute hypercalcaemia in adults, rehidratación",
    "src_url": "https://www.gloshospitals.nhs.uk/media/documents/Emergency_Guidance_Acute_Hypercalcaemia.pdf",
    "why": "La hipercalcemia sintomática con poliuria e hipovolemia requiere reponer volumen con solución fisiológica intravenosa. Se ajusta la velocidad a perfusión, diuresis y riesgo de sobrecarga, mientras se investiga la causa y se decide el tratamiento específico.",
    "o": {
      "A": "La furosemida de entrada puede agravar la hipovolemia. Se reserva para situaciones como sobrecarga tras la reposición.",
      "B": "Los bisfosfonatos pueden ser necesarios según la causa, pero su efecto tarda y no sustituyen la reposición inmediata de volumen.",
      "D": "Restringir agua en un paciente hipovolémico agrava la deshidratación y dificulta la eliminación renal de calcio."
    },
    "stem": "Un adulto con calcio corregido de 13,8 mg/dL, poliuria, sed, mucosas secas e hipotensión ortostática no presenta insuficiencia cardíaca ni signos de sobrecarga. ¿Qué intervención inicial corrige la depleción de volumen?",
    "options": [
      "Furosemida intravenosa inmediata",
      "Bisfosfonato como única medida inicial",
      "Solución salina isotónica intravenosa con reevaluación clínica",
      "Restricción hídrica"
    ]
  },
  {
    "originalId": "diciembre-2025:86",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "British Society of Gastroenterology · Guidelines for the management of iron deficiency anaemia in adults, marcadores séricos",
    "src_url": "https://socgastro.org.br/novo/wp-content/uploads/2022/03/Iron-Deficiency-Aneamia-in-Adults-gutjnl-2021-325210.pdf",
    "why": "La ferritina refleja los depósitos de hierro. Una concentración claramente baja es el hallazgo más específico entre estas opciones para ferropenia absoluta. Como reactante de fase aguda, puede ser normal o alta pese al déficit cuando hay inflamación.",
    "o": {
      "A": "La hemoglobina baja demuestra anemia, pero no identifica la causa.",
      "B": "Un VCM bajo también ocurre en talasemias y puede ser normal en etapas tempranas de ferropenia.",
      "D": "La transferrina suele aumentar en la deficiencia de hierro y puede bajar con inflamación o enfermedad hepática."
    },
    "stem": "En un adulto con anemia y sin datos de inflamación, ¿cuál de estos hallazgos indica de manera más específica que los depósitos de hierro están agotados?",
    "options": [
      "Hemoglobina baja",
      "VCM bajo",
      "Ferritina sérica baja",
      "Transferrina baja"
    ]
  },
  {
    "originalId": "diciembre-2025:87",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "GOLD · Pocket Guide 2027, versión del 20 de noviembre de 2026, manejo de las exacerbaciones",
    "src_url": "https://goldcopd.org/wp-content/uploads/2026/11/GOLD-2027-POCKET-GUIDE-v1.1-20Nov2026_WMV.pdf",
    "why": "En una exacerbación moderada o grave, un curso corto de corticoide sistémico, habitualmente hasta cinco días, mejora la función pulmonar y acorta la recuperación. La purulencia del esputo orienta la decisión sobre antibióticos y no es un requisito para indicar el corticoide.",
    "o": {
      "A": "Una exacerbación leve puede responder a broncodilatadores de acción corta sin corticoides sistémicos.",
      "B": "Usarlos en todas las exacerbaciones expone a efectos adversos sin beneficio justificado en todos los cuadros leves.",
      "D": "La indicación no exige una neumonía concomitante. Si se sospecha neumonía se evalúa y trata específicamente."
    },
    "stem": "Según GOLD, ¿en qué situación se recomienda un curso corto de corticoides sistémicos por una exacerbación de EPOC?",
    "options": [
      "Solo en exacerbaciones leves sin disnea",
      "En todas las exacerbaciones, incluso leves",
      "En exacerbaciones moderadas o graves, valorando riesgos individuales",
      "Únicamente cuando hay neumonía concomitante"
    ]
  },
  {
    "originalId": "diciembre-2025:88",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "JAMA Network Open · Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement, nomograma y tratamiento",
    "src_url": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808062",
    "why": "Con una ingesta aguda única de horario conocido, una concentración de 180 µg/mL a las seis horas supera la línea de tratamiento del nomograma. Corresponde iniciar acetilcisteína de inmediato y controlar función hepática, coagulación y evolución con toxicología.",
    "o": {
      "A": "Diferir el tratamiento prolonga el tiempo sin antídoto pese a una concentración claramente tratable.",
      "C": "La hemodiálisis se considera en intoxicaciones excepcionales con toxicidad extrema y compromiso sistémico; estos datos no justifican usarla como primera medida.",
      "D": "El carbón puede considerarse en circunstancias seleccionadas, pero no sustituye al antídoto cuando la concentración supera la línea de tratamiento."
    },
    "stem": "Un adulto consulta tras una única ingesta aguda de paracetamol de liberación inmediata, con horario confiable. A las seis horas tiene una concentración de 180 µg/mL y está hemodinámicamente estable. ¿Qué conducta indica el nomograma de Rumack–Matthew?",
    "options": [
      "Observación y control de laboratorio en 24 h",
      "Iniciar N-acetilcisteína (NAC) inmediatamente",
      "Hemodiálisis urgente",
      "Carbón activado solamente"
    ]
  },
  {
    "originalId": "diciembre-2025:89",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "NHS Specialist Pharmacy Service · Choosing an antidepressant for people with coronary heart disease, opciones preferidas y tricíclicos",
    "src_url": "https://www.sps.nhs.uk/articles/choosing-an-antidepressant-for-people-with-coronary-heart-disease/",
    "why": "Si se decide iniciar un antidepresivo en una persona con enfermedad coronaria, la sertralina es una opción de primera línea por su perfil cardiovascular. Antes de prescribir se revisan interacciones y riesgo de sangrado, especialmente si recibe antiagregantes.",
    "o": {
      "A": "La amitriptilina es tricíclica y puede causar hipotensión ortostática y alteraciones de la conducción.",
      "C": "La clomipramina es un tricíclico con riesgo de efectos cardiovasculares y no es preferida en este contexto.",
      "D": "La imipramina también puede alterar la conducción y la presión arterial, por lo que se evita como primera elección si hay alternativas."
    },
    "stem": "Un adulto con episodio depresivo mayor y enfermedad coronaria estable decide junto con su médica iniciar farmacoterapia. ¿Cuál de estos antidepresivos se prefiere como primera opción por su perfil cardiovascular?",
    "options": [
      "Amitriptilina",
      "Sertralina",
      "Clomipramina",
      "Imipramina"
    ]
  },
  {
    "originalId": "diciembre-2025:90",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "CDC · Pelvic Inflammatory Disease, esquema intramuscular y oral recomendado",
    "src_url": "https://www.cdc.gov/std/treatment-guidelines/pid.htm",
    "why": "Para esta paciente corresponde una dosis de ceftriaxona intramuscular más doxiciclina y metronidazol por 14 días. El esquema cubre gonococo, clamidia y anaerobios. Si no hay mejoría en 72 horas se reevalúan diagnóstico, complicaciones y necesidad de tratamiento intravenoso.",
    "o": {
      "A": "El metronidazol aporta cobertura anaerobia, pero no trata adecuadamente gonococo ni clamidia.",
      "C": "La ceftriaxona sola deja sin cobertura apropiada a clamidia y anaerobios.",
      "D": "El fluconazol es antifúngico y no trata la infección genital alta bacteriana."
    },
    "stem": "Mujer no embarazada de 65 kg con EPI leve, sin absceso ni criterios de internación, sin alergias y con seguimiento disponible. Según CDC, ¿qué esquema ambulatorio corresponde?",
    "options": [
      "Metronidazol solo",
      "Ceftriaxona 500 mg IM una vez más doxiciclina 100 mg y metronidazol 500 mg por vía oral, ambos cada 12 horas por 14 días",
      "Ceftriaxona sola",
      "Fluconazol oral"
    ]
  },
  {
    "originalId": "diciembre-2025:91",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "World Society of Emergency Surgery · Acute mesenteric ischemia: updated guidelines, reconocimiento precoz",
    "src_url": "https://wjes.biomedcentral.com/counter/pdf/10.1186/s13017-022-00443-x",
    "why": "En la isquemia mesentérica aguda, especialmente arterial, puede haber dolor súbito intenso con escasos hallazgos palpatorios iniciales. La discordancia obliga a sospecharla y valorar angio-TC urgente, sin esperar a que aparezca peritonismo.",
    "o": {
      "B": "La defensa marcada sugiere irritación peritoneal y puede aparecer al progresar la lesión intestinal.",
      "C": "La fiebre no es el signo inicial más orientador y su ausencia no descarta isquemia.",
      "D": "La rigidez generalizada suele indicar compromiso avanzado de la pared intestinal con peritonitis."
    }
  },
  {
    "originalId": "diciembre-2025:92",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Organización Mundial de la Salud · WHO guidelines on meningitis diagnosis, treatment and care, antibióticos empíricos fuera de epidemias",
    "src_url": "https://docs.bvsalud.org/biblioref/2025/04/1592382/9789240108042-eng.pdf",
    "why": "El LCR neutrofílico con hipoglucorraquia e hiperproteinorraquia orienta a meningitis bacteriana. En este contexto epidemiológico se inicia de inmediato una cefalosporina de tercera generación intravenosa y se agrega vancomicina por riesgo neumocócico resistente. Se ajusta según cultivos y sensibilidad.",
    "o": {
      "A": "Ampicilina más gentamicina se usa en determinados esquemas neonatales y no es el esquema empírico apropiado para este niño.",
      "B": "Agregar ampicilina cubre Listeria en grupos de riesgo, pero no resuelve la resistencia neumocócica planteada.",
      "C": "El metronidazol cubre anaerobios y no aporta cobertura útil frente a neumococo resistente."
    },
    "stem": "En una guardia argentina se atiende a un niño inmunocompetente de tres años con fiebre, rigidez de nuca y LCR con 2.500 leucocitos/µL, 90 % neutrófilos, glucosa baja y proteínas altas. La vigilancia local informa alta prevalencia de neumococo resistente a cefalosporinas de tercera generación. ¿Qué esquema intravenoso empírico corresponde mientras se esperan los cultivos?",
    "options": [
      "Ampicilina + gentamicina",
      "Ceftriaxona + ampicilina",
      "Cefotaxima + metronidazol",
      "Ceftriaxona + vancomicina"
    ]
  },
  {
    "originalId": "diciembre-2025:93",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Diagnosis and practical management of digoxin toxicity · Consenso clínico, indicaciones de fragmentos Fab específicos",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/37650725/",
    "why": "Las náuseas, la visión amarilla y la taquicardia ventricular sostenida con hipotensión sugieren toxicidad digitálica potencialmente mortal. Junto con la estabilización, la suspensión de digoxina y la monitorización continua, corresponde administrar fragmentos Fab antidigoxina sin esperar la digoxinemia.",
    "o": {
      "A": "El gluconato de calcio no neutraliza la digoxina. En este cuadro, el tratamiento específico de la intoxicación y de la hiperpotasemia asociada son los fragmentos Fab.",
      "C": "La lidocaína puede considerarse para determinadas arritmias ventriculares si el antídoto no está disponible de inmediato, pero no neutraliza el tóxico.",
      "D": "La amiodarona no es el antídoto y puede interactuar con la digoxina. No debe desplazar el uso urgente de Fab."
    },
    "stem": "Un paciente de 78 años tratado con digoxina presenta náuseas, visión amarilla, potasio de 5,8 mEq/L y taquicardia ventricular sostenida con hipotensión. Además de la estabilización inmediata, ¿qué tratamiento específico debe recibir?",
    "options": [
      "Gluconato de calcio como antídoto",
      "Fragmentos Fab específicos antidigoxina",
      "Lidocaína como único tratamiento",
      "Amiodarona como tratamiento específico"
    ]
  },
  {
    "originalId": "diciembre-2025:94",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "American Heart Association · Guidelines for CPR and ECC, Part 10, Cocaine: cardiotoxicidad y síndromes coronarios",
    "src_url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation",
    "why": "El dolor opresivo con elevación territorial persistente del ST y ascenso de troponina indica infarto agudo de miocardio. La cocaína puede producir vasoespasmo coronario y aumentar la demanda de oxígeno. La relación temporal no permite atribuir el cuadro solo a vasoespasmo transitorio.",
    "o": {
      "B": "Las arritmias ventriculares son complicaciones posibles, pero el registro documenta ritmo sinusal y signos de lesión miocárdica territorial.",
      "C": "Una embolia pulmonar masiva suele producir compromiso hemodinámico y sobrecarga derecha. El patrón aportado es más compatible con isquemia coronaria.",
      "D": "Una disección aórtica debe considerarse según la clínica, pero el estudio vascular del caso la descarta."
    },
    "stem": "Después de consumir cocaína, un adulto presenta dolor retroesternal opresivo, elevación persistente del ST en derivaciones contiguas con cambios recíprocos y ascenso seriado de troponina. Está en ritmo sinusal y la evaluación por imágenes descartó disección aórtica. ¿Qué complicación cardiovascular explica mejor el cuadro?",
    "options": [
      "Infarto agudo de miocardio",
      "Arritmias ventriculares",
      "Tromboembolismo pulmonar masivo",
      "Disección aórtica aguda"
    ]
  },
  {
    "originalId": "diciembre-2025:95",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Ministerio de Salud de la Nación · Manual de procedimientos analíticos toxicológicos, determinación de colinesterasas",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/manual-procedimientos-analiticos.pdf",
    "why": "La acetilcolinesterasa eritrocitaria es la colinesterasa verdadera que se mide en glóbulos rojos y refleja mejor la inhibición de la enzima sináptica. Es un dato complementario: el compromiso respiratorio, neuromuscular y del sensorio guía la evaluación urgente y el tratamiento.",
    "o": {
      "A": "La amilasa puede variar si hay compromiso pancreático. No mide inhibición de colinesterasa.",
      "B": "Una PaO₂ baja expresa alteración del intercambio gaseoso, pero no mide la actividad de la enzima inhibida.",
      "C": "La butirilcolinesterasa plasmática es otra enzima. Puede apoyar el diagnóstico de exposición, pero también varía por factores como hepatopatía y no es equivalente a la acetilcolinesterasa eritrocitaria."
    },
    "stem": "En un paciente con síndrome colinérgico por organofosforados, ¿qué determinación mide la actividad de la colinesterasa verdadera en sangre y complementa la valoración clínica?",
    "options": [
      "Amilasa sérica",
      "Presión arterial de oxígeno",
      "Butirilcolinesterasa plasmática",
      "Actividad de acetilcolinesterasa eritrocitaria"
    ]
  },
  {
    "originalId": "diciembre-2025:96",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Guía para la prevención, diagnóstico, tratamiento y vigilancia epidemiológica de las intoxicaciones por monóxido de carbono · Argentina, análisis toxicológicos",
    "src_url": "https://www.fmed.uba.ar/sites/default/files/2019-08/Gui%CC%81a%20CO%202018_Final.pdf",
    "why": "La cooximetría en sangre cuantifica carboxihemoglobina. Una saturación de pulso convencional de 98 % no descarta la intoxicación porque el dispositivo no distingue bien carboxihemoglobina de oxihemoglobina. Se inicia oxígeno de alta concentración sin esperar el resultado.",
    "o": {
      "B": "El lactato puede aumentar por hipoxia tisular, pero es inespecífico y no identifica el gas responsable.",
      "C": "La PaO₂ mide el oxígeno disuelto y puede ser normal aunque gran parte de la hemoglobina esté unida al monóxido de carbono.",
      "D": "El ECG permite evaluar isquemia o arritmias asociadas. No demuestra la exposición al gas."
    }
  },
  {
    "originalId": "diciembre-2025:97",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Manual MSD profesional · Dilated Cardiomyopathy, síntomas y signos de disfunción ventricular izquierda",
    "src_url": "https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiomyopathies/dilated-cardiomyopathy",
    "why": "El aumento de las presiones de llenado y la menor reserva de gasto cardíaco producen disnea progresiva de esfuerzo y fatiga. Es una presentación habitual de insuficiencia cardíaca por miocardiopatía dilatada.",
    "o": {
      "A": "El edema agudo de pulmón puede aparecer en una descompensación, pero no describe el síntoma progresivo de esfuerzo planteado.",
      "B": "El dolor torácico requiere evaluar otras causas, incluida isquemia. No es la expresión típica de congestión pulmonar durante el esfuerzo.",
      "D": "Las palpitaciones pueden indicar una arritmia asociada, pero no expresan por sí mismas aumento de las presiones de llenado."
    },
    "stem": "En una persona con miocardiopatía dilatada que desarrolla insuficiencia cardíaca izquierda en forma gradual, ¿qué síntoma es característico al realizar actividades cotidianas?",
    "options": [
      "Edema agudo de pulmón como presentación inicial",
      "Dolor torácico atípico persistente",
      "Disnea de esfuerzo progresiva",
      "Palpitaciones aisladas en reposo"
    ]
  },
  {
    "originalId": "diciembre-2025:98",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "European LeukemiaNet · Recomendaciones 2025 para leucemia mieloide crónica, diagnóstico y detección de BCR::ABL1",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/12310532/",
    "why": "La leucocitosis con precursores granulocíticos, basofilia y esplenomegalia configura un síndrome mieloproliferativo crónico. En ese contexto, la fusión BCR::ABL1 identifica leucemia mieloide crónica.",
    "o": {
      "A": "La rubéola puede producir exantema y adenopatías; no explica la fusión clonal ni el patrón mieloproliferativo.",
      "C": "La mononucleosis puede causar esplenomegalia, pero se asocia a linfocitos reactivos y no a este reordenamiento.",
      "D": "La leishmaniasis visceral también puede producir esplenomegalia marcada. Suele acompañarse de citopenias y no explica BCR::ABL1."
    },
    "stem": "Adulto con esplenomegalia marcada, leucocitosis con desviación a la izquierda, basofilia y reordenamiento BCR::ABL1 en un cuadro mieloproliferativo crónico. ¿Qué enfermedad explica los hallazgos?",
    "options": [
      "Rubéola",
      "Leucemia mieloide crónica",
      "Mononucleosis",
      "Leishmaniasis visceral"
    ]
  },
  {
    "originalId": "diciembre-2025:99",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Sociedad Argentina de Cirugía Digestiva · Cáncer de colon, capítulo III-330, seguimiento posoperatorio alejado",
    "src_url": "https://www.sacd.org.ar/wp-content/uploads/2020/05/ttrescientotreinta.pdf",
    "why": "Después de una resección con intención curativa se puede seguir el CEA en serie. Un ascenso persistente orienta a buscar recurrencia con evaluación clínica e imágenes; el marcador aislado no la confirma.",
    "o": {
      "A": "La sensibilidad en enfermedad temprana es insuficiente para diagnosticar un tumor en una persona asintomática.",
      "B": "El CEA no es la prueba de pesquisa poblacional: para esa finalidad se utilizan, entre otras estrategias, pruebas de sangre oculta en materia fecal.",
      "C": "El tipo histológico se determina mediante anatomía patológica, no a partir de una concentración sérica."
    }
  },
  {
    "originalId": "diciembre-2025:100",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "University Hospital Southampton · Adult major trauma guidelines, chest injuries and chest decompression",
    "src_url": "https://www.uhs.nhs.uk/Media/SUHTExtranet/WessexTraumaNetwork/UHS-adult-major-trauma-guidelines.pdf",
    "why": "Tras un traumatismo torácico, el deterioro respiratorio con silencio auscultatorio unilateral, hipersonoridad, desviación traqueal e ingurgitación yugular orienta a neumotórax a tensión. La presión intratorácica elevada dificulta el retorno venoso. Con compromiso grave requiere descompresión inmediata.",
    "o": {
      "B": "El hemotórax masivo también disminuye los ruidos respiratorios, pero la sangre pleural produce matidez en vez de hipersonoridad.",
      "C": "La aspiración puede producir hipoxemia e infiltrados, pero no explica los signos de aire pleural a presión.",
      "D": "La contusión bilateral suele presentar alteraciones parenquimatosas e hipoxemia. No explica el patrón unilateral con desviación mediastínica."
    }
  },
  {
    "originalId": "area-1:1",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "British Thoracic Society · Guideline for pleural disease, manejo quirúrgico de infección pleural y pulmón atrapado",
    "src_url": "https://www.embeds.co.uk/wp-content/uploads/2021/04/bts-2023-.pdf",
    "why": "La decorticación libera la superficie pulmonar de la corteza fibrosa para permitir la reexpansión. Se individualiza según estado funcional y organización del empiema. La videotoracoscopía puede ser una vía de acceso; la necesidad de toracotomía depende de los hallazgos.",
    "o": {
      "A": "Inspeccionar y lavar por videotoracoscopía sin liberar la corteza deja sin resolver el mecanismo de atrapamiento.",
      "B": "La punción evacua líquido libre u obtiene muestras, pero no elimina la capa fibrosa visceral.",
      "C": "Un tubo puede controlar una colección líquida; una vez evacuada, otro drenaje por sí solo no libera el pulmón atrapado."
    },
    "stem": "Un adulto apto para cirugía tiene un empiema organizado. Pese a antibióticos y drenaje adecuado del pus, persiste un pulmón sintomático atrapado por una corteza pleural fibrosa. Si el equipo decide liberarlo, ¿qué procedimiento trata directamente el atrapamiento?",
    "options": [
      "Inspección y lavado por videotoracoscopía sin retirar la corteza",
      "Toracocentesis aislada",
      "Colocación de otro tubo pleural como única intervención",
      "Decorticación pulmonar por el abordaje que permita una liberación adecuada"
    ]
  },
  {
    "originalId": "area-1:2",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "NICE NG147 · Diverticular disease: diagnosis and management, signos y síntomas de diverticulitis aguda",
    "src_url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK558086/",
    "why": "El dolor focal en fosa ilíaca izquierda de varios días, la fiebre y el cambio del ritmo evacuatorio en un adulto mayor sugieren inflamación diverticular del sigmoides. El tenesmo vesical puede deberse a irritación de estructuras vecinas.",
    "o": {
      "B": "La apendicitis típica localiza el dolor en fosa ilíaca derecha; una localización izquierda requeriría un contexto anatómico particular.",
      "C": "La colitis isquémica suele generar dolor de comienzo más brusco y hematoquecia, ausente en el caso.",
      "D": "Un cáncer complicado puede simular diverticulitis, pero un cuadro febril focal de evolución corta favorece inicialmente una causa inflamatoria. La evolución y los estudios permiten diferenciarlos."
    }
  },
  {
    "originalId": "area-1:3",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "StatPearls · Tabla 7, Nutrient Absorption Sites and Clinical Significance, sitios principales de absorción",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK546667/table/article-35325.table8/?report=objectonly",
    "why": "El complejo vitamina B12–factor intrínseco se absorbe en íleon terminal. Al conservarse el estómago y ese segmento ileal, se preservan los componentes anatómicos principales de esa vía de absorción.",
    "o": {
      "B": "El duodeno y el yeyuno proximal son los sitios principales de absorción del hierro no hemo, por lo que su resección aumenta el riesgo de déficit.",
      "C": "El folato se absorbe principalmente en el intestino delgado proximal. La pérdida de parte de ese segmento puede reducir su absorción.",
      "D": "El transporte activo de calcio dependiente de vitamina D es especialmente importante en el duodeno y el intestino proximal, aunque también hay absorción más distal."
    }
  },
  {
    "originalId": "area-1:4",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "HerniaSurge Group · International guidelines for groin hernia management, recurrencia después de reparación anterior",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5809582/",
    "why": "Después de una reparación anterior con malla se recomienda abordar la recidiva por un plano posterior que no haya sido disecado. Con experiencia disponible, TEP y TAPP permiten colocar una malla preperitoneal sin volver a disecar la cicatriz anterior.",
    "o": {
      "A": "Repetir una reparación anterior transita tejido cicatricial y aumenta la dificultad de proteger nervios y estructuras del cordón.",
      "C": "Shouldice es una reparación anterior con suturas y no aprovecha el plano posterior conservado.",
      "D": "La observación no corrige la recidiva sintomática en un paciente operable que desea tratamiento."
    },
    "stem": "Un adulto operable presenta una hernia inguinal recidivada sintomática luego de una reparación anterior abierta con malla. No tuvo cirugía preperitoneal y hay experiencia en ambas vías. ¿Qué abordaje de reparación se prefiere?",
    "options": [
      "Repetir de rutina la misma vía anterior abierta con malla",
      "Reparación posterior laparoendoscópica, TAPP o TEP",
      "Reparación anterior de Shouldice",
      "Observación exclusiva"
    ]
  },
  {
    "originalId": "area-1:5",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Society of Radiographers/British Medical Ultrasound Society · Guidelines for Professional Ultrasound Practice, revisión 2025, ecografía ante sospecha de apendicitis",
    "src_url": "https://www.sor.org/getmedia/73ed50ce-af74-4988-a73d-5f44a9127b79/2025-SoR-and-BMUS-guidelines-9th-Ed-FINAL-v2",
    "why": "La migración del dolor a la fosa ilíaca derecha y la estructura tubular ciega que nace del ciego, dilatada, no compresible y rodeada de grasa inflamada identifican apendicitis aguda. La combinación de hallazgos es más informativa que el diámetro aislado.",
    "o": {
      "B": "La enfermedad inflamatoria pélvica se apoya en dolor uterino, anexial o a la movilización cervical y no explica una lesión apendicular definida.",
      "C": "Una hernia crural complicada suele localizarse en la ingle. No origina una estructura inflamada en continuidad con el ciego.",
      "D": "Un ectópico debe considerarse ante dolor pélvico en edad fértil; la prueba de embarazo negativa y el hallazgo apendicular favorecen apendicitis."
    },
    "stem": "Una mujer de 26 años consulta por dolor periumbilical que migró a fosa ilíaca derecha, náuseas y febrícula. La prueba de embarazo es negativa. La ecografía muestra una estructura tubular ciega dependiente del ciego, no compresible, de 9 mm, con grasa vecina hiperecogénica. ¿Cuál es la causa más probable del abdomen agudo?",
    "options": [
      "Apendicitis aguda",
      "Enfermedad pélvica inflamatoria",
      "Hernia crural atascada",
      "Embarazo ectópico complicado"
    ]
  },
  {
    "originalId": "area-1:6",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "NICE NG151 · Colorectal cancer, recomendación 1.6.1, seguimiento después de cirugía potencialmente curativa",
    "src_url": "https://www.nice.org.uk/guidance/ng151/resources/colorectal-cancer-pdf-66141835244485",
    "why": "La determinación seriada de CEA forma parte de la vigilancia posoperatoria junto con las imágenes. Una elevación progresiva amerita estudiar recurrencia local o metástasis y no permite determinar por sí sola dónde está la lesión.",
    "o": {
      "B": "El CEA puede ser normal incluso con cáncer de colon; el diagnóstico requiere estudiar la lesión y obtener histología.",
      "C": "El marcador carece de rendimiento suficiente para pesquisa en población asintomática.",
      "D": "El estadio TNM depende de extensión local, ganglios y metástasis, evaluados por anatomía patológica e imágenes."
    }
  },
  {
    "originalId": "area-1:7",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Cochrane · Laparoscopic versus open surgery for suspected appendicitis, resultados en adultos y adolescentes",
    "src_url": "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD001546.pub4/pdf/full",
    "why": "En los ensayos comparativos, la apendicectomía laparoscópica se asoció en promedio con una internación más corta. El tiempo de alta individual depende también de la gravedad, las complicaciones y la recuperación.",
    "o": {
      "B": "El laparoscopio ofrece una vista magnificada y permite explorar la cavidad, pero no garantiza un campo mayor en toda situación.",
      "C": "Los costos varían con insumos, duración, internación y contexto. No puede asegurarse un costo total menor en todos los casos con cirugía abierta.",
      "D": "La revisión encontró menos infecciones de la herida con laparoscopía en adultos, no una ventaja sistemática de la vía abierta."
    },
    "stem": "En adultos operados por sospecha de apendicitis aguda, ¿qué resultado se observó en promedio al comparar apendicectomía laparoscópica con apendicectomía abierta?",
    "options": [
      "Menor tiempo de internación con laparoscopía",
      "Mayor campo visual con laparoscopía en toda circunstancia",
      "Menor costo total con cirugía abierta en todos los centros",
      "Menor riesgo de infección de la herida con cirugía abierta"
    ]
  },
  {
    "originalId": "area-1:8",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Tokyo Guidelines 2018 · Diagnostic criteria and severity grading of acute cholecystitis, hallazgos ecográficos",
    "src_url": "https://doi.org/10.1002/jhbp.515",
    "why": "El engrosamiento de la pared vesicular apoya inflamación cuando concuerda con dolor focal y otros signos, como Murphy ecográfico o líquido perivesicular. Por sí solo es inespecífico y también puede observarse en enfermedades sistémicas.",
    "o": {
      "B": "Tener varios cálculos demuestra litiasis, pero no establece inflamación aguda de la vesícula.",
      "C": "El tamaño aislado de un cálculo no indica que exista colecistitis.",
      "D": "Un colédoco de calibre no dilatado no demuestra inflamación de la pared vesicular."
    }
  },
  {
    "originalId": "area-1:9",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "WSES · Actualización 2020 de diverticulitis aguda, conducta frente a abscesos grandes",
    "src_url": "https://doi.org/10.1186/s13017-020-00313-4",
    "why": "Un absceso diverticular de 6 cm constituye un foco que puede requerir control intervencionista. Si es accesible y la paciente está estable, se indican antibióticos y drenaje percutáneo, con vigilancia estrecha. El deterioro o el fracaso del control del foco obliga a reconsiderar cirugía.",
    "o": {
      "B": "Una resección tipo Hartmann tiene mayor morbilidad y se reserva para situaciones seleccionadas, como sepsis no controlada o peritonitis. No es la primera intervención en este escenario.",
      "C": "La resección con anastomosis puede considerarse si se requiere cirugía; hay una vía menos invasiva factible para controlar inicialmente este absceso.",
      "D": "Una colostomía derivativa aislada no evacúa la colección ni trata directamente el foco infeccioso."
    },
    "stem": "Mujer de 73 años estable, con diverticulitis y absceso localizado de 6 cm accesible por vía percutánea, sin peritonitis difusa. ¿Conducta inicial?",
    "options": [
      "Antibióticos y drenaje percutáneo guiado por imágenes.",
      "Extirpación del segmento colónico afectado sin restablecer continuidad",
      "Resección del segmento colónico afectado con anastomosis primaria",
      "Colostomía transversa"
    ]
  },
  {
    "originalId": "area-1:10",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "National Cancer Institute · Pancreatic Cancer Treatment (PDQ), apartado Tumor markers",
    "src_url": "https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq",
    "why": "El CA 19-9 es el marcador sérico más usado para acompañar la evolución del adenocarcinoma pancreático cuando estaba elevado al diagnóstico. Se interpreta junto con clínica e imágenes: puede elevarse por colestasis benigna y un valor normal no excluye enfermedad.",
    "o": {
      "A": "La alfa-fetoproteína es más útil en otros tumores, como el hepatocarcinoma y ciertos tumores germinales.",
      "B": "El CA 125 se utiliza sobre todo en el seguimiento de determinados tumores epiteliales de ovario.",
      "C": "El CA 15-3 se asocia principalmente al seguimiento de algunos casos de cáncer de mama avanzado."
    },
    "stem": "En un paciente con adenocarcinoma ductal de páncreas confirmado, ¿qué marcador sérico se utiliza habitualmente para complementar el seguimiento si estaba elevado al diagnóstico?",
    "options": [
      "Alfa feto proteína",
      "CA 125",
      "CA 15.3",
      "CA 19.9"
    ]
  },
  {
    "originalId": "area-1:11",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "NICE NG122 · Lung cancer: diagnosis and management, selección de estudios para lesiones periféricas y centrales",
    "src_url": "https://www.nice.org.uk/guidance/ng122/chapter/diagnosis-and-staging",
    "why": "En una lesión pulmonar periférica accesible, una biopsia percutánea guiada por imágenes puede aportar tejido para diagnóstico y planificación terapéutica. La técnica se elige según localización, cantidad de tejido necesaria y riesgo de complicaciones.",
    "o": {
      "B": "Una lesión visible en la luz de un bronquio central suele ser accesible por broncoscopía.",
      "C": "Un derrame pleural se estudia inicialmente mediante muestreo del líquido cuando está indicado; no constituye por sí mismo una masa pulmonar para punción.",
      "D": "Los micronódulos menores de 5 mm tienen bajo rendimiento para biopsia y suelen evaluarse según el riesgo clínico y radiológico."
    },
    "stem": "En un adulto con sospecha de cáncer pulmonar, ¿en qué situación es más apropiada la biopsia pulmonar percutánea guiada por TC si la muestra cambiará el tratamiento y no hay ganglios ni metástasis más convenientes para biopsiar?",
    "options": [
      "Masa pulmonar sólida periférica de 3 cm en contacto con la pared torácica",
      "Lesión central claramente endobronquial",
      "Derrame pleural sin lesión pulmonar visible",
      "Micronódulo incidental aislado menor de 5 mm"
    ]
  },
  {
    "originalId": "area-1:12",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Grupo Español de Investigación en Sarcomas · Guía GEIS 2023 de tumores del estroma gastrointestinal, anatomía patológica e inmunohistoquímica",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10467260/",
    "why": "Una masa gástrica fusocelular con expresión de KIT (CD117) orienta a GIST. Puede sangrar por ulceración de la mucosa. El bajo recuento mitótico contribuye a estimar riesgo junto con tamaño, sitio y rotura tumoral.",
    "o": {
      "A": "Un neurofibroma muestra diferenciación de vaina nerviosa y no tiene como inmunofenotipo típico la expresión tumoral de KIT.",
      "C": "El leiomioma muestra diferenciación muscular lisa, por ejemplo desmina y actina, y suele carecer de expresión de KIT en las células tumorales.",
      "D": "El sarcoma granulocítico está formado por células mieloides inmaduras. El patrón fusocelular gástrico favorece GIST."
    }
  },
  {
    "originalId": "area-1:13",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "INE–SADI · Consenso argentino de prevención de infección del sitio quirúrgico, momento de administración de profilaxis",
    "src_url": "https://vihda.gov.ar/documentos/documentos-de-consenso/CONSENSO%20INE-SADI%202015%20ISQ.pdf",
    "why": "La cefazolina debe alcanzar concentraciones efectivas en el tejido al hacer la incisión. Para la primera dosis intravenosa se utiliza la ventana de los 60 minutos previos; administrarla unos 30 minutos antes cumple ese objetivo.",
    "o": {
      "A": "Comenzar 48 horas antes no sustituye una dosis correctamente temporizada y prolonga la exposición innecesaria.",
      "C": "Después del cierre ya transcurrió la exposición microbiana que se intenta prevenir.",
      "D": "La indicación profiláctica se define antes de la cirugía y no requiere esperar a observar contaminación."
    },
    "stem": "Un adulto va a someterse a cirugía abdominal electiva con indicación de profilaxis con cefazolina intravenosa. ¿Cuándo debe recibir la primera dosis?",
    "options": [
      "Desde 48 horas antes de la operación",
      "Dentro de los 60 minutos previos a la incisión",
      "Dentro de los 30 minutos posteriores al cierre",
      "Solo si luego se observa contaminación"
    ]
  },
  {
    "originalId": "area-1:14",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "American College of Radiology · ACR Appropriateness Criteria: Acute Spinal Trauma, variante 2, imagen inicial del adulto",
    "src_url": "https://acsearch.acr.org/docs/69359/Narrative/",
    "why": "En un adulto con traumatismo cerrado que requiere imagen cervical, la TC sin contraste permite evaluar con rapidez fracturas y alineación. Si hay sospecha de lesión medular o ligamentaria, la RM puede complementar el estudio según los hallazgos.",
    "o": {
      "B": "Una proyección lateral cervical aislada tiene menor sensibilidad y las imágenes lumbares no completan la valoración cervical.",
      "C": "Las radiografías de cráneo y pelvis no permiten descartar fracturas de las vértebras cervicales.",
      "D": "Las radiografías de tórax y abdomen no estudian adecuadamente los segmentos cervicales."
    },
    "stem": "En un politraumatizado inconsciente, estabilizado, con indicación de imagen cervical, ¿cuál es el estudio de elección para evaluar lesión ósea cervical?",
    "options": [
      "TC cervical sin contraste.",
      "Rx lateral de columna cervical y Rx lateral de columna lumbar",
      "Rx anteroposterior de cráneo y Rx anteroposterior de pelvis",
      "Rx de tórax y Rx de abdomen"
    ]
  },
  {
    "originalId": "area-1:15",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ASCRS · Guía 2022 de absceso anorrectal, drenaje y uso de antibióticos",
    "src_url": "https://www.ascrsu.com/ascrs/repview?name=2_2851069_PDF&type=784-156",
    "why": "El absceso isquioanal requiere incisión y drenaje oportunos. La profundidad y el dolor pueden justificar drenaje en quirófano con anestesia adecuada. La fiebre también orienta a valorar antibióticos como complemento del control del foco.",
    "o": {
      "B": "Los antibióticos solos no evacúan la colección y esperar puede permitir que se extienda.",
      "C": "La endoscopía y la punción diagnóstica no son necesarias para resolver una colección palpable y bien localizada.",
      "D": "La TC ayuda si el absceso es oculto, complejo o de extensión incierta; no debe retrasar el drenaje de este foco definido."
    },
    "stem": "Un hombre de 35 años tiene fiebre y dolor perianal intenso. El examen identifica una colección fluctuante bien delimitada en la fosa isquioanal izquierda, sin dudas sobre su localización. ¿Qué intervención controla el foco?",
    "options": [
      "Incisión y drenaje bajo anestesia adecuada",
      "Antibióticos como única medida y observación",
      "Endoscopía con punción aspirativa diagnóstica",
      "Posponer el tratamiento hasta obtener una TC"
    ]
  },
  {
    "originalId": "area-1:16",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "ESVS · Clinical Practice Guidelines 2024 on Abdominal Aorto-Iliac Artery Aneurysms, manejo de la rotura",
    "src_url": "https://pure.amsterdamumc.nl/ws/files/156657105/Editors-choice--european-society-for-vascular-surgery-esvs-2024-clinical-practice-guidelines-on-the-management-of-ab.pdf",
    "why": "El shock con dolor abdominal y lumbar y aneurisma conocido obliga a presumir rotura. Si no tolera el traslado al tomógrafo, se activa cirugía vascular y se inicia reanimación hemostática en paralelo al traslado inmediato a quirófano para control aórtico. Se evita demorar el control intentando normalizar la presión con grandes volúmenes de cristaloides.",
    "o": {
      "A": "La analgesia es complementaria; por sí sola deja sin tratar la hemorragia.",
      "C": "La angio-TC es útil para planificar la reparación cuando el estado permite realizarla. En este caso el traslado es inseguro y demoraría el control.",
      "D": "Los antihipertensivos empeorarían la perfusión en un paciente en shock hemorrágico."
    },
    "stem": "Un hombre de 72 años con aneurisma de aorta abdominal conocido presenta dolor abdominal súbito irradiado a la espalda, síncope y masa pulsátil dolorosa. Continúa con hipotensión profunda y deterioro del sensorio pese a la reanimación inicial; no tolera el traslado al tomógrafo. Hay equipo vascular y quirófano disponibles. ¿Qué conducta corresponde?",
    "options": [
      "Analgesia como única medida",
      "Reanimación hemostática y traslado inmediato a quirófano para control vascular",
      "Demorar la intervención hasta obtener angio-TC",
      "Antihipertensivos para normalizar la presión"
    ]
  },
  {
    "originalId": "area-1:17",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "WSES · Guidelines on blunt and penetrating bowel injury, trauma cerrado con inestabilidad y FAST positivo",
    "src_url": "https://doi.org/10.1186/s13017-022-00418-y",
    "why": "La inestabilidad persistente y el líquido intraperitoneal tras un trauma cerrado indican laparotomía urgente para controlar la hemorragia. La reanimación con hemoderivados continúa durante la preparación y la intervención.",
    "o": {
      "A": "La observación permite que continúe una hemorragia potencialmente mortal.",
      "C": "La transfusión sostiene la perfusión, pero por sí sola no controla la fuente del sangrado.",
      "D": "La TC es útil si el paciente se estabiliza; en el escenario planteado demoraría el control quirúrgico."
    },
    "stem": "Tras un choque de alta energía, un adulto sigue con PA 85/55 mmHg y FC 130/min pese a la reanimación inicial. El FAST muestra líquido libre en Morrison y Douglas, sin otra fuente evidente que explique el shock. ¿Qué conducta definitiva corresponde mientras continúa la reanimación?",
    "options": [
      "Observación y analgesia",
      "Laparotomía inmediata para control de la hemorragia",
      "Transfusión como única medida y reevaluación diferida",
      "Traslado a tomografía antes de intervenir"
    ]
  },
  {
    "originalId": "area-1:18",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "HerniaSurge · Actualización 2023, capítulo sobre hernias inguinales agudas",
    "src_url": "https://pure.rug.nl/ws/files/900330423/Update_of_the_international_HerniaSurge_guidelines_for_groin_hernia_management.pdf",
    "why": "El dolor persistente con irreductibilidad, eritema y sepsis hace sospechar estrangulación. La cirugía de emergencia permite liberar el contenido y evaluar su viabilidad. La reanimación y los antibióticos acompañan al control quirúrgico.",
    "o": {
      "A": "Ante sospecha de isquemia no corresponde intentar reducción manual: se podría devolver a la cavidad un segmento intestinal comprometido.",
      "B": "La TC puede ayudar cuando el diagnóstico es incierto, pero no debe demorar la intervención en este cuadro.",
      "C": "Los antibióticos no corrigen la compresión vascular ni permiten evaluar la viabilidad del intestino."
    }
  },
  {
    "originalId": "area-1:19",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "American College of Radiology · Appropriateness Criteria: Suspected Small-Bowel Obstruction, presentación aguda",
    "src_url": "https://acsearch.acr.org/docs/69476/Narrative/",
    "why": "En la paciente estable, la TC abdominopélvica con contraste intravenoso ayuda a localizar la transición, investigar la causa y reconocer complicaciones como asa cerrada o isquemia. El antecedente quirúrgico favorece adherencias, pero no demuestra la causa.",
    "o": {
      "A": "Los laxantes no localizan una obstrucción mecánica y pueden empeorar la distensión.",
      "B": "La ecografía puede mostrar asas dilatadas, pero caracteriza peor el sitio, la causa y las complicaciones en este contexto.",
      "C": "Un enema evacuante no resuelve una obstrucción del intestino delgado ni evalúa su perfusión."
    },
    "stem": "Una mujer de 60 años con cirugía abdominal previa presenta vómitos, distensión y ausencia de gases y deposiciones. Está estable, sin peritonitis ni contraindicación al contraste. Ya se inició reanimación y evaluación quirúrgica. ¿Qué estudio por imágenes es preferible para caracterizar una posible obstrucción aguda de intestino delgado?",
    "options": [
      "Prueba terapéutica con laxantes",
      "Ecografía como único estudio de elección",
      "Enema evacuante",
      "TC de abdomen y pelvis con contraste intravenoso"
    ]
  },
  {
    "originalId": "area-1:20",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "WSES · Acute mesenteric ischemia, actualización 2022, reconocimiento precoz",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9580452/",
    "why": "El inicio brusco de dolor intenso con pocos hallazgos palpatorios en un adulto con factores de riesgo vascular obliga a sospechar isquemia mesentérica aguda. Se indica angio-TC urgente; no es necesario que ya exista necrosis intestinal para sospecharla.",
    "o": {
      "B": "La pancreatitis suele causar dolor epigástrico persistente, a menudo irradiado a la espalda, y se apoya en lipasa o imágenes.",
      "C": "La colitis isquémica suele acompañarse de dolor cólico, urgencia defecatoria y hematoquecia.",
      "D": "La perforación suele evolucionar con irritación peritoneal. El dolor desproporcionado con abdomen inicialmente blando orienta más a isquemia."
    },
    "stem": "Un adulto de 72 años con enfermedad vascular presenta dolor abdominal súbito, muy intenso, con abdomen blando y escasos hallazgos al examen inicial. ¿Qué diagnóstico debe descartarse con urgencia?",
    "options": [
      "Isquemia mesentérica aguda",
      "Pancreatitis hemorrágica",
      "Colitis isquémica",
      "Úlcera péptica perforada"
    ]
  },
  {
    "originalId": "area-1:21",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "WSES · Guía 2020 de colecistitis aguda litiásica, recomendación 4.1",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7643471/",
    "why": "La clínica y la ecografía son concordantes con colecistitis aguda litiásica. Si la paciente es operable y hay experiencia disponible, se prefiere colecistectomía laparoscópica temprana durante el mismo ingreso, tan pronto como sea factible. No hay un límite universal de doce horas.",
    "o": {
      "B": "Diferir sistemáticamente la cirugía después de los antibióticos expone a nuevos episodios y reingreso.",
      "C": "Solo analgesia y observación dejan sin resolución el foco inflamatorio en una paciente apta para cirugía.",
      "D": "El drenaje vesicular puede ser útil si no se puede operar, en particular para controlar sepsis; no es la primera opción aquí."
    },
    "stem": "Una mujer de 45 años, operable, consulta tras 24 horas de dolor en hipocondrio derecho, fiebre y Murphy positivo. La ecografía muestra litiasis, pared vesicular engrosada y líquido perivesicular. Hay equipo quirúrgico disponible. ¿Cuál es el tratamiento definitivo recomendado?",
    "options": [
      "Colecistectomía laparoscópica temprana en esta internación",
      "Antibióticos y colecistectomía diferida de rutina",
      "Solo observación y analgesia",
      "Colecistostomía percutánea como primera elección"
    ]
  },
  {
    "originalId": "area-1:22",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "HerniaSurge · Update of the international guidelines for groin hernia management, tratamiento de urgencia",
    "src_url": "https://doi.org/10.1093/bjsopen/zrad080",
    "why": "La irreductibilidad con dolor intenso persistente y eritema despierta sospecha de isquemia del contenido. Se indica operación urgente para evaluar la viabilidad y reparar la hernia antes de que progrese el daño.",
    "o": {
      "B": "La reducción manual se reserva para casos sin sospecha de estrangulación y no justifica alta inmediata en este contexto.",
      "C": "Un Doppler puede complementar una evaluación incierta, pero observar mientras se espera con alta sospecha retrasa el control.",
      "D": "Los antibióticos son complementarios cuando están indicados. No liberan el contenido herniario."
    },
    "stem": "Paciente con hernia inguinal irreductible, dolor intenso persistente, eritema local y sospecha clínica de estrangulación. ¿Conducta?",
    "options": [
      "Cirugía urgente.",
      "Maniobras de reducción e indicar control ambulatorio",
      "Ecografía Doppler y observación",
      "Iniciar antibioticoterapia"
    ]
  },
  {
    "originalId": "area-1:23",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "American College of Gastroenterology · Guía 2024 de pancreatitis aguda, reanimación inicial, falla orgánica y necrosis",
    "src_url": "https://www.giboardreview.com/wp-content/uploads/2024/04/ACG-guideline-acute-pancreatitis-Mch-2024.pdf",
    "why": "La falla orgánica exige vigilancia y soporte intensivos. Se corrige la hipovolemia con cristaloide isotónico, preferentemente Ringer lactato, ajustando el aporte a perfusión, diuresis y signos de sobrecarga. Se asocia analgesia. El porcentaje de necrosis por sí solo no define la necesidad de UTI.",
    "o": {
      "A": "Sin colangitis ni indicios de obstrucción biliar persistente no corresponde CPRE urgente de rutina.",
      "C": "La necrosis sin datos de infección no justifica antibióticos profilácticos.",
      "D": "El ayuno y la observación no tratan la falla orgánica. Se favorece nutrición enteral según la evolución y tolerancia."
    },
    "stem": "Un hombre con pancreatitis aguda necrosante desarrolla hipovolemia, oliguria e insuficiencia respiratoria con necesidad de soporte ventilatorio. No hay colangitis ni datos de necrosis infectada. ¿Qué estrategia inicial corresponde?",
    "options": [
      "CPRE urgente",
      "UTI, soporte orgánico, analgesia y cristaloides guiados por respuesta",
      "Antibióticos profilácticos por la necrosis",
      "Ayuno prolongado y observación como únicas medidas"
    ]
  },
  {
    "originalId": "area-1:24",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "National Cancer Institute · Colon Cancer Treatment (PDQ), tratamiento por estadio",
    "src_url": "https://www.cancer.gov/types/colorectal/hp/colon-treatment-pdq",
    "why": "Para un adenocarcinoma de colon descendente resecable se indica colectomía oncológica con ganglios regionales. La anatomía patológica define el estadio y orienta la adyuvancia: suele indicarse quimioterapia en estadio III y se individualiza en estadio II.",
    "o": {
      "A": "Esperar una obstrucción puede transformar una cirugía planificada en una emergencia y no beneficia a quien ya tiene un tumor resecable.",
      "C": "La neoadyuvancia puede discutirse en situaciones seleccionadas de enfermedad localmente avanzada; el caso no presenta esos hallazgos.",
      "D": "Un stent puede descomprimir una obstrucción seleccionada, pero no es tratamiento definitivo de un tumor resecable sin oclusión aguda."
    },
    "stem": "Un adulto operable tiene adenocarcinoma de colon descendente resecable, sin metástasis, invasión de órganos vecinos ni oclusión aguda. ¿Cuál es la estrategia inicial con intención curativa?",
    "options": [
      "Operar solo si se ocluye",
      "Colectomía oncológica con linfadenectomía regional y evaluación de adyuvancia según estadio patológico",
      "Quimioterapia neoadyuvante de rutina",
      "Stent como tratamiento definitivo"
    ]
  },
  {
    "originalId": "area-1:25",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "NSW Health · Intravenous Unfractionated Heparin Infusion, guía GL2025_009, manejo periprocedimiento",
    "src_url": "https://www1.health.nsw.gov.au/pds/ActivePDSDocuments/GL2025_009.pdf",
    "why": "La heparina no fraccionada intravenosa tiene una vida media corta. Si la cirugía puede esperar seis horas, se suspende la infusión, se comprueba que cedió su efecto y se coordina el reinicio según hemostasia y riesgo trombótico.",
    "o": {
      "B": "La protamina se reserva para reversión inmediata cuando hay sangrado importante o la intervención no puede esperar a que desaparezca el efecto.",
      "C": "Mantener la dosis terapéutica hasta la incisión aumenta el riesgo hemorrágico.",
      "D": "Cambiar a heparina de bajo peso molecular prolongaría la exposición anticoagulante y no facilitaría esta cirugía."
    },
    "stem": "Un paciente con infusión terapéutica de heparina no fraccionada requiere apendicectomía. Está estable, sin sangrado, con aPTT en rango terapéutico. El equipo considera seguro operar en seis horas. ¿Qué conducta preoperatoria corresponde?",
    "options": [
      "Suspender la infusión ahora y verificar la desaparición del efecto anticoagulante antes de operar",
      "Administrar protamina sistemáticamente pese a poder esperar",
      "Continuar la infusión hasta la incisión",
      "Cambiar de inmediato a heparina de bajo peso molecular"
    ]
  },
  {
    "originalId": "area-1:26",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Tonolini y cols. · Pictorial review of postoperative imaging findings and infectious complications following laparoscopic appendectomy",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4330234/",
    "why": "Una colección pélvica líquida con pared gruesa que realza y burbujas de gas, asociada a fiebre y leucocitosis una semana después de la cirugía, orienta a absceso posoperatorio. La imagen permite valorar una vía de drenaje.",
    "o": {
      "B": "La sepsis es disfunción orgánica por infección; no es el nombre de la lesión focal en la TC.",
      "C": "En la ileítis se espera engrosamiento inflamatorio de la pared intestinal, no una colección encapsulada extraluminal.",
      "D": "La peritonitis describe inflamación peritoneal y puede coexistir, pero no identifica la colección localizada."
    },
    "stem": "Siete días después de una apendicectomía, un hombre de 32 años tiene fiebre, dolor hipogástrico y leucocitosis. La TC muestra una colección líquida pélvica extraluminal con realce periférico grueso y burbujas de gas. ¿Qué lesión es más probable?",
    "options": [
      "Absceso",
      "Sepsis abdominal",
      "Ileítis",
      "Peritonitis"
    ]
  },
  {
    "originalId": "area-1:27",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "WSES · Guía para la detección y el manejo de lesiones de la vía biliar durante la colecistectomía, diagnóstico posoperatorio",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8190978/",
    "why": "La ictericia obstructiva con dilatación proximal e interrupción brusca del conducto a nivel de los clips sugiere lesión obstructiva iatrogénica de la vía biliar principal. Requiere evaluación hepatobiliar especializada. La ictericia aislada también podría deberse a un cálculo residual.",
    "o": {
      "A": "Un hematoma subcapsular causaría una colección hemática hepática y no explica la interrupción ductal en los clips.",
      "C": "La pancreatitis puede dar dolor y colestasis, pero no explica la discontinuidad anatómica demostrada.",
      "D": "Síndrome poscolecistectomía es una denominación inespecífica que no identifica la lesión documentada."
    },
    "stem": "Después de una colecistectomía laparoscópica, un paciente desarrolla ictericia progresiva y coluria. La colangio-RM muestra dilatación proximal con interrupción abrupta de la vía biliar principal a nivel de los clips, sin litiasis. ¿Cuál es la causa más probable?",
    "options": [
      "Hematoma subcapsular hepático",
      "Lesión obstructiva de la vía biliar principal",
      "Pancreatitis aguda",
      "Síndrome poscolecistectomía sin causa estructural"
    ]
  },
  {
    "originalId": "area-1:28",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "National Cancer Institute · Tratamiento del cáncer de esófago (PDQ), estadificación clínica y ecografía endoscópica",
    "src_url": "https://www.cancer.gov/espanol/tipos/esofago/pro/tratamiento-esofago-pdq",
    "why": "La ecoendoscopía permite evaluar las capas de la pared esofágica y los ganglios regionales. Puede guiar punción de ganglios seleccionados si cambia la conducta. Complementa los estudios ya realizados para buscar metástasis.",
    "o": {
      "A": "La broncoscopía tiene utilidad si se sospecha invasión de la vía aérea. No caracteriza las capas esofágicas.",
      "C": "Repetir la endoscopía convencional permite ver la mucosa, pero no determina adecuadamente la profundidad de invasión.",
      "D": "La cirugía exploradora no es la primera opción para obtener esta información cuando puede hacerse estadificación endoscópica."
    },
    "stem": "Un hombre tiene carcinoma epidermoide de esófago confirmado por biopsia. TC y PET-TC no muestran metástasis a distancia. La lesión es franqueable y definir profundidad de invasión y ganglios regionales cambiará el plan terapéutico. ¿Cuál es el siguiente estudio?",
    "options": [
      "Broncoscopía",
      "Ecoendoscopía esofágica",
      "Endoscopía convencional de control",
      "Cirugía exploradora"
    ]
  },
  {
    "originalId": "area-1:29",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "WSES · Jerusalem Guidelines, edición 2025 publicada en 2026, tratamiento de la apendicitis complicada",
    "src_url": "https://pubmed.ncbi.nlm.nih.gov/41604201/",
    "why": "La perforación con peritonitis generalizada exige control urgente del foco. Corresponden reanimación, antibióticos y apendicectomía; en un paciente estable con experiencia disponible se prefiere la vía laparoscópica.",
    "o": {
      "B": "El manejo ambulatorio no controla una perforación con peritonitis generalizada.",
      "C": "La observación diferida permite que progrese la contaminación peritoneal.",
      "D": "El drenaje percutáneo se considera cuando hay una colección organizada accesible. Aquí no hay un absceso que drenar."
    },
    "stem": "Un adulto de 28 años tiene apendicitis perforada con líquido libre y gas extraluminal en la TC, sin absceso organizado. Presenta signos de peritonitis generalizada, está hemodinámicamente estable y hay equipo laparoscópico disponible. Junto con reanimación y antibióticos, ¿qué conducta corresponde?",
    "options": [
      "Apendicetomía laparoscópica urgente",
      "Tratamiento antibiótico ambulatorio",
      "Observación y reevaluación en 24 horas",
      "Drenaje percutáneo del absceso"
    ]
  },
  {
    "originalId": "area-1:30",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "American Gastroenterological Association · Clinical Practice Update on Medical Management of Colonic Diverticulitis, consejos 1 y 7",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7878331/",
    "why": "El dolor focal en fosa ilíaca izquierda y la respuesta inflamatoria orientan a diverticulitis. Los vómitos, la intolerancia oral, el dolor no controlado y 18.000 leucocitos justifican internación, hidratación, analgesia y antibióticos. La TC permite confirmar el diagnóstico y buscar complicaciones.",
    "o": {
      "B": "La apendicitis suele localizarse en la fosa ilíaca derecha. El cuadro no justifica una apendicectomía sin aclarar el foco.",
      "C": "La colitis isquémica suele acompañarse de hematoquecia y comienzo brusco. La observación aislada es insuficiente ante esta evolución.",
      "D": "El cólico ureteral suele irradiar desde el flanco a la ingle. Los vómitos persistentes y la imposibilidad de hidratarse impiden un egreso seguro."
    },
    "stem": "Un paciente de 45 años tiene 48 horas de dolor en fosa ilíaca izquierda con fiebre, dolor persistente pese a analgesia, vómitos que impiden la hidratación oral y 18.000 leucocitos/mm³. No hay defensa generalizada. ¿Cuál es la sospecha y la conducta inicial más apropiada?",
    "options": [
      "Diverticulitis: internación, TC, hidratación y tratamiento antibiótico",
      "Apendicitis: cirugía inmediata sin estudiar el foco",
      "Colitis isquémica: observación sin estudios",
      "Cólico renal: egreso"
    ]
  },
  {
    "originalId": "area-1:31",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Large Bowel Obstruction in the Emergency Department: Imaging Spectrum of Common and Uncommon Causes · Obstrucción por cáncer colorrectal",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5404618/",
    "why": "El sigmoides es un sitio frecuente y, en la revisión citada, el más común de obstrucción por cáncer colorrectal. Su luz relativamente estrecha y el contenido fecal más sólido explican por qué una lesión estenosante puede manifestarse con oclusión.",
    "o": {
      "B": "El colon ascendente tiene mayor calibre y contenido más líquido; sus tumores pueden crecer antes de producir oclusión.",
      "C": "Los tumores del transverso pueden obstruir, pero el conjunto de lesiones obstructivas predomina distal al ángulo esplénico.",
      "D": "Las lesiones cecales suelen manifestarse con anemia o sangrado oculto. No son el sitio más frecuente de estenosis tumoral obstructiva."
    },
    "stem": "En adultos con obstrucción mecánica del intestino grueso causada por cáncer colorrectal, ¿cuál de estos segmentos es el sitio más frecuente del tumor obstructivo?",
    "options": [
      "Colon sigmoide",
      "Colon ascendente",
      "Colon transverso",
      "Ciego"
    ]
  },
  {
    "originalId": "pdf-novas-1:1",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "WSES · Acute mesenteric ischemia: updated guidelines, indicación urgente de angio-TC",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9580452/",
    "why": "El dolor súbito e intenso desproporcionado a la palpación en una paciente con enfermedad vascular obliga a descartar isquemia mesentérica aguda mediante angio-TC sin demora. El lactato elevado y la acidosis aumentan la preocupación, pero no confirman por sí solos la causa.",
    "o": {
      "B": "La pancreatitis suele producir dolor epigástrico irradiado al dorso. Faltan elementos más específicos como elevación significativa de lipasa.",
      "C": "En colecistitis se espera dolor focal en hipocondrio derecho y hallazgos vesiculares, ausentes en el caso.",
      "D": "La apendicitis suele producir dolor localizado en fosa ilíaca derecha y no integra tan bien la discordancia entre dolor y examen."
    }
  },
  {
    "originalId": "pdf-novas-1:2",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ASGE · Rol de la endoscopia en la evaluación y manejo de la coledocolitiasis, criterios de alto riesgo y CPRE terapéutica",
    "src_url": "https://www.asge.org/docs/default-source/guidelines/3-asge-guideline-on-the-role-of-endoscopy-in-the-evaluation-and-managt-of-choledocholithiasis-final-8-2024-completed.pdf",
    "why": "La visualización de un cálculo en el colédoco con clínica obstructiva permite indicar CPRE terapéutica para extracción, habitualmente con esfinterotomía. La colecistectomía previa no excluye litiasis en la vía biliar.",
    "o": {
      "B": "La exploración abierta no es la primera opción en este paciente con acceso endoscópico factible. Puede considerarse si otros abordajes fracasan o no son posibles.",
      "C": "La extracción a través de un tubo de Kehr requiere que exista ese acceso, que el paciente no tiene.",
      "D": "Una derivación biliodigestiva es una intervención mayor que no se indica de rutina para un cálculo distal extraíble por endoscopía."
    },
    "stem": "Un paciente colecistectomizado hace diez años presenta ictericia obstructiva y un cálculo distal de colédoco claramente visible en la ecografía. Tiene anatomía digestiva habitual y acceso a endoscopía terapéutica. ¿Qué tratamiento se prefiere?",
    "options": [
      "CPRE con extracción del cálculo y esfinterotomía según corresponda",
      "Laparotomía y coledocotomía como primera opción",
      "Extracción por tubo de Kehr",
      "Coledocotomía y anastomosis biliodigestiva de rutina"
    ]
  },
  {
    "originalId": "pdf-novas-1:3",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "National Cancer Institute · Pancreatic Cancer Treatment (PDQ), opciones de resección según localización",
    "src_url": "https://www.cancer.gov/types/pancreatic/hp/pancreatic-treatment-pdq",
    "why": "En un adenocarcinoma resecable de cabeza pancreática, la operación oncológica habitual es la duodenopancreatectomía cefálica (procedimiento de Whipple o variante con preservación pilórica) con evaluación ganglionar regional.",
    "o": {
      "A": "La enucleación no ofrece resección oncológica ni evaluación ganglionar adecuadas para un adenocarcinoma ductal.",
      "B": "Una pancreaticoyeyunostomía puede formar parte de la reconstrucción, pero por sí sola no extirpa el tumor.",
      "D": "La pancreatectomía distal corresponde a tumores del cuerpo o la cola y dejaría la lesión cefálica sin resecar."
    }
  },
  {
    "originalId": "pdf-novas-1:4",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "Diagnosis of Anastomotic Leak · TC después de una anastomosis colorrectal",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8610633/",
    "why": "La salida del contraste desde la luz intestinal demuestra una fuga en la línea de anastomosis. La fiebre y la taquicardia son compatibles con infección de la colección.",
    "o": {
      "A": "La contaminación previa puede causar fiebre, pero no explica el paso actual del contraste a la colección.",
      "B": "La endocarditis puede dar fiebre persistente. La TC localiza el foco en la anastomosis.",
      "C": "No se describe esplenectomía y una infección sistémica no explica la comunicación intestinal."
    },
    "stem": "Seis días después de una resección colónica con anastomosis, el paciente presenta fiebre, taquicardia y dolor abdominal. En la TC el contraste intraluminal se extravasa por la anastomosis hacia una colección. ¿Qué complicación explica el hallazgo?",
    "options": [
      "Peritonitis por contaminación previa sin fuga actual",
      "Endocarditis",
      "Infección fulminante postesplenectomía",
      "Dehiscencia anastomótica"
    ]
  },
  {
    "originalId": "pdf-novas-1:5",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "PROSPECT 2024 · Laparoscopic cholecystectomy, infiltración de los puertos",
    "src_url": "https://esraeurope.org/wp-content/uploads/2024/08/Summary-recommendations_Laparoscopic-cholecystectomy_EN.pdf",
    "why": "El bloqueo de las fibras sensitivas de la pared reduce el dolor de las incisiones al despertar y forma parte de la analgesia multimodal.",
    "o": {
      "A": "La hemostasia se logra controlando los vasos. No es la finalidad de esta infiltración.",
      "B": "El anestésico no separa los planos quirúrgicos.",
      "D": "Una menor respuesta simpática al estímulo puede acompañar la analgesia, pero el objetivo no es controlar la presión arterial."
    },
    "stem": "Durante una colecistectomía laparoscópica bajo anestesia general se infiltran los sitios de los trocares con anestésico local. ¿Cuál es el objetivo principal?",
    "options": [
      "Reducir el sangrado",
      "Facilitar la disección",
      "Disminuir el dolor posoperatorio",
      "Evitar la hipertensión como único objetivo"
    ]
  },
  {
    "originalId": "pdf-novas-1:6",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "OMS · Surgical Care at the District Hospital, 8.1 Groin hernias",
    "src_url": "https://iris.who.int/bitstream/handle/10665/42564/9241545755.pdf?sequence=1.",
    "why": "Una masa con cuello inferior al ligamento y lateral al tubérculo púbico sigue el trayecto del canal femoral. El dolor y los vómitos sugieren una complicación obstructiva.",
    "o": {
      "A": "La hernia directa atraviesa la pared posterior del conducto inguinal por encima del ligamento.",
      "B": "El cuello de la hernia indirecta está en el anillo inguinal profundo, por encima del ligamento.",
      "D": "La hernia obturatriz es profunda y puede dar dolor medial de muslo sin una masa palpable en esa localización."
    },
    "stem": "Una mujer de 76 años consulta por seis horas de dolor inguinal y vómitos. Se palpa una masa dolorosa e irreductible cuyo cuello está por debajo del ligamento inguinal y lateral al tubérculo púbico. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Hernia inguinal directa",
      "Hernia inguinal indirecta",
      "Hernia femoral o crural",
      "Hernia obturatriz"
    ]
  },
  {
    "originalId": "pdf-novas-1:7",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "StatPearls · Subphrenic Abscess, presentación y diagnóstico por imágenes",
    "src_url": "https://www.ncbi.nlm.nih.gov/books/NBK563173/",
    "why": "La colección subdiafragmática con realce periférico y fiebre posoperatoria indica un absceso subfrénico. La irritación del diafragma explica el dolor referido al hombro.",
    "o": {
      "A": "La sinusitis daría síntomas nasales o faciales y no explica la colección abdominal.",
      "B": "La peritonitis difusa puede causar dolor generalizado. La TC identifica una colección organizada en un espacio preciso.",
      "C": "La pielonefritis compromete el riñón y suele causar dolor lumbar. La colección está por encima del hígado."
    },
    "stem": "Paciente febril después de una apendicectomía, con dolor referido al hombro derecho. La TC muestra una colección con realce periférico entre el hígado y el hemidiafragma derecho. ¿Cuál es el diagnóstico?",
    "options": [
      "Sinusitis aguda",
      "Peritonitis posoperatoria",
      "Pielonefritis",
      "Absceso subfrénico"
    ]
  },
  {
    "originalId": "pdf-novas-1:8",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "NICE CG188 · Gallstone disease, recomendación 1.2.1",
    "src_url": "https://www.nice.org.uk/guidance/cg188/resources/gallstone-disease-diagnosis-and-management-pdf-35109819418309",
    "why": "La litiasis vesicular incidental sin síntomas ni alteraciones de la vía biliar admite observación. Conviene explicar cuándo consultar por dolor biliar, fiebre o ictericia.",
    "o": {
      "A": "La cirugía urgente requiere una complicación aguda, ausente en esta paciente.",
      "C": "El hallazgo aislado no indica una cirugía abierta para prevenir cáncer.",
      "D": "El sexo femenino aumenta la frecuencia de litiasis, pero por sí solo no justifica una colecistectomía."
    },
    "stem": "Una ecografía por infecciones urinarias a repetición muestra litiasis vesicular en una mujer de 67 años. La pared vesicular y la vía biliar son normales. Nunca tuvo síntomas biliares ni presenta condiciones especiales de riesgo. ¿Qué corresponde recomendar?",
    "options": [
      "Colecistectomía urgente",
      "Observación y orientación sobre síntomas de alarma",
      "Colecistectomía abierta para prevenir cáncer",
      "Colecistectomía profiláctica por ser mujer"
    ]
  },
  {
    "originalId": "pdf-novas-1:9",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "American Society of Anesthesiologists · ASA Physical Status Classification System, clase V",
    "src_url": "https://dam.assets.ohio.gov/image/upload/med.ohio.gov/portals/0/resources/asa%20physical%20status%20classification%20system.pdf",
    "why": "ASA V describe a un paciente moribundo cuya supervivencia sin la operación no se espera. La clasificación expresa el estado físico preoperatorio.",
    "o": {
      "A": "Una enfermedad sistémica leve corresponde a ASA II.",
      "B": "La enfermedad sistémica grave sin amenaza vital constante corresponde a ASA III.",
      "D": "La amenaza constante para la vida caracteriza a ASA IV. ASA V agrega la expectativa de muerte sin cirugía."
    },
    "stem": "En la evaluación preanestésica, ¿qué descripción corresponde a ASA V?",
    "options": [
      "Enfermedad sistémica leve",
      "Enfermedad sistémica grave sin amenaza vital constante",
      "Paciente moribundo que se espera que muera sin la operación",
      "Enfermedad sistémica grave con amenaza vital constante, en un paciente que no está moribundo"
    ]
  },
  {
    "originalId": "pdf-lote2-1:1",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "American Family Physician 2023 · Acute Abdominal Pain in Adults, Older Patients",
    "src_url": "https://www.aafp.org/afp/2023/0600/acute-abdominal-pain-adults",
    "why": "En adultos mayores pueden atenuarse la defensa y el rebote. La discordancia entre los síntomas y el examen exige reevaluar el diagnóstico y considerar imágenes según la sospecha.",
    "o": {
      "A": "La isquemia mesentérica es más frecuente a edades avanzadas y puede tener un examen inicial poco llamativo.",
      "B": "La defensa puede faltar incluso en una peritonitis.",
      "C": "La intensidad del dolor a la palpación no permite descartar por sí sola una urgencia abdominal."
    },
    "stem": "Una persona de 82 años tiene dolor abdominal agudo persistente y escasa defensa a la palpación. ¿Qué aspecto de la evaluación es correcto?",
    "options": [
      "La edad reduce la probabilidad de isquemia mesentérica",
      "La ausencia de defensa excluye peritonitis",
      "El dolor leve a la palpación permite el alta por sí solo",
      "Los signos peritoneales pueden ser discretos aun ante una enfermedad grave"
    ]
  },
  {
    "originalId": "pdf-lote2-1:2",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "ASGE · Guideline on the management of cholangitis, modalidad y oportunidad del drenaje",
    "src_url": "https://www.asge.org/docs/default-source/default-document-library/piis0016510720351117.pdf",
    "why": "Fiebre, ictericia, dolor y dilatación biliar indican colangitis obstructiva. Iniciar soporte y antibióticos EV y coordinar drenaje urgente por CPRE en cuanto la estabilización inicial lo permita.",
    "o": {
      "A": "Los antibióticos deben iniciarse pronto, pero la obstrucción infectada con deterioro clínico requiere control del foco.",
      "B": "La colecistectomía aislada no descomprime en forma confiable el colédoco obstruido. La colocación de un tubo de Kehr no es la primera elección.",
      "D": "La cirugía abierta implica mayor agresión y se reserva para casos en los que no se puede resolver la obstrucción por métodos menos invasivos."
    }
  },
  {
    "originalId": "pdf-lote2-1:3",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Cochrane CD006231 · Laparoscopic versus open cholecystectomy for symptomatic cholecystolithiasis",
    "src_url": "https://www.cochrane.org/evidence/CD006231_laparoscopic-and-open-cholecystectomy-seem-equivalent-considering-complications-and-operative-time",
    "why": "En promedio, la internación y la convalecencia son más breves tras la colecistectomía laparoscópica que tras la cirugía abierta convencional.",
    "o": {
      "A": "En ambos abordajes se extirpa la vesícula.",
      "C": "La mortalidad perioperatoria es posible con ambas técnicas.",
      "D": "La lesión de la vía biliar es una complicación reconocida de la laparoscopía."
    }
  },
  {
    "originalId": "area-2:1",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "MSF · Guía clínica y terapéutica, insuficiencia cardíaca crónica, clasificación NYHA",
    "src_url": "https://www.msf.org.ar/wp-content/uploads/sites/3/2023/09/guia_clinica_y_terapeutica.pdf",
    "why": "En NYHA II el paciente está cómodo en reposo, pero la actividad habitual provoca disnea, fatiga o palpitaciones y limita ligeramente su desempeño.",
    "o": {
      "B": "La actividad habitual sin limitación corresponde a NYHA I.",
      "C": "La limitación marcada, con síntomas ante esfuerzos menores que los habituales, corresponde a NYHA III.",
      "D": "Los síntomas de insuficiencia cardíaca en reposo corresponden a NYHA IV."
    }
  },
  {
    "originalId": "area-2:2",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Manual MSD Profesional · Dilated Cardiomyopathy, síntomas y signos",
    "src_url": "https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiomyopathies/dilated-cardiomyopathy",
    "why": "El aumento de las presiones de llenado izquierdas favorece la congestión pulmonar y explica la falta de aire con el esfuerzo.",
    "o": {
      "A": "El edema periférico refleja sobre todo congestión venosa sistémica.",
      "C": "El dolor precordial orienta a evaluar isquemia u otras causas y no es la manifestación típica de congestión pulmonar.",
      "D": "La tos puede acompañar la congestión pulmonar, pero es menos característica que la disnea progresiva durante el esfuerzo."
    },
    "stem": "Una persona con miocardiopatía dilatada presenta aumento de la presión de llenado ventricular izquierda durante la actividad física. ¿Qué síntoma es más característico de este mecanismo?",
    "options": [
      "Edema periférico",
      "Disnea de esfuerzo",
      "Dolor precordial",
      "Tos"
    ]
  },
  {
    "originalId": "area-2:3",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ESC 2025 · Myocarditis and pericarditis, intervenciones sobre el pericardio",
    "src_url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Slide%20sets/2025/2025%20official%20slides_MyoPeri.pdf",
    "why": "La evacuación urgente del derrame mediante pericardiocentesis guiada por ecografía reduce la presión pericárdica y permite recuperar el llenado ventricular.",
    "o": {
      "B": "La pericardiectomía se emplea principalmente en la constricción crónica y no es el drenaje inicial de este derrame.",
      "C": "La ventana permite drenaje quirúrgico en casos seleccionados, por ejemplo si el acceso percutáneo es inviable o hay pus.",
      "D": "La ecografía ya confirmó el diagnóstico. Repetirla sin drenar no revierte el shock."
    },
    "stem": "Un paciente en shock tiene taponamiento por un derrame circunferencial confirmado por ecografía. Hay acceso percutáneo seguro y personal entrenado, sin trauma ni sospecha de disección o infección purulenta. ¿Qué intervención debe realizarse de inmediato?",
    "options": [
      "Pericardiocentesis guiada por ecografía",
      "Pericardiectomía completa",
      "Ventana quirúrgica como primera elección",
      "Repetir la ecografía y observar"
    ]
  },
  {
    "originalId": "area-2:4",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "SAC · Revista Argentina de Cardiología 93, suplemento 17, fibrilación auricular con descompensación hemodinámica",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/04/COMPLETO-C-70.pdf",
    "why": "La arritmia causa shock. La cardioversión eléctrica sincronizada con el QRS permite intentar restablecer el ritmo de inmediato.",
    "o": {
      "B": "Esperar el efecto de la amiodarona retrasa la cardioversión en un paciente inestable.",
      "C": "La digoxina tiene un comienzo de acción demasiado lento para revertir esta urgencia.",
      "D": "El bloqueo beta puede agravar la hipotensión en este contexto."
    },
    "stem": "Paciente con fibrilación auricular de alta respuesta ventricular que causa hipotensión grave y shock. ¿Tratamiento inmediato?",
    "options": [
      "Cardioversión eléctrica sincronizada.",
      "Amiodarona IV",
      "Digoxina",
      "Betabloqueantes"
    ]
  },
  {
    "originalId": "area-2:5",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "ESC 2019 · Supraventricular tachycardia, sección 9.2: taquicardia de QRS ancho",
    "src_url": "https://doi.org/10.1093/EURHEARTJ/EHZ467",
    "why": "Una taquicardia regular de complejo ancho sin mecanismo demostrado debe manejarse inicialmente como ventricular. Conservar el pulso o la presión arterial no excluye ese origen.",
    "o": {
      "A": "Una taquicardia supraventricular con aberrancia integra el diagnóstico diferencial, pero requiere evidencia antes de asumir ese origen.",
      "C": "El aleteo con conducción aberrante puede parecerse, pero faltan ondas auriculares que lo demuestren.",
      "D": "La fibrilación auricular conducida suele generar intervalos RR irregulares."
    },
    "stem": "Un adulto con pulso presenta taquicardia regular de QRS ancho. El ECG no permite establecer su origen. ¿Qué diagnóstico debe presumirse para orientar el manejo inicial?",
    "options": [
      "Taquicardia supraventricular con aberrancia",
      "Taquicardia ventricular",
      "Aleteo auricular",
      "Fibrilación auricular"
    ]
  },
  {
    "originalId": "area-2:6",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "SAC · Consenso de Insuficiencia Cardíaca 2022, tratamiento de la IC con fracción de eyección reducida",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-H_22082023.pdf",
    "why": "Los cuatro pilares combinan inhibición del sistema renina-angiotensina, betabloqueo con evidencia, antagonismo mineralocorticoide e inhibición de SGLT2. Se ajustan según tolerancia, presión, función renal y potasio.",
    "o": {
      "B": "Los diuréticos alivian la congestión, pero solos dejan sin tratar mecanismos que determinan el pronóstico.",
      "C": "La digoxina tiene indicaciones seleccionadas. El verapamilo deprime la contractilidad y debe evitarse en la disfunción sistólica.",
      "D": "Un ARA II puede sustituir a otras opciones del mismo eje en casos seleccionados. Asociarlo solo con nitratos deja sin cubrir los otros pilares."
    },
    "stem": "Adulto estable y euvolémico con insuficiencia cardíaca sintomática y FEVI del 30 %. La presión arterial, el potasio y la función renal permiten iniciar tratamiento. ¿Qué esquema reúne los cuatro pilares que modifican el pronóstico?",
    "options": [
      "Sacubitrilo/valsartán, carvedilol, espironolactona y dapagliflozina",
      "Furosemida como única medicación",
      "Digoxina y verapamilo",
      "Losartán y nitratos"
    ]
  },
  {
    "originalId": "area-2:7",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "AHA/ACCF/HRS · Interpretación del electrocardiograma, anomalías auriculares y ventriculares",
    "src_url": "https://www.ahajournals.org/doi/pdf/10.1161/circulationaha.108.191097",
    "why": "Una P picuda de más de 2,5 mm en DII con calibración estándar sugiere anomalía auricular derecha. El ECG por sí solo no confirma el tamaño de la aurícula.",
    "o": {
      "B": "La anomalía auricular izquierda suele ensanchar la P o aumentar su componente terminal negativo en V1.",
      "C": "El bloqueo AV de primer grado prolonga el intervalo PR.",
      "D": "Los criterios de hipertrofia ventricular izquierda consideran principalmente el voltaje y la morfología del QRS."
    },
    "stem": "Con calibración estándar, el ECG muestra una onda P picuda de 3 mm en DII y duración normal. ¿Qué alteración sugiere?",
    "options": [
      "Anomalía auricular derecha",
      "Anomalía auricular izquierda",
      "Bloqueo AV de primer grado",
      "Hipertrofia ventricular izquierda"
    ]
  },
  {
    "originalId": "area-2:8",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ESC 2025 · Myocarditis and pericarditis, manifestaciones clínicas y electrocardiográficas",
    "src_url": "https://academic.oup.com/eurheartj/article/46/40/3952/8234483?searchresult=1",
    "why": "El dolor pleurítico que mejora al inclinarse hacia adelante, el supradesnivel difuso y el descenso del PR orientan a pericarditis aguda.",
    "o": {
      "B": "El infarto por oclusión coronaria suele generar cambios en un territorio arterial, con posibles alteraciones recíprocas.",
      "C": "El vasoespasmo suele provocar elevación transitoria del ST en un territorio durante el dolor.",
      "D": "El patrón tipo 1 de Brugada predomina en las precordiales derechas y no explica el dolor posicional."
    },
    "stem": "Paciente con dolor torácico pleurítico que mejora al inclinarse hacia adelante. El ECG muestra supradesnivel difuso del ST y descenso del PR en múltiples derivaciones, con cambios opuestos en aVR. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Pericarditis",
      "Infarto agudo de miocardio",
      "Angina de Prinzmetal",
      "Síndrome de Brugada"
    ]
  },
  {
    "originalId": "area-2:9",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "ESC 2023 · Síndromes coronarios agudos, evaluación de la oclusión posterior en V7–V9",
    "src_url": "https://academic.oup.com/ehjacc/article/13/1/55/7280662",
    "why": "El descenso en V1–V3 puede ser la imagen recíproca de una oclusión posterior. Registrar V7–V9 ayuda a reconocerla. Si la sospecha de oclusión en curso es alta, se activa la estrategia de reperfusión sin esperar biomarcadores.",
    "o": {
      "A": "La troponina elevada demuestra lesión miocárdica. Por sí sola no indica fibrinólisis.",
      "C": "Los nitratos pueden aliviar el dolor, pero esperar la troponina demora la atención de una oclusión en curso.",
      "D": "El dolor persistente y los cambios isquémicos requieren atención urgente. Diferir la evaluación expone a pérdida de miocardio."
    },
    "stem": "Varón de 72 años con dolor isquémico persistente e infradesnivel horizontal del ST en V1–V3 con T terminal positiva. ¿Cómo evaluar y tratar una posible oclusión posterior?",
    "options": [
      "Indicar fibrinólisis solo si aumenta la troponina",
      "Registrar V7–V9 y activar reperfusión urgente si se confirma o persiste alta sospecha de oclusión",
      "Administrar nitratos y esperar los biomarcadores antes de decidir",
      "Diferir el estudio para una prueba de esfuerzo ambulatoria"
    ]
  },
  {
    "originalId": "area-2:10",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "The Atlas of Emergency Medicine, 5.ª ed. · Hypokalemia, alteraciones electrocardiográficas",
    "src_url": "https://accessmedicine.mhmedical.com/content.aspx?bookid=2969&sectionid=250463445",
    "why": "La hipopotasemia aplana la T y hace prominente la U. Al fusionarse ambas, puede parecer que se prolongó el QT cuando se está midiendo el QU.",
    "o": {
      "A": "El bloqueo completo de rama derecha ensancha el QRS y cambia su morfología en V1 y las derivaciones laterales.",
      "B": "La hipercalcemia suele acortar el QT, sobre todo a expensas del ST.",
      "D": "La hipocalcemia prolonga el QT por alargamiento del ST. La onda U prominente orienta al déficit de potasio."
    },
    "stem": "Un paciente con palpitaciones presenta ondas T aplanadas y ondas U prominentes que se fusionan con la T y simulan un QT largo. ¿Qué alteración explica mejor el ECG?",
    "options": [
      "Bloqueo completo de rama derecha",
      "Hipercalcemia",
      "Hipokalemia",
      "Hipocalcemia"
    ]
  },
  {
    "originalId": "area-2:11",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "SAC · Documento de posición sobre emergencias hipertensivas, síndrome aórtico agudo",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-I-3.pdf",
    "why": "El dolor intenso irradiado al dorso y abdomen y la pérdida de un pulso sugieren disección con compromiso de ramas aórticas. El mediastino ensanchado apoya la sospecha y se requiere imagen urgente para confirmarla.",
    "o": {
      "B": "El infarto puede causar dolor intenso, pero por sí solo no explica la asimetría de pulsos ni el ensanchamiento mediastínico.",
      "C": "El tromboembolismo pulmonar suele dar disnea o dolor pleurítico sin déficit arterial focal.",
      "D": "La miocardiopatía dilatada suele manifestarse por insuficiencia cardíaca y no explica estos signos vasculares agudos."
    }
  },
  {
    "originalId": "area-2:12",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "Diagnosis and practical management of digoxin toxicity (2023), manifestaciones y diagnóstico clínico",
    "src_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10599802/",
    "why": "La digoxina puede causar síntomas digestivos, bradicardia y extrasístoles ventriculares en bigeminia. Corresponde revisar el ECG, la función renal, los electrolitos y la digoxinemia interpretada según el tiempo desde la última dosis.",
    "o": {
      "A": "Una descompensación cardíaca suele manifestarse con disnea o congestión. No explica tan bien la asociación de náuseas y ectopia ventricular.",
      "C": "El hipotiroidismo puede enlentecer el pulso, pero explica peor la aparición conjunta de náuseas y bigeminia en quien recibe digoxina.",
      "D": "La bradicardia sinusal describe la frecuencia y el origen del ritmo. No explica las extrasístoles ventriculares ni el cuadro digestivo."
    }
  },
  {
    "originalId": "area-2:13",
    "verifiedOn": "2026-11-30",
    "a": "D",
    "src": "ESC/EAS · Guía de dislipidemias, objetivos de LDL en prevención secundaria de muy alto riesgo, ratificados en 2025",
    "src_url": "https://doi.org/10.1093/eurheartJ/ehz455",
    "why": "El antecedente de IAM determina muy alto riesgo aterosclerótico. La meta combina LDL menor de 55 mg/dL con una reducción de al menos el 50 % respecto del valor basal sin tratamiento.",
    "o": {
      "A": "Un LDL de 125 mg/dL cumpliría este umbral y seguiría muy por encima de la meta posinfarto.",
      "B": "Una meta inferior a 100 mg/dL resulta insuficiente tras un IAM y omite el descenso porcentual.",
      "C": "Un LDL de 85 mg/dL todavía supera el objetivo de muy alto riesgo."
    },
    "stem": "Según ESC/EAS, tras un IAM, ¿cuál es el objetivo habitual de LDL en prevención secundaria para una persona de riesgo cardiovascular muy alto?",
    "options": [
      "Menor de 130 mg/dL",
      "Menor de 100 mg/dL",
      "Menor de 90 mg/dL",
      "Menor de 55 mg/dL y reducción de al menos 50 % del valor basal"
    ]
  },
  {
    "originalId": "area-2:14",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "SAC · Consenso de Insuficiencia Cardíaca, tratamiento farmacológico de la IC con FEVI reducida",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2024/05/COMPLETO-H_22082023.pdf",
    "why": "Sacubitrilo/valsartán, un betabloqueante con beneficio demostrado, un antagonista mineralocorticoide y un inhibidor de SGLT2 constituyen los cuatro pilares para la IC sintomática con FEVI reducida. Se inician y ajustan según tolerancia.",
    "o": {
      "A": "La digoxina puede reducir internaciones en pacientes seleccionados que siguen sintomáticos, pero no reemplaza los fármacos que prolongan la sobrevida.",
      "C": "La amiodarona trata determinadas arritmias. No se indicó ninguna en este caso y no modifica por sí sola el curso de la IC.",
      "D": "La nitroglicerina puede aliviar angina o congestión en contextos seleccionados. No constituye el tratamiento crónico de base."
    },
    "stem": "Varón de 62 años con IAM previo y FEVI del 25 %. Después de tratar la congestión, está estable y euvolémico, con presión arterial, función renal y potasio adecuados. ¿Qué esquema de base mejora el pronóstico a largo plazo?",
    "options": [
      "Digoxina sola",
      "Sacubitrilo/valsartán, carvedilol, espironolactona y dapagliflozina",
      "Amiodarona sola",
      "Nitroglicerina sublingual a demanda"
    ]
  },
  {
    "originalId": "area-2:15",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "ESC 2025 · Miocarditis y pericarditis, recomendaciones de tratamiento médico de la pericarditis",
    "src_url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Slide%20sets/2025/2025%20official%20slides_MyoPeri.pdf",
    "why": "La aspirina o un AINE a dosis antiinflamatoria trata el dolor y la inflamación. La colchicina se agrega para reducir las recurrencias. Se asocia protección gástrica durante el tratamiento antiinflamatorio.",
    "o": {
      "A": "Los antibióticos requieren sospecha de etiología bacteriana. No se indican de rutina en una pericarditis idiopática.",
      "C": "Los corticoides se reservan para indicaciones específicas, contraindicaciones o fracaso del tratamiento inicial. La prednisona sola no es de elección en este caso.",
      "D": "La fibrinólisis se usa en determinadas oclusiones trombóticas y aumenta el riesgo hemorrágico sin tratar la inflamación pericárdica."
    },
    "stem": "Primera pericarditis aguda idiopática en adulta no embarazada, sin complicaciones ni contraindicaciones para AINE o colchicina. ¿Cuál es la primera línea farmacológica?",
    "options": [
      "Antibiótico de rutina",
      "Aspirina o AINE más colchicina",
      "Prednisona sola en todos los casos",
      "Fibrinólisis"
    ]
  },
  {
    "originalId": "area-2:16",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "SAC 2026 · Consenso de emergencias cardiovasculares, algoritmo de manejo del SCACEST",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/05/Consenso-emergencias-cardiovasculares-8.pdf",
    "why": "Con cuatro horas de evolución y acceso inmediato a hemodinamia, la angioplastia primaria es la estrategia de reperfusión preferida. Se activa el equipo sin esperar troponinas.",
    "o": {
      "A": "La nitroglicerina puede aliviar el dolor si la presión lo permite, pero no reabre la arteria ocluida.",
      "C": "La fibrinólisis es una alternativa cuando no puede lograrse angioplastia a tiempo y se cumplen los criterios. Aquí la sala está disponible.",
      "D": "La observación prolongaría la isquemia y la pérdida de miocardio."
    },
    "stem": "Paciente de 65 años con dolor opresivo persistente de cuatro horas, supradesnivel nuevo del ST en DI, aVL y V2–V6 y diagnóstico de IAM con elevación del ST. La sala de hemodinamia está disponible de inmediato. ¿Qué estrategia de reperfusión corresponde?",
    "options": [
      "Nitroglicerina sublingual",
      "Angioplastia percutánea primaria",
      "Trombólisis",
      "Observación y analgesia"
    ]
  },
  {
    "originalId": "area-2:17",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Atlas of Emergency Medicine, 5.ª ed. · Acute Inferior Myocardial Infarction",
    "src_url": "https://accessmedicine.mhmedical.com/content.aspx?bookid=2969&sectionid=250462997",
    "why": "DII, DIII y aVF exploran la pared inferior. La elevación persistente en estas derivaciones con dolor isquémico y descenso recíproco en aVL orienta a un IAM inferior.",
    "o": {
      "B": "La angina inestable no explica una elevación persistente y territorial del ST con este patrón recíproco.",
      "C": "La pericarditis suele producir cambios más difusos y dolor pleurítico o posicional.",
      "D": "La embolia pulmonar suele manifestarse con disnea y puede generar signos de sobrecarga derecha. Este ECG localiza la isquemia en la pared inferior."
    },
    "stem": "Paciente con dolor retroesternal opresivo persistente. El ECG muestra supradesnivel nuevo del ST en DII, DIII y aVF y descenso recíproco en aVL. ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Infarto de cara inferior de miocardio",
      "Angina inestable",
      "Pericarditis aguda",
      "Embolia pulmonar"
    ]
  },
  {
    "originalId": "area-2:18",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "SAC/FAC 2025 · Uso de antagonistas de los receptores de mineralocorticoides en la insuficiencia cardíaca, IC con FEVI reducida",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2025/06/COMPLETO-B-71-1.pdf",
    "why": "La espironolactona reduce la mortalidad en la IC con FEVI reducida sintomática. El potasio y la función renal permiten iniciarla y deben controlarse luego.",
    "o": {
      "A": "Los diuréticos de asa alivian la congestión. Aumentar la dosis sin sobrecarga no aporta el beneficio pronóstico buscado.",
      "B": "La digoxina puede reducir internaciones en pacientes seleccionados, sin un beneficio demostrado sobre la mortalidad.",
      "D": "La evaluación para trasplante corresponde a IC avanzada refractaria. Todavía falta optimizar el tratamiento farmacológico."
    },
    "stem": "Paciente con IC y FEVI del 30 %, clase funcional III, estable tras la descongestión. Recibe sacubitrilo/valsartán, carvedilol y dapagliflozina. Tiene filtrado de 60 mL/min/1,73 m² y potasio de 4,2 mmol/L. ¿Qué medida completa el tratamiento de base y reduce la mortalidad?",
    "options": [
      "Aumentar la dosis de diuréticos de asa",
      "Agregar digoxina",
      "Espironolactona",
      "Considerar trasplante cardíaco"
    ]
  },
  {
    "originalId": "area-2:19",
    "verifiedOn": "2026-11-30",
    "a": "C",
    "src": "Manual MSD Profesional · Mitral Stenosis, fisiopatología y hallazgos clínicos",
    "src_url": "https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/mitral-stenosis",
    "why": "La obstrucción mitral eleva la presión auricular izquierda y la transmite hacia las venas pulmonares. Si persiste, puede causar hipertensión pulmonar y sobrecarga del ventrículo derecho.",
    "o": {
      "A": "La estenosis mitral ya está presente y explica el soplo y el área valvular reducida.",
      "B": "La insuficiencia mitral produce reflujo sistólico. No es la consecuencia hemodinámica directa de la obstrucción al llenado.",
      "D": "La endocarditis requiere infección de la válvula y no es una consecuencia de la transmisión retrógrada de presión."
    },
    "stem": "Paciente de 22 años con estenosis mitral reumática, disnea progresiva y área valvular de 0,9 cm². ¿Qué complicación hemodinámica puede causar la elevación sostenida de la presión auricular izquierda?",
    "options": [
      "Estenosis mitral",
      "Insuficiencia mitral aguda",
      "Hipertensión pulmonar",
      "Endocarditis infecciosa"
    ]
  },
  {
    "originalId": "area-2:20",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "SAC/FAC 2025 · Uso de antagonistas de los receptores de mineralocorticoides en la insuficiencia cardíaca, IC con FEVI reducida",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2025/06/COMPLETO-B-71-1.pdf",
    "why": "En la IC sintomática con FEVI reducida, los antagonistas mineralocorticoides forman parte del tratamiento que reduce la mortalidad. Con función renal conservada y potasio normal puede indicarse espironolactona con controles.",
    "o": {
      "A": "Los diuréticos de asa alivian edema y ortopnea. Ese efecto sintomático es distinto del beneficio pronóstico que se pregunta.",
      "C": "La digoxina puede disminuir internaciones en casos seleccionados, sin reducción demostrada de mortalidad.",
      "D": "El control de la presión es importante, pero no identifica una intervención específica con beneficio pronóstico en este paciente normotenso."
    },
    "stem": "Paciente normotenso de 65 años con IC sintomática y FEVI del 38 %, filtrado de 65 mL/min/1,73 m² y potasio de 4,1 mmol/L. ¿Cuál de estas opciones aporta una intervención farmacológica con beneficio pronóstico en la IC con FEVI reducida?",
    "options": [
      "Diuréticos de asa",
      "Espironolactona",
      "Digoxina",
      "Control de la presión arterial"
    ]
  },
  {
    "originalId": "area-2:21",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "ESC 2023 · Síndromes coronarios agudos, estrategia invasiva en el SCASEST",
    "src_url": "https://www.psmuopisa.it/wp-content/uploads/2024/01/ESC2023_SCA.pdf",
    "why": "El IAM sin elevación del ST confirmado requiere tratamiento antitrombótico según el riesgo y una estrategia invasiva durante la internación. Por el alto riesgo corresponde considerar coronariografía dentro de las primeras 24 horas.",
    "o": {
      "A": "La intervención inmediata se reserva para inestabilidad, dolor refractario u otros criterios de muy alto riesgo u oclusión en curso, ausentes en este caso.",
      "C": "La fibrinólisis no está indicada en un IAM sin elevación del ST sin datos de oclusión aguda persistente.",
      "D": "La elección entre angioplastia y cirugía depende de la anatomía coronaria y la situación clínica. No corresponde indicar cirugía de antemano."
    },
    "stem": "Paciente de 52 años con IAM sin elevación del ST confirmado por ascenso de troponina de alta sensibilidad y cambios isquémicos en V5–V6. El dolor cedió. Está estable, sin insuficiencia cardíaca, arritmias ni signos de oclusión persistente. ¿Qué conducta corresponde?",
    "options": [
      "Angioplastia inmediata sin evaluar anatomía ni riesgo",
      "Tratamiento médico e internación con estrategia invasiva, considerando coronariografía dentro de las 24 horas",
      "Fibrinólisis con alteplasa",
      "Cirugía de revascularización inmediata en todos los casos"
    ]
  },
  {
    "originalId": "area-2:22",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "SAC · Consenso de fibrilación auricular, recomendaciones para prevenir ACV y embolias sistémicas",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/03/Consenso-FA-15.pdf#page=43",
    "why": "La FA y un ACV previo confieren alto riesgo embólico. En ausencia de prótesis mecánica o estenosis mitral moderada o grave se prefiere un anticoagulante oral directo si la función renal y las interacciones lo permiten.",
    "o": {
      "A": "Los betabloqueantes controlan la frecuencia ventricular, pero no previenen los trombos auriculares.",
      "C": "La cardioversión puede restaurar el ritmo sinusal. No sustituye la anticoagulación a largo plazo en un paciente con este riesgo.",
      "D": "La doble antiagregación es menos eficaz para prevenir el ACV cardioembólico y también causa sangrado."
    },
    "stem": "Paciente de 74 años con FA y ACV isquémico hace tres años, sin prótesis mecánica, estenosis mitral moderada o grave ni contraindicación para anticoagular. La función renal permite usar un anticoagulante oral directo. ¿Qué medida previene mejor un nuevo ACV?",
    "options": [
      "Iniciar betabloqueantes para control de frecuencia",
      "Iniciar anticoagulación oral con anticoagulantes directos",
      "Realizar cardioversión eléctrica inmediata",
      "Aspirina más clopidogrel"
    ]
  },
  {
    "originalId": "area-2:23",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ESC 2023 · Endocarditis infecciosa, ecocardiografía y endocarditis derecha",
    "src_url": "https://academic.oup.com/eurheartj/article/44/39/3948/7243107",
    "why": "En una prótesis, las sombras acústicas limitan la ecografía transtorácica. La vía transesofágica brinda mayor sensibilidad para detectar vegetaciones y evaluar complicaciones locales.",
    "o": {
      "B": "El ecocardiograma transtorácico suele ser el estudio inicial, pero una prótesis reduce su sensibilidad. Un resultado negativo no excluye endocarditis.",
      "C": "Los hemocultivos identifican el microorganismo. No permiten ver una vegetación ni definir su localización.",
      "D": "La TC cardíaca es especialmente útil para complicaciones periprotésicas, como abscesos. La ecografía transesofágica tiene ventaja para vegetaciones pequeñas."
    }
  },
  {
    "originalId": "area-2:24",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "SAC 2026 · Consenso de emergencias cardiovasculares, algoritmo de manejo del SCACEST",
    "src_url": "https://www.sac.org.ar/wp-content/uploads/2026/05/Consenso-emergencias-cardiovasculares-8.pdf",
    "why": "Si el cruce de la lesión con la guía puede lograrse dentro de 120 minutos desde el diagnóstico, se prefiere el traslado directo para angioplastia primaria. Aquí el tiempo previsto es de 80 minutos.",
    "o": {
      "B": "La fibrinólisis se considera si no se puede realizar la angioplastia dentro del plazo recomendado y no hay contraindicaciones.",
      "C": "Los betabloqueantes y nitratos pueden tener indicaciones complementarias. No reperfunden la arteria.",
      "D": "La cirugía se reserva para situaciones anatómicas o complicaciones específicas. No es la estrategia inicial habitual."
    },
    "stem": "Varón de 65 años con IAM con supradesnivel del ST de cuatro horas de evolución, en un centro sin hemodinamia. Se estima que, incluido el traslado, se podrá cruzar la lesión coronaria con la guía a los 80 minutos del diagnóstico. ¿Cuál es la estrategia de reperfusión preferida?",
    "options": [
      "Angioplastia coronaria percutánea primaria",
      "Trombólisis",
      "Administración de betabloqueantes y nitratos",
      "Cirugía de revascularización miocárdica"
    ]
  },
  {
    "originalId": "area-2:25",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "DailyMed · Propranolol hydrochloride tablets, indicaciones y contraindicaciones",
    "src_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8bdb15bc-5a25-4f20-af98-79bcd26022b8",
    "why": "El propranolol enlentece la conducción AV y puede agravar un bloqueo de segundo o tercer grado sin marcapasos.",
    "o": {
      "B": "En pacientes seleccionados con FA puede disminuir la frecuencia ventricular al enlentecer la conducción nodal.",
      "C": "El propranolol puede reducir la presión arterial. La elección del antihipertensivo depende de las comorbilidades.",
      "D": "Al reducir la frecuencia y la demanda miocárdica de oxígeno puede disminuir los episodios de angina estable."
    },
    "stem": "¿En cuál de estas situaciones está contraindicado iniciar propranolol?",
    "options": [
      "Bloqueo auriculoventricular de segundo grado sin marcapasos",
      "Control de frecuencia en FA sin preexcitación",
      "Hipertensión arterial con indicación de betabloqueo",
      "Angina de esfuerzo estable con frecuencia cardíaca elevada"
    ]
  },
  {
    "originalId": "area-2:26",
    "verifiedOn": "2026-11-30",
    "a": "B",
    "src": "ESC 2023 · Endocarditis infecciosa, ecocardiografía y endocarditis derecha",
    "src_url": "https://academic.oup.com/eurheartj/article/44/39/3948/7243107",
    "why": "La bacteriemia por S. aureus en una persona que usa drogas por vía intravenosa, el soplo tricuspídeo y los émbolos sépticos pulmonares orientan a endocarditis derecha, habitualmente tricuspídea.",
    "o": {
      "A": "La endocarditis izquierda puede causar embolias sistémicas, pero no explica tan bien el soplo tricuspídeo y los émbolos pulmonares.",
      "C": "La miocarditis puede alterar la función ventricular, pero no suele generar un foco valvular con embolias sépticas pulmonares.",
      "D": "La pericarditis suele causar dolor posicional y roce, sin explicar el conjunto de bacteriemia, soplo y embolias pulmonares."
    },
    "stem": "Varón de 43 años que usa drogas por vía intravenosa, con fiebre, hemocultivos repetidos positivos para S. aureus y soplo holosistólico en foco tricuspídeo que aumenta con la inspiración. La TC muestra émbolos sépticos pulmonares. ¿Qué diagnóstico integra mejor el cuadro?",
    "options": [
      "Endocarditis infecciosa izquierda",
      "Endocarditis infecciosa derecha",
      "Miocarditis",
      "Pericarditis"
    ]
  },
  {
    "originalId": "area-2:27",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ACC/AHA 2022 · Enfermedad aórtica, criterios de sospecha de disección aguda",
    "src_url": "https://professional.heart.org/en/-/media/PHD-Files-2/Science-News/2/2022/2022-Aortic-Disease-Guideline-Slide-Set.pdf?sc_lang=en",
    "why": "El dolor de comienzo brusco que irradia al dorso sugiere un síndrome aórtico agudo. La ectopia del cristalino orienta a una posible aortopatía hereditaria, como la asociada a Marfan. Corresponde obtener imágenes urgentes de la aorta.",
    "o": {
      "B": "El IAM puede causar dolor torácico, pero la irradiación dorsal súbita y la posible alteración del tejido conectivo elevan la sospecha de disección.",
      "C": "En la embolia pulmonar predominan disnea y dolor pleurítico. La ectopia del cristalino no es un factor de riesgo tromboembólico venoso específico.",
      "D": "La pericarditis suele causar dolor pleurítico que cambia con la posición. No integra el antecedente ocular y el patrón de inicio."
    }
  },
  {
    "originalId": "area-3:1",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "Ministerio de Salud de la Nación · Manejo ambulatorio de NAC, reagudización de EPOC y bronquitis aguda, apartado Bronquitis aguda",
    "src_url": "https://www.argentina.gob.ar/sites/default/files/bancos/2023-12/algoritmo-neumonia-adquirida-comunidad-reagudizacion-de-epoc-bronquitis.pdf",
    "why": "En la bronquitis aguda no complicada predominan las causas virales. Corresponde aliviar síntomas y explicar que consulte de nuevo ante disnea, fiebre persistente o deterioro.",
    "o": {
      "B": "La claritromicina podría indicarse ante sospecha de coqueluche. El cuadro no aporta ese antecedente ni síntomas compatibles.",
      "C": "La levofloxacina no aporta beneficio habitual en bronquitis no complicada y expone a efectos adversos.",
      "D": "La amoxicilina tiene indicaciones en infecciones bacterianas como ciertas neumonías. No hay datos clínicos que sugieran neumonía."
    },
    "stem": "Adulto sano con cinco días de tos tras un catarro, afebril, sin taquipnea, hipoxemia ni signos focales en el examen pulmonar. No hay sospecha de coqueluche. ¿Cómo se trata esta bronquitis aguda no complicada?",
    "options": [
      "Solo tratamiento sintomático",
      "Tratamiento sintomático + claritromicina 500mg/12h por 7 días",
      "Tratamiento sintomático + levofloxacina 500mg/12h por 7 días",
      "Tratamiento sintomático + amoxicilina 500mg/8h por 7 días"
    ]
  },
  {
    "originalId": "area-3:2",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "RSNA · Expert Consensus Document on Reporting Chest CT Findings Related to COVID-19, patrón típico",
    "src_url": "https://pubs.rsna.org/doi/full/10.1148/ryct.2020200152",
    "why": "El patrón típico descripto incluye opacidades bilaterales periféricas en vidrio esmerilado, a veces con consolidación. Otras neumonías pueden compartirlo y la TC sola no confirma la etiología.",
    "o": {
      "B": "Una cavidad apical solitaria obliga a considerar otras causas, entre ellas tuberculosis o infección necrosante.",
      "C": "Las adenopatías hiliares aisladas no constituyen el patrón de afectación parenquimatosa típico.",
      "D": "Un derrame masivo aislado orienta a otra causa de enfermedad pleural. No corresponde al patrón tomográfico típico."
    },
    "stem": "¿Qué patrón tomográfico se describió como típico de neumonía por COVID-19 en adultos?",
    "options": [
      "Opacidades bilaterales periféricas en vidrio esmerilado",
      "Cavidad apical solitaria",
      "Adenopatías hiliares aisladas",
      "Derrame pleural masivo aislado"
    ]
  },
  {
    "originalId": "area-3:3",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "ERS 2025 · Clinical practice guideline for the management of adult bronchiectasis",
    "src_url": "https://publications.ersnet.org/lookup/pmid/41016738",
    "why": "La bronquiectasia es la dilatación bronquial anormal y permanente que se identifica en la TC. Para el diagnóstico clínico se integra con síntomas como tos productiva e infecciones recurrentes.",
    "o": {
      "B": "La inflamación aguda de la mucosa corresponde a bronquitis aguda y no implica dilatación permanente.",
      "C": "La obstrucción variable o reversible corresponde a una alteración funcional, típica del asma. No define la estructura bronquial.",
      "D": "La fibrosis compromete el intersticio. Puede causar bronquiectasias por tracción, pero no es la definición de bronquiectasia."
    }
  },
  {
    "originalId": "area-3:4",
    "verifiedOn": "2026-11-30",
    "a": "A",
    "src": "NICE NG250 · Pneumonia: diagnosis and management, cuadro 2 (CURB65)",
    "src_url": "https://www.nice.org.uk/guidance/ng250/resources/pneumonia-diagnosis-and-management-pdf-66144010347205",
    "why": "El punto por edad se asigna desde los 65 años inclusive. Tener 64 años no suma por este componente.",
    "o": {
      "B": "La confusión de aparición reciente suma un punto.",
      "C": "Una urea sérica superior a 7 mmol/L suma un punto en el CURB-65 hospitalario.",
      "D": "Una frecuencia respiratoria de al menos 30 por minuto suma un punto. El quinto componente es la presión arterial baja."
    },
    "stem": "En la evaluación hospitalaria de una neumonía adquirida en la comunidad, ¿cuál de los siguientes hallazgos NO suma un punto en el CURB-65?",
    "options": [
      "Edad de 64 años",
      "Confusión de aparición reciente",
      "Urea sérica de 8 mmol/L",
      "Frecuencia respiratoria de 30 por minuto"
    ]
  }
];
  for (const {originalId, stem, options, ...key} of reviews) {
    const [examId, number] = originalId.split(':');
    const exam = EX.find(candidate => candidate.id === examId);
    const question = exam?.qs.find(candidate => candidate.n === Number(number));
    if (!question) continue;
    if (stem) {
      question.q = stem + ' [Adaptada para estudio.]';
      question.reviewVersion = key.verifiedOn;
    }
    if (options) question.o = options;
    KEY[examId][number] = {...key, originalId, status: 'fundamentada', calificable: true};
  }
}
