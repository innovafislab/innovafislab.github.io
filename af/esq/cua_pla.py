# Constante de Planck: la luz arranca electrones y una tensión los frena
from esq import *
CAR='cua-pla'
def d(en):
    # El profesor, 28 dic 2026, 16:26 y 16:27: «la gran mayoría de gente no sabe cuál es el cátodo y cuál es el ánodo»; «los electrones, ¿cómo van? ¿Por el aire o cómo? ¿O por un cable?»; «si los frena no llegan al ánodo. ¿Dónde los frena?». Por eso la célula lleva escrito que está al vacío, el ánodo es negativo, un electrón rápido llega y otro lento se vuelve, y en el cable se ve por dónde regresan
    t=lambda a,b:b if en else a;o='';az='#3f6fd0';A,K_=170,304;y0=154
    # lámpara y filtro
    o+=Bc(24,46,11,AM)+''.join(L(24+16*math.cos(a),46+16*math.sin(a),24+21*math.cos(a),46+21*math.sin(a),AM,1.8) for a in [k*math.pi/4 for k in range(1,8)])
    o+=T(26,88,t('lámpara','lamp'))+B(80,20,8,52,az,2,.85)+T(86,88,t('filtro','filter'))+F(48,46,78,46,AM,2.2,7)
    # la célula: la luz pasa por encima del ánodo y da en el cátodo, y los electrones salen de la misma cara
    o+=R(136,10,196,116,GR,1.6,'none',26)+F(90,46,K_-5,46,az,2.4,8)+T(113,39,t('luz','light'),az)+T(236,30,t('vacío','vacuum'),GR)
    o+=L(K_,34,K_,106,None,4.5)+L(A,64,A,106,None,3.5)+T(A+7,120,t('ánodo','anode'),None,13,'start')+T(K_-7,120,t('cátodo','cathode'),None,13,'end')
    o+=T(A-13,90,'−',AZ,18,'middle',True)+T(K_+14,90,'+',AZ,17,'middle',True)
    # un electrón rápido, que llega, y otro lento, que se vuelve
    o+=Bc(K_-9,71,3.6,NA)+F(K_-15,71,A+5,71,NA,1.8,7)+T(228,64,t('rápido','fast'),NA,12.5)
    o+=Bc(K_-9,88,3.6,NA)+D('M%s 88H238a6.500 6.500 0 0 0 0 13H%s'%(f(K_-15),f(K_-16)),NA,1.8)+V(K_-9,101,0,NA,7)+T(226,99,t('lento','slow'),NA,12.5,'end')
    # el circuito: por el cable vuelven los electrones; la tensión que los frena y el medidor de corriente
    o+=P([(K_,106),(K_,y0),(275,y0)])+C(262,y0,13)+T(262,y0+5,'_I_',None,13)+P([(249,y0),(222,y0)])+P([(210,y0),(A,y0),(A,106)])
    o+=L(222,y0-11,222,y0+11,None,1.8)+L(210,y0-6,210,y0+6,None,4)+T(216,y0+27,'_U_',AZ,14)
    o+=V(A,142,math.pi/2,NA,8)+V(K_,132,-math.pi/2,NA,8)+T(A-9,146,t('electrones','electrons'),NA,12.5,'end')
    return svg(344,186,o,t('La luz de una lámpara pasa por un filtro de color y llega al cátodo de una célula al vacío, del que arranca electrones. Los rápidos llegan al ánodo, que una tensión U hace negativo, y vuelven al cátodo por el cable, donde un medidor da la corriente I. Los lentos se vuelven antes de llegar.','The light of a lamp goes through a colour filter and reaches the cathode of an evacuated cell, from which it pulls out electrons. The fast ones reach the anode, which a voltage U makes negative, and return to the cathode along the wire, where a meter gives the current I. The slow ones turn back before arriving.'))
DIB={'':d}
EXP=[('','',['El experimento consiste en arrancar electrones de un metal con luz, el efecto fotoeléctrico. Un filtro deja pasar una sola frecuencia, <i>f</i>, de la luz de una lámpara, que ilumina el cátodo de una célula al vacío. Cada fotón cede su energía, <i>hf</i>, a un electrón, que gasta una parte en salir del metal, como mínimo la función de trabajo. El resto es su energía cinética.',
  'Los electrones salen del cátodo con distintas velocidades, y una tensión, <i>U</i>, hace negativo el ánodo, que los repele. Los electrones rápidos llegan al ánodo, vuelven al cátodo por el cable y forman la corriente que se mide, <i>I</i>. Los lentos se frenan antes de llegar y regresan al cátodo. Al aumentar <i>U</i> llegan menos electrones, hasta que con la tensión de frenado, <i>U</i><sub>0</sub>, no llega ninguno y la corriente se anula. Esa tensión mide la energía cinética de los más rápidos, que aumenta con la frecuencia de la luz.'],
  ['The experiment consists in pulling electrons out of a metal with light, the photoelectric effect. A filter lets through a single frequency, <i>f</i>, of the light of a lamp, which lights the cathode of an evacuated cell. Each photon gives its energy, <i>hf</i>, to an electron, which spends a part on getting out of the metal, at least the work function. The rest is its kinetic energy.',
  'The electrons leave the cathode with different speeds, and a voltage, <i>U</i>, makes the anode negative, so it repels them. The fast electrons reach the anode, return to the cathode along the wire and form the current that is measured, <i>I</i>. The slow ones are stopped before they arrive and go back to the cathode. As <i>U</i> increases, fewer electrons arrive, until at the stopping voltage, <i>U</i><sub>0</sub>, none arrive and the current drops to zero. That voltage measures the kinetic energy of the fastest ones, which increases with the frequency of the light.'])]
