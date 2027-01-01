# pon.py [prueba] : mete el gato en las fuentes de Capacidad de esferas metálicas y en su página, sin volver a montarla
import sys,re,json
A='/home/claude/taller/af/';W='/home/claude/w/webrepo/';PR=len(sys.argv)>1;G=open('/tmp/emo_gat.js' if PR else A+'common/emo_gat.js',encoding='utf8').read()
pg=open(W+'app-emo-esferas.html',encoding='utf8').read();es=open(A+'common/emo_esf.js',encoding='utf8').read();cj=open(A+'emo-esferas/c.js',encoding='utf8').read();aj=open(A+'emo-esferas/app.json',encoding='utf8').read()
def c(t,a,b):assert t.count(a)==1,(t.count(a),a[:80]);return t.replace(a,b)
MAT=open('/home/claude/w/gato/py/espejo.js',encoding='utf8').read()
a1="const efCr=mat('#d2d1cd',.055,.98,{id:'efc',cloud:.10,scr:.14,dust:.03}); // cromado\n";b1=a1+MAT
a2="i?efAc:efCr,MX(0,y,0));B.done();O.cen=";b2="i?efAc:efCg,MX(0,y,0));B.done();O.cen="
a3="if(apagaC())mv=true;if(AUGON||AUG.visible)";b3="if(apagaC())mv=true;if(GAT.paso(dt,ESM[0],Math.abs(S.Q[0])/CES[0]))mv=true;if(AUGON||AUG.visible)"
if 'efCg' in pg and not PR: # ya estaba: solo se cambian las imágenes y el material
    i=pg.index('/* ================= quien se asoma');j=pg.index('}})();\n',i)+len('}})();\n');pg=pg[:i]+G+pg[j:]
    for n in('pg','es'):
        t=globals()[n];i=t.index('// el de la esfera pequeña, que es un espejo');j=t.index('}`});\n',i)+len('}`});\n');globals()[n]=t[:i]+MAT+t[j:]
else:
    es=c(c(es,a1,b1),a2,b2);cj=c(cj,a3,b3);aj=c(aj,'"emo_esf.js", "emo_fle.js"','"emo_esf.js", "emo_gat.js", "emo_fle.js"');pg=c(c(c(pg,a1,b1),a2,b2),a3,b3)
    f=open(A+'common/emo_fle.js',encoding='utf8').read().split('\n')[0];assert pg.count(f)==1,(pg.count(f),f[:80]);pg=pg.replace(f,G+f)
open(W+('_gat.html' if PR else 'app-emo-esferas.html'),'w',encoding='utf8').write(pg)
if not PR:open(A+'common/emo_esf.js','w',encoding='utf8').write(es);open(A+'emo-esferas/c.js','w',encoding='utf8').write(cj);open(A+'emo-esferas/app.json','w',encoding='utf8').write(aj)
print('página',len(pg))
