# Péndulo de Pohl: la rueda de cobre con su muelle espiral. Parte 1: oscila libre; 2: el electroimán la frena; 3: un motor la mueve. También lo usa fai_poh. Lo mueve common/cua_poh.js
from mov import *
CAR='mec-poh'
CB='#b08560'
# la rueda, con su flecha, que es lo que se lee en la escala (y lo que se dibuja a la derecha, del mismo color), y el muelle. La flecha curva del momento del muelle, del color de «Visualizar fuerzas»: azul en Mecánica (cm) y verde en Física Aplicada
def rue(en,X=80,Y=80,cm=AZ):
    t=lambda a,b:b if en else a;o=T(X,10,t('equilibrio','equilibrium'),GR,12)
    for i in range(-6,7):
        a=math.radians(-90+i*11);k=6 if i%3==0 else 4;o+=L(X+57*math.cos(a),Y+57*math.sin(a),X+(57+k)*math.cos(a),Y+(57+k)*math.sin(a),None if i==0 else GR,1.8 if i==0 else 1.3)
    o+=GC('ru',C(0,0,48,CB,8,'none',None,.8)+''.join(L(19*math.cos(a),19*math.sin(a),44*math.cos(a),44*math.sin(a),CB,2.4,None,.8) for a in map(math.radians,(30,150)))+F(0,-24,0,-56,NA,2.6,9),TR(X,Y,28))
    return o+L(X+16,Y,X+68,Y,GR,1)+T(X+71,Y+4,t('muelle','spring'),None,12.5,'start')+PA('sp','',None,1.7)+Bc(X,Y,2.6,'currentColor')+PA('fu','',cm,2.4,None,'','%s'%cm)
def iman(en,X=80,Y=80):
    t=lambda a,b:b if en else a;return GC('im',R(X-15,Y+38,30,22,None,1.9,'rgba(100,112,125,.18)',2)+''.join(L(X-11+i*7.3,Y+38,X-14+i*7.3+5,Y+60,CB,2) for i in range(4))+T(X,Y+76,t('electroimán','electromagnet'),None,12.5))
# la desviación de la flecha a lo largo del tiempo
def gra(en,x,y,w,h,yl):
    t=lambda a,b:b if en else a;return F(x,y,x+w,y,None,1.5,7)+L(x,y-h,x,y+h*.9,None,1.5)+T(x+w-2,y+17,'_t_',None,13)+T(x-7,y-h+10,yl,NA,14,'end')+T(x+w,y+62,t('desviación de la flecha, ','deflection of the pointer, ')+yl,NA,12.5,'end')+PA('cv','',GR,1.5,'4 3')+PA('ev','',AM,1.6,'4 3')+PA('cu','',NA,2.2)+'<circle class="pu" r="0" fill="%s"/>'%NA
def p1(en,yl='_Φ_',k='po1',cm=AZ):
    t=lambda a,b:b if en else a;o=rue(en,80,80,cm)+T(80,156,t('rueda de cobre','copper wheel'),CB,12.5)+gra(en,200,86,136,50,yl)+CO('ct',200,30,250,30,'currentColor')+GC('lt',T(0,0,'_T_~{0}',None,13),TR(225,24))
    o+=GC('le',F(188,164,208,164,cm,2.4,8)+T(215,168,t('momento del muelle','torque of the spring'),cm,12.5,'start'))+GC('lv',T(301,37,t('ángulo mayor','larger angle'),GR,12),NV)
    s=svg(344,174,o,t('Una rueda de cobre unida a un muelle espiral oscila a los dos lados del equilibrio. A la derecha, la desviación de su flecha a lo largo del tiempo se repite cada T0, también si se suelta desde un ángulo menor.','A copper wheel joined to a spiral spring oscillates to both sides of equilibrium. On the right, the deflection of its pointer over time repeats every T0, also if it is released from a smaller angle.'))
    return FIG(s,k,[t('El momento del muelle lleva la rueda hacia el equilibrio, y es mayor cuanto más se desvía.','The torque of the spring takes the wheel towards equilibrium, and it is larger the more the wheel is deflected.'),
      t('La rueda pasa por el equilibrio sin pararse, vuelve y repite el movimiento cada periodo, %s.','The wheel goes through equilibrium without stopping, comes back and repeats the motion every period, %s.')%it('T','0'),
      t('Aunque se suelte desde un ángulo menor, el periodo es el mismo.','Even if it is released from a smaller angle, the period is the same.')],0)
def p2(en,fa=0,k='po2'):
    t=lambda a,b:b if en else a;yl='_x_' if fa else '_Φ_';o=rue(en)+iman(en)
    # las corrientes inducidas en el cobre, y la fuerza que frena, con los colores de «Visualizar fuerzas»
    o+=GC('fo',C(-7,0,4.4,AM,1.8)+C(7,0,4.4,AM,1.8),TR(80,128))+FL('fr',80,128,50,128,NJ,2.6,8)+T(80,172,t('rueda de cobre','copper wheel'),CB,12.5)
    o+=GC('le',C(194,164,4.4,AM,1.8)+T(205,168,t('corrientes en el cobre','currents in the copper'),AM,12.5,'start')+F(186,180,201,180,NJ,2.6,8)+T(205,184,t('fuerza de frenado','braking force'),NJ,12.5,'start'))
    o+=gra(en,200,86,136,50,yl)+''.join(GC('mx',Bc(0,0,3,NA)+(T(5,-6,'_x_~{%d}'%i,None,13,'start') if fa else ''),NV) for i in range(4))+('' if fa else GC('tx',T(262,46,'_Φ_~{0}_e_^{−ξt}',AM,13,'start'),NV))+GC('lv',T(336,50,t('con menos corriente','with less current'),GR,12,'end'),NV)
    s=svg(344,190,o,t('Una rueda de cobre unida a un muelle espiral oscila entre los polos de un electroimán, que la frena. A la derecha, cada máximo de la desviación es menor que el anterior.','A copper wheel joined to a spiral spring oscillates between the poles of an electromagnet, which brakes it. On the right, each maximum of the deflection is smaller than the previous one.'))
    X3=(it('x','0'),it('x','1'),it('x','2'))
    return FIG(s,k,[t('El campo del electroimán induce corrientes en el cobre y ejerce sobre ellas una fuerza que frena la rueda.','The field of the electromagnet induces currents in the copper and exerts on them a force that brakes the wheel.'),
      t('En cada oscilación se pierde energía, y los máximos, %s, %s, %s, disminuyen siempre en la misma proporción.','Energy is lost in each oscillation, and the maxima, %s, %s, %s, always decrease in the same proportion.')%X3 if fa else t('En cada oscilación se pierde energía, y la amplitud, la línea de rayas, disminuye de forma exponencial.','Energy is lost in each oscillation, and the amplitude, the dashed line, decreases exponentially.'),
      t('Con más corriente en el electroimán, el freno es mayor, y las oscilaciones se apagan antes.','With more current in the electromagnet, the brake is stronger, and the oscillations die out sooner.')],1)
def p3(en,k='po3'):
    t=lambda a,b:b if en else a;X,Y=66,80;o=rue(en,X,Y)+iman(en,X,Y)+T(X,Y+92,t('rueda de cobre','copper wheel'),CB,12.5)
    # el motor mueve el extremo del muelle con una varilla
    o+=C(162,Y+34,14,None,1.8,'rgba(100,112,125,.18)')+Bc(162,Y+34,2.2,'currentColor')+PA('va','',None,2)+GC('ma',Bc(0,0,3,'currentColor'))+T(162,Y+66,t('motor, _Ω_','motor, _Ω_'),None,12.5)
    # la amplitud con cada frecuencia
    x,y=212,132;o+=F(x,y,x+126,y,None,1.5,7)+F(x,y,x,34,None,1.5,7)+T(x+118,y+17,'_Ω_',None,14)+T(x+8,38,t('amplitud, _A_','amplitude, _A_'),NA,12.5,'start')+PA('re','',GR,1.5,'4 3')+L(x+58,y-3,x+58,y+3,None,1.5)+T(x+58,y+17,'_ω_~{0}',None,14)+''.join(GC('mr',L(0,0,0,0,NA,1)+Bc(0,0,3.6,NA),NV) for i in range(3))+PA('ln','',NA,1.2,'2 3')+T(x+126,y+34,t('frecuencia del motor','frequency of the motor'),None,12.5,'end')
    s=svg(344,178,o,t('Un motor mueve a un lado y a otro, con una frecuencia omega, el extremo del muelle espiral de una rueda de cobre, que frena un electroimán. A la derecha, la amplitud de la oscilación con cada frecuencia, máxima cerca de la frecuencia natural.','A motor moves to and fro, with a frequency omega, the end of the spiral spring of a copper wheel, which is braked by an electromagnet. On the right, the amplitude of the oscillation at each frequency, greatest near the natural frequency.'))
    return FIG(s,k,[t('El motor mueve con una varilla el extremo del muelle, y la rueda acaba oscilando a la frecuencia del motor, %s.','The motor moves the end of the spring with a rod, and the wheel ends up oscillating at the frequency of the motor, %s.')%it('Ω'),
      t('Cerca de la frecuencia natural de la rueda, %s, el motor empuja siempre a favor, y la amplitud crece mucho.','Near the natural frequency of the wheel, %s, the motor always pushes in the direction of the motion, and the amplitude grows a lot.')%it('ω','0'),
      t('Con %s mayor que %s, los empujes dejan de ir a favor del movimiento, y la amplitud vuelve a bajar.','With %s higher than %s, the pushes no longer follow the motion, and the amplitude drops again.')%(it('Ω'),it('ω','0'))],1)
DIB={'p1':p1,'p2':p2,'p3':p3}
A1,I1='Una rueda de cobre puede girar alrededor de su eje y está unida a un muelle espiral. Al desviarla de su posición de equilibrio, el muelle ejerce sobre ella un momento de fuerza proporcional al ángulo girado y de sentido contrario. Por eso, al soltarla, la rueda oscila.','A copper wheel can turn about its axle and is joined to a spiral spring. When it is moved away from its equilibrium position, the spring exerts on it a torque proportional to the angle turned and in the opposite direction. That is why the wheel oscillates when it is released.'
F2=('En esta parte, un electroimán frena la rueda. El movimiento induce en el cobre corrientes de Foucault, y el campo ejerce sobre ellas una fuerza opuesta al movimiento de la rueda y proporcional a su velocidad. La oscilación pierde energía, que se convierte en calor.','In this part, an electromagnet brakes the wheel. The motion induces eddy currents in the copper, and the field exerts on them a force opposite to the motion of the wheel and proportional to its speed. The oscillation loses energy, which becomes heat.')
EXP=[('pp pp1','p1',[A1,'En esta parte, la rueda oscila libremente, con un movimiento armónico simple. El periodo, <i>T</i><sub>0</sub>, depende de la rigidez del muelle y del momento de inercia de la rueda, pero no de la desviación inicial. Del periodo se obtiene la frecuencia natural, <i>ω</i><sub>0</sub>.'],
  [I1,'In this part, the wheel oscillates freely, in simple harmonic motion. The period, <i>T</i><sub>0</sub>, depends on the stiffness of the spring and on the moment of inertia of the wheel, but not on the initial deflection. The period gives the natural frequency, <i>ω</i><sub>0</sub>.']),
 ('pp pp2','p2',[A1,F2[0]+' Por eso la amplitud, <i>Φ</i>, disminuye de forma exponencial. El coeficiente de amortiguamiento, <i>ξ</i>, mide lo deprisa que disminuye.'],
  [I1,F2[1]+' That is why the amplitude, <i>Φ</i>, decreases exponentially. The damping coefficient, <i>ξ</i>, measures how fast it decreases.']),
 ('pp pp3','p3',[A1,'En esta parte, un motor mueve a un lado y a otro un extremo del muelle, con una frecuencia <i>Ω</i>, y un electroimán frena la rueda. Al cabo de un rato, la rueda oscila con la misma frecuencia que el motor y con una amplitud constante, <i>A</i>, que es máxima cuando <i>Ω</i> es casi igual a la frecuencia natural de la rueda, <i>ω</i><sub>0</sub>. Es la resonancia.'],
  [I1,'In this part, a motor moves one end of the spring to and fro, with a frequency <i>Ω</i>, and an electromagnet brakes the wheel. After a while, the wheel oscillates with the same frequency as the motor and with a constant amplitude, <i>A</i>, which is greatest when <i>Ω</i> is almost equal to the natural frequency of the wheel, <i>ω</i><sub>0</sub>. This is resonance.'])]
