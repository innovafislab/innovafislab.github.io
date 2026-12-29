# python3 af/esq/monta.py carpeta… : monta la práctica desde el taller a su página de la web y le pone al dibujo de la guía las marcas /*dib-ini*/ … /*dib-fin*/ con las que lo cambia esq/pon.py (sin ellas, pon.py lo pondría dos veces)
import subprocess,json,sys,re,os
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';W='/home/claude/w/webrepo/';sys.path.insert(0,A+'esq')
def lee(p):return open(p,encoding='utf8').read()
def junta(p,d):
    o=[]
    for l in lee(p).rstrip('\n').split('\n'):
        m=re.match(r'^//@@FILE (\S+)\s*$',l)
        if m:o.append(junta(next(q for q in (d+m.group(1),A+'common/'+m.group(1)) if os.path.exists(q)),d))
        else:o.append(l)
    return '\n'.join(o)
for k in sys.argv[1:]:
    c=json.load(open(A+k+'/app.json'));f=c['file'];b='emo_build.py' if k.startswith('emo-') and not any(isinstance(m,dict) for m in c.get('mods',[])) else 'build.py'
    subprocess.run(['python3','common/'+b,k],cwd=A,check=True,stdout=subprocess.DEVNULL);s=lee(W+f);n='sin dibujo'
    if os.path.exists(A+k+'/dib.js'):
        t=junta(A+k+'/dib.js',A+k+'/').rstrip();q=s.count(t);assert q==1,(k,'el dibujo sale',q)
        s=s.replace(t,'/*dib-ini*/'+t+'/*dib-fin*/');open(W+f,'w',encoding='utf8').write(s);n='dibujo marcado'
        assert len(re.findall(r'/\*dib-ini\*/.*?/\*dib-fin\*/\n',s,re.S))==1
    print(k,f,len(s),n)
