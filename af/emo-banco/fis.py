#!/usr/bin/env python3
# fis.py <app>[_v] : (copia de f/fis.py; aquí, además, un cable que entra derecho en su clavija está justificado) cruza la geometría de cada estado y dice qué piezas se atraviesan, cuáles no se apoyan en nada y qué queda por justificar
import numpy as np
import sys,json,subprocess,os,re,collections
A=sys.argv[1];D='/home/claude/w/af/f';app=A.replace('_v','');cfg=json.load(open(f'{D}/{app}.json'));V='-v' in sys.argv
OK=[(re.compile(a),re.compile(b),w) for a,b,w in cfg.get('ok',[])+json.load(open(f'{D}/comun.json'))['ok']]
SUS=[(re.compile(a),w) for a,w in cfg.get('sujeto',[])]
TH=.00025;bad=0;seen={}
def just(a,b):
    for x,y,w in OK:
        if x.search(a) and y.search(b) or x.search(b) and y.search(a): return w
def auto(k,v):
    if 'haz@' in k[0] and 'haz@' in k[1]: return 'se rozan' if v[0]<.0004 else None  # dos cables que se cruzan
    a,b=[re.sub(r'#\d+$','',q) for q in k];ca=('cableAt' in a)+('cableAt' in b)
    if a.startswith('MESA') and b.startswith('MESA'): return 'mesa'
    if a.startswith('MESA') or b.startswith('MESA'): return 'roza la mesa' if v[0]<.0005 else None
    if ca==2: return None
    if a==b: return 'mismo aparato'
    if v[8] and not ca:
        h=[q for q in (a,b) if not q.startswith('cuerpo')]
        if not h or v[0]<.0015: return 'mismo cuerpo'
BK=os.path.dirname(os.path.abspath(__file__));RF=f'{D}/out/{A}/inicial.bin';R0=None
if not os.path.exists(BK+'/fism') or os.path.getmtime(BK+'/fism')<os.path.getmtime(BK+'/fism.c'): subprocess.run(['gcc','-O3','-march=native','-fopenmp','-o',BK+'/fism',BK+'/fism.c','-lm'],check=True)
def cruza(f):
    # las parejas que no se han movido desde el estado inicial no se vuelven a mirar
    global R0
    if R0 is None and os.path.exists(RF): R0=subprocess.run([BK+'/fism',RF],capture_output=True,text=True).stdout.split('\n')
    if R0 is None: return subprocess.run([BK+'/fism',f],capture_output=True,text=True).stdout.split('\n')
    if f==RF: return R0
    L=subprocess.run([BK+'/fism',f,RF],capture_output=True,text=True).stdout.split('\n');C=set(L[0].split()[1:]);return [l for l in R0 if l and not (l.split()[0] in C or l.split()[1] in C)]+L[1:]
for st in sorted(os.listdir(f'{D}/out/{A}'),key=lambda s:(not s.startswith('inicial'),s)):
    if not st.endswith('.bin'): continue
    n=st[:-4];P=json.load(open(f'{D}/out/{A}/{n}.json'));R=cruza(f'{D}/out/{A}/{st}')
    par=list(range(len(P)));pg=list(range(len(P)))
    def fi(p,x):
        while p[x]!=x: p[x]=p[p[x]];x=p[x]
        return x
    E=[]
    for l in R:
        if not l: continue
        q=l.split();i,j,nx=int(q[0]),int(q[1]),int(q[2]);dep,ex,md=map(float,q[3:6]);pos=tuple(float(v)*1000 for v in q[6:9]);c=int(q[9]);E.append((i,j,nx,dep,ex,md,pos,c))
        if nx or md<=.0006: 
            par[fi(par,i)]=fi(par,j)
            if P[i]['o']==P[j]['o']: pg[fi(pg,i)]=fi(pg,j)
    # nombre de cada objeto
    comps=collections.defaultdict(list)
    for i,p in enumerate(P):
        if p['k']==2: continue
        comps[(p['obj'],p['o'],fi(pg,i))].append(i)
    name={};cnt=collections.Counter(k[0] for k in comps);num=collections.Counter()
    box=lambda L:([min(P[i]['a'][k] for i in L) for k in range(3)],[max(P[i]['z'][k] for i in L) for k in range(3)])
    for k,L in sorted(comps.items(),key=lambda t:(t[0][0],box(t[1])[0])):
        num[k[0]]+=1;m=k[0]+(f'#{num[k[0]]}' if cnt[k[0]]>1 else '')
        for i in L: name[i]=m
    X={}
    for i,j,nx,dep,ex,md,pos,c in E:
        a,b=name.get(i),name.get(j)
        if a is None or b is None or a==b: continue
        if P[i]['k'] or P[j]['k']: continue
        if nx and (dep>TH or (dep==0 and ex>.0015)) or c:
            k=tuple(sorted((a,b)));v=(dep,ex,pos,P[i]['mt'],P[j]['mt'],P[i]['loc'],P[j]['loc'],c,P[i]['b']==P[j]['b'] or P[i]['o']==P[j]['o'])
            if k not in X or v[0]>X[k][0]: X[k]=v
    print(f'== {A} · {n}: {len(P)} piezas, {len(name) and len(set(name.values()))} objetos')
    for k,v in sorted(X.items(),key=lambda t:-t[1][0]):
        w=just(*k) or auto(k,v) or ('cable en su clavija' if ('haz@' in k[0])!=('haz@' in k[1]) and (.0018<v[0]<.0021 and .0044<v[1]<.0057 or .0018<v[0]<.0040 and .0074<v[1]<.0095 and re.search('teslametro|fuente|sondaAx|tomaRed|osciloscopio2|generador',k[0]+k[1]) or .0010<v[0]<.0043 and .0055<v[1]<.0095 and re.search('teslaF|sondaH|soporteH|amplificador',k[0]+k[1]) or .0018<v[0]<.0024 and .0044<v[1]<.0078 and 'puntaS' in k[0]+k[1]) else None)
        if w:
            if V: print('   justificado:',k,f'{v[0]*1000:.1f} mm',w)
            continue
        key=k
        if key in seen and seen[key]>=v[0]-.0002: continue
        seen[key]=v[0];bad+=1
        print(f'   {"DENTRO " if v[7] and not v[0] else "CRUZA  "}{k[0]} × {k[1]}  prof {v[0]*1000:.2f} mm, tramo {v[1]*1000:.1f} mm, en ({v[2][0]:.0f}, {v[2][1]:.0f}, {v[2][2]:.0f}) mm  [{v[3]}·{v[5]} × {v[4]}·{v[6]}]')
    # vuelco: para cada conjunto sin la mesa, ¿cae su centro sobre la zona en que toca el tablero?
    pa=list(range(len(P)))
    for i,j,nx,dep,ex,md,pos,c in E:
        if (nx or md<=.0006) and P[i]['obj']!='MESA' and P[j]['obj']!='MESA': pa[fi(pa,i)]=fi(pa,j)
    gr=collections.defaultdict(list)
    for i,p in enumerate(P):
        if p['obj']!='MESA' and p['k']!=2: gr[fi(pa,i)].append(i)
    for r0,L in gr.items():
        t=[i for i in L if abs(P[i]['a'][1])<.0008]
        if not t or any(P[i]['a'][1]<-.004 for i in L): continue # colgado o sujeto con mordaza
        W=lambda i:np.prod([max(1e-4,P[i]['z'][k]-P[i]['a'][k]) for k in range(3)])
        vs=[(W(i),[(P[i]['a'][k]+P[i]['z'][k])/2 for k in range(3)]) for i in L if P[i]['k']==0 and not name[i].startswith('cableAt')]
        if not vs: continue
        w=sum(v[0] for v in vs);cx=sum(v[0]*v[1][0] for v in vs)/w;cz=sum(v[0]*v[1][2] for v in vs)/w;b=box(t)
        if not(b[0][0]-.001<cx<b[1][0]+.001 and b[0][2]-.001<cz<b[1][2]+.001):
            nm=sorted({name[i] for i in L})[:3];key=('V',tuple(nm))
            w=next((w for x,w in SUS if any(x.search(q) for q in {name[i] for i in L})),None)
            if w:
                if V: print('   sujeto por:',nm,w)
                continue
            if key in seen: continue
            seen[key]=1;bad+=1;print(f'   VUELCA {nm}: centro ({cx*1000:.0f}, {cz*1000:.0f}), apoyo x {b[0][0]*1000:.0f}…{b[1][0]*1000:.0f} z {b[0][2]*1000:.0f}…{b[1][2]*1000:.0f}')
    roots={fi(par,i) for i,p in enumerate(P) if p['obj']=='MESA'}
    fl=collections.defaultdict(list)
    for i,p in enumerate(P):
        if p['k']==2 or fi(par,i) in roots: continue
        fl[fi(par,i)].append(i)
    for r,L in sorted(fl.items(),key=lambda t:-len(t[1])):
        nm=sorted({name.get(i,'?') for i in L});b=box(L);w=next((w for x,w in SUS if any(x.search(q) for q in nm)),None)
        if w:
            if V: print('   sujeto por:',nm[:4],w)
            continue
        key=('F',tuple(nm))
        if key in seen: continue
        seen[key]=1;bad+=1
        print(f'   FLOTA  {", ".join(nm[:6])}{"…" if len(nm)>6 else ""}: {len(L)} piezas, x {b[0][0]*1000:.0f}…{b[1][0]*1000:.0f}, y {b[0][1]*1000:.1f}…{b[1][1]*1000:.1f}, z {b[0][2]*1000:.0f}…{b[1][2]*1000:.0f} [{P[L[0]]["mt"]}·{P[L[0]]["loc"]}]')
print('PENDIENTES',bad)
