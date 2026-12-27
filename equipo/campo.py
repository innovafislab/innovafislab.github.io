#!/usr/bin/env python3
"""El campo de la página «Equipo» de la web (equipo.html): los once del grupo, colocados como un equipo de fútbol, en un 3-4-3 con el centro del campo en rombo.

  python3 equipo/campo.py RUTA_DE_LA_WEB

vuelve a escribir en equipo.html lo que hay entre <!--once--> y <!--/once-->. Para mover a alguien o cambiar su sitio basta tocar EQUIPO.
En pantalla ancha el campo se ve en perspectiva, desde la banda, y se ataca hacia la derecha; en el móvil, desde arriba, y se ataca hacia arriba.
"""
import sys
WEB = sys.argv[1]

# sitio en el campo: avance (0, la portería propia; 100, la contraria), banda (izquierda, centro o derecha, mirando a la portería contraria) y fila en el móvil, contando desde arriba.
# Después, nombre, apellidos, su página de la URJC, su foto y su cargo en el grupo
EQUIPO = [
    (8, 'c', 5, 'Juan Carlos', 'Vallejo Chavarino', 'juancarlos.vallejo', 'juancarlos-vallejo', ''),
    (25, 'i', 4, 'Inés', 'Pérez Mariño', 'ines.perez', 'ines-perez', ''),
    (24, 'c', 4, 'Jesús Miguel', 'Seoane Sepúlveda', 'jesus.seoane', 'jesus-seoane', ''),
    (25, 'd', 4, 'David', 'Valle Fernández', 'david.valle', 'david-valle', ''),
    (41, 'c', 3, 'Rubén', 'Capeáns Rivas', 'ruben.capeans', 'ruben-capeans', 'Coordinador'),
    (55, 'i', 2, 'Mattia Tommaso', 'Coccolo Bosio', 'mattiatommaso.coccolo', 'mattia-coccolo', ''),
    (55, 'd', 2, 'Alexandre', 'Rodríguez Nieto', 'alexandre.rodriguez', 'alexandre-rodriguez', ''),
    (66, 'c', 1, 'Alexandre', 'Wagemakers', 'alexandre.wagemakers', 'alexandre-wagemakers', ''),
    (84, 'i', 0, 'Rodrigo', 'Crespo Miguel', 'rodrigo.crespom', 'rodrigo-crespo', ''),
    (90, 'c', 0, 'Javier', 'Used Villuendas', 'javier.used', 'javier-used', ''),
    (84, 'd', 0, 'Oibar', 'Martínez Vílchez', 'oibar.vilchez', 'oibar-vilchez', ''),
]
BANDA = {'i': 114, 'c': 262, 'd': 410}          # altura en el dibujo ancho del pie de la foto, según la banda
FILA = [18, 152, 286, 420, 570, 704]            # en el móvil, la altura de cada fila, en px (la del coordinador necesita algo más)
LADO = lambda b, fila: 50 if b == 'c' else (23 if fila == 2 else 17) if b == 'i' else (77 if fila == 2 else 83)   # y el sitio a lo ancho, en %: los interiores, algo más adentro

# ---- el campo en perspectiva: 105 × 68 m, en un dibujo de 1184 × 500 ----
W, H = 1184, 500
CERCA, LEJOS, ALTO_CERCA, ALTO_LEJOS = W, 900, 496, 6      # ancho y altura de la banda de cerca y de la de lejos
k = CERCA / LEJOS - 1
A = (ALTO_CERCA - ALTO_LEJOS) / (1 - 1 / (1 + k))
def P(X, Y):
    """un punto del campo (X, a lo largo; Y, a lo ancho desde la banda de cerca), en metros, a su sitio en el dibujo"""
    s = 1 / (1 + k * Y / 68)
    return W / 2 + (X / 105 - .5) * CERCA * s, ALTO_CERCA - A * (1 - s)
n = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
def linea(pts, cierra=False): return 'M' + 'L'.join(n(x) + ' ' + n(y) for x, y in (P(*q) for q in pts)) + ('Z' if cierra else '')
from math import cos, sin, pi, acos
arco = lambda cx, cy, r, a, b, N=24: [(cx + r * cos(a + (b - a) * i / N), cy + r * sin(a + (b - a) * i / N)) for i in range(N + 1)]
rect = lambda x0, y0, x1, y1: linea([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], True)
M = 2.2                                                         # hierba por fuera de las líneas
hierba = rect(0, 0, 105, 68)
x = lambda v: M + v * (105 - 2 * M) / 105                       # las líneas, un poco por dentro de la hierba
y = lambda v: M * .9 + v * (68 - 1.8 * M) / 68
R = lambda a, b, c, d: rect(x(a), y(b), x(c), y(d))
franjas = ''.join(rect(i * 105 / 12, 0, (i + 1) * 105 / 12, 68) for i in range(0, 12, 2))
th = acos(5.5 / 9.15)
arcos = lambda c, a, b: linea([(x(X), y(Y)) for X, Y in arco(c, 34, 9.15, a, b)])
rayas = (R(0, 0, 105, 68) + linea([(x(52.5), y(0)), (x(52.5), y(68))]) + linea([(x(X), y(Y)) for X, Y in arco(52.5, 34, 9.15, 0, 2 * pi, 60)], True)
         + R(0, 13.84, 16.5, 54.16) + R(0, 24.84, 5.5, 43.16) + R(88.5, 13.84, 105, 54.16) + R(99.5, 24.84, 105, 43.16) + arcos(11, -th, th) + arcos(94, pi - th, pi + th))
puntos = ''.join('<ellipse cx="%s" cy="%s" rx="3" ry="2.2"/>' % tuple(n(v) for v in P(x(a), y(34))) for a in (11, 52.5, 94))
ancho = '<svg class="ca" viewBox="0 0 %d %d" preserveAspectRatio="none" aria-hidden="true"><path class="hi" d="%s"/><path class="fr" d="%s"/><path class="ra" d="%s"/><g class="pu">%s</g></svg>' % (W, H, hierba, franjas, rayas, puntos)

# ---- el campo desde arriba, para el móvil: medidas en % del recuadro, y los círculos en píxeles, que así no se deforman ----
f = ''.join('<rect x="0" y="%s%%" width="100%%" height="8.34%%"/>' % n(i * 100 / 12) for i in range(0, 12, 2))
estrecho = ('<svg class="cm" aria-hidden="true"><rect class="hi" width="100%" height="100%"/><g class="fr">' + f + '</g><g class="ra"><rect x="3%" y="1.5%" width="94%" height="97%"/><line x1="3%" x2="97%" y1="50%" y2="50%"/><circle cx="50%" cy="50%" r="46"/>'
            '<rect x="22%" y="1.5%" width="56%" height="14%"/><rect x="36%" y="1.5%" width="28%" height="5%"/><rect x="22%" y="84.5%" width="56%" height="14%"/><rect x="36%" y="93.5%" width="28%" height="5%"/></g><g class="pu"><circle cx="50%" cy="50%" r="2.6"/></g></svg>')

def avance(a, alto):
    """el sitio a lo ancho del dibujo de quien está al a % del campo, a esa altura"""
    return W / 2 + (a / 100 - .5) * CERCA * (1 - (ALTO_CERCA - alto) / A)
ju = ''
for a, b, fila, nom, ape, web, foto, cargo in EQUIPO:
    ju += ('<a style="--x:%s%%;--y:%s%%;--u:%d%%;--v:%dpx" href="https://servicios.urjc.es/pdi/ver/%s" target="_blank" rel="noopener"><img src="img/equipo/%s.webp" alt="" width="176" height="176"><span class="no"><b>%s</b><span>%s</span>%s</span></a>'
           % (n(avance(a, BANDA[b]) / W * 100), n(BANDA[b] / H * 100), LADO(b, fila), FILA[fila], web, foto, nom, ape, '<em>%s</em>' % cargo if cargo else ''))
bloque = '<!--once--><div class="once" role="group" aria-label="El equipo, colocado como una alineación de fútbol, en un 3-4-3">' + ancho + estrecho + ju + '<p class="di" aria-hidden="true">3-4-3</p></div><!--/once-->'
if __name__ == '__main__':
    p = WEB + '/equipo.html'; s = open(p, encoding='utf-8', newline='').read()
    i, j = s.index('<!--once-->'), s.index('<!--/once-->') + len('<!--/once-->')
    open(p, 'w', encoding='utf-8', newline='').write(s[:i] + bloque + s[j:])
    print('equipo.html: %d en el campo, %d bytes' % (len(EQUIPO), len(bloque)))
