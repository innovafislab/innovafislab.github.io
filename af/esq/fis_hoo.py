# Ley de Hooke: parte 1, lo que se alarga el muelle con cada peso; parte 2, la masa que oscila. Lo mueve af/fis-hoo/dib.js
from mov import *
CAR='fis-hoo'
def est(en):
    t=lambda a,b:b if en else a;o=''.join(T(X,11,q,None,12.5) for X,q in ((54,t('sin pesas','no weights')),(152,t('una pesa','one weight')),(252,t('dos pesas','two weights'))))
    o+=TE(20,324,24)+L(30,74,318,74,GR,1.1,'3 3')+T(320,69,'_x_ = 0',GR,12,'end')
    for i,X in enumerate((54,152,252)):
        y=74+30*i;o+=PA('m%d'%i,MU(X,24,X,y,8,15),None,1.6)+GC('g%d'%i,L(-9,0,9,0,RO,3)+(L(0,0,0,12,None,1.4)+''.join(B(-13,12+15*j,26,13,PZ,2) for j in range(i)) if i else ''),TR(X,y))
        if i:
            q='' if i==1 else '2';o+=CO('x%d'%i,X-25,74,X-25,y,'currentColor')+GC('tx%d'%i,T(0,0,q+'_x_',None,13,'end'),TR(X-30,74+15*i+5))
            o+=FL('w%d'%i,X+22,y+18,X+22,y+18+20*i,RO,2.2,8)+FL('f%d'%i,X+22,y-1,X+22,y-1-20*i,NJ,2.2,8)+GC('tw%d'%i,T(0,0,t('peso','weight') if i==1 else t('2 × peso','2 × weight'),RO,12,'start'),TR(X+29,y+30+8*i))+GC('tf%d'%i,T(0,0,q+'_F_',NJ,13,'start'),TR(X+29,y-6-8*i))
    o+=T(54,91,t('disco rojo','red disc'),RO,12)
    s=svg(344,198,o,t('El mismo muelle, sin pesas, con una y con dos. Con una pesa se alarga x, y su fuerza, F, equilibra el peso; con dos se alarga el doble, y su fuerza es el doble.','The same spring with no weights, with one and with two. With one weight it stretches x, and its force, F, balances the weight; with two it stretches twice as much, and its force is twice as large.'))
    return FIG(s,'hke',[t('Sin pesas, el muelle no se alarga, y su disco rojo marca el cero de la escala, %s&nbsp;=&nbsp;0.','Without weights, the spring does not stretch, and its red disc marks the zero of the scale, %s&nbsp;=&nbsp;0.')%it('x'),
      t('Con una pesa, el muelle se alarga %s, hasta que la fuerza con que tira de ella, %s, iguala su peso.','With one weight, the spring stretches %s, until the force with which it pulls on it, %s, equals its weight.')%(it('x'),it('F')),
      t('Con dos pesas iguales, la fuerza es el doble, 2%s, y el alargamiento también, 2%s.','With two equal weights, the force is twice as large, 2%s, and so is the extension, 2%s.')%(it('F'),it('x'))],2)
# la masa que oscila. ro, el nombre de la pieza roja del muelle; con m0, un caso más, el de lo que se mueve con las pesas
def oscila(en,k='hko',m0=0):
    t=lambda a,b:b if en else a;X=74;o=TE(38,110,16)+PA('mu',MU(X,16,X,86,8,15),None,1.6)+(PA('id','',RO,2.8)+PA('ll','',None,1.5)+GC('t0',T(0,0,'_m_~{0}',None,14,'start'))+GC('ti',T(0,0,t('índice','pointer'),RO,12,'end')) if m0 else '')
    o+=L(2,98,322,98,GR,1.1,'3 3')+GC('equ',T(2,93,t('equilibrio','equilibrium'),GR,12,'start'))+GC('ma','<rect class="cj" x="-14" y="-12" width="28" height="24" rx="2" fill="%s"/>'%NA+GC('m1',T(0,5,'_m_','#fff',13))+GC('m2',T(0,5,'2_m_','#fff',13),NV),TR(X,98))
    o+=FL('fu',X+27,98,X+27,70,NJ,2.2,8)+GC('tf',TH(0,0,t('muelle','spring'),NJ,12,'start'),TR(X+34,84))+FL('fp',X+27,98,X+27,120,RO,2.2,8)+GC('tp',TH(0,0,t('peso','weight'),RO,12,'start'),TR(X+34,116))
    # la posición frente al tiempo
    o+=F(170,98,340,98,None,1.5,7)+L(170,54,170,142,None,1.5)+T(338,115,'_t_',None,13)+PA('cv','',GR,1.6,'4 3')+PA('cu','',NA,2.2)+Bc(170,98,0,NA).replace('<circle','<circle class="pu"')+T(338,148,t('posición de la masa','position of the mass'),NA,12.5,'end')
    o+=CO('ct',170,48,225,48,'currentColor')+GC('lt',T(0,0,'_T_',None,13),TR(197,42))+GC('l1',TH(197,64,t('con _m_','with _m_'),GR,12),NV)+GC('l2',TH(287,64,t('con 2_m_','with 2_m_'),NA,12),NV)
    s=svg(344,156,o,t('Una masa m cuelga de un muelle y oscila arriba y abajo del equilibrio. El muelle tira de ella hacia arriba, y el peso, hacia abajo. A la derecha, su posición a lo largo del tiempo se repite cada T; con 2m, tarda más.','A mass m hangs from a spring and oscillates above and below equilibrium. The spring pulls it up, and its weight, down. On the right, its position over time repeats every T; with 2m, it takes longer.'))
    return FIG(s,k,[t('Debajo del equilibrio, el muelle tira más que el peso, y la masa acelera hacia arriba. Encima, al revés.','Below equilibrium, the spring pulls more than the weight, and the mass accelerates upwards. Above it, the opposite.'),
      t('La masa pasa por el equilibrio sin pararse, vuelve y repite el movimiento cada periodo, %s.','The mass goes through equilibrium without stopping, comes back and repeats the motion every period, %s.')%it('T')]+([t('Además de las pesas, se mueven el índice y una parte del muelle. Su masa es la masa adicional, %s.','Besides the weights, the pointer and a part of the spring move. Their mass is the additional one, %s.')%it('m','0')] if m0 else [])+[
      t('Con el doble de masa, 2%s, el movimiento es más lento, y el periodo, mayor.','With twice the mass, 2%s, the motion is slower, and the period, longer.')%it('m')],0)
def osc(en):return oscila(en)
DIB={'p1':est,'p2':osc}
EXP=[('p1','p1',['Un muelle estirado ejerce una fuerza recuperadora, <i>F</i>, proporcional a su alargamiento, <i>x</i>, siempre que no se supere su límite elástico. Es la ley de Hooke. La constante de proporcionalidad, <i>k</i>, mide la rigidez del muelle, es decir, la fuerza necesaria por unidad de alargamiento.',
  'En la práctica se cuelgan pesas, de una en una, y se mide el alargamiento con cada peso, para comprobar la ley y obtener <i>k</i>.'],
  ['A stretched spring exerts a restoring force, <i>F</i>, proportional to its extension, <i>x</i>, as long as its elastic limit is not exceeded. This is Hooke’s law. The constant of proportionality, <i>k</i>, measures the stiffness of the spring, that is, the force needed per unit of extension.',
  'In the experiment, weights are added one at a time, and the extension with each load is measured, to test the law and obtain <i>k</i>.']),
 ('p2','p2',['Una masa, <i>m</i>, cuelga de un muelle. Al separarla de su posición de equilibrio y soltarla, el muelle ejerce una fuerza recuperadora proporcional a la separación, según la ley de Hooke, y la masa oscila con un movimiento armónico simple.',
  'El periodo de la oscilación, <i>T</i>, no depende de la amplitud. Aumenta con la masa y disminuye con la constante del muelle, <i>k</i>, que mide su rigidez. Por eso, midiendo el periodo con varias masas se obtiene <i>k</i>.'],
  ['A mass, <i>m</i>, hangs from a spring. When it is moved away from its equilibrium position and released, the spring exerts a restoring force proportional to the displacement, according to Hooke’s law, and the mass oscillates in simple harmonic motion.',
  'The period of the oscillation, <i>T</i>, does not depend on the amplitude. It increases with the mass and decreases with the constant of the spring, <i>k</i>, which measures its stiffness. That is why measuring the period with several masses gives <i>k</i>.'])]
