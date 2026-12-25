/* EFECTO 2 · Chimenea: toca una media y descubre qué te dejó Papá Noel */
(function () {
  App.register(function (ev) {
    var svg = App.$('#fireSvg'), msg = App.$('#fireMsg'), list = ev.texts.stockings, last = null;
    msg.textContent = ev.texts.fireFirst; msg.classList.add('in');
    Scenes.fire(svg, function (k, g) {
      var d = list[k], layer = App.$('#stkItem', svg), xs = [36, 100, 164, 228];
      var inner = g.querySelector('.stk__in'); inner.classList.remove('is-shake'); void inner.getBoundingClientRect(); inner.classList.add('is-shake');
      layer.innerHTML = '<g class="pop" transform="translate(130 150)"><g class="pop__in" style="transform-origin:20px 40px"><svg width="40" height="40" viewBox="0 0 40 40" overflow="visible">' + Scenes.items[d.item] + '</svg></g></g>';
      msg.classList.remove('in'); void msg.offsetWidth; msg.textContent = d.text; msg.classList.add('in');
      var b = g.getBoundingClientRect(); Confetti.fire(b.left + b.width / 2, b.top + 10, 40);
      if (navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
    });
  });
})();
