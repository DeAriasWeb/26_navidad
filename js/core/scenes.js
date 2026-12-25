/* Escenas dibujadas en SVG: portada (rama nevada), árbol de Navidad y chimenea */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function f(n) { return Math.round(n * 10) / 10; }

  /* ---------- helpers ---------- */
  function flake(x, y, s) {
    var d = '';
    for (var k = 0; k < 6; k++) {
      var a = k * Math.PI / 3, ca = Math.cos(a), sa = Math.sin(a);
      d += 'M' + f(x) + ' ' + f(y) + 'L' + f(x + ca * s) + ' ' + f(y + sa * s);
      var bx = x + ca * s * .58, by = y + sa * s * .58;
      [-1, 1].forEach(function (sg) { var b = a + sg * .8; d += 'M' + f(bx) + ' ' + f(by) + 'L' + f(bx + Math.cos(b) * s * .34) + ' ' + f(by + Math.sin(b) * s * .34); });
    }
    return '<path d="' + d + '" stroke="#fff" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".92"/>';
  }
  function ornament(cx, cy, r, hx, hy, dur, dly) {
    var s = '<g class="swingO" style="transform-origin:' + hx + 'px ' + hy + 'px;animation-duration:' + dur + 's;animation-delay:' + dly + 's">';
    s += '<line x1="' + hx + '" y1="' + hy + '" x2="' + cx + '" y2="' + (cy - r - 14) + '" stroke="#d8423a" stroke-width="1.2"/>';
    s += '<circle cx="' + cx + '" cy="' + (cy - r - 12) + '" r="4.6" fill="none" stroke="#f0c35a" stroke-width="1.6"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#og)"/>';
    s += '<path d="M' + (cx - 9) + ' ' + (cy - r - 9) + 'h18v9h-18zM' + (cx - 9) + ' ' + (cy - r - 9) + 'l3-3 3 3 3-3 3 3 3-3 3 3" fill="#e9b84a" stroke="#a87a1c" stroke-width=".8"/>';
    s += flake(cx, cy + 2, r * .56) + flake(cx - r * .62, cy + r * .42, r * .2) + flake(cx + r * .6, cy - r * .1, r * .19) + flake(cx + r * .22, cy + r * .72, r * .17);
    s += '<ellipse cx="' + (cx - r * .38) + '" cy="' + (cy - r * .5) + '" rx="' + r * .2 + '" ry="' + r * .12 + '" fill="#fff" opacity=".4" transform="rotate(-35 ' + (cx - r * .38) + ' ' + (cy - r * .5) + ')"/>';
    s += '<ellipse cx="' + cx + '" cy="' + (cy - r - 4) + '" rx="' + r * .42 + '" ry="4" fill="#fff" opacity=".95"/>';
    return s + '</g>';
  }

  var Scenes = {};
  Scenes.ornament = ornament;

  /* ---------- PORTADA: rama con nieve, luces y 3 bolas rojas ---------- */
  Scenes.hero = function (svg) {
    var R = rng(11), o = '';
    o += '<defs>' +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061a40"/><stop offset=".5" stop-color="#0f3b78"/><stop offset="1" stop-color="#1b6aa8"/></linearGradient>' +
      '<radialGradient id="og" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#ff7468"/><stop offset=".45" stop-color="#d11a28"/><stop offset="1" stop-color="#6c0711"/></radialGradient>' +
      '<linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9d8ee"/></linearGradient>' +
      '<filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>' +
      '<filter id="bl2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>';
    o += '<rect width="400" height="800" fill="url(#sky)"/>';
    o += '<g filter="url(#bl)">';
    for (var i = 0; i < 16; i++) o += '<circle cx="' + f(R() * 400) + '" cy="' + f(120 + R() * 560) + '" r="' + f(10 + R() * 26) + '" fill="rgba(150,205,255,' + f(.1 + R() * .16) + ')"/>';
    o += '</g>';

    function branch(x0, y0, cx, cy, x1, y1, sprigs, flip) {
      var dk = '', lt = '', snow = '', i, t;
      function P(t) { var u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; }
      function Tn(t) { var u = 1 - t; return Math.atan2(2 * u * (cy - y0) + 2 * t * (y1 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx)); }
      var out = '<path d="M' + x0 + ' ' + y0 + 'Q' + cx + ' ' + cy + ' ' + x1 + ' ' + y1 + '" stroke="#4a3320" stroke-width="5" fill="none" stroke-linecap="round"/>';
      for (i = 0; i < sprigs; i++) {
        t = .04 + .96 * i / sprigs; var p = P(t), a0 = Tn(t);
        [-1, 1].forEach(function (sg) {
          var a = a0 + sg * (1.0 + R() * .55) , L = 38 + R() * 46 * (1 - t * .45), ex = p[0] + Math.cos(a) * L, ey = p[1] + Math.sin(a) * L;
          var seg = (i % 2) ? 'lt' : 'dk', d = 'M' + f(p[0]) + ' ' + f(p[1]) + 'L' + f(ex) + ' ' + f(ey);
          var n = 13;
          for (var j = 1; j <= n; j++) {
            var q = j / n, bx = p[0] + (ex - p[0]) * q, by = p[1] + (ey - p[1]) * q, l = (1 - q) * 15 + 5;
            [-.85, .85].forEach(function (da) { d += 'M' + f(bx) + ' ' + f(by) + 'L' + f(bx + Math.cos(a + da) * l) + ' ' + f(by + Math.sin(a + da) * l); });
          }
          if (seg === 'dk') dk += d; else lt += d;
          if (ey < p[1] + 10 && R() < .7) snow += '<ellipse cx="' + f(p[0] + (ex - p[0]) * .45) + '" cy="' + f(p[1] + (ey - p[1]) * .45 - 2) + '" rx="' + f(9 + R() * 10) + '" ry="' + f(4 + R() * 3) + '" fill="#fff"/>';
        });
        snow += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1] - 3) + '" rx="' + f(13 + R() * 14) + '" ry="' + f(6 + R() * 4) + '" fill="#f4faff"/>';
      }
      out += '<path d="' + dk + '" stroke="#0d4642" stroke-width="2" stroke-linecap="round" fill="none"/><path d="' + lt + '" stroke="#21806a" stroke-width="1.8" stroke-linecap="round" fill="none"/>';
      return out;
    }
    o += branch(-30, 38, 120, 20, 300, 84, 26) + branch(440, 10, 360, 20, 250, 48, 12);

    // guirnalda de lucecitas que se prenden y se apagan
    var cols = ['#37c6ff', '#ffd23a', '#37e08a', '#ff3b3b', '#ff4fd0', '#ff9a2e', '#ffd23a', '#37c6ff'], bx = [26, 78, 128, 176, 226, 272, 318, 366], by = [92, 112, 92, 118, 100, 126, 104, 84];
    var wd = 'M-10 80', lx = -10, ly = 80;
    bx.forEach(function (x, i) { wd += 'Q' + f((lx + x) / 2) + ' ' + f(Math.max(ly, by[i]) + 12) + ' ' + x + ' ' + by[i]; lx = x; ly = by[i]; });
    o += '<path d="' + wd + '" stroke="#0b3a33" stroke-width="2" fill="none"/>';
    for (i = 0; i < bx.length; i++) {
      o += '<g class="bulb" style="animation-delay:' + f(-i * .37) + 's;animation-duration:' + f(1.5 + (i % 3) * .35) + 's" transform="translate(' + bx[i] + ' ' + by[i] + ') rotate(' + f(-18 + R() * 36) + ')">' +
        '<circle cx="0" cy="10" r="17" fill="' + cols[i] + '" opacity=".6" filter="url(#bl2)"/>' +
        '<rect x="-3.5" y="-2" width="7" height="8" rx="1.5" fill="#0b3a33"/>' +
        '<path d="M-5.4 6c0 -2 10.8 -2 10.8 0 0 8 -2.4 17 -5.4 17s-5.4 -9 -5.4 -17Z" fill="' + cols[i] + '"/>' +
        '<ellipse cx="-1.6" cy="13" rx="1.4" ry="4.5" fill="#fff" opacity=".55"/></g>';
    }
    // tres bolas rojas
    o += ornament(88, 196, 34, 88, 80, 4.6, -.4) + ornament(206, 244, 40, 206, 96, 5.4, -1.8) + ornament(318, 184, 34, 318, 78, 4.9, -2.9);
    svg.innerHTML = o;
  };

  /* ---------- ÁRBOL de Navidad con cinta roja y regalos ---------- */
  Scenes.tree = function (svg) {
    var R = rng(5), o = '', i, cx = 150;
    var tiers = [[38, 110, 40], [80, 168, 62], [125, 226, 82], [172, 284, 100], [222, 338, 116]];
    function hw(y) { return 6 + (y - 38) * .36; }
    o += '<defs><linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050d26"/><stop offset=".7" stop-color="#13224a"/><stop offset="1" stop-color="#1d3566"/></linearGradient>' +
      '<linearGradient id="ttier" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23a062"/><stop offset=".55" stop-color="#127046"/><stop offset="1" stop-color="#08402b"/></linearGradient>' +
      '<linearGradient id="tsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset="1" stop-color="#b3cfe6"/></linearGradient>' +
      '<radialGradient id="gb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#e2a82c"/><stop offset="1" stop-color="#8a5a0c"/></radialGradient>' +
      '<radialGradient id="rb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8a80"/><stop offset=".5" stop-color="#d11a28"/><stop offset="1" stop-color="#6c0711"/></radialGradient>' +
      '<radialGradient id="tmoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8d6" stop-opacity=".6"/><stop offset="1" stop-color="#fff8d6" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="tglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>';
    o += '<rect x="0" y="-70" width="300" height="490" fill="url(#tsky)"/>';
    for (i = 0; i < 60; i++) o += '<circle class="tst" style="animation-delay:' + f(-R() * 4) + 's" cx="' + f(R() * 300) + '" cy="' + f(R() * 370 - 70) + '" r="' + f(.4 + R() * 1) + '" fill="#fff"/>';
    o += '<circle cx="246" cy="58" r="38" fill="url(#tmoon)"/><circle cx="246" cy="58" r="16" fill="#fffbe6"/><circle cx="241" cy="54" r="3" fill="#e8e0b8" opacity=".6"/><circle cx="251" cy="63" r="2" fill="#e8e0b8" opacity=".6"/>';
    // pinos lejanos
    for (i = 0; i < 14; i++) { var px = i * 24 - 4 + R() * 10, ph = 24 + R() * 26; o += '<path d="M' + f(px) + ' 372L' + f(px + 10) + ' ' + f(372 - ph) + 'L' + f(px + 20) + ' 372Z" fill="#0b1735"/>'; }
    o += '<ellipse class="tglow" cx="150" cy="200" rx="150" ry="190" fill="url(#tglow)"/>';
    o += '<rect x="136" y="320" width="28" height="56" fill="#5b3a1e"/>';
    // copas
    var needles1 = '', needles2 = '';
    for (var k = tiers.length - 1; k >= 0; k--) {
      var T = tiers[k], top = T[0], bot = T[1], w = T[2], n = 5 + k, d = 'M' + cx + ' ' + top + 'L' + (cx - w) + ' ' + (bot - 2);
      for (var s = 0; s < n; s++) { var x0 = cx - w + s * 2 * w / n, x1 = cx - w + (s + 1) * 2 * w / n; d += 'Q' + f((x0 + x1) / 2) + ' ' + (bot - 12) + ' ' + f(x1) + ' ' + (bot + 5); }
      d += 'Z';
      o += '<path d="' + d + '" fill="url(#ttier)"/><path d="' + d + '" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.5" transform="translate(0 2)"/>';
      for (i = 0; i < 70; i++) {
        var y = top + 6 + R() * (bot - top - 8), hh = w * (y - top) / (bot - top), x = cx + (R() * 2 - 1) * hh * .92, sd = x < cx ? -1 : 1, seg = 'M' + f(x) + ' ' + f(y) + 'l' + f(sd * (5 + R() * 5)) + ' ' + f(5 + R() * 4);
        if (R() < .5) needles1 += seg; else needles2 += seg;
      }
    }
    o += '<path d="' + needles1 + '" stroke="#37c07c" stroke-width="1.1" stroke-linecap="round" opacity=".6" fill="none"/><path d="' + needles2 + '" stroke="#04301f" stroke-width="1.2" stroke-linecap="round" opacity=".7" fill="none"/>';
    // luces
    var warm = ['#fff0b0', '#ffd36b', '#fff0b0', '#ffc24a', '#ffffff'];
    for (i = 0; i < 120; i++) {
      var yy = 50 + R() * 288, hx = hw(yy) * .88, xx = cx + (R() * 2 - 1) * hx, c = warm[i % 5], dly = f(-R() * 3), du = f(1.2 + R() * 1.8);
      o += '<g class="tl" style="animation-delay:' + dly + 's;animation-duration:' + du + 's"><circle cx="' + f(xx) + '" cy="' + f(yy) + '" r="4.6" fill="' + c + '" opacity=".28"/><circle cx="' + f(xx) + '" cy="' + f(yy) + '" r="1.5" fill="' + c + '"/></g>';
    }
    // cinta roja en espiral
    [[104, 126], [152, 190], [208, 252], [266, 312]].forEach(function (a) {
      var xl = cx - hw(a[0]) + 2, xr = cx + hw(a[1]) - 2, my = (a[0] + a[1]) / 2 + 26, dd = 'M' + f(xl) + ' ' + a[0] + 'Q' + cx + ' ' + my + ' ' + f(xr) + ' ' + a[1];
      o += '<path d="' + dd + '" stroke="#7a0b16" stroke-width="12" fill="none" stroke-linecap="round" transform="translate(0 2)"/><path d="' + dd + '" stroke="#d92a38" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + dd + '" stroke="#ff7b77" stroke-width="2.2" fill="none" stroke-linecap="round" transform="translate(0 -2)"/>';
    });
    // bolas
    var oc = ['gb', 'rb', 'gb', 'gb', 'rb', 'gb', 'rb', 'gb', 'gb', 'rb', 'gb', 'rb', 'gb', 'rb'];
    for (i = 0; i < oc.length; i++) {
      var oy = 70 + R() * 262, ox = cx + (R() * 2 - 1) * hw(oy) * .78;
      o += '<circle cx="' + f(ox) + '" cy="' + f(oy) + '" r="' + f(3.8 + R() * 1.8) + '" fill="url(#' + oc[i] + ')"/>';
    }
    // estrella en la punta
    o += '<g transform="translate(150 31)"><circle class="tsg" r="22" fill="#ffe27a" opacity="0"/><g class="tstar"><path d="M0-17 5-5.2 17.6-4.7 7.6 3 10.8 15.4 0 8.2-10.8 15.4-7.6 3-17.6-4.7-5-5.2Z" fill="#ffd24d" stroke="#fff3b0" stroke-width="1.4" stroke-linejoin="round"/></g></g>';
    // nieve y regalos
    o += '<path d="M-10 374Q150 346 310 374V420H-10Z" fill="url(#tsnow)"/>';
    var G = [[28, 350, 40, 34, '#c0222d', '#f3d58a'], [66, 366, 30, 24, '#2f8f5b', '#fff'], [14, 384, 28, 24, '#f3d58a', '#c0222d'], [204, 356, 36, 30, '#f3d58a', '#c0222d'], [238, 370, 40, 32, '#1d4f9a', '#fff'], [268, 352, 28, 28, '#d62d3a', '#fff'], [180, 386, 26, 22, '#ffffff', '#2f8f5b'], [96, 388, 24, 22, '#7a2fb0', '#f3d58a']];
    G.forEach(function (g) {
      o += '<rect x="' + g[0] + '" y="' + g[1] + '" width="' + g[2] + '" height="' + g[3] + '" fill="' + g[4] + '" stroke="rgba(0,0,0,.25)"/><rect x="' + (g[0] + g[2] / 2 - 2.5) + '" y="' + g[1] + '" width="5" height="' + g[3] + '" fill="' + g[5] + '"/><rect x="' + g[0] + '" y="' + (g[1] + g[3] / 2 - 2.5) + '" width="' + g[2] + '" height="5" fill="' + g[5] + '" opacity=".9"/><circle cx="' + (g[0] + g[2] / 2 - 4) + '" cy="' + (g[1] - 2) + '" r="4" fill="none" stroke="' + g[5] + '" stroke-width="2"/><circle cx="' + (g[0] + g[2] / 2 + 4) + '" cy="' + (g[1] - 2) + '" r="4" fill="none" stroke="' + g[5] + '" stroke-width="2"/>';
    });
    svg.innerHTML = o;
  };

  /* ---------- CHIMENEA con medias ---------- */
  Scenes.fire = function (svg, onPick) {
    var o = '', i;
    o += '<defs><pattern id="brk" width="40" height="24" patternUnits="userSpaceOnUse"><rect width="40" height="24" fill="#8c3a2b"/><path d="M0 0H40M0 12H40M0 0V12M20 12V24" stroke="#5a2118" stroke-width="2" fill="none"/></pattern>' +
      '<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a3a"/><stop offset="1" stop-color="#5b381b"/></linearGradient>' +
      '<radialGradient id="fglow" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ff9a2e" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a2e" stop-opacity="0"/></radialGradient></defs>';
    o += '<rect width="300" height="320" fill="url(#brk)"/><rect width="300" height="320" fill="rgba(20,6,4,.25)"/>';
    // hogar
    o += '<rect x="58" y="164" width="184" height="170" rx="4" fill="#c9b8a6"/><path d="M72 320V196Q72 176 100 176H200Q228 176 228 196V320Z" fill="#150906"/><path d="M72 320V196Q72 176 100 176H200Q228 176 228 196V320Z" fill="url(#fglow)" class="fglow"/>';
    o += '<rect x="92" y="296" width="116" height="12" rx="6" fill="#5b381b" transform="rotate(-6 150 302)"/><rect x="92" y="296" width="116" height="12" rx="6" fill="#7a4d27" transform="rotate(6 150 302)"/>';
    var fl = [['#ff6a1a', 'M150 302C118 296 112 262 130 238C132 252 142 254 146 244C140 222 150 204 158 186C160 214 188 226 184 262C196 252 194 240 190 232C214 258 196 298 150 302Z', 1], ['#ffa62b', 'M150 302C130 298 128 274 140 258C142 266 148 268 152 260C150 244 158 232 162 222C168 244 178 252 172 274C180 268 182 262 180 256C192 276 178 298 150 302Z', 2], ['#ffe27a', 'M150 302C140 298 140 284 148 274C150 280 154 280 156 274C158 282 164 288 160 296C158 300 154 302 150 302Z', 3]];
    fl.forEach(function (x) { o += '<path class="fl fl' + x[2] + '" d="' + x[1] + '" fill="' + x[0] + '"/>'; });
    for (i = 0; i < 6; i++) o += '<circle class="spk" style="animation-delay:' + (-i * .5) + 's;left:0" cx="' + (125 + i * 10) + '" cy="270" r="1.6" fill="#ffd27a"/>';
    // repisa y guirnalda
    o += '<rect x="-6" y="40" width="312" height="22" fill="url(#wood)"/><rect x="-6" y="34" width="312" height="8" fill="#b88650"/>';
    o += '<path d="M-6 36Q40 54 75 38T150 38T225 38T306 36" stroke="#1f7a4f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-6 36Q40 54 75 38T150 38T225 38T306 36" stroke="#37c07c" stroke-width="2" fill="none" stroke-dasharray="3 5"/>';
    var gc = ['#ff4455', '#ffd24d', '#37c6ff', '#37e08a'];
    for (i = 0; i < 9; i++) o += '<circle class="gb" style="animation-delay:' + (-i * .33) + 's" cx="' + (22 + i * 32) + '" cy="' + (i % 2 ? 49 : 42) + '" r="3.6" fill="' + gc[i % 4] + '"/>';
    // medias
    var cols = [['#c0222d', '#fff'], ['#1f7a4f', '#fff'], ['#fff', '#c0222d'], ['#e2a82c', '#c0222d']], xs = [36, 100, 164, 228];
    cols.forEach(function (c, k) {
       o += '<g class="stk" data-k="' + k + '" transform="translate(' + xs[k] + ' 62)"><g class="stk__sw" style="transform-origin:22px 0px;animation-delay:' + (-k * .9) + 's">' +
        '<g class="stk__in" style="transform-origin:22px 0px"><path d="M6 8H38V76Q38 90 54 96Q76 104 72 120Q68 134 50 132Q24 130 12 110Q6 96 6 76Z" fill="' + c[0] + '" stroke="rgba(0,0,0,.3)" stroke-width="1.2"/>' +
        '<path d="M6 100Q8 112 18 118Q10 124 14 128Q30 138 52 134Q64 130 66 122Q54 124 46 114Z" fill="' + c[1] + '" opacity=".95"/><circle cx="22" cy="40" r="4" fill="' + c[1] + '"/><circle cx="22" cy="58" r="4" fill="' + c[1] + '"/><circle cx="22" cy="76" r="4" fill="' + c[1] + '"/>' +
        '<rect x="0" y="0" width="44" height="16" rx="8" fill="#fffefd" stroke="#dcd6cc"/><circle cx="8" cy="3" r="4" fill="#fff"/><circle cx="22" cy="2" r="4" fill="#fff"/><circle cx="36" cy="3" r="4" fill="#fff"/><path d="M22 0V-10" stroke="#e2a82c" stroke-width="2"/></g></g>' +
        '<rect x="-6" y="-14" width="56" height="150" fill="transparent"/></g>';
    });
    o += '<g id="stkItem"></g>';
    svg.innerHTML = o;
    svg.querySelectorAll('.stk').forEach(function (g) { g.addEventListener('click', function () { onPick(+g.getAttribute('data-k'), g, svg); }); });
  };

  /* Objetos que salen de las medias (SVG de 40x40) */
  Scenes.items = {
    candy: '<path d="M10 36V14Q10 4 20 4T30 14" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M10 36V14Q10 4 20 4T30 14" stroke="#d92a38" stroke-width="8" fill="none" stroke-dasharray="5 6" stroke-linecap="butt"/>',
    gift: '<rect x="6" y="16" width="28" height="20" fill="#d62d3a"/><rect x="18" y="16" width="4" height="20" fill="#f3d58a"/><rect x="4" y="12" width="32" height="7" fill="#e04b4b"/><circle cx="15" cy="9" r="5" fill="none" stroke="#f3d58a" stroke-width="2.5"/><circle cx="25" cy="9" r="5" fill="none" stroke="#f3d58a" stroke-width="2.5"/>',
    star: '<path d="M20 2 25 14 38 15 28 24 31 37 20 30 9 37 12 24 2 15 15 14Z" fill="#ffd24d" stroke="#e2a82c" stroke-width="1.5"/>',
    bell: '<path d="M20 5C11 5 9 14 9 21L5 30H35L31 21C31 14 29 5 20 5Z" fill="#f3c34a" stroke="#a87a1c" stroke-width="1.5"/><circle cx="20" cy="33" r="4" fill="#a87a1c"/><circle cx="20" cy="4" r="2.5" fill="#a87a1c"/>'
  };

  window.Scenes = Scenes;
})();
