/*
 * BANCO DE PREGUNTAS DEL CUESTIONARIO
 * ----------------------------
 * - `opciones`: textos sin letra (la letra A/B/C se pone sola al pintarlas).
 * - `correcta`: índice (empezando en 0) de la opción correcta.
 * - Las opciones se barajan en cada partida, salvo que la pregunta tenga
 *   `ordenFijo: true` (p. ej. cuando una opción dice "las dos anteriores").
 * Para añadir preguntas, copia un bloque y cambia el `id`.
 */
window.PV_PREGUNTAS = [
  // --- BLOQUE 1: RECURSOS Y PROTOCOLOS ---
  {
    id: 1,
    bloque: "Recursos y emergencias",
    pregunta: "¿Cuál es el número gratuito de ayuda frente a la violencia machista que no aparece en la factura telefónica?",
    opciones: ["112", "016", "091"],
    correcta: 1,
    explicacion: "El 016 es un servicio gratuito y confidencial 24/7. No deja huella en la factura, aunque debes borrar la llamada del historial de tu teléfono.",
  },
  {
    id: 2,
    bloque: "Recursos y emergencias",
    pregunta: "¿Qué número debes marcar en caso de una situación de emergencia inmediata o agresión física?",
    opciones: ["016", "112", "600 000 016"],
    correcta: 1,
    explicacion: "El 112 es el teléfono de emergencias generales para casos donde exista peligro inmediato o agresión física.",
  },
  {
    id: 3,
    bloque: "Protocolos y atención",
    pregunta: "Si una persona acude al Punto Violeta a contar una agresión, ¿cuál debe ser la primera actitud del equipo?",
    opciones: [
      "Pedir pruebas físicas antes de actuar.",
      "Escuchar en un espacio privado, creer su testimonio sin culpabilizar y ofrecer apoyo.",
      "Intervenir inmediatamente y encararse con la persona agresora.",
    ],
    correcta: 1,
    explicacion: "Es fundamental validar el testimonio, ofrecer un espacio seguro e íntimo y nunca enfrentarse al agresor de forma directa.",
  },
  {
    id: 4,
    bloque: "Protocolos y atención",
    pregunta: "¿Cuál es la función principal de las personas voluntarias en un Punto Violeta Scout?",
    opciones: [
      "Hacer terapia psicológica a las víctimas.",
      "Sensibilizar, prevenir, ofrecer un espacio seguro y derivar a recursos especializados.",
      "Sustituir la labor de la policía y los servicios de emergencia.",
    ],
    correcta: 1,
    explicacion: "El Punto Violeta es un espacio de atención temprana, información y derivación; no un servicio de atención psicológica ni policial.",
  },

  // --- BLOQUE 2: CIBERVIOLENCIAS Y REDES SOCIALES ---
  {
    id: 5,
    bloque: "Ciberviolencias",
    pregunta: "Si alguien amenaza con difundir una foto íntima que le enviaste en confianza si no haces lo que te pide, se trata de:",
    opciones: ["Grooming", "Sextorsión", "Phishing"],
    correcta: 1,
    explicacion: "La sextorsión es la amenaza de hacer público contenido íntimo compartido previamente en un ámbito de confianza. No es culpa tuya: pide ayuda.",
  },
  {
    id: 6,
    bloque: "Ciberviolencias",
    pregunta: "¿En qué consiste el acoso de género online?",
    opciones: [
      "En recibir mensajes publicitarios masivos no deseados.",
      "En comentarios hostiles e insultos sobre el cuerpo, la imagen o la identidad para intimidar a alguien.",
      "En no contestar a los mensajes de un grupo de WhatsApp.",
    ],
    correcta: 1,
    explicacion: "El acoso de género digital busca intimidar, silenciar y paralizar a las personas por su imagen, su cuerpo o su expresión de género.",
  },
  {
    id: 7,
    bloque: "Ciberviolencias",
    pregunta: "¿Por qué la violencia de género en Internet hace tan vulnerable a la gente joven?",
    opciones: [
      "Porque los contenidos pueden duplicarse y hacerse virales rápidamente.",
      "Porque los datos personales pueden quedar expuestos sin consentimiento.",
      "Las dos respuestas anteriores son correctas.",
    ],
    correcta: 2,
    ordenFijo: true,
    explicacion: "La viralidad de las redes y la exposición no consentida de datos personales multiplican el impacto de la violencia digital.",
  },
  {
    id: 8,
    bloque: "Ciberviolencias",
    pregunta: "¿Qué promueve el enfoque de «empoderamiento digital» en la educación scout?",
    opciones: [
      "Prohibir el uso de móviles en todas las actividades.",
      "Sustituir los mensajes prohibicionistas por autodefensa digital, privacidad y buen trato.",
      "Culpabilizar a la juventud cuando comparte imágenes personales.",
    ],
    correcta: 1,
    explicacion: "El empoderamiento digital fomenta la reflexión crítica y el uso seguro de las redes sin recurrir al miedo ni a la prohibición.",
  },

  // --- BLOQUE 3: CONCEPTO Y TIPOS DE VIOLENCIA ---
  {
    id: 9,
    bloque: "Tipos de violencia",
    pregunta: "¿Qué representa la punta del iceberg de la violencia machista?",
    opciones: [
      "Los insultos y las bromas cotidianas.",
      "La violencia física visible y los asesinatos, sostenidos sobre una base de violencias invisibles.",
      "El control de las redes sociales.",
    ],
    correcta: 1,
    explicacion: "La violencia física es la parte más visible del iceberg, pero se apoya en conductas de control, humillación y lenguaje machista.",
  },
  {
    id: 10,
    bloque: "Tipos de violencia",
    pregunta: "¿Existe un perfil concreto del hombre que ejerce violencia machista?",
    opciones: [
      "Sí, suelen ser personas con problemas mentales o adicciones.",
      "No, la violencia machista atraviesa toda la sociedad.",
      "Sí, se limita a clases sociales desfavorecidas.",
    ],
    correcta: 1,
    explicacion: "La violencia machista se basa en la desigualdad de género estructural, no en perfiles ni patologías concretas.",
  },
  {
    id: 11,
    bloque: "Tipos de violencia",
    pregunta: "En la mayoría de los casos de violencia sexual hacia chicas jóvenes, ¿quién suele ser la persona agresora?",
    opciones: [
      "Una persona desconocida en la calle.",
      "Alguien conocido del entorno cercano: amistades, pareja o expareja.",
      "Exclusivamente perfiles falsos de Internet.",
    ],
    correcta: 1,
    explicacion: "La mayoría de agresiones sexuales las cometen personas conocidas o del entorno de la víctima.",
  },

  // --- BLOQUE 4: SOCIALIZACIÓN Y EDUCACIÓN SCOUT ---
  {
    id: 12,
    bloque: "Socialización de género",
    pregunta: "¿A quién perjudica la violencia que promueve el modelo de masculinidad hegemónica?",
    opciones: [
      "Únicamente a las mujeres.",
      "A las mujeres, a otros hombres a los que ve como competidores y a quienes no encajan en el modelo tradicional.",
      "Solo a las personas adultas.",
    ],
    correcta: 1,
    explicacion: "Los mandatos de la masculinidad hegemónica presionan y violentan a las mujeres y a cualquier persona que no encaje en ese rol.",
  },
  {
    id: 13,
    bloque: "Educación y prevención",
    pregunta: "¿Cuál es la estrategia más eficaz para acabar con la violencia machista en el ámbito educativo?",
    opciones: [
      "Limitarse a sancionar después de la agresión.",
      "Prevenirla activamente, creando entornos seguros e inclusivos donde la violencia no tenga cabida.",
      "Evitar hablar de afectividad y sexualidad en los grupos scouts.",
    ],
    correcta: 1,
    explicacion: "La prevención activa y la coeducación emocional son las herramientas clave para crear entornos libres de violencia.",
  },
  {
    id: 14,
    bloque: "Educación y prevención",
    pregunta: "¿Qué demostraron los estudios sobre cómo se reparten los patios escolares?",
    opciones: [
      "Que la distribución del espacio no afecta a la convivencia.",
      "Que los patios con variedad de juegos y zonas de descanso generan menos agresiones que los dominados por la pista de fútbol.",
      "Que el deporte competitivo elimina el acoso entre iguales.",
    ],
    correcta: 1,
    explicacion: "Los espacios más equitativos e inclusivos fomentan el buen trato y reducen las conductas de dominación.",
  },
  {
    id: 15,
    bloque: "Protocolos con enfoque feminista",
    pregunta: "¿Por qué es importante incluir el enfoque feminista en los protocolos contra el acoso?",
    opciones: [
      "Para evitar la culpabilización y revictimización de las personas agredidas.",
      "Para hacer públicas las denuncias en redes sociales.",
      "Para sustituir las investigaciones por sanciones automáticas.",
    ],
    correcta: 0,
    explicacion: "El enfoque feminista garantiza que no se responsabilice a la víctima por su ropa, su conducta o sus hábitos, protegiendo sus derechos.",
  },
];
