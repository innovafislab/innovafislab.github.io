(function () {
  "use strict";
  // Las piezas son imágenes hechas con la misma luz (img/recursos/cal-*.webp): regla con la boca fija, corredera, varilla y pieza, a 10 puntos por milímetro, y dos trozos para el detalle, a 40. Se ven desde arriba, algo inclinadas y sin perspectiva, así que a lo ancho todo está a escala.
  // Las escalas no van en las imágenes: se dibujan encima con trazos, y se ven nítidas a cualquier tamaño.
  // En milímetros: x = 0, la cara de medir de la boca fija; y = 0, la línea en que se juntan la regla y el nonio; y, hacia abajo. La corredera se mueve lo que mide la pieza, y las dos escalas empiezan D0 milímetros a la derecha de las bocas.
  // Nonio de 1/20: 20 divisiones en 39 mm. Cada división vale 1,95 mm, 0,05 mm menos que dos milímetros de la regla.
  var AP = 0.05, D0 = 2, PASO = 1.95, PMIN = 2, PMAX = 50, NS = "http://www.w3.org/2000/svg", DIR = "img/recursos/cal-", AZ = "#0b5cad", RJ = "#c4281c", F = "InterT,sans-serif";
  var GL = /*GLIFOS*/{};
  var $ = function (id) { return document.getElementById(id); };
  function EN() { return document.documentElement.lang === "en"; }
  function fmt(v, d) { var s = v.toFixed(d); return EN() ? s : s.replace(".", ","); }
  function split(L) {
    var e = Math.floor(L + 1e-9), k = Math.round((L - e) / AP);
    if (k >= 20) { e += 1; k = 0; }
    return { e: e, k: k, d: k * AP, L: e + k * AP };
  }
  function el(p, t, a) { var n = document.createElementNS(NS, t); for (var k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; }
  function set(n, a) { for (var k in a) n.setAttribute(k, a[k]); return n; }
  // imagen que cubre de x0 a x1 y de y0 (abajo) a y1 (arriba), en milímetros
  function im(p, f, x0, x1, y0, y1) { return el(p, "image", { href: DIR + f + ".webp", x: x0, y: -y1, width: x1 - x0, height: y1 - y0, preserveAspectRatio: "none" }); }

  /* ---- lo grabado ---- */
  // a qué altura de la imagen cae cada punto de la chapa: la regla, plana; las dos chapas de la corredera, en bisel
  function yR(y) { return -.951 * y; }
  function yN(y) { return -(.8677 * y + .022); }
  function yP(y) { return -(.951 * y + .0216 + (y - 9.7) * .0942); }
  function raya(x, a, b, f) { return "M" + x.toFixed(3) + " " + f(a).toFixed(3) + "V" + f(b).toFixed(3); }
  function letras(s, x, y, h, f, an, e) {
    e = e === undefined ? .2 : e;
    var w = 0, d = "", i, q; for (i = 0; i < s.length; i++) w += GL[s[i]][0] * h; w += e * h * (s.length - 1);
    x -= an === "i" ? 0 : w / 2;
    for (i = 0; i < s.length; i++) {
      q = GL[s[i]];
      q[1].forEach(function (t) { t.forEach(function (c, n) { d += n === 0 ? "M" : c.length === 2 ? "L" : "C"; for (var j = 0; j < c.length; j += 2) d += (j ? " " : "") + (x + h * c[j]).toFixed(3) + " " + f(y + h * c[j + 1]).toFixed(3); }); });
      x += h * (q[0] + e);
    }
    return d;
  }
  // cada lista: [grueso, trazo]
  var GR = (function () {
    var r = { a: "", b: "", n: "", i: "", j: "" }, v = { a: "", b: "", n: "", t: "" }, p = { b: "", n: "" }, i, x;
    for (i = 0; i <= 157; i++) r[i % 10 ? "b" : "a"] += raya(i + D0, -1.95, i % 10 === 0 ? 3.35 : i % 5 === 0 ? 2.55 : 1.75, yR);
    for (i = 0; i <= 15; i++) r.n += letras(String(i), i * 10 + D0, 3.95, 1.95, yR);
    r.i += letras("cm", 154.6 + D0, 3.95, 1.75, yR);
    for (i = 0; i <= 96; i++) { x = D0 + i * 25.4 / 16; r.j += raya(x, 11.9, i % 16 === 0 ? 8.5 : i % 4 === 0 ? 9 : 9.35, yR); if (i && i % 16 === 0) r.i += letras(String(i / 16), x + .75, 7.35, 1.45, yR, "i"); }
    r.i += letras("in", D0 + 6 * 25.4 + 4.2, 7.35, 1.45, yR, "i") + letras("INOX", 192, 4.3, 1.9, yR, "m", .32);
    for (i = 0; i <= 20; i++) v[i % 2 ? "b" : "a"] += raya(D0 + i * PASO, .05, i % 2 ? -1.55 : -2.35, yN);
    for (i = 0; i <= 10; i++) v.n += letras(String(i), D0 + i * 2 * PASO, -4.42, 1.62, yN, "m", .15);
    v.t += letras("0,05 mm", 49.2, -3.3, 1.32, yN);
    for (i = 0; i <= 8; i++) p.b += raya(4 + D0 + i * 25.4 * 7 / 128, 9.7, i % 4 ? 11.1 : 11.75, yP);
    [0, 4, 8].forEach(function (k) { p.n += letras(String(k), 4 + D0 + k * 25.4 * 7 / 128, 12.15, 1.35, yP); });
    p.n += letras("1/128 in", 42, 11.6, 1.25, yP);
    return { r: [[.115, r.a], [.1, r.b], [.185, r.n], [.15, r.i], [.09, r.j]], v: [[.112, v.a], [.1, v.b], [.165, v.n], [.135, v.t]], p: [[.09, p.b], [.135, p.n]] };
  })();
  // g: cuánto más gruesos que los de verdad; de lejos hacen falta para que se lean
  function graba(p, L, g) {
    var q = el(p, "g", { fill: "none", "stroke-linecap": "butt", "stroke-linejoin": "round", "pointer-events": "none" });
    // el canto de abajo del surco, que coge la luz, y el surco
    [["#fff", .55, .028], ["#17191c", .94, 0]].forEach(function (c) { var h = el(q, "g", { stroke: c[0], "stroke-opacity": c[1], transform: c[2] ? "translate(" + c[2] + " " + c[2] + ")" : "translate(0 0)" }); L.forEach(function (l) { el(h, "path", { d: l[1], "stroke-width": (l[0] * g).toFixed(3), "stroke-linecap": l[0] > .13 ? "round" : "butt" }); }); });
    return q;
  }

  /* ---- el calibre sobre la mesa ---- */
  var esc = $("esc"), svg = $("cal"), W = 0, H = 0, D = null, pos = null, tgt = null, raf = 0;
  var defs = el(svg, "defs", {});
  defs.innerHTML = '<clipPath id="cPz"><rect id="cPzR" x="0" y="8" width="20" height="34"/></clipPath>' +
    '<linearGradient id="gBo" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#3a2510" stop-opacity=".42"/><stop offset="1" stop-color="#3a2510" stop-opacity="0"/></linearGradient>' +
    '<pattern id="gra" patternUnits="userSpaceOnUse" width="64" height="64"><image href="img/recursos/mesa-grano.webp" width="64" height="64" data-g="no"/></pattern>';
  var mesa = el(svg, "image", { href: "img/recursos/mesa.webp", preserveAspectRatio: "xMidYMid slice", "data-g": "no" });
  var gen = el(svg, "g", {}), gr = el(gen, "rect", { fill: "url(#gra)", "pointer-events": "none" });
  var var_ = el(gen, "g", {}); im(var_, "varilla", 204, 263, -3, 11);
  im(gen, "cuerpo", -20, 214, -47, 34); graba(gen, GR.r, 1.42);
  var pz = el(gen, "g", { "clip-path": "url(#cPz)" }); im(pz, "pieza", -3, 66, -34, -16);
  el(pz, "rect", { x: 0, y: 17.3, width: 1, height: 12, fill: "url(#gBo)" });
  var bo2 = el(pz, "rect", { x: 0, y: 17.3, width: 1, height: 12, fill: "url(#gBo)" });
  var cota = el(gen, "path", { fill: "none", stroke: "#4a2f14", "stroke-width": .26, "stroke-linecap": "round", "stroke-linejoin": "round", "class": "cota" });
  var cotaT = el(gen, "text", { "text-anchor": "middle", "font-size": 3.5, "font-weight": 600, "font-family": F, fill: "#33200e", y: 22.6, "class": "cota" });
  var corr = el(gen, "g", { "class": "corr" });
  im(corr, "corredera", -20, 66, -47, 34); graba(corr, GR.v, 1.42); graba(corr, GR.p, 1.42);
  el(corr, "path", { d: "M-14 -28 H-6 V-17.5 H34 V-24 H41 V-17.5 H60 V9 H52 V13 H43 V9 H13.5 L5 36 L4 39.5 H-1 V-1 H-14 Z", fill: "transparent" });
  // en el calibre, qué trozo enseña cada ventana
  var lente = [["#12395f"], [AZ], [RJ]].map(function (c) { return el(gen, "rect", { rx: .8, fill: "none", stroke: c[0], "vector-effect": "non-scaling-stroke", "stroke-width": 1.4, "pointer-events": "none" }); });
  function marco(i, v) { lente[i].style.display = v ? "" : "none"; if (v) set(lente[i], { x: v.x0, y: v.y0, width: v.w / v.k, height: v.h / v.k }); }

  /* ---- el detalle: el mismo dibujo, en una o en dos ventanas ---- */
  var sd = $("defd"), dC = el(sd, "g", { id: "detC" });
  im(dC, "detR", -8, 114, -6.4, 9.6); graba(dC, GR.r, 1.05);
  var dn = el(dC, "g", {}); im(dn, "detN", -6, 66, -6.4, 9.6); graba(dn, GR.v, 1.05); graba(dn, GR.p, 1.05);
  // en azul, la parte entera: la última raya de la regla antes del cero, y el cero del nonio; en rojo, la decimal: las dos rayas que coinciden
  var hE = el(dC, "path", { stroke: AZ, "stroke-width": .24 }), h0 = el(dC, "path", { stroke: AZ, "stroke-width": .24 }), hR = el(dC, "path", { stroke: RJ, "stroke-width": .24 }), hN = el(dC, "path", { stroke: RJ, "stroke-width": .24 }), aro = el(dC, "circle", { cy: 0, r: .62, fill: "none", stroke: RJ, "stroke-width": .15 });
  function Ventana(s) { this.s = s; this.g = el(s, "g", {}); el(this.g, "rect", { x: -30, y: -30, width: 200, height: 60, fill: "#8bb0c8" }); el(this.g, "use", { href: "#detC" }); this.o = el(s, "g", { "class": "eti" }); }
  // x0, y0: esquina de arriba, en mm; w, h: tamaño en la pantalla; k: puntos por mm
  Ventana.prototype.pon = function (x0, y0, w, h, k) { this.k = k; this.x0 = x0; this.y0 = y0; if (this.w !== w || this.h !== h) { this.w = w; this.h = h; this.s.setAttribute("viewBox", "0 0 " + w.toFixed(2) + " " + h.toFixed(2)); } this.g.setAttribute("transform", "scale(" + k.toFixed(5) + ") translate(" + (-x0).toFixed(4) + " " + (-y0).toFixed(4) + ")"); };
  // rótulo de tamaño fijo en la pantalla: f, su letra en puntos
  Ventana.prototype.rot = function (i, t, x, y, c, f, an) {
    var q = this.o.childNodes[i]; if (!q) { q = el(this.o, "g", {}); el(q, "rect", { fill: "#fff", "fill-opacity": .95 }); el(q, "text", { "font-family": F, "font-weight": 600, "text-anchor": "middle" }); }
    var w = (t.length * .54 + .75) * f, h = 1.42 * f, X = (x - this.x0) * this.k, Y = (y - this.y0) * this.k; X = an === "d" ? X - w : an === "i" ? X : X - w / 2;
    set(q.firstChild, { x: X, y: Y - h / 2, width: w, height: h, rx: .3 * f }); set(q.lastChild, { x: X + w / 2, y: Y + .355 * f, "font-size": f, fill: c }).textContent = t;
  };
  var vD = new Ventana($("sDet")), vA = new Ventana($("sA")), vB = new Ventana($("sB"));

  /* ---- la disposición, según la ventana ---- */
  function caja(id, x, y, w, h) { var s = $(id).style; s.left = x.toFixed(1) + "px"; s.top = y.toFixed(1) + "px"; s.width = w.toFixed(1) + "px"; s.height = h ? h.toFixed(1) + "px" : ""; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  // ancho: el detalle, debajo de la regla y a la derecha de las bocas; medio (tableta): debajo del calibre, a todo lo ancho; se elige el que lo enseña más grande
  function ancho(m) {
    var K = Math.min((W - 2 * m) / 271.4, H * .62 / 67.5), X = m + 14.2 * K + Math.max(0, (W - 2 * m - 271.4 * K) / 2), Y = Math.max(8, H * .022) + 27.8 * K;
    var xv = X + 64.2 * K + 16, wv = W - m - xv, hs = lim(H * .175, 78, 134), yv = Y + 13.3 * K + lim(H * .028, 11, 40), hv = H - m - hs - 10 - yv, k = Math.min(wv / 47.5, hv / 10.3);
    hv = Math.min(hv, 12.4 * k); var ys = yv + hv + 10, so;
    hs = Math.min(152, H - m - ys); so = H - m - ys - hs; if (so > 30) { yv += so * .45; ys += so * .45; }
    var hc = lim(hs, 68, 92), wc = Math.min(xv - m - 16, 430);
    return { m: "ancho", K: K, X: X, Y: Y, v: { x: xv, y: yv, w: wv, h: hv, k: k }, l: [xv, ys, wv, hs], u: lim(Math.min(wv / 880, hs / 88), .84, 1.45), c: [m, Math.max(Y + 41 * K + 10, ys + hs - hc), wc, hc] };
  }
  function medio(m) {
    var K = Math.min((W - 2 * m) / 271.4, H * .42 / 67.5), X = m + 14.2 * K + Math.max(0, (W - 2 * m - 271.4 * K) / 2), Y = Math.max(8, H * .02) + 27.8 * K, w = W - 2 * m, hs = lim(H * .15, 80, 130), hc = 70, yv = Y + 41 * K + 16, hv = H - m - hc - 10 - hs - 10 - yv, k = Math.min(w / 47.5, hv / 10.3);
    hv = Math.min(hv, 12.8 * k); var so = H - m - hc - 10 - hs - 10 - yv - hv; if (so > 20) { Y += so * .3; yv += so * .55; } var ys = yv + hv + 10 + so * .12;
    return { m: "medio", K: K, X: X, Y: Y, v: { x: m, y: yv, w: w, h: hv, k: k }, l: [m, ys, w, hs], u: lim(Math.min(w / 860, hs / 88), .84, 1.4), c: [m, H - m - hc, w, hc] };
  }
  // móvil tumbado: la lectura y el deslizador, en una columna a la derecha
  function bajo(m) {
    var c = lim(W * .215, 146, 190), wq = W - c - 3 * m, K = Math.min(wq / 271.4, H * .66 / 67.5), X = m + 14.2 * K, Y = m + 27.8 * K, xv = X + 64.2 * K + 10, wv = m + wq - xv, yv = Y + 13.3 * K + 9, hv = H - m - yv, k = Math.min(wv / 47.5, hv / 10.3);
    hv = Math.min(hv, 12.8 * k); return { m: "bajo", K: K, X: X, Y: Y, v: { x: xv, y: yv, w: wv, h: hv, k: k }, l: [W - m - c, m, c, H - 2 * m - 74], u: lim((H - 2 * m - 74) / 140, .84, 1.2), c: [W - m - c, H - m - 66, c, 66] };
  }
  // de pie: el calibre, en vertical y entero; al lado, ampliados, los dos sitios en que se lee
  function alto(m) {
    var K = Math.min((H - 2 * m) / 271.4, W * .43 / 67.4), X = m + 39.8 * K, Y = m + 14.2 * K, xc = X + 27.9 * K + 10, wc = W - m - xc, u = lim(wc / 176, .9, 1.4), hm;
    esc.dataset.d = "alto"; esc.style.setProperty("--u", u); $("ctl").style.bottom = ""; caja("lect", xc, m, wc, 0); caja("ctl", xc, 0, wc, 0); ["sA", "sB"].forEach(function (i) { $(i).style.height = "0px"; }); reserva();
    hm = lim((H - 2 * m - 10 - $("lect").offsetHeight - $("ctl").offsetHeight) / 2, 70, wc * .86);
    return { m: "alto", giro: 90, K: K, X: X, Y: Y, mini: { w: wc, h: hm }, l: [xc, m, wc, 0], u: u, c: [xc, 0, wc, 0] };
  }
  function disp() {
    W = esc.clientWidth; H = esc.clientHeight; if (!W || !H) return;
    var m = W < 700 || H < 400 ? 8 : lim(W * .0125, 12, 22), a, b;
    if (H > 1.12 * W) D = alto(m); else if (H < 300) D = bajo(m); else { a = ancho(m); b = medio(m); D = b.v.k * 1.0 > a.v.k * 1.12 ? b : a; }
    esc.dataset.d = D.m; esc.style.setProperty("--u", D.u); caja("lect", D.l[0], D.l[1], D.l[2], D.l[3]); caja("ctl", D.c[0], D.c[1], D.c[2], D.c[3]);
    if (D.mini) { ["sA", "sB"].forEach(function (i) { $(i).style.height = D.mini.h + "px"; }); $("ctl").style.top = "auto"; $("ctl").style.bottom = m + "px"; }
    if (!D.mini) { $("ctl").style.bottom = ""; reserva(); }
    set(svg, { viewBox: "0 0 " + W + " " + H }); set(mesa, { width: W, height: H });
    gen.setAttribute("transform", "translate(" + D.X.toFixed(2) + " " + D.Y.toFixed(2) + ")" + (D.giro ? " rotate(90)" : "") + " scale(" + D.K.toFixed(4) + ")");
    // el grano del laminado cubre toda la mesa
    var q = D.giro ? [-D.Y, D.X - W, H, W] : [-D.X, -D.Y, W, H]; set(gr, { x: q[0] / D.K, y: q[1] / D.K, width: q[2] / D.K, height: q[3] / D.K });
    if (OZ) OZ.grandes = 12.5 / D.K;   // desde 12,5 puntos por milímetro, las imágenes grandes
    if (D.v) { caja("vDet", D.v.x, D.v.y, D.v.w, D.v.h); $("rDet").style.right = W - D.v.x - D.v.w + "px"; $("rDet").style.top = D.v.y - 9.5 - 17.6 * Math.max(1, D.u) + "px"; }
  }
  var pend = 0;
  function otra() { if (!pend) pend = requestAnimationFrame(function () { pend = 0; disp(); if (pos !== null) draw(pos, split(tgt)); }); }
  window.addEventListener("resize", otra);

  /* ---- mover ---- */
  function render() {
    tgt = split(parseFloat($("slide").value)).L; try { sessionStorage.setItem("calibre", tgt); } catch (e) {}
    if (pos === null) pos = tgt;
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    var d = tgt - pos;
    pos = Math.abs(d) < 0.003 ? tgt : pos + d * 0.28;
    draw(pos, split(tgt));
    raf = pos === tgt ? 0 : requestAnimationFrame(step);
  }
  function altoR(m) { return m % 10 === 0 ? 3.35 : m % 5 === 0 ? 2.55 : 1.75; }
  function draw(P, r) {
    if (!D) return;
    var tr = "translate(" + P.toFixed(4) + " 0)", s = fmt(r.L, 2) + " mm", c = 26, a = Math.min(1.5, P / 3), x1 = .5, x2 = P - .5;
    corr.setAttribute("transform", tr); dn.setAttribute("transform", tr); var_.setAttribute("transform", "translate(" + (P - 50).toFixed(4) + " 0)");
    $("cPzR").setAttribute("width", Math.max(0, P));
    bo2.setAttribute("transform", "translate(" + P + " 0) scale(-1 1)");
    cota.setAttribute("d", "M" + x1 + " " + c + " H" + x2 + " M" + (x1 + a) + " " + (c - a * .55) + " L" + x1 + " " + c + " L" + (x1 + a) + " " + (c + a * .55) + " M" + (x2 - a) + " " + (c - a * .55) + " L" + x2 + " " + c + " L" + (x2 - a) + " " + (c + a * .55));
    cotaT.textContent = P >= 18.5 ? s : ""; cotaT.setAttribute("x", P / 2);
    // lo que se resalta
    var x0 = P + D0, xk = x0 + r.k * PASO, me = r.e + D0, mk = r.e + 2 * r.k + D0;
    hE.setAttribute("d", raya(me, -.05, altoR(r.e), yR)); h0.setAttribute("d", raya(x0, .05, -2.35, yN));
    hR.setAttribute("d", r.k ? raya(mk, -.05, altoR(r.e + 2 * r.k), yR) : ""); hN.setAttribute("d", raya(xk, .05, r.k % 2 ? -1.55 : -2.35, yN)); aro.setAttribute("cx", mk);
    var tE = r.e + " mm", tD = fmt(r.d, 2) + " mm";
    if (D.v) {
      var v = D.v, f = lim(v.k * .82, 12, 19), xi = x0 - Math.max(5.1, (tE.length * .54 + .75) * f / v.k + 1.45), yi = -(6.05 + Math.max(0, v.h / v.k - 10.5) * .35); vD.pon(xi, yi, v.w, v.h, v.k);
      marco(0, vD);
      vD.rot(0, tE, x0 - 1.0, 3.3, AZ, f, "d");
      // el de la parte decimal, entre los números de la regla
      var ce = Math.round((mk - D0) / 10) * 10 + D0, w2 = (tD.length * .54 + .75) * f / v.k / 2 + 1.35, xl = Math.abs(mk - ce) < w2 ? ce + (mk < ce ? -w2 : w2) : mk; vD.rot(1, tD, lim(xl, xi + w2, xi + v.w / v.k - w2 + 1), -4.72, RJ, f);
    } else marco(0);
    if (D.mini) {
      var w = D.mini.w, h = D.mini.h, k = h / 10.4; vA.pon(x0 - w / k * .70, -5.95, w, h, k); vB.pon(xk - w / k / 2, -5.95, w, h, k); marco(1, vA); marco(2, vB);
    } else { marco(1); marco(2); }
    textos();
  }
  // cada explicación reserva el alto de su texto más largo: al cambiar la medida, nada se mueve
  function reserva() {
    var P = ["rIntTxt", "rDecTxt"].map($), mx = [0, 0]; P.forEach(function (p) { p.style.minHeight = ""; });
    [23, 23.65, 49.95].forEach(function (v) { textos(split(v)); P.forEach(function (p, i) { mx[i] = Math.max(mx[i], p.offsetHeight); }); });
    P.forEach(function (p, i) { p.style.minHeight = mx[i] + "px"; }); textos();
  }
  function textos(q) {
    var r = q || split(tgt === null ? parseFloat($("slide").value) : tgt), nl = fmt(r.k / 2, r.k % 2 ? 1 : 0), tD = fmt(r.d, 2) + "\u00a0mm"; $("rInt").textContent = fmt(r.e / 10, 1) + "\u00a0cm\u00a0= " + r.e + "\u00a0mm"; $("rDec").textContent = tD;
    $("rIntTxt").textContent = r.k ? (EN() ? "Last line of the main scale to the left of the vernier zero." : "Última raya de la regla a la izquierda del cero del nonio.") : (EN() ? "Line of the main scale that matches the vernier zero." : "Raya de la regla que coincide con el cero del nonio.");
    $("rDecTxt").textContent = EN() ? "Line " + nl + " of the vernier matches: " + nl + (r.k === 2 ? "\u00a0tenth" : "\u00a0tenths") + " = " + tD + "." : "Coincide la raya " + nl + " del nonio: " + nl + (r.k === 2 ? "\u00a0décima" : "\u00a0décimas") + " = " + tD + ".";
    $("rTot").innerHTML = '<span class="az">' + r.e + '</span><span class="rj">' + fmt(r.d, 2).slice(1) + "</span>\u00a0mm";
  }
  function pone(v) { $("slide").value = lim(Math.round(v / AP) * AP, PMIN, PMAX).toFixed(2); render(); }
  function nudge(d) { pone(parseFloat($("slide").value) + d); }
  $("slide").addEventListener("input", render);
  // los signos, mantenidos, siguen solos
  [["minus", -AP], ["plus", AP]].forEach(function (q) {
    var b = $(q[0]), t = 0; b.addEventListener("pointerdown", function (e) { if (e.button) return; nudge(q[1]); t = setTimeout(function rep() { nudge(q[1]); t = setTimeout(rep, 60); }, 420); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (n) { b.addEventListener(n, function () { clearTimeout(t); }); });
    b.addEventListener("click", function (e) { if (!e.detail) nudge(q[1]); });
  });

  // ¿se ha pulsado «actualizar» en el navegador? Si es el móvil el que había quitado la página de la memoria, no llegó a cerrarse (falta la señal k) y no cuenta
  function actualizada(k) {
    var r = false, s = function (v) { return function () { try { sessionStorage.setItem(k, v); } catch (e) {} }; };
    try { var n = performance.getEntriesByType("navigation")[0]; r = sessionStorage.getItem(k) === "1" && (n ? n.type === "reload" : performance.navigation.type === 1); } catch (e) {}
    addEventListener("pagehide", s("1")); addEventListener("pageshow", s("0")); return r;
  }
  // al volver a entrar, la última medida; si se ha actualizado la página, desde el principio
  if (!actualizada("calibre:f")) try { var q0 = parseFloat(sessionStorage.getItem("calibre")); if (q0 >= PMIN && q0 <= PMAX) $("slide").value = q0; } catch (e) {}
  disp();
  /* ---- acercarse: la rueda, el panel táctil o dos dedos, en el calibre y en el detalle ---- */
  var OZ = {
    max: 9, grandes: 12.5 / D.K,
    toca: function (t) { return !!t.closest(".corr"); },
    boton: function () { return false; },
    suelta: function () { if (ag !== null) { ag = null; corr.classList.remove("cogida"); pone(v0); } },
    cambia: function (e) { gr.style.opacity = lim(.35 + (e.z - 1) * .3, .35, .9); }
  };
  Zoom(svg, OZ);
  Zoom($("sDet"), { max: 4 });
  // la corredera también se mueve arrastrándola, a lo largo de la regla
  var ag = null, v0 = 0;
  function mm(ev) { var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(gen.getScreenCTM().inverse()).x; }
  corr.addEventListener("pointerdown", function (ev) { if (ev.button || !ev.isPrimary) return; v0 = parseFloat($("slide").value); ag = mm(ev) - v0; corr.setPointerCapture(ev.pointerId); corr.classList.add("cogida"); ev.preventDefault(); });
  corr.addEventListener("pointermove", function (ev) { if (ag !== null) pone(mm(ev) - ag); });
  ["pointerup", "pointercancel"].forEach(function (e) { corr.addEventListener(e, function () { ag = null; corr.classList.remove("cogida"); }); });
  // al cambiar de idioma cambian las cifras y sus rótulos
  new MutationObserver(otra).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  render();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(otra);
  window.__cal = { pone: pone, D: function () { return D; }, pos: function () { return pos; } };
})();
