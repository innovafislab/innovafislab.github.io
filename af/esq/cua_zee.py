# Efecto Zeeman: los niveles del cadmio sin campo y con él, la lámina que separa las tres líneas y los anillos
# El profesor, 28 dic 2026, 14:04: «yo tengo que salir del primer párrafo sabiendo qué es el efecto Zeeman. Y qué son los anillos y por qué pasamos de 1 a 3 cuando metemos un campo magnético […] como una píldora súper concentrada de explicación»
from esq import *
def zee(en):
    t=lambda a,b:b if en else a;o='';ye,yp,k=56,130,9.5
    niv=lambda x0,x1,y:L(x0,y,x1,y,None,1.9)
    # niveles: sin campo, uno arriba y otro abajo; con campo, cinco y tres
    o+=niv(24,54,ye)+niv(24,54,yp)+T(20,ye+4,'^{1}D~{2}',None,13,'end')+T(20,yp+4,'^{1}P~{1}',None,13,'end')
    for m in range(-2,3):o+=L(54,ye,74,ye-m*k,GR,1,'2 2.5')+niv(74,150,ye-m*k)
    for m in range(-1,2):o+=L(54,yp,74,yp-m*k,GR,1,'2 2.5')+niv(74,150,yp-m*k)
    o+=F(39,ye,39,yp,RO,2.2,8)
    # las nueve transiciones permitidas, en tres grupos con la misma energía cada uno (el profesor, 28 dic 2026, 14:48, entendió que solo había tres)
    for i,d in enumerate((1,0,-1)):
        for j,m in enumerate((1,0,-1)):x=80+i*26.5+j*5.7;o+=F(x,ye-(m+d)*k,x,yp-m*k,RO,1.5,5.5)
    o+=Ke(157,ye-2*k,157,ye-k,'_μ_~{B}_B_~{ext}',163,ye-k-1,NA,11,'start')
    o+=T(82,164,t('niveles de energía','energy levels'),None,12.5,'middle')
    # la lámina: reflexiones múltiples
    x0,x1=184,204;o+=B(x0,72,x1-x0,48,AZ,1,.20)+L(x0,72,x0,120,None,2.4)+L(x1,72,x1,120,None,2.4)+L(160,112,x0,108,RO,1.6)
    p=[(x0,108)];y=108
    for i in range(6):y-=4.2;p.append((x1 if i%2==0 else x0,y))
    o+=P(p,RO,1.3)
    for i in (1,3,5):o+=F(x1,p[i][1],x1+16,p[i][1]-3.4,RO,1.3,5)
    o+=T(194,164,'Fabry-Perot',None,12.5)
    # los anillos: media imagen sin campo y media con él. Los de un triplete distan lo mismo en r²
    X,Y,W=285,88,56;o+='<clipPath id="zi"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath><clipPath id="zd"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath>'%(X-W,Y-W,W,2*W,X,Y-W,W,2*W)
    o+=R(X-W,Y-W,2*W,2*W,GR,1,'#1c1416',3)
    r=[22,38.5,50]
    o+='<g clip-path="url(#zi)">'+''.join(C(X,Y,q,'#ff5a50',2.4) for q in r)+'</g><g clip-path="url(#zd)">'
    for q in r:
        for s in (-1,0,1):o+=C(X,Y,math.sqrt(q*q+s*235),'#ff5a50',1.5)
    o+='</g>'+L(X,Y-W,X,Y+W,'#fff',1,None,.7)
    o+=T(X,164,t('lo que se ve','what is seen'),None,12.5)
    # con y sin campo, arriba, encima de cada columna (el profesor, 28 dic 2026, 14:30: «si está arriba […] se va a ver mejor», y «B ext»)
    for x in (38,X-W/2-1):o+=T(x,17,'_B_~{ext} = 0',AZ,13,'middle',True)
    for x in (112,X+W/2+3):o+=T(x,17,'_B_~{ext} ≠ 0',NA,13,'middle',True)
    return svg(344,168,o,t('Niveles de energía del cadmio. Sin campo hay una transición, de 1D2 a 1P1; con campo, el de arriba se desdobla en cinco y el de abajo en tres, y las nueve transiciones permitidas tienen solo tres energías. La luz se refleja dentro de una lámina y forma anillos: sin campo, uno por orden; con campo, tres.','Energy levels of cadmium. With no field there is one transition, from 1D2 to 1P1; with field, the upper one splits into five and the lower one into three, and the nine allowed transitions have only three energies. The light is reflected inside a plate and forms rings: with no field, one per order; with field, three.'))
DIB={'':zee}
CAR='cua-zee'
EXP=[('','',['La línea roja del cadmio (643,8&nbsp;nm) se emite cuando un electrón del átomo pasa del nivel <sup>1</sup>D<sub>2</sub> al <sup>1</sup>P<sub>1</sub>. Un campo magnético externo, <i>B</i><sub>ext</sub>, actúa sobre su momento magnético orbital y desdobla cada nivel en varios, separados una energía <i>μ</i><sub>B</sub><i>B</i><sub>ext</sub>. Las nueve transiciones permitidas entre ellos (Δ<i>m</i>&nbsp;=&nbsp;0,&nbsp;±1) solo tienen tres energías distintas, y la línea se divide en tres. Es el efecto Zeeman.',
 'Las tres difieren en una centésima de nanómetro. Para separarlas, la luz se refleja muchas veces dentro de una lámina de cuarzo, un interferómetro de Fabry-Perot, y solo sale en los ángulos en los que interfiere constructivamente. Cada ángulo se ve como un anillo y depende de la longitud de onda, y con campo hay tres anillos donde había uno.'],
 ['The red line of cadmium (643.8&nbsp;nm) is emitted when an electron of the atom goes from the <sup>1</sup>D<sub>2</sub> level to the <sup>1</sup>P<sub>1</sub> one. An external magnetic field, <i>B</i><sub>ext</sub>, acts on its orbital magnetic moment and splits each level into several, separated by an energy <i>μ</i><sub>B</sub><i>B</i><sub>ext</sub>. The nine allowed transitions between them (Δ<i>m</i>&nbsp;=&nbsp;0,&nbsp;±1) have only three different energies, and the line splits into three. This is the Zeeman effect.',
 'The three differ by a hundredth of a nanometre. To separate them, the light is reflected many times inside a quartz plate, a Fabry-Perot interferometer, and only comes out at the angles at which it interferes constructively. Each angle is seen as a ring and depends on the wavelength, and with the field there are three rings where there was one.'])]
