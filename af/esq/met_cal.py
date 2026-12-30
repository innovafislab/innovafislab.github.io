# Calor latente (Meteorología y Termodinámica): mientras queda hielo, el calor lo funde y rompe los enlaces; después, calienta el agua. Lo mueve af/met-cal/dib.js
from mov import *
CAR='met-cal'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,w,h=8,44,92,90
    o+=VA(x,y,w,h,64)+GC('hi',''.join('<g><rect x="-7" y="-7" width="14" height="14" rx="2" fill="rgba(255,255,255,.8)" stroke="currentColor" stroke-width="1.4"/></g>' for i in range(4)))
    # la resistencia, con sus dos cables, y el termómetro
    o+=P([(x+10,y-14),(x+10,y+74)]+[(x+15+i*6.5,y+(68 if i%2==0 else 80)) for i in range(8)]+[(x+66,y+74),(x+66,y-14)],NJ,2.1)+T(x+38,y-20,t('resistencia, _P_','resistor, _P_'),NJ,12.5)+GC('b1',T(x+w/2,y+h+16,t('hielo y agua','ice and water'),None,12.5))+GC('b2',T(x+w/2,y+h+16,t('agua','water'),None,12.5),NV)
    e=x+w-13;o+=R(e-4,y-14,8,92,None,1.4,'none',4)+PA('te','M%s %sV%s'%(e,y+78,y+54),RO,3)+Bc(e,y+78,4.8,RO)
    # las moléculas, de cerca
    X,Y,r=158,86,42;o+='<defs><clipPath id="cal"><circle cx="%s" cy="%s" r="%s"/></clipPath></defs>'%(X,Y,r-1)+C(X,Y,r,GR,1.5,'rgba(85,131,196,.10)')+'<g clip-path="url(#cal)">'+PA('en','',None,1.5,None,'opacity=".7"')+GC('mo',''.join(Bc(0,0,4.6,AZ) for i in range(16)))+'</g>'+T(X,Y+r+17,t('moléculas','molecules'),None,12.5)+GC('ro',T(X,Y-r-9,t('enlaces rotos','broken bonds'),None,12.5))
    # la temperatura frente al tiempo
    x,y=234,108;o+=F(x,y+14,x+104,y+14,None,1.5,7)+F(x,y+14,x,34,None,1.5,7)+T(x+104,y+31,t('tiempo, _t_','time, _t_'),None,12.5,'end')+T(x-4,26,t('temperatura, _T_','temperature, _T_'),RO,12.5,'start')+T(x-6,y+4,'0 °C',RO,12,'end')+PA('cu','M%s %sH%sL%s 50'%(x,y,x+52,x+96),RO,2.4)+'<circle class="pu" r="0" fill="%s"/>'%RO+GC('t1',T(x+30,y-10,t('se funde','melts'),None,12))+GC('t2',T(x+66,58,t('se calienta','warms up'),None,12,'end'))
    s=svg(344,160,o,t('Una resistencia calienta un vaso con hielo y agua. Mientras queda hielo, el termómetro marca 0 grados, y el calor rompe los enlaces entre las moléculas. Cuando todo el hielo se ha fundido, la temperatura del agua sube.','A resistor heats a beaker with ice and water. While there is ice left, the thermometer shows 0 degrees, and the heat breaks the bonds between the molecules. When all the ice has melted, the temperature of the water rises.'))
    return FIG(s,'cal',[t('La resistencia da calor al hielo. Mientras queda hielo, la temperatura, %s, sigue en 0&nbsp;°C.','The resistor gives heat to the ice. While there is ice left, the temperature, %s, stays at 0&nbsp;°C.')%it('T'),
      t('Ese calor se gasta en romper los enlaces que unen las moléculas del hielo. Es el calor latente, %s.','That heat is spent on breaking the bonds that join the molecules of the ice. It is the latent heat, %s.')%it('L','f'),
      t('Cuando todo el hielo se ha fundido, el calor agita más las moléculas del agua, y %s sube.','When all the ice has melted, the heat makes the water molecules move more, and %s rises.')%it('T')],2)
DIB={'':d}
EXP=[('','',['Una resistencia eléctrica, de potencia constante <i>P</i>, calienta un recipiente con hielo a 0&nbsp;°C. El calor necesario para fundir la unidad de masa es el calor latente de fusión, <i>L</i><sub>f</sub>.',
  'Cuando todo el hielo se ha fundido, la temperatura del agua, <i>T</i>, empieza a subir. El calor necesario para calentar un grado la unidad de masa es el calor específico del agua, <i>c</i>. El calor que da la resistencia se obtiene de su potencia y del tiempo que dura cada proceso.'],
  ['An electric resistor, of constant power <i>P</i>, heats a container with ice at 0&nbsp;°C. The heat needed to melt the unit of mass is the latent heat of fusion, <i>L</i><sub>f</sub>.',
  'When all the ice has melted, the temperature of the water, <i>T</i>, starts to rise. The heat needed to warm the unit of mass by one degree is the specific heat of water, <i>c</i>. The heat given by the resistor is obtained from its power and from the time each process lasts.'])]
