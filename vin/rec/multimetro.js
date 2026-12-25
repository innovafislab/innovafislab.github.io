  /* ================= Dibujo: placa ================= */
  // Lo que se ve son imágenes hechas con la misma luz (img/recursos/mm-*.webp), a 2 puntos por unidad: el tablero con todo montado; lo que cambia de él (interruptores abiertos y apagados), encima; el multímetro; las 22 posiciones de su rueda; y las clavijas y las puntas. Encima se escribe lo que hay que leer.
  var SW = { J1: "S₁", J3: "S₂" }, DIR = "img/recursos/mm-";
  function foto(f, x, y, w, h, extra) { return '<image href="' + DIR + f + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (extra || "") + "/>"; }
  function capa(id, f, x, y, w, h) { return '<g id="' + id + '">' + foto(f, x, y, w, h) + "</g>"; }
  function pad(id) {
    var p = PADS[id];
    return p.l ? '<text x="' + (p.x + (p.d || (p.r ? 16 : -15))) + '" y="' + (p.y - 13) + '" text-anchor="middle" font-size="20" ' + MATH + ' fill="' + INK + '">' + p.l + "</text>" : "";
  }
  function lbl(x, y, name, val, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "start") + '" font-size="18" ' + SANS + ' fill="' + INK + '"><tspan font-weight="700">' + name + '</tspan><tspan x="' + x + '" dy="20" font-size="16" fill="#46505c">' + val + "</tspan></text>";
  }
  function switchSvg(id, a, b) {
    // interruptor de cuchilla: en la imagen, cerrado; abierto, con la cuchilla levantada
    var p = PADS[a], q = PADS[b], on = st[id], y = p.y, x0 = p.x + 16, x1 = q.x - 16;
    var h = '<g class="click sw" data-jumper="' + id + '" role="switch" tabindex="0" aria-checked="' + on + '" aria-label="Interruptor ' + SW[id] + (on ? " cerrado" : " abierto") + '. Pulsa para ' + (on ? "abrirlo" : "cerrarlo") + '">';
    h += '<rect class="swbase" x="' + (x0 - 5) + '" y="' + (y - 26) + '" width="' + (x1 - x0 + 10) + '" height="70" rx="9" fill="transparent"/>';
    return h + '<text x="' + ((x0 + x1) / 2) + '" y="' + (y + 40) + '" text-anchor="middle" font-size="16" font-weight="700" ' + SANS + ' fill="' + INK + '">' + SW[id] + ' <tspan fill="' + (on ? "#1f7a4d" : "#b3261e") + '">' + (on ? "cerrado" : "abierto") + "</tspan></text></g>";
  }
  function toggle(id, x, y, on) {
    return '<g class="click" data-switch="' + id + '" role="switch" tabindex="0" aria-checked="' + on + '" aria-label="Alimentación"><rect class="swbase" x="' + (x - 5) + '" y="' + (y - 6) + '" width="108" height="34" rx="6" fill="transparent"/>' +
      '<text x="' + (x + 62) + '" y="' + (y + 17) + '" font-size="15" font-weight="700" ' + SANS + ' fill="' + (on ? "#1f7a4d" : "#4a5562") + '">' + (on ? "ON" : "OFF") + "</text></g>";
  }
  function vfmt(v) { return v.toFixed(1).replace(".", ","); }
  // cifras rojas de siete segmentos; x, borde derecho de la última
  function led(txt, x, y, k) {
    var h = "", cs = [], i;
    for (i = 0; i < txt.length; i++) { if (txt[i] === ",") cs[cs.length - 1].p = 1; else cs.push({ c: txt[i] }); }
    while (cs.length < 3) cs.unshift({ c: " " });
    cs.forEach(function (c, n) {
      var sp = segPoly(0, 0), on = SEG[c.c] || "";
      h += '<g transform="translate(' + (x - (cs.length - n) * 54 * k) + " " + y + ") scale(" + k + ') skewX(-6)">';
      ["a", "b", "c", "d", "e", "f", "g"].forEach(function (s) { h += '<polygon points="' + pts(sp[s]) + '" fill="' + (on.indexOf(s) >= 0 ? "#ff4a36" : "rgba(255,80,60,.07)") + '"/>'; });
      if (c.p) h += '<circle cx="' + sp.dp[0] + '" cy="' + sp.dp[1] + '" r="4.4" fill="#ff4a36"/>';
      h += "</g>";
    });
    return h;
  }
  function vknob(kind, cx, cy) {
    var v = kind === "ac" ? st.vac : st.vdc, M = VMAX[kind], a = (-135 + 270 * v / M) * Math.PI / 180, h = "";
    function btn(dx, sgn, ch) {
      return '<g class="click" data-vbtn="' + kind + ":" + sgn + '" role="button" tabindex="0" aria-label="' + (sgn > 0 ? "Subir" : "Bajar") + ' tensión"><text x="' + (cx + dx) + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="700" ' + SANS + ' fill="' + INK + '">' + ch + '</text><circle cx="' + (cx + dx) + '" cy="' + cy + '" r="14" fill="transparent"/></g>';
    }
    h += btn(-31, -1, "−") + btn(31, 1, "+");
    h += '<g class="grab" data-vknob="' + kind + '" role="slider" tabindex="0" aria-label="Tensión de la fuente" aria-valuemin="0" aria-valuemax="' + M + '" aria-valuenow="' + v + '">';
    h += '<path d="M' + (cx + 3.5 * Math.sin(a)).toFixed(1) + " " + (cy - 3.5 * Math.cos(a)).toFixed(1) + " L" + (cx + 11.6 * Math.sin(a)).toFixed(1) + " " + (cy - 11.6 * Math.cos(a)).toFixed(1) + '" stroke="#f4f6f8" stroke-width="2.4" stroke-linecap="round"/>';
    return h + '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="transparent"/></g>';
  }
  function supplyBox(x, y, h0, title, big, sub, on, swId, kind) {
    var ac = kind === "ac", h = '<text x="' + (x + 12) + '" y="' + (y + 24) + '" font-size="10.5" font-weight="700" letter-spacing=".02em" ' + SANS + ' fill="#4a5562">' + title + "</text>", ky = ac ? y + 84 : y + 104;
    h += on ? led(vfmt(ac ? st.vac : st.vdc), x + 78, y + 39.5, .315) : "";
    h += '<text x="' + (x + 100) + '" y="' + (y + 57) + '" text-anchor="end" font-size="12.5" font-weight="700" ' + SANS + ' fill="#c9ced3">' + (ac ? "V~" : "V⎓") + "</text>";
    h += vknob(kind, x + 50, ky);
    h += '<text x="' + (x + 12) + '" y="' + (ky + (ac ? 31 : 35)) + '" font-size="11" ' + SANS + ' fill="#46505c">0 – ' + VMAX[kind] + " V" + (sub ? " · " + sub : "") + "</text>";
    return h + toggle(swId, x + 12, y + h0 - 42, on);
  }
  function drawBoard() {
    var h = foto("placa", 0, 0, 834, 656);
    h += capa("cJ1", "s1a", 232, 80, 150, 104) + capa("cJ3", "s2a", 232, 324, 150, 104) + capa("cdcOn", "dcoff", 40, 218, 64, 34) + capa("cacOn", "acoff", 40, 454, 64, 34);
    function title(t, y) { return '<text x="42" y="' + y + '" font-size="14" font-weight="700" letter-spacing=".06em" ' + SANS + ' fill="#6d634b">' + t + "</text>"; }
    h += title("CIRCUITO DE CONTINUA", 38) + title("CIRCUITO DE ALTERNA", 324) + title("COMPONENTES SUELTOS", 528);
    h += lbl(458, 166, "R₁", "10 Ω") + lbl(614, 184, "R₂", "12 Ω") + lbl(458, 404, "R₃", "1 kΩ") + lbl(614, 412, "R₄", "470 Ω");
    h += lbl(108, 604, "Rₓ", "¿?") + lbl(318, 614, "C₁", "¿?") + lbl(512, 614, "C₂", "¿?");
    h += '<text x="152" y="108" text-anchor="middle" font-size="20" font-weight="700" ' + SANS + ' fill="#c8312b">+</text><text x="152" y="212" text-anchor="middle" font-size="22" font-weight="700" ' + SANS + ' fill="#2a2d32">−</text>';
    Object.keys(PADS).forEach(function (k) { if (!PADS[k].t) h += pad(k); });
    $("board").innerHTML = h;
    drawDyn();
  }
  function drawDyn() {
    ["J1", "J3", "dcOn", "acOn"].forEach(function (k) { $("c" + k).style.display = st[k] ? "none" : ""; });
    $("dyn").innerHTML = supplyBox(34, 70, 196, "FUENTE", "", "", st.dcOn, "dcOn", "dc") + supplyBox(34, 336, 166, "FUENTE", "", "50 Hz", st.acOn, "acOn", "ac") + switchSvg("J1", "A1", "B") + switchSvg("J3", "P", "Q");
  }

  /* ================= Dibujo: multímetro ================= */
  var DC = { x: 1031, y: 360 };
  function posXY(i, r) { var a = (-90 + i * STEP) * Math.PI / 180; return [DC.x + r * Math.cos(a), DC.y + r * Math.sin(a)]; }
  function drawMeter() {
    var FT = "#1b2430", FA = "#a84c00";
    var h = foto("poli", 818, 0, 422, 656) + '<svg id="kn" x="939" y="268" width="184" height="184" viewBox="0 0 184 184">' + foto("rueda", 0, 0, 1104, 736, ' data-g="no"') + "</svg>";
    var g = "";
    for (var i = 0; i < 4; i++) {
      var x0 = 928 + i * 51, y0 = 81, sp = segPoly(x0, y0);
      g += '<g transform="skewX(-6) translate(' + (y0 + 35) * Math.tan(6 * Math.PI / 180) + ' 0)">';
      ["a", "b", "c", "d", "e", "f", "g"].forEach(function (k) { g += '<polygon id="sg' + i + k + '" points="' + pts(sp[k]) + '"/>'; });
      g += '<circle id="sg' + i + 'p" cx="' + sp.dp[0] + '" cy="' + sp.dp[1] + '" r="3.4"/></g>';
    }
    // la sombra de las cifras cae un poco más abajo, en el fondo de la pantalla
    h += '<g class="cif">' + g + '<rect id="lcdMinus" x="900" y="112.500" width="21" height="7" rx="2"/>';
    h += '<text id="lcdAC" x="892" y="77" font-size="15" font-weight="700" ' + SANS + ' fill="#1d241c">AC ~</text><text id="lcdDC" x="892" y="77" font-size="15" font-weight="700" ' + SANS + ' fill="#1d241c">DC ⎓</text>';
    h += '<text id="lcdHold" x="1130" y="77" font-size="14" font-weight="700" ' + SANS + ' fill="#1d241c">HOLD</text>';
    h += '<text id="lcdUnit" x="1134" y="150" font-size="21" font-weight="700" ' + SANS + ' fill="#1d241c"></text></g>';
    h += '<path d="M884 58 H1040 L968 166 H884 Z" fill="url(#gVid)"/>';
    h += '<g id="holdBtn" class="click" role="button" tabindex="0" aria-label="Retener la lectura (HOLD)"><rect class="swbase" x="874" y="190" width="78" height="30" rx="9" fill="transparent"/><text x="913" y="210" text-anchor="middle" font-size="13" font-weight="700" ' + SANS + ' fill="#f1f3f5">HOLD</text></g>';
    h += '<text x="1188" y="203" text-anchor="end" font-size="12" font-weight="700" letter-spacing=".1em" ' + SANS + ' fill="#5b6676">MULTÍMETRO DIGITAL</text>';
    var groups = {}; POS.forEach(function (p, i) { if (p.f === "OFF") return; if (!groups[p.f]) groups[p.f] = [i, i, { Vdc: "V⎓", Vac: "V~", Ohm: "Ω", F: "F", Aac: "A~", Adc: "A⎓" }[p.f], p.f[0] === "A" ? FA : FT]; groups[p.f][1] = i; });
    Object.keys(groups).forEach(function (k) {
      var G = groups[k], a0 = posXY(G[0] - 0.42, 150), a1 = posXY(G[1] + 0.42, 150);
      h += '<path d="M' + a0[0].toFixed(1) + " " + a0[1].toFixed(1) + " A150 150 0 0 1 " + a1[0].toFixed(1) + " " + a1[1].toFixed(1) + '" fill="none" stroke="' + G[3] + '" stroke-width="2.4"/>';
      var m = posXY((G[0] + G[1]) / 2, 166);
      h += '<text x="' + m[0].toFixed(1) + '" y="' + (m[1] + 7).toFixed(1) + '" text-anchor="middle" font-size="19" font-weight="700" ' + SANS + ' fill="' + G[3] + '">' + G[2] + "</text>";
    });
    POS.forEach(function (p, i) {
      var t = posXY(i, 126.5), tk0 = posXY(i, 96), tk1 = posXY(i, 103);
      var col = p.f === "OFF" ? "#5b6676" : p.f[0] === "A" ? FA : FT;
      h += '<line x1="' + tk0[0].toFixed(1) + '" y1="' + tk0[1].toFixed(1) + '" x2="' + tk1[0].toFixed(1) + '" y2="' + tk1[1].toFixed(1) + '" stroke="' + col + '" stroke-width="2"/>';
      h += '<g class="click" data-pos="' + i + '"><circle cx="' + t[0].toFixed(1) + '" cy="' + t[1].toFixed(1) + '" r="16" fill="transparent"/>';
      h += '<text x="' + t[0].toFixed(1) + '" y="' + (t[1] + 5).toFixed(1) + '" text-anchor="middle" font-size="' + (p.f === "OFF" ? 12.5 : p.r.length > 3 ? 13 : 13.5) + '" font-weight="700" ' + SANS + ' fill="' + col + '">' + p.r + "</text></g>";
    });
    h += '<g id="knob" tabindex="0" role="slider" aria-label="Selector de función y rango" aria-valuemin="0" aria-valuemax="' + (NPOS - 1) + '"><circle class="swbase" cx="' + DC.x + '" cy="' + DC.y + '" r="84" fill="transparent"/></g>';
    var jl = { A: ["10A", "10A MAX"], mA: ["mA µA", "400mA MAX"], COM: ["COM", ""], V: ["VΩ ⊣⊢", "1000V MAX"] };
    Object.keys(JACKS).forEach(function (k) {
      var J = JACKS[k];
      h += '<text x="' + J.x + '" y="' + (J.y - 27) + '" text-anchor="middle" font-size="16" font-weight="700" ' + SANS + ' fill="' + FT + '">' + jl[k][0] + "</text>";
      if (jl[k][1]) h += '<text x="' + J.x + '" y="' + (J.y + 34) + '" text-anchor="middle" font-size="11" font-weight="700" ' + SANS + ' fill="#5b6676">' + jl[k][1] + "</text>";
    });
    $("meter").innerHTML = h;
    for (var q = 0; q < 4; q++) { var o = { s: {} }; ["a", "b", "c", "d", "e", "f", "g"].forEach(function (k) { o.s[k] = $("sg" + q + k); }); o.dp = $("sg" + q + "p"); digits.push(o); }
    lcd = { minus: $("lcdMinus"), ac: $("lcdAC"), dc: $("lcdDC"), unit: $("lcdUnit"), hold: $("lcdHold") };
  }
  // la rueda pasa por todas las posiciones que hay por el camino más corto
  var knAt = 0, knT = null;
  function knPon(i) { knAt = i; $("kn").setAttribute("viewBox", (i % 6) * 184 + " " + Math.floor(i / 6) * 184 + " 184 184"); knCerca(); }
  // de cerca, cada posición de la rueda tiene su imagen grande; se pide al llegar a ella y se pone encima de la otra
  var knG = {};
  function knCerca() {
    var i = st.dial, f = "rueda" + (i < 10 ? "0" : "") + i + "-g", q; if (!ZM || !ZM.cerca() || knG[i]) return; knG[i] = 1;
    q = new Image(); q.onload = function () { $("kn").insertAdjacentHTML("beforeend", foto(f, (i % 6) * 184, Math.floor(i / 6) * 184, 184, 184)); }; q.src = DIR + f + ".webp";
  }
  function setKnob() {
    if (knT) clearInterval(knT);
    var d = ((st.dial - knAt) % NPOS + NPOS) % NPOS, s = d > NPOS / 2 ? -1 : 1;
    if (d) knT = setInterval(function () { knPon((knAt + s + NPOS) % NPOS); if (knAt === st.dial) { clearInterval(knT); knT = null; } }, 26);
    $("knob").setAttribute("aria-valuenow", st.dial);
    var p = POS[st.dial]; $("knob").setAttribute("aria-valuetext", p.f === "OFF" ? "Apagado" : fnName(p.f) + ", rango " + p.r);
  }
  function fnName(f) { return { Vdc: "tensión continua", Vac: "tensión alterna", Adc: "corriente continua", Aac: "corriente alterna", Ohm: "resistencia", F: "capacidad", OFF: "apagado" }[f]; }

  /* ================= Dibujo: cables ================= */
  var TILT = 16 * Math.PI / 180, CBL = null;
  function probeEnd(pr) { return [pr.x + Math.sin(TILT) * 95, pr.y - Math.cos(TILT) * 95]; }
  function creaCables() {
    // de abajo arriba: sombra; del borde oscuro al color; y, corridos hacia la luz, los tonos claros y el brillo
    var h = "", C = { black: { b: ["#08090a", "#111315", "#1b1d20", "#26292d"], l: "#5a6068", n: "n" }, red: { b: ["#6d120d", "#8c1913", "#a92019", "#c4271f"], l: "#ee6455", n: "r" } };
    function tr(col, w, op, dx, dy) { return '<path stroke="' + col + '" stroke-width="' + w + '"' + (op ? ' stroke-opacity="' + op + '"' : "") + (dx || dy ? ' transform="translate(' + dx + " " + dy + ')"' : "") + "/>"; }
    ["black", "red"].forEach(function (k) {
      var c = C[k];
      h += '<g id="cb' + k + '" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">' + '<path stroke="#0b0e12" stroke-width="12" stroke-opacity=".23" transform="translate(5.2 7)" filter="url(#fSo)"/>' + tr(c.b[0], 10) + tr(c.b[1], 9.1) + tr(c.b[2], 8.2) + tr(c.b[3], 7.1, 0, -.2, -.2) + tr(c.l, 5.2, .13, -.7, -.8) + tr(c.l, 4, .17, -1, -1.1) + tr(c.l, 2.8, .24, -1.3, -1.4) + tr("#fff", 1.7, .14, -1.6, -1.8) + tr("#fff", 1, .22, -1.7, -1.9) + tr("#fff", .5, .28, -1.75, -1.95) + "</g>";
    });
    ["black", "red"].forEach(function (k) { h += '<g id="cl' + k + '" class="grab" data-drag="' + k + ':plug" role="button" tabindex="0" aria-label="Clavija del cable ' + (k === "red" ? "rojo" : "negro") + '">' + foto("c" + C[k].n, -40, -32, 96, 108, ' pointer-events="none"') + '<rect x="-22" y="-20" width="44" height="74" rx="10" fill="transparent"/></g>'; });
    ["black", "red"].forEach(function (k) { h += '<g id="pu' + k + '" class="grab" data-drag="' + k + ':probe" role="button" tabindex="0" aria-label="Punta del cable ' + (k === "red" ? "rojo" : "negro") + '">' + foto("p" + C[k].n, -40, -126, 120, 176, ' pointer-events="none"') + '<rect x="-15" y="-100" width="30" height="106" rx="10" fill="transparent" transform="rotate(16)"/></g>'; });
    $("leads").innerHTML = h; CBL = {};
    ["black", "red"].forEach(function (k) { CBL[k] = { t: [].slice.call($("cb" + k).children), c: $("cl" + k), p: $("pu" + k), w: leads[k].plug.jack ? 1 : 0 }; });
  }
  // recorrido de un cable: sale del mango de la punta, da la vuelta sin quebrarse y llega a la clavija. Cada uno depende solo de sus dos extremos: mover uno nunca cambia el otro. w: 0, clavija suelta; 1, enchufada (el cable va por debajo del multímetro)
  function recorrido(k, w) {
    var L = leads[k], s = [L.plug.x, L.plug.y + 36], e = probeEnd(L.probe), ax = Math.sin(TILT), ay = -Math.cos(TILT);
    var lado = Math.max(-1, Math.min(1, (s[0] - e[0]) / 46)), R = Math.max(10, Math.min(24, e[1] - 6)), K = 1.36 * R, m = [e[0] + lado * 2 * R, e[1]];
    var h = Math.max(46, Math.min(170, .58 * Math.hypot(m[0] - s[0], m[1] - s[1]))), a = [m[0], m[1] + h], b = [s[0], s[1] + h];
    // suelta: una sola curva, partida en dos para que tenga los mismos puntos que la otra
    var md = function (p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, p1 = md(m, a), p2 = md(a, b), p3 = md(b, s), q1 = md(p1, p2), q2 = md(p2, p3), S = [p1, q1, md(q1, q2), q2, p3];
    var Yb = k === "black" ? 702 : 670, xb = s[0] > 834 && e[0] < 834 ? Math.min(s[0] - 55, Math.max(822, m[0] + 30)) : s[0] - 55, k2 = Math.max(40, (xb - m[0]) * .5);
    var E = [[m[0], m[1] + .55 * (Yb - m[1])], [xb - k2, Yb], [xb, Yb], [s[0] - 10, Yb], [s[0], Yb - 8]], f = function (v) { return v.toFixed(1); };
    var P = S.map(function (q, i) { return f(q[0] + (E[i][0] - q[0]) * w) + " " + f(q[1] + (E[i][1] - q[1]) * w); });
    return "M" + f(e[0]) + " " + f(e[1]) + " C" + f(e[0] + ax * K) + " " + f(e[1] + ay * K) + " " + f(m[0]) + " " + f(m[1] - K) + " " + f(m[0]) + " " + f(m[1]) + " C" + P[0] + " " + P[1] + " " + P[2] + " C" + P[3] + " " + P[4] + " " + f(s[0]) + " " + f(s[1]);
  }
  var cbT = 0;
  function drawLeads() {
    if (!CBL) creaCables();
    var sigue = false;
    ["black", "red"].forEach(function (k) {
      var L = leads[k], c = CBL[k], fin = L.plug.jack ? 1 : 0;
      if (c.w !== fin) { c.w += (fin - c.w) * .28; if (Math.abs(fin - c.w) < .01) c.w = fin; else sigue = true; }
      var d = recorrido(k, c.w);
      c.t.forEach(function (n) { n.setAttribute("d", d); });
      c.c.setAttribute("transform", "translate(" + L.plug.x.toFixed(1) + " " + L.plug.y.toFixed(1) + ")"); c.p.setAttribute("transform", "translate(" + L.probe.x.toFixed(1) + " " + L.probe.y.toFixed(1) + ")");
    });
    if (sigue && !cbT) cbT = requestAnimationFrame(function () { cbT = 0; drawLeads(); });
  }
