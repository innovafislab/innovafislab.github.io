# lee.py página… : textos de ayuda en español; solo las frases que no se han leído ya (vistas.json), con números y colores igualados
import json,sys,os,re
Q=json.load(open('/tmp/ay/todo.json'));V='/tmp/ay/vistas.json';S=set(json.load(open(V))) if os.path.exists(V) else set()
COL=r'\b(marrón|negro|negra|rojo|roja|naranja|amarillo|amarilla|verde|azul|violeta|gris|blanco|blanca|dorado|plata)\b'
def nor(f): return re.sub(r'R[1-9]\b','R#',re.sub(COL,'C',re.sub(r'[\d][\d.,  ]*','#',f.lower())))
def parte(d): return [x for x in re.split(r'(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«Δμ\d])',d) if x.strip()]
for p in sys.argv[1:]:
    p='app-'+p; r=Q.get(p)
    if not r: print('FALTA',p); continue
    print('##',p,len(r['es'])); n=0
    for q in r['es']:
        if not q['d'].strip(): continue
        F=parte(q['d']); new=[f for f in F if nor(f) not in S]
        if not new: n+=1; continue
        for f in F: S.add(nor(f))
        # si solo alguna frase es nueva, lo ya leído va entre […]
        out=[]; 
        for f in F: out.append(f if f in new else '[…]')
        s=re.sub(r'(\[…\] ?)+','[…] ',' '.join(out)).strip()
        print(f"[{q['a']}] {q['t']}: {s}")
    print('   (ya leídos:',n,')')
json.dump(sorted(S),open(V,'w'),ensure_ascii=False)
