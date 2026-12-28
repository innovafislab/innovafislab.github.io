# Equivalente mecánico del calor: la cinta que roza el cilindro y lo que sube su temperatura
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
    # la temperatura
    x,y=196,126;w=128;o+=F(x,y,x+w+12,y,None,1.6,7)+F(x,y,x,20,None,1.6,7)+T(x+w+8,y+17,'_t_',None,14)+T(x-7,30,'_T_',None,14,'end')
    a,b=x+36,x+74;o+=P([(x,y-20),(a,y-22)]+[(a+(b-a)*i/10,y-22-58*(i/10)) for i in range(1,10)]+[(b,y-80),(b+8,y-83)]+[(b+8+i,y-83+i*.22) for i in range(0,w-(b-x)-6,4)],AZ,2.4)
    m=(a+b)/2;o+=L(a,y-22,m+4,y-23.4,NA,1.1,'3 3')+L(b+8,y-83,m-4,y-92.4,NA,1.1,'3 3')+K(m,y-23,m,y-91.4,'',NA)+T(m-7,y-62,'Δ_T_',NA,14,'end')
    o+=T(m,y+17,t('al girar','turning'),None,12.5)
    return svg(344,162,o,t('Una cinta rodea un cilindro que gira. Un dinamómetro la sujeta por arriba y una pesa tira de ella por abajo. A la derecha, la temperatura del cilindro sube mientras se gira y luego baja despacio.','A band goes around a turning cylinder. A dynamometer holds it at the top and a weight pulls it at the bottom. On the right, the temperature of the cylinder rises while it is turned and then drops slowly.'))
DIB={'':d}
EXP=[('','',['Una manivela hace girar un cilindro metálico, y una cinta enrollada en el cilindro lo roza y lo calienta. Una pesa tira de un extremo de la cinta con una fuerza <i>F</i><sub>G</sub>, y un dinamómetro sujeta el otro extremo con una fuerza menor, <i>F</i><sub>D</sub>. La fuerza de rozamiento es la diferencia entre las dos.',
  'Según el primer principio de la termodinámica, todo el trabajo de rozamiento se convierte en calor. Para comprobarlo se miden por separado el trabajo y el calor. El trabajo se calcula con las fuerzas, el radio del cilindro, <i>r</i>, y el número de vueltas, <i>n</i>. El calor se calcula con lo que sube la temperatura del cilindro, Δ<i>T</i>.'],
  ['A crank turns a metal cylinder, and a band wound around the cylinder rubs against it and heats it. A weight pulls on one end of the band with a force <i>F</i><sub>G</sub>, and a dynamometer holds the other end with a smaller force, <i>F</i><sub>D</sub>. The friction force is the difference between the two.',
  'According to the first law of thermodynamics, all the work of friction becomes heat. To check it, the work and the heat are measured separately. The work is found from the forces, the radius of the cylinder, <i>r</i>, and the number of turns, <i>n</i>. The heat is found from the rise in temperature of the cylinder, Δ<i>T</i>.'])]
