# Inductancia de solenoides: la bobina excitadora, el circuito LC y la oscilación amortiguada
from esq import *
CAR='emo-inductancia'
def d(en):
    t=lambda a,b:b if en else a;o='';Y=62
    # excitadora con onda cuadrada
    o+=CU(20,Y+36,12.5)+P([(20,Y+23),(20,Y-14),(34,Y-14)],None,1.6)+P([(20,Y+49),(20,Y+60),(66,Y+60),(66,Y+14)],None,1.6)
    o+=R(34,Y-18,38,36,GR,1.3,'none',4)+''.join(L(38+i*5.4,Y+16,41+i*5.4,Y-16,None,1.9) for i in range(6))
    # solenoide, con r y l
    o+=R(80,Y-12,88,24,GR,1.3,'none',3)+''.join(L(84+i*5.4,Y+11,87+i*5.4,Y-11,NA,2) for i in range(15))
    o+=K(82,Y-25,166,Y-25,'_l_',NA,0,-6)+T(124,Y+27,t('solenoide','solenoid'),NA,13)+T(124,Y+42,t('_N_ vueltas','_N_ turns'),NA,13)+T(41,Y-38,t('segunda','second'),None,13)+T(41,Y-23,t('bobina','coil'),None,13)
    # condensador
    o+=P([(84,Y+12),(84,Y+60),(120,Y+60)],None,1.7)+CN(124,Y+60)+P([(128,Y+60),(166,Y+60),(166,Y+12)],None,1.7)+T(124,Y+88,'_C_~{tot}',None,13)
    # la oscilación
    x,y=196,Y+22;w=132;o+=F(x,y,x+w+10,y,None,1.5,7)+F(x,y+46,x,y-60,None,1.5,7)+T(x+w+6,y+17,'_t_',None,14)+T(x+8,y-54,'_V_',None,14,'start')
    p=26;f1=lambda u:44*math.exp(-u/62)*math.sin(2*math.pi*u/p);o+=P([(x+u*.5,y-f1(u*.5)) for u in range(0,int(w*2)+1)],AZ,2)
    a,b=x+p*.25+p,x+p*.25+2*p;o+=L(a,y-34,a,y-52,NA,1,'2 3')+L(b,y-24,b,y-52,NA,1,'2 3')+K(a,y-47,b,y-47,'',NA)+T(b+7,y-42,'_T_',NA,15,'start')
    return svg(344,156,o,t('Una bobina alimentada con una onda cuadrada excita un solenoide de N vueltas y longitud l, que forma un circuito con un condensador. A la derecha, su tensión oscila con periodo T, cada vez con menos amplitud.','A coil fed with a square wave excites a solenoid of N turns and length l, which forms a circuit with a capacitor. On the right, its voltage oscillates with period T, with less and less amplitude.'))
DIB={'':d}
EXP=[('pp pp1','',['Un solenoide almacena energía en su campo magnético, y un condensador, en su campo eléctrico. Si se conectan, la energía pasa del solenoide al condensador y vuelve, una y otra vez, y el circuito oscila. El periodo de la oscilación, <i>T</i>, depende de la inductancia del solenoide, <i>L</i>, y de la capacidad del condensador, <i>C</i><sub>tot</sub>.',
  'En la práctica, una segunda bobina, alimentada con una onda cuadrada, da un impulso al circuito en cada salto de la onda. El osciloscopio muestra las oscilaciones, que se amortiguan, y en ellas se mide <i>T</i>. En esta parte se comparan tres solenoides con distinto número de vueltas, <i>N</i>.'],
  ['A solenoid stores energy in its magnetic field, and a capacitor, in its electric field. If they are connected, the energy goes from the solenoid to the capacitor and back, over and over again, and the circuit oscillates. The period of the oscillation, <i>T</i>, depends on the inductance of the solenoid, <i>L</i>, and on the capacitance of the capacitor, <i>C</i><sub>tot</sub>.',
  'In the experiment, a second coil, fed with a square wave, gives the circuit a push at each jump of the wave. The oscilloscope shows the oscillations, which are damped, and <i>T</i> is measured on them. In this part three solenoids with different numbers of turns, <i>N</i>, are compared.']),
 ('pp pp2','',['Un solenoide almacena energía en su campo magnético, y un condensador, en su campo eléctrico. Si se conectan, la energía pasa del solenoide al condensador y vuelve, una y otra vez, y el circuito oscila. El periodo de la oscilación, <i>T</i>, depende de la inductancia del solenoide, <i>L</i>, y de la capacidad del condensador, <i>C</i><sub>tot</sub>.',
  'En la práctica, una segunda bobina, alimentada con una onda cuadrada, da un impulso al circuito en cada salto de la onda. El osciloscopio muestra las oscilaciones, que se amortiguan, y en ellas se mide <i>T</i>. En esta parte se comparan tres solenoides de distinta longitud, <i>l</i>.'],
  ['A solenoid stores energy in its magnetic field, and a capacitor, in its electric field. If they are connected, the energy goes from the solenoid to the capacitor and back, over and over again, and the circuit oscillates. The period of the oscillation, <i>T</i>, depends on the inductance of the solenoid, <i>L</i>, and on the capacitance of the capacitor, <i>C</i><sub>tot</sub>.',
  'In the experiment, a second coil, fed with a square wave, gives the circuit a push at each jump of the wave. The oscilloscope shows the oscillations, which are damped, and <i>T</i> is measured on them. In this part three solenoids of different lengths, <i>l</i>, are compared.']),
 ('pp pp3','',['Un solenoide almacena energía en su campo magnético, y un condensador, en su campo eléctrico. Si se conectan, la energía pasa del solenoide al condensador y vuelve, una y otra vez, y el circuito oscila. El periodo de la oscilación, <i>T</i>, depende de la inductancia del solenoide, <i>L</i>, y de la capacidad del condensador, <i>C</i><sub>tot</sub>.',
  'En la práctica, una segunda bobina, alimentada con una onda cuadrada, da un impulso al circuito en cada salto de la onda. El osciloscopio muestra las oscilaciones, que se amortiguan, y en ellas se mide <i>T</i>. En esta parte se comparan tres solenoides de distinto radio, <i>r</i>.'],
  ['A solenoid stores energy in its magnetic field, and a capacitor, in its electric field. If they are connected, the energy goes from the solenoid to the capacitor and back, over and over again, and the circuit oscillates. The period of the oscillation, <i>T</i>, depends on the inductance of the solenoid, <i>L</i>, and on the capacitance of the capacitor, <i>C</i><sub>tot</sub>.',
  'In the experiment, a second coil, fed with a square wave, gives the circuit a push at each jump of the wave. The oscilloscope shows the oscillations, which are damped, and <i>T</i> is measured on them. In this part three solenoids of different radii, <i>r</i>, are compared.'])]
