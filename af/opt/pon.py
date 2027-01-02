# pon.py página… [prueba] [con=carpeta/archivo.js,…] [desde=commit]
# Las páginas publicadas no salen de build.py tal cual: llevan cosas que las fuentes no tienen (el inglés, los textos). Por eso no se vuelven a montar: se toma la publicada y se le cambian los trozos que han cambiado.
#   1. Los módulos comunes por los de ahora: motor/trozos.js, motor/somc.js, common/emo_des.js y, en las páginas que lo piden (LUZ), motor/luz.js o common/fis_luz.js.
#   2. con=…: los cambios de esas fuentes desde el último commit de taller (o desde=…), línea a línea. Cada línea cambiada tiene que estar una sola vez en la página; si no, para y lo dice. Sin con=, mira solo la carpeta de la práctica: lo que tenga cambios sin subir.
# Con «prueba» escribe _p_app-….html, que git no ve; sin él, la página de verdad. Al acabar comprueba que los guiones están bien escritos.
import sys,json,subprocess,difflib,glob,os
W='/home/claude/w/webrepo/';T='/home/claude/w/taller/';AF=T+'af/'
MARCA='/* ================= %s ================= */'
ARR=MARCA%'arranque'+'\n'
MOD=[('motor/trozos.js',MARCA%'solo se vuelve a dibujar lo que cambia',"A.TZ=TZ})();"),
     ('motor/somc.js',MARCA%'la sombra de los cables',"return {abre,cierra,apunta,pon,vivo,mesa,L}})();"),
     ('common/emo_des.js',MARCA%'el doble clic solo acerca la vista',"const r=f(now);if(FPE&&!BAKE.busy){for(const b of FPE)b.mov=false;FPE=null}return r}}")]
LZI=MARCA%'luz calculada: sombras suaves y oclusión en cada vértice y en la mesa';LZF='if(G.includes(o)){b.mov=true;break}};'
# qué luz lleva cada página que no se queda con la suya: 'motor/luz.js' (la general) o 'common/fis_luz.js' (más ligera: eje, turno, grupo, cara). En luz.json
LUZ=json.load(open(AF+'opt/luz.json',encoding='utf8'))
lee=lambda f:open(f,encoding='utf8').read()
def carpetas():
    M={}
    for f in glob.glob(AF+'*/app.json'):
        a=json.load(open(f,encoding='utf8'));
        if a.get('motor')==2 and a.get('file'):M[a['file']]=os.path.basename(os.path.dirname(f))
    return M
def traslada(t,A,B,que=''):
    "lleva a t los cambios de A a B, línea a línea; cada una se busca con las de al lado si hace falta"
    A=A.split('\n');B=B.split('\n')
    for op,a0,a1,b0,b1 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if op=='equal':continue
        for c in range(0,7):
            i0=max(0,a0-c);i1=min(len(A),a1+c)
            if i0==i1:continue
            x='\n'.join(A[i0:i1]);n=t.count(x)
            if n==1:break
            if n==0 and c>0:n=0;break
        if n!=1:sys.exit('NO ENCAJA %s, línea %d: está %d veces: %s'%(que,a0+1,n,'\n'.join(A[a0:a1])[:140]))
        t=t.replace(x,'\n'.join(A[i0:a0]+B[b0:b1]+A[a1:i1]))
    return t
def antes(f,c):
    r=subprocess.run(['git','-C',T,'show',c+':af/'+f],capture_output=True,text=True);return r.stdout if r.returncode==0 else None
def cambia(p,a,b,s,f):
    i=p.index(a);j=p.index(b,i)+len(b);u=s.index(a);v=s.index(b,u)+len(b);return p[:i]+s[u:v]+p[j:]
def pagina(pg,con=None,desde='HEAD'):
    p=subprocess.run(['git','-C',W,'show','HEAD:'+pg],capture_output=True,text=True,check=True).stdout
    if p.count(ARR)!=1:sys.exit(pg+': no es del motor 2')
    for f,a,b in MOD:
        if a in p:p=cambia(p,a,b,lee(AF+f),f)
    if pg in LUZ and LZI in p:
        s=lee(AF+LUZ[pg]);i=p.index(LZI);j=p.index(LZF,i)+len(LZF);u=s.index(LZI);v=s.index(LZF,u)+len(LZF);p=p[:i]+s[u:v]+p[j:]
    for q in json.load(open(AF+'opt/pendientes.json',encoding='utf8')).get(pg,[]):
        if q[1] in p:continue
        if p.count(q[0])!=1:sys.exit(pg+': pendiente que no encaja: '+q[0][:90])
        p=p.replace(q[0],q[1])
    if con is None:
        k=carpetas().get(pg);con=[x[3:].strip().strip('"')[3:] for x in subprocess.run(['git','-C',T,'status','--porcelain','--','af/'+k],capture_output=True,text=True).stdout.split('\n') if x[:2].strip()=='M'] if k else []
        con=[f for f in con if f.endswith(('.js','.html')) and '/' in f]
    for f in con:
        a=antes(f,desde);b=lee(AF+f)
        if a is None:sys.exit(f+' no estaba en '+desde)
        # lo que entra con //@@FILE lleva su propia marca: aquí solo el texto
        if a!=b:p=traslada(p,a,b,f)
    return p,con
def guiones(f):
    r=subprocess.run(['node',AF+'opt/chkjs.js',f],capture_output=True,text=True).stdout.strip();return r
if __name__=='__main__':
    PR='prueba' in sys.argv;op={a.split('=')[0]:a.split('=',1)[1] for a in sys.argv[1:] if '=' in a};con=op['con'].split(',') if op.get('con') else None;mal=0
    for pg in [a for a in sys.argv[1:] if a.endswith('.html')]:
        p,c=pagina(pg,con,op.get('desde','HEAD'));f=W+('_p_' if PR else '')+pg;open(f,'w',encoding='utf8').write(p);r=guiones(f);mal|='MAL' in r;print(pg,len(p)//1024,'kB',('con '+', '.join(c)) if c else '',r)
    sys.exit(1 if mal else 0)
