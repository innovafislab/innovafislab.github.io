# Momento sobre una espira. «El experimento»: la espira, un aro de hilo, entre las dos bobinas y colgada del dinamómetro, en perspectiva; al lado, lo mismo visto desde arriba, con las fuerzas y el ángulo; en el último caso, lo que cambia en cada parte. Lo mueve af/emo-momento-espiras/dib.js. «Fundamento» (fun): la espira, quieta, con cada letra de la ecuación en su sitio
from mov import *
CAR='emo-momento-espiras'
CB='#a5593d' # las bobinas, del color del cobre
FO='var(--bg,#fff)'
def d(en,p):
    t=lambda a,b:b if en else a;o='';n=3 if p<3 else 2 if p==3 else 1
    # en perspectiva: lo que queda detrás, el campo, el dinamómetro con la espira, las fuerzas y lo que queda delante
    o+=''.join(PA('d%d'%i,'',CB,5.5,None,'opacity=".62"') for i in (0,1))+GC('lb',''.join(FL('',0,0,10,0,AZ,1.5,7) for i in range(4)))+GC('tb',TH(0,0,'_B_',AZ,14.5,'start'))
    o+=PA('va','',None,1.5)+PA('cu','',None,1.4,None,'',FO)+PA('cr','',None,2)+PA('ca','',None,1.4,None,'',FO)+PA('mr','',None,1.1)+PA('ta','',None,1.4,None,'',FO)+PA('bo','',None,1.2,None,'','currentColor')
    o+=PA('ma','',RO,0,None,'',RO)+PA('a2','',NA,1.8)+PA('ar','',NA,1.8)+GC('fl','<path d="M5.4 0L-3.6 4.1L-3.6 -4.1Z" fill="%s"/>'%NA*4)+FL('f3',0,0,10,0,RO,2.8,9)+FL('f4',0,0,10,0,RO,2.8,9)
    o+=PA('tc','',NJ,2.6)+PA('tp','',NJ,1,None,'',NJ)+PA('cp','',None,1,None,'','currentColor')
    o+=''.join(PA('e%d'%i,'',CB,5.5) for i in (0,1))
    o+=GC('tt',TH(0,0,'_T_',NJ,15.5,'end'))+GC('fr',TH(0,0,'_F R_',None,14,'end'))+GC('ti',TH(0,0,'_I_',NA,14.5,'start'))+GC('le',TH(0,0,t('espira','loop'),NA,12.5))
    o+=GC('lb1',T(0,0,t('bobinas, ','coils, ')+'_I_′' if p!=2 else t('bobinas, ','coils, ')+'_I_′',CB,12.5))+(GC('lb2',T(0,0,t('bobinas, ','coils, ')+'2 _I_′',CB,12.5)) if p==2 else '')+GC('ld',TH(0,0,t('dinamómetro','dynamometer'),None,12.5,'start'))
    if p==3:o+=GC('n1',TH(0,0,t('1 vuelta','1 turn'),NA,12.5))+GC('n2',TH(0,0,t('2 vueltas','2 turns'),NA,12.5))
    # visto desde arriba: la espira es una raya; su perpendicular forma alfa con B
    X,Y=270,94;q=GC('ra',''.join(F(X-66,y,X+68,y,AZ,1.3,6) for y in (Y-37,Y,Y+37)),'opacity=".6"')+T(X+68,Y-7,'_B_',AZ,14.5,'end')
    q+=PA('ej','',VI,1.6,'5 3')+GC('tn',TH(0,0,'normal',VI,12,'start'))+PA('es','',NA,4)+GC('l1',C(0,0,6.5,NA,1.8,FO)+Bc(0,0,2.4,NA))+GC('l2',C(0,0,6.5,NA,1.8,FO)+L(-4,-4,4,4,NA,1.7)+L(-4,4,4,-4,NA,1.7))
    q+=PA('an','',None,1.4)+GC('tl',TH(0,0,'_α_',None,15))+FL('f1',0,0,0,-26,RO,2.6,9)+FL('f2',0,0,0,26,RO,2.6,9)+GC('g1',TH(0,0,t('fuerza','force'),RO,12,'end'))+GC('g2',TH(0,0,t('fuerza','force'),RO,12,'end'))
    q+=T(X+1,Y+72,t('la espira, desde arriba','the loop, from above'),None,12.5)+T(X-66,Y+96,t('par, _T_','torque, _T_'),NJ,13,'start')+B(X-2,Y+85,70,13,GR,3,.18)+'<rect class="ba" x="%s" y="%s" width="40" height="13" rx="3" fill="%s"/>'%(f(X-2),f(Y+85),NJ)
    o+=GC('pd',q)
    s=svg(344,196,o,t('Una espira, que es un aro de hilo, cuelga de un dinamómetro entre dos bobinas grandes. Por la espira pasa una corriente I, y las bobinas crean un campo magnético B que la atraviesa. Las fuerzas del campo sobre sus dos lados son opuestas y forman un par T, que la hace girar; el dinamómetro hace un par igual y opuesto. A la derecha, la espira vista desde arriba: alfa es el ángulo entre su perpendicular y el campo.','A loop, which is a ring of wire, hangs from a dynamometer between two large coils. A current I flows through the loop, and the coils create a magnetic field B that goes through it. The forces of the field on its two sides are opposite and form a torque T, which makes it turn; the dynamometer exerts an equal and opposite torque. On the right, the loop seen from above: alpha is the angle between its perpendicular and the field.'))
    u=[t('%s es máximo con %s&nbsp;=&nbsp;90° y se anula con %s&nbsp;=&nbsp;0, cuando la espira queda perpendicular a %s.','%s is greatest with %s&nbsp;=&nbsp;90° and vanishes with %s&nbsp;=&nbsp;0, when the loop is perpendicular to %s.')%(it('T'),it('α'),it('α'),it('B')),
       t('Con el doble de corriente en las bobinas, %s, el campo es el doble, y el par, también.','With twice the current in the coils, %s, the field is twice as large, and so is the torque.')%(it('I')+'′'),
       t('Con el doble de vueltas en la espira, las fuerzas son el doble, y el par, también.','With twice the turns in the loop, the forces are twice as large, and so is the torque.'),
       t('Con más diámetro, las fuerzas son mayores y actúan más lejos del centro de la espira. El par crece mucho.','With a larger diameter, the forces are greater and act farther from the centre of the loop. The torque grows a lot.')]
    return FIG(s,'mo%d'%p,[t('La espira es un aro de hilo, de una o varias vueltas. Cuelga entre dos bobinas grandes, que crean un campo, %s, y por ella pasa una corriente, %s.','The loop is a ring of wire, with one or more turns. It hangs between two large coils, which create a field, %s, and a current, %s, flows through it.')%(it('B'),it('I')),
      t('El campo empuja los dos lados de la espira en sentidos contrarios. Esas fuerzas forman un par, %s, que la hace girar.','The field pushes the two sides of the loop in opposite directions. Those forces form a torque, %s, which makes it turn.')%it('T'),
      t('El dinamómetro devuelve la espira a su sitio con un par igual y opuesto, %s por %s, y así mide %s.','The dynamometer brings the loop back to its place with an equal and opposite torque, %s times %s, and so measures %s.')%(it('F'),it('R'),it('T')),u[p-1]],0)
# ejes: x, el de las bobinas; y, hacia arriba; z, hacia quien mira. Con la mirada girada az y levantada el
def per(az,el,S,X,Y):
    a,b,c,e=math.cos(az),math.sin(az),math.cos(el),math.sin(el)
    g=lambda p:(X+S*(p[0]*a-p[2]*b),Y+S*(p[0]*b*e-p[1]*c+p[2]*a*e));g.d=lambda p:p[0]*b*c+p[1]*e+p[2]*a*c;return g
def fun(en):
    t=lambda a,b:b if en else a;rad=math.radians;g=per(rad(-13),rad(31),92,172,108);AL=rad(50);r=.52;XB,RB=1.42,.80
    n=(math.cos(AL),0,-math.sin(AL));u=(math.sin(AL),0,math.cos(AL)) # la normal, y el diámetro horizontal
    ring=lambda q,k=0:(u[0]*r*math.sin(q)+n[0]*k,r*math.cos(q),u[2]*r*math.sin(q)+n[2]*k)
    o=''
    def aro(x,s):
        q='';v=0
        for i in range(91):
            h=rad(i*4-90);p=(x,RB*math.cos(h),RB*math.sin(h))
            if s*g.d(p)<0:v=0;continue
            q+=('L' if v else 'M')+'%s %s'%tuple(f(w) for w in g(p));v=1
        return q
    fl=lambda a,b,c,w=2,s=8:F(*g(a),*g(b),c,w,s)
    for x in (-XB,XB):o+=D(aro(x,-1),CB,6,op=.62)
    o+=fl((-1.02,.66,0),(1.02,.66,0),AZ,1.6,7)
    o+=L(*g((0,1.10,0)),*g((0,r,0)),None,1.8)
    # la normal sale por detrás de la espira
    o+=L(*g((0,0,0)),*g(tuple(w*1.02 for w in n)),VI,1.7,'5 3')
    o+=P([g(ring(rad(i*6))) for i in range(60)],None,0,NA,True).replace('stroke="currentColor"','stroke="none"').replace('fill="%s"'%NA,'fill="%s" fill-opacity=".15"'%NA)
    for k in (-.055,0,.055):o+=P([g(ring(rad(i*6),k)) for i in range(60)],NA,2,'none',True)
    o+=fl((-1.02,0,0),(1.10,0,0),AZ,2.4,9)
    a=[g((.31*math.cos(AL*i/14),0,-.31*math.sin(AL*i/14))) for i in range(15)];o+=P(a,None,1.5)+V(*a[-1],math.atan2(a[-1][1]-a[-2][1],a[-1][0]-a[-2][0]),None,7)
    for q in (-62,118):
        x,y=g(ring(rad(q),.055));x2,y2=g(ring(rad(q+4),.055));o+=V(x+(x2-x)*.7,y+(y2-y)*.7,math.atan2(y2-y,x2-x),NA,10)
    # el par, alrededor del eje del que cuelga
    h=[g((.30*math.cos(rad(w)),.84,.30*math.sin(rad(w)))) for w in range(-35,206,6)];o+=P(h[:-1],NJ,2.8)+V(*h[-1],math.atan2(h[-1][1]-h[-3][1],h[-1][0]-h[-3][0]),NJ,10)
    c1,c2=(g((w*u[0]*r,-r-.13,w*u[2]*r)) for w in (-1,1)) # el diámetro, debajo
    for x in (-XB,XB):o+=D(aro(x,1),CB,6)
    o+=K(*c1,*c2,'_d_',None,-3,17,s=13)
    tx=lambda p,dx,dy,s,c,z,a:TH(g(p)[0]+dx,g(p)[1]+dy,s,c,z,a)
    o+=tx((1.10,0,0),4,-7,'_B_',AZ,15,'end')+tx(tuple(w*1.02 for w in n),5,2,'normal',VI,12.5,'start')+tx((.42*math.cos(AL*.5),0,-.42*math.sin(AL*.5)),1,4,'_α_',None,15.5,'middle')
    o+=tx(ring(rad(-62),.055),-9,-2,'_I_',NA,15,'end')+tx(tuple(-.20*w for w in u),-4,18,'_A_',NA,16.5,'middle')+tx((.30,.84,0),10,3,t('par, _T_','torque, _T_'),NJ,13.5,'start')
    x,y=g((XB,-RB,0));o+=T(x-2,y+23,t('bobinas, ','coils, ')+'_I_′',CB,13)
    x,y=g(ring(rad(104),0));o+=L(x+6,y+2,x+13,y+4,NA,1.1)+TH(x+15,y+9,t('_n_ vueltas','_n_ turns'),NA,13,'start')
    return svg(344,200,o,t('La espira, colgada entre las dos bobinas, con las letras de la ecuación. Las bobinas, con una corriente I prima, crean el campo B, que va de una a otra. La espira tiene n vueltas, un diámetro d y un área A, y por ella pasa una corriente I. Su normal, la perpendicular a su plano, forma un ángulo alfa con el campo. El par T actúa alrededor del eje vertical del que cuelga y tiende a llevar la normal hacia el campo.','The loop, hanging between the two coils, with the letters of the equation. The coils, with a current I prime, create the field B, which goes from one to the other. The loop has n turns, a diameter d and an area A, and a current I flows through it. Its normal, the perpendicular to its plane, makes an angle alpha with the field. The torque T acts about the vertical axis from which the loop hangs and tends to bring the normal towards the field.'))
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2),'p3':lambda en:d(en,3),'p4':lambda en:d(en,4),'fun':fun}
# el primer párrafo es el mismo en las cuatro partes; el segundo dice lo que se cambia
ES1='Las dos fuerzas son iguales y opuestas. Por eso no desplazan la espira, pero la giran hasta que su plano queda perpendicular al campo.'
EN1='The two forces are equal and opposite. That is why they do not move the loop, but they turn it until its plane is perpendicular to the field.'
ES2='Las bobinas son de Helmholtz, y las recorre una corriente, <i>I</i>′. En esta parte se cambia '
EN2='The coils are Helmholtz coils, and a current, <i>I</i>′, flows through them. In this part '
EXP=[('pp pp%d'%(i+1),'p%d'%(i+1) if i else '',[ES1,ES2+a],[EN1,EN2+b]) for i,(a,b) in enumerate([('el ángulo de la espira, <i>α</i>.','the angle of the loop, <i>α</i>, is changed.'),('la corriente de las bobinas, <i>I</i>′, y con ella el campo.','the current of the coils, <i>I</i>′, is changed, and with it the field.'),('el número de vueltas de la espira.','the number of turns of the loop is changed.'),('el diámetro de la espira.','the diameter of the loop is changed.')])]
