{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_adi.py): p, la altura del cilindro, de -1 a 1; el aire del matraz, más apretado cuanto más abajo está. Más despacio que en la práctica. Se para con el cilindro arriba, cuando el aire escapa
DIBG('.adi',(s,P)=>{const E=DE(P),X=116,Y=116,mo=[...E.mo.children].map((e,i)=>({e,a:i*2.4,r:5+25*Math.sqrt((i+.5)/16),i}));let h=0,t=0,s2=0;return {T:[6,5.4,6.4],ini:[0,.1],pinta(k,q,dt){if(k===2&&!q)s2=DFA(h,6.4/1.35,.25)/6.4;h=(h+dt*(1/1.35+(k===2?s2:0)))%3;t+=dt;
 const p=Math.sin(2*Math.PI*h),y=47-13*p;DX(E.ci,X,y);DA(E.ai,{opacity:.24-.12*p});for(const o of mo){const r=o.r*(1+.09*p),a=o.a+.5*Math.sin(t*(1.3+o.i%4*.4)+o.i);DA(o.e,{cx:X+r*Math.cos(a),cy:Y+r*Math.sin(a)})}
 DV(E.es,DTR(p,.55,.75));DV(E.mu,k?1:0);DV(E.tm,k?1:0);if(k)E.mu.setAttribute('d',DMU(X,y+9,X,Y+34,11,11));
 const f=x=>92-22*Math.sin(2*Math.PI*(x-222)/36),x=222+36*h;E.cu.setAttribute('d',DCU(f,222,k===2?330:Math.max(222.5,x),90));DA(E.pu,{cx:x,cy:f(x),r:3.8});DV(E.gt,k===2?DTR(q,.3,.7):0)}}});
}
