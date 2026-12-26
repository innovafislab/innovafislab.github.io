# mueble_va_web.py [--hazlo] práctica… : pone mueble_va.js (el mueble gris cálido con cajones) en páginas ya publicadas del motor 2, sin volver a montarlas: entra donde lo dejaría el montaje, al final de mods. Sin --hazlo, las deja como _n-<práctica>.html para mirarlas
import re,sys,json,pathlib
W=pathlib.Path('/home/claude/w/webrepo');A=pathlib.Path(__file__).resolve().parent.parent;C=A/'common'
L=[]
for l in (C/'mueble_va.js').read_text(encoding='utf8').rstrip('\n').split('\n'):
    m=re.match(r'^//@@FILE (\S+)\s*$',l);L+=(C/m.group(1)).read_text(encoding='utf8').rstrip('\n').split('\n') if m else [l]
T='\n'.join(L)
for a in [q for q in sys.argv[1:] if not q.startswith('-')]:
    F=json.loads((A/a/'app.json').read_text(encoding='utf8'))['file'].split('?')[0];s=(W/F).read_text(encoding='utf8')
    if 'const cajones=' in s: print(a,'ya lleva cajones: no se toca');continue
    p='\n'+[l for l in (A/a/'a.js').read_text(encoding='utf8').split('\n') if l.strip()][0]+'\n';assert s.count(p)==1,(a,s.count(p))
    d=W/(F if '--hazlo' in sys.argv else '_n-%s.html'%a);d.write_text(s.replace(p,'\n'+T+p),encoding='utf8');print(a,F,len(s),'->',d.stat().st_size)
