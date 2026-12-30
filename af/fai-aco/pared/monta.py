# python3 af/fai-aco/pared/monta.py [n…] : monta las cinco propuestas de pared en _acoN.html (copias temporales de fai-aco; no toca la publicada)
import json,shutil,subprocess,sys
A='/home/claude/taller/af/';W='/home/claude/innovafislab.github.io/'
P={'1':('pizarraG(muroG(),dibHuygens,PZH)',None,'piz'),'2':('pizarraG(muroG(),dibColumpios,PZC)','pared/columpios.js','piz'),'3':('pizarraG(muroG(),dibMareas,PZT)','pared/mareas.js','piz'),'4':('laminaP(muroG(),pinArmo,PZA)','pared/armonografo.js','lam'),'5':('laminaP(muroG(),pinTorre,PZR)','pared/torre.js','lam')}
LI="li:()=>[[[-XV-.062,0,ZV-.02],[XV+.062,YV,.05]],[[-XV-.13,0,ZV-.13],[XV+.13,.07,ZV+.13]]]"
V={'piz':"KEYS.piz={dbl:PIZA.cerca};tocaM(PIZA.g,'piz');viste(PIZA,{p:[[.74,.42],[-.72,.46,.25]],k:[1.05,.36],r:[.55,.36],"+LI+"});",
   'lam':"KEYS.piz={tap(){PIZA.toca();invalidate()},des:0,dbl:PIZA.cerca};tocaM(PIZA.g,'piz');viste(PIZA,{p:[[.74,.72],[-.72,.76,.25]],k:[1.45,.45],r:[.55,.42],"+LI+"});"}
for n in sys.argv[1:] or P:
    d=A+'_aco'+n+'/';shutil.rmtree(d,ignore_errors=True);shutil.copytree(A+'fai-aco',d);o,f,t=P[n]
    c=json.load(open(d+'app.json',encoding='utf8'));c['file']='_aco'+n+'.html';json.dump(c,open(d+'app.json','w',encoding='utf8'),ensure_ascii=False)
    a=open(d+'a.js',encoding='utf8').read();k='//@@FILE muro.js\nconst PIZA=pizarraG(muroG(),dibHuygens,PZH);\n';assert a.count(k)==1
    a=a.replace(k,('//@@FILE pared/lamina.js\n' if t=='lam' else '')+'//@@FILE '+(f or 'muro.js')+'\nconst PIZA='+o+';\n');open(d+'a.js','w',encoding='utf8').write(a)
    s=open(d+'c.js',encoding='utf8').read();import re;m=re.search(r'^KEYS\.piz=.*$',s,re.M);s=s[:m.start()]+V[t]+s[m.end():]
    if t=='lam':
        q='let mv=pesasT(dt),re=false;';assert s.count(q)==1;s=s.replace(q,'let mv=pesasT(dt),re=PIZA.paso(dt);')
    open(d+'c.js','w',encoding='utf8').write(s)
    print(subprocess.run(['python3',A+'motor/build.py','_aco'+n,W+'_aco'+n+'.html'],cwd=A,capture_output=True,text=True).stdout.strip()[-80:]);shutil.rmtree(d)
