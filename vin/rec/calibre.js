(function () {
  "use strict";
  // Las piezas son imágenes hechas con la misma luz (img/recursos/calibre-*.webp): cuerpo, corredera, varilla y pieza, a 12 puntos por milímetro, y las dos escalas del detalle, a 44.
  // Se ven como las ve quien está sentado delante: algo inclinadas y sin perspectiva, así que a lo ancho todo está a escala. En milímetros: x = 0, la cara de la boca fija; y = 0, la línea en que se juntan la regla y el nonio; y, hacia abajo. La corredera se mueve lo que mide la pieza.
  // Las dos escalas empiezan D0 milímetros a la derecha de las bocas, como en un calibre de verdad
  var AP = 0.05, D0 = 8, NS = "http://www.w3.org/2000/svg", RED = "#b3261e", DIR = "img/recursos/calibre-";
  var ZL = 5.2, ZW = 26, ZT = 5.1, ZH = 9.7; // detalle: milímetros a la izquierda del cero del nonio, ancho, lo que se ve por encima de la línea de unión y alto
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
    '<linearGradient id="gBr" x1="0" y1="0" x2="1" y2=".32"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".22" stop-color="#fff" stop-opacity=".22"/><stop offset=".42" stop-color="#fff" stop-opacity=".85"/><stop offset=".62" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".40"/></linearGradient>';
  /* ---- el calibre entero ---- */
  var gen = el(svg, "g", {});
  var var_ = el(gen, "g", {}); im(var_, "varilla", 164, 223, -2, 9);
  im(gen, "cuerpo", -21, 176, -44, 30);
  var pz = el(gen, "g", { "clip-path": "url(#cPz)" });
  im(pz, "pieza", -3, 56, -37, -9);
  el(pz, "rect", { x: 0, y: 14.8, width: 1.1, height: 12, fill: "url(#gBo)" });
  var bo2 = el(pz, "rect", { x: 0, y: 14.8, width: 1.1, height: 12, fill: "url(#gBo)" });
  // cota sobre la pieza
  var cota = el(gen, "path", { fill: "none", stroke: "#3a2410", "stroke-width": .24, "stroke-linecap": "round", "stroke-linejoin": "round" });
  var cotaT = txt(gen, { "text-anchor": "middle", "font-size": 3.2, "font-weight": 650, "font-family": F, fill: "#33200e", y: 20.6 });
  var corr = el(gen, "g", { "class": "corr" });
  im(corr, "corredera", -16, 46, -44, 30);
  el(corr, "path", { d: "M-1 -16 H35 V13 L30 17 H15 L10 30 L4 37 H0 V10 H-1 Z", fill: "transparent" });
  var etq = el(gen, "g", {}), etqR = el(etq, "rect", { width: 18, height: 4.6, rx: .8, y: 38.9, fill: "#fff", stroke: "#cfa577", "stroke-width": .22 }), etqT = txt(etq, { "text-anchor": "middle", "font-size": 3.2, "font-weight": 650, "font-family": F, fill: "#33200e", y: 42.3 });
  var lente = el(gen, "rect", { y: -ZT, width: ZW, height: ZH, rx: .9, fill: "none", stroke: RED, "stroke-width": .3 });
  /* ---- el detalle ---- */
  var rot = txt(svg, { "font-size": 11, "font-weight": 600, "font-family": F, "class": "rotd" }, "Detalle del nonio");
  var det = el(el(svg, "g", { "clip-path": "url(#cDet)" }), "svg", { preserveAspectRatio: "none" });
  im(det, "detR", -7, 80, -.4, 5.6);
  var dn = el(det, "g", {});
  im(dn, "detN", -5.5, 23.1, -5, .35);
  // el brillo de la luz que entra por la izquierda
  var bri = el(det, "rect", { y: -ZT, width: ZW, height: ZH, fill: "url(#gBr)", "pointer-events": "none", style: "mix-blend-mode:soft-light" });
  var hr = { stroke: RED, "stroke-width": .19, "stroke-linecap": "butt" };
  var mE = el(det, "path", hr), m0 = el(det, "path", hr), mR = el(det, "path", hr), mN = el(det, "path", hr), aro = el(det, "circle", { cy: 0, r: .46, fill: "none", stroke: RED, "stroke-width": .12 });
  var rj = { "font-weight": 700, "font-family": F, fill: RED, "font-size": .86, "class": "rj" };
  var tE1 = txt(det, rj), tE2 = txt(det, rj), tD = txt(det, rj);
  set(tE1, { "text-anchor": "end", y: 2.5 }); set(tE2, { "text-anchor": "end", y: 3.5 }); set(tD, { y: 4.32 });
  var marco = el(svg, "rect", { rx: 5, fill: "none", stroke: RED, "stroke-width": 1.2 });

  /* ---- tres encuadres: en pantalla grande, el calibre entero y el detalle debajo de la regla; si es ancha y baja, el detalle, más grande, a la derecha; en el móvil, la parte que se lee y el detalle debajo ---- */
  var MQ = matchMedia("(max-width: 640px) and (orientation: portrait)"), E = null;
  function encuadre() {
    var mob = MQ.matches, an = svg.parentNode.clientWidth - 32, al = parseFloat(getComputedStyle(svg).maxHeight) || 1e4, baja = !mob && an / al > 3.6; E = mob ? { K: 3.8, X: 108, Y: 98, ix: 50, iy: 284, k: 372 / ZW } : baja ? { K: 3.4, X: 56, Y: 88, ix: 636, iy: 84, k: 18.4 } : { K: 3.4, X: 56, Y: 88, ix: 398, iy: 113, k: 15 };
    var w = ZW * E.k, h = ZH * E.k;
    svg.setAttribute("viewBox", mob ? "50 0 372 " + (E.iy + h) : baja ? "0 0 1126 270" : "0 0 800 270");
    gen.setAttribute("transform", "translate(" + E.X + " " + E.Y + ") scale(" + E.K + ")");
    set(rot, { x: mob ? E.ix : E.ix + w, "text-anchor": mob ? "start" : "end", y: E.iy - 6, "font-size": mob ? 14 : 11 }); set(det, { x: E.ix, y: E.iy, width: w, height: h }); [marco, $("cDetR")].forEach(function (n) { set(n, { x: E.ix, y: E.iy, width: w, height: h }); });
  }
  encuadre();
  var enc = 0;
  function otra() { if (!enc) enc = requestAnimationFrame(function () { enc = 0; encuadre(); if (pos !== null) draw(pos, split(tgt)); }); }
  if (MQ.addEventListener) MQ.addEventListener("change", otra);
  window.addEventListener("resize", otra);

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
  function rayaR(m) { return .951 * (m % 10 === 0 ? 2.55 : m % 5 === 0 ? 2 : 1.45); }
  function rayaN(i) { return .862 * (i % 10 === 0 ? 2 : i % 2 === 0 ? 1.65 : 1.15) - .05; }
  function draw(P, r) {
    var tr = "translate(" + P.toFixed(4) + " 0)", s = fmt(r.L, 2) + " mm", c = 23.4, a = Math.min(1.5, P / 3), x1 = .5, x2 = P - .5;
    corr.setAttribute("transform", tr); dn.setAttribute("transform", tr); var_.setAttribute("transform", "translate(" + (P - 50).toFixed(4) + " 0)");
    $("cPzR").setAttribute("width", Math.max(0, P));
    bo2.setAttribute("transform", "translate(" + P + " 0) scale(-1 1)");
    cota.setAttribute("d", "M" + x1 + " " + c + " H" + x2 + " M" + (x1 + a) + " " + (c - a * .55) + " L" + x1 + " " + c + " L" + (x1 + a) + " " + (c + a * .55) + " M" + (x2 - a) + " " + (c - a * .55) + " L" + x2 + " " + c + " L" + (x2 - a) + " " + (c + a * .55));
    var cabe = P >= 18.5; cotaT.textContent = cabe ? s : ""; cotaT.setAttribute("x", P / 2);
    etq.style.display = cabe ? "none" : ""; etqT.textContent = s; set(etqT, { x: P / 2 }); set(etqR, { x: P / 2 - 9 });
    var x0 = P - ZL; lente.setAttribute("x", x0 + D0); bri.setAttribute("x", x0);
    det.setAttribute("viewBox", x0.toFixed(4) + " " + -ZT + " " + ZW + " " + ZH);
    // en rojo: la última raya de la regla antes del cero, el cero del nonio y las dos rayas que coinciden
    mE.setAttribute("d", "M" + r.e + " 0 V" + -rayaR(r.e)); m0.setAttribute("d", "M" + P + " 0 V" + rayaN(0));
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
  // la rueda, el panel táctil o dos dedos acercan el calibre y su detalle; la mesa de debajo se acerca con ellos
  var mesa = 0, mesaB = "", ZM = Zoom(svg, {
    max: 8, grandes: 3.2,
    toca: function (t) { return !!t.closest(".corr"); },
    boton: function () { return false; },
    suelta: function () { if (ag !== null) { ag = null; corr.classList.remove("cogida"); pone(v0); } },
    zona: function (x, y) {
      var w = ZW * E.k, h = ZH * E.k; if (x > E.ix && x < E.ix + w && y > E.iy - 16 && y < E.iy + h) return [E.ix, E.iy, w, h];
      var X = (x - E.X) / E.K, Y = (y - E.Y) / E.K, r = Y > 12 || X < 2 ? [-17, -4, Math.max(40, pos + 32), 45] : [pos - ZL + D0 - 4, -14, ZW + 8, 25]; return [E.X + r[0] * E.K, E.Y + r[1] * E.K, r[2] * E.K, r[3] * E.K];
    },
    cambia: function (e) {
      // de cerca, la mesa lleva encima el grano del laminado, en un trozo que se repite
      if (e.cerca && !mesa) { mesa = 1; var n = 2, B = ["grano-g", "mesa-g"].map(function (f) { var i = new Image(); i.onload = function () { if (!--n) { mesa = 2; ZM.pinta(); } }; i.src = DIR + f + ".webp"; return "url(" + i.src + ")"; }).join(); mesaB = B; }
      var s = Math.max(e.w / 1600, e.h / 755), w = 1600 * s, h = 755 * s, g = e.cerca && mesa === 2, b = svg.style;
      var t = w * e.z + "px " + h * e.z + "px", p = e.z * (e.w - w) / 2 + e.px + "px " + (e.z * (e.h - h) / 2 + e.py) + "px";
      b.backgroundImage = g ? mesaB : ""; b.backgroundBlendMode = g ? "soft-light,normal" : ""; b.backgroundRepeat = g ? "repeat,no-repeat" : "";
      b.backgroundSize = e.z === 1 ? "" : g ? 128 * e.z + "px," + t : t; b.backgroundPosition = e.z === 1 ? "" : g ? e.px + "px " + e.py + "px," + p : p;
    }
  });
  // la corredera también se mueve arrastrándola
  var ag = null, v0 = 0;
  function mm(ev) { var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return (p.matrixTransform(ZM.g.getScreenCTM().inverse()).x - E.X) / E.K; }
  corr.addEventListener("pointerdown", function (ev) { if (ev.button || !ev.isPrimary) return; v0 = parseFloat($("slide").value); ag = mm(ev) - v0; corr.setPointerCapture(ev.pointerId); corr.classList.add("cogida"); ev.preventDefault(); });
  corr.addEventListener("pointermove", function (ev) { if (ag !== null) pone(mm(ev) - ag); });
  ["pointerup", "pointercancel"].forEach(function (e) { corr.addEventListener(e, function () { ag = null; corr.classList.remove("cogida"); }); });
  render();
})();
