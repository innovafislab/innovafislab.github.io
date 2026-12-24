#!/usr/bin/env python3
# Nombres declarados dos veces en el cierre de una página (function, const, let, class): la segunda función pisa a la primera sin avisar.
# Uso: python3 emo-banco/dupf.py pagina.html…
import re,sys
def nivel0(js):
    # deja solo lo que está fuera de llaves dentro del cierre (nivel 1), sin cadenas ni comentarios
    out=[];i=0;n=len(js);d=0;pila=[]
    prev=''
    while i<n:
        c=js[i]
        if c=='/' and js[i:i+2]=='//':
            i=js.find('\n',i); i=n if i<0 else i; continue
        if c=='/' and js[i:i+2]=='/*':
            i=js.find('*/',i)+2; continue
        if c in '"\'':
            j=i+1
            while js[j]!=c:
                j+=2 if js[j]=='\\' else 1
            i=j+1; prev='a'; continue
        if c=='`':
            j=i+1;p=0
            while True:
                if js[j]=='\\': j+=2; continue
                if js[j:j+2]=='${': p+=1; j+=2; continue
                if p and js[j]=='{': p+=1
                if p and js[j]=='}': p-=1
                if not p and js[j]=='`' : break
                j+=1
            i=j+1; prev='a'; continue
        if c=='/' and (prev in '(,=:[!&|?{};+-*%<>~^' or re.search(r'(return|typeof|case)\s*$',''.join(out[-12:]))):
            j=i+1;cl=False
            while js[j]!='/' or cl:
                if js[j]=='\\': j+=2; continue
                if js[j]=='[': cl=True
                if js[j]==']': cl=False
                j+=1
            i=j+1
            while js[i].isalpha(): i+=1
            prev='a'; continue
        if c in '{([': d+=1; pila.append(c)
        if c in '})]': d-=1; pila and pila.pop()
        if d<=PROF or (c in '{([' and d==PROF+1): out.append(c)
        elif c=='\n': out.append(c)
        if not c.isspace(): prev=c
        i+=1
    return ''.join(out)
mal=0
for f in sys.argv[1:]:
    s=open(f).read()
    js=max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len)
    PROF=1
    t=nivel0(js)
    v={}
    for m in re.finditer(r'\bfunction\s*\*?\s*([A-Za-z_$][\w$]*)|\bclass\s+([A-Za-z_$][\w$]*)',t):
        v.setdefault(m[1] or m[2],[]).append(js.count('\n',0,0)+t.count('\n',0,m.start())+1)
    for m in re.finditer(r'\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)',t): v.setdefault(m[1],[]).append(t.count('\n',0,m.start())+1)
    r={k:l for k,l in v.items() if len(l)>1}
    print(f.split('/')[-1],len(v),'nombres;', 'repetidos: '+str(r) if r else 'ninguno repetido'); mal+=len(r)
sys.exit(1 if mal else 0)
