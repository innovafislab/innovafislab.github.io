#!/usr/bin/env python3
"""La línea de autoría. Pone common/autoria.html justo antes de </body> en las apps publicadas que no la lleven (o la cambia por la de ahora). En la web del grupo no se ve: solo sale si la app se abre desde otra web. Las que se montan con build.py la heredan de la cola de app-amp-campo-magnetico.html; va en la misma línea que </body>, porque build.py cuenta las líneas de esa página. Uso: python3 autoria.py [carpeta de la web]"""
import re, sys, pathlib
W = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/w/webrepo'); A = (pathlib.Path(__file__).parent/'autoria.html').read_text(encoding='utf8').strip(); n = [0, 0, 0]
for p in sorted([*W.glob('app-*.html'), *W.glob('simulador-*.html'), W/'calibre.html', W/'multimetro.html']):
    b = p.read_bytes(); s = b.decode('utf8'); q = re.sub(r'<!--autoria-->.*?<!--/autoria-->', '', s, flags=re.S); i = q.rfind('</body>')
    if i < 0: n[2] += 1; print('sin </body>:', p.name); continue
    q = q[:i]+A+q[i:]
    if q != s: p.write_bytes(q.encode('utf8')); n[0] += 1
    else: n[1] += 1
print('puesta en', n[0], '· ya la tenían', n[1], '· sin sitio', n[2])
