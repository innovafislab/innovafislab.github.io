# Carga de un condensador a través de una resistencia, con una onda cuadrada. Lo mueve af/cir-rc/dib.js
from mov import *
CAR='cir-rc'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=P([(24,74),(24,36),(52,36)])+RE(70,36,'_R_')+P([(88,36),(124,36),(124,82)])+CN(124,86,1)+P([(124,90),(124,136),(24,136),(24,99)])+CU(24,86.5)+T(104,91,'_C_',None,13,'end')+GC('io',''.join(Bc(0,0,2.8,AZ) for i in range(8)))
    o+=GC('mas',''.join(L(x-2.5,76,x+2.5,76,RO,1.5)+L(x,73.5,x,78.5,RO,1.5) for x in (113,120,128,135)))+GC('men',''.join(L(x-2.5,97,x+2.5,97,AZ,1.6) for x in (113,120,128,135)))+K(147,70,147,102,'_V_~{C}',AZ,15,5)
    x,y=206,136;w=120;o+=F(x,y,x+w+10,y,None,1.6,7)+F(x,y,x,20,None,1.6,7)+T(x+w+4,y+17,'_t_',None,13)+T(x-6,28,'_V_~{C}',AZ,13,'end');V0=y-86;o+=PA('fu','',GR,1.4,'5 4')+T(x-6,V0+5,'_V_~{0}',GR,13,'end')+PA('cu','',AZ,2.4)+'<circle class="pu" r="0" fill="%s"/>'%AZ
    ta=30;y6=y-86*.632;o+=GC('ta',L(x,y6,x+ta,y6,NA,1.2,'3 3')+L(x+ta,y6,x+ta,y,NA,1.2,'3 3')+Bc(x+ta,y6,3.4,NA)+T(x+ta,y+17,'_τ_',NA,15)+T(x+ta+9,y6+12,'63 %',NA,13,'start'))
    s=svg(344,160,o,t('Un generador, una resistencia R y un condensador C en serie. A la derecha, la tensión del condensador a lo largo del tiempo: sube deprisa al principio y cada vez más despacio, y en el tiempo tau llega al 63 por ciento.','A generator, a resistor R and a capacitor C in series. On the right, the voltage of the capacitor over time: it rises quickly at first and more and more slowly, and in the time tau it reaches 63 per cent.'))
    return FIG(s,'rcc',[t('La carga acumulada se opone a que entre más, y %s crece cada vez más despacio.','The charge stored opposes the entry of more, and %s grows more and more slowly.')%it('V','C'),
      t('La onda cuadrada del generador carga y descarga el condensador una y otra vez.','The square wave of the generator charges and discharges the capacitor over and over again.'),
      t('En un tiempo igual a la constante de tiempo, %s, la tensión llega al 63 %% de %s.','In a time equal to the time constant, %s, the voltage reaches 63 %% of %s.')%(it('τ'),it('V','0'))],2)
DIB={'':d}
EXP=[('','',['Una fuente de tensión <i>V</i><sub>0</sub> carga un condensador, <i>C</i>, a través de una resistencia, <i>R</i>. A medida que el condensador se carga, su tensión, <i>V<sub>C</sub></i>, se opone a la de la fuente, y la corriente disminuye. Por eso <i>V<sub>C</sub></i> crece cada vez más despacio, de forma exponencial, hasta <i>V</i><sub>0</sub>. En un tiempo igual a la constante de tiempo, <i>τ</i>, la tensión del condensador llega al 63,2&nbsp;% de <i>V</i><sub>0</sub>.',
  'En la práctica, un generador de onda cuadrada hace de fuente, y carga y descarga el condensador una y otra vez. El osciloscopio muestra la curva de <i>V<sub>C</sub></i>, de la que se obtiene <i>τ</i>.'],
  ['A source of voltage <i>V</i><sub>0</sub> charges a capacitor, <i>C</i>, through a resistor, <i>R</i>. As the capacitor charges, its voltage, <i>V<sub>C</sub></i>, opposes that of the source, and the current decreases. That is why <i>V<sub>C</sub></i> grows more and more slowly, exponentially, up to <i>V</i><sub>0</sub>. In a time equal to the time constant, <i>τ</i>, the voltage of the capacitor reaches 63.2&nbsp;% of <i>V</i><sub>0</sub>.',
  'In the experiment, a square wave generator acts as the source, and charges and discharges the capacitor over and over again. The oscilloscope shows the curve of <i>V<sub>C</sub></i>, which gives <i>τ</i>.'])]
