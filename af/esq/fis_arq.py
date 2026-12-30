# Principio de Arquímedes: parte 1, una esfera fuera y dentro del agua; parte 2, un cilindro de pesas en la probeta. Lo mueve af/fis-arq/dib.js (y af/arq/dib.js, en Acústica y Fluidos)
from mov import *
CAR='fis-arq'
import math as _m
def esfera(en,k,P_='P',F_='F'):
    t=lambda a,b:b if en else a;X=70;o=TE(X-40,X+40,8)+PA('hl','M%s 8V8'%X,None,1.4)
    # el dinamómetro, con la esfera, que baja; el vaso
    o+=GC('di',L(0,0,0,11)+R(-7,11,14,56,None,1.6,'none',3)+''.join(L(7,17+i*7.4,2,17+i*7.4,GR,1) for i in range(7))+PA('mu','',GR,1.2)+PA('ag','',RO,3)+PA('hi','',None,1.3)+GC('es',Bc(0,0,12,MT)+C(0,0,12,GR,1.6)),TR(X,8))
    o+=PA('agu','',AZ,1,None,'opacity=".28" stroke="none" fill="%s"'%AZ).replace('fill="none" stroke="%s" opacity'%AZ,'opacity')+PA('niv','',AZ,1.7)+D('M%s 118V182q0 4 4 4h64q4 0 4 -4V118'%(X-36),None,1.7)
    o+=GC('lp',T(X-20,46,'_%s_'%P_,NA,15,'end'))+GC('lf',T(X-20,46,'_%s_'%F_,NA,15,'end'),NV)
    # de cerca: la esfera, el agua y lo que aprieta en cada punto
    cx,cy,r=258,92,65;o+='<defs><clipPath id="arl"><circle cx="%s" cy="%s" r="%s"/></clipPath></defs>'%(cx,cy,r)+'<g clip-path="url(#arl)">'+'<rect class="agl" x="%s" y="%s" width="%s" height="%s" fill="%s" opacity=".24"/>'%(cx-r,cy-r,2*r,2*r,AZ)+'</g>'+C(cx,cy,r,GR,1.5)+Bc(cx,cy,22,MT)+C(cx,cy,22,GR,1.8)
    for i in range(12):
        a=2*_m.pi*i/12;h=8+7*(1+_m.sin(a));x,y=cx+24.5*_m.cos(a),cy+24.5*_m.sin(a);o+=FL('pr',x+h*_m.cos(a),y+h*_m.sin(a),x,y,AZ,1.9,6)
    o+=FL('pe',cx,cy,cx,cy+44,RO,2.6,9)+GC('tp',T(cx+9,cy+40,'_%s_'%P_,RO,15,'start'))+FL('em',cx,cy,cx,cy-24,AZ,2.6,9)+GC('te',T(cx+8,cy-27,t('empuje','buoyancy'),AZ,12,'start'))
    o+=T(cx,cy+r+17,t('la esfera, de cerca','the sphere, close up'),None,12.5)
    s=svg(344,190,o,t('Una esfera cuelga de un dinamómetro, que marca su peso. Al bajarla dentro del agua, el agua la aprieta más por debajo que por arriba, la empuja hacia arriba, y el dinamómetro marca menos.','A sphere hangs from a dynamometer, which reads its weight. On lowering it into the water, the water presses it harder from below than from above, pushes it upwards, and the dynamometer reads less.'))
    return FIG(s,k,[t('Fuera del agua, el dinamómetro marca el peso de la esfera, %s.','Out of the water, the dynamometer reads the weight of the sphere, %s.')%it(P_),
      t('Dentro, el agua aprieta la esfera por todos lados, con más presión cuanto más abajo.','In the water, the sphere is pressed from all sides, with more pressure the deeper it is.'),
      t('Por eso el agua la empuja hacia arriba. El dinamómetro marca menos, %s, y la diferencia es el empuje.','That is why the water pushes it upwards. The dynamometer reads less, %s, and the difference is the buoyant force.')%it(F_)],0)
def p1(en):return esfera(en,'ar1')
def p2(en):
    t=lambda a,b:b if en else a;X=112;o=TE(X-34,X+34,8)+PA('hl','M%s 8V8'%X,None,1.4)
    o+=GC('di',L(0,0,0,9)+R(-7,9,14,42,None,1.6,'none',3)+''.join(L(7,14+i*6.4,2,14+i*6.4,GR,1) for i in range(6))+PA('mu','',GR,1.2)+PA('ag','',RO,3)+PA('hi','',None,1.3)+GC('ps',''.join(R(-10,11*i,20,10,GR,1.3,MT,1.5) for i in range(4))),TR(X,8))
    o+=PA('agu','',AZ,1)+PA('niv','',AZ,1.7)+D('M%s 74V188q0 4 4 4h40q4 0 4 -4V74'%(X-24),None,1.7)+L(X-34,193,X+34,193,None,2.4)+''.join(L(X+24,86+12*i,X+16,86+12*i,GR,1) for i in range(9))
    o+=L(X-34,140,X-24,140,NA,1.5)+T(X-37,145,'_V_~{0}',NA,13,'end')+GC('vf',L(-34,0,-24,0,NA,1.5)+T(-37,5,'_V_~{f}',NA,13,'end'),TR(X,120))+CO('dv',X+34,140,X+34,120)+GC('tv',T(0,5,'_V_',NA,13,'start'),TR(X+41,130))+GC('lf',T(X-14,38,'_F_',NA,15,'end'))
    # las dos magnitudes, que crecen a la vez
    for i,(k,n) in enumerate((('bv',t('volumen, _V_','volume, _V_')),('bf',t('dinamómetro, _F_','dynamometer, _F_')))):
        x=222+76*i;o+=B(x-13,52,26,110,GR,3,.18)+'<rect class="%s" x="%s" y="107" width="26" height="55" rx="3" fill="%s"/>'%(k,x-13,(NA,RO)[i])
    o+=T(222,180,t('volumen','volume'),None,12.5)+T(222,196,'_V_',NA,13)+T(298,180,t('dinamómetro','dynamometer'),None,12.5)+T(298,196,'_F_',RO,13)
    s=svg(344,200,o,t('Un cilindro de pesas cuelga de un dinamómetro y se sumerge en una probeta con agua. El nivel sube de V0 a Vf, y la diferencia es el volumen de las pesas. Con el doble de pesas, el volumen y lo que marca el dinamómetro son el doble.','A cylinder of weights hangs from a dynamometer and is submerged in a measuring cylinder with water. The level rises from V0 to Vf, and the difference is the volume of the weights. With twice the weights, the volume and the reading of the dynamometer are twice as much.'))
    return FIG(s,'ar2',[t('Al sumergir las pesas, el agua sube de %s a %s. La diferencia es su volumen, %s.','On submerging the weights, the water rises from %s to %s. The difference is their volume, %s.')%(it('V','0'),it('V','f'),it('V')),
      t('El dinamómetro marca el peso aparente, %s, que es el peso menos el empuje del agua.','The dynamometer reads the apparent weight, %s, which is the weight minus the push of the water.')%it('F'),
      t('Con el doble de pesas, %s y %s son también el doble.','With twice the weights, %s and %s are also twice as large.')%(it('V'),it('F'))],2)
DIB={'p1':p1,'p2':p2}
A1,I1='La presión de un líquido aumenta con la profundidad, así que el agua empuja un cuerpo sumergido con más fuerza por debajo que por arriba. La resultante, el empuje, es igual al peso del agua que desaloja el cuerpo. Es el principio de Arquímedes.','The pressure of a liquid increases with depth, so water pushes a submerged body harder from below than from above. The resultant, the buoyant force, is equal to the weight of the water displaced by the body. This is Archimedes’ principle.'
EXP=[('p1','p1',[A1,'En la práctica, una esfera cuelga de un dinamómetro, que marca su peso, <i>P</i>, fuera del agua, y un peso aparente menor, <i>F</i>, dentro. Las cuatro esferas que se usan tienen distinto peso y el mismo volumen, así que reciben el mismo empuje, y con él se obtiene la densidad del agua.'],
  [I1,'In the experiment, a sphere hangs from a dynamometer, which reads its weight, <i>P</i>, out of the water, and a smaller apparent weight, <i>F</i>, in it. The four spheres used have different weights and the same volume, so they receive the same buoyant force, which gives the density of the water.']),
 ('p2','p2',[A1,'En la práctica, un cilindro hecho con pesas cuelga de un dinamómetro y se sumerge en una probeta con agua. Se miden su volumen, <i>V</i>, con lo que sube el nivel, y su peso aparente, <i>F</i>, con el dinamómetro. Al añadir pesas, los dos crecen en la misma proporción, y de ella se obtiene la densidad de las pesas.'],
  [I1,'In the experiment, a cylinder made of weights hangs from a dynamometer and is submerged in a measuring cylinder with water. Its volume, <i>V</i>, is measured from the rise of the level, and its apparent weight, <i>F</i>, with the dynamometer. As weights are added, both grow in the same proportion, which gives the density of the weights.'])]
