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
    o+=K(82,Y-25,166,Y-25,'_l_',NA,0,-6)+T(124,Y+30,t('_N_ vueltas','_N_ turns'),NA,13)
    # condensador
    o+=P([(84,Y+12),(84,Y+60),(120,Y+60)],None,1.7)+CN(124,Y+60)+P([(128,Y+60),(166,Y+60),(166,Y+12)],None,1.7)+T(124,Y+88,'_C_~{tot}',None,13)
    # la oscilación
    x,y=196,Y+22;w=132;o+=F(x,y,x+w+10,y,None,1.5,7)+F(x,y+46,x,y-60,None,1.5,7)+T(x+w+6,y+17,'_t_',None,14)+T(x+8,y-54,'_V_',None,14,'start')
    p=26;f1=lambda u:44*math.exp(-u/62)*math.sin(2*math.pi*u/p);o+=P([(x+u*.5,y-f1(u*.5)) for u in range(0,int(w*2)+1)],AZ,2)
    a,b=x+p*.25+p,x+p*.25+2*p;o+=L(a,y-34,a,y-52,NA,1,'2 3')+L(b,y-24,b,y-52,NA,1,'2 3')+K(a,y-47,b,y-47,'',NA)+T(b+7,y-42,'_T_',NA,15,'start')
    return svg(344,156,o,t('Una bobina alimentada con una onda cuadrada excita un solenoide de N vueltas y longitud l, que forma un circuito con un condensador. A la derecha, su tensión oscila con periodo T, cada vez con menos amplitud.','A coil fed with a square wave excites a solenoid of N turns and length l, which forms a circuit with a capacitor. On the right, its voltage oscillates with period T, with less and less amplitude.'))
DIB={'':d}
A='Una bobina almacena energía en su campo magnético, y un condensador, en el eléctrico. Si se conectan, la energía pasa una y otra vez de uno a otro, y el circuito oscila con un periodo, <i>T</i>, que depende de la inductancia de la bobina, <i>L</i>, y de la capacidad, <i>C</i><sub>tot</sub>. Otra bobina con una onda cuadrada le da un impulso en cada salto, y en el osciloscopio se ven las oscilaciones, que se amortiguan. '
B_='A coil stores energy in its magnetic field, and a capacitor, in its electric field. If they are connected, the energy goes back and forth between them, and the circuit oscillates with a period, <i>T</i>, that depends on the inductance of the coil, <i>L</i>, and on the capacitance, <i>C</i><sub>tot</sub>. Another coil with a square wave gives it an impulse at each jump, and the oscilloscope shows the oscillations, which die away. '
EXP=[('pp pp1','',[A+'En esta parte se comparan tres solenoides con distinto número de vueltas.'],[B_+'In this part three solenoids with different numbers of turns are compared.']),
 ('pp pp2','',[A+'En esta parte se comparan tres solenoides de distinta longitud.'],[B_+'In this part three solenoids of different lengths are compared.']),
 ('pp pp3','',[A+'En esta parte se comparan tres solenoides de distinto radio.'],[B_+'In this part three solenoids of different radii are compared.'])]
