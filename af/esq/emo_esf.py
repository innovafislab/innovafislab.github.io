# Esferas conductoras: la esfera que se carga y pasa su carga a un condensador conocido, y el condensador esférico. Lo mueve af/emo-esferas/dib.js
from mov import *
CAR='emo-esferas'
mas=lambda x,y,c=RO:L(x-3.4,y,x+3.4,y,c,1.7)+L(x,y-3.4,x,y+3.4,c,1.7)
men=lambda x,y,c=PZ:L(x-3.4,y,x+3.4,y,c,1.8)
def tie(x,y):return L(x,y-9,x,y,None,1.6)+L(x-9,y,x+9,y,None,1.8)+L(x-5.5,y+4,x+5.5,y+4,None,1.6)+L(x-2.4,y+8,x+2.4,y+8,None,1.6)
def med(x):
    return P([(x,46),(x,76)])+CN(x,80,1)+L(x,84,x,118)+tie(x,127)+T(x-16,98,'_C_~{ca}',None,13,'end')+P([(x,46),(x+66,46),(x+66,65)])+C(x+66,80,15)+GC('ag',L(0,6,0,-9,AZ,2),TR(x+66,80))+Bc(x+66,86,2,AZ)+T(x+88,66,'_V_~{1}',AZ,14)+P([(x+66,95),(x+66,110),(x,110)])+ND(x,46)+ND(x,110)
def sue(en):
    t=lambda a,b:b if en else a;o='';X,Y,r=128,62,34
    o+=C(X,Y,r,None,1.9,'rgba(139,152,166,.18)')+F(X,Y,X+(r-1)*math.cos(math.radians(22)),Y-(r-1)*math.sin(math.radians(22)),None,1.4,6)+T(X+11,Y+12,'_R_',None,14)+L(X,Y+r,X,136,GR,3)+B(X-22,134,44,5,GR,2,.55)
    o+=R(6,Y-15,50,30,AM,1.7,'none',4)+T(31,Y+5,'_V_~{2}',AM,14)+L(31,Y+15,31,112,None,1.6)+tie(31,121)
    x=234;o+=GC('c1',L(56,Y,X-r,Y,AM,1.9))+GC('c2',P([(X+31,Y-16),(x,Y-16)],None,1.9))+med(x)+GC('qs',''.join(GC('q',mas(0,0)) for i in range(8)))+GC('lq',T(0,0,'_Q_',RO,14),TR(X-25,18))
    o+=T(31,154,t('fuente','source'),None,12.5)+T(X,154,t('esfera','sphere'),None,12.5)+T(x+33,154,t('condensador','capacitor'),None,12.5)
    s=svg(344,160,o,t('Una fuente de alta tensión V2 carga una esfera de radio R. Después, la esfera pasa su carga a un condensador conocido, Cca, y un voltímetro mide su tensión, V1.','A high-voltage source V2 charges a sphere of radius R. Then the sphere passes its charge to a known capacitor, Cca, and a voltmeter measures its voltage, V1.'))
    return FIG(s,'ef1',[t('La fuente carga la esfera a una tensión %s, de varios kilovoltios. Aun así, su carga, %s, es muy pequeña.','The source charges the sphere to a voltage %s of several kilovolts. Even so, its charge, %s, is very small.')%(it('V','2'),it('Q')),
      t('La esfera pasa su carga a un condensador conocido, de capacidad %s, mucho mayor que la suya.','The sphere passes its charge to a known capacitor, of capacitance %s, much larger than its own.')%it('C','ca'),
      t('La tensión a la que queda el condensador, %s, dice cuánta carga ha recibido.','The voltage at which the capacitor is left, %s, tells how much charge it has received.')%it('V','1')],0)
def con(en):
    t=lambda a,b:b if en else a;o='';X,Y,a,b=128,68,20,48
    o+=C(X,Y,b,None,2.6)+C(X,Y,a,None,1.9,'rgba(139,152,166,.25)')+GC('mi',''.join(mas(X+(a-7)*math.cos(math.radians(i)),Y+(a-7)*math.sin(math.radians(i))) for i in range(0,360,60)))+GC('me',''.join(men(X+(b-7.5)*math.cos(math.radians(i)),Y+(b-7.5)*math.sin(math.radians(i))) for i in (-85,-27,22,72,150,205)))
    q=math.radians(118);o+=F(X,Y,X+(b-1)*math.cos(q),Y+(b-1)*math.sin(q),None,1.4,6)+T(X-20,Y+31,'_r_~{2}',None,13,'end')
    q=math.radians(-45);o+=F(X,Y,X+a*math.cos(q),Y+a*math.sin(q),None,1.4,6)+T(X+a*math.cos(q)+3,Y+a*math.sin(q)-3,'_r_~{1}',None,13,'start')
    o+=R(6,Y-15,44,30,AM,1.7,'none',4)+T(28,Y+5,'_V_~{2}',AM,14)+L(50,Y,X-a,Y,AM,1.9)+L(28,Y+15,28,112,None,1.6)+tie(28,121)
    x=234;o+=P([(X+43,Y-22),(x,Y-22)],None,1.9)+med(x)+GC('qs',''.join(GC('q',mas(0,0)) for i in range(6)))
    o+=T(28,154,t('fuente','source'),None,12.5)+T(X,136,t('esfera interior','inner sphere'),None,12)+T(X,151,t('y esfera exterior','and outer sphere'),None,12)+T(x+33,154,t('condensador','capacitor'),None,12.5)
    s=svg(344,160,o,t('Dos esferas concéntricas, de radios r1 y r2. La interior está a la tensión V2 y en la exterior aparece una carga igual y opuesta. A un condensador conocido, Cca, llega una carga del mismo valor, y su tensión es V1.','Two concentric spheres, of radii r1 and r2. The inner one is at the voltage V2, and an equal and opposite charge appears on the outer one. A charge of the same value reaches a known capacitor, Cca, whose voltage is V1.'))
    return FIG(s,'ef2',[t('La fuente carga la esfera interior, y en la exterior aparece una carga igual y opuesta.','The source charges the inner sphere, and an equal and opposite charge appears on the outer one.'),
      t('El condensador conocido, %s, recibe una carga del mismo valor, y su tensión, %s, dice cuánta es.','The known capacitor, %s, receives a charge of the same value, and its voltage, %s, tells how much it is.')%(it('C','ca'),it('V','1'))],1)
DIB={'p1':sue,'p2':con}
EXP=[('pp pp1','p1',['Un conductor aislado almacena una carga, <i>Q</i>, proporcional a su tensión respecto de tierra. El cociente entre la carga y la tensión es su capacidad, <i>C</i>, que en una esfera solo depende del radio, <i>R</i>.',
  'En la práctica se carga una esfera a una tensión <i>V</i><sub>2</sub> de varios kilovoltios. La carga de la esfera es muy pequeña, y para medirla se pasa a un condensador conocido y de capacidad mucho mayor, <i>C</i><sub>ca</sub>. La tensión que aparece en el condensador, <i>V</i><sub>1</sub>, da la carga, y de ella se obtiene <i>C</i>.'],
  ['An insulated conductor stores a charge, <i>Q</i>, proportional to its voltage with respect to earth. The ratio of the charge to the voltage is its capacitance, <i>C</i>, which in a sphere only depends on the radius, <i>R</i>.',
  'In the experiment, a sphere is charged to a voltage <i>V</i><sub>2</sub> of several kilovolts. The charge of the sphere is very small, and to measure it, it is passed to a known capacitor of much larger capacitance, <i>C</i><sub>ca</sub>. The voltage that appears across the capacitor, <i>V</i><sub>1</sub>, gives the charge, and <i>C</i> is obtained from it.']),
 ('pp pp2','p2',['Un condensador esférico está formado por dos esferas conductoras concéntricas. Al aplicar una tensión, <i>V</i><sub>2</sub>, las dos esferas toman cargas iguales y de signo opuesto, proporcionales a la tensión. El cociente entre la carga y la tensión es la capacidad, <i>C</i>, que solo depende de los radios de las esferas, <i>r</i><sub>1</sub> y <i>r</i><sub>2</sub>.',
  'La carga de la esfera exterior es muy pequeña, y para medirla se pasa a un condensador conocido y de capacidad mucho mayor, <i>C</i><sub>ca</sub>. La tensión que aparece en el condensador, <i>V</i><sub>1</sub>, da la carga, y de ella se obtiene <i>C</i>.'],
  ['A spherical capacitor is made up of two concentric conducting spheres. When a voltage, <i>V</i><sub>2</sub>, is applied, the two spheres take equal and opposite charges, proportional to the voltage. The ratio of the charge to the voltage is the capacitance, <i>C</i>, which only depends on the radii of the spheres, <i>r</i><sub>1</sub> and <i>r</i><sub>2</sub>.',
  'The charge of the outer sphere is very small, and to measure it, it is passed to a known capacitor of much larger capacitance, <i>C</i><sub>ca</sub>. The voltage that appears across the capacitor, <i>V</i><sub>1</sub>, gives the charge, and <i>C</i> is obtained from it.'])]
