#!/usr/bin/env python3
"""El campo de la página «Equipo» de la web (equipo.html): los once del grupo, colocados como un equipo de fútbol, en un 3-4-3 con el centro del campo en rombo.

  python3 equipo/campo.py RUTA_DE_LA_WEB

vuelve a escribir en equipo.html lo que hay entre <!--once--> y <!--/once-->. Para mover a alguien o cambiar su sitio basta tocar EQUIPO.
El campo tiene que ser sutil: solo unas rayas finas, sin hierba ni colores, y solo las que hacen falta para que se reconozca (así lo quiso el profesor).
En pantalla ancha se ve en perspectiva, desde la banda, y se ataca hacia la derecha; en el móvil, desde arriba, y se ataca hacia arriba.
"""
import sys
WEB = sys.argv[1]

# sitio en el campo: avance (0, la portería propia; 100, la contraria), banda (izquierda, centro o derecha, mirando a la portería contraria) y fila en el móvil, contando desde arriba.
# El rombo del centro del campo va alrededor del círculo central: dos en la raya del medio y dos en los bordes del círculo; el delantero centro, en la raya del área.
# Así la gente queda repartida y las rayas salen por igual a los dos lados de cada uno, sin cortar ningún nombre. Después, nombre, apellidos, su página de la URJC, su foto y su cargo en el grupo
EQUIPO = [
    (8, 'c', 5, 'Mattia Tommaso', 'Coccolo Bosio', 'mattiatommaso.coccolo', 'mattia-coccolo', ''),
    (27, 'i', 4, 'Inés', 'Pérez Mariño', 'ines.perez', 'ines-perez', ''),
    (24, 'c', 4, 'Alexandre', 'Wagemakers', 'alexandre.wagemakers', 'alexandre-wagemakers', ''),
    (27, 'd', 4, 'David', 'Valle Fernández', 'david.valle', 'david-valle', ''),
    (39.6, 'c', 3, 'Alexandre', 'Rodríguez Nieto', 'alexandre.rodriguez', 'alexandre-rodriguez', ''),
    (50, 'i', 2, 'Rubén', 'Capeáns Rivas', 'ruben.capeans', 'ruben-capeans', 'Coordinador'),
    (50, 'd', 2, 'Rodrigo', 'Crespo Miguel', 'rodrigo.crespom', 'rodrigo-crespo', ''),
    (60.4, 'c', 1, 'Jesús Miguel', 'Seoane Sepúlveda', 'jesus.seoane', 'jesus-seoane', ''),
    (75, 'i', 0, 'Juan Carlos', 'Vallejo Chavarino', 'juancarlos.vallejo', 'juancarlos-vallejo', ''),
    (83.7, 'c', 0, 'Javier', 'Used Villuendas', 'javier.used', 'javier-used', ''),
    (75, 'd', 0, 'Oibar', 'Martínez Vílchez', 'oibar.vilchez', 'oibar-vilchez', ''),
]
BANDA = {'i': 110, 'c': 269, 'd': 417}          # altura en el dibujo ancho del pie de la foto, según la banda
FILA = [20, 150, 280, 421, 556, 690]            # en el móvil, la altura de cada fila, en px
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
from math import cos, sin, pi
arco = lambda cx, cy, r, a, b, N=24: [(cx + r * cos(a + (b - a) * i / N), cy + r * sin(a + (b - a) * i / N)) for i in range(N + 1)]
rect = lambda x0, y0, x1, y1: linea([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], True)
x = lambda v: .1 + v * 104.8 / 105                              # un pelo por dentro, para que no se corte la raya de fuera
y = lambda v: .1 + v * 67.8 / 68
R = lambda a, b, c, d: rect(x(a), y(b), x(c), y(d))
rayas = (R(0, 0, 105, 68) + linea([(x(52.5), y(0)), (x(52.5), y(68))]) + linea([(x(X), y(Y)) for X, Y in arco(52.5, 34, 9.15, 0, 2 * pi, 60)], True)
         + R(0, 13.84, 16.5, 54.16) + R(88.5, 13.84, 105, 54.16))
ancho = '<svg class="ca" viewBox="0 0 %d %d" preserveAspectRatio="none" aria-hidden="true"><path class="ra" d="%s"/></svg>' % (W, H, rayas)

# ---- el campo desde arriba, para el móvil: medidas en % del recuadro, y los círculos en píxeles, que así no se deforman ----
estrecho = ('<svg class="cm" aria-hidden="true"><g class="ra"><rect x="1" y="1" style="width:calc(100% - 2px);height:calc(100% - 2px)"/><line x1="0" x2="100%" y1="50%" y2="50%"/><circle cx="50%" cy="50%" r="46"/>'
            '<rect x="20%" y="1" width="60%" height="142"/><rect x="20%" y="100%" width="60%" height="142" class="ab"/></g></svg>')

def avance(a, alto):
    """el sitio a lo ancho del dibujo de quien está al a % del campo, a esa altura"""
    return W / 2 + (a / 100 - .5) * CERCA * (1 - (ALTO_CERCA - alto) / A)
ju = ''
for a, b, fila, nom, ape, web, foto, cargo in EQUIPO:
    ju += ('<a style="--x:%s%%;--y:%s%%;--u:%d%%;--v:%dpx" href="https://servicios.urjc.es/pdi/ver/%s" target="_blank" rel="noopener"><img src="img/equipo/%s.webp" alt="" width="176" height="176"><span class="no"><b>%s</b><span>%s</span>%s</span></a>'
           % (n(avance(a, BANDA[b]) / W * 100), n(BANDA[b] / H * 100), LADO(b, fila), FILA[fila], web, foto, nom, ape, '<em>%s</em>' % cargo if cargo else ''))
bloque = '<!--once--><div class="once" role="group" aria-label="El equipo, colocado como una alineación de fútbol, en un 3-4-3">' + ancho + estrecho + ju + '</div><!--/once-->'
if __name__ == '__main__':
    p = WEB + '/equipo.html'; s = open(p, encoding='utf-8', newline='').read()
    i, j = s.index('<!--once-->'), s.index('<!--/once-->') + len('<!--/once-->')
    open(p, 'w', encoding='utf-8', newline='').write(s[:i] + bloque + s[j:])
    print('equipo.html: %d en el campo, %d bytes' % (len(EQUIPO), len(bloque)))
