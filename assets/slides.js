/* Ayudantías de Algoritmos: motor de las diapositivas de clase.
   Flechas / espacio: avanzar (primero los elementos que aparecen de a uno, luego la diapositiva).
   Número + Enter: ir a esa diapositiva (también se puede escribir en el contador de abajo).
   T: iniciar o pausar el cronómetro (su tiempo se puede editar) · I: índice · F: pantalla completa. */
(function () {
  var slides = [].slice.call(document.querySelectorAll('.slide'));
  var cur = 0, fr = 0, tmr = null, left = 0, running = false;
  var bar = document.querySelector('.bar i');
  var gotoIn = document.getElementById('goto'), ctotal = document.getElementById('ctotal');
  var prevB = document.getElementById('prev'), nextB = document.getElementById('next');
  var idx = document.getElementById('idx'), jump = document.getElementById('jump');
  ctotal.textContent = slides.length;

  /* ---- Elementos que saltan a otra diapositiva (data-go) ---- */
  [].forEach.call(document.querySelectorAll('[data-go]'), function (el) {
    el.addEventListener('click', function () { show(+el.dataset.go - 1, false); });
  });

  /* ---- Colores del código ---- */
  var RX = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b(\d+(?:\.\d+)?)\b|\b(int|double|long|string|bool|while|do|for|if|else|true|false|var|new)\b|\b(Console|Parse|ReadLine|WriteLine|Write|Random|Next|DateTime|Now|Millisecond)\b/g;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  [].forEach.call(document.querySelectorAll('pre.code code'), function (el) {
    el.innerHTML = esc(el.textContent).replace(RX, function (m, c, s, n, k) {
      var cls = c ? 'c' : s ? 's' : n ? 'n' : k ? 'k' : 'f';
      return '<span class="' + cls + '">' + m + '</span>';
    });
  });

  /* ---- Navegación ---- */
  function frags(s) { return s.querySelectorAll('.frag'); }
  function show(i, all) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[cur].classList.remove('on'); cur = i;
    var s = slides[i], f = frags(s);
    s.classList.add('on'); fr = all ? f.length : 0;
    [].forEach.call(f, function (el, k) { el.classList.toggle('vis', k < fr); });
    stopTimer(true); closeSol(); ui();
    try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) {}
  }
  function next() { var f = frags(slides[cur]); if (fr < f.length) { f[fr].classList.add('vis'); fr++; } else if (cur < slides.length - 1) show(cur + 1, false); ui(); }
  function prev() { if (fr > 0) { fr--; frags(slides[cur])[fr].classList.remove('vis'); } else if (cur > 0) show(cur - 1, true); ui(); }
  function ui() {
    bar.style.width = (cur / (slides.length - 1) * 100) + '%';
    if (document.activeElement !== gotoIn) gotoIn.value = cur + 1;
    prevB.disabled = cur === 0; nextB.disabled = cur === slides.length - 1 && fr >= frags(slides[cur]).length;
  }
  function goTo(n) { if (!isNaN(n) && n >= 1 && n <= slides.length) show(n - 1, false); else ui(); }

  /* ---- Ir a una diapositiva escribiendo su número ---- */
  gotoIn.addEventListener('focus', function () { gotoIn.select(); });
  gotoIn.addEventListener('keydown', function (e) {
    e.stopPropagation();
    if (e.key === 'Enter') { goTo(parseInt(gotoIn.value, 10)); gotoIn.blur(); }
    else if (e.key === 'Escape') { gotoIn.blur(); }
  });
  gotoIn.addEventListener('blur', function () { gotoIn.value = cur + 1; });
  var buf = '', bufT = null;
  function setBuf(v) {
    buf = v; clearTimeout(bufT);
    if (!buf) { jump.hidden = true; return; }
    jump.hidden = false; jump.textContent = 'Ir a la diapositiva ' + buf + ' · Enter';
    bufT = setTimeout(function () { setBuf(''); }, 3500);
  }

  /* ---- Cronómetro (editable) ---- */
  function tEl() { return slides[cur].querySelector('.timer'); }
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  function parse(v) {
    v = v.trim(); var m = /^(\d{1,3})\s*[:.,]\s*(\d{1,2})$/.exec(v);
    if (m) return Math.min(5999, +m[1] * 60 + Math.min(59, +m[2]));
    if (/^\d{1,3}$/.test(v)) return Math.min(5999, +v * 60);
    return null;
  }
  function baseSec(t) { return t.dataset.sec ? +t.dataset.sec : +t.dataset.min * 60; }
  function paint() {
    var t = tEl(); if (!t) return;
    var inp = t.querySelector('.t-time');
    if (document.activeElement !== inp) inp.value = left <= 0 && running ? '¡Tiempo!' : fmt(left);
    t.classList.toggle('run', running && left > 0); t.classList.toggle('end', running && left <= 0);
    t.querySelector('.t-play use').setAttribute('href', running && left > 0 ? '#i-pause' : '#i-play');
  }
  function stopTimer(reset) {
    clearInterval(tmr); tmr = null; running = false;
    var t = tEl(); if (t) { if (reset) left = baseSec(t); paint(); }
  }
  function toggleTimer() {
    var t = tEl(); if (!t) return;
    if (running) { clearInterval(tmr); running = false; paint(); return; }
    if (left <= 0) left = baseSec(t);
    running = true; paint();
    tmr = setInterval(function () { if (left > 0) left--; paint(); if (left <= 0) clearInterval(tmr); }, 1000);
  }
  function adjust(d) {
    var t = tEl(); if (!t) return;
    left = Math.max(0, Math.min(5999, left + d));
    if (!running) t.dataset.sec = left;
    paint();
  }
  [].forEach.call(document.querySelectorAll('.timer'), function (t) {
    var inp = t.querySelector('.t-time');
    t.querySelector('.t-play').addEventListener('click', toggleTimer);
    t.querySelector('.t-m').addEventListener('click', function () { adjust(-60); });
    t.querySelector('.t-p').addEventListener('click', function () { adjust(60); });
    inp.addEventListener('focus', function () { if (running) { clearInterval(tmr); running = false; } inp.value = fmt(left); inp.select(); paint(); });
    inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter' || e.key === 'Escape') inp.blur(); });
    inp.addEventListener('blur', function () {
      var v = parse(inp.value);
      if (v !== null) { left = v; t.dataset.sec = v; }
      paint();
    });
  });

  /* ---- Índice ---- */
  slides.forEach(function (s, i) {
    var a = document.createElement('a');
    a.innerHTML = '<b>' + (i + 1) + '</b><span>' + esc(s.dataset.title || 'Diapositiva') + '</span>';
    a.addEventListener('click', function () { toggleIdx(false); show(i, false); });
    idx.appendChild(a);
  });
  function toggleIdx(on) {
    idx.hidden = on === undefined ? !idx.hidden : !on;
    if (!idx.hidden) [].forEach.call(idx.children, function (a, i) { a.classList.toggle('sel', i === cur); });
  }
  function fullscreen() { var d = document; if (d.fullscreenElement) d.exitFullscreen(); else if (d.documentElement.requestFullscreen) d.documentElement.requestFullscreen(); }

  /* ---- Pizarra en blanco (tecla P): tapa la diapositiva para escribir a mano sobre la proyección ---- */
  var piz = null;
  function togglePizarra(on) {
    if (!piz) { piz = document.createElement('div'); piz.className = 'pizarra'; piz.hidden = true; piz.innerHTML = '<span>Pizarra · P o Esc para volver</span>'; piz.addEventListener('click', function () { togglePizarra(false); }); document.body.appendChild(piz); }
    piz.hidden = on === undefined ? !piz.hidden : !on;
  }

  /* ---- Soluciones: botón .sol-btn[data-sol] abre el panel .solov con una pestaña por versión ---- */
  function closeSol() { [].forEach.call(document.querySelectorAll('.solov'), function (o) { o.hidden = true; }); }
  function openSol(id) { closeSol(); var o = document.getElementById(id); if (o) o.hidden = false; }
  [].forEach.call(document.querySelectorAll('.sol-btn'), function (b) { b.addEventListener('click', function () { openSol(b.dataset.sol); }); });
  [].forEach.call(document.querySelectorAll('.solov'), function (o) {
    var tabs = o.querySelectorAll('.soltabs button'), panes = o.querySelectorAll('.solcode');
    [].forEach.call(tabs, function (t, i) {
      t.addEventListener('click', function () {
        [].forEach.call(tabs, function (x, k) { x.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        [].forEach.call(panes, function (p, k) { p.hidden = k !== i; });
      });
    });
    o.querySelector('.sol-close').addEventListener('click', closeSol);
  });

  /* ---- Tarjetas de pregunta (.ask): un clic muestra u oculta la sugerencia ---- */
  [].forEach.call(document.querySelectorAll('.ask'), function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.querySelector('.ask-a').hidden = !on;
    });
  });

  /* ---- Tema ---- */
  var tbs = document.querySelectorAll('.theme button');
  function mode() { var t = document.documentElement.dataset.theme; return t === 'dark' || t === 'light' ? t : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  function paintTheme() { var m = mode(); [].forEach.call(tbs, function (b) { b.setAttribute('aria-pressed', b.dataset.mode === m ? 'true' : 'false'); }); }
  [].forEach.call(tbs, function (b) {
    b.addEventListener('click', function () { document.documentElement.dataset.theme = b.dataset.mode; try { localStorage.setItem('aa-tema', b.dataset.mode); } catch (e) {} paintTheme(); });
  });
  paintTheme();

  /* ---- Eventos ---- */
  prevB.addEventListener('click', prev); nextB.addEventListener('click', next);
  document.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b.blur) b.blur(); });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input,textarea')) return;
    var k = e.key;
    if (/^[0-9]$/.test(k)) { setBuf((buf + k).slice(0, 3)); return; }
    if (buf) {
      if (k === 'Enter') { e.preventDefault(); var n = parseInt(buf, 10); setBuf(''); goTo(n); return; }
      if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); setBuf(k === 'Backspace' ? buf.slice(0, -1) : ''); return; }
    }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') { e.preventDefault(); if (!idx.hidden) toggleIdx(false); setBuf(''); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); setBuf(''); prev(); }
    else if (k === 'Home') show(0, false);
    else if (k === 'End') show(slides.length - 1, true);
    else if (k === 't' || k === 'T') toggleTimer();
    else if (k === 'p' || k === 'P') togglePizarra();
    else if (k === 'i' || k === 'I') toggleIdx();
    else if (k === 'f' || k === 'F') fullscreen();
    else if (k === 'Escape' && document.querySelector('.solov:not([hidden])')) closeSol();
    else if (k === 'Escape' && piz && !piz.hidden) togglePizarra(false);
    else if (k === 'Escape' && !idx.hidden) toggleIdx(false);
  });
  var x0 = null;
  document.addEventListener('touchstart', function (e) { x0 = (e.target.closest && e.target.closest('pre,.solov,.pizarra,table')) ? null : e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) { d < 0 ? next() : prev(); } x0 = null; });

  var start = parseInt((location.hash || '').slice(1), 10);
  show(isNaN(start) ? 0 : start - 1, false);
})();

/* navidad: efectos de temporada (ver navidad.js) */
(function(){var s=document.currentScript||document.querySelector('script[src$="slides.js"]');if(!s)return;var b=s.src.replace(/slides\.js.*$/,'');var l=document.createElement('link');l.rel='stylesheet';l.href=b+'navidad.css';document.head.appendChild(l);var j=document.createElement('script');j.src=b+'navidad.js';document.body.appendChild(j);})();
