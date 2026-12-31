# Carga específica del electrón: el haz da una vuelta dentro de la ampolla. Lo mueve af/amp-esp/dib.js
# El profesor, 29 dic 2026: «más que rapidez hablamos de velocidad, y más que de tensión, realmente la ley de Lorentz se escribe en términos de campo y velocidad». La tensión del cañón solo da la velocidad
from mov import *
CAR='amp-esp'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,RA=150,84,76;HZ,HE='#ecbc2e','#c48f08' # el haz, amarillo como en la práctica (el profesor, 29 dic 2026)
    # campo hacia dentro del papel: con él, los electrones, de carga negativa, giran en ese sentido
    o+=GC('ca',''.join(C(x,y,4,AZ,1.1)+L(x-2.4,y-2.4,x+2.4,y+2.4,AZ,1.1)+L(x-2.4,y+2.4,x+2.4,y-2.4,AZ,1.1) for x,y in ((X-90+30*i,Y-60+30*j) for i in range(6) for j in range(5) if (i,j)!=(1,1))),'opacity=".55"')
    o+=C(X,Y,RA,GR,1.8,'none')+PA('ha','',HZ,3.6)+GC('el',''.join(Bc(0,0,2.8,HE) for i in range(9)))
    o+=B(X-2,142,26,13,'currentColor',2)+FL('ra',X,Y,X,Y-40,None,1.6,7)+GC('tr',TH(0,0,'_R_',None,14))+GC('th',B(-13,-11,26,14,'var(--bg,#fff)',2)+T(0,0,t('haz','beam'),'#a87a00',12.5))
    o+=FL('ve',0,0,20,0,VE,2.5,8)+FL('fu',0,0,20,0,RO,2.5,8)+GC('tv',TH(0,0,'_v_',VE,15))+GC('tf',TH(0,0,'_F_',RO,15))
    # de lo que depende la fuerza: el campo y la velocidad
    for i,(k,c) in enumerate((('bb',AZ),('bv',VE))):
        x=258+54*i;o+=B(x-9,24,18,96,GR,3,.18)+'<rect class="%s" x="%s" y="72" width="18" height="48" rx="3" fill="%s"/>'%(k,x-9,c)
    o+=T(258,139,t('campo','field'),AZ,12.5)+T(258,155,'_B_',AZ,14)+T(312,139,t('velocidad','velocity'),VE,12.5)+T(312,155,'_v_',VE,14)+T(38,160,t('ampolla','bulb'),GR,12.5)+T(X+12,172,t('cañón de electrones','electron gun'),None,12.5)
    s=svg(344,178,o,t('Dentro de una ampolla de vidrio, un cañón lanza electrones. Un campo magnético, B, ejerce sobre cada uno una fuerza, F, perpendicular a su velocidad, v, y los hace girar en una circunferencia de radio R. Con más campo, el radio es menor; con más velocidad, mayor.','Inside a glass bulb, a gun fires electrons. A magnetic field, B, exerts on each one a force, F, perpendicular to its velocity, v, and makes them go round a circle of radius R. With more field, the radius is smaller; with more velocity, larger.'))
    b,v,r=it('B'),it('v'),it('R')
    return FIG(s,'esp',[t('El campo magnético, %s, ejerce sobre cada electrón una fuerza, %s, perpendicular a su velocidad, %s.','The magnetic field, %s, exerts on each electron a force, %s, perpendicular to its velocity, %s.')%(b,it('F'),v),
      t('La fuerza cambia la dirección de la velocidad, pero no su módulo. El haz describe una circunferencia.','The force changes the direction of the velocity, but not its magnitude. The beam follows a circle.'),
      t('Con más campo, la fuerza es mayor, y el radio, %s, más pequeño.','With more field, the force is greater, and the radius, %s, smaller.')%r,
      t('Con más velocidad, el radio es mayor. La velocidad depende de la tensión que acelera los electrones, %s.','With more velocity, the radius is larger. The velocity depends on the voltage that accelerates the electrons, %s.')%it('V')],1)
DIB={'':d}
EXP=[('','',['Dentro de una ampolla con gas a baja presión, un cañón lanza un haz de electrones. La tensión que los acelera, <i>V</i>, fija su velocidad, <i>v</i>. Los electrones excitan a su paso los átomos del gas, que emiten luz, y así se ve el haz.',
  'Dos bobinas de Helmholtz crean un campo magnético uniforme, <i>B</i>, perpendicular al haz. El campo ejerce sobre cada electrón, de carga <i>q</i>, la fuerza de Lorentz, que es perpendicular a la velocidad y vale <i>qvB</i>, y lo hace girar. El radio de la circunferencia, <i>R</i>, depende de la velocidad, del campo y de la carga específica del electrón, <i>q/m</i>, que es lo que se quiere medir.'],
  ['Inside a bulb with gas at low pressure, a gun fires a beam of electrons. The voltage that accelerates them, <i>V</i>, sets their velocity, <i>v</i>. As they pass, the electrons excite the atoms of the gas, which emit light, and so the beam can be seen.',
  'Two Helmholtz coils create a uniform magnetic field, <i>B</i>, perpendicular to the beam. The field exerts on each electron, of charge <i>q</i>, the Lorentz force, which is perpendicular to the velocity and equal to <i>qvB</i>, and makes it go round. The radius of the circle, <i>R</i>, depends on the velocity, on the field and on the charge-to-mass ratio of the electron, <i>q/m</i>, which is what is to be measured.'])]
