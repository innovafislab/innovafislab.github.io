# Equipo básico: la pantalla del osciloscopio, para medir un periodo y una tensión, y la fuente con el polímetro. Las dos primeras, también en cir_osc. Lo mueven common/dib_osc.js y af/emo-equipo-basico/dib.js
from mov import *
CAR='emo-equipo-basico'
def pan(x0,y0,k):
    W,H=10*k,6*k;return R(x0,y0,W,H,None,1.8,'none',3)+''.join(L(x0+k*i,y0,x0+k*i,y0+H,GR,.8,None,.6) for i in range(1,10))+''.join(L(x0,y0+k*i,x0+W,y0+k*i,GR,.8,None,.6) for i in range(1,6))
def per(en,cl='oq1',hd='TIEMPO/DIV'):
    t=lambda a,b:b if en else a;x0,y0,k=62,8,21;H=6*k;o=pan(x0,y0,k)+PA('cv','',AM,2.2,None,'opacity=".35"')+PA('cu','',AM,2.6)+'<circle class="pu" r="0" fill="%s"/>'%AM
    o+=GC('dv',B(x0+k,y0+3*k-4,k,8,NA,1,.55)*1)+GC('ct',CO('cc',x0+k,y0+3*k,x0+7*k,y0+3*k,NA,1.9)+T(x0+4.6*k,y0+3*k-8,'_T_',NA,16))
    o+=B(x0,y0+H-k,k,k,AZ,1,.4)+K(x0,y0+H+9,x0+k,y0+H+9,'',AZ)+T(x0+k+8,y0+H+14,t('una división, %s'%hd,'one division, %s'%hd),AZ,12.5,'start')
    s=svg(344,154,o,t('Pantalla de un osciloscopio con una onda. En horizontal se mide el periodo T, contando divisiones.','Oscilloscope screen with a wave. The period T is measured horizontally, by counting divisions.'))
    return FIG(s,cl,[t('El punto recorre la pantalla a velocidad constante, y la tensión lo mueve arriba y abajo.','The spot crosses the screen at constant speed, and the voltage moves it up and down.'),
      t('El periodo, %s, son las divisiones que ocupa una onda por el tiempo que vale cada una.','The period, %s, is the number of divisions one wave takes up times the time each one stands for.')%it('T')],1)
def ten(en,cl='oq2',ef=1,vd=('VOLTIOS','/DIV')):
    t=lambda a,b:b if en else a;x0,y0,k=78,8,20;W,H=10*k,6*k;ym=y0+H/2;A=2*k;o=pan(x0,y0,k)+PA('cu','',AM,2.6)
    xv=x0+W+44;ye=ym-A/math.sqrt(2);o+=GC('vp',L(x0+k*2.25,ym-A,xv-4,ym-A,NA,1,'2 3')+L(x0+k*4.75,ym+A,xv-4,ym+A,NA,1,'2 3')+K(xv,ym-A,xv,ym+A,'_V_~{%s}'%('PP' if ef else 'pp'),NA,-17,20))
    xp=x0+W+14
    if ef:o+=GC('vq',L(x0+W,ym,xp-4,ym,NA,1,'2 3')+K(xp,ym,xp,ym-A,'',NA)+T(xp+5,ym-A/2+4,'_V_~{P}',NA,13,'start'))+GC('ve',L(x0+2,ye,x0+W-2,ye,RO,1.9,'6 4')+T(x0+4,ye-8,'_V_~{ef}',RO,14,'start'))
    o+=B(x0,y0+H-k,k,k,AZ,1,.4)+K(x0-9,y0+H-k,x0-9,y0+H,'',AZ)+T(x0-18,y0+H-16,vd[0],AZ,12.5,'end')+(T(x0-18,y0+H-1,vd[1],AZ,12.5,'end') if vd[1] else '')
    s=svg(344,140,o,t('Pantalla de un osciloscopio con una onda. En vertical se mide la tensión de pico a pico.','Oscilloscope screen with a wave. The peak-to-peak voltage is measured vertically.')+(t(' La eficaz queda algo por debajo de la de pico.',' The rms voltage lies somewhat below the peak one.') if ef else ''))
    v=it('V','PP' if ef else 'pp')
    return FIG(s,cl,[t('En vertical se mide la tensión de pico a pico, %s, el doble de la de pico, %s.','The peak-to-peak voltage, %s, is measured vertically. It is twice the peak one, %s.')%(v,it('V','P')) if ef else t('En vertical se mide la tensión de pico a pico, %s, de un mínimo a un máximo.','The peak-to-peak voltage, %s, is measured vertically, from a minimum to a maximum.')%v,
      t('El polímetro da la eficaz, %s, la tensión continua que calentaría lo mismo una resistencia.','The multimeter gives the rms one, %s, the direct voltage that would heat a resistor by the same amount.')%it('V','ef') if ef else t('Son las divisiones que ocupa la onda de alto por los voltios que vale cada una.','It is the number of divisions the wave takes up in height times the volts each one stands for.')],0)
def fue(en):
    t=lambda a,b:b if en else a;o=R(12,16,204,112,None,1.8,'none',6);c=lambda v:v if en else v.replace('.',',')
    for x,q in ((26,'A'),(122,'B')):o+=R(x,28,80,30,NA if q=='B' else GR,1.7,'none',4)+(T(x+40,49,c('12.0'),GR,17) if q=='A' else GC('lb',T(x+40,49,c('5.0'),NA,17)))+T(x+40,74,'_%s_'%q,None,14)
    for x,q,r,k in ((139,t('grueso','coarse'),11,'gr'),(187,t('fino','fine'),7.5,'fi')):o+=C(x,91,r,None,1.7)+GC(k,L(0,0,0,-r+1,None,2),TR(x,91))+T(x,118,q,None,12.5)
    for x in (42,86):o+=C(x,91,9.5 if x==42 else 6.5,GR,1.6)
    o+=D('M216 76C238 76 244 40 262 40',RO,2)+D('M216 98C238 98 244 118 262 118',None,2)+Bc(216,76,3.4,RO)+Bc(216,98,3.4,'currentColor')
    o+=R(262,22,64,112,AZ,1.8,'none',8)+R(270,32,48,26,None,1.5,'none',3)+GC('lv',T(294,51,c('5.03'),NA,14))+C(294,84,13,None,1.7)+L(294,84,302,75,None,2)+T(294,118,'V',NA,13)
    s=svg(344,152,o+T(114,146,t('fuente de tensión continua','direct-voltage source'),None,12.5)+T(294,149,t('polímetro','multimeter'),None,12.5),t('Una fuente con dos salidas, A y B, cada una con un mando grueso y otro fino. Un polímetro mide la tensión de la salida B.','A source with two outputs, A and B, each with a coarse knob and a fine one. A multimeter measures the voltage of output B.'))
    return FIG(s,'oq3',[t('El mando grueso cambia la tensión deprisa, y el fino la ajusta.','The coarse knob changes the voltage quickly, and the fine one adjusts it.'),
      t('El polímetro mide la tensión entre los dos bornes, y se compara con la que indica la fuente.','The multimeter measures the voltage between the two terminals, and it is compared with the one shown by the source.')],1)
DIB={'p1':per,'p2':ten,'p3':fue}
EXP=[('pp pp1','p1',['En el osciloscopio, un haz de electrones recorre la pantalla de izquierda a derecha a velocidad constante, y la tensión que se mide desvía el haz en vertical. El punto luminoso dibuja así cómo varía la tensión con el tiempo. En esta parte, un generador de funciones produce una onda, y en la pantalla se mide su periodo, <i>T</i>.'],
  ['In the oscilloscope, a beam of electrons sweeps the screen from left to right at constant speed, and the voltage being measured deflects the beam vertically. The bright spot thus draws how the voltage changes with time. In this part, a function generator produces a wave, and its period, <i>T</i>, is measured on the screen.']),
 ('pp pp2','p2',['En el osciloscopio, un haz de electrones recorre la pantalla de izquierda a derecha a velocidad constante, y la tensión que se mide desvía el haz en vertical. El punto luminoso dibuja así cómo varía la tensión con el tiempo. En esta parte se mide la tensión de la onda de un generador, primero en el osciloscopio y después en un polímetro.',
  'En la pantalla del osciloscopio se mide la tensión de pico a pico, <i>V</i><sub>PP</sub>, que es el doble de la tensión de pico, <i>V</i><sub>P</sub>. El polímetro da la tensión eficaz, <i>V</i><sub>ef</sub>, que es la tensión continua que disiparía la misma potencia en una resistencia.'],
  ['In the oscilloscope, a beam of electrons sweeps the screen from left to right at constant speed, and the voltage being measured deflects the beam vertically. The bright spot thus draws how the voltage changes with time. In this part, the voltage of the wave of a generator is measured, first on the oscilloscope and then on a multimeter.',
  'The peak-to-peak voltage, <i>V</i><sub>PP</sub>, which is twice the peak voltage, <i>V</i><sub>P</sub>, is measured on the screen of the oscilloscope. The multimeter gives the rms voltage, <i>V</i><sub>ef</sub>, which is the direct voltage that would dissipate the same power in a resistor.']),
 ('pp pp3','p3',['Una fuente de tensión continua mantiene entre sus bornes la tensión que se elige con dos mandos, el grueso, que la cambia deprisa, y el fino, que la ajusta. La tensión se mantiene aunque cambie la corriente que pide el circuito, siempre que no pase de un máximo. En esta parte, un polímetro conectado a los dos bornes mide esa tensión, y se compara con la que indica la fuente.'],
  ['A direct voltage source maintains between its terminals the voltage chosen with two knobs, the coarse one, which changes it quickly, and the fine one, which adjusts it. The voltage is maintained even if the current drawn by the circuit changes, as long as it does not exceed a maximum. In this part, a multimeter connected to the two terminals measures that voltage, and it is compared with the one shown by the source.'])]
