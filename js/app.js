(function () {
  "use strict";

  var CFG = window.PV_CONFIG;
  var BANCO = window.PV_PREGUNTAS;
  var LETRAS = ["A", "B", "C", "D", "E"];
  // Preguntas de las últimas partidas: solo en memoria, se pierde al cerrar
  // o recargar la página. La web no guarda nada en el navegador.
  var recientes = [];

  // ---------- Textos configurables ----------
  document.querySelectorAll("[data-config]").forEach(function (el) {
    el.textContent = CFG[el.getAttribute("data-config")] || "";
  });
  document.querySelectorAll('[data-n="preguntas"]').forEach(function (el) {
    el.textContent = CFG.preguntasPorPartida;
  });
  // «las 3» si hay que acertarlas todas; «al menos 2» si basta con algunas
  document.querySelectorAll('[data-n="aciertos"]').forEach(function (el) {
    el.textContent = CFG.aciertosParaPremio >= CFG.preguntasPorPartida
      ? "las " + CFG.preguntasPorPartida
      : "al menos " + CFG.aciertosParaPremio;
  });

  // ---------- Easter egg: 10 toques seguidos sobre el logo ----------
  // Cambia «Contra el machismo» por «Contra el fascismo». Otros 10 toques
  // lo devuelven a su estado original.
  (function () {
    var logo = document.querySelector(".hero__logo img");
    if (!logo) return;
    var VERSIONES = [
      { src: logo.getAttribute("src"), alt: logo.getAttribute("alt") },
      { src: "img/logo-punto-violeta-fascismo.png", alt: "Punto Violeta Scout. Contra el fascismo, escultismo" }
    ];
    var TOQUES = 10;
    var PAUSA_MAX = 800; // ms entre toques; si se para más, se empieza de cero
    var cuenta = 0, ultimo = 0, actual = 0;
    new Image().src = VERSIONES[1].src; // precarga, para que el cambio sea instantáneo

    logo.addEventListener("click", function () {
      var ahora = Date.now();
      cuenta = ahora - ultimo > PAUSA_MAX ? 1 : cuenta + 1;
      ultimo = ahora;
      if (cuenta < TOQUES) return;
      cuenta = 0;
      actual = 1 - actual;
      logo.src = VERSIONES[actual].src;
      logo.alt = VERSIONES[actual].alt;
      logo.classList.remove("is-egg");
      void logo.offsetWidth; // reinicia la animación
      logo.classList.add("is-egg");
    });
  })();

  // ---------- Salida rápida ----------
  function salidaRapida() {
    // replace() evita que el botón "atrás" vuelva a esta página
    window.location.replace("https://www.asdeex.org/");
  }
  document.getElementById("salida-rapida").addEventListener("click", salidaRapida);

  // ---------- Utilidades ----------
  // Entero aleatorio uniforme en [0, max). Usa el generador criptográfico del
  // navegador (crypto.getRandomValues) y descarta los valores del final del
  // rango para que todos los resultados tengan la misma probabilidad.
  // Si el navegador no lo ofrece, recurre a Math.random().
  var cripto = window.crypto || window.msCrypto;
  function azar(max) {
    if (cripto && cripto.getRandomValues) {
      var buf = new Uint32Array(1);
      var limite = 4294967296 - (4294967296 % max);
      do { cripto.getRandomValues(buf); } while (buf[0] >= limite);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  // Barajado Fisher-Yates: todas las ordenaciones son igual de probables
  function barajar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = azar(i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Elige N preguntas al azar, evitando las de las últimas partidas si es posible
  function elegirPreguntas() {
    var n = Math.min(CFG.preguntasPorPartida, BANCO.length);
    var frescas = BANCO.filter(function (p) { return recientes.indexOf(p.id) === -1; });
    var usadas = BANCO.filter(function (p) { return recientes.indexOf(p.id) !== -1; });
    var elegidas = barajar(frescas).concat(barajar(usadas)).slice(0, n);

    var limite = CFG.evitarRepetirUltimas * n;
    if (limite > 0) {
      recientes = elegidas.map(function (p) { return p.id; }).concat(recientes).slice(0, limite);
    }

    // Barajamos también el orden de las respuestas
    return barajar(elegidas).map(function (p) {
      var opciones = p.opciones.map(function (texto, i) { return { texto: texto, ok: i === p.correcta }; });
      if (!p.ordenFijo) opciones = barajar(opciones);
      return { bloque: p.bloque, pregunta: p.pregunta, explicacion: p.explicacion, opciones: opciones };
    });
  }

  // ---------- Cuestionario ----------
  var game = document.getElementById("game");
  var screens = game.querySelectorAll(".screen");
  var el = {
    counter: document.getElementById("q-counter"),
    bar: document.getElementById("q-bar"),
    block: document.getElementById("q-block"),
    text: document.getElementById("q-text"),
    options: document.getElementById("q-options"),
    feedback: document.getElementById("q-feedback"),
    fbTitle: document.getElementById("q-feedback-title"),
    fbText: document.getElementById("q-feedback-text"),
    next: document.getElementById("btn-next"),
  };

  var estado = { preguntas: [], actual: 0, aciertos: 0, resultados: [] };

  function mostrar(nombre) {
    screens.forEach(function (s) { s.hidden = s.getAttribute("data-screen") !== nombre; });
    game.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function empezar() {
    estado = { preguntas: elegirPreguntas(), actual: 0, aciertos: 0, resultados: [] };
    pintarPregunta();
    mostrar("question");
  }

  function pintarProgreso() {
    var hechas = estado.resultados.length;
    el.bar.style.width = (hechas / estado.preguntas.length) * 100 + "%";
  }

  function pintarPregunta() {
    var p = estado.preguntas[estado.actual];
    el.counter.textContent = "Pregunta " + (estado.actual + 1) + " de " + estado.preguntas.length;
    el.block.textContent = p.bloque;
    el.text.textContent = p.pregunta;
    el.feedback.hidden = true;
    el.feedback.className = "feedback";
    el.options.innerHTML = "";
    pintarProgreso();

    p.opciones.forEach(function (op, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.innerHTML = '<span class="option__letter"></span><span class="option__text"></span>';
      b.querySelector(".option__letter").textContent = LETRAS[i];
      b.querySelector(".option__text").textContent = op.texto;
      b.addEventListener("click", function (e) { responder(i, e.detail === 0); });
      el.options.appendChild(b);
    });
  }

  function responder(i, porTeclado) {
    var p = estado.preguntas[estado.actual];
    var acierto = p.opciones[i].ok;
    if (acierto) estado.aciertos++;
    estado.resultados.push(acierto);

    var botones = el.options.querySelectorAll(".option");
    botones.forEach(function (b, j) {
      b.disabled = true;
      if (p.opciones[j].ok) b.classList.add("option--ok");
      else if (j === i) b.classList.add("option--ko");
      else b.classList.add("option--dim");
    });

    el.fbTitle.textContent = acierto ? "¡Correcto!" : "No es la correcta";
    el.fbText.textContent = p.explicacion;
    el.feedback.classList.add(acierto ? "feedback--ok" : "feedback--ko");
    el.next.textContent = estado.actual + 1 < estado.preguntas.length ? "Siguiente pregunta" : "Ver resultado";
    el.feedback.hidden = false;
    pintarProgreso();
    if (porTeclado) el.next.focus({ preventScroll: true });
    el.feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function siguiente() {
    estado.actual++;
    if (estado.actual < estado.preguntas.length) {
      pintarPregunta();
      game.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      terminar();
    }
  }

  function codigoPremio() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var c = "";
    for (var i = 0; i < 4; i++) c += chars[azar(chars.length)];
    return "PV-" + c;
  }

  function terminar() {
    var total = estado.preguntas.length;
    var marcador = estado.aciertos + " de " + total + " aciertos";
    if (estado.aciertos >= CFG.aciertosParaPremio) {
      document.getElementById("win-score").textContent = marcador;
      document.getElementById("win-code").textContent = codigoPremio();
      document.getElementById("win-time").textContent =
        new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
      mostrar("win");
    } else {
      document.getElementById("lose-score").textContent = marcador;
      mostrar("lose");
    }
  }

  function reset() {
    screens.forEach(function (s) { s.hidden = s.getAttribute("data-screen") !== "intro"; });
    game.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.getElementById("btn-start").addEventListener("click", empezar);
  el.next.addEventListener("click", siguiente);
  game.querySelectorAll('[data-action="retry"]').forEach(function (b) { b.addEventListener("click", empezar); });
  game.querySelectorAll('[data-action="reset"]').forEach(function (b) { b.addEventListener("click", reset); });
})();
