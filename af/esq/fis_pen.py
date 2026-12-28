# Péndulo simple
from esq import *
CAR='fis-pen'
def pen(en,l='_l_',x=None,cab=None):
    t=lambda a,b:b if en else a;o='';X,Y,LG=172,16,118;a=math.radians(24)
    o+=TE(X-40,X+40,Y)
    for s in (-1,1):o+=L(X,Y,X+s*LG*math.sin(a),Y+LG*math.cos(a),GR,1.2,'4 3')+C(X+s*LG*math.sin(a),Y+LG*math.cos(a),9,GR,1.4)
    o+=D('M%s %sA%s %s 0 0 0 %s %s'%(f(X-LG*math.sin(a)+10),f(Y+LG*math.cos(a)+5),LG,LG,f(X+LG*math.sin(a)-10),f(Y+LG*math.cos(a)+5)),GR,1.2,'none','3 3')
    o+=L(X,Y,X,Y+LG-9,None,1.4)+Bc(X,Y+LG,9,NA,.9)+PU(X,Y+LG,38,30)
    o=o.replace(Bc(X,Y+LG,2.6,RO),'')+Bc(X,Y+LG,2.4,RO)
    o+=K(96,Y,96,Y+LG,l,NA,-10,5)+L(102,Y,130,Y,NA,1,'2 3')+L(102,Y+LG,150,Y+LG,NA,1,'2 3')
    o+=T(X+28,Y+LG+13,t('puerta','gate'),None,13,'start')
    o+=AR(X,Y,72,66,114,AZ,2)+AR(X,Y,72,114,66,AZ,2)+T(252,64,'_T_',AZ,14,'start')+T(252,82,t('una ida y','one swing'),None,13,'start')+T(252,98,t('una vuelta','there and back'),None,13,'start')
    return svg(344,162,o,t('Una esfera cuelga de un hilo de longitud l y oscila a los dos lados de la vertical. En el punto más bajo pasa por una puerta fotoeléctrica. T es el tiempo de una ida y una vuelta.','A sphere hangs from a string of length l and swings to both sides of the vertical. At the lowest point it goes through a light gate. T is the time of one swing there and back.'))
DIB={'':pen}
EXP=[('','',['Una esfera cuelga de un hilo de longitud <i>l</i>. Al separar la esfera de la vertical y soltarla, la componente tangencial de su peso la devuelve hacia el equilibrio, y la esfera oscila. Si el ángulo es pequeño, esa fuerza es proporcional a la separación y el movimiento es armónico simple.',
  'El periodo de la oscilación, <i>T</i>, depende de la longitud del hilo y de la gravedad, pero no de la masa ni de la amplitud. Una puerta fotoeléctrica, situada en el punto más bajo, detecta el paso de la esfera y mide el periodo. Con los periodos de varias longitudes se obtiene <i>g</i>.'],
  ['A sphere hangs from a thread of length <i>l</i>. When the sphere is moved away from the vertical and released, the tangential component of its weight brings it back towards equilibrium, and the sphere oscillates. If the angle is small, that force is proportional to the displacement and the motion is simple harmonic.',
  'The period of the oscillation, <i>T</i>, depends on the length of the thread and on gravity, but not on the mass or the amplitude. A light gate, placed at the lowest point, detects the passage of the sphere and measures the period. The periods of several lengths give <i>g</i>.'])]
