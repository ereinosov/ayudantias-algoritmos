/* Efectos navideños sutiles: luces bajo la barra superior y nieve ligera.
   - Activos solos del 1 de diciembre al 6 de enero. Para probarlos fuera de fecha: añade ?navidad=1 a la URL.
   - El botón de copo (o la tecla N en la presentación) los apaga o enciende; se recuerda en este navegador.
   - Para quitarlos del todo: borra navidad.js y navidad.css y las dos líneas "navidad" de app.js y slides.js. */
(function () {
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  var inSeason = m === 11 || (m === 0 && day <= 6);
  var q = location.search.indexOf('navidad=1') >= 0;
  if (!inSeason && !q) return;

  var KEY = 'aa-navidad';
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var on = saved() !== 'off';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isSlides = !!document.querySelector('.slide');
  var top = document.getElementById('top');

  /* ---- Luces ---- */
  var lights = document.createElement('div');
  lights.className = 'xm-lights' + (top ? ' under' : '');
  lights.setAttribute('aria-hidden', 'true');
  function buildLights() {
    var w = (top || document.documentElement).clientWidth, step = w < 560 ? 34 : 46, n = Math.ceil(w / step) + 1, amp = 7;
    var path = 'M0 3';
    for (var i = 0; i < n; i++) path += ' Q' + (i * step + step / 2) + ' ' + (3 + amp * 1.6) + ' ' + ((i + 1) * step) + ' 3';
    var html = '<svg viewBox="0 0 ' + w + ' 22" preserveAspectRatio="none"><path class="wire" d="' + path + '"/></svg>';
    for (var j = 0; j < n; j++) {
      var x = j * step + step / 2;
      html += '<i class="b c' + (j % 4) + '" style="left:' + x + 'px; top:' + (amp * 0.8 + 1) + 'px; animation-delay:' + ((j * 0.37) % 2.8).toFixed(2) + 's"></i>';
    }
    lights.innerHTML = html;
  }
  if (top) top.appendChild(lights); else document.body.appendChild(lights);
  buildLights();
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(buildLights, 150); });

  /* ---- Nieve ---- */
  var cv = document.createElement('canvas'), cx = cv.getContext('2d');
  cv.className = 'xm-snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var W = 0, H = 0, flakes = [], raf = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(W / (isSlides ? 38 : 30), isSlides ? 28 : 46)); flakes = [];
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.1, v: 0.25 + Math.random() * 0.55, p: Math.random() * 6.28, s: 0.4 + Math.random() * 0.6 });
  }
  function flakeColor() {
    var dark = getComputedStyle(document.documentElement).colorScheme.indexOf('dark') === 0 || document.documentElement.dataset.theme === 'dark';
    return dark ? '243,234,217' : '255,255,255';
  }
  var t0 = 0;
  function frame(t) {
    var dt = Math.min((t - t0) / 16.7 || 1, 3); t0 = t;
    cx.clearRect(0, 0, W, H);
    var c = flakeColor(), dark = c !== '255,255,255', al = dark ? 0.55 : 0.95;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v * dt; f.p += 0.012 * dt; f.x += Math.sin(f.p) * 0.35 * dt;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      if (f.x > W + 4) f.x = -4; else if (f.x < -4) f.x = W + 4;
      cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283);
      cx.fillStyle = 'rgba(' + c + ',' + (al * f.s).toFixed(2) + ')';
      if (!dark) { cx.shadowColor = 'rgba(60,90,140,.35)'; cx.shadowBlur = 3; } else cx.shadowBlur = 0;
      cx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function startSnow() { if (still || raf) return; t0 = performance.now(); raf = requestAnimationFrame(frame); }
  function stopSnow() { if (raf) cancelAnimationFrame(raf); raf = 0; cx.clearRect(0, 0, W, H); }
  size(); window.addEventListener('resize', function () { size(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) { cancelAnimationFrame(raf); raf = 0; } } else if (on) startSnow(); });

  /* ---- Interruptor ---- */
  var icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>';
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'xm-btn' + (top ? '' : ' fixed'); btn.innerHTML = icon;
  btn.title = 'Efectos navideños'; btn.setAttribute('aria-label', 'Efectos navideños');
  function apply() {
    lights.style.display = on ? '' : 'none'; cv.style.display = on ? '' : 'none';
    btn.setAttribute('aria-pressed', on);
    if (on) startSnow(); else stopSnow();
  }
  function toggle() { on = !on; save(on ? 'on' : 'off'); apply(); }
  btn.addEventListener('click', toggle);
  if (top) { var th = top.querySelector('.theme'); top.insertBefore(btn, th || null); } else if (!isSlides) document.body.appendChild(btn);   // en la presentación solo la tecla N
  if (isSlides) document.addEventListener('keydown', function (e) { if ((e.key === 'n' || e.key === 'N') && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test((e.target || {}).tagName || '')) toggle(); });
  apply();
})();
