/* ================= los sonidos de la práctica ================= */
// Con el termostato encendido zumba su motor, y la bomba remueve el agua. Al encenderse y apagarse la resistencia salta un relé. La pesa mayor cae en cada muesca con un tintineo
const pTe=V3(TMX,PNY,TMZ),pCu=V3(TMX,.09,TMZ+.03),pTb=V3(TX,.09,0),pBa=V3(PX,PY,0),pJ=i=>()=>JI[i].g.position,sMo=SON.motor(pTe,{n:2,R:[[100,6,1],[300,10,.3],[620,10,.1]],lo:200,hi:1800,am:.1}),aCu=SON.agua(pCu,{fc:3200}),aTb=SON.agua(pTb,{fc:4200}),sKn=SON.roce(pTe,{u:60,g:.05,f:1300}),sB=SON.roce(pJ(1),{u:.12,g:.09,f:2700,q:1.8});
let bo=0,gl=0;
function sonar(dt){bo+=(S.on-bo)*Math.min(1,dt*2.2);if(bo<.004)bo=0;sMo.set(49.8*Math.sqrt(bo),.0052*bo,.0054*bo);aCu.set({Q:24*bo,v:.95,k:.55*bo});if(cam('son',S.on))SON.golpe('clic',{v:.40,r:.62,pos:pTe});
 sKn.pon(S.P+S.L,dt);if(cam('enc',D.q))SON.golpe('rele',{v:.24,pos:pTe});
 // la pesa mayor, de muesca en muesca; la menor, resbalando por su regla
 const n=Math.round(D.a);if(cam('mu',n))SON.golpe('metal',{v:.17,r:.95,pos:pJ(0)});sB.pon(D.b,dt);
 const t=Math.abs(D.th)>=TOP-1e-6;if(cam('tope',t)&&t)SON.golpe('metal',{v:.05+.5*Math.min(.3,Math.abs(D.v)),r:.62,pos:pBa});
 // al cambiar de líquido, el tubo se vacía y se llena: el tono sube con el nivel
 const l=D.lq;if(D.f<1){aTb.set({Q:l?46:20,v:l?1.3:.7,L:.012+.105*(1-D.f),a:TRI,k:l?1:.7});if(l!==S.l){gl-=dt;if(gl<0){gl=.07+.10*Math.random();SON.golpe('b'+(8+Math.floor(Math.random()*3)),{v:.16,az:.2,pos:pTb})}}}else aTb.set({Q:0,v:1})}
