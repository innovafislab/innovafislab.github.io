# python3 guia.py página salida: pone o cambia «El experimento» en la guía de la página, en los dos idiomas (texto y dibujo, en af/esq/cua_bor.py)
import sys,os
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/../esq')
from esq import bloque,mete
import cua_bor as m
s=open(sys.argv[1],encoding='utf8').read();i=s.index('<aside class="side card" id="side">');j=s.index('<template id="guiaEN">',i)
def b(en):
    return bloque(m,en).replace('//@@FILE esq%s.html\n'%('_en' if en else ''),m.DIB[''](en)+'\n')
s=mete(s[:j],b(0),i)+mete(s[j:],b(1));open(sys.argv[2],'w',encoding='utf8').write(s)
