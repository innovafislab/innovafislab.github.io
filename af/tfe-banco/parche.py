#!/usr/bin/env python3
"""parche.py página fuente… : lleva a una página publicada los cambios de sus fuentes (HEAD → lo que hay en el disco), trozo a trozo, sin volver a montarla.
Las líneas de la página son las de las fuentes: cada trozo cambiado se busca con las líneas de alrededor y tiene que salir una sola vez."""
import sys,subprocess,difflib,pathlib
pg=pathlib.Path(sys.argv[1]);P=pg.read_text(encoding='utf8').split('\n');n=0
R=subprocess.run(['git','rev-parse','--show-toplevel'],capture_output=True,text=True,cwd=pathlib.Path(sys.argv[2]).parent).stdout.strip()
def busca(L):
    k=len(L);return [i for i in range(len(P)-k+1) if P[i]==L[0] and P[i:i+k]==L]
for f in sys.argv[2:]:
    q=pathlib.Path(f).resolve();rel=q.relative_to(R)
    a=subprocess.run(['git','show','HEAD:'+str(rel)],capture_output=True,text=True,cwd=R).stdout.split('\n');b=q.read_text(encoding='utf8').split('\n')
    for t,i0,i1,j0,j1 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if t=='equal':continue
        for c in range(0,6):
            x0=max(0,i0-c);x1=min(len(a),i1+c);old=a[x0:x1]
            if not old:continue
            h=busca(old)
            if len(h)==1:
                P[h[0]:h[0]+len(old)]=a[x0:i0]+b[j0:j1]+a[i1:x1];n+=1;break
        else:raise SystemExit(f'{f}: el trozo de la línea {i0+1} no está una sola vez en {pg.name}')
pg.write_text('\n'.join(P),encoding='utf8');print(pg.name,n,'trozos')
