# Momento sobre una espira: las fuerzas sobre sus dos lados, vista desde arriba, y el dinamómetro que las equilibra; en el último caso, lo que cambia en cada parte. Lo mueve af/emo-momento-espiras/dib.js
from mov import *
CAR='emo-momento-espiras'
def d(en,p):
    t=lambda a,b:b if en else a;o='';X,Y=112,82
    o+=GC('ca',''.join(F(26,y,202,y,AZ,1.3,6) for y in (Y-52,Y-26,Y,Y+26,Y+52)),'opacity=".55"')+T(208,Y-47,'_B_',AZ,15,'start')
    # la espira, de canto; su perpendicular forma alfa con B
    o+=PA('ej','',VI,1.6,'5 3')+GC('tn',TH(0,0,t('normal','normal'),VI,12,'start'))+PA('es','',NA,4)+GC('l1',C(0,0,6.5,NA,1.8)+Bc(0,0,2.4,NA))+GC('l2',C(0,0,6.5,NA,1.8)+L(-4,-4,4,4,NA,1.7)+L(-4,4,4,-4,NA,1.7))+GC('ti',T(0,0,'_I_',NA,14))
    o+=PA('an','',None,1.4)+GC('ta',T(0,0,'_α_',None,15))+FL('f1',0,0,0,-26,RO,2.6,9)+FL('f2',0,0,0,26,RO,2.6,9)+GC('g1',TH(0,0,t('fuerza','force'),RO,12,'end'))+GC('g2',TH(0,0,t('fuerza','force'),RO,12,'start'))
    o+=T(X,Y+82,t('espira, desde arriba','loop, from above'),None,12.5)
    # el dinamómetro, que hace un par igual y opuesto, y lo que marca
    x,y=246,60;o+=GC('di',C(x,y,5,None,1.8)+L(x+5,y,x+56,y,None,3)+PA('ff','',None,1)+K(x,y+15,x+56,y+15,'_R_',None,0,17)+T(x+28,y+50,t('dinamómetro','dynamometer'),None,12.5)+GC('tf',T(x+64,y-16,'_F_',None,15,'start')))
    x=312;o+=T(306,Y+82,t('par, _T_','torque, _T_'),NJ,13)+B(256,Y+50,82,14,GR,3,.18)+'<rect class="ba" x="256" y="%s" width="40" height="14" rx="3" fill="%s"/>'%(Y+50,NJ)
    s=svg(344,172,o,t('Una espira con corriente en un campo magnético B, vista desde arriba. Las fuerzas sobre sus dos lados son opuestas y la hacen girar. Alfa es el ángulo entre su perpendicular y el campo. A la derecha, un dinamómetro equilibra el par T con una fuerza F en un brazo R.','A loop carrying a current in a magnetic field B, seen from above. The forces on its two sides are opposite and make it turn. Alpha is the angle between its perpendicular and the field. On the right, a dynamometer balances the torque T with a force F on an arm R.'))
    u=[t('%s es máximo con %s&nbsp;=&nbsp;90° y se anula con %s&nbsp;=&nbsp;0, cuando la espira queda perpendicular a %s.','%s is greatest with %s&nbsp;=&nbsp;90° and vanishes with %s&nbsp;=&nbsp;0, when the loop is perpendicular to %s.')%(it('T'),it('α'),it('α'),it('B')),
       t('Con el doble de corriente en las bobinas que crean %s, el campo es el doble, y el par, también.','With twice the current in the coils that create %s, the field is twice as large, and so is the torque.')%it('B'),
       t('Con el doble de vueltas en la espira, las fuerzas son el doble, y el par, también.','With twice the turns in the loop, the forces are twice as large, and so is the torque.'),
       t('Con más diámetro, las fuerzas son mayores y actúan más lejos del centro de la espira. El par crece mucho.','With a larger diameter, the forces are greater and act farther from the centre of the loop. The torque grows a lot.')]
    return FIG(s,'mo%d'%p,[t('El campo, %s, empuja las dos mitades de la espira en sentidos contrarios. Esas fuerzas forman un par, %s.','The field, %s, pushes the two halves of the loop in opposite directions. Those forces form a torque, %s.')%(it('B'),it('T')),
      t('El dinamómetro mantiene quieta la espira con un par igual y opuesto, %s por %s, y así mide %s.','The dynamometer keeps the loop still with an equal and opposite torque, %s times %s, and so measures %s.')%(it('F'),it('R'),it('T')),u[p-1]],1)
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2),'p3':lambda en:d(en,3),'p4':lambda en:d(en,4)}
EXP=[('pp pp1','',['Por una espira situada en un campo magnético, <i>B</i>, pasa una corriente, <i>I</i>. Las fuerzas del campo sobre sus dos mitades son opuestas. No desplazan la espira, pero la giran hasta que su plano queda perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. En esta parte se cambia el ángulo de la espira, <i>α</i>.'],
  ['A loop placed in a magnetic field, <i>B</i>, carries a current, <i>I</i>. The forces of the field on its two halves are opposite. They do not move the loop, but they turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. In this part the angle of the loop, <i>α</i>, is changed.']),
 ('pp pp2','p2',['Por una espira situada en un campo magnético, <i>B</i>, pasa una corriente, <i>I</i>. Las fuerzas del campo sobre sus dos mitades son opuestas. No desplazan la espira, pero la giran hasta que su plano queda perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. En esta parte se cambia la corriente de las bobinas, <i>I</i>′, y con ella el campo.'],
  ['A loop placed in a magnetic field, <i>B</i>, carries a current, <i>I</i>. The forces of the field on its two halves are opposite. They do not move the loop, but they turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. In this part the current of the coils, <i>I</i>′, is changed, and with it the field.']),
 ('pp pp3','p3',['Por una espira situada en un campo magnético, <i>B</i>, pasa una corriente, <i>I</i>. Las fuerzas del campo sobre sus dos mitades son opuestas. No desplazan la espira, pero la giran hasta que su plano queda perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. En esta parte se cambia el número de vueltas de la espira.'],
  ['A loop placed in a magnetic field, <i>B</i>, carries a current, <i>I</i>. The forces of the field on its two halves are opposite. They do not move the loop, but they turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. In this part the number of turns of the loop is changed.']),
 ('pp pp4','p4',['Por una espira situada en un campo magnético, <i>B</i>, pasa una corriente, <i>I</i>. Las fuerzas del campo sobre sus dos mitades son opuestas. No desplazan la espira, pero la giran hasta que su plano queda perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. En esta parte se cambia el diámetro de la espira.'],
  ['A loop placed in a magnetic field, <i>B</i>, carries a current, <i>I</i>. The forces of the field on its two halves are opposite. They do not move the loop, but they turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. In this part the diameter of the loop is changed.'])]
