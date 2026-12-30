# Equivalente mecánico del calor: la cinta que roza el cilindro, las fuerzas sobre ella y el trabajo, que se convierte en calor. Lo mueve af/tfe-mec/dib.js
# La cinta da dos vueltas al cilindro y sale por el mismo lado, hacia arriba y hacia abajo. El cilindro gira subiendo por ese lado: el rozamiento sostiene la pesa
from mov import *
CAR='tfe-mec'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,r=66,86,28;q=r+2.5;xs=X+q
    o+='<circle class="ci" cx="%s" cy="%s" r="%s" fill="%s" fill-opacity=".3" stroke="currentColor" stroke-width="1.9"/>'%(X,Y,r,AM)+GC('gi',L(0,0,r*.72,-r*.69,None,1.4)+Bc(-14,10,2.6,'currentColor'),TR(X,Y))+GC('tr',T(0,5,'_r_',None,14),TR(X-4,Y-20))+Bc(X,Y,2.4,'currentColor')
    # la cinta, el dinamómetro y la pesa
    o+=C(X,Y,q,PZ,2.8)+L(xs,44,xs,122,PZ,2.8)+PA('dm','',GR,1.2)+R(xs-7,8,14,30,None,1.6,'none',3)+PA('dd','M%s 25H%s'%(xs-6,xs+6),RO,3)+L(xs,2,xs,8,None,1.7)+L(xs,38,xs,44,None,1.4)+R(xs-11,122,22,20,PZ,1.6,PZ,2)
    # las tres fuerzas sobre la cinta, con los colores de «Visualizar fuerzas y calor»
    o+=FL('fd',xs+19,44,xs+19,34,NJ,2.6,8)+GC('td',T(xs+26,42,'_F_~{D}',NJ,15,'start'))+FL('fr',xs+19,100,xs+19,72,AZ,2.6,8)+T(xs+26,92,t('rozamiento','friction'),AZ,12.5,'start')+FL('fg',xs+19,122,xs+19,158,None,2.6,8)+T(xs+26,146,t('peso, _F_~{G}','weight, _F_~{G}'),None,12.5,'start')
    o+=T(xs-14,18,t('dinamómetro','dynamometer'),None,12.5,'end')+T(X-14,Y-q-8,t('cinta','band'),None,12.5,'end')+T(xs-16,137,t('pesa','mass'),None,12.5,'end')
    o+=GC('gn',AR(X,Y,q+9,-148,-205,None,1.8,7)+T(X-q-19,Y+5,'_n_',None,15))
    # el trabajo de rozamiento se convierte en calor
    x=212;o+=R(x,24,40,104,NA,1.6,'none',2)+'<rect class="bw" x="%s" y="54" width="40" height="74" rx="2" fill="%s" opacity=".85"/>'%(x,NA)+F(x+46,76,x+66,76,None,1.7,8)+R(x+72,24,40,104,RO,1.6,'none',2)+'<rect class="bq" x="%s" y="54" width="40" height="74" rx="2" fill="%s" opacity=".85"/>'%(x+72,RO)
    o+=T(x+20,16,'_W_',NA,15)+T(x+92,16,'_Q_',RO,15)+T(x+20,146,t('trabajo','work'),NA,12.5)+T(x+92,146,t('calor','heat'),RO,12.5)
    s=svg(344,164,o,t('Una cinta da dos vueltas a un cilindro que gira. Un dinamómetro la sujeta por arriba y una pesa tira de ella por abajo; el rozamiento sostiene casi todo el peso. A la derecha, el trabajo de rozamiento, W, se convierte en calor, Q, que sube la temperatura del cilindro.','A band goes twice around a turning cylinder. A dynamometer holds it at the top and a mass pulls it at the bottom; friction holds almost all the weight. On the right, the work of friction, W, becomes heat, Q, which raises the temperature of the cylinder.'))
    return FIG(s,'mch',[t('Al girar el cilindro, el rozamiento sostiene casi todo el peso, %s, y el dinamómetro marca menos, %s.','When the cylinder turns, friction holds almost all the weight, %s, and the dynamometer reads less, %s.')%(it('F','G'),it('F','D')),
      t('La fuerza de rozamiento es la diferencia, %s&nbsp;−&nbsp;%s. Su trabajo, %s, crece con el número de vueltas, %s.','The friction force is the difference, %s&nbsp;−&nbsp;%s. Its work, %s, grows with the number of turns, %s.')%(it('F','G'),it('F','D'),it('W'),it('n')),
      t('Todo ese trabajo se convierte en calor, %s, que sube la temperatura del cilindro.','All that work becomes heat, %s, which raises the temperature of the cylinder.')%it('Q')],2)
DIB={'':d}
EXP=[('','',['Una manivela hace girar un cilindro metálico, y una cinta enrollada en el cilindro lo roza y lo calienta. Una pesa tira de un extremo de la cinta con una fuerza <i>F</i><sub>G</sub>, y un dinamómetro sujeta el otro extremo con una fuerza menor, <i>F</i><sub>D</sub>. La fuerza de rozamiento es la diferencia entre las dos.',
  'Según el primer principio de la termodinámica, todo el trabajo de rozamiento se convierte en calor. Para comprobarlo se miden por separado el trabajo y el calor. El trabajo se calcula con las fuerzas, el radio del cilindro, <i>r</i>, y el número de vueltas, <i>n</i>. El calor se calcula con lo que sube la temperatura del cilindro, Δ<i>T</i>.'],
  ['A crank turns a metal cylinder, and a band wound around the cylinder rubs against it and heats it. A weight pulls on one end of the band with a force <i>F</i><sub>G</sub>, and a dynamometer holds the other end with a smaller force, <i>F</i><sub>D</sub>. The friction force is the difference between the two.',
  'According to the first law of thermodynamics, all the work of friction becomes heat. To check it, the work and the heat are measured separately. The work is found from the forces, the radius of the cylinder, <i>r</i>, and the number of turns, <i>n</i>. The heat is found from the rise in temperature of the cylinder, Δ<i>T</i>.'])]
