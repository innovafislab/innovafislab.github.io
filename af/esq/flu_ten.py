# Tensión superficial: por qué la superficie tira, y el anillo que saca la película del agua hasta que se rompe, en frío y en caliente. Lo mueve af/ten/dib.js
from mov import *
CAR='ten'
def d(en):
    t=lambda a,b:b if en else a;o='';X=82
    # vaso con agua, película, anillo e hilos
    o+=B(X-61,112,122,50,AZ,2,.28)+D('M%s 72V158q0 4 4 4h114q4 0 4 -4V72'%f(X-61),None,1.7)+L(X-61,112,X+61,112,AZ,1.6)
    o+=GC('pl',PA('pf','M%s 78Q%s 98 %s 112H%sQ%s 98 %s 78Z'%(f(X-38),f(X-34),f(X-44),f(X+44),f(X+34),f(X+38)),AZ,1,None,'opacity=".24"',AZ)+PA('pb','M%s 78Q%s 98 %s 112M%s 78Q%s 98 %s 112'%(f(X-38),f(X-34),f(X-44),f(X+38),f(X+34),f(X+44)),AZ,1.8))
    o+=GC('an',E(X,-8,38,8,None,1.6)+D('M%s -8V0A38 8 0 0 0 %s 0V-8'%(f(X-38),f(X+38)),None,1.6)+L(X,-40,X-38,-8,None,1.2)+L(X,-40,X+38,-8,None,1.2)+L(X,-8,X+37,-8,None,1.4)+T(X+46,-4,'_R_',None,13,'start')+T(X-9,-35,t('anillo','ring'),None,12,'end')+GC('fu',''.join(F(X+q,3,X+q,23,AZ,2,7) for q in (-45,-31,31,45))),'transform="translate(0 78)"')
    o+=GC('tp',T(X,104,t('película','film'),AZ,12))+FL('fi',X,38,X,8,NJ,2.6,9)
    # la fuerza que mide el dinamómetro
    o+=B(166,34,16,104,GR,3,.18)+'<rect class="ba" x="166" y="54" width="16" height="84" rx="3" fill="%s"/>'%NJ+PA('mx','M162 38H186',None,1.4,'4 3')+PA('my','M162 68H186',RO,1.6,'4 3')+T(174,26,t('dinamómetro','dynamometer'),NJ,12)+T(174,153,t('fuerza','force'),NJ,12.5)+GC('f1',T(189,43,'_F_',None,13,'start'),NV)+GC('f2',T(189,73,'_F_',RO,13,'start'),NV)
    # las moléculas: una de la superficie y otra de dentro, con sus vecinas
    x0,x1,y,g=204,334,48,26;o+=B(x0,y,x1-x0,108,AZ,2,.16)+L(x0,y,x1,y,AZ,1.8)
    o+=GC('mo',''.join(Bc(x0+13+g*(i%5),y+13+g*(i//5),6,AZ,None if i in (1,13) else .42) for i in range(20)))
    def fl(i,A):
        q='';cx,cy=x0+13+g*(i%5),y+13+g*(i//5)
        for a in A:
            l=27 if a%90 else 18;b=math.radians(a);q+=F(cx+8*math.cos(b),cy+8*math.sin(b),cx+l*math.cos(b),cy+l*math.sin(b),VI,1.6,5.5)
        return q
    o+=GC('at',fl(1,(0,45,90,135,180))+fl(13,range(0,360,45)))+T((x0+x1)/2,y-24,t('moléculas','water'),None,12.5)+T((x0+x1)/2,y-9,t('del agua','molecules'),None,12.5)
    o+=GC('ta',T((x0+x1)/2,172,t('atracción de las vecinas','pull of the neighbours'),VI,12.5))+GC('cl',T((x0+x1)/2,172,t('agua caliente','hot water'),RO,12.5),NV)
    s=svg(344,178,o,t('A la izquierda, un anillo de radio R sale del agua arrastrando una película, que tira de él hacia abajo por dentro y por fuera; el dinamómetro lo sujeta con una fuerza F. A la derecha, las fuerzas sobre una molécula de la superficie, que no tiene vecinas encima, y sobre otra de dentro, que tiene vecinas por todos lados.','On the left, a ring of radius R comes out of the water dragging a film, which pulls it down on the inside and on the outside; the dynamometer holds it with a force F. On the right, the forces on a molecule at the surface, which has no neighbours above, and on another inside, which has neighbours on all sides.'))
    return FIG(s,'ten',[t('Las moléculas del agua se atraen. A las de la superficie les faltan las vecinas de arriba.','The molecules of water attract each other. Those at the surface lack the neighbours above.'),
      t('Por eso la superficie tira como una membrana. La película de agua tira del anillo por dentro y por fuera.','That is why the surface pulls like a membrane. The film of water pulls the ring inside and outside.'),
      t('El anillo sube hasta que la película se rompe. Lo que marca el dinamómetro en ese momento es %s.','The ring rises until the film breaks. What the dynamometer reads at that moment is %s.')%it('F'),
      t('En agua caliente, la atracción se nota menos, y la película se rompe con una fuerza %s menor.','In hot water the attraction is less noticeable, and the film breaks with a smaller force %s.')%it('F')],1)
DIB={'':d}
EXP=[('','',['Las moléculas del agua se atraen entre sí, y las de la superficie no tienen vecinas por encima. Por eso hace falta energía para aumentar la superficie. El agua se comporta como una membrana tensa, y la fuerza con que tira por unidad de longitud es la tensión superficial, <i>σ</i>.',
  'En la práctica se saca del agua un anillo, de radio <i>R</i>, que arrastra una película de agua, y un dinamómetro mide la fuerza con la que la película se rompe, <i>F</i>. Al calentar el agua, las moléculas se agitan más, su atracción se nota menos y <i>σ</i> disminuye.'],
  ['The molecules of water attract each other, and those at the surface have no neighbours above. That is why energy is needed to increase the surface. The water behaves like a stretched membrane, and the force with which it pulls per unit length is the surface tension, <i>σ</i>.',
  'In the experiment, a ring, of radius <i>R</i>, is pulled out of the water, and it drags a film of water, and a dynamometer measures the force at which the film breaks, <i>F</i>. When the water is heated, the molecules move more, their attraction is less noticeable and <i>σ</i> decreases.'])]
