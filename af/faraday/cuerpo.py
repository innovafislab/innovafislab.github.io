# cuerpo.py: la figura (cuerpo, ojos, cejas, pestañas y traje) a partir de la malla y los objetivos de MakeHuman (CC0). Deja cuerpo.npz, en metros: x, a su izquierda; y, arriba; z, hacia delante
import sys;sys.path.insert(0,'/home/claude/w/far/py')
from lee import *
mt,a=pack('base.pack');V=a['positions'].reshape(-1,3).astype(float).copy();F=a['faceVerts'].reshape(-1,4);FU=a['faceUVs'].reshape(-1,4);UV=a['uvs'].reshape(-1,2)
Z=np.load('/home/claude/w/far/mh/makehuman/data/targets.npz')
def ob(n,w):
    if abs(w)<1e-6:return
    k='targets/'+n;V[Z[k+'.index']]+=w*Z[k+'.vector'].astype(float)*.001
def dos(n,s,w): # par de objetivos opuestos: s=(menos,más)
    ob(n+(s[1] if w>0 else s[0]),abs(w))
ID=('-decr','-incr')
def lr(g,n,s,w):
    for q in 'lr':dos(g+'/'+q+'-'+n,s,w)
E=.62 # edad: 0, 25 años; 1, 90
for ed,w in(('young',1-E),('old',E)):
    ob('macrodetails/caucasian-male-'+ed,w);ob('macrodetails/universal-male-%s-averagemuscle-averageweight'%ed,w*.72);ob('macrodetails/universal-male-%s-averagemuscle-minweight'%ed,w*.28)
    ob('macrodetails/proportions/male-%s-averagemuscle-averageweight-idealproportions'%ed,w*.35)
# la cara: alargada, frente alta, nariz recta y larga, boca ancha y fina, mentón marcado
dos('head/head-scale-horiz',ID,-.05);dos('head/head-scale-vert',ID,.05);ob('head/head-rectangular',.30);ob('head/head-oval',.25)
dos('forehead/forehead-scale-vert',ID,.10);dos('forehead/forehead-temple',ID,-.10)
dos('nose/nose-scale-vert',ID,.35);dos('nose/nose-hump',ID,.18);dos('nose/nose-point-width',ID,.10);dos('nose/nose-scale-depth',ID,.20);dos('nose/nose-width2',ID,-.10)
dos('mouth/mouth-scale-horiz',ID,.45);dos('mouth/mouth-lowerlip-volume',ID,-.10);dos('mouth/mouth-upperlip-volume',ID,-.35);dos('mouth/mouth-angles',('-down','-up'),.10)
dos('chin/chin-prominent',ID,.25);dos('chin/chin-width',ID,.10);dos('chin/chin-cleft',ID,.25);dos('chin/chin-bones',ID,.25)
lr('cheek','cheek-bones',ID,.35);lr('cheek','cheek-volume',ID,-.25);dos('eyebrows/eyebrows-trans',('-down','-up'),-.10);dos('neck/neck-double',ID,-.1)
for q in 'lr':ob('ears/%s-ear-wing-decr'%q,.2)
EXP=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
for k,w in EXP.items():ob('expression/units/caucasian/'+k if ('targets/expression/units/caucasian/'+k+'.index') in Z else k,w)
# ---- prendas y ojos: cada vértice, atado a tres del cuerpo
def prenda(f):
    m,p=pack('proxies/'+f);R=p['refs'].reshape(-1,3);W=p['weights'].reshape(-1,3);O=p['offsets'].reshape(-1,3);s=[abs(V[i][k]-V[j][k])/d for k,(i,j,d) in zip((0,1,2),m['scale'])]
    return dict(v=(V[R]*W[:,:,None]).sum(1)+O*np.array(s),R=R,W=W,f=p['faceVerts'].reshape(-1,4),fu=p['faceUVs'].reshape(-1,4),uv=p['uvs'].reshape(-1,2),del_=p.get('deleteVerts',np.zeros(0,int)))
TR='outfit_toigo_suit_with_jacket_and_bowtie.pack'
PR=dict(ojo=prenda('eyes_high-poly.pack'),ceja=prenda('eyebrows_eyebrow010.pack'),pest=prenda('eyelashes_eyelashes01.pack'),traje=prenda(TR))
# ---- postura: los brazos, junto al cuerpo
B={b['name']:i for i,b in enumerate(mt['bones'])};PA=[B.get(b['parent'],-1) for b in mt['bones']];J={k:V[np.array(v)].mean(0) for k,v in mt['joints'].items()}
HB=np.array([J[b['head']] for b in mt['bones']])
def rot(ax,g):
    ax=np.array(ax,float);ax/=np.linalg.norm(ax);c,s=np.cos(np.radians(g)),np.sin(np.radians(g));K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+s*K+(1-c)*K@K
POSE={}
for q,s in(('L',1),('R',-1)):
    POSE['clavicle.'+q]=rot((0,0,1),-s*3);POSE['shoulder01.'+q]=rot((0,0,1),-s*5);POSE['upperarm01.'+q]=rot((0,0,1),-s*29)@rot((1,0,0),6);POSE['lowerarm01.'+q]=rot((0,0,1),s*4)@rot((1,0,0),-16)
POSE['head']=rot((1,0,0),0)
M=[None]*len(B)
def mat(i):
    if M[i] is None:
        T=np.eye(4);R=POSE.get(mt['bones'][i]['name'],np.eye(3));h=HB[i];T[:3,:3]=R;T[:3,3]=h-R@h;M[i]=mat(PA[i])@T if PA[i]>=0 else T
    return M[i]
MM=np.array([mat(i) for i in range(len(B))])
WB=np.zeros((len(V),len(B)),np.float32);of=a['wOff']
for v in range(len(V)):
    s=slice(of[v],of[v+1]);WB[v,a['wBone'][s]]=a['wVal'][s]
WB/=np.maximum(WB.sum(1,keepdims=True),1e-6)
def pon(X,w):T=np.einsum('vb,bij->vij',w,MM);return np.einsum('vij,vj->vi',T,np.c_[X,np.ones(len(X))])[:,:3]
V1=pon(V,WB)
for p in PR.values():
    w=(WB[p['R']]*np.abs(p['W'])[:,:,None]).sum(1);w/=w.sum(1,keepdims=True);p['v1']=pon(p['v'],w)
# ---- a metros, con los pies en y = 0
suelo=V1[:13380,1].min();esc=1.72/(V1[:13380,1].max()-suelo);SAL=dict(cv=(V1-[0,suelo,0])*esc,cf=F,cfu=FU,cuv=UV,esc=esc)
def estrecha(v): # espalda y mangas más estrechas: levita de su época
    v=v.copy();a=np.abs(v[:,0]);k=np.clip((1.52-v[:,1])/.06,0,1);b=np.where(a>.13,.13+(a-.13)*.80,a);v[:,0]=np.sign(v[:,0])*(a+(b-a)*k);h=np.clip((a-.10)/.12,0,1)*np.clip((v[:,1]-1.28)/.10,0,1);v[:,1]-=.018*h;return v
SAL['cv']=estrecha(SAL['cv'])
for p in PR.values():p['v1']=estrecha((p['v1']-[0,suelo,0])*esc)/esc+[0,suelo,0]
for k,p in PR.items():SAL.update({k+'v':(p['v1']-[0,suelo,0])*esc,k+'f':p['f'],k+'fu':p['fu'],k+'uv':p['uv'],k+'d':p['del_']})
np.savez('/home/claude/w/far/'+(sys.argv[2] if len(sys.argv)>2 else 'cuerpo.npz'),**SAL)
C=SAL['cv'][:13380];print('alto',C[:,1].max(),'esc',esc,'ojos y',SAL['ojov'][:,1].mean(),'z cara',C[:,2].max());print('cabeza x',C[C[:,1]>1.55][:,0].min(),C[C[:,1]>1.55][:,0].max())
