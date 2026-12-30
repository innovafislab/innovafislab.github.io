# Constante de Planck: la luz arranca electrones y una tensión los frena
# El profesor, 28 dic 2026, 16:26 y 16:27: «la gran mayoría de gente no sabe cuál es el cátodo y cuál es el ánodo»; «los electrones, ¿cómo van? ¿Por el aire o cómo? ¿O por un cable?»; «si los frena no llegan al ánodo. ¿Dónde los frena?». Por eso la célula lleva escrito que está al vacío, el ánodo es negativo y los electrones regresan por el cable
# 17:10: «la propia imagen […] una especie de esquema móvil en el tiempo, donde se vean electrones que llegan al otro lado y otros que no son capaces de llegar. Y además que al variar los sliders también varíe esa ilustración». Lo mueve af/cua-pla/c.js (plaLee) con lo que lleva escrito cada pieza:
#   .est, lo que solo se ve con el dibujo quieto (el haz, un electrón rápido y otro lento); .fil y .luz, lo que toma el color del filtro; .tap, la tapa de la célula; .sig, los signos de la tensión, del primero al último; .mov, donde van los fotones y los electrones; .ele, el rótulo del cable, que se apaga si no pasa ninguno; .lam, la lámpara
from esq import *
CAR='cua-pla'
# cátodo, ánodo, altura del haz, extremos de las dos placas y altura del cable: los mismos números, en PLD (c.js)
XK,XA,YL,YK,YA,YB,YC=304,170,46,30,60,114,166
VDE='#23a455' # el filtro que está puesto al abrir, el verde de 546 nm
NO='#8b98a6' # los electrones que no llegan: el mismo gris que en movimiento (PLD.no, en c.js)
def d(en):
    t=lambda a,b:b if en else a;o='';g=lambda k,q:'<g class="%s">%s</g>'%(k,q)
    # lámpara y filtro
    o+=g('lam',Bc(24,YL,11,AM)+''.join(L(24+16*math.cos(a),YL+16*math.sin(a),24+21*math.cos(a),YL+21*math.sin(a),AM,1.8) for a in [k*math.pi/4 for k in range(1,8)])+F(48,YL,77,YL,AM,2.2,7))
    o+=T(26,88,t('lámpara','lamp'))+g('fil',B(80,20,8,52,VDE,2,.85))+T(86,88,t('filtro','filter'))
    # la célula: la luz pasa por encima del ánodo y da en el cátodo, y de ahí salen los electrones
    o+=R(136,10,196,128,GR,1.6,'none',26)+g('est',F(90,YL,XK-4,YL,VDE,2.4,8))+g('luz',T(113,34,t('luz','light'),VDE))+T(236,29,t('vacío','vacuum'),GR)
    # el circuito: por el cable vuelven los electrones; la tensión que los frena y el medidor de corriente
    o+=P([(XK,YB),(XK,YC),(275,YC)])+P([(249,YC),(222,YC)])+P([(210,YC),(XA,YC),(XA,YB)])
    o+=L(222,YC-11,222,YC+11,None,1.8)+L(210,YC-6,210,YC+6,None,4)+T(204,YC+27,t('tensión, _U_','voltage, _U_'),NA,12.5)+T(290,YC+27,t('corriente, _I_','current, _I_'),None,12.5)
    o+=L(XK,YK,XK,YB,None,4.5)+L(XA,YA,XA,YB,None,3.5)+T(XA+7,131,t('ánodo','anode'),None,13,'start')+T(XK-7,131,t('cátodo','cathode'),None,13,'end')
    # la tensión: cuanto mayor es, más signos
    o+=''.join('<g class="sig"%s>'%('' if k==1 else ' opacity="0"')+T(XA-13,y,'−',NA,17,'middle',True)+T(XK+14,y,'+',NA,16,'middle',True)+'</g>' for k,y in ((1,93),(2,77),(3,109),(4,125)))
    o+='<g class="tap" opacity="0">'+B(130,YL-13,5,26,'currentColor',1)+'</g>'
    # quieto: un electrón rápido, que llega, y otro lento, que se vuelve. Los dos son parábolas, porque la tensión los frena solo en horizontal
    def tray(v,a,y1,n=30):
        # v: velocidad de salida, en longitudes de la célula por unidad de tiempo; a: frenado
        te=(v-math.sqrt(v*v-2*a))/a if v*v>2*a else 2*v/a;return [(XK-5-(XK-XA-9)*(v*u-a*u*u/2),YL+6+(y1-YL-6)*u/te) for u in (te*i/n for i in range(n+1))]
    q=''
    for v,y1,k in ((1.02,106,NO),(1.6,82,AZ)):
        p=tray(v,1.0,y1);q+=P(p[:-2],k,1.8);x,y=p[-1];u,w=p[-3];q+=V(x,y,math.atan2(y-w,x-u),k,7)
    q+=Bc(XK-8,YL+7,3.6,AZ)+T(226,57,t('rápido','fast'),AZ,12.5)+T(222,99,t('lento','slow'),NO,12.5)+V(XA,150,math.pi/2,AZ,8)+V(XK,142,-math.pi/2,AZ,8)
    o+=g('est',q)+g('mov','')+g('ele',T(XA-9,158,t('electrones','electrons'),AZ,12.5,'end'))
    # el medidor, encima de los electrones que pasan por el cable
    o+=C(262,YC,13,None,1.7,'var(--bg,none)')+T(262,YC+5,'_I_',None,13)
    s=svg(344,198,o,t('La luz de una lámpara pasa por un filtro de color y llega al cátodo de una célula al vacío, del que arranca electrones. Los rápidos llegan al ánodo, que una tensión U hace negativo, y vuelven al cátodo por el cable, donde un medidor da la corriente I. Los lentos se vuelven antes de llegar.','The light of a lamp goes through a colour filter and reaches the cathode of an evacuated cell, from which it pulls out electrons. The fast ones reach the anode, which a voltage U makes negative, and return to the cathode along the wire, where a meter gives the current I. The slow ones turn back before arriving.'))
    return s.replace('<svg ','<svg class="pla" ',1).replace('</figure>','<figcaption style="'+FRN.replace('display:grid;','')+'">'+t('En azul, los electrones que llegan al ánodo, y en gris, los que no. Cambia con «Reóstato» y con el filtro.','In blue, the electrons that reach the anode, and in grey, those that do not. It changes with “Rheostat” and the filter.')+'</figcaption></figure>')
DIB={'':d}
EXP=[('','',['El experimento consiste en arrancar electrones de un metal con luz, el efecto fotoeléctrico. Un filtro deja pasar una sola frecuencia, <i>f</i>, de la luz de una lámpara, que ilumina el cátodo de una célula al vacío. Cada fotón cede su energía, <i>hf</i>, a un electrón, que gasta una parte en salir del metal, como mínimo la función de trabajo. El resto es su energía cinética.',
  'Los electrones salen del cátodo con distintas velocidades, y una tensión, <i>U</i>, hace negativo el ánodo, que los repele. Los electrones rápidos llegan al ánodo, vuelven al cátodo por el cable y forman la corriente que se mide, <i>I</i>. Los lentos se frenan antes de llegar y regresan al cátodo. Al aumentar <i>U</i> llegan menos electrones, hasta que con la tensión de frenado, <i>U</i><sub>0</sub>, no llega ninguno y la corriente se anula. Esa tensión mide la energía cinética de los más rápidos, que aumenta con la frecuencia de la luz.'],
  ['The experiment consists in pulling electrons out of a metal with light, the photoelectric effect. A filter lets through a single frequency, <i>f</i>, of the light of a lamp, which lights the cathode of an evacuated cell. Each photon gives its energy, <i>hf</i>, to an electron, which spends a part on getting out of the metal, at least the work function. The rest is its kinetic energy.',
  'The electrons leave the cathode with different speeds, and a voltage, <i>U</i>, makes the anode negative, so it repels them. The fast electrons reach the anode, return to the cathode along the wire and form the current that is measured, <i>I</i>. The slow ones are stopped before they arrive and go back to the cathode. As <i>U</i> increases, fewer electrons arrive, until at the stopping voltage, <i>U</i><sub>0</sub>, none arrive and the current drops to zero. That voltage measures the kinetic energy of the fastest ones, which increases with the frequency of the light.'])]
