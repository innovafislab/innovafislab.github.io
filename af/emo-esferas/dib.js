{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_esf.py): la carga va de la fuente a la esfera y de la esfera al condensador
{const va=(p,u)=>{let L=0,l=[];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);l.push(d);L+=d}let q=DCL(u,0,1)*L;for(let i=0;i<l.length;i++){if(q<=l[i]||i===l.length-1){const w=l[i]?q/l[i]:0;return[p[i][0]+(p[i+1][0]-p[i][0])*w,p[i][1]+(p[i+1][1]-p[i][1])*w]}q-=l[i]}},pl=i=>[219+(i%4)*10,i<4?70:62];
DIBG('.ef1',(s,P)=>{const E=DE(P),qs=P.l('q');return {T:[5,4.8,4],ini:[0,1],pinta(k,q,dt){qs.forEach((e,i)=>{const a=i*Math.PI/4,S=[128+26*Math.cos(a),62+26*Math.sin(a)];let u,xy,o=1;if(k===0){u=dt&&q<.5?-1:(q-.6-i*.22)/1.3;xy=va([[56,62],[96,62],S],u);o=u>0?1:dt&&q<.5?1-q*2:0;if(dt&&q<.5)xy=pl(i)}else if(k===1){u=(q-.6-i*.2)/1.7;xy=va([S,[159,46],[234,46],[234,62],pl(i)],u)}else xy=pl(i);DX(e,...xy);DV(e,o)});
 DX(E.lq,k===0?103:203,k===0?18:71);DV(E.lq,k===0?DTR(q,2.6,3.1):k===1?DTR(q,3.4,3.9):1);DV(E.c1,k===0?1:.15);DV(E.c2,k===1?1:k===0?.15:.6);const g=k===0?(dt?1-DSU(q/.6):0):k===1?DSU((q-1.8)/1.8):1;DX(E.ag,300,80,-50+90*g)}}});
DIBG('.ef2',(s,P)=>{const E=DE(P),qs=P.l('q');return {T:[5,5.4],ini:[0,1],pinta(k,q,dt){const c=k===0?(dt?0:1):1;[...E.mi.children].forEach((e,i)=>DV(e,k?1:DTR(q,.6+(i>>1)*.3,.9+(i>>1)*.3)));[...E.me.children].forEach((e,i)=>DV(e,k?1:DTR(q,.9+i*.3,1.2+i*.3)));
 qs.forEach((e,i)=>{const u=k?(q-.5-i*.22)/1.6:-1;DX(e,...va([[171,46],[234,46],[234,62],pl(i)],u));DV(e,u>0?1:k===0&&dt&&q<.5?1-q*2:0);if(k===0)DX(e,...pl(i))});DX(E.ag,300,80,-50+90*(k?DSU((q-1.6)/1.8):dt?1-DSU(q/.6):0))}}})}
}
