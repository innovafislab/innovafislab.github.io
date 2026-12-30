{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/amp_ohm.py): la corriente recorre el circuito. Como las de la práctica: R1, 100 ohmios, y R2, 220, en serie; R3, 150, y R4, 220, en paralelo
{const S=DCA([[30,86],[30,30],[180,30],[180,148],[30,148],[30,86]]),P3=DCA([[30,86],[30,30],[150,30],[150,148],[30,148],[30,86]]),P4=DCA([[30,86],[30,30],[222,30],[222,148],[30,148],[30,86]]),S0=DCA([[18,62],[18,30],[154,30],[154,112],[18,112],[18,62]]),A3=DCA([[196,62],[196,30],[246,30],[246,112],[196,112],[196,62]]),A4=DCA([[196,62],[196,30],[304,30],[304,112],[196,112],[196,62]]);
const pila=(E,z,c)=>{const a=16*z*c,b=35*z*c;DA(E.b1,{y:138-a,height:a});DA(E.b2,{y:138-a-b,height:b});DX(E.t1,0,138-a/2+5);DX(E.t2,0,138-a-b/2+5);DV(E.t1,c);DV(E.t2,c)},zo=(k,q,dt)=>k===2?1+DSU((q-.4)/1):k===0&&dt?2-DSU(q/.6):1;
DIBG('.os1',(s,P)=>{const E=DE(P);let f=0;return {T:[4.6,5,5.4],ini:[0,.6],pinta(k,q,dt){const z=zo(k,q,dt);f+=dt*30*z;DCO_(E.io,S,f);pila(E,z,k===0?(dt?1-DTR(q,0,.5):0):k===1?DTR(q,.3,1):1)}}});
DIBG('.os2',(s,P)=>{const E=DE(P);let f=0,g=0;return {T:[4.6,5,5.4],ini:[0,.6],pinta(k,q,dt){const z=zo(k,q,dt);f+=dt*30*z;g+=dt*23*z;DCO_(E.i3,P3,f);DCO_(E.i4,P4,g);const c=k===0?(dt?1-DTR(q,0,.5):0):k===1?DTR(q,.3,1):1,a=30*z*c,b=20.5*z*c;DA(E.b1,{y:138-a,height:a});DA(E.b2,{y:138-a-b,height:b});DX(E.t1,0,138-a/2+5);DX(E.t2,0,138-a-b/2+5);DV(E.t1,c);DV(E.t2,c)}}});
DIBG('.os0',(s,P)=>{const E=DE(P);let f=0;return {T:[4.8,4.8],ini:[0,.6],pinta(k,q,dt){f+=dt;DCO_(E.ia,S0,f*28,k?.35+.65*DTR(q,4.1,4.6):1);DCO_(E.i3,A3,f*28,k?1:.35);DCO_(E.i4,A4,f*21,k?1:.35)}}})}
}
