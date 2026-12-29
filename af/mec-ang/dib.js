{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/mec_ang.py). La masa baja lo que se desenrolla del canal, de radio 15. Se suelta el plato, que gira con aceleración constante, y la imagen se para en el momento en que la pantalla llega a la puerta. Con el doble de masa, el doble de aceleración. En la gráfica, el mismo tiempo que en el dibujo
for(const p of[1,2,3])DIBG('.an'+p,(s,P)=>{const E=DE(P),X=80,Y=92,R=62,RC=15,G0=80,F=130,D=Math.PI/180,XH=193,Y0=96,gx=238,gy=140,w=92,h=84,mr=[...E.mr.children],n=p===1?2:1,pt=(g,r)=>[X+r*Math.cos(g*D),Y+r*Math.sin(g*D)],pan=g=>'M'+[pt(g-7,R-3),pt(g+7,R-3),pt(g+7,R+9),pt(g-7,R+9)].map(o=>DF(o[0])+' '+DF(o[1])).join('L')+'Z';E.mr.setAttribute('opacity',1);
 return {T:[5.4,5.4,6],ini:[0,.7],pinta(k,q,dt){
 // m: la segunda masa; T0: lo que tarda en llegar a la puerta; u: qué parte del tiempo lleva; primero se vuelve al principio
 const m=p===3?(k===2?DSU((q-.1)/.5):k===0&&dt?1-DSU(q/.5):0):0,T0=p===3&&k===2?2.9/Math.SQRT2:2.9,b=dt&&q<.7?1-DSU(q/.7):0,u=q<1.1?0:DCL((q-1.1)/T0,0,1),a=b?F*b:F*u*u,fin=u>=1;
 E.ra.setAttribute('transform',`rotate(${DF(a)} ${X} ${Y})`);E.pn.setAttribute('d',pan(G0+a));const [sx,sy]=pt(G0,R),[tx,ty]=pt(G0+a,R);E.se.setAttribute('d',a<1?'':`M${X} ${Y}L${DF(sx)} ${DF(sy)}A${R} ${R} 0 ${a>180?1:0} 1 ${DF(tx)} ${DF(ty)}Z`);
 const y=Y0+RC*a*D;DX(E.ma,XH,y);E.hi.setAttribute('d',`M${XH} 86V${DF(y)}`);if(p===3)DV(E.m2,m);DFL(E.fh,X,Y-RC,X+36+(p===3?16*m:0),Y-RC,9);E.hz.setAttribute('opacity',fin?.15:1);
 // dónde estaba la pantalla a tiempos iguales
 mr.forEach((e,j)=>{const v=k&&!b&&u>=j/4-.002?.2:b&&k!==1&&(j||0)>=0?.2*b*(a>=F*(j/4)**2?1:0):0;e.style.opacity=v.toFixed(2)});
 // la gráfica
 if(p<3){const z=k===1&&b?0:1,U=b?(k===1?0:0):u;E.cu.setAttribute('d',U<.01?'':DCU(x=>gy-h*((x-gx)/w)**n,gx,gx+w*U,40));DA(E.pu,{cx:gx+w*U,cy:gy-h*U**n,r:q>1.1&&u<1||u>=1?4:0});DV(E.ct,k?DTR(q,1.1+T0,1.5+T0):0);DV(E.cm,k===2?DTR(q,1.5+T0,1.9+T0):0)}
 else{DV(E.cm,k===1?DTR(q,1.1+T0,1.5+T0):k===2?1:dt?1-DTR(q,0,.4):0);DV(E.ct,k===2?DTR(q,1.1+T0,1.5+T0):k===0&&dt?1-DTR(q,0,.4):0);DV(E.cu,k===2?DTR(q,1.6+T0,2.1+T0):k===0&&dt?1-DTR(q,0,.4):0)}}}});
}
