# Momento sobre una espira: las fuerzas sobre sus dos lados, vista desde arriba, y el dinamómetro que las equilibra
from esq import *
CAR='emo-momento-espiras'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y=112,82;a=math.radians(52);r=40
    # campo de las bobinas, uniforme
    for y in (Y-52,Y-26,Y,Y+26,Y+52):o+=F(26,y,202,y,AZ,1.3,6).replace('stroke-width="1.3"','stroke-width="1.3" opacity=".55"')
    o+=T(208,Y-47,'_B_',AZ,15,'start')
    # la espira, de canto; su perpendicular, n, forma alfa con B
    c,s=math.cos(a),math.sin(a);p1=(X-r*s,Y-r*c);p2=(X+r*s,Y+r*c)
    o+=L(p1[0]+7*s,p1[1]+7*c,p2[0]-7*s,p2[1]-7*c,NA,4)+C(*p1,6.5,NA,1.8)+Bc(*p1,2.4,NA)+C(*p2,6.5,NA,1.8)+L(p2[0]-4,p2[1]-4,p2[0]+4,p2[1]+4,NA,1.7)+L(p2[0]-4,p2[1]+4,p2[0]+4,p2[1]-4,NA,1.7)
    o+=L(X,Y,X+46*c,Y-46*s,None,1.4,'4 3')+T(X+20,Y-7,'_α_',None,15,'start').replace('x="%s"'%f(X+20),'x="%s"'%f(X+23))+AR(X,Y,19,0,-52,None,1.5,6)+T(p1[0]-3,p1[1]+20,'_I_',NA,14,'end')
    # las fuerzas, iguales y de sentido contrario
    o+=F(p1[0],p1[1]-8,p1[0],p1[1]-34,RO,2.4,9)+F(p2[0],p2[1]+8,p2[0],p2[1]+34,RO,2.4,9)
    o+=T(X,Y+76,t('espira, desde arriba','loop, from above'),None,13)
    # el dinamómetro de torsión: brazo R y fuerza F
    x,y=250,88;o+=C(x,y,5,None,1.8)+L(x+5,y,x+62,y,None,3)+F(x+62,y-4,x+62,y-38,NA,2.4,9)+T(x+69,y-22,'_F_',NA,15,'start')+K(x,y+17,x+62,y+17,'_R_',NA,0,17)+AR(x,y,20,-150,-25,RO,2,7)+T(x-2,y-27,'_T_',RO,15)
    o+=T(x+34,Y+76,t('dinamómetro','dynamometer'),None,13)
    return svg(344,166,o,t('Una espira con corriente en un campo magnético B, vista desde arriba. Las fuerzas sobre sus dos lados son opuestas y la hacen girar. Alfa es el ángulo entre su perpendicular y el campo. A la derecha, un dinamómetro equilibra el par T con una fuerza F en un brazo R.','A loop carrying a current in a magnetic field B, seen from above. The forces on its two sides are opposite and make it turn. Alpha is the angle between its perpendicular and the field. On the right, a dynamometer balances the torque T with a force F on an arm R.'))
DIB={'':d}
EXP=[('pp pp1','',['Por una espira pasa una corriente, <i>I</i>. Un campo magnético, <i>B</i>, ejerce fuerzas opuestas sobre las dos mitades de la espira. Estas fuerzas no desplazan la espira, pero forman un par, <i>T</i>, que tiende a girarla hasta que su plano quede perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. Un dinamómetro de torsión mantiene quieta la espira con un par igual y opuesto, y así mide <i>T</i>. En esta parte se cambia el ángulo de la espira, <i>α</i>.'],
  ['A loop carries a current, <i>I</i>. A magnetic field, <i>B</i>, exerts opposite forces on the two halves of the loop. These forces do not move the loop, but they form a torque, <i>T</i>, that tends to turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. A torsion dynamometer keeps the loop still with an equal and opposite torque, and so it measures <i>T</i>. In this part the angle of the loop, <i>α</i>, is changed.']),
 ('pp pp2','',['Por una espira pasa una corriente, <i>I</i>. Un campo magnético, <i>B</i>, ejerce fuerzas opuestas sobre las dos mitades de la espira. Estas fuerzas no desplazan la espira, pero forman un par, <i>T</i>, que tiende a girarla hasta que su plano quede perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. Un dinamómetro de torsión mantiene quieta la espira con un par igual y opuesto, y así mide <i>T</i>. En esta parte se cambia la corriente de las bobinas, <i>I</i>′, y con ella el campo.'],
  ['A loop carries a current, <i>I</i>. A magnetic field, <i>B</i>, exerts opposite forces on the two halves of the loop. These forces do not move the loop, but they form a torque, <i>T</i>, that tends to turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. A torsion dynamometer keeps the loop still with an equal and opposite torque, and so it measures <i>T</i>. In this part the current of the coils, <i>I</i>′, is changed, and with it the field.']),
 ('pp pp3','',['Por una espira pasa una corriente, <i>I</i>. Un campo magnético, <i>B</i>, ejerce fuerzas opuestas sobre las dos mitades de la espira. Estas fuerzas no desplazan la espira, pero forman un par, <i>T</i>, que tiende a girarla hasta que su plano quede perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. Un dinamómetro de torsión mantiene quieta la espira con un par igual y opuesto, y así mide <i>T</i>. En esta parte se cambia el número de vueltas de la espira.'],
  ['A loop carries a current, <i>I</i>. A magnetic field, <i>B</i>, exerts opposite forces on the two halves of the loop. These forces do not move the loop, but they form a torque, <i>T</i>, that tends to turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. A torsion dynamometer keeps the loop still with an equal and opposite torque, and so it measures <i>T</i>. In this part the number of turns of the loop is changed.']),
 ('pp pp4','',['Por una espira pasa una corriente, <i>I</i>. Un campo magnético, <i>B</i>, ejerce fuerzas opuestas sobre las dos mitades de la espira. Estas fuerzas no desplazan la espira, pero forman un par, <i>T</i>, que tiende a girarla hasta que su plano quede perpendicular al campo.',
  'En la práctica, dos bobinas de Helmholtz, con una corriente <i>I</i>′, crean el campo. Un dinamómetro de torsión mantiene quieta la espira con un par igual y opuesto, y así mide <i>T</i>. En esta parte se cambia el diámetro de la espira.'],
  ['A loop carries a current, <i>I</i>. A magnetic field, <i>B</i>, exerts opposite forces on the two halves of the loop. These forces do not move the loop, but they form a torque, <i>T</i>, that tends to turn it until its plane is perpendicular to the field.',
  'In the experiment, two Helmholtz coils, with a current <i>I</i>′, create the field. A torsion dynamometer keeps the loop still with an equal and opposite torque, and so it measures <i>T</i>. In this part the diameter of the loop is changed.'])]
