---
name: Ayudantías de Algoritmos
description: Recursos de las ayudantías de cátedra de Algoritmos y Lógica de Programación (UTEQ). Ejemplo en C#, preguntas con opciones y problemas con pistas. Azul marino sobre blanco azulado.
colors:
  paper: "#f2f6fc"
  card: "#fcfeff"
  line: "#d3dbe8"
  ink: "#0f1e3b"
  muted: "#4a5872"
  primary: "#153780"
  primary-ink: "#ffffff"
  primary-soft: "#ddebfe"
  sun: "#f7cc4b"
  sun-soft: "#fff2bd"
  sun-ink: "#594414"
  warn: "#d55c13"
  ok-bg: "#d5f5da"
  ok-ink: "#1b552c"
  bad-bg: "#ffe2de"
  bad-ink: "#892122"
  dark-paper: "#050d1c"
  dark-card: "#0d182d"
  dark-line: "#22304a"
  dark-ink: "#eaeff5"
  dark-muted: "#a6b6cb"
  dark-primary: "#86bfff"
  dark-primary-soft: "#172a4e"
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

**North Star: "El taller de ideas".** Una mesa de trabajo limpia con aire de cuaderno: azul marino sobre fondos azulados muy claros. Cada semana sigue el mismo recorrido: un ejemplo en C#, preguntas con opciones y dos problemas (el segundo, más difícil). Sin diagramas de flujo para dibujar y sin pseudocódigo en los ejemplos.

## Colors

Azul marino (`primary`) sobre fondos azulados muy claros; en oscuro, azul cielo sobre azul noche. Selector de tema visible (Auto, Claro, Oscuro).

- **Azul marino:** acción y progreso (paso actual, botones, barras, subrayado de pestañas). Sobre azul marino va texto blanco; en oscuro, texto oscuro.
- **Amarillo:** solo pistas. **Verde y rojo suave:** solo respuestas correctas e incorrectas en las preguntas. **Naranja:** punto decorativo de la marca.
- Contraste de texto ≥ 4.5:1 en ambos temas.

**Regla Tool-Color.** El color indica función, no decora.

## Typography

Space Grotesk en títulos, Inter en el texto, JetBrains Mono solo para código y datos. Sin etiquetas pequeñas sobre títulos, salvo la etiqueta de contexto de la portada y los chips dentro de tarjetas.

## Layout

- **Barra superior fija:** logotipo con el nombre completo de la asignatura ("Algoritmos y Lógica de Programación · Ayudantías de cátedra"), enlace a Fundamentos, menú "Semanas", una insignia con las iniciales y el nombre del ayudante (Eduardo Reinoso) y el selector de tema.
- **Costados:** un fondo fijo de símbolos de código (llaves, `</>`, `if`, `==`, rombos de decisión) a baja opacidad, visible solo fuera de la columna central, para que los lados no se sientan vacíos en pantallas anchas.
- **Íconos:** solo SVG de trazo (sprite en cada página); nunca emojis. Se usan en pestañas, pasos, tarjetas, botones y respuestas.
- **Pestañas:** Pistas, Casos de prueba y Solución son una fila fija sin barra de desplazamiento.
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
- Sí: C# corto, para leer y trazar en papel.
- No: pseudocódigo en ejemplos; ejercicios que pidan dibujar diagramas de flujo; mencionar el editor de código.
- No: bloques largos de teoría a la vista; emojis como íconos; sombras duras; texto degradado.

## Ajustes de noviembre (v3)
- Claro más grisáceo: paper #e3eaf5, card #f8faff, field #e9eff9 (campos dentro de tarjetas), line #bac7dc. Nada de blanco sobre blanco.
- Tema: solo claro y oscuro (sin "sistema" en el selector; sin elección sigue al sistema).
- Barra superior sin nombre; el ayudante va en el pie con avatar ER, nombre grande y badges con acento (primary, sky, amber, green).
- Portada: contenido hasta 1360 px, fila de tres fichas (ejemplo, preguntas, problemas), tarjetas más anchas.
- Fondo lateral: tres capas de símbolos (azul, naranja, celeste) y resplandor suave, solo fuera de la columna central.
- "Lo resolví" solo dentro del problema (en Fundamentos, en la pestaña Problema).
- Los ejemplos usan nombres ficticios (Camila), nunca el del ayudante.
