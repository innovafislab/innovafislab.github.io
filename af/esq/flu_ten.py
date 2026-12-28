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
EXP=[('','',['Las moléculas del agua se atraen entre sí. A las de la superficie les faltan vecinas por encima, y por eso aumentar la superficie cuesta energía. El agua se resiste, como una membrana tensa, con una fuerza por unidad de longitud, la tensión superficial, <i>σ</i>.',
 'Al sacar del agua un anillo, este arrastra una película que tira de él por dentro y por fuera. Un dinamómetro mide la fuerza, <i>F</i>, con la que se rompe. Al calentar el agua, la agitación de las moléculas compensa parte de su atracción, y <i>σ</i> disminuye.'],
 ['The molecules of water attract each other. Those at the surface lack neighbours above, and so increasing the surface takes energy. The water resists, like a stretched membrane, with a force per unit length, the surface tension, <i>σ</i>.',
 'When a ring is pulled out of the water, it drags a film that pulls on it on the inside and on the outside. A dynamometer measures the force, <i>F</i>, at which it breaks. When the water is heated, the agitation of the molecules offsets part of their attraction, and <i>σ</i> decreases.'])]
