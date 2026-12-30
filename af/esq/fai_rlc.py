# Circuito RLC en serie con una onda cuadrada: la tensión del condensador oscila alrededor de su valor final. Lo mueve af/fai-rlc/dib.js
from mov import *
CAR='fai-rlc'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1,y0,y1=24,136,38,132;ym=(y0+y1)/2
    o+=P([(x0,ym-12.5),(x0,y0),(44,y0)])+RE(60,y0,'',0,None,32)+GC('tr',T(60,y0-13,'_R_',None,14))+GC('tc',T(56,y0-13,t('_R_ crítica','critical _R_'),None,13),NV)+L(76,y0,86,y0)+BO(86,y0,122,4)+T(104,y0-13,'_L_',None,14)+P([(122,y0),(x1,y0),(x1,ym-4)])+P([(x1,ym+4),(x1,y1),(x0,y1),(x0,ym+12.5)])
    o+=CU(x0,ym)+CN(x1,ym,1)+T(x1-20,ym+5,'_C_',None,14,'end')+K(x1+22,ym-20,x1+22,ym+20,'_V_',AM,9,5,'start')+T(0,y1+18,t('generador','generator'),None,12.5,'start')+GC('io',''.join(Bc(0,0,2.8,NJ) for i in range(8)))
    # la carga de las placas
    o+=GC('mas',''.join(L(x1-9+6*i-1.8,ym-9,x1-9+6*i+1.8,ym-9,RO,1.4)+L(x1-9+6*i,ym-10.8,x1-9+6*i,ym-7.2,RO,1.4) for i in range(4)))+GC('men',''.join(L(x1-9+6*i-1.8,ym+9,x1-9+6*i+1.8,ym+9,PZ,1.5) for i in range(4)))
    # la tensión del condensador, en un salto de la onda
    x,y,w,vf=196,132,132,72;o+=F(x,y,x+w+8,y,None,1.6,7)+F(x,y,x,14,None,1.6,7)+T(x+w+4,y+17,'_t_',None,14)+T(x-7,24,'_V_',AM,14,'end')+L(x,vf,x+w+6,vf,GR,1.3,'5 4')+T(x+w+8,vf+30,t('valor final','final value'),None,12,'end')+L(x+w-24,vf+18,x+w-24,vf+4,GR,1)
    o+=PA('cv','',GR,1.5,'4 3')+PA('cu','',AM,2.3)+'<circle class="pu" r="0" fill="%s"/>'%AM+GC('lv',T(0,0,t('con _R_ menor','with a smaller _R_'),GR,12,'start'),NV+' '+TR(222,24))+GC('li',Bc(8,166,2.8,NJ)+T(15,170,t('corriente','current'),NJ,12.5,'start'))+''.join(GC('mx',CO('cm',0,vf,0,vf-20,AM)+GC('tx',T(4,0,'_V_~{%d}'%i,AM,13,'start')),NV) for i in range(3))
    s=svg(344,174,o,t('Un generador de onda cuadrada alimenta una resistencia, una bobina y un condensador en serie. A la derecha, en un salto de la onda, la tensión del condensador oscila alrededor de su valor final, y sus máximos, V0, V1 y V2, son cada vez menores.','A square wave generator feeds a resistor, a coil and a capacitor in series. On the right, at a jump of the wave, the voltage of the capacitor oscillates about its final value, and its maxima, V0, V1 and V2, are smaller and smaller.'))
    v=lambda i:it('V',str(i))
    return FIG(s,'rlc',[t('La bobina mantiene la corriente que carga el condensador, y su tensión, %s, se pasa del valor final.','The coil keeps up the current that charges the capacitor, and its voltage, %s, goes past the final value.')%it('V'),
      t('La resistencia convierte energía en calor, y cada máximo, %s, %s, %s, es menor que el anterior.','The resistor turns energy into heat, and each maximum, %s, %s, %s, is smaller than the previous one.')%(v(0),v(1),v(2)),
      t('Con la resistencia crítica, %s llega a su valor final sin pasarse, y no oscila.','With the critical resistance, %s reaches its final value without overshooting, and does not oscillate.')%it('V')],1)
DIB={'':d}
EXP=[('','',['Un generador de onda cuadrada alimenta una resistencia, <i>R</i>, una bobina, <i>L</i>, y un condensador, <i>C</i>, en serie, y el osciloscopio muestra la tensión del condensador, <i>V</i>. En cada salto de la onda, el condensador se carga hacia un nuevo valor final. Como la bobina se opone a que la corriente cambie, <i>V</i> se pasa de ese valor, vuelve y oscila a los dos lados.',
  'El ritmo de amortiguamiento, <i>γ</i>, mide lo deprisa que la resistencia gasta la energía. Cuanto mayor es <i>R</i>, antes se apagan las oscilaciones, y a partir de un valor, la resistencia crítica, la tensión llega a su valor final sin pasarse.'],
  ['A square wave generator feeds a resistor, <i>R</i>, a coil, <i>L</i>, and a capacitor, <i>C</i>, in series, and the oscilloscope shows the voltage of the capacitor, <i>V</i>. At each jump of the wave, the capacitor charges towards a new final value. As the coil opposes changes in the current, <i>V</i> goes past that value, comes back and oscillates on both sides.',
  'The damping rate, <i>γ</i>, measures how fast the resistor uses up the energy. The greater <i>R</i> is, the sooner the oscillations die out, and from a certain value on, the critical resistance, the voltage reaches its final value without overshooting.'])]
