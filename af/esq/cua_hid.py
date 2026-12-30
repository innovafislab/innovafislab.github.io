# Series espectrales: a la izquierda, los niveles de energía y las transiciones; a la derecha, lo que se ve al mirar la lámpara a través de la red, con el mismo color cada transición y su raya
# El profesor, 28 dic 2026, 22:45, de la primera versión, que solo tenía el montaje visto desde arriba: «la explicación de series espectrales del hidrógeno y mercurio, deja bastante que desear […] en la imagen no se ve ni transiciones, ni niveles de energía».
# Las energías están a escala, y por eso la flecha más larga es la del fotón de más energía. Las del hidrógeno no se escriben: calcularlas con la constante de Rydberg es parte de la ficha. Las del mercurio, en eV sobre el nivel fundamental, son las de la base de datos del NIST: 6³P₁, 4,886; 6³P₂, 5,461; 6¹P₁, 6,704; 7³S₁, 7,731; y 6D, 8,85, dos niveles casi iguales que dan las dos amarillas (577,0 y 579,1 nm).
# Lo mueve af/cua-hid/hdb.js, una transición cada vez, con lo que lleva escrito cada pieza:
#   .tr, las transiciones: data-x, dónde está su flecha; data-a y data-b, la altura de los dos niveles; data-q, la distancia de su raya al tubo; data-w, la longitud de onda del dibujo; data-c, su color. .ln, sus dos rayas; .exc y .exp, la subida por un choque; .ele, el electrón; .haz, la luz con el dibujo quieto; .eje, lo que la sustituye en movimiento; .fot, el fotón; .ray, la dirección en la que se ve la raya; .arc y .alf, el ángulo; .cl, la cota de l; .fra, las frases
from esq import *
CAR='cua-hid'
# en los niveles: el eje, el extremo de las rayas, la altura del nivel de llegada más bajo, la del fundamental y la subida; en lo que se ve: el tubo, la tira negra y la red. Los mismos números, en HDD (hdb.js)
XE,X1,Y0,YF,XS=38,142,139,177,47
X,YA,YB,YR=247,28,61,146
DEL=1e6/600 # la separación entre las líneas de la red, en nm
Q0=85 # la distancia de la primera raya al tubo; las demás, en su proporción
tg=lambda l:math.tan(math.asin(l/DEL))
# por gas: escala (puntos por eV), niveles y transiciones: (nivel de salida, nivel de llegada, x, color sobre la página, color sobre la tira, longitud de onda, rótulo)
GAS={'H':dict(S=38.4,N=[('_n_ = 5',2.8558),('_n_ = 4',2.5499),('_n_ = 3',1.8885),('_n_ = 2',0)],F='_n_ = 1',tub='#ffa3cf',
  T=[(2,3,72,'#cf4a43','#ff5148',656.28,'H_~{α}'),(1,3,98,'#1f93b5','#41d3ea',486.13,'H_~{β}'),(0,3,124,'#7a4fd0','#a37bff',434.05,'H_~{γ}')]),
 'Hg':dict(S=28,N=[('8,85',3.965),('7,73',2.844),('6,70',1.817),('5,46',.574),('4,89',0)],F='0',tub='#cfe6ff',
  T=[(0,2,74,'#c99a3c','#ffd23a',578.0,''),(1,3,99,'#4f9160','#4be07f',546.07,''),(1,4,124,'#4a63d8','#6f8dff',435.83,'')])}
def dib(en,gas):
    t=lambda a,b:b if en else a;n=lambda q:q.replace(',','.') if en else q;Z=GAS[gas];H=gas=='H';y=lambda i:Y0-Z['S']*Z['N'][i][1];o=''
    g=lambda k,q,ex='':'<g class="%s"%s>%s</g>'%(k,ex,q)
    # los niveles, con el eje cortado entre el fundamental y los demás
    o+=F(XE,YF+6,XE,19,None,1.4,7)+(T(XE-5,17,'_E_',None,12,'end') if H else T(3,14,'_E_ (eV)',None,12,'start'))
    for i,(q,e) in enumerate(Z['N']):o+=L(XE,y(i),X1,y(i),None,1.9)+T(XE-5,y(i)+4.2,n(q),None,12,'end')
    o+=L(XE,YF,X1,YF,None,1.9)+T(XE-5,YF+4.2,Z['F'],None,12,'end')+'<path d="M%s 162l8 -4M%s 157l8 -4"%s/>'%(XE-4,XE-4,st(GR,1.4))
    if H:o+=T(100,YF-24,t('serie de Balmer','Balmer series'),None,12)
    o+=T(XS+7,YF-7,t('choque','collision'),None,12,'start')
    # un choque sube el átomo, y cada transición de bajada tiene el color de su fotón
    o+='<path class="exc" d="M%s %sV%s"%s/>'%(XS,YF-3,f(y(0)+7),st(GR,1.6,'none','4 4'))+g('exp','<path d="M0 0l-3.6 8h7.2Z" fill="%s"/>'%GR,' transform="translate(%s %s)"'%(XS,f(y(0)+1.5)))
    k0=Q0/tg(Z['T'][0][5]);R_='';Q=[]
    for a,b,x,c,ce,l,h in Z['T']:
        q=k0*tg(l);Q.append(q);o+=g('tr',B(x-9,y(a),22,y(b)-y(a),'transparent',0)+F(x,y(a)+1,x,y(b)-1.2,c,2.6,8)+(T(x+5,112,h,c,12.5,'start',True) if h else ''),' style="cursor:pointer" data-x="%s" data-a="%s" data-b="%s" data-q="%s" data-w="%s" data-c="%s"'%(x,f(y(a)),f(y(b)),f(q),f(l/86),c))
        R_+=g('ln',''.join(L(X+s*q,YA+3,X+s*q,YB-2,ce,2.8) for s in (-1,1)),' style="cursor:pointer"')
    # la tira: la regla, el tubo y las rayas, como se ven en la oscuridad
    o+=B(153,YA,188,YB-YA,'#17110f',4)+R(153,YA,188,YB-YA,GR,1,'none',4)+''.join(L(X+s*i*9.2,YB-1.5,X+s*i*9.2,YB-(9 if i%5==0 else 5),'#c9d2da',.9) for i in range(1,11) for s in (-1,1))+L(X,YA+3,X,YB-2,Z['tub'],4.2)+R_
    # la luz de la lámpara, la red y el ojo
    c=Z['T'][0][3];o+=g('haz',''.join(L(X+3*(i-1),YB+4,X+3*(i-1),YR-9,q[3],1.8) for i,q in enumerate(Z['T'])))+'<path class="eje" d="M%s %sV%s"%s/>'%(X,YB+4,YR-7,st(GR,1.2,'none','2 4','0'))+'<path class="fot" d=""%s/>'%st(c,2)
    o+='<path class="ray" d="M%s %sL%s %s"%s/>'%(X+4,YR-5,X+Q0,YB+2,st(c,1.6,'none','5 4'))+L(X-27,YR,X+27,YR,None,3.2)+''.join(L(X-24+4*i,YR-4,X-24+4*i,YR+4,None,1) for i in range(13))
    o+=D('M%s %sq17 -13 34 0q-17 13 -34 0Z'%(X-17,YR+22),None,1.6)+Bc(X,YR+22,3.8,'currentColor')+T(X-10,YB+17,t('tubo','tube'),None,12.5,'end')+T(X+34,YR+5,t('red','grating'),None,12.5,'start')
    # lo que se mide
    a=math.atan2(Q0,YR-YB);o+='<path class="arc" d="M%s %sA36 36 0 0 1 %s %s"%s/>'%(X,YR-36,f(X+36*math.sin(a)),f(YR-36*math.cos(a)),st(NA,1.5))+g('alf',T(X+16,YR-42,'_α_',NA,14))
    o+=g('cl',L(X+5,17,X+Q0-5,17,None,1.5)+V(X,17,math.pi,None,7)+g('clp',V(0,0,0,None,7),' transform="translate(%s 17)"'%(X+Q0))+g('clt',T(0,12,'_l_',None),' transform="translate(%s 0)"'%f(X+Q0/2)))
    o+=K(163,YB+4,163,YR,'_d_',None,-9,5)+L(169,YR,X-32,YR,GR,1,'2 3')+Bc(XS,YF,4.6,'currentColor',.0001).replace('<circle','<circle class="ele"')
    o+=T(90,200,t('niveles de energía','energy levels'),None,12.5)+T(X,200,t('lo que se ve por la red','what is seen through the grating'),None,12.5)
    al=t('Niveles de energía del hidrógeno, con las transiciones de n = 3, 4 y 5 a n = 2. A su lado, lo que se ve al mirar el tubo de la lámpara a través de una red de difracción: las rayas roja, azul verdosa y violeta de esas transiciones, a los dos lados del tubo, a una distancia l de él.','Energy levels of hydrogen, with the transitions from n = 3, 4 and 5 to n = 2. Next to them, what is seen when the lamp is observed through a diffraction grating: the red, blue-green and violet lines of those transitions, on both sides of the tube, at a distance l from it.') if H else t('Niveles de energía del mercurio, con las transiciones de las rayas amarilla, verde y azul. A su lado, lo que se ve al mirar el tubo de la lámpara a través de una red de difracción: esas tres rayas, a los dos lados del tubo, a una distancia l de él.','Energy levels of mercury, with the transitions of the yellow, green and blue lines. Next to them, what is seen when the lamp is observed through a diffraction grating: those three lines, on both sides of the tube, at a distance l from it.')
    s=svg(344,206,o,al);i=s.index('<svg ');s=s[i:s.index('</svg>')+6]
    # las frases, una encima de otra para que el sitio mida siempre lo mismo; hdb.js enseña la que toca
    col=lambda q,c:'<b style="color:%s">%s</b>'%(c,q);C_=[q[3] for q in Z['T']];al_='<i>α</i>';N=lambda k:'<i>n</i>&nbsp;=&nbsp;%d'%k
    FR=[(f'Un choque sube el electrón a {N(3)}. Al bajar a {N(2)} emite un fotón {col("rojo",C_[0])}, que la red desvía un ángulo&nbsp;{al_}.',f'A collision lifts the electron to {N(3)}. It drops to {N(2)} and emits a {col("red",C_[0])} photon, deviated by an angle&nbsp;{al_}.'),
        (f'Desde {N(4)} pierde más energía al bajar, y el fotón es {col("azul&nbsp;verdoso",C_[1])}. La red lo desvía menos.',f'From {N(4)} it loses more energy, and the photon is {col("blue-green",C_[1])}. The grating deviates it less.'),
        (f'Desde {N(5)} pierde aún más, y el fotón es {col("violeta",C_[2])}. La red lo desvía todavía menos.',f'From {N(5)} it loses even more, and the photon is {col("violet",C_[2])}. The grating deviates it even less.')] if H else [
        (f'Un choque lleva el átomo a 8,85&nbsp;eV. Al bajar emite un fotón {col("amarillo",C_[0])}, que la red desvía un ángulo&nbsp;{al_}.',f'A collision lifts the atom to 8.85&nbsp;eV. It drops and emits a {col("yellow",C_[0])} photon, deviated by an angle&nbsp;{al_}.'),
        (f'De 7,73 a 5,46&nbsp;eV pierde más energía, y el fotón es {col("verde",C_[1])}. La red lo desvía menos.',f'From 7.73 to 5.46&nbsp;eV it loses more energy, and the photon is {col("green",C_[1])}. The grating deviates it less.'),
        (f'De 7,73 a 4,89&nbsp;eV pierde aún más, y el fotón es {col("azul",C_[2])}. La red lo desvía todavía menos.',f'From 7.73 to 4.89&nbsp;eV it loses even more, and the photon is {col("blue",C_[2])}. The grating deviates it even less.')]
    FR.append(('Cada color se ve como una raya a cada lado del tubo, a una distancia <i>l</i> de él.','Each colour is seen as a line on each side of the tube, at a distance <i>l</i> from it.'))
    return '<figure class="esq hdb" style="margin:2px 0 14px">'+s+'<div class="fra" style="'+FRN+'">'+''.join('<span style="display:block;padding-left:10px;border-left:2px solid %s">%s</span>'%('#5583c4' if i==3 else 'transparent',q[1 if en else 0]) for i,q in enumerate(FR))+'</div></figure>\n'
DIB={'p1':lambda en:dib(en,'Hg'),'p2':lambda en:dib(en,'H')}
EXP=[('pp pp1','p1',['Un átomo solo puede tener ciertas energías, sus niveles. Dentro de un tubo con vapor de mercurio, una alta tensión acelera electrones libres, que al chocar con los átomos los suben a un nivel más alto. Al bajar a otro nivel, el átomo emite un fotón con la energía que pierde, y esa energía fija su longitud de onda, es decir, su color. Por eso el mercurio solo emite unas pocas longitudes de onda, las rayas de su espectro, una por cada transición.',
  'Para medir las rayas se mira el tubo a través de una red de difracción, una placa con muchas líneas paralelas. La red desvía cada longitud de onda un ángulo distinto, <i>α</i>, que depende de la separación entre sus líneas, <i>δ</i>. Las longitudes de onda del mercurio se conocen con precisión, y midiendo dónde se ve cada raya se obtiene <i>δ</i>. Esa <i>δ</i> hace falta en la parte 2 para medir las rayas del hidrógeno.'],
  ['An atom can only have certain energies, its levels. Inside a tube with mercury vapour, a high voltage accelerates free electrons, which collide with the atoms and take them up to a higher level. When it drops to another level, the atom emits a photon with the energy it loses, and that energy sets its wavelength, that is, its colour. That is why mercury only emits a few wavelengths, the lines of its spectrum, one for each transition.',
  'To measure the lines, the tube is observed through a diffraction grating, a plate with many parallel grooves. The grating deviates each wavelength by a different angle, <i>α</i>, which depends on the separation between its grooves, <i>δ</i>. The wavelengths of mercury are known precisely, and measuring where each line is seen gives <i>δ</i>. That <i>δ</i> is needed in part 2 to measure the lines of hydrogen.']),
 ('pp pp2','p2',['El electrón del átomo de hidrógeno solo puede tener ciertas energías, sus niveles, que se numeran con <i>n</i>&nbsp;=&nbsp;1, 2, 3… Dentro del tubo, una alta tensión acelera electrones libres, que al chocar con los átomos suben ese electrón a un nivel más alto. Al bajar a otro nivel, el electrón emite un fotón con la energía que pierde, y esa energía fija su longitud de onda, es decir, su color. Por eso el hidrógeno solo emite unas pocas longitudes de onda, las rayas de su espectro, una por cada transición.',
  'Las transiciones que acaban en el mismo nivel forman una serie espectral. Las rayas que se ven son las de la serie de Balmer, que acaba en <i>n</i>&nbsp;=&nbsp;2. La red de difracción las separa, porque desvía cada longitud de onda un ángulo distinto, <i>α</i>, mayor cuanto mayor es la longitud de onda. De la posición de cada raya se obtiene su longitud de onda, y con las tres, la constante de Rydberg, que fija las energías de todos los niveles del hidrógeno.'],
  ['The electron of the hydrogen atom can only have certain energies, its levels, which are numbered <i>n</i>&nbsp;=&nbsp;1, 2, 3… Inside the tube, a high voltage accelerates free electrons, which collide with the atoms and take that electron up to a higher level. When it drops to another level, the electron emits a photon with the energy it loses, and that energy sets its wavelength, that is, its colour. That is why hydrogen only emits a few wavelengths, the lines of its spectrum, one for each transition.',
  'The transitions that end at the same level form a spectral series. The lines that can be seen are those of the Balmer series, which ends at <i>n</i>&nbsp;=&nbsp;2. The diffraction grating separates them, because it deviates each wavelength by a different angle, <i>α</i>, larger the longer the wavelength. The position of each line gives its wavelength, and the three of them give the Rydberg constant, which sets the energies of all the levels of hydrogen.'])]
