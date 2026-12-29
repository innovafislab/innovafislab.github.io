# Péndulos acoplados: los dos modos normales y los batidos. Lo mueve af/fai-aco/dib.js
from mov import *
CAR='fai-aco'
def d(en):
    t=lambda a,b:b if en else a;Y=14;X1,X2=44,104;LG=98;o=TE(X1-24,X2+24,Y)
    for X in (X1,X2):o+=L(X,Y,X,Y+LG,GR,1,'3 3')
    o+=PA('h1','',None,1.5)+PA('h2','',None,1.5)+PA('hm','',AZ,1.7)+GC('ms',B(-9,0,18,16,AZ,2)+T(0,12.5,'_M_','#fff',12))+GC('e1',Bc(0,0,8.5,NA)+T(0,24,'1',NA,12.5))+GC('e2',Bc(0,0,8.5,RO)+T(0,24,'2',RO,12.5))
    o+=K(146,Y,146,Y+LG,'_L_',NA,9,5)+L(132,Y+LG,142,Y+LG,NA,1,'2 3')
    # lo que hace cada uno, a lo largo del tiempo
    for k,(y,n,c) in enumerate(((46,'1',NA),(100,'2',RO))):o+=L(186,y,336,y,GR,1.1)+T(180,y+5,n,c,12.5,'end')+PA('g%d'%(k+1),'',c or 'currentColor',1.7)
    o+=T(336,142,t('tiempo','time'),None,12.5,'end')+GC('w1',T(74,164,t('modo en fase, _ω_~{1}','in-phase mode, _ω_~{1}'),NA,13.5))+GC('w2',T(74,164,t('en oposición, _ω_~{2} > _ω_~{1}','in antiphase, _ω_~{2} > _ω_~{1}'),NA,13.5),NV)+GC('w3',T(74,164,t('batidos','beats'),NA,13.5),NV)
    o+=GC('tb',CO('cb',186,18,300,18)+GC('lb',T(0,0,'_T_~{b}',NA,13),TR(243,12)),NV)
    s=svg(344,172,o,t('Dos péndulos de longitud L, unidos por un hilo del que cuelga una masa M. En fase, los dos van hacia el mismo lado. En oposición, van hacia lados contrarios y oscilan más deprisa. Si se suelta uno solo, la oscilación pasa de uno a otro y vuelve cada Tb.','Two pendulums of length L, joined by a thread from which a mass M hangs. In phase, both go to the same side. In antiphase, they go to opposite sides and oscillate faster. If only one is released, the oscillation passes from one to the other and comes back every Tb.'))
    return FIG(s,'aco',[t('En fase, los dos van hacia el mismo lado, y el hilo que los une casi no influye.','In phase, both go to the same side, and the thread that joins them has hardly any effect.'),
      t('En oposición, el hilo ayuda a devolverlos al equilibrio, y oscilan más deprisa.','In antiphase, the thread helps to bring them back to equilibrium, and they oscillate faster.'),
      t('Si se suelta uno solo, la oscilación pasa poco a poco al otro y después vuelve al primero.','If only one is released, the oscillation passes little by little to the other and then comes back to the first.')],0)
DIB={'':d}
EXP=[('','',['Dos péndulos iguales, de longitud <i>L</i>, están unidos por un hilo del que cuelga una masa <i>M</i>. A través del hilo, el movimiento de cada péndulo influye en el del otro.',
  'El conjunto tiene dos modos normales, dos formas de oscilar en las que los dos péndulos llevan la misma frecuencia. Con los dos en fase es <i>ω</i><sub>1</sub>, y con los dos en oposición, <i>ω</i><sub>2</sub>, que es mayor.',
  'Si se suelta un solo péndulo, los dos modos se suman. Como sus frecuencias son distintas, la oscilación pasa de un péndulo al otro y vuelve cada cierto tiempo, <i>T</i><sub>b</sub>. Son los batidos.'],
  ['Two equal pendulums, of length <i>L</i>, are joined by a thread from which a mass <i>M</i> hangs. Through the thread, the motion of each pendulum affects that of the other.',
  'The system has two normal modes, two ways of oscillating in which the two pendulums have the same frequency. With both in phase it is <i>ω</i><sub>1</sub>, and with both in antiphase, <i>ω</i><sub>2</sub>, which is higher.',
  'If only one pendulum is released, the two modes add up. As their frequencies are different, the oscillation passes from one pendulum to the other and comes back after a certain time, <i>T</i><sub>b</sub>. These are the beats.'])]
