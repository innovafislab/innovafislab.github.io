# Campo magnético en el eje de una bobina. Lo mueve af/amp-cmg/dib.js
from mov import *
CAR='amp-cmg'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y=66,70
    # la bobina, en perspectiva: la mitad de atrás, las líneas de campo y la mitad de delante
    o+=''.join(D('M%s %sA20 48 0 0 1 %s %s'%(f(X+q),Y+48,f(X+q),Y-48),NJ,2,op=.55) for q in (-4,0,4))
    o+=GC('lin',''.join(D(q,AZ,1.3,op=.7) for q in ('M%s %sC%s %s %s %s %s %s'%(X,Y-24,X+34,Y-24,X+62,Y-34,X+76,Y-54),'M%s %sC%s %s %s %s %s %s'%(X,Y+24,X+34,Y+24,X+62,Y+34,X+76,Y+54),'M%s %sC%s %s %s %s %s %s'%(X,Y-24,X-26,Y-24,X-46,Y-34,X-56,Y-56),'M%s %sC%s %s %s %s %s %s'%(X,Y+24,X-26,Y+24,X-46,Y+34,X-56,Y+56)))+L(8,Y,326,Y,GR,1.2,'5 4'))+T(322,Y-7,t('eje','axis'),GR,12.5)
    o+=''.join(D('M%s %sA20 48 0 0 1 %s %s'%(f(X+q),Y-48,f(X+q),Y+48),NJ,2.2) for q in (-4,0,4))+GC('io',''.join(Bc(0,0,2.9,NJ) for i in range(6)))+T(X+4,14,t('bobina, _I_','coil, _I_'),NJ,12.5)
    o+=L(X,Y,X,Y-46,None,1.4)+T(X+4,Y-11,'_R_',None,13,'start')+FL('bz',X,Y,X+44,Y,AZ,3,9)+GC('tb',T(0,0,'_B_~{z}',AZ,14),TR(X+40,Y-10))
    # la sonda
    o+=GC('so',L(0,0,26,0,None,4)+Bc(0,0,3.4,RO)+GC('ts',T(0,18,t('sonda Hall','Hall probe'),None,12.5),TR(24,0)),TR(X,Y))
    # el campo a lo largo del eje, a la misma escala
    y0=186;o+=F(X,y0,334,y0,None,1.5,7)+L(X,y0,X,y0-60,None,1.5)+T(326,y0+17,'_z_',None,14)+T(X-8,y0-50,'_B_~{z}',AZ,14,'end')+PA('cu','',AZ,2.3)+'<circle class="pu" r="0" fill="%s"/>'%AZ+PA('lz','',GR,1,'2 3')+T(X+6,y0+17,t('centro de la bobina','centre of the coil'),None,12.5)
    s=svg(344,206,o,t('Una bobina de radio R lleva una corriente y crea un campo magnético. Una sonda lo mide en el eje, a una distancia z del centro. Debajo, el campo frente a la distancia: es máximo en el centro y disminuye al alejarse.','A coil of radius R carries a current and creates a magnetic field. A probe measures it on the axis, at a distance z from the centre. Below, the field against the distance: it is greatest at the centre and decreases farther away.'))
    return FIG(s,'cmg',[t('La corriente de la bobina, %s, crea un campo magnético, la suma de los de todas sus vueltas.','The current of the coil, %s, creates a magnetic field, the sum of those of all its turns.')%it('I'),
      t('En el eje de la bobina, el campo, %s, es máximo en el centro y disminuye con la distancia, %s.','On the axis of the coil, the field, %s, is greatest at the centre and decreases with the distance, %s.')%(it('B','z'),it('z'))],1)
DIB={'':d}
EXP=[('','',['Una bobina circular lleva una corriente, y a su alrededor aparece un campo magnético. En el eje de la bobina, el campo, <i>B<sub>z</sub></i>, tiene la dirección del propio eje, es máximo en el centro y disminuye al alejarse. Su valor se calcula con la ley de Biot y Savart.',
  'En la práctica, una sonda Hall conectada a un teslámetro mide el campo en el eje, a distintas distancias del centro, <i>z</i>. Con esas medidas se obtiene la permeabilidad del vacío, <i>μ</i><sub>0</sub>, la constante que relaciona la corriente con el campo que crea.'],
  ['A circular coil carries a current, and around it a magnetic field appears. On the axis of the coil, the field, <i>B<sub>z</sub></i>, has the direction of the axis itself, is greatest at the centre and decreases farther away. Its value is worked out with the Biot-Savart law.',
  'In the experiment, a Hall probe connected to a teslameter measures the field on the axis, at different distances from the centre, <i>z</i>. Those measurements give the permeability of free space, <i>μ</i><sub>0</sub>, the constant that relates the current to the field it creates.'])]
