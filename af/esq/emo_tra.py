# Transformador: el núcleo, los dos devanados, el flujo y lo que se mide
from esq import *
CAR='emo-transformador'
def d(en,p):
    t=lambda a,b:b if en else a;o='';x0,y0,x1,y1,g=112,20,232,132,22
    o+=D('M%d %dH%dV%dH%dZM%d %dH%dV%dH%dZ'%(x0,y0,x1,y1,x0,x0+g,y0+g,x1-g,y1-g,x0+g),None,1.7,'rgba(139,152,166,.30)').replace('<path','<path fill-rule="evenodd"')
    # el flujo, que circula por el hierro y cambia de sentido
    xm=(x0+x1)/2;o+=K(xm-26,y0+g/2,xm+26,y0+g/2,'',AZ,0,0,'middle',13,1.9)+K(xm-26,y1-g/2,xm+26,y1-g/2,'',AZ,0,0,'middle',13,1.9)+T(xm,(y0+y1)/2+5,t('flujo','flux'),AZ,13)
    n1,n2=8,(8 if p!=3 else 5)
    for i in range(n1):y=y0+g+8+i*7.6;o+=L(x0-5,y+3,x0+g+5,y-3,NA,2.3)
    for i in range(n2):y=y0+g+8+(8-n2)*3.8+i*7.6;o+=L(x1-g-5,y+3,x1+5,y-3,RO,2.3)
    ya,yb=y0+g+11,y0+g+8+7*7.6+3;yc,yd=ya+(8-n2)*3.8,yb-(8-n2)*3.8
    # primario: generador y medida
    o+=P([(x0-5,ya),(x0-5,ya)])
    if p==2:
        o+=P([(x0-5,ya),(76,ya)],NA,1.6)+ME_(63,ya,'A',NA)+P([(50,ya),(26,ya),(26,69)],NA,1.6)+AC(26,82)+P([(26,95),(26,yb),(x0-5,yb)],NA,1.6)+T(63,ya-20,'_I_~{1}',NA,14)
        o+=P([(x1+5,yc),(318,yc),(318,69)],RO,1.6)+ME_(318,82,'A',NA)+P([(318,95),(318,yd),(x1+5,yd)],RO,1.6)+T(318,yc-9,'_I_~{2}',NA,14)
    else:
        o+=P([(x0-5,ya),(22,ya),(22,69)],NA,1.6)+AC(22,82)+P([(22,95),(22,yb),(x0-5,yb)],NA,1.6)+P([(66,ya),(66,69)],None,1.5)+ME_(66,82,'V',NA)+P([(66,95),(66,yb)],None,1.5)+ND(66,ya)+ND(66,yb)+T(66,ya-10,'_V_~{1}',NA,14)
        o+=P([(x1+5,yc),(262,yc),(262,ya),(300,ya),(300,69)],RO,1.6)+ME_(300,82,'V',NA)+P([(300,95),(300,yb),(262,yb),(262,yd),(x1+5,yd)],RO,1.6)+T(300,ya-10,'_V_~{2}',NA,14)
    o+=T(xm,13,t('núcleo de hierro','iron core'),None,13)
    o+=T(x0-8,y1+16,t('primario, _N_~{1}','primary, _N_~{1}'),NA,13)+T(x1+10,y1+16,t('secundario, _N_~{2}','secondary, _N_~{2}'),RO,13)
    return svg(344,158,o,t('Un núcleo de hierro con dos bobinas. La primaria, de N1 espiras, está conectada a un generador de corriente alterna; la secundaria, de N2 espiras, a un '+('amperímetro.' if p==2 else 'voltímetro.')+' El flujo magnético circula por el hierro de una a otra.','An iron core with two coils. The primary, of N1 turns, is connected to an alternating-current generator; the secondary, of N2 turns, to '+('an ammeter.' if p==2 else 'a voltmeter.')+' The magnetic flux flows through the iron from one to the other.'))
DIB={'p%d'%p:(lambda p:lambda en:d(en,p))(p) for p in (1,2,3)}
EXP=[('pp pp1','p1',['Un transformador tiene dos bobinas sobre un mismo núcleo de hierro, el primario y el secundario. La corriente alterna del primario crea un flujo magnético variable, y el núcleo lo lleva hasta el secundario. Si todo el flujo atraviesa las dos bobinas, en todas las espiras se induce la misma tensión, según la ley de Faraday. Por eso la tensión de cada bobina, <i>V</i><sub>1</sub> y <i>V</i><sub>2</sub>, es proporcional a su número de espiras, <i>N</i><sub>1</sub> y <i>N</i><sub>2</sub>.',
  'En un transformador real, una pequeña parte del flujo se escapa del hierro, y la tensión de salida es algo menor.'],
  ['A transformer has two coils on the same iron core, the primary and the secondary. The alternating current of the primary creates a changing magnetic flux, and the core takes it to the secondary. If all the flux goes through the two coils, the same voltage is induced in all the turns, according to Faraday’s law. That is why the voltage of each coil, <i>V</i><sub>1</sub> and <i>V</i><sub>2</sub>, is proportional to its number of turns, <i>N</i><sub>1</sub> and <i>N</i><sub>2</sub>.',
  'In a real transformer, a small part of the flux escapes from the iron, and the output voltage is somewhat lower.']),
 ('pp pp2','p2',['Un transformador tiene dos bobinas sobre un mismo núcleo de hierro, el primario y el secundario. La corriente alterna del primario crea un flujo magnético variable, y el núcleo lo lleva hasta el secundario. Si todo el flujo atraviesa las dos bobinas, en todas las espiras se induce la misma tensión, según la ley de Faraday. Si además no hay pérdidas, la potencia de salida es igual a la de entrada, y la corriente de cada bobina, <i>I</i><sub>1</sub> e <i>I</i><sub>2</sub>, es inversamente proporcional a su número de espiras, <i>N</i><sub>1</sub> y <i>N</i><sub>2</sub>.'],
  ['A transformer has two coils on the same iron core, the primary and the secondary. The alternating current of the primary creates a changing magnetic flux, and the core takes it to the secondary. If all the flux goes through the two coils, the same voltage is induced in all the turns, according to Faraday’s law. If, in addition, there are no losses, the output power is equal to the input power, and the current of each coil, <i>I</i><sub>1</sub> and <i>I</i><sub>2</sub>, is inversely proportional to its number of turns, <i>N</i><sub>1</sub> and <i>N</i><sub>2</sub>.']),
 ('pp pp3','p3',['Un transformador tiene dos bobinas sobre un mismo núcleo de hierro, el primario y el secundario. La corriente alterna del primario crea un flujo magnético variable, y el núcleo lo lleva hasta el secundario. Si todo el flujo atraviesa las dos bobinas, en todas las espiras se induce la misma tensión, según la ley de Faraday. Por eso, al poner más espiras en el secundario, <i>N</i><sub>2</sub>, la tensión de salida, <i>V</i><sub>2</sub>, crece en la misma proporción.',
  'En un transformador real, una pequeña parte del flujo se escapa del hierro, y la tensión de salida es algo menor.'],
  ['A transformer has two coils on the same iron core, the primary and the secondary. The alternating current of the primary creates a changing magnetic flux, and the core takes it to the secondary. If all the flux goes through the two coils, the same voltage is induced in all the turns, according to Faraday’s law. That is why, when more turns are put on the secondary, <i>N</i><sub>2</sub>, the output voltage, <i>V</i><sub>2</sub>, grows in the same proportion.',
  'In a real transformer, a small part of the flux escapes from the iron, and the output voltage is somewhat lower.'])]
