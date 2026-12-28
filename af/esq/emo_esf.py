# Esferas conductoras: la esfera que se carga y pasa su carga a un condensador conocido, y el condensador esférico
from esq import *
CAR='emo-esferas'
mas=lambda x,y,c=RO:L(x-3.4,y,x+3.4,y,c,1.7)+L(x,y-3.4,x,y+3.4,c,1.7)
men=lambda x,y,c=AZ:L(x-3.4,y,x+3.4,y,c,1.8)
def tie(x,y):return L(x,y-9,x,y,None,1.6)+L(x-9,y,x+9,y,None,1.8)+L(x-5.5,y+4,x+5.5,y+4,None,1.6)+L(x-2.4,y+8,x+2.4,y+8,None,1.6)
def med(en,x):
    # condensador conocido y voltímetro, los dos a tierra
    return P([(x,46),(x,76)])+CN(x,80,1)+L(x,84,x,118)+tie(x,127)+T(x+17,85,'_C_~{ca}',None,13,'start')+P([(x,46),(x+66,46),(x+66,67)])+ME_(x+66,80,'_V_~{1}',NA,14,12)+P([(x+66,94),(x+66,110),(x,110)])+ND(x,46)+ND(x,110)
def sue(en):
    t=lambda a,b:b if en else a;o='';X,Y,r=128,62,34
    o+=C(X,Y,r,None,1.9,'rgba(139,152,166,.18)')+''.join(mas(X+(r-8)*math.cos(math.radians(i)),Y+(r-8)*math.sin(math.radians(i))) for i in range(0,360,45))+L(X,Y,X+13,Y-10,None,1.4)+T(X-2,Y+13,'_R_',None,14)+L(X,Y+r,X,136,GR,3)+B(X-22,134,44,5,GR,2,.55)
    # 1, se carga con la fuente; 2, pasa su carga al condensador
    o+=AP(8,Y-15,52,30,'_V_~{2}',NA,'none',14)+F(60,Y,X-r-4,Y,NA,1.9,8)+L(34,Y+15,34,112,None,1.6)+tie(34,121)+T(76,Y-8,'1',NA,13,'middle',True)
    x=230;o+=P([(X+r+2,Y-16),(X+r+26,Y-16)],AZ,1.9)+F(X+r+4,Y-16,x-6,Y-16,AZ,1.9,8)+T((X+r+x)/2,Y-24,'2',AZ,13,'middle',True)+med(en,x)
    o+=T(34,154,t('fuente','source'),None,13)+T(X,154,t('esfera','sphere'),None,13)+T(x+33,154,t('condensador','capacitor'),None,13)
    return svg(344,160,o,t('Una fuente de alta tensión V2 carga una esfera de radio R. Después, la esfera pasa su carga a un condensador conocido, Cca, y un voltímetro mide su tensión, V1.','A high-voltage source V2 charges a sphere of radius R. Then the sphere passes its charge to a known capacitor, Cca, and a voltmeter measures its voltage, V1.'))
def con(en):
    t=lambda a,b:b if en else a;o='';X,Y,a,b=128,68,20,48
    o+=C(X,Y,b,None,2.6)+C(X,Y,a,None,1.9,'rgba(139,152,166,.25)')+''.join(mas(X+(a-7)*math.cos(math.radians(i)),Y+(a-7)*math.sin(math.radians(i))) for i in range(0,360,90))+''.join(men(X+(b-7.5)*math.cos(math.radians(i)),Y+(b-7.5)*math.sin(math.radians(i))) for i in (-75,-27,22,66,160,205,255))
    # radios
    q=math.radians(118);o+=F(X,Y,X+(b-1)*math.cos(q),Y+(b-1)*math.sin(q),NA,1.4,6)+T(X-20,Y+31,'_r_~{2}',NA,13,'end')
    q=math.radians(-45);o+=F(X,Y,X+a*math.cos(q),Y+a*math.sin(q),NA,1.4,6)+T(X+a*math.cos(q)+3,Y+a*math.sin(q)-3,'_r_~{1}',NA,13,'start')
    o+=AP(6,Y-15,46,30,'_V_~{2}',NA,'none',14)+L(52,Y,X-a,Y,NA,1.9)+L(29,Y+15,29,112,None,1.6)+tie(29,121)
    x=230;o+=P([(X+b,Y-22),(x,Y-22)],AZ,1.9)+F(X+b+6,Y-22,x-10,Y-22,AZ,1.9,8)+med(en,x)
    o+=T(29,154,t('fuente','source'),None,13)+T(X,154,t('esferas','spheres'),None,13)+T(x+33,154,t('condensador','capacitor'),None,13)
    return svg(344,160,o,t('Dos esferas concéntricas, de radios r1 y r2. La interior está a la tensión V2 y la exterior toma una carga igual y de signo opuesto, que se pasa a un condensador conocido, Cca, cuya tensión es V1.','Two concentric spheres, of radii r1 and r2. The inner one is at the voltage V2 and the outer one takes an equal charge of opposite sign, which is passed to a known capacitor, Cca, whose voltage is V1.'))
DIB={'p1':sue,'p2':con}
EXP=[('pp pp1','p1',['Un conductor aislado almacena una carga, <i>Q</i>, proporcional a su tensión respecto de tierra. El cociente entre la carga y la tensión es su capacidad, <i>C</i>, que en una esfera solo depende del radio, <i>R</i>.',
  'En la práctica se carga una esfera a una tensión <i>V</i><sub>2</sub> de varios kilovoltios. La carga de la esfera es muy pequeña, y para medirla se pasa a un condensador conocido y de capacidad mucho mayor, <i>C</i><sub>ca</sub>. La tensión que aparece en el condensador, <i>V</i><sub>1</sub>, da la carga, y de ella se obtiene <i>C</i>.'],
  ['An insulated conductor stores a charge, <i>Q</i>, proportional to its voltage with respect to earth. The ratio of the charge to the voltage is its capacitance, <i>C</i>, which in a sphere only depends on the radius, <i>R</i>.',
  'In the experiment, a sphere is charged to a voltage <i>V</i><sub>2</sub> of several kilovolts. The charge of the sphere is very small, and to measure it, it is passed to a known capacitor of much larger capacitance, <i>C</i><sub>ca</sub>. The voltage that appears across the capacitor, <i>V</i><sub>1</sub>, gives the charge, and <i>C</i> is obtained from it.']),
 ('pp pp2','p2',['Un condensador esférico está formado por dos esferas conductoras concéntricas. Al aplicar una tensión, <i>V</i><sub>2</sub>, las dos esferas toman cargas iguales y de signo opuesto, proporcionales a la tensión. El cociente entre la carga y la tensión es la capacidad, <i>C</i>, que solo depende de los radios de las esferas, <i>r</i><sub>1</sub> y <i>r</i><sub>2</sub>.',
  'La carga de la esfera exterior es muy pequeña, y para medirla se pasa a un condensador conocido y de capacidad mucho mayor, <i>C</i><sub>ca</sub>. La tensión que aparece en el condensador, <i>V</i><sub>1</sub>, da la carga, y de ella se obtiene <i>C</i>.'],
  ['A spherical capacitor is made up of two concentric conducting spheres. When a voltage, <i>V</i><sub>2</sub>, is applied, the two spheres take equal and opposite charges, proportional to the voltage. The ratio of the charge to the voltage is the capacitance, <i>C</i>, which only depends on the radii of the spheres, <i>r</i><sub>1</sub> and <i>r</i><sub>2</sub>.',
  'The charge of the outer sphere is very small, and to measure it, it is passed to a known capacitor of much larger capacitance, <i>C</i><sub>ca</sub>. The voltage that appears across the capacitor, <i>V</i><sub>1</sub>, gives the charge, and <i>C</i> is obtained from it.'])]
