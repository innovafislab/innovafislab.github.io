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
# --- partes 2 y 3. El montaje dibujado, con las líneas de campo dentro, como una ampliación de Madrid (encargo del 31 dic 2026). La brújula de antes, al lado, no se entendía: no se sabía si estaba en horizontal o en vertical, y no apuntaba como el campo en Madrid
# Por eso: la Tierra, con Madrid arriba, de modo que el campo apunta en ella igual que en el laboratorio, al norte (a la izquierda) y hacia abajo; el experimento, dibujado entero, con esas líneas atravesándolo; y siempre dicho desde dónde se mira. La mitad azul de la aguja señala el norte, como en la práctica
AN='#3c5fb4';INC=56 # la mitad de la aguja que señala el norte; inclinación del campo en Madrid, en grados
# la Tierra, de radio r y centro en el origen, con Madrid arriba del todo. Las líneas, las de un imán cuyo eje da en Madrid esa inclinación
def tierra(r,k='gl',lw=1.3,fl=True,ex=''):
    m=math.atan(2/math.tan(math.radians(INC)));o=C(0,0,r,GR,1.8,'rgba(139,152,166,.18)')
    def pt(q,u):d=r*q*math.sin(u)**2;a=math.pi/2+m-u;return (d*math.cos(a),-d*math.sin(a)) # u, desde el polo, hacia Madrid
    for q in (1.22,1/math.sin(m)**2,1.98):
        a=math.asin(1/math.sqrt(q))
        for g in (1,-1):
            p=[pt(q,g*(a+(math.pi-2*a)*i/40)) for i in range(41)];o+='<path class="lt" d="M%s" fill="none" stroke="%s" stroke-width="%s"/>'%('L'.join('%s %s'%(f(x),f(y)) for x,y in p),VI,f(lw))
            if fl:x,y=pt(q,g*math.pi/2);z=pt(q,g*(math.pi/2-.05));o+=V(x+(z[0]-x)*.6,y+(z[1]-y)*.6,math.atan2(z[1]-y,z[0]-x),VI,6.5)
    return GC(k,o,ex)
def hor(en):
    t=lambda a,b:b if en else a;o=''
    # la mesa, con las dos bobinas, la brújula entre ellas y los campos: lo coloca dib.js, según desde dónde se mira
    o+=PA('me','',None,1,None,'opacity=".16"',AZ)+PA('pi','',GR,2.4)+''.join(PA('d%d'%i,'',NJ,5) for i in (0,1))+PA('ci','',None,1.5,None,'','rgba(139,152,166,.14)')+PA('ra','',None,1)+PA('as','',GR,.8,None,'',GR)+PA('ag','',AN,.8,None,'',AN)+Bc(0,0,2.4,'currentColor').replace('<circle','<circle class="pc"')
    o+=GC('lb',''.join(FL('',0,0,10,0,VI,1.3,6) for i in range(5)))+FL('bh',0,0,10,0,AZ,2.6,9)+FL('fn',0,0,10,0,None,1.5,6)+PA('pr','',VI,1.1,'3 3')+FL('hb',0,0,10,0,VI,2.4,8)+FL('be',0,0,10,0,VI,2.8,9)+''.join(PA('e%d'%i,'',NJ,5) for i in (0,1))
    o+=GC('no',T(0,0,t('norte','north'),None,12.5))+GC('nm',T(0,0,t('norte','north'),None,12.5,'start'))+GC('lh',TH(0,0,'^{h}_B_~{E}',VI,14,'end'))+GC('le',TH(0,0,'_B_~{E}',VI,14,'start'))+GC('ki',TH(0,0,'_K I_',AZ,14))+GC('bo',T(0,0,t('bobinas','coils'),NJ,12.5))+GC('va',T(88,176,t('visto desde arriba','seen from above'),None,12.5))+GC('vp',T(88,176,t('el experimento, en la mesa','the experiment, on the table'),None,12.5))
    # a la derecha, primero la Tierra; después, la suma de los dos campos
    o+=GC('ti',tierra(33,ex=TR(276,98))+FL('bm',276,65,260,89,VI,2.8,9)+Bc(276,65,3.4,RO)+TH(278,56,'Madrid',RO,12.5,'end')+T(238,72,'N',None,12.5)+T(274,176,t('campo terrestre, _B_~{E}','Earth’s field, _B_~{E}'),VI,12.5))
    x,y=212,146;h=62;o+=GC('su',FL('vh',x,y,x,y-h,VI,2.4,9)+FL('vk',x,y-h,x+40,y-h,AZ,2.4,9)+FL('vs',x,y,x+40,y-h,RO,2.6,10)+T(x-6,y-h/2+4,'^{h}_B_~{E}',VI,14,'end')+GC('tk',T(0,0,'_K I_',AZ,14),TR(x+30,y-h-9))+PA('an','',None,1.4,None,'','none')+GC('ta',T(0,0,'_α_',None,15),TR(x+14,y-36))+GC('ts',T(0,0,t('suma','sum'),RO,12.5,'start'),TR(x+40,y-20)),NV)
    s=svg(344,182,o,t('El experimento en la mesa: dos bobinas iguales y, entre ellas, una brújula horizontal. El campo de la Tierra lo atraviesa hacia el norte y hacia abajo, y la aguja sigue su componente horizontal. Después, lo mismo visto desde arriba: el campo de las bobinas es perpendicular al norte, y la aguja se desvía un ángulo alfa, según la suma de los dos.','The experiment on the table: two equal coils and, between them, a horizontal compass. The Earth’s field goes through it to the north and downwards, and the needle follows its horizontal component. Then the same, seen from above: the field of the coils is perpendicular to the north, and the needle turns by an angle alpha, along the sum of the two.'))
    hB='<sup>h</sup><i>B</i><sub>E</sub>'
    return FIG(s,'ct2',[t('En Madrid, el campo de la Tierra, %s, apunta al norte y hacia abajo. La brújula está horizontal, y su aguja solo sigue la componente horizontal, %s.','In Madrid, the Earth’s field, %s, points north and downwards. The compass is horizontal, and its needle only follows the horizontal component, %s.')%(it('B','E'),hB),
      t('Visto desde arriba: las bobinas añaden un campo perpendicular, %s, y la aguja se orienta según la suma de los dos.','Seen from above: the coils add a perpendicular field, %s, and the needle lines up with the sum of the two.')%'<i>K</i>&nbsp;<i>I</i>',
      t('Con más corriente, la aguja se desvía más. Del ángulo %s se obtiene %s.','With more current, the needle turns further. The angle %s gives %s.')%(it('α'),hB)],2)
def ver(en):
    t=lambda a,b:b if en else a;o='';X,Y,XL,YS=66,92,204,148 # la Tierra; en el recuadro, dónde queda Madrid
    o+=tierra(30,ex=TR(X,Y))+FL('bm',X,Y-30,X-16.8,Y-5.1,VI,2.8,9)+Bc(X,Y-30,3.4,RO).replace('<circle','<circle class="pm"')+GC('ma',TH(0,0,'Madrid',RO,12.5),TR(X-18,Y-38))+GC('po',T(0,0,'N',None,12.5),TR(X-31,Y-26))+T(X,178,t('campo terrestre, _B_~{E}','Earth’s field, _B_~{E}'),VI,12.5)
    # el recuadro: lo que hay alrededor de Madrid, cada vez más grande, hasta el laboratorio
    k='ctl%d'%en;o+='<defs><clipPath id="%s"><rect x="142" y="10" width="198" height="152" rx="7"/></clipPath></defs>'%k
    o+=GC('co',L(X+4,Y-32,142,12,GR,1,'3 3')+L(X+4,Y-28,142,160,GR,1,'3 3'))+'<g class="lu"><rect x="142" y="10" width="198" height="152" rx="7" fill="var(--bg,#fff)"/><g clip-path="url(#%s)">'%k
    yc=90;o+=tierra(30,'zo',1.3,False)+GC('la',GC('lb',''.join(FL('',0,0,10,0,VI,1.4,7) for i in range(7)))+C(XL,yc,53,NJ,5)+L(XL-14,YS-1,XL+14,YS-1,GR,5)+L(XL,YS-4,XL,yc+27,GR,2.4)+C(XL,yc,28,None,1.5,'var(--bg,#fff)')+L(XL,yc,XL-52,yc,GR,1.2,'5 4')
      +GC('ag','<path d="M25 0L0 4.2L0 -4.2Z" fill="%s"/><path d="M-25 0L0 4.2L0 -4.2Z" fill="%s"/>'%(AN,GR),TR(XL,yc,124))+Bc(XL,yc,2.4,'currentColor')+PA('an','',None,1.4,None,'','none')+GC('ta',T(XL-39,yc+25,'_θ_',None,15))
      +GC('ve',FL('v1',328,74,296,74,VI,2.2,8)+FL('v2',296,74,296,121.4,VI,2.2,8)+FL('v3',328,74,296,121.4,VI,3,10)+TH(313,67,'^{h}_B_~{E}',VI,13.5)+TH(291,102,'^{v}_B_~{E}',VI,13.5,'end')+TH(316,111,'_B_~{E}',VI,13.5,'start'))
      +F(184,24,152,24,None,1.5,7)+TH(189,28.4,t('norte','north'),None,12.5,'start')+TH(263,48,t('bobina','coil'),NJ,12.5,'start'))
    o+='</g><rect x="142" y="10" width="198" height="152" rx="7" fill="none" stroke="%s" stroke-width="1.4"/></g>'%GR+GC('vi',T(241,178,t('el laboratorio, visto de lado','the laboratory, from the side'),None,12.5))
    s=svg(344,185,o,t('A la izquierda, la Tierra con las líneas de su campo magnético y Madrid arriba. Allí el campo apunta al norte, a la izquierda, y hacia abajo. A la derecha, lo que hay en Madrid, ampliado: el laboratorio visto de lado, con esas mismas líneas. La aguja, en el centro de la bobina, gira en un plano vertical, se alinea con ellas y se inclina un ángulo theta bajo la horizontal.','On the left, the Earth with the lines of its magnetic field and Madrid at the top. There the field points north, to the left, and downwards. On the right, what is in Madrid, enlarged: the laboratory from the side, with those same lines. The needle, at the centre of the coil, turns in a vertical plane, lines up with them and tilts by an angle theta below the horizontal.'))
    hB,vB='<sup>h</sup>'+it('B','E'),'<sup>v</sup>'+it('B','E')
    return FIG(s,'ct3',[t('El campo magnético de la Tierra, %s, es como el de un imán. En Madrid apunta al norte y hacia abajo, y así atraviesa el laboratorio.','The magnetic field of the Earth, %s, is like that of a magnet. In Madrid it points north and downwards, and that is how it goes through the laboratory.')%it('B','E'),
      t('Visto de lado: una aguja que gira en un plano vertical se alinea con esas líneas y se inclina un ángulo %s bajo la horizontal.','Seen from the side: a needle that turns in a vertical plane lines up with those lines and tilts by an angle %s below the horizontal.')%it('θ'),
      t('Con %s y con la componente horizontal, %s, medida en la parte 2, se calcula la vertical, %s.','%s and the horizontal component, %s, measured in part 2, give the vertical one, %s.')%(it('θ'),hB,vB)],2)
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
