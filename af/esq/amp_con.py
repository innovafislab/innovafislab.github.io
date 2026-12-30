# Condensador de placas: planchas de un material entre dos placas. Lo mueve af/amp-con/dib.js
from mov import *
CAR='amp-con'
# Las placas, de pie, como en la mesa y en la pizarra; las planchas, del color de las de verdad; las cargas, rojas y azules, como en «Ver campo» (30 dic 2026)
def d(en):
    t=lambda a,b:b if en else a;o='';XA,Y0,Y1=82,24,140;H=Y1-Y0
    # la placa de la izquierda, la positiva, y las planchas, con sus moléculas orientadas
    o+=B(XA-7,Y0,7,H,GR,1.5)+GC('po',''.join(L(XA-17,Y0+5.5+9.5*i,XA-11,Y0+5.5+9.5*i,RO,1.7)+L(XA-14,Y0+2.5+9.5*i,XA-14,Y0+8.5+9.5*i,RO,1.7) for i in range(12)))
    for j in range(3):o+=GC('pn',R(.7,Y0+4,16,H-8,AM,1.4,'rgba(214,178,92,.20)',2)+''.join(E(8.7,Y0+14.5+14.5*i,5.6,3.4,GR,1.1)+Bc(6.1,Y0+14.5+14.5*i,1.8,AZ)+Bc(11.3,Y0+14.5+14.5*i,1.8,RO) for i in range(7)),TR(XA+17*j,0))
    # la otra placa, la negativa
    o+=GC('su',B(0,Y0,7,H,GR,1.5)+GC('ne',''.join(L(11,Y0+5.5+9.5*i,17,Y0+5.5+9.5*i,AZ,1.7) for i in range(12)))+T(14,160,t('placa','plate'),None,12,'start'),TR(XA+17,0))
    o+=CO('dd',XA,152,XA+17,152,'currentColor')+GC('td',T(0,0,'_d_',None,14),TR(XA+8,170))
    # el polímetro, y lo que marca
    o+=PA('hi','',None,1.6)+P([(XA-3.5,Y0),(XA-3.5,8),(240,8),(240,62)],None,1.6)+R(224,62,32,36,None,1.7,'none',4)+T(240,85,'_C_~{m}',NA,13)+T(240,114,t('polímetro','multimeter'),None,12)+B(302,26,24,114,GR,3,.18)+'<rect class="ba" x="302" y="86" width="24" height="54" rx="3" fill="%s"/>'%NA+T(300-2*en,158,t('capacidad, _C_~{m}','capacitance, _C_~{m}'),NA,12-.7*en)
    o+=T(XA-20,160,t('placa','plate'),None,12,'end')+GC('ta',T(XA+8,188,t('aire entre las placas','air between the plates'),None,12.5),NV)+GC('tm',T(XA+8,188,t('planchas del material','sheets of the material'),'#a87a00',12.5))
    s=svg(344,194,o,t('Dos placas metálicas con planchas de un material aislante entre ellas, separadas una distancia d. El material se polariza, y las placas guardan más carga con la misma tensión. Un polímetro mide su capacidad, menor cuantas más planchas hay.','Two metal plates with sheets of an insulating material between them, a distance d apart. The material is polarised, and the plates hold more charge at the same voltage. A multimeter measures their capacitance, smaller the more sheets there are.'))
    return FIG(s,'cdp',[t('Las dos placas guardan cargas opuestas. La capacidad es la carga que cabe en cada una por cada voltio.','The two plates hold opposite charges. The capacitance is the charge that fits on each one per volt.'),
      t('El material de la plancha se polariza y debilita el campo entre las placas. Con la misma tensión cabe más carga.','The material of the sheet is polarised and weakens the field between the plates. More charge fits at the same voltage.'),
      t('Con más planchas, la separación de las placas, %s, es mayor, y la capacidad disminuye.','With more sheets, the separation of the plates, %s, is greater, and the capacitance decreases.')%it('d')],1)
DIB={'':d}
EXP=[('','',['Dos placas metálicas paralelas, conectadas a una tensión, almacenan cargas iguales y de signo opuesto. El cociente entre la carga y la tensión es la capacidad, que depende de la superficie de las placas, <i>S</i>, de su separación, <i>d</i>, y de la permitividad del material que hay entre ellas, <i>ε</i>.',
  'En la práctica se ponen entre las placas varias planchas de un material aislante, y el número de planchas fija la separación. Un polímetro mide la capacidad, <i>C</i><sub>m</sub>, con distintos números de planchas, y de esas medidas se obtiene <i>ε</i>.'],
  ['Two parallel metal plates, connected to a voltage, store equal and opposite charges. The ratio of the charge to the voltage is the capacitance, which depends on the area of the plates, <i>S</i>, on their separation, <i>d</i>, and on the permittivity of the material between them, <i>ε</i>.',
  'In the experiment, several sheets of an insulating material are placed between the plates, and the number of sheets sets the separation. A multimeter measures the capacitance, <i>C</i><sub>m</sub>, with different numbers of sheets, and those measurements give <i>ε</i>.'])]
