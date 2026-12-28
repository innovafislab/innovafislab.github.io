# Péndulo simple (Física Aplicada): el peso de la esfera y su componente tangencial, con un ángulo pequeño y con uno grande
from esq import *
CAR='fai-pen'
def d(en):
    t=lambda a,b:b if en else a;o='';Y,LG,G_=16,108,54
    for X,q,A_ in ((74,11,1),(256,38,0)):
        a=math.radians(q);sx,sy=X-LG*math.sin(a),Y+LG*math.cos(a);xs=X+LG*math.sin(a)
        o+=TE(X-34,X+34,Y)+L(X,Y,X,Y+LG,GR,1.2,'4 3')+D('M%s %sA%s %s 0 0 0 %s %s'%(f(sx),f(sy),LG,LG,f(xs),f(sy)),GR,1.2,'none','3 3')+L(X,Y,xs,sy,GR,1.2,'4 3')
        o+=R(X-16,Y+LG-13,32,26,None,1.6,'none',3)+Bc(X,Y+LG,2.4,RO)+C(xs,sy,8,GR,1.3) if not A_ else R(X+4,Y+LG-13,1,1,'none',0)
        o+=L(X,Y,sx,sy,None,1.5)+Bc(sx,sy,8.5,NA,.95)
        # el peso y su componente tangencial, que devuelve la esfera al equilibrio
        px,py=sx,sy+G_;c=G_*math.sin(a);qx,qy=sx+c*math.cos(a),sy+c*math.sin(a)
        o+=L(px,py,qx,qy,GR,1,'3 3')+F(sx,sy,px,py,RO,2,8)+F(sx,sy,qx,qy,VE,2.4,8)
        if not A_:
            o+=T(sx-6,py-4,t('peso','weight'),RO,13,'end')+T(X-LG*.5*math.sin(a)-9,Y+LG*.5*math.cos(a)-2,'_L_',NA,14,'end')+AR(X,Y,42,90,90+q,NA,1.7,6)+T(X-13,Y+59,'_θ_~{0}',NA,14)+T(150,54,t('componente','tangential'),VE,13)+T(150,70,t('tangencial','component'),VE,13)+T(X+22,Y+LG+22,t('puerta','gate'),None,13,'start')
            o+=K(sx,Y+LG+50,X,Y+LG+50,'_x_',NA,4,-5)+L(X,Y+LG+15,X,Y+LG+46,NA,1,'2 3')+T(X+20,Y+LG+66,t('ángulo grande','large angle'),None,13)
        else:o+=T(X,Y+LG+66,t('ángulo pequeño','small angle'),None,13)
    return svg(344,196,o,t('Una esfera cuelga de un hilo, separada de la vertical un ángulo pequeño y uno grande. La componente tangencial de su peso la devuelve hacia el equilibrio, y es mayor con el ángulo grande.','A sphere hangs from a thread, moved away from the vertical by a small angle and by a large one. The tangential component of its weight brings it back towards equilibrium, and it is greater with the large angle.'))
DIB={'':d}
EXP=[('','',['Una esfera cuelga de un hilo y forma un péndulo de longitud <i>L</i>. La esfera se separa de la vertical una distancia horizontal <i>x</i>, que corresponde a un ángulo <i>θ</i><sub>0</sub>, y se suelta. La componente tangencial de su peso la devuelve hacia el equilibrio, y la esfera oscila. Una puerta fotoeléctrica, situada en el punto más bajo, mide el periodo, <i>T</i>.',
  'Si el ángulo es pequeño, esa fuerza es proporcional a la separación, y el periodo solo depende de <i>L</i> y de la gravedad. Es el periodo <i>T</i><sub>0</sub>, con el que se obtiene <i>g</i> en la parte A. Si el ángulo es grande, la fuerza aumenta menos que la separación, la esfera tarda más en volver y el periodo es mayor. Ese aumento se mide en la parte B.'],
  ['A sphere hangs from a thread and forms a pendulum of length <i>L</i>. The sphere is moved away from the vertical by a horizontal distance <i>x</i>, which corresponds to an angle <i>θ</i><sub>0</sub>, and released. The tangential component of its weight brings it back towards equilibrium, and the sphere oscillates. A light gate, placed at the lowest point, measures the period, <i>T</i>.',
  'If the angle is small, that force is proportional to the displacement, and the period only depends on <i>L</i> and on gravity. This is the period <i>T</i><sub>0</sub>, which gives <i>g</i> in part A. If the angle is large, the force increases less than the displacement, the sphere takes longer to come back and the period is longer. That increase is measured in part B.'])]
