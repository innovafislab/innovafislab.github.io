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
EXP=[('','',['Una esfera cuelga de un hilo. Si se separa un poco y se suelta, oscila: va y viene, y cada ida y vuelta dura siempre lo mismo. Ese tiempo es el periodo, <i>T</i>.','No depende de la masa de la esfera, solo de la longitud del hilo y de la gravedad. Por eso, midiéndolo con varias longitudes, se obtiene <i>g</i>. En el punto más bajo hay una puerta fotoeléctrica, un haz de luz que la esfera corta cada vez que pasa, y su contador da el periodo.'],
 ['A sphere hangs from a string. If it is moved aside a little and released, it swings: it goes and comes back, and each swing there and back always lasts the same. That time is the period, <i>T</i>.','It does not depend on the mass of the sphere, only on the length of the string and on gravity. That is why <i>g</i> is obtained by measuring it with several lengths. At the lowest point there is a light gate, a beam that the sphere cuts each time it goes by, and its counter gives the period.'])]
