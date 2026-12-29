# Interferencias y difracción: las ondas que salen de las rendijas, de la abertura o de la red, y lo que se ve en la pantalla
# El profesor, 28 dic 2026, 22:55, de las guías de Cuántica: «repasa todas, sobre todo la intro después de objetivo, que suele ser lo más flojo». Los dibujos de antes solo tenían el montaje: no se veía por qué hay máximos.
# Los mueve af/cua-int/idb.js. p1: .on1 y .on2, las dos ondas; .mas, lo que un camino tiene de más, y .mar, su rótulo; .per, la raya que lo marca; .pun, el punto al que llegan; .cd, la cota de d. p2: lo mismo, y .hue, los dos trozos de la placa; .ray, lo que llega de los demás puntos de la abertura; .pu y .pf, el punto, de lado y de frente; .vu, la vuelta que da; .air, la figura; .cr, .c2 y .c3, las cotas. p3: .ray, las ondas; .mas, lo que cada una tiene de más; .per; .dir, la dirección; .ang, el ángulo; .cr, la cota. .fre, los frentes del láser; .fra, las frases
from mov import *
CAR='cua-int'
RJ='#ff6a5e';LU='#cf554d'
g=lambda k,q,ex='':GC(k,q,ex.strip())
pa=lambda k,d,c,w,ex='',ds=None:PA(k,d,c,w,ds,ex.strip())
onda=ON
cierra=lambda s,k,fr,ini:FIG(s,'idb '+k,fr,ini)
# ---------- doble rendija. Los mismos números, en IDA (idb.js): centro, placa, pantalla, media separación de las rendijas, separación de los máximos y longitud de onda
Y,XB,XS,G2,DM,LO=90,88,264,40,30,12.7
def p1(en):
    t=lambda a,b:b if en else a;o=''
    # el láser, con sus frentes de onda, que llegan a la vez a las dos rendijas
    o+=T(3,Y-12,t('láser','laser'),None,12.5,'start')+F(3,Y,27,Y,LU,2.4,8)+g('fre',''.join(L(38+LO*i,Y-54,38+LO*i,Y+54,LU,1.5,None,.6) for i in range(2)))
    for a,b in ((Y-66,Y-G2-4),(Y-G2+4,Y+G2-4),(Y+G2+4,Y+66)):o+=L(XB,a,XB,b,None,3.8)
    o+=K(XB-13,Y-G2,XB-13,Y+G2,'_g_',NA,-9,5)+T(XB,12,t('doble rendija','double slit'),None,12.5)
    # la pantalla, de frente, con cada máximo a la altura a la que llega
    s='';n=48
    for i in range(n+1):
        y=(i/n-.5)*140/DM;I=math.cos(math.pi*y)**2*(1-.13*abs(y)**1.35);s+='<stop offset="%s" stop-color="%s" stop-opacity="%s"/>'%(f(100*i/n)+'%',RJ,f(round(max(0,I),2)) if I>=.05 else 0)
    o+='<defs><linearGradient id="idg1" x1="0" y1="0" x2="0" y2="1">%s</linearGradient></defs>'%s+B(XS+3,Y-70,34,140,'#1a1213',3)+'<rect x="%s" y="%s" width="26" height="140" rx="3" fill="url(#idg1)"/>'%(XS+7,Y-70)+L(XS,Y-70,XS,Y+70,None,3)+T(XS+18,12,t('pantalla','screen'),None,12.5)
    # el máximo n = 1: un camino tiene una longitud de onda más que el otro
    m=1;yP=Y-DM*m;r1=math.hypot(XS-XB,yP-Y+G2);r2=math.hypot(XS-XB,yP-Y-G2);n1=r1/LO;n2=n1+m;q=m/n2;x=lambda w:XB+(XS-XB)*w;yy=lambda w:Y+G2+(yP-Y-G2)*w
    o+=pa('on1',onda(XB,Y-G2,XS,yP,n1,4),LU,1.8)+pa('on2',onda(XB,Y+G2,XS,yP,n2,4,0,q,1),LU,1.8)+pa('per','M%s %sL%s %s'%(XB,Y-G2,f(x(q)),f(yy(q))),NA,1.2,'','3 3')+pa('mas',onda(XB,Y+G2,XS,yP,n2,4,0,0,q),NA,2.6)
    o+=g('mar',''.join('<g%s>%s</g>'%('' if i==1 else ' style="visibility:hidden"',T(0,0,q_,NA,13,'start')) for i,q_ in enumerate(('_λ_/2','_λ_','2_λ_'))),' transform="translate(%s %s)"'%(f(x(q)+5),f(Y+G2+14)))+g('pu',Bc(0,0,5,'#1a1213')+'<circle class="pun" r="5" fill="%s" stroke="currentColor" stroke-width="1.6"/>'%RJ,' transform="translate(%s %s)"'%(XS,f(yP)))
    o+=g('cd',L(XS+40,Y,XS+54,Y,NA,1,'2 3')+pa('cdl','M%s %sV%s'%(XS+48,Y-5,f(yP+5)),NA,1.5)+V(XS+48,Y,math.pi/2,NA,7)+g('cdp',V(0,0,-math.pi/2,NA,7),' transform="translate(%s %s)"'%(XS+48,f(yP)))+g('cdt',T(0,4,'_d_~{1}',NA,13,'start')+'<g style="visibility:hidden">'+T(0,4,'_d_~{2}',NA,13,'start')+'</g>',' transform="translate(%s %s)"'%(XS+54,f((Y+yP)/2))))
    o+=K(XB,178,XS,178,'_a_',NA,0,-6)
    s=svg(344,184,o,t('Un láser ilumina dos rendijas separadas una distancia g. De cada una sale una onda, y las dos llegan a un punto de la pantalla, a una distancia a. En el primer máximo, a una distancia d1 del central, un camino mide una longitud de onda más que el otro.','A laser lights two slits a distance g apart. A wave comes out of each one, and both reach a point of the screen, at a distance a. At the first maximum, at a distance d1 from the central one, one path is one wavelength longer than the other.'))
    N=lambda k:'<i>n</i>&nbsp;=&nbsp;%d'%k
    return cierra(s,'idp1',[t('Hasta el centro, los dos caminos miden lo mismo. Las ondas llegan en fase y se refuerzan.','To the centre, the two paths are equally long. The waves arrive in phase and reinforce each other.'),
     t('Más arriba, un camino mide media longitud de onda más. Las ondas llegan en oposición y se anulan.','Higher up, one path is half a wavelength longer. The waves arrive in opposition and cancel out.'),
     t(f'Con una longitud de onda de diferencia vuelven a llegar en fase. Es el máximo {N(1)}.',f'With a difference of one wavelength they arrive in phase again. It is the maximum {N(1)}.'),
     t(f'Con dos longitudes de onda más está el máximo {N(2)}. Los máximos están igual de separados.',f'With two wavelengths more there is the maximum {N(2)}. The maxima are equally spaced.')],2)
# ---------- abertura. IDB: centro, placa, pantalla y centro de la figura; radio de la abertura en el dibujo quieto y longitud de onda
# El profesor, 29 dic 2026, 00:59, del dibujo de antes, que solo enseñaba cómo se abre la luz: «yo no entiendo por qué se forman los anillos. No me queda del todo claro». Ahora se siguen las ondas de las dos mitades de la abertura hasta un punto de la pantalla, y ese punto da la vuelta alrededor del centro: lo que pasa a una distancia pasa en todas las direcciones
def airy(u):
    # intensidad de Airy, u = r R/(λ a): (2 J1(x)/x)², con x = 2πu
    x=2*math.pi*u
    if x<1e-6:return 1
    n=400;J=sum(math.cos((i+.5)*math.pi/n-x*math.sin((i+.5)*math.pi/n)) for i in range(n))/n;return (2*J/x)**2
UM=2.15 # hasta dónde llega el degradado, en unidades de λa/R
XB2,XS2,XC2=84,198,284
# a qué distancia del centro queda el punto en el que los dos caminos se diferencian en m longitudes de onda, con las dos ondas separadas R (en el centro de cada mitad)
def alt(m,R):h=m*LO/2;return h*math.sqrt(1+(XS2-XB2)**2/(R*R/4-h*h))
def p2(en):
    t=lambda a,b:b if en else a;o='';XB,XS,XC=XB2,XS2,XC2;R=20;y=alt(.5,R)
    o+=T(3,Y-12,t('láser','laser'),None,12.5,'start')+F(3,Y,27,Y,LU,2.4,8)+g('fre',''.join(L(38+LO*i,Y-44,38+LO*i,Y+44,LU,1.5,None,.6) for i in range(2)))
    o+=g('hue',L(XB,Y-66,XB,Y-R-1.9,None,3.8)+L(XB,Y+R+1.9,XB,Y+66,None,3.8))+T(XB,12,t('abertura','aperture'),None,12.5)+L(XS,Y-66,XS,Y+66,None,3)+T(XS,12,t('pantalla','screen'),None,12.5)
    # las ondas de las dos mitades, hasta un punto de la pantalla; en el otro color, lo que un camino tiene de más
    r2=math.hypot(XS-XB,y+R/2);n1=math.hypot(XS-XB,y-R/2)/LO;n2=n1+.5;q=.5/n2;yP=Y-y;x=lambda w:XB+(XS-XB)*w;yy=lambda w:Y+R/2+(yP-Y-R/2)*w
    o+=g('ray',''.join(L(XB,Y+R*(i-2.5)/3,XS,yP,LU,1,None,.28) for i in range(6)))+pa('on1',onda(XB,Y-R/2,XS,yP,n1,3.4),LU,1.7)+pa('on2',onda(XB,Y+R/2,XS,yP,n2,3.4,0,q,1),LU,1.7)+pa('per','M%s %sL%s %s'%(XB,f(Y-R/2),f(x(q)),f(yy(q))),NA,1.2,'','3 3')+pa('mas',onda(XB,Y+R/2,XS,yP,n2,3.4,0,0,q),NA,2.8)
    o+=g('mar',T(0,0,'_λ_/2',NA,13,'start'),TR(XB+7,Y+R+15))+g('cd',L(XS+4,Y,XC,Y,GR,1,'2 4'))
    o+=T(XB-10,Y+61,'2_R_',NA,12.5,'end')+g('c2',F(XB-10,Y-42,XB-10,Y-30,NA,1.5,7),TR(0,10))+g('c3',F(XB-10,Y+42,XB-10,Y+30,NA,1.5,7),TR(0,-10))+K(XB,172,XS,172,'_a_',NA,0,-6)
    # la pantalla, de frente, a la misma escala; en ella, el mismo punto
    s='';n=80
    for i in range(n+1):
        u=UM*i/n;I=min(1,airy(u)*1.0)**.31;I=I if u<UM*.97 else 0;s+='<stop offset="%s" stop-color="%s" stop-opacity="%s"/>'%(f(100*i/n)+'%',RJ,f(round(I,2)) if I>=.03 else 0)
    o+='<defs><radialGradient id="idg2" class="air" gradientUnits="userSpaceOnUse" cx="%s" cy="%s" r="%s">%s</radialGradient></defs>'%(XC,Y,f(y*UM/.61),s)+B(XC-56,Y-56,112,112,'#1a1213',3)+'<rect x="%s" y="%s" width="112" height="112" rx="3" fill="url(#idg2)"/>'%(XC-56,Y-56)
    o+=PA('vu','M%s %sA%s %s 0 1 1 %s %s'%(XC,f(yP),f(y),f(y),f(XC-.01),f(yP)),'#ffd9c8',1.3,'3 3')+PA('hz','M%s %sH%s'%(XS+6,f(yP),XC-7),GR,1,'2 4')
    o+=g('cr','<path class="crl" d="M%s %sH%s" fill="none" stroke="#ffd9c8" stroke-width="1.5"/>'%(XC,Y,f(XC+y-5))+g('crp',V(0,0,0,'#ffd9c8',7),TR(XC+y,Y))+Bc(XC,Y,1.8,'#ffd9c8')+g('crt',T(0,0,'_r_~{n}','#ffd9c8',12.5),TR(XC+y/2+1,Y-6)))
    pto=lambda k,X,Y_:g(k,Bc(0,0,5,'#1a1213')+'<circle class="pun" r="5" fill="%s" fill-opacity="0" stroke="currentColor" stroke-width="1.6"/>'%RJ,TR(X,Y_))
    o+=pto('pu',XS,yP)+pto('pf',XC,yP).replace('stroke="currentColor"','stroke="#fff"')
    o+=T(XC,Y+72,t('la pantalla, de frente','the screen, from the front'),None,12.5)
    s=svg(344,178,o,t('Un láser atraviesa una abertura circular de radio R. A cada punto de la pantalla, a una distancia a, llegan las ondas de todos los puntos de la abertura. En el centro llegan en fase y hay un disco brillante. A cierta distancia, las de una mitad se anulan con las de la otra, en todas las direcciones, y se ve un anillo oscuro.','A laser goes through a circular aperture of radius R. The waves of all the points of the aperture reach each point of the screen, at a distance a. At the centre they arrive in phase and there is a bright disc. At a certain distance, those of one half cancel out those of the other, in every direction, and a dark ring is seen.'))
    return cierra(s,'idp2',[t('En el centro, las ondas de toda la abertura llegan en fase. Se ve un disco brillante.','At the centre, the waves of the whole aperture arrive in phase. A bright disc is seen.'),
     t('Más lejos, las de una mitad de la abertura llegan en oposición con las de la otra y se anulan.','Farther out, those of one half of the aperture arrive in opposition with those of the other and cancel out.'),
     t('Como la abertura es redonda, pasa lo mismo en todas las direcciones. Es un anillo oscuro.','As the aperture is round, the same happens in every direction. It is a dark ring.'),
     t('Aún más lejos se anulan solo en parte. Es un anillo brillante, más débil que el disco.','Farther still they only cancel out in part. It is a bright ring, fainter than the disc.'),
     t('Con una abertura más pequeña se anulan más lejos del centro, y los anillos son más grandes.','With a smaller aperture they cancel out farther from the centre, and the rings are larger.')],4)
# ---------- red. IDC: centro, placa, separación de las líneas, longitud de onda; y, a la derecha, el montaje: placa, pantalla y separación de los máximos
YR3,XR,DR,LR,LL,XM,XP,DP=100,80,34,11,92,210,294,37
def p3(en):
    t=lambda a,b:b if en else a;o='';Y=YR3
    # de cerca: cinco huecos de la red y la onda que sale de cada uno en una misma dirección
    o+=T(3,Y-12,t('láser','laser'),None,12.5,'start')+F(3,Y,27,Y,LU,2.4,8)+g('fre',''.join(L(37+LR*i,Y-66,37+LR*i,Y+66,LU,1.4,None,.6) for i in range(2)))
    ys=[Y+DR*(k-1.5) for k in range(4)];b=[Y-80]+[y+s*3.6 for y in ys for s in (-1,1)]+[Y+80]
    for i in range(0,len(b),2):o+=L(XR,b[i],XR,b[i+1],None,3.8)
    m=1;th=math.asin(m*LR/DR);c,s_=math.cos(th),math.sin(th)
    for k,y in enumerate(ys):
        l=min(LL,(y-12)/s_) ;x2,y2=XR+l*c,y-l*s_;n=l/LR;q=k*m/n
        o+=pa('ray',onda(XR,y,x2,y2,n,3.2,0,q,1),LU,1.6)+pa('mas',onda(XR,y,x2,y2,n,3.2,0,0,q) if q else '',NA,2.4)
    e=3*m*LR;o+=pa('per','M%s %sL%s %s'%(XR,ys[0],f(XR+e*c),f(ys[3]-e*s_)),NA,1.2,'','3 3')+g('mar',''.join('<g%s>%s</g>'%('' if i==0 else ' style="visibility:hidden"',T(0,0,q_,NA,13,'start')) for i,q_ in enumerate(('_λ_','2_λ_'))),' transform="translate(%s %s)"'%(f(XR+3),f(ys[1]+17)))
    o+=K(XR-11,ys[2],XR-11,ys[3],'',NA)+T(XR-15,(ys[2]+ys[3])/2+5,'_d_',NA,13,'end')+T(XR+26,Y+93,t('la red, de cerca','the grating, close up'),None,12.5)
    # en la pantalla
    o+=L(XM,Y-16,XM,Y+16,None,1.2)+''.join(L(XM-3,Y-14+4*i,XM+3,Y-14+4*i,None,1.4) for i in range(8))+L(XM+5,Y,XP-3,Y,GR,1.2,'2 4')
    o+=B(XP+2,Y-86,22,172,'#1a1213',3)+L(XP,Y-86,XP,Y+86,None,2.6)+''.join('<circle cx="%s" cy="%s" r="4.4" fill="%s" opacity="%s"/>'%(XP+13,Y-DP*n,RJ,1-.2*abs(n)) for n in range(-2,3))+'<circle class="sen" cx="%s" cy="%s" r="7.4" fill="none" stroke="#fff" stroke-width="1.3"/>'%(XP+13,Y-DP)
    a=math.atan2(DP*m,XP-XM);o+=pa('dir','M%s %sL%s %s'%(XM+5,f(Y-5*math.tan(a)),XP-3,f(Y-(XP-XM-3)*math.tan(a))),LU,1.6,'','5 4')+pa('ang','M%s %sA34 34 0 0 0 %s %s'%(XM+34,Y,f(XM+34*math.cos(a)),f(Y-34*math.sin(a))),NA,1.5)+g('anl',T(0,0,'_θ_',NA,13,'start'),' transform="translate(%s %s)"'%(f(XM+39),f(Y-3)))
    o+=g('cr',pa('crl','M%s %sV%s'%(XP+31,Y-5,f(Y-DP+5)),NA,1.5)+V(XP+31,Y,math.pi/2,NA,7)+g('crp',V(0,0,-math.pi/2,NA,7),' transform="translate(%s %s)"'%(XP+31,Y-DP))+g('crt',T(0,4,'_r_~{1}',NA,12.5,'start')+'<g style="visibility:hidden">'+T(0,4,'_r_~{2}',NA,12.5,'start')+'</g>',' transform="translate(%s %s)"'%(XP+35,f(Y-DP/2))))
    o+=K(XM,Y+72,XP,Y+72,'_a_',NA,0,-6)+T((XM+XP)/2-2,Y+93,t('en la pantalla','on the screen'),None,12.5)
    s=svg(344,198,o,t('A la izquierda, de cerca, varios huecos de una red separados una distancia d. En la dirección del primer máximo, la onda de cada hueco recorre una longitud de onda más que la de al lado. A la derecha, los máximos en la pantalla, a una distancia a, y la distancia r1 del primero al central.','On the left, close up, several gaps of a grating a distance d apart. In the direction of the first maximum, the wave of each gap travels one wavelength more than that of its neighbour. On the right, the maxima on the screen, at a distance a, and the distance r1 from the first one to the central one.'))
    N=lambda k:'<i>n</i>&nbsp;=&nbsp;%d'%k
    return cierra(s,'idp3',[t('De frente, las ondas de todos los huecos recorren lo mismo y llegan en fase. Es el máximo central.','Straight ahead, the waves of all the gaps travel the same distance and arrive in phase. It is the central maximum.'),
     t('En una dirección intermedia, la onda de cada hueco se anula con la del hueco de al lado.','In an intermediate direction, the wave of each gap cancels out that of the next gap.'),
     t(f'Cada onda recorre una longitud de onda más que la de al lado y todas llegan en fase. Es el máximo {N(1)}.',f'Each wave travels one wavelength more than its neighbour and all arrive in phase. It is the maximum {N(1)}.'),
     t(f'Con dos longitudes de onda más que la de al lado vuelven a llegar en fase. Es el máximo {N(2)}.',f'With two wavelengths more than its neighbour they arrive in phase again. It is the maximum {N(2)}.')],2)
DIB={'p1':p1,'p2':p2,'p3':p3}
EXP=[('pp pp1','p1',['Un láser ilumina dos rendijas muy próximas, separadas una distancia <i>g</i>. Al pasar por cada rendija la luz se abre, es decir, se difracta, y las ondas que salen de las dos se superponen en la pantalla. Donde llegan en fase se refuerzan y hay un máximo de luz. Donde llegan en oposición se anulan y queda oscuro. Eso es una interferencia.',
  'Las ondas llegan en fase donde los dos caminos se diferencian en un número entero de longitudes de onda. De la distancia de cada máximo al central, <i>d<sub>n</sub></i>, que se mide en la pantalla, se obtiene la longitud de onda del láser, que es menor que una milésima de milímetro.'],
  ['A laser lights two very close slits, a distance <i>g</i> apart. On going through each slit the light spreads, that is, it is diffracted, and the waves that come out of the two overlap on the screen. Where they arrive in phase they reinforce each other and there is a maximum of light. Where they arrive in opposition they cancel out and it stays dark. That is interference.',
  'The waves arrive in phase where the two paths differ by a whole number of wavelengths. The distance from each maximum to the central one, <i>d<sub>n</sub></i>, which is measured on the screen, gives the wavelength of the laser, which is smaller than a thousandth of a millimetre.']),
 ('pp pp2','p2',['Un láser atraviesa una abertura circular de unas décimas de milímetro. La luz se abre al pasar, es decir, se difracta, porque cada punto de la abertura emite una onda (principio de Huygens), y en la pantalla se superponen todas. En el centro llegan en fase y se refuerzan, y se ve un disco muy brillante. A cierta distancia del centro, las ondas de una mitad de la abertura llegan en oposición con las de la otra mitad y se anulan. Como la abertura es redonda, ocurre lo mismo en todas las direcciones, y se ve un anillo oscuro. Más lejos se anulan solo en parte, y se ve un anillo brillante.',
  'Cuanto menor es la abertura, más lejos del centro se anulan las ondas y más grandes son los anillos. Por eso, del radio de un anillo, <i>r<sub>n</sub></i>, y de la distancia a la pantalla, <i>a</i>, se obtiene el radio de la abertura, <i>R</i>.'],
  ['A laser goes through a circular aperture a few tenths of a millimetre wide. The light spreads on going through it, that is, it is diffracted, because each point of the aperture emits a wave (Huygens’ principle), and all of them overlap on the screen. At the centre they arrive in phase and reinforce each other, and a very bright disc is seen. At a certain distance from the centre, the waves of one half of the aperture arrive in opposition with those of the other half and cancel out. As the aperture is round, the same happens in every direction, and a dark ring is seen. Farther out they only cancel out in part, and a bright ring is seen.',
  'The smaller the aperture, the farther from the centre the waves cancel out and the larger the rings are. That is why the radius of a ring, <i>r<sub>n</sub></i>, and the distance to the screen, <i>a</i>, give the radius of the aperture, <i>R</i>.']),
 ('pp pp3','p3',['Una red de difracción es una placa con muchas líneas paralelas, separadas una distancia <i>d</i>. La luz del láser pasa por los huecos que hay entre ellas, y de cada hueco sale una onda. En casi todas las direcciones, las ondas de unos huecos se anulan con las de otros. Solo se refuerzan todas a la vez donde cada onda recorre un número entero de longitudes de onda más que la del hueco de al lado. Por eso se ven unos pocos puntos estrechos y muy separados, los máximos.',
  'Cuanto más juntas están las líneas de la red, más separados están los máximos. De la distancia de cada máximo al central, <i>r<sub>n</sub></i>, se obtiene la separación entre las líneas, <i>d</i>.'],
  ['A diffraction grating is a plate with many parallel lines, a distance <i>d</i> apart. The light of the laser goes through the gaps between them, and a wave comes out of each gap. In almost every direction, the waves of some gaps cancel out those of others. They only all reinforce each other at once where each wave travels a whole number of wavelengths more than that of the next gap. That is why a few narrow and widely separated points are seen, the maxima.',
  'The closer the lines of the grating are, the farther apart the maxima are. The distance from each maximum to the central one, <i>r<sub>n</sub></i>, gives the separation between the lines, <i>d</i>.'])]
