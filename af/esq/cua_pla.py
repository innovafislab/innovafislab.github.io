# Constante de Planck: la luz arranca electrones y una tensión los frena
from esq import *
CAR='cua-pla'
def d(en):
    t=lambda a,b:b if en else a;o='';az='#3f6fd0'
    # lámpara y filtro
    o+=Bc(26,60,11,AM)+''.join(L(26+16*math.cos(a),60+16*math.sin(a),26+21*math.cos(a),60+21*math.sin(a),AM,1.8) for a in [k*math.pi/4 for k in range(1,8)])
    o+=T(26,102,t('lámpara','lamp'))+B(84,34,8,52,az,2,.85)+T(88,102,t('filtro','filter'))+F(50,60,82,60,AM,2.2,7)
    # la célula: la luz pasa por encima del ánodo y da en el cátodo, y los electrones salen de la misma cara
    o+=R(146,22,166,104,GR,1.6,'none',26)+F(94,60,288,60,az,2.4,8)+L(292,42,292,110,None,4.5)+L(172,74,172,110,None,3)
    for y,x in ((86,184),(100,236)):o+=Bc(280,y,3.6,NA)+F(274,y,x,y,NA,1.8,6.5)
    o+=T(230,78,t('electrones','electrons'),NA)+T(186,50,t('luz','light'),az)
    # el circuito: la tensión que frena y el medidor de corriente
    o+=P([(292,110),(292,152),(269,152)])+C(256,152,13)+T(256,157,'_I_',None,13)+P([(243,152),(222,152)])+P([(210,152),(172,152),(172,110)])
    o+=L(222,141,222,163,None,1.8)+L(210,146,210,158,None,4)
    o+=T(216,180,'_U_',AZ,14)+T(100,148,t('la tensión _U_','the voltage _U_'),AZ)+T(100,165,t('los frena','slows them'),AZ)
    return svg(344,186,o,t('La luz de una lámpara pasa por un filtro de color y llega a una célula: arranca electrones de una placa, que van hacia la otra. Una tensión U los frena, y un medidor da la corriente I.','The light of a lamp goes through a colour filter and reaches a photocell: it knocks electrons out of one plate, which go to the other. A voltage U slows them down, and a meter gives the current I.'))
DIB={'':d}
EXP=[('','',['Un filtro deja pasar una sola frecuencia, <i>f</i>, de la luz de una lámpara, que incide en el cátodo de una célula fotoeléctrica. Cada fotón tiene una energía <i>hf</i>, donde <i>h</i> es la constante de Planck, y la cede a un electrón del metal, que gasta una parte en salir, la función de trabajo, y conserva el resto como energía cinética. Es el efecto fotoeléctrico.',
 'Los electrones que llegan al ánodo forman una corriente. Una tensión que los frena la reduce, y la anula cuando no llegan ni los más rápidos. Esa tensión de frenado mide su energía cinética máxima.'],
 ['A filter lets through a single frequency, <i>f</i>, of the light of a lamp, which falls on the cathode of a photocell. Each photon has an energy <i>hf</i>, where <i>h</i> is Planck’s constant, and gives it to an electron of the metal, which spends part of it in getting out, the work function, and keeps the rest as kinetic energy. This is the photoelectric effect.',
 'The electrons that reach the anode form a current. A voltage that slows them down reduces it, and cancels it when not even the fastest ones arrive. That stopping voltage measures their maximum kinetic energy.'])]
