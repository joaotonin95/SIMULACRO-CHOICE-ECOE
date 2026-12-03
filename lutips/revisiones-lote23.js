// Lote 23: revisión de casos y fuentes clínicas verificadas, 03/12/2026.
(function(){'use strict';
const rows=[
  [
    110,
    532,
    "Mujer de 45 años con dolor en hipocondrio derecho de 36 horas, leucocitosis 13.000, pared vesicular de 5 mm y cálculo impactado en bacinete. Es candidata a cirugía. ¿Tratamiento preferente?",
    [
      "Alta con antiespasmódicos",
      "Internación breve y cirugía electiva diferida",
      "Laparotomía urgente sistemática",
      "Esperar al menos 10 días internada para operar",
      "Internación, analgesia, hidratación, antibióticos según cuadro y colecistectomía laparoscópica temprana durante el ingreso"
    ],
    "E",
    "Los hallazgos sugieren colecistitis aguda calculosa. WSES recomienda cirugía laparoscópica temprana cuando es factible, lo antes posible dentro de 7 días del ingreso y 10 días del inicio sintomático. La ventana de 72 horas histórica no es un límite absoluto.",
    [
      "El alta no resuelve una colecistitis aguda.",
      "Diferir de rutina no aporta ventaja en candidata a cirugía precoz.",
      "La laparoscopia es el abordaje preferente, salvo contraindicación o conversión necesaria.",
      "La espera sistemática prolonga estancia y no es la estrategia preferente."
    ],
    "WSES 2020 · Acute calculous cholecystitis",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7643471/"
  ],
  [
    111,
    534,
    "Paciente con depresión respiratoria por benzodiacepinas aisladas administradas durante un procedimiento, sin dependencia, coingestas ni riesgo convulsivo. Además del soporte ventilatorio, ¿qué antagonista puede considerarse?",
    [
      "Amitriptilina",
      "Flumazenil",
      "Clorpromazina",
      "Naloxona",
      "Anticolinérgicos"
    ],
    "B",
    "Flumazenil antagoniza el sitio benzodiacepínico del receptor GABA-A. Solo se considera en pacientes seleccionados: no se administra de rutina ante coma de etiología incierta, dependencia o intoxicación mixta por riesgo de convulsiones y arritmias. El soporte de vía aérea es prioritario.",
    [
      "Es un antidepresivo tricíclico, no un antídoto.",
      "Es antipsicótico y puede agravar sedación.",
      "Revierte opioides, no benzodiacepinas.",
      "No antagonizan benzodiacepinas."
    ],
    "AHA 2025 · Special circumstances of resuscitation, benzodiazepine poisoning",
    "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of%20resuscitation"
  ],
  [
    111,
    536,
    "Traumatismo craneal: flexión anormal de miembros superiores al estímulo (M3), sin respuesta verbal (V1) y apertura ocular a la presión (E2). ¿Puntaje de Glasgow?",
    [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "D",
    "E2 + V1 + M3 = 6/15. El original solo decía «flexión»; es necesario distinguir flexión anormal M3 de retirada/flexión normal M4, que daría 7. Registrar componentes y reevaluar.",
    [
      "Corresponde al mínimo E1 V1 M1, no a este examen.",
      "Subestima las respuestas descritas.",
      "Subestima uno de los componentes.",
      "Sería posible con M4 en lugar de M3; no corresponde a flexión anormal."
    ],
    "Merck Manual Professional · Glasgow Coma Scale",
    "https://www.merckmanuals.com/professional/multimedia/table/glasgow-coma-scale"
  ],
  [
    112,
    537,
    "Paciente con cáncer de próstata, dolor vertebral y nuevo déficit neurológico sugestivo de compresión medular metastásica. ¿Conducta?",
    [
      "Esperar radiografía anormal para pedir RM",
      "TC inmediata como única evaluación",
      "RM solo si radiografía anormal",
      "Dexametasona urgente, RM de columna dentro de 24 horas y coordinación de tratamiento definitivo",
      "Corticoides y observación durante 48 h"
    ],
    "D",
    "La compresión medular metastásica es una urgencia oncológica. NICE recomienda dexametasona 16 mg o equivalente en presencia de signos neurológicos y RM urgente dentro de 24 h. Coordinar cirugía o radioterapia según evaluación especializada.",
    [
      "Una radiografía normal no excluye compresión.",
      "La RM es la prueba preferente si está disponible y no contraindicada.",
      "No condicionar RM a radiografía.",
      "Observar sin evaluación y tratamiento definitivo puede causar lesión neurológica irreversible."
    ],
    "NICE NG234 · Spinal metastases and metastatic spinal cord compression",
    "https://www.nice.org.uk/guidance/ng234/chapter/recommendations"
  ],
  [
    112,
    538,
    "Paciente de 42 años con faringitis de 8 días, fiebre alta, deterioro general, leucocitosis y dolor e induración a lo largo del esternocleidomastoideo. ¿Diagnóstico más probable?",
    [
      "Absceso periamigdalino",
      "Mononucleosis",
      "Angina de Vincent",
      "Angina de Ludwig",
      "Síndrome de Lemierre (sepsis postanginosa)"
    ],
    "E",
    "La sepsis tras faringitis con dolor lateral cervical sugiere tromboflebitis séptica yugular interna, frecuentemente por Fusobacterium necrophorum. Solicitar hemocultivos e imagen cervical con contraste y tratar con antibióticos apropiados.",
    [
      "Suele dar asimetría amigdalina, trismus y desviación de úvula; no explica tan bien el cordón cervical.",
      "Puede dar adenopatías y faringitis, pero no típicamente tromboflebitis séptica.",
      "Suele producir lesión ulceronecrosante localizada.",
      "Predomina infección del piso de boca y espacio submandibular."
    ],
    "StatPearls · Lemierre Syndrome",
    "https://www.ncbi.nlm.nih.gov/books/NBK499846/"
  ],
  [
    112,
    540,
    "¿Qué mecanismo explica directamente la hipercapnia en la insuficiencia respiratoria ventilatoria, con posible hipoxemia?",
    [
      "Alteración V/Q aislada sin disminución de ventilación efectiva",
      "Alteración del transporte de oxígeno",
      "Hipoventilación alveolar efectiva respecto a producción de CO2",
      "Shunt aislado",
      "Trastorno de difusión aislado"
    ],
    "C",
    "La PaCO2 aumenta cuando la ventilación alveolar efectiva es insuficiente respecto de la producción de CO2. Puede ocurrir por depresión central, fatiga, enfermedad neuromuscular o aumento de espacio muerto; la alteración V/Q puede coexistir.",
    [
      "Explica hipoxemia; la hipercapnia aparece cuando la ventilación efectiva no compensa.",
      "La anemia altera contenido de oxígeno, no necesariamente PaCO2.",
      "Produce hipoxemia, no necesariamente retención de CO2.",
      "La difusión afecta antes al oxígeno y no explica habitualmente hipercapnia aislada."
    ],
    "Merck Manual · Ventilatory failure",
    "https://www.merckmanuals.com/professional/critical-care-medicine/respiratory-failure-and-mechanical-ventilation/ventilatory-failure"
  ],
  [
    113,
    541,
    "Joven de 24 años con síncope de esfuerzo, soplo sistólico que aumenta con Valsalva e hipertrofia ventricular izquierda en ECG. ¿Estudio inicial para evaluar sospecha de miocardiopatía hipertrófica?",
    [
      "Ergometría como primera prueba",
      "Ecocardiograma Doppler transtorácico",
      "Holter como único estudio",
      "Doppler carotídeo",
      "Coronariografía sistemática"
    ],
    "B",
    "La clínica orienta a obstrucción dinámica del tracto de salida ventricular izquierdo. El ecocardiograma evalúa hipertrofia, función y gradiente; el síncope exige además estratificación del riesgo arrítmico.",
    [
      "Puede tener indicación posterior bajo supervisión, no sustituye la evaluación estructural.",
      "Complementa el riesgo arrítmico, pero no caracteriza la obstrucción.",
      "No evalúa la estructura miocárdica.",
      "No es primera prueba sistemática en un joven con sospecha de miocardiopatía hipertrófica."
    ],
    "AHA/ACC 2024 · Hypertrophic cardiomyopathy guideline",
    "https://www.jacc.org/doi/full/10.1016/j.jacc.2024.02.014"
  ],
  [
    114,
    545,
    "Mujer de 72 años con dolor torácico, disnea, PA 80/60 y taquicardia regular monomorfa de QRS ancho a 160 lpm con pulso. ¿Intervención inmediata?",
    [
      "Cardioversión eléctrica sincronizada; sedar si es posible sin demorar",
      "Lidocaína como primera medida en lugar de cardioversión",
      "Masaje carotídeo",
      "Verapamilo IV",
      "Atropina IV"
    ],
    "A",
    "La taquicardia de QRS ancho con inestabilidad hemodinámica requiere cardioversión sincronizada inmediata si es monomorfa con pulso. No retrasarla por sedación; si pierde pulso o presenta TV polimorfa, aplicar el algoritmo correspondiente.",
    [
      "No debe retrasar cardioversión ante inestabilidad.",
      "No trata adecuadamente una probable TV inestable.",
      "Puede causar deterioro grave en taquicardia de QRS ancho de origen incierto.",
      "Se utiliza en determinadas bradicardias, no en esta taquicardia."
    ],
    "AHA 2025 · Adult advanced life support",
    "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
  ],
  [
    114,
    547,
    "Varón con probable síndrome coronario agudo de 90 minutos, PA 90/70 y crepitantes, en traslado urgente. Sin contraindicación ni sospecha de disección aórtica, ¿qué medida adicional está indicada?",
    [
      "Betabloqueante inmediato",
      "Ácido acetilsalicílico de carga",
      "Digitalización",
      "Expansión de volumen indiscriminada",
      "No administrar tratamiento hasta llegar al hospital"
    ],
    "B",
    "El ácido acetilsalicílico de carga precoz reduce eventos en síndrome coronario agudo. La hipotensión y signos de congestión desaconsejan iniciar betabloqueantes de rutina. Realizar ECG urgente, traslado y estrategia de reperfusión según hallazgos.",
    [
      "Puede agravar hipotensión y descompensación.",
      "No es tratamiento inicial de SCA sin otra indicación específica.",
      "Puede agravar congestión pulmonar; individualizar volumen según hemodinamia.",
      "Demora una intervención indicada salvo contraindicación."
    ],
    "ACC/AHA 2025 · Acute coronary syndromes guideline",
    "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309"
  ],
  [
    115,
    549,
    "Joven de 27 años con protrusión involuntaria de lengua y tortícolis dolorosa tras recibir un antipsicótico inyectable recientemente. ¿Diagnóstico?",
    [
      "Tetania",
      "Distonía aguda inducida por antipsicóticos",
      "Ansiedad aguda",
      "Corea de Huntington",
      "Simulación"
    ],
    "B",
    "El bloqueo dopaminérgico puede desencadenar distonía aguda cervical y bucolingual en horas o días. Evaluar vía aérea; tratar según protocolo con anticolinérgico apropiado y revisar el fármaco causante.",
    [
      "La hipocalcemia puede producir espasmos, pero el patrón y exposición favorecen distonía farmacológica.",
      "No explica mejor las contracciones involuntarias sostenidas típicas.",
      "Es enfermedad progresiva, no reacción temporal aguda a neurolépticos.",
      "No hay evidencia para atribuir los síntomas a simulación."
    ],
    "StatPearls · Dystonic reactions",
    "https://www.ncbi.nlm.nih.gov/books/NBK531466/"
  ],
  [
    116,
    553,
    "Adulto estable con taquicardia regular de QRS estrecho compatible con reentrada nodal o AV, sin contraindicación. ¿Secuencia inicial?",
    [
      "ECG, maniobras vagales y adenosina IV si persiste; reevaluar",
      "Cualquier antiarrítmico clase IA",
      "Amiodarona de rutina tras maniobras",
      "Cardioversión inmediata en todos los estables",
      "Digoxina IV como prueba diagnóstica"
    ],
    "A",
    "En taquicardia regular de QRS estrecho estable se recomiendan maniobras vagales y adenosina si persiste. Si falla, considerar tratamiento alternativo apropiado o cardioversión; si aparece inestabilidad, cardioversión sincronizada. No extrapolar a ritmos irregulares o preexcitación.",
    [
      "No es estrategia inicial recomendada y puede ocasionar proarritmia.",
      "No es primera línea para este mecanismo.",
      "Se reserva para inestabilidad o fracaso/contraindicación del manejo farmacológico.",
      "No es prueba inicial y puede ser peligrosa con preexcitación."
    ],
    "AHA 2025 · Adult advanced life support",
    "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
  ],
  [
    116,
    554,
    "Varón hipertenso de 70 años con dolor torácico intenso súbito irradiado a espalda y soplo diastólico nuevo; sospecha de síndrome aórtico agudo. ¿Cuál estudio es menos útil para diagnosticarlo?",
    [
      "Aortografía invasiva",
      "Ecocardiografía transesofágica",
      "RM aórtica",
      "Angio-TC de aorta",
      "Gammagrafía de perfusión miocárdica con talio"
    ],
    "E",
    "Angio-TC suele ser la prueba inicial en paciente estable; ETE y RM son alternativas según estabilidad y disponibilidad. La gammagrafía miocárdica estudia perfusión y no diagnostica la disección. La aortografía invasiva ya no es prueba inicial de rutina.",
    [
      "Puede delinear lumen aórtico, aunque es invasiva y se ha desplazado por técnicas no invasivas.",
      "Es alternativa útil, especialmente cuando el traslado a TC es problemático.",
      "Caracteriza la aorta, aunque puede ser lenta o poco disponible en urgencias.",
      "Es estudio de elección frecuente en el paciente estable."
    ],
    "ACC/AHA 2022 · Aortic disease guideline",
    "https://doi.org/10.1161/CIR.0000000000001106"
  ]
];
const qs=window.LUTIPS_QUESTIONS,rs=window.LUTIPS_REVIEWS;
const keys=new Set(rs.map(r=>r.questionId||r.page+':'+r.n)),added=[];
for(const [page,n,stem,options,answer,why,reasons,source,url] of rows){
 const candidates=qs.filter(q=>q.page===page&&q.number===n);
 if(candidates.length!==1)continue;
 const q=candidates[0];if(keys.has(q.id)||keys.has(page+':'+n))continue;
 const wrong=Object.fromEntries(Array.from(options,(_,i)=>'ABCDE'[i]).filter(l=>l!==answer).map((l,i)=>[l,reasons[i]]));
 rs.push({page,n,questionId:q.id,stem,options,answer,why,wrong,source,url,status:'validado',verified:'2026-12-03',referenceChecked:true,transcriptionReviewed:true,variant:'estudio-lote23',originalReview:{stem:q.stem,options:q.options.length?q.options:[q.original],why:'Transcripción histórica conservada; versión de estudio con criterios clínicos explícitos y corrección de ambigüedades cuando corresponde.'}});
 keys.add(q.id);added.push(q.id);
}
window.LUTIPS_BATCH23=added;
})();
