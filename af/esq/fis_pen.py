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
EXP=[('','',['Un péndulo simple es una masa pequeña que cuelga de un hilo, en este caso una esfera. Al separarla de la vertical, la componente tangencial de su peso la devuelve hacia el equilibrio, y oscila. Si el ángulo es pequeño, esa fuerza es proporcional a la separación y el movimiento es armónico simple, con un periodo, <i>T</i>, que no depende de la amplitud ni de la masa, solo de la longitud y de la gravedad.',
 'En el punto más bajo hay una puerta fotoeléctrica, que mide el periodo a partir de los instantes en los que la esfera corta su haz. Repitiendo la medida con varias longitudes se obtiene <i>g</i>.'],
 ['A simple pendulum is a small mass hanging from a string, in this case a sphere. When it is moved away from the vertical, the tangential component of its weight brings it back towards equilibrium, and it swings. If the angle is small, that force is proportional to the displacement and the motion is simple harmonic, with a period, <i>T</i>, that does not depend on the amplitude or on the mass, only on the length and on gravity.',
 'At the lowest point there is a light gate, which measures the period from the instants at which the sphere cuts its beam. Repeating the measurement with several lengths gives <i>g</i>.'])]
