/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// Las gotas golpean el embudo de acero, más seguidas cuanto más llueve; el balancín vuelca y da en su tope, y el agua cae al vaso; la bomba zumba más deprisa si da más caudal, y se oye pasar cada rodillo; y suenan el pulsador, el selector de años, el interruptor y el aviso del final. El balancín y las teclas son grabaciones
const pEm=()=>enT(0,.440,0),pBl=()=>enT(0,LU.YT+.10,0),pVa=()=>enT(0,.100,0),pBm=()=>enC(.100,.116,.02),pMd=()=>enC(-.056,.040,0),R_=Math.random;
const sBo=SON.motor(pBm,{n:2,R:[[104,6,1],[232,7,.34],[560,8,.12]],lo:260,hi:2300,am:.22,s:.08}),sDe=SON.agua(pEm,{fc:9000});let gA=0,cA=0,vA=0,rA=0,dv=0;
function sonar(dt){const on=S.f===1&&S.vel?1:0,q=on?D.q/1.6:0;sBo.set(on?16+30*Math.min(1,q):0,on?.0040+.0032*q:0,on?.0012+.0010*q:0);
 {const k=Math.floor(GI*3/(2*Math.PI));if(k!==rA&&on)SON.golpe('goma',{v:.022,r:1.5+.2*R_(),pos:pBm});rA=k}
 // gotas en el embudo: unas chapotean en el agua que resbala y otras suenan a chapa
 {const n=Math.min(7,SO.go-gA),x=AUGON?1.15:1;for(let i=0;i<n;i++){const t=R_()*.04;SON.gota({r:.0006+.0007*R_()*R_(),v:(.030+.050*R_())*x,p:.8,fc:9000,t,pos:pEm});if(R_()<.55)SON.golpe('metal',{v:(.008+.016*R_())*x,r:2.0+1.5*R_(),fc:8200,t,pos:pEm})}gA=SO.go;const v=S.vel>1&&on;sDe.set(v?{Q:3.5*D.q*(S.vel>10?2.2:1),v:1.2,k:.30}:{Q:0,v:1})}
 // un vuelco: suelta, gira y da en el tope
 {const n=SO.vu-vA;dv-=dt;if(n>0&&dv<=0){dv=.05;const x=AUGON?1.4:1;SON.golpe('capsula',{v:.07*x,r:1.1,pos:pBl});SON.golpe('tope',{v:.10*x,r:.88,fc:5200,t:.15,pos:pBl});SON.golpe('capsula',{v:.20*x,r:.80,t:.152,pos:pBl})}vA=SO.vu}
 {const n=Math.min(4,SO.ch-cA);for(let i=0;i<n;i++)SON.gota({r:.0013+.0014*R_(),v:.055+.060*R_(),t:R_()*.04,pos:pVa});cA=SO.ch}
 const f=cam('f',S.f);if(f){SON.golpe('boton',{v:S.f===2&&D.fin?0:.26,pos:pMd});if(S.f===2&&D.fin){for(const t of[0,.16,.32])SON.golpe('pitido',{v:.045,az:0,t,pos:pBm});D.fin=0}}
 if(cam('T',S.T))SON.golpe('muesca',{v:.30,pos:pMd});if(cam('on',S.on))SON.golpe('bascula',{v:.38,pos:pMd})}
//@@FILE ../common/met_voz.js
