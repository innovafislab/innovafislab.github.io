# Péndulo de Pohl: la rueda de cobre con su muelle espiral. Parte 1: oscila libre; 2: el electroimán la frena; 3: un motor la mueve. También lo usa fai_poh
from esq import *
CAR='mec-poh'
# espiral de n vueltas, del radio a al b, desde el ángulo g
def SP(x,y,a,b,n,g=0,c=None,w=1.6):
    N=int(n*24);return P([(x+(a+(b-a)*i/N)*math.cos(g+2*math.pi*n*i/N),y+(a+(b-a)*i/N)*math.sin(g+2*math.pi*n*i/N)) for i in range(N+1)],c,w)
CB='#b5651d'
def rue(en,p,X=84,Y=74):
    t=lambda a,b:b if en else a;o=''
    # escala fija, con su cero arriba
    for i in range(-6,7):
        a=math.radians(-90+i*11);k=6 if i%3==0 else 4;o+=L(X+59*math.cos(a),Y+59*math.sin(a),X+(59+k)*math.cos(a),Y+(59+k)*math.sin(a),GR,1.3)
    # rueda de cobre: un aro ancho, con su flecha, desviada
    o+=C(X,Y,49,CB,8,'none',None,.8)
    for q in (30,150,270):a=math.radians(q+28);o+=L(X+19*math.cos(a),Y+19*math.sin(a),X+45*math.cos(a),Y+45*math.sin(a),CB,2.4,None,.8)
    o+=SP(X,Y,3,18,2.6,.5,AZ,1.8)+Bc(X,Y,2.6,'currentColor')
    o+=T(X-9,Y+33,'spring' if en else 'muelle',AZ,12)
    a=math.radians(-62);o+=F(X+30*math.cos(a),Y+30*math.sin(a),X+57*math.cos(a),Y+57*math.sin(a),None,2,8)
    return o
def gra(o,x,y,w,h,en,ye,yl='_Φ_'):
    return F(x,y,x+w,y,None,1.5,7)+L(x,y-h,x,y+h*.82,None,1.5)+T(x+w-2,y+17,'_t_',None,13)+T(x-7,y-h+10,yl,None,14,'end')
def p1(en,yl='_Φ_'):
    t=lambda a,b:b if en else a;o=rue(en,1);x,y,w=206,82,126
    o+=AR(84,74,70,-118,-62,AZ,2)+AR(84,74,70,-62,-118,AZ,2)
    o+=T(84,150,t('rueda de cobre','copper wheel'),CB,13)
    o+=gra('',x,y,w,58,en,0,yl)+P([(x+i,y-38*math.cos(2*math.pi*i/48)) for i in range(113)],AZ,2.2)
    o+=K(x+48,30,x+96,30,'_T_~{0}',NA,0,-6)+L(x+48,34,x+48,y-41,NA,1,'2 3')+L(x+96,34,x+96,y-41,NA,1,'2 3')
    return svg(344,160,G(o,0,3),t('Una rueda de cobre unida a un muelle espiral oscila a los dos lados del cero de una escala. A la derecha, su desviación a lo largo del tiempo se repite cada T0.','A copper wheel joined to a spiral spring oscillates to both sides of the zero of a scale. On the right, its displacement over time repeats every T0.'))
def p2(en,fa=0):
    t=lambda a,b:b if en else a;o=rue(en,2);x,y,w=206,82,126;X,Y=84,74
    # el electroimán abraza el borde de abajo
    o+=R(X-15,Y+39,30,22,None,1.9,'rgba(63,134,201,.20)',2)+''.join(L(X-11+i*7.3,Y+39,X-14+i*7.3+5,Y+61,AZ,1.8) for i in range(4))
    o+=T(X,Y+78,t('electroimán','electromagnet'),AZ,13)+T(X,Y+96,t('rueda de cobre','copper wheel'),CB,13)
    g=.0125;env=lambda i:38*math.exp(-g*i)
    o+=gra('',x,y,w,58,en,0,'_x_' if fa else '_Φ_')+P([(x+i,y-env(i)*math.cos(2*math.pi*i/26)) for i in range(0,117)],AZ,2.1)
    if fa:
        o+=''.join(Bc(x+26*k,y-env(26*k),2.8,NA) for k in range(4))+T(x+5,y-env(0)-5,'_x_~{0}',NA,13,'start')+T(x+31,y-env(26)-5,'_x_~{1}',NA,13,'start')+T(x+57,y-env(52)-5,'_x_~{2}',NA,13,'start')+T(x+83,y-env(78)-5,'_x_~{3}',NA,13,'start')
    else:
        o+=P([(x+i,y-env(i)) for i in range(0,117,4)],NA,1.5,'none',False,'4 3')+T(x+56,y-34,'Φ~{0}_e_^{−ξt}'.replace('Φ','_Φ_').replace('_e_','_e_'),NA,13,'start')
    return svg(344,180,G(o,0,3),t('Una rueda de cobre unida a un muelle espiral oscila entre los polos de un electroimán. A la derecha, la amplitud de la oscilación disminuye de forma exponencial con el tiempo.','A copper wheel joined to a spiral spring oscillates between the poles of an electromagnet. On the right, the amplitude of the oscillation decreases exponentially with time.'))
def p3(en):
    t=lambda a,b:b if en else a;X,Y=66,74;o=rue(en,3,X,Y)
    # electroimán, y el motor, que mueve el extremo del muelle con una varilla
    o+=R(X-15,Y+39,30,22,None,1.9,'rgba(63,134,201,.20)',2)+''.join(L(X-11+i*7.3,Y+39,X-14+i*7.3+5,Y+61,AZ,1.8) for i in range(4))+T(X,Y+78,t('electroimán','electromagnet'),AZ,13)+T(X,Y+96,t('rueda de cobre','copper wheel'),CB,13)
    o+=C(164,Y+30,15,None,1.8,'rgba(232,89,12,.16)')+Bc(164,Y+30,2.2,'currentColor')+Bc(174,Y+20,2.8,NA)+P([(174,Y+20),(X+18,Y-5)],None,1.8)+Bc(X+18,Y-5,2.4,'currentColor')
    o+=AR(164,Y+30,21,-20,60,NA,2,7)+T(164,Y+64,t('motor','motor'),NA,13)+T(192,Y+38,'_Ω_',NA,14,'start')
    # la desviación: irregular al principio y, después, de amplitud constante
    x,y,w=222,82,116;o+=gra('',x,y,w,58,en,0)
    q=lambda i:y-29*(math.cos(2*math.pi*i/14)-math.exp(-i/22)*math.cos(2*math.pi*i/17.5));o+=P([(x+i*.5,q(i*.5)) for i in range(0,181)],AZ,2.1)
    o+=L(x+70,y-29,x+104,y-29,NA,1.2,'3 3')+K(x+99,y,x+99,y-29,'_A_',NA,10,4)
    return svg(344,180,G(o,0,3),t('Un motor mueve a un lado y a otro, con una frecuencia omega, el extremo del muelle espiral de una rueda de cobre, que frena un electroimán. A la derecha, la desviación de la rueda es irregular al principio y después oscila con una amplitud constante, A.','A motor moves to and fro, with a frequency omega, the end of the spiral spring of a copper wheel, which is braked by an electromagnet. On the right, the deflection of the wheel is irregular at first and then oscillates with a constant amplitude, A.'))
DIB={'p1':p1,'p2':p2,'p3':p3}
EXP=[('pp pp1','p1',['Una rueda de cobre puede girar alrededor de su eje y está unida a un muelle espiral. Al desviar la rueda de su posición de equilibrio, el muelle tira de ella hacia el equilibrio con un momento de fuerza proporcional al ángulo girado. Por eso, al soltarla, la rueda oscila.',
  'En esta parte, la rueda oscila libremente, con un movimiento armónico simple. El periodo de la oscilación, <i>T</i><sub>0</sub>, depende de la rigidez del muelle y del momento de inercia de la rueda, pero no de la desviación inicial. Del periodo se obtiene la frecuencia natural, <i>ω</i><sub>0</sub>.'],
  ['A copper wheel can turn about its axle and is joined to a spiral spring. When the wheel is moved away from its equilibrium position, the spring pulls it back towards equilibrium with a torque proportional to the angle turned. That is why the wheel oscillates when it is released.',
  'In this part, the wheel oscillates freely, in simple harmonic motion. The period of the oscillation, <i>T</i><sub>0</sub>, depends on the stiffness of the spring and on the moment of inertia of the wheel, but not on the initial deflection. The period gives the natural frequency, <i>ω</i><sub>0</sub>.']),
 ('pp pp2','p2',['Una rueda de cobre puede girar alrededor de su eje y está unida a un muelle espiral. Al desviar la rueda de su posición de equilibrio, el muelle tira de ella hacia el equilibrio con un momento de fuerza proporcional al ángulo girado. Por eso, al soltarla, la rueda oscila.',
  'En esta parte, un electroimán crea un campo magnético en el borde de la rueda. El movimiento induce en el cobre corrientes de Foucault, y el campo ejerce sobre ellas una fuerza que frena la rueda, proporcional a la velocidad. La oscilación pierde energía, que se convierte en calor. Por eso la amplitud, <i>Φ</i>, disminuye de forma exponencial. El coeficiente de amortiguamiento, <i>ξ</i>, mide lo deprisa que disminuye.'],
  ['A copper wheel can turn about its axle and is joined to a spiral spring. When the wheel is moved away from its equilibrium position, the spring pulls it back towards equilibrium with a torque proportional to the angle turned. That is why the wheel oscillates when it is released.',
  'In this part, an electromagnet creates a magnetic field at the rim of the wheel. The motion induces eddy currents in the copper, and the field exerts on them a force that brakes the wheel, proportional to the speed. The oscillation loses energy, which becomes heat. That is why the amplitude, <i>Φ</i>, decreases exponentially. The damping coefficient, <i>ξ</i>, measures how fast it decreases.']),
 ('pp pp3','p3',['Una rueda de cobre puede girar alrededor de su eje y está unida a un muelle espiral. Al desviar la rueda de su posición de equilibrio, el muelle tira de ella hacia el equilibrio con un momento de fuerza proporcional al ángulo girado. Por eso, al soltarla, la rueda oscila.',
  'En esta parte, un motor mueve a un lado y a otro un extremo del muelle, con una frecuencia <i>Ω</i>, y un electroimán frena la rueda. Al principio el movimiento es irregular, pero al cabo de un rato la rueda oscila con la misma frecuencia que el motor y con una amplitud constante, <i>A</i>. Esa amplitud es máxima cuando <i>Ω</i> es casi igual a la frecuencia natural de la rueda, <i>ω</i><sub>0</sub>, porque entonces el motor empuja siempre a favor del movimiento. Es la resonancia.'],
  ['A copper wheel can turn about its axle and is joined to a spiral spring. When the wheel is moved away from its equilibrium position, the spring pulls it back towards equilibrium with a torque proportional to the angle turned. That is why the wheel oscillates when it is released.',
  'In this part, a motor moves one end of the spring to and fro, with a frequency <i>Ω</i>, and an electromagnet brakes the wheel. At first the motion is irregular, but after a while the wheel oscillates with the same frequency as the motor and with a constant amplitude, <i>A</i>. That amplitude is greatest when <i>Ω</i> is almost equal to the natural frequency of the wheel, <i>ω</i><sub>0</sub>, because then the motor always pushes in the direction of the motion. This is resonance.'])]
