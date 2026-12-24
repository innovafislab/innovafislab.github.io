(function () {
  "use strict";
  // Las piezas son imágenes hechas con la misma luz (img/recursos/cal-*.webp): cuerpo, corredera, varilla y pieza, a 12 puntos por milímetro, y las dos escalas del detalle, a 44.
  // Todo se coloca en milímetros: x = 0, la cara de la boca fija; y = 0, la línea en que se juntan la regla y el nonio; y, hacia abajo. La corredera se mueve lo que mide la pieza.
  var AP = 0.05, NS = "http://www.w3.org/2000/svg", RED = "#b3261e", DIR = "img/recursos/cal-";
  var ZL = 5.2, ZW = 26, ZT = 4.55, ZH = 9.2; // detalle: milímetros a la izquierda del cero del nonio, ancho, lo que se ve por encima de la línea de unión y alto
  var $ = function (id) { return document.getElementById(id); };
  function fmt(v, d) { return v.toFixed(d).replace(".", ","); }
  function split(L) {
    var e = Math.floor(L + 1e-9), k = Math.round((L - e) / AP);
    if (k >= 20) { e += 1; k = 0; }
    return { e: e, k: k, d: k * AP, L: e + k * AP };
  }
  function el(p, t, a) { var n = document.createElementNS(NS, t); for (var k in a) n.setAttribute(k, a[k]); p.appendChild(n); return n; }
  function set(n, a) { for (var k in a) n.setAttribute(k, a[k]); }
  // imagen que cubre de x0 a x1 y de y0 (abajo) a y1 (arriba), en milímetros
  function im(p, f, x0, x1, y0, y1) { return el(p, "image", { href: DIR + f + ".webp", x: x0, y: -y1, width: x1 - x0, height: y1 - y0, preserveAspectRatio: "none" }); }
  function txt(p, a, s) { var n = el(p, "text", a); n.textContent = s || ""; return n; }

  var svg = $("cal"), F = "InterT,sans-serif";
  var defs = el(svg, "defs", {});
  defs.innerHTML = '<clipPath id="cPz"><rect id="cPzR" x="0" y="8" width="20" height="34"/></clipPath><clipPath id="cDet"><rect id="cDetR" rx="5"/></clipPath>' +
    '<linearGradient id="gBo" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#1d1208" stop-opacity=".5"/><stop offset="1" stop-color="#1d1208" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="gSo" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#10151b" stop-opacity=".42"/><stop offset=".45" stop-color="#10151b" stop-opacity=".15"/><stop offset="1" stop-color="#10151b" stop-opacity="0"/></linearGradient>';
  /* ---- el calibre entero ---- */
  var gen = el(svg, "g", {});
  var var_ = im(gen, "varilla", 99, 173, 0, 10);
  im(gen, "cuerpo", -20, 172, -43, 31);
  var pz = el(gen, "g", { "clip-path": "url(#cPz)" });
  im(pz, "pieza", -2, 54, -33, -11);
  el(pz, "rect", { x: 0, y: 16, width: 1.1, height: 12, fill: "url(#gBo)" });
  var bo2 = el(pz, "rect", { x: 0, y: 16, width: 1.1, height: 12, fill: "url(#gBo)" });
  // cota sobre la pieza
  var cota = el(gen, "path", { fill: "none", stroke: "#3a2410", "stroke-width": .24, "stroke-linecap": "round", "stroke-linejoin": "round" });
  var cotaT = txt(gen, { "text-anchor": "middle", "font-size": 3.2, "font-weight": 650, "font-family": F, fill: "#33200e", y: 21.6 });
  var corr = el(gen, "g", { "class": "corr" });
  im(corr, "corredera", -14, 38, -43, 31);
  el(corr, "path", { d: "M-1 -16 H28.2 V-1 L26 18 H15 L10 32 L4 38 H0 V8 H-1 Z", fill: "transparent" });
  var etq = el(gen, "g", {}), etqR = el(etq, "rect", { width: 18, height: 4.6, rx: .8, y: 30.2, fill: "#fff", stroke: "#cfa577", "stroke-width": .22 }), etqT = txt(etq, { "text-anchor": "middle", "font-size": 3.2, "font-weight": 650, "font-family": F, fill: "#33200e", y: 33.6 });
  var lente = el(gen, "rect", { y: -ZT, width: ZW, height: ZH, rx: .9, fill: "none", stroke: RED, "stroke-width": .3 });
  /* ---- el detalle ---- */
  var rot = txt(svg, { "font-size": 11, "font-weight": 600, "font-family": F, "class": "rotd" }, "Detalle del nonio");
  var det = el(el(svg, "g", { "clip-path": "url(#cDet)" }), "svg", { preserveAspectRatio: "none" });
  var fondo = el(det, "rect", { y: -ZT, width: ZW, height: ZH, "class": "papel" });
  el(det, "rect", { x: -20, y: 2.35, width: 140, height: 2.2, fill: "url(#gSo)" });
  im(det, "detR", -7, 80, -2.6, 5);
  var dn = el(det, "g", {});
  im(dn, "detN", -2.4, 23.6, -5.2, .8);
  var hr = { stroke: RED, "stroke-width": .19, "stroke-linecap": "butt" };
  var mE = el(det, "path", hr), m0 = el(det, "path", hr), mR = el(det, "path", hr), mN = el(det, "path", hr), aro = el(det, "circle", { cy: 0, r: .46, fill: "none", stroke: RED, "stroke-width": .12 });
  var rj = { "font-weight": 700, "font-family": F, fill: RED, "font-size": .86, "class": "rj" };
  var tE1 = txt(det, rj), tE2 = txt(det, rj), tD = txt(det, rj);
  set(tE1, { "text-anchor": "end", y: 3.32 }); set(tE2, { "text-anchor": "end", y: 4.32 }); set(tD, { y: 4.36 });
  var marco = el(svg, "rect", { rx: 5, fill: "none", stroke: RED, "stroke-width": 1.2 });

  /* ---- dos encuadres: en pantalla ancha, el calibre entero; en el móvil, la parte que se lee y el detalle debajo ---- */
  var MQ = matchMedia("(max-width: 640px) and (orientation: portrait)"), E = null;
  function encuadre() {
    var mob = MQ.matches; E = mob ? { K: 4, X: 112, Y: 104, ix: 50, iy: 276, k: 372 / ZW } : { K: 3.5, X: 57, Y: 90.5, ix: 402, iy: 117, k: 15 };
    var w = ZW * E.k, h = ZH * E.k;
    svg.setAttribute("viewBox", mob ? "50 2 372 " + (E.iy + h) : "0 0 800 258");
    gen.setAttribute("transform", "translate(" + E.X + " " + E.Y + ") scale(" + E.K + ")");
    set(rot, { x: mob ? E.ix : E.ix + w, "text-anchor": mob ? "start" : "end", y: E.iy - 6, "font-size": mob ? 14 : 11 }); set(det, { x: E.ix, y: E.iy, width: w, height: h }); [marco, $("cDetR")].forEach(function (n) { set(n, { x: E.ix, y: E.iy, width: w, height: h }); }); svg.style.overflow = mob ? "hidden" : "visible";
  }
  encuadre();
  if (MQ.addEventListener) MQ.addEventListener("change", function () { encuadre(); if (pos !== null) draw(pos, split(tgt)); });

  var pos = null, tgt = null, raf = 0;
  function render() {
    tgt = split(parseFloat($("slide").value)).L;
    if (pos === null) pos = tgt;
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    var d = tgt - pos;
    pos = Math.abs(d) < 0.003 ? tgt : pos + d * 0.22;
    draw(pos, split(tgt));
    raf = pos === tgt ? 0 : requestAnimationFrame(step);
  }
  function rayaR(m) { return m % 10 === 0 ? 2.10 : m % 5 === 0 ? 1.62 : 1.15; }
  function rayaN(i) { return i % 10 === 0 ? 1.70 : i % 2 === 0 ? 1.45 : .98; }
  function draw(P, r) {
    var tr = "translate(" + P.toFixed(4) + " 0)", s = fmt(r.L, 2) + " mm", c = 24.6, a = Math.min(1.5, P / 3), x1 = .5, x2 = P - .5;
    corr.setAttribute("transform", tr); dn.setAttribute("transform", tr); var_.setAttribute("transform", "translate(" + (P - 5).toFixed(4) + " 0)");
    $("cPzR").setAttribute("width", Math.max(0, P));
    bo2.setAttribute("transform", "translate(" + P + " 0) scale(-1 1)");
    cota.setAttribute("d", "M" + x1 + " " + c + " H" + x2 + " M" + (x1 + a) + " " + (c - a * .55) + " L" + x1 + " " + c + " L" + (x1 + a) + " " + (c + a * .55) + " M" + (x2 - a) + " " + (c - a * .55) + " L" + x2 + " " + c + " L" + (x2 - a) + " " + (c + a * .55));
    var cabe = P >= 18.5; cotaT.textContent = cabe ? s : ""; cotaT.setAttribute("x", P / 2);
    etq.style.display = cabe ? "none" : ""; etqT.textContent = s; set(etqT, { x: P / 2 }); set(etqR, { x: P / 2 - 9 });
    var x0 = P - ZL; lente.setAttribute("x", x0);
    det.setAttribute("viewBox", x0.toFixed(4) + " " + -ZT + " " + ZW + " " + ZH); fondo.setAttribute("x", x0);
    // en rojo: la última raya de la regla antes del cero, el cero del nonio y las dos rayas que coinciden
    mE.setAttribute("d", "M" + r.e + " 0 V" + -rayaR(r.e)); m0.setAttribute("d", "M" + P + " 0 V1.70");
    mR.setAttribute("d", "M" + (r.e + r.k) + " 0 V" + -rayaR(r.e + r.k)); mN.setAttribute("d", "M" + (P + r.k * .95) + " 0 V" + rayaN(r.k));
    aro.setAttribute("cx", r.e + r.k);
    tE1.textContent = String(r.e / 10).replace(".", ",") + " cm"; tE2.textContent = "= " + r.e + " mm"; tE1.setAttribute("x", P - 1.2); tE2.setAttribute("x", P - 1.2);
    var xd = P + r.k * .95, ad = xd - 2.2 < P - .2 ? "start" : (xd + 2.2 > x0 + ZW - .3 ? "end" : "middle");
    set(tD, { x: ad === "start" ? P - .3 : ad === "end" ? x0 + ZW - .4 : xd, "text-anchor": ad }); tD.textContent = "+" + fmt(r.d, 2) + " mm";
    $("rInt").textContent = r.e + " mm";
    $("rDec").textContent = fmt(r.d, 2) + " mm";
    var nl = fmt(r.k / 2, r.k % 2 ? 1 : 0);
    $("rDecTxt").textContent = "Coincide la raya " + nl + " del nonio: " + nl + (r.k === 2 ? " décima" : " décimas") + " = " + fmt(r.d, 2) + " mm.";
    $("rTot").textContent = fmt(r.L, 2) + " mm";
  }
  function pone(v) { $("slide").value = Math.min(50, Math.max(2, Math.round(v / AP) * AP)).toFixed(2); render(); }
  function nudge(d) { pone(parseFloat($("slide").value) + d); }
  $("slide").addEventListener("input", render);
  $("minus").addEventListener("click", function () { nudge(-AP); });
  $("plus").addEventListener("click", function () { nudge(AP); });
  // la corredera también se mueve arrastrándola
  var ag = null;
  function mm(ev) { var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return (p.matrixTransform(svg.getScreenCTM().inverse()).x - E.X) / E.K; }
  corr.addEventListener("pointerdown", function (ev) { ag = mm(ev) - parseFloat($("slide").value); corr.setPointerCapture(ev.pointerId); corr.classList.add("cogida"); ev.preventDefault(); });
  corr.addEventListener("pointermove", function (ev) { if (ag !== null) pone(mm(ev) - ag); });
  ["pointerup", "pointercancel"].forEach(function (e) { corr.addEventListener(e, function () { ag = null; corr.classList.remove("cogida"); }); });
  render();
})();
