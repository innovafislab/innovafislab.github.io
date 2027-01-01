{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_idf.py): cada vuelco del balancín son 0,2 mm. En el segundo caso, la lluvia cambia con el punto que recorre la curva
DIBG('.idf',(s,P)=>{const E=DE(P),X=70,ll=[...E.ll.children],tx=E.cn.querySelector('text'),cu=i=>66*Math.pow(23/(i+19),.7);let f=0,n=0,m=1,g=14,h=0;return {T:[6.4,6.4,5.6],ini:[0,.5],pinta(k,q,dt){if(k===0&&(!dt||q<.06)){n=0;f=0}
 const i=k===1?4+100*DSU((q-.4)/5):30,I=k===1?cu(i)/66:.62;h+=dt;f+=dt*I*1.55;if(f>=1){f=0;n++;m=-m}g+=(14*m-g)*Math.min(1,dt*16);
 E.ba.setAttribute('transform',`translate(${X} 122) rotate(${DF(g)})`);[E.w0,E.w1].forEach((e,j)=>{const a=(j===0)===(m>0)?f:0;DA(e,{y:-1-10*a,height:10*a})});const u=(h*2.6)%1;DA(E.go,{cy:96+15*u*u});DV(E.go,u<.95?1:0);
 ll.forEach((e,j)=>{const v=(h*1.9+(j*.7549)%1)%1;DX(e,X-30+62*((j*.5698+.1)%1),-2+46*v);DV(e,j<12*Math.min(1,I*1.1)?Math.min(1,(1-v)*6):0)});DTE(tx,DN(n*.2,1)+' mm');
 const o=k===2?DTR(q,.3,.8):k===0&&dt?1-DTR(q,0,.4):0;DV(E.u0,o);DV(E.u2,o);DV(E.ta,o);DV(E.u1,k?1:.35);DA(E.pu,{cx:206+i,cy:134-cu(i),r:k===1?4.4:0})}}});
}
