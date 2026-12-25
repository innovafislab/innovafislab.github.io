#!/usr/bin/env python3
"""cir_mue.py [práctica…]: los toques que lleva cada práctica de Circuitos Eléctricos → af/cir-<práctica>/mue.js. Se vuelve a pasar si cambia lo que suena en ella.
Son los de common/emo_mue.js (los hace emo-banco/mue.py), con lo que pidió el profesor el 25 dic 2026: golpes cortos, sordos y bajos, sin nada hueco (400-1200 Hz) ni metálico (más de 4 kHz). El relé de la entrada del osciloscopio está dentro del aparato: suena como la cápsula, más flojo. Cada página lleva solo los que usa.
MUE = {nombre: [ganancia, [mp3 en base64, …]]}, como lo quiere motor/son.js; los nombres, en cir_son.js"""
import sys,json,os
AQ=os.path.dirname(os.path.abspath(__file__));AF=os.path.dirname(AQ)
OG='boton dial muesca relev'
USA={'osc':OG,'rc':OG,'imp':OG,'the':'boton bascula dial enchufa saca tope','pot':'boton bascula dial muesca enchufa saca'}
def lee(f):
    t=open(os.path.join(AQ,f),encoding='utf8').read();return json.JSONDecoder().raw_decode(t[t.index('=',t.index('const '))+1:])[0]
if __name__=='__main__':
    A=lee('emo_mue.js');A['relev']=A['capsula']
    for k in sys.argv[1:] or USA:
        O={n:[.55 if n=='relev' else 1,A[n]] for n in USA[k].split()}
        open(os.path.join(AF,'cir-'+k,'mue.js'),'w',encoding='utf8').write('// Los toques que usa esta práctica, de common/emo_mue.js. Lo escribe common/cir_mue.py; no se toca a mano\nconst MUE='+json.dumps(O,separators=(',',':'))+';\n');print(k,{n:len(v[1]) for n,v in O.items()},sum(len(x) for v in O.values() for x in v[1])//1024,'kB')
