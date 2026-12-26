#!/usr/bin/env python3
"""espejo.py [giro] [relleno]: la luz y los reflejos del motor (motor/env.js), con los ventanales a la derecha -> common/fis_env2.js

En la rueda de Maxwell la vista de partida es desde la derecha. Con la ventana a la izquierda, lo que se ve de frente (la cara de la rueda) queda en sombra. Es la misma sala, vista en un espejo y girada GIR columnas de la imagen (512 dan la vuelta entera), para que la luz venga algo más de lado que la vista: la ventana queda a 76° del frente de la mesa, y la vista, a 46°. Del otro lado entra también algo de luz (REL, su parte del total), como en un laboratorio con las lámparas encendidas: nada queda oscuro al mirarlo desde la izquierda. Las direcciones de luz se vuelven a sacar de la imagen, con las cuentas de mkenv.py"""
import sys, json, base64, io, pathlib
import numpy as np
from PIL import Image
GIR = int(sys.argv[1]) if len(sys.argv) > 1 else 25
REL = float(sys.argv[2]) if len(sys.argv) > 2 else .27
A_ = pathlib.Path(__file__).resolve().parent.parent; s = (A_/'motor/env.js').read_text(encoding='utf8'); i = s.index('const ENVD=')+11; d = json.loads(s[i:s.rindex('}')+1])
K, M = d['K'], d['M']; lw = np.array([.2126, .7152, .0722]); p = np.asarray(Image.open(io.BytesIO(base64.b64decode(d['img'].split(',', 1)[1]))).convert('RGB')).astype(float); H, W = p.shape[:2]
a = (np.exp(p/255*np.log1p(K*M))-1)/K; der = np.roll(a[:, ::-1], GIR, 1); izq = np.roll(a, -GIR, 1); a = (1-REL)*der+REL*izq
v_ = (np.arange(H)+.5)/H; u_ = (np.arange(W)+.5)/W; th = np.pi*v_; t = 2*np.pi*(u_-.5)
D = np.stack(np.broadcast_arrays(np.sin(th)[:, None]*np.sin(t)[None], np.cos(th)[:, None], np.sin(th)[:, None]*np.cos(t)[None]), -1).reshape(-1, 3); dO = (np.sin(th)[:, None]*(np.pi/H)*(2*np.pi/W)*np.ones((1, W))).reshape(-1)
TAU = 3.
def parte(x):  # lo que pasa de TAU (la ventana) y lo demás
    x = x.reshape(-1, 3); y = x@lw; hi = np.where((y > TAU)[:, None], x*(1-TAU/np.maximum(y, 1e-6))[:, None], 0.); return hi, x-hi
h1, l1 = parte(der); h2, l2 = parte(izq); lo = (1-REL)*l1+REL*l2
def setd(NA, N1, N2, seed=3):
    out = []; i = np.arange(NA); yy = 1-2*(i+.5)/NA; rr = np.sqrt(1-yy*yy); f = i*2.399963; P = np.stack([rr*np.cos(f), yy, rr*np.sin(f)], -1); n = np.argmax(D@P.T, 1)
    for k in range(NA):
        if P[k, 1] < 0: continue
        m = n == k; out.append((P[k], (lo[m]*dO[m][:, None]).sum(0), dO[m].sum()/np.pi, 1.05*np.sqrt(4/NA), 0))
    # la ventana de la derecha pesa en el motor 2,2 / 2,1 / 1,93 (q[8]); a la luz del otro lado, que no lleva esa marca, se le da aquí el mismo peso
    for hi, NK, pe, mk in((h1, N1, 1-REL, 1), (h2, N2, REL*np.array([2.20, 2.10, 1.93])/.70, 0)):
        w = (hi@lw)*dO*(D[:, 1] > -.02); q = np.where(w > 0)[0]; rng = np.random.default_rng(seed); C = D[rng.choice(q, NK, replace=False, p=w[q]/w[q].sum())]
        for _ in range(40):
            z = np.argmax(D[q]@C.T, 1); C = np.array([(D[q][z == k]*w[q][z == k][:, None]).sum(0) if (z == k).any() else D[rng.choice(q, p=w[q]/w[q].sum())] for k in range(NK)]); C /= np.linalg.norm(C, axis=1)[:, None]
        z = np.argmax(D[q]@C.T, 1)
        for k in range(NK):
            m = q[z == k]
            if len(m): out.append((C[k], (hi[m]*dO[m][:, None]).sum(0)*pe, 0., 1.5*np.sqrt(max(1e-5, ((1-D[m]@C[k])*2*w[m]).sum()/w[m].sum()))+.03, mk))
    return out
pes = lambda L: sum(np.array(q[3:6])*q[1]*(np.array([2.20, 2.10, 1.93]) if q[8] else .70) for q in L if q[1] > 0)
for k, n in(('g', (104, 34, 12)), ('m', (84, 23, 9))):
    L = [[round(float(x), 4) for x in (*e, *c, om, tn)]+[mk] for e, c, om, tn, mk in setd(*n)]; print(k, len(L), 'mesa', pes(L).round(3), 'antes', pes(d[k]).round(3)); d[k] = L
M2 = float(a.max()); q = (np.clip(np.log1p(a*K)/np.log1p(M2*K), 0, 1)*255+.5).astype(np.uint8); b = io.BytesIO(); Image.fromarray(q).save(b, 'WEBP', quality=88, method=6); d['M'] = M2; d['img'] = 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
(A_/'common/fis_env2.js').write_text('/* ================= el laboratorio: reflejos y luz, con los ventanales a la derecha ================= */\n// La sala del motor (motor/env.js) vista en un espejo, con algo de luz también del otro lado; la escribe af/sala/espejo.py. Con ella va paredE (fis_pared2.js)\nconst ENVD='+json.dumps(d, separators=(',', ':'))+';\n', encoding='utf8')
print('imagen', len(d['img']), 'M', round(M2, 2), 'de', round(M, 2))
