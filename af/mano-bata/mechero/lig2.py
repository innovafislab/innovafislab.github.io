from g_lig import *
def Rx(a):c,s=np.cos(a),np.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def Ry(a):c,s=np.cos(a),np.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def Wluz(a=.72,t=1.48):
    d=np.array([np.cos(a),0,np.sin(a)]);up=np.array([0,1.,0]);c,n=np.cos(t),np.sin(t);x=d*c+up*n;y=-d*n+up*c;return np.stack([x,y,np.cross(x,y)],1),d
ENB=np.array([-5.4,75.2,0])
if __name__=='__main__':
    G=pickle.load(open('lig.pkl','rb'));seen=[]
    for g in G[:14]:
        k=tuple(np.round(g['x']/4));
        if k in seen:continue
        seen.append(k);print('coste',round(float(g['inf']['cost']),1),g['inf']['x'])
        for nom,W in(('mesa -1.78',Ry(-1.78)@Rx(np.pi/2)),('mesa -1.5',Ry(-1.5)@Rx(np.pi/2)),('mesa -2.0',Ry(-2.0)@Rx(np.pi/2)),('luz .72',Wluz(.72)[0]),('luz .5',Wluz(.5)[0]),('luz 1.0',Wluz(1.)[0])):
            R=W@g['R'];print('  ',nom,'dedos',(R@[0,1,0]).round(2),'dorso',(R@[0,0,1]).round(2),[(np.round(e,2).tolist(),np.round(muneca(R,e)).tolist()) for e in((.62,.34,.7),(.4,.34,.85),(.8,.36,.45))])
