/* EFECTO 5 · Cielo estrellado: lanza una estrella fugaz y recibe un deseo */
(function () {
  App.register(function (ev) {
    var sec = App.$('#deseo'), cv = App.$('#sky'), btn = App.$('#wishBtn'), out = App.$('#wishText'), ctx = cv.getContext('2d');
    var W = 0, H = 0, r = 1, stars = [], shoots = [], raf = 0, wishes = ev.texts.wishes.slice(), wi = 0, t = 0;
    out.textContent = ev.texts.wishFirst; out.classList.add('in');
    for (var i = wishes.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = wishes[i]; wishes[i] = wishes[j]; wishes[j] = tmp; }

    function size() {
      r = Math.min(devicePixelRatio || 1, 2); W = sec.clientWidth; H = sec.clientHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
      stars = []; var n = Math.round(W * H / 3800);
      for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, s: Math.random() * 1.5 + .3, p: Math.random() * 6.28, sp: .02 + Math.random() * .04 });
    }
    function loop() {
      raf = requestAnimationFrame(loop); t++;
      ctx.clearRect(0, 0, W, H);
      stars.forEach(function (s) { ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(s.p + t * s.sp)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x, s.y, s.s, 0, 6.283); ctx.fill(); });
      ctx.globalAlpha = 1;
      shoots = shoots.filter(function (m) { return m.life > 0; });
      shoots.forEach(function (m) {
        m.x += m.vx; m.y += m.vy; m.life -= 1;
        var g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 22, m.y - m.vy * 22);
        g.addColorStop(0, 'rgba(255,248,210,' + Math.min(1, m.life / 20) + ')'); g.addColorStop(1, 'rgba(255,230,150,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 22, m.y - m.vy * 22); ctx.stroke();
        ctx.fillStyle = '#fffbe0'; ctx.shadowColor = '#ffe9a0'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(m.x, m.y, 2.8, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
      });
    }
    function launch() {
      var x = W * (.55 + Math.random() * .45), y = H * (.02 + Math.random() * .25);
      shoots.push({ x: x, y: y, vx: -(7 + Math.random() * 3), vy: 3.4 + Math.random() * 1.6, life: 80 });
      out.classList.remove('in');
      setTimeout(function () {
        out.textContent = wishes[wi++ % wishes.length]; out.classList.remove('in'); void out.offsetWidth; out.classList.add('in');
        var b = out.getBoundingClientRect(); Confetti.fire(b.left + b.width / 2, b.top, 40);
      }, 900);
      if (navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
    }
    btn.addEventListener('click', launch);
    size(); addEventListener('resize', size);
    App.whenVisible(sec, function (v) { if (v && !raf) loop(); else if (!v) { cancelAnimationFrame(raf); raf = 0; } }, .05);
  });
})();
