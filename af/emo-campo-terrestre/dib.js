{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_cam.py)
{const R=Math.PI/180,asi=t=>t<=0?0:1-Math.exp(-1.7*t)*Math.cos(6.5*t);
DIBG('.ct1',(s,P)=>{const E=DE(P),C=DCA([[54,122],[54,146],[138,146],[138,122]]),fl=P.l('fl');let h=0;return {T:[4.4,5],ini:[0,.6],pinta(k,q,dt){const z=k?1+DSU((q-.4)/1):dt?2-DSU(q/.6):1;h+=dt*18*z;[...E.io.children].forEach((e,i)=>DX(e,...C(h+i*C.l/6)));
 fl.forEach((e,i)=>{const y=74+[-24,0,24][i],l=13*z;DFL(e,96-l,y,96+l,y,8)});for(const b of['bi','bb'])DA(E[b],{y:122-44*z,height:44*z})}}});
DIBG('.ct2',(s,P)=>{const E=DE(P),X=212,Y=134,H=62;return {T:[4,5,5.6],ini:[0,1],pinta(k,q,dt){const a=k===0?(dt?62*Math.exp(-2.2*q)*Math.cos(6*q):0):k===1?38*asi(q-.4):38+24*asi(q-.4),u=k===0?(dt?H*Math.tan(62*R)*(1-DSU(q/.5)):0):k===1?H*Math.tan(38*R)*DSU((q-.3)/.8):DMZ(H*Math.tan(38*R),H*Math.tan(62*R),DSU((q-.3)/.8)),g=Math.atan2(u,H)/R;
 DX(E.ag,88,82,a);DFL(E.vk,X,Y-H,X+u,Y-H,9);DV(E.vk,u>4?1:0);DFL(E.vs,X,Y,X+u,Y-H,10);DV(E.vs,u>4?1:0);DX(E.tk,X+Math.max(16,u/2),Y-H-9);DV(E.tk,u>14?1:0);DAR(E.an,X,Y,24,-90,-90+g,6);E.an.setAttribute('fill','none');DX(E.ta,X+30*Math.sin(g/2*R)+4,Y-30*Math.cos(g/2*R)-2);const w=u>14?1:0;DV(E.an,w);DV(E.ta,w);DX(E.ts,X+u*.55+9,Y-H*.55+14);DV(E.ts,w)}}});
DIBG('.ct3',(s,P)=>{const E=DE(P);return {T:[4.4,5.2,5],ini:[0,1],pinta(k,q,dt){const a=k===0?(dt?55*(1-DSU(q/.6)):0)*(q<.6?1:0):k===1?55*asi(q-.5):55;DX(E.ag,214,54,a);DV(E.ag,1);DV(E.li,k===0?DTR(q,.2,1.2)*.9+.1:1);const w=k===1?DTR(q,2.4,2.8):k===2?1:0;DAR(E.an,214,54,40,0,55,6);E.an.setAttribute('fill','none');DV(E.an,w);DV(E.ta,w);DV(E.be,k===0?DTR(q,.8,1.6):1);DV(E.ve,k===2?DTR(q,.3,.9):0)}}})}
}
