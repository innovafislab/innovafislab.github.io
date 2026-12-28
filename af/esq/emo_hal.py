# Efecto Hall: los portadores, desviados hacia un borde de la hoja. Lo mueve af/emo-hall/dib.js
from mov import *
CAR='emo-hall'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,y0,w,h=70,38,170,72
    o+=P([(x0,y0),(x0+14,y0-11),(x0+w+14,y0-11),(x0+w,y0)],None,1.6,'rgba(139,152,166,.30)',True)+P([(x0+w,y0),(x0+w+14,y0-11),(x0+w+14,y0+h-11),(x0+w,y0+h)],None,1.6,'rgba(139,152,166,.45)',True)+R(x0,y0,w,h,None,1.7,'rgba(139,152,166,.16)',0)
    o+=Ke(x0+w,y0+h+7,x0+w+14,y0+h-4,'_d_',x0+w+26,y0+h+15,NA,10)
    o+=GC('ca',''.join(C(x,y,5.4,AZ,1.3)+L(x-3.8,y-3.8,x+3.8,y+3.8,AZ,1.3)+L(x-3.8,y+3.8,x+3.8,y-3.8,AZ,1.3) for x in (x0+20,x0+63,x0+106,x0+149) for y in (y0+22,y0+52))+T(x0+128,y0+h/2+6,'_B_',AZ,15))
    o+=F(18,y0+h/2,x0-6,y0+h/2,NA,2.4,9)+T(36,y0+h/2-9,'_I_',NA,15)+F(x0+w+20,y0+h/2,x0+w+56,y0+h/2,NA,2.4,9)
    o+='<defs><clipPath id="hal"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath></defs><g clip-path="url(#hal)">'%(x0+1,y0+1,w-2,h-2)+GC('po',''.join(Bc(0,0,3.6,RO) for i in range(17)))+'</g>'
    o+=GC('ac',''.join(Bc(x0+11+i*21.2,y0+6,3.3,RO) for i in range(8)))+GC('fa',''.join(L(x0+11+i*21.2-3.2,y0+h-6,x0+11+i*21.2+3.2,y0+h-6,AZ,1.9) for i in range(8)))
    # las dos fuerzas sobre un portador
    X=x0+84;o+=GC('fz',Bc(X,y0+h/2,4.4,RO)+F(X,y0+h/2,X,y0+h/2-25,VE,2.3,8)+F(X,y0+h/2,X,y0+h/2+25,VI,2.3,8))
    X=x0+42;o+=P([(X,y0+h),(X,138),(X+46,138)],None,1.6)+C(X+60,138,14)+GC('ag',L(0,6,0,-9,NA,2),TR(X+60,138))+Bc(X+60,144,2,NA)+P([(X+74,138),(x0+w+64,138),(x0+w+64,14),(X+30,14),(X+30,y0-6)],None,1.6)+T(X+82,131,'_U_~{H}',NA,14,'start')
    o+=T(x0-2,y0-17,t('portadores','carriers'),RO,12.5,'start')
    s=svg(344,158,o,t('Una hoja metálica recorrida por una corriente I y perpendicular a un campo magnético B. Los portadores de carga se desvían hacia el borde de arriba, y entre los dos bordes aparece la tensión UH.','A metal foil carrying a current I and perpendicular to a magnetic field B. The charge carriers are deflected towards the top edge, and the voltage UH appears between the two edges.'))
    return FIG(s,'hal',[t('Sin campo magnético, los portadores de la corriente avanzan rectos por la hoja.','Without a magnetic field, the carriers of the current go straight along the foil.'),
      t('El campo los desvía hacia un borde. Ahí se acumula carga, y falta en el otro.','The field deflects them towards one edge. Charge builds up there, and is missing at the other.'),
      t('Esa carga empuja en contra, hasta que las dos fuerzas se igualan. Entre los bordes queda %s.','That charge pushes back, until the two forces are equal. %s remains between the edges.')%it('U','H')],2)
DIB={'':d}
EXP=[('','',['Una corriente, <i>I</i>, recorre una hoja de cinc situada en un campo magnético, <i>B</i>, perpendicular a ella. La fuerza de Lorentz desvía los portadores de carga hacia un borde de la hoja. La carga que se acumula en los bordes crea un campo eléctrico, que crece hasta compensar esa fuerza, y entre los dos bordes queda una tensión, <i>U</i><sub>H</sub>. Es el efecto Hall.',
  'El signo de <i>U</i><sub>H</sub> indica si los portadores son electrones o huecos. En un metal hay muchísimos portadores y se mueven muy despacio, y por eso <i>U</i><sub>H</sub> es de unos microvoltios. Para medirla hay que amplificarla.'],
  ['A current, <i>I</i>, flows through a zinc foil placed in a magnetic field, <i>B</i>, perpendicular to it. The Lorentz force deflects the charge carriers towards one edge of the foil. The charge that builds up at the edges creates an electric field, which grows until it balances that force, and a voltage, <i>U</i><sub>H</sub>, remains between the two edges. This is the Hall effect.',
  'The sign of <i>U</i><sub>H</sub> tells whether the carriers are electrons or holes. In a metal there are a great many carriers and they move very slowly, and so <i>U</i><sub>H</sub> is a few microvolts. To measure it, it has to be amplified.'])]
