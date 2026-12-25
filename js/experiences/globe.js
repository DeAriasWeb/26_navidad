/* EFECTO 1 · Bola de nieve mágica: al agitarla aparece una sorpresa navideña */
(function () {
  App.register(function (ev) {
    var chars = ev.texts.globeChars, ball = App.$('#globeBall'), globe = App.$('#globe'), cv = App.$('#globeSnow'), cap = App.$('#globeCap'), btn = App.$('#globeBtn');
    var box = App.$('#globeChar'), use = App.$('#globeUse'), ctx = cv.getContext('2d');
    var idx = -1, W = 0, H = 0, r = 1, fl = [], raf = 0, busy = false;
    cap.textContent = ev.texts.globeFirst;

    function size() {
      r = Math.min(devicePixelRatio || 1, 2); W = ball.clientWidth; H = ball.clientHeight;
      cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
      if (!fl.length) for (var i = 0; i < 120; i++) fl.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: Math.random() * .3, s: 1 + Math.random() * 2.4 });
    }
    function draw() {
      raf = requestAnimationFrame(draw); ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < fl.length; i++) {
        var f = fl[i]; f.vy += .035; f.vy *= .985; f.vx *= .975;
        if (f.vy > .55 + f.s * .12) f.vy *= .94;
        f.x += f.vx + Math.sin((f.y + i * 9) * .03) * .22; f.y += f.vy;
        if (f.x < 0) f.x = W; if (f.x > W) f.x = 0;
        if (f.y > H - 8) { f.y = H - 8 - Math.random() * 3; f.vy = 0; f.vx *= .5; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.s, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fill();
      }
    }
    function shake() {
      if (busy) return; busy = true;
      ball.classList.remove('is-shake'); void ball.offsetWidth; ball.classList.add('is-shake');
      box.classList.remove('is-pop'); box.style.opacity = 0;
      fl.forEach(function (f) { f.vx = (Math.random() - .5) * 14; f.vy = -(Math.random() * 9 + 2); });
      cap.textContent = '✦ ✦ ✦';
      if (navigator.vibrate) { try { navigator.vibrate(25); } catch (e) {} }
      setTimeout(function () {
        idx = (idx + 1) % chars.length;
        use.setAttribute('href', '#' + chars[idx].id);
        void box.offsetWidth; box.classList.add('is-pop'); box.style.opacity = '';
        cap.textContent = chars[idx].text;
        var b = ball.getBoundingClientRect(); Confetti.fire(b.left + b.width / 2, b.top + b.height * .55, 36);
      }, 700);
      setTimeout(function () { busy = false; }, 1200);
    }
    var px = 0, pt = 0, down = false;
    ball.addEventListener('pointerdown', function (e) { down = true; px = e.clientX; pt = e.timeStamp; });
    ball.addEventListener('pointermove', function (e) {
      if (!down) return; var dt = Math.max(1, e.timeStamp - pt), v = Math.abs(e.clientX - px) / dt; px = e.clientX; pt = e.timeStamp;
      if (v > 1.1) shake();
    });
    addEventListener('pointerup', function () { down = false; });
    ball.addEventListener('click', shake); btn.addEventListener('click', shake);
    size(); addEventListener('resize', size);
    App.whenVisible(globe, function (v) { if (v && !raf) draw(); else if (!v) { cancelAnimationFrame(raf); raf = 0; } }, .1);
  });
})();
