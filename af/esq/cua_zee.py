# Efecto Zeeman: los niveles del cadmio sin campo y con él, la lámina que separa las tres líneas y los anillos
# El profesor, 28 dic 2026, 14:04: «yo tengo que salir del primer párrafo sabiendo qué es el efecto Zeeman. Y qué son los anillos y por qué pasamos de 1 a 3 cuando metemos un campo magnético […] como una píldora súper concentrada de explicación»
from mov import *
# El profesor, 28 dic 2026, 15:05: «cuando yo cambie […] la cercanía del imán, también esa ilustración […] cambien los niveles de energía […] no hace falta que sea una separación real, simplemente que se vea la tendencia […] Agrupar para distinguir los 3 niveles con tonos de rojo». El dibujo lo mueve af/cua-zee/c.js (zeeLee, zeeDib) con lo que lleva escrito cada pieza:
# En movimiento (af/cua-zee/zdb.js, 29 dic 2026): primero, sin campo; el campo crece hasta el que hay en la práctica, y cada energía se sigue hasta su anillo; se para en el dibujo entero. .zi y .zd, lo de sin campo y lo de con campo; data-h, a cuál de las tres energías pertenece cada pieza (0, la mayor; 1, la de sin campo; 2, la menor)
#   data-z="c1 c2" (línea) o "c" (lo demás): cuánto baja cada extremo, o la pieza entera, por cada punto que crece la separación entre dos niveles, k; data-q="a b": radio de un anillo, raíz de a + b·(B/Bmáx); data-g="±1": rayo que gira hacia un lado o hacia el otro; data-p: 0, la línea central; 1, las otras dos, para que el polarizador las apague
# KM: separación con el campo más alto (1,2 T); K0: la del dibujo tal como sale, con el imán en 44 mm
KM=16;B0=.372;K0=KM*B0
MAS,CEN,MEN='#fb6868','#dc1f1f','#980f0f' # más energía, la de sin campo y menos energía. Los tres, rojos de verdad, claro, medio y oscuro (el profesor, 28 dic 2026, 16:07: «tonos, pero de rojo, no otro color», ni naranja ni violeta)
# el pie, una frase por renglón cuando no caben las dos en uno
def zee(en):
    t=lambda a,b:b if en else a;o='';ye,yp,k=66,150,K0;X0,X1=73,151
    n2=lambda v:('%.2f'%v).rstrip('0').rstrip('.')
    li=lambda x1,y1,x2,y2,c,w,z,d='':'<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s data-z="%s"/>'%(f(x1),n2(y1),f(x2),n2(y2),c,f(w),' stroke-dasharray="%s"'%d if d else '',z)
    niv=lambda x0,x1,y:L(x0,y,x1,y,None,1.9)
    # niveles: sin campo, uno arriba y otro abajo; con campo, cinco y tres
    ho=lambda s,h:s.replace('/>',' data-h="%d"/>'%h) # de qué energía es
    z0=niv(26,54,ye)+niv(26,54,yp);o+=T(22,ye+4,'^{1}D~{2}',None,13,'end')+T(22,yp+4,'^{1}P~{1}',None,13,'end');z1=''
    for y0,M in ((ye,2),(yp,1)):
        for m in range(-M,M+1):z1+=li(54,y0,X0,y0-m*k,GR,1,'0 %d'%-m,'2 2.5')+li(X0,y0-m*k,X1,y0-m*k,'currentColor',1.9,'%d %d'%(-m,-m))
    z0+=F(40,ye,40,yp,CEN,2.2,8)
    # las nueve transiciones permitidas, en tres grupos con la misma energía cada uno (el profesor, 14:48, entendió que solo había tres)
    for i,(d,c) in enumerate(((1,MAS),(0,CEN),(-1,MEN))):
        for j,m in enumerate((1,0,-1)):
            x=79.5+i*27+j*5.8;y1,y2=ye-(m+d)*k,yp-m*k;z1+=ho(li(x,y1,x,y2-4.4,c,1.6,'%d %d'%(-(m+d),-m))+V(x,y2,math.pi/2,c,5.5).replace('/>',' data-z="%d"/>'%-m),i)
    # la separación entre dos niveles
    z1+='<g data-z="-2">'+F(158,ye-2*k-11,158,ye-2*k,None,1.5,7)+'</g><g data-z="-1">'+F(158,ye-k+11,158,ye-k,None,1.5,7)+'</g><g data-z="-1.5">'+T(165,ye-1.5*k+5,'_μ_~{B}_B_~{ext}',None,13,'start',True)+'</g>'
    # la lámina: los tres colores entran juntos, se reflejan muchas veces y cada uno sale con un ángulo
    x0,x1=183,201;o+=B(x0,74,x1-x0,56,GR,1,.25)+L(x0,74,x0,130,None,2.4)+L(x1,74,x1,130,None,2.4)
    for h_,(q,c) in enumerate(((-1.5,MAS),(0,CEN),(1.5,MEN))):o+=ho(L(159,124+q,x0-1,117+q,c,1.6),h_)
    p=[(x0+1,117)];y=117
    for i in range(5):y-=4.2;p.append((x1-1 if i%2==0 else x0+1,y))
    o+=P(p,CEN,1.2);ex,ey=x1,p[-1][1]
    for g,c in ((1,MAS),(0,CEN),(-1,MEN)):
        o+='<g data-g="%d" data-c="%s %s" transform="rotate(%s %s %s)">'%(g,f(ex),n2(ey),n2(-20-g*24*B0),f(ex),n2(ey))+ho(F(ex+1,ey,ex+24,ey,c,1.5,5.5),1-g)+'</g>'
    # los anillos: media imagen sin campo y media con él. Los de un triplete distan lo mismo en r²; más energía, anillo más grande
    X,Y,W=283.6,97,59;o+='<clipPath id="zi"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath><clipPath id="zd"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath>'%(X-W,Y-W,W,2*W,X,Y-W,W,2*W)
    o+=R(X-W,Y-W,2*W,2*W,GR,1,'#170f12',3)
    r=[27.4,48.1];o+='<g class="zi" clip-path="url(#zi)">'+''.join(C(X,Y,q,CEN,2.8) for q in r)+'</g><g class="zd" clip-path="url(#zd)">'
    for q in r:
        for g,c in ((-1,MEN),(1,MAS),(0,CEN)):o+=ho(C(X,Y,math.sqrt(q*q+g*621*B0),c,2).replace('/>',' data-q="%s %d" data-p="%d"/>'%(n2(q*q),g*621,abs(g))),1-g)
    o+='</g>'+L(X,Y-W,X,Y+W,'#fff',1,None,.7)
    # con y sin campo, arriba, encima de cada columna (el profesor, 28 dic 2026, 14:30: «si está arriba […] se va a ver mejor», y «B ext»; 16:17, en azul las dos, como el campo en «Visualizar campo», y μB·Bext, en negro y en negrita); qué es cada dibujo, debajo
    # una raya entre los dos rótulos (el profesor, 28 dic 2026, 20:08: «separar por una barra vertical […] porque si no parece que están muy juntas»); en la imagen es la misma que separa sus dos mitades
    z0+=T(38,17,'_B_~{ext} = 0',AZ,13,'middle',True)+T(X-8,17,'_B_~{ext} = 0',AZ,13,'end',True);z1+=T(113,17,'_B_~{ext} ≠ 0',AZ,13,'middle',True)+T(X+8,17,'_B_~{ext} ≠ 0',AZ,13,'start',True)
    o+=L(75.7,4,75.7,23,GR,1.3)+L(X,4,X,Y-W,GR,1.3)+GC('zi',z0)+GC('zd',z1)
    o+=T(88,186,t('niveles de energía','energy levels'),None,12.5)+T(187,186,'Fabry-Perot',None,12.5)+T(X,186,t('en la cámara','camera image'),None,12.5)
    q=svg(344,191,o,t('Niveles de energía del cadmio. Sin campo hay una transición, de 1D2 a 1P1; con campo, el de arriba se desdobla en cinco y el de abajo en tres, y las nueve transiciones permitidas tienen solo tres energías. La luz se refleja dentro de una lámina y forma anillos: sin campo, uno por orden; con campo, tres, más separados cuanto mayor es el campo.','Energy levels of cadmium. With no field there is one transition, from 1D2 to 1P1; with field, the upper one splits into five and the lower one into three, and the nine allowed transitions have only three energies. The light is reflected inside a plate and forms rings: with no field, one per order; with field, three, further apart the stronger the field.'))
    return FIG(q.replace('<svg ','<svg class="zee" data-k="%s" data-m="%s" '%(n2(K0),KM),1),'zef',[t('Sin campo magnético, la luz del cadmio tiene una sola energía y forma anillos sencillos.','With no magnetic field, the light of cadmium has a single energy and forms single rings.'),
      t('Al crecer el campo, cada nivel se separa en varios, y la luz pasa a tener tres energías.','As the field grows, each level splits into several, and the light comes to have three energies.'),
      t('Cada energía sale de la lámina de Fabry-Perot con un ángulo distinto y forma su propio anillo.','Each energy comes out of the Fabry-Perot plate at a different angle and forms its own ring.'),
      t('Un tono de rojo para cada energía. Al mover el imán, el dibujo cambia con él.','One shade of red for each energy. As the magnet is moved, the drawing changes with it.')],3)
DIB={'':zee}
CAR='cua-zee'
EXP=[('','',['La línea roja del cadmio (643,8&nbsp;nm) se emite cuando un electrón del átomo pasa del nivel <sup>1</sup>D<sub>2</sub> al <sup>1</sup>P<sub>1</sub>. Un campo magnético externo, <i>B</i><sub>ext</sub>, actúa sobre su momento magnético orbital y desdobla cada nivel en varios, separados una energía <i>μ</i><sub>B</sub><i>B</i><sub>ext</sub>. Las nueve transiciones permitidas entre ellos (Δ<i>m</i>&nbsp;=&nbsp;0,&nbsp;±1) solo tienen tres energías distintas, y la línea se divide en tres. Es el efecto Zeeman.',
 'Las tres líneas difieren en una centésima de nanómetro. Para separarlas, la luz se refleja muchas veces dentro de una lámina de cuarzo, un interferómetro de Fabry-Perot, y solo sale en los ángulos en los que interfiere constructivamente. Cada ángulo se ve como un anillo y depende de la longitud de onda, y con campo hay tres anillos donde había uno.'],
 ['The red line of cadmium (643.8&nbsp;nm) is emitted when an electron of the atom goes from the <sup>1</sup>D<sub>2</sub> level to the <sup>1</sup>P<sub>1</sub> one. An external magnetic field, <i>B</i><sub>ext</sub>, acts on its orbital magnetic moment and splits each level into several, separated by an energy <i>μ</i><sub>B</sub><i>B</i><sub>ext</sub>. The nine allowed transitions between them (Δ<i>m</i>&nbsp;=&nbsp;0,&nbsp;±1) have only three different energies, and the line splits into three. This is the Zeeman effect.',
 'The three lines differ by a hundredth of a nanometre. To separate them, the light is reflected many times inside a quartz plate, a Fabry-Perot interferometer, and only comes out at the angles at which it interferes constructively. Each angle is seen as a ring and depends on the wavelength, and with the field there are three rings where there was one.'])]
