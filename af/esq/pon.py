# python3 af/esq/pon.py módulo página salida: en una página ya publicada cambia solo «El experimento» (texto y dibujo, en los dos idiomas) y lo que mueve el dibujo. Se puede repetir
# módulo, el de af/esq (fis_hoo…); lo que mueve el dibujo es dib.js, en la carpeta de la práctica. En las fuentes entra con «//@@FILE dib.js» en c.js; aquí, delante de LNG.ini(), entre /*dib-ini*/ y /*dib-fin*/
import sys,os,re,importlib
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);import esq
def lee(p):return open(p,encoding='utf8').read()
def junta(p,d):
    o=[]
    for l in lee(p).rstrip('\n').split('\n'):
        m=re.match(r'^//@@FILE (\S+)\s*$',l)
        if m:o.append(junta(next(q for q in (d+m.group(1),H+'/../common/'+m.group(1)) if os.path.exists(q)),d))
        else:o.append(l)
    return '\n'.join(o)
def pon(mod,s):
    m=importlib.import_module(mod.replace('-','_'));d='%s/../%s/'%(H,m.CAR);v=[]
    for en in (0,1):
        b=esq.bloque(m,en)
        for n,fn in m.DIB.items():b=b.replace('//@@FILE esq%s%s.html\n'%('_'+n if n else '','_en' if en else ''),fn(en))
        assert '@@FILE' not in b;v.append(b)
    p=[(x.start(),x.end()) for x in re.finditer(re.escape(esq.INI)+r'.*?'+re.escape(esq.FIN)+'\n?',s,flags=re.S)];assert len(p)==2,len(p)
    s=s[:p[0][0]]+v[0]+s[p[0][1]:p[1][0]]+v[1]+s[p[1][1]:]
    otro=[f for f in sorted(os.listdir(d)) if f.endswith('.js') and f!='dib.js' and lee(d+f).startswith('/*dib-ini*/')]
    if otro and not os.path.exists(d+'dib.js'): # lo que mueve el dibujo va en otro archivo, dentro de c.js (sdb.js, en Stefan-Boltzmann): se cambia en su sitio
        assert len(otro)==1 and len(re.findall(r'/\*dib-ini\*/',s))==1,otro;q=junta(d+otro[0],d);q=q[:q.index('/*dib-fin*/')+len('/*dib-fin*/')];q=q if 'LNGU' in s else q.replace('LNGU','LNG');s=re.sub(r'/\*dib-ini\*/.*?/\*dib-fin\*/',lambda _:q,s,flags=re.S);return s
    if not os.path.exists(d+'dib.js') and '/*dib-ini*/' in s:return s # lo que mueve el dibujo está en otra carpeta (Franck-Hertz de neón, en cua-fra/fhz.js): no se toca. Quitarlo dejó esa práctica sin abrir
    s=re.sub(r'/\*dib-ini\*/.*?/\*dib-fin\*/\n','',s,flags=re.S)
    if os.path.exists(d+'dib.js'):
        q=[x.start() for x in re.finditer(r'^.*\bLNG\.ini\(\);',s,flags=re.M) if not s[x.start():x.end()].lstrip().startswith('//')];assert len(q)==1,len(q)
        s=s[:q[0]]+'/*dib-ini*/'+junta(d+'dib.js',d).rstrip()+'/*dib-fin*/\n'+s[q[0]:]
    return s
if __name__=='__main__':
    s=pon(sys.argv[1],lee(sys.argv[2]));open(sys.argv[3],'w',encoding='utf8').write(s)
