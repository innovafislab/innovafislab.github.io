# mate_web.py [--hazlo] [práctica…]: pone la mesa mate en las páginas publicadas, sin volver a montarlas: solo entra fis_mate.js y su llamada. Sin --hazlo, las deja como _m-<práctica>.html para mirarlas
import re,sys,json,pathlib
W=pathlib.Path('/home/claude/w/webrepo');A=pathlib.Path('/home/claude/w/taller/af');J=(A/'common/fis_mate.js').read_text(encoding='utf8').rstrip('\n')
L='rot vac vis dar arq ten den mod ond fis-arq fis-cai fis-pla fis-new fis-hoo fis-pen fai-hoo fai-pen fai-aco'.split()
q=[a for a in sys.argv[1:] if not a.startswith('-')] or L
for a in q:
    F=json.loads((A/a/'app.json').read_text(encoding='utf8'))['file'];s=(W/F).read_text(encoding='utf8');assert 'const mate=' not in s,(a,'ya la lleva')
    m=[l for l in s.split('\n') if re.search(r'(?<![\w.])(salaH|sala|pared)\(\{(az|k)',l) and not l.startswith(('const sala=','const pared=','const salaH=','//'))]
    assert len(m)==1,(a,[x[:80] for x in m]);l=m[0];c=re.search(r'(?<![\w.])(salaH|sala|pared)\(\{[^;\n]*\}\);',l).group(0)
    n=J+'\n'+l.replace(c,c+'mate();',1);assert s.count(l)==1;t=s.replace(l,n)
    if a=='fis-arq':
        o="['uniform float uFb;','uniform float uFb;vec3 mesaL(float y){return uBn*1.031+vec3(.346,.260,.166)*pow(clamp(1.-abs(y),0.,1.),3.5);}']";assert t.count(o)==1
        t=t.replace(o,"['uniform float uFb;',`uniform float uFb;vec3 mesaL(float y){return uBn*1.031+vec3(${(MESA.esp||[.346,.260,.166]).join(',')})*pow(clamp(1.-abs(y),0.,1.),3.5);}`]")
    assert "vec3(${o.mu||'.55,.515,.445'})" in t or 'vec3(.55,.515,.445)' in t,a
    d=W/(F if '--hazlo' in sys.argv else '_m-%s.html'%a);d.write_text(t,encoding='utf8');print(a,F,len(s),'->',len(t),c[:60])
