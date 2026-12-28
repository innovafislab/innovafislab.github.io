# Campo magnético en el eje de una bobina
from esq import *
CAR='amp-cmg'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y=74,84
    # la bobina, en perspectiva, y sus líneas de campo
    o+=L(18,Y,322,Y,GR,1.2,'6 4')
    for q in (-5,-1.6,1.6,5):o+=E(X+q,Y,24,54,NA,2.1)
    o+=L(X,Y,X,Y-54,None,1.4)+T(X+10,Y-20,'_R_',None,14)
    # el campo: flechas en el eje, cada vez más cortas
    for x,l in ((106,42),(164,30),(212,19),(250,12)):o+=F(x,Y,x+l,Y,AZ,2.6 if l>20 else 2.2,9 if l>20 else 7)
    o+=T(132,Y-10,'_B_~{z}',AZ,14)
    # la sonda, con su aparato
    xs=286;o+=L(xs,Y,xs+8,Y,None,4)+D('M%s %sC%s %s %s %s %s %s'%(xs+8,Y,xs+34,Y,xs+34,Y+20,xs+8,Y+36),None,1.6)+AP(xs-46,Y+37,72,28,'mT',None,'none',13)+Bc(xs,Y,3.2,RO)
    o+=T(xs-10,Y+82,t('teslámetro','teslameter'),None,13)+T(xs+4,Y-12,t('sonda','probe'),None,13)
    o+=K(X,24,xs,24,'_z_',NA,0,-6)+L(X,29,X,Y-58,NA,1,'2 3')+L(xs,29,xs,Y-26,NA,1,'2 3')
    o+=T(X,Y+76,t('bobina, _N_ vueltas','coil, _N_ turns'),NA,13)
    return svg(344,172,o,t('Una bobina de radio R y N vueltas crea en su eje un campo magnético, dibujado con flechas cada vez más cortas al alejarse. Una sonda lo mide a una distancia z del centro.','A coil of radius R and N turns creates a magnetic field on its axis, drawn with arrows that get shorter further away. A probe measures it at a distance z from the centre.'))
DIB={'':d}
EXP=[('','',['Una bobina circular lleva una corriente, y a su alrededor aparece un campo magnético, que es la suma de los campos de todas sus vueltas. En el eje de la bobina, el campo, <i>B<sub>z</sub></i>, tiene la dirección del propio eje, es máximo en el centro y disminuye al alejarse. Su valor se calcula con la ley de Biot y Savart.',
  'En la práctica, una sonda Hall conectada a un teslámetro mide el campo en el eje, a distintas distancias del centro, <i>z</i>. Con esas medidas se obtiene la permeabilidad del vacío, <i>μ</i><sub>0</sub>, la constante que relaciona la corriente con el campo que crea.'],
  ['A circular coil carries a current, and around it a magnetic field appears, which is the sum of the fields of all its turns. On the axis of the coil, the field, <i>B<sub>z</sub></i>, has the direction of the axis itself, is greatest at the centre and decreases farther away. Its value is worked out with the Biot-Savart law.',
  'In the experiment, a Hall probe connected to a teslameter measures the field on the axis, at different distances from the centre, <i>z</i>. Those measurements give the permeability of free space, <i>μ</i><sub>0</sub>, the constant that relates the current to the field it creates.'])]
