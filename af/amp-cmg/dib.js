{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/amp_cmg.py): la corriente da vueltas, y la sonda recorre el eje mientras se dibuja el campo que mide, con la misma escala
DIBG('.cmg',(s,P)=>{const E=DE(P),X=66,Y=70,R=48,Y0=186,H=52,B=z=>(1+(z/R)**2)**-1.5;let h=0;return {T:[4.8,8.4],ini:[0,.6],pinta(k,q,dt){h+=dt*1.6;
 [...E.io.children].forEach((e,i)=>{const a=h+i*Math.PI/3;DX(e,X+20*Math.cos(a),Y+48*Math.sin(a));e.setAttribute('opacity',Math.cos(a)>0?1:.35)});
 const c=k===0?DTR(q,.6,1.8):1;DV(E.lin,c);const zm=k===1?236*DSU((q-.6)/4.6):0,z=k===1&&q>6?DMZ(236,56,DSU((q-6)/1.6)):zm,b=B(z);DX(E.so,X+z,Y);DV(E.so,k===1?DTR(q,0,.4):0);const l=k===0?46*c:46*b;DFL(E.bz,X+z,Y,X+z+l,Y,9);DV(E.bz,l>3?1:0);DX(E.tb,X+Math.max(40,z+Math.max(20,l*.7)),Y-10);DX(E.ts,Math.min(Math.max(24,62-z),310-X-z),0);DV(E.tb,l>8?1:0);
 E.cu.setAttribute('d',k===1&&zm>.5?DCU(x=>Y0-H*B(x-X),X,X+zm,70):'');DA(E.pu,{cx:X+z,cy:Y0-H*b,r:k===1&&q>.3?3.8:0});E.lz.setAttribute('d',k===1?`M${DF(X+z)} ${Y+24}V${DF(Y0-H*b-6)}`:'')}}});
}
