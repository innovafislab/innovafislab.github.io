# Teorema de Steiner: el disco desde arriba, que oscila con el muelle espiral alrededor de su centro o de un agujero, y su ángulo frente al tiempo. Lo mueve af/mec-ste/dib.js
from mov import *
CAR='mec-ste'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,Rd=108,76,48;a=30
    # el eje no se mueve; el disco, con sus agujeros, gira a su alrededor. Debajo, el muelle
    o+=GC('di',C(0,0,Rd,None,2.1,'rgba(85,131,196,.13)')+''.join(C(k*15,0,3.6,None,1.3) for k in (-2,-1,1,2))+Bc(0,0,3,'currentColor')+C(0,0,3.6,None,1.3),TR(X-a,Y))
    o+=PA('mu','',AZ,1.7)+L(X+22,Y,X+60,Y+30,AZ,1.7)+Bc(X+60,Y+30,2.6,AZ)+C(X,Y,4.6,NA,2.4)+Bc(X,Y,1.9,NA)
    o+=T(X+19,Y-21,t('eje','axis'),NA,12.5,'start')+T(X+46,Y+45,t('muelle','spiral'),AZ,12.5,'start')+T(X+46,Y+60,t('espiral','spring'),AZ,12.5,'start')+GC('ca',CO('cc',X-a,Y-14,X,Y-14)+GC('ta',T(0,0,'_a_',NA,14),TR(X-a/2,Y-20))+GC('tc',T(0,0,t('centro','centre'),None,12.5,'end'),TR(X-a+9,Y+21)))
    o+=T(X-14,Y+86,t('desde arriba','from above'),None,12.5)
    # el ángulo frente al tiempo
    x,y=214,78;W=114;o+=F(x,y,x+W+10,y,None,1.5,7)+L(x,y-44,x,y+44,None,1.5)+T(x+W+6,y+17,'_t_',None,13)+T(x+8,y-38,t('ángulo','angle'),None,12.5,'start')+PA('cv','',GR,1.6,'4 3')+PA('cu','',AZ,2.2)+'<circle class="pu" r="0" fill="%s"/>'%AZ+GC('gt',CO('ct',x,y+52,x+50,y+52)+GC('tt',T(0,17,'_T_',NA,14),TR(x+30,y+52)))
    s=svg(344,166,o,t('Un disco con agujeros a distintas distancias de su centro, visto desde arriba, que oscila con un muelle espiral alrededor de un eje que pasa por uno de ellos, a una distancia a del centro. A la derecha, su ángulo a lo largo del tiempo: el periodo T es mayor que con el eje en el centro.','A disc with holes at different distances from its centre, seen from above, oscillating with a spiral spring about an axis through one of them, at a distance a from the centre. On the right, its angle over time: the period T is longer than with the axis at the centre.'))
    return FIG(s,'ste',[t('Al girar el disco, el muelle espiral tira de él hacia el equilibrio, y el disco oscila.','When the disc is turned, the spiral spring pulls it back to equilibrium, and the disc oscillates.'),
      t('El eje puede pasar también por un agujero, a una distancia %s del centro.','The axis can also pass through a hole, at a distance %s from the centre.')%it('a'),
      t('Así queda más masa lejos del eje. El momento de inercia es mayor, y el periodo, %s, también.','More mass is then far from the axis. The moment of inertia is greater, and so is the period, %s.')%it('T')],2)
DIB={'':d}
EXP=[('','',['Un disco horizontal gira sobre un eje vertical, unido a un muelle espiral. Al girar el disco un ángulo, el muelle tira de él hacia el equilibrio con un momento de fuerza proporcional al ángulo, de constante <i>D</i>. Por eso, al soltarlo, el disco oscila con un periodo <i>T</i>.',
  'El periodo es mayor cuanto mayor es el momento de inercia del disco respecto del eje. El disco tiene agujeros a distintas distancias de su centro, <i>a</i>, por los que puede pasar el eje. El momento de inercia es mayor cuanto más lejos del centro está el eje. Es el teorema de Steiner. Midiendo <i>T</i> con cada agujero se obtienen <i>D</i> y el momento de inercia respecto del centro, <i>I<sub>z</sub></i>.'],
  ['A horizontal disc turns on a vertical axis, joined to a spiral spring. When the disc is turned by an angle, the spring pulls it back towards equilibrium with a torque proportional to the angle, of constant <i>D</i>. That is why, when it is released, the disc oscillates with a period <i>T</i>.',
  'The period is longer the greater the moment of inertia of the disc about the axis. The disc has holes at different distances from its centre, <i>a</i>, through which the axis can pass. The moment of inertia is greater the farther the axis is from the centre. This is Steiner’s theorem. Measuring <i>T</i> with each hole gives <i>D</i> and the moment of inertia about the centre, <i>I<sub>z</sub></i>.'])]
