# Equipo básico: la pantalla del osciloscopio, para medir un periodo y una tensión, y la fuente con el polímetro
from esq import *
CAR='emo-equipo-basico'
def pan(en,x0,y0,k):
    W,H=10*k,6*k;return R(x0,y0,W,H,None,1.8,'none',3)+''.join(L(x0+k*i,y0,x0+k*i,y0+H,GR,.8,None,.6) for i in range(1,10))+''.join(L(x0,y0+k*i,x0+W,y0+k*i,GR,.8,None,.6) for i in range(1,6))
def per(en):
    t=lambda a,b:b if en else a;o='';x0,y0,k=72,12,20;W,H=10*k,6*k;o+=pan(en,x0,y0,k)
    ym=y0+H/2;A=2*k;T_=7*k;o+=P([(x0+i,ym-A*math.sin(2*math.pi*(i-k)/T_)) for i in range(0,W+1,2)],AM,2.6)
    o+=K(x0+k,ym,x0+k+T_,ym,'',NA,0,0,'middle',13,1.8)+T(x0+k+T_*.62,ym-6,'_T_',NA,15)
    o+=B(x0,y0+H-k,k,k,AZ,1,.4)+K(x0,y0+H+9,x0+k,y0+H+9,'',AZ)+T(x0+k+8,y0+H+14,t('una división, TIEMPO/DIV','one division, TIEMPO/DIV'),AZ,13,'start')
    return svg(344,154,o,t('Pantalla de un osciloscopio con una onda. En horizontal se mide el periodo T, contando divisiones.','Oscilloscope screen with a wave. The period T is measured horizontally, by counting divisions.'))
def ten(en):
    t=lambda a,b:b if en else a;o='';x0,y0,k=84,12,18.5;W,H=10*k,6*k;o+=pan(en,x0,y0,k)
    ym=y0+H/2;A=2.4*k;T_=5*k;o+=P([(x0+i,ym-A*math.sin(2*math.pi*(i-k)/T_)) for i in range(0,int(W)+1,2)],AM,2.6)
    xv=x0+W+44;ye=ym-A/math.sqrt(2);o+=L(x0+k+T_*1.25,ym-A,xv-4,ym-A,NA,1,'2 3')+L(x0+k+T_*1.75-T_,ym+A,xv-4,ym+A,NA,1,'2 3')+K(xv,ym-A,xv,ym+A,'_V_~{PP}',NA,17,5)
    o+=L(x0+2,ye,x0+W-2,ye,RO,1.7,'6 4')+T(x0+3,ye-9,'_V_~{ef}',RO,14,'start')
    xp=x0+W+12;o+=L(x0+W,ym,xp-4,ym,NA,1,'2 3')+K(xp,ym,xp,ym-A,'',NA)+T(xp+5,ym-A/2+5,'_V_~{P}',NA,14,'start')
    o+=B(x0,y0+H-k,k,k,AZ,1,.4)+K(x0-9,y0+H-k,x0-9,y0+H,'',AZ)+T(x0-18,y0+H-16,'VOLTIOS',AZ,12.5,'end')+T(x0-18,y0+H-1,'/DIV',AZ,12.5,'end')
    return svg(344,134,o,t('Pantalla de un osciloscopio con una onda. En vertical se mide la tensión de pico a pico, el doble de la de pico. La eficaz queda algo por debajo de la de pico.','Oscilloscope screen with a wave. The peak-to-peak voltage, twice the peak one, is measured vertically. The rms voltage lies somewhat below the peak one.'))
def fue(en):
    t=lambda a,b:b if en else a;o=R(12,16,204,112,None,1.8,'none',6)
    for x,q,v in ((26,'A','12.0'),(122,'B','5.0')):o+=R(x,28,80,30,NA if q=='B' else GR,1.7,'none',4)+T(x+40,49,v.replace('.',',') if not en else v,NA if q=='B' else GR,17)+T(x+40,74,'_%s_'%q,None,14)
    for x,q,r in ((139,t('grueso','coarse'),11),(187,t('fino','fine'),7.5)):o+=C(x,91,r,None,1.7)+L(x,91,x+r*.6,91-r*.7,None,2)+T(x,118,q,None,12.5)
    for x in (42,86):o+=C(x,91,9.5 if x==42 else 6.5,GR,1.6)
    # bornes de B, al polímetro
    o+=D('M216 76C238 76 244 40 262 40',RO,2)+D('M216 98C238 98 244 118 262 118',None,2)+Bc(216,76,3.4,RO)+Bc(216,98,3.4,'currentColor')
    o+=R(262,22,64,112,AZ,1.8,'none',8)+R(270,32,48,26,None,1.5,'none',3)+T(294,51,t('5,00','5.00'),NA,14)+C(294,84,13,None,1.7)+L(294,84,302,75,None,2)+T(294,118,t('polímetro','multimeter').replace('polímetro','V'),NA,13)
    return svg(344,152,o+T(114,146,t('fuente de tensión continua','direct-voltage source'),None,13)+T(294,149,t('polímetro','multimeter'),None,13),t('Una fuente con dos salidas, A y B, cada una con un mando grueso y otro fino. Un polímetro mide la tensión de la salida B.','A source with two outputs, A and B, each with a coarse knob and a fine one. A multimeter measures the voltage of output B.'))
DIB={'p1':per,'p2':ten,'p3':fue}
EXP=[('pp pp1','p1',['En el osciloscopio, un haz de electrones recorre la pantalla de izquierda a derecha a velocidad constante, y la tensión que se mide desvía el haz en vertical. El punto luminoso dibuja así cómo varía la tensión con el tiempo. En esta parte, un generador de funciones produce una onda, y en la pantalla se mide su periodo, <i>T</i>.'],
  ['In the oscilloscope, a beam of electrons sweeps the screen from left to right at constant speed, and the voltage being measured deflects the beam vertically. The bright spot thus draws how the voltage changes with time. In this part, a function generator produces a wave, and its period, <i>T</i>, is measured on the screen.']),
 ('pp pp2','p2',['En el osciloscopio, un haz de electrones recorre la pantalla de izquierda a derecha a velocidad constante, y la tensión que se mide desvía el haz en vertical. El punto luminoso dibuja así cómo varía la tensión con el tiempo. En esta parte se mide la tensión de la onda de un generador, primero en el osciloscopio y después en un polímetro.',
  'En la pantalla del osciloscopio se mide la tensión de pico a pico, <i>V</i><sub>PP</sub>, que es el doble de la tensión de pico, <i>V</i><sub>P</sub>. El polímetro da la tensión eficaz, <i>V</i><sub>ef</sub>, que es la tensión continua que disiparía la misma potencia en una resistencia.'],
  ['In the oscilloscope, a beam of electrons sweeps the screen from left to right at constant speed, and the voltage being measured deflects the beam vertically. The bright spot thus draws how the voltage changes with time. In this part, the voltage of the wave of a generator is measured, first on the oscilloscope and then on a multimeter.',
  'The peak-to-peak voltage, <i>V</i><sub>PP</sub>, which is twice the peak voltage, <i>V</i><sub>P</sub>, is measured on the screen of the oscilloscope. The multimeter gives the rms voltage, <i>V</i><sub>ef</sub>, which is the direct voltage that would dissipate the same power in a resistor.']),
 ('pp pp3','p3',['Una fuente de tensión continua mantiene entre sus bornes la tensión que se elige con dos mandos, el grueso, que la cambia deprisa, y el fino, que la ajusta. La tensión se mantiene aunque cambie la corriente que pide el circuito, siempre que no pase de un máximo. En esta parte, un polímetro conectado a los dos bornes mide esa tensión, y se compara con la que indica la fuente.'],
  ['A direct voltage source maintains between its terminals the voltage chosen with two knobs, the coarse one, which changes it quickly, and the fine one, which adjusts it. The voltage is maintained even if the current drawn by the circuit changes, as long as it does not exceed a maximum. In this part, a multimeter connected to the two terminals measures that voltage, and it is compared with the one shown by the source.'])]
