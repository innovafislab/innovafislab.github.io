# en_trae.py [commit] app=página… : trae a las fuentes el inglés que se ha puesto directamente en una página publicada, para que al volver a montarla no se pierda (motor 2). commit, de la web: por defecto, origin/main. Escribe <app>/guia_en.html, la guía inglesa, y <app>/en.js, sus textos; con esos dos archivos, motor/build.py pone el selector ES | EN (motor/lng.js) y traduce la ayuda y los rótulos de la mesa. Lo que además haya cambiado en el código de la práctica (una pantalla con letreros) lo dice, y se lleva con porta.py o a mano. WEB: dónde está la web
import subprocess,sys,os,json
AF=os.path.dirname(os.path.abspath(__file__));W=os.environ.get('WEB') or os.path.join(AF,'..','..','webrepo')
C=next((x for x in sys.argv[1:] if '=' not in x),'origin/main');P=dict(x.split('=') for x in sys.argv[1:] if '=' in x)
dic=lambda s:(lambda i:(lambda r:(r[0],s[i+r[1]:]))(json.JSONDecoder().raw_decode(s[i:])))(s.index('D={')+2) # el diccionario común y lo que va detrás de él
mot=open(AF+'/motor/lng.js',encoding='utf8').read().rstrip('\n').split('\n') if os.path.exists(AF+'/motor/lng.js') else None
for a,p in P.items():
    L=subprocess.run(['git','-C',W,'show',C+':'+p+'.html'],capture_output=True,text=True,check=True).stdout.split('\n')
    if '<template id="guiaEN">' not in L:print(a,'no está en inglés');continue
    i=L.index('<template id="guiaEN">');j=L.index('</template>',i);m=next(k for k,l in enumerate(L) if l.startswith('/* ================= español o inglés'));e=next(k for k in range(m,m+60) if L[k].startswith(' const L={en:'));n=max(k for k in range(e,e+12) if L[k].startswith('LNG.mas('))
    eng=L[m:e+1];X=[]
    if mot:
        d=next(k for k,l in enumerate(eng) if l.startswith('const LNG='));D,r=dic(eng[d]);D0,r0=dic(mot[d]);X={k:v for k,v in D.items() if D0.get(k)!=v}
        if r!=r0 or len(eng)!=len(mot) or [l for k,l in enumerate(eng) if k!=d]!=[l for k,l in enumerate(mot) if k!=d]:print(a,'OJO: el motor de idiomas de esa página no es el de motor/lng.js: míralo antes de montar')
    open(f'{AF}/{a}/guia_en.html','w',encoding='utf8').write('\n'.join(L[i:j+1])+'\n')
    open(f'{AF}/{a}/en.js','w',encoding='utf8').write('// Los textos de esta práctica en inglés: español → inglés (motor/lng.js)\n'+('LNG.mas('+json.dumps(X,ensure_ascii=False)+');\n' if X else '')+'\n'.join(L[e+1:n+1])+'\n')
    print(a,'guía',j-i-1,'líneas; textos',sum(len(json.JSONDecoder().raw_decode(l[8:])[0]) for l in L[e+1:n+1] if l.startswith('LNG.mas(')),'; del común, distintos o nuevos:',X or 'ninguno')
