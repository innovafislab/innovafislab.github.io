# Momento y momento angular: el plato visto un poco desde arriba, con el hilo que sale de su canal, la polea, la masa que cuelga y la puerta a un ángulo fi de la pantalla
from esq import *
CAR='mec-ang'
X,Y,RX,RY=128,56,94,42          # centro del plato y semiejes
pt=lambda g,k=1,dy=0:(X+RX*k*math.cos(math.radians(g)),Y+dy+RY*k*math.sin(math.radians(g)))
def ar(g1,g2,k,c,w=2,s=7,dos=0,dy=0):       # arco sobre el plato, con punta; dos: también en el origen
    a,b=RX*k,RY*k;tg=lambda g,d:math.atan2(d*b*math.cos(math.radians(g)),-d*a*math.sin(math.radians(g)));d=1 if g2>g1 else -1;e=math.degrees(s*.7/((a+b)/2))
    p,q=pt(g1+(d*e if dos else 0),k,dy),pt(g2-d*e,k,dy);P1,P2=pt(g1,k,dy),pt(g2,k,dy)
    return D('M%s %sA%s %s 0 0 %d %s %s'%(f(p[0]),f(p[1]),f(a),f(b),d>0,f(q[0]),f(q[1])),c,w)+V(P2[0],P2[1],tg(g2-d*e*.5,d),c,s)+(V(P1[0],P1[1],tg(g1+d*e*.5,-d),c,s) if dos else '')
def d(en,p):
    t=lambda a,b:b if en else a;o=''
    # plato y canal del eje
    o+=E(X,Y,RX,RY,None,1.8,'rgba(63,134,201,.14)')
    r1,r2=30,30*RY/RX;h=6
    o+=D('M%s %sv%sA%s %s 0 0 0 %s %sv%s'%(f(X-r1),f(Y-h),f(h),f(r1),f(r2),f(X+r1),f(Y),f(-h)),None,1.5,'rgba(139,152,166,.35)')+E(X,Y-h,r1,r2,None,1.5,'rgba(139,152,166,.20)')
    # el hilo sale tangente del canal, por detrás, y pasa por la polea
    yh=Y-h/2-r2;xp=278;rp=10
    o+=L(X,yh,xp,yh,None,1.3)+C(xp,yh+rp,rp,None,1.8)+Bc(xp,yh+rp,1.8,'currentColor')+L(xp+rp,yh+rp,xp+rp,yh+58,None,1.3)
    o+=B(xp+rp-11,yh+58,22,22,NA,2,.88)+T(xp+rp+17,yh+74,'_m_',NA,14,'start')
    # radio del canal
    o+=L(X,Y-h,X,yh,None,1.7)+Bc(X,Y-h,2,'currentColor')+T(X-6,Y-h/2-3,'_r_',None,13,'end')
    # pantalla del borde: un sector pequeño, por fuera
    a,b=[pt(g) for g in (66,84)];c,e=[pt(g,1.15) for g in (84,66)]
    o+=D('M%s %sA%s %s 0 0 1 %s %sL%s %sA%s %s 0 0 0 %s %sZ'%(f(a[0]),f(a[1]),RX,RY,f(b[0]),f(b[1]),f(c[0]),f(c[1]),f(RX*1.15),f(RY*1.15),f(e[0]),f(e[1])),None,1,'currentColor')
    o+=T(pt(66,1.15)[0]+9,pt(75,1.15)[1]+9,t('pantalla','screen'),None,13,'start')
    # puerta, a la izquierda: una horquilla que abraza el borde
    x=pt(180,1.075)[0]
    o+=P([(x+9,Y-17),(x-9,Y-17),(x-9,Y+17),(x+9,Y+17)],None,2.2)+L(x,Y-14,x,Y+14,RO,1.8,'3 2.5')+T(x-10,Y-34,t('puerta','gate'),None,13,'start')
    # el ángulo que gira la pantalla hasta la puerta
    o+=ar(77,164,1.33,NA,1.6,7,1)+T(pt(124,1.33)[0]-13,pt(124,1.33)[1]+13,'_φ_',NA,14)
    # hacia dónde gira
    s='ω' if p==2 else 'α'
    o+=ar(318,392,.70,AZ,2.2,8)+T(pt(20,.70)[0]-15,pt(8,.70)[1]+2,'_%s_'%s,AZ,14)
    return svg(344,132,o,t('Un plato horizontal, visto un poco desde arriba. Un hilo enrollado en un canal de su eje, de radio r, sale en horizontal, pasa por una polea y sostiene una masa m. El plato gira, y la pantalla de su borde recorre un ángulo fi hasta una puerta fotoeléctrica.','A horizontal turntable, seen slightly from above. A thread wound around a groove of its axle, of radius r, leaves horizontally, goes over a pulley and holds a mass m. The turntable turns, and the screen on its rim goes through an angle phi up to a light gate.'))
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A='Una masa cuelga de un hilo que pasa por una polea y está enrollado en un canal del eje del plato. Su peso, que el hilo transmite al canal, ejerce sobre el plato un momento de fuerza constante. Como el plato gira casi sin rozamiento, lo hace con una aceleración angular constante, <i>α</i>, que depende de su momento de inercia, <i>I<sub>z</sub></i>.'
B_='A mass hangs from a thread that goes over a pulley and is wound around a groove of the axle of the turntable. Its weight, which the thread transmits to the groove, exerts a constant torque on the turntable. As the turntable turns with hardly any friction, it does so with a constant angular acceleration, <i>α</i>, which depends on its moment of inertia, <i>I<sub>z</sub></i>.'
EXP=[('pp pp1','',[A,'Un cronómetro mide lo que tarda el plato en girar un ángulo <i>φ</i>, hasta que la pantalla de su borde corta el haz de una puerta fotoeléctrica.'],
 [B_,'A stopwatch measures how long the turntable takes to turn an angle <i>φ</i>, until the screen on its rim cuts the beam of a light gate.']),
 ('pp pp2','p2',[A,'La pantalla de su borde corta el haz de una puerta fotoeléctrica cuando el plato ha girado un ángulo <i>φ</i>. Con lo que tarda en cruzarlo se calcula la velocidad angular del plato en ese punto, <i>ω</i>, y un cronómetro mide el tiempo que ha tardado en llegar.'],
 [B_,'The screen on its rim cuts the beam of a light gate when the turntable has turned an angle <i>φ</i>. The time it takes to cross it gives the angular velocity of the turntable at that point, <i>ω</i>, and a stopwatch measures the time it has taken to arrive.']),
 ('pp pp3','',[A,'En esta parte se cambia la masa que cuelga, y con ella el momento de la fuerza, sin mover la puerta fotoeléctrica. La aceleración angular se calcula con el tiempo que tarda la pantalla del plato en llegar al haz de la puerta y con el que tarda en cruzarlo.'],
 [B_,'In this part the hanging mass is changed, and with it the torque, without moving the light gate. The angular acceleration is worked out from the time the screen of the turntable takes to reach the beam of the gate and the time it takes to cross it.']),
 ('mc','',[A,'Primero se cambia el ángulo <i>φ</i> al que está la puerta fotoeléctrica, para ver cómo aumentan con el tiempo el ángulo girado y la velocidad angular del plato. Después se cambia la masa, y con ella el momento de la fuerza, para ver cómo depende de él la aceleración angular.'],
 [B_,'First, the angle <i>φ</i> at which the light gate is placed is changed, to see how the angle turned by the turntable and its angular velocity increase with time. Then the mass is changed, and with it the torque, to see how the angular acceleration depends on it.'])]
