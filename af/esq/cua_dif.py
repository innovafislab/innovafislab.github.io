# Difracción de electrones: un haz atraviesa grafito y en la pantalla del tubo salen dos anillos
# Hasta el 28 dic 2026 el dibujo solo tenía el tubo y los dos anillos: no se veían los planos de átomos, que son lo que se mide. Lo mueve af/cua-dif/ddb.js: .ele, los electrones; .ond, la onda de cada uno; .sbe, la flecha de la tensión; .red, los átomos, que giran; .f1 y .f2, las dos familias de planos y su cota; .t1 y .t2, sus nombres; .t3, los dos, en la viñeta final; .c1 y .c2, los rayos; .a1 y .a2, los dos trozos de cada anillo; .p1 y .p2, los puntos que lo pintan; .D1 y .D2, sus cotas
from mov import *
CAR='cua-dif'
VI='#7d6fb3';AN='#6fe39a'
# en DDB (ddb.js), los mismos números: altura del haz, grafito, pantalla, centro de lo que se ve de frente, radios de los dos anillos, centro y radio de la lente
Y,XG,XS,XC,R1,R2,XL,YL,RL=66,122,206,288,36,20.8,92,147,36
xs=lambda h:XS+16*math.sqrt(1-(h/48)**2) # la pantalla es curva
def d(en):
    t=lambda a,b:b if en else a;o=''
    # el tubo, con el filamento, el ánodo y el grafito
    o+=D('M20 %sh112q18 0 28 -12q18 -18 38 -18h8a16 48 0 0 1 0 96h-8q-20 0 -38 -18q-10 -12 -28 -12h-112q-8 0 -8 -8v-20q0 -8 8 -8Z'%(Y-18),GR,1.6)
    o+=P([(30,Y-10),(36,Y-5),(30,Y),(36,Y+5),(30,Y+10)],RO,2)+T(35,Y+33,t('filamento','filament'),None,12.5)
    o+=L(72,Y-13,72,Y-5,None,3.4)+L(72,Y+5,72,Y+13,None,3.4)
    o+=P([(33,Y-14),(33,28),(48,28)],None,1.5)+P([(72,Y-14),(72,28),(58,28)],None,1.5)+L(49,20,49,36,None,1.7)+L(56,24,56,32,None,4)+T(52,14,'_U_~{A}',None,13)+GC('sbe',F(70,15,70,3,None,1.8,7),'style="visibility:hidden"')
    o+=GC('ele',''.join(Bc(x,Y,2.4,AZ) for x in (42,51,64)))+PA('ond',ON(76,Y,117,Y,5,4),AZ,1.8)
    o+=B(XG-3,Y-13,6,26,'currentColor',1)+L(XG,6,XG,Y-17,GR,1,'2 3')+L(XS+16,6,XS+16,Y-22,GR,1,'2 3')+K(XG,9,XS+16,9,'',None)+T(XG+44,24.5,'_L_',None,13)+T(78,42,t('ánodo','anode'),None,12.5,'start')
    # del grafito a la pantalla
    o+=L(XG+4,Y,XS+15,Y,AZ,1.3,None,.8)
    for k,r,c in ((1,R1,NA),(2,R2,VI)):o+=PA('c%d'%k,'M%s %sL%s %sM%s %sL%s %s'%(XG+4,Y,f(xs(r)),f(Y-r),XG+4,Y,f(xs(r)),f(Y+r)),c,1.6)
    # la pantalla, de frente
    o+=C(XC,Y,46,GR,1,'#10201a')+Bc(XC,Y,4,'#d9ffe6')+T(XC,14,t('pantalla, de frente','screen, front view'),None,12.5)
    for k,r in ((1,R1),(2,R2)):
        o+=PA('a%d'%k,'M%s %sA%s %s 0 0 1 %s %sA%s %s 0 0 1 %s %s'%(XC,f(Y-r),r,r,XC,f(Y+r),r,r,XC,f(Y-r)),AN,3.4)+GC('pz%d'%k,Bc(0,0,4.2,'#eafff1')+Bc(0,0,4.2,'#eafff1'),'style="visibility:hidden"')
    for k,r,y,c in ((1,R1,127,NA),(2,R2,155,VI)):
        o+=GC('D%d'%k,L(XC-r,Y+3,XC-r,y+4,c,1,'2 3')+L(XC+r,Y+3,XC+r,y+4,c,1,'2 3')+K(XC-r,y,XC+r,y,'',c)+T(XC,y+17,'_D_~{%d}'%k,c,13))
    # la lente: los átomos del grafito. a, 246 pm, son 28 puntos; hay átomos en filas a 123 pm, y las cadenas en zigzag están a 213 pm
    o+=P([(XG-3,Y+14),(XL-31,YL-19)],GR,1,op=.8)+P([(XG+3,Y+14),(XL+33,YL-15)],GR,1,op=.8)
    a=28;cc=a/math.sqrt(3);at=[];en_=[]
    for m in range(-3,4):
        for n in range(-3,4):
            for x,y in ((0,0),(cc,0),(1.5*cc,a/2),(2.5*cc,a/2)):at.append((x+3*cc*m-1.25*cc,y+a*n))
            x0,y0=3*cc*m-1.25*cc,a*n;en_+=[(x0,y0,x0+cc,y0),(x0+cc,y0,x0+1.5*cc,y0+a/2),(x0+cc,y0,x0+1.5*cc,y0-a/2),(x0+1.5*cc,y0+a/2,x0+2.5*cc,y0+a/2),(x0+2.5*cc,y0+a/2,x0+3*cc,y0),(x0+2.5*cc,y0+a/2,x0+3*cc,y0+a)]
    q='<path d="%s" stroke="%s" stroke-width="1.2" fill="none"/>'%(''.join('M%s %sL%s %s'%tuple(map(f,e)) for e in en_ if min(math.hypot(e[0],e[1]),math.hypot(e[2],e[3]))<RL+6),GR)
    q+=''.join('<circle cx="%s" cy="%s" r="2.3"/>'%(f(x),f(y)) for x,y in at if math.hypot(x,y)<RL+4)
    h=a/2;v=1.5*cc;ct=lambda x1,y1,x2,y2,c:L(x1,y1,x2,y2,c,1.7)+V(x1,y1,math.atan2(y1-y2,x1-x2),c,5.5)+V(x2,y2,math.atan2(y2-y1,x2-x1),c,5.5)
    f1=''.join(L(-40,h*k,40,h*k,NA,1.9) for k in range(-2,3))+ct(0,0,0,h,NA)
    f2=''.join(L(v*k,-40,v*k,40,VI,1.9) for k in range(-1,2))+ct(0,h/2,v,h/2,VI)
    o+='<defs><clipPath id="ddl"><circle cx="%s" cy="%s" r="%s"/></clipPath></defs><g clip-path="url(#ddl)"><g class="red" transform="translate(%s %s)" fill="currentColor">%s%s%s</g></g>'%(XL,YL,RL,XL,YL,q,GC('f1',f1),GC('f2',f2,'style="visibility:hidden"'))+C(XL,YL,RL,GR,1.6)
    x=XL+RL+9;o+=T(x,YL-13,t('átomos del grafito','graphite atoms'),None,12.5,'start')
    for k,c in ((1,NA),(2,VI)):o+=GC('t%d'%k,T(x,YL+5,t('planos separados','planes separated by'),c,12.5,'start')+T(x,YL+22,t('una distancia ','a distance ')+'_d_~{%d}'%k,c,12.5,'start'),'' if k==1 else 'style="visibility:hidden"')
    o+=GC('t3',T(x,YL+5,'_d_~{1}, '+t('el anillo de fuera','the outer ring'),NA,12.5,'start')+T(x,YL+22,'_d_~{2}, '+t('el de dentro','the inner one'),VI,12.5,'start'),'style="visibility:hidden"')
    s=svg(344,186,o,t('Dentro de un tubo sin aire, un filamento suelta electrones, una tensión los acelera y atraviesan una lámina de grafito. En la pantalla dibujan dos anillos. Los planos de átomos separados una distancia d1 dan el anillo de fuera, de diámetro D1, y los separados una distancia d2, mayor, el de dentro, de diámetro D2.','Inside a tube without air, a filament releases electrons, a voltage accelerates them and they go through a graphite foil. On the screen they draw two rings. The planes of atoms a distance d1 apart give the outer ring, of diameter D1, and those a larger distance d2 apart, the inner one, of diameter D2.'))
    i=lambda a,b:'<i>%s</i><sub>%s</sub>'%(a,b)
    return FIG(s,'ddb',[t('La tensión %s acelera los electrones, y cada uno viaja como una onda hacia el grafito.','The voltage %s accelerates the electrons, and each one travels as a wave towards the graphite.')%i('U','A'),
      t('Los planos de átomos separados %s desvían la onda. Con cristales girados al azar sale el anillo de fuera.','The planes of atoms %s apart deflect the wave. With crystals turned at random, the outer ring appears.')%i('d','1'),
      t('Los planos separados %s, una distancia mayor, la desvían menos y forman el anillo de dentro.','The planes %s apart, a larger distance, deflect it less and form the inner ring.')%i('d','2'),
      t('Con más tensión %s, la onda es más corta y se desvía menos. Los anillos se cierran.','With a higher voltage %s, the wave is shorter and is deflected less. The rings close.')%i('U','A')],1)
DIB={'':d}
EXP=[('','',['Un filamento caliente emite electrones, y una tensión, <i>U</i><sub>A</sub>, los acelera hacia una lámina muy fina de grafito. Si fueran solo partículas, al otro lado se vería una mancha. Lo que se ve son dos anillos, como los que da una onda al difractarse. Es lo que predijo de Broglie, que cada electrón lleva asociada una onda, más corta cuanto mayor es su cantidad de movimiento.',
  'Los átomos del grafito forman planos muy juntos, que difractan esa onda como las líneas de una red difractan la luz. La lámina tiene muchos cristales orientados al azar, y por eso cada distancia entre planos da un anillo completo. Del diámetro de los anillos se obtienen la longitud de onda de los electrones y la distancia entre los planos.'],
  ['A hot filament emits electrons, and a voltage, <i>U</i><sub>A</sub>, accelerates them towards a very thin sheet of graphite. If they were only particles, a blurred spot would be seen on the other side. What is seen is two rings, like those a wave gives when it is diffracted. That is what de Broglie predicted, that each electron has a wave associated with it, shorter the greater its momentum.',
  'The atoms of the graphite form planes very close together, which diffract that wave as the lines of a grating diffract light. The sheet has many crystals oriented at random, and so each distance between planes gives a complete ring. The diameter of the rings gives the wavelength of the electrons and the distance between the planes.'])]
