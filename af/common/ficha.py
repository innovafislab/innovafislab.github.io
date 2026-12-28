#!/usr/bin/env python3
"""El botón «Ficha» de las simulaciones. Uso: python3 af/common/ficha.py [carpeta de la web] [--comprueba]
1) Saca de laboratorios.html qué fichas lleva cada simulación en cada laboratorio y monta con ellas lib/ficha.js (el código, en ficha_base.js).
2) Pone la línea que lo carga, justo antes de </head>, en las simulaciones enlazadas que no la lleven. Las que se montan con common/plantilla.html ya la traen.
Con --comprueba no escribe nada: dice qué falta. Hay que pasarlo cuando entra una práctica nueva o cambian sus fichas, y subir lib/ficha.js con la página."""
import re, html, sys, pathlib, collections
C = pathlib.Path(__file__).parent; A = [a for a in sys.argv[1:] if not a.startswith('--')]; W = pathlib.Path(A[0] if A else '/home/claude/w/webrepo'); solo = '--comprueba' in sys.argv
LIN = b'<script src="lib/ficha.js"></script>'
# prácticas con una ficha por parte: al cambiar de parte cambia la ficha. (En Resistencia interna, no: la ficha 2 es de una fuente de 5 V, y la parte 2 de la app, de una pila de 9 V)
POR = ['app-fis-rueda-maxwell', 'simulador-newton', 'app-fis-hooke', 'app-fis-plano-inclinado', 'app-fis-arquimedes', 'app-mec-momento-angular', 'app-amp-ley-ohm-3d', 'app-amp-induccion', 'app-amp-campo-electrico']
t = (W/'laboratorios.html').read_text(encoding='utf8')
B = [(m.start(), m.group(1)) for m in re.finditer(r'<details[^>]*\bid="([^"]+)"', t)]
tx = lambda s: html.unescape(re.sub(r'\s+', ' ', re.sub(r'<svg.*?</svg>|<[^>]+>', '', s, flags=re.S))).strip()
M = collections.OrderedDict()
for a in re.finditer(r'<article class="practice".*?</article>', t, re.S):
    s = a.group(0); lab = [i for p, i in B if p < a.start()][-1]
    F = [(re.search(r'href="fichas/([^"]+)"', m.group(1)).group(1), tx(m.group(2))) for m in re.finditer(r'<a class="ficha[^"]*"([^>]*)>(.*?)</a>', s, re.S)]
    h = tx(re.search(r'<h4[^>]*>(.*?)</h4>', s, re.S).group(1))
    for m in re.finditer(r'<a class="simlink[^"]*"[^>]*href="([^"]+)"', s):
        M.setdefault(m.group(1).split('?')[0].split('#')[0], collections.OrderedDict()).setdefault(lab, []).append((h, F, '?lab=' in m.group(1)))
L = []
for u, q in M.items():
    p = u.replace('.html', ''); o = []
    for lab, v in sorted(q.items(), key=lambda x: x[1][0][2]):  # el laboratorio propio (el que la enlaza sin ?lab=), primero
        w = []
        for h, F, _ in v:
            for f, r in F:
                if len(v) > 1: r = 'Ficha P'+{'I': '1', 'II': '2', 'III': '3'}.get(h.split()[-1], h.split()[-1])      # Momento y momento angular I, II y III: tres tarjetas y una sola simulación
                if f == 'meteo-guia-interpretacion.docx': r = 'Guía meteorológica'
                w.append(re.sub(r'\.(docx|pdf)$', '', f)+'|'+r)
        if w: o.append("%s:'%s%s'" % (lab, '*' if p in POR and len(w) > 1 else '', ','.join(w)))
    if o: L.append((u, " '%s':{%s}" % (p, ','.join(o))))
s = (C/'ficha_base.js').read_text(encoding='utf8').replace('/*F*/', ',\n'.join(x for _, x in L)); J = W/'lib'/'ficha.js'
igual = J.exists() and J.read_text(encoding='utf8') == s
if not igual and not solo: J.write_text(s, encoding='utf8')
print('lib/ficha.js:', 'al día' if igual else 'hay que rehacerlo' if solo else 'rehecho', '·', len(L), 'simulaciones')
n = []
for u, _ in L:
    b = (W/u).read_bytes()
    if LIN in b: continue
    i = b.find(b'</head>')
    if i < 0: print('sin </head>:', u); continue
    n.append(u)
    if not solo: (W/u).write_bytes(b[:i]+LIN+b[i:])
print('sin la línea:' if solo else 'línea puesta en:', ', '.join(n) or 'ninguna')
