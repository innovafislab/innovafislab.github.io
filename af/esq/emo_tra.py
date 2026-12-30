# Transformador: el flujo que va y viene por el hierro y lo que se induce en el secundario. Lo mueve af/emo-transformador/dib.js
from mov import *
CAR='emo-transformador'
def d(en,p):
    t=lambda a,b:b if en else a;o='';x0,y0,x1,y1,g=66,22,178,128,20
    o+=D('M%d %dH%dV%dH%dZM%d %dH%dV%dH%dZ'%(x0,y0,x1,y1,x0,x0+g,y0+g,x1-g,y1-g,x0+g),None,1.7,'rgba(139,152,166,.30)').replace('<path','<path fill-rule="evenodd"');xm=(x0+x1)/2
    o+=FL('fa',xm-20,y0+g/2,xm+20,y0+g/2,AZ,2.4,8)+FL('fb',xm+20,y1-g/2,xm-20,y1-g/2,AZ,2.4,8)+T(xm,(y0+y1)/2+4,t('flujo','flux'),AZ,12.5)+T(xm,14,t('núcleo de hierro','iron core'),None,12.5)
    n2=8 if p!=3 else 8
    for i in range(8):y=y0+g+6+i*7.6;o+=L(x0-5,y+3,x0+g+5,y-3,NJ,2.3)
    o+=GC('se',''.join('<path class="es" d="M%s %sL%s %s" stroke="%s" stroke-width="2.3" fill="none"/>'%(x1-g-5,f(y0+g+9+i*7.6),x1+5,f(y0+g+3+i*7.6),NA) for i in range(8)))
    ya,yb=y0+g+9,y0+g+62.2;yc=(ya+yb)/2
    if p==2:o+=P([(x0-5,ya),(20,ya),(20,yc-12.5)],NJ,1.6)+AC(20,yc)+P([(20,yc+12.5),(20,yb),(x0-5,yb)],NJ,1.6)+P([(x1+5,ya),(212,ya),(212,yc-12.5)],NA,1.6)+ME_(212,yc,'A',NA)+P([(212,yc+12.5),(212,yb),(x1+5,yb)],NA,1.6)
    else:o+=P([(x0-5,ya),(20,ya),(20,yc-12.5)],NJ,1.6)+AC(20,yc)+P([(20,yc+12.5),(20,yb),(x0-5,yb)],NJ,1.6)+P([(x1+5,ya),(212,ya),(212,yc-12.5)],NA,1.6)+ME_(212,yc,'V',NA)+P([(212,yc+12.5),(212,yb),(x1+5,yb)],NA,1.6)
    o+=T(46,y1+16,t('primario, _N_~{1}','primary, _N_~{1}'),NJ,12.5)+GC('n2',T(186,y1+16,t('secundario, _N_~{2}','secondary, _N_~{2}'),NA,12.5))
    # lo que se mide en cada bobina
    v='I' if p==2 else 'V'
    for y,k,c,n in ((58,'g1',NJ,1),(120,'g2',NA,2)):o+=L(246,y,336,y,GR,1.1)+T(340,y+13,'_t_',GR,12)+PA(k,'',c,2.1)+T(246,y-25,'_%s_~{%d}'%(v,n),c,14,'start')
    s=svg(344,152,o,t('Un núcleo de hierro con dos bobinas. La primaria, de N1 espiras, está conectada a un generador de corriente alterna; la secundaria, de N2 espiras, a un '+('amperímetro.' if p==2 else 'voltímetro.')+' El flujo magnético circula por el hierro de una a otra.','An iron core with two coils. The primary, of N1 turns, is connected to an alternating-current generator; the secondary, of N2 turns, to '+('an ammeter.' if p==2 else 'a voltmeter.')+' The magnetic flux flows through the iron from one to the other.'))
    u=[t('Con las mismas espiras en las dos bobinas, la tensión de salida, %s, es casi igual a la de entrada, %s.','With the same turns in both coils, the output voltage, %s, is almost equal to the input one, %s.')%(it('V','2'),it('V','1')),
       t('Con las mismas espiras en las dos bobinas, la corriente de salida, %s, es casi igual a la de entrada, %s.','With the same turns in both coils, the output current, %s, is almost equal to the input one, %s.')%(it('I','2'),it('I','1')),
       t('Con la mitad de espiras en el secundario, la tensión de salida, %s, es la mitad.','With half the turns in the secondary, the output voltage, %s, is half as large.')%it('V','2')]
    return FIG(s,'tr%d'%p,[t('La corriente alterna del primario crea en el hierro un flujo magnético que va y viene.','The alternating current of the primary creates in the iron a magnetic flux that goes back and forth.'),
      t('El hierro lleva ese flujo al secundario, y en cada una de sus espiras se induce la misma tensión.','The iron takes that flux to the secondary, and the same voltage is induced in each of its turns.'),u[p-1]],2)
DIB={'p%d'%p:(lambda p:lambda en:d(en,p))(p) for p in (1,2,3)}
EXP=[('pp pp1','p1',['Un transformador tiene dos bobinas sobre un mismo núcleo de hierro, el primario y el secundario. El flujo magnético que crea el primario atraviesa las dos y cambia continuamente, y en todas las espiras se induce la misma tensión, según la ley de Faraday. Por eso la tensión de cada bobina, <i>V</i><sub>1</sub> y <i>V</i><sub>2</sub>, es proporcional a su número de espiras, <i>N</i><sub>1</sub> y <i>N</i><sub>2</sub>.',
  'En un transformador real, una pequeña parte del flujo se escapa del hierro, y la tensión de salida es algo menor.'],
  ['A transformer has two coils on the same iron core, the primary and the secondary. The magnetic flux created by the primary goes through both and changes continuously, and the same voltage is induced in all the turns, according to Faraday’s law. That is why the voltage of each coil, <i>V</i><sub>1</sub> and <i>V</i><sub>2</sub>, is proportional to its number of turns, <i>N</i><sub>1</sub> and <i>N</i><sub>2</sub>.',
  'In a real transformer, a small part of the flux escapes from the iron, and the output voltage is somewhat lower.']),
 ('pp pp2','p2',['Un transformador tiene dos bobinas sobre un mismo núcleo de hierro, el primario y el secundario. El flujo magnético que crea el primario atraviesa las dos y cambia continuamente, y en todas las espiras se induce la misma tensión, según la ley de Faraday. Si además no hay pérdidas, la potencia de salida es igual a la de entrada, y la corriente de cada bobina, <i>I</i><sub>1</sub> e <i>I</i><sub>2</sub>, es inversamente proporcional a su número de espiras, <i>N</i><sub>1</sub> y <i>N</i><sub>2</sub>.'],
  ['A transformer has two coils on the same iron core, the primary and the secondary. The magnetic flux created by the primary goes through both and changes continuously, and the same voltage is induced in all the turns, according to Faraday’s law. If, in addition, there are no losses, the output power is equal to the input power, and the current of each coil, <i>I</i><sub>1</sub> and <i>I</i><sub>2</sub>, is inversely proportional to its number of turns, <i>N</i><sub>1</sub> and <i>N</i><sub>2</sub>.']),
 ('pp pp3','p3',['Un transformador tiene dos bobinas sobre un mismo núcleo de hierro, el primario y el secundario. El flujo magnético que crea el primario atraviesa las dos y cambia continuamente, y en todas las espiras se induce la misma tensión, según la ley de Faraday. Por eso, al poner más espiras en el secundario, <i>N</i><sub>2</sub>, la tensión de salida, <i>V</i><sub>2</sub>, crece en la misma proporción.',
  'En un transformador real, una pequeña parte del flujo se escapa del hierro, y la tensión de salida es algo menor.'],
  ['A transformer has two coils on the same iron core, the primary and the secondary. The magnetic flux created by the primary goes through both and changes continuously, and the same voltage is induced in all the turns, according to Faraday’s law. That is why, when more turns are put on the secondary, <i>N</i><sub>2</sub>, the output voltage, <i>V</i><sub>2</sub>, grows in the same proportion.',
  'In a real transformer, a small part of the flux escapes from the iron, and the output voltage is somewhat lower.'])]
