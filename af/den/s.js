/* ================= los sonidos de la práctica ================= */
// El termostato está encendido: zumba su motor, y la bomba remueve el agua más cuando calienta. Al encenderse y apagarse la resistencia salta un relé. La pesa mayor cae en cada muesca con un tintineo
const pTe=V3(TMX,PNY,TMZ),pCu=V3(TMX,.09,TMZ+.03),pTb=V3(TX,.09,0),pBa=V3(PX,PY,0),pJ=i=>()=>JI[i].g.position,sMo=SON.motor(pTe,{n:2,R:[[100,6,1],[300,10,.3],[620,10,.1]],lo:200,hi:1800,am:.1}),aCu=SON.agua(pCu,{fc:3200}),aTb=SON.agua(pTb,{fc:4200}),sKn=SON.roce(pTe,{u:60,g:.05,f:1300}),sB=SON.roce(pJ(1),{u:.12,g:.09,f:2700,q:1.8});
let bo=0,gl=0;
function sonar(dt){const on=S.P>21?1:0;bo+=(on-bo)*Math.min(1,dt*2);sMo.set(49.4+.4*bo,.0036+.002*bo,.0036+.0022*bo);aCu.set({Q:2+26*bo,v:.6+.4*bo,k:.35+.25*bo});
 sKn.pon(S.P,dt);if(cam('enc',S.P>S.Tb+.05))SON.golpe('rele',{v:.24,pos:pTe});
 // la pesa mayor, de muesca en muesca; la menor, resbalando por su regla
 const n=Math.round(D.a);if(cam('mu',n))SON.golpe('metal',{v:.17,r:.95,pos:pJ(0)});sB.pon(D.b,dt);
 const t=Math.abs(D.th)>=TOP-1e-6;if(cam('tope',t)&&t)SON.golpe('metal',{v:.05+.5*Math.min(.3,Math.abs(D.v)),r:.62,pos:pBa});
 // al cambiar de líquido, el tubo se vacía y se llena: el tono sube con el nivel
 const s=D.tr;if(s>0){const l=s<.5?D.ol:S.l,h=cl(Math.abs(s-.5)*4-.1,0,1),mv=h>0&&h<1;aTb.set({Q:mv?(l?46:20):0,v:l?1.3:.7,L:.012+.105*(1-h),a:TRI,k:l?1:.7});if(mv&&s<.5){gl-=dt;if(gl<0){gl=.07+.10*Math.random();SON.golpe('b'+(8+Math.floor(Math.random()*3)),{v:.16,az:.2,pos:pTb})}}}else aTb.set({Q:0,v:1})}
