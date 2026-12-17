/* Catálogo de actividades y rutas. Para agregar material se añaden filas aquí. */
window.CAT = (function () {
  const T6 = ["pres", "past", "pcont", "pperf", "will", "going"];
  const VT = "juegos/verb-tenses/index.html";
  const EXP = "juegos/experiences/index.html";
  return {
    whatsapp: "50585881443",
    skills: ["Grammar", "Vocabulary", "Reading", "Listening", "Speaking", "Writing"],
    structures: [["pres", "Simple present"], ["past", "Simple past"], ["pcont", "Present continuous"], ["pperf", "Present perfect"], ["will", "Future: will"], ["going", "Future: going to"], ["neg", "Negative forms"], ["q", "Questions"]],
    levels: ["A1", "A2", "B1", "B2", "C1"],
    contexts: ["Viajes", "Trabajo y cuidado", "Vida diaria", "Negocios", "TOEIC"],
    stages: [["rec", "Reconocer", "Identifica la forma y el significado de la estructura."], ["prac", "Practicar", "Usa la estructura con apoyo y corrección inmediata."], ["apl", "Aplicar", "Elige la respuesta correcta en situaciones reales."], ["prod", "Producir", "Habla o escribe con tus propias palabras."]],
    /* pk: clave de progreso del juego; n: número de ejercicios de la actividad */
    activities: [
      { id: "vt-clues", t: "Clue hunt", g: "California trip", u: VT, h: "clues", pk: "vt", n: 10, sk: ["Grammar"], st: T6, lv: ["A2", "B1"], cx: ["Viajes", "Trabajo y cuidado"], sg: "rec", m: 10, ty: "Opción múltiple", d: "Encuentra la pista de tiempo (right now, yet, since…) y elige la forma verbal correcta." },
      { id: "vt-diary", t: "Trip diary", g: "California trip", u: VT, h: "diary", pk: "vt", n: 13, sk: ["Grammar", "Writing"], st: T6.concat("neg"), lv: ["A2", "B1"], cx: ["Viajes", "Trabajo y cuidado"], sg: "prac", m: 12, ty: "Completar texto", d: "Completa un diario de viaje con 13 verbos en tiempos mezclados." },
      { id: "vt-facts", t: "Fix the facts", g: "California trip", u: VT, h: "facts", pk: "vt", n: 6, sk: ["Grammar", "Writing"], st: T6.concat("neg"), lv: ["A2", "B1"], cx: ["Viajes", "Trabajo y cuidado"], sg: "prac", m: 8, ty: "Transformación", d: "Corrige información falsa escribiendo la oración en negativo sin cambiar el tiempo." },
      { id: "vt-ask", t: "Question builder", g: "California trip", u: VT, h: "ask", pk: "vt", n: 6, sk: ["Grammar", "Speaking"], st: T6.concat("q"), lv: ["A2", "B1"], cx: ["Viajes", "Trabajo y cuidado"], sg: "prac", m: 8, ty: "Ordenar palabras", d: "Ordena palabras para formar preguntas, con una palabra de más que confunde." },
      { id: "vt-talk", t: "What do you say?", g: "California trip", u: VT, h: "talk", pk: "vt", n: 8, sk: ["Reading", "Speaking"], st: T6, lv: ["A2", "B1"], cx: ["Viajes", "Trabajo y cuidado"], sg: "apl", m: 10, ty: "Situaciones", d: "Elige la respuesta correcta en gramática y significado en situaciones reales." },
      { id: "vt-speak", t: "Speaking missions", g: "California trip", u: VT, h: "speak", pk: "vt", n: 6, sk: ["Speaking"], st: T6.concat("q"), lv: ["A2", "B1"], cx: ["Viajes", "Trabajo y cuidado"], sg: "prod", m: 15, ty: "Misiones con cronómetro", d: "Seis misiones orales con tiempo, estructuras objetivo y respuesta modelo." },
      { id: "nica-pro", t: "Say it like a pro", g: "Nicaragua edition", u: "juegos/nicaragua/index.html", h: "nica", pk: "nica", n: 8, sk: ["Vocabulary", "Speaking"], st: [], lv: ["B1", "B2", "C1"], cx: ["Negocios", "Viajes", "Trabajo y cuidado"], sg: "apl", m: 12, ty: "Vocabulario estratégico", d: "Frases del habla nicaragüense por ciudad e industria, dichas como lo diría un profesional en inglés." },
      { id: "exp-tense", t: "Tense Detective", g: "My experiences, my decisions", u: EXP, h: "tense", pk: "exp", n: 12, sk: ["Grammar"], st: ["pperf", "past"], lv: ["A2", "B1"], cx: ["Trabajo y cuidado", "Negocios"], sg: "prac", m: 8, ty: "Opción múltiple", d: "Elige entre presente perfecto y pasado simple y descubre por qué con cada pista de tiempo." },
      { id: "exp-match", t: "Match Up", g: "My experiences, my decisions", u: EXP, h: "match", pk: "exp", n: 18, sk: ["Vocabulary"], st: [], lv: ["A2", "B1"], cx: ["Trabajo y cuidado", "Negocios"], sg: "rec", m: 8, ty: "Emparejar", d: "Une 18 expresiones de experiencia profesional y opinión con su significado en español." },
      { id: "exp-story", t: "Story Builder", g: "My experiences, my decisions", u: EXP, h: "story", pk: "exp", n: 3, sk: ["Reading", "Speaking"], st: ["pperf", "past"], lv: ["A2", "B1"], cx: ["Trabajo y cuidado", "Negocios"], sg: "apl", m: 10, ty: "Ordenar historia", d: "Ordena tres historias de trabajo: abre con presente perfecto, detalla en pasado y cierra con el presente." },
      { id: "exp-wheel", t: "Opinion Wheel", g: "My experiences, my decisions", u: EXP, h: "wheel", pk: "exp", n: 8, sk: ["Speaking"], st: [], lv: ["B1", "B2"], cx: ["Trabajo y cuidado", "Negocios"], sg: "prod", m: 15, ty: "Ruleta con cronómetro", d: "Gira la ruleta y da tu opinión 30 segundos, empezando con la frase indicada." }
    ],
    routes: [
      { id: "tiempos-verbales", t: "Verb tenses in real life", lv: "A2–B1", d: "Los seis tiempos verbales básicos, de reconocerlos a usarlos al hablar de rutinas, experiencias y planes.", s: ["vt-clues", "vt-diary", "vt-facts", "vt-ask", "vt-talk", "vt-speak"] },
      { id: "experiencias", t: "My experiences, my decisions", lv: "A2–B1", d: "Cuenta experiencias profesionales con presente perfecto y pasado simple, y defiende tus opiniones.", s: ["exp-match", "exp-tense", "exp-story", "exp-wheel"] }
    ]
  };
})();
