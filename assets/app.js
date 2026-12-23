/* Ayudantías de Algoritmos — datos del curso, barra superior, tema, progreso, cronograma, pasos, preguntas y editor.
   Para publicar una semana: crear semana-NN/index.html y, en WEEKS, poner ready:1 y total (preguntas + problemas); slides:1 si tiene clase/.
   Tipos de actividad (act): ev = evaluación (destacada); ta = tarea, pr = práctica, ej = ejercicios, di = diagnóstico (en segundo plano).
   Para probar otra fecha: ?hoy=2027-01-12 */
(function () {
  var UNITS = [
    { n: 1, t: 'Conceptos y elementos básicos' }, { n: 2, t: 'Estructuras de control' }, { n: 3, t: 'Funciones' }, { n: 4, t: 'Arreglos' }
  ];
  var WEEKS = [
    { n: 1, u: 1, t: 'Resolución de problemas y algoritmos', d: 'Encuadre. Análisis, diseño y codificación. Diagramas de flujo y pruebas de escritorio.', act: [['di', 'Evaluación de diagnóstico']] },
    { n: 2, u: 1, t: 'Conceptos básicos del lenguaje', d: 'Operaciones, instrucciones y tipos de datos. Codificación, compilación y ejecución.', act: [['ta', 'Tarea 1: Estructuras secuenciales']] },
    { n: 3, u: 1, t: 'Evaluación de expresiones', d: 'Valor de los símbolos en un modelo algorítmico.', act: [['pr', 'Práctica 1: Evaluación de expresiones']] },
    { n: 4, u: 1, t: 'Técnicas de depuración', d: 'Tipos de errores, puntos de quiebre y corrección.', act: [['ev', 'Parcial 1']] },
    { n: 5, u: 2, t: 'Estructuras condicionales', act: [['ta', 'Tarea 2: Programa con estructuras de control']], ready: 1, total: 3 },
    { n: 6, u: 2, t: 'Estructuras repetitivas', act: [['pr', 'Práctica 2: Estructuras repetitivas']], ready: 1, total: 5, slides: 1 },
    { n: 7, u: 2, t: 'Estructuras combinadas', ready: 1, total: 3, slides: 1 },
    { n: 8, u: 2, t: 'Refuerzo de contenidos', d: 'En la ayudantía: repaso de for y do-while.', m: 'Repaso: for y do-while', ready: 1, total: 3, slides: 1 },
    { n: 9, u: 2, t: 'Ruptura de ciclos', d: 'En la ayudantía: preguntas para leer código.', m: 'Repaso: leer código', act: [['ev', 'Parcial 2'], ['ej', 'Ejercicios de refuerzo']], ready: 1, total: 2, slides: 1 },
    { n: 10, u: 3, t: 'Procedimientos y funciones', d: 'Principios y conceptos fundamentales.', act: [['ta', 'Tarea 3: Programas con funciones']] },
    { n: 11, u: 3, t: 'Parámetros y alcance de variables', act: [['pr', 'Práctica 3: Funciones']] },
    { n: 12, u: 3, t: 'Introducción a la recursividad', act: [['ev', 'Parcial 3']] },
    { n: 13, u: 4, t: 'Vectores', d: 'Arreglos unidimensionales.', act: [['ta', 'Tarea 4: Programas con arreglos']] },
    { n: 14, u: 4, t: 'Matrices', d: 'Arreglos bidimensionales.', act: [['pr', 'Práctica 4: Arreglos']] },
    { n: 15, u: 4, t: 'Caracteres y cadenas', act: [['ej', 'Ejercicios: operaciones con arreglos']] },
    { n: 16, u: 4, t: 'Registros', act: [['ev', 'Parcial 4']] },
    { n: 17, u: 4, t: 'Archivos de texto', d: 'Operaciones básicas.', act: [['ej', 'Ejercicios: operaciones con archivos']] },
    { n: 18, u: 4, t: 'Refuerzo de contenidos' }
  ];
  var FUND = { n: 0, total: 4 };
  var READY = WEEKS.filter(function (w) { return w.ready; });
  var S = document.currentScript.src, ROOT = S.slice(0, S.lastIndexOf('assets/'));
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>' +
    '<symbol id="i-redo" viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 6.3M20 4v7h-7"/></symbol>' +
    '<symbol id="i-copy" viewBox="0 0 24 24"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></symbol></defs></svg>');

  function I(n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function vh(s) { return '<span class="vh">' + s + '</span>'; }

  /* ---- Guardado en el navegador (con respaldo en memoria) ---- */
  function store(key) {
    var mem = null;
    return {
      get: function () { if (!mem) { try { mem = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { mem = {}; } } return mem; },
      save: function () { try { localStorage.setItem(key, JSON.stringify(mem)); return true; } catch (e) { return false; } }
    };
  }
  var PROG = store('aa-prog'), CODE = store('aa-code'), CASES = store('aa-casos'), QUIZ = store('aa-quiz'), TKEY = 'aa-tema';
  function done(n) { var p = PROG.get(), c = 0; for (var k in p) { if (p[k] && k.split('-')[0] == n) c++; } return c; }

  /* ---- Fechas: la semana 1 empezó el lunes 26 oct 2026 ---- */
  var MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  function dates(n) {
    var a = new Date(2026, 9, 26 + (n - 1) * 7), b = new Date(2026, 9, 32 + (n - 1) * 7);
    return a.getDate() + (a.getMonth() !== b.getMonth() ? ' ' + MES[a.getMonth()] : '') + ' – ' + b.getDate() + ' ' + MES[b.getMonth()];
  }
  var NOW = (function () {
    var q = /[?&]hoy=(\d{4})-(\d\d)-(\d\d)/.exec(location.search), t = q ? new Date(+q[1], q[2] - 1, +q[3]) : new Date();
    return Math.floor(Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(2026, 9, 26)) / 864e5) / 7) + 1;
  })();
  function evalOf(w) { var e = (w.act || []).filter(function (a) { return a[0] === 'ev'; })[0]; return e ? e[1] : ''; }
  function evChip(w) { var e = evalOf(w); return e ? '<span class="ev">' + I('flag') + 'Evaluación ' + esc(e) + '</span>' : ''; }
  function href(w) { return ROOT + 'semana-' + pad(w.n) + '/'; }

  /* ---- Tema ---- */
  var ICON = {
    light: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>'
  };
  var LABEL = { light: 'Claro', dark: 'Oscuro' };
  function currentMode() { var t = document.documentElement.dataset.theme; if (t === 'light' || t === 'dark') return t; return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function paintBar() { var m = $('meta[name="theme-color"]'); if (m) m.content = currentMode() === 'dark' ? '#040a14' : '#e8dcc9'; }
  function setMode(m) {
    document.documentElement.dataset.theme = m;
    try { localStorage.setItem(TKEY, m); } catch (e) {}
    $$('.theme button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === m); });
    var f = document.activeElement; if (f && f.closest('.theme') && !f.offsetParent) $('.theme button[aria-pressed="false"]').focus();
    paintBar();
  }
  paintBar();

  /* ---- Fondo decorativo en los costados ---- */
  (function () {
    var NS = 'http://www.w3.org/2000/svg';
    var T = function (x, y, t, r, fs) { return '<text x="' + x + '" y="' + y + '"' + (fs ? ' font-size="' + fs + '"' : '') + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + '>' + t + '</text>'; };
    var svg = '<svg class="bg-deco" aria-hidden="true" xmlns="' + NS + '"><defs>' +
      '<pattern id="gp1" width="280" height="260" patternUnits="userSpaceOnUse"><g class="g1" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700">' +
      T(20, 50, '{ }', 0, 28) + T(130, 38, '&lt;/&gt;', -8) + T(214, 112, 'if', 0, 26) + T(34, 146, '==', 6) + T(150, 176, 'for', -5, 20) + T(70, 96, '( )') + T(220, 226, '[ ]', 4) + T(96, 236, ';', 0, 30) + T(236, 40, '&amp;&amp;', 8, 18) + '</g>' +
      '<g class="g2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M150 84l22 17-22 17-22-17z"/><rect x="18" y="192" width="44" height="28" rx="7"/><path d="M200 150h34m-10-10l10 10-10 10"/><circle cx="262" cy="190" r="9"/></g>' +
      '<g class="g3" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="16" font-weight="600">' + T(88, 140, '0101', 0) + T(18, 100, 'int', -4) + T(180, 250, 'while', 6) + T(250, 80, '%', 0, 24) + T(110, 206, '=&gt;', -6) + '</g>' +
      '</pattern></defs><rect width="100%" height="100%" fill="url(#gp1)"/></svg>';
    document.body.insertAdjacentHTML('afterbegin', '<div class="bg-glow" aria-hidden="true"></div>' + svg);
  })();

  /* ---- Barra superior ---- */
  var top = document.getElementById('top');
  var cur = document.body.dataset.week !== undefined ? +document.body.dataset.week : -1;
  if (top) (function () {
    var cron = document.body.dataset.page === 'cron';
    var h = '<button type="button" class="menu-btn" aria-label="Menú" aria-expanded="false" aria-controls="nav">' + I('menu') + '<span>Menú</span></button>' +
      '<nav class="links" id="nav" aria-label="Principal">' +
      '<a class="lnk" href="' + ROOT + 'cronograma/"' + (cron ? ' aria-current="page"' : '') + '>Cronograma</a>' +
      '<a class="lnk" href="' + ROOT + 'fundamentos/"' + (cur === 0 ? ' aria-current="page"' : '') + '>Fundamentos <small data-nav="0"></small></a>' +
      '<div class="dd"><button type="button" class="lnk dd-btn" aria-expanded="false" aria-controls="dd-panel">Semanas ' + I('chev') + '</button><div class="dd-panel" id="dd-panel" hidden><ul>' +
      READY.map(function (w) { return '<li><a href="' + href(w) + '"' + (w.n === cur ? ' aria-current="page"' : '') + '><span>Semana ' + w.n + ' · ' + esc(w.m || w.t) + '</span><small data-nav="' + w.n + '"></small></a></li>'; }).join('') +
      '</ul></div></div></nav><div class="theme" role="group" aria-label="Tema de color">' +
      ['light', 'dark'].map(function (m) { return '<button type="button" data-mode="' + m + '" title="' + LABEL[m] + '" aria-label="Tema: ' + LABEL[m] + '" aria-pressed="' + (currentMode() === m) + '">' + ICON[m] + '</button>'; }).join('') + '</div>';
    top.insertAdjacentHTML('beforeend', h);
    $('.theme', top).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.mode); });
    var btn = $('.dd-btn', top), panel = $('.dd-panel', top), mb = $('.menu-btn', top), nv = $('.links', top);
    function dd(o) { panel.hidden = !o; btn.setAttribute('aria-expanded', o); }
    function menu(o) { nv.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); }
    btn.addEventListener('click', function () { dd(panel.hidden); });
    mb.addEventListener('click', function () { menu(!nv.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) dd(false); if (!top.contains(e.target)) menu(false); });
    top.addEventListener('focusout', function (e) { if (e.relatedTarget && !$('.dd', top).contains(e.relatedTarget)) dd(false); if (e.relatedTarget && !top.contains(e.relatedTarget)) menu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!panel.hidden) { dd(false); btn.focus(); }
      if (nv.classList.contains('open')) { menu(false); mb.focus(); }
    });
  })();

  /* ---- Progreso ---- */
  function refresh() {
    var p = PROG.get();
    $$('.done-btn').forEach(function (b) { var on = !!p[b.dataset.done]; b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Resuelto' : 'Lo resolví'; });
    $$('.pill[data-sid]').forEach(function (b) {
      var on = !!p[b.dataset.sid], v = $('.vh', b); b.classList.toggle('solved', on);
      if (on && !v) b.insertAdjacentHTML('beforeend', vh(' (resuelto)')); else if (!on && v) v.remove();
    });
    var pr = document.getElementById('prog');
    if (pr && cur >= 0) { var t = +document.body.dataset.total, d0 = done(cur); $('b', pr).textContent = d0; $('.bar', pr).style.setProperty('--p', t ? d0 / t : 0); }
    var D = 0, T = 0;
    [FUND].concat(READY).forEach(function (w) {
      var d = done(w.n); D += d; T += w.total;
      $$('[data-nav="' + w.n + '"]').forEach(function (e) { e.innerHTML = d + '/' + w.total + vh(' resueltos'); });
      $$('[data-count="' + w.n + '"]').forEach(function (e) { e.textContent = d + '/' + w.total; var c = e.closest('.mat'); if (c) c.classList.toggle('full', d >= w.total); });
      $$('[data-card="' + w.n + '"]').forEach(function (e) { e.style.setProperty('--p', d / w.total); });
    });
    var tt = document.getElementById('total');
    if (tt) { $('b', tt).textContent = D; $('.tt', tt).textContent = T; $('.bar', tt).style.setProperty('--p', T ? D / T : 0); }
  }
  function mark(id, on) {
    PROG.get()[id] = on; PROG.save(); refresh();
    var pl = $('.pill[data-sid="' + id + '"]');
    if (pl && on) { pl.classList.remove('pop'); void pl.offsetWidth; pl.classList.add('pop'); }
  }

  /* ---- Portada ---- */
  var nowBox = document.getElementById('now');
  if (nowBox) (function () {
    var live = NOW >= 1 && NOW <= 18, w = live ? WEEKS[NOW - 1] : null;
    var last = READY.filter(function (r) { return r.n <= Math.max(NOW, 1); }).pop() || READY[0];
    var mat = w && w.ready ? w : last, own = w === mat;
    var h = '<div class="now-top">' + (w ? '<span class="now-chip">Esta semana</span><span>' + dates(w.n) + '</span>' : '<span class="now-chip">' + (NOW < 1 ? 'Próximo inicio' : 'Curso finalizado') + '</span>') + '</div>';
    h += w ? '<h2>Semana ' + w.n + '</h2><p class="now-t">' + esc(w.t) + '</p>' + evChip(w) : '<h2>Material de repaso</h2>';
    h += '<div class="now-mat"><p>' + (own ? 'Material de la semana' : 'Material más reciente: <b>Semana ' + mat.n + '</b>, ' + esc((mat.m || mat.t).replace(/^Repaso: /, 'repaso de '))) + ' <span class="now-cnt"><b data-count="' + mat.n + '"></b> resueltos</span></p>' +
      '<div class="now-act"><a class="btn inv" href="' + href(mat) + '">Practicar' + I('arrow-r') + '</a>' + (mat.slides ? '<a class="btn line" href="' + href(mat) + 'clase/">' + I('book') + 'Diapositivas</a>' : '') + '</div></div>';
    nowBox.innerHTML = h;

    var nx = WEEKS.filter(function (x) { return x.n > NOW; }), show = nx.slice(0, 3), ne = nx.filter(evalOf)[0];
    if (ne && show.indexOf(ne) < 0) show[2] = ne;
    if (!show.length) document.getElementById('next-weeks').closest('.sec').hidden = true;
    document.getElementById('next-weeks').innerHTML = show.map(function (x) {
      return '<li><a href="cronograma/#semana-' + x.n + '"' + (evalOf(x) ? ' class="has-ev"' : '') + '><small>Semana ' + x.n + ' · ' + dates(x.n) + '</small><b>' + esc(x.t) + '</b>' + (evChip(x) || (x.act ? '<span class="minor">' + esc(x.act[0][1]) + '</span>' : '')) + '</a></li>';
    }).join('');

    function card(url, name, sub, n, total, slides) {
      return '<div class="mat"><div class="mat-top"><h3><a href="' + url + '">' + name + '</a></h3><span class="mat-c"><span data-count="' + n + '"></span>' + I('check') + '</span></div><p>' + sub + '</p>' +
        (slides ? '<a class="mat-sl" href="' + url + 'clase/">' + I('book') + 'Diapositivas' + vh(' de la ' + name.toLowerCase()) + '</a>' : '') + '<span class="bar" data-card="' + n + '"><i></i></span></div>';
    }
    document.getElementById('material').innerHTML = READY.slice().reverse().map(function (r) { return card(href(r), 'Semana ' + r.n, esc(r.m || r.t), r.n, r.total, r.slides); }).join('') +
      card(ROOT + 'fundamentos/', 'Fundamentos', 'Lo esencial de las semanas 1 a 4', 0, FUND.total);
  })();

  /* ---- Cronograma ---- */
  var cronBox = document.getElementById('cron');
  if (cronBox) (function () {
    function when(n) { return n < NOW ? 'Realizada' : n === NOW ? 'Esta semana' : n === NOW + 1 ? 'Próxima semana' : 'En ' + (n - NOW) + ' semanas'; }
    document.getElementById('track').innerHTML = WEEKS.map(function (w) {
      var e = evalOf(w);
      return '<a href="#semana-' + w.n + '" class="u' + w.u + (e ? ' ev-c' : '') + (w.n < NOW ? ' past' : '') + '"' + (w.n === NOW ? ' aria-current="date"' : '') + '>' + vh('Semana ') + w.n + (e ? I('flag') + vh(', evaluación ' + e) : '') + '</a>';
    }).join('');
    document.getElementById('evals').innerHTML = WEEKS.filter(evalOf).map(function (w) {
      return '<li class="' + (w.n < NOW ? 'past' : w.n === NOW ? 'cur' : '') + '"><a href="#semana-' + w.n + '"><b>' + evalOf(w) + '</b><span>Semana ' + w.n + ' · ' + dates(w.n) + '</span><small>' + when(w.n) + '</small></a></li>';
    }).join('');
    cronBox.innerHTML = UNITS.map(function (u) {
      return '<section class="cu" aria-labelledby="u' + u.n + '"><h3 id="u' + u.n + '">Unidad ' + u.n + '<small>' + esc(u.t) + '</small></h3><ol>' + WEEKS.filter(function (w) { return w.u === u.n; }).map(function (w) {
        var isNow = w.n === NOW, link = w.ready ? [href(w), 'Practicar'] : w.u === 1 ? [ROOT + 'fundamentos/', 'Fundamentos'] : null;
        var minor = (w.act || []).filter(function (a) { return a[0] !== 'ev'; });
        return '<li id="semana-' + w.n + '" tabindex="-1" class="cw' + (isNow ? ' cur' : '') + (evalOf(w) ? ' has-ev' : '') + '"' + (isNow ? ' aria-current="date"' : '') + '>' +
          '<div class="cw-n"><b>' + vh('Semana ') + w.n + '</b><span>' + dates(w.n) + '</span></div>' +
          '<div class="cw-t">' + (isNow ? '<span class="now-chip">Esta semana</span>' : '') + '<h4>' + esc(w.t) + '</h4>' + (w.d ? '<p>' + esc(w.d) + '</p>' : '') + '</div>' +
          '<div class="cw-a">' + evChip(w) + minor.map(function (a) { return '<span class="minor">' + esc(a[1]) + '</span>'; }).join('') + '</div>' +
          '<div class="cw-l">' + (link ? '<a href="' + link[0] + '">' + link[1] + vh(w.ready ? ' semana ' + w.n : ' (semana ' + w.n + ')') + '</a>' : '') + (w.slides ? '<a href="' + href(w) + 'clase/">Diapositivas' + vh(' semana ' + w.n) + '</a>' : '') + '</div></li>';
      }).join('') + '</ol></section>';
    }).join('');
    var tn = document.getElementById('to-now');
    if (NOW >= 1 && NOW <= 18) { tn.hidden = false; tn.href = '#semana-' + NOW; }
    if (/^#semana-\d+$/.test(location.hash)) { var tgt = $(location.hash); if (tgt) requestAnimationFrame(function () { tgt.scrollIntoView(); }); }
  })();

  /* ---- Resaltado de C# en los ejemplos (solo lectura) ---- */
  var TOK = /(\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(int|double|bool|string|char|decimal|void|new|true|false|if|else|for|while|do|switch|case|default|break|continue|return|static|using|class|const|var)\b|\b(Console|Random|DateTime|Math|Convert)\b|\b(\d+(?:\.\d+)?)\b/g;
  $$('pre code').forEach(function (c) {
    if (c.children.length) return;
    var s = c.textContent, out = '', at = 0, m; TOK.lastIndex = 0;
    while ((m = TOK.exec(s))) { out += esc(s.slice(at, m.index)) + '<span class="k' + (m[1] ? 1 : m[2] ? 2 : m[3] ? 3 : m[4] ? 4 : 5) + '">' + esc(m[0]) + '</span>'; at = m.index + m[0].length; }
    c.innerHTML = out + esc(s.slice(at));
  });

  /* ---- Editor: números de línea, sangría, símbolos y guardado ---- */
  function put(t, s) { t.focus(); var ok = false; try { ok = document.execCommand('insertText', false, s); } catch (e) {} if (!ok) { t.setRangeText(s, t.selectionStart, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input', { bubbles: true })); } }
  function lineStart(t) { return t.value.lastIndexOf('\n', t.selectionStart - 1) + 1; }
  function indent(t, back) {
    var a = lineStart(t), s = t.selectionStart, e = t.selectionEnd, multi = t.value.slice(s, e).indexOf('\n') >= 0;
    if (!back && !multi) return put(t, '    ');
    var stop = e > s && t.value[e - 1] === '\n' ? e - 1 : e, end = t.value.indexOf('\n', stop); if (end < 0) end = t.value.length;
    var old = t.value.slice(a, end), nw = old.split('\n').map(function (l) { return back ? l.replace(/^( {1,4}|\t)/, '') : l ? '    ' + l : l; }).join('\n');
    if (old === nw) return;
    t.setSelectionRange(a, end);
    if (nw) put(t, nw); else { t.setRangeText('', a, end, 'end'); t.dispatchEvent(new Event('input', { bubbles: true })); }
    if (multi) t.setSelectionRange(a, a + nw.length); else { var p = Math.max(a, s - (old.length - nw.length)); t.setSelectionRange(p, p); }
  }
  $$('.code-in').forEach(function (t, i) {
    var note = t.nextElementSibling, id = t.dataset.code, esca = false, tm;
    var box = document.createElement('div'); box.className = 'ed';
    box.innerHTML = '<div class="ed-bar"><span class="ed-st" role="status"></span><button type="button" data-ed="copy">' + I('copy') + '<span>Copiar</span></button><button type="button" data-ed="clear">' + I('x') + '<span>Borrar</span></button></div><div class="ed-in"><div class="ed-ln" aria-hidden="true"></div></div>' +
      '<div class="ed-keys" role="group" aria-label="Símbolos">' + ['{', '}', '(', ')', ';', '"', '=', '<', '>', '+', '&&', '||'].map(function (k) { return '<button type="button" data-key="' + (k === '"' ? '&quot;' : k) + '">' + esc(k) + '</button>'; }).join('') + '<button type="button" data-key="tab">Sangría</button></div>';
    t.parentNode.insertBefore(box, t); $('.ed-in', box).appendChild(t); t.removeAttribute('rows'); t.setAttribute('wrap', 'off');
    if (note && note.classList.contains('code-save')) { note.id = 'ed-h' + i; note.textContent = 'Se guarda solo en este navegador. Tab agrega sangría; para salir del editor con el teclado, pulsa Esc y luego Tab.'; t.setAttribute('aria-describedby', note.id); }
    var minL = matchMedia('(min-width:1000px)').matches && !$('.cases', t.closest('.pane')) ? 17 : 9, ln = $('.ed-ln', box), st = $('.ed-st', box), clr = $('[data-ed="clear"]', box), undo = null;
    if (CODE.get()[id]) t.value = CODE.get()[id];
    function size() { var n = t.value.split('\n').length, o = ''; for (var k = 1; k <= Math.max(n, minL); k++) o += (k > 1 ? '\n' : '') + k; ln.textContent = o; }
    function setUndo(v) { undo = v; $('span', clr).textContent = v === null ? 'Borrar' : 'Deshacer'; $('use', clr).setAttribute('href', v === null ? '#i-x' : '#i-redo'); }
    size();
    t.addEventListener('input', function () {
      size(); if (undo !== null && t.value) setUndo(null);
      CODE.get()[id] = t.value; var ok = CODE.save(); clearTimeout(tm); tm = setTimeout(function () { st.textContent = ok ? 'Guardado' : 'No se pudo guardar'; }, 600); st.textContent = '';
    });
    t.addEventListener('keydown', function (e) {
      if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { esca = true; return; }
      if (e.key === 'Tab') { if (esca) { esca = false; return; } e.preventDefault(); indent(t, e.shiftKey); return; }
      if (e.key !== 'Shift') esca = false;
      var a = lineStart(t), before = t.value.slice(a, t.selectionStart), ws = /^[ \t]*/.exec(before)[0];
      if (e.key === 'Enter') {
        e.preventDefault(); var open = /\{\s*$/.test(before), close = open && t.value[t.selectionEnd] === '}';
        put(t, '\n' + ws + (open ? '    ' : '') + (close ? '\n' + ws : ''));
        if (close) { var p = t.selectionStart - ws.length - 1; t.setSelectionRange(p, p); }
      } else if (e.key === '}' && before && !before.trim() && t.selectionStart === t.selectionEnd) { e.preventDefault(); t.setSelectionRange(Math.max(a, t.selectionStart - 4), t.selectionStart); put(t, '}'); }
    });
    t.addEventListener('blur', function () { esca = false; });
    box.addEventListener('pointerdown', function (e) { if (e.target.closest('[data-key]')) e.preventDefault(); });
    box.addEventListener('click', function (e) {
      var k = e.target.closest('[data-key]'), b = e.target.closest('[data-ed]');
      if (k) { if (k.dataset.key === 'tab') indent(t); else put(t, k.dataset.key); return; }
      if (!b) return;
      if (b.dataset.ed === 'copy') {
        if (!t.value) { st.textContent = 'No hay código que copiar'; return; }
        var ok = function () { st.textContent = 'Copiado'; }, old = function () { t.select(); st.textContent = document.execCommand('copy') ? 'Copiado' : 'Copia con Ctrl + C'; };
        if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(ok, old); else old();
      } else {
        var v = undo; if (v === null && !t.value) return;
        var keep = v === null ? t.value : null;
        t.value = v === null ? '' : v; t.dispatchEvent(new Event('input', { bubbles: true })); setUndo(keep);
        clearTimeout(tm); st.textContent = v === null ? 'Código borrado' : 'Código recuperado';
      }
    });
  });

  /* ---- Casos de prueba: se marcan los que pasan ---- */
  $$('.cases').forEach(function (box) {
    var id = box.dataset.cases, rows = $$('tr', box).slice(1), tip = document.createElement('p');
    tip.className = 'cases-tip'; tip.setAttribute('role', 'status'); $('.tbl', box).insertAdjacentElement('afterend', tip);
    $('tr', box).insertAdjacentHTML('afterbegin', '<th scope="col">Pasa</th>');
    rows.forEach(function (r, i) {
      r.insertAdjacentHTML('afterbegin', '<td class="ck"><label><input type="checkbox" value="' + i + '">' + vh('El caso ' + (i + 1) + ' pasa') + '</label></td>');
      $('input', r).checked = (CASES.get()[id] || []).indexOf(i) >= 0;
    });
    function paint() {
      var n = 0; rows.forEach(function (r) { var c = $('input', r).checked; r.classList.toggle('pass', c); if (c) n++; });
      tip.textContent = n === rows.length ? 'Pasan todos los casos. Ya puedes marcarlo como resuelto.' : n + ' de ' + rows.length + ' casos pasan.';
      var b = $('.done-btn[data-done="' + id + '"]'); if (b) b.classList.toggle('hot', n === rows.length);
    }
    box.addEventListener('change', function () { CASES.get()[id] = rows.map(function (r, i) { return $('input', r).checked ? i : -1; }).filter(function (i) { return i >= 0; }); CASES.save(); paint(); });
    paint();
  });

  /* ---- Mi código junto a la solución ---- */
  function syncMine(pane) {
    var body = $('.reveal-body', pane), step = pane.closest('.step'), src = step && $('.code-in', step); if (!body || !src) return;
    var d = $('.mine', body); if (!d) { d = document.createElement('details'); d.className = 'mine'; d.innerHTML = '<summary>Ver mi código para comparar</summary><pre tabindex="0" role="group" aria-label="Mi código"><code></code></pre>'; body.insertBefore(d, body.firstChild); }
    d.hidden = !src.value.trim(); $('code', d).textContent = src.value;
  }

  /* ---- Pasos de una semana ---- */
  var steps = $$('.step'), pills = $$('.pill[data-go]'), curStep = 0;
  function focusOn(el) { if (!el) return; if (!el.hasAttribute('tabindex')) el.tabIndex = -1; el.focus({ preventScroll: true }); }
  /* El código que se desplaza a los lados se puede recorrer con el teclado; el enunciado queda fijo solo si cabe en la ventana. */
  function fit() {
    $$('pre, .tbl').forEach(function (p) {
      if (!p.offsetParent || p.closest('.mine')) return;
      if (p.scrollWidth > p.clientWidth + 1) { p.tabIndex = 0; p.setAttribute('role', 'group'); p.setAttribute('aria-label', p.tagName === 'PRE' ? 'Código, desplazable' : 'Tabla, desplazable'); }
      else { p.removeAttribute('tabindex'); p.removeAttribute('role'); p.removeAttribute('aria-label'); }
    });
    var a = $('.step.active'), pb = a && $('.prob', a); if (pb && $('.code-in', a)) a.classList.toggle('fits', pb.offsetHeight < innerHeight - 110);
  }
  function show(i, dir, user) {
    i = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach(function (s, k) { s.classList.toggle('active', k === i); });
    steps[i].dataset.dir = dir || (i < curStep ? 'prev' : 'next');
    pills.forEach(function (p, q) { if (q === i) p.setAttribute('aria-current', 'step'); else p.removeAttribute('aria-current'); });
    curStep = i;
    var pv = document.getElementById('prev'), nx = document.getElementById('next');
    pv.style.visibility = i === 0 ? 'hidden' : ''; nx.style.visibility = i === steps.length - 1 ? 'hidden' : '';
    if (pills[i + 1]) nx.innerHTML = 'Siguiente' + (/^\d+$/.test($('span', pills[i + 1]).textContent) ? '' : '<span class="nx-n">: ' + esc($('span', pills[i + 1]).textContent) + '</span>') + I('arrow-r');
    try { history.replaceState(null, '', '#' + i); } catch (e) {}
    var bar = $('.stepper'); if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = pills[i].offsetLeft - bar.offsetLeft - 60;
    if (user) {
      focusOn($('h2, .qtext', steps[i]));
      var y = bar.getBoundingClientRect().top + scrollY - (top ? top.offsetHeight : 0) - 24; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' });
    }
    fit();
  }
  function selectTab(tab, focus) {
    $$('.tab', tab.parentNode).forEach(function (t) { var on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; });
    var stp = tab.closest('.step');
    if (stp) { var key = tab.id.split('-').pop(); $$('[data-for-tab]', stp).forEach(function (n) { n.hidden = n.dataset.forTab !== key; }); }
    syncMine(document.getElementById(tab.getAttribute('aria-controls')));
    if (focus) tab.focus();
    fit();
  }

  /* ---- Preguntas de opción múltiple ---- */
  function qid(quiz) { return quiz.dataset.doneId || quiz.closest('.pane').id; }
  function qPass(n) { return Math.ceil(n * 0.75); }
  function qShow(quiz, i, user) {
    var step = quiz.closest('.step'), qs = $$('.q', quiz);
    qs.forEach(function (q, k) { q.hidden = k !== i; });
    $$('.ctx-code', step).forEach(function (c, k) { c.hidden = k !== i; });
    if (quiz.dataset.doneId) { $('.qn', step).textContent = i + 1; $$('.qdots button', step).forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
    qFoot(quiz); if (user) { focusOn($('.qtext', qs[i])); if (qs[i].getBoundingClientRect().top < 80) steps[curStep].scrollIntoView(); } fit();
  }
  function qFoot(quiz) {
    var qs = $$('.q', quiz), i = qs.findIndex(function (q) { return !q.hidden; }), ans = qs.filter(function (q) { return q.classList.contains('answered'); }).length, all = ans === qs.length;
    var nx = $('.qnext', quiz), sc = $('.score', quiz), rt = $('.retry', quiz);
    if (nx) nx.hidden = !(qs[i].classList.contains('answered') && !all);
    if (rt) rt.hidden = !all;
    if (sc) {
      sc.hidden = !all;
      if (all) { var r = $$('.q.got', quiz).length, need = qPass(qs.length); sc.textContent = 'Acertaste ' + r + ' de ' + qs.length + '.' + (r >= need ? '' : ' Con ' + need + ' se marca como resuelta.'); }
    }
  }
  function paintAnswer(q, k) {
    var opts = $$('.opt', q), good = opts[k].dataset.ok === '1', step = q.closest('.step'), quiz = q.closest('[data-quiz]');
    q.classList.add('answered'); q.classList.toggle('got', good);
    opts.forEach(function (o, j) {
      o.disabled = true; var t = '';
      if (o.dataset.ok === '1') { o.classList.add('right'); t = ' (respuesta correcta)'; } else if (j === k) { o.classList.add('wrong'); t = ' (tu respuesta, incorrecta)'; }
      if (t) o.insertAdjacentHTML('beforeend', vh(t));
    });
    var why = $('.why', q); why.hidden = false; $('.verdict', why).textContent = good ? 'Correcto.' : 'No exactamente.';
    if (quiz.dataset.doneId) { var d = $$('.qdots button', step)[+q.dataset.i]; d.className = good ? 'ok' : 'bad'; $('.vh', d).textContent = good ? ', correcta' : ', incorrecta'; }
  }
  function onOption(opt) {
    var q = opt.closest('.q'); if (q.classList.contains('answered')) return;
    var quiz = q.closest('[data-quiz]'), k = $$('.opt', q).indexOf(opt), id = qid(quiz), a = QUIZ.get()[id] || (QUIZ.get()[id] = {});
    a[q.dataset.i] = k; QUIZ.save(); paintAnswer(q, k); qFoot(quiz);
    var n = $$('.q', quiz).length; if (quiz.dataset.doneId && $$('.q.answered', quiz).length === n && $$('.q.got', quiz).length >= qPass(n)) mark(quiz.dataset.doneId, true);
    var why = $('.why', q); focusOn(why); why.scrollIntoView({ block: 'nearest' });
  }
  function qReset(quiz) {
    delete QUIZ.get()[qid(quiz)]; QUIZ.save();
    $$('.q', quiz).forEach(function (q) { q.classList.remove('answered', 'got'); $('.why', q).hidden = true; $$('.opt', q).forEach(function (o) { o.disabled = false; o.classList.remove('right', 'wrong'); var v = $('.vh', o); if (v) v.remove(); }); });
    $$('.qdots button', quiz.closest('.step')).forEach(function (b) { b.className = ''; $('.vh', b).textContent = ''; });
    qShow(quiz, 0, true);
  }
  $$('[data-quiz]').forEach(function (quiz) {
    var step = quiz.closest('.step'), qs = $$('.q', quiz), a = QUIZ.get()[qid(quiz)] || {}, ctl = $('.qctl', quiz);
    var dots = $('.qdots', step);
    if (dots && quiz.dataset.doneId) dots.innerHTML = qs.map(function (q, i) { return '<button type="button" data-q="' + i + '">' + vh('Pregunta ') + (i + 1) + '<span class="vh"></span></button>'; }).join('');
    if (!ctl) { ctl = document.createElement('div'); ctl.className = 'qctl'; quiz.appendChild(ctl); }
    ctl.insertAdjacentHTML('beforeend', '<button type="button" class="btn ghost retry" hidden>' + I('redo') + 'Reintentar</button>');
    qs.forEach(function (q, i) { if (a[i] !== undefined && $$('.opt', q)[a[i]]) paintAnswer(q, a[i]); });
    var first = qs.findIndex(function (q) { return !q.classList.contains('answered'); });
    qShow(quiz, first < 0 ? 0 : first);
  });

  document.addEventListener('click', function (e) {
    var t = e.target, b;
    if ((b = t.closest('.done-btn'))) mark(b.dataset.done, !PROG.get()[b.dataset.done]);
    else if ((b = t.closest('.pill[data-go]'))) show(+b.dataset.go, null, true);
    else if ((b = t.closest('.tab'))) selectTab(b);
    else if ((b = t.closest('.opt'))) onOption(b);
    else if ((b = t.closest('.qdots button'))) qShow($('[data-quiz]', b.closest('.step')), +b.dataset.q, true);
    else if ((b = t.closest('.retry'))) qReset(b.closest('[data-quiz]'));
    else if ((b = t.closest('.qnext'))) {
      var quiz = b.closest('[data-quiz]'), qs = $$('.q', quiz), at = qs.findIndex(function (q) { return !q.hidden; });
      for (var k = 1; k <= qs.length; k++) { var j = (at + k) % qs.length; if (!qs[j].classList.contains('answered')) { qShow(quiz, j, true); break; } }
    } else if ((b = t.closest('.more-hint'))) {
      var box = b.closest('.hints'), items = $$('li', box), n = items.filter(function (l) { return !l.hidden; }).length;
      items[n].hidden = false; $('.empty', box).hidden = true; focusOn(items[n]); n++;
      if (n >= items.length) b.hidden = true; else b.textContent = 'Pedir pista ' + (n + 1) + ' de ' + items.length;
    } else if ((b = t.closest('.reveal'))) {
      var pane = b.closest('.pane, .prob, .panel'), body = $('.reveal-body', pane); b.closest('.lock').hidden = true; body.hidden = false; syncMine(pane); focusOn(body); fit();
    }
  });
  if (steps.length) {
    var h0 = parseInt((location.hash || '').slice(1), 10);
    show(isNaN(h0) ? 0 : h0, 'next');
    document.getElementById('prev').addEventListener('click', function () { show(curStep - 1, 'prev', true); });
    document.getElementById('next').addEventListener('click', function () { show(curStep + 1, 'next', true); });
    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var t = e.target, d = e.key === 'ArrowRight' ? 1 : -1, tab = t.closest && t.closest('.tab');
      if (tab) { var list = $$('.tab', tab.parentNode); e.preventDefault(); selectTab(list[(list.indexOf(tab) + d + list.length) % list.length], true); return; }
      if (t.closest && t.closest('textarea, input, pre, .tbl, .topbar')) return;   // aquí las flechas mueven el cursor o el desplazamiento
      if (curStep + d >= 0 && curStep + d < steps.length) show(curStep + d, d > 0 ? 'next' : 'prev', true);
    });
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(fit, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }
  refresh();
})();

/* navidad: efectos de temporada (ver navidad.js) */
(function(){var s=document.currentScript||document.querySelector('script[src$="app.js"]');if(!s)return;var b=s.src.replace(/app\.js.*$/,'');var l=document.createElement('link');l.rel='stylesheet';l.href=b+'navidad.css';document.head.appendChild(l);var j=document.createElement('script');j.src=b+'navidad.js';document.body.appendChild(j);})();
