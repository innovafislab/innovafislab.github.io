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
    o+=T(66,164,t('cañón de electrones','electron gun'),None,13)+L(128,158,cx+4,cy+r+6,None,1.2)
    o+=T(332,164,t('campo magnético','magnetic field'),AZ,13,'end')
    o+=T(cx-r-8,cy+22,t('haz','beam'),'#7a5cff',13,'end')
    return svg(344,170,o,t('Dentro de una ampolla de vidrio, un cañón lanza electrones, y un campo magnético los hace girar en una circunferencia de radio R.','Inside a glass bulb, a gun fires electrons, and a magnetic field makes them go round a circle of radius R.'))
DIB={'':d}
EXP=[('','',['Un cañón emite electrones, acelerados por una tensión <i>V</i>, dentro de una ampolla con gas a baja presión. A su paso excitan los átomos del gas, que emiten luz, y así se ve el haz.',
 'Dos bobinas de Helmholtz con una corriente <i>I</i> crean un campo magnético uniforme y perpendicular al haz. La fuerza de Lorentz es siempre perpendicular a la velocidad, de modo que no cambia su módulo, pero curva la trayectoria hasta cerrarla en una circunferencia de radio <i>R</i>.'],
 ['A gun emits electrons, accelerated by a voltage <i>V</i>, inside a bulb with gas at low pressure. As they pass they excite the atoms of the gas, which emit light, and so the beam is seen.',
 'Two Helmholtz coils with a current <i>I</i> create a uniform magnetic field perpendicular to the beam. The Lorentz force is always perpendicular to the velocity, so it does not change its magnitude, but it bends the path until it closes into a circle of radius <i>R</i>.'])]
