# Péndulos acoplados: los dos modos normales y los batidos
from esq import *
CAR='fai-aco'
def par(x,y,a1,a2,L_=96,q=.42):
    # dos péndulos colgados en x y x+46, con ángulos a1 y a2 (grados), unidos por un hilo a la fracción q, con su masa
    o=TE(x-20,x+66,y);p=[]
    for k,a in ((0,a1),(1,a2)):
        r=math.radians(a);X=x+46*k;o+=L(X,y,X,y+L_,GR,1,'3 3')+L(X,y,X+L_*math.sin(r),y+L_*math.cos(r),None,1.5)+Bc(X+L_*math.sin(r),y+L_*math.cos(r),7.5,NA,.95);p.append((X+L_*q*math.sin(r),y+L_*q*math.cos(r)))
    m=((p[0][0]+p[1][0])/2,max(p[0][1],p[1][1])+15-.24*abs(p[1][0]-p[0][0]-46));return o+P([p[0],m,p[1]],AZ,1.6)+B(m[0]-6,m[1],12,11,AZ,1.5),p,m
def d(en):
    t=lambda a,b:b if en else a;o='';y=14
    a,p,m=par(38,y,-15,-15);o+=a+F(24,y+116,6,y+116,AZ,2,7)+F(70,y+116,52,y+116,AZ,2,7)+T(50,y+142,t('en fase','in phase'),None,13)+T(50,y+160,'_ω_~{1}',NA,14)
    o+=K(104,y,104,y+96,'_L_',NA,9,5)+L(86,y+96,100,y+96,NA,1,'2 3')
    a,p,m=par(150,y,-15,15);o+=a+F(136,y+116,118,y+116,AZ,2,7)+F(210,y+116,228,y+116,AZ,2,7)+T(173,y+142,t('en oposición','antiphase'),None,13)+T(173,y+160,'_ω_~{2} > _ω_~{1}',NA,14)+T(m[0]+11,m[1]+11,'_M_',AZ,13,'start')
    # los batidos: la oscilación de cada péndulo
    x,w=246,92;o+=T(x+w/2,y+142,t('batidos','beats'),None,13)
    for c,h,f1 in ((y+22,17,lambda u:math.cos(u)),(y+74,17,lambda u:math.sin(u))):
        o+=L(x,c,x+w,c,GR,1)+P([(x+i*.5,c-h*f1(math.pi*i*.5/52)*(math.cos if h and c<y+40 else math.sin)(2*math.pi*i*.5/6.6)) for i in range(int(w*2)+1)],None if c<y+40 else VE,1.4)
    o+=T(x-4,y+27,'1',None,12.5,'end')+T(x-4,y+79,'2',VE,12.5,'end')+K(x+26,y+106,x+78,y+106,'_T_~{b}',NA,0,17)+L(x+26,y+42,x+26,y+102,NA,1,'2 3')+L(x+78,y+42,x+78,y+102,NA,1,'2 3')
    return svg(344,180,o,t('Dos péndulos de longitud L, unidos por un hilo del que cuelga una masa M. En fase, los dos van hacia el mismo lado. En oposición, van hacia lados contrarios y oscilan más deprisa. Si se suelta uno solo, la oscilación pasa de uno a otro y vuelve cada Tb.','Two pendulums of length L, joined by a thread from which a mass M hangs. In phase, both go to the same side. In antiphase, they go to opposite sides and oscillate faster. If only one is released, the oscillation passes from one to the other and comes back every Tb.'))
DIB={'':d}
EXP=[('','',['Dos péndulos iguales, de longitud <i>L</i>, están unidos por un hilo del que cuelga una masa <i>M</i>. A través del hilo, el movimiento de cada péndulo influye en el del otro.',
  'El conjunto tiene dos modos normales, dos formas de oscilar en las que los dos péndulos llevan la misma frecuencia. En fase, los péndulos se mueven hacia el mismo lado y la distancia entre ellos no cambia. El hilo apenas influye, y la frecuencia, <i>ω</i><sub>1</sub>, es casi la de un péndulo suelto. En oposición, los péndulos se mueven hacia lados contrarios. El hilo ayuda entonces a devolverlos al equilibrio, y la frecuencia, <i>ω</i><sub>2</sub>, es mayor.',
  'Si se suelta un solo péndulo, los dos modos se suman. Como sus frecuencias son distintas, la oscilación pasa poco a poco de un péndulo al otro y después vuelve al primero, cada cierto tiempo, <i>T</i><sub>b</sub>. Son los batidos.'],
  ['Two equal pendulums, of length <i>L</i>, are joined by a thread from which a mass <i>M</i> hangs. Through the thread, the motion of each pendulum affects that of the other.',
  'The system has two normal modes, two ways of oscillating in which the two pendulums have the same frequency. In phase, the pendulums move to the same side and the distance between them does not change. The thread has hardly any effect, and the frequency, <i>ω</i><sub>1</sub>, is almost that of a single pendulum. In antiphase, the pendulums move to opposite sides. The thread then helps to bring them back to equilibrium, and the frequency, <i>ω</i><sub>2</sub>, is higher.',
  'If only one pendulum is released, the two modes add up. As their frequencies are different, the oscillation passes little by little from one pendulum to the other and then comes back to the first, after a certain time, <i>T</i><sub>b</sub>. These are the beats.'])]
