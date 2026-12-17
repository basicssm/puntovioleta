# Punto Violeta Scout

Web/landing de apoyo al Punto Violeta Scout: información sobre violencia de género y acoso en la adolescencia, recursos de ayuda y un cuestionario («Demuestra lo que sabes») con el que se reparte merchandising.

Pensada para la Actividad Regional de Scouts de Extremadura (ASDEEX), pero reutilizable en cualquier Punto Violeta de ASDE Scouts de España.

## Cómo usarla

Es una web estática, sin dependencias ni compilación, y **funciona sin conexión** (útil si en la actividad no hay cobertura).

- **En local / en la tablet del stand:** abre `index.html` en el navegador.
- **Publicarla:** sube la carpeta tal cual a GitHub Pages, Netlify, etc. Con un código QR que apunte a la URL, los chavales pueden abrirla desde su móvil.

## Personalizar

| Qué | Dónde |
|---|---|
| Federación, nº de preguntas y aciertos para el premio | `js/config.js` |
| Banco de preguntas | `js/preguntas.js` |
| Textos informativos y teléfonos | `index.html` |
| Colores y estilos | `css/styles.css` (variables al principio; el violeta es el del logo, `#5a29be`) |
| Logos | `img/logo-punto-violeta.png` (logo completo), `img/logo-circulo.png` y `img/logo-circulo-blanco.png` (solo el círculo), `img/flor-de-lis-blanca.png` (pie de página). Todos con fondo transparente |

## Cuestionario «Demuestra lo que sabes»

- Cada partida saca **3 preguntas al azar** del banco y baraja el orden de las respuestas (salvo las marcadas con `ordenFijo`).
- Tras cada respuesta se muestra si es correcta y una explicación.
- Si se aciertan **las 3** aparece un ticket con un código y la hora, para enseñarlo en el stand.
- Mientras la página siga abierta se evita repetir las preguntas de las últimas partidas (no se guarda nada en el navegador).
- El botón **«Nueva persona»** deja el cuestionario listo para la siguiente persona.

## Privacidad y seguridad

- No se recogen ni se envían datos personales; solo se guarda en el propio dispositivo qué preguntas salieron recientemente.
- El botón **«Salir rápido»** saca de la página al instante (hacia la web de Scouts de Extremadura, asdeex.org) sin dejarla en el historial de «atrás».
