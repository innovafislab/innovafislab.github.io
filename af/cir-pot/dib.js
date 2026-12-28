{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/cir_pot.py): la carga recorre de casi nada a mucho; r, su cociente con Rth, en escala logarítmica
DIBG('.pot',(s,P)=>{const E=DE(P),C=DCA([[28,80],[28,40],[148,40],[148,128],[28,128],[28,80]]);let f=0;return {T:[4.8,5.2,6.4],ini:[0,1],pinta(k,q,dt){
 const L=k===0?(dt?DMZ(0,-1.25,DSU(q/1.2)):-1.25):k===1?DMZ(-1.25,1.25,DSU((q-.4)/2.6)):q<4?1.25*Math.cos(Math.PI*DCL((q-.4)/2.6,0,1))*(q<3?1:1)*(q>3?-1:1)*(q>3?1:1):0,l=k===2?(q<3?DMZ(1.25,-.55,DSU((q-.4)/2.4)):DMZ(-.55,0,DSU((q-3)/1.4))):L,r=Math.pow(10,l),I=1/(1+r),V=r/(1+r),p=4*I*V;f+=dt*46*I;DCO_(E.io,C,f);DX(E.re,274+48*l,42);DA(E.bi,{width:90*I});DA(E.bv,{width:90*V});DA(E.bp,{width:90*p*.94})}}});
}
