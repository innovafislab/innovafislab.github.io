#!/usr/bin/env python3
"""python3 common/ley.py < filas : la lista de símbolos que va debajo de una ecuación en el Fundamento de la guía, en los dos idiomas. Una fila por renglón, «TeX|español|inglés». Con un * delante, el símbolo es el objetivo de la práctica; con «*p1,p2*», «*pp pp1*»…, solo en esas partes. Si el TeX cambia con el idioma, «V_{\\text{salida}}~V_{\\text{out}}». Dentro del texto, los símbolos van entre dólares: $V_R$. LEY='pp pp2' pone una clase a la lista entera. Con más de cinco filas, dos columnas si caben.
El ancho de cada símbolo está medido en ley_anchos.json; el de uno nuevo se calcula, y node t/ley.js página.html dice si alguno se descoloca (--ls, en el estilo de la lista)."""
import re,sys,os,json
H=os.path.dirname(os.path.abspath(__file__));AN=json.load(open(H+'/ley_anchos.json',encoding='utf8'))
GR={'alpha':'α','beta':'β','gamma':'γ','Gamma':'Γ','delta':'δ','Delta':'Δ','varepsilon':'ε','epsilon':'ε','lambda':'λ','mu':'μ','nu':'ν','rho':'ρ','sigma':'σ','tau':'τ','phi':'ϕ','varphi':'φ','Phi':'Φ','omega':'ω','Omega':'Ω','theta':'θ','xi':'ξ','kappa':'κ','psi':'ψ','infty':'∞'}
def pla(t):
    # texto de reserva, por si KaTeX no llega a cargarse: letras en cursiva, subíndices y superíndices
    o='';i=0
    def grupo(i):
        while i<len(t) and t[i]==' ': i+=1
        if i<len(t) and t[i]=='{':
            d=1;j=i+1
            while d: d+={'{':1,'}':-1}.get(t[j],0);j+=1
            return t[i+1:j-1],j
        if t[i]=='\\':
            m=re.match(r'\\[a-zA-Z]+',t[i:]);return m.group(0),i+m.end()
        return t[i],i+1
    while i<len(t):
        c=t[i]
        if c in '_^':
            g,i=grupo(i+1);k='sub' if c=='_' else 'sup'
            o+='<%s>%s</%s>'%(k,re.sub(r'</?i>','',pla(g)),k);continue
        if c=='\\':
            m=re.match(r'\\([a-zA-Z]+|.)',t[i:]);n=m.group(1);i+=m.end()
            if n in GR: o+=('<i>%s</i>' if n!='Delta' and n!='infty' and n!='Gamma' and n!='Omega' and n!='Phi' else '%s')%GR[n]
            elif n in('mathrm','text','mathit','operatorname'): g,i=grupo(i);o+=g if n!='mathit' else '<i>%s</i>'%g
            elif n in('bar','overline'): g,i=grupo(i);o+=pla(g)+'\u0304'
            elif n=='!': pass
            elif n in(',',';',' ','quad'): o+=' '
            elif n=='pi': o+='π'
            elif n=='ldots': o+='…'
            else: raise SystemExit('no sé poner \\'+n+' de '+t)
            continue
        if c=='{': g,i=grupo(i);o+=pla(g);continue
        if c==' ': i+=1;continue
        if c=="'": o+='′'
        elif c.isalpha(): o+='<i>%s</i>'%c
        else: o+=c
        i+=1
    return o.replace('</i><i>','')
def marca(h):
    # por cada letra que se ve, si va en un subíndice o un superíndice
    d=0;o=[]
    for m in re.finditer(r'<(/?)(\w+)>|([^<])',h):
        if m.group(3): o.append(d>0) if not m.group(3).isspace() and m.group(3)!='\u0304' else None
        elif m.group(2) in('sub','sup'): d+=-1 if m.group(1) else 1
    return o
def mat(s): return re.sub(r'\$([^$]+)\$',lambda m:pla(m.group(1)),s)
def lista(L,k,cl=''):
    # k: 0, español; 1, inglés
    F=[];T=[]
    for f in L:
        ob='';m=re.match(r'\*(?:([\w ,]+)\*)?',f)
        if m: ob=m.group(1) or '*';f=f[m.end():]
        t,es,en=[x.strip() for x in f.rsplit('|',2)];d=mat((es,en)[k])
        if '~' in t: t=t.split('~')[k]
        T.append(t)
        if ob: d+=''.join(' <b%s>(%s)</b>'%('' if c=='*' else ' class="%s"'%c,('objetivo de la práctica','aim of the experiment')[k]) for c in ob.split(','))
        F.append('<div%s><dt class="eq" data-tex="%s">%s</dt><dd>%s</dd></div>'%('',t.replace('&','&amp;').replace('"','&quot;').replace('<','&lt;'),pla(t),d))
    an=lambda t:sum(.42 if q else .66 for q in marca(pla(t)))*1.21+.35
    import math;w=math.ceil(20*max(AN.get(t,an(t)) for t in T)+.6)/20;st=' style="--ls:%sem"'%(('%.2f'%w).rstrip('0')) if w>2 else ''
    c=' '.join(x for x in ['ley','c2' if len(L)>5 else '',cl] if x)
    return '<dl class="%s"%s>%s</dl>'%(c,st,''.join(F))
if __name__=='__main__':
    L=[x.strip() for x in sys.stdin.read().strip().split('\n') if x.strip()]
    for k in(0,1): print(lista(L,k,os.environ.get('LEY','')),end='\n\n')
