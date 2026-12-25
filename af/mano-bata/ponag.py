# ponag.py: lleva los agarres de agarres_S.json y agarres_T.json a cambio.js
import json,re,os
p='/home/claude/w/taller/af/cua-ste/cambio.js';s=open(p).read();old=s[s.index('const AG={'):s.index('\nconst mjk=')];R={}
exec('') 
def lee(K):
    f='/home/claude/w/hand/agarres_%s.json'%K
    if not os.path.exists(f):return None
    d=json.load(open(f));return d
def fila(K):
    m=re.search(K+r':\{(.*?)\}(?:,\n|\};)',old,re.S);prev=dict(re.findall(r"(\w+):(\[[^\]]*\])",m.group(1)));d=lee(K) or {}
    for n,g in d.items():
        if n in prev:prev[n]="['%s',%s]"%(g['ps'],','.join('%g'%round(g[k],1) for k in('psi','tau','beta','th','de','zc')))
    return '{'+','.join(n+':'+prev[n] for n in prev)+'}'
new='const AG={S:'+fila('S')+',\n T:'+fila('T')+'};'
open(p,'w').write(s.replace(old,new));print(new)
