{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_den.py): c, de frío (0) a caliente (1); m, cuánto se han acercado ya las pesas al eje. Todo sale de la densidad, ro: lo que ocupa el líquido (1/ro), el empuje (ro) y lo que tienen que equilibrar las pesas (ro). La balanza se inclina con lo que falta por equilibrar
DIBG('.den',(s,P)=>{const E=DE(P),mo=[...E.mo.children],X=162,Y=42,mz=c=>`rgb(${[[85,196],[131,98],[196,90]].map(l=>Math.round(DMZ(l[0],l[1],c))).join()})`;let h=0;return {T:[4.2,4.8,4.8,5],ini:[0,1],pinta(k,q,dt){h+=dt;
 const v=k===0&&dt?1-DSU(q/.9):0,c=k===0?v:k===1?.55*DSU((q-.5)/3.6):k===2?.55+.45*DSU((q-.2)/3):1,m=k===0?v:k===3?DSU((q-.6)/2.2):0,ro=1-.3*c,g=-5.6*(c-m),y=Y+114*Math.sin(-g*Math.PI/180),n=51/ro,o=k?DCL(c*6,0,1):Math.min(1,v*3);
 // el líquido: el color, el nivel y el calor que le llega
 DA(E.ag,{y:163-n,height:n,fill:mz(c)});E.ni.setAttribute('d',`M21 ${DF(163-n)}H79`);E.ni.setAttribute('stroke',mz(c));DV(E.nf,o);DV(E.fr,c<.3?1:0);DV(E.cl,c<.3?0:1);const z=k?1:v;DV(E.ca,z);DV(E.ct,z);P.l('on').forEach((e,i)=>e.setAttribute('transform',`translate(0 ${DF(k===1||k===2?-1.6-1.6*Math.sin(h*4-i):0)})`));
 // el flotador, colgado del brazo, y el empuje
 E.br.setAttribute('transform',`translate(${X} ${Y}) rotate(${DF(g)})`);E.hi.setAttribute('d',`M48 ${DF(y)}V${DF(y+78)}`);DX(E.fl,48,y+78);DFL(E.em,63.5,154,63.5,154-38*ro,8);DV(E.e0,o*.28);
 DX(E.w1,DMZ(-88,-63,m),0);DX(E.w2,DMZ(-50,-30,m),0);DV(E.w0,k===3?.22*DCL(m*5,0,1):k===0?.22*Math.min(1,v*3):0);
 // la misma masa, de cerca
 const w=50/Math.sqrt(ro),d=w/4,a=1+1.6*c;DA(E.bx,{y:110-w,width:w,height:w,fill:mz(c)});DV(E.bf,o);mo.forEach((e,i)=>{const p=i*2.4;DA(e,{cx:254+d*(i%4+.5)+a*Math.sin(h*(3+i%3)*1.4+p),cy:110-d*((i>>2)+.5)+a*Math.cos(h*(4-i%3)*1.4+p*1.7)*.9,fill:mz(c)})});DA(E.ba,{width:84*ro})}}});
}
