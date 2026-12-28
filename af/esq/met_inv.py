# Efecto invernadero: el foco, los dos frascos y el infrarrojo que absorbe el CO₂
from esq import *
CAR='met-inv'
def fra(X,c=None):return D('M%d 40V54C%d 60 %d 60 %d 74V122q0 4 4 4H%dq4 0 4 -4V74C%d 60 %d 60 %d 54V40'%(X-7,X-7,X-21,X-21,X+17,X+21,X+7,X+7),None,1.8)+B(X-9,33,18,11,RO,2,.85)
def on(x,y,l,a,c=RO):
    n=max(2,int(l/9));P_=[(i*l/(n*8),3*math.sin(2*math.pi*i/8)) for i in range(n*8+1)];k,s=math.cos(a),math.sin(a);q=[(x+u*k-v*s,y+u*s+v*k) for u,v in P_];return P(q,c,1.5)+V(q[-1][0]+4*k,q[-1][1]+4*s,a,c,6)
def d(en):
    t=lambda a,b:b if en else a;o=''
    # foco
    o+=D('M8 66L34 52V104L8 90Z',None,1.8,'rgba(217,154,0,.20)')+''.join(F(39,y,59,y,AM,1.9,7) for y in (64,78,92))
    A,B2=88,156;o+=fra(A)+fra(B2)+T(20,122,t('foco','lamp'),AM,13)+T(A,142,t('aire','air'),None,13)+T(B2+2,142,t('con CO₂','with CO₂'),None,13)
    # infrarrojo: en el aire sale; en el CO₂, parte se absorbe y vuelve
    o+=on(A-10,112,44,-.62)
    o+=''.join(Bc(B2+a,b,3,AZ) for a,b in ((-12,80),(10,76),(-13,102),(13,116),(1,92)))+on(B2-10,118,16,-.95)+on(B2+4,88,10,-2.35)+on(B2+5,96,11,.95)
    # la temperatura, al calentar y al enfriar
    x,y=214,124;w=106;m=48;o+=F(x,y,x+w+12,y,None,1.6,7)+F(x,y,x,22,None,1.6,7)+T(x+w+8,y+17,'_t_',None,14)+T(x-6,32,'_T_',None,14,'end')+L(x+m,y,x+m,30,GR,1,'3 3')
    for H,c,k in ((64,None,18),(78,AZ,19)):
        o+=P([(x+i,y-8-H*(1-math.exp(-i/k))/(1-math.exp(-m/k))) for i in range(0,m+1,3)]+[(x+m+i,y-8-H*math.exp(-i/k*.95)) for i in range(3,w-m,3)],c,2.3)
    o+=T(x+m/2,y+17,t('foco','lamp'),AM,12.5)+T(x+m+22,46,'CO₂',AZ,13)
    return svg(344,152,o,t('Un foco ilumina dos frascos, uno con aire y otro con CO2. En el primero, la radiación infrarroja sale; en el segundo, el CO2 absorbe parte y la vuelve a emitir. A la derecha, el frasco con CO2 se calienta más y luego los dos se enfrían.','A lamp lights two flasks, one with air and the other with CO2. In the first one, the infrared radiation gets out; in the second one, the CO2 absorbs part of it and emits it again. On the right, the flask with CO2 warms up more and then both cool down.'))
DIB={'':d}
EXP=[('','',['Un foco ilumina dos frascos iguales, uno con aire y otro con más CO₂. Los frascos se calientan y emiten radiación infrarroja. Las moléculas de CO₂ absorben parte de esa radiación, porque su frecuencia coincide con la de las vibraciones de la molécula, y calientan el gas o vuelven a emitirla en todas direcciones. Por eso del frasco con CO₂ sale menos energía, y su temperatura sube más. Es el efecto invernadero.',
  'En la práctica se mide la temperatura de los dos frascos, <i>T</i>, con el foco encendido y después apagado. Al apagarlo, cada frasco pierde calor en proporción a la diferencia entre su temperatura y la ambiente, y esa diferencia disminuye de forma exponencial.'],
  ['A lamp lights two equal flasks, one with air and the other with more CO₂. The flasks warm up and emit infrared radiation. The CO₂ molecules absorb part of that radiation, because its frequency matches that of the vibrations of the molecule, and they warm the gas or emit it again in all directions. That is why less energy leaves the flask with CO₂, and its temperature rises more. This is the greenhouse effect.',
  'In the experiment, the temperature of the two flasks, <i>T</i>, is measured with the lamp on and then off. When it is switched off, each flask loses heat in proportion to the difference between its temperature and that of the room, and that difference decreases exponentially.'])]
