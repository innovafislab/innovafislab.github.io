# Principio de Arquímedes: parte 1, una esfera fuera y dentro del agua; parte 2, un cilindro de pesas en la probeta. Lo mueve af/fis-arq/dib.js (y af/arq/dib.js, en Acústica y Fluidos)
from mov import *
CAR='fis-arq'
import math as _m
# cP y cE, los colores del peso y del empuje, los de «Visualizar fuerzas» en cada bloque
def esfera(en,k,P_='P',F_='F',cP=RO,cE=NA):
    t=lambda a,b:b if en else a;X=70;o=TE(X-40,X+40,8)+PA('hl','M%s 8V8'%X,None,1.4)
    # el dinamómetro, con la esfera, que baja; el vaso
    o+=GC('di',L(0,0,0,11)+R(-7,11,14,56,None,1.6,'none',3)+''.join(L(7,17+i*7.4,2,17+i*7.4,GR,1) for i in range(7))+PA('mu','',GR,1.2)+PA('ag','',RO,3)+PA('hi','',None,1.3)+GC('es',Bc(0,0,12,MT)+C(0,0,12,GR,1.6)),TR(X,8))
    o+=PA('agu','',AZ,1,None,'opacity=".28" stroke="none" fill="%s"'%AZ).replace('fill="none" stroke="%s" opacity'%AZ,'opacity')+PA('niv','',AZ,1.7)+D('M%s 118V182q0 4 4 4h64q4 0 4 -4V118'%(X-36),None,1.7)
    # lo que marca el dinamómetro, del color de su fuerza (naranja, como en «Visualizar fuerzas»); el peso, rojo; el empuje, verde azulado; lo que aprieta el agua, azul
    o+=T(X+17,54,t('dinamómetro','dynamometer'),None,12.5,'start')+GC('lp',T(X+17,71,t('marca _%s_','reads _%s_')%P_,NJ,13,'start'))+GC('lf',T(X+17,71,t('marca _%s_','reads _%s_')%F_,NJ,13,'start'),NV)+T(X,178,t('agua','water'),AZ,12)
    # de cerca: la esfera, el agua y lo que aprieta en cada punto
    cx,cy,r=258,92,65;o+='<defs><clipPath id="arl"><circle cx="%s" cy="%s" r="%s"/></clipPath></defs>'%(cx,cy,r)+'<g clip-path="url(#arl)">'+'<rect class="agl" x="%s" y="%s" width="%s" height="%s" fill="%s" opacity=".24"/>'%(cx-r,cy-r,2*r,2*r,AZ)+'</g>'+C(cx,cy,r,GR,1.5)+Bc(cx,cy,22,MT)+C(cx,cy,22,GR,1.8)
    for i in range(12):
        a=2*_m.pi*i/12;h=8+7*(1+_m.sin(a));x,y=cx+24.5*_m.cos(a),cy+24.5*_m.sin(a);o+=FL('pr',x+h*_m.cos(a),y+h*_m.sin(a),x,y,AZ,1.9,6)
    o+=GC('lr',T(cx,cy-48,t('presión','pressure'),AZ,12),NV)+FL('pe',cx,cy,cx,cy+44,cP,2.6,9)+GC('tp',T(cx+9,cy+42,'_%s_'%P_,cP,15,'start'))+FL('em',cx,cy,cx,cy-24,cE,2.6,9)+GC('te',TH(cx-8,cy-8,'_E_',cE,15,'end'))+FL('fd',cx,cy-25,cx,cy-45,NJ,2.6,9)+GC('td',T(cx+8,cy-32,'_%s_'%F_,NJ,15,'start'))
    o+=T(cx,cy+r+17,t('la esfera, de cerca','the sphere, close up'),None,12.5)
    s=svg(344,190,o,t('Una esfera cuelga de un dinamómetro, que marca su peso. Al bajarla dentro del agua, el agua la aprieta más por debajo que por arriba, la empuja hacia arriba, y el dinamómetro marca menos.','A sphere hangs from a dynamometer, which reads its weight. On lowering it into the water, the water presses it harder from below than from above, pushes it upwards, and the dynamometer reads less.'))
    return FIG(s,k,[t('Fuera del agua, el dinamómetro marca el peso de la esfera, %s.','Out of the water, the dynamometer reads the weight of the sphere, %s.')%it(P_),
      t('Dentro, el agua presiona toda la superficie de la esfera, más por debajo que por arriba.','In it, the water presses on the whole surface of the sphere, harder from below than from above.'),
      t('Por eso el agua la empuja hacia arriba con una fuerza %s, el empuje, y el dinamómetro marca menos, %s.','That is why the water pushes it upwards with a force %s, the buoyant force, and the dynamometer reads less, %s.')%(it('E'),it(F_))],0)
def p1(en):return esfera(en,'ar1')
def p2(en):
    t=lambda a,b:b if en else a;X=112;o=TE(X-34,X+34,8)+PA('hl','M%s 8V8'%X,None,1.4)
    o+=GC('di',L(0,0,0,9)+R(-7,9,14,42,None,1.6,'none',3)+''.join(L(7,14+i*6.4,2,14+i*6.4,GR,1) for i in range(6))+PA('mu','',GR,1.2)+PA('ag','',RO,3)+PA('hi','',None,1.3)+GC('ps',''.join(R(-10,11*i,20,10,GR,1.3,MT,1.5) for i in range(4))),TR(X,8))
    o+=PA('agu','',AZ,1)+PA('niv','',AZ,1.7)+D('M%s 74V188q0 4 4 4h40q4 0 4 -4V74'%(X-24),None,1.7)+L(X-34,193,X+34,193,None,2.4)+''.join(L(X+24,86+12*i,X+16,86+12*i,GR,1) for i in range(9))
    o+=L(X-34,140,X-24,140,None,1.5)+T(X-37,145,'_V_~{0}',None,13,'end')+GC('vf',L(-34,0,-24,0,None,1.5)+T(-37,5,'_V_~{f}',None,13,'end'),TR(X,120))+CO('dv',X+34,140,X+34,120)+GC('tv',T(0,5,'_V_',NA,13,'start'),TR(X+41,130))+T(X-14,26,t('dinamómetro','dynamometer'),None,12.5,'end')+GC('lf',T(X-14,43,t('marca _F_','reads _F_'),NJ,13,'end'))+L(X-30,163,X-7,153,GR,1)+T(X-33,168,t('pesas','weights'),None,12.5,'end')
    # las dos magnitudes, que crecen a la vez
    for i,(k,n) in enumerate((('bv',t('volumen, _V_','volume, _V_')),('bf',t('dinamómetro, _F_','dynamometer, _F_')))):
        x=222+76*i;o+=B(x-13,52,26,110,GR,3,.18)+'<rect class="%s" x="%s" y="107" width="26" height="55" rx="3" fill="%s"/>'%(k,x-13,(NA,NJ)[i])
    o+=T(222,180,t('volumen','volume'),None,12.5)+T(222,196,'_V_',NA,13)+T(298,180,t('dinamómetro','dynamometer'),None,12.5)+T(298,196,'_F_',NJ,13)
    s=svg(344,200,o,t('Un cilindro de pesas cuelga de un dinamómetro y se sumerge en una probeta con agua. El nivel sube de V0 a Vf, y la diferencia es el volumen de las pesas. Con el doble de pesas, el volumen y lo que marca el dinamómetro son el doble.','A cylinder of weights hangs from a dynamometer and is submerged in a measuring cylinder with water. The level rises from V0 to Vf, and the difference is the volume of the weights. With twice the weights, the volume and the reading of the dynamometer are twice as much.'))
    return FIG(s,'ar2',[t('Al sumergir las pesas, el agua de la probeta sube de %s a %s. La diferencia es el volumen de las pesas, %s.','On submerging the weights, the water in the cylinder rises from %s to %s. The difference is the volume of the weights, %s.')%(it('V','0'),it('V','f'),it('V')),
      t('El dinamómetro marca el peso aparente, %s, que es el peso de las pesas menos el empuje del agua.','The dynamometer reads the apparent weight, %s, which is the weight of the weights minus the push of the water.')%it('F'),
      t('Con el doble de pesas, %s y %s son también el doble.','With twice the weights, %s and %s are also twice as large.')%(it('V'),it('F'))],2)
DIB={'p1':p1,'p2':p2}
A1,I1='La presión del agua aumenta con la profundidad. Por eso empuja hacia arriba un cuerpo sumergido, con una fuerza, el empuje, <i>E</i>, igual al peso del agua que desaloja el cuerpo. Es el principio de Arquímedes.','The pressure of water increases with depth. That is why it pushes a submerged body upwards, with a force, the buoyant force, <i>E</i>, equal to the weight of the water that the body displaces. This is Archimedes’ principle.'
EXP=[('p1','p1',[A1,'En la práctica, una esfera cuelga de un dinamómetro, que marca su peso, <i>P</i>, fuera del agua, y un peso aparente menor, <i>F</i>, dentro. Las cuatro esferas que se usan tienen distinto peso y el mismo volumen, así que reciben el mismo empuje, y con él se obtiene la densidad del agua.'],
  [I1,'In the experiment, a sphere hangs from a dynamometer, which reads its weight, <i>P</i>, out of the water, and a smaller apparent weight, <i>F</i>, in it. The four spheres used have different weights and the same volume, so they receive the same buoyant force, which gives the density of the water.']),
 ('p2','p2',[A1,'En la práctica, un cilindro hecho con pesas cuelga de un dinamómetro y se sumerge en una probeta con agua. Se miden su volumen, <i>V</i>, con lo que sube el nivel, y su peso aparente, <i>F</i>, con el dinamómetro. Al añadir pesas, los dos crecen en la misma proporción, y de ella se obtiene la densidad de las pesas.'],
  [I1,'In the experiment, a cylinder made of weights hangs from a dynamometer and is submerged in a measuring cylinder with water. Its volume, <i>V</i>, is measured from the rise of the level, and its apparent weight, <i>F</i>, with the dynamometer. As weights are added, both grow in the same proportion, which gives the density of the weights.'])]
