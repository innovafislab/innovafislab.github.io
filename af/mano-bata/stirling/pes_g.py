from pes_d import *
b=pickle.load(open(S_+'pes5.pkl','rb'));O=[]
for i in(0,1,2,3):
    for az,el,ext in((48,(6,16),-30),(42,(4,14),-30)):
        q=b[i][3];g=G4(az,el,th=(-34,70.9,208),i2=(-45,55,199),i3=(-47,55,215),ext=ext);g['wel']=3.;g['mar']=3.;t=time.time();r=resuelve(g,q['x'],q['R'],q['o'],mu0=q['mu'],it=160);print(i,az,'%.0fs'%(time.time()-t),informe(g,r),flush=True);print('   ',choques(r)[:7]);O.append((r['coste'],0,(i,az),r))
O.sort(key=lambda a:a[0]);pickle.dump(O,open(S_+'pes8.pkl','wb'))
for i in range(2):dibuja(O[i][3],CP,'/tmp/res/pz%d.png'%(3+i))
