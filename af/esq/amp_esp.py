# Carga específica del electrón: el haz da una vuelta dentro de la ampolla. Lo mueve af/amp-esp/dib.js
from mov import *
CAR='amp-esp'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,RA=150,84,76;HZ='#7a5cff'
    # campo hacia dentro del papel: con él, los electrones, de carga negativa, giran en ese sentido
    o+=GC('ca',''.join(C(x,y,4,AZ,1.1)+L(x-2.4,y-2.4,x+2.4,y+2.4,AZ,1.1)+L(x-2.4,y+2.4,x+2.4,y-2.4,AZ,1.1) for x,y in ((X-90+30*i,Y-60+30*j) for i in range(6) for j in range(5))),'opacity=".55"')
    o+=C(X,Y,RA,GR,1.8,'none')+PA('ha','',HZ,3)+GC('el',''.join(Bc(0,0,3,HZ) for i in range(9)))
    o+=B(X-2,142,26,13,'currentColor',2)+FL('ra',X,Y,X,Y-40,NA,1.6,7)+GC('tr',T(0,0,'_R_',NA,14))
    o+=FL('ve',0,0,20,0,VE,2.5,8)+FL('fu',0,0,20,0,RO,2.5,8)+GC('tv',T(0,0,t('velocidad','velocity'),VE,12.5))+GC('tf',T(0,0,t('fuerza','force'),RO,12.5))
    # lo que cambia: el campo y la tensión del cañón
    for i,(k,n,c) in enumerate((('bb',t('campo, _B_','field, _B_'),AZ),('bv',t('tensión, _V_','voltage, _V_'),HZ))):
        x=268+46*i;o+=B(x-9,30,18,96,GR,3,.18)+'<rect class="%s" x="%s" y="78" width="18" height="48" rx="3" fill="%s"/>'%(k,x-9,c)
    o+=T(262,146,t('campo','field'),AZ,12.5)+T(262,162,'_B_',AZ,13.5)+T(318,146,t('tensión','voltage'),HZ,12.5)+T(318,162,'_V_',HZ,13.5)+T(38,160,t('ampolla','bulb'),GR,12.5)+T(X+12,172,t('cañón de electrones','electron gun'),None,12.5)
    s=svg(344,178,o,t('Dentro de una ampolla de vidrio, un cañón lanza electrones, y un campo magnético los hace girar en una circunferencia de radio R. Con más campo, el radio es menor; con más tensión, mayor.','Inside a glass bulb, a gun fires electrons, and a magnetic field makes them go round a circle of radius R. With more field, the radius is smaller; with more voltage, larger.'))
    return FIG(s,'esp',[t('El campo empuja cada electrón hacia un lado, siempre en perpendicular a su velocidad.','The field pushes each electron sideways, always perpendicular to its velocity.'),
      t('Esa fuerza no cambia su rapidez, solo lo desvía, y el haz se cierra en una circunferencia.','That force does not change its speed, it only deflects it, and the beam closes into a circle.'),
      t('Con más campo, la fuerza es mayor, y la circunferencia, más pequeña.','With more field, the force is greater, and the circle, smaller.'),
      t('Con más tensión, los electrones van más deprisa, y la circunferencia es más grande.','With more voltage, the electrons go faster, and the circle is larger.')],1)
DIB={'':d}
EXP=[('','',['Dentro de una ampolla con gas a baja presión, un cañón lanza un haz de electrones, acelerados por una tensión, <i>V</i>. Los electrones excitan a su paso los átomos del gas, que emiten luz, y así se ve el haz.',
  'Dos bobinas de Helmholtz crean un campo magnético uniforme y perpendicular al haz, que ejerce sobre los electrones la fuerza de Lorentz y los hace girar. El radio de la circunferencia, <i>R</i>, depende del campo, de la tensión y de la carga específica del electrón, <i>q/m</i>, que es lo que se quiere medir.'],
  ['Inside a bulb with gas at low pressure, a gun fires a beam of electrons, accelerated by a voltage, <i>V</i>. As they pass, the electrons excite the atoms of the gas, which emit light, and so the beam can be seen.',
  'Two Helmholtz coils create a uniform magnetic field perpendicular to the beam, which exerts on the electrons the Lorentz force and makes them go round. The radius of the circle, <i>R</i>, depends on the field, on the voltage and on the charge-to-mass ratio of the electron, <i>q/m</i>, which is what is to be measured.'])]
