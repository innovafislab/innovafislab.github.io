{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_pue.py): el cursor va y viene; el tono depende de lo lejos que está del equilibrio, en x = 0,58 l
for(const p of[1,2,3])DIBG('.pu'+p,(s,P)=>{const E=DE(P),A=24,B=264,EQ=.38,YB=122,M=144;let h=0;return {T:[4.2,6,5.6],ini:[0,1],pinta(k,q,dt){h+=dt;const u=k===0?(dt?DMZ(EQ,.78,DSU(q/1)):.78):k===1?.78-.5*DSU((q-.4)/2.4)+.36*DSU((q-3.2)/2.2)+0:DMZ(.64,EQ,DSU((q-.4)/2.2)),x=A+(B-A)*u,d=Math.max(Math.abs(u-EQ)/.42,p===3?.1:0);DX(E.cu,x,YB);DV(E.cu.lastElementChild,x<200?1:1);
 E.c2.setAttribute('d',`M${M-4} 95V101H${DF(x)}V${YB-14}`);DCO(E.k1,A,YB+15,x,YB+15);DCO(E.k2,x,YB+15,B,YB+15);DX(E.tx,(A+x)/2,YB+32);DX(E.ty,(x+B)/2,YB+32);DV(E.co,1);
 const a=d*(k===0?DTR(q,.8,1.2)||0:1);DA(E.ba,{y:122-94*Math.min(1,d),height:94*Math.min(1,d)});[...E.son.children].forEach((e,i)=>{const j=i%3;DV(e,d<.03?0:Math.max(0,Math.sin(9*h-j*1.1)*.5+.5)*Math.min(1,d*3-j*.55))})}}});
}
