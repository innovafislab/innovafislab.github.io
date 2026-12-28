# Calor latente (Meteorología y Termodinámica): el hielo que se funde y la temperatura, quieta mientras queda hielo
from esq import *
CAR='met-cal'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,w,h=70,34,76,92
    o+=VA(x,y,w,h,60)
    for a,b,g in ((x+14,y+38,12),(x+38,y+34,-16),(x+54,y+46,20),(x+24,y+56,-10)):o+='<g transform="rotate(%d %d %d)">%s</g>'%(g,a,b,R(a-7,b-7,14,14,None,1.4,'rgba(255,255,255,.75)',2))
    # resistencia, con su tensión y su corriente
    o+=P([(x+14,y-8),(x+14,y+74),(x+20,y+68),(x+27,y+80),(x+34,y+68),(x+41,y+80),(x+48,y+68),(x+55,y+80),(x+61,y+74),(x+61,y-8)],RO,2.2)
    o+=AP(8,14,44,28,'_P_ = _VI_',RO,'none',11.5)+P([(52,22),(x+14,22),(x+14,y-8)],RO,1.5)+P([(52,34),(58,34),(58,14),(x+61,14),(x+61,y-8)],RO,1.5)
    o+=T(x+w/2,y+h+18,t('hielo y agua','ice and water'),None,13)+T(33,57,t('resistencia','resistor'),RO,12)
    # la temperatura
    X,Y=214,112;W=112;o+=F(X,Y+14,X,18,None,1.6,7)+F(X,Y,X+W+10,Y,None,1.6,7)+T(X-6,28,'_T_',None,14,'end')+T(X+W+6,Y+17,'_t_',None,14)+T(X-6,Y+5,'0 °C',None,13,'end')
    c=62;o+=L(X,Y,X+c,Y,AZ,3.4)+L(X+c,Y,X+W-6,Y-72,NA,2.6)+K(X,Y+22,X+c,Y+22,'Δ_t_~{fus}',AZ,0,18)+T(X+c/2,Y-9,t('fusión','melting'),AZ,13)+T(X+7,Y-68,t('calentamiento','heating'),NA,13,'start')
    return svg(344,161,o,t('Una resistencia calienta hielo dentro de un recipiente. A la derecha, la temperatura en función del tiempo: se queda en 0 grados mientras el hielo se funde y después sube en línea recta.','A resistor heats ice inside a container. On the right, the temperature against time: it stays at 0 degrees while the ice melts and then rises in a straight line.'))
DIB={'':d}
EXP=[('','',['Una resistencia eléctrica, de potencia constante <i>P</i>, calienta un recipiente con hielo a 0&nbsp;°C. Mientras queda hielo, el calor rompe los enlaces que mantienen unidas las moléculas en el sólido, y la temperatura no cambia. El calor necesario para fundir la unidad de masa es el calor latente de fusión, <i>L</i><sub>f</sub>.',
  'Cuando todo el hielo se ha fundido, el calor aumenta la agitación de las moléculas del agua, y la temperatura, <i>T</i>, sube. El calor necesario para calentar un grado la unidad de masa es el calor específico del agua, <i>c</i>. El calor que da la resistencia se obtiene de su potencia y del tiempo que dura cada proceso.'],
  ['An electric resistor, of constant power <i>P</i>, heats a container with ice at 0&nbsp;°C. While there is ice left, the heat breaks the bonds that hold the molecules together in the solid, and the temperature does not change. The heat needed to melt the unit of mass is the latent heat of fusion, <i>L</i><sub>f</sub>.',
  'When all the ice has melted, the heat increases the agitation of the molecules of the water, and the temperature, <i>T</i>, rises. The heat needed to warm the unit of mass by one degree is the specific heat of water, <i>c</i>. The heat given by the resistor is obtained from its power and from the time each process lasts.'])]
