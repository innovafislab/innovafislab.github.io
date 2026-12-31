# Impedancia: resistencia y bobina en serie, y las dos ondas. Lo mueve af/cir-imp/dib.js
from mov import *
CAR='cir-imp'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=P([(24,78),(24,40),(44,40)])+BO(44,40,88,4)+P([(88,40),(124,40),(124,72)])+RE(124,90,'',1)+P([(124,108),(124,140),(24,140),(24,103)])+T(68,26,t('bobina, _L_','coil, _L_'),None,12.5)+T(110,95,'_R_',None,13,'end')+K(147,72,147,108,'_V_~{R}',AZ,15,5)+T(42,95,'_V_~{g}',AM,13,'start')+GC('io',''.join(Bc(0,0,2.9,NJ) for i in range(9)))+ACo(24,90.5)+T(108,33,'_I_',NJ,14)+T(42,111,t('generador','generator'),None,12,'start')
    x,y=198,90;w=136;o+=F(x,y,x+w+8,y,None,1.4,7)+T(x+w+4,y+16,'_t_',None,13)+PA('v1','',AZ,1.6,'4 3','opacity=".55"')+PA('vg','',AM,2.3)+PA('vr','',AZ,2.3)+PA('cr','',GR,1.1,'2 3')+Bc(0,0,3.6,AM).replace('<circle','<circle class="pg"')+Bc(0,0,3.6,AZ).replace('<circle','<circle class="pr"')
    o+=T(x+4,30,'_V_~{g}',AM,13,'start')+T(x+38,30,'_V_~{R}',AZ,13,'start')
    o+=GC('dt',PA('l1','',NA,1.1,'2 3')+PA('l2','',NA,1.1,'2 3')+FL('a1',0,0,10,0,NA,1.5,7)+FL('a2',0,0,10,0,NA,1.5,7)+GC('tx',T(0,0,'Δ_t_',NA,13)))
    s=svg(344,164,o,t('Una bobina L y una resistencia R en serie con un generador de corriente alterna. A la derecha, la onda del generador y la de la resistencia, que va retrasada un tiempo.','A coil L and a resistor R in series with an alternating-current generator. On the right, the wave of the generator and that of the resistor, which is delayed by some time.'))
    return FIG(s,'imp',[t('La bobina se opone a que la corriente, %s, cambie, y la retrasa respecto de la tensión del generador, %s.','The coil opposes changes in the current, %s, and delays it with respect to the voltage of the generator, %s.')%(it('I'),it('V','g')),
      t('La tensión de la resistencia, %s, va en fase con la corriente, y se retrasa un tiempo %s respecto de %s.','The voltage of the resistor, %s, is in phase with the current, and lags a time %s behind %s.')%(it('V','R'),'Δ<i>t</i>',it('V','g')),
      t('Con el doble de frecuencia, la bobina se opone más. Pasa menos corriente, con más desfase.','At twice the frequency, the coil opposes more. Less current flows, with a greater phase difference.')],1)
DIB={'':d}
EXP=[('','',['Un generador de tensión alterna, <i>V</i><sub>g</sub>, alimenta una bobina, <i>L</i>, y una resistencia, <i>R</i>, en serie. Cuando cambia la corriente, se induce en la bobina una fuerza electromotriz que se opone al cambio. Por eso la bobina limita la corriente y la retrasa respecto de la tensión, más cuanto mayor es la frecuencia.',
  'Los dos efectos se describen con un solo número complejo, la impedancia, <i>Z</i>. Su módulo es el cociente entre la tensión y la corriente, y su argumento es el desfase. El osciloscopio no mide corrientes, y por eso se observa <i>V</i><sub>R</sub>, que está en fase con la corriente.'],
  ['An alternating voltage generator, <i>V</i><sub>g</sub>, feeds a coil, <i>L</i>, and a resistor, <i>R</i>, in series. When the current changes, an electromotive force that opposes the change is induced in the coil. That is why the coil limits the current and delays it with respect to the voltage, more so the higher the frequency.',
  'The two effects are described with a single complex number, the impedance, <i>Z</i>. Its modulus is the ratio of the voltage to the current, and its argument is the phase difference. The oscilloscope does not measure currents, so <i>V</i><sub>R</sub>, which is in phase with the current, is observed instead.'])]
