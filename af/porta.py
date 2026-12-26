# porta.py <commit viejo> <commit nuevo> [--hazlo] app=página… : lleva a las fuentes los cambios que alguien ha hecho directamente en las páginas publicadas, para que al volver a montarlas no se pierdan. Los commits, de la web: el último que se publicó desde aquí y el de ahora (origin/main). Sin --hazlo solo dice a qué archivo iría cada cambio; «SIN SITIO» es lo que hay que poner a mano. Solo para el motor 2. WEB: dónde está la web
import subprocess,sys,difflib,os,glob,json
AF=os.path.dirname(os.path.abspath(__file__));W=os.environ.get('WEB') or os.path.join(AF,'..','..','webrepo')
a,b=sys.argv[1:3];do='--hazlo' in sys.argv;P=dict(x.split('=') for x in sys.argv[3:] if '=' in x)
ver=lambda c,p:subprocess.run(['git','-C',W,'show',c+':'+p],capture_output=True,text=True,check=True).stdout.split('\n')
FU={}
def lee(f):
    if f not in FU:FU[f]=open(f,encoding='utf8').read()
    return FU[f]
hechos={};mal=0
for app,pg in P.items():
    A,B=ver(a,pg+'.html'),ver(b,pg+'.html')
    cfg=json.load(open(AF+'/'+app+'/app.json'));M=set()
    for m in cfg.get('mods',[]):
        for x in(m['en'] if isinstance(m,dict) else [m]):M.add(AF+'/motor/'+x if os.path.exists(AF+'/motor/'+x) else AF+'/common/'+x)
    fs=[f for f in glob.glob(AF+'/'+app+'/*')+glob.glob(AF+'/motor/*')+sorted(m for m in M if '/common/' in m) if f.rsplit('.',1)[-1] in('js','html','css')]
    for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if t=='equal':continue
        # con contexto hasta que sea único
        o,n=A[i1:i2],B[j1:j2];k=('\n'.join(o),'\n'.join(n),A[i1-1] if i1 else '',A[i2] if i2<len(A) else '')
        if k in hechos:hechos[k].append(app);continue
        c0=0
        while True:
            oo='\n'.join(A[i1-c0:i1]+o);nn='\n'.join(A[i1-c0:i1]+n)
            H=[f for f in fs if oo in lee(f)] if oo else []
            if H and all(lee(f).count(oo)==1 for f in H):break
            c0+=1
            if c0>3:H=[];break
        hechos[k]=[app]
        if not H:mal+=1;print('SIN SITIO',app,i1,i2,'|',repr('\n'.join(o))[:200],'->',repr('\n'.join(n))[:200]);continue
        print(app,i1,'->',[os.path.relpath(f,AF) for f in H],len(o),'>',len(n))
        for f in H:FU[f]=lee(f).replace(oo,nn)
print('sin sitio:',mal)
if do:
    for f,s in FU.items():
        if s!=open(f,encoding='utf8').read():open(f,'w',encoding='utf8').write(s);print('escrito',os.path.relpath(f,AF))
