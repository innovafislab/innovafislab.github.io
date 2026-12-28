# Efecto Hall: los portadores, desviados hacia un borde de la hoja
from esq import *
CAR='emo-hall'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,y0,w,h=70,38,170,70
    # la hoja, con su espesor
    o+=P([(x0,y0),(x0+14,y0-11),(x0+w+14,y0-11),(x0+w,y0)],None,1.6,'rgba(139,152,166,.30)',True)+P([(x0+w,y0),(x0+w+14,y0-11),(x0+w+14,y0+h-11),(x0+w,y0+h)],None,1.6,'rgba(139,152,166,.45)',True)+R(x0,y0,w,h,None,1.7,'rgba(139,152,166,.16)',0)
    o+=Ke(x0+w,y0+h+7,x0+w+14,y0+h-4,'_d_',x0+w+26,y0+h+15,NA,10)
    # campo, hacia dentro
    for x in (x0+20,x0+63,x0+106,x0+149):
        for y in (y0+22,y0+52):o+=C(x,y,5.4,AZ,1.3)+L(x-3.8,y-3.8,x+3.8,y+3.8,AZ,1.3)+L(x-3.8,y+3.8,x+3.8,y-3.8,AZ,1.3)
    o+=T(x0+128,y0+h/2+7,'_B_',AZ,15)
    # la corriente y un portador que se desvía
    o+=F(18,y0+h/2,x0-6,y0+h/2,NA,2.4,9)+T(36,y0+h/2-9,'_I_',NA,15)+F(x0+w+20,y0+h/2,x0+w+60,y0+h/2,NA,2.4,9)
    o+=D('M%s %sC%s %s %s %s %s %s'%(x0+34,y0+37,x0+64,y0+37,x0+80,y0+30,x0+84,y0+13),RO,1.9)+V(x0+85,y0+10,-1.35,RO,8)+Bc(x0+34,y0+37,4,RO)+''.join(Bc(x0+12+i*21,y0+6,3.2,RO) for i in range(8))
    # la tensión entre los bordes
    X=x0+42;o+=P([(X,y0+h),(X,136),(X+46,136)],None,1.6)+ME_(X+60,136,'V',NA,13.5)+P([(X+74,136),(x0+w+66,136),(x0+w+66,14),(X+30,14),(X+30,y0-6)],None,1.6)+T(X+82,130,'_U_~{H}',NA,14,'start')
    o+=T(x0-2,y0-17,t('portadores','carriers'),RO,13,'start')
    return svg(344,156,o,t('Una hoja metálica recorrida por una corriente I y perpendicular a un campo magnético B. Los portadores de carga se desvían hacia el borde de arriba y entre los dos bordes aparece la tensión UH.','A metal foil carrying a current I and perpendicular to a magnetic field B. The charge carriers are deflected towards the top edge, and the voltage UH appears between the two edges.'))
DIB={'':d}
EXP=[('','',['Una corriente, <i>I</i>, recorre una hoja de cinc situada en un campo magnético, <i>B</i>, perpendicular a ella. La fuerza de Lorentz desvía los portadores de carga hacia un borde de la hoja. La carga que se acumula en los bordes crea un campo eléctrico, que crece hasta compensar esa fuerza, y entre los dos bordes queda una tensión, <i>U</i><sub>H</sub>. Es el efecto Hall.',
  'El signo de <i>U</i><sub>H</sub> indica si los portadores son electrones o huecos. En un metal hay muchísimos portadores y se mueven muy despacio, y por eso <i>U</i><sub>H</sub> es de unos microvoltios. Para medirla hay que amplificarla.'],
  ['A current, <i>I</i>, flows through a zinc foil placed in a magnetic field, <i>B</i>, perpendicular to it. The Lorentz force deflects the charge carriers towards one edge of the foil. The charge that builds up at the edges creates an electric field, which grows until it balances that force, and a voltage, <i>U</i><sub>H</sub>, remains between the two edges. This is the Hall effect.',
  'The sign of <i>U</i><sub>H</sub> tells whether the carriers are electrons or holes. In a metal there are a great many carriers and they move very slowly, and so <i>U</i><sub>H</sub> is a few microvolts. To measure it, it has to be amplified.'])]
