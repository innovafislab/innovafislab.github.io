/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: calibración de la fuente, del polímetro y del amplificador; condensador, capacidades; cero del amplificador (V) y su deriva (V/s)
function newLab(){const u=k=>1+(rnd()-.5)*2*k;return {gV:u(.008),gW:u(.004),gA:u(.004),kC:u(.006),c:[u(.012),u(.010),u(.012)],of:(rnd()<.5?-1:1)*(.0015+.0025*rnd()),dr:(rnd()-.5)*5e-5}}
let LAB=newLab();const SESV=1;
// al abrir, todo encendido y la esfera grande ya medida a 1 kV. part: 0, esferas; 1, condensador esférico; sel: esfera que se mide (0, la de 1 cm; 1, la de 6 cm); v: tensión de la fuente en la parte 1 (kV); w, en la 2 (V); on: encendida
// Q: carga de cada esfera y de los hemisferios (nC); Qa: la que tiene el condensador del amplificador (nC); ul: lo último que se ha hecho; mo, ze, ga, tc: mandos del amplificador; d1, d2: selectores de los polímetros; cm: 1, ya se ha medido el condensador, o se ha empezado sin medirlo
const initState=()=>({part:0,sel:1,v:1,w:100,on:1,Q:[0,0,0],Qa:0,ul:'n',mo:0,ze:0,ga:0,tc:1,d1:'DCV20',d2:'DCV1000',ini:1,cm:0});let S=initState();
const D={v:0,V0:0,tV:-1e9,y0:0,tY:-1e9,tl:0,rel:0,pide:null,con:'',fk:1,bo:0,mv:null,cola:'',ch:0,k:0,kd:'DCV20'};
/* ================= física ================= */
// CES: capacidad de cada conductor respecto de lo que lo rodea, en pF (esfera de 1 cm, esfera de 6 cm y los dos hemisferios juntos); CME: la parte que comparte con la alta tensión: el cable que ha quedado en la mesa o, en la parte 2, la esfera interior. CCA: el condensador del amplificador (nF); TAF: lo que tarda en perderse la carga por los soportes (s)
const CES=[1.18,7.07,11.6],CME=[.016,.10,3.29],CCA=10,TAF=900,CS=k=>CES[k]*LAB.c[k],CM=k=>CME[k]*(k===2?LAB.c[2]:1);
const Vpon=()=>D.rel||!S.on||D.se!==null?0:S.part?S.w*LAB.gW/1000:S.v*LAB.gV; // tensión que da la fuente (kV)
const Vhv=()=>{const v=Vpon();return v+(D.V0-v)*Math.exp(-(performance.now()-D.tV)/190)},desdeV=()=>{D.V0=Vhv();D.tV=performance.now()}; // los condensadores de la fuente tardan un poco en vaciarse
const quien=()=>S.part?2:S.sel;
// lo que hay en contacto. D.con: clavija que toca ahora la esfera (g, la de alta tensión; y, la de tierra; n, la del amplificador); D.fk: lo que ese contacto se aparta del ideal, distinto cada vez: la mano y el cable no quedan nunca en el mismo sitio; D.bo: botón blanco apretado. Cargas en nC, tensiones en kV
function reparte(){const k=quien(),V=Vhv();if(D.con==='g')S.Q[k]=(CS(k)-CM(k))*V*D.fk;else if(D.con==='y')S.Q[k]=-CM(k)*V*D.fk;else if(D.con==='n'){const C=CCA*LAB.kC*1000,U=S.mo||D.bo?0:(S.Q[k]+S.Qa+CM(k)*V)/(CS(k)+C);S.Q[k]=CS(k)*U-CM(k)*V;S.Qa=C*U}if(D.bo||S.mo)S.Qa=0}
// desde la última vez: lo que se pierde por los soportes y lo que mete la entrada del amplificador
function corre(){const t=performance.now(),dt=cl((t-D.tl)/1000,0,1.5);D.tl=t;if(dt<=0)return;const V=Vhv();for(let k=0;k<3;k++){const q=-(k===quien()?CM(k)*V:0);S.Q[k]=q+(S.Q[k]-q)*Math.exp(-dt/TAF)}if(!S.mo)S.Qa+=LAB.dr*CCA*LAB.kC*dt;reparte()}
const Vsal=()=>{const v=(S.Qa/(CCA*LAB.kC)+LAB.of+S.ze/1000)*LAB.gA*Math.pow(10,S.ga);return cl(v,-10.6,10.6)}; // a la salida del amplificador (V)
// el amplificador tarda en llegar al valor nuevo lo que diga su constante de tiempo: va de y0 al valor actual desde el instante tY
const TCS=[0,.1,.3,1,3],Vya=()=>{const v=Vsal();return v+(D.y0-v)*Math.exp(-(performance.now()-D.tY)/(1000*TCS[S.tc]+40))},desdeY=()=>{D.y0=Vya();D.tY=performance.now()},quieta=()=>{D.tY=D.tV=-1e9};
/* ================= mover cosas ================= */
let tS=0;const sigue=()=>{clearTimeout(tS);let n=0;const f=()=>{mide();if(++n<8)tS=setTimeout(f,150)};tS=setTimeout(f,50)},sig=()=>{mcSync();sigue();invalidate()};
const perV=()=>SAT.V.pon(S.part?S.w/500:S.v); // el mando grande recorre 10 kV entre las tomas de los extremos y 5 kV entre las de abajo
function setV(v){v=Math.round(cl(v,0,10)*10)/10;if(v===S.v||S.part)return;corre();desdeV();S.v=v;perV();sig()}
function setW(v){v=Math.round(cl(v,0,1000)/2)*2;if(v===S.w||!S.part)return;corre();desdeV();S.w=v;perV();sig()}
// su interruptor está detrás. mu: ya ha sonado
function setOn(v,mu){v=v?1:0;if(v===S.on)return;corre();desdeV();S.on=v;luces();vivPon(SAT.B,'red',v);if(!mu)SON.bascula(SAT.g.position);sig()}SAT.B.enc=v=>setOn(v,1);
// selector de las tomas: 0, las dos de arriba; 1, las de los extremos; 2, las dos de abajo. Si no está en las de los cables, a ellos no les llega tensión (D.se)
const seP=()=>S.part?2:1,luces=()=>SAT.luces(D.se??seP(),S.on);
function setSe(i){i=cl(Math.round(i),0,2);if(i===(D.se??seP()))return;corre();desdeV();D.se=i===seP()?null:i;luces();SON.muesca(SAT.g.position,1);sig()}
function setSel(k){if(k===S.sel||S.part||D.mv||D.rel||CCM.on)return;S.sel=k;S.ul=Math.abs(S.Q[k])>.02?'carga':'mide';sig()}
function setD1(id){if(id===S.d1)return;S.d1=id;MV1.set(id);SON.dial(MV1.g.position);sig()}
function setD2(id){if(id===S.d2)return;S.d2=id;MV2.set(id);SON.dial(MV2.g.position);sig()}
// mandos del amplificador
const amg=(k,v,K)=>{if(v===S[k])return;corre();desdeY();S[k]=v;K.pon(v);reparte();sig()};
function setMo(v){v=Math.round(cl(v,0,1));if(v!==S.mo){amg('mo',v,AMP.M);SON.muesca(AMP.g.position,.9,1.1)}}
function setGa(v){v=Math.round(cl(v,0,5));if(v!==S.ga){amg('ga',v,AMP.A);SON.muesca(AMP.g.position,.9,1.1)}}
function setTc(v){v=Math.round(cl(v,0,4));if(v!==S.tc){amg('tc',v,AMP.T);SON.muesca(AMP.g.position,.9,1.1)}}
function setZe(v){v=Math.round(cl(v,-20,20)*10)/10;if(v!==S.ze){amg('ze',v,AMP.Z);}}
// el botón blanco descarga el condensador de la entrada
let tB=0;function boton(mu){corre();desdeY();D.bo=1;AMP.pulsa(1);reparte();if(mu!==1)SON.boton(AMP.g.position,.8);clearTimeout(tB);tB=setTimeout(()=>{corre();D.bo=0;AMP.pulsa(0);sig()},260);sig()}
/* ----- posturas de las piezas ----- */
const lerp=(a,b,t)=>a+(b-a)*t,QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),VS=V3(),ES=V3(1,1,1);
const tumba=(x,z,a,g)=>MX(x,.0049,z,0,a,g?Math.PI:0); // clavija echada en la mesa; a: hacia dónde queda el cable (0, hacia delante); g: vuelta del otro lado
const toque=(c,r,f,e=0)=>mul(MX(c.x,c.y,c.z,0,f),MX(0,0,0,-e),MX(0,0,r+ESPL+.0001,0,0,-Math.PI/2)); // la punta toca la esfera de centro c y radio r, con el cable hacia fuera (acimut f, altura e)
// de la postura A a la B por el aire: sale de A, llega frente a B y entra a lo largo de su eje. ea: true, A también está enchufada; c: lo que se separa; h: lo que se levanta; m: un punto por el que pasa
function entre(A,B,s,o={}){if(s<=0)return A;if(s>=1)return B;const c=o.c??.050,h=o.h??.060,z=m=>V3().setFromMatrixColumn(m,2);A.decompose(PA,QA,VS);const a=PA.clone(),da=o.ea?z(A).multiplyScalar(c):V3(0,h,0);B.decompose(PB,QB,VS);const b=PB.clone(),db=z(B).multiplyScalar(c),a1=a.clone().add(da),b1=b.clone().add(db),m=a1.clone().lerp(b1,.5);if(o.m)m.set(...o.m);else m.y=Math.max(m.y,Math.min(a1.y,b1.y)+.7*Math.abs(a1.y-b1.y))+(o.y||.012);
 const C=new THREE.CatmullRomCurve3([a,a.clone().addScaledVector(da,.5),a1,m,b1,b.clone().addScaledVector(db,.5),b],false,'centripetal'),p=C.getPointAt(sst(0,1,s));QA.slerp(QB,sst(.16,.74,s));return new THREE.Matrix4().compose(p,QA,ES)}
// tomas de la fuente: j, la toma; n, cuántas clavijas hay debajo; a: giro, para que el cable salga hacia abajo (grados)
const enSAT=(j,n,a)=>mul(SAT.W,SAT.F,SAT.mz(j),MX(0,0,n*(CLH+.0001)),MX(0,0,0,0,0,a*DEG));
const enF=(o,l)=>mul(o.W,tumba(...l)),enMV=(j,a)=>mul(MV1.W,MV1.J(j),MX(0,0,0,0,0,a*DEG)); // enMV: en un borne del polímetro azul
/* ================= disposición ================= */
// sitio de cada aparato: [x, z, giro]; es: las dos esferas; cav: los hemisferios; gt: giro de la varilla alta; pes, pca, pm2: dónde espera lo que no se usa. pg, py, pn: las tres clavijas, echadas en la mesa; fg, fy, fn: por dónde se acerca cada una a la esfera (acimut). S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{sat:[.417,-.140,-.13],amp:[-.305,-.232,.14],m1:[-.185,.225,.06],cja:[.245,.215,-.06],m2:[.402,.240,-.12],es:[[.140,.005,-Math.PI/2],[-.015,-.010,-Math.PI/6]],cav:[.030,-.030,0],gt:0,gc:1.25,pes:[[-1.25,.05],[-1.50,-.02]],pca:[1.45,-.05,0],pm2:[1.20,.24,0],pg:[.055,.245,1.45,1],py:[.055,.172,1.50],pn:[-.318,.150,-1.45],fg:.95,fy:.30,fn:-.75,vn:[-.238,.165,.034],a1:[-.196,.2980,-2.484],a2:[-.196,.2620,-2.484],cm:[-.345,.130,.110]},
 T:{sat:[.200,-.440,-.09],amp:[-.178,-.440,.07],m1:[-.205,.225,.06],cja:[-.005,.130,0],m2:[.192,.256,-.06],es:[[.155,-.080,-Math.PI/2],[.000,-.105,-Math.PI/6]],cav:[0,-.120,0],gt:0,gc:2.0,pes:[[-.70,.0],[-.95,-.05]],pca:[.95,-.10,0],pm2:[.65,.24,0],pg:[-.030,.222,-1.50],py:[.052,.285,1.45],pn:[-.100,.290,-1.50],fg:.10,fy:.85,fn:-.80,vn:[-.150,.200,.140],a1:[-.216,.2835,-2.484],a2:[-.216,.2560,-2.484],cm:[-.288,.190,.020]}},
 // las clavijas del polímetro naranja y del papel de aluminio, echadas en la mesa junto a su aparato, mientras esperan
 LOC={pr:[.060,.080,1.3],pb:[.060,.160,1.3],pf:[-.030,.120,.656]};
let LK='';
// las posturas de las clavijas: r, echada; t, tocando la esfera k; c, enchufada (parte 2)
const cen=k=>k===2?CAV.cen():ESM[k].cen(),rad=(k,f)=>k===2?CAV.rd(f)+.0002:ESM[k].r;
const POS={pg:{r:()=>tumba(...LAY[LK].pg),t:k=>toque(cen(k),rad(k,LAY[LK].fg),LAY[LK].fg),c:()=>{const p=CAV.top();return mul(MX(p.x,p.y-.0105,p.z),MX(0,0,0,Math.PI/2),MX(0,0,0,0,0,Math.PI/2))}},
 py:{r:()=>tumba(...LAY[LK].py),t:k=>toque(cen(k),rad(k,LAY[LK].fy),LAY[LK].fy)},pn:{r:()=>tumba(...LAY[LK].pn),t:k=>toque(cen(k),rad(k,LAY[LK].fn),LAY[LK].fn)},
 ph:{r:()=>enSAT(0,0,-70),c:()=>enSAT(1,0,-70)},pr:{r:()=>enF(MV2,LOC.pr),c:()=>enSAT(1,1,-30)},pb:{r:()=>enF(MV2,LOC.pb),c:()=>enSAT(2,2,-40)},pf:{r:()=>enF(CAV,LOC.pf),c:()=>enSAT('t',1,-110)},a1:{r:()=>tumba(...LAY[LK].a1),c:()=>enMV('V',-56)},a2:{r:()=>tumba(...LAY[LK].a2),c:()=>enMV('COM',-124)},cc:{r:()=>mul(AMP.W,AMP.mca),c:()=>mul(MV1.W,MV1.F,MX((PO.J.COM+PO.J.V)/2,PO.ys,.0012),MX(0,0,0,0,0,-Math.PI/2))}};
/* ================= cables ================= */
const K=k=>({H:()=>[PZ.ph.cab(),CJA.sal(CJA.cl.d)],G:()=>[CJA.sal(CJA.cl.i),PZ.pg.cab()],J:()=>[SAT.sal(SAT.cl.J0),SAT.sal(SAT.cl.J1)],Y:()=>[SAT.sal(SAT.cl.Y0),PZ.py.cab()],F:()=>[CAV.cf(),PZ.pf.cab()],R1:()=>[AMP.sal(AMP.cl.oa),PZ.a1.cab()],R2:()=>[AMP.sal(AMP.cl.ob),PZ.a2.cab()],V1:()=>[MV2.sal(MV2.cl.V),PZ.pr.cab()],V2:()=>[MV2.sal(MV2.cl.COM),PZ.pb.cab()],N:()=>[AMP.cab(),PZ.pn.cab()]})[k]();
const p3=q=>q.length===2?[q[0],.0021,q[1]]:q,mzL=(A,B,t,h=0)=>A.map((p,i)=>{const a=p3(p),b=p3(B[i]);return a.map((v,j)=>lerp(v,b[j],t)+(j===1?h*4*t*(1-t)*(i+1)/A.length:0))});
// un trazado, con n puntos repartidos por igual; y uno del marco de un aparato, llevado a la mesa
const nP=(L,n)=>{const c=new THREE.CatmullRomCurve3(L.map(q=>V3(...p3(q))),false,'centripetal');return Array.from({length:n},(_,i)=>{const q=c.getPointAt(n<2?0:i/(n-1));return [q.x,q.y,q.z]})},enO=(o,L)=>L.map(q=>{const v=hacia(o.W,...p3(q));return [v.x,v.y,v.z]});
// por dónde pasa cada cable: [x, z] en la mesa, o [x, y, z]. r: con la clavija en la mesa; t[k]: con la clavija tocando la esfera k; c: enchufada, en la parte 2; m: a medio camino; h: lo que se levanta el cable de una postura a la otra
const REP={V1:[[.060,.018],[.104,.004],[.146,.014],[.146,.046]],V2:[[.000,.056],[.028,.094],[.088,.098],[.138,.108]],F:[[.100,.160,.060],[.102,.050,.080],[.096,.112],[.060,.138],[.022,.137]]};
const VIA={S:{H:()=>[[.478,-.026],[.450,.012],[.396,.010,.054],[.346,.036,.112]],J:()=>[[.440,-.058],[.425,-.063]],R1:{c:[[-.244,-.165],[-.250,-.060],[-.264,.090],[-.258,.233],[-.213,.268],[-.167,.262]],r:[[-.244,-.165],[-.250,-.060],[-.266,.090],[-.272,.200],[-.262,.262],[-.243,.2815]]},R2:{c:[[-.219,-.169],[-.238,-.060],[-.252,.088],[-.246,.223],[-.213,.255]],r:[[-.219,-.169],[-.238,-.060],[-.253,.088],[-.254,.205],[-.242,.2440]]},
  G:{r:[[.162,.020,.199],[.136,.200],[.122,.222],[.146,.250],[.146,.282],[.112,.282]],t:[[[.166,.018,.196],[.152,.0030,.186],[.160,.0095,.166],[.178,.030,.130],[.188,.080,.088],[.190,.128,.058]],[[.162,.020,.199],[.134,.0024,.196],[.116,.0085,.170],[.102,.045,.130],[.092,.105,.095],[.083,.160,.070]]],c:[[.168,.022,.192],[.152,.0085,.166],[.140,.055,.115],[.126,.135,.072],[.100,.225,.036],[.066,.295,.004]],h:.02},
  Y:{r:[[.500,-.010],[.454,.032],[.374,.066],[.296,.136],[.212,.152],[.126,.136],[.093,.140]],t:[[[.500,-.010],[.454,.032],[.366,.064],[.272,.010,.112],[.205,.055,.108],[.170,.112,.078]],[[.500,-.010],[.454,.032],[.366,.066],[.264,.012,.140],[.150,.062,.150],[.070,.138,.118]],[[.500,-.010],[.454,.032],[.366,.066],[.248,.028,.130],[.155,.085,.128],[.095,.130,.100]]],h:.02},
  N:{r:[[-.284,-.172],[-.288,-.060],[-.318,.040],[-.376,.090],[-.408,.140],[-.384,.190]],t:[[[-.284,-.172],[-.280,-.085],[-.264,.0085,-.040],[-.218,.014,.006],[-.150,.058,.040],[-.070,.066,.062],[.030,.108,.066]],[[-.284,-.172],[-.280,-.085],[-.266,.0080,-.046],[-.240,.0090,-.012],[-.196,.024,.018],[-.150,.080,.040],[-.120,.150,.058]],[[-.284,-.172],[-.280,-.085],[-.266,.0080,-.046],[-.240,.0090,-.012],[-.204,.036,.014],[-.158,.070,.032],[-.100,.130,.045]]],m:[[-.284,-.171],[-.280,-.080],[-.268,.0070,-.030],[-.262,.010,.010],[-.264,.040,.038],[-.268,.086,.054],[-.272,.128,.064]],h:0},
  F:[[.150,.052],[.262,.062],[.382,.012]],V1:[[.436,.284],[.472,.282],[.498,.224],[.516,.070],[.526,-.030]],V2:[[.396,.296],[.446,.314],[.500,.286],[.520,.214],[.538,.055],[.534,-.052]]},
 T:{H:()=>[[.291,-.328],[.302,-.200],[.284,-.060],[.230,.028],[.156,.052],[.104,.034,.084]],J:()=>[[.219,-.360],[.204,-.364]],R1:{c:[[-.122,-.372],[-.202,-.330],[-.244,-.220],[-.246,-.020],[-.270,.120],[-.272,.226],[-.232,.264],[-.190,.264]],r:[[-.122,-.372],[-.202,-.330],[-.244,-.220],[-.246,-.020],[-.270,.120],[-.281,.200],[-.274,.250],[-.260,.2665]]},R2:{c:[[-.095,-.360],[-.190,-.305],[-.231,-.205],[-.233,-.030],[-.256,.110],[-.258,.216],[-.232,.248]],r:[[-.095,-.360],[-.190,-.305],[-.231,-.205],[-.233,-.030],[-.256,.110],[-.265,.200],[-.2555,.2385]]},
  G:{r:[[-.080,.020,.110],[-.110,.116],[-.132,.142],[-.130,.180],[-.112,.214],[-.090,.238]],t:[[[-.086,.030,.104],[-.084,.016,.074],[-.030,.030,.046],[.040,.056,.028],[.108,.092,.008],[.146,.134,-.010]],[[-.078,.020,.106],[-.098,.0022,.090],[-.094,.014,.062],[-.060,.055,.036],[-.024,.115,.018],[.004,.170,.006]]],c:[[-.072,.026,.104],[-.096,.0022,.070],[-.104,.060,.010],[-.100,.150,-.045],[-.074,.235,-.075],[-.020,.310,-.085]],h:[.13,.02]},
  Y:{r:[[.305,-.311],[.322,-.170],[.292,-.030],[.256,.042],[.160,.066],[.118,.112],[.106,.186],[.094,.246]],t:[[[.305,-.311],[.322,-.170],[.287,-.020],[.262,.010,.020],[.236,.050,.012],[.212,.110,-.015]],[[.305,-.311],[.322,-.170],[.288,.000],[.230,.012,.055],[.170,.060,.050],[.118,.140,.000]],[[.305,-.311],[.322,-.170],[.286,-.005],[.215,.012,.030],[.155,.052,.018],[.110,.115,-.015]]],h:.03},
  N:{r:[[-.142,.013,-.404],[-.158,-.374],[-.218,-.352],[-.276,-.250],[-.302,.000],[-.306,.200],[-.262,.300]],t:[[[-.142,.013,-.404],[-.158,-.374],[-.218,-.352],[-.274,-.240],[-.254,.0100,-.050],[-.120,.054,.000],[.020,.085,.004]],[[-.142,.013,-.404],[-.158,-.374],[-.218,-.352],[-.276,-.250],[-.262,.0100,-.085],[-.180,.060,-.045],[-.108,.140,-.030]],[[-.142,.013,-.404],[-.158,-.374],[-.218,-.352],[-.276,-.250],[-.272,.0100,-.070],[-.200,.056,-.025],[-.130,.110,-.025]]],h:.20},
  F:[[.100,.140,-.184],[.120,.084,-.222],[.142,.050,-.270],[.166,.034,-.320],[.178,.038,-.350]],V1:[[.253,.293],[.283,.224],[.312,.050],[.336,-.150],[.334,-.322]],V2:[[.193,.293],[.245,.303],[.297,.230],[.328,.050],[.352,-.160],[.344,-.342]]}};
// las dos posturas de un cable llevan el mismo número de puntos: los que faltan se ponen en el tramo más largo, sobre la misma curva
for(const L of[VIA.S,VIA.T])for(const k of['G','Y','N']){const v=L[k],n=Math.max(...[v.r,v.c,v.m,...v.t].map(q=>q?q.length:0)),ig=A=>{A=A.map(p3);while(A.length<n){let i=0,d=0;for(let j=1;j<A.length;j++){const e=Math.hypot(A[j][0]-A[j-1][0],A[j][2]-A[j-1][2]);if(e>d){d=e;i=j}}const q=new THREE.CatmullRomCurve3(A.map(p=>V3(...p)),false,'centripetal').getPoint((i-.5)/(A.length-1));A.splice(i,0,[q.x,q.y,q.z])}return A};for(const p of['r','c','m'])if(v[p])v[p]=ig(v[p]);v.t=v.t.map(ig)}
// lo que se mueve al medir el condensador. D.k: de 0, metido en el adaptador del amplificador y con los dos cables en el polímetro azul, a 1, metido en los bornes COM y V·Ω·F del polímetro, con los cables en la mesa. VCC: cuándo se mueve cada cosa; se: cuándo se gira el selector
const VCC={a1:[0,.17],a2:[.05,.22],cc:[.22,.87],se:.93},TCC=3.5,uK=k=>cl((D.k-VCC[k][0])/(VCC[k][1]-VCC[k][0]),0,1);
function cable(k){const e=K(k);(k==='N'?HN:k==='F'||k==='V1'||k==='V2'?HP:HZ).set(k,...e,viaDe(k),{k:.014})}
// los que se mueven van de la forma que tienen con la clavija en la mesa a la que tienen con la clavija en su sitio
const PDE={G:'pg',Y:'py',N:'pn',V1:'pr',V2:'pb',F:'pf'},VEN={ph:[.10,.32],pr:[.80,.95],pb:[.84,.99],pf:[.72,.90],pg:[.74,.96]},vent=(a,b)=>cl((D.v-a)/(b-a),0,1),sPZ=p=>sst(0,1,vent(...VEN[p]));
function viaDe(k){const V=VIA[LK][k],p=PDE[k];if(k==='R1'||k==='R2')return mzL(V.r,V.c,sst(0,1,1-uK('a'+k[1])),.012);if(!p)return V();if(k==='F'||k==='V1'||k==='V2'){const s=sPZ(p);return s>=1?V:mzL(enO(k==='F'?CAV:MV2,nP(REP[k],V.length)),V,s,.10)}
 if(k==='G'&&D.v>0){const s=sPZ(p);if(s>0)return mzL(V.r,V.c,s,.04)}const m=D.mv;if(!m||m.p!==p)return V.r;const s=sst(0,1,m.s),B=V.t[quien()];return V.m?s<.5?mzL(V.r,V.m,2*s):mzL(V.m,B,2*s-1):mzL(V.r,B,s,V.h[quien()]??V.h)}
/* ----- el cambio de montaje: v va de 0 (parte 1) a 1 (parte 2) y cada pieza se lleva por el aire a su sitio ----- */
const lleva=(O,A,B,t,h)=>{const s=sst(0,1,t),a=A[2]||0,b=B[2]||0;if(t<=0||t>=1){const P=t<=0?A:B;O.sit(P[0],P[1],P[2]||0,0);return}const C=new THREE.CatmullRomCurve3([V3(A[0],0,A[1]),V3(A[0],h*.7,A[1]),V3(lerp(A[0],B[0],.12),h,lerp(A[1],B[1],.12)),V3(lerp(A[0],B[0],.88),h,lerp(A[1],B[1],.88)),V3(B[0],h*.7,B[1]),V3(B[0],0,B[1])],false,'centripetal'),p=C.getPointAt(s);O.sit(p.x,p.z,lerp(a,b,s),Math.max(0,p.y))};
function coloca(){const L=LAY[LK],es=i=>[L.es[i][0],L.es[i][1],L.es[i][2]||0],pe=i=>[L.pes[i][0],L.pes[i][1],L.es[i][2]||0];lleva(ESM[1],es(1),pe(1),vent(.02,.36),.24);lleva(ESM[0],es(0),pe(0),vent(.08,.42),.24);lleva(CAV,L.pca,L.cav,vent(.26,.68),.24);lleva(MV2,L.pm2,L.m2,vent(.52,.78),.20);
 for(const [k,o] of[['ph',{ea:1,h:.02}],['pr',{y:.13}],['pb',{y:.13}],['pf',{y:.04}],['pg',{}]]){const P=POS[k];PZ[k].pon(entre(P.r(),P.c(),vent(...VEN[k]),o))}for(const k of['py','pn'])PZ[k].pon(POS[k].r());colocaK();RT.m2.visible=D.v>=1;ESM.forEach(o=>{o.g.userData.noFit=D.v>.5});for(const o of[CAV,MV2,PZ.pr,PZ.pb,PZ.pf,HP.B]){o.g.userData.noFit=D.v<.5;o.g.visible=D.v>0}ESM.forEach(o=>{o.g.visible=D.v<1})} // lo que no se usa no está en la mesa
function colocaK(){for(const k of['a1','a2'])PZ[k].pon(entre(POS[k].r(),POS[k].c(),1-uK(k),{c:.030,h:.022}));CC.pon(entre(POS.cc.r(),POS.cc.c(),uK('cc'),{ea:1,c:.030,m:LAY[LK].cm}))}
const MOVILES=['H','G','Y','F','V1','V2'];
function relevo(dt){if(!D.rel)return false;const a=D.v,d=D.rel;D.v=cl(a+d*dt/4.2,0,1);coloca();for(const k of MOVILES)cable(k);
 const pasa=(t,f)=>{if((a<t)!==(D.v<t))f()};pasa(.03,()=>SON.saca(ESM[1].g.position,.5));pasa(.68,()=>SON.apoya(CAV.g.position,.9));pasa(.78,()=>SON.apoya(MV2.g.position,.6));pasa(.12,()=>SON.saca(PZ.ph.g.position,1));pasa(.31,()=>SON.enchufa(PZ.ph.g.position,1));for(const [t,o] of[[.94,PZ.pr],[.98,PZ.pb],[.89,PZ.pf],[.95,PZ.pg]])pasa(t,()=>SON.enchufa(o.g.position,.9));pasa(.35,()=>SON.apoya(ESM[1].g.position,.5));
 if(d>0?D.v>=1:D.v<=0){D.rel=0;corre();desdeV();fin();pedida()}return true}
function pedida(){if(D.pide!=null)setPart(D.pide)}
function fin(){luces();perV();COR.pon();CON.pon();sig()}
// los hemisferios, enteros o transparentes
function abre(v){if(CAV.ab===v)return;CAV.ab=v;CAV.abre(v)}
// si se pulsa una pestaña mientras las piezas se están recolocando, queda pedida (D.pide): se marca ya y se cambia al acabar
function setPart(p){if(D.rel||D.mv||D.k>0||CCM.on){D.pide=p===S.part?null:p;if(CCM.on)CCM.hide();mcSync();return}D.pide=null;if(p===S.part)return;corre();desdeV();S.part=p;S.ul='n';S.Q=S.Q.map(()=>0);S.Qa=0;quieta();D.rel=p?1:-1;D.se=null;luces();SON.muesca(SAT.g.position,1);sig()}
/* ----- las tres clavijas que se llevan a la esfera ----- */
const HAC={tierra:['py','y','Y'],carga:['pg','g','G'],mide:['pn','n','N']};
function haz1(q){if(D.rel||CCM.on||D.k>0)return;S.cm=1;if(D.mv){D.cola=q;mcSync();return}if(q==='carga'&&S.part)return;D.mv={q,p:HAC[q][0],c:HAC[q][1],k:HAC[q][2],t:0,s:0,B:null};sig()}
const TA=.80,TT=.42;
function viaje(dt){const m=D.mv;if(!m)return false;const a=m.t;m.t+=dt;const t=m.t,s=t<TA?t/TA:t<TA+TT?1:1-(t-TA-TT)/TA;m.s=cl(s,0,1);const P=POS[m.p],k=quien();PZ[m.p].pon(entre(P.r(),P.t(k),m.s,m.p==='pn'?{m:LAY[LK].vn}:{}));cable(m.k);
 if(a<TA&&t>=TA){corre();const V=Math.abs(Vhv());desdeY();D.con=m.c;D.fk=1+cl(gauss(),-2.5,2.5)*.0055;if(m.c==='n'){const q=quien();S.Q[q]=S.Q[q]*D.fk}if(m.c==='g')chispa(V);reparte();S.ul=m.q;if(m.q==='tierra')boton(1);sig()}
 if(a<TA+TT&&t>=TA+TT){corre();D.con='';sig()}
 if(t>=2*TA+TT){D.mv=null;PZ[m.p].pon(P.r());cable(m.k);SON.capsula(PZ[m.p].g.position,.4);COR.pon();CON.pon();if(D.cola){const q=D.cola;D.cola='';haz1(q)}else pedida();if(BAKE.done)BAKE.request(520);sig()}return true}
// una chispa pequeña salta entre la punta y la esfera justo antes de tocarse, si hay tensión de sobra
function chispa(V){if(V<1.5)return;const m=D.mv,p=hacia(PZ[m.p].W,0,0,-ESPL),c=cen(quien());CHI.position.copy(p.lerp(c,.002/p.distanceTo(c)));CHI.scale.setScalar(.004+.0013*V);D.ch=performance.now();CHI.visible=true;SON.chispa(CHI.position,cl(.15+.085*V,0,1))}
function apagaC(){if(!CHI.visible)return false;if(performance.now()-D.ch>90)CHI.visible=false;return true}
/* ----- medir la capacidad del condensador con el polímetro azul: se sueltan sus dos cables, el condensador pasa a sus bornes y el selector va a 20 nF; la cámara lo sigue a medio camino. Al volver, al revés ----- */
const CCM=medirAqui({vista:()=>D.k>=.46?MV1.vista():fly?[fly.b.tg,fly.b.dist,fly.b.az,fly.b.el]:[TG.clone(),dist,az,el],open(){$('.left .card').classList.add('mcca')},close(){$('.left .card').classList.remove('mcca')}});
function midiendoC(dt){const v=CCM.on;if(D.k===(v?1:0)||D.mv||D.rel)return false;const a=D.k,p=MV1.g.position;if(!a){corre();desdeY();S.Qa=0;COR.pon()}const b=D.k=cl(a+(v?dt:-dt)/TCC,0,1),pasa=(t,f)=>{if((a<t)!==(b<t))f()};
 pasa(.03,()=>v?SON.saca(p,1):SON.enchufa(p,.9));pasa(.08,()=>v?SON.saca(p,.9):SON.enchufa(p,.9));pasa(.20,()=>{if(v)SON.capsula(p,.4)});pasa(.24,()=>v?SON.saca(AMP.g.position,.8):SON.enchufa(AMP.g.position,.8));pasa(.85,()=>v?SON.enchufa(p,.9):SON.saca(p,.9));
 pasa(VCC.se,()=>{if(v){if(S.d1!=='CAP20n')D.kd=S.d1;setD1('CAP20n')}else if(S.d1==='CAP20n')setD1(D.kd)});if(v&&a<.46&&b>=.46)CCM.va();
 colocaK();cable('R1');cable('R2');if(b===1)S.cm=1;if(!b||b===1){corre();quieta();COR.pon();sig();if(!b)pedida();if(BAKE.done)BAKE.request(520)}return true}
/* ================= vistas ================= */
let EXT=[];DESK.more=()=>{const L=EXT.slice();for(const [q,w] of[[RT.m1,.125],[RT.m2,.115]])for(const x of[-1,1])L.push(hacia(q.matrixWorld,x*w*.42,0,.0125));return L};const VW={S:[-.03,.50],T:[.0,.60],P:[-.03,.50]};
function layout(){LK=TALL?'T':'S';const L=LAY[LK];SAT.sit(...L.sat);AMP.sit(...L.amp);MV1.sit(...L.m1);CJA.sit(...L.cja);CAV.gira(L.gt,L.gc);if(D.mv){D.con='';D.mv=null;D.cola=''}D.pide=null;if(D.rel){D.v=S.part;D.rel=0;luces()}coloca();for(const k of[...MOVILES,'J','R1','R2','N'])cable(k);
 {const s=SAT.red(),a=AMP.red();HR.set('M1',...redC(s,s.p.x+.062,[[s.p.x+.022,s.p.z-.060]]));HR.set('M2',...redC(a,a.p.x-.030,[[a.p.x-.012,a.p.z-.060]]))}COR.pon();CON.pon();
 {const v=D.v;EXT=[];for(const q of[1-v,v]){D.v=q;coloca();for(const k of MOVILES)cable(k);if(q!==v)EXT=deskCorners(SC,[])}}
 for(const k of['m1','m2']){const [x,z,a]=L[k],p=hacia(MX(x,0,z,0,a),0,0,k==='m1'?.058:.070);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=a;RT[k].updateMatrixWorld(true)}}
const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)*1.414};
function mide(){corre();const p=podP(MV1.pos),a=MV1.lee(p.fn==='OHM'?null:p.fn==='CAP'?D.k>=1?CCA*LAB.kC*1e-9:D.k>0?0:null:p.fn==='DCV'&&!D.k?Vya()+gauss()*3e-4*Math.pow(10,S.ga*.5):0),q=podP(MV2.pos),V=Vhv()*1000,b=MV2.lee(q.fn==='OHM'||q.fn==='CAP'?null:q.fn==='DCV'&&S.part&&!D.rel?V*(1+gauss()*3e-4):0),c=SAT.lee(S.on?Math.abs(V)/1000/LAB.gV:null);if(a||b||c)refresca();return a||b||c}
setInterval(()=>{if(!document.hidden)mide()},650); // solo cambian las pantallas: se rehace su trozo de imagen, no la escena
function applyState(){if(CCM.on)CCM.hide(false);D.k=0;D.v=S.part;D.se=null;vivPon(SAT.B,'red',S.on,1);D.rel=0;D.pide=null;D.mv=null;D.cola='';D.con='';D.bo=0;D.tl=performance.now();quieta();if(S.ini){S.ini=0;const k=quien();S.Q[k]=(CS(k)-CM(k))*S.v*LAB.gV;D.con='n';reparte();D.con='';S.ul='mide'}perV();luces();AMP.modo(S.mo);AMP.Z.pon(S.ze);AMP.A.pon(S.ga);AMP.T.pon(S.tc);AMP.pulsa(0);MV1.set(S.d1);MV2.set(S.d2);if(LK){coloca();for(const k of[...MOVILES,'N'])cable(k);COR.pon()}mide();invalidate()}
function paso(dt){let mv=relevo(dt);if(viaje(dt))mv=true;if(midiendoC(dt))mv=true;if(apagaC())mv=true;if(FAR.paso(dt,ESM[0],Math.abs(S.Q[0])/CES[0]))mv=true;if(AUGON||AUG.visible)mv=augPaso(dt)||mv;return mv}
/* ================= lo que no se ve ================= */
// la carga de cada conductor y su campo, con los valores de ahora; durante un contacto, la carga que pasa por el cable
function augPon(){const V=Vhv(),v=D.v,L=[0,1].map(k=>{const A=AUE[k],o=ESM[k],q=S.part||D.rel?0:S.Q[k],c=o.cen();A.g.position.copy(c);[0,1].forEach(i=>{const n=Math.max(0,i?-q:q);A.q[i].n(n);A.l[i].n(n)});return Math.abs(q)});
 const dos=S.part&&!D.rel,C=CM(2),Uo=dos?(S.Q[2]+C*V)/CS(2):0,qi=dos?C*(V-Uo)/.15:0,qo=dos?S.Q[2]/.15+qi:0;AUI.g.position.copy(CAV.cen());AUI.i.n(qi);AUI.d.n(qi);AUI.li.n(qi);[0,1].forEach(i=>{const n=Math.max(0,i?-qo:qo);AUI.q[i].n(n);AUI.l[i].n(n)});
 const k=S.sel,on=dos?Math.max(qi,Math.abs(qo))>.4:L[k]>.4;LTE.visible=on;if(on)LTE.position.copy(dos?CAV.cen():ESM[k].cen()).add(dos?V3(-.105,.075,.02):k?V3(-.115,.095,.02):V3(.060,.062,.02))}
function augPaso(dt){const on=AUGON;if(!on){AUG.visible=false;abre(false);COR.anda(false,0);CON.anda(false,0);return true}AUG.visible=true;abre(!!S.part&&!D.rel);augPon();const m=D.mv,c=D.con;COR.set('G',c==='g'?.9:0);COR.set('Y',c==='y'?-.9:0);CON.set('N',c==='n'?(S.part?.9:-.9):0);COR.anda(true,dt);CON.anda(true,dt);return !!(m||D.rel||D.tV>performance.now()-900)}
function augSync(){invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(['gV','gW','gA','kC'].every(k=>n(x[k],.99,1.01))&&Array.isArray(x.c)&&x.c.length===3&&x.c.every(v=>n(v,.98,1.02))&&n(x.of,-.005,.005)&&n(x.dr,-1e-4,1e-4)))return;LAB={gV:x.gV,gW:x.gW,gA:x.gA,kC:x.kC,c:x.c.slice(),of:x.of,dr:x.dr};
 const r=(k,a,b,d)=>Math.round(f(k,a,b,d)),ok=Array.isArray(s.Q)&&s.Q.length===3&&s.Q.every(q=>n(q,-150,150))&&n(s.Qa,-3000,3000);S={part:r('part',0,1,0),sel:r('sel',0,1,1),v:Math.round(f('v',0,10,1)*10)/10,w:Math.round(f('w',0,1000,100)/2)*2,on:r('on',0,1,1),Q:ok?s.Q.slice():[0,0,0],Qa:ok?s.Qa:0,ul:['n','mide','tierra','carga'].includes(s.ul)?s.ul:'n',mo:r('mo',0,1,0),ze:f('ze',-20,20,0),ga:r('ga',0,5,0),tc:r('tc',0,4,1),cm:s.cm?1:0,d1:podP(s.d1)&&s.d1!=='CAP20n'?s.d1:'DCV20',d2:podP(s.d2)?s.d2:'DCV1000',ini:ok?(s.ini?1:0):1}}
/* ================= piezas que se manejan ================= */
const KEYS={sat:{dbl:()=>ladea(SAT.vista(),TALL?.18:0)},amp:{dbl:()=>AMP.vista()},abo:{tap:boton,dbl:()=>AMP.vista()},cja:{dbl:()=>[CJA.cen(),.34,CJA.g.rotation.y+.1,.62]},cav:{dbl:()=>[CAV.cen(),.46,.25,.26]},pg:{tap(){haz1('carga')},dbl:()=>[V3().setFromMatrixPosition(PZ.pg.g.matrixWorld),.34,.10,.52]},py:{tap(){haz1('tierra')},dbl:()=>[V3().setFromMatrixPosition(PZ.py.g.matrixWorld),.34,.10,.52]},pn:{tap(){haz1('mide')},dbl:()=>[V3().setFromMatrixPosition(PZ.pn.g.matrixWorld),.34,.10,.52]}};
[0,1].forEach(k=>{KEYS['es'+k]={dcl:()=>S.sel===k,tap(){setSel(k)},dbl:()=>[ESM[k].cen(),k?.46:.30,.1,.22]};tag(ESM[k].B,'es'+k)});
tag(SAT.B,'sat');tag(AMP.B,'amp');tag(AMP.P,'abo');tag(CJA.B,'cja');for(const b of[CAV.B,CAV.T,CAV.H])tag(b,'cav');tag(CC.B,'cca');KEYS.cca={tap(){CCM.on?CCM.hide():CCM.show()},dbl:()=>CCM.on?false:AMP.vista()};for(const k of['a1','a2'])tag(PZ[k].B,'mv1');tag(PZ.pg.B,'pg');tag(PZ.py.B,'py');tag(PZ.pn.B,'pn');polK(MV1,setD1);polK(MV2,setD2);
mandoK('ssw',SAT.S,{get:()=>D.se??seP(),set:setSe,p:1,r:1,mx:1},KEYS.sat.dbl);
mandoK('bV',SAT.V,{get:()=>S.part?S.w/500:S.v,set:v=>S.part?setW(v*500):setV(v),p:.1,r:1},KEYS.sat.dbl);
for(const [k,m,g,s,p] of[['aM',AMP.M,()=>S.mo,setMo,1],['aZ',AMP.Z,()=>S.ze,setZe,.2],['aA',AMP.A,()=>S.ga,setGa,1],['aT',AMP.T,()=>S.tc,setTc,1]])mandoK(k,m,{get:g,set:s,p,r:1},KEYS.amp.dbl);
const HLG={V:[SAT.V.B]};
// el reflejo de las esferas en el tablero, tan lejos de ellas, parecería una mancha
RF.hide.push(ESM[1].B.casters.find(q=>q.material===efAc),CAV.H.casters.find(q=>q.material===efMa));
/* ================= lectura ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIN=mkPin('pinL','','Lo que marcan el amplificador y la tensión de la fuente',{cls:'lect fix lcds'}),F2=repite(fig('Fuente, <i>V</i><sub>2</sub> (kV)',SAT.L.dom()),SAT.L),F3=repite(fig('Fuente, <i>V</i><sub>2</sub>',MV2.L.dom()),MV2.L);PIN.el.append(repite(fig('Amplificador, <i>V</i><sub>1</sub>',MV1.L.dom()),MV1.L),F2,F3);
// en la parte 2, la tensión se lee en el polímetro naranja
MC.push(()=>{const p=S.part;if(F2._p===p)return;F2._p=p;F2.style.display=p?'none':'';F3.style.display=p?'':'none'});
ventanitas(PIN,{port:['vfi','viz','vsd','vde'],movil:['vsi','vfi','viz','vsd'],tumb:['vfi','vsi','viz','vsd']});
/* ================= panel ================= */
partes([['1','esferas metálicas'],['2','condensador esférico']],()=>D.pide??S.part,setPart);
const RSE=mcTabs([[0,'<i>R</i> = 1 cm'],[1,'<i>R</i> = 6 cm']],()=>S.sel,setSel,'Esfera que se mide');const RAC=mcActs([{h:()=>{const p=podP(S.d1);return '<span>Polímetro <small>'+p.sy+' '+p.lab+'</small></span>'},on(){zoomTo('mv1',...MV1.vista())}},{h:()=>'<span>Amplif<span class="pq">icador</span><span class="gq">.</span></span>',on(){zoomTo('amp',...AMP.vista())}}]);RAC.classList.add('rac');MC.push(()=>{const h=!!S.part;if(RSE._h!==h){RSE._h=h;RSE.style.display=h?'none':'';RAC.style.display=h?'':'none'}});
mcSl(()=>S.part?{l:()=>'<span class="pq">Tensión </span><i>V</i><sub>2</sub>',n:'Tensión de la fuente, en voltios',a:0,b:1000,s:2,f:100,g:()=>S.w,w:setW,hl:'V'}:{l:()=>'<span class="pq">Tensión </span><i>V</i><sub>2</sub>',n:'Tensión de la fuente, en kilovoltios',a:0,b:10,s:.1,f:1,g:()=>S.v,w:setV,hl:'V'});
// lo que toca hacer ahora, en azul
const sigA=()=>{const u=S.ul,on=S.on;if(CCM.on||!S.cm)return 'cca';return S.part?(u==='tierra'?(on?'on':'mide'):on?'tierra':'on'):u==='mide'||u==='n'?'tierra':u==='tierra'?(on?'carga':'on'):on?'on':'mide'};
const dosL=(a,b)=>'<span class="two">'+a+'<br>'+b+'</span>',nk=()=>CCM.on||D.k>0,BT=[{id:'cca',h:()=>CCM.on?dosL('Volver al','montaje'):dosL('Medir','<i>C</i><sub>ca</sub>'),on:()=>CCM.on?CCM.hide():CCM.show()},{id:'tierra',off:nk,h:()=>dosL('Poner a','tierra'),on:()=>haz1('tierra')},{id:'carga',off:nk,h:()=>dosL('Cargar','esfera'),on:()=>haz1('carga')},{id:'on',off:nk,h:()=>S.on?dosL('Apagar','fuente'):dosL('Encender','fuente'),on(){setOn(!S.on)}},{id:'mide',off:nk,h:()=>dosL('Medir','carga'),on:()=>haz1('mide')}];const RBT=mcActs(BT);RBT.classList.add('cua','c5');
MC.push(()=>{const a=sigA();for(const b of BT){const g=a===b.id;if(b._g!==g){b._g=g;b.el.classList.toggle('go',g)}}const h=S.part?'none':'',b=BT[2];if(b._d!==h){b._d=h;RBT.classList.toggle('c5',!S.part);b.el.parentNode.style.display=h}});
//@@FILE dib.js
//@@FILE ayu.js
const API={CC,CCM,colocaK,AYU,POD,setD1,setD2,HP,SAT,AMP,MV1,MV2,CJA,ESM,CAV,PZ,POS,HZ,HR,HN,COR,D,CES,CME,Vhv,Vsal,Vya,quieta,corre,reparte,setV,setW,setOn,setSel,setPart,setGa,setMo,setTc,setZe,boton,haz1,cable,viaDe,VIA,LAY,layout,coloca,mide,sigA,salta(){quieta();if(D.rel){D.v=S.part;D.rel=0;coloca();for(const k of MOVILES)cable(k);fin()}for(let i=0;i<4&&D.mv;i++){while(D.mv&&D.mv.t<2*TA+TT)viaje(.05)}D.bo=0;AMP.pulsa(0);corre();quieta();mide();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
