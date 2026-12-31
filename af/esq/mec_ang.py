# Momento y momento angular: el plato visto desde arriba, con el hilo que sale tangente de su canal, la polea, la masa que cuelga y la puerta; a la derecha, la gráfica de lo que se comprueba en cada parte, que se dibuja a la vez que gira. Lo mueve af/mec-ang/dib.js
# El profesor, 29 dic 2026, 01:23, del dibujo de antes, en perspectiva y con dos barras: «es mejorable». De frente se ve el giro y se ve el ángulo de verdad, y la gráfica dice cómo crece. Con las franjas azules del plato del laboratorio, y la puerta, la polea y la pantalla en el lado en que están en la mesa
from mov import *
CAR='mec-ang'
# los mismos números, en dib.js: centro y radio del plato, radio del canal, polea, sitio de la masa, principio y ángulo girado
X,Y,R0,RC,XP,RP,Y0,G0,FI=80,92,62,15,184,9,96,80,130
pt=lambda g,r:(X+r*math.cos(math.radians(g)),Y+r*math.sin(math.radians(g)))
def pan(g,k='',ex=''):
    q=[pt(g-7,R0-3),pt(g+7,R0-3),pt(g+7,R0+9),pt(g-7,R0+9)];return '<path%s d="M%sZ" fill="currentColor"%s/>'%(' class="%s"'%k if k else '','L'.join('%s %s'%(f(x),f(y)) for x,y in q),ex)
def d(en,p):
    t=lambda a,b:b if en else a;yt=Y-RC;xh=XP+RP;ym=Y0+RC*math.radians(FI);o=''
    # la puerta, con su haz de canto; el plato, con lo que lleva girado
    gx,gy=pt(G0+FI,R0+4);o+=R(gx-13,gy-10,26,20,None,1.7,'none',3)+T(.5,gy-37,t('puerta','gate'),None,12,'start')+T(.5,gy-23,t('y su haz','beam'),RO,12,'start')
    o+=C(X,Y,R0,None,1.8,'rgba(85,131,196,.12)')+PA('se','','none',1,None,'opacity=".14"',NA)+GC('ra','<path d="%s" fill="%s" opacity=".32"/>'%(''.join('M%s %sL%s %sA44 44 0 0 1 %s %sL%s %sA20 20 0 0 0 %s %sZ'%tuple(f(v) for q in (pt(g-7,20),pt(g-7,44),pt(g+7,44),pt(g+7,20),pt(g-7,20)) for v in q) for g in range(0,360,30)),AZ))
    a,b=pt(G0,53),pt(G0+FI,53);o+=D('M%s %sA53 53 0 0 1 %s %s'%(f(a[0]),f(a[1]),f(b[0]),f(b[1])),NA,1.5)+V(b[0],b[1],math.radians(G0+FI+90-4),NA,7)+T(8,Y+8,'_φ_',NA,16)
    o+=GC('mr',''.join(pan(G0+FI*(j/4)**2) for j in range(5)),'opacity=".2"')+pan(G0+FI,'pn')+Bc(gx,gy,2.8,RO).replace('<circle','<circle class="hz"')+T(pt(G0,R0+13)[0]+14,pt(G0,R0+13)[1]+3,t('pantalla','screen'),None,12.5,'start')
    # el canal, con su radio, el hilo, que sale tangente, la polea y la masa
    o+=C(X,Y,RC,None,1.4,'rgba(139,152,166,.35)')+L(X,Y,X,yt,None,1.6)+Bc(X,Y,2.2,'currentColor')+T(X-4,Y-3,'_r_',None,13,'end')
    o+=L(X,yt,XP,yt,None,1.4)+C(XP,yt+RP,RP,None,1.7)+Bc(XP,yt+RP,1.8,'currentColor')+PA('hi','M%s %sV%s'%(xh,yt+RP,f(ym)),None,1.4)+FL('fh',X,yt,X+(36 if p<3 else 52),yt,NJ,2.6,9)
    o+=GC('ma',B(-11,0,22,20,PZ,2)+T(0,15,'_m_','#fff',14)+GC('m2',B(-11,20,22,20,PZ,2)+L(-11,20,11,20,'#fff',1)+T(0,35,'_m_','#fff',14),'' if p==3 else NV),TR(xh,ym))
    o+=T(166,yt-7,t('tensión','tension'),NJ,12.5)+T(XP+RP+5,yt+5,t('polea','pulley'),None,12.5,'start')+T(X+26,14,t('el plato, desde arriba','the turntable, from above'),None,12.5)
    # la gráfica: ángulo o velocidad con el tiempo, o aceleración con el momento
    x,y,w,h=238,140,92,84;cg=NA if p==1 else VI;q=[t('ángulo, _φ_','angle, _φ_'),t('velocidad, _ω_','velocity, _ω_'),t('aceleración, _α_','acceleration, _α_')][p-1]
    o+=F(x,y,x+w+13,y,None,1.5,7)+F(x,y,x,y-h-16,None,1.5,7)+T(x+6,y-h-9,q,cg,12.5,'start')
    if p<3:
        n=2 if p==1 else 1;fr=(1/2)**n;o+=T(x+w+13,y+33,t('tiempo','time'),None,12.5,'end')+PA('cu',CV(lambda u:y-h*((u-x)/w)**n,x,x+w,40),cg,2.3)+'<circle class="pu" cx="%s" cy="%s" r="4" fill="%s"/>'%(x+w,y-h,cg)
        o+=GC('ct',P([(x,y-h),(x+w,y-h),(x+w,y)],GR,1.2,d='3 3')+T(x+w,y+17,'_t_',None,14)+T(x-5,y-h+5,'_φ_' if p==1 else '_ω_',cg,14,'end'))
        o+=GC('cm',P([(x,y-h*fr),(x+w/2,y-h*fr),(x+w/2,y)],GR,1.2,d='3 3')+T(x+w/2,y+17,'_t_/2',None,13)+T(x-5,y-h*fr+5,'_φ_/4' if p==1 else '_ω_/2',cg,13,'end'))
    else:
        o+=T(x+w+13,y+33,t('momento, _M~{z}_'.replace('_M~{z}_','_M_~{z}'),'torque, _M_~{z}'),None,12.5,'end')+PA('cu','M%s %sL%s %s'%(x,y,x+w,y-h),cg,1.6,'5 4')
        o+=GC('cm',P([(x,y-h/2),(x+w/2,y-h/2),(x+w/2,y)],GR,1.2,d='3 3')+Bc(x+w/2,y-h/2,4,cg)+T(x+w/2,y+16,'_mgr_',None,12.5))
        o+=GC('ct',P([(x,y-h),(x+w,y-h),(x+w,y)],GR,1.2,d='3 3')+Bc(x+w,y-h,4,cg)+T(x+w-4,y+16,'2_mgr_',None,12.5))
    s=svg(344,178,o,t('Un plato horizontal, visto desde arriba. Un hilo enrollado en un canal de su eje, de radio r, sale tangente, pasa por una polea y sostiene una masa m. El plato gira, y la pantalla de su borde recorre un ángulo fi hasta una puerta fotoeléctrica. A la derecha, la gráfica de lo que se mide.','A horizontal turntable, seen from above. A thread wound around a groove of its axle, of radius r, leaves along the tangent, goes over a pulley and holds a mass m. The turntable turns, and the screen on its rim goes through an angle phi up to a light gate. On the right, the graph of what is measured.'))
    u=[t('El plato gira cada vez más deprisa. El cronómetro mide %s, lo que tarda su pantalla en cortar el haz.','The turntable turns faster and faster. The stopwatch measures %s, the time until its screen cuts the beam.')%it('t'),
       t('El plato gira cada vez más deprisa. Lo que tarda su pantalla en cruzar el haz da su velocidad, %s.','The turntable turns faster and faster. The time its screen takes to cross the beam gives its velocity, %s.')%it('ω'),
       t('El plato gira cada vez más deprisa. Su aceleración, %s, se calcula con los dos tiempos que se miden.','The turntable turns faster and faster. Its acceleration, %s, is worked out from the two times measured.')%it('α')][p-1]
    v=[t('En el doble de tiempo, el ángulo girado, %s, es cuatro veces mayor. La aceleración es constante.','In twice the time, the angle, %s, is four times as large. The acceleration is constant.')%it('φ'),
       t('En el doble de tiempo, la velocidad, %s, es el doble. La aceleración es constante.','In twice the time, the velocity, %s, is twice as large. The acceleration is constant.')%it('ω'),
       t('Con el doble de masa, el momento de la tensión, %s, es el doble, y la aceleración, %s, también.','With twice the mass, the torque of the tension, %s, is twice as large, and so is the acceleration, %s.')%(it('M','z'),it('α'))][p-1]
    return FIG(s,'an%d'%p,[t('El peso de la masa %s tira del hilo, y la tensión del hilo hace girar el plato con un momento constante.','The weight of the mass %s pulls the thread, and the tension of the thread turns the turntable with a constant torque.')%it('m'),u,v],2)
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2),'p3':lambda en:d(en,3)}
A='Un plato horizontal gira casi sin rozamiento alrededor de un eje vertical. En un canal del eje, de radio <i>r</i>, está enrollado un hilo que pasa por una polea y sostiene una masa, <i>m</i>. El hilo ejerce sobre el plato un momento de fuerza constante. Por eso el plato gira con una aceleración angular constante, <i>α</i>, que depende de su momento de inercia, <i>I<sub>z</sub></i>.'
B_='A horizontal turntable turns with hardly any friction around a vertical axle. A thread wound around a groove of the axle, of radius <i>r</i>, goes over a pulley and holds a mass, <i>m</i>. The thread exerts a constant torque on the turntable. That is why the turntable turns with a constant angular acceleration, <i>α</i>, which depends on its moment of inertia, <i>I<sub>z</sub></i>.'
EXP=[('pp pp1','',[A,'El borde del plato lleva una pantalla. Un cronómetro mide el tiempo que tarda el plato en girar un ángulo <i>φ</i>, desde que se suelta hasta que la pantalla corta el haz de una puerta fotoeléctrica. La medida se repite con distintos ángulos.'],
 [B_,'The rim of the turntable carries a screen. A stopwatch measures the time the turntable takes to turn an angle <i>φ</i>, from its release until the screen cuts the beam of a light gate. The measurement is repeated with different angles.']),
 ('pp pp2','p2',[A,'El borde del plato lleva una pantalla. Cuando el plato ha girado un ángulo <i>φ</i>, la pantalla corta el haz de una puerta fotoeléctrica. Con el tiempo que tarda en cruzarlo se calcula la velocidad angular del plato en ese punto, <i>ω</i>, y un cronómetro mide el tiempo que ha pasado desde que se soltó. La medida se repite con distintos ángulos.'],
 [B_,'The rim of the turntable carries a screen. When the turntable has turned an angle <i>φ</i>, the screen cuts the beam of a light gate. The time it takes to cross it gives the angular velocity of the turntable at that point, <i>ω</i>, and a stopwatch measures the time that has passed since its release. The measurement is repeated with different angles.']),
 ('pp pp3','p3',[A,'En esta parte se cambia la masa que cuelga, con la puerta fotoeléctrica fija en un ángulo <i>φ</i>. El momento de la fuerza es proporcional a la masa, y la aceleración angular también. La aceleración se calcula con dos tiempos, el que tarda la pantalla del borde en llegar al haz de la puerta y el que tarda en cruzarlo.'],
 [B_,'In this part the hanging mass is changed, with the light gate fixed at an angle <i>φ</i>. The torque is proportional to the mass, and so is the angular acceleration. The acceleration is worked out from two times, the one the screen on the rim takes to reach the beam of the gate and the one it takes to cross it.']),
 ('mc','',[A,'El borde del plato lleva una pantalla, que corta el haz de una puerta fotoeléctrica cuando el plato ha girado un ángulo <i>φ</i>. Primero se cambia ese ángulo, para ver cómo aumentan con el tiempo el ángulo girado y la velocidad angular del plato, <i>ω</i>. Después, con la puerta fija, se cambia la masa, para ver cómo depende la aceleración angular del momento de la fuerza.'],
 [B_,'The rim of the turntable carries a screen, which cuts the beam of a light gate when the turntable has turned an angle <i>φ</i>. First that angle is changed, to see how the angle turned and the angular velocity of the turntable, <i>ω</i>, increase with time. Then, with the gate fixed, the mass is changed, to see how the angular acceleration depends on the torque.'])]
