#!/usr/bin/env python3
"""El campo de la página «Equipo» de la web (equipo.html): los once del grupo, colocados como un equipo de fútbol, en un 3-4-3 con el centro del campo en rombo.

  python3 equipo/campo.py RUTA_DE_LA_WEB

vuelve a escribir en equipo.html lo que hay entre <!--once--> y <!--/once-->. Para mover a alguien o cambiar su sitio basta tocar EQUIPO.
El campo tiene que ser sutil: solo unas rayas finas, sin hierba ni colores, y solo las que hacen falta para que se reconozca (así lo quiso el profesor).
En pantalla ancha se ve en perspectiva, desde la banda, y se ataca hacia la derecha; en el móvil, desde arriba, y se ataca hacia arriba.
"""
import sys
WEB = sys.argv[1]

# Pantalla ancha: avance (0, la portería propia; 100, la contraria) y banda (izquierda, centro o derecha, mirando a la portería contraria).
# El rombo del centro del campo va alrededor del círculo central: dos en la raya del medio y dos en los bordes del círculo; el delantero centro, en la raya del área.
# Así la gente queda repartida y las rayas salen por igual a los dos lados de cada uno, sin cortar ningún nombre.
# Móvil: sitio a lo ancho, en %, y altura de la foto, en px, en un campo de 398 de alto. Tiene que verse entero de un vistazo, sin mover la pantalla: por eso cada uno ocupa solo
# 74 px (la foto y una línea con el nombre y el primer apellido) y los de los lados van a media altura entre los del centro. El pivote queda justo en el círculo central.
# Después, nombre, primer apellido, segundo apellido, su página de la URJC, su foto y su cargo en el grupo
EQUIPO = [
    (8, 'c', 50, 319, 'Mattia Tommaso', 'Coccolo', 'Bosio', 'mattiatommaso.coccolo', 'mattia-coccolo', ''),
    (29, 'i', 17, 210, 'Rubén', 'Capeáns', 'Rivas', 'ruben.capeans', 'ruben-capeans', 'Coordinador'),
    (24, 'c', 50, 245, 'Alexandre', 'Wagemakers', '', 'alexandre.wagemakers', 'alexandre-wagemakers', ''),
    (29, 'd', 83, 210, 'David', 'Valle', 'Fernández', 'david.valle', 'david-valle', ''),
    (39.6, 'c', 50, 171, 'Alexandre', 'Rodríguez', 'Nieto', 'alexandre.rodriguez', 'alexandre-rodriguez', ''),
    (50, 'i', 20, 119, 'Juan Carlos', 'Vallejo', 'Chavarino', 'juancarlos.vallejo', 'juancarlos-vallejo', ''),
    (50, 'd', 80, 119, 'Rodrigo', 'Crespo', 'Miguel', 'rodrigo.crespom', 'rodrigo-crespo', ''),
    (60.4, 'c', 50, 87, 'Jesús Miguel', 'Seoane', 'Sepúlveda', 'jesus.seoane', 'jesus-seoane', ''),
    (75, 'i', 16, 16, 'Inés', 'Pérez', 'Mariño', 'ines.perez', 'ines-perez', ''),
    (83.7, 'c', 50, 10, 'Javier', 'Used', 'Villuendas', 'javier.used', 'javier-used', ''),
    (75, 'd', 84, 16, 'Oibar', 'Martínez', 'Vílchez', 'oibar.vilchez', 'oibar-vilchez', ''),
]
BANDA = {'i': 110, 'c': 269, 'd': 417}          # altura en el dibujo ancho del pie de la foto, según la banda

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
from math import cos, sin, pi
arco = lambda cx, cy, r, a, b, N=24: [(cx + r * cos(a + (b - a) * i / N), cy + r * sin(a + (b - a) * i / N)) for i in range(N + 1)]
rect = lambda x0, y0, x1, y1: linea([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], True)
x = lambda v: .1 + v * 104.8 / 105                              # un pelo por dentro, para que no se corte la raya de fuera
y = lambda v: .1 + v * 67.8 / 68
R = lambda a, b, c, d: rect(x(a), y(b), x(c), y(d))
rayas = (R(0, 0, 105, 68) + linea([(x(52.5), y(0)), (x(52.5), y(68))]) + linea([(x(X), y(Y)) for X, Y in arco(52.5, 34, 9.15, 0, 2 * pi, 60)], True)
         + R(0, 13.84, 16.5, 54.16) + R(88.5, 13.84, 105, 54.16))
ancho = '<svg class="ca" viewBox="0 0 %d %d" preserveAspectRatio="none" aria-hidden="true"><path class="ra" d="%s"/></svg>' % (W, H, rayas)

# ---- el campo desde arriba, para el móvil: a lo ancho, en % del recuadro; a lo alto, en px (398, y en la tableta todo eso por --k) ----
estrecho = ('<svg class="cm" viewBox="0 0 100 398" preserveAspectRatio="none" aria-hidden="true"><path class="ra" d="M.2 .7H99.8V397.3H.2ZM.2 199H99.8M26 .7V38H74V.7M26 397.3V360H74V397.3"/></svg><i class="ci" aria-hidden="true"></i>')

def avance(a, alto):
    """el sitio a lo ancho del dibujo de quien está al a % del campo, a esa altura"""
    return W / 2 + (a / 100 - .5) * CERCA * (1 - (ALTO_CERCA - alto) / A)
ju = ''
for a, b, u, v, nom, ape, ape2, web, foto, cargo in EQUIPO:
    ju += ('<a style="--x:%s%%;--y:%s%%;--u:%d%%;--v:%d" href="https://servicios.urjc.es/pdi/ver/%s" target="_blank" rel="noopener"><img src="img/equipo/%s.webp" alt="" width="176" height="176"><span class="no"><b>%s</b><span> %s%s</span>%s</span></a>'
           % (n(avance(a, BANDA[b]) / W * 100), n(BANDA[b] / H * 100), u, v, web, foto, nom, ape, ' <i>%s</i>' % ape2 if ape2 else '', '<em>%s</em>' % cargo if cargo else ''))
bloque = '<!--once--><div class="once" role="group" aria-label="El equipo, colocado como una alineación de fútbol, en un 3-4-3">' + ancho + estrecho + ju + '</div><!--/once-->'
if __name__ == '__main__':
    p = WEB + '/equipo.html'; s = open(p, encoding='utf-8', newline='').read()
    i, j = s.index('<!--once-->'), s.index('<!--/once-->') + len('<!--/once-->')
    open(p, 'w', encoding='utf-8', newline='').write(s[:i] + bloque + s[j:])
    print('equipo.html: %d en el campo, %d bytes' % (len(EQUIPO), len(bloque)))
