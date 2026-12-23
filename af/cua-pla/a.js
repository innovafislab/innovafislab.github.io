/* ================= el sitio de cada cosa ================= */
// Como en la foto de la ficha: detrás, la fuente, el amplificador y su polímetro; delante, la lámpara y la célula, una frente a otra, con los filtros a la izquierda; a la derecha, el reóstato, a lo largo, y delante de él el polímetro que mide U.
// [x, z, giro] de cada aparato; fil: sitio de cada filtro en la mesa
const LAY={S:{fue:[-.226,-.170,.10],amp:[-.002,-.196,.03],m1:[.158,-.168,-.10],rh:[.290,.014,-.03],m2:[.128,.226,-.12],opt:[-.082,.034,0],fil:[[-.262,.150],[-.322,.118],[-.262,.088],[-.322,.056],[-.262,.026]],rot:.150},
 T:{fue:[-.104,-.285,.04],amp:[.104,-.285,-.04],m1:[.112,.000,-.06],rh:[-.176,.232,.02],m2:[-.020,.014,.02],opt:[.040,.238,0],fil:[[-.150,.372],[-.088,.378],[-.026,.374],[.036,.380],[.098,.374]],rot:.128}};
const LY=()=>LAY[TALL?'T':'S'];
/* ================= aparatos comunes ================= */
const FUE=fuenteIN(SC),AMP=ampliIN(SC),RHE=reostatoIN(SC),M1=polim('SALIDA','sa'),M2=polim('TENSIÓN U','u');
/* ================= la lámpara y la célula fotoeléctrica ================= */
// En el grupo OPT la luz va hacia +x, a la altura YAX. Lámpara de filamento de 6 V y 10 W; célula de vacío con su esquema en el frente. Cajas de chapa gris sobre bases negras, como las de la foto
const OPT=new THREE.Group();SC.add(OPT);const YAX=.084,LX=-.071,CX=.065,LBX=.092,CBX=.080,BZ=.086,BAS=.026,LBH=.104,CBH=.112;
const OPG=mat('#4d5357',.44,.05,{grain:.000040,gs:.030,cloud:.24,scr:.32,wear:.32,wcol:'#8d9296',id:'opg'}),OPT_N=mat('#141518',.36,.12,{grain:.000014,gs:.02,cloud:.25,scr:.25,wear:.35,wcol:'#6d7073'}),TOR=mat('#a2a8ab',.42,.25,{grain:.00002,gs:.02,cloud:.25,scr:.25}),CHA=mat('#c4c8cb',.30,.90,{brush:2,cloud:.25,scr:.35});
const AXN=MX(0,0,0,0,0,Math.PI/2),AXP=MX(0,0,0,0,0,-Math.PI/2); // llevan el eje y a −x y a +x
// caja de chapa sobre su base. Con ranuras (hu), la tapa va aparte y debajo queda hueco: por ellas se ve la luz de dentro
function cajaOP(B,x,w,h,hu){const y=BAS+.0004;B.add(rbox(w,BAS,BZ,.0028,.016),CU.neg,MX(x,BAS/2+.0002,0));
 if(!hu)B.add(rbox(w,h,BZ,.0016,.0135),OPG,MX(x,y+h/2,0));else{for(const s of[-1,1])B.add(rbox(w,h,.0030,.0016,.0135,1),OPG,MX(x,y+h/2,s*(BZ/2-.0015))).add(rbox(.0030,h,BZ-.0030,.0013,.0135,1),OPG,MX(x+s*(w/2-.0015),y+h/2,0));const a=w*500,b=BZ*500;B.add(cuExt(cuRR(-a+2,-b+2,a-2,b-2,1,1),.0014,.0003,1,hu,.024),OPG,MX(x,y+h-.0017,0,-Math.PI/2))}
 for(const s of[-1,1])for(const q of[-1,1])B.add(cyl(.0070,0,.0010,.0003,14),M.gom,MX(x+s*(w/2-.012),0,q*(BZ/2-.012)))}
const OPB=new Body(OPT);{const B=OPB,hu=[];for(let i=0;i<10;i++){const u=-28.8+i*6.4;hu.push(cuRR(u-1.6,-21,u+1.6,21,1.3,1).reverse())}cajaOP(B,LX,LBX,LBH,hu);cajaOP(B,CX,CBX,CBH);
 // lámpara: dos tornillos moleteados con los que se centra el filamento, su ranura, el rótulo de la base y la boca
 for(const s of[-1,1]){const m=MX(LX+s*.017,.0405,BZ/2);B.add(cyl(.0030,-.0010,.0050,.0003,16),M.nik,mul(m,AZ)).add(lathe([[0,.0030],[.0075,.0030],[.0075,.0115],[.0066,.0125],[0,.0125]],.0006,60,{mod:KN(30,.035),r0:.0070,cell:.02}),TOR,mul(m,AZ))}
 B.add(cuTaco(.0130,.0032,.0008),M.blk2,MX(LX,.0405,BZ/2));
 cuRot(B,.0800,.0160,14,(x,w,h)=>{x.fillStyle='#e6e7e1';cuT(x,'máx. 6 V / 10 W',w/2,10.6,6.6,'center',600)},'pll',MX(LX,BAS/2,BZ/2+.0002));
 B.add(ring(.0170,.0210,-.0010,.0100,.0008,48),OPT_N,mul(MX(LX+LBX/2,YAX,0),AXP)).add(ring(.0170,.0235,-.0004,.0016,.0005,48),OPT_N,mul(MX(LX+LBX/2,YAX,0),AXP));
 // célula: boca con la corredera entre dos guías, y el tubo en el que encajan los filtros
 {const c=[];for(let i=0;i<40;i++){const t=-i/40*2*Math.PI;c.push([19*Math.cos(t),19*Math.sin(t)])}B.add(cuExt(cuRR(-20.4,-21,20.4,21,2,3),.0020,.0004,1,[c],.010),OPT_N,mul(MX(CX-CBX/2-.0036,YAX,0),MX(0,0,0,0,-Math.PI/2)))}
 for(const s of[-1,1])B.add(rbox(.0036,.0034,.0408,.0004,.012),OPT_N,MX(CX-CBX/2-.0018,YAX+s*.0177,0));
 B.add(ring(.0190,.0220,0,.0164,.0006,52),OPT_N,mul(MX(CX-CBX/2-.0056,YAX,0),AXN)).add(cyl(.0190,-.0002,.0003,.0001,36),M.blk2,mul(MX(CX-CBX/2,YAX,0),AXN));
 // esquema de la célula: el ánodo, a la izquierda, y el cátodo, a la derecha, con sus dos conexiones hasta los bornes
 cuRot(B,.0740,.1060,11,(x,w,h)=>{const W='#eceee8',cx=w/2,cy=36,R=17;x.strokeStyle=x.fillStyle=W;x.lineWidth=1.05;x.lineCap='round';x.lineJoin='round';x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.beginPath();x.moveTo(cx-6.4,cy-9.4);x.lineTo(cx-6.4,cy+9.4);x.stroke();x.beginPath();x.moveTo(cx+6.4,cy-6);x.lineTo(cx+6.4,cy+6);x.moveTo(cx+6.4,cy);x.lineTo(cx+1.4,cy-3.2);x.lineTo(cx+1.4,cy+3.2);x.closePath();x.stroke();
  x.beginPath();x.moveTo(cx-6.4,cy);x.lineTo(cx-R-7.4,cy);x.lineTo(cx-R-7.4,cy+36);x.lineTo(cx-18,cy+36);x.lineTo(cx-18,h-1);x.moveTo(cx+6.4,cy);x.lineTo(cx+R+7.4,cy);x.lineTo(cx+R+7.4,cy+36);x.lineTo(cx+18,cy+36);x.lineTo(cx+18,h-1);x.stroke();cuT(x,'A',cx-24.5,h-5,7,'center',700);cuT(x,'K',cx+24.5,h-5,7,'center',700)},'pce',MX(CX,BAS+CBH/2-.0010,BZ/2+.0002));
}
// bornes: los de la lámpara, detrás; los de la célula, delante
const OQ={l0:MX(LX+.0130,.0135,-BZ/2,0,Math.PI),l1:MX(LX-.0130,.0135,-BZ/2,0,Math.PI),A:MX(CX-.018,.0135,BZ/2),K:MX(CX+.018,.0135,BZ/2)};for(const k in OQ)sockIN(OPB,OQ[k],k==='A'?M.blu:k==='K'?CU.ama:CU.neg);OPB.done();
/* ================= la corredera que tapa la célula ================= */
const SHU=new THREE.Group();OPT.add(SHU);SHU.position.set(CX-CBX/2-.0018,YAX,0);const SHB=new Body(SHU);{const c=[];for(let i=0;i<32;i++){const t=-i/32*2*Math.PI;c.push([17+11.8*Math.cos(t),11.8*Math.sin(t)])}
 // en el plano de la pletina, x va hacia −z
 SHB.add(cuExt(cuRR(-36,-15.4,34,15.4,2,2),.0022,.0004,1,[c],.012),CHA,MX(-.0011,0,0,0,Math.PI/2)).add(cyl(.0024,.0340,.0620,.0004,14),CHA,MX(-.0016,0,0,Math.PI/2)).add(lathe([[0,.0600],[.0062,.0600],[.0078,.0620],[.0078,.0700],[.0062,.0725],[0,.0725]],.0012,36,{mod:KN(20,.04),r0:.0074}),CU.neg,MX(-.0016,0,0,Math.PI/2))}SHB.done();cuSuelto(SHB);
/* ================= la luz de la lámpara: lo que se ve por las ranuras y por la boca ================= */
const LUZ={on:-1};{const t=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#120b05';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w*.52,h/2,4,w*.52,h/2,w*.62);g.addColorStop(0,'#fff7e2');g.addColorStop(.16,'#ffe2a6');g.addColorStop(.42,'#c98a3e');g.addColorStop(.75,'#553214');g.addColorStop(1,'#1a0e06');x.fillStyle=g;x.fillRect(0,0,w,h)});LUZ.a=new THREE.MeshBasicMaterial({map:t,toneMapped:false});const q=new THREE.Mesh(new THREE.PlaneGeometry(LBX-.004,BZ-.004).rotateX(-Math.PI/2),LUZ.a);q.position.set(LX,BAS+LBH-.016,0);q.userData.noFit=true;OPT.add(q);
 const u=canvasTex(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#fff3cf');g.addColorStop(.86,'#ffd48a');g.addColorStop(1,'#8a5a22');x.fillStyle=g;x.fillRect(0,0,w,h)});LUZ.b=new THREE.MeshBasicMaterial({map:u,toneMapped:false});const d=new THREE.Mesh(new THREE.CircleGeometry(.0171,36).rotateY(Math.PI/2),LUZ.b);d.position.set(LX+LBX/2+.0012,YAX,0);d.userData.noFit=true;OPT.add(d)}
/* ================= los filtros de interferencia ================= */
// Un aro negro con la longitud de onda grabada y un vidrio que refleja como un espejo teñido. El que no está puesto descansa en la mesa, en su sitio
const FILT=[{l:366,c:'#4a2c9c',g:'#6a35e0'},{l:405,c:'#6f3fe0',g:'#8a4dff'},{l:436,c:'#2f74f5',g:'#3d6bff'},{l:546,c:'#33c765',g:'#52e05a'},{l:578,c:'#e6bd22',g:'#ffd22e'}]; // nm; color del vidrio y de la luz que pasa
const FRO=.026,FH_=.012,uFE=FILT.map(()=>({value:0})),SOMF=cuSombra(.096,.096,[{r:FRO,y0:0,y1:FH_}],1);
const FIL=FILT.map((F,i)=>{const gl=mat(F.c,.10,.55,{cloud:.12,scr:.18,uniforms:{uEm:uFE[i],uEc:{value:lin(F.g)}},head:'uniform float uEm;uniform vec3 uEc;',frag:'{float r=length(vOP.xz)/.0198;diffuseColor.rgb*=mix(1.18,.62,r*r*r);}totalEmissiveRadiance+=uEm*uEc;',id:'filv'}),
 tx_=canvasTex(384,384,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#f0f0ea';x.font='700 38px '+FONT;x.textAlign='center';const t=F.l+' nm',R=w/2*(.0229/FRO);x.translate(w/2,h/2);for(const a0 of[0,Math.PI]){x.save();x.rotate(a0-.215*(t.length-1)/2);for(const c of t){x.fillText(c,0,-R+13);x.rotate(.215)}x.restore()}}),gr=mat('#ffffff',.5,0,{map:tx_,transparent:true,depthWrite:false,nocast:true,id:'rtfil',order:3});tx_.minFilter=THREE.LinearMipMapLinearFilter;
 const o=cuMov(SC,(B,mt)=>{B.add(lathe([[FRO,0],[FRO,FH_],[.0196,FH_],[.0196,.0040],[.0223,.0040],[.0223,0]],.0005,44,{cl:true}),mt(OPT_N)).add(lathe([[.0256,.0030],[.0266,.0034],[.0266,.0081],[.0256,.0085]],.0003,72,{mod:KN(48,.028),r0:.0262}),mt(OPT_N)).add(cyl(.0198,.0056,.0088,.0002,36,{cell:.010}),mt(gl)).add(new THREE.PlaneGeometry(2*FRO,2*FRO).rotateX(-Math.PI/2),mt(gr),MX(0,FH_+.0001,0))});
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
 for(const [k,M_] of[['1',M1],['2',M2]]){const B=new Body(M_.G);CLV['V'+k]=P(B,M_.jack('V'),'r',-78);CLV['C'+k]=P(B,M_.jack('COM'),'b',-100);B.done();PLG[k]=B}PLG.F=F;PLG.A=A;PLG.O=O;PLG.R=R}
function cables(k){const l=LAY[k],f=q=>MX(q[0],0,q[1],0,q[2]),X={F:f(l.fue),A:f(l.amp),O:f(l.opt),R:f(l.rh),M1:f(l.m1),M2:f(l.m2)},H=[],B=new Body(SC),C=CBC[k],E=(m,c)=>enMar(X[m],CLV[c]),T=(n,a,z,v,o)=>{C[n]=cuTub(B,cuCab(a,z,v,o,H),CLM[a.c][1])};
 if(k==='S'){T('K1',E('O','l0'),E('F','a0'),[[-.190,-.048],[-.262,-.082]]);T('K2',E('O','l1'),E('F','a6'),[[-.205,-.034],[-.252,-.070]]);
  T('R2',E('F','dp1'),E('A','gnd'),[[-.118,-.112]]);
  T('B1',E('F','dn'),E('R','fS'),[[-.115,-.092],[.000,-.104],[.110,-.098],[.196,-.098],[.226,-.190],[.226,-.350],[.244,-.430]]);
  T('R1',E('F','dp2'),E('R','e1'),[[-.150,-.076],[-.040,-.070],[.090,-.050],[.180,-.010],[.225,.040]]);
  T('Y1',E('O','K'),E('A','in'),[[.040,.092],[.052,.030],[.030,-.040],[-.030,-.100]]);
  T('B3',E('O','A'),E('R','w1'),[[-.018,.110],[.050,.104],[.130,.082],[.205,.076],[.252,.074]]);
  T('R4',E('A','op'),E('M1','V1'),[[.068,-.128],[.130,-.108],[.178,-.100]]);T('B4',E('A','on'),E('M1','C1'),[[.094,-.140],[.140,-.120]]);
  T('R3',E('R','e2'),E('M2','V2'),[[.312,.110],[.300,.190],[.250,.262],[.190,.292]]);T('B2',E('R','w2'),E('M2','C2'),[[.332,.130],[.322,.215],[.268,.296],[.172,.318]])}
 else{T('K1',E('O','l0'),E('F','a0'),[[-.050,.140],[-.088,.090],[-.094,-.060],[-.104,-.172],[-.142,-.222]]);T('K2',E('O','l1'),E('F','a6'),[[-.062,.150],[-.099,.100],[-.103,-.050],[-.114,-.170],[-.142,-.210]]);T('R2',E('F','dp1'),E('A','gnd'),[[.012,-.225]]);
  T('B1',E('F','dn'),E('R','fT'),[[-.048,-.205],[-.085,-.206],[-.120,-.200]]);
  T('R1',E('F','dp2'),E('R','e1'),[[-.076,-.170],[-.108,-.090],[-.111,.080],[-.112,.200],[-.128,.268]]);
  T('R3',E('R','e2'),E('M2','V2'),[[-.140,.316],[-.104,.268],[-.094,.160],[-.040,.108]]);T('B2',E('R','w2'),E('M2','C2'),[[-.136,.300],[-.112,.255],[-.103,.150],[-.060,.098]]);
  T('Y1',E('O','K'),E('A','in'),[[.158,.300],[.180,.240],[.184,.060],[.172,-.090],[.090,-.200]]);
  T('B3',E('O','A'),E('R','w1'),[[.050,.322],[-.060,.324],[-.120,.316]]);
  T('R4',E('A','op'),E('M1','V1'),[[.166,-.190],[.178,-.090],[.176,.050],[.150,.082]]);T('B4',E('A','on'),E('M1','C1'),[[.190,-.190],[.194,-.070],[.188,.064],[.140,.098]])}
 // cables de red, por detrás de la mesa
 for(const [q,x] of[['F',-.05],['A',.05]]){const m=mul(X[q],inM,MX(-.052,.044,-IN.D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cableRed(B,m,[[p.x+x*.2,-.420],[p.x+x*.3,-.480]])}
 B.done();B.g.visible=false;CBS[k]=B}
cables('S');cables('T');
