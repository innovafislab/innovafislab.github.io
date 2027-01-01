/* ================= el sitio de cada cosa ================= */
// En el centro, el banco con la termopila y la bombilla, levantado sobre una tarima para que se vea entero; a su izquierda, el amplificador, y a su derecha, la fuente. Delante, los tres polímetros y la caja de conexiones. En el móvil de pie, igual, pero de atrás adelante: los dos aparatos, el banco, también de frente y a todo el ancho, y los polímetros. Así se ve el tubo de frente, que es como da información, y no en diagonal (encargo del 31 dic 2026)
// La misma app sirve a dos laboratorios: con ?lab=termo, la flecha vuelve a Termodinámica
const LABQ=(new URLSearchParams(location.search).get('lab')||'').toLowerCase();if(LABQ==='termo'){document.body.dataset.lab=LABQ;const b=document.querySelector('header a.back');if(b){b.href='laboratorios.html#termo';b.setAttribute('aria-label','Volver al Laboratorio de Termodinámica')}
 const f=window.open;window.open=(u,...a)=>f.call(window,typeof u==='string'?u.replace(encodeURIComponent('Física Cuántica'),encodeURIComponent('Termodinámica')):u,...a)}
// [x, z, giro] de cada aparato; rot: a qué distancia del polímetro va su rótulo; ho: [x, y, tamaño] de la hoja de la pared, con la bombilla delante del hueco que hay entre sus dos circuitos; hp, lo mismo con el móvil tumbado, que mira desde más abajo
const PEA=.060,LAY={S:{ban:[-.020,-.200,0],amp:[-.470,-.150,.17],fue:[.440,-.130,-.17],m1:[-.215,.166,.05],m2:[-.080,.170,0],m3:[.055,.166,-.04],caj:[.205,.158,-.05],rot:[[0,.152],[0,.148],[0,.156]],ho:[.0785,.078,1],hp:[.0785,.138,1]},
 T:{ban:[-.020,.250,0],amp:[-.190,-.368,.09],fue:[.244,-.272,-.09],m1:[-.195,.670,.02],m2:[-.062,.671,.005],m3:[.060,.671,-.015],caj:[.183,.603,-.03],rot:null,ho:[.018,.043,.74]}};
const LY=()=>LAY[TALL?'T':'S'];
/* ================= aparatos comunes ================= */
const FUE=transIN(SC),AMP=ampliIN(SC),M1=polim('SALIDA','sa',{col:'am'}),M2=polim('CORRIENTE I','i',{col:'ve'}),M3=polim('TENSIÓN V','v',{col:'na'});
/* ================= el banco, con la termopila y la bombilla ================= */
// En el grupo BAN, x va a lo largo del banco: la termopila, en la división 10, mira a la bombilla, en la 40
const BAN=new THREE.Group();SC.add(BAN);const XT=-.200,XL=.100,YAX=.262,AXP=MX(0,0,0,0,0,-Math.PI/2); // AXP lleva el eje y a +x
// tarima: un bloque macizo de la misma madera que la mesa, con la veta a lo largo; en los costados, a lo ancho. Solo en apaisado
const PEG=new THREE.Group();SC.add(PEG);const PEB=new Body(PEG);PEB.add(rbox(.640,PEA,.244,.0030,.010,3),mat(MESA.col,.58,0,{envMapIntensity:.62,id:'tar',head:CUMAD,frag:`{vec3 w=abs(normalize(vON));vec2 p=w.y>=max(w.x,w.z)?vOP.xz*vec2(1.,1.5)+vec2(.37,.61):w.z>=w.x?vOP.xy*vec2(1.,2.6)+vec2(1.13,.27):vOP.zy*vec2(1.,2.6)+vec2(2.41,.83);vec4 q=cuMad(p,dFdx(p),dFdy(p));diffuseColor.rgb*=q.rgb;roughnessFactor=clamp(roughnessFactor+q.a,.3,.85);}`}),MX(0,PEA/2,0));PEB.done();
const BAB=new Body(BAN);bancoIN(BAB,.600);const YCO=jineteIN(BAB,XT);jineteIN(BAB,XL);BAB.done();
const TAL=mat('#c2c6c9',.26,.92,{cloud:.28,scr:.40,id:'tal'}),TUB=mat('#2a2627',.60,.02,{grain:.000024,gs:.022,cloud:.25,scr:.22,wear:.30,wcol:'#6a6460',id:'tubt'}),BAQ=mat('#17171a',.34,.02,{grain:.000010,gs:.02,cloud:.25,scr:.22,wear:.25,wcol:'#5c5e63',id:'baq'});
// termopila de Moll: cuerpo de metal pulido con su cono, que lleva la radiación a las soldaduras ennegrecidas del fondo; el tubo negro, largo, solo deja llegar lo que viene de frente. Detrás, en la tapa, sus dos bornes
const TER=new THREE.Group();BAN.add(TER);TER.position.x=XT;const TEB=new Body(TER);function termIN(B){const m=mul(MX(0,YAX,0),AXP);
 B.add(cyl(.0050,.0850,YAX-.0180,.0003,22),CU.ace);
 B.add(lathe([[0,-.0392],[.0193,-.0392],[.0193,.0300],[.0172,.0300],[.0052,.0040],[0,.0040]],.0004,56,{cell:.008}),TAL,m).add(cyl(.0050,.0036,.0043,.0001,24),M.blk2,m).add(ring(.0193,.0196,-.0318,-.0085,.0003,56,{cell:.008}),CU.pan,m).add(cyl(.0218,-.0472,-.0392,.0012,52),BAQ,m).add(ring(.0194,.0208,-.0062,.1640,.0006,44,{cell:.013}),TUB,m);
 const t=canvasTex(420,384,(x,w,h)=>{x.clearRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(-Math.PI/2);x.scale(16,16);x.fillStyle='#22262b';cuT(x,'TERMOPILA',0,-1.2,3.9,'center',700);cuT(x,'R_i_ ≈ 10 Ω',0,4.4,3.4,'center',600);x.restore()}),g=new THREE.CylinderGeometry(.01966,.01966,.0228,22,3,true,-.95,1.35);B.add(g,mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rtter',order:3}),mul(m,MX(0,-.0201,0)))}
termIN(TEB);const TEQ=[.0095,-.0095].map(z=>MX(-.0472,YAX,z,0,-Math.PI/2));sockIN(TEB,TEQ[0],CU.roj);sockIN(TEB,TEQ[1],CU.neg);TEB.done();
// bombilla de 6 V y 5 A, de vidrio claro, en su portalámparas negro. El filamento, una espiral de wolframio, va de lado a lado del banco
const LAM=new THREE.Group();BAN.add(LAM);LAM.position.x=XL;const LAB_=new Body(LAM);const YH=YAX-.0740,FIY=YAX,RBU=.0175,YBU=YAX+.0025,YB=YAX-.0195; // YH: borde de abajo del portalámparas; YB: su boca
function bombIN(B){B.add(cyl(.0050,.0850,YH+.004,.0003,22),CU.ace);const cost=[];for(let i=0;i<=20;i++)cost.push([.01405+.00045*Math.cos(i/20*10*Math.PI),YH+.0184+i/20*.0136]);
 B.add(lathe([[.0051,YH],[.0074,YH],[.0074,YH+.0046],[.0108,YH+.0062],[.0117,YH+.0150],[.0117,YH+.0166],[.0136,YH+.0178],...cost,[.0137,YH+.0330],[.0137,YB],[.0125,YB],[.0125,YH+.0420],[.0076,YH+.0420]],.0005,44,{cell:.009}),BAQ);
 for(const s of[-1,1])for(const z of[-.0032,.0032])B.add(cyl(.0011,.0100,.0118,.0002,10),M.blk2,mul(MX(z,YH+.0108,0),MX(0,0,0,Math.PI/2)));
 // casquillo de rosca, pie de vidrio y los dos hilos que sostienen el filamento
 B.add(lathe([[.0076,YH+.0410],[.0070,YH+.0424],[.0066,YH+.0434],[.0070,YH+.0446],[.0066,YH+.0458],[.0072,YH+.0470],[.0074,YH+.0494],[.0068,YH+.0500],[0,YH+.0500]],.0003,34),M.bra);
 for(const s of[-1,1])B.add(tube([[0,YH+.0495,s*.0014],[0,YH+.0590,s*.0018],[0,FIY-.0060,s*.0050],[0,FIY,s*.0056]],.00038,14,6),M.nik);
 // etiqueta de la varilla
 {const t=canvasTex(160,800,(x,w,h)=>{x.fillStyle='#e6e8e4';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(-Math.PI/2);x.scale(16,16);x.strokeStyle=x.fillStyle='#22262b';x.lineWidth=.5;x.lineJoin='round';x.beginPath();x.moveTo(19,0);x.lineTo(14.4,-2.7);x.lineTo(14.4,2.7);x.closePath();x.stroke();x.fillRect(15.2,-.25,1.6,.5);x.fillRect(17.3,-.25,.5,.5);cuT(x,'máx. 6 V / 5 A',-5,1.5,4.2,'center',700);x.restore()}),g=new THREE.CylinderGeometry(.00508,.00508,.0480,10,4,true,-.95,1.9);B.add(g,mat('#ffffff',.45,.02,{map:t,id:'rtva'}),MX(0,YCO+.0290,0))}
 // los dos hilos salen del portalámparas, cada uno por un lado, se juntan detrás de la varilla y siguen pegados; un manguito los sujeta
 for(const s of[-1,1])B.add(tube([[s*.0100,YH+.0112,-.0010],[s*.0132,YH+.0104,-.0010],[s*.0152,YH+.0040,-.0012],[s*.0142,YH-.0050,-.0020],[s*.0088,YH-.0140,-.0058],[s*.0030,YH-.0215,-.0078],[.0004+s*.0019,YH-.0290,-.0074],...LHP(s)],.0016,64,9),s>0?CU.cbl:CU.cbr);
 B.add(rbox(.0086,.0110,.0050,.0016,.02),CU.neg,LMQ)}
CU.cbl=mat('#17181a',.46,0,{grain:.000010,gs:.015,id:'cbl'});CU.cbr=mat('#ffffff',.46,0,{map:canvasTex(8,64,(x,w,h)=>{x.fillStyle='#17181a';x.fillRect(0,0,w,h);x.fillStyle='#e8e8e2';x.fillRect(0,0,w,13)}),id:'cbr'}); // hilo negro y hilo negro con una raya blanca
const LSA=V3(.0270,YH-.0560,.0030),LSD=V3(.70,-.68,.22).normalize(),LSN=V3(LSD.z,0,-LSD.x).normalize(),LMQ=new THREE.Matrix4().makeBasis(LSN,LSD.clone().negate(),LSN.clone().cross(LSD.clone().negate())).setPosition(LSA); // manguito: dónde está, hacia dónde siguen los hilos y hacia dónde se separan
function LHP(s){return [[.0072+s*.0008,YH-.0370,-.0052+s*.0015],...[-.0100,-.0040,.0070].map(l=>LSA.clone().addScaledVector(LSD,l).addScaledVector(LSN,s*-.0017).toArray())]}
bombIN(LAB_);LAB_.done();
const uGL={value:V3()},FILM=new THREE.MeshBasicMaterial({color:0x3a3a3c,toneMapped:false});
function filaIN(){const p=[],n=11,l=.0104,r=.00095;for(let i=0;i<=n*8;i++){const t=i/8*2*Math.PI;p.push(V3(r*Math.cos(t),FIY+r*Math.sin(t),-l/2+l*i/(n*8)))}const f=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),n*8,.00030,5,false),FILM);f.userData.noFit=true;f.raycast=()=>{};LAM.add(f)}filaIN();
{ // vidrio: cuello, cono y esfera; primero se ve la pared de atrás y luego la de delante
 const q=[[.0070,YH+.0496],[.0082,YH+.0515],[.0106,YB]],a0=70*DEG;for(let i=0;i<=13;i++){const a=a0+(Math.PI-a0)*i/13;q.push([Math.max(0,RBU*Math.sin(a)),YBU-RBU*Math.cos(a)])}const g=lathe(q,.0010,38,{cell:.02});LAM.userData.vi=vidMesh(LAM,g,cuVid({side:THREE.BackSide,a:.015,e:.42,p:3.2,glow:uGL}),108);vidMesh(LAM,g,cuVid({a:.010,e:.50,p:3.4,glow:uGL}),112);
 vidMesh(LAM,lathe([[.0056,YH+.0500],[.0042,YH+.0545],[.0030,YH+.0600],[.0012,YH+.0622],[0,YH+.0624]],.0008,20),cuVid({a:.10,e:.55,p:2.2,glow:uGL}),109)}
const RES=cuResplandor(LAM,0,FIY,0);FOCO.at=()=>V3(0,FIY,0).applyMatrix4(LAM.matrixWorld);
/* ================= la caja de conexiones ================= */
// La del laboratorio, de 90 × 124 × 32 mm, medida en una foto. Tres filas (B, detrás; M; F, delante), cada una con dos islas, a izquierda (L) y derecha (R): los bornes de una isla están unidos por dentro, como dice el dibujo. Hacia el centro, dos (t, b), y en el extremo uno (o), o dos en la fila de delante (p, o). Entre las dos islas de una fila hay 19 mm, justo para enchufar un componente: aquí, la resistencia de 100 Ω de la primera parte
const CAJ=new THREE.Group();SC.add(CAJ);const CJW=.090,CJL=.124,CJH=.032,CJF={B:-42,M:0,F:42},CJS={},CJB=new Body(CAJ),GRI=mat('#c6c7bd',.50,0,{grain:.000030,gs:.028,cloud:.25,scr:.32,wear:.25,wcol:'#8f928d',id:'gri'});
for(const r in CJF)for(const s of['L','R']){const k=s==='L'?-1:1,z=CJF[r];CJS[r+s+'t']=[k*9.5,z-11];CJS[r+s+'b']=[k*9.5,z+11];CJS[r+s+'o']=[k*36.4,z+(r==='B'?-11:11)];if(r==='F')CJS[r+s+'p']=[k*36.4,z-11]}
{const B=CJB,a=CJW*500,b=CJL*500,cir=(x,y)=>Array.from({length:14},(_,i)=>{const t=-i/14*2*Math.PI;return [x+3.3*Math.cos(t),y+3.3*Math.sin(t)]});B.add(rbox(CJW,CJH-.0032,CJL,.0022,.013),GRI,MX(0,(CJH-.0032)/2+.0012,0));for(const s of[-1,1])for(const q of[-1,1])B.add(cyl(.0055,.0002,.0016,.0003,18),M.gom,MX(s*(CJW/2-.011),0,q*(CJL/2-.011)));
 // tapa, con los agujeros de los bornes: avellanados, y dentro el casquillo
 B.add(cuExt(cuRR(-a,-b,a,b,2,3),.0034,.0008,1,Object.values(CJS).map(([x,z])=>cir(x,-z)),.012),GRI,MX(0,CJH-.0034,0,-Math.PI/2));
 for(const k in CJS){const m=MX(mm(CJS[k][0]),CJH,mm(CJS[k][1]));B.add(lathe([[.0021,-.0012],[.0033,-.0001]],.0001,14),GRI,m).add(ring(.0020,.0023,-.0030,-.0011,.0001,14),M.nik,m).add(cyl(.0021,-.0034,-.0028,.0001,12),M.blk2,m)}
 // pistas negras
 cuRot(B,.086,.120,10,(x,w,h)=>{const u=v=>v+w/2,v=q=>q+h/2;x.strokeStyle=x.fillStyle='#17181b';x.lineCap='butt';x.lineJoin='miter';x.lineWidth=4;const L=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(u(a),v(b)):x.moveTo(u(a),v(b)));x.stroke()},C=(a,b)=>{x.beginPath();x.arc(u(a),v(b),4.3,0,7);x.fill()};
  for(const r in CJF)for(const k of[-1,1]){const z=CJF[r],q=z+(r==='B'?-8:8);L([k*9.5,z-8],[k*9.5,z+8]);C(k*9.5,z);if(r==='F'){L([k*9.5,z],[k*36.4,z]);L([k*36.4,z-8],[k*36.4,z+8]);C(k*36.4,z)}else L([k*9.5,z],[k*36.4,z],[k*36.4,q])}
  cuT(x,'250 V ⎓∼ / 10 A',w-2,h-1,3.8,'right',600)},'caj',MX(0,CJH+.00006,0,-Math.PI/2));B.done()}
const cjM=k=>MX(mm(CJS[k][0]),CJH,mm(CJS[k][1]),-Math.PI/2);
// resistencia de 100 Ω, en su caja transparente
const REG=new THREE.Group();CAJ.add(REG);REG.position.set(0,CJH,mm(CJS.MLb[1]));function resIN(B){for(const s of[-1,1])B.add(cyl(.0019,-.0002,.0100,.0002,14),M.nik,MX(s*.0095,0,0)).add(tube([[s*.0095,.0095,0],[s*.0125,.0150,0],[s*.0110,.0185,0],[s*.0080,.0185,0]],.0004,12,6),M.nik);
 B.add(rbox(.0380,.0030,.0240,.0010,.012),CU.pan,MX(0,.0092,0)).add(lathe([[0,-.0085],[.0028,-.0085],[.0036,-.0075],[.0036,.0075],[.0028,.0085],[0,.0085]],.0008,24),mat('#4c7f55',.42,0,{id:'rsv'}),mul(MX(0,.0185,0),AXP));
 rotulo(B,.0360,.0140,14,(x,w,h)=>{x.fillStyle='#f4f4ef';x.beginPath();x.rect(0,0,w,h);x.fill();x.strokeStyle='#1b1d20';x.lineWidth=.5;x.strokeRect(10,1.8,16,4.4);x.beginPath();x.moveTo(2,4);x.lineTo(10,4);x.moveTo(26,4);x.lineTo(34,4);x.stroke();x.fillStyle='#1b1d20';cuT(x,'100 Ω  2 %',w/2,12.2,4.9,'center',700)},'res',MX(0,.02735,0,-Math.PI/2))}
{const B=new Body(REG);resIN(B);REG.B=B.done();const c=rbox(.0380,.0164,.0240,.0018,.03,2);vidMesh(REG,c,cuVid({side:THREE.BackSide,a:.05,e:.55,p:2.4}),108).position.y=.0189;vidMesh(REG,c,cuVid({a:.05,e:.55,p:2.4}),112).position.y=.0189}
/* ================= la hoja de la pared, con los dos circuitos ================= */
// Cada hilo, del color de su cable, y cada medidor, del de su polímetro; en negro, lo que va por dentro de la caja de conexiones y los hilos de la bombilla. Entre los dos queda un hueco, en el que se ve la bombilla
const HOJ=cuHoja('hoj',{pinta(q){const {T,R,A,V,N,Y}=q,t=LNGU.t,w=2.3;
 q.tx(t('Parte 1','Part 1')+': R_0_',68,25,12,'center',700);q.tx(t('Parte 2: radiación','Part 2: radiation'),227,25,12,'center',700);
 // parte 1: continua, y la resistencia de 100 Ω en serie
 {const a=24,b=112,y0=64,y1=162,m=113,n0=86,n1=140;q.ln(R,w,[a,m],[a,y0],[82,y0]);q.ln(T,w,[82,y0],[b,y0],[b,n1]);q.ln(A,w,[b,n1],[b,y1],[a,y1],[a,m]);q.ln(R,w,[b,n0],[85.5,n0],[85.5,m]);q.ln(A,w,[85.5,m],[85.5,n1],[b,n1]);q.pu(b,n0);q.pu(b,n1);
  q.fue(a,m,14,0);q.med(48,y0,13,'A',V);q.res(83,y0,27,12);q.bom(b,m,12.5);q.med(85.5,m,12.3,'V',N);
  q.tx('100 Ω',83,53,9.5);q.tx(t('fuente,','source,'),40.5,111,7.2,'left');q.tx(t('continua','DC'),40.5,120.5,7.2,'left');q.tx(t('bombilla','bulb'),b,176,8.5)}
 // parte 2: alterna y sin la resistencia. La radiación de la bombilla llega a la termopila, y su tensión, multiplicada por mil, al tercer polímetro
 {const a=181,b=264,y0=52,y1=122,m=87,n0=68,n1=106;q.ln(R,w,[a,m],[a,y0],[b,y0],[b,n0]);q.ln(T,w,[b,n0],[b,n1]);q.ln(A,w,[b,n1],[b,y1],[a,y1],[a,m]);q.ln(R,w,[b,n0],[237,n0],[237,m]);q.ln(A,w,[237,m],[237,n1],[b,n1]);q.pu(b,n0);q.pu(b,n1);
  q.fue(a,m,13,1);q.med(210,y0,12.5,'A',V);q.bom(b,m,12.5);q.med(237,m,12.5,'V',N);
  q.tx(t('fuente,','source,'),197,85,7.4,'left');q.tx(t('alterna','AC'),197,94.5,7.4,'left');
  q.rad(281.5,86,62);q.tx(t('radiación','radiation'),272,138,8.5,'right');
  q.ln(R,w,[250,156],[232,156]);q.ln(T,w,[250,166],[232,166]);q.ln(R,w,[206,156],[198,156],[198,143],[181,143],[181,161]);q.ln(A,w,[206,166],[198,166],[198,179],[181,179],[181,161]);
  q.x.fillStyle='#ffffff';q.x.strokeStyle=T;q.x.lineWidth=2.2;for(const [x,l] of[[206,27],[250,36]]){q.x.fillRect(x,150,l,22);q.x.strokeRect(x,150,l,22)}q.x.fillStyle=T;q.x.fillRect(250,149,36,5);
  q.tx('×10³',219.5,164.5,9.5,'center',600);q.med(181,161,12.5,'V',Y);
  q.tx(t('termopila','thermopile'),268,184,8.5);q.tx(t('amplificador','amplifier'),219.5,184,8.5);q.tx(t('salida','output'),181,192,8.5)}}});
/* ================= rótulos en la mesa ================= */
const ROT=[['SALIDA','V_termA_ = 1000 · V_term_','sa'],['CORRIENTE I','por el filamento','i'],['TENSIÓN V','en la lámpara','v']].map(([a,b,k])=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,a,b,'s'+k);B.done();return g});
/* ================= clavijas y cables ================= */
// Rojo y negro: de la termopila al amplificador. Rojo y azul: del amplificador a su polímetro. Negros: los dos hilos de la lámpara, a la caja. Rojo, de la fuente al amperímetro y de este a la caja; azul, de la caja a la fuente. Rojo y azul: el voltímetro, en la caja.
// Primera parte: continua, el amperímetro por «mA» y la corriente pasa por la resistencia de 100 Ω. Segunda: alterna, por «10 A» y sin la resistencia: el cable va directo al borne que ella deja libre
// espiga de las clavijas que la mano saca: 19 mm de latón niquelado, con su lámina de muelle. Metida en el borne no le llega luz, así que la suya no se calcula: se ve como al aire
const G_ESS=lathe([[0,-.0190],[.0011,-.0190],[.0018,-.0178],[.00190,-.0158],[.00215,-.0110],[.00215,-.0086],[.00190,-.0040],[.0019,.0004],[0,.0004]],.0005,22),esNik=mat('#d3d4d2',.24,.92,{cloud:.35,scr:.30,id:'ess',frag:`IR=vec4(${BAKE.E0.map(v=>(v*.62).toFixed(3)).join(',')},.8);`});
const CLV={},PZ={},CBC={S:[{},{}],T:[{},{}]},CBS={},PLK={}; // PZ: las clavijas que cambian de sitio, en cada parte: {g, par: aparato en el que están, m: su borne, a: hacia dónde sale el cable}
{const P=(B,m,c,a)=>clavA(B,m,c,a),T=new Body(TER),C=new Body(CAJ);
 CLV.t0=P(T,TEQ[0],'r',-64);CLV.t1=P(T,TEQ[1],'k',-84);
 for(const [k,...a] of[['S',-58,-66,-78,-62],['T',-128,-112,-112,-98]]){const A=new Body(AMP.g);[['in','r'],['gnd','k'],['op','r'],['on','b']].forEach(([j,c],i)=>CLV[j+k]=P(A,AMP.sk(j),c,a[i]));PLK[k]=[A.done().g]}
 CLV.l1=P(C,cjM('MLt'),'k',122);CLV.l2=P(C,cjM('BLt'),'k',90);for(const b of[T,C])b.done();
 for(const [k,v,c] of[['S',-104,-100],['T',-76,-80]]){const B=new Body(M1.G);CLV['V1'+k]=P(B,M1.jack('V'),'r',v);CLV['C1'+k]=P(B,M1.jack('COM'),'b',c);PLK[k].push(B.done().g)}
 for(const [k,M_] of[['2',M2],['3',M3]]){const B=new Body(M_.G);if(k==='3')CLV.V3=P(B,M_.jack('V'),'r',-76);CLV['C'+k]=P(B,M_.jack('COM'),k==='2'?'r':'b',{2:-52,3:-84}[k]);B.done()}
 for(const [k,a,b,c] of[['S',42,184,176],['T',42,184,176]]){const B=new Body(CAJ);CLV['vb'+k]=P(B,cjM('BLo'),'b',c);CLV['pb'+k]=P(B,cjM('BLb'),'b',a);CLV['vr'+k]=P(B,cjM('MLo'),'r',b);PLK[k].push(B.done().g)}
 // las cuatro que cambian de borne de una parte a la otra, cada una por separado, para que la mano pueda moverlas (cambio.js)
 for(const p of[0,1])for(const [n,par,m,c,a] of[['ph',FUE.g,FUE.sk(p?'a1':'dp'),'r',-128],['pl',FUE.g,FUE.sk(p?'a2':'dn'),'b',-88],['I',M2.G,M2.jack(p?'10A':'mA'),'r',-108],['a',CAJ,cjM(p?'MLb':'MRo'),'r',p?-100:-94]]){const b=new Body(par);CLV[n+p]=P(b,m,c,a);b.add(G_ESS,esNik,mul(m,AZ));b.done();(PZ[n]=PZ[n]||[])[p]={g:b.g,par,m,a}}}
// los dos hilos de la lámpara, a la salida de su manguito (en el grupo LAM): 0, el de la raya blanca
const LHI=[-1,1].map(s=>({p:LSA.clone().addScaledVector(LSD,.0070).addScaledVector(LSN,s*-.0017),d:LSD.clone(),c:'k'}));
// n puntos de la curva c, entre las fracciones s0 y s1 de su longitud, corridos d hacia un lado: para tender un hilo pegado a otro
const parIN=(c,s0,s1,n,d)=>Array.from({length:n},(_,i)=>{const u=s0+(s1-s0)*i/(n-1),p=c.getPointAt(u),t=c.getTangentAt(u),h=Math.hypot(t.x,t.z)||1;return [p.x-t.z/h*d,p.y,p.z+t.x/h*d]});
const LART=97*DEG,LAR=()=>TALL?LART:0; // giro de la bombilla en su jinete: de pie, el cable baja por detrás del banco
function cables(k){const l=LAY[k],f=q=>MX(q[0],0,q[1],0,q[2]),b=mul(MX(0,k==='S'?PEA:0,0),f(l.ban)),X={F:f(l.fue),A:f(l.amp),T:mul(b,MX(XT,0,0)),L:mul(b,MX(XL,0,0,0,k==='T'?LART:0)),C:f(l.caj),1:f(l.m1),2:f(l.m2),3:f(l.m3)},E=(m,c)=>enMar(X[m],typeof c==='string'?CLV[c]:c),H0=[],B0=new Body(SC),J=CBC[k];
 const T=(B,H,D,n,a,z,v,o,mt)=>{const c=cuTub(B,cuCab(a,z,v,o,H),mt||CLM[a.c][1]);for(const d of D)d[n]=c;return c},U=(...a)=>T(B0,H0,J,...a),r15={r:.0016};
 // en apaisado, los hilos de la lámpara pasan por encima del banco, bajan a la peana y de ella a la mesa
 if(k==='S'){const Y=PEA+.0021,c=U('L2',E('L',LHI[0]),E('C','l2'),[[.138,.163,-.185],[.150,.146,-.167],[.1565,.112,-.146],[.158,.078,-.132],[.1585,Y,-.114],[.1600,Y+.0008,-.094],[.1620,PEA+.0056,-.080],[.1645,PEA-.0004,-.0634],[.1685,.030,-.054],[.1735,.005,-.036],[.181,.004],[.1885,.030],[.1935,.013,.050],[.196,.040,.066],[.198,.062,.077]],r15,CU.cbr);U('L1',E('L',LHI[1]),E('C','l1'),[...parIN(c,.05,.82,34,.0037).map(q=>{const e=Math.exp(-(((q[2]+.077)/.013)**2));return [q[0],q[1]+.0042*e,q[2]+.0026*e]}),[.1880,.032,.052],[.1850,.054,.070],[.1838,.068,.092],[.1842,.0720,.112]],r15,CU.cbl);
  U('T1',E('T','t0'),E('A','inS'),[[-.322,.270,-.170],[-.342,.205,-.148],[-.350,.130,-.124],[-.353,.062,-.100],[-.360,.014,-.078],[-.382,-.062],[-.425,-.058],[-.465,-.062],[-.492,.007,-.080]]);U('T2',E('T','t1'),E('A','gndS'),[[-.324,.262,-.202],[-.345,.195,-.176],[-.355,.125,-.146],[-.358,.062,-.112],[-.366,.014,-.089],[-.388,-.073],[-.425,-.070],[-.452,-.073],[-.474,.007,-.088]]);
  U('O2',E('A','onS'),E('1','C1S'),[[-.376,.015,-.098],[-.362,.010,-.068],[-.342,-.030],[-.312,.040],[-.291,.110],[-.277,.170],[-.264,.222],[-.244,.254],[-.222,.0045,.264]]);U('O1',E('A','opS'),E('1','V1S'),[[-.404,.013,-.098],[-.392,.010,-.066],[-.366,-.026],[-.330,.046],[-.306,.116],[-.291,.180],[-.276,.238],[-.250,.273],[-.212,.282],[-.190,.0045,.272]]);
  U('V2',E('C','vbS'),E('3','C3'),[[.146,.064,.092],[.137,.046,.100],[.1375,.020,.116],[.1405,.142],[.142,.186],[.138,.232],[.120,.266],[.094,.280],[.070,.0045,.270]]);U('V1',E('C','vrS'),E('3','V3'),[[.144,.066,.164],[.131,.052,.172],[.1245,.028,.186],[.121,.008,.204],[.116,.228],[.104,.0040,.252]])}
 // en el móvil de pie, los hilos de la lámpara bajan por detrás del banco y, como los demás, lo cruzan por debajo. Van pegados: no se mira si uno pasa por encima del otro, que levantaría el segundo mientras cuelga
 else{const c=U('L2',E('L',LHI[0]),E('C','l2'),[[.0875,.098,.188],[.0915,.056,.166],[.0950,.018,.1525],[.1000,.0021,.1470],[.1085,.0021,.1475],[.1145,.0021,.1580],[.1180,.190],[.1220,.260],[.1330,.360],[.1520,.440],[.1665,.478],[.1715,.013,.497],[.1740,.040,.511],[.1760,.062,.522]],r15,CU.cbr);T(B0,[],J,'L1',E('L',LHI[1]),E('C','l1'),[...parIN(c,.05,.80,26,.0042),[.1660,.032,.497],[.1630,.054,.515],[.1618,.068,.537],[.1622,.072,.557]],r15,CU.cbl);
  U('T1',E('T','t0'),E('A','inT'),[[-.3045,.200,.264],[-.3065,.120,.244],[-.2990,.046,.204],[-.2830,.004,.148],[-.2720,.050],[-.2680,-.090],[-.2640,-.230],[-.2520,.010,-.310]]);U('T2',E('T','t1'),E('A','gndT'),[[-.3025,.200,.238],[-.3030,.120,.214],[-.2950,.046,.172],[-.2780,.004,.118],[-.2660,.020],[-.2560,-.110],[-.2460,-.230],[-.2280,.010,-.308]]);
  U('O1',E('A','opT'),E('1','V1T'),[[-.1590,.008,-.310],[-.1650,-.230],[-.1600,-.080],[-.1540,.080],[-.1500,.250],[-.1465,.420],[-.1435,.560],[-.1425,.660],[-.1430,.712],[-.1490,.7345],[-.1600,.0060,.7400]]);U('O2',E('A','onT'),E('1','C1T'),[[-.1280,.008,-.312],[-.1360,-.230],[-.1440,-.080],[-.1420,.080],[-.1390,.250],[-.1360,.420],[-.1335,.560],[-.1325,.660],[-.1330,.718],[-.1420,.7470],[-.1620,.7540],[-.1800,.0060,.7455]]);
  U('V2',E('C','vbT'),E('3','C3'),[[.1270,.063,.5485],[.1200,.045,.5560],[.1195,.016,.5760],[.1210,.606],[.1220,.670],[.1200,.722],[.1080,.7450],[.0900,.7520],[.0730,.0060,.7450]]);U('V1',E('C','vrT'),E('3','V3'),[[.1245,.064,.6145],[.1145,.046,.6230],[.1125,.016,.6400],[.1125,.662],[.1125,.702],[.1090,.7260],[.0990,.0050,.7390]])}
 // cables de red, por detrás de la mesa
 for(const [q,M_,D,a,b] of[['F',trM,TR.D,...RIG],['A',inM,IN.D,...RIP]]){const m=mul(X[q],M_,MX(a,b,-D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cuCabRed(B0,m,[[p.x,-.450],[p.x+.01,-.520]])}
 B0.done();B0.g.visible=false;CBS[k]={c:B0.g,p:[]};
 for(const p of[0,1]){const H=H0.slice(),Q={},V=(n,...a)=>{const B=new Body(SC);T(B,H,[J[p]],n,...a);B.done();B.g.visible=false;Q[n]=B.g};
  // el de la fuente al amperímetro rodea a este por la izquierda, para no cruzarse con el que sale de él
  if(k==='S'){V('P1',E('F','ph'+p),E('2','I'+p),[p?[.348,.016,-.084]:[.328,.014,-.092],p?[.312,-.054]:[.305,-.066],[.250,-.040],[.180,-.020],[.100,-.004],[.000,.014],[-.080,.030],[-.128,.064],[-.1465,.120],[-.1480,.180],[-.143,.232],[-.128,.260],p?[-.116,.0045,.268]:[-.104,.0045,.268]]);V('P2',E('F','pl'+p),E('C','pbS'),[p?[.379,.005,-.090]:[.354,.004,-.094],p?[.366,-.058]:[.345,-.062],[.322,-.004],[.292,.046],[.264,.012,.078],[.246,.040,.095],[.229,.063,.107]]);
   V('A1',E('2','C2'),E('C','a'+p),[[-.034,.016,.254],[-.010,.0035,.270],[.040,.285],[.100,.2915],...(p?[[.150,.288],[.178,.0040,.276],[.190,.018,.260],[.1935,.045,.242],[.1935,.066,.218]]:[[.160,.291],[.208,.279],[.234,.012,.261],[.242,.040,.242],[.2430,.065,.220]])])}
  else{V('P1',E('F','ph'+p),E('2','I'+p),[p?[.1600,.014,-.216]:[.1350,.014,-.218],p?[.1200,-.140]:[.1000,-.140],[.0320,.000],[-.0380,.110],[-.0890,.250],[-.1150,.420],[-.1210,.560],[-.1210,.660],p?[-.1200,.712]:[-.1190,.716],p?[-.1140,.7340]:[-.1090,.7400],p?[-.1020,.0060,.7420]:[-.0880,.0060,.7480]]);V('P2',E('F','pl'+p),E('C','pbT'),[p?[.1890,.006,-.216]:[.1635,.006,-.218],p?[.1800,-.120]:[.1610,-.120],[.1580,.060],[.1610,.250],[.1670,.370],[.1880,.440],[.2060,.0040,.4800],[.2130,.020,.5020],[.2130,.050,.5260],[.2020,.066,.5480]]);
   V('A1',E('2','C2'),E('C','a'+p),[[-.0310,.0060,.7470],[-.0040,.7600],[.0550,.7640],[.1080,.7620],...(p?[[.1400,.7460],[.1580,.0060,.7250],[.1680,.022,.7060],[.1715,.048,.6880],[.1715,.066,.6630]]:[[.1500,.7560],[.1880,.7390],[.2110,.012,.7160],[.2195,.040,.6940],[.2210,.065,.6680]])])}
  CBS[k].p.push(Q)}}
cables('S');cables('T');
