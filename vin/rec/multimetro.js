(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var $ = function (id) { return document.getElementById(id); };
  // los avisos se escriben en el idioma elegido; lo demás lo cambia i18n.js con la lista de arriba
  function L(es, en) { return document.documentElement.lang === "en" ? en : es; }
  var svg = $("mm");
  var INK = "#1b2430", WIRE = "#46525e", SANS = 'font-family="InterT,sans-serif"', MATH = 'font-family="CMMath,serif"';

  /* ================= Circuito ================= */
  // Puntos de medida (pads) y su nodo eléctrico
  var PADS = {
    A1: { x: 240, y: 124, n: "A", l: "A" }, B: { x: 370, y: 124, n: "B", l: "B", r: 1 },
    C: { x: 590, y: 124, n: "C", l: "C" }, G: { x: 240, y: 256, n: "G", l: "G" }, G2: { x: 590, y: 256, n: "G", l: "G" },
    P: { x: 240, y: 368, n: "P", l: "P" }, Q: { x: 370, y: 368, n: "Q", l: "Q", r: 1 }, S: { x: 590, y: 368, n: "S", l: "S" }, N: { x: 240, y: 468, n: "N", l: "N" }, N2: { x: 590, y: 468, n: "N", l: "N", d: -26 },
    K1: { x: 50, y: 566, n: "K1", l: "" }, K2: { x: 210, y: 566, n: "K2", l: "" }, L1: { x: 270, y: 566, n: "L1", l: "" }, L2: { x: 400, y: 566, n: "L2", l: "" },
    M1: { x: 460, y: 566, n: "M1", l: "+" }, M2: { x: 620, y: 566, n: "M2", l: "" },
    TP: { x: 152, y: 124, n: "A", l: "", t: 1 }, TN: { x: 152, y: 228, n: "G", l: "", t: 1 }, T1: { x: 152, y: 368, n: "P", l: "", t: 1 }, T2: { x: 152, y: 452, n: "N", l: "", t: 1 }
  };
  var R = { R1: 10 * 1.004, R2: 12 * 0.997, R5: 1000 * 0.992, R6: 470 * 1.008, RX: 47000 * 0.996 };
  var CAP = { C1: { a: "L1", b: "L2", c: 100e-9 * 1.012 }, C2: { a: "M1", b: "M2", c: 10e-6 * 1.06 } };
  var RDC = 0.05, RAC = 0.5, VMAX = { dc: 30, ac: 24 };
  var st = { dcOn: true, acOn: true, J1: true, J3: true, fuseMA: true, fuseA: true, dial: 0, hold: false, vdc: 12, vac: 12 };

  function elements(mode) {
    var E = [];
    function r(a, b, v) { E.push({ a: a, b: b, g: 1 / v }); }
    if (st.dcOn) { E.push({ a: "A", b: "G", g: 1 / RDC, i: mode === "dc" ? st.vdc / RDC : 0 }); }
    if (st.acOn) { E.push({ a: "P", b: "N", g: 1 / RAC, i: mode === "ac" ? st.vac / RAC : 0 }); }
    if (st.J1) r("A", "B", 0.002);
    if (st.J3) r("P", "Q", 0.002);
    r("B", "C", R.R1); r("C", "G", R.R2);
    r("Q", "S", R.R5); r("S", "N", R.R6); r("K1", "K2", R.RX);
    return E;
  }
  var NODES = ["A", "B", "C", "G", "P", "Q", "S", "N", "K1", "K2", "L1", "L2", "M1", "M2"];
  function solve(E, inj) {
    var n = NODES.length, idx = {}, M = [], i, j, k;
    NODES.forEach(function (nm, q) { idx[nm] = q; });
    for (i = 0; i < n; i++) { M.push(new Array(n + 1).fill(0)); M[i][i] = 1e-9; }
    E.forEach(function (e) {
      var a = idx[e.a], b = idx[e.b];
      M[a][a] += e.g; M[b][b] += e.g; M[a][b] -= e.g; M[b][a] -= e.g;
      if (e.i) { M[a][n] += e.i; M[b][n] -= e.i; }
    });
    if (inj) { M[idx[inj.a]][n] += inj.i; M[idx[inj.b]][n] -= inj.i; }
    for (k = 0; k < n; k++) {
      var p = k; for (i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
      var t = M[k]; M[k] = M[p]; M[p] = t;
      for (i = k + 1; i < n; i++) { var f = M[i][k] / M[k][k]; if (f) for (j = k; j <= n; j++) M[i][j] -= f * M[k][j]; }
    }
    var x = new Array(n).fill(0);
    for (i = n - 1; i >= 0; i--) { var s = M[i][n]; for (j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
    var out = {}; NODES.forEach(function (nm, q) { out[nm] = x[q]; }); return out;
  }

  /* ================= Multímetro: posiciones de la rueda ================= */
  var POS = [{ f: "OFF", r: "OFF" }];
  function grp(f, list) { list.forEach(function (r) { POS.push({ f: f, r: r }); }); }
  grp("Vdc", ["2", "20", "200", "1000"]);
  grp("Vac", ["20", "200", "750"]);
  grp("Ohm", ["200", "2k", "20k", "200k"]);
  grp("F", ["200n", "2µ", "20µ"]);
  grp("Aac", ["10A", "200m", "20m"]);
  grp("Adc", ["10A", "200m", "20m", "2m"]);
  var NPOS = POS.length, STEP = 360 / NPOS;
  // escala de cada rango: máximo (unidades base), divisor, decimales, unidad
  function spec(p) {
    var f = p.f, r = p.r;
    var T = {
      Vdc: { "200m": [0.19995, 1e-3, 1, "mV"], "2": [1.9995, 1, 3, "V"], "20": [19.995, 1, 2, "V"], "200": [199.95, 1, 1, "V"], "1000": [1000.5, 1, 0, "V"] },
      Vac: { "2": [1.9995, 1, 3, "V"], "20": [19.995, 1, 2, "V"], "200": [199.95, 1, 1, "V"], "750": [750.5, 1, 0, "V"] },
      Ohm: { "200": [199.95, 1, 1, "Ω"], "2k": [1999.5, 1e3, 3, "kΩ"], "20k": [19995, 1e3, 2, "kΩ"], "200k": [199950, 1e3, 1, "kΩ"], "2M": [1999500, 1e6, 3, "MΩ"], "20M": [19995000, 1e6, 2, "MΩ"] },
      F: { "20n": [19.995e-9, 1e-9, 2, "nF"], "200n": [199.95e-9, 1e-9, 1, "nF"], "2µ": [1.9995e-6, 1e-6, 3, "µF"], "20µ": [19.995e-6, 1e-6, 2, "µF"], "200µ": [199.95e-6, 1e-6, 1, "µF"] },
      Aac: { "10A": [10.005, 1, 2, "A"], "200m": [0.19995, 1e-3, 1, "mA"], "20m": [0.019995, 1e-3, 2, "mA"] },
      Adc: { "10A": [10.005, 1, 2, "A"], "200m": [0.19995, 1e-3, 1, "mA"], "20m": [0.019995, 1e-3, 2, "mA"], "2m": [0.0019995, 1e-3, 3, "mA"] }
    };
    var s = T[f][r]; return { max: s[0], div: s[1], dec: s[2], unit: s[3] };
  }

  /* ================= Cables ================= */
  var JACKS = { A: { x: 900, y: 584 }, mA: { x: 985, y: 584 }, COM: { x: 1070, y: 584 }, V: { x: 1155, y: 584 } };
  // En pantalla ancha, el tablero y el multímetro van uno al lado del otro. En el móvil de pie se ve solo el circuito de la tarea, arriba, y debajo el multímetro, con sitio a su derecha para los cables.
  // S, TX, TY: puntos de pantalla por unidad y dónde empieza el dibujo; OB, OM: cuánto se corren el tablero y el multímetro; TIRA: el trozo del tablero que se ve (null, entero); PARK: dónde descansan los cables; LIM: hasta dónde se pueden llevar
  var D = { m: "", S: 1, TX: 0, TY: 0 }, OB = { x: 0, y: 0 }, OM = { x: 0, y: 0 }, TIRA = null, LIM = [20, 1220, 30, 648];
  var TIRAS = [[12, 12, 690, 296], [12, 292, 690, 522], [12, 504, 690, 658]];
  var ANCHO = { red: { plug: [694, 84], probe: [778, 252] }, black: { plug: [694, 332], probe: [778, 500] } }, ALTO = { red: { plug: [462, 372], probe: [560, 552] }, black: { plug: [462, 634], probe: [560, 814] } }, PARK = ANCHO;
  function tiraDe(id) { var y = PADS[id].y; return y < 300 ? 0 : y < 506 ? 1 : 2; }
  function sitio(que, id) { var p = (que === "plug" ? JACKS : PADS)[id], o = que === "plug" ? OM : OB; return { x: p.x + o.x, y: p.y + o.y }; }
  function visible(que, id) { return que === "plug" || TIRA === null || tiraDe(id) === TIRA; }
  var leads;
  function initLeads() {
    leads = {
      red: { plug: { jack: null }, probe: { pad: null } },
      black: { plug: { jack: null }, probe: { pad: null } }
    };
    recoloca();
  }
  // cada clavija y cada punta, a su sitio en la disposición de ahora
  function recoloca() {
    ["red", "black"].forEach(function (k) { ["plug", "probe"].forEach(function (q) {
      var o = leads[k][q], e = q === "plug" ? "jack" : "pad"; if (o[e] && !visible(q, o[e])) o[e] = null;
      var p = o[e] ? sitio(q, o[e]) : { x: PARK[k][q][0], y: PARK[k][q][1] }; o.x = p.x; o.y = p.y;
    }); });
  }

  /* ================= Medida ================= */
  function meterConfig() {
    var r = leads.red.plug.jack, b = leads.black.plug.jack, xl = null, cl = null;
    if (r === "COM" && b && b !== "COM") { xl = leads.black; cl = leads.red; }
    else if (b === "COM" && r && r !== "COM") { xl = leads.red; cl = leads.black; }
    if (!xl) return null;
    var xn = xl.probe.pad ? PADS[xl.probe.pad].n : null, cn = cl.probe.pad ? PADS[cl.probe.pad].n : null;
    return { jack: xl.plug.jack, x: xn, c: cn, reversed: xl === leads.black };
  }
  function shuntR(jack) {
    if (jack === "V") return 10e6;
    if (jack === "mA") return st.fuseMA ? 1.0 : null;
    if (jack === "A") return st.fuseA ? 0.01 : null;
    return null;
  }
  function analyse() {
    var cfg = meterConfig(), out = { cfg: cfg, vdc: 0, vac: 0, idc: 0, iac: 0, ohm: Infinity, cap: 0, live: false };
    if (!cfg || !cfg.x || !cfg.c || cfg.x === cfg.c) {
      if (cfg && cfg.x && cfg.c && cfg.x === cfg.c) { out.ohm = 0.05; }
      return out;
    }
    var rs = shuntR(cfg.jack);
    function withMeter(mode) { var E = elements(mode); if (rs) E.push({ a: cfg.x, b: cfg.c, g: 1 / rs }); return solve(E); }
    var dc = withMeter("dc"), ac = withMeter("ac");
    out.vdc = dc[cfg.x] - dc[cfg.c]; out.vac = Math.abs(ac[cfg.x] - ac[cfg.c]);
    if (rs) { out.idc = out.vdc / rs; out.iac = out.vac / rs; }
    // tensión presente con el multímetro como voltímetro (para avisar en Ω y F)
    var E2 = elements("dc"); E2.push({ a: cfg.x, b: cfg.c, g: 1e-7 }); var d2 = solve(E2);
    var E3 = elements("ac"); E3.push({ a: cfg.x, b: cfg.c, g: 1e-7 }); var a3 = solve(E3);
    out.live = Math.abs(d2[cfg.x] - d2[cfg.c]) > 0.05 || Math.abs(a3[cfg.x] - a3[cfg.c]) > 0.05;
    // óhmetro: fuentes encendidas como su resistencia interna, apagadas abiertas
    var E4 = elements("none"); var o = solve(E4, { a: cfg.x, b: cfg.c, i: 1e-3 });
    out.ohm = (o[cfg.x] - o[cfg.c]) / 1e-3;
    var c = 0; Object.keys(CAP).forEach(function (k) { var C = CAP[k]; if ((C.a === cfg.x && C.b === cfg.c) || (C.a === cfg.c && C.b === cfg.x)) c += C.c; });
    out.cap = c;
    return out;
  }
  function checkFuses(an) {
    var cfg = an.cfg; if (!cfg) return null;
    var I = Math.sqrt(an.idc * an.idc + an.iac * an.iac);
    if (cfg.jack === "mA" && st.fuseMA && I > 0.4) { st.fuseMA = false; return "mA"; }
    if (cfg.jack === "A" && st.fuseA && I > 11) { st.fuseA = false; return "A"; }
    return null;
  }
  // valor que mide el instrumento en la posición actual (unidades base) o null si no hay lectura
  var gain = 1;
  function reading(an) {
    var p = POS[st.dial], cfg = an.cfg;
    if (p.f === "OFF") return { off: true };
    var v = 0, ol = false, erratic = false;
    var conn = cfg && cfg.x && cfg.c;
    if (p.f === "Vdc" || p.f === "Vac") {
      if (conn && cfg.jack === "V") v = p.f === "Vdc" ? an.vdc : an.vac;
    } else if (p.f === "Adc" || p.f === "Aac") {
      var ok = conn && ((p.r === "10A" && cfg.jack === "A" && st.fuseA) || (p.r !== "10A" && cfg.jack === "mA" && st.fuseMA));
      if (ok) v = p.f === "Adc" ? an.idc : an.iac;
    } else if (p.f === "Ohm") {
      if (conn && cfg.jack === "V") { if (an.live) erratic = true; v = an.ohm; } else ol = true;
    } else if (p.f === "F") {
      if (conn && cfg.jack === "V") { if (an.live) erratic = true; v = an.cap; }
    }
    var s = spec(p);
    if (!ol && Math.abs(v) > s.max) ol = true;
    return { v: v * gain, ol: ol, erratic: erratic, s: s, p: p };
  }

  /* ================= Pantalla (7 segmentos) ================= */
  var SEG = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcfgd", "-": "g", " ": "", "O": "abcdef", "L": "def" };
  var digits = [], lcd = {};
  function segPoly(x0, y0) {
    var W = 40, H = 70, T = 7, g = 1.6, xl = x0 + T / 2, xr = x0 + W - T / 2, yt = y0 + T / 2, ym = y0 + H / 2, yb = y0 + H - T / 2;
    function h(a, b, y) { return [[a, y], [a + T / 2, y - T / 2], [b - T / 2, y - T / 2], [b, y], [b - T / 2, y + T / 2], [a + T / 2, y + T / 2]]; }
    function v(x, a, b) { return [[x, a], [x + T / 2, a + T / 2], [x + T / 2, b - T / 2], [x, b], [x - T / 2, b - T / 2], [x - T / 2, a + T / 2]]; }
    return { a: h(xl + g, xr - g, yt), g: h(xl + g, xr - g, ym), d: h(xl + g, xr - g, yb), f: v(xl, yt + g, ym - g), b: v(xr, yt + g, ym - g), e: v(xl, ym + g, yb - g), c: v(xr, ym + g, yb - g), dp: [xr + 9, yb + 2] };
  }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }

  function showLCD(cells, opts) {
    // cells: 4 objetos {ch, dp}
    for (var i = 0; i < 4; i++) {
      var on = SEG[cells[i].ch] || "";
      for (var k in digits[i].s) digits[i].s[k].setAttribute("fill", on.indexOf(k) >= 0 ? "#1d241c" : "rgba(30,40,30,.035)");
      digits[i].dp.setAttribute("fill", cells[i].dp ? "#1d241c" : "rgba(30,40,30,.035)");
    }
    lcd.minus.setAttribute("fill", opts.minus ? "#1d241c" : "rgba(30,40,30,.035)");
    lcd.ac.setAttribute("visibility", opts.ac ? "visible" : "hidden");
    lcd.dc.setAttribute("visibility", opts.dc ? "visible" : "hidden");
    lcd.unit.textContent = opts.unit || "";
    lcd.hold.setAttribute("visibility", st.hold ? "visible" : "hidden");
  }
  function blankLCD() { var c = []; for (var i = 0; i < 4; i++) c.push({ ch: " ", dp: false }); return c; }
  function cellsFrom(str) {
    var cells = [];
    for (var i = 0; i < str.length; i++) { var ch = str[i]; if (ch === ".") { if (cells.length) cells[cells.length - 1].dp = true; } else cells.push({ ch: ch, dp: false }); }
    while (cells.length < 4) cells.unshift({ ch: " ", dp: false });
    return cells.slice(-4);
  }
  var lastShown = null;
  function renderLCD(rd, jitter) {
    if (st.hold && lastShown) return;
    if (!rd || rd.off) { showLCD(blankLCD(), {}); lastShown = null; return; }
    var p = rd.p, s = rd.s, ac = p.f === "Vac" || p.f === "Aac", dc = p.f === "Vdc" || p.f === "Adc";
    if (rd.ol) { showLCD(cellsFrom(" OL "), { ac: ac, dc: dc, unit: s.unit }); lastShown = { ol: true }; return; }
    var scale = Math.pow(10, s.dec), counts = Math.round(Math.abs(rd.v) / s.div * scale);
    if (rd.erratic) counts = Math.floor(Math.random() * 1500);
    else if (jitter && counts > 3 && Math.random() < 0.35) counts += Math.random() < 0.5 ? -1 : 1;
    counts = Math.min(counts, 1999);
    var txt = (counts / scale).toFixed(s.dec);
    showLCD(cellsFrom(txt), { minus: dc && rd.v < 0 && counts > 0, ac: ac, dc: dc, unit: s.unit });
    lastShown = { txt: txt };
  }

  /* ================= Dibujo: placa ================= */
  // Lo que se ve son imágenes hechas con la misma luz (img/recursos/mm-*.webp), a 2 puntos por unidad: el tablero con todo montado; lo que cambia de él (interruptores abiertos y apagados), encima; el multímetro; las 22 posiciones de su rueda; y las clavijas y las puntas. Encima se escribe lo que hay que leer.
  var SW = { J1: "S₁", J3: "S₂" }, DIR = "img/recursos/mm-";
  function foto(f, x, y, w, h, extra) { return '<image href="' + DIR + f + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (extra || "") + "/>"; }
  function capa(id, f, x, y, w, h) { return '<g id="' + id + '">' + foto(f, x, y, w, h) + "</g>"; }
  function pad(id) {
    var p = PADS[id];
    return p.l ? '<text x="' + (p.x + (p.d || (p.r ? 16 : -15))) + '" y="' + (p.y - 13) + '" text-anchor="middle" class="tn" font-size="20" ' + MATH + ' fill="' + INK + '">' + p.l + "</text>" : "";
  }
  function lbl(x, y, name, val, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "start") + '" class="tc" font-size="18" ' + SANS + ' fill="' + INK + '"><tspan font-weight="700">' + name + '</tspan><tspan x="' + x + '" dy="1.25em" class="tv" font-size="16" fill="#46505c">' + val + "</tspan></text>";
  }
  function switchSvg(id, a, b) {
    // interruptor de cuchilla: en la imagen, cerrado; abierto, con la cuchilla levantada
    var p = PADS[a], q = PADS[b], on = st[id], y = p.y, x0 = p.x + 16, x1 = q.x - 16;
    var h = '<g class="click sw" data-jumper="' + id + '" role="switch" tabindex="0" aria-checked="' + on + '" aria-label="Interruptor ' + SW[id] + (on ? " cerrado" : " abierto") + '. Pulsa para ' + (on ? "abrirlo" : "cerrarlo") + '">';
    h += '<rect class="swbase" x="' + (x0 - 5) + '" y="' + (y - 26) + '" width="' + (x1 - x0 + 10) + '" height="70" rx="9" fill="transparent"/>';
    return h + '<text x="' + ((x0 + x1) / 2) + '" y="' + (y + 40) + '" text-anchor="middle" class="ts" font-size="16" font-weight="700" ' + SANS + ' fill="' + INK + '">' + SW[id] + ' <tspan fill="' + (on ? "#1f7a4d" : "#b3261e") + '">' + (on ? "cerrado" : "abierto") + "</tspan></text></g>";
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
    var ac = kind === "ac", h = '<text x="' + (x + 12) + '" y="' + (y + 24) + '" class="tf" font-size="10.5" font-weight="700" letter-spacing=".02em" ' + SANS + ' fill="#4a5562">' + title + "</text>", ky = ac ? y + 84 : y + 104;
    h += on ? led(vfmt(ac ? st.vac : st.vdc), x + 78, y + 39.5, .315) : "";
    h += '<text x="' + (x + 100) + '" y="' + (y + 57) + '" text-anchor="end" font-size="12.5" font-weight="700" ' + SANS + ' fill="#c9ced3">' + (ac ? "V~" : "V⎓") + "</text>";
    h += vknob(kind, x + 50, ky);
    h += '<text x="' + (x + 12) + '" y="' + (ky + (ac ? 31 : 35)) + '" class="tf' + (ac ? " tfa" : "") + '" font-size="11" ' + SANS + ' fill="#46505c">0 – ' + VMAX[kind] + " V" + (sub ? " · " + sub : "") + "</text>";
    return h + toggle(swId, x + 12, y + h0 - 42, on);
  }
  function drawBoard() {
    var h = "";
    h += capa("cJ1", "s1a", 232, 80, 150, 104) + capa("cJ3", "s2a", 232, 324, 150, 104) + capa("cdcOn", "dcoff", 40, 218, 64, 34) + capa("cacOn", "acoff", 40, 454, 64, 34);
    function title(t, y) { return '<text x="42" y="' + y + '" class="tt" font-size="14" font-weight="700" letter-spacing=".06em" ' + SANS + ' fill="#6d634b">' + t + "</text>"; }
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
    h += '<g id="holdBtn" class="click" role="button" tabindex="0" aria-label="Retener la lectura (HOLD)"><rect class="swbase" x="874" y="190" width="78" height="30" rx="9" fill="transparent"/><text x="913" y="210" text-anchor="middle" class="th" font-size="13" font-weight="700" ' + SANS + ' fill="#f1f3f5">HOLD</text></g>';
    h += '<text x="1188" y="203" text-anchor="end" font-size="12" font-weight="700" letter-spacing=".1em" ' + SANS + ' fill="#5b6676">MULTÍMETRO DIGITAL</text>';
    var groups = {}; POS.forEach(function (p, i) { if (p.f === "OFF") return; if (!groups[p.f]) groups[p.f] = [i, i, { Vdc: "V⎓", Vac: "V~", Ohm: "Ω", F: "F", Aac: "A~", Adc: "A⎓" }[p.f], p.f[0] === "A" ? FA : FT]; groups[p.f][1] = i; });
    Object.keys(groups).forEach(function (k) {
      var G = groups[k], a0 = posXY(G[0] - 0.42, 150), a1 = posXY(G[1] + 0.42, 150);
      h += '<path d="M' + a0[0].toFixed(1) + " " + a0[1].toFixed(1) + " A150 150 0 0 1 " + a1[0].toFixed(1) + " " + a1[1].toFixed(1) + '" fill="none" stroke="' + G[3] + '" stroke-width="2.4"/>';
      var m = posXY((G[0] + G[1]) / 2, 166);
      h += '<text x="' + m[0].toFixed(1) + '" y="' + (m[1] + 7).toFixed(1) + '" text-anchor="middle" font-size="19" font-weight="700" ' + SANS + ' fill="' + G[3] + '">' + G[2] + "</text>";
    });
    h += '<g class="click" data-pos="aro"><circle cx="' + DC.x + '" cy="' + DC.y + '" r="146" fill="transparent"/></g>';
    POS.forEach(function (p, i) {
      var t = posXY(i, 126.5), tk0 = posXY(i, 96), tk1 = posXY(i, 103);
      var col = p.f === "OFF" ? "#5b6676" : p.f[0] === "A" ? FA : FT;
      h += '<line x1="' + tk0[0].toFixed(1) + '" y1="' + tk0[1].toFixed(1) + '" x2="' + tk1[0].toFixed(1) + '" y2="' + tk1[1].toFixed(1) + '" stroke="' + col + '" stroke-width="2"/>';
      h += '<g class="click" data-pos="' + i + '"><circle cx="' + t[0].toFixed(1) + '" cy="' + t[1].toFixed(1) + '" r="16" fill="transparent"/>';
      h += '<text x="' + t[0].toFixed(1) + '" y="' + (t[1] + 5).toFixed(1) + '" text-anchor="middle" class="td' + (/^200[nk]$/.test(p.r) ? " tdj" : "") + '" font-size="' + (p.f === "OFF" ? 12.5 : p.r.length > 3 ? 13 : 13.5) + '" font-weight="700" ' + SANS + ' fill="' + col + '">' + p.r + "</text></g>";
    });
    h += '<g id="knob" tabindex="0" role="slider" aria-label="Selector de función y rango" aria-valuemin="0" aria-valuemax="' + (NPOS - 1) + '"><circle class="swbase" cx="' + DC.x + '" cy="' + DC.y + '" r="84" fill="transparent"/></g>';
    var jl = { A: ["10A", "10A MAX"], mA: ["mA µA", "400mA MAX"], COM: ["COM", ""], V: ["VΩ ⊣⊢", "1000V MAX"] };
    Object.keys(JACKS).forEach(function (k) {
      var J = JACKS[k];
      h += '<text x="' + J.x + '" y="' + (J.y - 27) + '" text-anchor="middle" class="tj" font-size="16" font-weight="700" ' + SANS + ' fill="' + FT + '">' + jl[k][0] + "</text>";
      if (jl[k][1]) h += '<text x="' + J.x + '" y="' + (J.y + 34) + '" text-anchor="middle" class="tm" font-size="11" font-weight="700" ' + SANS + ' fill="#5b6676">' + jl[k][1] + "</text>";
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
    var p = POS[st.dial]; $("knob").setAttribute("aria-valuetext", p.f === "OFF" ? L("Apagado", "Off") : fnName(p.f) + L(", rango ", ", range ") + p.r);
  }
  function fnName(f) { return L({ Vdc: "tensión continua", Vac: "tensión alterna", Adc: "corriente continua", Aac: "corriente alterna", Ohm: "resistencia", F: "capacidad", OFF: "apagado" }, { Vdc: "DC voltage", Vac: "AC voltage", Adc: "direct current", Aac: "alternating current", Ohm: "resistance", F: "capacitance", OFF: "off" })[f]; }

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
    var lado = Math.max(-1, Math.min(1, (s[0] - e[0]) / 46)); if (D.m === "alto") lado += ((e[0] < 606 ? 1 : -1) - lado) * w;
    var R = Math.max(10, Math.min(24, e[1] - 6)), K = 1.36 * R, m = [e[0] + lado * 2 * R, e[1]];
    var h = Math.max(46, Math.min(170, .58 * Math.hypot(m[0] - s[0], m[1] - s[1]))), a = [m[0], m[1] + h], b = [s[0], s[1] + h];
    // suelta: una sola curva, partida en dos para que tenga los mismos puntos que la otra
    var md = function (p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, p1 = md(m, a), p2 = md(a, b), p3 = md(b, s), q1 = md(p1, p2), q2 = md(p2, p3), S = [p1, q1, md(q1, q2), q2, p3];
    if (D.m === "alto") return recorridoV(k, w, s, e, m, K, h);
    var Yb = k === "black" ? 686 : 662, xb = s[0] > 834 && e[0] < 834 ? Math.min(s[0] - 55, Math.max(822, m[0] + 30)) : s[0] - 55, k2 = Math.max(40, (xb - m[0]) * .5);
    var E = [[m[0], m[1] + .55 * (Yb - m[1])], [xb - k2, Yb], [xb, Yb], [s[0] - 10, Yb], [s[0], Yb - 8]], f = function (v) { return v.toFixed(1); };
    var P = S.map(function (q, i) { return f(q[0] + (E[i][0] - q[0]) * w) + " " + f(q[1] + (E[i][1] - q[1]) * w); });
    return "M" + f(e[0]) + " " + f(e[1]) + " C" + f(e[0] + ax * K) + " " + f(e[1] + ay * K) + " " + f(m[0]) + " " + f(m[1] - K) + " " + f(m[0]) + " " + f(m[1]) + " C" + P[0] + " " + P[1] + " " + P[2] + " C" + P[3] + " " + P[4] + " " + f(s[0]) + " " + f(s[1]);
  }
  // en el móvil de pie: del circuito de arriba baja por la derecha del multímetro, dobla por debajo y sube a su borne
  function recorridoV(k, w, s, e, m, K, h) {
    var ax = Math.sin(TILT), ay = -Math.cos(TILT), f = function (v) { return v.toFixed(1); }, ng = k === "black", X = ng ? 452 : 486, Yb = OM.y + (ng ? 676 : 660), y0 = OM.y + 34, a = [m[0], m[1] + h], b = [s[0], s[1] + h];
    // suelta: una sola curva, partida en tres
    var c = function (t) { var u = 1 - t; return [0, 1].map(function (i) { return u * u * u * m[i] + 3 * u * u * t * a[i] + 3 * u * t * t * b[i] + t * t * t * s[i]; }); }, dc = function (t) { var u = 1 - t; return [0, 1].map(function (i) { return 3 * (u * u * (a[i] - m[i]) + 2 * u * t * (b[i] - a[i]) + t * t * (s[i] - b[i])); }); };
    var S = [], E, i; for (i = 0; i < 3; i++) { var p = c(i / 3), q = c((i + 1) / 3), d0 = dc(i / 3), d1 = dc((i + 1) / 3); S.push([p[0] + d0[0] / 9, p[1] + d0[1] / 9], [q[0] - d1[0] / 9, q[1] - d1[1] / 9], q); }
    var q0 = Math.max(24, y0 - m[1]), xk = Math.max(s[0] + 34, X - 78);
    E = [[m[0], m[1] + .5 * q0], [X + 4, y0 - .55 * q0], [X, y0], [X + 9, Yb - 70], [X - 6, Yb], [xk, Yb], [xk - .55 * (xk - s[0]), Yb], [s[0], Yb + 2], s];
    var P = S.map(function (q, i) { return f(q[0] + (E[i][0] - q[0]) * w) + " " + f(q[1] + (E[i][1] - q[1]) * w); });
    return "M" + f(e[0]) + " " + f(e[1]) + " C" + f(e[0] + ax * K) + " " + f(e[1] + ay * K) + " " + f(m[0]) + " " + f(m[1] - K) + " " + f(m[0]) + " " + f(m[1]) + " C" + P.slice(0, 3).join(" ") + " C" + P.slice(3, 6).join(" ") + " C" + P.slice(6, 9).join(" ");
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

  /* ================= Disposición ================= */
  var esc = $("esc"), pnl = $("tareas");
  function caja(n, x, y, w, h) { n.style.left = x.toFixed(1) + "px"; n.style.top = y.toFixed(1) + "px"; n.style.width = w.toFixed(1) + "px"; n.style.height = h ? h.toFixed(1) + "px" : ""; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function disp() {
    var W = esc.clientWidth, H = esc.clientHeight, m = W < 700 || H < 400 ? 8 : lim(W * .0125, 12, 20), S, wp, hp, alto = H > 1.12 * W && W < 620, X0, Y0, w, h, BW = 1226, BH = 680; if (!W || !H) return;
    if (alto) {
      // de pie: tareas y aviso, arriba; debajo, el circuito de la tarea y el multímetro
      esc.dataset.d = "alto"; hp = lim(H * .21, 124, 150); S = Math.min((W - 2 * 4) / 678, (H - m - hp - 8 - 4) / 966); caja(pnl, m, m, W - 2 * m, hp);
      D = { m: "alto", S: S }; X0 = 0; Y0 = m + hp + 8; w = 678 * S; h = 966 * S; D.TX = (W - w) / 2; D.TY = Y0 + Math.max(0, H - 4 - Y0 - h) * .4;
      OM = { x: -826, y: 284 }; PARK = ALTO; LIM = [8, 672, 24, 960]; pnl.style.setProperty("--u", lim(W / 344, 1, 1.15));
    } else {
      if (H < 372) { wp = lim(W * .29, 190, 250); D = { m: "bajo" }; } else if (W / H < 1.55) D = { m: "medio" }; else { wp = lim(W * .205, 236, 350); D = { m: "ancho" }; }
      esc.dataset.d = D.m;
      if (D.m === "medio") { S = Math.min((W - 2 * m) / BW, (H - 3 * m - 150) / BH); var pie = H > W; esc.dataset.pie = pie ? 1 : 0; hp = Math.min(H - 3 * m - BH * S, pie ? 400 : 260); caja(pnl, m, H - m - hp, W - 2 * m, hp); X0 = m; w = W - 2 * m; h = H - 2 * m - hp; Y0 = m * .5; pnl.style.setProperty("--u", pie ? lim(hp / 330, .95, 1.2) : lim(hp / 170, .92, 1.25)); }
      else { var g = D.m === "bajo" ? 8 : 14; S = Math.min((W - wp - g - 2 * m) / BW, (H - 2 * 6) / BH); wp = Math.min(W - 2 * m - g - BW * S, wp * 1.22); caja(pnl, m, m, wp, H - 2 * m); X0 = m + wp + g; w = W - m - X0; h = H; Y0 = 0; pnl.style.setProperty("--u", lim(Math.min(wp / 262, H / 508), .84, 1.5)); }
      D.S = S; D.TX = X0 + (w - BW * S) / 2 - 7 * S; D.TY = Y0 + (h - BH * S) / 2 - 7 * S; OM = { x: 0, y: 0 }; PARK = ANCHO; LIM = [20, 1220, 30, 660];
    }
    // «Vista inicial», donde no tapa las tareas
    esc.style.setProperty("--zx", (D.m === "medio" || alto ? m + 2 : m + wp + 10) + "px"); esc.style.setProperty("--zy", (alto ? m + hp + 8 : m) + "px");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); ["width", "height"].forEach(function (k, i) { $("mesa").setAttribute(k, i ? H : W); $("grano").setAttribute(k, i ? H : W); });
    $("todo").setAttribute("transform", "translate(" + D.TX.toFixed(2) + " " + D.TY.toFixed(2) + ") scale(" + S.toFixed(5) + ")"); $("meter").setAttribute("transform", "translate(" + OM.x + " " + OM.y + ")");
    TIRA = alto ? Math.floor(cur / 3) : null; tira(); if (leads) recoloca(); cabe();
  }
  // el trozo del tablero que se ve
  function tira() {
    var g = $("tab"), t = TIRA === null ? null : TIRAS[TIRA], F = $(t ? "fT" : "fP");
    // el tablero entero, o los tres sueltos del móvil de pie: cada uno, el circuito de sus tareas
    if (!F.firstChild) F.innerHTML = t ? TIRAS.map(function (q, i) { return capa("ti" + i, "tira" + i, 0, q[1] - 12, 706, q[3] - q[1] + 24); }).join("") : foto("placa", 0, 0, 834, 656);
    $("fT").style.display = t ? "" : "none"; $("fP").style.display = t ? "none" : "";
    if (t) { OB = { x: -t[0], y: -t[1] + (284 - t[3] + t[1]) / 2 }; TIRAS.forEach(function (q, i) { $("ti" + i).style.display = i === TIRA ? "" : "none"; }); var r = $("ctR"); r.setAttribute("x", t[0]); r.setAttribute("y", t[1]); r.setAttribute("width", t[2] - t[0]); r.setAttribute("height", (TIRA === 1 ? 510 : t[3]) - t[1]); $("tabC").setAttribute("clip-path", "url(#cTab)"); }
    else { OB = { x: 0, y: 0 }; $("tabC").removeAttribute("clip-path"); }
    g.setAttribute("transform", "translate(" + OB.x + " " + OB.y + ")");
  }
  // al cambiar de tarea, en el móvil de pie, su circuito; las puntas que estaban en el otro vuelven a la mesa
  function muestra() {
    if (D.m !== "alto") return; var n = Math.floor(cur / 3); if (n === TIRA) return;
    TIRA = n; tira(); recoloca(); drawLeads(); var g = $("tab"); g.style.transition = "none"; g.style.opacity = 0; g.getBoundingClientRect(); g.style.transition = "opacity .3s"; g.style.opacity = 1;
  }

  /* ================= Interacción ================= */
  function svgPt(ev) { var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform($("todo").getScreenCTM().inverse()); }
  var TOCA = "[data-drag],[data-pos],[data-jumper],[data-switch],[data-vbtn],[data-vknob],#knob,#holdBtn";
  // la rueda, el panel táctil o dos dedos acercan el tablero y el multímetro.
  var ZM = Zoom(svg, {
    max: 7, grandes: 1.9, cambia: function () { knCerca(); },
    toca: function (t) { return !!t.closest(TOCA); },
    boton: function (t) { return !!t.closest(TOCA) && !t.closest("[data-drag]"); },
    // llega otro dedo: lo que se estaba arrastrando vuelve a su sitio
    suelta: function () {
      if (holdRep) { clearTimeout(holdRep); holdRep = null; } pulsa = null; if (!drag) return; var d = drag; drag = null;
      if (d.lead) { var o = leads[d.lead][d.kind]; ["x", "y", "jack", "pad"].forEach(function (k) { if (k in d.a) o[k] = d.a[k]; }); drawLeads(); update(true); } else if (d.kind === "knob") { if (st.dial !== d.a) setDial(d.a); } else setV(d.src, d.v0);
    },
    zona: function (x, y) {
      var X = (x - D.TX) / D.S, Y = (y - D.TY) / D.S, bx = X - OB.x, by = Y - OB.y, r = null;
      if (X - OM.x > 822 && X - OM.x < 1236 && Y - OM.y > 0 && Y - OM.y < 656) r = Y - OM.y < 186 && D.m === "alto" ? [838 + OM.x, 30 + OM.y, 386, 166] : [816 + OM.x, OM.y, 424, 656];
      else if (bx > 8 && bx < 812 && by > 4 && by < 652) { var i = TIRA !== null ? TIRA : by < 298 ? 0 : by < 504 ? 1 : 2, t = TIRAS[i]; r = [t[0] + OB.x, t[1] + OB.y, TIRA === null ? 794 : 678, t[3] - t[1]]; }
      return r && [D.TX + r[0] * D.S, D.TY + r[1] * D.S, r[2] * D.S, r[3] * D.S];
    }
  });
  var drag = null, pulsa = null;
  // con el ratón, al pulsar; con el dedo, al levantarlo, por si lo que viene es otro dedo para acercar
  function pulsar(ev, f) { if (ev.pointerType === "touch") pulsa = { f: f, x: ev.clientX, y: ev.clientY }; else f(); }
  svg.addEventListener("pointerdown", function (ev) {
    var t = ev.target.closest(TOCA);
    if (!t || ev.button || !ev.isPrimary) return;
    var P = svgPt(ev);
    if (t.dataset.drag) {
      var parts = t.dataset.drag.split(":"), L = leads[parts[0]], obj = L[parts[1]];
      drag = { kind: parts[1], lead: parts[0], dx: obj.x - P.x, dy: obj.y - P.y, moved: false, a: { x: obj.x, y: obj.y } };
      // con el dedo, lo que se lleva se ve por encima de él, para saber dónde se suelta
      if (ev.pointerType === "touch") { drag.dy1 = Math.min(drag.dy, -(D.m === "bajo" ? 32 : parts[1] === "plug" ? 46 : 50) / (D.S * ZM.z())); drag.dx1 = parts[1] === "plug" ? 0 : drag.dx * .4; }
      if (parts[1] === "plug") { drag.a.jack = obj.jack; obj.jack = null; } else { drag.a.pad = obj.pad; obj.pad = null; }
      svg.setPointerCapture(ev.pointerId); ev.preventDefault(); return;
    }
    if (t.id === "knob") { drag = { kind: "knob", a: st.dial }; svg.setPointerCapture(ev.pointerId); ev.preventDefault(); return; }
    if (t.dataset.vknob) { var k0 = t.dataset.vknob; drag = { kind: "vknob", src: k0, y0: P.y, v0: k0 === "ac" ? st.vac : st.vdc }; svg.setPointerCapture(ev.pointerId); ev.preventDefault(); return; }
    if (t.dataset.vbtn) { var pr = t.dataset.vbtn.split(":"); pulsar(ev, function () { nudgeV(pr[0], +pr[1] * 0.1); }); holdRep = setTimeout(function rep() { pulsa = null; nudgeV(pr[0], +pr[1] * 0.1); holdRep = setTimeout(rep, 70); }, 420); ev.preventDefault(); return; }
    if (t.dataset.pos) { pulsar(ev, function () { setDial(t.dataset.pos === "aro" ? posEn(P) : +t.dataset.pos); }); return; }
    var w = t.dataset.jumper || t.dataset.switch;
    if (w) { pulsar(ev, function () { st[w] = !st[w]; drawDyn(); update(true); }); return; }
    if (t.id === "holdBtn") { pulsar(ev, function () { st.hold = !st.hold; if (!st.hold) lastShown = null; update(true); }); return; }
  });
  svg.addEventListener("pointerup", function (ev) { var p = pulsa; pulsa = null; if (p && Math.hypot(ev.clientX - p.x, ev.clientY - p.y) < 14) p.f(); });
  svg.addEventListener("pointermove", function (ev) {
    if (!drag) return;
    var P = svgPt(ev);
    if (drag.kind === "vknob") { setV(drag.src, drag.v0 + (drag.y0 - P.y) * VMAX[drag.src] / 160); return; }
    if (drag.kind === "knob") {
      var i = posEn(P); if (i !== st.dial) setDial(i);
      return;
    }
    drag.P = P; if (!drag.moved) { drag.moved = true; if (drag.dy1 !== undefined) sube(); }
    lleva(); update(false);
  });
  function lleva() { var o = leads[drag.lead][drag.kind]; o.x = Math.max(LIM[0], Math.min(LIM[1], drag.P.x + drag.dx)); o.y = Math.max(LIM[2], Math.min(LIM[3], drag.P.y + drag.dy)); drawLeads(); }
  function sube() { requestAnimationFrame(function () { if (!drag || drag.dy1 === undefined) return; drag.dy += (drag.dy1 - drag.dy) * .3; drag.dx += (drag.dx1 - drag.dx) * .3; lleva(); if (Math.abs(drag.dy1 - drag.dy) > .5) sube(); else update(false); }); }
  // posición de la rueda hacia la que cae un punto
  function posEn(P) { var a = Math.atan2(P.y - DC.y - OM.y, P.x - DC.x - OM.x) * 180 / Math.PI + 90; if (a < 0) a += 360; return Math.round(a / STEP) % NPOS; }
  var holdRep = null;
  function setV(kind, v) {
    v = Math.round(Math.max(0, Math.min(VMAX[kind], v)) * 10) / 10;
    if (kind === "ac") { if (v === st.vac) return; st.vac = v; } else { if (v === st.vdc) return; st.vdc = v; }
    lastShown = null; drawDyn(); update(true);
  }
  function nudgeV(kind, d) { setV(kind, (kind === "ac" ? st.vac : st.vdc) + d); }
  window.addEventListener("pointerup", function () { if (holdRep) { clearTimeout(holdRep); holdRep = null; } });
  function endDrag() {
    if (holdRep) { clearTimeout(holdRep); holdRep = null; }
    if (!drag) return;
    if (drag.kind === "plug" || drag.kind === "probe") {
      var L = leads[drag.lead], o = L[drag.kind], best = null, bd = 1e9, other = leads[drag.lead === "red" ? "black" : "red"];
      var set = drag.kind === "plug" ? JACKS : PADS;
      Object.keys(set).forEach(function (k) {
        if (drag.kind === "plug" && other.plug.jack === k || !visible(drag.kind, k)) return;
        var q = sitio(drag.kind, k), d = Math.hypot(q.x - o.x, q.y - o.y); if (d < bd) { bd = d; best = k; }
      });
      // en pantallas pequeñas se perdona algo más
      var lim = (drag.kind === "plug" ? 34 : 26) * Math.max(1, Math.min(1.5, .62 / (D.S * ZM.z())));
      if (best && bd < lim) { var b = sitio(drag.kind, best); o.x = b.x; o.y = b.y; if (drag.kind === "plug") o.jack = best; else o.pad = best; }
      drawLeads();
    }
    drag = null; update(true);
  }
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);
  svg.addEventListener("keydown", function (ev) {
    var t = ev.target;
    var vk = t.closest && t.closest("[data-vknob]");
    if (vk && /^(Arrow(Up|Down|Left|Right)|PageUp|PageDown)$/.test(ev.key)) { nudgeV(vk.dataset.vknob, (/Up|Right/.test(ev.key) ? 1 : -1) * (/Page/.test(ev.key) ? 1 : 0.1)); ev.preventDefault(); return; }
    var vb = t.closest && t.closest("[data-vbtn]");
    if (vb && (ev.key === "Enter" || ev.key === " ")) { var q = vb.dataset.vbtn.split(":"); nudgeV(q[0], +q[1] * 0.1); ev.preventDefault(); return; }
    if (t.id === "knob" && (ev.key === "ArrowRight" || ev.key === "ArrowUp")) { setDial((st.dial + 1) % NPOS); ev.preventDefault(); }
    else if (t.id === "knob" && (ev.key === "ArrowLeft" || ev.key === "ArrowDown")) { setDial((st.dial + NPOS - 1) % NPOS); ev.preventDefault(); }
    else if ((ev.key === "Enter" || ev.key === " ") && t.closest && t.closest("[data-jumper],[data-switch],#holdBtn")) {
      var g = t.closest("[data-jumper],[data-switch],#holdBtn");
      if (g.dataset.jumper) { st[g.dataset.jumper] = !st[g.dataset.jumper]; drawDyn(); }
      else if (g.dataset.switch) { st[g.dataset.switch] = !st[g.dataset.switch]; drawDyn(); }
      else { st.hold = !st.hold; if (!st.hold) lastShown = null; }
      update(true); ev.preventDefault();
    }
  });
  function setDial(i) { st.dial = i; setKnob(); gain = 1 + (Math.random() - 0.5) * 0.004; lastShown = null; update(true); }

  /* ================= Tareas ================= */
  var TASKS = [
    { t: "Tensión de la fuente continua", f: "Vdc", n: ["A", "G"], e: 12.0, best: "20" },
    { t: "Tensión en R₂ (continua)", f: "Vdc", n: ["C", "G"], e: 6.51, best: "20" },
    { t: "Corriente en el circuito de continua", f: "Adc", n: ["A", "B"], j: "J1", e: 0.544, best: "10A" },
    { t: "Tensión de la fuente alterna", f: "Vac", n: ["P", "N"], e: 12.0, best: "20" },
    { t: "Tensión en R₄ (alterna)", f: "Vac", n: ["S", "N"], e: 3.88, best: "20" },
    { t: "Corriente en el circuito de alterna", f: "Aac", n: ["P", "Q"], j: "J3", e: 0.00818, best: "20m" },
    { t: "Resistencia Rₓ", f: "Ohm", n: ["K1", "K2"], e: 46812, best: "200k" },
    { t: "Capacidad de C₁", f: "F", n: ["L1", "L2"], e: 101.2e-9, best: "200n" },
    { t: "Capacidad de C₂", f: "F", n: ["M1", "M2"], e: 10.6e-6, best: "20µ" }
  ];
  var cur = 0, done = {};
  function renderTasks() {
    $("tasks").innerHTML = TASKS.map(function (T, i) {
      var tag = { Vdc: "V ⎓", Vac: "V ~", Adc: "A ⎓", Aac: "A ~", Ohm: "Ω", F: "F" }[T.f];
      return '<li class="' + (done[i] ? "done" : "") + '"><button type="button" data-task="' + i + '" aria-current="' + (i === cur) + '"><span class="n">' + (done[i] ? "✓" : i + 1) + '</span><span class="tt">' + T.t + "</span></button></li>";
    }).join("");
  }
  $("tasks").addEventListener("click", function (e) { var b = e.target.closest("[data-task]"); if (!b) return; cur = +b.dataset.task; renderTasks(); muestra(); update(true); });
  function sameNodes(cfg, n) { return cfg && cfg.x && cfg.c && ((cfg.x === n[0] && cfg.c === n[1]) || (cfg.x === n[1] && cfg.c === n[0])); }
  function nodeName(n) { var k = Object.keys(PADS).filter(function (p) { return PADS[p].n === n; })[0]; return PADS[k].l || ({ K1: "Rₓ", K2: "Rₓ", L1: "C₁", L2: "C₁", M1: "C₂", M2: "C₂" })[n]; }

  /* ================= Mensajes ================= */
  var fuseMsg = null, fin = false;
  function say(kind, html, btn) {
    var s = $("status"); s.className = "status " + (kind || "");
    s.querySelector(".ic span").textContent = kind === "ok" ? "✓" : kind === "bad" ? "!" : kind === "warn" ? "!" : "i";
    $("statusTx").innerHTML = html; cabe();
  }
  // si un aviso largo no cabe en su sitio, la letra se encoge lo justo: el recuadro no cambia de tamaño
  function cabe() { var s = $("status"), f; s.style.fontSize = ""; f = parseFloat(getComputedStyle(s).fontSize); while (s.scrollHeight > s.clientHeight + 1 && f > 10.6) { f -= .3; s.style.fontSize = f + "px"; } }
  function advise(an, rd) {
    var T = TASKS[cur], p = POS[st.dial], cfg = an.cfg;
    var sc = (T.f === "Vdc" || T.f === "Adc") ? st.vdc / 12 : (T.f === "Vac" || T.f === "Aac") ? st.vac / 12 : 1, EXP = T.e * sc;
    var best = (function () { var c = POS.filter(function (q) { return q.f === T.f && spec(q).max >= EXP * 1.0005; }); c.sort(function (a, b) { return spec(a).max - spec(b).max; }); return c.length ? c[0].r : T.best; })();
    var rj = leads.red.plug.jack, bj = leads.black.plug.jack, tn = L(T.t, window.I18N[T.t]);
    fin = false;
    if (fuseMsg) return say("bad", fuseMsg === "mA" ? L("Se ha fundido el <b>fusible de mA</b>: pasaron más de 400 mA por esa entrada. Cuando no sepas cuánta corriente hay, mide primero en <b>10A</b> y pasa a mA solo si es menor de 400 mA. Cambia el fusible para seguir.", "The <b>mA fuse</b> has blown: more than 400 mA went through that input. When you do not know how much current there is, measure first with <b>10A</b> and move to mA only if it is below 400 mA. Replace the fuse to go on.")
      : L("Se ha fundido el <b>fusible de 10A</b>: el multímetro estaba en cortocircuito con la fuente. Una entrada de corriente nunca se pone en paralelo. Cambia el fusible para seguir.", "The <b>10A fuse</b> has blown: the multimeter was short-circuiting the supply. A current input is never connected in parallel. Replace the fuse to go on."));
    var head = L("<b>Tarea ", "<b>Task ") + (cur + 1) + ":</b> " + tn.charAt(0).toLowerCase() + tn.slice(1) + ". ";
    var xj = rj === "COM" ? bj : bj === "COM" ? rj : null;
    if (!bj && !rj) return say("", head + L("Empieza conectando los cables al multímetro: arrastra una clavija a <b>COM</b> (por convenio, la negra).", "Start by connecting the leads to the multimeter: drag one plug to <b>COM</b> (by convention, the black one)."));
    if (rj !== "COM" && bj !== "COM") return say("warn", head + L("Uno de los dos cables tiene que ir en <b>COM</b>.", "One of the two leads has to go in <b>COM</b>."));
    if (!xj) return say("", head + L("Ahora conecta el otro cable: en <b>VΩ</b> para tensión, resistencia y capacidad; en <b>mA</b> o <b>10A</b> para corriente.", "Now connect the other lead: to <b>VΩ</b> for voltage, resistance and capacitance; to <b>mA</b> or <b>10A</b> for current."));
    if (p.f === "OFF") return say("", head + L("El multímetro está apagado. Gira la rueda hasta la magnitud que quieres medir.", "The multimeter is off. Turn the dial to the quantity you want to measure."));
    var isA = p.f === "Adc" || p.f === "Aac";
    if (isA && xj === "V") return say("warn", head + L("Para medir corriente el cable que no está en COM va en <b>mA</b> o en <b>10A</b>, no en VΩ.", "To measure current, the lead that is not in COM goes in <b>mA</b> or in <b>10A</b>, not in VΩ."));
    if (!isA && xj !== "V") return say("warn", head + L("Con la rueda en ", "With the dial on ") + fnName(p.f) + L(" el cable que no está en COM va en <b>VΩ</b>. En una entrada de corriente el multímetro es casi un cortocircuito.", ", the lead that is not in COM goes in <b>VΩ</b>. In a current input the multimeter is almost a short circuit."));
    if (isA && p.r === "10A" && xj === "mA") return say("warn", head + L("La rueda está en 10 A pero el cable está en la entrada mA: pásalo a <b>10A</b>.", "The dial is on 10 A but the lead is in the mA input: move it to <b>10A</b>."));
    if (isA && p.r !== "10A" && xj === "A") return say("warn", head + L("La rueda está en un rango de mA pero el cable está en la entrada 10A: pásalo a <b>mA</b>, o gira la rueda a 10 A.", "The dial is on a mA range but the lead is in the 10A input: move it to <b>mA</b>, or turn the dial to 10 A."));
    if (!cfg || !cfg.x || !cfg.c) return say("", head + L("Coloca las dos puntas sobre los puntos de medida (los círculos dorados).", "Place the two probes on the test points (the golden circles)."));
    if ((p.f === "Ohm" || p.f === "F") && an.live) return say("warn", head + L("Hay tensión entre las puntas: apaga la alimentación antes de medir ", "There is a voltage between the probes: switch the supply off before measuring ") + (p.f === "Ohm" ? L("resistencias", "resistance") : L("capacidades", "capacitance")) + ".");
    // evaluación de la tarea
    var right = sameNodes(cfg, T.n);
    if (p.f !== T.f) {
      if ((T.f === "Vdc" && p.f === "Vac") || (T.f === "Vac" && p.f === "Vdc") || (T.f === "Adc" && p.f === "Aac") || (T.f === "Aac" && p.f === "Adc"))
        return say("warn", head + L("Revisa si la magnitud es <b>continua (⎓)</b> o <b>alterna (~)</b>: un multímetro en continua lee casi 0 en alterna, y al revés.", "Check whether the quantity is <b>DC (⎓)</b> or <b>AC (~)</b>: a multimeter set to DC reads almost 0 with AC, and vice versa."));
      return say("", head + L("La rueda está en ", "The dial is on ") + fnName(p.f) + L(". Para esta tarea necesitas ", ". For this task you need ") + fnName(T.f) + ".");
    }
    if (T.j && !right) {
      if (st[T.j]) return say("", head + L("Para medir corriente el multímetro va en serie: abre el interruptor <b>", "To measure current the multimeter goes in series: open switch <b>") + SW[T.j] + L("</b> y pon una punta a cada lado.", "</b> and put one probe on each side."));
      return say("", head + L("Pon una punta a cada lado del interruptor " + SW[T.j] + " abierto.", "Put one probe on each side of the open switch " + SW[T.j] + "."));
    }
    if (T.j && st[T.j]) return say("warn", head + L("Con el interruptor " + SW[T.j] + " cerrado la corriente pasa por él y no por el multímetro. Ábrelo.", "With switch " + SW[T.j] + " closed, the current goes through it and not through the multimeter. Open it."));
    if (!right) return say("", head + L("Las puntas no están en los puntos adecuados. ", "The probes are not on the right points. ") + (/^[KLM]/.test(T.n[0]) ? L("Pon una punta en cada extremo de ", "Put one probe at each end of ") + nodeName(T.n[0]) + "." : L("Mide entre ", "Measure between ") + nodeName(T.n[0]) + L(" y ", " and ") + nodeName(T.n[1]) + "."));
    if (EXP < 1e-9) return say("warn", head + L("La fuente está a <b>0 V</b>: sube la tensión con el mando de la fuente para tener algo que medir.", "The supply is at <b>0 V</b>: turn the voltage up with the supply knob to have something to measure."));
    if (rd.ol) return say("warn", head + L("<b>OL</b>: el valor supera el rango. Gira la rueda a un rango mayor.", "<b>OL</b>: the value exceeds the range. Turn the dial to a higher range."));
    var val = Math.abs(rd.v);
    if (Math.abs(val - EXP) / EXP > 0.06) return say("warn", head + L("La lectura no es la esperada. Comprueba las conexiones.", "The reading is not the expected one. Check the connections."));
    var neg = (p.f === "Vdc" || p.f === "Adc") && rd.v < 0 ? L(" El signo − indica que las puntas están al revés: no es un error, solo la polaridad.", " The − sign means that the probes are reversed: it is not an error, only the polarity.") : "";
    if (p.r !== best) return say("warn", head + L("Bien, la medida es correcta, pero baja de rango para tener más cifras significativas.", "Good, the measurement is right, but go to a lower range to get more significant figures.") + neg);
    if (!done[cur]) { done[cur] = true; renderTasks(); setTimeout(function () { var nx = TASKS.findIndex(function (_, i) { return !done[i]; }); if (nx >= 0 && done[cur]) { cur = nx; renderTasks(); muestra(); update(true); } else if (nx < 0) acaba(); }, 2600); }
    return say("ok", head + L("¡Correcto! Lectura: ", "Correct! Reading: ") + (lastShown && lastShown.txt ? L(lastShown.txt.replace(".", ","), lastShown.txt) : "") + " " + rd.s.unit + "." + neg);
  }

  // con las nueve tareas hechas, el aviso de cierre; se queda hasta que se toca algo
  function acaba() { fin = true; say("ok", L("<b>Has completado las nueve tareas.</b> Puedes repetir cualquiera pulsándola en la lista, o volver al principio con «Empezar de nuevo».", "<b>You have completed the nine tasks.</b> You can repeat any of them by pressing it in the list, or go back to the beginning with “Start again”.")); }

  /* ================= Bucle ================= */
  var lastAn = null, lastRd = null;
  function update(full) {
    var an = analyse(), blown = checkFuses(an);
    if (blown) {
      fuseMsg = blown;
      an = analyse();
    }
    lastAn = an; lastRd = reading(an);
    renderLCD(lastRd, false);
    if (full !== false || blown) { advise(an, lastRd); renderFuses(); guarda(); }
  }
  function renderFuses() {
    $("fuses").innerHTML = 'Fusibles: <span class="' + (st.fuseMA ? "" : "blown") + '">mA <b>' + (st.fuseMA ? "bien" : "fundido") + '</b></span><span class="' + (st.fuseA ? "" : "blown") + '">10A <b>' + (st.fuseA ? "bien" : "fundido") + "</b></span>";
    var h = st.fuseMA && st.fuseA; if ($("fuseBtn").hidden !== h) { $("fuseBtn").hidden = h; pnl.classList.toggle("fundido", !h); cabe(); }
  }
  $("fuseBtn").addEventListener("click", function () {
    // para cambiar el fusible hay que sacar los cables del multímetro
    ["red", "black"].forEach(function (k) { leads[k].plug.jack = null; }); recoloca();
    st.fuseMA = true; st.fuseA = true; fuseMsg = null; drawLeads(); update(true);
    say("", L("Fusible cambiado. Para cambiarlo has tenido que sacar los cables: vuelve a conectarlos.", "Fuse replaced. To replace it you had to take out the leads: connect them again."));
  });
  $("reset").addEventListener("click", function () {
    st = { dcOn: true, acOn: true, J1: true, J3: true, fuseMA: true, fuseA: true, dial: 0, hold: false, vdc: 12, vac: 12 };
    fuseMsg = null; done = {}; cur = 0; muestra(); initLeads(); drawDyn(); drawLeads(); setKnob(); renderTasks(); lastShown = null; update(true);
  });
  setInterval(function () { if (lastRd && !st.hold) renderLCD(lastRd, true); }, 450);

  // ¿se ha pulsado «actualizar» en el navegador? Si es el móvil el que había quitado la página de la memoria, no llegó a cerrarse (falta la señal k) y no cuenta
  function actualizada(k) {
    var r = false, s = function (v) { return function () { try { sessionStorage.setItem(k, v); } catch (e) {} }; };
    try { var n = performance.getEntriesByType("navigation")[0]; r = sessionStorage.getItem(k) === "1" && (n ? n.type === "reload" : performance.navigation.type === 1); } catch (e) {}
    addEventListener("pagehide", s("1")); addEventListener("pageshow", s("0")); return r;
  }
  // lo hecho se conserva al salir y volver a entrar, mientras no se cierre la pestaña; si se actualiza la página, se empieza de cero
  var CLAVE = "multimetro", RB = ["red", "black"];
  function guarda() { try { sessionStorage.setItem(CLAVE, JSON.stringify({ st: st, done: done, cur: cur, f: fuseMsg, l: RB.map(function (k) { return [leads[k].plug.jack, leads[k].probe.pad]; }) })); } catch (e) {} }
  function recupera() {
    if (actualizada(CLAVE + ":f")) return;
    try {
      var q = JSON.parse(sessionStorage.getItem(CLAVE)); if (!q) return;
      Object.keys(st).forEach(function (k) { if (typeof q.st[k] === typeof st[k]) st[k] = q.st[k]; }); st.hold = false; done = q.done || {}; cur = q.cur || 0; fuseMsg = q.f || null; knAt = st.dial;
      RB.forEach(function (k, i) { if (JACKS[q.l[i][0]]) leads[k].plug.jack = q.l[i][0]; if (PADS[q.l[i][1]]) leads[k].probe.pad = q.l[i][1]; });
    } catch (e) {}
  }
  // las instrucciones se abren encima del dibujo; «atrás», la flecha de la cabecera, el aspa, Escape o pulsar fuera las cierran
  function guia(o) { var p = $("guidePanel"); if (p.hidden === !o) return; p.hidden = !o; $("guideBtn").setAttribute("aria-expanded", o ? "true" : "false"); if (o) { try { history.pushState({ guia: 1 }, ""); } catch (e) {} } else if (history.state && history.state.guia) history.back(); }
  ["guideBtn", "guideBtn2"].forEach(function (i) { $(i).addEventListener("click", function (e) { e.stopPropagation(); guia($("guidePanel").hidden); }); });
  $("guideX").addEventListener("click", function () { guia(false); }); $("reset2").addEventListener("click", function () { $("reset").click(); });
  window.addEventListener("popstate", function () { $("guidePanel").hidden = true; $("guideBtn").setAttribute("aria-expanded", "false"); });
  document.querySelector(".cab .back").addEventListener("click", function (e) { if (!$("guidePanel").hidden) { e.preventDefault(); guia(false); } });
  svg.addEventListener("pointerdown", function () { guia(false); }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") guia(false); });
  initLeads(); recupera(); drawBoard(); drawMeter(); knPon(st.dial); disp(); drawLeads(); setKnob(); renderTasks(); update(true);
  var pend = 0; function otra() { if (!pend) pend = requestAnimationFrame(function () { pend = 0; disp(); drawLeads(); }); }
  window.addEventListener("resize", otra); if (document.fonts && document.fonts.ready) document.fonts.ready.then(otra);
  // al cambiar de idioma se vuelve a escribir el aviso
  new MutationObserver(function () { setKnob(); if (fin) acaba(); else update(true); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  window.__mm = { st: st, leads: function () { return leads; }, D: function () { return D; }, tira: function () { return TIRA; }, sitio: sitio, place: function (k, what, id) { var o = leads[k][what], p = sitio(what, id); o.x = p.x; o.y = p.y; if (what === "plug") o.jack = id; else o.pad = id; drawLeads(); update(true); }, dial: function (f, r) { var i = POS.findIndex(function (p) { return p.f === f && p.r === r; }); setDial(i); }, toggle: function (k) { st[k] = !st[k]; drawDyn(); update(true); }, status: function () { return $("statusTx").textContent; }, lcd: function () { return lastShown; } };
})();
