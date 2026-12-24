/* ================= los diapasones ================= */
// Cada uno en su grupo: y = 0 es el fondo del arco que une las dos barras; las barras llegan hasta y = L. b: grosor de la barra en la dirección en que vibra (x); a: su otro lado; g: hueco entre las barras.
// Las barras se doblan en el propio material: uVb.x, desplazamiento de los extremos (m); uVb.y, L. Las dos van en sentidos opuestos
const VBS='{float u=clamp(position.y/uVb.y,0.,1.);transformed.x+=sign(position.x)*uVb.x*u*u*(6.-4.*u+u*u)/3.;}';
function mVib(hex,ro,me,o={}){const u={value:new THREE.Vector4(0,.1,0,0)},m=mat(hex,ro,me,o),f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.uniforms.uVb=u;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 uVb;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+VBS)};return {m,u}}
// yo: altura de la horquilla en V de los grandes, desde el fondo del arco hacia abajo; en los pequeños el arco tiene el mismo grosor que las barras
function horquilla(par,o){const {L,b,a,g,rs,ls,hex,ro,me,id,yo}=o,r=g/2,R=r+b,G=new THREE.Group();par.add(G);const S0=mVib(hex,ro,me,{cloud:.35,scr:.40,brush:o.brush,id:'di'+id}),B=new Body(G),s=new THREE.Shape(),n=30;
 if(yo){s.moveTo(-R,r);s.lineTo(-R,.0050);s.lineTo(-.0060,-yo);s.lineTo(.0060,-yo);s.lineTo(R,.0050);s.lineTo(R,r)}else for(let i=0;i<=n;i++){const t=Math.PI*(1+i/n);s[i?'lineTo':'moveTo'](R*Math.cos(t),r+R*Math.sin(t))}for(let i=n;i>=0;i--){const t=Math.PI*(1+i/n);s.lineTo(r*Math.cos(t),r+r*Math.sin(t))}s.closePath();
 B.add(crease(new THREE.ExtrudeGeometry(s,{depth:a-.0008,bevelEnabled:true,bevelThickness:.0004,bevelSize:.0004,bevelOffset:-.0004,bevelSegments:2}).translate(0,0,-a/2+.0004),32),S0.m);
 for(const k of[-1,1])B.add(rbox(b,L-r+.0012,a,.0004,.0055,1),S0.m,MX(k*(r+b/2),(L+r-.0012)/2,0));
 if(yo)B.add(lathe([[0,-yo-ls],[rs,-yo-ls],[rs,-yo-.0030],[rs*1.28,-yo-.0004],[rs*1.28,-yo+.0010],[0,-yo+.0010]],.0006,30),S0.m).add(cyl(.0019,-a/2-.00025,a/2+.00025,.0002,18),M.blk2,MX(0,-.0085,0,Math.PI/2));
 else B.add(lathe([[0,-b-ls],[rs,-b-ls],[rs,-b-.0100],[rs*1.55,-b-.0045],[rs*1.70,-b+.0012],[0,-b+.0012]],.0009,30),S0.m);B.done();
 // al vibrar deprisa se ve borroso: dos copias translúcidas en los extremos del movimiento
 const GH=[1,-1].map(k=>{const q=mVib(hex,ro,me,{transparent:true,opacity:.34,depthWrite:false,id:'dg'+id}),e=new THREE.Mesh(B.casters[0].geometry,q.m);e.userData.noFit=true;e.visible=false;e.renderOrder=4;G.add(e);q.u.value.y=L;return {e,u:q.u,k}});
 S0.u.value.y=L;return {G,B,o,u:S0.u,GH,r,R,set(A,sl){const v=!sl&&A>.00012;for(const h of GH){h.e.visible=v;h.u.value.x=h.k*A}S0.u.value.x=sl?A:0}}}
const NS=7,FS=[256,288,320,341.3,384,426.7,480],BS=.0040,KST=1.85*1.85*BS/Math.PI*Math.sqrt(193e9/(48*7800)),LS=FS.map(f=>Math.sqrt(KST/f));
const LAl=.1210,GF=new THREE.Group(),GP=new THREE.Group(),GG=new THREE.Group();SC.add(GF);GF.add(GP,GG); // GP: lo de los pequeños; GG: lo de los grandes
const DP=LS.map((L,i)=>horquilla(GP,{L,b:BS,a:.0062,g:.0090,rs:.0025,ls:.0390,hex:'#bcc0c5',ro:.13,me:.97,id:'p'}));
const DG=[0,1].map(i=>horquilla(GG,{L:LAl,b:.0080,a:.0120,g:.0160,rs:.0040,ls:.0205,yo:.0200,hex:'#d2d5d8',ro:.36,me:.90,brush:1,id:'g'}));
/* ================= soporte y base de los pequeños ================= */
const YS=.0680,YR=.0470,YB=.0440,XR=.146,ZR=-.062,DXR=.0270,WR=[];for(let i=0;i<NS;i++)WR.push(V3(XR+(i-3)*DXR,YR,ZR)); // YS, YR: altura del fondo del arco en el soporte y en la base
const SOP=new Body(GP);barrelBase(SOP,0,0,Math.PI*.80,YB,.0340);SOP.add(ring(.0026,.0064,.0280,.0450,.0005,30),M.nik);SOP.done();
const mMad=(h,id)=>mat(h,.46,0,{grain:.00002,gs:.05,scr:.25,cloud:.25,id:'md'+id,wood:{ax:'lti'.includes(id)?'z':'x',k:id==='t'?1.35:1.8,s:1.15}}),MA0=mMad('#c99a63','b');
const GBA=new THREE.Group();GP.add(GBA);const BAS=new Body(GBA);BAS.add(rbox(.2000,.0310,.0420,.0030,.010),MA0,MX(XR,.0165,ZR));for(const p of WR)BAS.add(ring(.0028,.0048,.0316,.0326,.0003,24),M.bra,MX(p.x,0,p.z)).add(cyl(.0029,.0316,.0322,.0001,18),M.blk2,MX(p.x,0,p.z));
for(const s of[-1,1])for(const z of[-1,1])BAS.add(cyl(.0060,.0001,.0015,.0004,18),M.gom,MX(XR+s*.086,0,ZR+z*.014));
BAS.add(new THREE.PlaneGeometry(.1980,.0160),mat('#ffffff',.6,0,{map:canvasTex(1980,160,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#2a1a0c';x.textAlign='center';x.textBaseline='middle';x.font='700 118px '+FONT;for(let i=0;i<NS;i++)x.fillText(String(i+1),w/2+(i-3)*270,h/2+8)}),transparent:true,depthWrite:false,nocast:true,id:'nb',order:3}),MX(XR,.0165,ZR+.02112));BAS.done();
/* ================= las dos cajas de resonancia ================= */
// Tablero de arriba claro y lados rojizos; un extremo abierto, hacia +z de la caja, y el otro cerrado. Van enfrentadas por la boca, como en la foto de la ficha: la A mira a +x y la B, a −x
const CW=.0880,CH=.0540,CL=.1800,CT=.0050,CY=.0050,XB=.2350,YG=CY+CH+.0480,mTop=mMad('#dfc596','t'),mLad=mMad('#a8474a','l'),mInt=mMad('#c9a878','i'),CAJ=[0,1].map(i=>{const g=new THREE.Group();GG.add(g);const B=new Body(g),y0=CY,y1=CY+CH;
 B.add(rbox(CW,CT,CL,.0010,.012),mTop,MX(0,y1-CT/2,0)).add(rbox(CW,CT,CL,.0010,.012),mInt,MX(0,y0+CT/2,0));for(const s of[-1,1])B.add(rbox(CT,CH-2*CT+.0006,CL-.0006,.0006,.012),mLad,MX(s*(CW/2-CT/2-.0002),(y0+y1)/2,0));B.add(rbox(CW-2*CT+.0004,CH-2*CT+.0004,CT,.0006,.012),mInt,MX(0,(y0+y1)/2,-CL/2+CT/2+.0004));
 for(const s of[-1,1])B.add(rbox(.0008,CH-2*CT-.0002,CL-.0060,.0002,.02),mInt,MX(s*(CW/2-CT-.0006),(y0+y1)/2,.0012));
 for(const s of[-1,1])for(const z of[-1,1])B.add(cyl(.0065,.0001,CY+.0004,.0008,18),M.gom,MX(s*(CW/2-.012),0,z*(CL/2-.014)));
 // taco torneado donde entra el pie
 B.add(lathe([[0,y1-.0004],[.0158,y1-.0004],[.0164,y1+.0034],[.0140,y1+.0062],[.0128,y1+.0120],[.0112,y1+.0180],[.0100,y1+.0215],[.0062,y1+.0235],[.0045,y1+.0235],[.0045,y1+.0225],[0,y1+.0225]],.0012,44),mMad('#b8763a','c'));
 // tapón redondo de madera, enrasado con el tablero
 B.add(cyl(.0095,y1-.0010,y1+.0002,.0001,40),mMad('#c9a468','q'),MX(0,0,.0560));
 B.done();const r=new THREE.Mesh(new THREE.PlaneGeometry(.0260,.0260).rotateX(-Math.PI/2),mat('#ffffff',.6,0,{map:canvasTex(260,260,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#4a2a12';x.textAlign='center';x.textBaseline='middle';x.font='700 210px '+FONT;x.fillText('AB'[i],w/2,h/2+10)}),transparent:true,depthWrite:false,nocast:true,id:'ab'+i,order:3}));r.renderOrder=3;r.userData.noFit=true;r.position.set(i?.0270:-.0270,y1+.0004,-.0680);g.add(r);return {g,B,r}});
/* ================= la pesa, en una barra del diapasón B ================= */
const PES=new THREE.Group();GG.add(PES);const PEB=new Body(PES),XPB=-(.0080+.0040);{const w=.0080,h=.0120;for(const s of[-1,1])PEB.add(rbox(.0030,h,.0180,.0007,.006),M.ano,MX(s*(w/2+.0016),0,0));for(const s of[-1,1])PEB.add(rbox(w+.0062,h,.0030,.0007,.006),M.ano,MX(0,0,s*.0076));PEB.add(cyl(.0018,-.0100,-.0040,.0002,14),M.nik,mul(MX(0,0,0,0,0,-Math.PI/2))).add(lathe([[0,-.0165],[.0046,-.0165],[.0050,-.0158],[.0050,-.0108],[.0046,-.0100],[0,-.0100]],.0005,44,{mod:KN(18,.06),r0:.0042}),M.nik,mul(MX(0,0,0,0,0,-Math.PI/2)))}PEB.done();
/* ================= la regla, de pie ================= */
// Graduada en milímetros y numerada en centímetros; el cero está abajo. RGG: grupo de la regla; su canto graduado, en x = 0
const LRG=160,RGG=new THREE.Group();SC.add(RGG);const RGB=new Body(RGG);RGB.add(rbox(.0240,(LRG+8)/1000,.0010,.0003,.012,1),mat('#f4f3ee',.46,0,{cloud:.12,scr:.10,id:'rgv',uniforms:uD,head:GLSL_NUM,frag:'{vec2 p=vec2(vOP.x*1000.,vOP.y*1000.),fw=max(fwidth(p),vec2(1e-4));if(vON.z>.7){float px=fw.y,n1=step(-.2,p.y)*step(p.y,'+LRG+'.2),t=0.,x=p.x;t=max(t,tick(p.y,1.,.085,px)*step(x,4.6));t=max(t,tick(p.y,5.,.095,px)*step(x,6.4));t=max(t,tick(p.y,10.,.12,px)*step(x,8.4));t*=n1;float k=floor(p.y/10.+.5);const float HS=5.6;float nk=step(.5,k)*step(k,'+(LRG/10)+'.5)*num(vec2((x-14.6)/HS,(p.y-10.*k)/HS+.5),k,dFdx(p)/HS,dFdy(p)/HS)*ver(HS,fw);float un=cm(vec2((x-11.8)/4.2,(p.y-1.2)/4.2))*ver(4.2,fw);float I=max(t,max(nk,un));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02),I);metalnessFactor*=1.-I;totalEmissiveRadiance+=diffuseColor.rgb*.34;}}'}),MX(.0120,LRG/2000,0)); // algo de luz propia: blanca también cuando le da la sombra
RGB.add(rbox(.0220,.0120,.0220,.0020,.008),M.pla,MX(.0112,-.0072,-.0060));RGB.done();const YRP=.0133; // de donde apoya el pie al cero
/* ================= sensor de sonido e interfaz ================= */
// Como los de la foto de la ficha: dos cajitas blancas. El sensor (el micrófono) mira hacia −z y el cable le sale por detrás; de la interfaz sale por −z el cable USB que va al ordenador
const mBla=mat('#e9eae7',.42,0,{grain:.000016,gs:.03,cloud:.16,scr:.18,id:'bla'}),mBe=mat('#cfcabb',.52,0,{grain:.000012,gs:.03,cloud:.14,id:'bei'}),mJun=mat('#8f9290',.6,0,{id:'jun'}),YEJ=.0118; // YEJ: altura del eje de las clavijas
const rotulo=(g,t,w,h,m,c,f)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h).rotateX(-Math.PI/2),mat('#ffffff',.6,0,{map:canvasTex(Math.round(w*12000),Math.round(h*12000),(x,W,H)=>{x.clearRect(0,0,W,H);x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.font='700 '+Math.round(H*f)+'px '+FONT;x.fillText(t,W/2,H/2+H*.04)}),transparent:true,depthWrite:false,nocast:true,id:'ro'+t,order:3}));q.applyMatrix4(m);q.renderOrder=3;q.userData.noFit=true;g.add(q);return q};
// clavija con el pasacables a anillos: entra hacia −z y el cable le sale por +z, a CLV
const CLV=.0270;function clavija(B,m,w=.0140,h=.0110){B.push(m);B.add(rbox(w,h,.0170,.0018,.006,2),mBe,MX(0,0,.0085)).add(lathe([[0,.0160],[.0040,.0160],[.0036,.0200],[.0029,CLV],[0,CLV]],.0006,22),mBe,MX(0,0,0,Math.PI/2));for(let i=0;i<4;i++)B.add(ring(.0024,.0043-.0003*i,.0184+.0020*i,.0195+.0020*i,.0003,22),mBe,MX(0,0,0,Math.PI/2));B.pop()}
const MIC=new THREE.Group();SC.add(MIC);const MIB=new Body(MIC),AXZ=MX(0,.0128,0,-Math.PI/2);{const y=.0118; // AXZ: el eje y de la pieza, hacia −z
 MIB.add(rbox(.0310,.0228,.0560,.0036,.010,3),mat('#e9eae7',.42,0,{grain:.000016,gs:.03,cloud:.16,scr:.18,id:'blj',frag:'{float d=abs(vOP.y-.0142);diffuseColor.rgb*=1.-.80*(1.-smoothstep(.00012,.00032,d));}'}),MX(0,y,0)); // la raya es la junta de las dos mitades de la caja
 MIB.add(lathe([[0,.0270],[.0096,.0270],[.0088,.0296],[.0082,.0300],[.0080,.0440],[.0068,.0460],[.0058,.0460],[.0058,.0448],[0,.0448]],.0006,40),mBla,AXZ).add(cyl(.0057,.0440,.0452,.0002,30),mat('#4a4d50',.6,.3,{id:'rej',frag:'{vec2 p=fract(vOP.xy*1000./1.5)-.5;diffuseColor.rgb*=1.-.85*(1.-smoothstep(.20,.32,length(p)));}'}),AXZ);
 MIB.add(rbox(.0180,.0140,.0050,.0012,.006),mBla,MX(0,YEJ,.0295))}MIB.done();
rotulo(MIC,'SONIDO',.0250,.0060,MX(0,.02325,-.0050,0,-Math.PI/2),'#c0302b',.86);
const ITF=new THREE.Group();SC.add(ITF);const ITB=new Body(ITF);{const y=.0120;ITB.add(rbox(.0330,.0232,.0560,.0036,.010,3),mBla,MX(0,y,0));for(const s of[-1,1])ITB.add(rbox(.0322,.0224,.0082,.0030,.010,3),mBla,MX(0,y,s*.0314)).add(rbox(.0170,.0130,.0022,.0006,.006),mJun,MX(0,YEJ,s*.0350));ITB.add(cyl(.0014,.0230,.0240,.0003,16),mat('#3fbf5a',.3,0,{id:'ledv'}),MX(.0095,0,-.0210))}ITB.done();
rotulo(ITF,'INTERFAZ USB',.0400,.0064,MX(-.0020,.02375,0,0,Math.PI/2),'#2c5f93',.80);
/* ================= el mazo de goma ================= */
// Origen, en el centro de la cabeza; el mango sale hacia −x; el eje de la cabeza es z
const MAZ=new THREE.Group();SC.add(MAZ);const MAB=new Body(MAZ),HMZ=.0065,LMZ=.200;MAB.add(lathe([[0,-HMZ],[.0118,-HMZ],[.0132,-HMZ+.0018],[.0132,HMZ-.0018],[.0118,HMZ],[0,HMZ]],.0014,44),M.gom,AZ).add(cyl(.0044,-HMZ-.0002,HMZ+.0002,.0004,20),M.nik,AZ).add(cyl(.0017,-.1160,-.0040,.0003,14),M.ste,mul(MX(0,0,0,0,0,-Math.PI/2)));
MAB.add(lathe([[0,-LMZ],[.0070,-LMZ],[.0098,-LMZ+.0060],[.0104,-LMZ+.0220],[.0080,-LMZ+.0560],[.0060,-LMZ+.0800],[.0050,-LMZ+.0880],[0,-LMZ+.0880]],.0020,36),mMad('#d9b06c','m'),mul(MX(0,0,0,0,0,-Math.PI/2)));MAB.done();
/* ================= el ordenador portátil ================= */
// Cuerpo de aluminio con el teclado y el panel táctil rehundidos en sus huecos; teclas españolas con su serigrafía; tapa con marco de cristal negro, cámara y goma; conectores a los lados
const PCW=.300,PCD=.206,PCT=.0125,LPT=new THREE.Group();SC.add(LPT);const LPB=new Body(LPT),mPC=mat('#b4b8bd',.36,.72,{grain:.000010,gs:.006,cloud:.05,scr:.16,dust:.012,id:'pcg',frag:'{float h=clamp((.0010/gW-.5)/1.2,0.,1.);if(h>0.){vec3 g=grd(210.,0.);diffuseColor.rgb*=1.+(g.x-.5)*.16*h;normal=incl(normal,g.yz*(.000012*h));}}'}),AT=.26; // AT: cuánto se inclina la pantalla hacia atrás
{const YT=PCT+.0020,U=.01862,KG=.0026,HX=.1376,HZ0=-.0766,HZ1=.0274,TX=.0530,TZ0=.0368,TZ1=.0946,
  mTc=mat('#1f2123',.50,0,{uv:true,grain:.000016,gs:.010,cloud:.10,scr:.06,dust:.045,id:'tcl',frag:'if(vON.y>.9){vec2 q=vUU-.5;float d=dot(q,q);normal=bumpN(normal,-vViewPosition,d*.00042);float o=(1.-smoothstep(.02,.22,d))*(.4+.9*texture2D(tN,vOP.xz*7.).g);roughnessFactor=clamp(roughnessFactor-.17*o,.24,1.);}'}),mCub=mat('#2a2c2f',.62,.1,{grain:.00001,gs:.02,dust:.20,id:'cub'});
 // cara de arriba con sus dos huecos: se quitan los triángulos que caen dentro
 const g=rbox(PCW,PCT,PCD,.0042,.0100,3).translate(0,PCT/2+.0020,0);{const p=g.attributes.position,n=g.attributes.normal,T=[];for(let i=0;i<p.count;i++)if(n.getY(i)>.999)T.push(i);const V=(k)=>[...new Set(T.map(i=>Math.round((k?p.getZ(i):p.getX(i))*1e6)))].sort((a,b)=>a-b),X=V(0),Z=V(1),mv=(A,v,k)=>{const q=A.reduce((a,b)=>Math.abs(b-v*1e6)<Math.abs(a-v*1e6)?b:a);for(const i of T)if(Math.round((k?p.getZ(i):p.getX(i))*1e6)===q)(k?p.setZ(i,v):p.setX(i,v));A[A.indexOf(q)]=v*1e6};
  for(const v of[-HX,HX,-TX,TX])mv(X,v,0);for(const v of[HZ0,HZ1,TZ0,TZ1])mv(Z,v,1);const I=[],a=g.index.array,S=new Set(T);for(let i=0;i<a.length;i+=3){const t=[a[i],a[i+1],a[i+2]];if(t.every(q=>S.has(q))){const x=t.reduce((s,q)=>s+p.getX(q),0)/3,z=t.reduce((s,q)=>s+p.getZ(q),0)/3;if((Math.abs(x)<HX&&z>HZ0&&z<HZ1)||(Math.abs(x)<TX&&z>TZ0&&z<TZ1))continue}I.push(...t)}g.setIndex(I)}LPB.add(g,mPC);
 const cubeta=(x,z0,z1,h,mt,nx,nz)=>{const d=z1-z0,zc=(z0+z1)/2;LPB.add(new THREE.PlaneGeometry(2*x,d,nx,nz).rotateX(-Math.PI/2),mt,MX(0,YT-h,zc));for(const s of[-1,1])LPB.add(new THREE.PlaneGeometry(2*x,h,nx,1),mPC,MX(0,YT-h/2,s>0?z0:z1,0,s>0?0:Math.PI)).add(new THREE.PlaneGeometry(d,h,nz,1),mPC,MX(s*x,YT-h/2,zc,0,-s*Math.PI/2))};
 cubeta(HX,HZ0,HZ1,.0021,mCub,60,26);cubeta(TX,TZ0,TZ1,.0006,mCub,8,6);
 LPB.add(rbox(2*TX-.0007,.0008,TZ1-TZ0-.0007,.0002,.010,1),mat('#a6aab0',.27,.55,{cloud:.07,scr:.12,dust:.03,id:'tap'}),MX(0,YT-.00052,(TZ0+TZ1)/2));
 // teclado español: [ancho, principal, arriba, AltGr]
 const K=[[.0095,-.0692,[[1,'Esc'],...Array.from({length:12},(_,i)=>[1,'F'+(i+1)]),[1.5,'Supr']]],
  [.0152,-.0543,[[1,'º','ª','\\'],[1,'1','!','|'],[1,'2','"','@'],[1,'3','·','#'],[1,'4','$','~'],[1,'5','%','€'],[1,'6','&','¬'],[1,'7','/'],[1,'8','('],[1,'9',')'],[1,'0','='],[1,"'",'?'],[1,'¡','¿'],[1.5,'⟵']]],
  [.0152,-.0365,[[1.5,'Tab'],...'QWERTYUIOP'.split('').map(c=>[1,c,'',c==='E'?'€':'']),[1,'`','^','['],[1,'+','*',']'],[1,'Intro']]],
  [.0152,-.0187,[[1.75,'Bloq Mayús'],...'ASDFGHJKLÑ'.split('').map(c=>[1,c]),[1,'´','¨','{'],[1,'Ç','','}'],[.75,'']]],
  [.0152,-.0009,[[1.25,'Mayús'],[1,'<','>'],...'ZXCVBNM'.split('').map(c=>[1,c]),[1,',',';'],[1,'.',':'],[1,'-','_'],[2.25,'Mayús']]],
  [.0152,.0169,[[1.25,'Ctrl'],[1,'Fn'],[1,'Inicio'],[1.25,'Alt'],[5,''],[1,'AltGr'],[1,'Ctrl'],[1,'◂'],[1,'▴▾'],[1,'▸']]]],LT=[];
 for(const [d,z,R] of K){let x=-7.25*U;for(const [w,...t] of R){const kw=w*U-KG,cx=x+w*U/2,yk=YT-.0021+.00118,h=.0022;if(t[0]==='▴▾')for(const s of[-1,1])LPB.add(rbox(kw,h,d/2-.0005,.0005,.03,1),mTc,MX(cx,yk,z+s*(d/4)));else LPB.add(rbox(kw,h,d,.0007,.03,1),mTc,MX(cx,yk,z));LT.push([cx,z,kw,d,w,t]);x+=w*U}}
 LPB.add(rbox(.75*U-KG,.0022,.0040,.0007,.03,1),mTc,MX(6.875*U,YT-.0021+.00118,(-.0365-.0187)/2)); // la tecla Intro ocupa dos filas
 {const Z0=-.0750,W=.272,H=.1010,k=8,t=canvasTex(W*1000*k,H*1000*k,(x)=>{x.clearRect(0,0,W*1000*k,H*1000*k);x.setTransform(k,0,0,k,W*500*k,-Z0*1000*k);x.fillStyle='#d9dcde';for(const [cx,z,kw,d,w,q] of LT){const X=cx*1000,Y=z*1000,a=kw*500,b=d*500,T=(s,px,py,f,al='left',g=500)=>{x.font=g+' '+f+'px '+FONT;x.textAlign=al;x.textBaseline='middle';x.fillText(s,px,py)};const [m,u,v]=q;
   if(m==='▴▾'){T('▴',X,Y-b/2,3,'center');T('▾',X,Y+b/2,3,'center')}else if(m.length>1&&m!=='⟵')T(m,d<.012?X:X-a+1.7,d<.012?Y:Y+(m==='Intro'?-b+3.2:b-3.2),d<.012?2.5:2.35,d<.012?'center':'left');else if(m==='◂'||m==='▸'||m==='⟵')T(m,X,Y,m==='⟵'?4.6:3,'center');else if(/[A-ZÑÇ]/.test(m)){T(m,X-a+2.6,Y-b+4.0,4.4)}else if(m){T(m,X-a+2.8,Y+b-3.6,3.7);if(u)T(u,X-a+2.8,Y-b+3.7,3.5)}if(v)T(v,X+a-2.6,Y+b-3.6,3.3,'right')}
   x.setTransform(1,0,0,1,0,0)});t.minFilter=THREE.LinearMipMapLinearFilter;
  LPB.add(new THREE.PlaneGeometry(W,H).rotateX(-Math.PI/2),mat('#ffffff',.55,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'leg',order:3}),MX(0,YT+.00024,Z0+H/2))}
 for(const x of[-3.75,-.75])LPB.add(rbox(.0036,.00016,.0005,.00007,.03,1),mTc,MX((x+(x<-1?-.0:0))*U+(x<-1?.25*U:.25*U),YT+.00026,-.0187+.0052)); // resaltes de la F y la J
 // rejilla del altavoz, detrás del teclado; botón de encendido
 LPB.add(new THREE.PlaneGeometry(.2050,.0070,40,2).rotateX(-Math.PI/2),mat('#b4b8bd',.36,.72,{id:'alt',nocast:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,frag:'{vec2 u=vOP.xz*1000./1.25;u.x+=.5*mod(floor(u.y),2.);vec2 p=fract(u)-.5;float px=max(fwidth(vOP.x),fwidth(vOP.z))*800.,d=1.-smoothstep(.24-px*.5,.24+px*.5,length(p));d=mix(d,.18,smoothstep(.5,1.1,px));diffuseColor.rgb*=1.-.93*d;metalnessFactor*=1.-d;roughnessFactor=mix(roughnessFactor,.9,d);}'}),MX(-.0200,YT+.00004,-.0852)).add(rbox(.0170,.0006,.0062,.0002,.02,1),mPC,MX(.1230,YT+.0001,-.0852));
 // etiqueta de inventario
 {const t=canvasTex(560,264,(x,w,h)=>{x.fillStyle='#f3f2ec';x.fillRect(0,0,w,h);x.fillStyle='#1d2124';x.textAlign='center';x.font='700 40px '+FONT;x.fillText('LABORATORIO DE FÍSICA',w/2,54,w-50);let X=52,s=7;while(X<w-60){s=(s*1103+377)%1009;const a=3+s%3*3;x.fillRect(X,82,a,104);X+=a+3+(s>>3)%3*3}x.font='600 44px '+FONT;x.fillText('N.º 0347',w/2,238)});LPB.add(rbox(.0350,.00012,.0165,.00005,.03,1),mat('#f3f2ec',.42,0,{id:'pgt'}),MX(.1080,YT+.00006,.0850,0,.03)).add(new THREE.PlaneGeometry(.0350,.0165).rotateX(-Math.PI/2),mat('#ffffff',.42,0,{map:t,nocast:true,cloud:.2,scr:.3,id:'inv',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),MX(.1080,YT+.00016,.0850,0,.03))}
 for(const s of[-1,1])for(const z of[-1,1])LPB.add(cyl(.0060,.0001,.0024,.0004,16),M.gom,MX(s*.130,0,z*.085));
 // muesca para abrir, testigos y conectores: los de USB, donde llega el cable en cada disposición
 LPB.add(rbox(.0560,.0030,.0016,.0007,.02),mCub,MX(0,YT-.0012,PCD/2-.0006));for(const [i,c] of[[0,'#dff3e4'],[1,'#e9e9e4']])LPB.add(cyl(.0007,-.0004,.0002,.0001,12),mat(c,.3,0,{id:'tst'+i,frag:i?'':'totalEmissiveRadiance+=vec3(.30,.75,.38);'}),MX(-.1180+i*.0050,YT-.0050,PCD/2,Math.PI/2));
 const px=PCW/2,usb=(s,z)=>{LPB.add(rbox(.0008,.0062,.0145,.0003,.02),M.nik,MX(s*(px-.0002),.0084,z)).add(rbox(.0008,.0050,.0131,.0002,.02),M.blk2,MX(s*(px-.0000),.0084,z)).add(rbox(.0008,.0017,.0112,.0002,.02),mat('#e6e8e8',.5,0,{id:'len'}),MX(s*(px+.0001),.0094,z))};usb(-1,.0600);usb(1,.0200);usb(-1,.0390);usb(1,-.0020);
 for(const [s,z] of[[-1,.0190],[1,-.0250]])LPB.add(rbox(.0008,.0033,.0092,.0004,.02),M.nik,MX(s*(px-.0002),.0084,z)).add(rbox(.0008,.0024,.0083,.0004,.02),M.blk2,MX(s*(px),.0084,z));
 LPB.add(ring(.0018,.0031,-.0006,.0003,.0002,26),M.blk2,MX(px,.0084,.0420,0,0,-Math.PI/2)).add(cyl(.0018,-.0006,.0001,.0001,18),M.blk2,MX(px,.0084,.0420,0,0,-Math.PI/2));
 for(let i=0;i<14;i++)LPB.add(rbox(.0008,.0060,.0018,.0003,.02),M.blk2,MX(-px+.0001,.0084,-.0850+i*.0040));
 // tapa: aluminio por detrás; por delante, marco de cristal negro con la junta de goma, la cámara y su testigo
 LPB.push(mul(MX(0,YT-.0020,-PCD/2+.0060),MX(0,0,0,-AT)));LPB.add(rbox(PCW,.2060,.0058,.0026,.014,3),mPC,MX(0,.1060,-.0030)).add(rbox(PCW-.0034,.2026,.0012,.0006,.03),M.gom,MX(0,.1060,.0002)).add(rbox(PCW-.0064,.1996,.0014,.0004,.014),mat('#08090a',.07,0,{cloud:.5,scr:.25,dust:0,id:'cri'}),MX(0,.1060,.0003));
 LPB.add(cyl(.0024,.0008,.0011,.0001,28),mat('#1a1c20',.2,.3,{id:'cam'}),mul(MX(0,.2013,0),AZ)).add(cyl(.0013,.0009,.0013,.0003,22),mat('#0a0c18',.03,0,{id:'cal'}),mul(MX(0,.2013,0),AZ)).add(cyl(.0005,.0008,.0011,.0001,10),mat('#d8dcd8',.3,0,{id:'cae'}),mul(MX(.0060,.2013,0),AZ));for(const x of[-.0140,.0140])LPB.add(cyl(.0004,.0008,.0011,.0001,8),M.blk2,mul(MX(x,.2013,0),AZ));
 // bisagras y rendija de ventilación
 for(const s of[-1,1])LPB.add(cyl(.0047,-.0230,.0230,.0008,26,{cell:.006}),mPC,MX(s*.0980,.0024,-.0020,0,0,Math.PI/2));LPB.add(cyl(.0040,-.0740,.0740,.0006,18),mCub,MX(0,.0024,-.0020,0,0,Math.PI/2));LPB.pop();LPB.done()}
const PW=1280,PH=800,PCC=document.createElement('canvas');PCC.width=PW;PCC.height=PH;const PCX=PCC.getContext('2d'),PCM=new THREE.CanvasTexture(PCC);PCM.encoding=THREE.sRGBEncoding;PCM.anisotropy=ANI;const PSC=dispMesh(LPT,.2840,.1775,dispMat(PCM),mul(MX(0,PCT,-PCD/2+.0060),MX(0,0,0,-AT),MX(0,.1080,.0012)));
// el cristal de la pantalla refleja la sala
{const q=wetMesh(LPT,new THREE.PlaneGeometry(.2930,.1990).applyMatrix4(mul(MX(0,PCT,-PCD/2+.0060),MX(0,0,0,-AT),MX(0,.1060,.0016))),glassMat({a:0,e:.45,p:4.2,k:.15}),3);q.raycast=()=>{};q.userData.noFis=true}
/* ================= dónde va cada cosa, y los cables ================= */
// LAY: una fila para la pantalla apaisada y otra para la vertical; en cada una, los diapasones pequeños y los grandes. g: grupo de los diapasones; r: cuánto está girado; d: ángulo de la línea que une las dos cajas, respecto a los diapasones; b: desplazamiento de la base de los pequeños; m: sensor, en la mesa y hacia dónde mira; i: interfaz y hacia dónde le sale el cable USB; pc: portátil; k: lado del portátil en el que se enchufa, y dónde
const LAY=[[{g:[-.215,0],b:[-.010,-.068],m:[-.129,.039,-.91,-.41],i:[-.030,.010,-.05,-1],pc:[.205,-.070,-.30],k:[-1,.060]},
  {g:[-.257,.060],r:.75,m:[-.1076,.048,-.6816,-.7317],i:[-.030,.010,-.05,-1],pc:[.205,-.070,-.30],k:[-1,.060]}],
 [{g:[.180,.020],b:[-.136,.345],m:[.0865,.005,.99,.15],i:[.0666,-.109,.6,-.8],pc:[-.075,-.240,.16],k:[1,.020]},
  {g:[.202,.150],r:0,d:Math.PI/2+.10,m:[.095,.0095,.97,.24],i:[.0666,-.109,.6,-.8],pc:[-.075,-.240,.16],k:[1,.020]}]];
// de un punto (x, z) del grupo de los diapasones a la mesa
const EN=(o,x,z)=>{const c=Math.cos(o.r||0),s=Math.sin(o.r||0);return [o.g[0]+x*c+z*s,o.g[1]-x*s+z*c]},PB=o=>[XB*Math.cos(o.d||0),-XB*Math.sin(o.d||0)],GIR=q=>Math.atan2(-q[2],-q[3]); // PB: la caja B, desde la A; GIR: giro con el que −z mira hacia (q2, q3)
const CABS=LAY.map(R=>R.map(o=>{const B=new Body(SC),mi=MX(o.m[0],0,o.m[1],0,GIR(o.m)),mf=MX(o.i[0],0,o.i[1],0,GIR(o.i)),[K,zk]=o.k,pc=mul(MX(o.pc[0],0,o.pc[1],0,o.pc[2]),MX(K*PCW/2,.0084,zk,0,K*Math.PI/2)),
  a=mul(mi,MX(0,YEJ,.0320)),b=mul(mf,MX(0,YEJ,.0361)),c=mul(mf,MX(0,YEJ,-.0361,0,Math.PI)),e=mul(pc,MX(0,0,.0006)),P=(m,n)=>{const p=q=>V3(0,0,CLV-.0010).applyMatrix4(q),d=q=>V3(0,0,1).transformDirection(q);cableAt(B,tendido(p(m),d(m),p(n),d(n)),mBe,.0018)};
 for(const m of[a,b,c])clavija(B,m);clavija(B,e,.0120,.0080);B.push(e);B.add(rbox(.0110,.0044,.0060,.0004,.006),M.nik,MX(0,0,-.0020));B.pop();P(a,b);P(c,e);B.done();B.g.visible=false;return B}));
/* ================= el aire de las cajas (solo a cámara lenta) ================= */
// Láminas de aire: junto a la pared del fondo no se mueven; en la boca, lo que más
const AIR=[0,1].map(i=>{const g=new THREE.Group();g.visible=false;g.userData.noFit=true;GG.add(g);const L=[],m=new THREE.MeshBasicMaterial({color:lin('#2b7fe0'),transparent:true,opacity:.11,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),e=new THREE.LineBasicMaterial({color:lin('#1f6fd0'),transparent:true,opacity:.55,toneMapped:false}),G=new THREE.PlaneGeometry(CW-2*CT-.004,CH-2*CT-.003),GE=new THREE.EdgesGeometry(G);
 for(let k=0;k<8;k++){const q=new THREE.Mesh(G,m);q.add(new THREE.LineSegments(GE,e));q.renderOrder=7;q.userData.s=(k+.4)/7.7;g.add(q);L.push(q)}
 return {g,set(d){for(const q of L){const s=q.userData.s;q.position.set(0,CY+CH/2,-CL/2+CT+.002+s*(CL-CT-.003)+d*Math.sin(s*Math.PI/2))}}}});
CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=.03;
// lo que se mueve: su sombra se calcula en cada fotograma
movil(MAZ,PES,CAL,...DP.map(d=>d.G));
// la mesa, sin manchas de sombra, y la luz de un día claro, como en las prácticas de Mecánica (mec_m2.js)
mesaLisa();revela({g:[1.028,1.012,1.007]});reflejoLigero();alcance();
