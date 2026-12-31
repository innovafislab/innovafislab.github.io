/* ================= coeficiente adiabático: materiales ================= */
// La misma app sirve a dos laboratorios: con ?lab=termo, la flecha vuelve a Termodinámica
const LABQ=(new URLSearchParams(location.search).get('lab')||'').toLowerCase();if(LABQ==='termo'){document.body.dataset.lab=LABQ;const b=document.querySelector('header a.back');if(b){b.href='laboratorios.html#termo';b.setAttribute('aria-label','Volver al Laboratorio de Termodinámica')}}
const GS={
 gom:mat('#9a4b3a',.56,0,{grain:.000024,gs:.008,cloud:.30,scr:.12,dust:.08,id:'gma'}), // goma roja de los tubos
 tap:mat('#8e4841',.60,0,{grain:.000018,gs:.010,cloud:.25,scr:.10,dust:.06,id:'gmt'}), // goma de los tapones
 pum:mat('#3b4e6a',.48,0,{grain:.000070,gs:.011,cloud:.22,scr:.30,wear:.35,wcol:'#8397b0',dust:.08,id:'bmb'}), // bomba
 dis:mat('#a19d6c',.30,0,{cloud:.25,scr:.35,id:'bmd'}),
 ros:mat('#a02f2a',.40,0,{grain:.000016,gs:.012,cloud:.18,scr:.2,id:'trs'}), // tapa roscada del matraz
 cil:mat('#b02a1c',.44,0,{grain:.000012,gs:.008,cloud:.24,scr:.55,dust:.06,id:'cil'}), // cilindro, del rojo de las fotos
 bul:mat('#ddd6cc',.26,0,{grain:.000010,gs:.02,cloud:.20,scr:.12,dust:.04,id:'blb',frag:'{float c=abs(dot(normalize(vViewPosition),normalize(vNormal)));diffuseColor.rgb*=mix(.86,1.03,c);}'}), // tubo secador, de plástico lechoso
 clr:mat('#a03a34',.42,0,{grain:.00001,gs:.02,cloud:.15,id:'clr'}),cla:mat('#2c5f92',.42,0,{grain:.00001,gs:.02,cloud:.15,id:'cla'}),
 vel:mat('#1d1f23',.40,0,{grain:.000030,gs:.016,cloud:.25,scr:.25,id:'vlv'}), // llave de plástico negro
 bar:mat('#1b1c1f',.41,.04,{grain:.000060,gs:.020,cloud:.22,scr:.35,wear:.45,wcol:'#6a6d70',dust:.09,id:'brr'}), // caja de la barrera
 lat:mat('#bfa065',.32,.88,{cloud:.35,scr:.35,dust:.05,id:'lat'}),nog:mat('#6d4a30',.46,0,{wood:{ax:'x',s:1.1,k:.8},scr:.25,id:'nog'}),
 esm:mat('#eef2f3',.86,0,{transparent:true,opacity:.60,depthWrite:false,nocast:true,id:'esm',order:2}), // vidrio esmerilado
 ani:mat('#17181b',.55,0,{side:THREE.DoubleSide,nocast:true,id:'ani'})};
MP.azu=mat('#264a78',.27,.04,Object.assign({},MP.azu.userData.o,{id:'azf',frag:MP.azu.userData.o.frag.replace('*.00011+','*.00019+').replace('*.00003)','*.00006)').replace('a.r*.00011+c.r*.00003','a.r*.00019+c.r*.00006')})); // el azul de la fundición de este pie, con su relieve
const PAV=mat('#3a3b3d',.42,.80,{cloud:.3,scr:.3,id:'pav'}); // acero pavonado
const ladoZ=(x,y,z)=>mul(MX(x,y,z),AZ);

/* ================= el oscilador: matraz y tubo de precisión ================= */
// Origen: el centro de la base del matraz. YV: altura del orificio del tubo; TR0 y TR1: radios del tubo; YT: su boca
const GO=new THREE.Group();SC.add(GO);const OSB=new Body(GO),SOM={}; // SOM: la sombra del vidrio en la mesa
const RM=.0655,RB=.0300,YC=Math.sqrt(RM*RM-RB*RB),YV=.2760,TR0=.0060,TR1=.0082,YT=.3550,RNG=[-.0320,-.0212,.0212,.0320];
{// matraz: base plana, esfera, cuello corto y boca esmerilada
 const f0=Math.asin(RB/RM),f1=Math.PI-Math.asin(.0215/RM),P=[[0,.0022],[RB*.62,.0016],[RB*.92,.0004]],Q=[[0,.0046],[RB*.80,.0044]];for(let i=1;i<=24;i++){const f=f0+(f1-f0)*i/24;P.push([RM*Math.sin(f),YC-RM*Math.cos(f)]);if(i>1)Q.push([(RM-.0021)*Math.sin(f),YC-(RM-.0021)*Math.cos(f)])}
 const yj=YC-RM*Math.cos(f1);P.push([.0186,yj+.0045],[.0171,yj+.0105],[.0165,.1405],[.0168,.1440],[.0178,.1722],[.0190,.1738],[.0190,.1764],[.0172,.1772]);Q.push([.0166,yj+.0040],[.0150,yj+.0105],[.0144,.1405]);
 vidrio(GO,lathe(P,.0016,80,{cell:.05}),lathe(Q,.0016,56,{cell:.05}));SOM.o=sombraV([[RB*.97,.0004],...P.slice(3)]);
 // canto grueso de la base, que concentra la luz
 wetMesh(GO,new THREE.TorusGeometry(RB*.90,.0014,8,80).rotateX(Math.PI/2).translate(0,.0024,0),VDR({solid:true,col:'#d9dfdc'}),1);
 // esmerilado: la banda mate de la boca y del cono del tubo
 OSB.add(lathe([[.0150,.1432],[.0161,.1736]],.0001,60,{cell:.01}),GS.esm).add(lathe([[.0131,.1420],[.0147,.1745]],.0001,48,{cell:.01}),GS.esm);
 rotuloC(OSB,.0174,.0200,.0100,20,(x,w,h)=>{x.fillStyle='rgba(38,84,140,.80)';TXT(x,'NS 29/32',w/2,6.4,3.6,'center',700)},'ns',MX(0,.1580,0,0,.10));
 rotuloC(OSB,RM+.00012,.0420,.0200,14,(x,w,h)=>{x.fillStyle='rgba(248,248,244,.72)';TXT(x,'1000 mL',w/2,8,6.4,'center',700);TXT(x,'NS 29/32   GL 18',w/2,14,3.0,'center',600)},'mtz',MX(0,YC,0,0,.62))}
/* ----- boca lateral inclinada, con su tapa roscada, y tubo por el que entra el aire, que llega casi al fondo ----- */
const SLA=-.42,SLB=48*DEG,SLD=V3(Math.cos(SLB)*Math.sin(SLA),Math.sin(SLB),Math.cos(SLB)*Math.cos(SLA)),SLP=V3(0,.0070,0),slAt=t=>SLP.clone().addScaledVector(SLD,t),SLM=haciaY(SLP,SLD),SLE=.1720; // SLE: dónde acaba el tubo
{// cuello que sale de la esfera, con su acuerdo: cada punto del borde, donde la recta corta la esfera
 const cue=(r,f,s1,R)=>{const P=[],N=[],I=[],U=[],n=40,e=haciaY(SLP,SLD),K=[[r+f,0],[r+f*.42,.12],[r+f*.12,.45],[r,1],[r,-1]],m=K.length,C=V3(0,YC,0);for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t),cor=q=>{const o=V3(q*c,0,q*s).applyMatrix4(e).sub(C),b=o.dot(SLD),h=b*b-o.lengthSq()+R*R;return -b+Math.sqrt(Math.max(0,h))};K.forEach(([q,w],j)=>{const h=w<0?s1:cor(q)+w*f,p=V3(q*c,h,q*s).applyMatrix4(e);P.push(p.x,p.y,p.z);const na=p.clone().sub(C).normalize(),nr=V3(c,0,s).transformDirection(e),g=[0,.35,.75,1,1][j],v=na.multiplyScalar(1-g).addScaledVector(nr,g).normalize();N.push(v.x,v.y,v.z);U.push(i/n,j/(m-1))})}
  for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
 vidrio(GO,cue(.0108,.0046,.1180,RM),cue(.0088,.0010,.1200,RM-.002));
 OSB.push(SLM);const g=[];OSB.add(lathe([[.0052,.1360],[.0118,.1360],[.0128,.1350],[.0128,.1206],[.0121,.1196],[.0052,.1196]].reverse(),.0007,120,{cl:true,mod:KN(40,.030),r0:.0122}),GS.ros).add(ring(.0040,.0056,.1340,.1356,.0004,30),M.gom);OSB.pop();
 // tubo de vidrio con sus resaltes para la goma
 const T=lathe([[.0024,0],[.0038,.0006],[.0038,SLE-.0190],[.0047,SLE-.0160],[.0038,SLE-.0130],[.0047,SLE-.0095],[.0038,SLE-.0062],[.0045,SLE-.0030],[.0034,SLE],[.0024,SLE]],.0006,28,{cell:.03}).applyMatrix4(SLM),Ti=lathe([[.0024,0],[.0024,SLE]],.0001,18,{cell:.04}).applyMatrix4(SLM);
 wetMesh(GO,T,VDR({a:.04,e:.66,p:1.8,k:.8,side:THREE.BackSide}),1);wetMesh(GO,Ti,VDR({a:.03,e:.60,p:2.0,k:.5}),1);wetMesh(GO,T,VDR({a:.05,e:.92,p:1.7,k:1.2}),2)}
/* ----- tubo de precisión: cono esmerilado, hombro y tubo recto de pared gruesa, con el orificio inclinado y cuatro anillos ----- */
{const E=lathe([[.0127,.1408],[.0146,.1750],[.0150,.1770],[.0150,.2010],[.0126,.2086],[.0088,.2120],[TR1,.2150],[TR1,YT-.0006],[TR1-.0006,YT]],.0022,64,{cell:.05}),D=lathe([[.0105,.1408],[.0124,.1760],[.0126,.1990],[.0080,.2070],[TR0,.2110],[TR0,YT]],.0018,48,{cell:.05});vidrio(GO,E,D,{a:.010,e:.84,p:2.2},1);
 wetMesh(GO,lathe([[TR0,YT-.0012],[TR0+.0003,YT],[TR1-.0005,YT],[TR1,YT-.0012]].reverse(),.0004,56),VDR({solid:true,col:'#eef2f0'}),5);
 for(const y of RNG)OSB.add(new THREE.CylinderGeometry(TR1+.00006,TR1+.00006,.0010,56,1,true),GS.ani,MX(0,YV+y,0));
 // el orificio, un corte estrecho e inclinado: por él escapa el aire cuando el cilindro lo destapa
 const cor=(R,w,mt,dy=0)=>{const n=16,P=[],N=[],I=[],U=[];for(let i=0;i<=n;i++){const u=i/n,a=.62-.17+.34*u,y=YV-.0008+.0098*u+dy,q=w*Math.pow(Math.sin(Math.PI*cl(u*.94+.03,0,1)),.35)/R;for(const s of[-1,1]){const b=a+s*q;P.push(R*Math.sin(b),y,R*Math.cos(b));N.push(Math.sin(b),0,Math.cos(b));U.push(u,s>0?1:0)}}for(let i=0;i<n;i++){const o=2*i;I.push(o,o+1,o+2,o+1,o+3,o+2)}OSB.add(geo(P,N,I,U),mt)};
 const bl=mat('#f4f7f7',.70,0,{side:THREE.DoubleSide,nocast:true,id:'ori'});cor(TR1+.00006,.00075,bl);cor(TR1+.00012,.00036,mat('#5d666a',.6,0,{side:THREE.DoubleSide,nocast:true,id:'orh'}));cor(TR0,.0006,bl,.0004)}
// el cilindro: su borde de abajo, en el origen del grupo
const CIL=new THREE.Group();GO.add(CIL);CIL.position.y=YV;const CI=new Body(CIL);CI.add(lathe([[0,0],[.00595,0],[.00595,.0300],[0,.0300]],.0004,44,{cell:.006}),GS.cil);CI.done();

/* ================= pie, nueces y pinza ================= */
// El pie queda detrás y a la derecha: así nada tapa el tubo. Las dos varillas pasan por delante de la suya
const XR=.1500,DZN=.0240,ZBR=-.0780,ZR=ZBR-DZN,YP=.1935,YB=YV-.0220; // YB: altura del haz; ZBR: varilla de la barrera
{tripode(OSB,XR,ZR,34*DEG);rodV(OSB,XR,ZR,.0300,.3400,.0050,MP.cro);
 const d=Math.hypot(XR,ZR),f=Math.atan2(ZR,XR),t=f+Math.asin(DZN/d);pinzaX(OSB,MX(0,YP,0,0,-t),.0151,Math.sqrt(d*d-DZN*DZN)+.0480);nuezG(OSB,XR,YP,ZR,-t,DZN);nuezG(OSB,XR,YB,ZR,0,DZN)}

/* ================= barrera de luz con contador, tumbada: el tubo pasa entre sus brazos ================= */
// Marco propio, el de la caja puesta de pie: x, a lo largo de los brazos; y, de uno a otro; z sale de la cara rotulada. El haz va de brazo a brazo, a BHX de la espalda. La caja está detrás del tubo, con los brazos hacia delante, uno a cada lado: el cilindro se ve entero, y su cara se lee desde el otro lado de la mesa
const BHX=.0940,BMX=new THREE.Matrix4().makeBasis(V3(0,0,1),V3(1,0,0),V3(0,1,0)).setPosition(0,YB,-BHX);
const CNT=new Disp(440,150,(x,w,h,s)=>{x.fillStyle='#17090a';x.fillRect(0,0,w,h);const k=2.2,W=seg7W(s)*k;seg7Text(x,(w-W)/2,(h-52*k)/2,s,k,'#ff3b30','rgba(255,70,60,.07)')});
const BAR=new Body(GO),GCT=new THREE.Group();GO.add(GCT);{BAR.push(BMX);GCT.applyMatrix4(BMX);const fz=.0125,X=(x,y,z=fz)=>MX(x,y,z);
 BAR.add(sheet(redon([[0,-80],[108,-80],[108,-35],[43,-35],[43,35],[108,35],[108,80],[0,80]],[3,3.5,3.5,3.2,3.2,3.5,3.5,3],5),.0250,.0013),GS.bar,MX(0,0,-.0125));
 // junta de las dos mitades de la caja, por todo el canto
 for(const [x,y] of[[.0970,.0600],[.0140,.0645],[.0130,-.0580],[.0960,-.0580]])BAR.add(cyl(.0036,-.0006,.0003,.0002,24),M.blk2,mul(X(x,y),AZ)),tornC(BAR,mul(X(x,y,fz-.0002),AZ),.0031,'ran',M.nik,x*300+y*77);
 // visor del contador, pulsador «Cero», conmutador y agujeros para la varilla
 BAR.add(ring(.0001,.0002,0,.0001,.00001,3),M.blk2).add(rbox(.0142,.0370,.0010,.0004,.010),M.blk2,X(.0745,.0565,fz-.0001));
 BAR.add(cyl(.0056,-.0006,.0003,.0002,30),M.blk2,mul(X(.0290,.0625),AZ)).add(rbox(.0036,.0170,.0008,.0002,.010),M.blk2,X(.0365,-.0285,fz-.0001));
 // el pulsador «Cero» se hunde; el conmutador se desliza a sus cuatro posiciones
 for(const [k,m,f,zg] of[['cero',X(.0290,.0625),b=>b.add(lathe([[0,0],[.0050,0],[.0050,.0050],[.0042,.0062],[0,.0066]],.0008,32),mat('#9da1a4',.36,.35,{cloud:.2,scr:.3,id:'pul'}),AZ),new THREE.CircleGeometry(.0085,24)],['modo',X(.0365,-.0285),b=>b.add(rbox(.0032,.0050,.0032,.0006,.01),M.pla,MX(0,0,.0010)),new THREE.PlaneGeometry(.0160,.0260)]]){const g0=new THREE.Group(),g=new THREE.Group();GCT.add(g0);g0.applyMatrix4(m);g0.add(g);const b=new Body(g);f(b);b.done();const z=new THREE.Mesh(zg,new THREE.MeshBasicMaterial({visible:false}));z.position.z=.0075;z.userData={pick:true,noFit:true,noFis:true};g0.add(z);GCT[k]={g,B:b,z}}
 for(const [x,y] of[[.0160,.0040],[.0165,-.0700]])BAR.add(ring(.0030,.0036,-.0004,.0004,.0002,26),M.ano,mul(X(x,y),AZ)).add(cyl(.0031,-.0004,.0001,.0001,22),M.blk2,mul(X(x,y),AZ));
 // en el frente, el agujero roscado; en las caras de dentro, las ventanas del haz
 {const q=mul(MX(0,0,0),MX(0,0,0,0,-Math.PI/2));BAR.add(ring(.0027,.0036,-.0004,.0004,.0002,26),PAV,mul(q,AZ)).add(cyl(.0028,-.0004,.0001,.0001,20),M.blk2,mul(q,AZ));tornC(BAR,mul(MX(0,-.0640,0),MX(0,0,0,0,-Math.PI/2),AZ),.0024,'ran',PAV,.7)}
 for(const s of[-1,1])BAR.add(ring(.0016,.0030,-.0003,.0004,.0002,24),M.ano,MX(BHX,s*.0350,0,s>0?Math.PI:0)).add(cyl(.0017,-.0002,.0001,.00005,18),mat('#5a0f12',.2,0,{id:'ventana'}),MX(BHX,s*.0350,0,s>0?Math.PI:0));
 // placa grabada, sin marca
 rotulo(BAR,.0220,.0080,16,(x,w,h)=>{x.strokeStyle='rgba(150,154,158,.55)';x.lineWidth=.3;x.beginPath();x.roundRect(.6,.6,w-1.2,h-1.2,1);x.stroke();x.fillStyle='rgba(170,174,178,.65)';TXT(x,'BARRERA DE LUZ',w/2,3.9,2.0,'center',700);TXT(x,'5 V ⎓  0,3 A',w/2,6.5,1.9,'center',600)},'bpl',MX(.0790,-.0575,fz+.00012,0,0,-Math.PI/2));
 BAR.pop();
 const DM=dispMesh(GCT,.0320,.0109,dispMat(CNT.t),MX(.0745,.0565,fz+.00055,0,0,-Math.PI/2));DM.renderOrder=2;
 // rótulos serigrafiados
 const LF=canvasTex(1080,1600,()=>{}),ld=()=>{const c=LF.image,x=c.getContext('2d'),K=10000,X=v=>v*K,Y=v=>(.080-v)*K;x.clearRect(0,0,c.width,c.height);x.fillStyle=x.strokeStyle='#e6e9ec';x.lineWidth=5;x.lineCap='butt';x.textAlign='center';x.textBaseline='middle';
  const T=(t,a,b,f)=>{x.save();x.translate(X(a),Y(b));x.rotate(Math.PI/2);x.font='600 '+f+'px '+FONT;x.fillText(t,0,0);x.restore()},ln=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b)));x.stroke()},
   pul=(a,b,n)=>{const h=.0030,d=.0021,p=[[a,b]];for(let i=0;i<n;i++){const y=b-2*d*i;p.push([a,y-d*.5],[a+h,y-d*.5],[a+h,y-d*1.5],[a,y-d*1.5])}p.push([a,b-2*d*n]);ln(...p)};
  T('Cero',.0440,.0625,42);T('Contar',.0325,-.0070,42);T('t / s',.0135,-.0265,42);pul(.0220,-.0155,1);pul(.0220,-.0310,2);pul(.0310,-.0430,3);
  ln([.0325,-.0142],[.0325,-.0195],[.0345,-.0195]);ln([.0264,-.0177],[.0290,-.0177],[.0290,-.0245],[.0345,-.0245]);ln([.0264,-.0352],[.0290,-.0352],[.0290,-.0295],[.0345,-.0295]);ln([.0310,-.0430],[.0310,-.0345],[.0345,-.0345]);LF.needsUpdate=true};ld();FONTS.push(ld);LF.minFilter=THREE.LinearMipMapLinearFilter;
 const lq=dispMesh(GCT,.108,.160,new THREE.MeshBasicMaterial({map:LF,transparent:true,depthWrite:false,toneMapped:false}),MX(.054,0,fz+.00012));lq.renderOrder=2;
 // varilla que la sujeta, atornillada en su costado
 BAR.add(cyl(.0050,.0798,.2350,.0009,26,{cell:.04}),MP.cro,mul(MX(0,YB,ZBR),AXX)).add(ring(.0051,.0072,.0800,.0826,.0006,30),M.nik,mul(MX(0,YB,ZBR),AXX))}
// clavijas planas, una roja y otra azul, que entran por debajo; salen dos hilos que se juntan en una funda
const PLB=[.0640,.0450],ZPL=-.0780,clavP=(B,x,mt)=>{const y=YB-.0125;B.add(cyl(.0056,-.0014,.0004,.0003,26),M.ano,MX(x,y,ZPL)).add(sheet(redon([[-6.4,0],[6.4,0],[6.4,-23],[3.6,-33],[-3.6,-33],[-6.4,-23]],[1.4,1.4,3,1.6,1.6,3],4),.0092,.0012).translate(0,0,-.0046),mt,MX(x,y-.0014,ZPL,0,.35)).add(cyl(.0020,-.0390,-.0330,.0006,16),M.pla,MX(x,y,ZPL));for(let i=0;i<4;i++)B.add(rbox(.0110,.0011,.0100,.0004,.01),mt,MX(x,y-.0100-i*.0030,ZPL,0,.35))};
clavP(BAR,PLB[0],GS.clr);clavP(BAR,PLB[1],GS.cla);BAR.done();OSB.done();

/* ================= botella aspiradora, con su válvula ================= */
// Origen: el centro de su base. La boca de abajo mira hacia +z y el tubo acodado sale hacia −x
const GB=new THREE.Group();SC.add(GB);const BOT=new Body(GB),RBO=.0615,YBO=.0290,YTP=.2160;
{const P=[[0,.0060],[.0440,.0048],[.0530,.0010],[.0570,.0004],[.0600,.0026],[RBO,.0090],[RBO,.1130]],Q=[[0,.0090],[.0520,.0086],[.0572,.0110],[RBO-.0028,.0170],[RBO-.0028,.1130]],n=16;for(let i=1;i<=n;i++){const u=i/n,s=.5-.5*Math.cos(Math.PI*Math.pow(u,.92)),y=.1130+.0720*Math.pow(u,.82);P.push([RBO+(.0178-RBO)*s,y]);Q.push([(RBO-.0028)+(.0150-RBO+.0028)*s,y-.0018])}
 P.push([.0172,.1950],[.0172,.2030],[.0212,.2060],[.0222,.2080],[.0222,.2130],[.0208,.2150],[.0166,.2156]);Q.push([.0146,.1950],[.0150,.2156]);
 // boca de abajo
 const cue=(r,f,z1,R)=>{const p=[],N=[],I=[],U=[],K=[[r+f,0,0],[r+f*.45,f*.16,.35],[r+f*.12,f*.5,.75],[r,f,1],[r,-1,1]],m=K.length,nn=34;for(let i=0;i<=nn;i++){const t=i/nn*2*Math.PI,c=Math.cos(t),s=Math.sin(t);K.forEach(([q,h,g],j)=>{const x=q*c,w=Math.sqrt(R*R-x*x);p.push(x,YBO+q*s,h<0?z1:w+h);const v=V3((1-g)*x/R+g*c,g*s,(1-g)*w/R).normalize();N.push(v.x,v.y,v.z);U.push(i/nn,j/(m-1))})}for(let i=0;i<nn;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(p,N,I,U)};
 const F=lathe(P,.0040,80,{cell:.05}),D=lathe(Q,.0036,56,{cell:.05});SOM.b=sombraV(P.slice(3));vidrio(GB,juntaG([F,cue(.0142,.0050,.0800,RBO)]),juntaG([D,cue(.0116,.0010,.0860,RBO-.0028)]));
 // rebordes gruesos: el de la boca de arriba, el de la de abajo y el fondo
 wetMesh(GB,lathe([[.0141,.0790],[.0156,.0800],[.0158,.0850],[.0150,.0868],[.0118,.0868]],.0010,46).applyMatrix4(ladoZ(0,YBO,0)),VDR({solid:true,col:'#dde3e0'}),4);wetMesh(GB,new THREE.TorusGeometry(.0555,.0018,8,90).rotateX(Math.PI/2).translate(0,.0030,0),VDR({solid:true,col:'#d5dcd9'}),1);
 rotuloC(BOT,RBO+.00012,.0440,.0620,12,(x,w,h)=>{x.fillStyle='rgba(250,250,247,.84)';TXT(x,'1000 mL',w/2,9,8,'center',700);TXT(x,'Vidrio · tapón 32/26',w/2,14.5,2.9,'center',600);x.fillStyle='rgba(248,248,244,.60)';x.beginPath();x.roundRect(4,19,w-8,26,2);x.fill()},'bot',MX(0,.0780,0,0,-.42));
 // tapón de arriba, con sus medidas marcadas, y el de la boca de abajo
 BOT.add(lathe([[0,.1900],[.0134,.1900],[.0162,YTP],[0,YTP]].map(([r,y])=>[r,y+.0060]),.0012,56,{cell:.007}),GS.tap);{const y=YTP+.0060;rotulo(BOT,.0300,.0300,18,(x,w,h)=>{x.fillStyle='rgba(60,16,12,.70)';x.translate(w/2,h/2);['32','26','1','7'].forEach((t,i)=>{x.save();x.rotate(-.9+i*.62);TXT(x,t,0,-10.4,3.4,'center',700);x.restore()});x.translate(-w/2,-h/2)},'tp',MX(0,y+.00014,0,-Math.PI/2));BOT.add(ring(.0040,.0050,y-.0006,y+.0004,.0003,26),GS.tap)}
 BOT.add(lathe([[0,.0700],[.0106,.0700],[.0120,.0860],[.0128,.0885],[.0128,.0938],[.0118,.0948],[0,.0948]],.0010,46),GS.tap,ladoZ(0,YBO,0))}
// tubo de vidrio acodado del tapón
const ELB=(()=>{const y0=.1880,y1=YTP+.0400,a=-14*DEG,L=.0820,r=.0170,P=[V3(0,y0,0),V3(0,y0+.02,0),V3(0,y1-.012,0)];for(let i=1;i<=8;i++){const t=i/8*(Math.PI/2-a);P.push(V3(-r*(1-Math.cos(t)),y1+r*Math.sin(t),0))}const e=P[P.length-1],d=V3(-Math.cos(a),Math.sin(a),0);P.push(e.clone().addScaledVector(d,L*.4),e.clone().addScaledVector(d,L));return {c:new THREE.CatmullRomCurve3(P,false,'centripetal'),p:P[P.length-1],d}})();const ELG=new THREE.Group();GB.add(ELG);tuboV(ELG,ELB.c,.0041,.0025,{ord:4,t:46});
/* ----- válvula: llave negra en ángulo recto; el tornillo de latón del extremo abre o cierra el paso ----- */
const ZVA=.1190,VBR=.0290,KV=new THREE.Group(),LLA=new THREE.Group();{const m=ladoZ(0,YBO,0);BOT.add(lathe([[0,.0940],[.0062,.0940],[.0062,.1010],[.0074,.1016],[.0074,.1062],[.0066,.1068],[.0066,.1082],[.0080,.1090],[.0080,.1290],[.0072,.1306],[.0052,.1306],[.0052,.1270],[0,.1270]],.0006,40,{cell:.01}),GS.vel,m);
 GB.add(LLA);LLA.position.set(0,YBO,ZVA);const LB=new Body(LLA);LB.add(lathe([[0,0],[.0068,0],[.0068,.0170],[.0060,.0180],[.0052,.0184],[.0052,VBR],[.0036,VBR],[.0036,VBR-.003],[0,VBR-.003]],.0006,34),GS.vel,AXX);LB.done();LLA.B=LB;
 GB.add(KV);KV.position.set(0,YBO,.1270);const B=new Body(KV);B.add(lathe([[0,.0000],[.0021,.0000],[.0021,.0060],[.0044,.0062],[.0056,.0068],[.0056,.0148],[.0048,.0156],[.0020,.0152],[0,.0152]],.0005,72,{mod:t=>1+.028*Math.cos(26*t),r0:.0050}),GS.lat,AZ).add(rbox(.0090,.0011,.0006,.0002,.006),M.blk2,MX(0,0,.0154));B.done();KV.B=B}
BOT.done();

/* ================= bomba de aire ================= */
// Cuña de plástico gris azulado sobre una base negra. Origen: el centro de su base; la goma sale por el extremo bajo (−x) y el cable, por el alto. El disco verdoso regula el aire
const GP=new THREE.Group(),KBO=new THREE.Group();SC.add(GP);const BOM=new Body(GP),YSA=.0205,ZSA=.0170;
{const W=.0680,CB=redon([[-62,9.5],[-64,33],[-57,40],[36,58],[50,58],[61,49],[63,40],[62,9.5]],[1.5,3,4,8,8,7,5,1.5],5);BOM.add(extR(CB,W,.0032,5).translate(0,0,-W/2),GS.pum).add(rbox(.1300,.0090,.0710,.0030,.012,2),M.gom,MX(0,.0053,0));
 // junta entre las dos partes, nervios del extremo bajo, tornillos y disco del extremo alto
 // (los nervios siguen el canto de la caja: bajan por la rampa y doblan por delante)
 {const T=[[-63.66,29],...CB.filter(p=>p[1]>29.5&&p[0]<-47),[-46,42.13]],N=T.map((p,i)=>{const a=T[Math.max(0,i-1)],b=T[Math.min(T.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(a[1]-b[1])/l,(b[0]-a[0])/l]}),f=d=>T.map((p,i)=>[p[0]+d*N[i][0],p[1]+d*N[i][1]]),G=extR([...f(.8),...f(-.7).reverse()],.0024,.0004,2);for(let i=0;i<5;i++)BOM.add(G,M.blk2,MX(0,0,-.0182+i*.0052))}
 const t=Math.atan2(18,93),q=mul(MX(.0300,.0562,0,0,0,t),MX(0,0,0));BOM.add(ring(.0140,.0168,-.0010,.0016,.0006,56),GS.pum,q);
 // el disco es el regulador: se gira, y una muesca dice dónde está
 {const g0=new THREE.Group();GP.add(g0);g0.applyMatrix4(q);g0.add(KBO);const b=new Body(KBO);b.add(lathe([[0,-.0010],[.0138,-.0010],[.0138,.0004],[.0118,.0013],[0,.0021]],.0008,56),GS.dis).add(rbox(.0016,.0010,.0070,.0003,.006),M.blk2,MX(0,.0016,-.0078));b.done();KBO.B=b;const z=new THREE.Mesh(new THREE.CylinderGeometry(.0165,.0165,.008,24),new THREE.MeshBasicMaterial({visible:false}));z.position.y=.003;z.userData={pick:true,k:'bom',noFit:true,noFis:true};g0.add(z);KBO.g0=g0}
 for(const s of[-1,1])tornC(BOM,mul(MX(.0040,.0270,s*(W/2+.0001)),MX(0,0,0,0,s>0?0:Math.PI),AZ),.0026,'cruz',M.nik,s*1.3);
 BOM.add(ring(.0040,.0072,-.0004,.0012,.0004,26),M.gom,mul(MX(-.0628,YSA,ZSA,0,0,Math.PI/2),MX(0,0,0))).add(lathe([[0,-.0020],[.0062,-.0020],[.0052,.0110],[.0030,.0130],[0,.0130]],.0006,22),M.pla,mul(MX(.0620,.0190,-.0120),AXX))}
BOM.done();

/* ================= tubo secador: plástico lechoso con cinco bulbos, relleno de algodón ================= */
const TSL=.1060,GT=new THREE.Group();SC.add(GT);const TSE=new Body(GT);{const P=[[.0028,0],[.0044,0],[.0044,.0100]],b=[[.0195,.0066],[.0350,.0084],[.0530,.0104],[.0710,.0084],[.0865,.0066]],nk=[.0058,.0066,.0066,.0058];b.forEach(([y,r],i)=>{P.push([r*.86,y-.0048],[r,y],[r*.86,y+.0048]);if(i<4)P.push([nk[i],(y+b[i+1][0])/2])});P.push([.0044,TSL-.0100],[.0044,TSL],[.0028,TSL]);const c=new THREE.CatmullRomCurve3(P.map(q=>V3(q[0],q[1],0)),false,'centripetal').getPoints(56).map(q=>[q.x,q.y]);TSE.add(lathe(c,.0001,32,{cell:.01}),GS.bul,MX(0,.0106,0,0,0,-Math.PI/2))}TSE.done(); // eje x, desde el origen, apoyado en la mesa

/* ================= barómetro aneroide, colgado en la pared ================= */
// Caja redonda de latón con su cristal, de 21 cm: se lee desde la vista de partida, sin acercarse. Escala de 900 a 1000 hPa, con una división por hectopascal: se dibuja en la propia superficie, nítida a cualquier distancia. Origen: el centro de la esfera, en la pared
const GBA=new THREE.Group();SC.add(GBA);cuelga(GBA);const BAE={R:.1000,p0:900,p1:1000,arc:300,z:.0330},BAH=new THREE.Group();GBA.add(BAH);BAH.position.z=BAE.z;
const NUM4='float num4(vec2 q,float k){float nd=k<999.5?3.:4.,x=q.x+nd*ADV*.5,i=floor(x/ADV),p=nd-1.-i,dv=p<.5?1.:(p<1.5?10.:(p<2.5?100.:1000.)),dg=mod(floor(k/dv+.001),10.);return step(0.,i)*step(i,nd-.5)*glyph(vec2(x-i*ADV,q.y),dg);}\n';
const BRO=new Body(BAH);{const R=BAE.R,H=BRO;H.add(lathe([[0,-.0325],[R*.90,-.0325],[R*1.00,-.0290],[R*1.045,-.0200],[R*1.045,.0010],[R*1.02,.0030],[R*.99,.0030],[R*.99,-.0010],[0,-.0010]],.0016,120,{cell:.02}),GS.lat,AZ).add(ring(R*.975,R*1.060,.0026,.0085,.0021,132),GS.lat,AZ);
 // anilla de la que cuelga, y su escarpia
 H.add(rbox(.0120,.0100,.0060,.0012,.006),GS.lat,MX(0,R*1.060+.0030,-.0140)).add(new THREE.TorusGeometry(.0080,.0015,10,40),GS.lat,MX(0,R*1.060+.0150,-.0140)).add(cyl(.0018,-.0330,-.0080,.0004,14),M.nik,ladoZ(0,R*1.060+.0208,0)).add(cyl(.0038,-.0085,-.0070,.0004,20),M.nik,ladoZ(0,R*1.060+.0208,0));
 H.add(cyl(R*.99,-.0012,-.0002,.0001,110),mat('#f8f7f1',.55,0,{cloud:.10,dust:0,id:'esf',uniforms:uD,head:GLSL_NUM+NUM4+TINTA,frag:`if(vON.z>.7){vec2 p=vOP.xy*1000.;float r=length(p),an=atan(p.x,p.y)*57.29578,v=(an+150.)/300.*100.,px=max(max(fwidth(p.x),fwidth(p.y)),1e-4),mu=300./100./57.29578*r,on=step(-.3,v)*step(v,100.3),x=v*mu,t=0.;
 float r1=73.0,m5=1.-step(.5,mod(floor(v+.5),5.)),m10=1.-step(.5,mod(floor(v+.5),10.)),L=mix(mix(5.8,8.8,m5),12.2,m10);t=rayT(x,mu,mix(mix(.27,.38,m5),.62,m10),px)*bor(r-r1+L,px)*bor(r1-r,px);t=tinta(t)*on;t=max(t,tinta(min(1.,.52/px)*box(abs(r-r1),max(.26,px*.5),px))*step(-.05,v)*step(v,100.05));
 float k=floor(v/10.+.5),aa=(k*10./100.*300.-150.)/57.29578,h=11.6;vec2 c=vec2(sin(aa),cos(aa))*85.4;float n=step(-.5,k)*step(k,10.5)*num4(vec2((p.x-c.x)/h,(p.y-c.y)/h+.5),900.+10.*k);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),max(t,n));}`}),AZ);
 rotulo(H,.0800,.0600,16,(x,w,h)=>{x.fillStyle='#17191c';TXT(x,'hPa',w/2,44.5,12.5,'center',700);x.fillStyle='#454b51';TXT(x,'BARÓMETRO',w/2,11,6.4,'center',700);TXT(x,'ANEROIDE',w/2,19.2,5.4,'center',600)},'ba',MX(0,-.0600,.00006));/* las unidades, donde no llega el contrapeso de la aguja */H.done()}
// aguja, negra y con contrapeso, y cristal
const AGU=new THREE.Group();BAH.add(AGU);AGU.position.z=.0018;const AGB=new Body(AGU);AGB.add(sheet([[-1.9,-24],[1.9,-24],[1.25,28],[.34,72.0],[-.34,72.0],[-1.25,28]],.0006,.0001),M.pla).add(cyl(.0062,-.0001,.0007,.0002,30),M.pla,ladoZ(0,-.0215,0)).add(cyl(.0048,-.0006,.0026,.0007,30),GS.lat,AZ);AGB.done();
wetMesh(BAH,new THREE.CircleGeometry(BAE.R*.985,84).translate(0,0,.0050),glassMat({a:.004,e:.08,p:3,k:.40}),4);
const baroAng=p=>(-BAE.arc/2+(p/100-BAE.p0)/(BAE.p1-BAE.p0)*BAE.arc)*DEG;

/* ================= cronómetro, en su sitio ================= */
const GCR=new THREE.Group();SC.add(GCR);const CRO=cronoA(GCR,MX());
// la balanza de bolsillo, en la que se pesa el cilindro
const BAL=balL(SC);BAL.g.userData.noFit=true;

/* ================= cada aparato en su sitio, y las gomas y los cables que los unen ================= */
// [x, z, giro]: o, matraz y soporte (el tubo, siempre en el origen); b, botella; p, bomba; t, tubo secador; c, cronómetro; k, calibre; w, balanza; a, barómetro, [x, y] en la pared; e, giro del tubo acodado; l, hacia qué lado sale la llave. Una disposición apaisada (S) y otra para el móvil en vertical (T)
const LAY={S:{o:[0,0,0],b:[-.2350,-.0500,10*DEG],e:47*DEG,l:1,p:[-.1220,-.2050,5*DEG],t:[-.3320,-.0520,-79*DEG],a:[-.1260,.3080],c:[.2300,.1420,-10*DEG],k:[-.0180,.1760,5*DEG],w:[.3230,.0240,-7*DEG]},
 // en el móvil, de pie, de frente, como en el portátil, y repartido a todo el ancho (el profesor, 31 dic 2026: «me gustaría que se viera de frente y te cabe perfectamente de frente»): la bomba a la izquierda, detrás de su goma; el calibre, la balanza y el cronómetro, delante; el barómetro y la lámina, encima
 T:{o:[0.0300,-0.0200,0],b:[-.1250,-.0200,10*DEG],e:47*DEG,l:1,p:[-.2350,-.1650,80*DEG],t:[-.2350,-.0070,-82*DEG],a:[.0010,.3740],c:[.1950,.1500,-8*DEG],k:[-.2000,.2150,6*DEG],w:[.0500,.2450,4*DEG]}};
const MLA=(L,k)=>MX(L[k][0],0,L[k][1],0,L[k][2]),PT=(m,x,y,z)=>{const v=V3(x,y,z).applyMatrix4(m);return [v.x,v.y,v.z]};
const CAB={},gr=GOMR+.0002,tz0=SCN.tbl.z0,RYT=-.150,RZT=tz0+.028,ENCM=mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'}),
 // cae: el cable pasa el canto de atrás de la mesa en x, cuelga y entra en una toma del propio mueble, en e: no se queda cortado en el aire. RYT: altura del centro de las tomas; RZT: la cara de atrás del mueble
 cae=(x,e)=>{const u=t=>x+(e-x)*t;return [[x,.0028,tz0+.0160],[x,.0014,tz0-.0030],[u(.05),-.0120,tz0-.0130],[u(.30),-.0400,tz0-.0145],[u(.75),-.0710,tz0-.0060],[e,-.0950,RZT-.0215],[e,RYT+.0300,RZT-.0200],[e,RYT+.0200,RZT-.0200]]},
 // la toma, con la clavija puesta. No da sombra en el cálculo de la luz, porque el mueble tiene muy pocos puntos y le saldría una mancha, ni cuenta para el encuadre
 tomaM=(par,x)=>{const g=new THREE.Group();g.userData.noFit=true;par.add(g);const T=new Body(g),q=z=>MX(x,RYT,RZT-z,0,Math.PI);T.add(rbox(.0700,.0800,.0090,.0030,.01,3),ENCM,q(.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),ENCM,mul(q(.0088),AZ)).add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(.0094),AZ)).add(lathe([[0,.0100],[.0062,.0100],[.0062,.0210],[.0046,.0330],[0,.0330]],.0010,20),M.pla,MX(x,RYT,RZT-.0200)).done();T.noda=true;for(const c of T.casters)c.raycast=()=>{}};
// puntos intermedios de cada goma (1, de la bomba al tubo secador; 2, de este a la botella; 3, de la válvula al matraz) y de los dos cables (4, el de la barrera; 5, el de la bomba)
const VIA={S:{1:[[-.2620,gr,-.1790],[-.3010,gr,-.1680],[-.3270,gr,-.1420],[-.3370,gr,-.1080]],
  2:[[-.3080,.0300,.1090],[-.3090,.0620,.1320],[-.3110,.1060,.1450],[-.3130,.1540,.1410],[-.3150,.2000,.1190],[-.3140,.2300,.0830]],
  3:[[-.1420,.0110,.0600],[-.1190,gr,.0860],[-.1080,gr,.1200],[-.1130,.0120,.1540],[-.1270,.0420,.1800],[-.1350,.0920,.1880],[-.1290,.1420,.1840],[-.1080,.1820,.1720],[-.0830,.1960,.1560]],
  4:[[.0600,.1300,-.1000],[.0640,.0980,-.1200],[.0680,.0660,-.1420],[.0700,.0360,-.1720],[.0700,.0120,-.2050],[.0680,.0028,-.2360],[.0660,.0028,-.2850],...cae(.0660,.0780)],5:[[-.0100,.0028,-.2360],[.0020,.0028,-.2800],...cae(.0040,-.0020)]},
 T:{1:[],
  2:[[-.2120,.0300,.1470],[-.2050,.0620,.1690],[-.2000,.1060,.1800],[-.1960,.1540,.1740],[-.1960,.2000,.1510],[-.2020,.2300,.1150]],
  3:[[-.0450,.0110,.0900],[-.0300,gr,.1180],[-.0340,.0120,.1480],[-.0480,.0420,.1700],[-.0560,.0920,.1760],[-.0520,.1420,.1720],[-.0320,.1820,.1600],[-.0120,.1960,.1450]],
  4:[[.0900,.1300,-.1200],[.0940,.0980,-.1400],[.0980,.0660,-.1620],[.1000,.0360,-.1920],[.1000,.0120,-.2170],[.0980,.0028,-.2480],[.0960,.0028,-.2850],...cae(0.0960,0.1080)],5:[[-.2090,.0028,-.2950],...cae(-.2120,-.2350)]}};
for(const k of['S','T']){const L=LAY[k],W=VIA[k],B=new Body(SC),O=CAB[k]={B,g:[]},o=MLA(L,'o'),b=MLA(L,'b'),p=MLA(L,'p'),t=MLA(L,'t'),e=mul(b,MX(0,0,0,0,L.e)),q3=v=>[v.x,v.y,v.z],eo=h=>q3(ELB.p.clone().addScaledVector(ELB.d,h).applyMatrix4(e)),v=h=>PT(b,L.l*h,YBO,ZVA),s=h=>q3(slAt(SLE+h).applyMatrix4(o)),
  // el tubo secador se recorre de su origen al otro extremo en S y al revés en T
  ts=h=>PT(t,L.l>0?h:TSL-h,.0106,0),y=YB-.0125,pl=(i,dx,dy,dz)=>PT(o,PLB[i]+dx,y+dy,ZPL+dz);
 if(L.l>0)O.g.push(goma(B,[PT(p,-.0560,YSA,ZSA),PT(p,-.0780,YSA,ZSA),PT(p,-.0900,YSA-.0010,ZSA),PT(p,-.1140,.0110,ZSA+.002),...W[1],PT(t,-.0280,.0080,0),PT(t,-.0080,.0106,0),PT(t,.0100,.0106,0)],GS.gom),goma(B,[PT(t,TSL-.0100,.0106,0),PT(t,TSL+.0080,.0106,0),PT(t,TSL+.0280,.0130,0),...W[2],eo(.0380),eo(.0190),eo(-.0160)],GS.gom));
 else O.g.push(goma(B,[PT(p,-.0560,YSA,ZSA),PT(p,-.0780,YSA,ZSA),PT(p,-.0880,YSA-.0010,ZSA),PT(p,-.1060,.0120,ZSA+.001),...W[1],PT(t,-.0080,.0106,0),PT(t,.0100,.0106,0)],GS.gom),goma(B,[PT(t,TSL-.0100,.0106,0),PT(t,TSL+.0080,.0106,0),...W[2],eo(.0380),eo(.0190),eo(-.0160)],GS.gom));
 O.g.push(goma(B,[v(VBR-.0130),v(VBR+.0060),v(VBR+.0240),...W[3],s(.0420),s(.0200),s(.0060),s(-.0170)],GS.gom,{f:[.0019,.0009]}));
 // cable de la barrera: dos hilos que se juntan en una funda
 const [J,J2]=W[4],n=V3(PLB[1]-PLB[0],0,0).transformDirection(o).multiplyScalar(.0011);for(const i of[0,1]){const g=i?1:-1;cableAt(B,[pl(i,0,-.0360,0),pl(i,i?.0006:-.0006,-.0570,-.001),pl(i,i?.0050:-.0040,-.0815,-.009),[J[0]+g*n.x,J[1],J[2]+g*n.z],[(J[0]+J2[0])/2+g*n.x*.5,(J[1]+J2[1])/2,(J[2]+J2[2])/2+g*n.z*.5]],M.cab,.0014)}
 cableAt(B,[[J[0],J[1]+.0040,J[2]],...W[4].slice(1)],M.cab,.0026);
 cableAt(B,[PT(p,.0730,.0190,-.0120),PT(p,.0860,.0170,-.0120),PT(p,.1050,.0040,-.0150),...W[5]],M.cab,.0026);for(const i of[4,5])tomaM(B.g,W[i][W[i].length-1][0]);B.done()}
// lo que se mueve: su sombra se calcula en cada fotograma
movil(CIL,KV,KBO,CAL);
/* ----- en la pared ----- */
const LMN=laminaOsc(muroG());
