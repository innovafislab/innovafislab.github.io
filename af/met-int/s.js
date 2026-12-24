/* ================= los sonidos de la práctica ================= */
// El motor del termostato zumba y su bomba remueve el agua; al empezar y al dejar de calentar a tope salta un relé. Al cambiar el agua se oye cómo se vacía y se llena la cuba
const pTe=V3(TMX,PNY,TMZ),pCu=V3(TMX,.09,TMZ+.03),pLl=V3(BCX,.10,0),sMo=SON.motor(pTe,{n:2,R:[[100,6,1],[300,10,.3],[620,10,.1]],lo:200,hi:1800,am:.1}),aCu=SON.agua(pCu,{fc:3200}),aLl=SON.agua(pLl,{fc:3600}),sKn=SON.roce(pTe,{u:60,g:.05,f:1300});
let gLl=0;
function sonar(dt){const p=S.on?S.vel?1:.55:0,h=D.c?0:1;sMo.set(49.7,.0056*p,.0056*p*(.3+.7*h));aCu.set({Q:26*h*p,v:1,k:.58*h*p});sKn.pon(S.P,dt);if(cam('enc',D.u>.97))SON.golpe('rele',{v:.24,pos:pTe});
 // la cuba se vacía con un gorgoteo y se llena con un chorro cuyo tono sube con el nivel
 const v=D.c>0&&D.c<TVA,l=D.c>TVA+TES;if(l&&D.h<.995)aLl.set({Q:170,v:1.6,L:.015+.110*(1-D.h),a:.060,k:1.1});else if(v)aLl.set({Q:60,v:.8,L:.03+.09*D.h,a:.050,k:.6});else aLl.set({Q:0,v:1});if(v){gLl-=dt;if(gLl<0){gLl=.06+.09*Math.random();SON.golpe('b'+(8+Math.floor(Math.random()*3)),{v:.16,az:.2,pos:pLl})}}
 if(cam('vel',S.vel===0))SON.golpe('clic',{v:.05,pos:pTe});if(cam('on',S.on))SON.golpe('salto',{v:.34,r:.92,pos:pTe});if(cam('lim',S.lim))SON.golpe('salto',{v:.18,r:1.3,pos:pTe});if(cam('av',D.av)&&!D.c)SON.golpe('rele',{v:.20,pos:pTe});for(const k in DTK)if(cam('d'+k,DTK[k].g.position.z<0)&&DTK[k].g.position.z<0)SON.golpe('dedo',{v:.09,r:1.8,pos:()=>GDI.position})}
//@@FILE ../common/met_voz.js
