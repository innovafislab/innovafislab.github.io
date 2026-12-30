# Giróscopo. Parte 1: una pesa que cae hace girar el disco, y la energía que se reparte. Parte 2: la precesión, en perspectiva, y el momento angular desde arriba. Lo mueve af/mec-gir/dib.js
from mov import *
CAR='mec-gir'
def cae(en):
    t=lambda a,b:b if en else a;o='';X,Y,Rd,r=88,66,50,15;xh=X+r;yp=88;ys=176
    # disco con su tambor, y el hilo que sale del borde del tambor
    o+=GC('di',C(0,0,Rd,None,2.4,'rgba(85,131,196,.13)').replace('<circle','<circle class="bo"')+''.join(C(37*math.cos(math.radians(g)),37*math.sin(math.radians(g)),5,None,1.4) for g in (0,120,240)),TR(X,Y))+C(X,Y,r,None,1.7,'rgba(139,152,166,.35)')+GC('dm',L(0,0,r*.72,-r*.69,None,1.3),TR(X,Y))+Bc(X,Y,2,'currentColor')+L(X-13,Y+8,X-42,Y+46,GR,1)+T(X-46,Y+58,t('tambor, _r_','drum, _r_'),None,12.5)
    o+=PA('hi','M%s %sV%s'%(xh,Y,yp),None,1.4)+GC('pe',B(-11,0,22,18,PZ,2)+T(0,13,'_m_','#fff',13),TR(xh,yp))+T(X-60,Y-36,t('disco','disc'),None,12.5)
    # la altura que cae, hasta el suelo
    o+=ME(40,196,ys)+L(xh+13,yp+18,176,yp+18,GR,1,'2 3')+K(170,yp+18,170,ys,'_h_',None,11,5)
    # la energía: lo que pierde la pesa, repartido
    x=222;o+=R(x,22,36,126,NA,1.6,'none',2)+'<rect class="ep" x="%s" y="22" width="36" height="126" rx="2" fill="%s" opacity=".85"/>'%(x,NA)+F(x+43,86,x+63,86,None,1.6,7)
    o+=R(x+70,22,36,126,None,1.6,'none',2)+'<rect class="eg" x="%s" y="54" width="36" height="94" rx="2" fill="%s" opacity=".85"/>'%(x+70,VI)+'<rect class="ec" x="%s" y="22" width="36" height="32" rx="2" fill="%s" opacity=".85"/>'%(x+70,GR)
    o+=GC('tg',T(0,4,t('giro','spin'),'#fff',12.5),TR(x+88,100))+GC('tc',T(0,4,t('caída','fall'),'#fff',12),TR(x+88,38))
    o+=T(x+18,165,t('potencial','potential'),NA,12.5)+T(x+88,165,t('cinética','kinetic'),None,12.5)+T(x+18,14,'_mgh_',NA,13)
    s=svg(344,184,o,t('Una pesa de masa m cuelga de un hilo enrollado en el tambor de un disco, de radio r. Al caer una altura h, hasta el suelo, hace girar el disco. A la derecha, la energía potencial que pierde la pesa, mgh, se reparte entre la cinética del giro del disco y la de la propia pesa.','A weight of mass m hangs from a thread wound around the drum of a disc, of radius r. As it falls a height h, to the floor, it makes the disc turn. On the right, the potential energy lost by the weight, mgh, is shared between the kinetic energy of the spin of the disc and that of the weight itself.'))
    return FIG(s,'gi1',[t('Al caer, la pesa tira del hilo enrollado en el tambor y hace girar el disco cada vez más deprisa.','As it falls, the weight pulls the thread wound on the drum and makes the disc turn faster and faster.'),
      t('La energía potencial que pierde la pesa, %s, pasa al giro del disco y a la caída de la propia pesa.','The potential energy lost by the weight, %s, goes into the spin of the disc and the fall of the weight.')%it('mgh'),
      t('Con un disco de más momento de inercia, el giro se lleva más energía, y la pesa cae más despacio.','With a disc of greater moment of inertia, the spin takes more energy, and the weight falls more slowly.')],1)
def pre(en):
    t=lambda a,b:b if en else a;o='';Xp,Y=112,74
    # pie y pivote; el eje, el disco, el contrapeso y la pesa los dibuja dib.js, en perspectiva
    o+=ME(Xp-34,Xp+34,160)+L(Xp,Y+17,Xp,160,None,2.6)+D('M%s %sL%s %sL%s %sZ'%(f(Xp),f(Y+2),f(Xp-8),f(Y+18),f(Xp+8),f(Y+18)),None,1.6)
    o+=PA('ej','M26 88L206 58',None,2.6)+PA('ds','M37 86m-9 -34a9 34 0 1 0 .1 0Z',None,2,None,'','rgba(85,131,196,.18)')+Bc(0,0,3.4,AZ).replace('<circle','<circle class="mk"')+PA('co','',GR,1,None,'opacity=".9"',GR)
    o+=FL('ml',60,84,100,76,VE,2.8,10)+GC('tl',T(0,0,'_L_',VE,15),TR(74,72))+GC('mp',L(0,0,0,24,None,1.4)+B(-10,24,20,18,PZ,2)+T(0,37,'_m_','#fff',13),TR(200,60))
    o+=CO('cr',112,56,200,42,'currentColor')+GC('tr',T(0,0,'_r_*',None,14),TR(156,42))+GC('td',T(0,0,t('disco','disc'),None,12.5),TR(34,136))+GC('tv',T(Xp+7,Y+36,t('pivote','pivot'),None,12.5,'start'))+GC('tk',T(0,0,t('contrapeso','counterweight'),None,12.5),TR(166,62))
    o+=GC('pc',PA('ap','',VI,2)+T(Xp+44,Y+62,'_ω_~{P}',VI,14,'start'))
    # desde arriba: el momento del peso, perpendicular a L, lo hace girar
    x,y=284,84;o+=C(x,y,46,GR,1,'none','3 4')+Bc(x,y,2.8,'currentColor')+FL('l0',x,y,x+46,y,VE,1.6,8,'opacity=".4"')+FL('l1',x,y,x+44,y-13,VE,2.8,10)+GC('t1',T(0,5,'_L_',VE,15),TR(x+16,y+14))+FL('mo',x+44,y-13,x+36,y-40,AZ,2.6,8)+GC('tm',T(0,0,t('momento','torque'),AZ,12.5,'end').replace('<text ','<text style="paint-order:stroke;stroke:var(--bg,#fff);stroke-width:4px" '),TR(x+46,y-52))
    o+=T(x,y+66,t('visto desde arriba','seen from above'),None,12.5)
    s=svg(344,170,o,t('Un disco gira en un extremo de un eje horizontal, que se apoya en un pivote. Del otro extremo, a una distancia r* del pivote, cuelga una pesa de masa m, y el eje da vueltas despacio en horizontal. A la derecha, desde arriba, el momento angular L cambia de dirección pero no de tamaño.','A disc spins at one end of a horizontal axle, which rests on a pivot. From the other end, at a distance r* from the pivot, hangs a weight of mass m, and the axle turns slowly in the horizontal plane. On the right, from above, the angular momentum L changes direction but not size.'))
    l=it('L');return FIG(s,'gi2',[t('El disco gira deprisa. Su momento angular, %s, tiene la dirección del eje.','The disc spins fast. Its angular momentum, %s, has the direction of the axle.')%l,
      t('El peso de la pesa ejerce un momento de fuerza perpendicular a %s, que cambia la dirección de %s.','The weight exerts a torque perpendicular to %s, which changes the direction of %s.')%(l,l),
      t('Por eso el eje no se vuelca y da vueltas despacio en horizontal, a una velocidad %s. Es la precesión.','That is why the axle does not tip over and turns slowly in the horizontal plane, at a speed %s. This is precession.')%it('ω','P'),
      t('Si el disco gira más deprisa, %s es mayor, y la precesión, más lenta.','If the disc spins faster, %s is greater, and the precession, slower.')%l],1)
DIB={'p1':cae,'p2':pre}
EXP=[('pp pp1','p1',['Una pesa, de masa <i>m</i>, cuelga de un hilo enrollado en un tambor de radio <i>r</i>, que gira junto con el disco del giróscopo. El cronómetro mide el tiempo que tarda la pesa en caer una altura <i>h</i>, hasta el suelo.',
  'Al caer, la pesa pierde energía potencial, que se convierte en energía cinética del giro del disco y de la propia pesa. Cuanto mayor es el momento de inercia del disco, <i>I<sub>p</sub></i>, más energía se lleva el giro y más despacio cae la pesa. Por eso, midiendo el tiempo de caída con distintas alturas se obtiene <i>I<sub>p</sub></i>.'],
  ['A weight, of mass <i>m</i>, hangs from a thread wound around a drum of radius <i>r</i>, which turns together with the disc of the gyroscope. The stopwatch measures the time the weight takes to fall a height <i>h</i>, to the floor.',
  'As it falls, the weight loses potential energy, which becomes kinetic energy of the spin of the disc and of the weight itself. The greater the moment of inertia of the disc, <i>I<sub>p</sub></i>, the more energy goes into the spin and the more slowly the weight falls. That is why measuring the time of fall with different heights gives <i>I<sub>p</sub></i>.']),
 ('pp pp2','p2',['Un disco gira deprisa, con velocidad angular <i>ω</i><sub>R</sub>, en un extremo de un eje horizontal que se apoya en un pivote. Un contrapeso equilibra el eje. El momento angular del disco, <i>L</i>, tiene la dirección del eje.',
  'Al colgar una pesa, de masa <i>m</i>, a una distancia <i>r</i>* del pivote, su peso ejerce un momento de fuerza que cambia la dirección de <i>L</i>, pero no su módulo. El eje no se vuelca, sino que gira despacio en horizontal, con velocidad angular <i>ω</i><sub>P</sub>. Es la precesión, más lenta cuanto mayor es <i>L</i>. Midiendo el periodo del giro del disco y el de la precesión se obtiene el momento de inercia, <i>I<sub>p</sub></i>.'],
  ['A disc spins fast, with angular velocity <i>ω</i><sub>R</sub>, at one end of a horizontal axle that rests on a pivot. A counterweight balances the axle. The angular momentum of the disc, <i>L</i>, has the direction of the axle.',
  'When a weight, of mass <i>m</i>, is hung at a distance <i>r</i>* from the pivot, gravity exerts on it a torque that changes the direction of <i>L</i>, but not its magnitude. The axle does not tip over, but turns slowly in the horizontal plane, with angular velocity <i>ω</i><sub>P</sub>. This is precession, slower the greater <i>L</i> is. Measuring the period of the spin of the disc and that of the precession gives the moment of inertia, <i>I<sub>p</sub></i>.'])]
