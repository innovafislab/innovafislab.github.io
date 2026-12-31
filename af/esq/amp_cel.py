# Campo eléctrico entre dos placas: parte 1, con más tensión; parte 2, con más separación. Lo mueve af/amp-cel/dib.js
from mov import *
CAR='amp-cel'
# Como en la mesa: el medidor, detrás de la placa de la derecha, que es la negativa; la que se mueve es la otra. El campo, naranja, y las cargas, rojas y azules, como en «Ver campo eléctrico» (30 dic 2026)
def d(en,p):
    t=lambda a,b:b if en else a;o='';x2=201;x1=97 if p==1 else 137;Y0,Y1=30,134
    o+=GC('pl',B(-5,Y0,5,Y1-Y0,GR,1.5)+''.join(L(-16,Y0+7+i*13,-9.5,Y0+7+i*13,RO,1.8)+L(-12.7,Y0+3.8+i*13,-12.7,Y0+10.2+i*13,RO,1.8) for i in range(8))+T(-46,79,t('placa','positive'),None,12.5)+T(-46,94,t('positiva','plate'),None,12.5),TR(x1,0))+B(x2,Y0,5,Y1-Y0,GR,1.5)+T(x2+48,41,t('placa','negative'),None,12.5)+T(x2+48,56,t('negativa','plate'),None,12.5)+GC('men',''.join(L(x2+10,Y0+7+i*13,x2+16.5,Y0+7+i*13,AZ,1.8) for i in range(8)))
    o+=''.join(FL('li',x1+5,Y0+7+i*13,x2-5,Y0+7+i*13,NJ,1.7,7) for i in range(8))+GC('te',T(0,Y0-10,'_E_',NJ,15),TR((x1+x2)/2,0))
    # la fuente
    o+=PA('ci','',None,1.6)+GC('pi',PI(0,166,0)+GC('v1',T(11,185,'Δ_V_',None,14,'start'))+GC('v2',T(11,185,'2Δ_V_',None,14,'start'),NV),TR((x1+x2)/2,0))
    o+=CO('dd',x1,148,x2,148,'currentColor')+GC('d1',T(0,0,'_d_',None,14))+GC('d2',T(0,0,'2_d_',None,14),NV)
    # el medidor, detrás de la placa de la derecha, y lo que marca
    o+=L(x2+5,84,x2+34,84,None,3)+R(x2+34,72,26,24,None,1.7,'none',3)+T(x2+50,112,t('medidor','field'),None,12.5)+T(x2+50,127,t('de campo','meter'),None,12.5)
    o+=B(298,30,26,104,GR,3,.18)+'<rect class="ba" x="298" y="82" width="26" height="52" rx="3" fill="%s"/>'%NJ+T(310,152,t('campo, _E_','field, _E_'),NJ,13)
    s=svg(344,196,o,t('Dos placas metálicas separadas una distancia d, con una tensión entre ellas: una con carga positiva y otra con carga negativa. Entre las dos, el campo eléctrico E. Un medidor lo lee en el centro de una placa. ','Two metal plates a distance d apart, with a voltage between them: one with positive charge and the other with negative charge. Between them, the electric field E. A meter reads it at the centre of one plate. ')+(t('Con el doble de tensión, el campo es el doble.','With twice the voltage, the field is twice as large.') if p==1 else t('Con el doble de separación, el campo es la mitad.','With twice the separation, the field is half as large.')))
    return FIG(s,'ce%d'%p,[t('La fuente carga una placa positiva y la otra negativa, y entre las dos aparece un campo eléctrico, %s.','The supply charges one plate positively and the other negatively, and an electric field, %s, appears between them.')%it('E'),
      t('Con el doble de tensión hay el doble de carga en las placas, y el campo es el doble.','With twice the voltage there is twice the charge on the plates, and the field is twice as large.') if p==1 else t('Con la misma tensión y el doble de separación, el campo es la mitad.','With the same voltage and twice the separation, the field is half as large.')],1)
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A1,I1='Dos placas metálicas paralelas se conectan a una tensión, Δ<i>V</i>. Una queda positiva y la otra negativa, y entre ellas aparece un campo eléctrico, <i>E</i>, dirigido de la positiva a la negativa. Si la separación, <i>d</i>, es pequeña frente al tamaño de las placas, el campo es uniforme, salvo cerca de los bordes.','Two parallel metal plates are connected to a voltage, Δ<i>V</i>. One is left positive and the other negative, and an electric field, <i>E</i>, appears between them, directed from the positive one to the negative one. If the separation, <i>d</i>, is small compared with the size of the plates, the field is uniform, except near the edges.'
EXP=[('pp pp1','',[A1,'Un medidor de campo, situado en el centro de la placa negativa, mide <i>E</i>. En esta parte se estudia cómo varía el campo con la tensión, sin mover las placas.'],
  [I1,'A field meter, placed at the centre of the negative plate, measures <i>E</i>. This part studies how the field changes with the voltage, without moving the plates.']),
 ('pp pp2','p2',[A1,'Un medidor de campo, situado en el centro de la placa negativa, mide <i>E</i>. En esta parte se estudia cómo varía el campo con la separación de las placas, sin cambiar la tensión.'],
  [I1,'A field meter, placed at the centre of the negative plate, measures <i>E</i>. This part studies how the field changes with the separation of the plates, without changing the voltage.'])]
