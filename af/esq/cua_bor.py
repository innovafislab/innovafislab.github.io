# Borrador cuántico: el interferómetro visto desde arriba, y lo que se ve en la pantalla en cada caso. La página es suelta: la guía se le pone con cua-bor/guia.py
from esq import *
CAR='cua-bor'
def d(en):
    t=lambda a,b:b if en else a;o='';y1,y2=128,56;x1,x2=108,206;AZL='#3f86c9'
    # el haz: entra por abajo a la izquierda y se parte en dos caminos
    o+=R(4,y1-13,46,26,None,1.7,'none',4)+T(27,y1+5,t('láser','laser'),None,12.5)+L(50,y1,x1,y1,RO,2.4)
    o+=P([(x1,y1),(x2,y1),(x2,y2+4)],NA,2.2)+V(158,y1,0,NA,8)+V(x2,y2+30,-math.pi/2,NA,8)
    o+=P([(x1,y1),(x1,y2),(x2,y2)],AZL,2.2)+V(x1,y2+34,-math.pi/2,AZL,8)+V(142,y2,0,AZL,8)
    o+=F(x2,y2,286,y2,RO,2.4,8)
    # divisores y espejos, a 45 grados
    q=11
    o+=L(x1-q,y1+q,x1+q,y1-q,None,2.2,'4 2.5')+L(x2-q,y2+q,x2+q,y2-q,None,2.2,'4 2.5')
    o+=L(x1-q,y2+q,x1+q,y2-q,None,4)+L(x2-q,y1+q,x2+q,y1-q,None,4)
    o+=T(x1-4,y1+27,'BS1',None,12.5)+T(x2+4,y2-17,'BS2',None,12.5)+T(x1-6,y2-17,t('espejo M3','mirror M3'),None,12.5)+T(x2+4,y1+27,'M4',None,12.5)
    # polarizadores
    for x,y,k in ((172,y1,'P1'),(168,y2,'P2'),(246,y2,'P3')):o+=E(x,y,4,13,VE,2,'none')+T(x,y+27 if k!='P1' else y+27,k,VE,12.5)
    # pantalla
    o+=L(292,y2-26,292,y2+26,None,3.4)+T(296,y2-33,t('pantalla SC1','screen SC1'),None,12.5)
    # lo que se ve
    for X,a in ((246,1),(298,0)):
        o+=R(X,106,42,42,GR,1,'#1c1416',3)
        o+=(Bc(X+21,127,4.5,'#ff5a50')+C(X+21,127,9.5,'#ff5a50',2.6,op=.85)+C(X+21,127,15.5,'#ff5a50',2.2,op=.6)) if a else Bc(X+21,127,16,'#ff5a50',.5)
    o+=T(267,162,'P1 ∥ P2',None,12.5)+T(319,162,'P1 ⊥ P2',None,12.5)
    return svg(344,168,o,t('Visto desde arriba: la luz de un láser se reparte en BS1 entre dos caminos, cada uno con un espejo y un polarizador, se junta en BS2 y llega a la pantalla. Con P1 y P2 paralelos se ven anillos; perpendiculares, una mancha sin anillos.','Seen from above: the light of a laser is shared at BS1 between two paths, each with a mirror and a polariser, is brought together at BS2 and reaches the screen. With P1 and P2 parallel, rings are seen; perpendicular, a spot without rings.'))
DIB={'':d}
EXP=[('','',['La luz de un láser se reparte entre dos caminos en un espejo semitransparente, BS1, y se vuelve a juntar en otro, BS2. En la pantalla, las dos mitades se suman: donde llegan acompasadas se refuerzan y donde no, se anulan. Por eso se ven anillos. Es una interferencia, y solo aparece si cada fotón ha podido ir por los dos caminos a la vez.',
 'En cada camino hay un polarizador, que obliga a la luz a vibrar en una dirección. Si las dos son distintas, el fotón lleva escrito por dónde ha ido, y los anillos desaparecen. Un tercer polarizador, P3, puede borrar esa marca justo antes de la pantalla, y entonces vuelven.'],
 ['The light of a laser is shared between two paths by a half-silvered mirror, BS1, and is brought together again by another, BS2. On the screen, the two halves add up: where they arrive in step they reinforce each other, and where they do not, they cancel out. That is why rings are seen. It is an interference, and it only appears if each photon has been able to go along both paths at once.',
 'On each path there is a polariser, which forces the light to vibrate in one direction. If the two are different, the photon carries a mark of which way it went, and the rings disappear. A third polariser, P3, can erase that mark just before the screen, and then they come back.'])]
