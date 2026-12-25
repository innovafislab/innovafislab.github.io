/* zoom.js: acercar y mover un dibujo SVG sin que cambie de tamaño en la página. INNOVA-FIS-LAB, CC BY-NC-SA 4.0
   La rueda, el panel táctil o dos dedos acercan justo el punto donde están; arrastrando el fondo se mueve; doble clic acerca una zona y otro devuelve la vista de antes.
   Zoom(svg, { max, toca(elemento): si ahí hay algo que se pulsa o se arrastra; boton(elemento): si se pulsa, y entonces un doble clic no acerca; suelta(): dejar lo que se estaba arrastrando, porque llega otro dedo;
               zona(x, y): [x, y, ancho, alto] de lo que hay en ese punto, para el doble clic; cambia(estado): tras cada cambio;
               grandes: a cuántos puntos de pantalla por unidad del dibujo se quedan cortas las imágenes; desde ahí, cada una se cambia por la suya grande, nombre-g.webp (las que llevan data-g="no", no) })
   Devuelve { g: grupo con todo lo dibujado (para pasar del ratón al dibujo, g.getScreenCTM()), inicio(), z(), cerca(): si toca usar las imágenes grandes, pinta() } */
window.Zoom = function (svg, o) {
  "use strict";
  o = o || {};
  var NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"), MX = o.max || 6;
  var z = 1, ex = 0, ey = 0, tz = 1, tx = 0, ty = 0, raf = 0, t0 = 0, ult = -1e9, antes = null;
  [].slice.call(svg.childNodes).forEach(function (n) { if (n.nodeName !== "defs") g.appendChild(n); });
  svg.appendChild(g);
  function toca(t) { return !!(o.toca && t && t.nodeType === 1 && o.toca(t)); }
  function boton(t) { return o.boton ? !!(t && t.nodeType === 1 && o.boton(t)) : toca(t); }
  // lo que se ve del dibujo sin acercar, en sus unidades (con los bordes que sobran si la proporción no es la misma)
  function caja() { var v = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), s = Math.min(r.width / v.width, r.height / v.height) || 1, w = r.width / s, h = r.height / s; return { x: v.x - (w - v.width) / 2, y: v.y - (h - v.height) / 2, w: w, h: h, s: s, r: r }; }
  function punto(e) { var c = caja(); return [c.x + (e.clientX - c.r.left) / c.s, c.y + (e.clientY - c.r.top) / c.s]; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function meta(nz, nx, ny) { var c = caja(); tz = nz < 1.015 ? 1 : Math.min(MX, nz); tx = lim(nx, (1 - tz) * (c.x + c.w), (1 - tz) * c.x); ty = lim(ny, (1 - tz) * (c.y + c.h), (1 - tz) * c.y); }
  function pinta() {
    if (z === 1) g.removeAttribute("transform"); else g.setAttribute("transform", "matrix(" + z.toFixed(5) + " 0 0 " + z.toFixed(5) + " " + ex.toFixed(3) + " " + ey.toFixed(3) + ")");
    svg.style.touchAction = tz > 1 ? "none" : "pan-y"; if (!mano) svg.style.cursor = tz > 1 ? "grab" : "";
    var c = caja(); if (o.grandes) grandes(z * c.s * (window.devicePixelRatio || 1) > o.grandes);
    if (o.cambia) { o.cambia({ z: z, cerca: gr, px: (ex + (z - 1) * c.x) * c.s, py: (ey + (z - 1) * c.y) * c.s, w: c.r.width, h: c.r.height }); }
    vuelta();
  }
  function ya() { z = tz; ex = tx; ey = ty; if (raf) { cancelAnimationFrame(raf); raf = 0; } pinta(); }
  function sigue(t) { raf = 0; var k = 1 - Math.exp(-Math.min(60, t0 ? t - t0 : 16) / 60); t0 = t; z += (tz - z) * k; ex += (tx - ex) * k; ey += (ty - ey) * k; if (Math.abs(tz - z) < .0015 * tz && Math.abs(tx - ex) + Math.abs(ty - ey) < .25) { t0 = 0; ya(); return; } pinta(); raf = requestAnimationFrame(sigue); }
  function anda() { if (!raf) { t0 = 0; raf = requestAnimationFrame(sigue); } }
  // las imágenes grandes no se piden hasta que hacen falta. Mientras llegan se ve la normal, y al alejarse vuelve ella
  var GR = null, gr = false;
  function grandes(si) {
    if (si === gr) return; gr = si;
    if (GR) GR.forEach(pon);
    else GR = [].filter.call(g.querySelectorAll("image"), function (n) { return n.getAttribute("data-g") !== "no"; }).map(function (n) {
      var q = { n: n, m: n.cloneNode(false), ok: false }, f = n.getAttribute("href").replace(".webp", "-g.webp"), i = new Image();
      q.m.removeAttribute("id"); q.m.style.display = "none"; n.parentNode.insertBefore(q.m, n.nextSibling);
      i.onload = function () {
        (i.decode ? i.decode() : Promise.resolve()).catch(function () {}).then(function () {
          // se pinta primero sin que se note, para que al cambiarla no parpadee
          q.m.setAttribute("href", f); q.m.style.opacity = .004; q.m.style.display = ""; setTimeout(function () { q.m.style.opacity = ""; q.ok = true; pon(q); }, 160);
        });
      };
      i.src = f; return q;
    });
  }
  function pon(q) { if (!q.ok) return; q.m.style.display = gr ? "" : "none"; q.n.style.display = gr ? "none" : ""; }
  // el punto p del dibujo se queda donde está
  function hacia(p, nz) { nz = lim(nz, 1, MX); var q = [(p[0] - tx) / tz, (p[1] - ty) / tz]; meta(nz, p[0] - q[0] * nz, p[1] - q[1] * nz); }
  function inicio() { antes = null; meta(1, 0, 0); anda(); }

  /* rueda y panel táctil. Entero y girando hacia fuera, la página sigue bajando */
  svg.addEventListener("wheel", function (e) {
    var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 300 : 1), t = performance.now(); if (!d) return;
    if (!e.ctrlKey && d > 0 && tz <= 1 && t - ult > 350) return;
    e.preventDefault(); ult = t; antes = null; hacia(punto(e), tz * lim(Math.exp(-d * (e.ctrlKey ? .011 : .0018)), .55, 1.8)); anda();
  }, { passive: false });
  // Safari en Mac
  var gz = 1; svg.addEventListener("gesturestart", function (e) { e.preventDefault(); gz = tz; }); svg.addEventListener("gesturechange", function (e) { e.preventDefault(); if (!dos) { hacia(punto(e), gz * e.scale); ya(); } }); svg.addEventListener("gestureend", function (e) { e.preventDefault(); });

  /* mover arrastrando el fondo, con el ratón */
  var mano = null;
  svg.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch" || tz <= 1 || e.button > 2 || (e.button === 0 && toca(e.target))) return;
    mano = { id: e.pointerId, p: punto(e), x: tx, y: ty }; ya(); svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; e.preventDefault();
  });
  svg.addEventListener("pointermove", function (e) { if (!mano || e.pointerId !== mano.id) return; var p = punto(e); antes = null; meta(tz, mano.x + p[0] - mano.p[0], mano.y + p[1] - mano.p[1]); ya(); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) { svg.addEventListener(n, function (e) { if (mano && e.pointerId === mano.id) { mano = null; pinta(); } }); });
  svg.addEventListener("contextmenu", function (e) { if (tz > 1) e.preventDefault(); });

  /* con los dedos: dos acercan y mueven; uno, ya acercado, mueve */
  var dos = null, uno = null, toque = null, finT = -1e9;
  function dedos(e) { return [].filter.call(e.touches, function (t) { return svg.contains(t.target); }); }
  function pinza(D) { var a = punto(D[0]), b = punto(D[1]); return { c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1 }; }
  svg.addEventListener("touchstart", function (e) {
    var D = dedos(e); finT = performance.now();
    if (D.length === 2) { e.preventDefault(); if (o.suelta) o.suelta(); uno = null; toque = null; antes = null; ya(); var P = pinza(D); dos = { d: P.d, z: tz, q: [(P.c[0] - tx) / tz, (P.c[1] - ty) / tz] }; return; }
    if (D.length !== 1) return;
    var t = D[0], b = toca(t.target); if (b || tz > 1) e.preventDefault();
    toque = boton(t.target) ? null : { x: t.clientX, y: t.clientY, t: finT };
    if (!b && tz > 1) uno = { p: punto(t), x: tx, y: ty };
  }, { passive: false });
  svg.addEventListener("touchmove", function (e) {
    var D = dedos(e); if (toque && D[0] && Math.hypot(D[0].clientX - toque.x, D[0].clientY - toque.y) > 9) toque = null;
    if (dos && D.length >= 2) { e.preventDefault(); var P = pinza(D), n = lim(dos.z * P.d / dos.d, 1, MX); meta(n, P.c[0] - dos.q[0] * n, P.c[1] - dos.q[1] * n); ya(); }
    else if (uno && D.length === 1) { e.preventDefault(); var p = punto(D[0]); antes = null; meta(tz, uno.x + p[0] - uno.p[0], uno.y + p[1] - uno.p[1]); ya(); }
  }, { passive: false });
  var pre = null;
  function levanta(e) {
    var D = dedos(e), t = performance.now(); finT = t;
    if (dos && D.length < 2) { dos = null; uno = D.length === 1 && tz > 1 ? { p: punto(D[0]), x: tx, y: ty } : null; return; }
    if (D.length) return; uno = null;
    if (toque && e.type === "touchend" && t - toque.t < 280) { if (pre && t - pre.t < 340 && Math.hypot(pre.x - toque.x, pre.y - toque.y) < 32) { doble(punto({ clientX: toque.x, clientY: toque.y })); pre = null; } else pre = { x: toque.x, y: toque.y, t: t }; }
    toque = null;
  }
  svg.addEventListener("touchend", levanta); svg.addEventListener("touchcancel", levanta);

  /* doble clic: se acerca a lo que hay ahí; otro, vuelve a como estaba */
  function doble(p) {
    if (antes) { var a = antes; antes = null; meta(a[0], a[1], a[2]); anda(); return; }
    var a0 = [tz, tx, ty], q = [(p[0] - tx) / tz, (p[1] - ty) / tz], c = caja(), r = o.zona && o.zona(q[0], q[1]), n = 0;
    if (r) { n = Math.min(MX, .97 * Math.min(c.w / r[2], c.h / r[3])); if (n > tz * 1.12) meta(n, c.x + c.w / 2 - (r[0] + r[2] / 2) * n, c.y + c.h / 2 - (r[1] + r[3] / 2) * n); else n = 0; }
    if (!n) { if (tz > 1.6) { inicio(); return; } hacia(p, tz * 2.4); }
    antes = a0; anda();
  }
  // lo que se pulsó: el doble clic llega al dibujo entero si algo había cogido el ratón para arrastrarse
  var abajo = null; svg.addEventListener("pointerdown", function (e) { abajo = e.target; }, true);
  svg.addEventListener("dblclick", function (e) { if (performance.now() - finT < 900 || boton(abajo)) return; e.preventDefault(); doble(punto(e)); });

  /* «Vista inicial»: solo cuando está acercado */
  var bt = document.createElement("button"), pad = svg.parentNode; bt.type = "button"; bt.className = "zini"; bt.textContent = "Vista inicial"; bt.hidden = true; bt.addEventListener("click", inicio);
  if (getComputedStyle(pad).position === "static") pad.style.position = "relative"; pad.appendChild(bt);
  var cab = document.querySelector("header"); if (cab && !/sticky|fixed/.test(getComputedStyle(cab).position)) cab = null;
  // en la esquina del dibujo, y siempre por debajo de la cabecera de la página
  function vuelta() {
    var v = tz <= 1; if (bt.hidden !== v) bt.hidden = v; if (v) return;
    var a = svg.getBoundingClientRect(), b = pad.getBoundingClientRect(), t = Math.max(a.top, Math.min(a.bottom - 50, cab ? cab.getBoundingClientRect().bottom : 0));
    bt.style.left = a.left - b.left - pad.clientLeft + 10 + "px"; bt.style.top = t - b.top - pad.clientTop + 10 + "px";
  }
  addEventListener("scroll", vuelta, { passive: true });
  if (!document.getElementById("zoomcss")) {
    var s = document.createElement("style"); s.id = "zoomcss";
    s.textContent = ".zini{position:absolute;z-index:5;height:30px;padding:0 12px;border-radius:15px;border:1px solid rgba(45,52,62,.3);background:linear-gradient(#fff,#eef0f2);color:#2c343d;font:600 12.5px/1 InterT,Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 1px 1.5px rgba(20,30,45,.15),inset 0 1px 0 rgba(255,255,255,.85)}.zini:hover{background:linear-gradient(#fff,#e6e9ec)}.zini[hidden]{display:none}.zini:focus-visible{outline:2px solid #1f6fd0;outline-offset:2px}html.dk .zini{background:linear-gradient(#323d49,#262f39);border-color:rgba(255,255,255,.24);color:#e3e8ee;box-shadow:0 1px 2px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.07)}";
    document.head.appendChild(s);
  }
  addEventListener("resize", function () { requestAnimationFrame(function () { meta(tz, tx, ty); ya(); }); });
  pinta();
  return { g: g, inicio: inicio, z: function () { return z; }, cerca: function () { return gr; }, pinta: pinta };
};
