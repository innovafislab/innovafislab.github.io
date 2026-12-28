# Resistencia interna de una pila: el circuito de la ficha
from esq import *
CAR='amp-res'
def d(en):
    t=lambda a,b:b if en else a;o=R(6,14,112,150,GR,1.3,'none',6)
    o+=P([(46,84),(46,34),(60,34)])+RE(79,34,'')+P([(98,34),(196,34)])+PI(46,89)+P([(46,97),(46,146),(326,146),(326,103)])+T(79,56,'_R_~{i}',NA,14)+T(66,95,'_ε_',NA,15)+T(62,158 if 0 else 180,t('pila','battery'),None,13)
    # los dos reóstatos
    for x,k in ((214,'100 Ω'),(278,'10 Ω')):o+=RE(x,34,'')+F(x-14,52,x+15,17,None,1.4,7)+T(x,70,k,None,13)
    o+=P([(232,34),(260,34)])+P([(296,34),(326,34),(326,77)])+ME_(326,90,'A',NA)
    o+=ND(134,34)+ND(134,146)+T(134,24,'+',None,15)+T(134,163,'−',None,15)+ND(172,34)+ND(172,146)+P([(172,34),(172,77)])+ME_(172,90,'V',NA)+P([(172,103),(172,146)])+F(148,34,160,34,AZ,2,8)+T(156,26,'_I_',AZ,13)
    return svg(344,186,o,t('Una pila, con su fuerza electromotriz y su resistencia interna, conectada a dos reóstatos, uno de 100 y otro de 10 ohmios. Un voltímetro mide la tensión entre sus bornes y un amperímetro, la corriente que da.','A battery, with its electromotive force and its internal resistance, connected to two rheostats, one of 100 and another of 10 ohms. A voltmeter measures the voltage between its terminals and an ammeter the current it gives.'))
DIB={'':d}
EXP=[('','',['Las reacciones químicas de una pila mantienen una tensión entre sus bornes. Cuando no da corriente es su fuerza electromotriz, <i>ε</i>. Cuando la da, la tensión es menor, porque el electrolito y los electrodos también oponen resistencia y en ellos cae una parte. Es la resistencia interna, <i>R</i><sub>i</sub>.',
 'La intensidad se cambia con dos reóstatos, que son resistencias variables.'],
 ['The chemical reactions of a battery keep a voltage between its terminals. When it gives no current it is its electromotive force, <i>ε</i>. When it does, the voltage is lower, because the electrolyte and the electrodes also offer resistance and part of it drops in them. This is the internal resistance, <i>R</i><sub>i</sub>.',
 'The current is changed with two rheostats, which are variable resistances.'])]
