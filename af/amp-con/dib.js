{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/amp_con.py): sin material, con una plancha, que triplica la carga, y con dos y tres
DIBG('.cdp',(s,P)=>{const E=DE(P),YB=150,pn=P.l('pn'),po=[...E.po.children],ne=[...E.ne.children],or=[5,1,9,3,7,11,0,6,4,10,2,8];return {T:[4.6,5.4,6.4],ini:[0,1],pinta(k,q,dt){
 // n: planchas puestas; g: lo que se separan las placas
 const v=k===0&&dt?1-DSU(q/.8):0,n=k===0?3*v:k===1?1:1+DSU((q-.5)/1)+DSU((q-2.6)/1),a=k===0?v:k===1?DSU((q-.4)/1.2):1,g=17*Math.max(1,n),y=YB-g,c=(k===0?DMZ(4,4,1)*(1-v)+4*v:k===1?DMZ(4,12,DTR(q,1.4,2.6)):12/Math.max(1,n));
 pn.forEach((e,j)=>{const s=j===0?a:DTR(n,j+.02,j+.98);DX(e,j===0?(1-s)*-0:0,YB-17*j-(1-s)*0);DV(e,s)});DX(E.su,0,y);DCO(E.dd,36,YB,36,y);DX(E.td,29,YB-g/2+5);E.hi.setAttribute('d',`M226 ${DF(y-4)}H237V70H262V82`);DV(E.ta,1-a);DV(E.tm,a);
 for(let i=0;i<12;i++){const o=DTR(c,or.indexOf(i)+.1,or.indexOf(i)+.9);DV(ne[i],o);DV(po[2*i],o);DV(po[2*i+1],o)}DA(E.ba,{y:154-9.2*c,height:9.2*c})}}});
}
