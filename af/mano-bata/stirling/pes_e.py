from pes_d import *
b=[]
for az in(50,68):
    b=corre4('pes5',[((0,-1,0),(-.75,-.1,-.6)),((.25,-1,-.1),(-.8,.1,-.5)),((-.2,-1,.2),(-.9,-.15,-.3))],noms=('res','clb','sue'),az=az,el=(0,12),wel=3.,ini=b)
for i in range(3):print(b[i][:3],choques(b[i][3],('fijo','GSO','T0','T1','GFR'))[:6]);dibuja(b[i][3],CP,'/tmp/res/pz%d.png'%(3+i))
