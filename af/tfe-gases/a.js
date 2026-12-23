/* ================= materiales de esta práctica ================= */
const GS={
 tap:mat('#a43c30',.55,0,{grain:.000020,gs:.012,cloud:.25,scr:.12,dust:.06,id:'tpn'}), // goma roja de los tapones
 man:mat('#b05a40',.56,0,{grain:.000024,gs:.012,cloud:.25,scr:.12,dust:.06,id:'mgn',uv:true,vhead:'uniform vec4 uTe;',vert:'transformed+=uTe.xyz*sin(3.14159*uv.x)*sin(6.2832*(uv.x*1.5-uTe.w));',uniforms:{uTe:{value:new THREE.Vector4()}}}), // manguera de goma: tiembla con un golpe en la mesa
 hil:mat('#8f8a84',.38,.80,{id:'hil'}),                                             // hilo de cromo-níquel
 caj:mat('#e6e5de',.46,0,{grain:.000020,gs:.016,cloud:.2,scr:.28,dust:.05,id:'cjb'}), // caja blanca del pulsador
 azm:mat('#1c7fb4',.40,0,{cloud:.15,id:'azm'}),
 est:mat('#d9dcdd',.42,0,{grain:.000020,gs:.014,cloud:.2,scr:.22,dust:.05,id:'est'}), // plástico de la estación
 niv:mat('#e9e2b4',.30,0,{cloud:.12,id:'niv'}),
 rjo:mat('#a12a30',.42,0,{cloud:.12,id:'crj'}),azu:mat('#2a589e',.42,0,{cloud:.12,id:'caz'}),ama:mat('#d9b21b',.44,0,{cloud:.12,id:'cam'})};
// el vidrio transparente toma poco color de lo que lo rodea
const NEU='o=mix(vec3(dot(o,vec3(.30,.59,.11))),o,.36)*vec3(.98,1.,1.015);r=mix(vec3(dot(r,vec3(.30,.59,.11))),r,.42);',GLV=o=>glassMat(Object.assign({frag:NEU},o)),VMZ=(o={})=>GLV(Object.assign({a:.020,e:.88,p:1.55,k:1.25},o)),VMB=(o={})=>GLV(Object.assign({a:.012,e:.66,p:1.8,k:.85,side:THREE.BackSide},o)),VID=(par,g,n,o)=>{wetMesh(par,g,VMB(o),n-1);return wetMesh(par,g,VMZ(o),n)},MV=movs(4);
const TZ=(x,y,z)=>mul(MX(x,y,z),AZ); // coloca un torneado con su eje hacia el visitante (z)

/* ================= la botella de 10 litros ================= */
// Origen: el centro de la base. El cuello de abajo mira hacia +z
const GB=new THREE.Group();SC.add(GB);const BOT=new Body(GB),RBO=.1095,YA=.0360,YK=.4130;
// cuello que sale de la pared, con su acuerdo: R, radio; f, lo que abre al llegar a la pared; z1, dónde acaba
const cuello=(R,f,z1,n=46)=>{const P=[],N=[],I=[],U=[],K=[[R+f,0,0],[R+f*.45,f*.16,.35],[R+f*.12,f*.5,.75],[R,f,1],[R,-1,1]],m=K.length;for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t);K.forEach(([r,h,q],j)=>{const x=r*c,w=Math.sqrt(RBO*RBO-x*x);P.push(x,YA+r*s,h<0?z1:w+h);const v=V3((1-q)*x/RBO+q*c,q*s,(1-q)*w/RBO).normalize();N.push(v.x,v.y,v.z);U.push(i/n,j/(m-1))})}
 for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
{const F=lathe([[0,.0032],[.0640,.0022],[.0965,.0004],[.1070,.0040],[RBO,.0150],[RBO,.2380],[.1010,.2570],[.0372,.3215],[.0305,.3330],[.0305,.3590],[.0362,.3660],[.0362,.3735],[.0282,.3745]],.0090,112,{cell:.016}),
  D=lathe([[0,.0066],[.0640,.0060],[.0960,.0060],[.1040,.0100],[.1063,.0190],[.1063,.2370],[.0985,.2540],[.0346,.3190],[.0266,.3330],[.0270,.3745]],.0080,96,{cell:.016}),
  L=lathe([[.0184,.1402],[.0216,.1398],[.0244,.1418],[.0244,.1452],[.0218,.1472],[.0184,.1472]],.0012,46,{cl:true}).applyMatrix4(TZ(0,YA,0)),
  B=lathe([[.0282,.3732],[.0340,.3732],[.0352,.3745],[.0340,.3752],[.0290,.3752]],.0005,64,{cl:true});
 const S=juntaG([F,cuello(.0216,.0060,.1420)]);
 wetMesh(GB,S,GLV({a:.010,e:.60,p:2.7,k:.75,side:THREE.BackSide}),0);
 wetMesh(GB,juntaG([D,cuello(.0184,.0010,.1460)]),GLV({a:.006,e:.52,p:3.2,k:.45,side:THREE.DoubleSide}),1);
 wetMesh(GB,S,GLV({a:.014,e:.82,p:2.7,k:1.1}),6);
 VID(GB,juntaG([L,B]),7)}
// lo impreso en el vidrio: el volumen y el recuadro mate para escribir
rotuloC(BOT,RBO+.00012,.0560,.0620,12,(x,w,h)=>{x.fillStyle='rgba(250,250,246,.86)';TXT(x,'10 L',w/2,12,11.5,'center',700);TXT(x,'Vidrio borosilicato 3.3',w/2,17.5,3.2,'center',600);x.fillStyle='rgba(248,248,242,.62)';x.beginPath();x.roundRect(8,23,w-16,34,2.5);x.fill()},'bot',MX(0,.1560,0,0,-.86));
/* ----- tapones ----- */
BOT.add(lathe([[0,.3440],[.0234,.3440],[.0284,.3905],[0,.3905]],.0016,52),GS.tap).add(lathe([[0,.1255],[.0166,.1255],[.0194,.1585],[0,.1585]],.0014,46),GS.tap,TZ(0,YA,0));
/* ----- los dos electrodos y, entre sus puntas, el filamento, enrollado en muelle ----- */
const YE=YA-.0034,XEL=.0085,ZEL=[-.0420,.0130],ZBO=.1800; // altura; separación (la mitad); puntas de dentro; boca de la hembrilla de fuera
[-1,1].forEach((s,i)=>{const m=TZ(s*XEL,YE,0),z=ZEL[i];BOT.add(cyl(.0020,z,.1660,.0005,18,{cell:.03}),M.nik,m).add(cyl(.0041,z-.0030,z+.0080,.0008,22),M.nik,m).add(cyl(.0015,.0030,.0085,.0003,14,{cell:.0008}),M.bra,MX(s*XEL,YE,z+.0025)).add(lathe([[0,.0075],[.0036,.0075],[.0036,.0112],[.0028,.0120],[0,.0120]],.0004,30,{mod:KN(14,.06),r0:.0034}),M.bra,MX(s*XEL,YE,z+.0025));
 BOT.add(lathe([[0,.1586],[.0052,.1586],[.0057,.1600],[.0057,ZBO-.0010],[.0052,ZBO],[0,ZBO]],.0005,28),M.pla,m);sockAt(BOT,MX(s*XEL,YE,ZBO-.0010),M.pla)});
const FIL=(()=>{const a=V3(-XEL,YE+.0060,ZEL[0]+.0025),b=V3(XEL,YE+.0060,ZEL[1]+.0025),v=b.clone().sub(a),L=v.length(),T=v.clone().normalize(),W=V3(0,1,0).cross(T).normalize(),H=T.clone().cross(W),n=18,N=n*14,P=[];for(let i=0;i<=N;i++){const u=i/N,k=sst(0,.06,u)*(1-sst(.94,1,u)),f=u*n*2*Math.PI,c=a.clone().addScaledVector(v,u);c.y-=.0060*4*u*(1-u)*(.8+.2*k);c.addScaledVector(W,.0034*k*Math.cos(f)).addScaledVector(H,.0034*k*Math.sin(f)-.0034*k*.2);P.push(c)}return new THREE.CatmullRomCurve3(P,false,'centripetal')})();
BOT.add(new THREE.TubeGeometry(FIL,560,.00017,5,false),GS.hil);
/* ----- grifo de paso del tapón de abajo, siempre cerrado: por él se cambia el gas ----- */
{const y=YA+.0132,z=.1790,T=[lathe([[0,.1500],[.0032,.1500],[.0032,.1735],[0,.1735]],.0004,18,{cell:.02}).applyMatrix4(TZ(0,y,0)),lathe([[.0014,.1845],[.0032,.1845],[.0032,.1990],[.0037,.2000],[.0032,.2010],[.0032,.2060],[.0036,.2070],[.0026,.2100],[.0014,.2100]],.0004,18,{cl:true}).applyMatrix4(TZ(0,y,0)),
  lathe([[0,-.0088],[.0056,-.0088],[.0064,-.0076],[.0064,.0074],[.0070,.0086],[0,.0086]],.0006,26).applyMatrix4(MX(0,y,z)),lathe([[0,.0080],[.0044,.0080],[.0036,.0120],[0,.0120]],.0005,22).applyMatrix4(MX(0,y,z)),rbox(.0190,.0120,.0042,.0020,.006,3).applyMatrix4(MX(0,y+.0172,z,0,.5))];
 VID(GB,juntaG(T),9)}
/* ----- llave de tres vías, en el tapón de arriba. Los brazos van según x: por el derecho, la manguera del manómetro; el izquierdo da al aire. El macho gira alrededor de z ----- */
const GK=new THREE.Group();GB.add(GK);GK.position.y=YK;const LAR=.0600;
{const X=(r,ri,a,b,q)=>lathe([[ri,a],[r,a],[r,b-.0016],[r+q,b-.0008],[r,b],[ri,b]],.0004,24,{cl:true,cell:.02}),R=MX(0,0,0,0,0,-Math.PI/2),L=MX(0,0,0,0,0,Math.PI/2),
  F=[X(.0040,.0020,.0095,LAR,.0004).applyMatrix4(R),X(.0040,.0020,.0095,LAR,.0004).applyMatrix4(L),lathe([[.0021,-.0790],[.0042,-.0790],[.0042,-.0094],[.0021,-.0094]],.0004,24,{cl:true,cell:.02}),lathe([[.0076,-.0150],[.0106,-.0150],[.0114,-.0138],[.0106,-.0122],[.0102,-.0105],[.0104,.0105],[.0108,.0122],[.0117,.0138],[.0109,.0150],[.0080,.0150]],.0008,42).applyMatrix4(AZ)];
 const S=juntaG(F);wetMesh(GK,S,GLV({a:.012,e:.70,p:2.1,k:.8,side:THREE.BackSide}),4);wetMesh(GK,S,GLV({a:.020,e:.86,p:1.9,k:1.15}),9)}
const GKY=new THREE.Group();GK.add(GKY);
{// macho de vidrio esmerilado, con la palanca plana; aro de goma que lo sujeta por detrás
 const p=lathe([[0,-.0186],[.0066,-.0186],[.0070,-.0150],[.0079,.0150],[.0072,.0176],[0,.0176]],.0006,34).applyMatrix4(AZ),h=new THREE.Shape();[[-3.8,0],[-4.6,5],[-12,9],[-14.6,14],[-13.4,19.5],[-9,21.5],[9,21.5],[13.4,19.5],[14.6,14],[12,9],[4.6,5],[3.8,0]].forEach((q,i)=>i?h.lineTo(mm(q[0]),mm(q[1])):h.moveTo(mm(q[0]),mm(q[1])));h.closePath();
 const pal=crease(new THREE.ExtrudeGeometry(h,{depth:.0036,bevelEnabled:true,bevelThickness:.0013,bevelSize:.0013,bevelOffset:-.0013,bevelSegments:4,curveSegments:8}).translate(0,0,-.0018),60).applyMatrix4(MX(0,0,.0168,Math.PI/2));
 wetMesh(GKY,p,GLV({a:.24,e:.70,p:1.7,k:.7,col:'#dfe9e6'}),5);VID(GKY,juntaG([pal]),11,{a:.10,e:.95,k:1.5})}
{const B=new Body(GK);B.add(new THREE.TorusGeometry(.0084,.0017,10,32),M.gom,MX(0,0,-.0172));B.done()}
BOT.done();

/* ================= el manómetro de tubo inclinado, en su trípode ================= */
// Bloque de metacrilato de 250 × 101 × 30 mm. A la izquierda, el depósito de aceite; de él sale el tubo, que sube 9,9°: 1 hPa son 68 mm de tubo. Origen: el eje del trípode, en la mesa
const GM=new THREE.Group();SC.add(GM);const MAN=new Body(GM),MW=.250,MH=.1010,MD=.030,YPL=.1320,TI=9.9*DEG,HPA=.068027,XBU=-.0975,RBU=.0200,YBU=YPL+.0310,YL0=YBU+.0010,X0=-.0650,SF=.1716,RT=.0020,XNR=.1070;
const TUB=mul(MX(X0,YL0,0,0,0,TI)),UT=V3(Math.cos(TI),Math.sin(TI),0),enT=(s,v=0,z=0)=>V3(s,v,z).applyMatrix4(TUB); // s: metros desde el cero, a lo largo del tubo
const GTR=new THREE.Group();GM.add(GTR);GTR.position.z=-.0040;{const B=new Body(GTR);tripode(B,0,0,Math.PI/2);B.done()}rodV(MAN,0,-.0040,.0240,YPL-.0300,.0050,MP.cro);
{// soporte de chapa negra: repisa, frente con la ventanilla del alcance, el pomo que fija la inclinación y el tornillo del otro lado
 const y0=YPL-.0520,z0=.0085,ho=(x,y,r)=>{const c=new THREE.Path();c.absarc(mm(x),mm(y),mm(r),0,2*Math.PI,true);return c},ran=new THREE.Path();ran.moveTo(mm(60),mm(8));ran.lineTo(mm(60),mm(20));ran.absarc(mm(63.2),mm(20),mm(3.2),Math.PI,0,true);ran.lineTo(mm(66.4),mm(8));ran.absarc(mm(63.2),mm(8),mm(3.2),0,-Math.PI,true);
 const f=[[-76,0],[76,0],[79,3],[79,51.6],[-79,51.6],[-79,3]];MAN.add(sheet(f,.0026,.0004,[ho(31,19,8.6),ho(44.5,34.5,6.6),ran]),M.las,MX(0,y0,z0)).add(rbox(.1580,.0026,.0270,.0006,.012),M.las,MX(0,YPL-.0015,-.0030)).add(rbox(.0240,.0310,.0194,.0016,.01),MP.pas,MX(0,YPL-.0178,-.0009));
 MAN.add(rbox(.0190,.0150,.0010,.0002,.01),GS.caj,MX(.0445,y0+.0345,z0-.0006));rotulo(MAN,.0132,.0132,18,(x,w,h)=>{x.fillStyle='#17191b';TXT(x,'2',w/2,6.4,5.6,'center',700);TXT(x,'hPa',w/2,10.6,3.8,'center',600)},'alc',MX(.0445,y0+.0345,z0+.0001));
 MAN.add(lathe([[0,.0026],[.0062,.0026],[.0100,.0034],[.0106,.0044],[.0106,.0120],[.0098,.0130],[0,.0130]],.0006,56,{mod:KN(26,.05),r0:.0103}),M.gry,TZ(.0632,y0+.0305,z0));tornC(MAN,TZ(-.0690,y0+.0360,z0+.0026),.0052,'ran',M.nik,.6);
 for(const x of[-.0500,.0500])MAN.add(cyl(.0021,YPL-.0030,YPL+.0150,.0005,16),M.nik,MX(x,0,0)).add(cyl(.0042,YPL-.0062,YPL-.0028,.0006,20),M.nik,MX(x,0,0))}
// bloque: caras, cantos y lo que va dentro
wetMesh(GM,rbox(MW,MH,MD,.0012,.05,1),GLV({a:.006,e:.40,p:2.0,k:.6,col:'#c9dfe8',side:THREE.BackSide}),0).position.set(0,YPL+MH/2,0);
wetMesh(GM,rbox(MW,MH,MD,.0012,.05,1),GLV({a:.008,e:.42,p:2.0,k:.85,col:'#c9dfe8'}),11).position.set(0,YPL+MH/2,0);
edgeBox(GM,MW-.0010,MH-.0010,MD-.0010,[0,YPL+MH/2,0],GLV({a:.16,e:.95,p:.8,k:1.2,col:'#b8ced6'}),.0010,10);
{// depósito y conductos taladrados en el bloque
 const c=[lathe([[RBU,-.0100],[RBU,.0100]],.0001,56,{cell:.05}).applyMatrix4(TZ(XBU,YBU,0)),lathe([[.0026,YBU+.0190],[.0026,YPL+MH-.0100]],.0001,20,{cell:.06}).applyMatrix4(MX(XBU,0,0)),lathe([[.0027,-.0132],[.0027,SF]],.0001,24,{cell:.06}).applyMatrix4(mul(TUB,AXX)),lathe([[.0026,YL0+SF*Math.sin(TI)-.0010],[.0026,YPL+MH-.0100]],.0001,20,{cell:.06}).applyMatrix4(MX(XNR,0,0))],S=juntaG(c);
 wetMesh(GM,S,GLV({a:.010,e:.62,p:1.7,k:.5,col:'#b9d2dc',side:THREE.BackSide}),1);wetMesh(GM,S,GLV({a:.010,e:.75,p:1.7,k:.95,col:'#b9d2dc'}),8);
 wetMesh(GM,juntaG([-.0100,.0100].map(z=>new THREE.TorusGeometry(RBU,.00045,8,60).translate(XBU,YBU,z))),VMZ({col:'#9fbfcd'}),7)}
// nivel de burbuja
{const x=-.0400,y=YPL+MH-.0190;MAN.add(rbox(.0480,.0260,.0150,.0010,.008),GS.niv,MX(x,y,-.0030)).add(rbox(.0300,.0100,.0006,.0002,.01),mat('#c9c08a',.45,0,{id:'nvh'}),MX(x,y,.0046));const v=lathe([[0,-.0130],[.0034,-.0130],[.0038,-.0110],[.0040,0],[.0038,.0110],[.0034,.0130],[0,.0130]],.0012,24).applyMatrix4(mul(MX(x,y,.0072),AXX));MAN.add(lathe([[0,-.0120],[.0028,-.0120],[.0032,0],[.0028,.0120],[0,.0120]],.0010,20),mat('#c6d84a',.12,0,{id:'nvl'}),mul(MX(x,y,.0072),AXX));
 wetMesh(GM,v,GLV({a:.02,e:.7,p:1.9}),12)}
const BUR=wetMesh(GM,new THREE.SphereGeometry(1,20,12).scale(.0042,.0013,.0017),GLV({a:.55,e:.9,p:1.4,k:1.2,col:'#eef3c0'}),13);BUR.position.set(-.0400,YPL+MH-.0190+.0018,.0088);
MAN.add(rbox(.0004,.0076,.0004,.0001,.01),M.blk2,MX(-.0458,YPL+MH-.0190,.0113)).add(rbox(.0004,.0076,.0004,.0001,.01),M.blk2,MX(-.0342,YPL+MH-.0190,.0113));
// boquillas de arriba y tornillo de limpieza del extremo del tubo
for(const x of[XBU,XNR])boquilla(MAN,MX(x,YPL+MH+.0040,0),.0230,.0032).add(cyl(.0066,YPL+MH-.0002,YPL+MH+.0046,.0005,6),M.nik,MX(x,0,0)).add(cyl(.0044,YPL+MH-.0110,YPL+MH-.0002,.0004,20,{cell:.0010}),M.bra,MX(x,0,0));
MAN.add(cyl(.0036,.0060,.0190,.0004,20,{cell:.0010}),M.bra,mul(MX(XNR,YL0+SF*Math.sin(TI)+.0020,0),AXX)).add(lathe([[0,.0184],[.0052,.0184],[.0056,.0194],[.0056,.0250],[.0048,.0260],[0,.0260]],.0005,40,{mod:KN(16,.06),r0:.0054}),M.bra,mul(MX(XNR,YL0+SF*Math.sin(TI)+.0020,0),AXX));
/* ----- la regleta con la escala: de 0 a 2 hPa, una raya cada 0,1 hPa. Se dibuja en la propia superficie, nítida a cualquier distancia ----- */
const ESA=.0757,ESB=.0046,REG=mat('#f4f3ec',.60,0,{cloud:.10,dust:0,id:'esg',uniforms:uD,head:GLSL_NUM,frag:`if(vON.z>.7){vec2 p=vec2(vOP.x+${ESA.toFixed(4)},vOP.y+${ESB.toFixed(4)})*1000.,fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),H=${(HPA*1000).toFixed(3)},on=step(-.3,p.x)*step(p.x,2.*H+.3)*step(3.0,p.y);
 float t=tick(p.x,H*.1,.17,px)*step(p.y,5.7)*clamp((H*.1/px-1.6)/1.4,0.,1.);t=max(t,tick(p.x,H*.5,.20,px)*step(p.y,7.0));t=max(t,tick(p.x,H,.24,px)*step(p.y,7.8));t*=on;
 // números: 0; 0,5; 1; 1,5; 2
 float k=floor(p.x/(H*.5)+.5),X=p.x-k*H*.5,h=4.1,e=floor(k*.5),m=mod(k,2.),v=(p.y-8.6)/h,n=0.;v=v<0.||v>1.?-1.:v;float ok=step(-.5,k)*step(k,4.5);
 if(m<.5)n=glyph(vec2((X+.3335*h)/h,v),e);else{float a=(X+.3335*h+.86)/h;n=max(glyph(vec2(a+.375,v),e),glyph(vec2(a-.375,v),5.));vec2 u=vec2(X+.12,p.y-8.6);float d=min(length(u-vec2(0.,.16))-.42,length((u-vec2(-.16,-.42))*vec2(1.25,.8))-.30);n=max(n,clamp(-d/px+.5,0.,1.));}
 n*=ok*clamp((h/px-3.)/3.,0.,1.);float I=max(t,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),I);}`});
{const g=new THREE.Group(),B=new Body(g);GM.add(g);g.applyMatrix4(mul(TUB,MX(ESA,ESB,-.0050)));B.add(rbox(.1724,.0220,.0012,.0003,.012),REG);B.done()}
rotulo(MAN,.0150,.0070,20,(x,w,h)=>{x.fillStyle='#16181b';TXT(x,'hPa',w/2,5.0,4.2,'center',700)},'hpa',mul(TUB,MX(.0172,.0102,-.0043)));
MAN.done();
/* ----- el aceite: rojo, en el depósito y en el tubo. uLv: altura a la que llega en el depósito ----- */
const uLv={value:YL0},ACE=mat('#8f0b10',.10,0,{id:'ace',nocast:true,uniforms:{uLv},dust:0,head:'uniform float uLv;',vhead:'',frag:'if(vOP.y>uLv)discard;{vec2 u=vOP.xy-vec2('+XBU.toFixed(5)+','+YBU.toFixed(5)+');float q=length(u)/'+RBU.toFixed(5)+',d=(uLv-vOP.y);diffuseColor.rgb*=mix(1.12,.50,smoothstep(.45,1.,q))*mix(1.,.72,smoothstep(0.,.018,d))*(1.+.55*(1.-smoothstep(0.,.0011,d)));}'}),AC2=mat('#8f0b10',.08,0,{id:'ac2',nocast:true,dust:0});
{const B=new Body(GM);B.add(lathe([[0,-.0094],[RBU-.0006,-.0094],[RBU-.0006,.0094],[0,.0094]],.0003,60,{cell:.004}),ACE,TZ(XBU,YBU,0));B.done()}
const GAS=new THREE.Group(),SUP=new Body(GAS);GM.add(GAS);SUP.add(rbox(2*(RBU-.0008),.0006,.0184,.0002,.004),AC2);SUP.done(); // superficie del aceite del depósito
const GCO=new THREE.Group(),COL=new Body(GCO);GM.add(GCO);GCO.applyMatrix4(mul(TUB,MX(-.0140,0,0)));COL.add(lathe([[0,0],[RT,0],[RT,1],[0,1]],.00001,24,{cell:.2}).applyMatrix4(AXX),AC2);COL.done();
const GME=new THREE.Group(),MEN=new Body(GME);GM.add(GME);GME.quaternion.setFromRotationMatrix(TUB);MEN.add(lathe([[0,-.0012],[RT,-.0012],[RT,.0000],[.0016,-.0003],[.0008,-.0009],[0,-.0010]],.00015,24,{cell:.001}).applyMatrix4(AXX),AC2);MEN.done(); // menisco
// pone el aceite a s metros del cero
const uSv=V3();function aceite(s){const L=Math.max(.0004,s+.0140),y=YL0-s*Math.PI*RT*RT/(2*RBU*.0188);uLv.value=y;GCO.scale.x=L;GME.position.copy(enT(s));const c=Math.sqrt(Math.max(1e-6,(RBU-.0006)**2-(y-YBU)**2));GAS.position.set(XBU,y-.0003,0);GAS.scale.x=c/(RBU-.0008)}

/* ================= contador digital de cuatro cifras ================= */
// Como el de la foto. Origen: el borde de abajo del frente, en el centro
const CK={W:.210,H:.160,D:.200,y0:.0062,jx:[.0365,.0555],jy:[.0545,.0355]},CTD=new Disp(620,230,(x,w,h,s)=>{x.fillStyle='#1a0504';x.fillRect(0,0,w,h);const k=3.35,W=seg7W(s)*k;seg7Text(x,(w-W)/2+4,(h-52*k)/2,s,k,'#ff3b20','rgba(255,70,40,.085)')});
function contadorG(par){const B=new Body(par),{W,H,D,y0,jx,jy}=CK,P=(x,y,z=.0017)=>MX(x,y,z);B.push(MX(0,y0,0));cajaPH(B,W,H,D,[-1,1]);espaldaPH(B,W,H,D,.0500,.0560,['Contador digital','230 V ~  50/60 Hz','Fusible  T 0,5 A','30 VA'],'cn');for(const s of[-1,1])for(const z of[-.024,-D+.026])B.add(cyl(.0080,-y0+.0001,.0012,.0010,22),M.gom,MX(s*(W/2-.034),0,z));
 B.add(rbox(.0820,.0350,.0018,.0007,.012),GS.azm,P(-.0400,.1120)).add(rbox(.0756,.0290,.0014,.0005,.012),M.pla,P(-.0400,.1120,.0024));
 for(const [x,y] of[[-.0672,.0772],[-.0496,.0772],[-.0320,.0772],[.0060,.0840],[.0238,.0840],[.0416,.0840],[.0720,.0840]])botonPH(B,P(x,y),.0052);ledAt(B,P(-.0672,.0868),LEDO,.0011);
 for(let i=0;i<5;i++)ledAt(B,P(.0060,.1340-i*.0066),i===1?LEDR:LEDO,.0012);for(let i=0;i<4;i++)ledAt(B,P(.0238,.1274-i*.0066),i===1?LEDR:LEDO,.0012);for(let i=0;i<5;i++)ledAt(B,P(.0416,.1340-i*.0066),i===2?LEDR:LEDO,.0012);
 for(let i=0;i<4;i++)B.add(rbox(.0120,.0016,.0008,.0003,.01),M.pla,P(.0720,.1350-i*.0040,.0019));
 bncAt(B,P(-.0660,.0440));sockAt(B,P(-.0470,.0535),M.red);sockAt(B,P(-.0470,.0345),M.blu);for(const x of[...jx,.0780])jy.forEach((y,i)=>sockAt(B,P(x,y),i?M.blu:M.red));
 rotulo(B,W-.020,H-.024,9,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h-(v-12);x.textBaseline='alphabetic';x.fillStyle='#cfe3ec';for(const [a,b,c,d] of[[4.0,100,4,12],[21.8,100,4,12],[39.6,100,4,12],[63.4,140,17.2,65],[28.2,61.5,36.2,32],[69.2,61.5,17.6,32]]){x.beginPath();x.roundRect(X(a),Y(b),c,d,1);x.fill()}
  x.fillStyle=x.strokeStyle='#22262b';TXT(x,'CONTADOR DIGITAL',X(-79),Y(137.4),4.6,'left',700);
  ['ms','s','Hz','kHz','m/s'].forEach((t,i)=>TXT(x,t,X(8.4),Y(133-i*6.6),2.9,'left',600));['Cuenta','Tiempo','Frec.','Veloc.'].forEach((t,i)=>TXT(x,t,X(26.2),Y(126.4-i*6.6),2.9,'left',600));
  x.lineWidth=.42;for(let i=0;i<5;i++){const a=X(45),b=Y(133-i*6.6);x.beginPath();[[[0,0],[2,0],[2,-2.6],[5,-2.6]],[[0,-2.6],[2,-2.6],[2,0],[5,0]],[[0,0],[1.4,0],[1.4,-2.6],[4.2,-2.6],[4.2,0],[5.6,0]],[[0,-2.6],[1.4,-2.6],[1.4,0],[4.2,0],[4.2,-2.6],[5.6,-2.6]],[[0,0],[1,0],[1,-2.6],[2.2,-2.6],[2.2,0],[3.6,0],[3.6,-2.6],[4.8,-2.6],[4.8,0],[5.8,0]]][i].forEach((q,j)=>j?x.lineTo(a+q[0],b+q[1]):x.moveTo(a+q[0],b+q[1]));x.stroke()}
  [['Inicio',-67.2],['Paro',-49.6],['Cero',-32]].forEach(([t,a])=>TXT(x,t,X(a),Y(67.4),3.1,'center',600));[['Unidad',6],['Función',23.8],['Disparo',41.6]].forEach(([t,a])=>TXT(x,t,X(a),Y(74.4),3.1,'center',600));TXT(x,'Entrada',X(-47),Y(43),3.0,'center',600);
  TXT(x,'Inicio',X(jx[0]*1000),Y(43),3.0,'center',700);TXT(x,'Paro',X(jx[1]*1000),Y(43),3.0,'center',700);TXT(x,'5 V / 1 A',X(78),Y(43),2.9,'center',600);
  x.beginPath();x.moveTo(X(68.4),Y(100));x.lineTo(X(70.4),Y(100));x.lineTo(X(73.6),Y(103));x.lineTo(X(73.6),Y(93));x.lineTo(X(70.4),Y(96));x.lineTo(X(68.4),Y(96));x.closePath();x.stroke();for(const r of[2.2,4]){x.beginPath();x.arc(X(73.8),Y(98),r,-.9,.9);x.stroke()}},'ct',MX(0,.0800,.00195));
 B.pop();B.done();const O={B};O.d=dispMesh(par,.0730,.0271,dispMat(CTD.t),MX(-.0400,y0+.1120,.0052));O.d.userData.noFit=true;O.J=(i,j)=>MX(jx[i],y0+jy[j],.0017+.0014);return O}

/* ================= estación meteorológica de sobremesa: presión y temperatura del laboratorio ================= */
const EMD=new Disp(760,330,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c3cbb6');g.addColorStop(1,'#b0baa0');x.fillStyle=g;x.fillRect(0,0,w,h);const [p,t]=s.split('|');x.fillStyle=lcdInk;x.textBaseline='alphabetic';TXT(x,'PRESIÓN',26,44,30,'left',700);TXT(x,'TEMPERATURA',404,44,30,'left',700);let k=2.95,W=seg7W(p)*k;seg7Text(x,20,84,p,k,lcdInk,lcdOff);TXT(x,'hPa',20+W/2,300,52,'center',700);k=2.55;W=seg7W(t)*k;seg7Text(x,398,84,t,k,lcdInk,lcdOff);TXT(x,'°C',398+W/2,300,52,'center',700);x.fillRect(378,20,3,h-40)});
function estacion(par){const B=new Body(par),W=.1300,H=.0800,D=.0200,T=mul(MX(0,.0001+(D-.0060)*Math.sin(.22)+.0060*(1-Math.cos(.22)),0),MX(0,0,0,-.22)),O={B};B.push(T);B.add(rbox(W,H,D,.0060,.010,4),GS.est,MX(0,H/2,-D/2)).add(rbox(W-.0140,.0520,.0016,.0010,.010),M.pla,MX(0,.0470,.0004));for(let i=0;i<4;i++)B.add(rbox(.0130,.0052,.0018,.0009,.006),M.gry,MX(-.0390+i*.0260,.0120,.0006));
 rotulo(B,W-.014,.0080,12,(x,w,h)=>{x.fillStyle='#33393e';x.textBaseline='alphabetic';['MODO','MÁX / MÍN','UNIDAD','LUZ'].forEach((t,i)=>TXT(x,t,w/2-39+26*i,5.6,2.6,'center',600))},'em',MX(0,.0180,.00022));
 B.add(rbox(.0560,.0380,.0010,.0004,.01),M.pla,MX(0,.0440,-D-.0002));for(const s of[-1,1])tornC(B,mul(MX(s*.0500,.0640,-D),MX(0,0,0,0,Math.PI),AZ),.0022,'cruz',M.nik,s);B.pop();
 const a=V3(0,.0500,-D).applyMatrix4(T),b=V3(0,.0014,a.z-.0240),v=b.clone().sub(a),L=v.length();v.normalize();B.add(rbox(.0400,L,.0026,.0010,.012),GS.est,new THREE.Matrix4().makeBasis(V3(1,0,0),v.clone().negate(),V3().crossVectors(V3(1,0,0),v.clone().negate())).setPosition(a.clone().add(b).multiplyScalar(.5)));B.done();
 O.d=dispMesh(par,.1100,.0478,dispMat(EMD.t),mul(T,MX(0,.0470,.0022)));O.d.userData.noFit=true;O.T=T;return O}

/* ================= pulsador de dos vías, en su caja ================= */
// Contactos: c, el común; a, el que se cierra al pulsar; b, el que está cerrado en reposo
const PK={W:.0980,H:.0300,D:.0660,c:[-.0320,-.0180],b:[.0340,-.0180],a:[.0340,.0160],p:[-.0250,.0130]};
function pulsadorG(par){const B=new Body(par),{W,H,D}=PK;B.add(rbox(W,H-.0006,D,.0022,.012,3),GS.caj,MX(0,H/2+.0003,0));for(const s of[-1,1])for(const t of[-1,1])B.add(cyl(.0045,0,.0010,.0003,16),M.gom,MX(s*(W/2-.009),0,t*(D/2-.009)));
 for(const k of['a','b','c'])sockAt(B,MX(PK[k][0],H-.0001,PK[k][1],-Math.PI/2),M.pla);B.add(ring(.0082,.0100,H-.0002,H+.0014,.0005,36),M.gry,MX(PK.p[0],0,PK.p[1]));
 rotulo(B,W-.004,D-.004,11,(x,w,h)=>{const X=v=>w/2+v*1000,Y=v=>h/2+v*1000;x.strokeStyle=x.fillStyle='#17191b';x.lineWidth=1.1;x.lineCap='butt';const l=(...q)=>{x.beginPath();q.forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.stroke()},[c,b,a]=[PK.c,PK.b,PK.a];l([c[0]+.0075,c[1]],[-.0100,c[1]]);l([-.0100,c[1]],[.0100,b[1]+.0028]);l([.0100,b[1]],[b[0]-.0075,b[1]]);l([a[0]-.0075,a[1]],[.0060,a[1]],[.0060,-.0050]);x.beginPath();x.moveTo(X(.0060),Y(-.0085));x.lineTo(X(.0040),Y(-.0040));x.lineTo(X(.0080),Y(-.0040));x.fill();
  TXT(x,'PULSADOR',X(-.0250),Y(.0275),3.4,'center',700)},'pu',MX(0,H+.00012,0,-Math.PI/2));
 rotulo(B,.0480,.0100,11,(x,w,h)=>{x.fillStyle='#3a3f44';TXT(x,'máx. 50 V   2 A',w/2,6.4,3.4,'center',600)},'pv',MX(0,H*.5,D/2+.00016));B.done();
 const g=new THREE.Group();par.add(g);const Q=new Body(g);Q.add(lathe([[0,-.0060],[.0078,-.0060],[.0078,.0052],[.0070,.0064],[0,.0060]],.0010,40),M.pla);Q.done();g.position.set(PK.p[0],H,PK.p[1]);return {B,g,Q,J:k=>MX(PK[k][0],H+.0017,PK[k][1],-Math.PI/2)}}

/* ================= los aparatos, cada uno en su sitio ================= */
const GF=new THREE.Group(),GN=new THREE.Group(),GE=new THREE.Group(),GP=new THREE.Group(),GA=new THREE.Group(),GV=new THREE.Group();SC.add(GF,GN,GE,GP,GA,GV); // fuente, contador, estación, pulsador, amperímetro y voltímetro
const YCN=FBK.y0+FBK.H,YES=YCN+CK.y0+CK.H-.0002,PGA=pgd(),PGV=PGD;
const FUE=fuenteB(GF,MV,0),CNT=contadorG(GN),EST=estacion(GE),PUL=pulsadorG(GP),AMP=polimG(GA,9,'t',PGA),VOL=polimG(GV,3,'t',PGV);enchufeM(2);
// [x, z, giro] de cada cosa, en apaisado (S) y en vertical (T). b: botella; k: hacia dónde va el brazo de la manguera; m: manómetro; mt: giro de su trípode; t: fuente, contador y estación; i: pulsador; a, v: amperímetro y voltímetro
const LAY={S:{b:[-.022,-.170,20*DEG],k:-.10,m:[.225,-.155,0],mt:0,t:[-.262,0,0],i:[-.045,.082,0],a:[.158,.082,0],v:[.260,.082,0]},T:{b:[-.118,-.260,22*DEG],k:-1.1,m:[.110,.045,0],mt:Math.PI,t:[.118,-.100,0],i:[.036,.182,0],a:[-.088,.145,0],v:[-.183,.145,0]}};
const MLA=(L,k)=>MX(L[k][0],0,L[k][1],0,L[k][2]);
/* ----- clavija con el cable a un lado y otra hembrilla encima, para apilar dos: el eje z sale del panel y el cable, hacia −y. CLH: de su pie a la hembrilla de encima ----- */
const CLH=.0284,G_CLL=juntaG([lathe([[0,.0002],[.0054,.0002],[.0057,.0012],[.0057,.0045],[0,.0045]],.0005,22).applyMatrix4(AZ),rbox(.0112,.0146,.0226,.0032,.008,3).translate(0,0,.0154),lathe([[0,-.004],[.0040,-.004],[.0035,.0056],[.0026,.0130],[0,.0130]],.0006,18).applyMatrix4(MX(0,-.0065,.0170,150*DEG))]);
const clavL=(B,m,mt)=>{B.add(G_CLL,mt,m);sockAt(B,mul(m,MX(0,0,CLH-.0018)),mt)},rol=(m,f)=>mul(m,MX(0,0,0,0,0,f)),EN=(m,x,y,z)=>{const v=V3(x,y,z).applyMatrix4(m);return [v.x,v.y,v.z]};
// por dónde sale el cable: de una clavija normal (axial) y de una lateral
const sA=m=>[EN(m,0,0,PLUGL-.002),EN(m,0,0,PLUGL+.0075)],sL=m=>[EN(m,0,-.0160,.0225),EN(m,0,-.0262,.0284)],inv=L=>L.slice().reverse();
/* ================= cables y manguera, en cada disposición ================= */
// Rojo: del polo positivo al filamento y al voltímetro. Azul: del filamento al amperímetro, al pulsador y al polo negativo, y el común del voltímetro. Amarillo: del pulsador al contador
const CAB={};for(const k of['S','T']){const L=LAY[k],S=k==='S',B=new Body(SC),O=CAB[k]={B,cu:[]},r=.0017,R=GS.rjo,A=GS.azu,Y=GS.ama,F=MLA(L,'t'),C=mul(F,MX(0,YCN,0)),G=MLA(L,'b'),I=MLA(L,'i'),MA=MLA(L,'a'),MV_=MLA(L,'v'),q=(...a)=>a.map(p=>p.length===2?[p[0],r+.0002,p[1]]:p);
 const Jp=mul(F,FUE.J(2)),Jn=mul(F,FUE.J(0)),Ma=mul(MA,AMP.J(1)),Mc=mul(MA,AMP.J(3)),Va=mul(MV_,VOL.J(2)),Vc=mul(MV_,VOL.J(3)),Er=mul(G,MX((S?-1:1)*XEL,YE,ZBO+.0008)),El=mul(G,MX((S?1:-1)*XEL,YE,ZBO+.0008)),sube=m=>mul(m,MX(0,0,CLH)),
  Er1=rol(Er,S?-Math.PI/2:Math.PI/2),El1=rol(El,S?Math.PI/2:0),Pa=rol(mul(I,PUL.J('a')),S?Math.PI/2:0),Pc=rol(mul(I,PUL.J('c')),S?-Math.PI/2:Math.PI),Pb=mul(I,PUL.J('b')),Cs=mul(C,CNT.J(0,0)),Cp=mul(C,CNT.J(1,0)),Cg=mul(C,CNT.J(1,1));
 for(const [m,t] of[[Jp,R],[Jn,A],[Ma,A],[Mc,A],[Va,R],[Vc,A],[sube(Er),R],[sube(El),A],[sube(Pa),Y],[sube(Pc),Y],[Pb,Y],[Cs,Y],[Cp,Y],[Cg,Y]])plugAt(B,m,t);for(const [m,t] of[[Er1,R],[El1,A],[Pa,A],[Pc,A]])clavL(B,m,t);
 const pon=(p,t,s,cor)=>{const c=relaja(new PathM(p,r+.0001),r,{s}),l=c.getLength();B.add(new THREE.TubeGeometry(c,Math.min(420,Math.round(l/.0034)),r,10,false),t);if(cor!==undefined)O.cu[cor]=c};
 const W=S?{
  1:[[-.268,.024,.074],[-.252,.008,.082],[-.220,.074],[-.170,.044],[-.110,.020],[-.050,.012],[-.006,.0060,.018]],
  2:[[.092,.026,.040],[.106,.008,.066],[.114,.110],[.128,.156],[.1450,.0100,.174]],
  3:[[.1865,.0300,.158],[.178,.0110,.184],[.150,.0105,.204],[.112,.0085,.206],[.082,.0045,.192],[.068,.0070,.166],[.058,.0220,.136],[.045,.0440,.114],[.030,.0580,.104]],
  4:[[-.118,.0590,.065],[-.134,.0450,.070],[-.147,.0230,.080],[-.162,.0060,.094],[-.206,.120],[-.262,.128],[-.306,.0040,.112],[-.3180,.0170,.090]],
  5:[[.064,.0210,.092],[.072,.0040,.118],[.090,.164],[.130,.220],[.190,.236],[.244,.218],[.2670,.0080,.186]],
  6:[[.082,.0210,.084],[.091,.0040,.106],[.108,.154],[.146,.200],[.206,.216],[.262,.204],[.2860,.0080,.180]],
  7:[[-.2160,.206,.066],[-.186,.194,.088],[-.146,.160,.110],[-.096,.128,.122],[-.044,.132,.114],[-.0160,.128,.102]],
  8:[[-.1970,.206,.060],[-.172,.186,.074],[-.128,.130,.084],[-.072,.092,.080],[-.032,.094,.070],[-.0140,.092,.064]],
  9:[[-.1990,.188,.060],[-.180,.176,.074],[-.150,.144,.084],[-.116,.126,.078],[-.090,.131,.069],[-.0790,.124,.065]]}:{
  1:[[.0990,.0250,-.030],[.0880,.0090,-.019],[.066,.0022,-.024],[.040,-.044],[.018,.0070,-.066],[.0020,.0260,-.079]],
  2:[[-.0420,.0040,-.044],[-.036,-.020],[-.031,.030],[-.031,.100],[-.042,.168],[-.072,.211],[-.0930,.0070,.221]],
  3:[[-.0560,.0300,.221],[-.040,.0130,.246],[-.008,.0090,.268],[.032,.0060,.282],[.060,.0120,.278],[.0690,.0320,.264],[.0700,.0530,.246]],
  4:[[.0620,.0250,-.028],[.0600,.0090,-.012],[.052,.014],[.043,.050],[.028,.0040,.084],[.0150,.0230,.101],[.0070,.0460,.114],[.0040,.0590,.127]],
  5:[[-.0110,.0210,-.010],[-.0100,.0050,.012],[-.0110,.070],[-.0180,.140],[-.036,.200],[-.078,.247],[-.130,.257],[-.1640,.0060,.241],[-.1730,.0200,.221]],
  6:[[-.0270,.0210,-.004],[-.0220,.0050,.022],[-.0210,.080],[-.0300,.150],[-.052,.204],[-.090,.233],[-.128,.237],[-.1500,.0080,.225]],
  7:[[.1480,.196,-.026],[.1200,.150,-.012],[.070,.104,.004],[.026,.078,.044],[.0060,.082,.108],[.0260,.118,.180],[.0640,.128,.196]],
  8:[[.1620,.198,-.030],[.1380,.148,-.018],[.092,.098,.000],[.050,.066,.034],[.0420,.072,.100],[.0600,.094,.148],[.0690,.092,.160]],
  9:[[.1580,.178,-.034],[.1240,.132,-.022],[.076,.090,-.006],[.020,.072,.026],[-.0040,.082,.090],[-.0010,.118,.144],[.0030,.126,.160]]};
 pon([...sA(Jp),...q(...W[1]),...inv(sL(Er1))],R,.020,0);pon([...sL(El1),...q(...W[2]),...inv(sA(Ma))],A,.020,1);pon([...sA(Mc),...q(...W[3]),...inv(sL(Pa))],A,.018,2);pon([...sL(Pc),...q(...W[4]),...inv(sA(Jn))],A,.018,3);
 pon([...sA(sube(Er)),...q(...W[5]),...inv(sA(Va))],R,.018);pon([...sA(sube(El)),...q(...W[6]),...inv(sA(Vc))],A,.018);
 pon([...sA(Cs),...q(...W[7]),...inv(sA(sube(Pa)))],Y,.030);pon([...sA(Cp),...q(...W[8]),...inv(sA(Pb))],Y,.030);pon([...sA(Cg),...q(...W[9]),...inv(sA(sube(Pc)))],Y,.030);
 // red eléctrica de la fuente y del contador
 redM(B,mul(F,MX(.0420,FBK.y0+.0380,-FBK.D,0,Math.PI)),S?[[-.2250,-.330],[-.2050,-.400]]:[[.1300,-.375],[.020,-.420],[-.110,-.436]]);redM(B,mul(C,MX(.0500,CK.y0+.0560,-CK.D,0,Math.PI)),S?[[-.1960,-.330],[-.1380,-.400]]:[[.1800,-.400],[.090,-.432],[-.040,-.446]],.0032,1);
 // manguera: del brazo derecho de la llave a la boquilla del manómetro
 {const K=mul(G,MX(0,YK,0,0,-L.b[2]+L.k)),M=MLA(L,'m'),a=EN(K,.0400,0,0),b=EN(K,.0560,0,0),c=EN(M,XBU,YPL+MH+.0060,0),n=[c[0]-b[0],c[2]-b[2]],l=Math.hypot(...n);
  const p=S?[a,b,EN(K,.0760,.0025,0),[b[0]+n[0]*.62,b[1]-.010,b[2]+n[1]*.62],[b[0]+n[0]*.90,b[1]-.055,b[2]+n[1]*.90],[c[0]+.0010,c[1]+.075,c[2]],[c[0],c[1]+.030,c[2]],[c[0],c[1]+.012,c[2]],c]:[a,b,EN(K,.0760,.0020,0),[b[0]+n[0]*.45,b[1]-.004,b[2]+n[1]*.45],[b[0]+n[0]*.80,b[1]-.040,b[2]+n[1]*.80],[b[0]+n[0]*.98,b[1]-.095,b[2]+n[1]*.98],[c[0],c[1]+.045,c[2]],[c[0],c[1]+.018,c[2]],c],h=relaja(new PathM(p,0),.0050,{libre:1,s:.030});B.add(new THREE.TubeGeometry(h,120,.0052,16,false),GS.man);O.ho=h}
 B.done()}
