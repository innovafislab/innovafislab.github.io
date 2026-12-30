# Borrador cuántico: el interferómetro visto desde arriba, y lo que se ve en la pantalla en cada caso. La página es suelta: la guía se le pone con cua-bor/guia.py
# Lo mueve af/cua-bor/bdb.js. .f0, el fotón antes de partirse y después de juntarse, con sus marcas; .f1 y .f2, por cada camino; .po2 y .po3, los polarizadores que cambian (p1 y p2 son, en la página, las clases de las dos partes); .pts, los puntos de la pantalla; .rot, los rótulos de cada caso
from mov import *
import random
CAR='cua-bor'
OR='#dd8a2b' # el camino de P1 y M4, naranja como en «Visualizar la luz»
# en BDB (bdb.js), los mismos números: alturas de los dos caminos, divisores, pantalla y centro de lo que se ve
Y1,Y2,X1,X2,XS,XV,YV,HV=134,56,88,196,256,304,56,36
def puntos(n,anillos,sem=7):
    r=random.Random(sem);o=[]
    while len(o)<n:
        x,y=r.uniform(-HV+2,HV-2),r.uniform(-HV+2,HV-2);d2=x*x+y*y;p=math.exp(-d2/700)*(math.cos(math.pi/2*d2/135)**2 if anillos else .5)
        if r.random()<p:o.append('M%s %sh.01'%(f(XV+x),f(YV+y)))
    return ''.join(o)
def d(en):
    t=lambda a,b:b if en else a;o='';q=11
    # el haz: entra por abajo a la izquierda y se parte en dos caminos
    o+=R(3,Y1-13,43,26,None,1.7,'none',4)+T(24.5,Y1+4.5,t('láser','laser'),None,12.5)+L(46,Y1,X1,Y1,RO,2,None,.6)
    o+=P([(X1,Y1),(X2,Y1),(X2,Y2)],OR,2,op=.75)+P([(X1,Y1),(X1,Y2),(X2,Y2)],AZ,2,op=.6)+L(X2,Y2,XS,Y2,RO,2,None,.6)
    # divisores y espejos, a 45 grados
    o+=L(X1-q,Y1+q,X1+q,Y1-q,None,2.2,'4 2.5')+L(X2-q,Y2+q,X2+q,Y2-q,None,2.2,'4 2.5')+L(X1-q,Y2+q,X1+q,Y2-q,None,4)+L(X2-q,Y1+q,X2+q,Y1-q,None,4)
    o+=T(X1-2,Y1+27,t('divisor BS1','splitter BS1'),None,12.5)+T(X2+2,Y2-17,t('divisor BS2','splitter BS2'),None,12.5)+T(X1-6,Y2-17,t('espejo M3','mirror M3'),None,12.5)+T(X2+4,Y1+27,t('espejo M4','mirror M4'),None,12.5)
    # los polarizadores, de frente: la raya es la dirección que dejan pasar
    pol=lambda x,y,g,k,c='',ex='',dy=26:'<g%s%s>'%(' class="%s"'%c if c else '',ex)+C(x,y,10.5,VE,1.8,'#fff')+'<g class="eje" transform="translate(%s %s) rotate(%s)">%s</g>'%(f(x),f(y),f(g),L(-7.5,0,7.5,0,VE,2.4))+T(x,y+dy,k,VE,12.5)+'</g>'
    o+=pol(142,Y1,90,t('polarizador P1','polariser P1'),dy=-17)+pol(142,Y2,90,t('polarizador P2','polariser P2'),'po2')+pol(228,Y2,-45,'P3','po3',' opacity="0"')
    # pantalla y lo que se ve en ella
    o+=L(XS,Y2-26,XS,Y2+26,None,3.4)+T(XV,14,t('pantalla SC1','screen SC1'),None,12.5)+B(XV-HV,YV-HV,2*HV,2*HV,'#1a1213',3)+PA('pts',puntos(900,1),'#ff6a5c',1.5)
    o+=GC('rot',''.join('<g%s>%s</g>'%('' if i==0 else ' style="visibility:hidden"',T(XV,111,a,None,12.5)+(T(XV,128,b,None,12.5) if b else '')) for i,(a,b) in enumerate((('P1 ∥ P2',''),('P1 ⊥ P2',''),('P1 ⊥ P2',t('y P3 a 45°','and P3 at 45°'))))))
    # el fotón
    fo=lambda k,c,b,ex='':GC(k,b+Bc(0,0,4.4,c),'opacity="0"'+ex)
    o+=fo('f1',OR,GC('mk',L(0,-10,0,10,OR,2.6)))+fo('f2',AZ,GC('mk',L(0,-10,0,10,AZ,2.6)))+fo('f0',RO,GC('m1',L(0,-10,0,10,OR,2.6))+GC('m2',L(0,-10,0,10,AZ,2.6))+GC('m3',L(-7,7,7,-7,RO,2.6)))
    s=svg(344,166,o,t('Visto desde arriba: la luz de un láser se reparte en BS1 entre dos caminos, cada uno con un espejo y un polarizador, se junta en BS2 y llega a la pantalla. Con P1 y P2 paralelos se ven anillos; perpendiculares, una mancha sin anillos; si además se pone P3 a 45 grados, los anillos vuelven.','Seen from above: the light of a laser is shared at BS1 between two paths, each with a mirror and a polariser, is brought together at BS2 and reaches the screen. With P1 and P2 parallel, rings are seen; perpendicular, a spot without rings; if P3 is also placed at 45 degrees, the rings come back.'))
    return FIG(s,'bdb',[t('Con P1 y P2 paralelos, cada fotón está en una superposición de los dos caminos, y hay anillos.','With P1 and P2 parallel, each photon is in a superposition of the two paths, and there are rings.'),
      t('Con P1 y P2 perpendiculares, la polarización del fotón revela su camino, y no hay anillos.','With P1 and P2 perpendicular, the polarisation of the photon reveals its path, and there are no rings.'),
      t('P3, a 45° de los otros dos, borra esa información, y los anillos vuelven a verse.','P3, at 45° to the other two, erases that information, and the rings are seen again.')],0)
DIB={'':d}
EXP=[('','',['Un divisor de haz, BS1, reparte la luz de un láser entre dos caminos, y otro divisor, BS2, vuelve a unirlos. En la pantalla, las ondas que llegan por los dos caminos interfieren y forman anillos. La interferencia se produce fotón a fotón, porque cada fotón está en una superposición de los dos caminos.',
  'El experimento consiste en marcar los dos caminos con dos polarizadores, P1 y P2, para saber por cuál ha ido cada fotón, y en borrar después esa marca con un tercero, P3.'],
  ['A beam splitter, BS1, shares the light of a laser between two paths, and another beam splitter, BS2, joins them again. On the screen, the waves that arrive by the two paths interfere and form rings. The interference takes place photon by photon, because each photon is in a superposition of the two paths.',
  'The experiment consists in marking the two paths with two polarisers, P1 and P2, to know which one each photon has taken, and then in erasing that mark with a third one, P3.'])]
