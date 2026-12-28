# cambia.py [go] archivo…: aplica los cambios de texto de cada archivo (lista C) en las fuentes (af/) y en las páginas publicadas
# C=[(es viejo, es nuevo, en viejo, en nuevo[, 'solo': prefijo de carpetas o páginas])]. {V_R} es <i>V</i><sub>R</sub>; {R}, <i>R</i>; {ΔV_1}, Δ<i>V</i><sub>1</sub>
import re,sys,glob,os,importlib.util
go=sys.argv[1]=='go'; A=sys.argv[2 if go else 1:]
W='/home/claude/innovafislab.github.io/'; T='/home/claude/taller/af/'
FU=[f for f in glob.glob(T+'*/*.js') if not re.search(r'/(t|tfe-banco|emo-banco|motor|lib)/',f)]+[f for f in glob.glob(T+'*/*.html') if re.search(r'/(guia|guia_en|css)\.html$',f)]
PA=glob.glob(W+'app-*.html')
CF={f:open(f,encoding='utf8').read() for f in FU+PA}; OR=dict(CF)
def H(s): return re.sub(r'\{(Δ?)([^{}_]+)(?:_([^{}]+))?\}',lambda m:m[1]+'<i>'+m[2]+'</i>'+('<sub>'+m[3]+'</sub>' if m[3] else ''),s)
SY=re.compile(r'(?:Δ)?<i>[^<]+</i>(?:<sub>[^<]+</sub>)?')
ID=r"'\+[A-Za-z_$][\w$]*(?:\([^()]*\))?\+'|\$\{[^{}]+\}|\" ?\+[A-Za-z_$][\w$]*(?:\([^()]*\))?\+ ?\""
def patr(o):
    p='';i=0;g=[]
    for m in SY.finditer(o):
        p+=re.escape(o[i:m.start()])+'('+re.escape(m[0])+'|'+ID+')'; g.append(m[0]); i=m.end()
    return re.compile(p+re.escape(o[i:])),g
def pon(t,o,n):
    P,g=patr(o); k=0
    def f(m):
        nonlocal k; k+=1; q=dict((a,b) for a,b in zip(g,m.groups()) if b!=a)
        r=n
        for a,b in sorted(q.items(),key=lambda x:-len(x[0])): r=re.sub(re.escape(a)+r'(?!<sub>)',lambda _:b,r)
        if q and any(b.startswith("'") for b in q.values()): r=r.replace("'+'","")  # dos símbolos seguidos
        return r
    return P.sub(f,t),k
mal=0
for a in A:
    s=importlib.util.spec_from_file_location('c',a); M=importlib.util.module_from_spec(s); s.loader.exec_module(M)
    for c in M.C:
        eo,en,io,inn=[H(x) if x else None for x in c[:4]]; solo=c[4] if len(c)>4 else None
        fu={};pa={};fi={};pi={}
        for f in CF:
            b=os.path.relpath(f,T) if f.startswith(T) else os.path.basename(f)
            if solo and not any(b.startswith(x) for x in solo.split()): continue
            t=CF[f]
            if eo:
                t,k=pon(t,eo,en)
                if k: (pa if f.startswith(W) else fu)[b]=k
            if io:
                t2,k=pon(t,io,inn)
                if k and (k and (b in pa or b in fu or not eo or os.path.basename(b) in('en.js','guia_en.html'))): t=t2; (pi if f.startswith(W) else fi)[b]=k
            CF[f]=t
        av=[]
        if eo and not fu: av.append('ES no está en las fuentes')
        if eo and not pa: av.append('ES no está en las páginas')
        if io and not fi: av.append('EN no está en las fuentes')
        if io and not pi: av.append('EN no está en las páginas')
        if eo and io and set(pa)!=set(pi): av.append('páginas distintas en ES y EN: '+str(set(pa)^set(pi)))
        if eo and set(k for k,v in pa.items() if v<2 and False): av.append('?')
        mal+=len(av)>0
        print(('!! ' if av else 'ok ')+(c[0] or c[2])[:60],'|',' '.join(f'{k}:{v}' for k,v in fu.items()),'|',' '.join(f'{k[4:-5]}:{v}' for k,v in pa.items()),'| en',sum(fi.values()),sum(pi.values()),('  <<< '+'; '.join(av)) if av else '')
print('cambios con aviso:',mal)
if go:
    n=0
    for f in CF:
        if CF[f]!=OR[f]: open(f,'w',encoding='utf8').write(CF[f]); n+=1
    print('archivos escritos:',n)
