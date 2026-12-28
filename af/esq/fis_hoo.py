# Ley de Hooke: parte 1, lo que se alarga el muelle con cada peso; parte 2, la masa que oscila. Lo mueve af/fis-hoo/dib.js
from mov import *
CAR='fis-hoo'
def est(en):
    t=lambda a,b:b if en else a;o=TE(20,324,16)+L(30,66,300,66,GR,1.1,'3 3')
    for i,X in enumerate((54,152,262)):
        y=66+30*i;o+=PA('m%d'%i,MU(X,16,X,y,8,15),AZ,1.8)+GC('g%d'%i,L(-9,0,9,0,RO,3)+(L(0,0,0,12,None,1.4)+''.join(B(-13,12+15*j,26,13,NA,2,.9) for j in range(i)) if i else ''),TR(X,y))
        if i:
            q='' if i==1 else '2';o+=CO('x%d'%i,X-25,66,X-25,y)+GC('tx%d'%i,T(0,0,q+'_x_',NA,13,'end'),TR(X-30,66+15*i+5))
            o+=FL('w%d'%i,X+22,y+18,X+22,y+18+20*i,RO,2.2,8)+FL('f%d'%i,X+22,y-1,X+22,y-1-20*i,AZ,2.2,8)+GC('tw%d'%i,T(0,0,q+'_F_',RO,13,'start'),TR(X+29,y+30+8*i))+GC('tf%d'%i,T(0,0,q+'_F_',AZ,13,'start'),TR(X+29,y-6-8*i))
    s=svg(344,190,o,t('Tres muelles iguales: uno sin nada colgado; otro con un peso F, que se alarga x; y otro con el doble de peso, que se alarga el doble.','Three equal springs: one with nothing hanging; another with a weight F, which stretches x; and another with twice the weight, which stretches twice as much.'))
    return FIG(s,'hke',[t('Sin pesas, los tres muelles iguales miden lo mismo.','Without weights, the three equal springs have the same length.'),
      t('Con un peso, el muelle se alarga hasta que su fuerza, %s, equilibra ese peso.','With a weight, the spring stretches until its force, %s, balances that weight.')%it('F'),
      t('Con el doble de peso se alarga el doble. La fuerza es proporcional al alargamiento, %s.','With twice the weight it stretches twice as much. The force is proportional to the extension, %s.')%it('x')],2)
def oscila(en,k='hko',m0=0):
    t=lambda a,b:b if en else a;X=62;o=TE(26,98,16)+PA('mu',MU(X,16,X,86,8,15),AZ,1.8)+(PA('id','',RO,2.6)+PA('ll','',NA,1.6)+GC('t0',T(0,0,'_m_~{0}',NA,14,'end')) if m0 else '')
    o+=L(26,98,322,98,GR,1.1,'3 3')+GC('ma','<rect class="cj" x="-14" y="-12" width="28" height="24" rx="2" fill="%s"/>'%NA+GC('m1',T(0,5,'_m_','#fff',13))+GC('m2',T(0,5,'2_m_','#fff',13),NV),TR(X,98))+FL('fu',X+28,98,X+28,120,AZ,2.2,8)+GC('tf',T(0,0,t('fuerza','force'),AZ,12.5,'start'),TR(X+35,116))
    # la posición frente al tiempo
    o+=F(150,98,334,98,None,1.5,7)+L(150,54,150,142,None,1.5)+T(332,115,'_t_',None,13)+PA('cv','',GR,1.6,'4 3')+PA('cu','',AZ,2.2)+Bc(150,98,0,AZ).replace('<circle','<circle class="pu"')
    o+=CO('ct',150,48,215,48)+GC('lt',T(0,0,'_T_',NA,13),TR(182,42))
    s=svg(344,152,o,t('Una masa m cuelga de un muelle y oscila arriba y abajo. A la derecha, su posición a lo largo del tiempo: se repite cada T.','A mass m hangs from a spring and oscillates up and down. On the right, its position over time: it repeats every T.'))
    return FIG(s,k,[t('El muelle tira de la masa hacia el equilibrio, con más fuerza cuanto más lejos está.','The spring pulls the mass towards equilibrium, harder the farther away it is.'),
      t('La masa pasa de largo, vuelve y repite el mismo movimiento cada periodo, %s.','The mass overshoots, comes back and repeats the same motion every period, %s.')%it('T')]+([t('Con la pesa se mueven también el índice y una parte del muelle, la masa adicional, %s.','The pointer and a part of the spring, the additional mass %s, also move with the weight.')%it('m','0')] if m0 else [])+[
      t('Con más masa, el movimiento es más lento, y el periodo, mayor.','With more mass, the motion is slower, and the period, longer.')],0)
def osc(en):return oscila(en)
DIB={'p1':est,'p2':osc}
EXP=[('p1','p1',['Un muelle estirado ejerce una fuerza recuperadora, <i>F</i>, proporcional a su alargamiento, <i>x</i>, siempre que no se supere su límite elástico. Es la ley de Hooke. La constante de proporcionalidad, <i>k</i>, mide la rigidez del muelle, es decir, la fuerza necesaria por unidad de alargamiento.',
  'En la práctica se cuelgan varias masas del muelle, una cada vez, y se mide lo que se alarga con cada una, para comprobar la ley y obtener <i>k</i>.'],
  ['A stretched spring exerts a restoring force, <i>F</i>, proportional to its extension, <i>x</i>, as long as its elastic limit is not exceeded. This is Hooke’s law. The constant of proportionality, <i>k</i>, measures the stiffness of the spring, that is, the force needed per unit of extension.',
  'In the experiment, several masses are hung from the spring, one at a time, and the extension with each one is measured, to test the law and obtain <i>k</i>.']),
 ('p2','p2',['Una masa, <i>m</i>, cuelga de un muelle. Al separarla de su posición de equilibrio y soltarla, el muelle ejerce una fuerza recuperadora proporcional a la separación, según la ley de Hooke, y la masa oscila con un movimiento armónico simple.',
  'El periodo de la oscilación, <i>T</i>, no depende de la amplitud. Aumenta con la masa y disminuye con la constante del muelle, <i>k</i>, que mide su rigidez. Por eso, midiendo el periodo con varias masas se obtiene <i>k</i>.'],
  ['A mass, <i>m</i>, hangs from a spring. When it is moved away from its equilibrium position and released, the spring exerts a restoring force proportional to the displacement, according to Hooke’s law, and the mass oscillates in simple harmonic motion.',
  'The period of the oscillation, <i>T</i>, does not depend on the amplitude. It increases with the mass and decreases with the constant of the spring, <i>k</i>, which measures its stiffness. That is why measuring the period with several masses gives <i>k</i>.'])]
