# Teorema de Steiner: el disco desde arriba, con el eje en un agujero, y de lado, con el muelle espiral
from esq import *
from mec_poh import SP
CAR='mec-ste'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,Rd=92,82,60;a=31
    o+=C(X,Y,Rd,None,2.1,'rgba(63,134,201,.13)')
    for k in (-3,-2,-1,1,2,3):
        if k!=2:o+=C(X+k*a/2,Y,3.4,None,1.3)
    # centro y eje
    o+=Bc(X,Y,3,'currentColor')+T(X-5,Y+18,t('centro','centre'),None,12.5)+C(X+a,Y,4.4,NA,2.4)+Bc(X+a,Y,1.8,NA)+T(X+a+2,Y+20,t('eje','axis'),NA,13)
    o+=L(X,Y-6,X,Y-26,NA,1,'2 3')+L(X+a,Y-7,X+a,Y-26,NA,1,'2 3')+K(X,Y-22,X+a,Y-22,'_a_',NA,0,-5)
    o+=AR(X+a,Y,44,-38,38,AZ,2)+AR(X+a,Y,44,38,-38,AZ,2)+T(X,Y+82,t('desde arriba','from above'),None,13)
    # de lado: el disco, sobre el eje, y debajo el muelle
    x=262;o+=B(x-60-a*.0+0,58,120,8,AZ,2,.30)+R(x-60,58,120,8,None,1.7,'none',2)+L(x+a*.9,44,x+a*.9,132,NA,2.6)+Bc(x,62,2.6,'currentColor')
    e=x+a*.9
    for i,q in enumerate((8,14,20,26)):o+=E(e,92,q,q*.27,AZ,1.6)
    o+=L(e+26,92,e+26,132,None,1.6)+ME(x-30,x+68,132)+T(e-32,97,t('muelle','spiral'),AZ,13,'end')+T(e-32,112,t('espiral','spring'),AZ,13,'end')+T(e+7,40,t('eje','axis'),NA,13,'start')+T(x-40,50,t('disco','disc'),None,13)
    o+=T(x,Y+82,t('de lado','from the side'),None,13)
    return svg(344,170,G(o,0,2),t('Un disco con agujeros a distintas distancias de su centro, visto desde arriba, con el eje en uno de ellos, a una distancia a del centro. De lado, el eje lleva un muelle espiral, que hace oscilar el disco.','A disc with holes at different distances from its centre, seen from above, with the axis in one of them, at a distance a from the centre. From the side, the axis carries a spiral spring, which makes the disc oscillate.'))
DIB={'':d}
EXP=[('','',['Un disco horizontal gira sobre un eje vertical, unido a un muelle espiral. Al girar el disco un ángulo, el muelle tira de él hacia el equilibrio con un momento de fuerza proporcional al ángulo, de constante <i>D</i>. Por eso, al soltarlo, el disco oscila con un periodo <i>T</i>.',
  'El periodo es mayor cuanto mayor es el momento de inercia del disco respecto del eje. El disco tiene agujeros a distintas distancias de su centro, <i>a</i>, por los que puede pasar el eje. Cuanto más lejos del centro está el eje, más separada de él queda la masa del disco, y mayor es el momento de inercia. Midiendo <i>T</i> con cada agujero se obtienen <i>D</i> y el momento de inercia respecto del centro, <i>I<sub>z</sub></i>.'],
  ['A horizontal disc turns on a vertical axis, joined to a spiral spring. When the disc is turned by an angle, the spring pulls it back towards equilibrium with a torque proportional to the angle, of constant <i>D</i>. That is why, when it is released, the disc oscillates with a period <i>T</i>.',
  'The period is longer the greater the moment of inertia of the disc about the axis. The disc has holes at different distances from its centre, <i>a</i>, through which the axis can pass. The farther the axis is from the centre, the farther from it the mass of the disc lies, and the greater the moment of inertia. Measuring <i>T</i> with each hole gives <i>D</i> and the moment of inertia about the centre, <i>I<sub>z</sub></i>.'])]
