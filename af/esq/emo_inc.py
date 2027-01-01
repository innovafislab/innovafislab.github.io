# Inductancia de solenoides: la energía pasa del solenoide al condensador y vuelve; en el último caso, lo que cambia en cada parte. Lo mueve af/emo-inductancia/dib.js
# En el dibujo de antes no quedaba claro cuál es la segunda bobina, y estaba montado al revés que la hoja de la mesa (29 dic 2026). Va en el orden de la mesa y del folio (emo-inductancia/esq.js), con los cables de su color y los mismos nombres
from mov import *
CAR='emo-inductancia'
AMC='#d6a62c' # los cables amarillos
# El condensador y los cables, con espacio, como en el esquema del montaje (encargo del 31 dic 2026). El circuito, a todo el ancho, y debajo, lo que se ve en la pantalla
# Y, la altura del centro; yt e yb, los hilos de arriba y de abajo; xc, el condensador, con sus armaduras en y1 e y2; ys, el cero de la pantalla
Y,YT,YB,XC,Y1,Y2,YS=62,25,99,103,49,75,160
def d(en,p):
    t=lambda a,b:b if en else a;o=''
    # el osciloscopio, con sus dos hilos azules
    o+=P([(30,Y-18),(30,YT),(XC,YT)],AZ,2)+P([(30,Y+18),(30,YB),(XC,YB)],AZ,2)+R(4,Y-18,52,36,None,1.7,FO,4)+R(9,Y-13,33,26,None,1.2,'none',2)+B(9,Y-13,33,26,AZ,2,.16)+''.join(Bc(49,Y+k,1.7,'currentColor') for k in (-8,0,8))+D('M11 %dq2.6 -15 5.2 0t5 0t5 0t5 0t5 0t3 0'%(Y),None,1.2)
    o+=T(41,14,t('osciloscopio','oscilloscope'),None,12.5)
    # los condensadores, con su carga y su campo, y los cables amarillos hasta el extremo del solenoide
    o+=PA('ca','M%d %dH152V40M%d %dH152V84'%(XC,YT,XC,YB),AMC,2)+L(XC,YT,XC,Y1,AMC,2)+L(XC,Y2,XC,YB,AMC,2)+L(XC-17,Y1,XC+17,Y1,None,2.6)+L(XC-17,Y2,XC+17,Y2,None,2.6)+ND(XC,YT)+ND(XC,YB)+GC('io',''.join(Bc(0,0,2.8,NJ) for i in range(6)))
    o+=GC('qa','')+GC('qb','')+GC('ce',''.join(FL('',x,Y1+4,x,Y2-4,VE,1.6,6) for x in (XC-10,XC,XC+10)))+GC('be',T(XC+21,Y+5,'_E_',VE,14,'start'))
    o+=T(XC,115,t('condensadores, _C_~{tot}','capacitors, _C_~{tot}'),None,12.5)
    # el solenoide, con su campo
    o+=GC('so','<rect class="mr" x="154" y="%s" width="72" height="26" rx="3" fill="none" stroke="%s" stroke-width="1.3"/>'%(Y-13,GR)+''.join('<path class="vu" d="M%s %sL%s %s" stroke="%s" stroke-width="2" fill="none"/>'%(f(158+i*4.4),Y+12,f(160.5+i*4.4),Y-12,NJ) for i in range(15))+PA('br','M152 %sV%s'%(Y-22,Y+22),GR,3.4))+FL('fb',170,Y,210,Y,AZ,2.8,9,HA)+GC('lb',T(0,0,'_B_',AZ,14))
    o+=GC('ts',T(192,14,t('solenoide,','solenoid,'),NJ,12.5)+T(192,29,(t('_N_ vueltas','_N_ turns'),t('longitud _l_','length _l_'),t('radio _r_','radius _r_'))[p-1],NJ,12.5))
    # la bobina de excitación, con los cables rojos y el generador
    o+=R(232,Y-22,30,44,GR,1.4,'none',4)+GC('b2',''.join(L(236.5+i*4.6,Y+19,239+i*4.6,Y-19,None,1.8) for i in range(5)))+P([(252,Y-22),(252,YT),(312,YT),(312,Y-12.5)],RO,2)+P([(252,Y+22),(252,YB),(312,YB),(312,Y+12.5)],RO,2)+CU(312,Y,12.5)
    o+=FL('im',230,Y,200,Y,AZ,2.8,9)+T(310,14,t('generador','generator'),None,12.5)+T(268,115,t('bobina de','excitation'),None,12.5)+T(268,130,t('excitación','coil'),None,12.5)
    # la pantalla, con la oscilación
    o+=B(4,122,208,69,AZ,5,.10)+R(4,122,208,69,None,1.7,'none',5)+L(10,YS,206,YS,GR,1,None,.7)+PA('cv','',GR,1.4,'4 3')+PA('cu','',None,2.1)+'<circle class="pu" r="0" fill="currentColor"/>'+GC('gt',CO('ct',12,38,32,38,RO)+GC('lt',T(0,0,'_T_',RO,13.5,'start')))+GC('le',L(158,184,169,184,GR,1.4,'4 3')+T(172,187.5,t('antes','before'),GR,11,'start'),NV)+T(220,162,t('lo que se ve','what is seen'),None,12.5,'start')+T(220,177,t('en la pantalla','on the screen'),None,12.5,'start')
    s=svg(344,193,o,t('En el orden de la mesa: el osciloscopio, los condensadores, el solenoide que se mide, la bobina de excitación y el generador. En cada salto de la onda cuadrada, la bobina de excitación da un impulso, y el circuito del solenoide y los condensadores oscila con periodo T, cada vez con menos amplitud. Debajo, esa oscilación en la pantalla del osciloscopio.','In the order of the table: the oscilloscope, the capacitors, the solenoid being measured, the excitation coil and the generator. At each jump of the square wave, the excitation coil gives a push, and the circuit of the solenoid and the capacitors oscillates with period T, with less and less amplitude. Below, that oscillation on the screen of the oscilloscope.'))
    u=[t('Con el doble de vueltas, la inductancia es mucho mayor, y la oscilación, más lenta.','With twice the turns, the inductance is much greater, and the oscillation, slower.'),
       t('Con las mismas vueltas en más longitud, la inductancia es menor, y la oscilación, más rápida.','With the same turns over a greater length, the inductance is smaller, and the oscillation, faster.'),
       t('Con más radio, la inductancia es mayor, y la oscilación, más lenta.','With a larger radius, the inductance is greater, and the oscillation, slower.')]
    return FIG(s,'ic%d'%p,[t('En cada salto de la onda cuadrada, la bobina de excitación da un impulso, y el circuito amarillo oscila.','At each jump of the square wave, the excitation coil gives a push, and the yellow circuit oscillates.'),
      t('La energía pasa del campo magnético del solenoide, %s, al eléctrico de los condensadores, %s, y vuelve.','The energy goes from the magnetic field of the solenoid, %s, to the electric field of the capacitors, %s, and back.')%(it('B'),it('E')),u[p-1]],2)
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2),'p3':lambda en:d(en,3)}
_a=('Un solenoide almacena energía en su campo magnético, y un condensador, en su campo eléctrico. Si se conectan, la energía pasa del solenoide al condensador y vuelve, una y otra vez, y el circuito oscila. El periodo de la oscilación, <i>T</i>, depende de la inductancia del solenoide, <i>L</i>, y de la capacidad de los condensadores, <i>C</i><sub>tot</sub>. Como <i>C</i><sub>tot</sub> se conoce, midiendo <i>T</i> se obtiene <i>L</i>.',
 'A solenoid stores energy in its magnetic field, and a capacitor, in its electric field. If they are connected, the energy goes from the solenoid to the capacitor and back, over and over again, and the circuit oscillates. The period of the oscillation, <i>T</i>, depends on the inductance of the solenoid, <i>L</i>, and on the capacitance of the capacitors, <i>C</i><sub>tot</sub>. As <i>C</i><sub>tot</sub> is known, measuring <i>T</i> gives <i>L</i>.')
_b=('Hay dos bobinas. La que se mide es el solenoide, unido a los condensadores con los cables amarillos. La otra es la bobina de excitación, que recibe la onda cuadrada del generador por los cables rojos. El osciloscopio muestra las oscilaciones, que se amortiguan, y en ellas se mide <i>T</i>. ',
 'There are two coils. The one being measured is the solenoid, joined to the capacitors with the yellow wires. The other is the excitation coil, which receives the square wave of the generator through the red wires. The oscilloscope shows the oscillations, which are damped, and <i>T</i> is measured on them. ')
_c=(('En esta parte se comparan tres solenoides con distinto número de vueltas, <i>N</i>.','In this part three solenoids with different numbers of turns, <i>N</i>, are compared.'),('En esta parte se comparan tres solenoides de distinta longitud, <i>l</i>.','In this part three solenoids of different lengths, <i>l</i>, are compared.'),('En esta parte se comparan tres solenoides de distinto radio, <i>r</i>.','In this part three solenoids of different radii, <i>r</i>, are compared.'))
EXP=[('pp pp%d'%(i+1),('','p2','p3')[i],[_a[0],_b[0]+_c[i][0]],[_a[1],_b[1]+_c[i][1]]) for i in range(3)]
