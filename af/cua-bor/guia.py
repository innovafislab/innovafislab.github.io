# python3 guia.py página salida: pone o cambia «El experimento» en la guía de la página, en los dos idiomas (texto y dibujo, en af/esq/cua_bor.py), y lo que mueve el dibujo (common/cua_dib.js y bdb.js). Se puede repetir
import sys,os
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/../esq')
from esq import bloque,mete
import cua_bor as m
s=open(sys.argv[1],encoding='utf8').read();i=s.index('<aside class="side card" id="side">');j=s.index('<template id="guiaEN">',i)
def b(en):
    return bloque(m,en).replace('//@@FILE esq%s.html\n'%('_en' if en else ''),m.DIB[''](en)+'\n')
s=mete(s[:j],b(0),i)+mete(s[j:],b(1))
import re
s=re.sub(r'/\*dib-ini\*/.*?/\*dib-fin\*/\n','',s,flags=re.S);L=lambda p:open(H+'/'+p,encoding='utf8').read().rstrip().replace('LNGU','LNG')
k='LNG.ini();';assert s.count(k)==1,s.count(k);q=s.rindex('\n',0,s.index(k))+1;s=s[:q]+'/*dib-ini*/\n'+L('../common/cua_dib.js')+'\n'+L('bdb.js')+'\n/*dib-fin*/\n'+s[q:]
open(sys.argv[2],'w',encoding='utf8').write(s)
