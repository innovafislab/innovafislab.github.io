# Rueda de Maxwell: la rueda, de frente, al salir y al llegar a la puerta; y de lado, con el hilo en el eje
from esq import *
CAR='fis-max'
def d(en,p):
    t=lambda a,b:b if en else a;o='';X,Y0,Y1=100,48,132
    def rueda(y,op=None):
        return L(X-46,y,X+46,y,None,3,None,op)+(B(X-9,y-26,18,52,NA,3,.85) if not op else R(X-9,y-26,18,52,NA,1.4,'none',3,.6))+B(X-52,y-4,8,8,RO,2,op)+B(X+44,y-4,8,8,RO,2,op)
    o+=TE(38,162,12)+L(X-30,12,X-30,Y0,None,1.2)+L(X+30,12,X+30,Y0,None,1.2)+L(X-30,Y0,X-30,Y1,GR,1,'3 3')+L(X+30,Y0,X+30,Y1,GR,1,'3 3')
    o+=rueda(Y0)+rueda(Y1,.5)+PU(X+48,Y1,24,22)+T(X+64,Y1+17,t('puerta','gate'),None,13,'start')
    o+=K(24,Y0,24,Y1,'_s_',NA,-9,4)+L(30,Y0,46,Y0,NA,1,'2 3')+L(30,Y1,46,Y1,NA,1,'2 3')
    if p==2:o+=F(X-18,Y1-14,X-18,Y1+22,AZ,2.2,8)+T(X-28,Y1+22,'_v_',AZ,13,'end')
    # de lado
    x,y,r=272,82,52
    o+=C(x,y,r-3,NA,7)+''.join(L(x+14*math.cos(a),y+14*math.sin(a),x+(r-7)*math.cos(a),y+(r-7)*math.sin(a),NA,2.4) for a in [math.radians(30+60*k) for k in range(6)])+C(x,y,14,None,1.8,'none')
    o+=L(x-14,12,x-14,y,None,1.4)+TE(x-34,x+6,12)+L(x,y,x-14,y,None,1.6)+T(x+3,y+4,'_r_',None,13)
    o+=AR(x,y,r+9,-35,40,AZ,2.2)+T(x-24,30,t('hilo','thread'),None,13,'end')
    return svg(344,164,o,t('Una rueda cuelga de dos hilos enrollados en su eje. Baja una distancia s hasta una puerta fotoeléctrica. De lado, el hilo sale del borde del eje, de radio r, y al bajar la rueda gira.','A wheel hangs from two threads wound around its axle. It goes down a distance s to a light gate. From the side, the thread leaves the edge of the axle, of radius r, and the wheel turns as it goes down.'))
DIB={'p1':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A='La rueda cuelga de dos hilos enrollados en su eje. Al soltarla, el peso la hace bajar, y la tensión de los hilos, que actúa en el borde del eje, la hace girar. La energía potencial que pierde se reparte entre la cinética de traslación y la de rotación.'
B_='The wheel hangs from two threads wound around its axle. When it is released, its weight makes it go down, and the tension of the threads, which acts at the edge of the axle, makes it turn. The potential energy it loses is shared between the kinetic energy of translation and that of rotation.'
EXP=[('p1','p1',[A,'Como el eje es muy fino, casi toda pasa a la rotación, y la rueda baja con una aceleración constante mucho menor que <i>g</i>, que depende de su momento de inercia, <i>I<sub>z</sub></i>. Para medirla, un cronómetro cuenta el tiempo que tarda en recorrer una distancia <i>s</i>, desde que se suelta hasta que el eje corta el haz de una puerta fotoeléctrica.'],
 [B_,'As the axle is very thin, almost all of it goes into rotation, and the wheel goes down with a constant acceleration much smaller than <i>g</i>, which depends on its moment of inertia, <i>I<sub>z</sub></i>. To measure it, a stopwatch counts the time the wheel takes to cover a distance <i>s</i>, from the release until the axle cuts the beam of a light gate.']),
 ('p2','p2',[A,'Como el eje es muy fino, casi toda pasa a la rotación, y la rueda baja con una aceleración constante mucho menor que <i>g</i>, que depende de su momento de inercia, <i>I<sub>z</sub></i>. Para medirla se compara el tiempo que lleva bajando con la velocidad que ha alcanzado, <i>v</i>, que se obtiene de lo que tarda el eje en cruzar el haz de una puerta fotoeléctrica.'],
 [B_,'As the axle is very thin, almost all of it goes into rotation, and the wheel goes down with a constant acceleration much smaller than <i>g</i>, which depends on its moment of inertia, <i>I<sub>z</sub></i>. To measure it, the time it has been going down is compared with the speed it has reached, <i>v</i>, obtained from the time the axle takes to cross the beam of a light gate.'])]
