/* EFECTO 3 · El árbol de Navidad: tócalo y se encienden sus lucecitas */
(function () {
  App.register(function (ev) {
    var tree = App.$('#tree'), hint = App.$('#treeHint');
    Scenes.tree(App.$('#treeSvg'));
    tree.addEventListener('click', function () {
      var on = tree.classList.toggle('on'); tree.setAttribute('aria-pressed', on ? 'true' : 'false');
      hint.textContent = on ? ev.texts.treeHintOn : ev.texts.treeHint;
      if (on) { var b = tree.getBoundingClientRect(); Confetti.fire(b.left + b.width / 2, b.top + b.height * .2, 110); }
    });
  });
})();
