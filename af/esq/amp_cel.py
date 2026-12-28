# Campo eléctrico entre dos placas: parte 1, con más tensión; parte 2, con más separación. Lo mueve af/amp-cel/dib.js
from mov import *
CAR='amp-cel'
def d(en,p):
    t=lambda a,b:b if en else a;o='';x1=92;x2=196 if p==1 else 156;Y0,Y1=30,134
    o+=B(x1-5,Y0,5,Y1-Y0,RO,1.5)+GC('pl',B(0,Y0,5,Y1-Y0,AZ,1.5)+''.join(L(10.5,Y0+7+i*13,17,Y0+7+i*13,AZ,1.7) for i in range(8)),TR(x2,0))+GC('mas',''.join(L(x1-16,Y0+7+i*13,x1-9.5,Y0+7+i*13,RO,1.7)+L(x1-12.7,Y0+3.8+i*13,x1-12.7,Y0+10.2+i*13,RO,1.7) for i in range(8)))
    o+=''.join(FL('li',x1+5,Y0+7+i*13,x2-5,Y0+7+i*13,GR,1.7,7) for i in range(8))+GC('te',T(0,Y0-10,'_E_',NA,15),TR((x1+x2)/2,0))
    # la fuente
    o+=PA('ci','',None,1.6)+PI(125,166,0)+GC('v1',T(136,185,'Δ_V_',NA,14,'start'))+GC('v2',T(136,185,'2Δ_V_',NA,14,'start'),NV)
    o+=CO('dd',x1,148,x2,148)+GC('d1',T(0,0,'_d_',NA,14))+GC('d2',T(0,0,'2_d_',NA,14),NV)
    # el medidor, en el centro de la placa, y lo que marca
    o+=R(42,72,24,24,None,1.7,'none',3)+L(66,84,x1-5,84,None,3)+T(40,114,t('medidor','field'),None,12.5)+T(40,129,t('de campo','meter'),None,12.5)
    o+=B(294,30,26,104,GR,3,.18)+'<rect class="ba" x="294" y="82" width="26" height="52" rx="3" fill="%s"/>'%NA+T(307,152,t('campo, _E_','field, _E_'),NA,13)
    s=svg(344,196,o,t('Dos placas metálicas separadas una distancia d, con una tensión entre ellas: una con carga positiva y otra con carga negativa. Entre las dos, el campo eléctrico E. Un medidor lo lee en el centro de una placa. ','Two metal plates a distance d apart, with a voltage between them: one with positive charge and the other with negative charge. Between them, the electric field E. A meter reads it at the centre of one plate. ')+(t('Con el doble de tensión, el campo es el doble.','With twice the voltage, the field is twice as large.') if p==1 else t('Con el doble de separación, el campo es la mitad.','With twice the separation, the field is half as large.')))
    return FIG(s,'ce%d'%p,[t('La fuente carga las placas con signos opuestos, y entre ellas aparece un campo eléctrico, %s.','The supply charges the plates with opposite signs, and an electric field, %s, appears between them.')%it('E'),
      t('Con el doble de tensión hay el doble de carga en las placas, y el campo es el doble.','With twice the voltage there is twice the charge on the plates, and the field is twice as large.') if p==1 else t('Con la misma tensión y el doble de separación, el campo es la mitad.','With the same voltage and twice the separation, the field is half as large.')],1)
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A1,I1='Dos placas metálicas paralelas se conectan a una tensión, Δ<i>V</i>. Las placas se cargan con signos opuestos, y entre ellas aparece un campo eléctrico, <i>E</i>, dirigido de la placa positiva a la negativa. Si la separación, <i>d</i>, es pequeña frente al tamaño de las placas, el campo es uniforme, salvo cerca de los bordes.','Two parallel metal plates are connected to a voltage, Δ<i>V</i>. The plates charge with opposite signs, and an electric field, <i>E</i>, appears between them, directed from the positive plate to the negative one. If the separation, <i>d</i>, is small compared with the size of the plates, the field is uniform, except near the edges.'
EXP=[('pp pp1','',[A1,'Un medidor de campo, situado en el centro de una de las placas, mide <i>E</i>. En esta parte se estudia cómo varía el campo con la tensión, sin mover las placas.'],
  [I1,'A field meter, placed at the centre of one of the plates, measures <i>E</i>. This part studies how the field changes with the voltage, without moving the plates.']),
 ('pp pp2','p2',[A1,'Un medidor de campo, situado en el centro de una de las placas, mide <i>E</i>. En esta parte se estudia cómo varía el campo con la separación de las placas, sin cambiar la tensión.'],
  [I1,'A field meter, placed at the centre of one of the plates, measures <i>E</i>. This part studies how the field changes with the separation of the plates, without changing the voltage.'])]
