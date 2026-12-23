/* ================= el sitio de cada cosa ================= */
// Como en las fotos de la ficha: detrás, el banco con la termopila y la bombilla; a la izquierda, el amplificador; a la derecha, la fuente; en medio, los tres polímetros, y delante, la caja de conexiones.
// La misma app sirve a dos laboratorios: con ?lab=termo, la flecha vuelve a Termodinámica
const LABQ=(new URLSearchParams(location.search).get('lab')||'').toLowerCase();if(LABQ==='termo'){document.body.dataset.lab=LABQ;const b=document.querySelector('header a.back');if(b){b.href='laboratorios.html#termo';b.setAttribute('aria-label','Volver al Laboratorio de Termodinámica')}
 const f=window.open;window.open=(u,...a)=>f.call(window,typeof u==='string'?u.replace(encodeURIComponent('Física Cuántica'),encodeURIComponent('Termodinámica')):u,...a)}
// [x, z, giro] de cada aparato; rot: a qué distancia del polímetro va su rótulo
const LAY={S:{ban:[.020,-.385,0],amp:[-.312,-.030,.10],fue:[.326,.010,-.08],m1:[-.128,-.032,.04],m2:[-.004,-.028,0],m3:[.120,-.024,-.04],caj:[.206,.166,-.03],rot:[[0,.118],[0,.112],[-.015,.103]]},
 T:{ban:[-.138,.122,-Math.PI/2],amp:[-.122,-.272,.02],fue:[.106,-.222,-.02],m1:[.036,.040,.03],m2:[.156,.044,-.03],m3:[.040,.348,.03],caj:[.160,.232,0],rot:null}};
const LY=()=>LAY[TALL?'T':'S'];
/* ================= aparatos comunes ================= */
const FUE=transIN(SC),AMP=ampliIN(SC),M1=polim('SALIDA','sa'),M2=polim('CORRIENTE I','i'),M3=polim('TENSIÓN V','v');
/* ================= el banco, con la termopila y la bombilla ================= */
// En el grupo BAN, x va a lo largo del banco: la termopila, en la división 10, mira a la bombilla, en la 40
const BAN=new THREE.Group();SC.add(BAN);const XT=-.200,XL=.100,YAX=.262,AXP=MX(0,0,0,0,0,-Math.PI/2); // AXP lleva el eje y a +x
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
 const q=[[.0070,YH+.0496],[.0082,YH+.0515],[.0106,YB]],a0=70*DEG;for(let i=0;i<=13;i++){const a=a0+(Math.PI-a0)*i/13;q.push([Math.max(0,RBU*Math.sin(a)),YBU-RBU*Math.cos(a)])}const g=lathe(q,.0010,38,{cell:.02});vidMesh(LAM,g,cuVid({side:THREE.BackSide,a:.015,e:.42,p:3.2,glow:uGL}),108);vidMesh(LAM,g,cuVid({a:.010,e:.50,p:3.4,glow:uGL}),112);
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
/* ================= rótulos en la mesa ================= */
const ROT=[['SALIDA','V_termA_ = 1000 · V_term_','sa'],['CORRIENTE I','por el filamento','i'],['TENSIÓN V','en la lámpara','v']].map(([a,b,k])=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,a,b,'s'+k);B.done();return g});
/* ================= clavijas y cables ================= */
// Rojo y negro: de la termopila al amplificador. Rojo y azul: del amplificador a su polímetro. Negros: los dos hilos de la lámpara, a la caja. Rojo, de la fuente al amperímetro y de este a la caja; azul, de la caja a la fuente. Rojo y azul: el voltímetro, en la caja.
// Primera parte: continua, el amperímetro por «mA» y la corriente pasa por la resistencia de 100 Ω. Segunda: alterna, por «10 A» y sin la resistencia: el cable va directo al borne que ella deja libre
const CLV={},PZ=[[],[]],CBC={S:[{},{}],T:[{},{}]},CBS={},PLK={}; // PZ: lo que solo está en cada parte
{const P=(B,m,c,a)=>clavA(B,m,c,a),F=new Body(FUE.g),A=new Body(AMP.g),T=new Body(TER),C=new Body(CAJ);
 CLV.t0=P(T,TEQ[0],'r',-64);CLV.t1=P(T,TEQ[1],'k',-84);
 CLV.in=P(A,AMP.sk('in'),'r',-128);CLV.gnd=P(A,AMP.sk('gnd'),'k',-112);CLV.op=P(A,AMP.sk('op'),'r',-60);CLV.on=P(A,AMP.sk('on'),'b',-40);
 CLV.l1=P(C,cjM('MLt'),'k',58);CLV.l2=P(C,cjM('BLt'),'k',90);for(const b of[T,A,C])b.done();
 for(const [k,M_] of[['1',M1],['2',M2],['3',M3]]){const B=new Body(M_.G);if(k!=='2')CLV['V'+k]=P(B,M_.jack('V'),'r',-76);CLV['C'+k]=P(B,M_.jack('COM'),k==='2'?'r':'b',k==='2'?-52:-100);B.done()}
 for(const [k,a,b,c] of[['S',42,128,128],['T',28,-128,-140]]){const B=new Body(CAJ);CLV['vb'+k]=P(B,cjM('BLo'),'b',c);CLV['pb'+k]=P(B,cjM('BLb'),'b',a);CLV['vr'+k]=P(B,cjM('MLo'),'r',b);PLK[k]=B.done().g}
 for(const p of[0,1]){const f=new Body(FUE.g),m=new Body(M2.G),c=new Body(CAJ);CLV['ph'+p]=P(f,FUE.sk(p?'a1':'dp'),'r',-128);CLV['pl'+p]=P(f,FUE.sk(p?'a2':'dn'),'b',-88);CLV['I'+p]=P(m,M2.jack(p?'10A':'mA'),'r',-72);CLV['a'+p]=P(c,cjM(p?'MLb':'MRo'),'r',p?-100:-94);for(const b of[f,m,c]){b.done();PZ[p].push(b.g)}}
 PZ[0].push(REG)}
// los dos hilos de la lámpara, a la salida de su manguito (en el grupo LAM): 0, el de la raya blanca
const LHI=[-1,1].map(s=>({p:LSA.clone().addScaledVector(LSD,.0070).addScaledVector(LSN,s*-.0017),d:LSD.clone(),c:'k'}));
// n puntos de la curva c, entre las fracciones s0 y s1 de su longitud, corridos d hacia un lado: para tender un hilo pegado a otro
const parIN=(c,s0,s1,n,d)=>Array.from({length:n},(_,i)=>{const u=s0+(s1-s0)*i/(n-1),p=c.getPointAt(u),t=c.getTangentAt(u),h=Math.hypot(t.x,t.z)||1;return [p.x-t.z/h*d,p.y,p.z+t.x/h*d]});
const LAR=()=>TALL?102*DEG:0; // giro de la bombilla en su jinete: el cable sale hacia la caja
function cables(k){const l=LAY[k],f=q=>MX(q[0],0,q[1],0,q[2]),b=f(l.ban),X={F:f(l.fue),A:f(l.amp),T:mul(b,MX(XT,0,0)),L:mul(b,MX(XL,0,0,0,k==='T'?102*DEG:0)),C:f(l.caj),1:f(l.m1),2:f(l.m2),3:f(l.m3)},E=(m,c)=>enMar(X[m],typeof c==='string'?CLV[c]:c),H0=[],B0=new Body(SC),J=CBC[k];
 const T=(B,H,D,n,a,z,v,o,mt)=>{const c=cuTub(B,cuCab(a,z,v,o,H),mt||CLM[a.c][1]);for(const d of D)d[n]=c;return c},U=(...a)=>T(B0,H0,J,...a),r15={r:.0016};
 if(k==='S'){const c=U('L2',E('L',LHI[1]),E('C','l2'),[[.168,.107,-.372],[.181,.087,-.352],[.189,.050,-.329],[.191,.013,-.302],[.191,-.262],[.192,-.150],[.191,-.030],[.193,.026],[.1945,.016,.052],[.196,.042,.068],[.1975,.063,.081]],r15,CU.cbl);U('L1',E('L',LHI[0]),E('C','l1'),[...parIN(c,.08,.80,9,.0037),[.2055,.026,.062],[.215,.054,.084],[.219,.071,.104],[.216,.0735,.122]],r15,CU.cbr);
  U('T1',E('T','t0'),E('A','in'),[[-.292,.160,-.352],[-.312,.060,-.325],[-.330,.008,-.296],[-.392,-.236],[-.428,-.150],[-.427,-.050],[-.415,.004],[-.388,.022]]);U('T2',E('T','t1'),E('A','gnd'),[[-.300,.166,-.384],[-.328,.070,-.366],[-.342,.012,-.334],[-.366,-.300],[-.404,-.248],[-.435,-.158],[-.436,-.044],[-.420,.018],[-.372,.038]]);
  U('O2',E('A','on'),E('1','C1'),[[-.200,.018],[-.165,.040],[-.134,.048]]);U('O1',E('A','op'),E('1','V1'),[[-.225,.045],[-.165,.066],[-.112,.062]]);U('V2',E('C','vb'+k),E('3','C3'),[[.152,.066,.088],[.147,.052,.082],[.140,.027,.078],[.131,.010,.070],[.1245,.014,.057]]);U('V1',E('C','vr'+k),E('3','V3'),[[.150,.066,.147],[.1455,.052,.133],[.1435,.028,.118],[.1435,.008,.101],[.1455,.006,.082],[.150,.015,.061]])}
 else{const c=U('L2',E('L',LHI[1]),E('C','l2'),[[-.082,.090,.222],[-.056,.034,.222],[-.028,.212],[.014,.188],[.062,.158],[.102,.137],[.132,.006,.131],[.144,.030,.135],[.149,.059,.147]],r15,CU.cbl);U('L1',E('L',LHI[0]),E('C','l1'),[...parIN(c,.08,.78,8,-.0037),[.153,.027,.130],[.166,.054,.150],[.171,.071,.170],[.167,.0735,.190]],r15,CU.cbr);
  U('T1',E('T','t0'),E('A','in'),[[-.186,.180,-.140],[-.206,.070,-.166],[-.204,.006,-.198],[-.190,.014,-.222]]);U('T2',E('T','t1'),E('A','gnd'),[[-.172,.190,-.152],[-.208,.090,-.178],[-.215,.006,-.206],[-.196,.0022,-.228],[-.166,.012,-.230]]);
  U('O2',E('A','on'),E('1','C1'),[[-.036,-.200],[-.022,-.120],[-.021,.050],[.004,.104]]);U('O1',E('A','op'),E('1','V1'),[[-.050,-.200],[-.030,-.120],[-.029,.060],[.010,.124],[.052,.120]]);U('V2',E('C','vb'+k),E('3','C3'),[[.104,.065,.188],[.101,.050,.203],[.1005,.018,.224],[.1005,.250],[.1005,.376],[.090,.424],[.066,.436],[.050,.016,.424]]);U('V1',E('C','vr'+k),E('3','V3'),[[.105,.066,.254],[.106,.052,.271],[.1065,.022,.294],[.1065,.322],[.1055,.384],[.099,.420],[.086,.012,.426]])}
 // cables de red, por detrás de la mesa
 for(const [q,M_,D,a,b] of[['F',trM,TR.D,-.066,.042],['A',inM,IN.D,-.052,.044]]){const m=mul(X[q],M_,MX(a,b,-D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cableRed(B0,m,[[p.x,-.450],[p.x+.01,-.520]])}
 B0.done();B0.g.visible=false;CBS[k]={c:B0.g,p:[]};
 for(const p of[0,1]){const H=H0.slice(),B=new Body(SC),V=(...a)=>T(B,H,[J[p]],...a);
  if(k==='S'){V('P1',E('F','ph'+p),E('2','I'+p),p?[[.225,.060],[.170,.047],[.100,.042],[.030,.043],[-.010,.048]]:[[.205,.058],[.160,.047],[.100,.042],[.040,.043],[.010,.047]]);V('P2',E('F','pl'+p),E('C','pb'+k),p?[[.270,.006,.056],[.264,.008,.074],[.253,.022,.090],[.240,.047,.103],[.227,.065,.113]]:[[.2475,.007,.052],[.2485,.008,.070],[.243,.021,.088],[.234,.046,.101],[.224,.065,.112]]);V('A1',E('2','C2'),E('C','a'+p),p?[[.034,.070],[.066,.140],[.102,.204],[.138,.240],[.166,.018,.250],[.182,.050,.236],[.190,.068,.214]]:[[.034,.070],[.064,.140],[.100,.206],[.142,.246],[.184,.258],[.216,.019,.257],[.234,.051,.239],[.240,.068,.214]])}
  else{V('P1',E('F','ph'+p),E('2','I'+p),[[.060,-.150],[.094,-.080],[.094,.050],[.112,.106]]);V('P2',E('F','pl'+p),E('C','pb'+k),[[.082,-.150],[.101,-.080],[.101,.050],[.120,.114],[.158,.124],[.186,.008,.138],[.197,.030,.156],[.196,.056,.176],[.184,.069,.189]]);V('A1',E('2','C2'),E('C','a'+p),p?[[.190,.112],[.222,.172],[.230,.270],[.208,.318],[.176,.012,.324],[.158,.046,.304],[.148,.066,.282]]:[[.190,.112],[.222,.172],[.234,.256],[.228,.300],[.214,.012,.318],[.202,.048,.302],[.197,.067,.280]])}
  B.done();B.g.visible=false;CBS[k].p.push(B.g)}}
cables('S');cables('T');
