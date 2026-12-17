---
name: Ayudantías de Algoritmos
description: Recursos de las ayudantías de cátedra de Algoritmos y Lógica de Programación (UTEQ). Ejemplo en C#, preguntas con opciones y problemas con pistas. Azul marino sobre blanco azulado.
colors:
  paper: "#e8dcc9"
  card: "#f7f1e6"
  field: "#efe6d5"
  line: "#cbbca3"
  ink: "#0f2240"
  muted: "#59586a"
  primary: "#0f2d56"
  primary-ink: "#ffffff"
  primary-soft: "#d3dcea"
  accent: "#f05a28"
  accent-soft: "#fddccd"
  accent-ink: "#8a2f0e"
  accent-text: "#c4400f"
  sun: "#f5b941"
  ok-bg: "#d5f0dc"
  ok-ink: "#1b552c"
  bad-bg: "#ffe2de"
  bad-ink: "#892122"
  dark-paper: "#040a14"
  dark-card: "#0a1424"
  dark-field: "#101d33"
  dark-line: "#1d2d48"
  dark-ink: "#f3ead9"
  dark-muted: "#aab4c8"
  dark-primary: "#e8dcc9"
  dark-primary-soft: "#122542"
  dark-accent: "#ff7a4a"
typography:
  display:
    fontFamily: Space Grotesk
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: Inter
    fontSize: 16px
    lineHeight: 1.6
  code:
    fontFamily: JetBrains Mono
    fontSize: 14px
rounded:
  sm: 8px
  md: 12px
  lg: 18px
  xl: 20px
  pill: 999px
spacing:
  sm: 8px
  md: 16px
  lg: 28px
  xl: 44px
components:
  problem-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
    padding: 26px
  work-panel:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
  step-pill:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.pill}"
  option:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.md}"
  hint:
    backgroundColor: "{colors.sun-soft}"
    textColor: "{colors.sun-ink}"
    rounded: "{rounded.md}"
  primary-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.pill}"
---

## Overview

**North Star: "El taller de ideas".** Una mesa de trabajo limpia con aire de cuaderno: azul marino y mandarina sobre arena. Cada semana sigue el mismo recorrido: un ejemplo en C#, preguntas con opciones y dos problemas (el segundo, más difícil). Sin diagramas de flujo para dibujar y sin pseudocódigo en los ejemplos.

## Colors

Azul marino (`primary`) sobre arena, con mandarina como acento; en oscuro, arena sobre azul noche. Selector de tema visible (Claro, Oscuro).

- **Azul marino:** acción y progreso (paso actual, botones, barras, subrayado de pestañas). Sobre azul marino va texto blanco; en oscuro, texto oscuro.
- **Mandarina:** acentos y pistas (palabra destacada del título, número y fondo de las pistas, subrayado de pestañas, barras de progreso, punto de la marca). **Verde y rojo suave:** solo respuestas correctas e incorrectas en las preguntas. **Naranja:** punto decorativo de la marca.
- Contraste de texto ≥ 4.5:1 en ambos temas.

**Regla Tool-Color.** El color indica función, no decora.

## Typography

Space Grotesk en títulos, Inter en el texto, JetBrains Mono solo para código y datos. Sin etiquetas pequeñas sobre títulos, salvo la etiqueta de contexto de la portada y los chips dentro de tarjetas.

## Layout

- **Barra superior fija:** logotipo con el nombre completo de la asignatura ("Algoritmos y Lógica de Programación · Ayudantías de cátedra"), enlace a Fundamentos, menú "Semanas", una insignia con las iniciales y el nombre del ayudante (Eduardo Reinoso) y el selector de tema.
- **Costados:** un fondo fijo de símbolos de código (llaves, `</>`, `if`, `==`, rombos de decisión) a baja opacidad, visible solo fuera de la columna central, para que los lados no se sientan vacíos en pantallas anchas.
- **Íconos:** solo SVG de trazo (sprite en cada página); nunca emojis. Se usan en pestañas, pasos, tarjetas, botones y respuestas.
- **Pestañas:** Pistas, Casos de prueba y Solución son una fila fija sin barra de desplazamiento.
- **Portada (semana en curso):** "Empieza aquí" muestra siempre la semana en curso, calculada por fecha (la semana 1 empezó el 26 oct 2026), en una tarjeta azul marino con la etiqueta "Esta semana", su progreso y un acceso a la presentación de clase. Si esa semana aún no está publicada, destaca la última publicada. El contenido anterior (Fundamentos y semanas previas) va en "Para repasar", con la etiqueta "Contenido previo" en el encabezado y una fila por unidad (nombre de la unidad a la izquierda, tarjetas del mismo tamaño a la derecha) con su progreso; una semana completa muestra un check. En móvil la unidad pasa arriba y las tarjetas se apilan. "Próximamente" sigue agrupado por unidad.
- **Portada:** deja claro que es el sitio de recursos de las ayudantías. A la izquierda, título ("Aprende a resolver problemas con lógica y código"), descripción, pasos de trabajo y progreso; a la derecha, "Empieza aquí" con Fundamentos y las semanas disponibles. Debajo, **Próximamente**: una tarjeta por unidad con "Ver más" para los temas. Lo mismo dentro del menú "Semanas".
- **Pie:** nombre de la ayudantía, ayudante y etiquetas (UTEQ, Facultad, Carrera, Paralelo, periodo).
- **Semana:** pasos Ejemplo, Preguntas, Problema 1, Problema 2 y Fin, en dos columnas.
  - Ejemplo: viñetas esenciales y ejemplo explicado en C# línea por línea.
  - Preguntas: opción múltiple una a una; el código de cada pregunta va en el panel derecho y la explicación aparece al responder.
  - Problemas: enunciado a la izquierda; pestañas Pistas, Casos de prueba y Solución a la derecha.
- **Fundamentos** (Unidad 1 resumida): cuatro temas; cada uno con viñetas y pestañas Ejemplo en C#, Pregunta rápida y Problema.
- **Móvil:** una columna; los enlaces pasan a una segunda fila de la barra.

## Elevation & Depth

Plano en reposo: borde de 1 px y capas tonales. La sombra solo aparece al pasar el cursor, con un pseudoelemento animado por `opacity`.

## Shapes

12 a 20 px en tarjetas y paneles; píldoras en pasos, botones, chips y etiquetas del pie.

## Components

- **Progreso:** botón "Lo resolví" en cada problema; las preguntas se marcan solas al terminar. Se guarda solo en el navegador (`localStorage`, con respaldo en memoria).
- **Movimiento (reglas de Kowalski):**
  - Solo `transform` y `opacity`; nunca `transition: all`; nada nace desde `scale(0)`.
  - Curva `cubic-bezier(0.23,1,0.32,1)`; interfaz entre 120 y 260 ms.
  - Cambio de paso con dirección; subrayado de pestañas con `scaleX`; paneles, pistas, explicaciones y "Ver más" con un fundido y 6 px de desplazamiento.
  - Opción incorrecta: sacudida breve. Marcar resuelto: rebote del check y del paso.
  - Portada: entrada escalonada con `@starting-style`. Botones: `:active` a `scale(.97)`.
  - Hover solo con `(hover:hover) and (pointer:fine)`. Con `prefers-reduced-motion` quedan solo los fundidos.

## Do's and Don'ts

- Sí: un problema por pantalla; pistas pedidas por el estudiante; casos de prueba verificados antes de publicar.
- Sí: C# corto, para leer y trazar.
- No: pseudocódigo en ejemplos; ejercicios que pidan dibujar diagramas de flujo.
- No: bloques largos de teoría a la vista; emojis como íconos; sombras duras; texto degradado.

## Decisiones vigentes
- Claro: arena (paper #e8dcc9) con tarjetas crema (#f7f1e6) y campos (#efe6d5) más oscuros que la tarjeta. Nunca blanco sobre blanco.
- Tema: solo claro y oscuro; sin elección sigue al sistema.
- Barra superior con la marca y la navegación; el ayudante aparece en el pie, en una línea discreta, junto a badges con acento.
- Portada: contenido hasta 1360 px, fila de tres fichas (ejemplo, preguntas, problemas) y tarjetas anchas.
- Fondo lateral: símbolos de código en tres capas (azul, naranja, celeste) y un resplandor suave, solo fuera de la columna central.
- "Lo resolví" vive dentro del problema (en Fundamentos, en la pestaña Problema). Cada problema tiene una caja "Tu código" que se guarda en el navegador.
- Los ejemplos usan nombres ficticios, nunca el del ayudante.

## Efectos de temporada

`assets/navidad.js` y `navidad.css` añaden luces bajo la barra superior y nieve ligera (canvas). Se activan solos del 1 de dic al 6 de ene (`?navidad=1` para probar fuera de fecha), respetan `prefers-reduced-motion`, se apagan con el botón de copo (o la tecla N en la presentación) y se cargan desde `app.js` y `slides.js`. Para quitarlos: borrar los dos archivos y la última línea de cada script.

## Pizarra en las presentaciones

Para sesiones presenciales donde se explica a mano sobre la proyección:

- **Tecla P:** tapa la diapositiva con un fondo claro liso (`.pizarra`, creado por `slides.js`). P, Esc o un clic vuelven a la diapositiva.
- **Diapositiva de ejemplo en la pizarra:** el enunciado va en una franja arriba (`.stm`) y debajo queda un recuadro claro (`.board`) con tres columnas guía (`.board.g3`) para resolverlo a mano antes de mostrar la solución. El recuadro es siempre claro, también en tema oscuro, para que se pueda escribir encima.
