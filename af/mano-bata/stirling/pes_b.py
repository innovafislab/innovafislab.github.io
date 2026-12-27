from pes import *
b=corre('pes2',noms=('res','clb'),bes=(-45,-75,-105),tls=(60,95,130,-60,-95,-130),azs=(48,),el=(0,40),it=(35,45),un=((1,1.5),),ext=-10)
for i in range(3):print(b[i][:3],choques(b[i][3],('fijo','GSO','T0','T1','GFR'))[:6]);dibuja(b[i][3],CP,'/tmp/res/pz%d.png'%(3+i))
