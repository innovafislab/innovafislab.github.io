# Ecuación de Darcy-Weisbach: la tubería con sus columnas y, de cerca, cómo avanza el agua por dentro, despacio y deprisa. Lo mueve af/dar/dib.js
from mov import *
CAR='dar'
def d(en):
    t=lambda a,b:b if en else a;o='';ya,yb=92,104;xs=[80+38*i for i in range(6)]
    # depósito y tubería, con el agua, y las seis columnas
    o+=B(15,20,34,84,AZ,1,.28)+B(49,ya,269,yb-ya,AZ,1,.28)+L(15,20,49,20,AZ,1.6)
    for i,x in enumerate(xs):y=36+42*i/5;o+='<rect class="co" x="%s" y="%s" width="8" height="%s" fill="%s" opacity=".28"/>'%(x-4,f(y),f(ya-y),AZ)+PA('ni','M%s %sH%s'%(x-4,f(y),x+4),AZ,1.6)
    q=[(49,ya)]
    for x in xs:q.append((x-4,ya));o+=P(q+[(x-4,12)],None,1.5);q=[(x+4,12),(x+4,ya)]
    o+=P(q+[(318,ya)],None,1.5)+P([(49,ya),(49,8)],None,1.7)+P([(14,8),(14,yb),(318,yb)],None,1.7)+GC('fu',''.join(Bc(0,0,2.4,AZ) for i in range(9)))
    # la altura que se pierde y la distancia
    o+=PA('l1','M%s 36H316'%(xs[0]+5),GR,1.1,'4 3')+PA('l2','M%s 78H316'%(xs[-1]+5),GR,1.1,'4 3')+CO('hf',312,36,312,78,'currentColor')+GC('th',T(0,5,'_h_~{f}',None,14,'start'),TR(320,57))
    o+=K(xs[0],113,xs[-1],113,'',None)+T(xs[-1]+9,118,'_L_',None,14,'start')+T(xs[0],3,t('primer tubo','first tube'),None,12)+T(xs[-1],3,t('último tubo','last tube'),None,12)+T(32,119,t('depósito','tank'),None,12)
    # la tubería por dentro
    X,W,Y,A=56,238,130,42;o+='<defs><clipPath id="dar"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath></defs>'%(X,Y,W,A)+B(X,Y,W,A,AZ,0,.2)+'<g clip-path="url(#dar)">'+''.join(PA('ca',CV(lambda x:Y+A*(i+.5)/5,X-20,X+W+20,2),AZ,1.2,None,'opacity=".6"') for i in range(5))+GC('re',''.join(PA('rm','',AZ,1.5) for i in range(7)),'opacity=".75"')+GC('pa',''.join(Bc(0,0,2.6,AZ) for i in range(25)))+'</g>'+L(X,Y,X+W,Y,None,2.4)+L(X,Y+A,X+W,Y+A,None,2.4)
    o+=T(X+W/2,Y+A+17,t('la tubería, por dentro','inside the pipe'),None,12.5)
    s=svg(344,206,G(o,0,10),t('El agua de un depósito recorre una tubería horizontal con seis tubos verticales. El nivel es más bajo en cada tubo; entre el primero y el último, a una distancia L, se pierde una altura hf. Debajo, la tubería por dentro: despacio, el agua avanza en capas; deprisa, en remolinos.','The water of a tank flows along a horizontal pipe with six vertical tubes. The level is lower in each tube; between the first and the last, a distance L apart, a height hf is lost. Below, the inside of the pipe: slowly, the water moves in layers; fast, in eddies.'))
    h=it('h','f')
    return FIG(s,'dar',[t('El agua roza con la tubería y pierde energía. Del primer tubo al último, su nivel baja una altura %s.','The water rubs against the pipe and loses energy. From the first tube to the last, its level drops by a height %s.')%h,
      t('Si el agua va despacio, avanza en capas que no se mezclan. Es el régimen laminar, y %s es pequeña.','If the water goes slowly, it moves in layers that do not mix. This is laminar flow, and %s is small.')%h,
      t('Si va deprisa, las capas se mezclan en remolinos. Es el régimen turbulento, y %s crece mucho.','If it goes fast, the layers mix in eddies. This is turbulent flow, and %s grows a lot.')%h],2)
DIB={'':d}
EXP=[('','',['El agua de un depósito recorre una tubería horizontal y roza con sus paredes. El rozamiento gasta parte de su energía, y la presión disminuye a lo largo de la tubería.',
  'La altura que se pierde, <i>h</i><sub>f</sub>, depende del factor de fricción, <i>f</i>, y el factor de fricción, de cómo avanza el agua, en régimen laminar o en régimen turbulento. El número de Reynolds, <i>Re</i>, que compara la inercia del agua con su viscosidad, dice cuál de los dos regímenes hay.'],
  ['The water of a tank flows along a horizontal pipe and rubs against its walls. The friction uses up part of its energy, and the pressure decreases along the pipe.',
  'The height lost, <i>h</i><sub>f</sub>, depends on the friction factor, <i>f</i>, and the friction factor, on how the water moves, in laminar flow or in turbulent flow. The Reynolds number, <i>Re</i>, which compares the inertia of the water with its viscosity, tells which of the two flows there is.'])]
