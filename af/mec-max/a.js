/* ================= medidas y valores del montaje ================= */
// Como en la figura de la ficha y en el laboratorio: un soporte con tres varillas de un metro, una varilla cruzada de la que cuelga la rueda, la regla con sus dos cursores, el disparador que la retiene y la puerta fotoeléctrica.
// Ejes del soporte (ST): x, a lo largo del eje de la rueda; y, hacia arriba; z, hacia quien mira. El origen está en la mesa, bajo el centro de la rueda; el plano z = 0 es el de los hilos
// RE: radio de la rueda; YR: varilla de la que cuelgan los hilos; Y0: altura del eje de la rueda al salir; SM: lo que baja hasta que se acaba el hilo; XB: del centro de la rueda al haz, a lo largo del eje; YC: el cero de la regla
const HP=COD.q('maxwell','Y14Wpgi+jxlt5MMTO/qbh71goCD25Nr3mULZThQx5eWphr0SaLBvtASjxkmEvtIwUx4eDfNixQ6Ir0Bzdni80d4='),RE=.0650,YR=.9600,Y0=.8720,SM=.7220,XB=.0280,XH=.0440,YC=.0150,YT=.0480;
const ST=new THREE.Group();SC.add(ST);ST.rotation.y=GIR;ST.updateMatrixWorld(true);
const P0=[-.0282,-.1898],P1=[-.1900,-.0280],P2=[.1339,-.0280],XV=XB+.0856,ZV=-.0077,ZB=ZV+.0030; // las tres varillas; XV, ZV: la varilla corta de la puerta; ZB: centro del haz
const LOC=(x,y,z)=>V3(x,y,z).applyMatrix4(ST.matrixWorld),hacia=(x,y,z,dx,dz)=>MX(x,y,z,Math.PI/2,Math.atan2(dx,dz)); // hacia: el eje y de la pieza, horizontal, según (dx, dz)
/* ----- materiales ----- */
const MX_={azm:mat('#1b2138',.33,.05,{grain:.000080,gs:.017,cloud:.30,scr:.34,wear:.70,wcol:'#6f768c',dust:.07,id:'mxa'}),   // fundición esmaltada, azul muy oscura: base y nueces
 roj:mat('#e2380f',.40,.02,{grain:.000012,gs:.02,cloud:.18,scr:.34,dust:.03,id:'mxr',frag:'if(isOrthographic)IR=vec4(8.4,8.4,8.3,1.);'}),                                              // cursores de la regla
 tap:mat('#cf1f27',.34,0,{grain:.000010,gs:.02,cloud:.22,scr:.36,dust:.02,id:'mxt'}),                                                // topes de plástico del eje
 nar:mat('#f1560e',.29,.02,{grain:.000034,gs:.015,cloud:.24,scr:.34,wear:.34,wcol:'#dccfb8',dust:.04,id:'mxn'}),                     // la rueda, esmaltada en naranja
 eje:mat('#cfd1d3',.22,.95,{cloud:.30,scr:.45,dust:.02,id:'mxe'})};
/* ================= la base, las tres varillas y la varilla cruzada ================= */
const BAS=new Body(ST),VAR=new Body(ST),NUE=new Body(ST);
{// contorno de la base en (a, b): a, de la varilla de atrás a la de la derecha; b, de la de atrás a la de la izquierda
 const L=228.8,w=22,C=25.4,R=102.7,q=[[-w,-w,10],[L+24,-w,9],[L+24,w,9],[C+R*Math.cos(-.03),w,12]],n=14;for(let i=1;i<n;i++){const t=-.03+(Math.PI/2+.06)*i/n;q.push([C+R*Math.cos(t),C+R*Math.sin(t),.01])}q.push([w,C+R*Math.cos(-.03),12],[w,L+24,9],[-w,L+24,9]);
 const h=[[24.5,24.5,15],[C+66,24.5,11]];for(let i=1;i<12;i++){const t=Math.PI/2*i/12;h.push([C+66*Math.cos(t),C+66*Math.sin(t),.01])}h.push([24.5,C+66,11]);
 const e=Math.SQRT1_2,MB=new THREE.Matrix4().makeBasis(V3(e,0,e),V3(-e,0,e),V3(0,-1,0)).setPosition(P0[0],YT,P0[1]);BAS.add(placaR(redon(q,2,5),.0300,.0046,[hueco(redon(h,2,5))],3,.0125,34),MX_.azm,MB);
 const AB=(a,b)=>[P0[0]+(a-b)*e/1000,P0[1]+(a+b)*e/1000];
 for(const [x,z] of[P0,P1,P2]){BAS.add(ring(.0062,.0088,YT-.0008,YT+.0005,.0003,30),MX_.azm,MX(x,0,z)).add(G_PIE,M.pla,MX(x,0,z)).add(cyl(.0052,.0170,.0250,.0004,18),M.nik,MX(x,0,z))}
 // los dos taladros libres del puente y sus palomillas; las de las varillas, en los extremos
 for(const t of[27,63]){const [x,z]=AB(C+85*Math.cos(t*DEG),C+85*Math.sin(t*DEG));BAS.add(cyl(.0060,YT-.0006,YT+.0001,.0001,26),M.blk2,MX(x,0,z)).add(ring(.0060,.0072,YT-.0006,YT+.0003,.0002,28),MX_.azm,MX(x,0,z));const [u,v]=AB(C+R*Math.cos(t*DEG),C+R*Math.sin(t*DEG)),d=[Math.cos(t*DEG),Math.sin(t*DEG)];palaC(BAS,hacia(u,.0330,v,(d[0]-d[1])*e,(d[0]+d[1])*e),t===27?.35:1.1)}
 {const [x,z]=AB(L+24,0);palaC(BAS,hacia(x,.0330,z,e,e),.55)}{const [x,z]=AB(0,L+24);palaC(BAS,hacia(x,.0330,z,-e,e),1.25)}{const [x,z]=AB(-22,0);palaC(BAS,hacia(x,.0330,z,-e,-e),.9)}}
for(const [x,z] of[P0,P1,P2])varilla(VAR,x,z,.0190,1.0180,.0060);
{const X=MX(0,YR,0,0,0,-Math.PI/2);VAR.add(lathe([[0,-.2340],[.0050,-.2340],[.0050,.1780],[0,.1780]],.0010,26,{cell:.022}),MP.cro,X);
 for(const [q,a,b] of[[P1,.3,1.2],[P2,1.0,.5]])nuezP(NUE,MX(q[0],YR-NZB,q[1],0,-Math.PI/2),MX_.azm,{a,b});
 // los hilos se atan a dos espárragos que atraviesan la varilla; con sus tuercas se nivela el eje de la rueda
 for(const [s,h] of[[-1,.0215],[1,.0290]]){const m=MX(s*XH,YR,0);VAR.add(rosca(.0013,.0017,-.0165,h,.0007,{n:16,q:5}),M.nik,m).add(cyl(.0013,-.0165,h,.0003,14,{cell:.01}),M.nik,m).add(lathe([[0,.0052],[.0044,.0052],[.0044,.0092],[0,.0092]],.0004,54,{mod:KN(20,.06),r0:.0040}),M.bra,m).add(cyl(.0034,-.0082,-.0056,.0003,6),M.nik,m).add(ring(.0014,.0032,-.0056,-.0049,.0002,24),M.nik,m)}}
/* ================= la regla y sus cursores ================= */
// La regla, de un metro, va por detrás de la base, sujeta a su brazo; la cara graduada mira hacia delante. XG: su centro; ZG: el plano de esa cara; WG: su ancho
const XG=.0980,ZG=-.1080,WG=.0270,TGm=.0060,RGL=new Body(ST);
RGL.add(rbox(WG,1.0160,TGm,.0006,.012,2),mat('#f1eee4',.36,0,{cloud:.18,scr:.40,dust:.02,id:'mxg',bri:false,uniforms:uD,head:GLSL_NUM,frag:`if(isOrthographic)IR=vec4(8.4,8.4,8.3,1.);if(vON.z>.7){vec2 p=(vOP.xy-vec2(${(XG+WG/2).toFixed(4)},${YC.toFixed(4)}))*1000.,fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),u=-p.x,y=p.y,oq=isOrthographic?.72*px:0.,t=tick(y,1.,max(.080,oq),px)*step(u,3.9)*clamp((1./px-1.3)/1.2,0.,1.);t=max(t,tick(y,5.,max(.085,.16*px+oq*.85),px)*step(u,5.6)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(y,10.,max(.105,.30*px+oq*.85),px)*step(u,7.6));t=max(t,tick(y,100.,max(.12,.45*px),px)*step(u,9.2));t*=step(-.2,y)*step(y,1000.2)*step(.4,u);
 float k=floor(y/10.+.5),dc=step(.5,1.-mod(k,10.))*step(.5,k),H=mix(4.6,k>99.5?6.2:7.4,dc),n=step(-.5,k)*step(k,100.5)*num(vec2((mix(14.2,15.8,dc)-u)/H,(y-10.*k)/H+.5),k)*clamp((H/px-3.)/3.,0.,1.),c=cm(vec2((17.2-u)/3.6,(y+7.6)/3.6))*clamp((3.6/px-3.)/3.,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),max(t,max(n,c)));}`}),MX(XG,.0060+.5080,ZG-TGm/2));
// pie de la regla: horquilla con tornillo, atornillada al costado del brazo
{const y=.0330;RGL.add(rbox(WG+.0080,.0300,.0040,.0010,.010,2),MX_.azm,MX(XG,y,ZG-TGm-.0022)).add(rbox(.0036,.0300,.0140,.0009,.010,2),MX_.azm,MX(XG-WG/2-.0021,y,ZG-.0020)).add(rbox(.0036,.0300,.0140,.0009,.010,2),MX_.azm,MX(XG+WG/2+.0021,y,ZG-.0020)).add(rbox(.0200,.0180,.0190,.0014,.010,2),MX_.azm,MX(XG-.0230,y,ZG+.0010));palaC(RGL,hacia(XG,y,ZG-TGm-.0042,0,-1),.4)}
RGL.done();
// cursor de chapa roja, que abraza la regla: el canto de abajo, recto hasta la punta, señala la lectura. m: el centro de la regla, a la altura de ese canto, en el plano de la cara
const G_CUR=[placaR(redon([[-77,0,.35],[14.4,0,.5],[14.4,30,1.6],[-14.2,30,1.6]],1,4),.0011,.0002,[hoyo(-29,10.6,3.9)],1,.0095),placaR(redon([[-14.4,0,.5],[14.4,0,.5],[14.4,30,1.2],[-14.4,30,1.2]],1,3),.0010,.0002,[],1,.012)];
const cursorP=(B,m)=>{B.push(m);B.add(G_CUR[0],MX_.roj,MX(0,0,.0004)).add(G_CUR[1],MX_.roj,MX(0,0,-TGm-.0014));for(const s of[-1,1])B.add(rbox(.0009,.0298,TGm+.0024,.0004,.011,1),MX_.roj,MX(s*.0142,.0150,-TGm/2));B.pop();return B};
const CUA=new Body(ST);cursorP(CUA,MX(XG,Y0,ZG));CUA.done();
/* ================= el disparador, con su varilla y su cable ================= */
// tumbado, con el pasador hacia la rueda: entra en un taladro de la llanta. ZD: centro de la caja; entre su varilla y el pasador hay DS.v − DS.x
const ZD=-.0600-mm(DS.h/2+DS.pin),YV=Y0-mm(DS.v-DS.x),DGR=new THREE.Group();ST.add(DGR);DGR.applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,-1,0),V3(0,0,1),V3(-1,0,0)).setPosition(0,Y0+mm(DS.x),ZD));const DIS=disparador(DGR);
VAR.add(lathe([[0,-.2640],[.0050,-.2640],[.0050,ZD-mm(DS.h/2)+.0060],[0,ZD-mm(DS.h/2)+.0060]],.0010,24,{cell:.02}),MP.cro,MX(0,YV,0,Math.PI/2));nuezP(NUE,MX(P0[0],YV-NZB,P0[1]),MX_.azm,{a:.8,b:1.5});
const CDD=(()=>{const z=ZD-mm(DS.h/2)-.0150,y=Y0;return new THREE.CatmullRomCurve3([V3(0,y,z+.004),V3(.0005,y,z-.006),V3(.0090,y+.0015,z-.0170),V3(.0230,y-.0080,z-.0270),V3(.0300,y-.0360,z-.0320),V3(.0310,y-.0780,z-.0330),V3(.0300,y-.1200,z-.0320)],false,'centripetal')})();NUE.add(new THREE.TubeGeometry(CDD,90,.0019,10,false),M.cab);
const EMB=(()=>{const p=CDD.getPointAt(1),t=CDD.getTangentAt(1),q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),t);return emboloP(NUE,ST,new THREE.Matrix4().compose(p,q,V3(1,1,1)))})();
BAS.done();VAR.done();NUE.done();
/* ================= la rueda de Maxwell ================= */
// ROT gira alrededor de x. RUB: llanta, cubo, eje y topes; ALM: el alma, con sus cinco agujeros. A partir de cierta velocidad el alma se dibuja como la ve el ojo, emborronada: ALB, dos discos cuya transparencia es la parte del tiempo que pasa por cada punto un agujero. uDl: ángulo que gira mientras dura la imagen
const ROT=new THREE.Group();ST.add(ROT);ROT.position.y=Y0;const AX=MX(0,0,0,0,0,-Math.PI/2),RUB=new Body(ROT),ALM=new Body(ROT),ALB=new Body(ROT),RH=31,AH=13.4,F0=.32,uDl={value:.001};
RUB.add(lathe([[.0470,-.0030],[.0490,-.0034],[.0508,-.0052],[.0524,-.0120],[.0650,-.0120],[.0650,.0120],[.0524,.0120],[.0508,.0052],[.0490,.0034],[.0470,.0030]],.0011,132,{cl:true,cell:.0062,fs:3}),MX_.nar,AX);
for(const s of[-1,1])RUB.add(lathe([[0,.0028],[.0135,.0029],[.0110,.0042],[.0098,.0064],[.0094,.0132],[.0080,.0144],[.0046,.0144],[.0046,.0138],[0,.0138]],.0006,54,{cell:.0050,fs:2}),MX_.nar,s>0?AX:MX(0,0,0,0,0,Math.PI/2));
{const h=[];for(let k=0;k<5;k++){const a=F0+k*72*DEG;h.push(hoyo(RH*Math.cos(a),RH*Math.sin(a),AH,44))}ALM.add(placaR(circ(48.2,120),.0062,.0011,h,3,.0072,40).translate(0,0,-.0031),MX_.nar,MX(0,0,0,0,Math.PI/2))} // de la placa: x pasa a −z; y, a y; su grosor, a x
const NBR=mat('#f1560e',.32,.02,{transparent:true,depthWrite:false,nocast:true,id:'mxv',uniforms:{uDl},head:`uniform float uDl;float agu(float a,float w){float P=1.2566371,n=floor(a/P+.5);return 2.*w*n+clamp(a-n*P+w,0.,2.*w);}\n`,frag:`{vec2 p=vec2(-vOP.z,vOP.y)*1000.;float r=length(p),c=(r*r+${(RH*RH-AH*AH).toFixed(2)})/(${(2*RH).toFixed(1)}*r),w=acos(clamp(c,-1.,1.)),a=atan(p.y,p.x)-${F0.toFixed(4)},o=c<1.?(agu(a+.5*uDl,w)-agu(a-.5*uDl,w))/uDl:0.;diffuseColor.a*=clamp(1.-o,0.,1.);}`});
for(const s of[-1,1])ALB.add(new THREE.RingGeometry(.0100,.0480,96,7),NBR,MX(s*.0031,0,0,0,s*Math.PI/2));
// eje de acero, topes rojos y, junto a cada uno, el hilo enrollado en dos capas. XI, XO: dónde empieza y acaba el arrollamiento; NV_: vueltas de cada capa
const XI=.0405,XO=.0490,RC=.00020,NV_=SM/(2*Math.PI*HP.r)/2+1.5;
RUB.add(lathe([[0,-.0310],[HP.r,-.0310],[HP.r,.0560],[0,.0560]],.0002,30,{cell:.0060}),MX_.eje,AX);const EJF=new Body(ROT);EJF.add(lathe([[0,-.0560],[HP.r,-.0560],[HP.r,-.0309],[0,-.0309]],.0002,30,{cell:.0060}),MX_.eje,AX); // EJF: el lado que se aparta en la ventana del calibre, para ver el eje de punta
for(const s of[-1,1])(s<0?EJF:RUB).add(lathe([[0,.0500],[.0082,.0500],[.0098,.0514],[.0100,.0640],[.0088,.0652],[0,.0654]],.0009,48,{cell:.0050,fs:3}),MX_.tap,s>0?AX:MX(0,0,0,0,0,Math.PI/2)).add(ring(.0015,.0021,.0650,.0656,.0002,22),MX_.tap,s>0?AX:MX(0,0,0,0,0,Math.PI/2));
// rótulos de la llanta, sin marcas: lo que pesa; y el taladro donde entra el pasador
for(const s of[-1,1])rotulo(RUB,.0420,.0130,14,(x,w,h)=>{x.fillStyle='#231a16';x.textAlign='center';x.textBaseline='middle';const T=(t,r,f,l)=>{x.font=f;const W=[...t].map(c=>x.measureText(c).width+l),S=W.reduce((a,b)=>a+b,0);let a=-S/2/r;for(let i=0;i<t.length;i++){a+=W[i]/2/r;x.save();x.translate(w/2+r*Math.sin(a),h/2+58.6-r*Math.cos(a));x.rotate(a);x.fillText(t[i],0,0);x.restore();a+=W[i]/2/r}};T('RUEDA DE MAXWELL',60.6,'700 3.2px '+FONT,.35);T('m = 0,520 kg',56.4,'600 2.9px '+FONT,.2)},'mx'+(s>0?'d':'i'),mul(MX(0,0,0,s>0?2.3:.95),MX(s*.01212,.0586,0,0,s*Math.PI/2)));
const TAL=new Body(ROT);TAL.add(cyl(.0024,.0640,.0651,.0001,24),M.blk2,MX(0,0,0,-Math.PI/2)).add(ring(.0024,.0031,.0644,.0652,.0002,28),MX_.nar,MX(0,0,0,-Math.PI/2));TAL.done();
RUB.done();ALM.done();ALB.done();EJF.done();
// el hilo enrollado: cilindros con el dibujo de las vueltas; se acortan según se desenrolla
const HBO=mat('#b4b7b2',.62,0,{cloud:.2,id:'mxh',nocast:true,frag:`{float k=${(NV_/(XO-XI)).toFixed(1)},s=fract(abs(vOP.x)*k+atan(vOP.z,vOP.y)*.159155),h=abs(s-.5)*2.,w=clamp((.30-fwidth(abs(vOP.x)*k))/.2,0.,1.);diffuseColor.rgb*=mix(.80,mix(1.12,.38,smoothstep(.45,1.,h)),w);roughnessFactor*=1.05;}`}),BOB=[];
for(const s of[-1,1])for(const c of[0,1]){const N=Math.ceil(NV_),m=18,r=HP.r+RC*(c?3.4:1.8),P=[],Q=[],I=[],x=i=>c?XI+(XO-XI)*i/N:XO-(XO-XI)*i/N;for(let i=0;i<=N;i++)for(let j=0;j<=m;j++){const a=j/m*2*Math.PI;P.push(s*x(i),r*Math.cos(a),r*Math.sin(a));Q.push(0,Math.cos(a),Math.sin(a))}for(let i=0;i<N;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+1,d=a+m+1,e=d+1;if((s>0)===!!c)I.push(a,b,d,b,e,d);else I.push(a,d,b,b,d,e)}const B=new Body(ROT);B.add(geo(P,Q,I),HBO).done();const q=B.g.children.find(o=>o.isMesh);q.userData.lod=[[0,q.geometry.index.count]];BOB.push({B,q,s,c,n:N,k:6*m})}
// cuántas vueltas quedan: n; devuelve dónde sale el hilo (|x|)
function arrolla(n){const a=Math.min(1,Math.max(0,n/NV_)),b=Math.min(1,Math.max(0,n/NV_-1));for(const o of BOB){const f=o.c?b:a,k=Math.round(f*o.n);o.q.geometry.setDrawRange(0,k*o.k);o.q.userData.lod[0][1]=k*o.k;o.q.visible=k>0}return b>0?XI+(XO-XI)*b:XO-(XO-XI)*a}
const HIM=hiloM({c:'#e6e8e2',r:RC,ro:.7}),HLm=[hiloL(ST,HIM,RC),hiloL(ST,HIM,RC)];
/* ================= la puerta fotoeléctrica, su varilla y su cursor ================= */
// PTA sube y baja: la puerta, tumbada, con la pantalla hacia arriba y abierta hacia la rueda; la varilla corta, la nuez que la une a la varilla de la derecha y el cursor de abajo. Origen: a la altura del haz
const PTA=new THREE.Group();ST.add(PTA);const LED=ledDisp(),PFB=new Body(PTA),MPF=new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(-1,0,0),V3(0,1,0)).setPosition(XB,0,ZB),PLG=[[PFS.ini,26*DEG,'blu'],[PFS.par,8*DEG,'red'],[PFS.mas,62*DEG,'red'],[PFS.men,34*DEG,'blu']];
PFB.push(MPF);puertaF(PFB,LED,{k:'pf',modo:1});for(const [s,g,c] of PLG)clavA(PFB,pfSock(s,g),M[c]);PFB.pop();varilla(PFB,XV,ZV,.0118,.1120,.0050);
const PFN=new Body(PTA);{const dx=XV-P2[0],dz=ZV-P2[1];nuezP(PFN,MX(P2[0],.0600,P2[1],0,Math.atan2(-dz,dx)-Math.atan2(NZB,NZO)),MX_.azm,{par:true,a:.4,b:.2})}cursorP(PFN,MX(XG,0,ZG));PFB.done();PFN.done();
/* ================= cables ================= */
const CAR=new CabV(M.red,.0018,330,7),CAZ=new CabV(M.blu,.0018,340,7),CA1=new CabV(M.cab,.0011,200,6),CA2=new CabV(M.cab,.0011,200,6),PLD=new Body(DGR),MDI=[Mm(-DS.w/2,-4,0,0,-Math.PI/2),Mm(DS.w/2,-4,0,0,Math.PI/2)];clavA(PLD,MDI[0],M.blu);clavA(PLD,MDI[1],M.red);PLD.done();
// los del disparador bajan por detrás del soporte, siguen por la mesa y suben a la puerta por fuera de su varilla; los de la alimentación van hasta el canto de atrás. y: altura del haz
function cables(y){ST.updateMatrixWorld(true);const P=q=>{const v=LOC(...q);return [v.x,v.y,v.z]},M0=mul(PTA.matrixWorld,MPF),ex=i=>{const m=mul(M0,pfSock(PLG[i][0],PLG[i][1]));return [enM(m,CLE),enM(m,[0,-.0250,.0262])]},di=i=>{const m=mul(DGR.matrixWorld,MDI[i]);return [enM(m,CLE),enM(m,[0,-.0250,.0280])]},f=(SM-(Y0-y))/SM,yh=Math.max(.045,y*.5),r=.0019;
 {const [a,b]=di(0),[e,g]=ex(0);CAZ.pon([a,b,...[[-.0190,Y0+.0440,-.1500],[-.0470,Y0+.0060,-.1640],[-.0640,Y0-.0900,-.1720],[-.0700,Y0-.3000,-.1830],[-.0730,.3000,-.1960],[-.0780,.0700,-.2100],[-.0800,.0070,-.2300],[-.0600,r,-.2560],[-.0050,r,-.2760-.03*(1-f)],[.0700,r,-.2650-.05*(1-f)],[.1450,r,-.2150-.05*(1-f)],[.1960+.02*(1-f),r,-.1380-.03*(1-f)],[.2070,r,-.0840],[.2040,.0085,-.0480],[.2020,.0380,-.0260],[.1950,yh,-.0120]].map(P),...(y>.30?[P([.1780,y-.1100,.0010])]:[]),P([.1480,y-.0560,.0110]),g,e],{s:.013})}
 {const [a,b]=di(1),[e,g]=ex(1);CAR.pon([a,b,...[[.0030,Y0-.1000,-.1560],[.0100,Y0-.2200,-.1700],[.0140,.4000,-.1860],[.0170,.0900,-.2020],[.0230,.0080,-.2160],[.0450,r,-.2260],[.0950,r,-.2020-.04*(1-f)],[.1480,r,-.1480-.03*(1-f)],[.1840,r,-.1000],[.1890,.0085,-.0640],[.1890,.0380,-.0420],[.1820,yh,-.0300]].map(P),...(y>.30?[P([.1660,y-.1100,-.0160])]:[]),P([.1440,y-.0560,-.0100]),g,e],{s:.013})}
 const z0=SCN.tbl.z0;for(const [c,i,d] of[[CA1,2,0],[CA2,3,1]]){const [e,g]=ex(i),k=.0060*d,w=e_=>[e_[0]-k*.7,e_[1],e_[2]-k],m=[P(d?[.1420,y-.0700,.0680]:[.1330,y-.0720,.1000]),P(d?[.1600,y*.55,.0690]:[.1560,y*.55,.0900]),w([.1880,.0110,-.0700]),w([.2150,.0014,-.0860]),w([.2560,.0014,-.1100]),w([.2900,.0014,-.1750]),w([.3100,.0014,-.2600])];if(y<.30)m.splice(1,1);c.pon([e,g,...m,w([.3220,.0014,z0+.060]),w([.3260,.0014,z0+.020]),[.3265-k*.7,.0004,z0-.0020],[.3265-k*.7,-.0150,z0-.0115],[.3265-k*.7,-.0700,z0-.0130],[.3265-k*.7,-.3000,z0-.0135]],{s:.013})}}
/* ================= cronómetro y calibre, en la mesa ================= */
const CRG=new THREE.Group();SC.add(CRG);const CRO=stopwatch(MX(),[[4,36],[2,42],[-10,46.5],[-28,48],[-42,43],[-46,33],[-39,27],[-29,31],[-16,38],[-4,36]]);
CRG.add(CRO.B.g);
/* ================= lo que se mueve: su sombra va con ello ================= */
for(const o of[ROT,PTA,CAR.B,CAZ.B,CA1.B,CA2.B,DIS.P,EMB.P])LUZ.movil(o);
