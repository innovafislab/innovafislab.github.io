# Condensador de placas: planchas de un material entre dos placas. Lo mueve af/amp-con/dib.js
from mov import *
CAR='amp-con'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1,YB=52,226,150
    o+=B(x0,YB,x1-x0,7,GR,1.5)+GC('ne',''.join(L(x0+8+14.6*i-3,YB+14,x0+8+14.6*i+3,YB+14,AZ,1.7) for i in range(12)))
    # las planchas, con sus moléculas orientadas
    for j in range(3):o+=GC('pn',R(x0+4,-17,x1-x0-8,16,AZ,1.5,'rgba(63,134,201,.18)',2)+''.join(E(x0+18+19.6*i,-9,3.4,5.6,GR,1.1)+Bc(x0+18+19.6*i,-11.6,1.8,AZ)+Bc(x0+18+19.6*i,-6.4,1.8,RO) for i in range(8)),TR(0,YB-17*j))
    o+=GC('su',B(x0,-7,x1-x0,7,GR,1.5)+GC('po',''.join(L(x0+8+14.6*i-3,-15,x0+8+14.6*i+3,-15,RO,1.7)+L(x0+8+14.6*i,-18,x0+8+14.6*i,-12,RO,1.7) for i in range(12))),TR(0,YB-17))
    o+=CO('dd',36,YB,36,YB-17)+GC('td',T(0,0,'_d_',NA,14,'end'),TR(29,YB-4))
    # el polímetro, y lo que marca
    o+=PA('hi','',None,1.6)+L(x1,YB+4,262,YB+4,None,1.6)+L(262,YB+4,262,118,None,1.6)+R(246,82,32,36,None,1.7,'none',4)+T(262,105,'_C_~{m}',NA,13)+B(302,40,24,114,GR,3,.18)+'<rect class="ba" x="302" y="100" width="24" height="54" rx="3" fill="%s"/>'%NA+T(312,172,t('capacidad','capacitance'),NA,12.5)
    o+=GC('ta',T(140,188,t('aire entre las placas','air between the plates'),None,12.5),NV)+GC('tm',T(140,188,t('planchas del material','sheets of the material'),AZ,12.5))
    s=svg(344,194,o,t('Dos placas metálicas con planchas de un material aislante entre ellas, separadas una distancia d. El material se polariza, y las placas guardan más carga con la misma tensión. Un polímetro mide su capacidad, menor cuantas más planchas hay.','Two metal plates with sheets of an insulating material between them, a distance d apart. The material is polarised, and the plates hold more charge at the same voltage. A multimeter measures their capacitance, smaller the more sheets there are.'))
    return FIG(s,'cdp',[t('Las placas guardan carga. La capacidad es la carga que cabe en cada una por cada voltio.','The plates hold charge. The capacitance is the charge that fits on each one per volt.'),
      t('El material se polariza y debilita el campo, así que con la misma tensión cabe más carga.','The material is polarised and weakens the field, so more charge fits at the same voltage.'),
      t('Con más planchas, las placas quedan más separadas, y la capacidad disminuye.','With more sheets, the plates are farther apart, and the capacitance decreases.')],1)
DIB={'':d}
EXP=[('','',['Dos placas metálicas paralelas, conectadas a una tensión, almacenan cargas iguales y de signo opuesto. El cociente entre la carga y la tensión es la capacidad, que depende de la superficie de las placas, <i>S</i>, de su separación, <i>d</i>, y de la permitividad del material que hay entre ellas, <i>ε</i>.',
  'En la práctica se ponen entre las placas varias planchas de un material aislante, y el número de planchas fija la separación. Un polímetro mide la capacidad, <i>C</i><sub>m</sub>, con distintos números de planchas, y de esas medidas se obtiene <i>ε</i>.'],
  ['Two parallel metal plates, connected to a voltage, store equal and opposite charges. The ratio of the charge to the voltage is the capacitance, which depends on the area of the plates, <i>S</i>, on their separation, <i>d</i>, and on the permittivity of the material between them, <i>ε</i>.',
  'In the experiment, several sheets of an insulating material are placed between the plates, and the number of sheets sets the separation. A multimeter measures the capacitance, <i>C</i><sub>m</sub>, with different numbers of sheets, and those measurements give <i>ε</i>.'])]
