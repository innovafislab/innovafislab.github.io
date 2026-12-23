/* ================= los sonidos de la práctica ================= */
// El hilo pulsado: su frecuencia es la que mide el contador, y los armónicos impares, que se apagan antes, le dan el timbre. Si se cambia la tensión mientras suena, el tono sube o baja. A cámara lenta vibra tan despacio que no se oye
const NA=11,pHi=V3(0,YC,0),pPa=V3(XT-.010,YE,.01),pOs=V3(-.190,.12,-.18),pDi=()=>V3(XD()-.12,YE,0),pC=i=>()=>CUN[i].g.position,tHi=SON.tonos(pHi,NA,{sf:.03,s:.010}),sPa=SON.roce(pPa,{u:18,g:.11,f:1150,q:3.2}),sC=[0,1].map(i=>SON.roce(pC(i),{u:.35,g:.16,f:1250}));
let gA=[],A0=0,pP=9,vT=0;
function sonar(dt){const h=S.h,d=LAB.d[h],T=Math.max(1,D.T*LAB.k),l=lon(),lenta=AUGON&&!WIN;
 if(D.tp<pP-1e-9&&D.A>0){A0=D.A;const p=.5+(Math.random()-.5)*.05;gA=[];for(let n=1;n<=NA;n++)gA.push(Math.abs(Math.sin(n*Math.PI*p))/Math.pow(n,.85));if(!lenta)SON.golpe('dedo',{v:.20,pos:pHi})}pP=D.tp;
 const on=!lenta&&D.A>1e-4&&A0>0,B=Math.PI**3*HIL[h].E*d**4/(64*T*l*l),fd=(D.fl||frec())/frec(),f1=frec()*Math.sqrt(D.T/S.T)*fd,q=[];
 for(let n=1;n<=NA;n++)q.push(on?[n*f1*Math.sqrt((1+B*n*n)/(1+B)),.085*gA[n-1]*Math.pow(Math.min(1,D.A/A0),1+.16*(n*n-1)/(1+.05*n*n))*Math.min(1,A0/.008)]:null);tHi.set(q);
 // la palomilla chirría un poco y da un chasquido cada media vuelta
 sPa.pon(D.T,dt);const g=Math.floor(PAL.rotation.y/Math.PI);if(cam('pal',g))SON.golpe('metal',{v:.05,r:.7,az:.2,pos:pPa});
 [S.x1,S.x2].forEach((x,i)=>{const v=sC[i].pon(x,dt);if(cam('cu'+i,v>.02)&&v<=.02)SON.golpe('mesa',{v:.10,r:1.8,pos:pC(i)})});
 if(cam('td',S.td))SON.golpe('salto',{v:.26,pos:pOs});if(cam('vd',S.vd))SON.golpe('salto',{v:.26,r:1.08,pos:pOs});
 if(cam('hi',h)){SON.golpe('metal',{v:.14,r:1.1,pos:pHi});SON.golpe('mesa',{v:.16,r:1.4,t:.09,pos:pC(1)})}}
