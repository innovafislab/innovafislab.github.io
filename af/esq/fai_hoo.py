# Muelle: la masa que cuelga, m, y la adicional, m0, que oscila con ella
from esq import *
CAR='fai-hoo'
def d(en):
    t=lambda a,b:b if en else a;o=TE(30,130,16);X=80
    o+=M(X,16,X,76,8,15,AZ,1.8)+L(X,76,X,92,None,1.4)+L(X-9,84,X+9,84,RO,3)+B(X-14,92,28,24,NA,2,.85)+T(X,109,'_m_','#fff',13)
    o+=R(X-14,68,28,24,GR,1.2,'none',2,.7)+R(X-14,116,28,24,GR,1.2,'none',2,.7)+K(X+27,98,X+27,136,'',AZ,0,0,'middle',13,2)
    # m0: el índice y una parte del muelle
    o+=D('M%s 52q-7 0 -7 7v11q0 7 -7 7q7 0 7 7v-3q0 7 7 7'%f(X-15),NA,1.6)+T(X-34,82,'_m_~{0}',NA,14,'end')+T(X-12,38,'_k_',AZ,14,'end')+T(X+13,46,t('muelle','spring'),AZ,12.5,'start')+T(X+19,88,t('índice','pointer'),RO,12.5,'start')
    x,y,w=168,102,160;o+=F(x,y,x+w,y,None,1.5,7)+L(x,64,x,140,None,1.5)+T(x+w-2,y+17,'_t_',None,13)
    n=2.25;o+=P([(x+i*1.0,y+30*math.cos(2*math.pi*n*i/146)) for i in range(147)],AZ,2.2)
    a=146/n;yy=54;o+=K(x+a*.5,yy,x+a*1.5,yy,'_T_',NA,0,-6)+L(x+a*.5,yy+5,x+a*.5,70,NA,1,'2 3')+L(x+a*1.5,yy+5,x+a*1.5,70,NA,1,'2 3')
    return svg(344,152,o,t('Una masa m cuelga de un muelle y oscila arriba y abajo. Con ella se mueven el índice y una parte del muelle, la masa adicional m0. A la derecha, su posición a lo largo del tiempo se repite cada T.','A mass m hangs from a spring and oscillates up and down. The pointer and a part of the spring, the additional mass m0, move with it. On the right, its position over time repeats every T.'))
DIB={'':d}
EXP=[('','',['En la práctica se cuelga una masa, <i>m</i>, de un muelle, se baja un poco y se suelta. El muelle ejerce entonces una fuerza recuperadora proporcional a la distancia de la masa al equilibrio, según la ley de Hooke, y la masa oscila con un movimiento armónico simple.',
  'El periodo de la oscilación, <i>T</i>, no depende de la amplitud. Aumenta con la masa que se mueve y disminuye con la constante elástica del muelle, <i>k</i>, que mide su rigidez. Con las pesas se mueven también la varilla del índice y una parte del muelle, que forman la masa adicional, <i>m</i><sub>0</sub>. Midiendo el periodo con varias masas se obtienen <i>k</i> y <i>m</i><sub>0</sub>.'],
  ['In the experiment, a mass, <i>m</i>, is hung from a spring, lowered a little and released. The spring then exerts a restoring force proportional to the distance of the mass from equilibrium, according to Hooke’s law, and the mass oscillates in simple harmonic motion.',
  'The period of the oscillation, <i>T</i>, does not depend on the amplitude. It increases with the mass that moves and decreases with the elastic constant of the spring, <i>k</i>, which measures its stiffness. The rod of the pointer and a part of the spring also move with the weights, and they make up the additional mass, <i>m</i><sub>0</sub>. Measuring the period with several masses gives <i>k</i> and <i>m</i><sub>0</sub>.'])]
