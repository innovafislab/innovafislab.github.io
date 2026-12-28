# Momento y momento angular: el plato visto un poco desde arriba, con el hilo que sale de su canal, la polea, la masa que cuelga y la puerta a un ángulo fi de la pantalla
from esq import *
CAR='mec-ang'
X,Y,RX,RY=128,66,94,42          # centro del plato y semiejes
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
    o+=T(X,Y-RY-6,t('plato','turntable'),None,13)+T(X,Y+r2+14,t('canal','groove'),None,13)+T(xp-36,yh-7,t('hilo','thread'),None,13)+T(xp+1,yh-7,t('polea','pulley'),None,13,'start')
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
    return svg(344,142,o,t('Un plato horizontal, visto un poco desde arriba. Un hilo enrollado en un canal de su eje, de radio r, sale en horizontal, pasa por una polea y sostiene una masa m. El plato gira, y la pantalla de su borde recorre un ángulo fi hasta una puerta fotoeléctrica.','A horizontal turntable, seen slightly from above. A thread wound around a groove of its axle, of radius r, leaves horizontally, goes over a pulley and holds a mass m. The turntable turns, and the screen on its rim goes through an angle phi up to a light gate.'))
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A='Un plato horizontal gira casi sin rozamiento alrededor de un eje vertical. En un canal del eje, de radio <i>r</i>, está enrollado un hilo que pasa por una polea y sostiene una masa, <i>m</i>. El peso de la masa tira del hilo, y el hilo ejerce sobre el plato un momento de fuerza constante. Por eso el plato gira con una aceleración angular constante, <i>α</i>, que depende de su momento de inercia, <i>I<sub>z</sub></i>.'
B_='A horizontal turntable turns with hardly any friction around a vertical axle. A thread wound around a groove of the axle, of radius <i>r</i>, goes over a pulley and holds a mass, <i>m</i>. The weight of the mass pulls the thread, and the thread exerts a constant torque on the turntable. That is why the turntable turns with a constant angular acceleration, <i>α</i>, which depends on its moment of inertia, <i>I<sub>z</sub></i>.'
EXP=[('pp pp1','',[A,'El borde del plato lleva una pantalla. Un cronómetro mide el tiempo que tarda el plato en girar un ángulo <i>φ</i>, desde que se suelta hasta que la pantalla corta el haz de una puerta fotoeléctrica. La medida se repite con distintos ángulos.'],
 [B_,'The rim of the turntable carries a screen. A stopwatch measures the time the turntable takes to turn an angle <i>φ</i>, from its release until the screen cuts the beam of a light gate. The measurement is repeated with different angles.']),
 ('pp pp2','p2',[A,'El borde del plato lleva una pantalla. Cuando el plato ha girado un ángulo <i>φ</i>, la pantalla corta el haz de una puerta fotoeléctrica. Con el tiempo que tarda en cruzarlo se calcula la velocidad angular del plato en ese punto, <i>ω</i>, y un cronómetro mide el tiempo que ha pasado desde que se soltó. La medida se repite con distintos ángulos.'],
 [B_,'The rim of the turntable carries a screen. When the turntable has turned an angle <i>φ</i>, the screen cuts the beam of a light gate. The time it takes to cross it gives the angular velocity of the turntable at that point, <i>ω</i>, and a stopwatch measures the time that has passed since its release. The measurement is repeated with different angles.']),
 ('pp pp3','',[A,'En esta parte se cambia la masa que cuelga, con la puerta fotoeléctrica fija en un ángulo <i>φ</i>. El momento de la fuerza es proporcional a la masa, y la aceleración angular también. La aceleración se calcula con dos tiempos, el que tarda la pantalla del borde en llegar al haz de la puerta y el que tarda en cruzarlo.'],
 [B_,'In this part the hanging mass is changed, with the light gate fixed at an angle <i>φ</i>. The torque is proportional to the mass, and so is the angular acceleration. The acceleration is worked out from two times, the one the screen on the rim takes to reach the beam of the gate and the one it takes to cross it.']),
 ('mc','',[A,'El borde del plato lleva una pantalla, que corta el haz de una puerta fotoeléctrica cuando el plato ha girado un ángulo <i>φ</i>. Primero se cambia ese ángulo, para ver cómo aumentan con el tiempo el ángulo girado y la velocidad angular del plato, <i>ω</i>. Después, con la puerta fija, se cambia la masa, para ver cómo depende la aceleración angular del momento de la fuerza.'],
 [B_,'The rim of the turntable carries a screen, which cuts the beam of a light gate when the turntable has turned an angle <i>φ</i>. First that angle is changed, to see how the angle turned and the angular velocity of the turntable, <i>ω</i>, increase with time. Then, with the gate fixed, the mass is changed, to see how the angular acceleration depends on the torque.'])]
