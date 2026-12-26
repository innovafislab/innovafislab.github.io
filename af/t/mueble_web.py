# mueble_web.py [--hazlo] [práctica…]: el mueble gris cálido en las páginas publicadas de Mecánica y FAI que enseñan la mesa por delante
import sys,json,pathlib
W=pathlib.Path('/home/claude/w/webrepo');A=pathlib.Path('/home/claude/w/taller/af');M=(A/'common/mueble_mate.js').read_text(encoding='utf8').rstrip('\n');C=(A/'common/fai_mueble.js').read_text(encoding='utf8').rstrip('\n')
q=[a for a in sys.argv[1:] if not a.startswith('-')] or 'mec-ang mec-gir mec-ste mec-poh fai-cue fai-poh fai-rlc'.split()
for a in q:
    F=json.loads((A/a/'app.json').read_text(encoding='utf8'))['file'];s=(W/F).read_text(encoding='utf8');assert 'const muebleMate=' not in s,a
    k='/* ================= cámara ================= */\nconst PM=()=>matchMedia(';assert s.count(k)==1,(a,s.count(k))
    if 'const cajones=' in s:
        assert s.count('\ncajones();\n')==1,a;t=s.replace('\ncajones();\n','\n'+M+'\nmuebleMate();\n')
    else: t=s.replace(k,C+'\n'+M+'\nmuebleMate();\n'+k)
    d=W/(F if '--hazlo' in sys.argv else '_m-%s.html'%a);d.write_text(t,encoding='utf8');print(a,F,len(s),'->',len(t))
