#!/usr/bin/env python3
"""Tabla de reflejos del aluminio del carril y del carrito (common/fis_new_al.js). Uso: python3 tabla.py [muestras] [carpeta de trabajo]
1) escena.js saca el contorno de los perfiles de fis_new.js; 2) al.c sigue la luz del laboratorio (la de fis_env.js, en luz.raw) hasta cada punto del contorno, visto desde cada dirección; 3) aquí se guarda como dos imágenes. Los parámetros, en al.json."""
import json, subprocess, sys, pathlib, base64, io
import numpy as np
from PIL import Image
D = pathlib.Path(__file__).parent; n = sys.argv[1] if len(sys.argv) > 1 else '1024'; T = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else '/tmp/al'); T.mkdir(exist_ok=True)
J = json.loads((D/'al.json').read_text()); P, F = J['P'], J['F']
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-o', str(T/'al'), str(D/'al.c'), '-lm', '-lpthread'], check=True)
# la luz del laboratorio, de la página: la misma imagen que usa el motor para los reflejos
import re
t = (D.parent.parent/'common'/'fis_env.js').read_text(encoding='utf8'); K, M_ = (float(re.search(r'"%s":([\d.]+)' % k, t)[1]) for k in 'KM'); im = Image.open(io.BytesIO(base64.b64decode(re.search(r"data:image/webp;base64,([A-Za-z0-9+/=]+)", t)[1]))).convert('RGB')
L = (np.exp(np.asarray(im).astype(float)/255*np.log1p(K*M_))-1)/K; assert L.shape == (256, 512, 3), L.shape; L.astype('float32').tofile(T/'luz.raw')
R = {}
for q in ('carril', 'carrito', 'tubo'):
    subprocess.run(['node', str(D/'escena.js'), q, str(T/(q+'.txt'))], check=True)
    S = int((T/(q+'.txt')).read_text().split()[0]); subprocess.run([str(T/'al'), str(T/(q+'.txt')), str(T/'luz.raw'), str(T/(q+'.raw')), n], check=True)
    R[q] = np.fromfile(T/(q+'.raw'), 'float32').reshape(F, P, S, 3)
# el sol de las ventanas, visto casi de frente, dejaba los costados tan blancos como el papel: por encima de cierta luz sube cada vez menos
c0, c1 = J['codo']
for a in R.values(): y = a@[.2126, .7152, .0722]; z = np.maximum(y-c0, 0); a *= (np.where(y > c0, c0+z/(1+z/c1), y)/np.maximum(y, 1e-6))[..., None]
X = float(np.ceil(max(a.max() for a in R.values())*20)/20); o = {}
for q, a in R.items():
    b = np.sqrt(np.clip(a/X, 0, 1)); b[1::2] = b[1::2, ::-1]  # una de cada dos franjas, del revés: así cada una empieza donde acaba la anterior y la imagen ocupa menos
    im = Image.fromarray((b.reshape(F*P, -1, 3)*255+.5).astype('uint8')); f = io.BytesIO(); im.save(f, 'WEBP', quality=int(J.get('q', 90)), method=6); o[q] = (a.shape[2], base64.b64encode(f.getvalue()).decode()); print(q, im.size, len(f.getvalue()), 'bytes')
f3 = lambda v: '['+','.join('%g' % x for x in v)+']'
cab = (D/'cabecera.js').read_text(encoding='utf8').rstrip('\n'); sec = (D/'sec.js').read_text(encoding='utf8').rstrip('\n')
js = cab+'\n'+sec+"\nconst ALD={A:%s,at:%g,ab:%g,dif:%g,P:%d,F:%d,p:%s,f:%s,X:%g,\n ca:[%d,'%s'],\n co:[%d,'%s'],\n tu:[%d,'%s'],tuA:%s,tuD:%g};\n" % (f3(J['A']), J['at'], J['ab'], J['dif'], P, F, f3(J['p']), f3(J['f']), X, *o['carril'], *o['carrito'], *o['tubo'], f3(J['tubo']['A']), J['tubo']['dif'])
(D.parent.parent/'common'/'fis_new_al.js').write_text(js, encoding='utf8'); print('fis_new_al.js', len(js))
