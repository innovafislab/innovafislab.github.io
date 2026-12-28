{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_den.py): c, de frío (0) a caliente (1); m, cuánto se han movido ya las pesas. La balanza se inclina con lo que falta por equilibrar
DIBG('.den',(s,P)=>{const E=DE(P),mo=[...E.mo.children];let h=0;return {T:[4.4,5.6,5.6],ini:[0,1],pinta(k,q,dt){h+=dt;const v=k===0&&dt?1-DSU(q/.9):0,c=k===0?v:k===1?DSU((q-.4)/2.4):1,m=k===0?v:k===2?DSU((q-.6)/2):0,ro=1-.3*c,g=-5*(c-m),y=48-98*Math.sin(g*Math.PI/180)-0,a=1+2*c;
 E.br.setAttribute('transform',`translate(134 48) rotate(${DF(g)})`);E.hi.setAttribute('d',`M38 ${DF(y)}V${DF(y+64)}`);DX(E.fl,38,y+64);DFL(E.em,55,150,55,150-48*ro,8);DX(E.w1,DMZ(-78,-56,m),0);DX(E.w2,DMZ(-28,-36,m),0);
 const w=DMZ(48,68,c),n=w/4;DA(E.bx,{x:272-w/2,y:126-w,width:w,height:w});mo.forEach((e,i)=>{const p=i*2.4;DA(e,{cx:272-w/2+n*(i%4+.5)+a*Math.sin(h*(3+i%3)*1.4+p),cy:126-n*((i>>2)+.5)+a*Math.cos(h*(4-i%3)*1.4+p*1.7)*.9,fill:`rgb(${[[63,217],[134,54],[201,62]].map(l=>Math.round(DMZ(l[0],l[1],c))).join()})`})});
 DV(E.fr,c<.5?1:0);DV(E.cl,c<.5?0:1);DA(E.ba,{width:92*ro})}}});
}
