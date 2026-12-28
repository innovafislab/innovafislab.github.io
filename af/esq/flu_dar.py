# Ecuación de Darcy-Weisbach: el agua recorre una tubería horizontal y las columnas, cada vez más bajas, enseñan lo que pierde
from esq import *
CAR='dar'
def d(en):
    t=lambda a,b:b if en else a;o='';y0,y1=134,146;xs=[88+38*i for i in range(6)];h=lambda x:60+(x-88)*50/190
    # depósito y tubería, con el agua
    o+=B(15,40,38,106,AZ,1,.28)+B(53,y0,263,y1-y0,AZ,1,.28)+L(15,40,53,40,AZ,1.6)
    for x in xs:o+=B(x-4,h(x),8,y0-h(x),AZ,1,.28)+L(x-4,h(x),x+4,h(x),AZ,1.6)
    p=[(53,y0)]
    for x in xs:p+=[(x-4,y0),(x-4,22),None,(x+4,22),(x+4,y0)]
    p.append((316,y0));q=[]
    for v in p:
        if v is None:o+=P(q,None,1.5);q=[]
        else:q.append(v)
    o+=P(q,None,1.5)+P([(53,y0),(53,24)],None,1.7)+P([(14,24),(14,y1),(316,y1)],None,1.7)
    # la altura que se pierde
    o+=L(xs[0]+4,h(xs[0]),322,h(xs[0]),NA,1,'4 3')+L(xs[-1]+4,h(xs[-1]),322,h(xs[-1]),NA,1,'4 3')+K(318,h(xs[0]),318,h(xs[-1]),'_h_~{f}',NA,13,5)
    o+=F(150,140,182,140,AZ,2,8)+T(192,144,'_u_',AZ,13,'start')
    o+=K(xs[0],160,xs[-1],160,'_L_',NA,0,17)+L(xs[0],149,xs[0],165,NA,1,'3 3')+L(xs[-1],149,xs[-1],165,NA,1,'3 3')
    return svg(344,182,o,t('El agua de un depósito recorre una tubería horizontal con seis tubos verticales. El nivel es más bajo en cada tubo; entre el primero y el último, a una distancia L, se pierde una altura hf.','The water of a tank flows along a horizontal pipe with six vertical tubes. The level is lower in each tube; between the first and the last, a distance L apart, a height hf is lost.'))
DIB={'':d}
EXP=[('','',['El agua de un depósito recorre una tubería horizontal y roza con ella. El rozamiento gasta parte de su energía, y la presión disminuye a lo largo del tubo, como muestran las columnas de agua, cada vez más bajas.',
 'Lo que se pierde depende del factor de fricción, <i>f</i>, y este, de cómo avanza el agua, en capas que no se mezclan si va despacio (régimen laminar) o con remolinos si va deprisa (régimen turbulento). El número de Reynolds, <i>Re</i>, que compara su inercia con su viscosidad, dice en cuál está.'],
 ['The water of a tank flows along a horizontal pipe and rubs against it. The friction uses up part of its energy, and the pressure decreases along the pipe, as shown by the columns of water, lower and lower.',
 'What is lost depends on the friction factor, <i>f</i>, and this, on how the water moves, in layers that do not mix if it goes slowly (laminar flow) or with eddies if it goes fast (turbulent flow). The Reynolds number, <i>Re</i>, which compares its inertia with its viscosity, tells which one it is in.'])]
