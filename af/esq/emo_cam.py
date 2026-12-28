# Campo magnético terrestre: las bobinas que sirven de referencia, la brújula entre ellas y la aguja que se inclina
from esq import *
CAR='emo-campo-terrestre'
def cal(en):
    t=lambda a,b:b if en else a;o='';Y=70;xa,xb=70,158
    o+=L(30,Y,322,Y,GR,1.2,'6 4')
    for X in (xa,xb):
        for q in (-4,0,4):o+=E(X+q,Y,13,50,NA,2)
    for y in (Y-26,Y,Y+26):o+=F(xa+20,y,xb-(24 if y!=Y else 48),y,AZ,2.2,8)
    o+=T((xa+xb)/2,Y-34,'_B_~{H}',AZ,14)+T((xa+xb)/2,13,t('bobinas de Helmholtz','Helmholtz coils'),NA,13)
    # la sonda, hasta el centro, con su teslámetro
    xs=(xa+xb)/2+4;o+=L(xs+4,Y,226,Y,None,3.4)+Bc(xs+1,Y,3.4,RO)+D('M226 %sC246 %s 262 %s 262 98'%(Y,Y,Y+4),None,1.6)+AP(226,98,72,28,'mT',None,'none',13)+T(262,144,t('teslámetro','teslameter'),None,13)+T(214,Y-10,t('sonda','probe'),None,13)
    # la corriente, igual en las dos
    o+=P([(xa,Y+50),(xa,142),(xa+30,142)],NA,1.6)+ME_(xa+43,142,'A',NA)+P([(xa+56,142),(xb,142),(xb,Y+50)],NA,1.6)+F(xa+4,142,xa+22,142,NA,1.6,7)+T(xa+13,135,'_I_',NA,14)
    return svg(344,160,o,t('Dos bobinas iguales y paralelas por las que pasa la misma corriente I. En su centro, una sonda mide el campo horizontal que crean.','Two equal, parallel coils carrying the same current I. At their centre, a probe measures the horizontal field they create.'))
def hor(en):
    t=lambda a,b:b if en else a;o='';X,Y=92,84;a=math.radians(54)
    # desde arriba: las bobinas, a los lados, y la brújula en medio
    for x in (22,162):o+=B(x-4,Y-46,8,92,NA,3)
    o+=C(X,Y,40,None,1.6)+''.join(L(X+40*math.sin(math.radians(i)),Y-40*math.cos(math.radians(i)),X+35*math.sin(math.radians(i)),Y-35*math.cos(math.radians(i)),None,1.2) for i in range(0,360,30))+T(X,Y-46,'N',None,13,'middle',True)
    s,c=math.sin(a),math.cos(a);n=lambda r,w:(X+r*s+w*c,Y-r*c+w*s)
    o+='<path d="M%s %sL%s %sL%s %sZ" fill="%s"/>'%(*map(f,n(33,0)+n(0,4)+n(0,-4)),RO)+'<path d="M%s %sL%s %sL%s %sZ" fill="%s"/>'%(*map(f,n(-33,0)+n(0,4)+n(0,-4)),GR)+Bc(X,Y,2.6,'currentColor')
    o+=T(X,Y+66,t('desde arriba','from above'),None,13)+T(22,Y+62,t('bobina','coil'),NA,13)+T(162,Y+62,t('bobina','coil'),NA,13)
    # la suma de los dos campos
    x,y=214,132;h=62;k=h*math.tan(a);o+=F(x,y,x,y-h,AZ,2.4,9)+F(x,y-h,x+k,y-h,NA,2.4,9)+F(x,y,x+k,y-h,RO,2.6,10)
    o+=T(x-6,y-h/2+4,'^{h}_B_~{E}',AZ,14,'end')+T(x+k/2,y-h-9,'_K I_',NA,14)+AR(x,y,26,-90,-90+54,None,1.5,6)+T(x+18,y-31,'_α_',None,15)+T(x+k*.62+14,y-h*.36+4,t('aguja','needle'),RO,13,'start')
    return svg(344,160,o,t('A la izquierda, una brújula entre las dos bobinas, vista desde arriba, con la aguja desviada del norte. A la derecha, el campo de las bobinas y la componente horizontal del terrestre, perpendiculares, y su suma, que forma un ángulo alfa con el norte.','On the left, a compass between the two coils, seen from above, with its needle turned away from the north. On the right, the field of the coils and the horizontal component of the Earth’s field, perpendicular, and their sum, at an angle alpha to the north.'))
def ver(en):
    t=lambda a,b:b if en else a;o='';X,Y,r=84,80,34
    # la Tierra con las líneas de un dipolo
    o+=C(X,Y,r,AZ,1.8,'rgba(63,134,201,.16)')
    for q in (1.35,1.95):
        for s in (-1,1):
            p=[(X+s*r*q*math.sin(u)**3,Y-r*q*math.sin(u)**2*math.cos(u)) for u in [math.radians(i) for i in range(4,177,4)] if q*math.sin(u)**2>=1.0]
            o+=P(p,GR,1.5)
            m=len(p)//2;o+=V(p[m][0],p[m][1]-3,-math.pi/2,GR,7)
    u=math.radians(46);mx,my=X+r*math.sin(u),Y-r*math.cos(u);o+=T(X,Y+4,t('Tierra','Earth'),AZ,13)+Bc(mx,my,3.6,RO)+T(X,Y-r-9,'N',None,13,'middle',True)
    # en el laboratorio, la aguja en un plano vertical
    x,y=200,30;th=math.radians(55);h=56;v=h*math.tan(th);o+=L(mx+5,my-2,x-10,y+2,RO,1,'2 3')
    o+=L(x,y,x+122,y,GR,1.2,'6 4')+T(x+124,y-8,t('horizontal','horizontal'),None,12.5,'end')
    o+=F(x,y,x+h,y,AZ,2.4,9)+F(x+h,y,x+h,y+v,NA,2.4,9)+F(x,y,x+h,y+v,RO,2.6,10)+T(x+h/2-2,y-8,'^{h}_B_~{E}',AZ,14)+T(x+h+8,y+v*.55,'^{v}_B_~{E}',NA,14,'start')+T(x+h*.34,y+v*.60,'_B_~{E}',RO,14,'end')+AR(x,y,28,0,55,None,1.5,6)+T(x+33,y+22,'_θ_',None,15)
    o+=T(X,Y+68,t('campo terrestre','Earth’s field'),None,13)
    return svg(344,156,o,t('A la izquierda, la Tierra con las líneas de su campo magnético, que en el hemisferio norte entran hacia abajo. A la derecha, el campo en el laboratorio, inclinado un ángulo theta bajo la horizontal, con sus componentes horizontal y vertical.','On the left, the Earth with the lines of its magnetic field, which point downwards in the northern hemisphere. On the right, the field in the laboratory, tilted an angle theta below the horizontal, with its horizontal and vertical components.'))
DIB={'p1':cal,'p2':hor,'p3':ver}
EXP=[('pp pp1','p1',['El campo magnético terrestre es parecido al de un imán, y en Madrid apunta hacia el norte y hacia abajo. Para medirlo se obtienen por separado su componente horizontal, <sup>h</sup><i>B</i><sub>E</sub>, y su componente vertical, <sup>v</sup><i>B</i><sub>E</sub>.',
  'En la parte 2, la componente horizontal se compara con un campo conocido, el de dos bobinas de Helmholtz. Ese campo, <i>B</i><sub>H</sub>, es uniforme en el centro de las bobinas y proporcional a su corriente, <i>I</i>. En esta parte, una sonda Hall mide <i>B</i><sub>H</sub> con varias corrientes, para obtener la constante de proporcionalidad.'],
  ['The Earth’s magnetic field is similar to that of a magnet, and in Madrid it points north and downwards. To measure it, its horizontal component, <sup>h</sup><i>B</i><sub>E</sub>, and its vertical component, <sup>v</sup><i>B</i><sub>E</sub>, are obtained separately.',
  'In part 2, the horizontal component is compared with a known field, that of two Helmholtz coils. That field, <i>B</i><sub>H</sub>, is uniform at the centre of the coils and proportional to their current, <i>I</i>. In this part, a Hall probe measures <i>B</i><sub>H</sub> with several currents, to obtain the constant of proportionality.']),
 ('pp pp2','p2',['El campo magnético terrestre es parecido al de un imán, y en Madrid apunta hacia el norte y hacia abajo. Para medirlo se obtienen por separado su componente horizontal, <sup>h</sup><i>B</i><sub>E</sub>, y su componente vertical, <sup>v</sup><i>B</i><sub>E</sub>.',
  'Una brújula señala el norte, que es la dirección de <sup>h</sup><i>B</i><sub>E</sub>. Dos bobinas de Helmholtz añaden un campo horizontal conocido, <i>K</i>&nbsp;<i>I</i>, perpendicular a <sup>h</sup><i>B</i><sub>E</sub>. La aguja se orienta entonces según la suma de los dos campos, y se desvía del norte un ángulo <i>α</i>. Con ese ángulo y con la corriente de las bobinas, <i>I</i>, se obtiene <sup>h</sup><i>B</i><sub>E</sub>.'],
  ['The Earth’s magnetic field is similar to that of a magnet, and in Madrid it points north and downwards. To measure it, its horizontal component, <sup>h</sup><i>B</i><sub>E</sub>, and its vertical component, <sup>v</sup><i>B</i><sub>E</sub>, are obtained separately.',
  'A compass points north, which is the direction of <sup>h</sup><i>B</i><sub>E</sub>. Two Helmholtz coils add a known horizontal field, <i>K</i>&nbsp;<i>I</i>, perpendicular to <sup>h</sup><i>B</i><sub>E</sub>. The needle then lines up with the sum of the two fields, and turns away from north by an angle <i>α</i>. That angle and the current of the coils, <i>I</i>, give <sup>h</sup><i>B</i><sub>E</sub>.']),
 ('pp pp3','p3',['El campo magnético terrestre es parecido al de un imán, y en Madrid apunta hacia el norte y hacia abajo. Para medirlo se obtienen por separado su componente horizontal, <sup>h</sup><i>B</i><sub>E</sub>, y su componente vertical, <sup>v</sup><i>B</i><sub>E</sub>.',
  'Una aguja que gira en un plano vertical, orientado de norte a sur, se alinea con el campo terrestre, <i>B</i><sub>E</sub>, y se inclina un ángulo <i>θ</i> bajo la horizontal. Con ese ángulo y con <sup>h</sup><i>B</i><sub>E</sub>, que se midió en la parte 2, se calcula <sup>v</sup><i>B</i><sub>E</sub>.'],
  ['The Earth’s magnetic field is similar to that of a magnet, and in Madrid it points north and downwards. To measure it, its horizontal component, <sup>h</sup><i>B</i><sub>E</sub>, and its vertical component, <sup>v</sup><i>B</i><sub>E</sub>, are obtained separately.',
  'A needle that turns in a vertical plane, oriented from north to south, lines up with the Earth’s field, <i>B</i><sub>E</sub>, and tilts by an angle <i>θ</i> below the horizontal. That angle and <sup>h</sup><i>B</i><sub>E</sub>, which was measured in part 2, give <sup>v</sup><i>B</i><sub>E</sub>.'])]
