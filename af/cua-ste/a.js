/* ================= el sitio de cada cosa ================= */
// Como en las fotos de la ficha: detrás, el banco con la termopila y la bombilla; a la izquierda, el amplificador; a la derecha, la fuente; en medio, los tres polímetros, y delante, la caja de conexiones.
// La misma app sirve a dos laboratorios: con ?lab=termo, la flecha vuelve a Termodinámica
const LABQ=(new URLSearchParams(location.search).get('lab')||'').toLowerCase();if(LABQ==='termo'){document.body.dataset.lab=LABQ;const b=document.querySelector('header a.back');if(b){b.href='laboratorios.html#termo';b.setAttribute('aria-label','Volver al Laboratorio de Termodinámica')}
 const f=window.open;window.open=(u,...a)=>f.call(window,typeof u==='string'?u.replace(encodeURIComponent('Física Cuántica'),encodeURIComponent('Termodinámica')):u,...a)}
// [x, z, giro] de cada aparato; rot: a qué distancia del polímetro va su rótulo
const LAY={S:{ban:[-.030,-.385,0],amp:[-.312,-.030,.10],fue:[.326,.010,-.08],m1:[-.128,-.032,.04],m2:[-.004,-.028,0],m3:[.120,-.024,-.04],caj:[.206,.166,-.03],rot:[[0,.118],[0,.112],[-.015,.103]]},
 T:{ban:[-.138,.102,-Math.PI/2],amp:[-.122,-.272,.02],fue:[.106,-.222,-.02],m1:[.036,.040,.03],m2:[.156,.044,-.03],m3:[.028,.348,.03],caj:[.153,.232,0],rot:null}};
const LY=()=>LAY[TALL?'T':'S'];
/* ================= aparatos comunes ================= */
const FUE=transIN(SC),AMP=ampliIN(SC),M1=polim('SALIDA','sa'),M2=polim('CORRIENTE I','i'),M3=polim('TENSIÓN V','v');
/* ================= el banco, con la termopila y la bombilla ================= */
// En el grupo BAN, x va a lo largo del banco: la termopila, a la izquierda, mira a la bombilla, a 30 cm
const BAN=new THREE.Group();SC.add(BAN);const XT=-.150,XL=.150,YAX=.247,AXP=MX(0,0,0,0,0,-Math.PI/2); // AXP lleva el eje y a +x
const BAB=new Body(BAN);bancoIN(BAB,.600);const YCO=jineteIN(BAB,XT);jineteIN(BAB,XL);BAB.done();
const TAL=mat('#c2c6c9',.30,.90,{cloud:.28,scr:.40,id:'tal'}),TUB=mat('#1e1b1a',.58,.02,{grain:.000024,gs:.022,cloud:.25,scr:.22,wear:.30,wcol:'#6a6460',id:'tubt'}),BAQ=mat('#17171a',.34,.02,{grain:.000010,gs:.02,cloud:.25,scr:.22,wear:.25,wcol:'#5c5e63',id:'baq'});
// termopila de Moll: cuerpo de aluminio con su cono pulido, que lleva la radiación a las soldaduras ennegrecidas del fondo; el tubo negro solo deja llegar lo que viene de frente. Detrás, sus dos bornes
const TER=new THREE.Group();BAN.add(TER);TER.position.x=XT;const TEB=new Body(TER);function termIN(B){const m=mul(MX(0,YAX,0),AXP);
 B.add(cyl(.0050,.0850,YAX-.0172,.0003,22),CU.ace).add(ring(.0051,.0080,YAX-.0300,YAX-.0160,.0008,30),BAQ);
 B.add(lathe([[0,-.0620],[.0170,-.0620],[.0170,.0220],[.0152,.0220],[.0052,.0040],[0,.0040]],.0004,52,{cell:.008}),TAL,m).add(cyl(.0050,.0036,.0043,.0001,24),M.blk2,m).add(ring(.0170,.0174,-.0400,-.0060,.0003,52,{cell:.008}),CU.pan,m).add(cyl(.0186,-.0690,-.0620,.0010,48),BAQ,m).add(ring(.0178,.0200,.0080,.1600,.0006,40,{cell:.013}),TUB,m);
 const t=canvasTex(420,560,(x,w,h)=>{x.clearRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(-Math.PI/2);x.scale(16,16);x.fillStyle='#22262b';cuT(x,'TERMOPILA',0,-.4,4.7,'center',700);cuT(x,'R_i_ ≈ 10 Ω',0,5.6,3.6,'center',600);x.restore()}),g=new THREE.CylinderGeometry(.01746,.01746,.0350,22,3,true,-.95,1.50);B.add(g,mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rtter',order:3}),mul(m,MX(0,-.0230,0)))}
termIN(TEB);const TEQ=[.0085,-.0085].map(z=>MX(-.0690,YAX,z,0,-Math.PI/2));sockIN(TEB,TEQ[0],CU.roj);sockIN(TEB,TEQ[1],CU.neg);TEB.done();
// bombilla de 6 V y 5 A, de vidrio claro, en su portalámparas de baquelita. El filamento, una espiral de wolframio, va de lado a lado del banco
const LAM=new THREE.Group();BAN.add(LAM);LAM.position.x=XL;const LAB_=new Body(LAM);const YH=.1700,FIY=YAX,RBU=.0225,YBU=YAX+.0020;
function bombIN(B){B.add(cyl(.0050,.0850,YH+.004,.0003,22),CU.ace);
 B.add(lathe([[.0051,YH],[.0120,YH],[.0150,YH+.0040],[.0150,YH+.0270],[.0166,YH+.0290],[.0166,YH+.0370],[.0152,YH+.0390],[.0152,YH+.0480],[.0132,YH+.0510],[.0098,YH+.0510],[.0098,YH+.0400]],.0008,40,{cell:.009}),BAQ).add(lathe([[.0149,YH+.0060],[.0155,YH+.0066],[.0155,YH+.0250],[.0149,YH+.0256]],.0004,72,{mod:KN(36,.03),r0:.0151,cell:.02}),BAQ).add(cyl(.0099,YH+.0390,YH+.0402,.0002,30),M.blk2);
 // casquillo de rosca, pie de vidrio y los dos hilos que sostienen el filamento
 B.add(lathe([[0,YH+.0400],[.0062,YH+.0402],[.0070,YH+.0420],[.0066,YH+.0432],[.0070,YH+.0446],[.0066,YH+.0458],[.0070,YH+.0472],[.0066,YH+.0484],[.0072,YH+.0500],[.0074,YH+.0530],[.0070,YH+.0540],[0,YH+.0540]],.0004,34),M.nik);
 for(const s of[-1,1])B.add(tube([[0,YH+.0535,s*.0016],[0,YH+.0640,s*.0020],[0,FIY-.0080,s*.0052],[0,FIY,s*.0056]],.00042,14,6),M.nik)}
function fundaIN(B){B.add(lathe([[0,-.002],[.0052,-.002],[.0050,.0080],[.0040,.0100],[0,.0100]],.0006,24),BAQ,LCA())}
function LCA(){return mul(MX(.0040,YH+.0110,.0135,0,.30),MX(0,0,0,Math.PI/2+.42))} // de dónde y hacia dónde sale el cable de la lámpara: el eje y de la funda
bombIN(LAB_);fundaIN(LAB_);LAB_.done();
const uGL={value:V3()},FILM=new THREE.MeshBasicMaterial({color:0x3a3a3c,toneMapped:false});
function filaIN(){const p=[],n=11,l=.0104,r=.00095;for(let i=0;i<=n*8;i++){const t=i/8*2*Math.PI;p.push(V3(r*Math.cos(t),FIY+r*Math.sin(t),-l/2+l*i/(n*8)))}const f=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),n*8,.00030,5,false),FILM);f.userData.noFit=true;f.raycast=()=>{};LAM.add(f)}filaIN();
{ // vidrio: cuello y esfera; primero se ve la pared de atrás y luego la de delante
 const q=[[.0078,YH+.0525]],a0=Math.asin(.0094/RBU);q.push([.0084,YH+.0570]);for(let i=0;i<=13;i++){const a=a0+(Math.PI-a0)*i/13;q.push([Math.max(0,RBU*Math.sin(a)),YBU-RBU*Math.cos(a)])}const g=lathe(q,.0010,38,{cell:.02});vidMesh(LAM,g,cuVid({side:THREE.BackSide,a:.015,e:.42,p:3.2,glow:uGL}),108);vidMesh(LAM,g,cuVid({a:.010,e:.50,p:3.4,glow:uGL}),112);
 vidMesh(LAM,lathe([[.0060,YH+.0530],[.0044,YH+.0580],[.0030,YH+.0650],[.0012,YH+.0672],[0,YH+.0674]],.0008,20),cuVid({a:.10,e:.55,p:2.2,glow:uGL}),109)}
const RES=cuResplandor(LAM,0,FIY,0);FOCO.at=()=>V3(0,FIY,0).applyMatrix4(LAM.matrixWorld);
/* ================= la caja de conexiones ================= */
// Tres filas de bornes. En cada fila hay dos islas, a izquierda (L) y derecha (R): tres bornes unidos por dentro, uno en el extremo (o) y dos hacia el centro (t, b). Entre las dos islas de una fila queda el hueco justo para enchufar un componente: aquí, la resistencia de 100 Ω de la primera parte, en la fila de delante
const CAJ=new THREE.Group();SC.add(CAJ);const CJW=.118,CJH=.045,CJS={},CJB=new Body(CAJ),GRI=mat('#c9ccc6',.50,0,{grain:.000030,gs:.028,cloud:.25,scr:.32,wear:.25,wcol:'#8f928d',id:'gri'});
{const F={B:-35,M:0,F:35};for(const r in F)for(const s of['L','R']){const k=s==='L'?-1:1;CJS[r+s+'t']=[k*9.5,F[r]-9.5];CJS[r+s+'b']=[k*9.5,F[r]+9.5];CJS[r+s+'o']=[k*46,F[r]+9.5]}
 cajaCX(CJB)}function cajaCX(B){const F={B:-35,M:0,F:35};B.add(rbox(CJW,CJH-.0012,CJW,.0045,.012),GRI,MX(0,(CJH-.0012)/2+.0010,0));for(const s of[-1,1])for(const q of[-1,1])B.add(cyl(.0060,.0002,.0014,.0003,18),M.gom,MX(s*(CJW/2-.012),0,q*(CJW/2-.012)));
 cuRot(B,.112,.112,9,(x,w,h)=>{const u=v=>v+56;x.strokeStyle='#17181b';x.lineCap='round';x.lineJoin='round';x.lineWidth=1.5;for(const r in F)for(const k of[-1,1]){x.beginPath();x.moveTo(u(k*9.5),u(F[r]-9.5));x.lineTo(u(k*9.5),u(F[r]+9.5));x.moveTo(u(k*9.5),u(F[r]));x.lineTo(u(k*46),u(F[r]));x.lineTo(u(k*46),u(F[r]+9.5));x.stroke()}
  x.fillStyle='#3a3d41';cuT(x,'250 V ∼ / 10 A',107,109.4,3.5,'right',600)},'caj',MX(0,CJH+.00004,0,-Math.PI/2))}
const cjM=k=>MX(mm(CJS[k][0]),CJH,mm(CJS[k][1]),-Math.PI/2);for(const k in CJS)sockIN(CJB,cjM(k),CU.neg);CJB.done();
// resistencia de 100 Ω, en su caja transparente
const REG=new THREE.Group();CAJ.add(REG);REG.position.set(0,CJH,mm(CJS.FLb[1]));function resIN(B){for(const s of[-1,1])B.add(cyl(.0019,-.0002,.0100,.0002,14),M.nik,MX(s*.0095,0,0)).add(tube([[s*.0095,.0095,0],[s*.0125,.0150,0],[s*.0110,.0185,0],[s*.0080,.0185,0]],.0004,12,6),M.nik);
 B.add(rbox(.0380,.0030,.0240,.0010,.012),CU.pan,MX(0,.0092,0)).add(lathe([[0,-.0085],[.0028,-.0085],[.0036,-.0075],[.0036,.0075],[.0028,.0085],[0,.0085]],.0008,24),mat('#4c7f55',.42,0,{id:'rsv'}),mul(MX(0,.0185,0),AXP));
 rotulo(B,.0360,.0140,14,(x,w,h)=>{x.fillStyle='#f4f4ef';x.beginPath();x.rect(0,0,w,h);x.fill();x.strokeStyle='#1b1d20';x.lineWidth=.5;x.strokeRect(10,1.8,16,4.4);x.beginPath();x.moveTo(2,4);x.lineTo(10,4);x.moveTo(26,4);x.lineTo(34,4);x.stroke();x.fillStyle='#1b1d20';cuT(x,'100 Ω  2 %',w/2,12.2,4.9,'center',700)},'res',MX(0,.02735,0,-Math.PI/2))}
{const B=new Body(REG);resIN(B);REG.B=B.done();const c=rbox(.0380,.0164,.0240,.0018,.03,2);vidMesh(REG,c,cuVid({side:THREE.BackSide,a:.05,e:.55,p:2.4}),108).position.y=.0189;vidMesh(REG,c,cuVid({a:.05,e:.55,p:2.4}),112).position.y=.0189}
/* ================= rótulos en la mesa ================= */
const ROT=[['SALIDA','V_termA_ = 1000 · V_term_','sa'],['CORRIENTE I','por el filamento','i'],['TENSIÓN V','en la lámpara','v']].map(([a,b,k])=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,a,b,'s'+k);B.done();return g});
/* ================= clavijas y cables ================= */
// Rojo y negro: de la termopila al amplificador. Rojo y azul: del amplificador a su polímetro. Negros: los dos hilos de la lámpara, a la caja. Rojo, de la fuente al amperímetro y de este a la caja; azul, de la caja a la fuente. Rojo y azul: el voltímetro, en la caja.
// Primera parte: continua, el amperímetro por «mA» y la corriente pasa por la resistencia de 100 Ω. Segunda: alterna, por «10 A» y sin la resistencia: el cable va directo al borne que ella deja libre
const CLV={},PZ=[[],[]],CBC={S:[{},{}],T:[{},{}]},CBS={},PLK={}; // PZ: lo que solo está en cada parte
{const P=(B,m,c,a)=>clavA(B,m,c,a),F=new Body(FUE.g),A=new Body(AMP.g),T=new Body(TER),C=new Body(CAJ);
 CLV.t0=P(T,TEQ[0],'r',-64);CLV.t1=P(T,TEQ[1],'k',-84);
 CLV.in=P(A,AMP.sk('in'),'r',-128);CLV.gnd=P(A,AMP.sk('gnd'),'k',-112);CLV.op=P(A,AMP.sk('op'),'r',-60);CLV.on=P(A,AMP.sk('on'),'b',-40);
 CLV.l1=P(C,cjM('FLt'),'k',52);CLV.l2=P(C,cjM('BLt'),'k',86);for(const b of[T,A,C])b.done();
 for(const [k,M_] of[['1',M1],['2',M2],['3',M3]]){const B=new Body(M_.G);if(k!=='2')CLV['V'+k]=P(B,M_.jack('V'),'r',-76);CLV['C'+k]=P(B,M_.jack('COM'),k==='2'?'r':'b',k==='2'?-52:-100);B.done()}
 for(const [k,a,b,c] of[['S',-4,78,106],['T',42,152,150]]){const B=new Body(CAJ);CLV['vb'+k]=P(B,cjM('BLo'),'b',c);CLV['pb'+k]=P(B,cjM('BLb'),'b',a);CLV['vr'+k]=P(B,cjM('FLo'),'r',b);PLK[k]=B.done().g}
 for(const p of[0,1]){const f=new Body(FUE.g),m=new Body(M2.G),c=new Body(CAJ);CLV['ph'+p]=P(f,FUE.sk(p?'a1':'dp'),'r',-128);CLV['pl'+p]=P(f,FUE.sk(p?'a2':'dn'),'b',-58);CLV['I'+p]=P(m,M2.jack(p?'10A':'mA'),'r',-72);CLV['a'+p]=P(c,cjM(p?'FLb':'FRo'),'r',p?-122:-116);for(const b of[f,m,c]){b.done();PZ[p].push(b.g)}}
 PZ[0].push(REG)}
// los dos hilos de la lámpara, a la salida de su funda (en el grupo LAM)
const LHI=[-1,1].map(s=>{const m=LCA();return {p:V3(s*.0021,.0085,0).applyMatrix4(m),d:V3(0,1,0).transformDirection(m),c:'k'}});
function cables(k){const l=LAY[k],f=q=>MX(q[0],0,q[1],0,q[2]),b=f(l.ban),X={F:f(l.fue),A:f(l.amp),T:mul(b,MX(XT,0,0)),L:mul(b,MX(XL,0,0)),C:f(l.caj),1:f(l.m1),2:f(l.m2),3:f(l.m3)},E=(m,c)=>enMar(X[m],typeof c==='string'?CLV[c]:c),H0=[],B0=new Body(SC),J=CBC[k];
 const T=(B,H,D,n,a,z,v,o)=>{const c=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1]);for(const d of D)d[n]=c},U=(...a)=>T(B0,H0,J,...a),r15={r:.0016};
 if(k==='S'){U('L2',E('L',LHI[1]),E('C','l2'),[[.146,.110,-.330],[.158,.030,-.300],[.170,-.250],[.188,-.150],[.191,-.030],[.196,.045]],r15);U('L1',E('L',LHI[0]),E('C','l1'),[[.136,.105,-.322],[.146,.026,-.290],[.160,-.240],[.181,-.150],[.184,-.030],[.200,.056],[.218,.060,.094],[.219,.092,.128]],r15);
  U('T1',E('T','t0'),E('A','in'),[[-.312,.150,-.350],[-.326,.050,-.325],[-.346,-.290],[-.405,-.235],[-.441,-.140],[-.440,-.040],[-.420,.012],[-.390,.026]]);U('T2',E('T','t1'),E('A','gnd'),[[-.318,.150,-.384],[-.343,.066,-.366],[-.352,.012,-.340],[-.366,-.312],[-.412,-.256],[-.453,-.150],[-.454,-.030],[-.430,.032],[-.372,.043]]);
  U('O2',E('A','on'),E('1','C1'),[[-.200,.018],[-.165,.040],[-.134,.048]]);U('O1',E('A','op'),E('1','V1'),[[-.225,.045],[-.165,.066],[-.112,.062]]);U('V2',E('C','vb'+k),E('3','C3'),[[.148,.084,.112],[.142,.046,.086],[.135,.010,.070],[.129,.058]]);U('V1',E('C','vr'+k),E('3','V3'),[[.168,.092,.176],[.176,.086,.140],[.180,.046,.106],[.176,.010,.082],[.164,.062]])}
 else{U('L2',E('L',LHI[1]),E('C','l2'),[[-.196,.140,.266],[-.216,.060,.268],[-.216,.008,.250],[-.182,.224],[-.110,.208],[-.030,.196],[.060,.158],[.130,.150]],r15);U('L1',E('L',LHI[0]),E('C','l1'),[[-.190,.136,.257],[-.208,.056,.252],[-.206,.006,.234],[-.170,.208],[-.100,.192],[-.022,.180],[.060,.143],[.150,.136],[.166,.058,.158],[.163,.092,.192]],r15);
  U('T1',E('T','t0'),E('A','in'),[[-.186,.160,-.158],[-.202,.060,-.176],[-.204,.006,-.198],[-.190,.014,-.222]]);U('T2',E('T','t1'),E('A','gnd'),[[-.172,.180,-.166],[-.206,.080,-.186],[-.215,.006,-.206],[-.196,.0022,-.228],[-.166,.012,-.230]]);
  U('O2',E('A','on'),E('1','C1'),[[-.036,-.200],[-.022,-.120],[-.021,.050],[.004,.104]]);U('O1',E('A','op'),E('1','V1'),[[-.050,-.200],[-.030,-.120],[-.029,.060],[.010,.124],[.052,.120]]);U('V2',E('C','vb'+k),E('3','C3'),[[.086,.250],[.084,.350],[.070,.408]]);U('V1',E('C','vr'+k),E('3','V3'),[[.093,.300],[.092,.370],[.084,.414]])}
 // cables de red, por detrás de la mesa
 for(const [q,M_,D,a,b] of[['F',trM,TR.D,-.066,.042],['A',inM,IN.D,-.052,.044]]){const m=mul(X[q],M_,MX(a,b,-D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cableRed(B0,m,[[p.x,-.450],[p.x+.01,-.520]])}
 B0.done();B0.g.visible=false;CBS[k]={c:B0.g,p:[]};
 for(const p of[0,1]){const H=H0.slice(),B=new Body(SC),V=(...a)=>T(B,H,[J[p]],...a);
  if(k==='S'){V('P1',E('F','ph'+p),E('2','I'+p),p?[[.225,.066],[.170,.047],[.100,.042],[.030,.043],[-.010,.048]]:[[.205,.062],[.160,.047],[.100,.042],[.040,.043],[.010,.047]]);V('P2',E('F','pl'+p),E('C','pb'+k),[[.272,.056],[.300,.084],[.308,.020,.116],[.290,.060,.139],[.250,.084,.148]]);V('A1',E('2','C2'),E('C','a'+p),p?[[.034,.070],[.066,.140],[.100,.205],[.142,.238],[.180,.030,.248]]:[[.034,.070],[.064,.140],[.096,.205],[.134,.242],[.176,.018,.260],[.222,.070,.258]])}
  else{V('P1',E('F','ph'+p),E('2','I'+p),[[.060,-.150],[.094,-.080],[.094,.050],[.112,.106]]);V('P2',E('F','pl'+p),E('C','pb'+k),[[.082,-.150],[.101,-.080],[.101,.050],[.122,.118],[.172,.128],[.182,.060,.166]]);V('A1',E('2','C2'),E('C','a'+p),p?[[.190,.112],[.224,.180],[.226,.290],[.190,.326]]:[[.190,.112],[.226,.180],[.232,.280],[.205,.030,.318],[.172,.076,.302]])}
  B.done();B.g.visible=false;CBS[k].p.push(B.g)}}
cables('S');cables('T');
