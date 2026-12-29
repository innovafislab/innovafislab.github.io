#!/usr/bin/env python3
"""python3 af/common/parche.py …: lleva a una página ya publicada los cambios hechos en las fuentes del taller, y nada más: parche.py página_de_partida página_de_salida archivo…  (archivos, desde taller/af). Cada trozo cambiado se busca, tal cual, en la página; tiene que estar una sola vez. Un archivo nuevo se escribe como nuevo:archivo:antes_de_qué_archivo."""
import sys,subprocess,difflib
W='/home/claude/w/webrepo/';T='/home/claude/w/taller/';ent,sal,*F=sys.argv[1:];p=open(W+ent,encoding='utf8').read().split('\n')
def busca(P,b):return [i for i in range(len(P)-len(b)+1) if P[i]==b[0] and P[i:i+len(b)]==b]
for f in F:
    if f.startswith('nuevo:'):
        _,n,an=f.split(':');L=open(T+'af/'+n,encoding='utf8').read().rstrip('\n').split('\n');a=open(T+'af/'+an,encoding='utf8').read().split('\n')
        old=subprocess.run(['git','-C',T,'show','HEAD:af/'+an],capture_output=True,text=True).stdout.split('\n');i=busca(p,[old[0]]);assert len(i)==1,(an,len(i));p[i[0]:i[0]]=L;print('nuevo',n,len(L),'líneas');continue
    old=subprocess.run(['git','-C',T,'show','HEAD:af/'+f],capture_output=True,text=True,check=True).stdout.rstrip('\n').split('\n');new=open(T+'af/'+f,encoding='utf8').read().rstrip('\n').split('\n');k=0
    for op,a0,a1,b0,b1 in reversed(difflib.SequenceMatcher(None,old,new,autojunk=False).get_opcodes()):
        if op=='equal':continue
        if op=='insert' and all(l.startswith('//@@FILE') for l in new[b0:b1]):continue
        c=0
        while True:  # líneas de alrededor hasta que el trozo sea único
            A=old[max(0,a0-c):a1+c];i=busca(p,A) if A else []
            if len(i)==1:break
            c+=1
            if c>6:raise SystemExit('%s: no encuentro el trozo de la línea %d (%d veces)'%(f,a0+1,len(i)))
        p[i[0]:i[0]+len(A)]=old[max(0,a0-c):a0]+[l for l in new[b0:b1] if not l.startswith('//@@FILE')]+old[a1:a1+c];k+=1
    print(f,k,'trozos')
open(W+sal,'w',encoding='utf8').write('\n'.join(p))
