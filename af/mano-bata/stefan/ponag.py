# ponag.py [n:K:i …]: los agarres de agarres_*.json, a cua-ste/cambio.js (el primero de cada uno, que es el elegido, o el i de n en la disposición K)
import json,sys
p='/home/claude/w/taller/af/cua-ste/cambio.js';s=open(p,encoding='utf8').read();EL={tuple(a.split(':')[:2]):int(a.split(':')[2]) for a in sys.argv[1:]}
def fila(K):
    d=json.load(open('/home/claude/w/hand/ste/agarres_%s.json'%K));q=lambda n:d[n][EL.get((n,K),0)];return '{'+','.join("%s:['%s',%s]"%(n,q(n)['ps'],','.join('%g'%round(q(n)[k],1) for k in('psi','tau','beta','th','de','zc'))) for n in('ph','pl','I','a','res','kf','d1','d2','d3'))+'}'
i=s.index('const AG={');j=s.index('\nconst mjk=');s=s[:i]+'const AG={S:'+fila('S')+',\n T:'+fila('T')+'};'+s[j:];open(p,'w',encoding='utf8').write(s);print(s[i:s.index('\nconst mjk=')])
