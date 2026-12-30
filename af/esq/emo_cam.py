# Campo magnético terrestre: las bobinas que sirven de referencia, la brújula entre ellas y la aguja que se inclina. Lo mueve af/emo-campo-terrestre/dib.js
from mov import *
CAR='emo-campo-terrestre'
def cal(en):
    t=lambda a,b:b if en else a;o='';Y=74;xa,xb=54,138
    o+=''.join(D('M%s %sA13 48 0 0 1 %s %s'%(f(X+q),Y+48,f(X+q),Y-48),NJ,1.9,op=.5) for X in (xa,xb) for q in (-4,0,4))
    o+=''.join(FL('fl',xa+16,Y+dy,xb-16,Y+dy,AZ,2.4,8) for dy in (-24,0,24))
    o+=''.join(D('M%s %sA13 48 0 0 1 %s %s'%(f(X+q),Y-48,f(X+q),Y+48),NJ,2.2) for X in (xa,xb) for q in (-4,0,4))
    o+=T((xa+xb)/2,14,t('bobinas de Helmholtz','Helmholtz coils'),NJ,12.5)+T((xa+xb)/2,Y+16,'_B_~{H}',AZ,14)
    # la sonda, con su teslámetro
    o+=Bc((xa+xb)/2+1,Y,3.4,RO)+L((xa+xb)/2+4,Y,196,Y,None,3)+D('M196 %sC212 %s 222 %s 222 92'%(Y,Y,Y+2),None,1.5)+R(190,92,64,26,None,1.7,'none',4)+T(222,110,'mT',None,13)+T(222,134,t('teslámetro','teslameter'),None,12.5)+T(191,Y-9,t('sonda Hall','Hall probe'),None,12.5)
    o+=P([(xa,Y+48),(xa,146),(xa+29,146)],NJ,1.6)+P([(xa+55,146),(xb,146),(xb,Y+48)],NJ,1.6)+GC('io',''.join(Bc(0,0,2.8,NJ) for i in range(6)))+C(xa+42,146,12.5,None,1.7,'var(--bg,#fff)')+T(xa+42,150.7,'A',NJ)
    for i,(k,n,c) in enumerate((('bi','_I_',NJ),('bb','_B_~{H}',AZ))):
        x=282+36*i;o+=B(x-9,26,18,96,GR,3,.18)+'<rect class="%s" x="%s" y="78" width="18" height="44" rx="3" fill="%s"/>'%(k,x-9,c)+T(x,140,n,c,14)
    s=svg(344,164,o,t('Dos bobinas iguales y paralelas por las que pasa la misma corriente I. En su centro, una sonda mide el campo horizontal que crean, que es proporcional a la corriente.','Two equal, parallel coils carrying the same current I. At their centre, a probe measures the horizontal field they create, which is proportional to the current.'))
    return FIG(s,'ct1',[t('Por las dos bobinas pasa la misma corriente, %s, y entre ellas el campo magnético, %s, es uniforme.','The same current, %s, flows through the two coils, and the magnetic field between them, %s, is uniform.')%(it('I'),it('B','H')),
      t('Con el doble de corriente, %s es el doble. Así se tiene un campo conocido.','With twice the current, %s is twice as large. That gives a known field.')%it('B','H')],1)
def hor(en):
    t=lambda a,b:b if en else a;o='';X,Y=88,82
    for x in (20,156):o+=B(x-4,Y-46,8,92,NJ,3)
    o+=C(X,Y,40,None,1.6)+''.join(L(X+40*math.sin(math.radians(i)),Y-40*math.cos(math.radians(i)),X+35*math.sin(math.radians(i)),Y-35*math.cos(math.radians(i)),None,1.2) for i in range(0,360,30))+T(X,Y-46,t('norte','north'),None,12.5)
    o+=GC('ag','<path d="M0 -33L4.5 0L-4.5 0Z" fill="%s"/><path d="M0 33L4.5 0L-4.5 0Z" fill="%s"/>'%(RO,GR),TR(X,Y,54))+Bc(X,Y,2.6,'currentColor')
    o+=T(X,Y+64,t('brújula, vista desde arriba','compass, seen from above'),None,12.5)+T(22,Y-52,t('bobina','coil'),NJ,12.5)+T(154,Y-52,t('bobina','coil'),NJ,12.5)
    # la suma de los dos campos
    x,y=212,134;h=62;o+=FL('vh',x,y,x,y-h,VI,2.4,9)+FL('vk',x,y-h,x+40,y-h,AZ,2.4,9)+FL('vs',x,y,x+40,y-h,RO,2.6,10)
    o+=T(x-6,y-h/2+4,'^{h}_B_~{E}',VI,14,'end')+GC('tk',T(0,0,'_K I_',AZ,14),TR(x+30,y-h-9))+PA('an','',None,1.4,None,'','currentColor')+GC('ta',T(0,0,'_α_',None,15),TR(x+14,y-36))+GC('ts',T(0,0,t('suma','sum'),RO,12.5,'start'),TR(x+40,y-20))
    s=svg(344,156,o,t('A la izquierda, una brújula entre las dos bobinas, vista desde arriba, con la aguja desviada del norte. A la derecha, el campo de las bobinas y la componente horizontal del terrestre, perpendiculares, y su suma, que forma un ángulo alfa con el norte.','On the left, a compass between the two coils, seen from above, with its needle turned away from the north. On the right, the field of the coils and the horizontal component of the Earth’s field, perpendicular, and their sum, at an angle alpha to the north.'))
    return FIG(s,'ct2',[t('Sin corriente en las bobinas, la brújula señala el norte, la dirección de %s.','Without current in the coils, the compass points north, the direction of %s.')%('<sup>h</sup><i>B</i><sub>E</sub>'),
      t('Las bobinas añaden un campo perpendicular, %s, y la aguja se orienta según la suma de los dos.','The coils add a perpendicular field, %s, and the needle lines up with the sum of the two.')%('<i>K</i>&nbsp;<i>I</i>'),
      t('Con más corriente, la aguja se desvía más. Del ángulo %s se obtiene %s.','With more current, the needle turns further. The angle %s gives %s.')%(it('α'),'<sup>h</sup><i>B</i><sub>E</sub>')],1)
def ver(en):
    t=lambda a,b:b if en else a;o='';X,Y,r=80,80,34
    o+=C(X,Y,r,GR,1.8,'rgba(139,152,166,.16)');li=''
    for q in (1.35,1.95):
        for s in (-1,1):
            p=[(X+s*r*q*math.sin(u)**3,Y-r*q*math.sin(u)**2*math.cos(u)) for u in [math.radians(i) for i in range(4,177,4)] if q*math.sin(u)**2>=1.0];m=len(p)//2;li+=P(p,VI,1.4)+V(p[m][0],p[m][1]-3,-math.pi/2,VI,7)
    u=math.radians(46);mx,my=X+r*math.sin(u),Y-r*math.cos(u);o+=GC('li',li)+T(X,Y+18,t('Tierra','Earth'),None,12.5)+FL('be',mx,my,mx-26,my+4.1,VI,2.6,9)+Bc(mx,my,3.6,RO)+T(X-6,Y-r-9,t('norte','north'),None,12.5)+TH(mx+4,my-9,'Madrid',RO,12.5,'start')+T(X,Y+66,t('campo terrestre, _B_~{E}','Earth’s field, _B_~{E}'),VI,12.5)
    # en el laboratorio, la aguja en un plano vertical
    x,y=214,54;o+=L(mx+5,my+1,x-40,y+2,RO,1,'2 3')+L(x-34,y,x+88,y,GR,1.2,'6 4')+T(x+40,y-8,'horizontal',None,12.5,'start')+T(x+92,y+4,t('norte','north'),None,12.5,'start')+T(x-6-6*en,y+50,t('aguja, vista de lado','needle, from the side'),None,12.5-.5*en)+C(x,y,34,None,1.3,'none',None,.5)
    o+=GC('ag','<path d="M33 0L0 4.5L0 -4.5Z" fill="%s"/><path d="M-33 0L0 4.5L0 -4.5Z" fill="%s"/>'%(RO,GR),TR(x,y,55))+Bc(x,y,2.6,'currentColor')+PA('an','',None,1.4,None,'','currentColor')+GC('ta',T(x+45,y+22,'_θ_',None,15))
    X2=x+42;Y2=y+18;h=36;v=h*math.tan(math.radians(55));o+=GC('ve',F(X2+16,Y2+14,X2+16+h,Y2+14,VI,1.7,7)+F(X2+16+h,Y2+14,X2+16+h,Y2+14+v,VI,1.7,7)+F(X2+16,Y2+14,X2+16+h,Y2+14+v,VI,2.8,10)+T(X2+16+h/2,Y2+7,'^{h}_B_~{E}',VI,13)+T(X2+22+h,Y2+14+v*.6,'^{v}_B_~{E}',VI,13,'start')+T(X2+h*.45+8,Y2+14+v*.86,'_B_~{E}',VI,13.5,'end'))
    s=svg(344,156,o,t('A la izquierda, la Tierra con las líneas de su campo magnético, que en el hemisferio norte entran hacia abajo. A la derecha, una aguja que gira en un plano vertical se inclina un ángulo theta bajo la horizontal, según el campo, con sus componentes horizontal y vertical.','On the left, the Earth with the lines of its magnetic field, which point downwards in the northern hemisphere. On the right, a needle that turns in a vertical plane tilts by an angle theta below the horizontal, along the field, with its horizontal and vertical components.'))
    return FIG(s,'ct3',[t('El campo magnético de la Tierra, %s, es como el de un imán. En Madrid apunta al norte y hacia abajo.','The magnetic field of the Earth, %s, is like that of a magnet. In Madrid it points north and downwards.')%it('B','E'),
      t('Una aguja que gira en un plano vertical se alinea con %s y se inclina un ángulo %s bajo la horizontal.','A needle that turns in a vertical plane lines up with %s and tilts by an angle %s below the horizontal.')%(it('B','E'),it('θ')),
      t('Con %s y con la componente horizontal, %s, medida en la parte 2, se calcula la vertical, %s.','%s and the horizontal component, %s, measured in part 2, give the vertical one, %s.')%(it('θ'),'<sup>h</sup>'+it('B','E'),'<sup>v</sup>'+it('B','E'))],1)
DIB={'p1':cal,'p2':hor,'p3':ver}
EXP=[('pp pp1','p1',['El campo magnético terrestre es parecido al de un imán, y en Madrid apunta hacia el norte y hacia abajo. Para medirlo se obtienen por separado su componente horizontal, <sup>h</sup><i>B</i><sub>E</sub>, y su componente vertical, <sup>v</sup><i>B</i><sub>E</sub>.',
  'En la parte 2, la componente horizontal se compara con un campo conocido, el de dos bobinas de Helmholtz. Ese campo, <i>B</i><sub>H</sub>, es uniforme en el centro de las bobinas y proporcional a su corriente, <i>I</i>. En esta parte, una sonda Hall mide <i>B</i><sub>H</sub> con varias corrientes, para obtener la constante de proporcionalidad, <i>K</i>.'],
  ['The Earth’s magnetic field is similar to that of a magnet, and in Madrid it points north and downwards. To measure it, its horizontal component, <sup>h</sup><i>B</i><sub>E</sub>, and its vertical component, <sup>v</sup><i>B</i><sub>E</sub>, are obtained separately.',
  'In part 2, the horizontal component is compared with a known field, that of two Helmholtz coils. That field, <i>B</i><sub>H</sub>, is uniform at the centre of the coils and proportional to their current, <i>I</i>. In this part, a Hall probe measures <i>B</i><sub>H</sub> with several currents, to obtain the constant of proportionality, <i>K</i>.']),
 ('pp pp2','p2',['El campo magnético terrestre es parecido al de un imán, y en Madrid apunta hacia el norte y hacia abajo. Para medirlo se obtienen por separado su componente horizontal, <sup>h</sup><i>B</i><sub>E</sub>, y su componente vertical, <sup>v</sup><i>B</i><sub>E</sub>.',
  'Una brújula señala el norte, que es la dirección de <sup>h</sup><i>B</i><sub>E</sub>. Dos bobinas de Helmholtz añaden un campo horizontal conocido, <i>K</i>&nbsp;<i>I</i>, perpendicular a <sup>h</sup><i>B</i><sub>E</sub>. La aguja se orienta entonces según la suma de los dos campos, y se desvía del norte un ángulo <i>α</i>. Con ese ángulo y con la corriente de las bobinas, <i>I</i>, se obtiene <sup>h</sup><i>B</i><sub>E</sub>.'],
  ['The Earth’s magnetic field is similar to that of a magnet, and in Madrid it points north and downwards. To measure it, its horizontal component, <sup>h</sup><i>B</i><sub>E</sub>, and its vertical component, <sup>v</sup><i>B</i><sub>E</sub>, are obtained separately.',
  'A compass points north, which is the direction of <sup>h</sup><i>B</i><sub>E</sub>. Two Helmholtz coils add a known horizontal field, <i>K</i>&nbsp;<i>I</i>, perpendicular to <sup>h</sup><i>B</i><sub>E</sub>. The needle then lines up with the sum of the two fields, and turns away from north by an angle <i>α</i>. That angle and the current of the coils, <i>I</i>, give <sup>h</sup><i>B</i><sub>E</sub>.']),
 ('pp pp3','p3',['El campo magnético terrestre es parecido al de un imán, y en Madrid apunta hacia el norte y hacia abajo. Para medirlo se obtienen por separado su componente horizontal, <sup>h</sup><i>B</i><sub>E</sub>, y su componente vertical, <sup>v</sup><i>B</i><sub>E</sub>.',
  'Una aguja que gira en un plano vertical, orientado de norte a sur, se alinea con el campo terrestre, <i>B</i><sub>E</sub>, y se inclina un ángulo <i>θ</i> bajo la horizontal. Con ese ángulo y con <sup>h</sup><i>B</i><sub>E</sub>, que se midió en la parte 2, se calcula <sup>v</sup><i>B</i><sub>E</sub>.'],
  ['The Earth’s magnetic field is similar to that of a magnet, and in Madrid it points north and downwards. To measure it, its horizontal component, <sup>h</sup><i>B</i><sub>E</sub>, and its vertical component, <sup>v</sup><i>B</i><sub>E</sub>, are obtained separately.',
  'A needle that turns in a vertical plane, oriented from north to south, lines up with the Earth’s field, <i>B</i><sub>E</sub>, and tilts by an angle <i>θ</i> below the horizontal. That angle and <sup>h</sup><i>B</i><sub>E</sub>, which was measured in part 2, give <sup>v</sup><i>B</i><sub>E</sub>.'])]
