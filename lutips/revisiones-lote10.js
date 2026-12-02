/* LUTIPS, questions 193–242; finalize 166 and 180. Source-based review. */
for(const r of [
  {
    "page": 37,
    "n": 166,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Prescripción de amoxicilina 100 mg/kg/día dividida en tres tomas para niño de 12 kg; suspensión 500 mg/5 mL. ¿Volumen por toma?",
    "options": [
      "4 mL cada 8 h",
      "5 mL cada 8 h",
      "4 mL cada 6 h",
      "5 mL cada 6 h"
    ],
    "why": "1200 mg/día ÷3 =400 mg por toma; 100 mg/mL →4 mL cada 8 h. El cálculo no valida que 100 mg/kg/día sea indicación clínica universal.",
    "wrong": {
      "B": "1500 mg/día.",
      "C": "1600 mg/día y cuatro tomas.",
      "D": "2000 mg/día."
    },
    "source": "Cálculo dimensional de la concentración indicada en el enunciado; MedlinePlus, Amoxicillin",
    "url": "https://medlineplus.gov/druginfo/meds/a685001.html",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 40,
    "n": 180,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "¿Qué sugiere una onda P alta y picuda (P pulmonale) en derivaciones inferiores?",
    "options": [
      "Crecimiento auricular izquierdo",
      "Crecimiento auricular derecho",
      "Crecimiento ventricular izquierdo",
      "Crecimiento ventricular derecho"
    ],
    "why": "P pulmonale puede sugerir alteración/crecimiento auricular derecho, con sensibilidad limitada; confirmar según clínica y eco.",
    "wrong": {
      "A": "P mitrale ancha y mellada se asocia a aurícula izquierda.",
      "C": "Se evalúa por criterios QRS.",
      "D": "Se evalúa por criterios QRS."
    },
    "source": "BMJ, Conditions affecting the right side of the heart: P pulmonale",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC1123164/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 43,
    "n": 193,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Paciente anticoagulado con heparina no fraccionada IV que requiere cirugía por apendicitis dentro de 24 h, estable y con posibilidad de esperar 4–6 h. ¿Conducta?",
    "options": [
      "Suspender heparina IV y operar tras 4–6 h, comprobando coagulación y urgencia clínica",
      "Administrar protamina sistemáticamente aunque sea posible esperar",
      "Administrar complejo protrombínico",
      "Cambiar inmediatamente a HBPM",
      "Administrar plasma fresco congelado rutinariamente"
    ],
    "why": "La vida media corta de la HNF IV permite interrumpirla 4–6 h antes de cirugía cuando puede esperarse. Si cirugía inmediata o hemorragia grave, considerar protamina según exposición reciente.",
    "wrong": {
      "B": "Protamina se usa si precisa reversión inmediata, no obligatoria.",
      "C": "Revierte principalmente antagonistas de vitamina K, no HNF.",
      "D": "HBPM dura más y no resuelve urgencia.",
      "E": "No es antídoto específico."
    },
    "source": "CHEST 2022, Perioperative management of antithrombotic therapy",
    "url": "https://journal.chestnet.org/article/S0012-3692%2822%2901359-9/fulltext",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "Paciente de 63 años que está en tratamiento con heparina IV y desarrolla un cuadro compatible con apendicitis que requiere intervención en las próximas 24 hs. ¿Qué actitud plantearía?",
      "options": [
        "Suspender la heparina y operar pasadas las 6 horas.",
        "Administrar Sulfato de protamina",
        "Administrar complejo de protrombínico",
        "Pasar a heparina de bajo Pm",
        "Administrar plasma fresco congelado"
      ],
      "answer": "A",
      "why": "El PDF ofrece suspender heparina 6 h o protamina sin precisar urgencia inmediata. Se explicita que hay margen de espera.",
      "wrong": {
        "A": "Correcta.",
        "B": "Protamina se usa si precisa reversión inmediata, no obligatoria.",
        "C": "Revierte principalmente antagonistas de vitamina K, no HNF.",
        "D": "HBPM dura más y no resuelve urgencia.",
        "E": "No es antídoto específico."
      }
    }
  },
  {
    "page": 43,
    "n": 194,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Mujer de 57 años con carcinoma invasivo mamario de 2 cm, cN0 M0, candidata a cirugía conservadora y tratamiento quirúrgico inicial según biología tumoral. ¿Conducta?",
    "options": [
      "Quimioterapia neoadyuvante obligatoria",
      "Tumorectomía y biopsia de ganglio centinela",
      "Tumorectomía con linfadenectomía axilar sistemática",
      "Mastectomía radical modificada obligatoria"
    ],
    "why": "En enfermedad temprana seleccionada, cirugía conservadora con estadificación axilar mediante ganglio centinela y radioterapia posterior según indicación es opción estándar. La neoadyuvancia depende del subtipo y estadio.",
    "wrong": {
      "A": "Puede ser preferible en ciertos subtipos, no universal.",
      "C": "Evitar disección axilar innecesaria en cN0.",
      "D": "No es obligatoria si conservación viable."
    },
    "source": "NCI PDQ, Breast cancer treatment",
    "url": "https://www.cancer.gov/types/breast/hp/breast-treatment-pdq",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "Una paciente de 57 años, con diagnóstico de carcinoma de mama, presenta en cuadrante superoexterno de mama izquierda nódulo de 2 cm de diámetro, consistencia duro pétrea, mama derecha sin particularidades, axilas libres. No se evidencian metástasis a distancia. ¿Cuál es la conducta inicial más adecuada?",
      "options": [
        "Quimioterapia neoadyuvante",
        "Tumorectomía con ganglio centinela",
        "Tumorectomía con linfadenectomía axilar",
        "Mastectomía radical modificada"
      ],
      "answer": "B",
      "why": "El original omite biología tumoral; se precisa que es candidata a cirugía inicial.",
      "wrong": {
        "A": "Puede ser preferible en ciertos subtipos, no universal.",
        "B": "Correcta.",
        "C": "Evitar disección axilar innecesaria en cN0.",
        "D": "No es obligatoria si conservación viable."
      }
    }
  },
  {
    "page": 44,
    "n": 195,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "Consulta a la guardia un varón de 75 años por dolor que comienza en forma brusca en el miembro inferior derecho y le produce impotencia funcional. En el examen físico los pulsos distales están ausentes. (MUNI 2018, 93) ¿Cuál es el diagnóstico más probable?",
    "options": [
      "Trombosis venosa profunda",
      "Tromboflebitis",
      "Embolia arterial",
      "Erisipela"
    ],
    "why": "Inicio brusco de dolor y ausencia de pulsos sugieren isquemia arterial aguda, compatible con embolia. Es una urgencia vascular.",
    "wrong": {
      "A": "TVP suele mantener pulsos arteriales.",
      "B": "Inflamación venosa superficial no explica la isquemia.",
      "D": "No explica pérdida súbita de pulsos."
    },
    "source": "ACC/AHA 2024, Lower extremity PAD",
    "url": "https://www.jacc.org/doi/full/10.1016/j.jacc.2024.02.013",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 44,
    "n": 196,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Paciente con neumonía y derrame pleural. Relación LDH pleural/sérica 0,8 y proteínas pleurales/séricas 0,7, pH 7,30. Según criterios de Light, ¿cómo se clasifica el líquido?",
    "options": [
      "Exudado",
      "Trasudado",
      "Hemotórax confirmado",
      "Quilotórax confirmado"
    ],
    "why": "Cumple criterios de Light: relación de proteínas >0,5 y LDH >0,6. El pH 7,30 exige integrar LDH, glucosa, microbiología y evolución para decidir drenaje; no define por sí solo empiema.",
    "wrong": {
      "B": "Los cocientes son superiores a los umbrales de exudado.",
      "C": "Requiere hematocrito pleural.",
      "D": "Requiere triglicéridos o quilomicrones."
    },
    "source": "ERS 2024, Pleural infection",
    "url": "https://doi.org/10.1183/13993003.02307-2023",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "Paciente de 35 años consulta por fiebre, tos, expectoración mucopurulenta. En su examen físico y Rx Tórax impresiona condensación pulmonar izquierda con derrame homolateral. Se realiza punción pleural que muestra: Liquido amarrillo, PH 7,30, LDH 400 Índice LDH 0,8 Índice de proteínas 0,7. Usted interpreta según el análisis del líquido: A. Respuesta: ¡Derrame Pleural Exudado!",
      "options": [
        "Derrame pleural exudado"
      ],
      "answer": "A",
      "why": "El PDF contiene solamente la respuesta exudado; los otros distractores se crearon para el simulacro.",
      "wrong": {
        "A": "Cumple criterios de Light."
      }
    }
  },
  {
    "page": 44,
    "n": 197,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "¿Por qué zona anatómica protruye típicamente un divertículo de Zenker?",
    "options": [
      "Dehiscencia de Killian entre las fibras tirofaríngeas y cricofaríngeas del constrictor inferior",
      "Por debajo del diafragma en el hiato esofágico",
      "Entre músculos intercostales",
      "A través de la pared gástrica"
    ],
    "why": "Zenker es un pseudodivertículo de pulsión que emerge por la dehiscencia de Killian, posterior, por encima del cricofaríngeo.",
    "wrong": {
      "B": "Corresponde a otra localización anatómica.",
      "C": "No pertenece a la unión faringoesofágica.",
      "D": "No es divertículo gástrico."
    },
    "source": "StatPearls, Zenker diverticulum",
    "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK499996/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "En un paciente portador de un divertículo faringeoesofagio de zenker, ¿qué musculo se encuentra por (nao da para ler a pregunta completa) A. Respuesta: (por encima del musculo cricofaringeo y por debajo del musculo constrictor inferior de la faringe o del esfínter esofágico superior)",
      "options": [
        "Por encima del cricofaríngeo y por debajo de fibras del constrictor inferior"
      ],
      "answer": "A",
      "why": "La pregunta está cortada y conserva una sola explicación anatómica. Se reconstruye con distractores nuevos.",
      "wrong": {
        "A": "Describe la región de Killian."
      }
    }
  },
  {
    "page": 44,
    "n": 198,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Mujer de 68 años con HTA 145/90, TFG 75 mL/min/1,73 m² y albuminuria A3 persistente durante ≥3 meses, sin contraindicaciones. ¿Conducta inicial?",
    "options": [
      "Control cardiovascular y de presión arterial, IECA o ARA II con control de creatinina y potasio",
      "Dieta hipoproteica e hipokalémica estricta para todos sin tratamiento específico de albuminuria",
      "Derivación como única medida sin tratar presión arterial",
      "Estatina como única intervención renal"
    ],
    "why": "KDIGO recomienda bloqueo del sistema renina-angiotensina en ERC con albuminuria A3 sin diabetes, y sugiere en A2. Controlar creatinina y K tras inicio o ajuste y evaluar causa, riesgo y necesidad de derivación.",
    "wrong": {
      "B": "Restricciones dietarias se individualizan; no sustituyen tratamiento.",
      "C": "Derivación puede corresponder, pero no sustituye tratamiento.",
      "D": "Estatina reduce riesgo cardiovascular, no reemplaza IECA/ARA II."
    },
    "source": "KDIGO 2024, CKD guideline",
    "url": "https://doi.org/10.1016/j.kint.2023.10.016",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "Mujer de 68 años con HTA, proteinuria persistente durante tres meses y TFG 75. ¿Conducta según guía nacional histórica?",
      "options": [
        "Control CV, presión e IECA",
        "Medidas para HTA, dieta hipoproteica/hiposódica/hipokalémica y nefrología",
        "Derivar a nefrología y seguimiento secundario",
        "Control CV, HTA, dieta hipoproteica y estatinas"
      ],
      "answer": "A",
      "why": "El original no cuantifica proteinuria y el índice incorporó parte de la pregunta 199. Se explicita albuminuria A3 persistente.",
      "wrong": {
        "A": "Opción preferible si albuminuria relevante y sin contraindicaciones.",
        "B": "Dieta y derivación dependen de evaluación individual.",
        "C": "No sustituye inicio de manejo.",
        "D": "Estatina puede estar indicada pero omite bloqueo renina-angiotensina."
      }
    }
  },
  {
    "page": 44,
    "n": 199,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "Paciente de 80 años con síncope al subir escaleras, soplo sistólico eyectivo 3/6 y ECG con ritmo sinusal e hipertrofia ventricular izquierda. ¿Qué exploración diagnóstica solicitaría primero?",
    "options": [
      "Test en tabla basculante",
      "Holter de 24 horas",
      "Ecocardiograma Doppler",
      "Estudio electrofisiológico",
      "Prueba de esfuerzo"
    ],
    "why": "Síncope de esfuerzo, soplo eyectivo y HVI sugieren estenosis aórtica; el ecocardiograma Doppler evalúa anatomía, gradiente y función ventricular. Requiere valoración urgente.",
    "wrong": {
      "A": "No es primera prueba si sospecha estructural.",
      "B": "Puede ser complementario si sospecha arritmia.",
      "D": "No es primera prueba.",
      "E": "Evitar esfuerzo no supervisado si posible estenosis grave sintomática."
    },
    "source": "NICE NG208, Heart valve disease",
    "url": "https://www.nice.org.uk/guidance/NG208/chapter/recommendations",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 45,
    "n": 200,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "¿Cuál es el mecanismo típico del síndrome de asa ciega intestinal?",
    "options": [
      "Estasis del contenido intestinal con sobrecrecimiento bacteriano y malabsorción",
      "Hipersecreción primaria de insulina",
      "Déficit aislado de lactasa congénito",
      "Infección viral aguda sin alteración anatómica"
    ],
    "why": "La estasis en un segmento excluido o mal drenado favorece sobrecrecimiento bacteriano, deconjugación de sales biliares y deficiencia de B12, entre otras alteraciones.",
    "wrong": {
      "B": "No explica el síndrome intestinal.",
      "C": "No es su mecanismo típico.",
      "D": "No explica el sobrecrecimiento crónico por estasis."
    },
    "source": "MSD Manual, Small intestinal bacterial overgrowth",
    "url": "https://www.msdmanuals.com/professional/gastrointestinal-disorders/malabsorption-syndromes/small-intestinal-bacterial-overgrowth-sibo",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "El síndrome de asa ciega es un trastorno del intestino que se caracteriza por: A. respuesta: ser degenerativo y crónica, ¿que lesiona el borde en cepillo del intestino? EXAMEN 3",
      "options": [
        "Ser degenerativo y crónico; lesión del borde en cepillo (fragmento del PDF)"
      ],
      "answer": "A",
      "why": "El PDF aporta un fragmento de respuesta impreciso y sin distractores; se reconstruye el concepto fisiopatológico.",
      "wrong": {
        "A": "La estasis y el sobrecrecimiento bacteriano son mecanismos centrales."
      }
    }
  },
  {
    "page": 46,
    "n": 201,
    "originalAnswer": "A",
    "answer": "B",
    "status": "validado",
    "stem": "¿Qué sustancia inhibe la secreción de insulina?",
    "options": [
      "Glucagón",
      "Somatostatina",
      "Polipéptido pancreático",
      "Cortisol"
    ],
    "why": "La somatostatina de células delta inhibe la secreción de insulina y glucagón. El PDF marca glucagón, pero ese gabarito es erróneo.",
    "wrong": {
      "A": "Glucagón puede estimular secreción de insulina dependiente de glucosa.",
      "C": "Regula funciones digestivas, no es el inhibidor clásico.",
      "D": "Hormona contrarreguladora que aumenta resistencia a insulina; no es el inhibidor paracrino clásico."
    },
    "source": "Nature Reviews Endocrinology, Somatostatin and pancreatic islet function",
    "url": "https://www.nature.com/articles/s41574-018-0020-6",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 46,
    "n": 202,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "Paciente con hernia inguinal recidivada tras reparación anterior abierta con malla. Si existe experiencia disponible, ¿abordaje recomendado?",
    "options": [
      "Repetir vía anterior operada sistemáticamente",
      "Incisión de descarga en vaina de rectos",
      "Reparación posterior laparoendoscópica, por ejemplo TAPP",
      "Sutura simple sin malla sistemática"
    ],
    "why": "Se recomienda cambiar al plano no intervenido: vía posterior tras reparación anterior, y anterior tras reparación posterior.",
    "wrong": {
      "A": "Reutiliza plano cicatricial.",
      "B": "No constituye reparación apropiada.",
      "D": "No es estrategia general preferida."
    },
    "source": "HerniaSurge, International guidelines for groin hernia management",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5809582/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "cuál es el tratamiento de elección en una paciente que presenta una hernia inguinal recidivada? (muni 2018, 97)",
      "options": [
        "Colocación de malla anterior x vía laparoscópica anterior.",
        "Incisión de descarga en la vaina de los rectos.",
        "Abordaje laparoscópico transabdominal.",
        "Reparación con sutura en surget."
      ],
      "answer": "C",
      "why": "El original no especifica la técnica previa; se añade reparación anterior para que TAPP sea una respuesta inequívoca.",
      "wrong": {
        "A": "Reutiliza plano cicatricial.",
        "B": "No constituye reparación apropiada.",
        "C": "Correcta.",
        "D": "No es estrategia general preferida."
      }
    }
  },
  {
    "page": 46,
    "n": 203,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Niño de 2 años con sibilancias recurrentes y corticoide inhalado indicado. ¿Dispositivo preferido para administrar un inhalador presurizado de dosis medida?",
    "options": [
      "Inhalador de polvo seco con aerocámara",
      "Inhalador de dosis medida con aerocámara y mascarilla adecuada",
      "Inhalador de dosis medida con boquilla sin verificar coordinación/sellado",
      "Inhalador de polvo seco"
    ],
    "why": "A esta edad suele preferirse pMDI con cámara espaciadora y mascarilla bien ajustada, enseñando técnica y revisando adherencia.",
    "wrong": {
      "A": "Polvo seco no se combina con cámara y exige flujo inspiratorio suficiente.",
      "C": "Boquilla requiere capacidad de sellado y cooperación.",
      "D": "Difícil generar flujo inspiratorio reproducible a los 2 años."
    },
    "source": "Australian Asthma Handbook, Selecting inhalers for children 1–5 years",
    "url": "https://www.asthmahandbook.org.au/management/children-1-5-years/principles-of-management/selecting-inhalers-for-children-1-5-years/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "cuál de las siguientes modalidades de tratamiento preventivo con aerosoles con budesonide es la más adecuada para un niño de dos años con broncopatía obstructiva recidivante (bor) que estuvo internado en una oportunidad? (muni 2017, 4)",
      "options": [
        "Inhalador     de     polvo seco más aerocámara.",
        "Inhalador de dosis medida (idm) más aerocámara.",
        "Inhalador de dosis medida (idm) más espaciador bucal.",
        "Inhalador de polvo seco."
      ],
      "answer": "B",
      "why": "Se especifica mascarilla acorde al desarrollo; la indicación del fármaco depende del diagnóstico y control.",
      "wrong": {
        "A": "Polvo seco no se combina con cámara y exige flujo inspiratorio suficiente.",
        "B": "Correcta.",
        "C": "Boquilla requiere capacidad de sellado y cooperación.",
        "D": "Difícil generar flujo inspiratorio reproducible a los 2 años."
      }
    }
  },
  {
    "page": 46,
    "n": 204,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Paciente con tumor obstructivo sigmoideo y válvula ileocecal competente. ¿Qué segmento proximal tiene mayor riesgo de perforación por distensión?",
    "options": [
      "Ciego",
      "Recto distal a la obstrucción",
      "Esófago",
      "Duodeno"
    ],
    "why": "La válvula competente crea una obstrucción colónica en asa cerrada. El ciego, de mayor radio, soporta alta tensión parietal y puede perforarse.",
    "wrong": {
      "B": "No corresponde al segmento proximal distendido.",
      "C": "Fuera del colon.",
      "D": "No es el segmento de mayor tensión en este cuadro."
    },
    "source": "Large bowel obstruction: etiologies, diagnosis and management",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11466520/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "paciente de 80 años que presente tumor obstructivo de colon sigmoideo, por la radiología podemos objetivar que tiene la válvula ileocecal continente, ¿cuál sería el sitio más probable de perforación? a. respuesta: ¿el ciego?",
      "options": [
        "¿El ciego?"
      ],
      "answer": "A",
      "why": "El PDF solo conserva una respuesta interrogativa: ciego. Los distractores se añadieron.",
      "wrong": {
        "A": "Es el segmento de mayor riesgo por distensión en este escenario."
      }
    }
  },
  {
    "page": 46,
    "n": 205,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "un varón de 42 años consulta a la guardia porque hace dos días percibió que sentía molestias en la cara. cuando se vio en el espejo notó que la hemicara izquierda tenía un aspecto diferente de lo normal. refiere que se le escapa líquido por la comisura bucal cuando toma agua y que tiene un sabor raro en la boca. no presenta síntomas respiratorios ni otros signos neurológicos. según su presunción diagnóstica, ¿cuál es el par craneal que está afectado?",
    "options": [
      "IV par",
      "V par",
      "VI par",
      "VII par"
    ],
    "why": "El nervio facial VII controla musculatura de la expresión facial y gusto de los dos tercios anteriores de lengua. Evaluar patrón central/periférico y causas secundarias.",
    "wrong": {
      "A": "Troclear: músculo oblicuo superior.",
      "B": "Trigémino: sensibilidad facial y masticación.",
      "C": "Abducens: abducción ocular."
    },
    "source": "MedlinePlus, Bell palsy",
    "url": "https://medlineplus.gov/ency/article/000773.htm",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 46,
    "n": 206,
    "originalAnswer": "D",
    "answer": "C",
    "status": "validado",
    "stem": "Mujer posmenopáusica con osteoporosis y alto riesgo de fractura de cadera, sin contraindicaciones. ¿Qué opción farmacológica inicial cuenta con evidencia de reducción de fractura de cadera?",
    "options": [
      "Estrógenos como primera línea universal",
      "Calcio y vitamina D como monoterapia",
      "Bisfosfonato con eficacia demostrada en cadera, como alendronato, risedronato o zoledronato",
      "Actividad física como único tratamiento farmacológico",
      "Calcitonina"
    ],
    "why": "En osteoporosis de alto riesgo, bisfosfonatos apropiados reducen fracturas de cadera; actividad física, prevención de caídas y calcio/vitamina D según necesidad son medidas complementarias.",
    "wrong": {
      "A": "Terapia hormonal solo en pacientes seleccionadas.",
      "B": "Complemento si ingesta/déficit, no monoterapia suficiente en alto riesgo.",
      "D": "Es medida no farmacológica, muy útil pero no sustituye terapia indicada.",
      "E": "No tiene evidencia comparable para prevenir fractura de cadera."
    },
    "source": "Endocrine Society, Osteoporosis in postmenopausal women",
    "url": "https://www.endocrine.org/clinical-practice-guidelines/osteoporosis-in-postmenopausal-women",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "de los métodos terapéuticos citados a continuación, ¿cuál considera que resulta más eficaz prevenir la fractura de cadera? (mir 2011)",
      "options": [
        "Estrógenos",
        "Calcio y vitamina d",
        "Bifosfonatos",
        "Actividad física",
        "Calcitonina"
      ],
      "answer": "D",
      "why": "El PDF marca actividad física y no define población. Se delimita prevención farmacológica en osteoporosis de alto riesgo.",
      "wrong": {
        "A": "Terapia hormonal solo en pacientes seleccionadas.",
        "B": "Complemento si ingesta/déficit, no monoterapia suficiente en alto riesgo.",
        "C": "Correcta.",
        "D": "Es medida no farmacológica, muy útil pero no sustituye terapia indicada.",
        "E": "No tiene evidencia comparable para prevenir fractura de cadera."
      }
    }
  },
  {
    "page": 47,
    "n": 207,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "TSH elevada y T4 libre disminuida. ¿Diagnóstico?",
    "options": [
      "Hipertiroidismo terciario",
      "Hipotiroidismo primario",
      "Hipertiroidismo",
      "Hipotiroidismo secundario"
    ],
    "why": "TSH elevada por pérdida de retroalimentación y T4 libre baja caracterizan hipotiroidismo primario manifiesto.",
    "wrong": {
      "A": "No corresponde a perfil hormonal.",
      "C": "Habitualmente TSH suprimida y T4 elevada.",
      "D": "TSH baja o inapropiadamente normal respecto a T4 baja."
    },
    "source": "American Thyroid Association, Thyroid function tests",
    "url": "https://www.thyroid.org/thyroid-function-tests/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 47,
    "n": 208,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "Según ADA 2026, ¿desde qué edad se recomienda iniciar pesquisa de diabetes en adultos asintomáticos que no tienen indicación de pesquisa más temprana por factores de riesgo?",
    "options": [
      "Solo a partir de 60 años",
      "Solo a partir de 50 años",
      "A partir de 35 años",
      "Solo en fumadores"
    ],
    "why": "ADA 2026 recomienda comenzar a los 35 años en todos los demás adultos; antes si sobrepeso/obesidad y factores de riesgo. Las guías nacionales pueden usar criterios propios.",
    "wrong": {
      "A": "Demasiado tarde.",
      "B": "Demasiado tarde.",
      "D": "Tabaquismo aislado no define todo el programa."
    },
    "source": "ADA Standards of Care 2026, Diagnosis and classification",
    "url": "https://doi.org/10.2337/dc26-s002",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "según la guía del ministerio de salud para la prevención, diagnóstico y tratamiento de la diabetes mellitus tipo 2 (dmt2), ¿a cuál de los siguientes grupos de pacientes solicitaría glucemia: en ayunas para detectar la enfermedad en el primer nivel de atención? (único 2017, 26)",
      "options": [
        "Mujeres que tienen ovario poliquístico.",
        "Mujeres con antecedentes de hipertensión inducida por el embarazo.",
        "Individuos asintomáticos después de los 45 años.",
        "Todos los individuos tabaquistas."
      ],
      "answer": "C",
      "why": "El PDF se basa en una guía argentina histórica y marca >45 años. La versión actual especifica ADA 2026; no atribuye ese umbral a la guía argentina.",
      "wrong": {
        "A": "Demasiado tarde.",
        "B": "Demasiado tarde.",
        "C": "Correcta.",
        "D": "Tabaquismo aislado no define todo el programa."
      }
    }
  },
  {
    "page": 47,
    "n": 209,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Mujer de 57 años asintomática sin controles preventivos durante más de una década. ¿Qué conjunto corresponde a evaluación preventiva integral según edad, riesgo y programa local?",
    "options": [
      "Colposcopía y ergometría sistemáticas",
      "Pesquisa cervical según programa, mamografía, riesgo cardiometabólico, oferta de VIH y pesquisa colorrectal según programa",
      "Pesquisa cervical y mamografía con TSH obligatoria, omitiendo pesquisa colorrectal",
      "Radiografía de tórax y colposcopía rutinarias"
    ],
    "why": "A los 57 años corresponde evaluar tamizaje cervical, mamario y colorrectal según edad e historia; valorar riesgo cardiometabólico, ofrecer test VIH con consentimiento. FIT/TSOMFi y colonoscopía dependen de estrategia y riesgo.",
    "wrong": {
      "A": "No son estudios rutinarios en toda asintomática.",
      "C": "TSH universal no reemplaza tamizaje colorrectal.",
      "D": "No son pruebas preventivas rutinarias en bajo riesgo."
    },
    "source": "FASGO 2024, Control ginecológico de mujer sana",
    "url": "https://www.fasgo.org.ar/index.php/escuela-fasgo/quienes-somos/148-revista-fasgo/n-23-2024/3004-consenso-fasgo-2024-control-ginecologico-en-la-mujer-sana",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "consulta una mujer de 57 años para control de salud. La última vez que se controló fue en un examen prelaboral hace más de 10 años. Vive sola, es soltera, tuvo un par de relaciones ocasionales, pero salvo una vez que se rompió el preservativo, siempre se cuidó. trabaja en un estudio jurídico y realiza actividad física. nunca fumó. sus padres están vivos y, salvo hipertensión arterial del padre, no tienen otros problemas de salud, ¿qué prácticas preventivas deben indicarse? caba 2018- 23",
      "options": [
        "Papanicolau, colposcopía, perfil lipídico, serología hiv, videocolonoscopía y prueba ergométrica graduada.",
        "Papanicolau, mamografía, glucemia, perfil lipídico, serología hiv, videocolonoscopía.",
        "Papanicolau, mamografía, glucemia, perfil lipídico, serología hiv, tsh y palpación tiroidea.",
        "Papanicolau, colposcopia, perfil lipídico, videocolonoscopía y rx tórax."
      ],
      "answer": "B",
      "why": "Se actualiza la estrategia de pesquisa cervical y colorrectal, sin presentar colonoscopía o citología como única opción universal.",
      "wrong": {
        "A": "No son estudios rutinarios en toda asintomática.",
        "B": "Correcta.",
        "C": "TSH universal no reemplaza tamizaje colorrectal.",
        "D": "No son pruebas preventivas rutinarias en bajo riesgo."
      }
    }
  },
  {
    "page": 47,
    "n": 210,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "un varón de 32 años consulta a la guardia por fiebre y dolor abdominal en hemiabdomen inferior asociado a náuseas y vómitos, de 24 hs de evolución. como antecedente refiere cirugía por apendicitis hace 7 días. en el laboratorio presenta leucocitosis.en la tc abomino pelviana se visualiza en la pelvis una masa de pared irregular, con imagen borrosa adyacente, al inyectar el contraste endovenoso se evidencia realce en su pared.¿cuál es el diagnóstico más probable? caba 2018- 100",
    "options": [
      "Absceso",
      "Oblito",
      "Divertículos",
      "Enfermedad de Crohn"
    ],
    "why": "Fiebre, leucocitosis y colección con pared que realza tras cirugía sugieren absceso posoperatorio; evaluar control de foco y antibióticos.",
    "wrong": {
      "B": "Objeto retenido puede infectarse, pero faltan signos específicos.",
      "C": "No explica por sí solo la colección posoperatoria.",
      "D": "Menos probable por temporalidad y TC."
    },
    "source": "IDSA 2024, Diagnostic imaging for intra-abdominal abscess",
    "url": "https://doi.org/10.1093/cid/ciae351",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 48,
    "n": 211,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "cuál es la conducta adecuada con un adolescente de 16 años que consulta porque ha tenido relaciones sin uso del preservativo y quiere realizarse serología de vih (virus de la inmunodeficiencia humana)? único 2017- 57",
    "options": [
      "Test VIH con consentimiento obligatorio de padres",
      "No realizar test, solo consejería",
      "Consentimiento de padres y adolescente obligatorio",
      "Test VIH con consentimiento informado del adolescente"
    ],
    "why": "En Argentina el adolescente de 16 años puede consentir prácticas relativas a su salud; ofrecer test voluntario, confidencial, consejería y evaluación de PEP si exposición reciente.",
    "wrong": {
      "A": "No es requisito a los 16 años.",
      "B": "Niega acceso a diagnóstico y prevención.",
      "C": "No es requisito sumar consentimiento parental."
    },
    "source": "Argentina, Ley 27.675, VIH, hepatitis virales, ITS y tuberculosis",
    "url": "https://www.argentina.gob.ar/normativa/nacional/ley-27675-368130/texto",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 48,
    "n": 212,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "usted se encuentra realizando el control de salud de una niña de 15 meses. como antecedente de importancia le diagnosticaron leucemia linfoblástica aguda hace 15 días y se encuentra realizando inducción con corticoides. las últimas vacunas que se aplicó fueron las del año. ¿qué vacuna está contraindicada en este paciente? caba 2017- 57",
    "options": [
      "Triple bacteriana",
      "Varicela",
      "Salk (IPV)",
      "Hepatitis B"
    ],
    "why": "Varicela es vacuna viva atenuada y está contraindicada durante inmunosupresión intensa por inducción de leucemia. Las inactivadas no tienen ese riesgo, aunque respuesta y momento deben individualizarse con oncología.",
    "wrong": {
      "A": "Toxoides y componentes no vivos.",
      "C": "Polio inactivada.",
      "D": "Vacuna recombinante no viva."
    },
    "source": "CDC Pink Book, Varicella",
    "url": "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-22-varicella.html",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 48,
    "n": 213,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Niño de 5 años deshidratado que tras bicarbonato presenta sed intensa e irritabilidad, Na 150, K 2,3, glucemia 65 y calcio total 7,5. ¿Qué alteración explica más específicamente la sed intensa?",
    "options": [
      "Hipernatremia",
      "Hipoglucemia",
      "Hipopotasemia",
      "Hipocalcemia"
    ],
    "why": "Hipernatremia causa hiperosmolalidad, sed e irritabilidad; corregir bajo control según duración y estado de volumen. K 2,3 es también una alteración grave que requiere atención urgente; valorar glucemia y calcio ionizado.",
    "wrong": {
      "B": "Puede producir síntomas neuroadrenérgicos, no explica típicamente sed osmótica.",
      "C": "Puede causar debilidad y arritmias, requiere corrección urgente.",
      "D": "Puede causar tetania o síntomas neuromusculares."
    },
    "source": "Royal Children's Hospital, Hypernatraemia guideline",
    "url": "https://www.rch.org.au/clinicalguide/guideline_index/hypernatraemia/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "ingresa a la guardia un varón de 5 años con diagnóstico de deshidratación moderada, con las mucosas secas y oligúrico. se encuentra afebril, despierto, lúcido, ubicado en tiempo y espacio. usted realiza un estado ácido base que informa acidosis metabólica por lo que realiza corrección con bicarbonato. al rato lo nota irritable, muy sediento, febril. realiza un nuevo laboratorio que informa acidosis metabólica, na: 150 meq/l, k: 2,3 meq/l, glucemia: 65 mg/dl, calcemia 7,5 mg/dl. ¿a qué trastorno del medio interno atribuye los síntomas del paciente? caba 2017- 52",
      "options": [
        "Hipernatremia.",
        "Hipoglucemia.",
        "Hipopotasemia.",
        "Hipocalcemia."
      ],
      "answer": "A",
      "why": "Se delimita sed intensa porque el caso presenta múltiples trastornos simultáneos.",
      "wrong": {
        "A": "Correcta.",
        "B": "Puede producir síntomas neuroadrenérgicos, no explica típicamente sed osmótica.",
        "C": "Puede causar debilidad y arritmias, requiere corrección urgente.",
        "D": "Puede causar tetania o síntomas neuromusculares."
      }
    }
  },
  {
    "page": 48,
    "n": 214,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "Mujer no embarazada de 25 años con cervicitis mucopurulenta, pareja con secreción uretral, alto riesgo de gonorrea/clamidia, sin signos de EPI y clamidia aún no excluida. ¿Conducta empírica según CDC?",
    "options": [
      "Metronidazol solo a ambos",
      "Esperar siempre resultados sin tratamiento pese a riesgo",
      "Internación y ecografía urgente obligatorias",
      "Tomar NAAT, tratar gonorrea con ceftriaxona y cubrir clamidia con doxiciclina; manejo de parejas y seguimiento"
    ],
    "why": "Si riesgo alto y seguimiento incierto, tratar presumiblemente gonorrea y clamidia; ceftriaxona IM según peso (500 mg si <150 kg; 1 g si ≥150 kg) y doxiciclina 100 mg cada 12 h por 7 días si clamidia no excluida y no embarazada. Evaluar EPI y otras ITS, tratar parejas según protocolo.",
    "wrong": {
      "A": "No cubre adecuadamente gonococo y clamidia.",
      "B": "Puede ser válido en bajo riesgo con seguimiento asegurado, no en este escenario.",
      "C": "Sin signos de EPI complicada, no requiere internación de rutina."
    },
    "source": "CDC STI Guidelines, Urethritis and cervicitis",
    "url": "https://www.cdc.gov/std/treatment-guidelines/urethritis-and-cervicitis.htm",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "cuál es la conducta más adecuada con una mujer de 25 años que consulta por aumento del flujo vaginal en las últimas semanas y su pareja presenta secreción ureteral, pero no quiere consultar? utiliza anticonceptivos orales combinados. en el examen físico el abdomen es blando no doloroso en el examen ginecológico no tiene dolor y presenta abundante flujo purulento saliendo por el orificio cervical externo. único 2017- 23",
      "options": [
        "Indicar tratamiento con metronidazol ambos.",
        "Cultivo de secreción cervical y citar en 48 horas con la pareja para iniciar tratamiento según resultados.",
        "Solicita ecografía urgente para definir internación, tratamiento empírico con ceftriaxona y doxiciclina a ambos.",
        "Cultivo de secreción cervical, tratamiento con ceftriaxoma azitromicina a ambos."
      ],
      "answer": "D",
      "why": "El esquema histórico ceftriaxona+azitromicina no es el régimen preferido CDC actual cuando clamidia no excluida; se explicita no embarazo y riesgo.",
      "wrong": {
        "A": "No cubre adecuadamente gonococo y clamidia.",
        "B": "Puede ser válido en bajo riesgo con seguimiento asegurado, no en este escenario.",
        "C": "Sin signos de EPI complicada, no requiere internación de rutina.",
        "D": "Correcta."
      }
    }
  },
  {
    "page": 49,
    "n": 215,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "Paciente con disuria, polaquiuria y análisis de orina con microhematuria y leucocituria. ¿Diagnóstico más probable?",
    "options": [
      "Glomerulonefritis membranosa",
      "Tumor renal",
      "Infección urinaria",
      "Malformación vascular"
    ],
    "why": "Síntomas urinarios bajos más piuria orientan a infección urinaria. La leucocituria aislada no confirma infección; urocultivo según características y riesgo.",
    "wrong": {
      "A": "Predomina proteinuria, no cuadro típico de cistitis.",
      "B": "Puede producir hematuria, pero no explica mejor cuadro irritativo con piuria.",
      "D": "No es causa típica de piuria sintomática."
    },
    "source": "Merck Manual, Introduction to urinary tract infections",
    "url": "https://www.merckmanuals.com/professional/infectious-diseases/urinary-tract-infections/introduction-to-urinary-tract-infections",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "cuál es el diagnóstico más probable de un paciente que presenta microhematuria con leucocituria y un análisis de orina? único 2017- 14",
      "options": [
        "Glomerulonefritis membranosa.",
        "Tumor renal.",
        "Infección urinaria.",
        "Malformación vascular."
      ],
      "answer": "C",
      "why": "El original solo menciona hallazgos de laboratorio. Se agregan síntomas urinarios para no equiparar piuria con infección.",
      "wrong": {
        "A": "Predomina proteinuria, no cuadro típico de cistitis.",
        "B": "Puede producir hematuria, pero no explica mejor cuadro irritativo con piuria.",
        "C": "Correcta.",
        "D": "No es causa típica de piuria sintomática."
      }
    }
  },
  {
    "page": 49,
    "n": 216,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Mujer de 55 años con aplastamientos vertebrales torácicos espontáneos, sin evidencia de neoplasia o infección. ¿Cuál es la causa frecuente de fractura vertebral por fragilidad?",
    "options": [
      "Tuberculosis vertebral",
      "Osteoporosis",
      "Enfermedad de Paget",
      "Osteoblastoma"
    ],
    "why": "La osteoporosis es una causa principal de fractura vertebral por fragilidad. Ante dolor intenso o múltiples fracturas deben evaluarse causas secundarias y signos de malignidad/infección.",
    "wrong": {
      "A": "Puede destruir cuerpos vertebrales, no es la causa más frecuente general.",
      "C": "Puede alterar hueso, pero no es la causa típica.",
      "D": "Tumor óseo benigno infrecuente."
    },
    "source": "Vertebral compression fractures, clinical review 2023",
    "url": "https://pubmed.ncbi.nlm.nih.gov/37236738/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "una enferma de 55 años presenta dolor intenso en columna torácica sin trauma o esfuerzo violento previo. al practicar radiografías se observan aplastamientos a nivel t5 y t9. ¿cuál será la causa más frecuente de esta lesión?:",
      "options": [
        "Tuberculosis vertebral",
        "Metástasis",
        "Enfermedad de paget",
        "Osteoblastoma"
      ],
      "answer": "B",
      "why": "El PDF marca metástasis porque no ofrece osteoporosis. No puede concluirse metástasis con los datos aislados; se añade osteoporosis a las opciones.",
      "wrong": {
        "A": "Puede destruir cuerpos vertebrales, no es la causa más frecuente general.",
        "B": "Correcta.",
        "C": "Puede alterar hueso, pero no es la causa típica.",
        "D": "Tumor óseo benigno infrecuente."
      }
    }
  },
  {
    "page": 49,
    "n": 217,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "¿Qué medida antropométrica directa, sin calcular cocientes, estima la adiposidad abdominal y añade información al IMC para riesgo cardiometabólico?",
    "options": [
      "IMC",
      "Índice cintura/cadera",
      "Perímetro de muñeca",
      "Circunferencia de cintura"
    ],
    "why": "La cintura estima adiposidad central y aporta información de riesgo adicional al IMC; los umbrales varían por sexo y población.",
    "wrong": {
      "A": "Mide tamaño relativo al peso y talla, no distribución abdominal directamente.",
      "B": "También es marcador de riesgo, pero requiere cociente.",
      "C": "No es el marcador directo solicitado."
    },
    "source": "IAS/ICCR, Waist circumference as a vital sign in clinical practice",
    "url": "https://www.nature.com/articles/s41574-019-0310-7",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "cuál de las siguientes mediciones antropométrica es un marcador de riesgo de morbimortalidad cardiovascular? único 2017 - 40",
      "options": [
        "Índice de masa corporal.",
        "Indica cintura/cadera.",
        "Perímetro de la muñeca.",
        "Circunferencia de la cintura."
      ],
      "answer": "D",
      "why": "El original permite más de un marcador válido; se precisa medición directa de cintura.",
      "wrong": {
        "A": "Mide tamaño relativo al peso y talla, no distribución abdominal directamente.",
        "B": "También es marcador de riesgo, pero requiere cociente.",
        "C": "No es el marcador directo solicitado.",
        "D": "Correcta."
      }
    }
  },
  {
    "page": 49,
    "n": 218,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "¿Cuál es el denominador de la razón de mortalidad materna convencional?",
    "options": [
      "Nacidos vivos y muertos",
      "Población femenina total",
      "Número de mujeres embarazadas",
      "Nacidos vivos"
    ],
    "why": "OMS expresa muertes maternas por 100.000 nacidos vivos del mismo período. Se denomina razón, no tasa de mortalidad materna estricta.",
    "wrong": {
      "A": "Incluye nacidos muertos indebidamente.",
      "B": "Se usaría en otras tasas poblacionales.",
      "C": "No es denominador de esta razón."
    },
    "source": "WHO, Maternal mortality ratio indicator definition",
    "url": "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/26",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 49,
    "n": 219,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Adulto de 36 años afebril con catarro leve de vías aéreas superiores y vacuna doble bacteriana indicada. ¿Conducta?",
    "options": [
      "Puede vacunarse ahora",
      "Esperar curación obligatoriamente",
      "Esperar dos semanas tras curación",
      "Esperar un mes tras curación"
    ],
    "why": "Enfermedad aguda leve no contraindica vacunación. Enfermedad moderada o grave puede justificar postergar.",
    "wrong": {
      "B": "No es necesario por catarro leve.",
      "C": "Sin fundamento para este cuadro.",
      "D": "Sin fundamento para este cuadro."
    },
    "source": "CDC Pink Book, General best practice guidance for immunization",
    "url": "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-2-general-best-practice-guidance.html",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 49,
    "n": 220,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "Embarazada de 30 semanas susceptible a varicela, contacto domiciliario significativo con hijo enfermo. Según UKHSA, ¿qué profilaxis posexposición se prefiere si es elegible?",
    "options": [
      "Inmunoglobulina como primera elección universal en protocolo UKHSA",
      "Esperar siempre aparición de exantema",
      "Aciclovir o valaciclovir oral según pauta de profilaxis desde el día 7 tras exposición",
      "Vacuna viva de varicela durante el embarazo"
    ],
    "why": "UKHSA favorece antivirales orales posexposición en gestantes susceptibles, habitualmente desde día 7. Confirmar fecha y protocolo local. CDC emplea inmunoglobulina específica en gestantes susceptibles de alto riesgo; las guías difieren.",
    "wrong": {
      "A": "Puede ser alternativa según otros protocolos o circunstancias, no la opción preferida UKHSA.",
      "B": "No aprovecha profilaxis indicada.",
      "D": "Vacuna viva contraindicada en embarazo."
    },
    "source": "UKHSA, Post-exposure prophylaxis for varicella and shingles",
    "url": "https://www.gov.uk/government/publications/post-exposure-prophylaxis-for-chickenpox-and-shingles/guidelines-on-post-exposure-prophylaxis-pep-for-varicella-or-shingles-january-2023",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "una paciente de 30 años, g3p2 que cursa embarazo de 30 semanas, consulta a guardia refiriendo que uno de sus hijos presenta varicela hace 48 horas. adjunta serología para varicela negativa realizada el día anterior. según la guía para prevención y tratamiento de las infecciones congénitas y perinatales, ¿cuál es la conducta más adecuada? (caba 2014 – 73)",
      "options": [
        "Indicar gammaglobulina específica o de pool dentro de las 96 horas del contacto y control clínico por 3 semanas",
        "Indicar aciclovir en caso de aparición de exantema",
        "Indicar profilaxis con aciclovir vía oral y control clínico por 3 semanas",
        "Indicar vacuna contra varicela y control clínico por 3 semanas"
      ],
      "answer": "C",
      "why": "El original cita una guía nacional histórica. Se identifica explícitamente UKHSA porque existen diferencias entre protocolos nacionales.",
      "wrong": {
        "A": "Puede ser alternativa según otros protocolos o circunstancias, no la opción preferida UKHSA.",
        "B": "No aprovecha profilaxis indicada.",
        "C": "Correcta según UKHSA.",
        "D": "Vacuna viva contraindicada en embarazo."
      }
    }
  },
  {
    "page": 50,
    "n": 221,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "María de 10 años es traída a control de salud. su mamá está preocupada porque “es muy bajita”. usted constata baja talla para la edad, cuello corto, aumento de la distancia intermamilar, nevos hiperpigmentados. no inició aún su desarrollo puberal. ¿cuál es el diagnóstico más probable?",
    "options": [
      "Déficit de hormona de crecimiento",
      "Enfermedad celíaca",
      "Síndrome de Noonan",
      "Síndrome de Turner"
    ],
    "why": "Talla baja, cuello corto, tórax ancho con pezones separados y nevos en niña sugieren Turner. Confirmar cariotipo y valorar comorbilidades.",
    "wrong": {
      "A": "Puede dar talla baja, no patrón dismórfico característico.",
      "B": "Puede afectar crecimiento, no explica fenotipo completo.",
      "C": "Fenotipo parcialmente superpuesto, pero Turner es más probable en este contexto."
    },
    "source": "2024 Clinical practice guidelines for girls and women with Turner syndrome",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11759048/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 50,
    "n": 222,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "cuál de las siguientes afirmaciones respecto a la valoración del dolor abdominal en un anciano es cierta:",
    "options": [
      "Apendicitis y colecistitis son siempre menos frecuentes que en jóvenes",
      "El pronóstico del abdomen agudo es igual a jóvenes",
      "Hay menos dolor pero más fiebre y leucocitosis",
      "La presentación atípica y retraso diagnóstico contribuyen a mayor mortalidad"
    ],
    "why": "Adultos mayores pueden tener manifestaciones menos llamativas, comorbilidades y mayor riesgo de complicación; no descartar abdomen agudo por ausencia de fiebre o dolor intenso.",
    "wrong": {
      "A": "No puede generalizarse; patología biliar es frecuente.",
      "B": "Mayor morbimortalidad en promedio.",
      "C": "También pueden faltar fiebre y leucocitosis."
    },
    "source": "Abdominal pain in older adults, clinical review",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10078825/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 50,
    "n": 223,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Entre estas entidades, ¿cuál es una causa genética cromosómica frecuente de discapacidad intelectual en la infancia?",
    "options": [
      "Mielomeningocele",
      "Síndrome de Down",
      "Parálisis cerebral",
      "Hipoacusia neurosensorial"
    ],
    "why": "La trisomía 21 es una de las causas cromosómicas más frecuentes de discapacidad intelectual, con variabilidad individual. No toda discapacidad intelectual es genética.",
    "wrong": {
      "A": "Malformación del tubo neural, no una trisomía.",
      "C": "Trastorno motor de etiologías diversas.",
      "D": "Déficit sensorial no equivale a discapacidad intelectual."
    },
    "source": "NIH INCLUDE, About Down syndrome",
    "url": "https://www.nih.gov/include-project/about-down-syndrome",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "cuál de los siguientes cuadros clínicos es la causa más común de discapacidad intelectual en la infancia? único 2017- 88",
      "options": [
        "Mielomeningocele.",
        "Síndrome de down.",
        "Parálisis cerebral.",
        "Hipocacusia neurosensorial."
      ],
      "answer": "B",
      "why": "La frecuencia global depende de la población y etiologías; se delimita causa cromosómica.",
      "wrong": {
        "A": "Malformación del tubo neural, no una trisomía.",
        "B": "Correcta.",
        "C": "Trastorno motor de etiologías diversas.",
        "D": "Déficit sensorial no equivale a discapacidad intelectual."
      }
    }
  },
  {
    "page": 50,
    "n": 224,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "cuál de las siguientes es una medida de prevención primaria del cáncer de cuello uterino?",
    "options": [
      "Papanicolaou",
      "Vacunación contra VPH",
      "Colposcopía",
      "Tacto vaginal"
    ],
    "why": "La vacunación previene infección persistente por genotipos oncogénicos antes de enfermedad; el tamizaje sigue indicado según programa.",
    "wrong": {
      "A": "Prevención secundaria mediante detección.",
      "C": "Evaluación diagnóstica de lesiones.",
      "D": "No es medida específica de prevención primaria."
    },
    "source": "WHO, Cervical cancer",
    "url": "https://www.who.int/news-room/fact-sheets/detail/cervical-cancer",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 51,
    "n": 225,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "En la clasificación actual USPSTF, ¿qué significa una recomendación de grado A?",
    "options": [
      "Alta certeza de que el beneficio neto es sustancial",
      "Solo opinión de expertos",
      "Evidencia insuficiente para determinar balance de beneficios y daños",
      "Recomendación contra el servicio porque no tiene beneficio neto"
    ],
    "why": "El grado A indica recomendación a favor con alta certeza de beneficio neto sustancial. La jerarquía del diseño de estudios y la fuerza de una recomendación son conceptos distintos.",
    "wrong": {
      "B": "No es el criterio de grado A.",
      "C": "Corresponde a declaración I.",
      "D": "Corresponde a grado D."
    },
    "source": "USPSTF, Grade definitions",
    "url": "https://www.uspreventiveservicestaskforce.org/uspstf/about-uspstf/methods-and-processes/grade-definitions",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "cómo interpreta que la recomendación simvastatina en pacientes con enfermedad coronaria y hiper colesterolemia se considera de tipo a con evidencia agrado 1? unico 2017,32",
      "options": [
        "Al menos un ensayo clínico aleatorizado controlado bien diseñado",
        "Experiencia clínica y opinión de expertos",
        "Estudios de casos y controles",
        "Estudios de cohortes"
      ],
      "answer": "A",
      "why": "El original emplea una clasificación histórica A/1 no especificada y equipara un ECA con grado A. Se explicita un sistema vigente.",
      "wrong": {
        "A": "Puede corresponder a un nivel de evidencia I en clasificaciones históricas, no equivale por sí solo a grado A actual.",
        "B": "Evidencia de menor jerarquía en ese esquema.",
        "C": "Diseño observacional.",
        "D": "Diseño observacional."
      }
    }
  },
  {
    "page": 51,
    "n": 226,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "consulta a la guardia un grupo familiar, los tres integrantes presentan taquicardia y estado nauseo. la madre presenta además cefalea y vómitos alimenticios y el niño convulsiones. su impresión diagnostica es intoxicación por",
    "options": [
      "Estafilococo",
      "Monóxido de carbono",
      "Botulismo",
      "Anticolinérgicos"
    ],
    "why": "Síntomas neurológicos y digestivos simultáneos en convivientes sugieren CO. Retirar exposición de forma segura, oxígeno al 100%, carboxihemoglobina por cooximetría y valorar gravedad; pulsioximetría convencional no excluye intoxicación.",
    "wrong": {
      "A": "Toxina alimentaria puede causar vómitos, pero convulsiones y cefalea familiar orientan CO.",
      "C": "Predomina parálisis flácida descendente.",
      "D": "Esperar otros signos antimuscarínicos y exposición específica."
    },
    "source": "CDC, Clinical guidance for carbon monoxide poisoning",
    "url": "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 51,
    "n": 227,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "Mujer de 26 años con primer episodio de síntomas compatibles con ataque de pánico, en remisión, tras evaluación clínica que descarta causas orgánicas agudas de forma apropiada. ¿Conducta inicial?",
    "options": [
      "Alprazolam a demanda como tratamiento rutinario",
      "Fluoxetina obligatoria tras un episodio",
      "Diagnosticar trastorno de pánico y exigir TCC inmediata",
      "Contención, explicación, pautas de alarma y seguimiento; evaluar recurrencia y necesidad de tratamiento específico"
    ],
    "why": "Un ataque aislado no demuestra trastorno de pánico. Tras excluir urgencias, ofrecer información y seguimiento, evaluar comorbilidad y recurrencia. TCC y fármacos se individualizan si trastorno confirmado.",
    "wrong": {
      "A": "Benzodiazepinas no son estrategia rutinaria de tratamiento sostenido.",
      "B": "No es obligatoria tras un único episodio.",
      "C": "TCC puede ser útil, pero no se diagnostica automáticamente trastorno de pánico."
    },
    "source": "NICE CG113, Panic disorder",
    "url": "https://www.nice.org.uk/guidance/cg113/chapter/Recommendations",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "una mujer de 26 años consulta a la guardia por disnea y dolor torácico. los síntomas comenzaron en forma brusca, mientras iba de compras a un centro comercial y empeoraron progresivamente en un lapso de 10 min. lo describe como que el corazón “retumbaba” y como si se estuviera muriendo. han transcurrido unos 30 min desde que comenzaron los síntomas, pero ahora no son tan intensos. refiere que no había tenido un episodio similar antes. no tiene antecedentes clínicos ni toma medicación. niega el consumo de tabaco, alcohol o drogas. al examen físico su aspecto es ansioso y con diaforesis, la ta: 130-70 mmhg, fc 108 lpm y fr 20 rpm y está afebril. los gases en sangre arterial presentan: ph: 7.52; paco2 28 mm hg y pao2 116 mm hg. el ecg muestra taquicardia sinusal y el dímero d es normal. ¿cuál es la conducta más adecuada? caba 2018,85",
      "options": [
        "Indicar tratamiento con 0.5 mg de alprazolam según necesidad y sugerir que comience tratamiento médico psicológico. B. Indicar tratamiento con 20 mg/día de fluoxetina.",
        "Sugerir a la paciente para que comience tratamiento cognitivo conductual.",
        "Contener a la paciente y sugerir que comience el tratamiento médico y psicológico si reaparecen los síntomas de modo frecuente."
      ],
      "answer": "D",
      "why": "El original menciona ECG y dímero D; eso no descarta por sí solo toda urgencia. Se explicita evaluación clínica suficiente y seguimiento.",
      "wrong": {
        "A": "Benzodiazepinas no son estrategia rutinaria de tratamiento sostenido.",
        "B": "No es obligatoria tras un único episodio.",
        "C": "TCC puede ser útil, pero no se diagnostica automáticamente trastorno de pánico."
      }
    }
  },
  {
    "page": 51,
    "n": 228,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "Paciente de 72 años con pólipo pediculado de sigma de 25 mm, resecable endoscópicamente, sin signos de invasión profunda. ¿Conducta?",
    "options": [
      "Control en tres meses sin resección",
      "Fotocoagulación láser sin histología",
      "Sigmoidectomía inicial sistemática",
      "Polipectomía endoscópica en bloque y anatomía patológica"
    ],
    "why": "USMSTF recomienda asa caliente para pediculados ≥10 mm y ligadura mecánica profiláctica del tallo si cabeza ≥20 mm o tallo ≥5 mm. Histología determina conducta adicional.",
    "wrong": {
      "A": "Retrasa diagnóstico y tratamiento.",
      "B": "Impide evaluación histológica apropiada.",
      "C": "Reservar según invasión, histología o imposibilidad de resección."
    },
    "source": "US Multi-Society Task Force 2020, Endoscopic removal of colorectal lesions",
    "url": "https://gastro.org/clinical-guidance/endoscopic-removal-of-colorectal-lesions-recommendations-from-the-u-s-multi-society-task-force-on-colorectal-cancer/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "un paciente de 72 años lo consulta por haber presentado un episodio de proctorragia hace 5 días. no tiene antecedentes patológicos relevantes. se realiza una videocolonoscopía que informa: presencia de un pólipo único pediculado en la sigma, de unos 25 mm de diámetro, que tiene una ulceración en su cúspide. ¿cuál es la conducta más adecuada? caba 2017,8",
      "options": [
        "Videocolonoscopía a los 3 meses e intervención quirúrgica si aumenta de tamaño.",
        "Fotocoagulación con láser del pólipo.",
        "Sigmoidectomia.",
        "Polipectomia endoscópica y estudio anatomopatológico."
      ],
      "answer": "D",
      "why": "El original describe ulceración, que obliga valorar invasión; se explicita ausencia de signos de invasión profunda.",
      "wrong": {
        "A": "Retrasa diagnóstico y tratamiento.",
        "B": "Impide evaluación histológica apropiada.",
        "C": "Reservar según invasión, histología o imposibilidad de resección.",
        "D": "Correcta."
      }
    }
  },
  {
    "page": 52,
    "n": 229,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Gestante con primer test VIH no reactivo y sospecha de exposición reciente dentro del período ventana. ¿Cómo definir el momento de repetir la prueba?",
    "options": [
      "Repetir siempre a los 7 días sin considerar método",
      "Según tipo de prueba, fecha de exposición y protocolo perinatal, considerando NAT si sospecha infección aguda",
      "Repetir siempre a los 30 días",
      "Repetir siempre a los 45 días sin considerar método ni exposición"
    ],
    "why": "El período ventana depende del ensayo: Ag/Ac de laboratorio usualmente 18–45 días y NAT 10–33 días sin antirretrovirales. En gestación con sospecha de infección aguda evaluar prontamente y repetir según exposición, técnica y protocolo.",
    "wrong": {
      "A": "Puede ser insuficiente.",
      "C": "No es universal.",
      "D": "No es universal."
    },
    "source": "CDC, Getting tested for HIV: window periods",
    "url": "https://www.cdc.gov/hiv/testing/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "en una mujer embarazada en control prenatal, usted recibe un primer tamizaje que informa no reactivo para hiv. ante la sospecha de un posible período de ventana, según la guía de ¨prevención de la transmisión vertical de sífilis, hbv y hiv¨, ¿cuándo debe solicitarse la segunda muestra? caba 2017,47 A. a los 7 días.",
      "options": [
        "A los 7 días",
        "A los 20 días",
        "A los 30 días",
        "A los 45 días"
      ],
      "answer": "B",
      "why": "La clave histórica de 20 días no se generaliza a las técnicas actuales.",
      "wrong": {
        "A": "No universal.",
        "B": "Clave histórica; depende del método y guía.",
        "C": "No universal.",
        "D": "Puede corresponder al fin de ventana de un ensayo, no a todos."
      }
    }
  },
  {
    "page": 52,
    "n": 230,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "Mujer de 45 años asintomática, IMC 32, con un único valor de glucemia en ayunas de 138 mg/dL obtenido hace un mes. ¿Conducta para confirmar el diagnóstico?",
    "options": [
      "Diagnosticar diabetes definitivamente e iniciar solo cambios de estilo de vida",
      "Solicitar PTOG obligatoriamente aunque pueda repetirse glucemia",
      "Diagnosticar definitivamente e iniciar metformina por un único valor",
      "Repetir glucemia plasmática en ayunas prontamente (u otra prueba diagnóstica válida)"
    ],
    "why": "Sin hiperglucemia inequívoca se requieren dos resultados anormales. Glucemia en ayunas ≥126 mg/dL repetida puede confirmar diabetes; también son válidas otras pruebas diagnósticas según criterios.",
    "wrong": {
      "A": "Falta confirmación.",
      "B": "PTOG puede ser válida, pero no es obligatoria como única vía.",
      "C": "Falta confirmar diagnóstico."
    },
    "source": "ADA Standards of Care 2026, Diagnosis and classification",
    "url": "https://doi.org/10.2337/dc26-s002",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "una paciente de 45 años concurre al centro de salud a realizar un control de salud. no tiene antecedente personales ni familiares de relevancia. al momento de la consulta se encuentra asintomático. trae un laboratorio solicitado por otro colega que se hizo hace un mes que informa: hb: 12.5 g/dl hematocrito: 42% glóbulos blancos: 7500/mm3 glucemia: 138 mg/dl urea: 40 mg/dl creatinina: 1 mg/dl colesterol: total 200 mg/dl ldl 100 mg/dl tg 190 mg/dl hdl 58 mg/dl. en el examen físico presenta ta: 130-80 mmhg peso: 78 kg talla: 156 cm imc: 32 kg/m2. ¿cuál es la conducta más adecuada? caba 2017,18",
      "options": [
        "Comunicar el diagnóstico de diabetes e iniciar cambios en el estilo de vida",
        "Solicitar una prueba de tolerancia oral a la glucosa",
        "Comunicar el diagnóstico de diabetes e iniciar cambios en el estilo de vida y metformina 500 mg día.",
        "Solicitar una nueva glucemia en ayunas."
      ],
      "answer": "D",
      "why": "El original no especifica ayuno de la primera muestra; se añade ese dato y se reconoce que otras pruebas confirmatorias son válidas.",
      "wrong": {
        "A": "Falta confirmación.",
        "B": "PTOG puede ser válida, pero no es obligatoria como única vía.",
        "C": "Falta confirmar diagnóstico.",
        "D": "Correcta."
      }
    }
  },
  {
    "page": 52,
    "n": 231,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "¿Cuál de las siguientes combinaciones cumple tres criterios del síndrome metabólico, según definición armonizada?",
    "options": [
      "Diabetes tipo 2 y LDL elevado aislado",
      "Diabetes tipo 2 e hipertensión únicamente",
      "Diabetes tipo 2, triglicéridos ≥150 mg/dL y circunferencia de cintura elevada para población/sexo",
      "HTA, diabetes tipo 2 y LDL elevado sin hipertrigliceridemia ni HDL bajo"
    ],
    "why": "Se requieren al menos tres de cinco componentes: cintura elevada, TG elevados, HDL bajo, PA elevada y glucemia elevada/tratamiento. LDL aislado no forma parte de los cinco.",
    "wrong": {
      "A": "Solo glucemia cuenta necesariamente.",
      "B": "Dos componentes.",
      "D": "LDL alto aislado no añade un tercer criterio."
    },
    "source": "NIH NHLBI, Metabolic syndrome diagnosis",
    "url": "https://www.nhlbi.nih.gov/health/metabolic-syndrome/diagnosis",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "¿cuáles de las siguientes características indican la presencia de un síndrome metabólico? caba 2017,31",
      "options": [
        "Diabétes tipo 2 + dislipemia.",
        "Diabétes tipo 2 + hipertensión arterial (hta).",
        "Diabétes tipo 2 + hipertrigliceridemia + obesidad central.",
        "Hta + diabetes tipo 2 + dislipemia."
      ],
      "answer": "C",
      "why": "El término dislipemia de la opción D original es inespecífico y podría incluir TG o HDL, generando otra respuesta válida.",
      "wrong": {
        "A": "Solo glucemia cuenta necesariamente.",
        "B": "Dos componentes.",
        "C": "Correcta, tres componentes.",
        "D": "LDL alto aislado no añade un tercer criterio."
      }
    }
  },
  {
    "page": 52,
    "n": 232,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "josé de 12 años, es traído a la guardia por un episodio de cefalea aguda que empeora con el ejercicio, asociada a dolor abdominal y palpitaciones. se encuentra pálido, sudoroso. ta 200/140. se lo observa adelgazado a pesar de tener buen apetito. refiere polidipsia y poliuria. caba 2018,47 ¿cuál es el diagnóstico más probable?",
    "options": [
      "Feocromocitoma",
      "Diabetes insípida",
      "Hipertiroidismo",
      "Hipertensión renovascular"
    ],
    "why": "Hipertensión marcada con episodios de cefalea, palpitaciones y sudoración/palidez sugiere tumor productor de catecolaminas. Emergencia hipertensiva debe evaluarse inmediatamente; confirmar con metanefrinas según contexto.",
    "wrong": {
      "B": "Poliuria/polidipsia no explican bien crisis adrenérgica e HTA extrema.",
      "C": "Puede causar pérdida de peso y palpitaciones, pero patrón paroxístico con HTA extrema favorece feocromocitoma.",
      "D": "Causa HTA secundaria, pero tríada adrenérgica orienta otra etiología."
    },
    "source": "Pitfalls in diagnosis of pheochromocytomas, JES 2024",
    "url": "https://academic.oup.com/jes/article/8/6/bvae078/7667235",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 53,
    "n": 233,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "cuál de los siguientes estudios solicitaría una paciente de 40 años, obesa, sin antecedentes patológicos, que fue tratada hace un mes por candidiasis vaginal y que ahora nuevamente presenta el mismo cuadro? la paciente realizó tratamiento con óvulos vaginales con antimicóticos en forma adecuada y no recibió ningún otro tratamiento. unico 2017,35",
    "options": [
      "Orina completa",
      "Hormonas tiroideas",
      "Glucemia",
      "Hemograma"
    ],
    "why": "Obesidad y reaparición de síntomas compatibles con candidiasis justifican evaluar hiperglucemia/diabetes. También confirmar etiología vaginal, especialmente si síntomas persistentes o recurrentes; dos episodios no cumplen necesariamente definición de candidiasis recurrente.",
    "wrong": {
      "A": "No es estudio específico de hiperglucemia ni de candidiasis vaginal.",
      "B": "No es la asociación principal.",
      "D": "No detecta diabetes."
    },
    "source": "CDC STI Guidelines, Vulvovaginal candidiasis",
    "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 53,
    "n": 234,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "un varón de 18 años es traído a la consulta por tumefacción y dolor escrotal de tres horas de evolución, luego de jugar a la pelota. se constata leve eritema y edema escrotal derecho, con dolor a la palpación que no se modifica con el ascenso testicular y reflejo cremasteriano ausente. ¿cuál es la conducta más adecuada? caba 2018,96",
    "options": [
      "Exploración quirúrgica urgente",
      "Esperar orina y ecografía Doppler antes de decidir pese a alta sospecha",
      "Reposo y control en 12 h",
      "Solicitar ecografía y demorar interconsulta"
    ],
    "why": "Dolor agudo, reflejo cremastérico ausente y cuadro compatible con torsión testicular requieren evaluación urológica y exploración urgente. Doppler si incertidumbre y no retrasa tratamiento.",
    "wrong": {
      "B": "La demora puede comprometer viabilidad.",
      "C": "Inaceptable ante alta sospecha.",
      "D": "Interconsulta debe ser inmediata."
    },
    "source": "EAU, Acute scrotum",
    "url": "https://uroweb.org/guidelines/paediatric-urology/chapter/acute-scrotum",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 53,
    "n": 235,
    "originalAnswer": "A",
    "answer": "A",
    "status": "validado",
    "stem": "Gestante de 33 semanas con RPM pretérmino confirmada, sin infección intraamniótica, sin trabajo de parto ni compromiso fetal. Según NICE/RCOG, ¿conducta inicial?",
    "options": [
      "Corticoides antenatales, antibiótico de latencia según protocolo (NICE: eritromicina oral), vigilancia estrecha y conducta expectante si estable",
      "Corticoides y penicilina de carga con inducción inmediata rutinaria",
      "Ampicilina oral e inducción inmediata sistemática",
      "Corticoides, antibiótico y cesárea inmediata sistemática"
    ],
    "why": "A 33 semanas, si estable y sin contraindicaciones, manejo expectante vigilado, corticoides y antibióticos de latencia. NICE indica eritromicina 250 mg cuatro veces/día hasta 10 días o inicio del parto; adaptar al protocolo local. Evitar tactos digitales innecesarios.",
    "wrong": {
      "B": "No se indica nacimiento inmediato sistemático antes de 34 semanas en este escenario.",
      "C": "No es esquema de latencia NICE ni justifica inducción automática.",
      "D": "RPM sola no obliga cesárea."
    },
    "source": "NICE NG25, Preterm labour and birth",
    "url": "https://www.nice.org.uk/guidance/ng25/chapter/Recommendations",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "una mujer de 20 años, g1, cursando embarazo de 33 semanas, concurre a guardia por pérdida de líquido claro por genitales de 2 horas de evolución. al examen físico presenta t°36.4°c, y se constata por especuloscopía salida de líquido claro por oce. se realiza tacto vaginal: cuello blando, 2 cm de trayecto, 1 cm de dilatación, membranas rotas y cefálico móvil. se solicita ecografía obstétrica y se constata biometría fetal acorde para edad gestacional e índice de líquido amniótico en percentilo 2. el monitoreo fetal es reactivo, el laboratorio normal y no hay signos de infección ovular. ¿cuál es la conducta más adecuada?caba 2018,35",
      "options": [
        "Indicar maduración pulmonar fetal y ampicilina 500mg cada 6hs vía oral, con conducta expectante y control estricto.",
        "Indicar maduración pulmonar fetal, penicilina 5.000.000 ui ev dosis de carga e inducción al trabajo de parto.",
        "Indicar ampicilina 500mg cada 6hs vía oral e inducción al trabajo de parto.",
        "Indicar maduración pulmonar fetal, ampicilina 500mg cada 6hs vía oral y realizar cesárea abdominal."
      ],
      "answer": "A",
      "why": "La pauta histórica ampicilina oral aislada se sustituye por antibiótico de latencia según guía explícita; distintas guías emplean esquemas diferentes.",
      "wrong": {
        "A": "Correcta.",
        "B": "No se indica nacimiento inmediato sistemático antes de 34 semanas en este escenario.",
        "C": "No es esquema de latencia NICE ni justifica inducción automática.",
        "D": "RPM sola no obliga cesárea."
      }
    }
  },
  {
    "page": 53,
    "n": 236,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "¿Cuál es el objetivo principal de infiltrar anestésico local en la zona quirúrgica como parte de anestesia multimodal?",
    "options": [
      "Disminuir hemorragia como objetivo primario",
      "Facilitar disección como objetivo primario",
      "Reducir dolor posoperatorio y requerimiento analgésico",
      "Bloquear siempre toda respuesta hipertensiva simpática"
    ],
    "why": "Infiltración local puede reducir transmisión nociceptiva, dolor y opioides según cirugía, técnica y fármaco. El beneficio específico de aplicarla antes de la incisión no es uniforme.",
    "wrong": {
      "A": "Vasoconstrictor añadido puede reducir sangrado, no objetivo principal.",
      "B": "No es la finalidad analgésica.",
      "D": "No garantiza abolir respuesta simpática."
    },
    "source": "Updates on wound infiltration for postoperative pain management",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8537195/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 54,
    "n": 237,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Mujer de 46 años con IMC 30, antecedente de macrosomía fetal y glucemia en ayunas 115 mg/dL. ¿Qué prueba permite detectar intolerancia a la glucosa poscarga que podría no verse con la glucemia basal?",
    "options": [
      "Diagnosticar DM2 por 115 mg/dL",
      "PTOG con 75 g de glucosa",
      "Repetir únicamente glucemia basal como prueba de intolerancia poscarga",
      "Perfil lipídico y hormonas tiroideas"
    ],
    "why": "Glucemia de 115 en ayunas está en rango de prediabetes. La PTOG identifica intolerancia a la glucosa mediante glucemia a 2 h de 140–199 mg/dL y diabetes si ≥200 mg/dL con confirmación según contexto.",
    "wrong": {
      "A": "No cumple umbral de DM2.",
      "C": "No mide respuesta poscarga.",
      "D": "No diagnostica intolerancia a glucosa."
    },
    "source": "ADA Standards of Care 2026, Diagnosis and classification",
    "url": "https://doi.org/10.2337/dc26-s002",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "una mujer de 46 años consulta a control de salud trayendo resultados de un laboratorio que le pidieron en un pre ocupacional donde se constata glucemia: 115 mg/dl. como antecedentes familiares refiere que su padre falleció de un “ataque cerebral” y que su madre es obesa. tuvo dos embarazos ambos sin controles: un parto normal y una cesárea por mala progresión del parto por macrosomía fetal (rn peso 4600 grs). en la consulta presenta ta 120-70 mm-hg, peso 76 kg y talla 1,59 mts, con un índice de masa corporal (imc) de 30,06 kg/m2. según la \"guía de práctica clínica nacional para la prevención diagnóstico y tratamiento de la diabetes mellitus tipo 2\", ¿cuál es la conducta más adecuada? caba 2018,15",
      "options": [
        "Diagnosticar dmt2 e indicar tratamiento. B.        Solicitar una prueba de tolerancia oral a la glucosa.",
        "Solicitar nueva glucemia en ayunas.",
        "Solicitar perfil lipídico, tsh, t3 y t4."
      ],
      "answer": "B",
      "why": "Se especifica que la muestra es en ayunas y que se busca intolerancia poscarga; no se presenta PTOG como única estrategia de evaluación de toda prediabetes.",
      "wrong": {
        "A": "No cumple umbral de DM2.",
        "B": "Correcta.",
        "C": "No mide respuesta poscarga."
      }
    }
  },
  {
    "page": 54,
    "n": 238,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "Paciente de 78 años internado por ACV, dilatación colónica sin obstrucción mecánica, isquemia ni perforación confirmadas, compatible con Ogilvie. Fracasa manejo conservador y neostigmina está contraindicada o fue ineficaz. ¿Conducta?",
    "options": [
      "Cecostomía percutánea de rutina antes de endoscopía",
      "Descompresión colonoscópica por equipo experimentado",
      "Laparotomía exploradora obligatoria",
      "Hemicolectomía derecha sistemática"
    ],
    "why": "Pseudoobstrucción colónica aguda no complicada suele empezar con medidas conservadoras y, si fracasan, neostigmina monitorizada en elegibles. Si contraindicada o ineficaz, descompresión endoscópica. Cirugía para complicaciones/refractariedad seleccionada.",
    "wrong": {
      "A": "Reservar a casos seleccionados.",
      "C": "No indicada sistemáticamente sin complicaciones.",
      "D": "No es primera línea sin isquemia/perforación."
    },
    "source": "ASCRS 2021, Acute colonic pseudo-obstruction",
    "url": "https://www.ascrsu.com/ascrs/view/ASCRS-Toolkit/2851057/all/Management_of_Colonic_Volvulus_and_Acute_Colonic_Pseudo_Obstruction__2021_",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "un paciente de 78 años se encuentra en el séptimo día de internación por un acv isquémico, presenta distención abdominal marcada y desde hace 3 días catarsis negativa. al examen físico se constata que el abdomen se encuentra doloroso de manera difusa, sin reacción peritoneal y los rha son negativos. no elimina gases. se realiza radiografía de abdomen que muestra dilatación del colon generalizada, que es más pronunciada desde el ciego hasta el ángulo esplénico. ¿según su sospecha diagnostica, cual es la conducta más adecuada?",
      "options": [
        "Cecostomia guiada por imagenes",
        "Descompresion por videocolonoscopia",
        "Laparatomia exploradora",
        "Hemicolectomia derecha"
      ],
      "answer": "B",
      "why": "El original no descarta obstrucción mecánica ni documenta fracaso conservador; se añaden esos requisitos.",
      "wrong": {
        "A": "Reservar a casos seleccionados.",
        "B": "Correcta.",
        "C": "No indicada sistemáticamente sin complicaciones.",
        "D": "No es primera línea sin isquemia/perforación."
      }
    }
  },
  {
    "page": 54,
    "n": 239,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "una mujer de 76 acude a urgencia refiriendo dolor en ingle derecha y vomito desde hace unas 6 horas. a la exploración se palpa una tumoración de consistencia dura justo por debajo de la línea que une la espina ilíaca anterosuperior y el pubis (ligamento inguinal. ¿lo, más probable es que se trate de una?",
    "options": [
      "Hernia inguinal directa",
      "Hernia inguinal indirecta",
      "Hernia femoral (crural)",
      "Hernia obturatriz"
    ],
    "why": "Tumoración por debajo del ligamento inguinal sugiere hernia femoral; dolor y vómitos obligan valoración quirúrgica urgente por incarceración/estrangulación.",
    "wrong": {
      "A": "Suele estar por encima del ligamento inguinal.",
      "B": "Suele seguir conducto inguinal, por encima del ligamento.",
      "D": "Suele ser profunda, puede causar obstrucción sin masa inguinal palpable."
    },
    "source": "StatPearls, Femoral hernia",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK535449/",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 54,
    "n": 240,
    "originalAnswer": "D",
    "answer": "D",
    "status": "validado",
    "stem": "Paciente con fiebre en picos y leucocitosis tras apendicectomía, dolor abdominal leve y TC que muestra colección encapsulada bajo el hemidiafragma derecho. ¿Diagnóstico?",
    "options": [
      "Sinusitis aguda",
      "Peritonitis difusa posoperatoria",
      "Pielonefritis",
      "Absceso subfrénico"
    ],
    "why": "La fiebre posoperatoria con leucocitosis obliga buscar infección intraabdominal; colección subdiafragmática en TC confirma localización compatible con absceso subfrénico. Evaluar drenaje y antibióticos.",
    "wrong": {
      "A": "No explica colección abdominal.",
      "B": "No es infección difusa cuando hay colección localizada.",
      "C": "No explica colección subfrénica."
    },
    "source": "IDSA 2024, Diagnostic imaging for intra-abdominal abscess",
    "url": "https://doi.org/10.1093/cid/ciae351",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true,
    "variant": "adapted-v1",
    "originalReview": {
      "stem": "un paciente fue operado hace 20 dias por apendicitis flemonosa. egreso del hospital al tercer dia de um posoperatorio sin complicaciones aparentes. se le retiro al drenaje peritoneal instalado al terminar. regresa en el hospital (4 dia del alta) debido a que hace 3 dias presenta hipertermia en picos, con registro de 39 grados. el abdomen esta poco tenso. el dolor abdominal es sordo y leve, el tránsito intestinal se encuentra conservado. el cuadro humoral es de leucocitos polimorfo nucleares (20,000xmm) y la eritrosedimentacion se encuentra muy acelerada (80mm). cuál es el probable diagnostico?",
      "options": [
        "Sinusitis aguda",
        "Peritonitis posoperatoria",
        "Pielonefritis",
        "Absceso subfrenico"
      ],
      "answer": "D",
      "why": "El PDF no permite localizar anatómicamente el absceso y presenta fechas discordantes; se añade hallazgo de imagen para una respuesta única.",
      "wrong": {
        "A": "No explica colección abdominal.",
        "B": "No es infección difusa cuando hay colección localizada.",
        "C": "No explica colección subfrénica.",
        "D": "Correcta."
      }
    }
  },
  {
    "page": 55,
    "n": 241,
    "originalAnswer": "B",
    "answer": "B",
    "status": "validado",
    "stem": "¿Qué localización arterial se asocia típicamente a claudicación intermitente aislada de pantorrilla/gemelos?",
    "options": [
      "Ilíaca externa",
      "Femoral superficial (segmento femoropoplíteo)",
      "Femoral profunda",
      "Tibial posterior"
    ],
    "why": "Dolor de esfuerzo en pantorrilla que cede con reposo suele corresponder a lesión femoropoplítea. Confirmar enfermedad arterial con índice tobillo-brazo y estudios según indicación.",
    "wrong": {
      "A": "Lesión aortoilíaca puede causar dolor glúteo o muslo, además de distal.",
      "C": "No es la localización típica principal aislada.",
      "D": "Lesiones infrapoplíteas pueden causar síntomas más distales; no la asociación clásica."
    },
    "source": "StatPearls, Peripheral arterial disease",
    "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK430745/?report=reader",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  },
  {
    "page": 55,
    "n": 242,
    "originalAnswer": "C",
    "answer": "C",
    "status": "validado",
    "stem": "un paciente de 58 años que ingreso a guardia por dolor en hipocondrio derecho y epigastrio que irradia a dorso, fiebre con escalofríos e ictericia de 24 hs de evolución, deterioro progresivamente su estado general por lo cual es internado en terapia intensiva. laboratorio: leucocitosis aumento de fosfatasa alcalina y bilirrubina. en la ecografía se encuentra vesícula litiasica no distendida con vía biliar de 13mm y páncreas normal. de acuerdo a su sospecha diagnostica cual es la conducta más adecuada?",
    "options": [
      "Antibióticos parenterales y observar como única conducta",
      "Colecistectomía laparoscópica y tubo de Kehr de rutina",
      "Antibióticos y drenaje endoscópico urgente de vía biliar",
      "Colecistectomía abierta con exploración biliar de rutina"
    ],
    "why": "Colangitis aguda con deterioro sistémico y obstrucción biliar requiere reanimación, antibióticos y control de foco mediante drenaje, preferentemente CPRE. ASGE recomienda descompresión dentro de 48 h; si grave, realizar lo antes posible tras estabilización.",
    "wrong": {
      "A": "No resuelve obstrucción y puede retrasar control del foco.",
      "B": "No es estrategia inicial preferida si CPRE disponible.",
      "D": "Reservar cirugía o drenaje alternativo cuando endoscopía no es factible."
    },
    "source": "ASGE, Management of cholangitis",
    "url": "https://www.asge.org/home/resources/publications/guidelines/asge-guideline-on-the-management-of-cholangitis",
    "verified": "2026-12-01",
    "referenceChecked": true,
    "transcriptionReviewed": true
  }
]){const i=window.LUTIPS_REVIEWS.findIndex(x=>x.page===r.page&&x.n===r.n);if(i<0)window.LUTIPS_REVIEWS.push(r);else window.LUTIPS_REVIEWS[i]=r;}
