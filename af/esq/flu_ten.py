# Tensión superficial: el anillo que saca la película del agua, y por qué la superficie tira
from esq import *
CAR='ten'
def d(en):
    t=lambda a,b:b if en else a;o='';X=88
    # vaso con agua; película; anillo; hilos
    o+=B(X-61,112,122,50,AZ,2,.28)+D('M%s 72V158q0 4 4 4h114q4 0 4 -4V72'%f(X-61),None,1.7)+L(X-61,112,X+61,112,AZ,1.6)
    o+='<path d="M%s 78Q%s 98 %s 112H%sQ%s 98 %s 78Z" fill="%s" opacity=".22"/>'%(f(X-38),f(X-34),f(X-44),f(X+44),f(X+34),f(X+38),AZ)
    for s in (-1,1):o+=D('M%s 78Q%s 98 %s 112'%(f(X+s*38),f(X+s*34),f(X+s*44)),AZ,1.8)
    o+=E(X,70,38,8,None,1.6)+D('M%s 70V78A38 8 0 0 0 %s 78V70'%(f(X-38),f(X+38)),None,1.6)
    o+=L(X,38,X-38,70,None,1.2)+L(X,38,X+38,70,None,1.2)+F(X,38,X,8,NA,2.4,9)+T(X+10,20,'_F_',NA,14,'start')
    o+=L(X,70,X+37,70,NA,1.6)+T(X+44,68,'_R_',NA,13,'start')
    for s in (-1,1):o+=F(X+s*31,82,X+s*31,106,RO,2.2,8)
    o+=T(X,102,'_σ_',RO,15)
    # moléculas: una de la superficie y otra de dentro
    x0,x1,y=196,336,58;o+=B(x0,y,x1-x0,104,AZ,2,.22)+L(x0,y,x1,y,AZ,1.8)
    def mo(x,y,A):
        q=''
        for a in A:
            a=math.radians(a);q+=F(x+9*math.cos(a),y+9*math.sin(a),x+29*math.cos(a),y+29*math.sin(a),RO,1.6,6)
        return q+C(x,y,6,None,1.6,'none')
    o+=mo(232,y+8,(0,45,90,135,180))+mo(298,116,range(0,360,45))
    o+=T(x0,y-9,t('en la superficie','at the surface'),None,12.5,'start')+T(298,157,t('dentro','inside'),None,12.5)
    return svg(344,170,o,t('A la izquierda, un anillo de radio R sale del agua arrastrando una película, que tira de él hacia abajo por dentro y por fuera; el dinamómetro lo sujeta con una fuerza F. A la derecha, las fuerzas sobre una molécula de la superficie, que no tiene vecinas encima, y sobre otra de dentro, que se compensan.','On the left, a ring of radius R comes out of the water dragging a film, which pulls it down on the inside and on the outside; the dynamometer holds it with a force F. On the right, the forces on a molecule at the surface, which has no neighbours above, and on another inside, which cancel out.'))
DIB={'':d}
EXP=[('','',['Las moléculas del agua se atraen entre sí. Las moléculas de la superficie no tienen vecinas por encima, y por eso hace falta energía para aumentar la superficie. El agua se comporta como una membrana tensa, y la fuerza con que tira por unidad de longitud es la tensión superficial, <i>σ</i>.',
  'En la práctica se saca del agua un anillo, de radio <i>R</i>, que arrastra una película de agua. La película tira del anillo hacia abajo, por dentro y por fuera, y un dinamómetro mide la fuerza con la que se rompe, <i>F</i>. Al calentar el agua, las moléculas se agitan más, su atracción se nota menos y <i>σ</i> disminuye.'],
  ['The molecules of water attract each other. The molecules at the surface have no neighbours above, and so energy is needed to increase the surface. The water behaves like a stretched membrane, and the force with which it pulls per unit length is the surface tension, <i>σ</i>.',
  'In the experiment, a ring, of radius <i>R</i>, is pulled out of the water, and it drags a film of water. The film pulls the ring downwards, on the inside and on the outside, and a dynamometer measures the force at which it breaks, <i>F</i>. When the water is heated, the molecules move more, their attraction is less noticeable and <i>σ</i> decreases.'])]
