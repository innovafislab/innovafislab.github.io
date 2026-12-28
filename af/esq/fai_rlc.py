# Circuito RLC en serie con una onda cuadrada: la tensión del condensador oscila alrededor de su valor final
from esq import *
CAR='fai-rlc'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1,y0,y1=24,136,38,132
    # generador, resistencia, bobina y condensador, en serie
    o+=P([(x0,(y0+y1)/2-12.5),(x0,y0),(44,y0)])+RE(60,y0,'_R_',0,NA,32)+L(76,y0,86,y0)+BO(86,y0,122,4)+T(104,y0-13,'_L_',None,14)+P([(122,y0),(x1,y0),(x1,(y0+y1)/2-4)])+P([(x1,(y0+y1)/2+4),(x1,y1),(x0,y1),(x0,(y0+y1)/2+12.5)])
    o+=CU(x0,(y0+y1)/2)+CN(x1,(y0+y1)/2,1)+T(x1-18,(y0+y1)/2+5,'_C_',None,14,'end')+K(x1+20,(y0+y1)/2-20,x1+20,(y0+y1)/2+20,'_V_',AZ,9,5,'start')+T(0,y1+18,t('generador','generator'),None,13,'start')
    # la tensión del condensador, en un salto de la onda
    x,y,w=196,132,132;vf=70;o+=F(x,y,x+w+8,y,None,1.6,7)+F(x,y,x,14,None,1.6,7)+T(x+w+4,y+17,'_t_',None,14)+T(x-7,24,'_V_',None,14,'end')
    g=.021;P_=26;W=lambda i:vf+(y-vf-8)*math.exp(-g*i)*math.cos(2*math.pi*i/P_)
    o+=L(x,vf,x+w,vf,GR,1.3,'5 4')+P([(x+i*.5,W(i*.5)) for i in range(int(w*2)+1)],AZ,2.1)+T(x+w+4,vf+25,t('valor final','final value'),None,12,'end')+L(x+w-24,vf+13,x+w-24,vf+3,GR,1)
    for k in range(3):
        q=x+13+P_*k;h=W(13+P_*k);o+=K(q,vf,q,h,'',NA)+T(q+4,h-5,'_V_~{%d}'%k,NA,13,'start')
    return svg(344,156,o,t('Un generador de onda cuadrada alimenta una resistencia, una bobina y un condensador en serie. A la derecha, en un salto de la onda, la tensión del condensador oscila alrededor de su valor final, y sus máximos, V0, V1 y V2, son cada vez menores.','A square wave generator feeds a resistor, a coil and a capacitor in series. On the right, at a jump of the wave, the voltage of the capacitor oscillates about its final value, and its maxima, V0, V1 and V2, are smaller and smaller.'))
DIB={'':d}
EXP=[('','',['Un generador de onda cuadrada alimenta una resistencia, <i>R</i>, una bobina, <i>L</i>, y un condensador, <i>C</i>, en serie, y el osciloscopio muestra la tensión del condensador, <i>V</i>. En cada salto de la onda, la tensión del condensador empieza a cambiar hacia un nuevo valor final. La bobina se opone a que la corriente cambie, y por eso la corriente no se para cuando la tensión llega a ese valor. La tensión se pasa, vuelve, y oscila a los dos lados del valor final.',
  'En cada oscilación, la resistencia convierte en calor una parte de la energía, y las alturas de los máximos sobre el valor final, <i>V</i><sub>0</sub>, <i>V</i><sub>1</sub>, <i>V</i><sub>2</sub>…, son cada vez menores. El ritmo de amortiguamiento, <i>γ</i>, mide lo deprisa que se pierde la energía. Cuanto mayor es <i>R</i>, antes se apagan las oscilaciones, y a partir de un valor, la resistencia crítica, la tensión llega a su valor final sin pasarse.'],
  ['A square wave generator feeds a resistor, <i>R</i>, a coil, <i>L</i>, and a capacitor, <i>C</i>, in series, and the oscilloscope shows the voltage of the capacitor, <i>V</i>. At each jump of the wave, the voltage of the capacitor starts to change towards a new final value. The coil opposes changes in the current, and so the current does not stop when the voltage reaches that value. The voltage overshoots, comes back, and oscillates on both sides of the final value.',
  'In each oscillation, the resistor turns part of the energy into heat, and the heights of the maxima above the final value, <i>V</i><sub>0</sub>, <i>V</i><sub>1</sub>, <i>V</i><sub>2</sub>…, are smaller and smaller. The damping rate, <i>γ</i>, measures how fast the energy is lost. The greater <i>R</i> is, the sooner the oscillations die out, and from a certain value on, the critical resistance, the voltage reaches its final value without overshooting.'])]
