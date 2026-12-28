# Giróscopo. Parte 1: una pesa que cae hace girar el disco. Parte 2: precesión, de lado, y el momento angular visto desde arriba
from esq import *
CAR='mec-gir'
def cae(en):
    t=lambda a,b:b if en else a;o='';X,Y,Rd,r=92,68,52,15;xh=X+r;yp=96;ys=176
    # disco con su tambor, y el hilo que sale del borde del tambor
    o+=C(X,Y,Rd,None,2.2,'rgba(63,134,201,.13)')+C(X,Y,r,None,1.7,'rgba(139,152,166,.35)')+L(X,Y,X+r*.72,Y-r*.69,None,1.3)+Bc(X,Y,2,'currentColor')+T(X+20,Y-9,'_r_',None,13)
    o+=L(xh,Y,xh,yp,None,1.4)+B(xh-11,yp,22,18,NA,2,.95)+T(xh,yp+13,'_m_','#fff',13)+T(X-1,Y-25,t('tambor','drum'),None,12.5)+T(xh+5,yp-5,t('hilo','thread'),None,12.5,'start')
    o+=AR(X,Y,Rd+8,-150,-95,AZ,2.2,8)+T(152,38,t('disco','disc'),None,13,'start')
    # la altura que cae, hasta el suelo
    o+=F(xh,yp+22,xh,yp+40,NA,2,7)+ME(40,206,ys)+L(xh+13,yp+18,184,yp+18,NA,1,'2 3')+K(178,yp+18,178,ys,'_h_',NA,11,5)
    # la energía: lo que pierde la pesa, repartido
    x=236;o+=R(x,22,34,126,NA,1.8,'rgba(232,89,12,.20)',2)+T(x+17,90,'_mgh_',NA,13)+F(x+39,86,x+61,86,None,1.6,7)
    o+=R(x+66,22,34,92,AZ,1.8,'rgba(63,134,201,.20)',2)+T(x+83,72,t('giro','spin'),AZ,13)+R(x+66,117,34,31,GR,1.8,'rgba(139,152,166,.30)',2)+T(x+83,137,t('caída','fall'),None,12)
    o+=T(x+17,166,t('potencial','potential'),NA,12.5)+T(x+83,166,t('cinética','kinetic'),None,12.5)
    return svg(344,184,o,t('Una pesa de masa m cuelga de un hilo enrollado en el tambor de un disco, de radio r. Al caer una altura h, hasta el suelo, hace girar el disco. A la derecha, la energía potencial que pierde la pesa, mgh, se reparte entre la cinética del giro del disco y la de la propia pesa.','A weight of mass m hangs from a thread wound around the drum of a disc, of radius r. As it falls a height h, to the floor, it makes the disc turn. On the right, the potential energy lost by the weight, mgh, is shared between the kinetic energy of the spin of the disc and that of the weight itself.'))
def pre(en):
    t=lambda a,b:b if en else a;o='';Xp,Y=142,72
    # pie y pivote
    o+=D('M%s %sL%s %sL%s %sZ'%(f(Xp),f(Y+3),f(Xp-9),f(Y+20),f(Xp+9),f(Y+20)),None,1.6)+L(Xp,Y+20,Xp,Y+86,None,2.4)+ME(Xp-34,Xp+34,Y+86)+T(Xp-14,Y+22,t('pivote','pivot'),None,13,'end')
    # eje, disco de canto, contrapeso y pesa
    o+=L(20,Y,244,Y,None,2.6)+E(56,Y,11,46,None,2,'rgba(63,134,201,.18)')+Bc(56,Y,2.4,'currentColor')+B(182,Y-11,18,22,GR,2,.75)+T(190,Y+26,t('contrapeso','counterweight'),None,12)
    o+=T(56,Y+64,t('disco','disc'),None,13)
    o+=L(236,Y,236,Y+30,None,1.4)+B(225,Y+30,22,20,NA,2,.95)+T(236,Y+66,'_m_',NA,14)
    o+=L(Xp,Y-8,Xp,Y-30,NA,1,'2 3')+L(236,Y-5,236,Y-30,NA,1,'2 3')+K(Xp,Y-26,236,Y-26,'_r_*',NA,0,-6)
    # giro del disco y momento angular, a lo largo del eje
    o+=D('M%s %sA7 17 0 1 1 %s %s'%(f(27),f(Y+13),f(38.5),f(Y+9)),AZ,2)+V(37.6,Y+13,math.radians(108),AZ,8)+T(22,Y-23,'_ω_~{R}',AZ,14)
    o+=F(74,Y-9,112,Y-9,VE,2.6,9)+T(96,Y-16,'_L_',VE,14)
    # precesión: el eje gira en horizontal alrededor del pie
    o+=D('M%s %sA34 10 0 1 0 %s %s'%(f(Xp-31),f(Y+50),f(Xp+31),f(Y+50)),NA,2)+V(Xp+31.8,Y+49,math.radians(-52),NA,8)+T(Xp+52,Y+74,'_ω_~{P}',NA,14)
    # desde arriba: el momento del peso apunta hacia el fondo y cambia la dirección de L, que gira en el sentido contrario al de las agujas del reloj
    x,y=264,104;l=72;b=math.radians(-36);p=(x+l,y);q=(x+l*math.cos(b),y+l*math.sin(b))
    o+=Bc(x,y,2.6,'currentColor')+F(x,y,p[0],p[1],VE,2.6,9)+F(x,y,q[0],q[1],VE,2.6,9)+F(p[0]-.5,p[1]-2,q[0]+.8,q[1]+2,RO,2,7)+AR(x,y,31,0,-36,NA,1.8,6)
    o+=T(x+42,y+17,'_L_',VE,14)+T(x+30,y-32,'_L_′',VE,14)+T(p[0]-3,y-26,'Δ_L_',RO,13,'start')+T(x+36,y+42,t('desde arriba','from above'),None,13)
    return svg(356,172,G(o,0,4),t('Un disco gira en un extremo de un eje horizontal, que se apoya en un pivote. Del otro extremo, a una distancia r* del pivote, cuelga una pesa de masa m, y el eje da vueltas despacio en horizontal. A la derecha, desde arriba, el momento angular L cambia de dirección pero no de tamaño.','A disc spins at one end of a horizontal axle, which rests on a pivot. From the other end, at a distance r* from the pivot, hangs a weight of mass m, and the axle turns slowly in the horizontal plane. On the right, from above, the angular momentum L changes direction but not size.'))
DIB={'p1':cae,'p2':pre}
EXP=[('pp pp1','p1',['Una pesa, de masa <i>m</i>, cuelga de un hilo enrollado en un tambor de radio <i>r</i>, que gira junto con el disco del giróscopo. Al soltar la pesa, el hilo tira del tambor y hace girar el disco. El cronómetro mide el tiempo que tarda la pesa en caer una altura <i>h</i>, hasta el suelo.',
  'La energía potencial que pierde la pesa se reparte entre la energía cinética del giro del disco y la de la propia pesa. Cuanto mayor es el momento de inercia del disco, <i>I<sub>p</sub></i>, más energía se lleva el giro y más despacio cae la pesa. Por eso, midiendo el tiempo de caída con distintas alturas se obtiene <i>I<sub>p</sub></i>.'],
  ['A weight, of mass <i>m</i>, hangs from a thread wound around a drum of radius <i>r</i>, which turns together with the disc of the gyroscope. When the weight is released, the thread pulls the drum and makes the disc turn. The stopwatch measures the time the weight takes to fall a height <i>h</i>, to the floor.',
  'The potential energy lost by the weight is shared between the kinetic energy of the spin of the disc and that of the weight itself. The greater the moment of inertia of the disc, <i>I<sub>p</sub></i>, the more energy goes into the spin and the more slowly the weight falls. That is why measuring the time of fall with different heights gives <i>I<sub>p</sub></i>.']),
 ('pp pp2','p2',['Un disco gira deprisa, con velocidad angular <i>ω</i><sub>R</sub>, en un extremo de un eje horizontal que se apoya en un pivote. Un contrapeso equilibra el eje. El momento angular del disco, <i>L</i>, tiene la dirección del eje.',
  'Al colgar una pesa, de masa <i>m</i>, a una distancia <i>r</i>* del pivote, su peso ejerce un momento de fuerza perpendicular a <i>L</i>. Ese momento no cambia el módulo de <i>L</i>, sino su dirección. Por eso el eje no se vuelca y gira despacio en horizontal, con velocidad angular <i>ω</i><sub>P</sub>. Es la precesión, más lenta cuanto mayor es el momento angular del disco. Midiendo el periodo del giro del disco y el de la precesión se obtiene el momento de inercia, <i>I<sub>p</sub></i>.'],
  ['A disc spins fast, with angular velocity <i>ω</i><sub>R</sub>, at one end of a horizontal axle that rests on a pivot. A counterweight balances the axle. The angular momentum of the disc, <i>L</i>, has the direction of the axle.',
  'When a weight, of mass <i>m</i>, is hung at a distance <i>r</i>* from the pivot, gravity exerts on it a torque perpendicular to <i>L</i>. That torque does not change the magnitude of <i>L</i>, but its direction. That is why the axle does not tip over and turns slowly in the horizontal plane, with angular velocity <i>ω</i><sub>P</sub>. This is precession, slower the greater the angular momentum of the disc. Measuring the period of the spin of the disc and that of the precession gives the moment of inertia, <i>I<sub>p</sub></i>.'])]
