# Inducción (Electromagnetismo): el dibujo de amp_ind.py, con lo que cambia en cada una de las cuatro partes
from mov import *
from amp_ind import d,A1,I1,B1,B2
CAR='emo-ind'
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2),'p3':lambda en:d(en,3),'p4':lambda en:d(en,4)}
EXP=[('p1','',[A1,B1[0]],[I1,B1[1]]),('p2','p2',[A1,B2[0]],[I1,B2[1]]),
 ('p3','p3',[A1,'En esta parte se cambia el número de vueltas de la bobina secundaria, <i>N</i><sub>2</sub>. En cada vuelta se induce la misma tensión, y las tensiones de todas las vueltas se suman, porque están en serie.'],
  [I1,'In this part the number of turns of the secondary coil, <i>N</i><sub>2</sub>, is changed. The same voltage is induced in each turn, and the voltages of all the turns add up, because they are in series.']),
 ('p4','p4',[A1,'En esta parte se cambia el diámetro de la bobina secundaria, 2<i>R</i>. El flujo magnético es proporcional a la sección de la bobina, <i>A</i>, y la tensión inducida también.'],
  [I1,'In this part the diameter of the secondary coil, 2<i>R</i>, is changed. The magnetic flux is proportional to the cross-section of the coil, <i>A</i>, and so is the induced voltage.'])]
