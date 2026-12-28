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
EXP=[('','',[
 'La luz de una lámpara pasa por un filtro, que deja un solo color, y entra en una célula fotoeléctrica. Allí arranca electrones de una placa de metal, el cátodo; los que llegan a la otra, el ánodo, forman una corriente.',
 'Entre las dos placas se pone una tensión que frena a los electrones. Al subirla llegan cada vez menos, hasta que no llega ninguno. Cuanto mayor es la frecuencia de la luz, con más energía salen y más tensión hace falta para pararlos: de esa relación sale la constante de Planck.'],[
 'The light of a lamp goes through a filter, which lets a single colour pass, and enters a photocell. There it knocks electrons out of a metal plate, the cathode; those that reach the other plate, the anode, form a current.',
 'Between the two plates there is a voltage that slows the electrons down. As it is raised, fewer and fewer arrive, until none does. The higher the frequency of the light, the more energy they come out with and the more voltage is needed to stop them: Planck’s constant comes from that relation.'])]
