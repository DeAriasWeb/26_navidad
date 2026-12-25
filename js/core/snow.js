/* Nieve que cae sobre toda la página (se pausa si la pestaña está oculta) */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas'); cv.className = 'snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d'), W = 0, H = 0, r = 1, flakes = [], raf = 0, t = 0;

  function size() {
    r = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    var n = Math.round(Math.min(110, Math.max(45, W * H / 7500)));
    while (flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function make(any) {
    var z = Math.random();
    return { x: Math.random() * W, y: any ? Math.random() * H : -10, z: z, s: 1.4 + z * 3.4, v: .5 + z * 1.3, a: Math.random() * 6.28, w: .006 + Math.random() * .014 };
  }
  function loop() {
    raf = requestAnimationFrame(loop); t++;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.a += f.w; f.x += Math.sin(f.a) * .55 + .12;
      if (f.y > H + 10 || f.x > W + 10) { flakes[i] = make(false); continue; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.s, 0, 6.283);
      ctx.fillStyle = 'rgba(255,255,255,' + (.55 + f.z * .4) + ')'; ctx.fill();
      ctx.lineWidth = .8; ctx.strokeStyle = 'rgba(120,165,195,' + (.35 + f.z * .3) + ')'; ctx.stroke();
    }
  }
  function start() { if (!raf) loop(); } function stop() { cancelAnimationFrame(raf); raf = 0; }
  size(); addEventListener('resize', size); start();
  // En la portada no se muestra nieve
  var hero = document.getElementById('hero');
  if (hero && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { cv.classList.toggle('is-off', es[0].intersectionRatio > .45 && !document.body.classList.contains('is-locked')); }, { threshold: [0, .45, .6, 1] }).observe(hero);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
})();
