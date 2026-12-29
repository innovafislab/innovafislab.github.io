# esc.py : el montaje sacado por exp.js, por grupos (mm, ejes de la escena)
import json,base64,numpy as np
def carga(f):
    R=json.load(open(f));G={}
    for t in R['T']:
        V=np.frombuffer(base64.b64decode(t['V']),np.float32).reshape(-1,3).astype(float);I=np.frombuffer(base64.b64decode(t['I']),np.uint32).reshape(-1,3).astype(int);G.setdefault(t['n'],[]).append((V,I,t['id'],t['tr']))
    return R,G
def une(L):
    V=[];T=[];o=0
    for v,t,*_ in L:V.append(v);T.append(t+o);o+=len(v)
    return np.concatenate(V),np.concatenate(T)
