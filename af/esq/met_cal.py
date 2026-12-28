# Calor latente (Meteorología y Termodinámica): mientras queda hielo, el calor lo funde; después, calienta el agua
from esq import *
CAR='met-cal'
def d(en):
    t=lambda a,b:b if en else a;o='';w,h,y=92,92,40
    for x,q in ((38,1),(214,0)):
        o+=VA(x,y,w,h,64)
        if q:
            for a,b,g in ((x+16,y+36,12),(x+42,y+33,-16),(x+61,y+42,20),(x+27,y+52,-10)):o+='<g transform="rotate(%d %d %d)">%s</g>'%(g,a,b,R(a-7,b-7,14,14,None,1.4,'rgba(255,255,255,.75)',2))
        # la resistencia, dentro del agua, con sus dos cables
        o+=P([(x+10,y-14),(x+10,y+74)]+[(x+15+i*6.5,y+(68 if i%2==0 else 80)) for i in range(8)]+[(x+66,y+74),(x+66,y-14)],RO,2.1)
        # el termómetro
        k=20 if q else 52;e=x+w-13;o+=R(e-4,y-14,8,92,None,1.4,'none',4)+L(e,y+78,e,y+74-k,RO,3)+Bc(e,y+78,4.8,RO)
        o+=T(e,19,'0 °C' if q else '_T_',RO,13 if q else 14)
    o+=F(214+w+16,y+38,214+w+16,y+8,RO,2,8)+F(156,y+46,188,y+46,None,1.8,8)
    o+=T(2,19,t('resistencia, _P_','resistor, _P_'),RO,13,'start')+T(214+38,19,'_P_',RO,14)
    o+=T(38+w/2,y+h+19,t('el hielo se funde','the ice melts'),None,13)+T(214+w/2,y+h+19,t('el agua se calienta','the water warms up'),None,13)
    return svg(344,162,o,t('Una resistencia calienta un vaso con hielo y agua. Mientras queda hielo, el termómetro marca 0 grados. Cuando todo el hielo se ha fundido, la temperatura del agua sube.','A resistor heats a beaker with ice and water. While there is ice left, the thermometer shows 0 degrees. When all the ice has melted, the temperature of the water rises.'))
DIB={'':d}
EXP=[('','',['Una resistencia eléctrica, de potencia constante <i>P</i>, calienta un recipiente con hielo a 0&nbsp;°C. Mientras queda hielo, el calor rompe los enlaces que mantienen unidas las moléculas en el sólido, y la temperatura no cambia. El calor necesario para fundir la unidad de masa es el calor latente de fusión, <i>L</i><sub>f</sub>.',
  'Cuando todo el hielo se ha fundido, el calor aumenta la agitación de las moléculas del agua, y la temperatura, <i>T</i>, sube. El calor necesario para calentar un grado la unidad de masa es el calor específico del agua, <i>c</i>. El calor que da la resistencia se obtiene de su potencia y del tiempo que dura cada proceso.'],
  ['An electric resistor, of constant power <i>P</i>, heats a container with ice at 0&nbsp;°C. While there is ice left, the heat breaks the bonds that hold the molecules together in the solid, and the temperature does not change. The heat needed to melt the unit of mass is the latent heat of fusion, <i>L</i><sub>f</sub>.',
  'When all the ice has melted, the heat increases the agitation of the molecules of the water, and the temperature, <i>T</i>, rises. The heat needed to warm the unit of mass by one degree is the specific heat of water, <i>c</i>. The heat given by the resistor is obtained from its power and from the time each process lasts.'])]
