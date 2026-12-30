{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_ear.py): z, la altura del globo de aire, en km (12 puntos cada uno); su tamaño crece y su temperatura baja con ella
DIBG('.ear',(s,P)=>{const E=DE(P),X=112,Y=152,K=12,ga=[...E.ga.children].map((e,i)=>({e,a:i*2.4,r:Math.sqrt((i+.4)/9),i})),pt=[...E.pt.children],Z=[.11,1.46,3.01,5.57,10.5],co=c=>[[196,85],[98,131],[90,196]].map(l=>Math.round(DMZ(l[0],l[1],DCL(c,0,1)))).join();let h=0;return {T:[4.6,6.2,6.2],ini:[0,.8],pinta(k,q,dt){
 const b=k===0&&dt?1-DSU(q/.8):0,z=k===0?1+7.6*b:k===1?1+7.6*DSU((q-.4)/4.8):8.6,r=9+13*(z-1)/7.6,w=k===0?DSU((q-.9)/2.4):1,c=k===0&&!b?1-w:(z-1)/7.6;h+=dt*(1.6-.9*c);
 const y=Y-z*K;DX(E.tg,X+r+5,y);DA(E.gb,{cy:y,r,fill:`rgb(${co(c)})`,stroke:`rgb(${co(c)})`});for(const o of ga){const a=o.a+Math.sin(h*(2.2+o.i%3)+o.i)*.8;DA(o.e,{cx:X+(r-4)*o.r*Math.cos(a),cy:y+(r-4)*o.r*Math.sin(a),fill:`rgb(${co(c)})`})}
 DV(E.so,k===0?.45+.55*Math.abs(Math.sin(q*2.2)):.35);const xz=z=>326-8*z,yz=z=>Y-K*z;
 E.cz.setAttribute('d',k===0?'':k===1?`M${xz(0)} ${yz(0)}L${DF(xz(z))} ${DF(yz(z))}`:`M${xz(0)} ${yz(0)}L${xz(10.5)} ${yz(10.5)}`);DV(E.cz,k===2?DMZ(.35,1,DTR(q,3.6,4.2)):1);DA(E.pu,{cx:xz(z),cy:yz(z),r:k===1?4:0});pt.forEach((e,i)=>DV(e,k===2&&q>.5+i*.6?1:0))}}});
}
