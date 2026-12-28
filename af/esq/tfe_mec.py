# Equivalente mecánico del calor: la cinta que roza el cilindro y el trabajo, que se convierte en calor
from esq import *
CAR='tfe-mec'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,r=92,86,27
    o+=C(X,Y,r,None,1.9,'rgba(217,154,0,.25)')+L(X,Y,X+r*.72,Y-r*.69,None,1.4)+T(X-2,Y+14,'_r_',None,14)+Bc(X,Y,2.4,'currentColor')
    # la cinta: del dinamómetro, alrededor, a la pesa
    q=r+3;o+=D('M%s 43V%sA%s %s 0 0 0 %s %sV120'%(f(X-q),f(Y),f(q),f(q),f(X+q),f(Y)),RO,2.6)+D('M%s %sA%s %s 0 1 1 %s %s'%(f(X-q),f(Y),f(q),f(q),f(X+q),f(Y)),RO,2.6)
    o+=DN(X-q,4,24,.6)+R(X+q-11,120,22,22,NA,1.6,NA,2)+T(X+q+17,136,'_F_~{G}',NA,15,'start')+T(X-q-13,30,'_F_~{D}',NA,15,'end')
    o+=T(X-q+13,14,t('dinamómetro','dynamometer'),None,12.5,'start')+T(X-q-6,98,t('cinta','band'),RO,13,'end')+T(X+q,157,t('pesa','weight'),NA,13)
    o+=AR(X,Y,q+13,-118,-62,AZ,2.2,8)+T(X+12,Y-q-19,'_n_',AZ,15,'start')
    # el trabajo de rozamiento se convierte en calor
    x=200;o+=R(x,24,42,104,NA,1.8,'rgba(232,89,12,.20)',2)+T(x+21,82,'_W_',NA,15)+F(x+48,76,x+72,76,None,1.7,8)+R(x+78,24,42,104,RO,1.8,'rgba(217,54,62,.18)',2)+T(x+99,82,'_Q_',RO,15)
    o+=T(x+21,146,t('trabajo','work'),NA,13)+T(x+99,146,t('calor','heat'),RO,13)+T(x+126,82,'Δ_T_',RO,13,'start')
    return svg(350,162,o,t('Una cinta rodea un cilindro que gira. Un dinamómetro la sujeta por arriba y una pesa tira de ella por abajo. A la derecha, el trabajo de rozamiento, W, se convierte en calor, Q, que sube la temperatura del cilindro.','A band goes around a turning cylinder. A dynamometer holds it at the top and a weight pulls it at the bottom. On the right, the work of friction, W, becomes heat, Q, which raises the temperature of the cylinder.'))
DIB={'':d}
EXP=[('','',['Una manivela hace girar un cilindro metálico, y una cinta enrollada en el cilindro lo roza y lo calienta. Una pesa tira de un extremo de la cinta con una fuerza <i>F</i><sub>G</sub>, y un dinamómetro sujeta el otro extremo con una fuerza menor, <i>F</i><sub>D</sub>. La fuerza de rozamiento es la diferencia entre las dos.',
  'Según el primer principio de la termodinámica, todo el trabajo de rozamiento se convierte en calor. Para comprobarlo se miden por separado el trabajo y el calor. El trabajo se calcula con las fuerzas, el radio del cilindro, <i>r</i>, y el número de vueltas, <i>n</i>. El calor se calcula con lo que sube la temperatura del cilindro, Δ<i>T</i>.'],
  ['A crank turns a metal cylinder, and a band wound around the cylinder rubs against it and heats it. A weight pulls on one end of the band with a force <i>F</i><sub>G</sub>, and a dynamometer holds the other end with a smaller force, <i>F</i><sub>D</sub>. The friction force is the difference between the two.',
  'According to the first law of thermodynamics, all the work of friction becomes heat. To check it, the work and the heat are measured separately. The work is found from the forces, the radius of the cylinder, <i>r</i>, and the number of turns, <i>n</i>. The heat is found from the rise in temperature of the cylinder, Δ<i>T</i>.'])]
