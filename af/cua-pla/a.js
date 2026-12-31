/* ================= el sitio de cada cosa ================= */
// Detrás, la fuente, el amplificador y los dos polímetros, uno al lado de otro; a la derecha, el reóstato, a lo largo; delante, la lámpara y la célula, una frente a otra, con los filtros a la izquierda: son bajas y no tapan lo de detrás.
// [x, z, giro] de cada aparato; fil: sitio de cada filtro en la mesa
const LAY={S:{fue:[-.262,-.180,.12],amp:[-.052,-.196,.06],m1:[.108,-.166,-.02],m2:[.222,-.156,-.06],rh:[.372,.040,-.10],opt:[-.096,.116,0],fil:[[-.268,.206],[-.328,.174],[-.268,.142],[-.328,.110],[-.268,.080]],rot:.142},
 T:{fue:[-.0624,-.249,.04],amp:[.1465,-.245,-.04],m1:[.078,.149,-.06],rh:[-.188,.197,.106],m2:[-.0714,.161,.02],opt:[.006,.380,0],fil:[[-.196,.322],[-.206,.384],[-.154,.428],[.1675,.205],[.158,.388]],rot:.128}};
const LY=()=>LAY[TALL?'T':'S'];
/* ================= aparatos comunes ================= */
const FUE=fuenteIN(SC),AMP=ampliIN(SC,'am',1),RHE=reostatoIN(SC),M1=polim('SALIDA','sa',{col:'na'}),M2=polim('TENSIÓN U','u',{col:'ve'});
/* ================= la lámpara y la célula fotoeléctrica ================= */
// En el grupo OPT la luz va hacia +x, a la altura YAX. Medidas sacadas de una foto del laboratorio: las dos cajas son iguales, de 74 × 92 × 127 mm, con dos placas negras que llegan hasta la mesa, una tapa de chapa gris entre ellas y la base más estrecha. La lámpara, de filamento, máx. 12 V y 10 W, lleva las ranuras arriba, una barra gris en el costado y un tubo en el que encajan los filtros; la célula, su esquema en el costado, una pletina negra que la tapa y su tubo
const OPT=new THREE.Group();SC.add(OPT);const YAX=.0815,LX=-.0600,CX=.0580,LBX=.0740,CBX=.0740,BZ=.0920,BAS=.0340,BZB=.0700,OPH=.1270,TLA=.0123,TCE=.0123; // BZB: ancho de la base; TLA y TCE: lo que sobresalen los tubos de la lámpara y de la célula
const OPG=mat('#5d6367',.46,.05,{grain:.000040,gs:.030,cloud:.24,scr:.28,wear:.25,wcol:'#8d9296',id:'opg'}),OPT_N=mat('#141518',.36,.12,{grain:.000014,gs:.02,cloud:.25,scr:.25,wear:.35,wcol:'#6d7073'}),BAG=mat('#70767a',.50,.02,{grain:.000024,gs:.026,cloud:.22,scr:.25,id:'bag'});
const CEL_V=mat('#22343c',.10,.10,{cloud:.15,id:'celv'}); // la ampolla de la célula
const AXN=MX(0,0,0,0,0,Math.PI/2),AXP=MX(0,0,0,0,0,-Math.PI/2),PLX=(x,y,z)=>mul(MX(x,y,z),MX(0,0,0,0,Math.PI/2)); // AXN y AXP llevan el eje y a −x y a +x; PLX: una chapa recortada, con su grosor a lo largo de x y su ancho hacia −z
const cirIN=(r,n,x=0,y=0)=>Array.from({length:n},(_,i)=>{const t=-i/n*2*Math.PI;return [x+r*Math.cos(t),y+r*Math.sin(t)]});
// hu: ranuras de la tapa; con ellas, por dentro se ve la luz. ho: orificio de la placa de −x
function cajaOP(B,x,hu,ho=[]){const D=LBX,b=BZ*500,e=BZB*500,h=OPH*1000,y0=BAS*1000,t=.0030,l=D-2*t,o=[[-e+1,.2],[e-1,.2],[e,1.2],[e,y0],[b-1,y0+2.6],[b,y0+4]];for(const [s,A] of[[1,[0,1,2,3,4]],[-1,[4,3,2,1,0]]])for(const i of A){const a=i/4*Math.PI/2;o.push([s*(b-3.2+3.2*Math.cos(a)),h-3.2+3.2*Math.sin(a)])}o.push([-b,y0+4],[-b+1,y0+2.6],[-e,y0],[-e,1.2]);
 for(const s of[-1,1])B.add(cuExt(o,t,.0006,1,s<0?ho:[],.014),OPT_N,PLX(x+s*(D/2-t/2)-t/2,0,0));
 B.add(rbox(l+.0004,BAS-.0006,BZB-.0016,.0008,.016),CU.neg,MX(x,BAS/2+.0004,0)).add(rbox(l,.0032,BZ-.0014,.0005,.02),CU.neg,MX(x,BAS+.0018,0));
 // tapa: dos costados doblados arriba y, entre ellos, la chapa de arriba
 const L=[[b-.8,y0+3.6]];for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;L.push([b-4.2+3.4*Math.cos(a),h-4.0+3.4*Math.sin(a)])}L.push([b-7,h-.6],[b-7,h-2]);for(let i=5;i>=0;i--){const a=i/5*Math.PI/2;L.push([b-4.2+2.0*Math.cos(a),h-4.0+2.0*Math.sin(a)])}L.push([b-2.2,y0+3.6]);
 for(const q of[L,L.map(([u,v])=>[-u,v]).reverse()])B.add(cuExt(q,l,.0001,1,[],.0135),OPG,PLX(x-l/2,0,0));
 B.add(cuExt(cuRR(-l*500,-b+6.9,l*500,b-6.9,.2,1),.0014,.0001,1,hu||[],.022),OPG,MX(x,OPH-.0020,0,-Math.PI/2));if(hu)B.add(rbox(l,.0020,BZ-.0060,.0004,.03),CU.neg,MX(x,BAS+.0044,0));
 for(const s of[-1,1])for(const q of[-1,1])B.add(cyl(.0060,0,.0012,.0003,14),M.gom,MX(x+s*(D/2-.012),0,q*(BZB/2-.011)))}
const OPB=new Body(OPT);{const B=OPB,hu=[];for(let i=0;i<10;i++){const u=-28.8+i*6.4;hu.push(cuRR(u-1.1,-15.5,u+1.1,15.5,1,1).reverse())}cajaOP(B,LX,hu);cajaOP(B,CX,null,[cirIN(7.6,26,0,YAX*1000)]);const zb=BZB/2-.0008,zc=BZ/2-.0008,xl=LX+LBX/2,xc=CX-CBX/2;
 // lámpara: barra del costado, rótulo y raya de la base, y el tubo
 B.add(rbox(.0480,.0190,.0128,.0024,.014,3),BAG,MX(LX,BAS+.0138,zc+.0062));
 cuRot(B,.0660,.0300,14,(x,w,h)=>{x.fillStyle='#e6e7e1';cuT(x,'máx. 12 V/10 W',w/2-1.4,h-12.5,4.1,'right',600);x.fillRect(w/2+20,.4,.7,h-1.6)},'pll',MX(LX,BAS/2-.0004,zb+.0002));
 B.add(ring(.0178,.0199,-.0006,TLA,.0007,52),OPT_N,mul(MX(xl,YAX,0),AXP));
 // célula: placa en C, por la que corre la pletina, tubo encima y, detrás del orificio por el que entra la luz, la ampolla
 {const o=[],a0=Math.asin(9.5/29);for(let i=0;i<=26;i++){const a=a0+i/26*(2*Math.PI-2*a0);o.push([-29*Math.cos(a),29*Math.sin(a)])}o.push([16.6,-9.5],[16.6,9.5]);B.add(cuExt(o.map(([u,v])=>[u,v]).reverse(),.0026,.0004,1,[],.012),OPT_N,PLX(xc-.0026,YAX,0))}
 B.add(ring(.0178,.0199,.0026,TCE,.0006,52),OPT_N,mul(MX(xc,YAX,0),AXN)).add(lathe([[.0130,-.0110],[.0130,-.0030],[.0072,-.0030],[.0058,-.0016],[.0030,-.0009],[0,-.0007]],.0010,28),CEL_V,mul(MX(xc,YAX,0),AXN));
 for(const [y,z,d] of[[.0246,0,.0026],[-.0256,0,.0026],[-.0066,-.0364,0]])tornC(B,mul(MX(xc-d,YAX+y,z),AXN),.0022,'hex',M.nik,y*90);
 // esquema de la célula: a la izquierda el ánodo y a la derecha el cátodo, K, con sus dos conexiones hasta los bornes; debajo, un tornillo
 cuRot(B,.0640,.0800,12,(x,w,h)=>{const W='#eceee8',cx=w/2,cy=h-(93.5-38.5),R=16.2,L=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(cx+a,b):x.moveTo(cx+a,b));x.stroke()};x.strokeStyle=x.fillStyle=W;x.lineWidth=1.1;x.lineCap='butt';x.lineJoin='miter';x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();L([-5.8,cy-8.8],[-5.8,cy+8.8]);L([5.8,cy-8.8],[5.8,cy+3.6]);L([5.8,cy+3.6],[0,cy+5.8],[5.8,cy+9],[5.8,cy+3.6]);
  L([-5.8,cy],[-23,cy],[-23,cy+29.4],[-9.5,cy+29.4],[-9.5,h]);L([5.8,cy],[23,cy],[23,cy+29.4],[9.5,cy+29.4],[9.5,h]);x.lineWidth=.5;L([6.2,cy-3.6],[20.6,cy-11]);cuT(x,'K',cx+23.6,cy-10,6,'center',600)},'pce',MX(CX,.0385+.0400,zc+.0002));tornC(B,mul(MX(CX,.0484,zc),AZ),.0024,'hex',M.nik,.3);tornC(B,mul(MX(LX,.0484,-zc,0,Math.PI),AZ),.0024,'hex',M.nik,1.1);tornC(B,mul(MX(CX,.0484,-zc,0,Math.PI),AZ),.0024,'hex',M.nik,2.1);
}
// bornes: los de la lámpara, detrás; los de la célula, delante, en la base
const OQ={l0:MX(LX+.0095,.0165,-(BZB/2-.0008),0,Math.PI),l1:MX(LX-.0095,.0165,-(BZB/2-.0008),0,Math.PI),A:MX(CX-.0095,.0165,BZB/2-.0008),K:MX(CX+.0095,.0165,BZB/2-.0008)};for(const k in OQ)sockIN(OPB,OQ[k],k==='A'?CU.roj:CU.neg);OPB.done();
/* ================= la pletina que tapa la célula ================= */
// Negra, con la punta redonda, una ranura y un tetón de níquel del que se tira: al empujarla hacia dentro, tapa el orificio. En su plano, x va hacia −z; en el dibujo está fuera, como al destapar
const SHU=new THREE.Group();OPT.add(SHU);SHU.position.set(CX-CBX/2,YAX,0);const SHB=new Body(SHU);{const o=[[-9.5,-9.1],[-9.5,9.1],[-54.4,9.1]];for(let i=1;i<12;i++){const t=Math.PI/2+i/12*Math.PI;o.push([-54.4+9.1*Math.cos(t),9.1*Math.sin(t)])}o.push([-54.4,-9.1]);
 SHB.add(cuExt(o,.0020,.0004,1,[cuRR(-37,-7,-35.6,7,.6,2).reverse()],.012),OPT_N,PLX(-.0023,0,0)).add(cyl(.0023,-.0004,.0112,.0005,18),M.nik,mul(MX(-.0022,0,.0570),AXN))}SHB.done();cuSuelto(SHB);
/* ================= la luz de la lámpara: lo que se ve por las ranuras y por la boca ================= */
const LUZ={on:-1};{const t=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#120b05';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w*.52,h/2,4,w*.52,h/2,w*.62);g.addColorStop(0,'#fff7e2');g.addColorStop(.16,'#ffe2a6');g.addColorStop(.42,'#c98a3e');g.addColorStop(.75,'#553214');g.addColorStop(1,'#1a0e06');x.fillStyle=g;x.fillRect(0,0,w,h)});LUZ.a=new THREE.MeshBasicMaterial({map:t,toneMapped:false});const q=new THREE.Mesh(new THREE.PlaneGeometry(LBX-.0060,BZ-.0044).rotateX(-Math.PI/2),LUZ.a);q.position.set(LX,OPH-.0180,0);q.userData.noFit=true;OPT.add(q);
 const u=canvasTex(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#fff3cf');g.addColorStop(.86,'#ffd48a');g.addColorStop(1,'#8a5a22');x.fillStyle=g;x.fillRect(0,0,w,h)});LUZ.b=new THREE.MeshBasicMaterial({map:u,toneMapped:false});const d=new THREE.Mesh(new THREE.CircleGeometry(.0178,36).rotateY(Math.PI/2),LUZ.b);d.position.set(LX+LBX/2+.0012,YAX,0);d.userData.noFit=true;OPT.add(d)}
/* ================= los filtros de interferencia ================= */
// Un aro negro con la longitud de onda grabada y un vidrio que refleja como un espejo teñido. El que no está puesto descansa en la mesa, en su sitio
const FILT=[{l:366,c:'#4a2c9c',g:'#6a35e0'},{l:405,c:'#6f3fe0',g:'#8a4dff'},{l:436,c:'#2f74f5',g:'#3d6bff'},{l:546,c:'#33c765',g:'#52e05a'},{l:578,c:'#e6bd22',g:'#ffd22e'}]; // nm; color del vidrio y de la luz que pasa
// Medidas: aro de 44 mm con un cuello que entra en el tubo de la lámpara; por fuera, su longitud de onda
const FRO=.0219,FH_=.0126,FCU=.0056,uFE=FILT.map(()=>({value:0})),SOMF=cuSombra(.084,.084,[{r:.0172,y0:0,y1:FCU},{r:FRO,y0:FCU,y1:FH_}],1);
const FIL=FILT.map((F,i)=>{const gl=mat(F.c,.10,.55,{cloud:.12,scr:.18,uniforms:{uEm:uFE[i],uEc:{value:lin(F.g)}},head:'uniform float uEm;uniform vec3 uEc;',frag:'{float r=length(vOP.xz)/.0172;diffuseColor.rgb*=mix(1.18,.62,r*r*r);}totalEmissiveRadiance+=uEm*uEc;',id:'filv'}),
 tx_=canvasTex(1024,96,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#f0f0ea';x.font='700 70px '+FONT;x.textAlign='center';x.fillText(F.l+' nm',w/2,h*.76)}),gr=mat('#ffffff',.5,0,{map:tx_,transparent:true,depthWrite:false,nocast:true,id:'rtfil',order:3});tx_.minFilter=THREE.LinearMipMapLinearFilter;tx_.wrapS=THREE.RepeatWrapping;tx_.repeat.set(2,1);tx_.offset.set(.5,0);
 const o=cuMov(SC,(B,mt)=>{B.add(lathe([[.0172,0],[.0172,FCU],[FRO,FCU],[FRO,FH_],[.0176,FH_],[.0170,FH_-.0014],[.0158,FH_-.0014],[.0158,0]],.0005,44,{cl:true}),mt(OPT_N)).add(cyl(.0168,FH_-.0044,FH_-.0024,.0002,36,{cell:.010}),mt(gl)).add(new THREE.CylinderGeometry(FRO+.0001,FRO+.0001,.0058,44,1,true),mt(gr),MX(0,(FCU+FH_)/2,0))});
 tag(o.B,'fil'+i);o.som=cuPonS(o.casa,SOMF);o.u=0;o.de=0;o.a=0;return o});
/* ================= rótulos en la mesa ================= */
const ROT=[['SALIDA','1 V = 10 nA','sa'],['TENSIÓN U','entre el ánodo y el cátodo','u']].map(([a,b,k])=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);rotMesa(B,0,0,0,a,b,'p'+k);B.done();return g});
/* ================= clavijas y cables ================= */
// Negros: los 6 V de alterna de la fuente a la lámpara. Rojos: el + de la fuente, que es la masa del amplificador, un extremo del reóstato y el voltímetro. Azules: el −, al otro extremo del reóstato; y el cursor, al ánodo de la célula y al voltímetro.
// Amarillo: el cátodo, a la entrada del amplificador. La salida del amplificador va a su polímetro
const CBS={},CBC={S:{},T:{}},PLG={};const CLV={};
{const P=(B,m,c,a)=>clavA(B,m,c,a),F=new Body(FUE.g),A=new Body(AMP.g),O=new Body(OPT);
 CLV.a0=P(F,FUE.sk('a0'),'k',-80);CLV.a6=P(F,FUE.sk('a6'),'k',-60);CLV.dp1=P(F,FUE.sk('dp'),'r',-8);CLV.dp2=P(F,CLV.dp1.m,'r',-66);CLV.dn=P(F,FUE.sk('dn'),'b',-50);
 CLV.in=P(A,AMP.sk('in'),'y',-96);CLV.gnd=P(A,AMP.sk('gnd'),'r',-146);CLV.op=P(A,AMP.sk('op'),'r',-70);CLV.on=P(A,AMP.sk('on'),'b',-52);
 CLV.l0=P(O,OQ.l0,'k',8);CLV.l1=P(O,OQ.l1,'k',8);CLV.A=P(O,OQ.A,'b',-4);CLV.K=P(O,OQ.K,'y',4);for(const b of[F,A,O])b.done();
 const R=new Body(RHE.g);CLV.e1=P(R,RHE.q.e,'r',176);CLV.e2=P(R,CLV.e1.m,'r',-12);CLV.w1=P(R,RHE.q.w,'b',-140);CLV.w2=P(R,CLV.w1.m,'b',-52);R.done();
 // la del extremo de atrás mira hacia donde le llega el cable, que cambia de una disposición a otra
 PLG.f={};for(const [k,a] of[['S',4],['T',172]]){const B=new Body(RHE.g);CLV['f'+k]=P(B,RHE.q.f,'b',a);PLG.f[k]=B.done()}
 for(const [k,M_] of[['1',M1],['2',M2]]){const B=new Body(M_.G);CLV['V'+k]=P(B,M_.jack('V'),'r',k==='2'?-34:-78);CLV['C'+k]=P(B,M_.jack('COM'),'b',k==='2'?-72:-100);B.done();PLG[k]=B}PLG.F=F;PLG.A=A;PLG.O=O;PLG.R=R}
function cables(k){const l=LAY[k],f=q=>MX(q[0],0,q[1],0,q[2]),X={F:f(l.fue),A:f(l.amp),O:f(l.opt),R:f(l.rh),M1:f(l.m1),M2:f(l.m2)},H=[],B=new Body(SC),C=CBC[k],E=(m,c)=>enMar(X[m],CLV[c]),T=(n,a,z,v,o)=>{C[n]=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1])};
 if(k==='S'){T('K1',E('O','l0'),E('F','a0'),[[-.176,.036],[-.216,-.012],[-.292,-.066],[-.326,-.098]]);T('K2',E('O','l1'),E('F','a6'),[[-.194,.040],[-.234,.002],[-.296,-.048],[-.310,-.090]]);
  T('R2',E('F','dp1'),E('A','gnd'),[[-.162,-.112]]);
  T('B1',E('F','dn'),E('R','fS'),[[-.150,-.096],[-.040,-.104],[.100,-.082],[.230,-.080],[.300,-.112],[.324,-.190],[.342,-.330],[.362,-.402]]);
  T('R1',E('F','dp2'),E('R','e1'),[[-.180,-.080],[-.060,-.078],[.090,-.066],[.226,-.064],[.292,-.034],[.308,.030],[.312,.070]]);
  T('Y1',E('O','K'),E('A','in'),[[.020,.194],[.046,.156],[.036,.066],[-.018,-.034],[-.084,-.106]]);
  T('B3',E('O','A'),E('R','w1'),[[-.014,.204],[.040,.190],[.110,.146],[.200,.118],[.280,.110],[.334,.106]]);
  T('R4',E('A','op'),E('M1','V1'),[[.014,-.120],[.068,-.104],[.122,-.092]]);T('B4',E('A','on'),E('M1','C1'),[[.044,-.128],[.084,-.112]]);
  T('R3',E('R','e2'),E('M2','V2'),[[.352,.122],[.314,.098],[.288,.010],[.274,-.066]]);T('B2',E('R','w2'),E('M2','C2'),[[.374,.146],[.316,.128],[.258,.034],[.236,-.064]])}
 else{T('K1',E('O','l0'),E('F','a0'),[[-.050,.272],[-.012,.236],[-.012,.060],[-.040,-.070],[-.104,-.150],[-.122,-.184]]);T('K2',E('O','l1'),E('F','a6'),[[-.066,.284],[-.022,.250],[-.019,.190],[-.0195,.050],[-.046,-.060],[-.088,-.140],[-.094,-.180]]);T('R2',E('F','dp1'),E('A','gnd'),[[.022,-.196],[.076,-.193]]);
  T('B1',E('F','dn'),E('R','fT'),[[.008,-.190],[-.030,-.168],[-.090,-.168],[-.150,-.186],[-.178,-.236]]);
  T('R1',E('F','dp2'),E('R','e1'),[[-.012,-.155],[.004,-.040],[.007,.120],[.004,.240],[-.030,.284],[-.100,.290],[-.170,.290],[-.216,.280]]);
  T('R3',E('R','e2'),E('M2','V2'),[[-.140,.268],[-.080,.262],[-.030,.256],[-.004,.236]]);T('B2',E('R','w2'),E('M2','C2'),[[-.138,.280],[-.096,.280],[-.056,.262]]);
  T('Y1',E('O','K'),E('A','in'),[[.116,.452],[.128,.390],[.140,.290],[.143,.150],[.137,.020],[.112,-.110],[.096,-.180]]);
  T('B3',E('O','A'),E('R','w1'),[[.090,.472],[.020,.482],[-.080,.474],[-.112,.420],[-.140,.350],[-.176,.290]]);
  T('R4',E('A','op'),E('M1','V1'),[[.198,-.175],[.174,-.050],[.162,.090],[.152,.200],[.118,.240]]);T('B4',E('A','on'),E('M1','C1'),[[.222,-.180],[.187,-.050],[.175,.090],[.164,.212],[.120,.256],[.080,.244]])}
 // cables de red, por detrás de la mesa
 for(const [q,x] of[['F',-.05],['A',.05]]){const m=mul(X[q],inM,MX(RIP[0],RIP[1],-IN.D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cuCabRed(B,m,[[p.x+x*.2,-.420],[p.x+x*.3,-.480]]);C[q+'r']=CRED[CRED.length-1]}
 B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}
cables('S');cables('T');
