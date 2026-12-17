/* Ayudantías de Algoritmos — datos, barra superior, tema, progreso, pasos, pestañas y preguntas.
   Para publicar una semana: crear semana-NN/index.html y registrarla en newcontent.py/build.py (ready pasa a true). */
(function () {
  var DATA = {
 "fund": {
  "total": 4
 },
 "units": [
  {
   "u": "Unidad 2",
   "t": "Estructuras de control",
   "w": [
    {
     "n": 5,
     "t": "Estructuras condicionales",
     "f": "23 – 29 nov",
     "exam": false,
     "free": false,
     "ready": true,
     "total": 3
    },
    {
     "n": 6,
     "t": "Estructuras repetitivas",
     "f": "30 nov – 6 dic",
     "exam": false,
     "free": false,
     "ready": true,
     "total": 5
    },
    {
     "n": 7,
     "t": "Estructuras combinadas",
     "f": "7 – 13 dic",
     "exam": true,
     "free": false,
     "ready": true,
     "total": 3
    },
    {
     "n": 8,
     "t": "Repaso: for y do-while",
     "f": "14 – 20 dic",
     "exam": false,
     "free": true,
     "ready": true,
     "total": 3
    },
    {
     "n": 9,
     "t": "Ruptura de ciclos",
     "f": "21 – 27 dic",
     "exam": false,
     "free": false,
     "ready": false,
     "total": 0
    }
   ]
  },
  {
   "u": "Unidad 3",
   "t": "Funciones",
   "w": [
    {
     "n": 10,
     "t": "Procedimientos y funciones",
     "f": "28 dic – 3 ene",
     "exam": false,
     "free": false,
     "ready": false,
     "total": 0
    },
    {
     "n": 11,
     "t": "Parámetros y alcance de variables",
     "f": "4 – 10 ene",
     "exam": false,
     "free": false,
     "ready": false,
     "total": 0
    },
    {
     "n": 12,
     "t": "Introducción a la recursividad",
     "f": "11 – 17 ene",
     "exam": true,
     "free": false,
     "ready": false,
     "total": 0
    }
   ]
  },
  {
   "u": "Unidad 4",
   "t": "Arreglos",
   "w": [
    {
     "n": 13,
     "t": "Vectores",
     "f": "18 – 24 ene",
     "exam": false,
     "free": false,
     "ready": false,
     "total": 0
    },
    {
     "n": 14,
     "t": "Matrices",
     "f": "25 – 31 ene",
     "exam": false,
     "free": false,
     "ready": false,
     "total": 0
    },
    {
     "n": 15,
     "t": "Caracteres y cadenas",
     "f": "1 – 7 feb",
     "exam": false,
     "free": false,
     "ready": false,
     "total": 0
    },
    {
     "n": 16,
     "t": "Registros",
     "f": "8 – 14 feb",
     "exam": true,
     "free": false,
     "ready": false,
     "total": 0
    },
    {
     "n": 17,
     "t": "Archivos de texto",
     "f": "15 – 21 feb",
     "exam": false,
     "free": false,
     "ready": false,
     "total": 0
    },
    {
     "n": 18,
     "t": "Refuerzo libre",
     "f": "22 – 28 feb",
     "exam": false,
     "free": true,
     "ready": false,
     "total": 0
    }
   ]
  }
 ]
}, UNIDADES = DATA.units, FUND = DATA.fund;
  var S = document.currentScript.src, ROOT = S.slice(0, S.lastIndexOf('assets/'));
  var KEY = 'aa-prog', TKEY = 'aa-tema', mem = null;
  function I(n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function load() { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { mem = {}; } return mem; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
  function done(n) { var p = load(), c = 0; for (var k in p) { if (p[k] && k.split('-')[0] == n) c++; } return c; }

  /* ---- Agrupación: disponibles y próximamente ---- */
  var READY = [], SOON = [];
  UNIDADES.forEach(function (u) {
    var soon = [];
    u.w.forEach(function (w) { if (w.ready) READY.push({ u: u, w: w }); else soon.push(w); });
    if (soon.length) SOON.push({ u: u, w: soon });
  });
  function range(ws) { var a = ws[0].n, b = ws[ws.length - 1].n; return a === b ? 'Semana ' + a : 'Semanas ' + a + ' a ' + b; }
  function soonList(ws) {
    return '<ul class="more-list">' + ws.map(function (w) { return '<li><span>' + w.n + ' · ' + esc(w.t) + '</span><small>' + esc(w.f) + '</small></li>'; }).join('') + '</ul>';
  }
  function moreDetails(ws) { return '<details class="more"><summary><span class="m-open">Ver más</span><span class="m-close">Ver menos</span></summary>' + soonList(ws) + '</details>'; }

  /* ---- Tema: claro / oscuro (sin guardar nada, sigue al sistema hasta que se elige) ---- */
  var ICON = {
    light: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>'
  };
  var LABEL = { light: 'Claro', dark: 'Oscuro' };
  function currentMode() { var t = document.documentElement.dataset.theme; if (t === 'light' || t === 'dark') return t; return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function setMode(m) {
    document.documentElement.dataset.theme = m;
    try { localStorage.setItem(TKEY, m); } catch (e) {}
    var bs = document.querySelectorAll('.theme button');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].dataset.mode === m ? 'true' : 'false');
  }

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
  function buildTop() {
    var links = '<nav class="links" aria-label="Principal">' +
      '<a class="lnk" href="' + ROOT + 'fundamentos/"' + (cur === 0 ? ' aria-current="page"' : '') + '>Fundamentos <small data-nav="0">' + done(0) + '/' + FUND.total + '</small></a>' +
      '<div class="dd"><button type="button" class="lnk dd-btn" aria-expanded="false" aria-controls="dd-panel">Semanas ' + I('chev') + '</button><div class="dd-panel" id="dd-panel" hidden>';
    links += '<h3>Disponible</h3><ul>';
    READY.forEach(function (r) {
      var w = r.w;
      links += '<li><a href="' + ROOT + 'semana-' + pad(w.n) + '/"' + (w.n === cur ? ' aria-current="page"' : '') + '><span>' + w.n + ' · ' + esc(w.t) + '</span><small data-nav="' + w.n + '">' + done(w.n) + '/' + w.total + '</small></a></li>';
    });
    links += '</ul><h3>Próximamente</h3>';
    SOON.forEach(function (g) { links += '<div class="dd-soon"><p><b>' + range(g.w) + '</b> · ' + esc(g.u.t) + '</p>' + moreDetails(g.w) + '</div>'; });
    links += '</div></div></nav>';
    var th = '<div class="theme" role="group" aria-label="Tema de color">';
    ['light', 'dark'].forEach(function (m) {
      th += '<button type="button" data-mode="' + m + '" title="' + LABEL[m] + '" aria-label="Tema: ' + LABEL[m] + '" aria-pressed="' + (currentMode() === m) + '">' + ICON[m] + '</button>';
    });
    top.insertAdjacentHTML('beforeend', links + th + '</div>');
    top.querySelector('.theme').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.mode); });
    var btn = top.querySelector('.dd-btn'), panel = top.querySelector('.dd-panel');
    function closeDD() { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); var o = panel.hidden; panel.hidden = !o; btn.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function (e) { if (!panel.contains(e.target)) closeDD(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDD(); });
  }
  if (top) buildTop();

  /* ---- Progreso ---- */
  function refresh() {
    var p = load();
    var btns = document.querySelectorAll('.done-btn');
    for (var i = 0; i < btns.length; i++) {
      var id = btns[i].dataset.done, on = !!p[id];
      btns[i].setAttribute('aria-pressed', on);
      btns[i].querySelector('span').textContent = on ? 'Resuelto' : 'Lo resolví';
    }
    var pills = document.querySelectorAll('.pill[data-sid]');
    for (var j = 0; j < pills.length; j++) pills[j].classList.toggle('solved', !!p[pills[j].dataset.sid]);
    var pr = document.getElementById('prog');
    if (pr && cur >= 0) {
      var t = +document.body.dataset.total, d = done(cur);
      pr.querySelector('b').textContent = d;
      pr.querySelector('.bar').style.setProperty('--p', t ? d / t : 0);
    }
    var all = [{ n: 0, total: FUND.total }].concat(READY.map(function (r) { return r.w; }));
    var D = 0, T = 0;
    all.forEach(function (w) {
      var d = done(w.n); D += d; T += w.total;
      var el = document.querySelector('[data-nav="' + w.n + '"]'); if (el) el.textContent = d + '/' + w.total;
      var cc = document.querySelectorAll('[data-count="' + w.n + '"]'); for (var q = 0; q < cc.length; q++) { cc[q].textContent = d + '/' + w.total; var pcard = cc[q].closest('.prev-card'); if (pcard) pcard.classList.toggle('full', w.total > 0 && d >= w.total); }
      var pc = document.querySelectorAll('[data-card="' + w.n + '"]');
      for (var k = 0; k < pc.length; k++) pc[k].style.setProperty('--p', w.total ? d / w.total : 0);
    });
    var tt = document.getElementById('total');
    if (tt) { tt.querySelector('b').textContent = D; tt.querySelector('em').textContent = T; tt.querySelector('.bar').style.setProperty('--p', T ? D / T : 0); }
  }
  function mark(id, on) {
    var p = load(); p[id] = on; save(); refresh();
    var pl = document.querySelector('.pill[data-sid="' + id + '"]');
    if (pl && on) { pl.classList.remove('pop'); void pl.offsetWidth; pl.classList.add('pop'); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.done-btn'); if (b) mark(b.dataset.done, !load()[b.dataset.done]);
  });

  /* ---- Portada ---- */
  /* La semana en curso se calcula por fecha: la semana 1 empezó el 26 oct 2026. Si esa semana aún no está publicada, se destaca la última publicada. */
  var CLASE = { 6: 1, 7: 1, 8: 1 };
  var NOW = (function () {
    var t = new Date(), d = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.floor(Math.round((d - new Date(2026, 9, 26)) / 864e5) / 7) + 1;
  })();
  var CURRENT = null;
  READY.forEach(function (r) { if (r.w.n <= NOW) CURRENT = r; });
  if (!CURRENT) CURRENT = READY[READY.length - 1];
  var start = document.getElementById('start');
  if (start && CURRENT) {
    var cw = CURRENT.w, cn = pad(cw.n);
    var sh = '<a class="start-card now" style="--i:0" href="semana-' + cn + '/">' + I('code') +
      '<span class="tag">' + esc(CURRENT.u.u) + ' · ' + esc(cw.f) + '</span>' +
      '<span class="now-chip">Esta semana</span>' +
      '<b>Semana ' + cw.n + '</b><span class="desc">' + esc(cw.t) + '</span>' +
      '<span class="cnt"><b data-count="' + cw.n + '">' + done(cw.n) + '/' + cw.total + '</b> resueltos</span>' +
      '<span class="bar" data-card="' + cw.n + '"><i></i></span></a>';
    if (CLASE[cw.n]) sh += '<a class="start-card slim" style="--i:1" href="semana-' + cn + '/clase/">' + I('book') + '<b>Presentación de clase</b><span class="desc">Diapositivas de la ayudantía de esta semana</span></a>';
    start.innerHTML = sh;
  }
  var prev = document.getElementById('repaso');
  if (prev) {
    function card(href, name, sub, n, total) {
      return '<a class="prev-card" href="' + href + '"><span class="p-top"><b>' + name + '</b><span class="p-s"><span data-count="' + n + '">' + done(n) + '/' + total + '</span>' + I('check') + '</span></span><small>' + sub + '</small><span class="bar" data-card="' + n + '"><i></i></span></a>';
    }
    function group(i, u, t, cards) {
      return '<div class="prev-group" style="--i:' + i + '"><h3>' + esc(u) + '<small>' + esc(t) + '</small></h3><div class="prev-cards">' + cards + '</div></div>';
    }
    var g = group(0, 'Unidad 1', 'Conceptos y elementos básicos', card('fundamentos/', 'Fundamentos', 'Lo esencial de las semanas 1 a 4<span class="dt">Cuatro temas</span>', 0, FUND.total));
    UNIDADES.forEach(function (u, ui) {
      var items = READY.filter(function (r) { return r.u === u && (!CURRENT || r.w.n !== CURRENT.w.n); });
      if (!items.length) return;
      g += group(ui + 1, u.u, u.t, items.map(function (r) { return card('semana-' + pad(r.w.n) + '/', 'Semana ' + r.w.n, esc(r.w.t) + '<span class="dt">' + esc(r.w.f) + '</span>', r.w.n, r.w.total); }).join(''));
    });
    prev.innerHTML = g;
  }
  var soonBox = document.getElementById('soon');
  if (soonBox) {
    soonBox.innerHTML = SOON.map(function (g, i) {
      return '<div class="soon-card" style="--i:' + (i + 2) + '"><span class="chip soon">' + I('clock') + 'Próximamente</span><h3>' + range(g.w) + '</h3><p>' + esc(g.u.u) + ' · ' + esc(g.u.t) + '</p>' + moreDetails(g.w) + '</div>';
    }).join('');
  }

  /* ---- Código del estudiante (se guarda en este navegador) ---- */
  var CK = 'aa-code', cmem = null;
  function cload() { if (cmem) return cmem; try { cmem = JSON.parse(localStorage.getItem(CK)) || {}; } catch (e) { cmem = {}; } return cmem; }
  var boxes = document.querySelectorAll('.code-in');
  for (var bi = 0; bi < boxes.length; bi++) { var v = cload()[boxes[bi].dataset.code]; if (v) boxes[bi].value = v; }
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t.classList || !t.classList.contains('code-in')) return;
    cload()[t.dataset.code] = t.value; try { localStorage.setItem(CK, JSON.stringify(cmem)); } catch (x) {}
  });

  /* ---- Pasos de una semana ---- */
  var steps = document.querySelectorAll('.step'), curStep = 0;
  function show(i, dir) {
    i = Math.max(0, Math.min(steps.length - 1, i));
    for (var k = 0; k < steps.length; k++) steps[k].classList.toggle('active', k === i);
    steps[i].dataset.dir = dir || (i < curStep ? 'prev' : 'next');
    var pills = document.querySelectorAll('.pill[data-go]');
    for (var q = 0; q < pills.length; q++) { if (q === i) pills[q].setAttribute('aria-current', 'step'); else pills[q].removeAttribute('aria-current'); }
    curStep = i;
    document.getElementById('prev').disabled = i === 0;
    document.getElementById('next').disabled = i === steps.length - 1;
    try { history.replaceState(null, '', '#' + i); } catch (e) {}
  }
  function selectTab(tab, focus) {
    var list = tab.parentNode.querySelectorAll('.tab');
    for (var i = 0; i < list.length; i++) {
      var on = list[i] === tab;
      list[i].setAttribute('aria-selected', on); list[i].tabIndex = on ? 0 : -1;
      document.getElementById(list[i].getAttribute('aria-controls')).hidden = !on;
    }
    var stp = tab.closest('.step');
    if (stp) { var key = tab.id.split('-').pop(), nt = stp.querySelectorAll('[data-for-tab]'); for (var q = 0; q < nt.length; q++) nt[q].hidden = nt[q].dataset.forTab !== key; }
    if (focus) tab.focus();
  }

  /* ---- Preguntas de opción múltiple ---- */
  function qShow(quiz, i) {
    var qs = quiz.querySelectorAll('.q'), step = quiz.closest('.step');
    for (var k = 0; k < qs.length; k++) qs[k].hidden = k !== i;
    var ctx = step ? step.querySelectorAll('.ctx-code') : [];
    for (var c = 0; c < ctx.length; c++) ctx[c].hidden = c !== i;
    var qn = step && step.querySelector('.qn'); if (qn) qn.textContent = i + 1;
    quiz.querySelector('.qnext').hidden = true;
  }
  function onOption(opt) {
    var q = opt.closest('.q'); if (q.classList.contains('answered')) return;
    q.classList.add('answered');
    var opts = q.querySelectorAll('.opt'), good = opt.dataset.ok === '1';
    for (var i = 0; i < opts.length; i++) { opts[i].disabled = true; if (opts[i].dataset.ok === '1') opts[i].classList.add('right'); }
    if (!good) opt.classList.add('wrong'); else q.classList.add('got');
    var why = q.querySelector('.why'); why.hidden = false; why.querySelector('.verdict').textContent = good ? 'Correcto.' : 'No exactamente.';
    var quiz = q.closest('[data-quiz]'), step = quiz.closest('.step'), idx = +q.dataset.i, qs = quiz.querySelectorAll('.q');
    var dots = step ? step.querySelectorAll('.qdots i') : [];
    if (dots[idx]) dots[idx].className = good ? 'ok' : 'bad';
    var nx = quiz.querySelector('.qnext');
    if (idx < qs.length - 1) { nx.hidden = false; nx.textContent = 'Siguiente pregunta →'; }
    else if (quiz.dataset.doneId) {
      var right = quiz.querySelectorAll('.q.got').length, sc = quiz.querySelector('.score');
      sc.hidden = false; sc.textContent = 'Acertaste ' + right + ' de ' + qs.length + '.'; mark(quiz.dataset.doneId, true);
    }
  }

  if (steps.length) {
    var h = parseInt((location.hash || '').slice(1), 10);
    show(isNaN(h) ? 0 : h, 'next');
    document.getElementById('prev').addEventListener('click', function () { show(curStep - 1, 'prev'); });
    document.getElementById('next').addEventListener('click', function () { show(curStep + 1, 'next'); });
    document.addEventListener('click', function (e) {
      var g = e.target.closest('.pill[data-go]'); if (g) { var t = +g.dataset.go; show(t, t < curStep ? 'prev' : 'next'); return; }
      var tab = e.target.closest('.tab'); if (tab) selectTab(tab);
      var op = e.target.closest('.opt'); if (op) onOption(op);
      var qn = e.target.closest('.qnext');
      if (qn) { var quiz = qn.closest('[data-quiz]'), cur2 = quiz.querySelector('.q:not([hidden])'); qShow(quiz, +cur2.dataset.i + 1); }
      var mh = e.target.closest('.more-hint');
      if (mh) {
        var box = mh.closest('.hints'), items = box.querySelectorAll('li'), shown = box.querySelectorAll('li:not([hidden])').length;
        if (shown < items.length) items[shown].hidden = false;
        shown++; box.querySelector('.empty').hidden = true;
        if (shown >= items.length) mh.hidden = true; else mh.textContent = 'Pedir pista ' + (shown + 1) + ' de ' + items.length;
      }
      var rv = e.target.closest('.reveal');
      if (rv) { rv.closest('.lock').hidden = true; rv.closest('.pane, .prob, .panel').querySelector('.reveal-body').hidden = false; }
    });
    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var tab = e.target.closest && e.target.closest('.tab');
      if (tab) {
        var list = Array.prototype.slice.call(tab.parentNode.querySelectorAll('.tab')), i = list.indexOf(tab);
        if (e.key === 'ArrowRight') { e.preventDefault(); selectTab(list[(i + 1) % list.length], true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab(list[(i - 1 + list.length) % list.length], true); }
        return;
      }
      if (e.key === 'ArrowRight') show(curStep + 1, 'next'); else if (e.key === 'ArrowLeft') show(curStep - 1, 'prev');
    });
  }
  refresh();
})();

/* navidad: efectos de temporada (ver navidad.js) */
(function(){var s=document.currentScript||document.querySelector('script[src$="app.js"]');if(!s)return;var b=s.src.replace(/app\.js.*$/,'');var l=document.createElement('link');l.rel='stylesheet';l.href=b+'navidad.css';document.head.appendChild(l);var j=document.createElement('script');j.src=b+'navidad.js';document.body.appendChild(j);})();
