# posturas.py: las posturas de la práctica de Stefan-Boltzmann → posturas.npz (ángulos y, en el marco de la mano, dónde queda lo que se coge: centro c, eje de la pinza p, hacia dónde apuntan los dedos f)
from coge2 import *
CUR=np.array([50.,-1.,62.,30.]) # el corazón, el anular y el meñique, recogidos, para no tocar lo que hay alrededor
def pin(w,fi,t,x0=P0,sep=17.,wm=0.):
    x0=x0.copy();x0[9:13]=CUR;F=np.radians(fi);q=u(np.array([.10,np.cos(F),-np.sin(F)]))
    def r(x):
        i=info(x,0.,t,t);p,e1,e2=i['p'],i['e1'],i['e2'];l=np.cross(p,i['f']);dm=i['m']-i['b']
        return np.r_[(i['gap']-w)*2.,6*(1-i['na']@p),6*(1+i['nb']@p),4*(l@e1),4*(l@e2),5*np.clip(.42-e1@e2,0,None),5*(i['f']-q),wm*.10*(abs(dm@l)-sep),wm*.10*(dm@p),wm*.05*(dm@i['f']+2),(x-x0)/SG*.42]
    s=least_squares(r,np.clip(x0,LO+.1,HI-.1),bounds=(LO,HI));x=s.x.copy();x[9:13]=CUR;return x,info(x,0.,t,t)
def mando3(R,h,x0,t=.60):
    # mando de radio R, con el eje hacia el dorso; el índice y el corazón, juntos, a un lado, y el pulgar enfrente. q: centro del mando (3) y su eje (dos ángulos)
    def des(q):
        c=q[:3]*10;f=u(np.array([q[3],np.cos(np.radians(68))+q[4],-np.sin(np.radians(68))]));return c,f
    def r(v):
        x,q=v[:13],v[13:];T=fk(arma(x));c,f=des(q);o=[]
        for k,(fg,tt,wn) in enumerate(((1,t,4.),(2,t,4.),(3,t,3.))):
            a,n=yem(T,fg,tt);d=a-c;s=d@f;d=d-s*f;L=np.linalg.norm(d);o+=[(L-R)*1.2,wn*(1+n@d/L),.35*(s-h)];
            if k==0:a0=d/L
            else:o+=[2.2*(a0@(d/L)-(-np.cos(np.radians(24)))),]
        i2,i3=yem(T,2,t)[0],yem(T,3,t)[0];o+=[.25*(np.linalg.norm(i3-i2)-17)]
        return np.r_[o,(x-x0)/SG*.42,(q-np.array([-1.4,9.4,-6.4,.1,0]))*.3]
    s=least_squares(r,np.r_[np.clip(x0,LO+.1,HI-.1),-1.4,9.4,-6.4,.1,0.],bounds=(np.r_[LO,-9,2,-14,-.5,-.4],np.r_[HI,6,16,2,.6,.4]));x=s.x[:13];c,f=des(s.x[13:]);T=fk(arma(x));a=yem(T,1,t)[0]-c;a=u(a-(a@f)*f);return x,dict(T=T,c=c,f=f,p=-a,res=np.round(s.fun[:14],2))
O={}
def pon(n,x,i,w):O[n]=dict(x=x,c=i['c'],p=u(i['p']-(i['p']@i['f'])*i['f']),f=i['f'],w=w)
REC=np.array([56.,-1.,78.,40.]);JUN=np.array([41.,-1.,40.,14.])
for n,w,t,CU_ in(('cla',9.6,.62,REC),('claA',25.,.62,REC),('clb',9.6,.62,JUN),('clbA',25.,.62,JUN),('dia',12.8,.68,JUN),('diaA',27.,.68,JUN),('dic',12.8,.68,REC),('dicA',27.,.68,REC),('res',24.,.58,JUN),('resA',38.,.58,JUN)):
    CUR[:]=CU_-(np.array([9,0,2,0]) if n[-1]=='A' and CU_ is JUN else 0);x,i=pin(w,70,t);pon(n,x,i,w);print(n,np.round(x).astype(int).tolist(),'gap %.1f nt %.2f ni %.2f ee %.2f'%(i['gap'],i['na']@i['p'],-i['nb']@i['p'],i['e1']@i['e2']),'p',np.round(O[n]['p'],2).tolist(),'f',np.round(i['f'],2).tolist(),'c',np.round(i['c']).tolist())
x36=pin(34,70,.60)[0];x36[9:13]=(34,2,34,12)
for n,R in(('man',18.2),('manA',26.)):
    x,i=mando3(R,0.,x36);pon(n,x,i,2*R);print(n,np.round(x).astype(int).tolist(),'p',np.round(i['p'],2).tolist(),'f',np.round(i['f'],2).tolist(),'c',np.round(i['c']).tolist(),i['res'].tolist())
xs=np.array([16.,2,16,6, 2,2,-6,6,2, 20,-1,20,8]);i=info(xs);pon('sue',xs,i,i['gap'])
np.savez(H_+'posturas.npz',n=np.array(list(O)),**{k:np.array([O[n][k] for n in O]) for k in('x','c','p','f','w')})
for n in O:
    T=fk(arma(O[n]['x']),(-38 if n!='sue' else -14,0,0));np.save('/tmp/res/ps_%s.npy'%n,piel(T,PA,WA));np.savez('/tmp/res/tc_%s.npz'%n,c=O[n]['c'],p=O[n]['p'],f=O[n]['f'],w=O[n]['w'],mando=n[:3]=='man')
