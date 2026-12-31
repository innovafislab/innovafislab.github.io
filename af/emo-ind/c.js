/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: g, calibración del amperímetro y del voltímetro; vn, ruido de fondo de la bobina de inducción (V); L, autoinducción de la primaria (H)
const newLab=()=>({g:[1+(rnd()-.5)*.008,1+(rnd()-.5)*.008],vn:.00022+rnd()*.0002,L:1e-3*(.97+rnd()*.06)});let LAB=newLab();const SESV=2;
// Cada parte guarda su montaje. gm, gr: mandos de la frecuencia del generador, gr × GMU[gm]; gw, forma de la onda (0 senoidal, 1 triangular, 2 cuadrada); u, amplitud (V); c, bobina de inducción que está dentro; m: polímetros de la primaria y de la secundaria; b, selector del polímetro de sobremesa
const parteI=p=>({nc:0,bo:true,on:true,gm:4,gr:p===1?1:10,gw:0,u:[1.88,.94,2.81,2.81][p],c:[0,0,2,4][p],b:4,m:[{on:true,d:'ACA200m',fu:true},{on:true,d:p===1?'ACV200m':'ACV2'}]});
const initState=()=>({part:0,e:[0,1,2,3].map(parteI)});let S=initState();const E=()=>S.e[S.part]; // al abrir, todo encendido y midiendo
const POL=[AMM,VOL];
/* ================= física ================= */
const MU0=4e-7*Math.PI,LW=PR.L,R1=.0375,RC=.3,RG=20; // longitud y radio medio del devanado de la primaria; su resistencia; la de la salida del generador
// longitud del devanado y diámetro eficaz de cada bobina de inducción, respecto al de la etiqueta (dispersión de fabricación); y su resistencia
const COB=[[.160,1.012,3.5],[.105,.994,2.2],[.053,1.018,1.1],[.160,.989,2.8],[.160,1.021,2.2],[.105,.986,.3],[.053,1.009,.15]];
const fsol=z=>{const a=z+LW/2,b=z-LW/2;return .5*(a/Math.hypot(R1,a)-b/Math.hypot(R1,b))}; // B(z)/(μ0 n1 I) en el eje
// flujo medio por espira, relativo al de una bobina infinita, con el centro de la de inducción en x (sobre el eje); fuera de la boca cae solo
const acopla=(i,x)=>{let s=0;const n=24,l=COB[i][0];for(let j=0;j<=n;j++)s+=fsol(x+(j/n-.5)*l)*(j===0||j===n?.5:1);return s/n};
// armónicos de cada forma de onda: [orden, amplitud respecto a la de la onda]
const ARM=[[[1,1]],[1,3,5,7,9,11].map(k=>[k,8/Math.PI**2/k**2]),Array.from({length:30},(_,i)=>[2*i+1,4/Math.PI/(2*i+1)])];
const fG=()=>{const e=E();return e.gr*GMU[e.gm]},Rsh={'2m':100,'20m':10,'200m':1};
// el cable del amperímetro está en el borne de mA: en el alcance de 10 A, o fuera de los de corriente, el circuito queda abierto
function solve(){const e=E(),p=podP('az',e.m[0].d),A=/^(AC|DC)A$/.test(p.fn)&&p.lab in Rsh,f=fG(),w=2*Math.PI*f;let I=0,V=0;const ci=CA.en;const M=ci<0?0:MU0*PR.n1*SOL[ci].n*Math.PI*(SOL[ci].d*COB[ci][1]/2)**2*Math.abs(acopla(ci,CA.x))*CA.k;
 if(e.on&&A&&e.m[0].fu){const R=RG+RC+Rsh[p.lab];for(const [k,a] of ARM[e.gw]){const i=e.u*a/Math.SQRT2/Math.hypot(R,k*w*LAB.L);I+=i*i;V+=(k*w*M*i)**2}I=Math.sqrt(I);V=Math.sqrt(V)}
 if(I>.2&&e.m[0].fu){e.m[0].fu=false;fusible();I=V=0} // más de 200 mA: se funde el fusible del amperímetro
 return {I,V,f,R2:ci<0?Infinity:COB[ci][2]}}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// la última cifra baila un poco, como en un polímetro de verdad
const baila=(v,p)=>{const r=Math.pow(10,-p.dec)/p.sc;return Math.abs(v)>2*r?v+gauss()*.3*r:v};
let NOW={I:0,V:0,f:0,R2:0};
function mide(){NOW=solve();const e=E(),a=AMM.p(),b=VOL.p(),f=NOW.f,rf=f<6e3?1:f<6e4?10:100;let ch=AMM.lee(a.fn==='ACA'?(a.lab==='10'?0:baila(NOW.I*LAB.g[0],a)):a.fn==='OHM'?null:0);
 ch=VOL.lee(b.fn==='ACV'?baila(Math.hypot(NOW.V,LAB.vn)*LAB.g[1],b):b.fn==='OHM'?(NOW.V>.002||!isFinite(NOW.R2)?null:{ohm:baila(NOW.R2+.12,b)}):0)||ch;
 ch=BMU.lee(e.on&&e.u>.004?Math.max(0,f+gauss()*.12*rf):0)||ch;if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()},ent=(v,n)=>cl(Math.round(v),0,n);
const mandosG=()=>{const e=E();GEN.M.pon(e.gm);GEN.R.pon(e.gr);GEN.S.pon(e.gw);GEN.A.pon(e.u)},tras=()=>{mide();if(AUGON)augSync();sig()};
function setGm(v){v=ent(v,5);const e=E();if(v===e.gm)return;e.gm=v;mandosG();SON.muesca(GEN.cen());tras()}
function setGr(v){v=cl(v,1,10);const e=E();if(v===e.gr)return;SON.gira(GEN.cen(),(v-e.gr)/9);e.gr=v;mandosG();tras()}
function setGw(v){v=ent(v,2);const e=E();if(v===e.gw)return;e.gw=v;mandosG();SON.muesca(GEN.cen());tras()}
function setU(v){v=cl(v,0,10);const e=E();if(v===e.u)return;SON.gira(GEN.cen(),(v-e.u)/10);e.u=v;mandosG();tras()}
// frecuencia de una vez (deslizador): cambia de década solo cuando hace falta
function setF(f){f=cl(f,1,2e4);const e=E();let m=e.gm;while(m>0&&f<GMU[m]*(1-1e-9))m--;while(m<5&&f>GMU[m]*10*(1+1e-9))m++;const r=cl(f/GMU[m],1,10);if(m===e.gm&&Math.abs(r-e.gr)<1e-12)return;if(m!==e.gm)SON.muesca(GEN.cen());else SON.gira(GEN.cen(),(r-e.gr)/9);e.gm=m;e.gr=r;mandosG();tras()}
function setNc(v){const e=E();v=cl(v,-5,5);if(v===e.nc)return;SON.gira(GEN.cen(),(v-e.nc)/10);e.nc=v;GEN.N.pon(v);sig()} // nivel de continua: con corriente alterna no cambia nada
function enchufaB(){const e=E();e.bo=!e.bo;BMU.pon(e.bo);SON.palanca(BMU.cen(),.8);refresca();sig()}
function enchufa(){const e=E();e.on=!e.on;GEN.pon(e.on);SON.palanca(GEN.cen(),.8);tras()}
function setDial(i,id){const m=E().m[i];if(m.d===id)return;const dc=POL[i].p().i===podP(POL[i].mod,id).i;m.d=id;POL[i].set(id);if(dc)SON.tecla(POL[i].g.position,1.2);else SON.muesca(POL[i].g.position,.7,1.4);tras()}
function setB(v){const e=E();v=cl(v,0,8);if(v===e.b)return;e.b=v;BMU.set(v);BMU.ya();SON.muesca(BMU.cen(),.8,1.2);mide();sig()}
function enciende(i){const m=E().m[i];m.on=!m.on;POL[i].enc(m.on);SON.boton(POL[i].g.position,.8);mide();sig()}
// con el fusible fundido, el aviso parpadea en la pantalla del amperímetro
let FUT=0;function fusible(){const f=!E().m[0].fu,b=$('#fuseBtn');if(b)b.hidden=!f;const pon=v=>{if(AMM.fus(v))refresca()};clearInterval(FUT);FUT=0;pon(f);if(f){let v=true;FUT=setInterval(()=>{if(document.hidden)return;v=!v;pon(v)},480)}}
function cambiaF(){E().m[0].fu=true;SON.enchufa(AMM.g.position,.6);fusible();tras()}
/* ----- el cambio de bobina: sale la que hay dentro hasta la boca, se sueltan las clavijas, se cambian las bobinas y entra la nueva ----- */
// CA: c, la que lleva las clavijas (−1, ninguna); en, la que está en el tubo y conectada; me, lo metida que está (0, delante de la boca; 1, dentro del todo); pl, clavijas (1, puestas); us, de cada bobina: 0, en la mesa; 1, delante de la boca; x, su centro sobre el eje; k, lo que abraza el campo
const CA={c:0,en:0,me:1,pl:1,us:SOL.map((_,i)=>+!i),x:0,k:1},QY=V3(0,1,0),Q0=new THREE.Quaternion(),Q1=new THREE.Quaternion(),MB=new THREE.Matrix4(),VC=V3(),V1=V3(),ES=V3(1,1,1);
const pon=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};
// de pie → tumbada en el eje de la primaria, con las hembrillas arriba y hacia la boca (−x)
const TUM=new THREE.Matrix4().makeBasis(V3(0,0,1),V3(-1,0,0),V3(0,-1,0)),BOCA=PR.xi+PR.d1,FUE=.034;
const ejeX=(i,me)=>(-BOCA-FUE+SEC[i].H/2)*(1-me); // centro de la bobina sobre el eje: con me=0 asoma lo justo para llegar a sus bornes
const enEje=(i,x)=>mul(PRI.W,MX(x,PR.yc-(PR.Ri-SO.R)*cl((BOCA+SEC[i].H/2+x)/SEC[i].H,0,1),0),TUM,MX(0,-SEC[i].H/2,0)),dentro=(i,me)=>enEje(i,ejeX(i,me));
function pose(i,u,me=0){SOM.sucio=true;const o=SEC[i],s=LAY[LK].sit[i],h=o.H/2,xf=-BOCA-.012-h;if(u>=1){pon(o,dentro(i,me));return}
 if(u>.80){const k=sst(.80,1,u);pon(o,enEje(i,xf+(ejeX(i,0)-xf)*k));return} // por el eje, desde fuera
 // del banco a la boca: se levanta lo justo para pasar por encima de lo que tiene delante, y se tumba por el camino. Sale primero hacia delante, y va a la boca por delante de las demás, sobre la bobina de campo; en vertical, las de la fila de detrás se levantan más
 const D=enEje(i,xf),mx=sst(.22,.72,u),mz=sst(.05,.28,u),y0=s[3]+h+(LK==='T'&&i>2?.208:.092)*sst(0,.20,u);Q0.setFromAxisAngle(QY,s[2]||0);Q1.setFromRotationMatrix(MB.extractRotation(D));V1.set(0,h,0).applyMatrix4(D);const za=V1.z-.045;
 VC.set(s[0]+(V1.x-s[0])*mx,y0+(V1.y-y0)*sst(.60,.80,u),s[1]+(za-s[1])*mz+(V1.z-za)*sst(.50,.72,u));Q0.slerp(Q1,sst(.26,.62,u));MB.compose(VC,Q0,ES);pon(o,mul(MB,MX(0,-h,0)))}
const QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),GIR=[-90,-90]; // GIR: hacia dónde sale el cable de cada clavija, en el marco de la bobina
// clavijas: puestas en la bobina que las lleva, o sueltas en la mesa, delante de la boca
function clavijas(){const i=CA.c>=0?CA.c:E().c,D=mul(CA.c>=0&&CA.us[i]>=1?SEC[i].g.matrixWorld:dentro(i,0));for(const [q,p] of PLG.entries()){const m1=mul(D,SEC[i].j(p.s),MX(0,0,.0004,0,0,GIR[q]*DEG)),r=PRI.g.rotation.y,l=LAY[LK].plg,t=hacia(PRI.W,l[0],.0052,l[1]+p.s*.016),m0=mul(MX(t.x,t.y,t.z,0,r),new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)));
  const k1=sst(0,.70,CA.pl),k2=sst(.62,1,CA.pl);m0.decompose(PA,QA,VC);m1.decompose(PB,QB,VC);const n=rumbo(m1,0,0,1);PB.addScaledVector(n,.030*(1-k2));PA.lerp(PB,k1);PA.y+=.040*Math.sin(Math.PI*k1)*(1-k2);QA.slerp(QB,k1);MB.compose(PA,QA,ES);pon(p,MB)}cable('S1');cable('S2')}
const TI={sa:1.05,cl:.50,ca:1.65,tu:.23}; // tu: por dónde va la que vuelve a la mesa cuando se levanta la otra
function relevo(dt){const e=E(),ob=e.c;if(CA.c===ob&&CA.me===1&&CA.pl===1)return false;const p0=PRI.eje(-BOCA),pe=()=>{CA.x=CA.c<0?0:ejeX(CA.c,CA.me);CA.k=CA.c<0?0:1},corre=()=>{const a=CA.x;pe();SON.desliza(p0,CA.x-a)}; // corre: la bobina roza por dentro del tubo
 if(CA.c>=0&&CA.c!==ob){
  if(CA.me>0){const a=CA.me;CA.me=Math.max(0,a-dt/TI.sa*(.35+1.3*Math.sin(Math.PI*cl(a,.08,.92))));pose(CA.c,1,CA.me);clavijas();corre()}
  else if(CA.pl>0){if(CA.pl===1){SON.saca(p0);SON.saca(p0,.8)}CA.en=-1;CA.pl=Math.max(0,CA.pl-dt/TI.cl);if(CA.pl===0){SON.apoya(PLG[0].g.position,.35);clavijas();CA.v=CA.c;CA.c=-1}else clavijas();rotulo2()}}
 else if(CA.c<0){let li=true;for(let i=0;i<7;i++)if(i!==ob&&CA.us[i]>0){li=false;CA.us[i]=Math.max(0,CA.us[i]-dt/TI.ca);pose(i,CA.us[i]);if(CA.us[i]===0)SON.apoya(SEC[i].g.position,.6)}
  const ot=Math.max(...CA.us.map((u,i)=>i===ob?0:u));if(ot<TI.tu&&CA.us[ob]<1){CA.us[ob]=Math.min(1,CA.us[ob]+dt/TI.ca);pose(ob,CA.us[ob])}
  if(li&&CA.us[ob]===1){CA.c=ob;CA.me=0;CA.pl=0}clavijas()}
 else if(CA.pl<1){const a=CA.pl;CA.pl=Math.min(1,a+dt/(TI.cl*1.2));clavijas();if(a<.93&&CA.pl>=.93){SON.enchufa(p0);setTimeout(()=>SON.enchufa(p0,.8),70)}if(CA.pl===1){CA.en=ob;rotulo2();pe()}}
 else{const a=CA.me;CA.me=Math.min(1,a+dt/TI.sa*(.35+1.3*Math.sin(Math.PI*cl(a,.08,.92))));pose(ob,1,CA.me);clavijas();corre();if(CA.me===1){SON.apoya(p0,.35);if(AUGON)augSync();mcSync()}}
 if(performance.now()-CA.t>240||!CA.t){CA.t=performance.now();mide()}return true}
// de golpe: la bobina que toca, dentro, y las demás en su sitio
function quieta(){const c=E().c;Object.assign(CA,{c,en:c,me:1,pl:1,x:0,k:1});CA.us.fill(0);CA.us[c]=1;if(LK){SEC.forEach((_,i)=>pose(i,CA.us[i],1));clavijas()}rotulo2()}
function rotulo2(){const c=CA.en,d=c<0?'':'Ø '+Math.round(SOL[c].d*1000)+' mm';if(LK==='T')RT.sec.pon('SECUNDARIA',c<0?'ninguna':SOL[c].n+' espiras, '+d);else RT.sec.pon(c<0?'SECUNDARIA: NINGUNA':'SECUNDARIA: '+SOL[c].n+' ESPIRAS, '+d,'toca otra bobina para cambiarla')}
function cambia(i){const e=E();if(i===e.c||CA.pl<1&&CA.c<0&&CA.us[i]>0)return;e.c=i;if(AUGON)augSync();sig()}
function setPart(p){if(p===S.part)return;S.part=p;applyState();sig()}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro, altura]; sit: el de cada bobina de inducción, de pie; plg: dónde quedan las clavijas sueltas, en el marco de la primaria
const enP=(x,z)=>{const L=LAY[LK||'S'].pri,c=Math.cos(L[2]),s=Math.sin(L[2]);return [L[0]+x*c+z*s,L[1]-x*s+z*c]};
// Apaisado: en el banco, de izquierda a derecha, el generador, el polímetro de sobremesa y las bobinas de inducción, en fila; delante, en el centro, la bobina de campo, que es la protagonista, y a sus pies los dos polímetros de mano
const YB=BAN.y,LAY={S:{pri:[.010,.022,Math.PI],bmu:[-.115,-.298,.02,YB],gen:[-.405,-.262,.03],amm:[-.205,.332,.03],vol:[.215,.332,-.03],plg:[-.480,-.085],sit:SOL.map((_,i)=>[.078+.080*i,-.268,0,YB]),rp:[.030,.204,0],rs:[.030,.276,0]},
 // En vertical, igual, con las bobinas de inducción en dos filas, las cortas delante, y los polímetros más cerca. La bobina de campo se ve también de lado y entera (el profesor, 31 dic 2026: «lo que queremos es también que el experimento principal se vea bien […] De nada sirve una perspectiva así en diagonal»): la de inducción, al cambiarla, sale y entra por la derecha
 T:{pri:[.000,.060,Math.PI],bmu:[-.048,-.298,.01,YB],gen:[-.314,-.262,.02],amm:[-.185,.640,.02],vol:[.185,.640,-.02],plg:[-.395,-.150],sit:[[.152,-.285,0,YB],[.228,-.285,0,YB],[.304,-.285,0,YB],[.149,-.400,0,YB],[.224,-.400,0,YB],[.299,-.400,0,YB],[.374,-.400,0,YB]],rp:[.018,.300,0,1.80],rs:[.018,.405,0,1.80],rn:[.018,.462,0,1.36]}};
let LK='';
const K=k=>({P1:()=>[GEN.sal(GEN.cl.s),AMM.sal(AMM.cl.mA)],P2:()=>[AMM.sal(AMM.cl.COM),PRI.sal(PRI.cl.i)],P3:()=>[GEN.sal(GEN.cl.m),PRI.sal(PRI.cl.d)],F1:()=>[GEN.sal(GEN.cl.s2),BMU.sal(BMU.cl.Hz)],F2:()=>[GEN.sal(GEN.cl.m2),BMU.sal(BMU.cl.COM)],S1:()=>[PLG[0].cab(),VOL.sal(VOL.cl.V)],S2:()=>[PLG[1].cab(),VOL.sal(VOL.cl.COM)]})[k]();
const pr=(x,z,y=CABR+.0002)=>{const p=PRI.eje(x,y-PR.yc,z);return [p.x,p.y,p.z]};
// los dos de la bobina de inducción: por dentro del tubo, hasta la boca, y de ahí a la mesa; lo que queda por detrás de la clavija no cuenta
const viaS=(a,s)=>{const q=hacia(PRI.W.clone().invert(),a.p.x,a.p.y,a.p.z),y=PR.yc,o=s*.0055,P=[];for(let x=.10;x>-BOCA+.02;x-=.075)P.push([x,y-.014,o]);
 // al salir, cuelgan del labio de la boca y bajan a la mesa, curvándose hacia delante; en vertical, más pegados a la boca, para que no se salgan de la imagen
 if(LK==='T')P.push(...(s<0?[[-BOCA-.003,y-.024,o-.001],[-BOCA-.018,.077,-.014],[-BOCA-.0265,.060,-.044],[-BOCA-.0275,.034,-.080],[-BOCA-.0255,.010,-.116]]:[[-BOCA-.004,y-.024,o-.001],[-BOCA-.022,.076,-.006],[-BOCA-.0325,.059,-.034],[-BOCA-.0340,.034,-.068],[-BOCA-.0325,.010,-.106]]));else P.push(...(s<0?[[-BOCA-.002,y-.024,o-.002],[-BOCA-.030,.068,-.010],[-BOCA-.060,.042,-.022],[-BOCA-.082,.013,-.046]]:[[-BOCA-.004,y-.024,o-.001],[-BOCA-.040,.069,.001],[-BOCA-.076,.046,-.006],[-BOCA-.104,.014,-.030]]));return P.filter(p=>p[0]<q.x-(LK==='T'?.037:.030)).map(p=>pr(p[0],p[2],p[1]))};
// punto delante del frente del polímetro de sobremesa
const bu=(x,y,z)=>{const p=hacia(BMU.M,x,y,z);return [p.x,p.y,p.z]};
const ge=(x,y,z)=>{const p=hacia(mul(GEN.W,GEN.F),x,y,z);return [p.x,p.y,p.z]};
const zBF=BAN.f; // la cara de delante del banco
// del generador al polímetro de sobremesa, colgando de una clavija a la otra por delante de su asa
const FR={F1:([a,b])=>arcoC(a,b,.44,.010),F2:([a,b])=>arcoC(a,b,.40,.004)};
const VIA={S:{P1:()=>[[-.367,.128,zBF+.010],[-.376,.100,zBF+.020],[-.387,.060,zBF+.023],[-.402,.022,zBF+.028],[-.424,zBF+.050],[-.454,-.112],[-.486,-.045],[-.508,.035],[-.510,.110],[-.489,.180],[-.446,.239],[-.388,.290],[-.324,.333],[-.268,.367],[-.232,.014,.373]],P2:()=>[[-.176,.014,.372],[-.153,.384],[-.124,.365],[-.106,.302],[-.101,.222],[-.086,.156],[-.034,.114],[.060,.103],[.160,.101],[.260,.101],[.350,.105],[.415,.118],[.458,.122],[.484,.105],[.474,.012,.080]],P3:()=>[[-.342,.127,zBF+.009],[-.348,.100,zBF+.018],[-.357,.060,zBF+.021],[-.370,.022,zBF+.026],[-.392,zBF+.046],[-.418,-.136],[-.444,-.082],[-.460,-.034],[-.464,.006,-.013],[-.456,.014,-.002]],
  ...FR,S1:a=>[...viaS(a[0],-1),[.512,.146],[.484,.221],[.430,.281],[.366,.322],[.314,.352],[.284,.370],[.253,.012,.377]],S2:a=>[...viaS(a[0],1),[.542,.137],[.522,.225],[.466,.302],[.392,.355],[.326,.381],[.270,.389],[.231,.010,.383]]},
 T:{P1:()=>[[-.276,.128,zBF+.010],[-.280,.100,zBF+.020],[-.284,.060,zBF+.023],[-.289,.022,zBF+.028],[-.296,zBF+.054],[-.302,-.060],[-.303,.060],[-.300,.220],[-.292,.380],[-.284,.520],[-.280,.620],[-.272,.690],[-.248,.724],[-.212,.012,.692]],P2:()=>[[-.157,.012,.690],[-.138,.720],[-.117,.700],[-.113,.640],[-.115,.520],[-.119,.390],[-.112,.270],[-.076,.186],[.000,.158],[.130,.150],[.280,.150],[.380,.152],[.425,.146],[.447,.012,.124]],P3:()=>[[-.250,.127,zBF+.009],[-.252,.100,zBF+.018],[-.258,.060,zBF+.021],[-.268,.022,zBF+.026],[-.284,.0102,zBF+.043],[-.318,.0074,-.128],[-.376,-.092],[-.424,-.046],[-.446,.002],[-.4530,.008,.026],[-.4520,.015,.0355]],
  ...FR,S1:a=>[...viaS(a[0],-1),[.441,.225],[.428,.330],[.402,.450],[.368,.560],[.330,.650],[.292,.704],[.256,.718],[.228,.012,.694]],S2:a=>[...viaS(a[0],1),[.450,.216],[.441,.325],[.419,.450],[.388,.565],[.348,.662],[.302,.724],[.252,.741],[.214,.010,.702]]}};
function cable(k){const e=K(k),v=VIA[LK][k](e),H=k[0]==='S'?HS:HZ;H.set(k,...e,v.length?v:null,{})}
// el generador, en el banco: apoya los dos pies de atrás y la barra del asa plegada, que le levanta el frente 5,8°
function ponGen(x,z,a){const m=mul(MX(x,YB,z,0,a),MX(0,.0120,0,-.1007));pon(GEN,m);for(const f of GEN.re)f()}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const [k,o] of[['pri',PRI],['bmu',BMU],['amm',AMM],['vol',VOL]])o.sit(...L[k]);ponGen(...L.gen);SEC.forEach((_,i)=>pose(i,CA.us[i],CA.me));clavijas();for(const k of['P1','P2','P3','F1','F2'])cable(k);
 // los de la red: el del generador, echado en el banco hasta el canto de detrás; el del polímetro, que está en el mismo canto, cuelga hasta su clavija
 {const a=GEN.red(),b=BMU.red(),[r2,r1]=BAN.red,o={k2:.004,s:.008,R:.022},yr=BAN.y+.0034,m=(u,y,z)=>[b.p.x+(r2.p.x-b.p.x)*u,y,z];HR.set('M1',a,r1,[[a.p.x+.006,yr+.018,a.p.z-.030],[a.p.x+(r1.p.x-a.p.x)*.22,yr,a.p.z-.064],[a.p.x+(r1.p.x-a.p.x)*.62,yr,(a.p.z+BAN.b)/2-.006],[r1.p.x-.010,yr,BAN.b+.050],...BAN.cae(1)],o);HR.set('M2',b,r2,[m(.12,b.p.y-.020,b.p.z-.018),m(.55,.112,r2.p.z-.016),m(.92,.108,r2.p.z-.005)],o)}
 dePol();for(const [k,q] of[['pri',L.rp],['sec',L.rs],['not',L.rn]]){RT[k].visible=!!q;if(!q)continue;RT[k].position.set(q[0],.0003,q[1]);RT[k].rotation.y=q[2];RT[k].scale.setScalar(q[3]||1)}RT.pri.pon(...LK==='S'?['PRIMARIA: 485 ESPIRAS/m, Ø 75 mm','longitud 750 mm']:['PRIMARIA','485 espiras/m, Ø 75 mm']);rotulo2();if(AUGON)augSync()}
// los rótulos de los polímetros: delante de cada uno; en una ventana ancha y baja, a su lado, dentro del lazo de sus cables, para que el montaje salga más grande
let RANC=null;function dePol(){RANC=LK==='S'&&ANCHA();for(const [k,o,s] of[['amm',AMM,-1],['vol',VOL,1]]){const p=RANC?hacia(o.W,s*.158,0,-.171):hacia(o.W,0,0,LK==='T'?.186:.090);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y;RT[k].scale.setScalar(LK==='T'||RANC?1.15:1)}}
addEventListener('resize',()=>{if(LK==='S'&&!TALL&&RANC!==ANCHA()){dePol();invalidate()}});
// los rótulos de los polímetros también cuentan para el encuadre: ninguna ventanita los tapa
DESK.more=()=>[RT.amm,RT.vol].flatMap(q=>{q.updateMatrixWorld();return [-.061,.061].map(x=>V3(x,0,.0215).applyMatrix4(q.matrixWorld))}).concat(LK==='T'?[-1,1].map(k=>V3(k*.446,0,-.200)):[]); // en vertical, además, un poco de aire a los lados
/* ================= vistas ================= */
const VW={get S(){return [0,ANCHA()?.48:.55]},T:[0,.52],P:[0,.50]};
function applyState(){const e=E();mandosG();GEN.N.pon(e.nc);GEN.pon(e.on);BMU.set(e.b);BMU.pon(e.bo);BMU.ya();POL.forEach((o,i)=>{o.set(e.m[i].d);o.enc(e.m[i].on)});quieta();fusible();if(AUGON)augSync();mide();invalidate()}
function paso(dt){let r=relevo(dt);if(AUGON&&AUX.paso(dt))r=true;return r}
/* ================= lo que no se ve: corrientes y campo B ================= */
// Son alternas y se dibujan a cámara lenta. s = sen φ da el signo de la corriente de la primaria y de su campo; en la bobina de inducción la corriente va con −dB/dt, un cuarto de período detrás. Lo que se desplaza (los destellos, el dibujo de las espiras) es la carga: la integral de la corriente
const COR=corrientes(HZ,['P1','P2','P3']),COS=corrientes(HS,['S1','S2'],{col:'#fbe3fa'});HZ.on=()=>{if(AUGON)COR.pon()};HS.on=()=>{if(AUGON)COS.pon()};
const AUX=(()=>{let ok=false,ph=0,mP,mS,mB,mG,tP,tS,H,G,fan;const LW=PR.L,VS=[],SI=[],Q=new THREE.Matrix4(),q0=new THREE.Quaternion(),e0=V3(),HD=[];
 const uno=(g,m,o,par)=>{const q=augN(new THREE.Mesh(g,m));q.renderOrder=o;q.frustumCulled=false;par.add(q);return q};
 // espiras: una línea fina que da una vuelta por baldosa, con zonas más luminosas; al girarla, la corriente recorre el devanado
 const hel=wd=>{const t=canvasTex(256,256,(x,w,h)=>{const im=x.createImageData(w,h),d=im.data;for(let j=0;j<h;j++)for(let i=0;i<w;i++){let e=Math.abs(j-i);e=Math.min(e,h-e)/h;const o=(j*w+i)*4;d[o]=d[o+1]=d[o+2]=255;d[o+3]=Math.round(255*Math.exp(-((e/wd)**2))*(.30+.70*Math.pow(.5+.5*Math.cos(6*Math.PI*i/w),2)))}x.putImageData(im,0,0)});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
 // silueta de vidrio, para lo que queda dentro del tubo
 const vidrio=(c,a)=>new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,uniforms:{uC:{value:V3(...c)},uA:{value:a}},vertexShader:'varying vec3 vN,vP;void main(){vN=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 uC;uniform float uA;varying vec3 vN,vP;void main(){float c=abs(dot(normalize(vN),normalize(vP)));gl_FragColor=vec4(uC,uA*(.10+.80*pow(1.-c,2.2)));}'});
 // campo del solenoide finito, en el plano (ρ, z), y una línea que pasa por ρ0 en el centro
 const NL=40,SG=24,Bf=(r,z)=>{let br=0,bz=0;for(let k=0;k<NL;k++){const z0=-LW/2+(k+.5)*LW/NL;for(let i=0;i<SG;i++){const f=(i+.5)/SG*2*Math.PI,c=Math.cos(f),dx=r-R1*c,dy=R1*Math.sin(f),dz=z-z0,r3=Math.pow(dx*dx+dy*dy+dz*dz,1.5);br+=R1*c*dz/r3;bz+=(R1*R1-R1*r*c)/r3}}return [br,bz]};
 const traza=r0=>{const P=[[r0,0]];let r=r0,z=0;for(let i=0;i<220;i++){const h=.008,[a,b]=Bf(r,z),m=Math.hypot(a,b)||1,[c,d]=Bf(r+a/m*h/2,z+b/m*h/2),n=Math.hypot(c,d)||1;r=Math.max(0,r+c/n*h);z+=d/n*h;if(z>LW/2+.150||r>.105)break;P.push([r,z])}return [...P.slice(1).reverse().map(([a,b])=>[a,-b]),...P]};
 function haz_(){ok=true;G=new THREE.Group();G.position.set(0,PR.yc,0);G.rotation.z=-Math.PI/2;PRI.g.add(G); // en G, el eje de la bobina es y
  tP=hel(.075);tP.repeat.set(1,LW*.985/.0125);mP=new THREE.MeshBasicMaterial({map:tP,color:lin('#fff3cf'),transparent:true,depthWrite:false,toneMapped:false});uno(new THREE.CylinderGeometry(PR.R+.0013,PR.R+.0013,LW*.985,72,1,true),mP,8,G);
  mB=new THREE.MeshBasicMaterial({color:lin(LB_COL),transparent:true,depthWrite:false,toneMapped:false});mG=mB.clone();mG.depthTest=false;
  const po=[],ix=[],suelo=PR.yc-.006;for(const [r0,A] of[[0,[0]],[.011,[0,90,180,270]],[.023,[45,135,225,315]]]){const L=traza(r0);for(const g of A){const f=g*DEG,P=L.map(([r,z])=>V3(r*Math.cos(f),z,r*Math.sin(f))).filter(p=>p.x<suelo),cv=new THREE.CatmullRomCurve3(P),T=new THREE.TubeGeometry(cv,150,.0016,7,false),n=po.length/3;po.push(...T.attributes.position.array);for(const i of T.index.array)ix.push(i+n);for(const u of r0?[.06,.30,.5,.70,.94]:[.12,.31,.5,.69,.88])HD.push([cv.getPointAt(u),cv.getTangentAt(u)])}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(po),3));g.setIndex(ix);uno(g,mG,7,G);uno(g,mB,9,G);H=augN(new THREE.InstancedMesh(new THREE.ConeGeometry(.0056,.0180,14),mB,HD.length));H.renderOrder=9;H.frustumCulled=false;G.add(H);
  letra(PRI.g,'B',[0,0,0],.040);letra(PRI.g,'I',[.024,PR.yc+.094,0],.040,'#c98a00');VS.push(...PRI.g.children.slice(-2));
  // la bobina de inducción que está dentro: su silueta y su corriente
  tS=hel(.13);mS=new THREE.MeshBasicMaterial({map:tS,color:lin('#e070dc'),transparent:true,depthTest:false,depthWrite:false,toneMapped:false});const mv=vidrio([.97,.86,.99],.72);
  SEC.forEach((o,i)=>{const {d,l}=SOL[i],r=d/2,h=o.H,e=SO.e,y0=(h-l)/2,q=uno(new THREE.LatheGeometry([[SO.R,0],[SO.R,e],[r,e],[r,h-e],[SO.R,h-e],[SO.R,h]].map(p=>new THREE.Vector2(...p)),48),mv,7.2,o.g),c=new THREE.CylinderGeometry(r+.0012,r+.0012,l,48,1,true),uv=c.attributes.uv;c.translate(0,y0+l/2,0);for(let j=0;j<uv.count;j++)uv.setY(j,uv.getY(j)*l/.0085);SI.push([q,uno(c,mS,9.5,o.g)])});
  fan=['S1','S2'].map((n,i)=>({n,c:null,q:uno(new THREE.BufferGeometry(),vidrio(i?[.10,.10,.12]:[1,.80,.16],.95),7.3,SC)}))}
 // el tramo de los dos cables que va por dentro
 function dentroT(){const M=PRI.W.clone().invert(),v=V3();for(const f of fan){const c=HS.c[f.n];if(!c||f.c===c)continue;f.c=c;const P=[];for(let u=0;u<=1;u+=.012){const p=c.getPointAt(u);P.push(p);if(v.copy(p).applyMatrix4(M).x<-BOCA+.006)break}f.q.geometry.dispose();f.q.geometry=P.length>3?new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),P.length*2,CABR,8,false):new THREE.BufferGeometry()}}
 const O={ver(){const on=AUGON,I=on&&NOW.I>1e-6;if(on&&!ok)haz_();if(!ok)return false;const me=CA.c>=0&&CA.pl===1,q=me&&CA.me===1;G.visible=I;for(const s of VS)s.visible=I;VS[0].position.set(...(LK==='T'?[PR.L/2-.015,PR.yc+.070,-.105]:[PR.L/2+.098,PR.yc+.050,0]));SI.forEach(([a,b],i)=>{a.visible=on&&me&&CA.c===i&&CA.me>.02;b.visible=I&&q&&CA.c===i});for(const f of fan)f.q.visible=on&&q;if(on&&q)dentroT();if(on){COR.pon();COS.pon()}return I},
  paso(dt){const I=O.ver();if(!I){if(ok){COR.anda(false,0);COS.anda(false,0)}return false}ph=(ph+dt*2*Math.PI*.4*Math.sqrt(Math.max(100,NOW.f)/500))%(2*Math.PI);O.fase(ph,dt);return true},
  fase(f,dt=0){ph=f;const s=Math.sin(f),c=Math.cos(f),sg=s<0?-1:1,am=Math.abs(s)**.7,ac=Math.abs(c)**.7,kI=Math.min(1,.12+.88*NOW.I/.06),kV=Math.min(1,.12+.88*NOW.V/.5);
   tP.offset.x=.8*kI*c;mP.opacity=kI*(.10+.50*am);mB.opacity=kI*(.45+.55*am);mG.opacity=kI*(.26+.40*am);const t=.25+.75*am;HD.forEach(([p,d],i)=>{q0.setFromUnitVectors(e0.set(0,sg,0),d);H.setMatrixAt(i,Q.compose(p,q0,VC.set(t,t,t)))});H.instanceMatrix.needsUpdate=true;
   if(CA.c>=0){const r=rumbo(SEC[CA.c].W,0,1,0).dot(rumbo(PRI.W,1,0,0))<0?-1:1;tS.offset.x=.8*kV*s*r;mS.opacity=kV*(.18+.75*ac)}
   for(const [n,g] of[['P1',1],['P2',1],['P3',-1]])COR.set(n,g*kI);COR.anda(true,dt,-c);const v=CA.pl===1&&CA.c>=0?.45*kV:0;COS.set('S1',v);COS.set('S2',-v);COS.anda(v>0,dt,-s)}};return O})();
function augSync(){AUX.ver();if(!AUGON){COR.anda(false,0);COS.anda(false,0)}invalidate()}
function reinicio(){S=Object.assign(initState(),{part:S.part});applyState();mcSync()} // las cuatro partes, como al abrir
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(Array.isArray(x.g)&&x.g.length===2&&x.g.every(v=>n(v,.99,1.01))&&n(x.vn,.0002,.0005)&&n(x.L,.9e-3,1.1e-3)))return;LAB={g:x.g.slice(),vn:x.vn,L:x.L};const o=initState();S={part:n(s.part,0,3)?Math.round(s.part):0,e:o.e.map((d,p)=>{const q=(Array.isArray(s.e)&&s.e[p])||{},v=(k,a,b)=>n(q[k],a,b)?q[k]:d[k],m=(q.m||[]);return {nc:v('nc',-5,5),bo:q.bo!==false,on:q.on!==false,gm:Math.round(v('gm',0,5)),gr:v('gr',1,10),gw:Math.round(v('gw',0,2)),u:v('u',0,10),c:Math.round(v('c',0,6)),b:Math.round(v('b',0,8)),m:[0,1].map(i=>{const t=m[i]||{};return Object.assign({on:t.on!==false,d:podP('az',t.d)?t.d:d.m[i].d},i?{}:{fu:t.fu!==false})})}})}}
/* ================= piezas que se manejan ================= */
const detG=()=>{const m=mul(GEN.W,GEN.F),n=rumbo(m,0,0,-1);return [hacia(m,0,.070,-CPQ.D),.52,Math.atan2(n.x,n.z)+.35,.30]};
const detB=()=>{const m=BMU.M,n=rumbo(m,0,0,-1);return [hacia(m,-.02,.055,-BU.D),.56,Math.atan2(n.x,n.z)-.35,.30]};
// de cerca, el generador: algo desde arriba, para que la bobina de campo, que está delante, no tape su salida
const verG=()=>{const [q,d,a]=GEN.vista();return [V3(q.x,q.y+(LK==='T'?0:.022),q.z),d*(LK==='T'?1:1.10),a,.46]};
const KEYS={gen:{dbl:()=>verG()},gsw:{tap:enchufa,dbl:detG,des:1},bsw:{tap:enchufaB,dbl:detB,des:1},pri:{dbl:()=>[PRI.eje(-.20),.62,PRI.g.rotation.y*.35,.42]},plg:{dbl:()=>[PRI.eje(-BOCA),.40,.85,.34]}};
{const e=new THREE.Mesh(new THREE.PlaneGeometry(.0270,.0200),new THREE.MeshBasicMaterial({visible:false}));e.applyMatrix4(mul(GEN.F,MX(0,0,-CPQ.D,0,Math.PI),MX(.0480,CPY+.0300,.0080)));e.userData={pick:true,k:'gsw',noFit:true,noFis:true};GEN.g.add(e)} // el interruptor de red, detrás, sobre la toma
{const e=new THREE.Mesh(new THREE.PlaneGeometry(.0270,.0200),new THREE.MeshBasicMaterial({visible:false}));e.applyMatrix4(mul(BMU.F,MX(0,0,-BU.D,0,Math.PI),MX(-.0740,.0680,.0085)));e.userData={pick:true,k:'bsw',noFit:true,noFis:true};BMU.g.add(e)}tag(GEN.SW,'gsw');tag(BMU.SW,'bsw');mandoK('gN',GEN.N,{get:()=>E().nc,set:setNc,p:.1,r:1},verG);vivosK(BMU);
tag(GEN.B,'gen');tag(GEN.B2,'gen');tag(PRI.B,'pri');for(const p of PLG)tag(p.B,'plg');SEC.forEach((o,i)=>{tag(o.B,'so'+i);KEYS['so'+i]={tap:()=>cambia(i),dbl:()=>CA.us[i]>0?[hacia(o.W,0,o.H*.55,0),.34,o.g.rotation.y,.55]:cerca([0,o.H,o.H+.02].flatMap(y=>[...Array(10).keys()].map(k=>hacia(o.W,(SO.R+.004)*Math.cos(k*Math.PI/5),y,(SO.R+.004)*Math.sin(k*Math.PI/5)))),o.g.rotation.y,.70,.26),des:1}}); // de cerca, la bobina entera, con su rótulo de arriba
mandoK('gM',GEN.M,{get:()=>E().gm,set:setGm,p:1,r:1},KEYS.gen.dbl);mandoK('gR',GEN.R,{get:()=>E().gr,set:setGr,p:.02,r:1},KEYS.gen.dbl);mandoK('gS',GEN.S,{get:()=>E().gw,set:setGw,p:1,r:1},KEYS.gen.dbl);mandoK('gA',GEN.A,{get:()=>E().u,set:setU,p:.02,r:0},KEYS.gen.dbl);
POL.forEach((o,i)=>polK(o,id=>setDial(i,id),()=>enciende(i)));sobreK(BMU,setB);
const HLG={gr:[GEN.R.B,GEN.M.B],ga:[GEN.A.B]};
/* ================= el fusible de mA ================= */
{const b=document.createElement('button');b.type='button';b.className='fbtn';b.id='fuseBtn';b.hidden=true;b.textContent='Fusible de mA fundido · Cambiar fusible';b.onclick=cambiaF;box.parentNode.appendChild(b)}
/* ================= panel ================= */
partes([['1','intensidad'],['2','frecuencia'],['3','espiras'],['4','sección']],()=>S.part,setPart);
// en las partes 3 y 4, la bobina de inducción: 100, 200 o 300 espiras, y 26, 33 o 41 mm de diámetro
{const L={2:[2,1,0],3:[4,3,0]},row=mcRow('segs bob');row.setAttribute('role','group');for(let j=0;j<3;j++){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.onclick=()=>{const q=L[S.part];if(q)cambia(q[j])};row.appendChild(b);MC.push(()=>{const q=L[S.part];if(!q)return;const c=q[j],t=S.part===2?SOL[c].n+'<span class="lg"> '+LNG.t('espiras','turns')+'</span>':'Ø '+Math.round(SOL[c].d*1000)+' mm',on=E().c===c;if(b._t!==t){b._t=t;b.innerHTML=t}if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}
 MC.push(()=>{const v=S.part>1;if(row._v===v)return;row._v=v;row.style.display=v?'':'none';row.nextElementSibling.style.display=v?'none':''});LNG.cambio.push(()=>{row.setAttribute('aria-label',LNG.t('Bobina de inducción','Induction coil'));mcSync()});row.setAttribute('aria-label',LNG.t('Bobina de inducción','Induction coil'))}
mcSl(()=>({l:()=>'<span class="lg">Frecuencia </span><i>f</i>',n:'Frecuencia del generador',a:0,b:20000,s:50,f:10,g:()=>fG(),w:v=>setF(Math.max(1,v)),hl:'gr'}));
mcSl(()=>({l:()=>'<span class="lg">Amplitud </span><i>U</i>',n:'Amplitud del generador',a:0,b:10,s:.01,f:.01,g:()=>E().u,w:setU,hl:'ga'}));
polB([['Amperímetro',AMM,'Amper.'],['Voltímetro',VOL,'Volt.']]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,TI,SOM,pasa(t,h=.02){for(let q=0;q<t-1e-9;q+=h)relevo(h);invalidate()},K,PRI,BMU,GEN,AMM,VOL,SEC,PLG,HZ,HS,HR,CA,COB,SOL,LAY,VIA,E,solve,mide,setGm,setGr,setGw,setU,setF,setDial,setB,enciende,enchufa,cambia,cambiaF,setPart,quieta,pose,clavijas,cable,layout,relevo,COR,COS,AUX,fG,NOW:()=>NOW,enP};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({gA:0});SEC.forEach((o,i)=>dclPon({['so'+i]:()=>CA.us[i]>0}));
