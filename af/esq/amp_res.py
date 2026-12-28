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
EXP=[('','',['Una pila sin nada conectado da toda su tensión, la fuerza electromotriz, <i>ε</i>. Pero cuando da corriente, la tensión entre sus bornes baja, porque la propia pila se opone a que la corriente la atraviese. Es como si llevara dentro una pequeña resistencia: la resistencia interna, <i>R</i><sub>i</sub>.','Para medirla se conecta a dos reóstatos, resistencias que se pueden variar, y se ve cuánto baja la tensión al crecer la corriente.'],
 ['A battery with nothing connected gives its full voltage, the electromotive force, <i>ε</i>. But when it gives current, the voltage between its terminals drops, because the battery itself opposes the current going through it. It is as if it had a small resistance inside: the internal resistance, <i>R</i><sub>i</sub>.','To measure it, it is connected to two rheostats, resistances that can be varied, to see how much the voltage drops as the current grows.'])]
