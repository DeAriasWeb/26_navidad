/* Confeti de pantalla completa (rojo, verde, oro, blanco). Confetti.fire(x, y) */
(function () {
  var cv, ctx, W, H, parts = [], raf = 0, r = 1;
  var COLORS = ['#d62d3a', '#ffffff', '#f3d58a', '#2f8f5b', '#e04b4b', '#c8932c', '#bfe3d0'];

  function ensure() {
    if (cv) return;
    cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:140';
    document.body.appendChild(cv); ctx = cv.getContext('2d'); size(); addEventListener('resize', size);
  }
  function size() { r = Math.min(window.devicePixelRatio || 1, 2); W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; }

  function loop() {
    raf = 0; ctx.clearRect(0, 0, W, H);
    parts = parts.filter(function (p) { return p.y < H + 40 && p.life > 0; });
    parts.forEach(function (p) {
      p.vy += .16 * r; p.vx *= .992; p.vy *= .992; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 1; p.tilt += .15;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, p.life / 40);
      ctx.fillStyle = p.c;
      if (p.shape === 0) ctx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.tilt)), p.w, p.h * Math.abs(Math.cos(p.tilt)) + 1);
      else { ctx.beginPath(); ctx.arc(0, 0, p.w / 2.2, 0, 7); ctx.fill(); }
      ctx.restore();
    });
    if (parts.length) raf = requestAnimationFrame(loop); else ctx.clearRect(0, 0, W, H);
  }

  window.Confetti = {
    fire: function (x, y, n) {
      if (App.reduceMotion) return; ensure();
      x = (x == null ? innerWidth / 2 : x) * r; y = (y == null ? innerHeight * .4 : y) * r; n = n || 140;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2, s = (Math.random() * 9 + 4) * r;
        parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6 * r, w: (Math.random() * 7 + 5) * r, h: (Math.random() * 5 + 8) * r,
          rot: Math.random() * 6, vr: (Math.random() - .5) * .3, c: COLORS[(Math.random() * COLORS.length) | 0], life: 170 + Math.random() * 90, tilt: Math.random() * 6, shape: Math.random() < .3 ? 1 : 0 });
      }
      if (!raf) raf = requestAnimationFrame(loop);
    }
  };
})();
