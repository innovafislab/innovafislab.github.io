# Péndulo de Pohl: la rueda de cobre con su muelle espiral. Parte 1: oscila libre; 2: el electroimán la frena; 3: un motor la mueve. También lo usa fai_poh. Lo mueve common/cua_poh.js
from mov import *
CAR='mec-poh'
CB='#b08560'
def rue(en,X=80,Y=76):
    o=''
    for i in range(-6,7):
        a=math.radians(-90+i*11);k=6 if i%3==0 else 4;o+=L(X+57*math.cos(a),Y+57*math.sin(a),X+(57+k)*math.cos(a),Y+(57+k)*math.sin(a),GR,1.3)
    o+=GC('ru',C(0,0,48,CB,8,'none',None,.8)+''.join(L(19*math.cos(a),19*math.sin(a),44*math.cos(a),44*math.sin(a),CB,2.4,None,.8) for a in map(math.radians,(30,150)))+F(0,-24,0,-56,None,2.2,8),TR(X,Y,28))
    return o+PA('sp','',AZ,1.8)+Bc(X,Y,2.6,'currentColor')+PA('fu','',AZ,2.2,None,'','%s'%AZ)
def iman(en,X=80,Y=76):
    t=lambda a,b:b if en else a;return GC('im',R(X-15,Y+38,30,22,None,1.9,'rgba(85,131,196,.20)',2)+''.join(L(X-11+i*7.3,Y+38,X-14+i*7.3+5,Y+60,AZ,1.8) for i in range(4))+T(X,Y+76,t('electroimán','electromagnet'),AZ,12.5))
def gra(x,y,w,h,yl):return F(x,y,x+w,y,None,1.5,7)+L(x,y-h,x,y+h*.9,None,1.5)+T(x+w-2,y+17,'_t_',None,13)+T(x-7,y-h+10,yl,None,14,'end')+PA('cv','',GR,1.5,'4 3')+PA('ev','',NA,1.5,'4 3')+PA('cu','',AZ,2.2)+'<circle class="pu" r="0" fill="%s"/>'%AZ
CP=lambda en,k:FRA
def p1(en,yl='_Φ_',k='po1'):
    t=lambda a,b:b if en else a;o=rue(en)+T(80,152,t('rueda de cobre','copper wheel'),CB,12.5)+gra(200,82,136,50,yl)+CO('ct',200,26,250,26)+GC('lt',T(0,0,'_T_~{0}',NA,13),TR(225,20))
    s=svg(344,158,o,t('Una rueda de cobre unida a un muelle espiral oscila a los dos lados del cero de una escala. A la derecha, su desviación a lo largo del tiempo se repite cada T0.','A copper wheel joined to a spiral spring oscillates to both sides of the zero of a scale. On the right, its displacement over time repeats every T0.'))
    return FIG(s,k,[t('El muelle devuelve la rueda hacia el equilibrio, con más fuerza cuanto más se desvía.','The spring brings the wheel back to equilibrium, harder the more it is deflected.'),
      t('La rueda pasa de largo, vuelve y repite el movimiento cada periodo, %s.','The wheel overshoots, comes back and repeats the motion every period, %s.')%it('T','0'),
      t('Aunque se suelte desde un ángulo menor, el periodo es el mismo.','Even if it is released from a smaller angle, the period is the same.')],0)
def p2(en,fa=0,k='po2'):
    t=lambda a,b:b if en else a;yl='_x_' if fa else '_Φ_';o=rue(en)+iman(en)
    # las corrientes inducidas en el cobre, y la fuerza que frena
    o+=GC('fo',C(-7,0,4.4,RO,1.6)+C(7,0,4.4,RO,1.6),TR(80,124))+FL('fr',80,124,50,124,RO,2.4,8)+T(80,168,t('rueda de cobre','copper wheel'),CB,12.5)
    o+=GC('tf',T(0,0,t('freno','brake'),RO,12.5),TR(124,141))+gra(200,82,136,50,yl)+''.join(GC('mx',Bc(0,0,3,NA)+(T(5,-6,'_x_~{%d}'%i,NA,13,'start') if fa else ''),NV) for i in range(4))+('' if fa else GC('tx',T(262,42,'_Φ_~{0}_e_^{−ξt}',NA,13,'start'),NV))
    s=svg(344,174,o,t('Una rueda de cobre unida a un muelle espiral oscila entre los polos de un electroimán, que la frena. A la derecha, cada máximo es menor que el anterior.','A copper wheel joined to a spiral spring oscillates between the poles of an electromagnet, which brakes it. On the right, each maximum is smaller than the previous one.'))
    return FIG(s,k,[t('El campo induce corrientes en el cobre y ejerce sobre ellas una fuerza que frena la rueda.','The field induces currents in the copper and exerts on them a force that brakes the wheel.'),
      t('En cada oscilación se pierde energía, y cada máximo es menor, siempre en la misma proporción.','Energy is lost in each oscillation, and each maximum is smaller, always in the same proportion.') if fa else t('En cada oscilación se pierde energía, y la amplitud, %s, disminuye de forma exponencial.','Energy is lost in each oscillation, and the amplitude, %s, decreases exponentially.')%it('Φ'),
      t('Con más corriente en el electroimán, el freno es mayor, y las oscilaciones se apagan antes.','With more current in the electromagnet, the brake is stronger, and the oscillations die out sooner.')],1)
def p3(en,k='po3'):
    t=lambda a,b:b if en else a;X,Y=66,76;o=rue(en,X,Y)+iman(en,X,Y)+T(X,Y+92,t('rueda de cobre','copper wheel'),CB,12.5)
    # el motor mueve el extremo del muelle con una varilla
    o+=C(162,Y+34,14,None,1.8,'rgba(35,137,138,.16)')+Bc(162,Y+34,2.2,'currentColor')+PA('va','',None,1.8)+GC('ma',Bc(0,0,2.8,NA))+T(162,Y+66,t('motor, _Ω_','motor, _Ω_'),NA,12.5)
    # la amplitud con cada frecuencia
    x,y=212,128;o+=F(x,y,x+126,y,None,1.5,7)+F(x,y,x,30,None,1.5,7)+T(x+118,y+17,'_Ω_',NA,14)+T(x+8,34,t('amplitud, _A_','amplitude, _A_'),NA,12.5,'start')+PA('re','',GR,1.5,'4 3')+L(x+58,y-3,x+58,y+3,None,1.5)+T(x+58,y+17,'_ω_~{0}',None,14)+''.join(GC('mr',L(0,0,0,0,NA,1)+Bc(0,0,3.6,NA),NV) for i in range(3))+PA('ln','',NA,1.2,'2 3')
    s=svg(344,174,o,t('Un motor mueve a un lado y a otro, con una frecuencia omega, el extremo del muelle espiral de una rueda de cobre, que frena un electroimán. A la derecha, la amplitud de la oscilación con cada frecuencia, máxima cerca de la frecuencia natural.','A motor moves to and fro, with a frequency omega, the end of the spiral spring of a copper wheel, which is braked by an electromagnet. On the right, the amplitude of the oscillation at each frequency, greatest near the natural frequency.'))
    return FIG(s,k,[t('El motor mueve un extremo del muelle, y la rueda acaba oscilando con su misma frecuencia, %s.','The motor moves one end of the spring, and the wheel ends up oscillating at the same frequency, %s.')%it('Ω'),
      t('Cerca de la frecuencia natural, %s, el motor empuja siempre a favor, y la amplitud crece mucho.','Near the natural frequency, %s, the motor always pushes in the direction of the motion, and the amplitude grows a lot.')%it('ω','0'),
      t('Con una frecuencia mayor, los empujes dejan de acompasarse, y la amplitud vuelve a bajar.','At a higher frequency, the pushes get out of step, and the amplitude drops again.')],1)
DIB={'p1':p1,'p2':p2,'p3':p3}
A1,I1='Una rueda de cobre puede girar alrededor de su eje y está unida a un muelle espiral. Al desviarla de su posición de equilibrio, el muelle tira de ella hacia el equilibrio con un momento de fuerza proporcional al ángulo girado. Por eso, al soltarla, la rueda oscila.','A copper wheel can turn about its axle and is joined to a spiral spring. When it is moved away from its equilibrium position, the spring pulls it back towards equilibrium with a torque proportional to the angle turned. That is why the wheel oscillates when it is released.'
F2=('En esta parte, un electroimán frena la rueda. El movimiento induce en el cobre corrientes de Foucault, y el campo ejerce sobre ellas una fuerza opuesta al movimiento y proporcional a la velocidad. La oscilación pierde energía, que se convierte en calor.','In this part, an electromagnet brakes the wheel. The motion induces eddy currents in the copper, and the field exerts on them a force opposite to the motion and proportional to the speed. The oscillation loses energy, which becomes heat.')
EXP=[('pp pp1','p1',[A1,'En esta parte, la rueda oscila libremente, con un movimiento armónico simple. El periodo, <i>T</i><sub>0</sub>, depende de la rigidez del muelle y del momento de inercia de la rueda, pero no de la desviación inicial. Del periodo se obtiene la frecuencia natural, <i>ω</i><sub>0</sub>.'],
  [I1,'In this part, the wheel oscillates freely, in simple harmonic motion. The period, <i>T</i><sub>0</sub>, depends on the stiffness of the spring and on the moment of inertia of the wheel, but not on the initial deflection. The period gives the natural frequency, <i>ω</i><sub>0</sub>.']),
 ('pp pp2','p2',[A1,F2[0]+' Por eso la amplitud, <i>Φ</i>, disminuye de forma exponencial. El coeficiente de amortiguamiento, <i>ξ</i>, mide lo deprisa que disminuye.'],
  [I1,F2[1]+' That is why the amplitude, <i>Φ</i>, decreases exponentially. The damping coefficient, <i>ξ</i>, measures how fast it decreases.']),
 ('pp pp3','p3',[A1,'En esta parte, un motor mueve a un lado y a otro un extremo del muelle, con una frecuencia <i>Ω</i>, y un electroimán frena la rueda. Al cabo de un rato, la rueda oscila con la misma frecuencia que el motor y con una amplitud constante, <i>A</i>, que es máxima cuando <i>Ω</i> es casi igual a la frecuencia natural de la rueda, <i>ω</i><sub>0</sub>. Es la resonancia.'],
  [I1,'In this part, a motor moves one end of the spring to and fro, with a frequency <i>Ω</i>, and an electromagnet brakes the wheel. After a while, the wheel oscillates with the same frequency as the motor and with a constant amplitude, <i>A</i>, which is greatest when <i>Ω</i> is almost equal to the natural frequency of the wheel, <i>ω</i><sub>0</sub>. This is resonance.'])]
