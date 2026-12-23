#!/usr/bin/env python3
# Contactos justificados de mec-max para el comprobador físico: los nombres de las piezas llevan el número de línea de a.js, así que se buscan por su contenido. Uso: python3 f/ok_mec-max.py (desde af)
import json
L=open('mec-max/a.js',encoding='utf8').read().split('\n')
def ln(t):
    r=[i+1 for i,l in enumerate(L) if t in l];assert r,t;return r[0]
base=ln("BAS.add(placaR(redon(q,2,5)");pies=ln("for(const [x,z] of[P0,P1,P2]){BAS.add");cruz=ln("{const X=MX(0,YR,0");esp=ln("// los hilos se atan")+1;pie=ln("// pie de la regla")+1;vdis=ln("VAR.add(lathe([[0,-.2640]");cdd=ln("const CDD=");llanta=ln("RUB.add(lathe([[.0470");cubo=ln("RUB.add(lathe([[0,.0028]");alma=ln("ALM.add(placaR(circ(48.2");eje=ln("RUB.add(lathe([[0,-.0310]");tope=eje+1;tal=ln("const TAL=");bob=ln("for(const s of[-1,1])for(const c of[0,1])");hilo=ln("const HIM=")
C=lambda *a:'cuerpo@a('+'|'.join(map(str,a))+')(#|$)'
ok=[[C(base),"varilla|"+C(pies,pie),"las varillas, los pies y el pie de la regla, en la base"],[C(pies),"varilla","varilla en su pie"],["nuezP","varilla|"+C(cruz,vdis),"varillas en las mordazas de su nuez"],["varilla","varilla","varilla en su nuez"],["disparador",C(llanta,tal,vdis,cdd),"el pasador en su taladro de la llanta; la varilla y el cable, en su caja"],["disparador","clavA","clavijas en sus hembrillas"],["emboloP",C(cdd),"el cable en su contera"],[C(llanta),C(alma,tal),"la rueda es una pieza"],[C(alma),C(cubo,eje),"la rueda es una pieza"],[C(cubo),C(eje),"el eje en el cubo"],[C(bob),C(hilo),"el hilo sale de su arrollamiento"],[C(eje),C(hilo),"el hilo, atado al eje"],[C(esp),C(hilo),"el hilo, atado a su espárrago"],["cuerpo@h\\d+","cuerpo@h\\d+","piezas del calibre"],["MESA","cuerpo@h\\d+","canto del tablero"],["CabV","MESA","los cables que cambian de forma se comprueban con mec_cab.js"]]
p='f/mec-max.json';d=json.load(open(p));d['ok']=ok;json.dump(d,open(p,'w'),ensure_ascii=False);print(len(ok),'contactos')
