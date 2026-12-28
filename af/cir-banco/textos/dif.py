# dif.py viejo.json nuevo.json página… : textos que han cambiado, en los dos idiomas (por orden), y avisos
import json,sys,re
A=json.load(open(sys.argv[1]));B=json.load(open(sys.argv[2])); corto='-c' in sys.argv
for p in [x for x in sys.argv[3:] if x!='-c']:
    p='app-'+p if not p.startswith('app-') else p; a,b=A[p],B[p]; print('##',p,len(a['es']),len(b['es']),len(b['en']))
    if len(a['es'])!=len(b['es']): print('   !! distinto número de textos')
    n=0;S=set()
    for x,y,u,v in zip(a['es'],b['es'],a['en'],b['en']):
        if x!=y or u!=v:
            n+=1; k=y['d'][:90]
            if (x!=y)!=(u!=v): print('   ?? solo un idioma:',y['t'],'|',y['d'][:110],'|',v['d'][:110])
            if corto or k in S: continue
            S.add(k); print(f"  [{y['a']}] {y['t']} ({len(y['d'])}): {y['d']}\n      EN ({len(v['d'])}) {v['t']}: {v['d']}")
    print('   cambiados:',n)
