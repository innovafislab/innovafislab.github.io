# Series del hidrógeno: un tubo que brilla, visto a través de una red, con una regla detrás. Vista desde arriba
from esq import *
CAR='cua-hid'
def dib(en,L_,gas):
    t=lambda a,b:b if en else a;o=''
    # la regla, detrás del tubo
    o+=R(22,38,300,13,GR,1.4,'none',2)+''.join(L(28+12*i,38,28+12*i,43 if i%5 else 46,GR,1) for i in range(25))+T(22,68,t('regla','ruler'),None,13,'start')
    X,Y=172,60;Rx,Ry=172,150
    # las rayas de color que se ven a los dos lados
    for q,c in L_:
        for s in (-1,1):o+=L(X+s*q,33,X+s*q,56,c,3.2)
    q,c=L_[-1];o+=L(Rx,Ry-4,X+q,60,c,1.5,'5 4')
    # el tubo, la red y el ojo
    o+=Bc(X,Y+4,6.5,gas)+F(X,Y+14,X,Ry-8,gas,2.2,8)+L(Rx-30,Ry,Rx+30,Ry,None,3.2)+''.join(L(Rx-26+4*i,Ry-4,Rx-26+4*i,Ry+4,None,1) for i in range(14))
    o+=T(X-12,86,t('tubo','tube'),None,13,'end')+T(Rx+38,Ry+5,t('red','grating'),None,13,'start')
    o+=D('M%s %sq18 -14 36 0q-18 14 -36 0Z'%(Rx-18,Ry+22),None,1.6)+Bc(Rx,Ry+22,4,'currentColor')
    # l y α
    o+=K(X,19,X+q,19,'_l_',NA,0,-5)
    a=math.atan2(q,Ry-64);o+=D('M%s %sA34 34 0 0 1 %s %s'%(f(Rx),f(Ry-34),f(Rx+34*math.sin(a)),f(Ry-34*math.cos(a))),NA,1.5)+T(Rx+18,Ry-42,'_α_',NA,14)
    # d
    o+=K(70,64,70,150,'_d_',NA,-10,5)+L(76,150,138,150,NA,1,'2 3')
    return svg(344,186,o,t('Visto desde arriba: un tubo que brilla, con una regla detrás. A través de una red de difracción se ven rayas de color a los dos lados del tubo, a una distancia l de él.','Seen from above: a glowing tube with a ruler behind it. Through a diffraction grating, coloured lines are seen on both sides of the tube, at a distance l from it.'))
DIB={'p1':lambda en:dib(en,[(66,'#4a63d8'),(84,'#2f9e62'),(91,'#d99a00')],'#7fa6c9'),'p2':lambda en:dib(en,[(65,'#7a4fd0'),(74,'#2a93b8'),(102,'#d9363e')],'#d8639a')}
A1='El tubo tiene un gas conectado a alta tensión, y brilla. Cada gas emite solo unos pocos colores, siempre los mismos: son las rayas de su espectro.'
A2='Para separarlos se mira el tubo a través de una red de difracción, una lámina con muchísimas líneas finas y juntas, que desvía cada color un ángulo distinto. Por eso, a los dos lados del tubo, se ven sus rayas de color, como si estuvieran sobre la regla que hay detrás.'
B1='The tube holds a gas connected to a high voltage, and it glows. Each gas gives out only a few colours, always the same ones: they are the lines of its spectrum.'
B2='To separate them, the tube is seen through a diffraction grating, a thin sheet with a great many fine lines close together, which deflects each colour by a different angle. That is why its coloured lines are seen on both sides of the tube, as if they were on the ruler behind it.'
EXP=[('pp pp1','p1',[A1,A2,'En esta parte el gas es mercurio, cuyas rayas se conocen bien: sirven para medir la red.'],[B1,B2,'In this part the gas is mercury, whose lines are well known: they are used to measure the grating.']),
 ('pp pp2','p2',[A1,A2,'En esta parte el gas es hidrógeno. Sus rayas salen cuando el electrón del átomo pasa de un nivel de energía a otro más bajo.'],[B1,B2,'In this part the gas is hydrogen. Its lines appear when the electron of the atom goes from one energy level to a lower one.'])]
