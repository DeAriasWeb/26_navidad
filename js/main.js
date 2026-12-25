/* Punto de entrada: arranca la invitación */
(function () {
  function start() {
    App.init();
    var ev = App.ev;
    Reveal.init();
    Music.init(ev.music);
    if (!App.reduceMotion && App.$('#heroSpark')) Sparkle(App.$('#heroSpark'), { count: 60 });
    App.experiences.forEach(function (fn) { try { fn(ev); } catch (e) { console.warn('[experiencia]', e); } });

    // Programa (línea de tiempo)
    var tl = App.$('#timeline');
    ev.texts.schedule.forEach(function (s) {
      var li = document.createElement('li'); li.className = 'tl reveal';
      li.innerHTML = '<div class="tl__time"><b></b><span></span></div><span class="tl__dot" aria-hidden="true"></span><div class="tl__body"><h3></h3><p></p></div>';
      li.querySelector('b').textContent = s.time; li.querySelector('.tl__time span').textContent = s.ampm;
      li.querySelector('h3').textContent = s.title; li.querySelector('p').textContent = s.text;
      tl.appendChild(li);
    });
    Reveal.init();

    Scenes.hero(App.$('#heroScene'));

    // Luces de la guirnalda
    var lights = App.$('#lights');
    if (lights) {
      var cols = ['#ff4455', '#ffd24d', '#38d17a', '#4aa8ff', '#ff4455', '#ffd24d', '#38d17a'];
      var cnt = Math.max(10, Math.round(innerWidth / 34));
      for (var k = 0; k < cnt; k++) { var b = document.createElement('i'); b.style.setProperty('--c', cols[k % cols.length]); b.style.setProperty('--d', (k % 5) * -.5 + 's'); lights.appendChild(b); }
    }

    // Compartir la postal por WhatsApp
    App.$('#shareBtn').addEventListener('click', function () {
      var url = location.origin + location.pathname;
      window.open('https://wa.me/?text=' + encodeURIComponent(ev.texts.shareText + ' ' + url), '_blank', 'noopener');
    });

    Envelope.init(ev, function () {
      var inv = App.$('#invitacion'); inv.classList.add('is-on'); inv.removeAttribute('aria-hidden');
      setTimeout(function () { Confetti.fire(innerWidth / 2, innerHeight * .42, 150); }, 700);   // sorpresa al abrir
      setTimeout(function () { document.body.classList.remove('is-locked'); scrollTo(0, 0); }, 1300);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
