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
    o+=T(X-12,86,t('lámpara','lamp'),None,13,'end')+T(Rx+38,Ry+5,t('red','grating'),None,13,'start')
    o+=D('M%s %sq18 -14 36 0q-18 14 -36 0Z'%(Rx-18,Ry+22),None,1.6)+Bc(Rx,Ry+22,4,'currentColor')
    # l y α
    o+=K(X,19,X+q,19,'_l_',NA,0,-5)
    a=math.atan2(q,Ry-64);o+=D('M%s %sA34 34 0 0 1 %s %s'%(f(Rx),f(Ry-34),f(Rx+34*math.sin(a)),f(Ry-34*math.cos(a))),NA,1.5)+T(Rx+18,Ry-42,'_α_',NA,14)
    # d
    o+=K(70,64,70,150,'_d_',NA,-10,5)+L(76,150,138,150,NA,1,'2 3')
    return svg(344,186,o,t('Visto desde arriba: un tubo que brilla, con una regla detrás. A través de una red de difracción se ven rayas de color a los dos lados del tubo, a una distancia l de él.','Seen from above: a glowing tube with a ruler behind it. Through a diffraction grating, coloured lines are seen on both sides of the tube, at a distance l from it.'))
DIB={'p1':lambda en:dib(en,[(66,'#4a63d8'),(84,'#2f9e62'),(91,'#d99a00')],'#7fa6c9'),'p2':lambda en:dib(en,[(65,'#7a4fd0'),(74,'#2a93b8'),(102,'#d9363e')],'#d8639a')}
EXP=[('pp pp1','p1',['Una alta tensión excita los átomos del gas de una lámpara. Cuando un átomo vuelve a un nivel más bajo, emite un fotón con una energía igual a la diferencia entre los dos niveles. Por eso la luz de la lámpara solo contiene unas pocas longitudes de onda, las rayas del espectro del gas.',
  'La luz se observa a través de una red de difracción, que desvía cada longitud de onda un ángulo distinto. Ese ángulo, <i>α</i>, se obtiene midiendo sobre una regla la posición de la raya. En esta parte la lámpara es de mercurio. Sus longitudes de onda se conocen con precisión, y con sus ángulos se obtiene la separación entre las líneas de la red, <i>δ</i>.'],
  ['A high voltage excites the atoms of the gas in a lamp. When an atom returns to a lower level, it emits a photon with an energy equal to the difference between the two levels. That is why the light of the lamp only contains a few wavelengths, the lines of the spectrum of the gas.',
  'The light is observed through a diffraction grating, which deviates each wavelength by a different angle. That angle, <i>α</i>, is obtained by measuring the position of the line on a ruler. In this part the lamp is a mercury one. Its wavelengths are known precisely, and their angles give the separation between the lines of the grating, <i>δ</i>.']),
 ('pp pp2','p2',['Una alta tensión excita los átomos del gas de una lámpara. Cuando un átomo vuelve a un nivel más bajo, emite un fotón con una energía igual a la diferencia entre los dos niveles. Por eso la luz de la lámpara solo contiene unas pocas longitudes de onda, las rayas del espectro del gas.',
  'La luz se observa a través de una red de difracción, que desvía cada longitud de onda un ángulo distinto. Ese ángulo, <i>α</i>, se obtiene midiendo sobre una regla la posición de la raya. En esta parte la lámpara es de hidrógeno. Sus rayas visibles forman la serie de Balmer, las transiciones que terminan en el nivel <i>n</i>&nbsp;=&nbsp;2, y con sus longitudes de onda se obtiene la constante de Rydberg.'],
  ['A high voltage excites the atoms of the gas in a lamp. When an atom returns to a lower level, it emits a photon with an energy equal to the difference between the two levels. That is why the light of the lamp only contains a few wavelengths, the lines of the spectrum of the gas.',
  'The light is observed through a diffraction grating, which deviates each wavelength by a different angle. That angle, <i>α</i>, is obtained by measuring the position of the line on a ruler. In this part the lamp is a hydrogen one. Its visible lines form the Balmer series, the transitions that end at the level <i>n</i>&nbsp;=&nbsp;2, and their wavelengths give the Rydberg constant.'])]
