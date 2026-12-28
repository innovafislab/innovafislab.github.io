# Efecto invernadero: el foco, los dos frascos, con su termómetro, y el infrarrojo que absorbe el CO₂
from esq import *
CAR='met-inv'
def fra(X):return D('M%d 42V60C%d 70 %d 70 %d 90V146q0 5 5 5H%dq5 0 5 -5V90C%d 70 %d 70 %d 60V42'%(X-10,X-10,X-30,X-30,X+25,X+30,X+10,X+10),None,1.8)+B(X-12.5,32,25,14,RO,2,.85)
def on(x,y,l,a,c=RO):
    n=max(2,int(l/9));P_=[(i*l/(n*8),3*math.sin(2*math.pi*i/8)) for i in range(n*8+1)];k,s=math.cos(a),math.sin(a);q=[(x+u*k-v*s,y+u*s+v*k) for u,v in P_];return P(q,c,1.5)+V(q[-1][0]+4*k,q[-1][1]+4*s,a,c,6)
# termómetro dentro del frasco: h, lo que sube la columna
def ter(x,h):return R(x-3.4,72,6.8,66,None,1.3,'none',3.4)+L(x,138,x,138-h,RO,2.8)+Bc(x,139,4.4,RO)
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=D('M14 78L46 60V126L14 108Z',None,1.8,'rgba(217,154,0,.20)')+''.join(F(54,y,82,y,AM,2,7) for y in (74,93,112))
    A,B2=128,262;o+=fra(A)+fra(B2)+ter(A-18,20)+ter(B2-18,42)+T(30,146,t('foco','lamp'),AM,13)+T(A,170,t('aire','air'),None,13)+T(B2,170,t('con más CO₂','with more CO₂'),None,13)
    o+=T(A-31,66,'_T_',RO,14,'end')+T(B2-31,66,'_T_',RO,14,'end')
    # infrarrojo: en el aire sale; en el CO₂, parte se absorbe y vuelve
    o+=on(A-3,138,66,-.62)+T(A+66,86,t('infrarrojo','infrared'),RO,12.5)
    o+=''.join(Bc(B2+a,b,3.4,AZ) for a,b in ((-4,92),(20,96),(8,114),(21,138),(-7,120),(4,80)))+on(B2-7,143,25,-1.05)+on(B2+6,109,16,-2.1)+on(B2+12,117,15,.75)
    return svg(344,178,o,t('Un foco ilumina dos frascos, uno con aire y otro con más CO2. En el primero, la radiación infrarroja sale; en el segundo, el CO2 absorbe parte y la vuelve a emitir en todas direcciones, y su termómetro sube más.','A lamp lights two flasks, one with air and the other with more CO2. In the first one, the infrared radiation gets out; in the second one, the CO2 absorbs part of it and emits it again in all directions, and its thermometer rises more.'))
DIB={'':d}
EXP=[('','',['Un foco ilumina dos frascos iguales, uno con aire y otro con más CO₂. Los frascos se calientan y emiten radiación infrarroja. Las moléculas de CO₂ absorben parte de esa radiación, porque su frecuencia coincide con la de las vibraciones de la molécula, y calientan el gas o vuelven a emitirla en todas direcciones. Por eso del frasco con CO₂ sale menos energía, y su temperatura sube más. Es el efecto invernadero.',
  'En la práctica se mide la temperatura de los dos frascos, <i>T</i>, con el foco encendido y después apagado. Al apagarlo, cada frasco pierde calor en proporción a la diferencia entre su temperatura y la ambiente, y esa diferencia disminuye de forma exponencial.'],
  ['A lamp lights two equal flasks, one with air and the other with more CO₂. The flasks warm up and emit infrared radiation. The CO₂ molecules absorb part of that radiation, because its frequency matches that of the vibrations of the molecule, and they warm the gas or emit it again in all directions. That is why less energy leaves the flask with CO₂, and its temperature rises more. This is the greenhouse effect.',
  'In the experiment, the temperature of the two flasks, <i>T</i>, is measured with the lamp on and then off. When it is switched off, each flask loses heat in proportion to the difference between its temperature and that of the room, and that difference decreases exponentially.'])]
