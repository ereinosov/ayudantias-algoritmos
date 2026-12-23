<a href="https://ereinosov.github.io/ayudantias-algoritmos/">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/portada-dark.svg">
  <img src="assets/readme/portada-light.svg" alt="Algoritmos y Lógica de Programación. Ayudantías de cátedra: ejemplos en C#, preguntas y problemas con pistas." width="100%">
</picture>
</a>

<div align="center">
<br>

<a href="https://ereinosov.github.io/ayudantias-algoritmos/"><img src="assets/readme/boton-sitio.svg" alt="Abrir el sitio" height="46"></a>&nbsp;&nbsp;<a href="https://ereinosov.github.io/ayudantias-algoritmos/cronograma/"><img src="assets/readme/boton-cronograma.svg" alt="Ver cronograma" height="46"></a>

<img src="assets/readme/dato-ayudante.svg" alt="Ayudante: Eduardo Reinoso" height="26">
<img src="assets/readme/dato-uteq.svg" alt="UTEQ, Facultad de Ciencias de la Computación" height="26">
<img src="assets/readme/dato-carrera.svg" alt="Carrera de Software" height="26">
<img src="assets/readme/dato-paralelo.svg" alt="Paralelo A" height="26">
<img src="assets/readme/dato-spa.svg" alt="SPA 2026-2027" height="26">

</div>

## Cómo funciona cada semana

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/recorrido-dark.svg">
  <img src="assets/readme/recorrido-light.svg" alt="Resumen con un ejemplo en C#, cuatro preguntas con explicación, problemas con pistas y casos de prueba, y comparación de soluciones." width="100%">
</picture>

<p></p>

<table>
  <tr>
    <td width="50%"><img src="assets/readme/captura-reto.png" alt="Un problema con sus casos de prueba a la izquierda y el editor de código a la derecha"></td>
    <td width="50%"><img src="assets/readme/captura-oscuro.png" alt="Pregunta de opción múltiple con su código, en tema oscuro"></td>
  </tr>
  <tr>
    <td valign="top"><b>Problemas.</b> Los casos de prueba quedan junto al enunciado y se marcan los que pasan. Las pistas salen de a una. El código se escribe en la página y se ejecuta en tu propio editor de C#.</td>
    <td valign="top"><b>Preguntas.</b> Cada respuesta trae su explicación. Se pueden reintentar y cuentan como resueltas con 3 aciertos de 4.</td>
  </tr>
</table>

El avance y el código se guardan solo en el navegador: sin cuentas ni instalación.

## Contenido

| Semana | Tema | Practicar | Diapositivas | Código en C# |
|:---:|---|:---:|:---:|:---:|
| 1 a 4 | Fundamentos | [Abrir](https://ereinosov.github.io/ayudantias-algoritmos/fundamentos/) | | |
| 5 | Estructuras condicionales | [Abrir](https://ereinosov.github.io/ayudantias-algoritmos/semana-05/) | | |
| 6 | Estructuras repetitivas | [Abrir](https://ereinosov.github.io/ayudantias-algoritmos/semana-06/) | [Ver](https://ereinosov.github.io/ayudantias-algoritmos/semana-06/clase/) | |
| 7 | Estructuras combinadas | [Abrir](https://ereinosov.github.io/ayudantias-algoritmos/semana-07/) | [Ver](https://ereinosov.github.io/ayudantias-algoritmos/semana-07/clase/) | [`semana7`](ejercicios/semana7) |
| 8 | Repaso: `for` y `do-while` | [Abrir](https://ereinosov.github.io/ayudantias-algoritmos/semana-08/) | [Ver](https://ereinosov.github.io/ayudantias-algoritmos/semana-08/clase/) | [`semana8`](ejercicios/semana8) |
| 9 | Repaso: leer código | [Abrir](https://ereinosov.github.io/ayudantias-algoritmos/semana-09/) | [Ver](https://ereinosov.github.io/ayudantias-algoritmos/semana-09/clase/) | [`semana9`](ejercicios/semana9) |

Las semanas 10 a 18 se publican a medida que avanza el curso.

## El semestre

<a href="https://ereinosov.github.io/ayudantias-algoritmos/cronograma/">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/semestre-dark.svg">
  <img src="assets/readme/semestre-light.svg" alt="Las 18 semanas agrupadas en cuatro unidades. Parcial 1 en la semana 4, Parcial 2 en la 9, Parcial 3 en la 12 y Parcial 4 en la 16." width="100%">
</picture>
</a>

El [cronograma](https://ereinosov.github.io/ayudantias-algoritmos/cronograma/) detalla fechas, temas y actividades de cada semana.

## Abrir en el celular

<table>
  <tr>
    <td width="190" align="center"><img src="assets/readme/qr.svg" alt="Código QR del sitio" width="165"></td>
    <td>Escanea el código o entra a<br><b><a href="https://ereinosov.github.io/ayudantias-algoritmos/">ereinosov.github.io/ayudantias-algoritmos</a></b><br><br>En pantallas táctiles, el editor muestra una fila con los símbolos de C#: <code>{ } ( ) ; &lt; &gt;</code></td>
  </tr>
</table>

## Para quien edite el sitio

Es un sitio estático en HTML, CSS y JavaScript, sin dependencias que instalar.

<details>
<summary><b>Ejecutarlo en tu computadora</b></summary>

<br>

Abre `index.html` en el navegador o usa un servidor local desde la carpeta del repositorio:

```bash
python -m http.server 8000
# Luego abre http://localhost:8000
```

</details>

<details>
<summary><b>Estructura del repositorio</b></summary>

<br>

```text
ayudantias-algoritmos/
├── index.html              Portada
├── cronograma/             Cronograma de las 18 semanas
├── fundamentos/            Unidad 1 resumida
├── semana-05/ … semana-09/ Una carpeta por semana
│   └── clase/              Diapositivas (desde la semana 6)
├── ejercicios/             Soluciones en C#, un archivo por problema
├── assets/
│   ├── style.css           Estilos y tema claro/oscuro
│   ├── app.js              Datos del curso, cronograma, preguntas, editor y progreso
│   ├── slides.css, slides.js   Presentaciones de clase
│   └── readme/             Imágenes de este archivo
└── DESIGN.md               Sistema de diseño
```

</details>

<details>
<summary><b>Publicar una semana nueva</b></summary>

<br>

1. Crea `semana-NN/index.html` a partir de la semana anterior y cambia `data-week` y `data-total`.
2. En `WEEKS`, dentro de `assets/app.js`, agrega a esa semana `ready: 1` y `total` (preguntas + problemas). Si tiene diapositivas, también `slides: 1`.
3. La portada, el menú y el cronograma se actualizan solos.

Colores, tipografía y componentes: [DESIGN.md](DESIGN.md).

</details>

---

<div align="center">
<sub>Algoritmos y Lógica de Programación · UTEQ · SPA 2026-2027 · <a href="LICENSE">Licencia MIT</a></sub>
</div>
