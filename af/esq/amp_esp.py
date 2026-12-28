# Carga específica del electrón: el haz da una vuelta dentro de la ampolla
from esq import *
CAR='amp-esp'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,RA=172,86,74
    # campo hacia dentro del papel: con él, los electrones, de carga negativa, giran en ese sentido
    for i in range(7):
        for j in range(5):
            x,y=X-108+36*i,Y-64+32*j
            if (i,j)!=(3,1):o+=C(x,y,4,AZ,1.1,'none',None,.7)+L(x-2.4,y-2.4,x+2.4,y+2.4,AZ,1.1,None,.8)+L(x-2.4,y+2.4,x+2.4,y-2.4,AZ,1.1,None,.8)
    o+=C(X,Y,RA,GR,1.8,'none')
    # el haz: circunferencia que sale del cañón, abajo, hacia la izquierda
    r=38;cx,cy=X,Y-2;o+=C(cx,cy,r,'#7a5cff',3)+V(cx-r,cy-4,-math.pi/2,'#7a5cff',10)
    o+=B(cx+2,cy+r-7,24,14,'currentColor',2)
    o+=L(cx,cy,cx+r*.707,cy-r*.707,NA,1.5)+V(cx+r*.707,cy-r*.707,-math.pi/4,NA,7)+Bc(cx,cy,2,NA)+T(cx+4,cy-20,'_R_',NA,14)
    o+=T(X+60,Y-48,t('ampolla','bulb'),GR,13,'start')+T(66,164,t('cañón de electrones','electron gun'),None,13)+L(128,158,cx+4,cy+r+6,None,1.2)
    o+=T(332,164,t('campo magnético','magnetic field'),AZ,13,'end')
    o+=T(cx-r-8,cy+22,t('haz','beam'),'#7a5cff',13,'end')
    return svg(344,170,o,t('Dentro de una ampolla de vidrio, un cañón lanza electrones, y un campo magnético los hace girar en una circunferencia de radio R.','Inside a glass bulb, a gun fires electrons, and a magnetic field makes them go round a circle of radius R.'))
DIB={'':d}
EXP=[('','',['Dentro de una ampolla con gas a baja presión, un cañón lanza un haz de electrones, acelerados por una tensión, <i>V</i>. Los electrones excitan a su paso los átomos del gas, que emiten luz, y así se ve el haz.',
  'Dos bobinas de Helmholtz, por las que pasa una corriente, <i>I</i>, crean un campo magnético uniforme y perpendicular al haz. El campo ejerce sobre los electrones la fuerza de Lorentz, siempre perpendicular a su velocidad. Por eso la fuerza no cambia el módulo de la velocidad, pero curva la trayectoria hasta cerrarla en una circunferencia. Su radio, <i>R</i>, depende de la carga específica del electrón, <i>q/m</i>, que es lo que se quiere medir.'],
  ['Inside a bulb with gas at low pressure, a gun fires a beam of electrons, accelerated by a voltage, <i>V</i>. As they pass, the electrons excite the atoms of the gas, which emit light, and so the beam can be seen.',
  'Two Helmholtz coils, carrying a current, <i>I</i>, create a uniform magnetic field perpendicular to the beam. The field exerts on the electrons the Lorentz force, always perpendicular to their velocity. That is why the force does not change the magnitude of the velocity, but bends the path until it closes into a circle. Its radius, <i>R</i>, depends on the charge-to-mass ratio of the electron, <i>q/m</i>, which is what is to be measured.'])]
