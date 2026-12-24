/* ================= materiales de esta práctica ================= */
const JT={
 bic:mat('#2c2622',.34,.72,{cloud:.35,scr:.30,wear:.55,wcol:'#8d8478',id:'bic',frag:'{vec3 n=normalize(vON);vec4 a=tri(vOP*5.,n),b=tri(vOP*17.+.3,n);float t=a.g*1.3+b.g*.5+dot(normalize(vViewPosition),normal)*.5;diffuseColor.rgb*=mix(vec3(1.),vec3(1.15,.98,.80)+.55*vec3(sin(t*7.),sin(t*7.+2.1),sin(t*7.+4.2))*vec3(.42,.34,.40),.75);roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.22,.2,.7);}'}), // chapa bicromatada en negro, con sus irisaciones
 cap:mat('#e2e4e4',.17,.94,{cloud:.35,scr:.30,dust:.04,id:'cap',vhead:'varying vec3 vCi;',vert:'vCi=normalMatrix*vec3(0.,position.y-.0590,position.z);',head:'varying vec3 vCi;',frag:'{normal=normalize(mix(normal,normalize(vCi),.85*smoothstep(.26,.55,gW/.00275)));float t=texture2D(tN,vec2(vOP.x*3.1+.2,.37)).g,s=texture2D(tN,vec2(vOP.x*47.,.71)).r;diffuseColor.rgb*=(.90+.22*s)*mix(1.,.80,smoothstep(.50,.72,t));IR.rgb*=1.4;IR.a=mix(IR.a,1.,.62);}'}),                                  // tubo capilar estañado; de lejos, donde cada vuelta ocupa dos o tres puntos, se ve como un cilindro liso
 lat:mat('#d6bb84',.27,.93,{cloud:.40,scr:.35,wear:.30,wcol:'#f0d890',dust:.05,id:'lat',frag:'{vec3 n=normalize(vON);vec4 a=tri(vOP*13.,n),b=tri(vOP*41.+.2,n);float q=smoothstep(.45,.85,a.g*.6+b.r*.5);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.64,.52),q*.42);roughnessFactor=clamp(roughnessFactor+q*.16,.16,.75);}'}), // latón con su pátina
 gom:mat('#b8432a',.62,0,{grain:.000030,gs:.012,cloud:.25,scr:.15,dust:.07,id:'gna',uv:true,vhead:'uniform vec4 uTe;',vert:'transformed+=uTe.xyz*sin(3.14159*uv.x)*sin(6.2832*(uv.x*1.5-uTe.w));',uniforms:{uTe:{value:new THREE.Vector4()}}}), // tubo de goma de vacío
 tap:mat('#a3271d',.38,0,{grain:.00001,gs:.02,cloud:.2,id:'tpr'}),              // tapón de rosca rojo
 fri:mat('#efece4',.95,0,{grain:.00012,gs:.0025,dust:0,id:'fri',frag:'{vec4 a=tri(vOP*160.,normalize(vON));diffuseColor.rgb*=.86+.20*a.r;}'}), // vidrio sinterizado
 sil:mat('#8a3b22',.52,0,{grain:.00001,gs:.02,cloud:.15,id:'sil'}),              // cable de silicona de las sondas
 car:mat('#7f889c',.42,.06,{grain:.00003,gs:.018,cloud:.3,scr:.35,wear:.6,wcol:'#c9ccd6',id:'cht'}),   // carro, pintura azulada
 co2:mat('#59605f',.40,.05,{cloud:.4,scr:.8,wear:.3,wcol:'#8f9594',id:'bo2',frag:BOT_G('vec3(.16,.17,.17)')}),
 n2:mat('#25614a',.36,.04,{cloud:.4,scr:.8,wear:.3,wcol:'#5d9a78',id:'bn2',frag:BOT_G('vec3(.05,.17,.09)')}),
 col:mat('#6d6258',.62,.55,{cloud:.4,scr:.3,id:'cll',frag:'{vec4 a=tri(vOP*21.,normalize(vON));diffuseColor.rgb*=mix(vec3(1.1),vec3(.72,.55,.42),smoothstep(.35,.75,a.g));}'}),   // collarín de acero, con algo de óxido
 rjo:mat('#b3202a',.40,0,{cloud:.2,scr:.4,id:'bnd'})};
// pintura de las botellas: golpes y roces de años de uso
function BOT_G(c){return '{vec3 n=normalize(vON);vec4 a=tri(vOP*6.3,n),b=tri(vOP*23.+.4,n),d=tri(vOP*71.+.1,n);float k=smoothstep(.735,.79,a.r*.35+b.r*.45+d.r*.25);diffuseColor.rgb*=.86+.26*a.g;diffuseColor.rgb=mix(diffuseColor.rgb,'+c+',k*.85);roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.25+k*.25,.2,.85);normal=bumpN(normal,-vViewPosition,(b.g-.5)*.00012-k*.00003);}'}

/* ================= manómetros ================= */
// La esfera mira hacia +z, con el centro en el origen; la escala da 270°, del cero (abajo a la izquierda) al fondo (abajo a la derecha)
const MV=movs(),NEG=MV.mt('#141517',.42,0,{grain:.00001,gs:.02}),AG0=.75*Math.PI,AGS=1.5*Math.PI,ESF={};
function esfera(k,R,f){const t=canvasTex(1024,1024,(x,w)=>{const s=w/(2*R);x.setTransform(s,0,0,s,w/2,w/2);x.clearRect(-R,-R,2*R,2*R);x.fillStyle='#f4f3ec';x.beginPath();x.arc(0,0,R,0,7);x.fill();x.fillStyle=x.strokeStyle='#17191b';x.textAlign='center';x.textBaseline='middle';f(x,(u,r)=>{const a=AG0+AGS*u;return [r*Math.cos(a),r*Math.sin(a)]})});t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{const c=t.image,x=c.getContext('2d'),s=c.width/(2*R);x.setTransform(s,0,0,s,c.width/2,c.width/2);x.fillStyle='#f4f3ec';x.beginPath();x.arc(0,0,R,0,7);x.fill();x.fillStyle=x.strokeStyle='#17191b';x.textAlign='center';x.textBaseline='middle';f(x,(u,r)=>{const a=AG0+AGS*u;return [r*Math.cos(a),r*Math.sin(a)]});t.needsUpdate=true});return ESF[k]=mat('#ffffff',.55,0,{map:t,nocast:true,dust:0,id:'esf',order:1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}
const disco=R=>{const P=[],N=[],I=[],U=[],n=48,L=[0,.3,.6,.84,.93,1];for(const q of L)for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,x=q*Math.cos(a),y=q*Math.sin(a);P.push(R*x,R*y,0);N.push(0,0,1);U.push(.5+x/2,.5+y/2)}for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,a+1,b,b+1)}return geo(P,N,I,U)}; // disco en anillos, para que la luz de la esfera sea suave
const raya=(x,p,u,r0,r1,w)=>{x.lineWidth=w;x.beginPath();x.moveTo(...p(u,r0));x.lineTo(...p(u,r1));x.stroke()};
// el del aparato: 0 a 1 bar, una raya cada 0,05 bar
esfera('jt',28,(x,p)=>{for(let i=0;i<=20;i++){const u=i/20;if(i%2)raya(x,p,u,24.4,27,.34);else{const a=AG0+AGS*u,c=Math.cos(a),s=Math.sin(a);x.beginPath();for(const [r,q] of[[27,.62],[27,-.62],[22.4,-.30],[22.4,.30]])x.lineTo(r*c-q*s,r*s+q*c);x.fill()}}
 x.font='500 5px '+FONT;for(let i=0;i<=5;i++){const q=p(i/5,i===0||i===5?17.6:17.4);x.fillText(['0','0,2','0,4','0,6','0,8','1,0'][i],q[0],q[1]+.2)}x.font='500 3.6px '+FONT;x.fillText('bar',0,9.4);x.fillStyle='#b9b7ab';for(const s of[-1,1]){x.beginPath();x.arc(s*4.2,14.2,1.15,0,7);x.fill()}x.fillStyle='#55585a';x.font='500 1.9px '+FONT;x.fillText('Cl. 1,6',0,21.6)});
// los del manorreductor: presión de la botella y presión de trabajo
const RGE=(k,m,n,b,rj)=>esfera(k,27,(x,p)=>{const N=m/b;for(let i=0;i<=N;i++){const g=i%n===0;raya(x,p,i/N,g?21.4:23.6,26,g?.8:.32)}x.strokeStyle='#c22a22';raya(x,p,rj/m,20.4,26.4,.9);x.font='600 5px '+FONT;for(let i=0;i<=N;i+=n){const q=p(i/N,16.4);x.fillText(String(Math.round(i*b)),q[0],q[1]+.2)}x.font='500 3.8px '+FONT;x.fillText('bar',0,10)});
RGE('hi',250,5,10,200);RGE('lo',16,4,1,10);
const G_AGU=(()=>{const s=new THREE.Shape();[[-.42,-6],[-.42,0],[-.12,22.6],[.12,22.6],[.42,0],[.42,-6]].forEach((q,i)=>i?s.lineTo(mm(q[0]),mm(q[1])):s.moveTo(mm(q[0]),mm(q[1])));s.closePath();const c=new THREE.Shape();c.moveTo(mm(-.6),mm(-3));c.quadraticCurveTo(mm(-3),mm(-7),mm(-2.4),mm(-9));c.lineTo(mm(2.4),mm(-9));c.quadraticCurveTo(mm(3),mm(-7),mm(.6),mm(-3));c.closePath();const e={depth:.0005,bevelEnabled:false,curveSegments:6};return juntaG([crease(new THREE.ExtrudeGeometry(s,e)),crease(new THREE.ExtrudeGeometry(c,e)),lathe([[0,-.0018],[.0007,-.0018],[.0007,-.0002],[.0021,-.0002],[.0021,.0014],[.0012,.0018],[0,.0018]],.0002,20).rotateX(Math.PI/2)])})();
// i: número de la aguja; R: radio de la caja; mc: material de la caja; k: esfera; V: donde se juntan los cristales
function manometro(B,m,i,R,mc,k,V,D=.0260){B.add(lathe([[0,-D],[R-.0010,-D],[R,-D+.0012],[R,.0044],[R-.0008,.0056],[R-.0026,.0056],[R-.0026,-.0016],[0,-.0016]],.0008,56),mc,mul(m,AZ)).add(disco(R-.0024),ESF[k],mul(m,MX(0,0,-.0012)));
 const p=mul(m,MX(0,0,.0004));MV.add(B,i,G_AGU,NEG,p,p);V.push(new THREE.CircleGeometry(R-.0026,56).applyMatrix4(mul(m,MX(0,0,.0044))))}
const aguja=(i,u,z=0)=>MV.gira(i,-(AG0+AGS*cl(u,-.012,1.03)+Math.PI/2)+z); // u: fracción de la escala; z: temblor

/* ================= el aparato de Joule-Thomson ================= */
// Ejes propios: x, a lo largo (el gas entra en el vidrio por la izquierda y sale por la derecha); z, hacia delante. Medidas del aparato real: tubo de 250 × 46 mm, serpentín de 132 vueltas
const GA=new THREE.Group();SC.add(GA);
const XPL=.196,XSH=.150,YSH=.112,YT=.152,YB=.0590,RB=.0452,RC=.00126,XC=.1806,XBA=.1760,ZBA=.0340,YM=.2420,XM=-.1330,ZM=.0330,XOL=.1385,NVU=131.5,WINA=[];
const APA=new Body(GA);
// serpentín: tubo capilar de 2,5 mm. Entra por detrás a la derecha y sale por delante a la izquierda
const SERP=t=>{const f=Math.PI+t*(2*NVU-1)*Math.PI;return [XC-2*XC*t,YB+RB*Math.sin(f),RB*Math.cos(f)]};
const serpG=(ns,k)=>{const n=131*ns,P=[],N=[],I=[],U=[],pz=2*XC/((NVU-.5)*2*Math.PI);for(let i=0;i<=n;i++){const t=i/n,f=Math.PI+t*(2*NVU-1)*Math.PI,s=Math.sin(f),c=Math.cos(f),x=XC-2*XC*t,l=Math.hypot(pz,RB),j0=RB*(1+.0045*Math.sin(f*.0131*7)+.003*Math.sin(f*.31));for(let j=0;j<=k;j++){const a=j/k*2*Math.PI,q=Math.cos(a),w=Math.sin(a),nx=w*RB/l,nr=q;P.push(x+RC*nx,YB+(j0+RC*nr)*s,(j0+RC*nr)*c);N.push(nx,nr*s,nr*c);U.push(t,j/k)}}strip(n,k+1,I);for(let i=0;i<I.length;i+=3){const a=I[i+1];I[i+1]=I[i+2];I[i+2]=a}const g=geo(P,N,I,U),idx=(p,q)=>{const L=[];for(let i=0;i<n;i+=p)for(let j=0;j<k;j+=q){const a=i*(k+1)+j,b=a+q,c=a+p*(k+1);L.push(a,c,b,b,c,c+q)}return new Uint32Array(L)};
 // sus versiones de lejos, con un número entero de tramos por vuelta: si no, en el serpentín se ven vetas en diagonal
 g.userData.lo=[idx(1,2),idx(2,2),idx(2,2),idx(4,2)];return g};
const SER=new Body(GA);SER.add(serpG(32,8),JT.cap);SER.done();
// los dos rabillos del capilar, hasta la tuerca de cada boquilla
for(const s of[-1,1])APA.add(tube([[s*XC,YB-.0002,-s*RB],[s*XC,YB+.0160,-s*(RB-.0002)],[s*(XC-.0012),YB+.0330,-s*(RB-.0040)],[s*XBA,YSH-.0100,-s*ZBA],[s*XBA,YSH-.0030,-s*ZBA]],RC,34,7),JT.cap);
const orej=(x,z,r)=>{const c=new THREE.Path();c.absarc(mm(x),mm(z),mm(r),0,2*Math.PI,true);return c};
for(const s of[-1,1]){const J=JT.bic,q=MX(s*XPL,0,0,0,s*Math.PI/2),c=[[-50,2],[-48,0],[48,0],[50,2],[50,110],[48,112],[-48,112],[-50,110]];
 // cara del extremo, con su ventana redonda y los tres tornillos que sujetan el serpentín
 APA.add(sheet(c,.0018,.0003,[orej(0,YB*1000,31)]).translate(0,0,-.0018),J,q);for(const a of[2.55,.35,4.25]){const y=YB+RB*Math.sin(a),z=RB*Math.cos(a);APA.add(cyl(.0045,.0002,XPL-XC-.0018-RC-.0003,.0005,18),M.nik,mul(MX(s*(XC+RC+.0002),y,z),MX(0,0,0,0,0,-s*Math.PI/2)));tornC(APA,mul(MX(s*XPL,y,z),MX(0,0,0,0,0,-s*Math.PI/2)),.0042,'ran',M.nik,a*2)}
 // pie doblado hacia dentro, con su taco de goma blanca; repisa; y chapa alta, con el agujero por el que asoma el vidrio
 APA.add(rbox(.0300,.0018,.0960,.0006,.012),J,MX(s*(XPL-.0150),.0049,0));for(const z of[-.036,.036])APA.add(lathe([[0,.0002],[.0056,.0002],[.0060,.0010],[.0056,.0040],[0,.0040]],.0005,22),M.gom,MX(s*(XPL-.0190),0,z)).add(lathe([[0,.0056],[.0040,.0056],[.0014,.0112],[0,.0116]],.0003,20),M.wht,MX(s*(XPL-.0190),0,z));
 APA.add(rbox(XPL-XSH+.0004,.0018,.1000,.0007,.012),J,MX(s*(XPL+XSH)/2,YSH-.0009,0));
 const hy=YT-YSH,H=s<0?80:74,r=s<0?[[-50,0],[50,0],[50,H],[-50,H]]:[[-50,0],[50,0],[50,26],[26,H],[-26,H],[-50,26]];APA.add(sheet(r,.0018,.0003,[orej(0,hy*1000,11)]).translate(0,0,-.0009),J,MX(s*XSH,YSH,0,0,s*Math.PI/2));
 // aro de goma en el paso del vidrio y tapón rojo de rosca con la junta de la sonda
 APA.add(lathe([[.0079,-.0030],[.0130,-.0030],[.0130,-.0012],[.0106,-.0010],[.0106,.0010],[.0130,.0012],[.0130,.0030],[.0079,.0030]],.0006,34,{cl:true}),M.gom,MX(s*XSH,YT,0,0,0,Math.PI/2));
 const e=mul(MX(s*.1550,YT,0),MX(0,0,0,0,0,-s*Math.PI/2));APA.add(lathe([[.0086,0],[.0122,0],[.0127,.0010],[.0127,.0225],[.0116,.0245],[.0050,.0245],[.0050,.0215],[.0086,.0215]],.0006,96,{cl:true,mod:KN(28,.055),r0:.0120}),JT.tap,e).add(ring(.0018,.0052,.0205,.0232,.0004,24),M.gom,e);
 // boquilla de la repisa: a la izquierda, la salida del serpentín, por delante; a la derecha, su entrada, por detrás
 const z=-s*ZBA,g=s>0?1.25:1;boquilla(APA,MX(s*XBA,YSH+.0016,z),.0240*g,.0032*g);APA.add(cyl(.0066,0,.0018,.0003,6),M.nik,MX(s*XBA,YSH,z)).add(cyl(.0060,-.0062,-.0018,.0004,6),M.nik,MX(s*XBA,YSH,z))}
// ala del manómetro y manómetro
APA.add(sheet([[0,-50],[28,-50],[36,-42],[36,6],[34,8],[0,8]],.0018,.0003,[orej(XOL*-1000+XSH*1000,0,8.2)]),JT.bic,MX(-XSH-.0005,YSH+.0792,0,-Math.PI/2));
const YAL=YSH+.0808;APA.add(cyl(.0085,YAL,YAL+.0016,.0003,30),M.nik,MX(XM,0,ZM)).add(cyl(.0078,YAL+.0016,YAL+.0130,.0005,6),JT.lat,MX(XM,0,ZM)).add(cyl(.0052,YAL+.0126,YM-.0300,.0004,20),JT.lat,MX(XM,0,ZM)).add(cyl(.0080,YAL-.0185,YAL-.0018,.0006,30),M.nik,MX(XM,0,ZM));boquilla(APA,mul(MX(XM,YAL-.0180,ZM),MX(0,0,0,0,0,Math.PI)));
manometro(APA,MX(XM,YM,ZM+.0130),0,.0315,M.ano,'jt',WINA);
// mangueras de plástico transparente: del serpentín al tubo de vidrio y del tubo de vidrio al manómetro
const MGC=[];{const mg=p=>MGC.push(relaja(new PathM(p,0),.0050,{libre:1,s:.012}));
 mg([[-XBA,YSH+.0050,ZBA],[-XBA,YSH+.0300,ZBA],[-XBA-.0030,YSH+.0700,ZBA-.0040],[-XBA-.0010,YSH+.1200,ZBA-.0170],[-XBA+.0110,YSH+.1420,ZBA-.0340],[-XOL-.0080,YSH+.1360,-.0040],[-XOL-.0010,YSH+.1160,-.0004],[-XOL,YT+.0340,0],[-XOL,YT+.0120,0]]);
 mg([[XM,YAL-.0220,ZM],[XM,YAL-.0460,ZM],[XM+.0002,YAL-.0620,ZM-.0040],[XM-.0010,YAL-.0730,ZM-.0190],[-XOL+.0010,YAL-.0700,-.0110+.0060],[-XOL,YAL-.0600,.0000],[-XOL,YAL-.0540,.0000]])}
{const g=(r,k)=>juntaG(MGC.map(c=>new THREE.TubeGeometry(c,76,r,k,false))),c='#dbe6e8';wetMesh(GA,g(.0050,16),glassMat({a:.10,e:.42,k:.55,p:1.8,col:c,side:THREE.BackSide}),0);wetMesh(GA,g(.0036,14),glassMat({a:.10,e:.55,k:.35,p:1.7,col:c}),2);wetMesh(GA,g(.0050,18),glassMat({a:.26,e:.78,k:1.05,p:1.35,col:c}),5)}
// tubo de vidrio: dos cámaras separadas por el disco poroso, que tapa la boca de un tubo más estrecho soldado a la pared de en medio
const GV=new THREE.Group();GA.add(GV);{const X=MX(0,YT,0,0,0,-Math.PI/2),oli=(s,up)=>lathe([[.0030,.0040],[.0044,.0050],[.0044,.0130],[.0052,.0150],[.0050,s<0?.0270:.0215],[.0041,s<0?.0274:.0218]],.0004,24,{cell:.03}).applyMatrix4(MX(s*XOL,YT,0,0,0,up?0:Math.PI)),
  fuera=lathe([[.0074,-.1735],[.0074,-.1310],[.0130,-.1262],[.0212,-.1246],[.0230,-.1200],[.0230,.1200],[.0212,.1246],[.0130,.1262],[.0074,.1310],[.0074,.1735]],.0024,64,{cell:.024}).applyMatrix4(X),
  dentro=lathe([[.0058,-.1735],[.0058,-.1290],[.0120,-.1240],[.0198,-.1222],[.0212,-.1190],[.0212,.1190],[.0198,.1222],[.0120,.1240],[.0058,.1290],[.0058,.1735]],.0022,56,{cell:.024}).applyMatrix4(X),
  medio=lathe([[.0114,-.0010],[.0114,.0240],[.0128,.0290],[.0180,.0312],[.0212,.0330]],.0020,48,{cell:.02}).applyMatrix4(X),S=juntaG([fuera,oli(-1,1),oli(-1,0),oli(1,1)]);
 wetMesh(GV,S,glassMat({a:.03,e:.55,p:2.6,k:.8,side:THREE.BackSide}),0);wetMesh(GV,juntaG([dentro,medio]),glassMat({a:.02,e:.60,p:2.8,k:.55,side:THREE.DoubleSide}),1);wetMesh(GV,S,glassMat({a:.055,e:.80,p:2.3,k:1.1}),3);
 // soldadura de la pared y bocas, de vidrio macizo
 wetMesh(GV,juntaG([new THREE.TorusGeometry(.0214,.0010,8,56).rotateY(Math.PI/2).translate(.0330,YT,0),new THREE.TorusGeometry(.0046,.0006,8,26).rotateX(Math.PI/2).translate(XOL,YT+.0216,0)]),glassMat({solid:true,col:'#c9dcd6'}),2);
 APA.add(lathe([[0,-.0022],[.0111,-.0022],[.0111,.0022],[0,.0022]],.0004,36),JT.fri,X)}
// lo impreso en el tubo
{const f=(x,w,h)=>{x.fillStyle='rgba(28,30,34,.86)';x.textAlign='left';x.textBaseline='alphabetic';x.font='600 7px '+FONT;x.fillText('p',2,9);x.font='600 4.4px '+FONT;x.fillText('máx',6.6,10.4);x.font='600 7px '+FONT;x.fillText('= 1 bar',17.4,9)},t=canvasTex(840,280,(x)=>{x.setTransform(20,0,0,20,0,0);f(x)});FONTS.push(()=>{const c=t.image,x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(20,0,0,20,0,0);f(x);t.needsUpdate=true});
 const R=.02316,a=.014/R,g=new THREE.CylinderGeometry(R,R,.042,18,1,true,-a/2,a),u=g.attributes.uv;for(let i=0;i<u.count;i++){const p=u.getX(i),q=u.getY(i);u.setXY(i,q,1-p)}const q=wetMesh(GA,g,new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}),4);q.applyMatrix4(mul(MX(-.0560,YT,0),MX(0,0,0,.18),MX(0,0,0,0,0,-Math.PI/2)));q.userData.noFis=true}
// sondas de platino, hasta unos milímetros del disco poroso
const XSO=.2150,sonda=s=>{const e=mul(MX(0,YT,0),MX(0,0,0,0,0,-s*Math.PI/2));APA.add(lathe([[0,.0052],[.0011,.0056],[.0016,.0068],[.0016,XSO-.0180],[0,XSO-.0180]],.0004,16,{cell:.02}),M.ste,e).add(lathe([[0,XSO-.0190],[.0026,XSO-.0190],[.0029,XSO-.0180],[.0029,XSO+.0060],[.0024,XSO+.0080],[0,XSO+.0080]],.0004,20),M.ste,e)};sonda(-1);sonda(1);
APA.done();
const CRA=wetMesh(GA,juntaG(WINA),glassMat({a:.018,e:.30,k:.9}),4);

/* ================= el medidor de temperatura ================= */
const GT=new THREE.Group();SC.add(GT);const TW=.236,TH2=.168,TD=.200,TT=-.10,PMT=mul(MX(0,.0300,0),MX(0,0,0,TT)),TX=(x,y,z=.0017)=>MX(x,y,z),TME=new Body(GT);
const dsp7=()=>new Disp(620,190,(x,w,h,s)=>{x.fillStyle='#1a0504';x.fillRect(0,0,w,h);const k=2.75,W=seg7W(s)*k;seg7Text(x,w-W-22,(h-52*k)/2,s,k,'#ff4a24','rgba(255,70,40,.085)')}),DS=[dsp7(),dsp7()];
const DYD=[.1230,.0850],DXD=-.0490,BXT=[.0360,.0560,.0760,.0960],DIN=[-.0900,-.0660,-.0420,-.0180],YDI=.0300,XAJ=.0100,XRE=.0420,XSO4=[.0700,.0920];
// los diez pulsadores, cada uno con su aro: ocho de las dos pantallas, «Ajuste» y el del registrador. BOTM: dónde están
const BOTM=[...DYD.flatMap(y=>BXT.map(x=>[x,y+.0010])),[XAJ,YDI],[XRE,YDI]],pulM=(i,x,y)=>{const m=TX(x,y);TME.add(cyl(.0063,0,.0012,.0004,28),M.gry,mul(m,AZ));MV.add(TME,11+i,cyl(.0053,-.0010,.0062,.0009,28).rotateX(Math.PI/2),M.wht,mul(PMT,m),mul(PMT,m))};
{TME.push(PMT);cajaPH(TME,TW,TH2,TD);espaldaPH(TME,TW,TH2,TD,-.0600,.0560,['Medidor de temperatura','230 V ~  50/60 Hz','Fusible  M 0,2 A','10 VA'],'t');
 for(const y of DYD)TME.add(rbox(.1010,.0340,.0016,.0006,.012),M.pla,TX(DXD,y));
 BOTM.forEach(([x,y],i)=>pulM(i,x,y));
 // conectores de las sondas (de cinco polos), pulsadores de abajo y salida para el registrador
 for(const x of DIN){TME.add(lathe([[.0068,0],[.0080,0],[.0080,.0014],[.0068,.0018]],.0003,30,{cl:true}),M.nik,mul(TX(x,YDI),AZ)).add(cyl(.0068,0,.0004,.0001,26),M.blk2,mul(TX(x,YDI),AZ));for(let i=0;i<5;i++){const a=(-90+45*(i-2)-180)*DEG;TME.add(cyl(.0007,.0002,.0005,.0001,8),M.cgr,mul(TX(x+.0040*Math.cos(a),YDI+.0040*Math.sin(a)),AZ))}}
 XSO4.forEach((x,i)=>sockAt(TME,TX(x,YDI),M.ano));
 rotulo(TME,.218,.146,7,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h-(v-11);x.fillStyle=x.strokeStyle='#23272c';const T=(t,a,b,s,al='center',wt=600)=>{x.font=wt+' '+s+'px '+FONT;x.textAlign=al;x.fillText(t,X(a),Y(b))};T('Medidor de temperatura 4-2',-99,145.6,4.6,'left',700);
  for(const y of[123,85]){T('°C',18,y+5,8,'center',500);T('K',19.4,y-12,8,'center',500);const l=[['T',36],['°C/K',56],['ΔT',76],['0.00',96]];T('T',34.6,y+13.2,4);x.font='600 2.8px '+FONT;x.fillText('1…4',X(38.9),Y(y+12.4));for(const [t,a] of l.slice(1))T(t,a,y+13.2,t.length>3?3.6:4)}
  ['1','2','3','4'].forEach((t,i)=>{T('T',DIN[i]*1000-1,49.8,4.2);x.font='600 3px '+FONT;x.fillText(t,X(DIN[i]*1000+2),Y(48.8))});T('Ajuste',XAJ*1000,49.8,3.6);T('Registrador',62,49.8,3.6);T('−',70,18.6,4.6);T('+',92,18.6,4.6)},'tm',MX(0,.084,.0019));TME.pop();pataPH(TME,PMT,TW,TT)}
// clavijas de las sondas, en las dos primeras entradas
const DINL=.0390,dinPlug=(B,m)=>B.add(lathe([[0,.0002],[.0062,.0002],[.0066,.0060],[.0074,.0068],[.0074,.0240],[.0058,.0290],[.0034,.0390],[0,.0390]],.0006,30,{mod:KN(18,.04),r0:.0070}),M.pla,mul(m,AZ));for(const i of[0,1])dinPlug(TME,mul(PMT,TX(DIN[i],YDI)));
TME.done();
const DSM=DS.map((d,i)=>dispMesh(GT,.0940,.0288,dispMat(d.t),mul(PMT,TX(DXD,DYD[i],.0027))));
// pilotos: apagados, de plástico oscuro; los encendidos se dibujan todos de una vez. [x, y, color]
const PIL=[];{const p=(x,y,c)=>PIL.push([x,y,c]);for(const x of DIN){p(x-.0032,.0425,0);p(x+.0032,.0425,1)}for(const [i,y] of DYD.entries()){p(.0085,y+.0080,i);p(.0085,y-.0090,i);p(BXT[2],y+.0205,i);p(BXT[3],y+.0205,i)}p(XAJ,.0425,2);p(XRE-.0032,.0425,0);p(XRE+.0032,.0425,1)}
const PIA=new Body(GT);{const m=mat('#3a2523',.35,0,{id:'pia'});for(const [x,y] of PIL)PIA.add(cyl(.0014,0,.0010,.0005,12),m,mul(PMT,TX(x,y),AZ))}PIA.done();
const PIE=new THREE.InstancedMesh(new THREE.SphereGeometry(.00155,12,8),new THREE.MeshBasicMaterial({color:'#ffffff',toneMapped:false}),PIL.length);PIE.userData.noFit=PIE.userData.noFis=true;PIE.frustumCulled=false;GT.add(PIE);{const c=['#ff3a22','#46e85c','#ffd23a'].map(lin);PIL.forEach((p,i)=>PIE.setColorAt(i,c[p[2]]))}
// L: qué pilotos están encendidos
const pilotos=L=>{const z=new THREE.Matrix4().makeScale(0,0,0);PIL.forEach((p,i)=>PIE.setMatrixAt(i,L.has(i)?mul(PMT,MX(p[0],p[1],.0024)):z));PIE.instanceMatrix.needsUpdate=true};

/* ================= las botellas, en su carro, detrás de la mesa ================= */
const GC=new THREE.Group();SC.add(GC);
const YF=-.800,ZBO=-.4500,BOT=[{x:-.1500,h:0,a:-35*DEG,m:JT.co2,t:['DIÓXIDO DE CARBONO','CO₂','Gas licuado a presión']},{x:.1500,h:.0450,a:-10*DEG,m:JT.n2,t:['NITRÓGENO','N₂','Gas comprimido']}],WINB=[];
const PBOT=[[.0700,-.0200],[.0692,.0060],[.0655,.0300],[.0570,.0560],[.0455,.0770],[.0375,.0900],[.0350,.1000]],BOB=new Body(GC),YVA=.1620;
const parche=(p,a0,a1,o)=>{const P=[],N=[],I=[],U=[],m=p.length,n=16,L=[0];for(let j=1;j<m;j++)L.push(L[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,s=Math.sin(a),c=Math.cos(a);for(let j=0;j<m;j++){const u=p[Math.max(0,j-1)],w=p[Math.min(m-1,j+1)],dr=w[0]-u[0],dy=w[1]-u[1],l=Math.hypot(dr,dy),nr=dy/l,ny=-dr/l,r=p[j][0]+o*nr;P.push(r*s,p[j][1]+o*ny,r*c);N.push(nr*s,ny,nr*c);U.push(i/n,L[j]/L[m-1])}}for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
const suav=(p,n)=>{const c=new THREE.CatmullRomCurve3(p.map(q=>V3(q[0],q[1],0)),false,'centripetal');return c.getPoints(n).map(q=>[q.x,q.y])};
const POJ=suav(PBOT,26);
BOT.forEach((b,i)=>{const m=MX(b.x,b.h,ZBO),y0=YF+.0520-b.h;BOB.push(m);
 BOB.add(lathe([[0,y0],[.0560,y0],[.0690,y0+.0110],[.0700,y0+.0240],...POJ,[0,.1000]],.0010,60,{cell:.034}),b.m).add(lathe([[.0340,.0960],[.0366,.0960],[.0366,.1088],[.0340,.1088]],.0006,48,{cl:true}),JT.rjo);
 BOB.add(lathe([[0,.1090],[.0382,.1090],[.0390,.1110],[.0390,.1250],[.0375,.1270],[0,.1270]],.0010,56,{mod:KN(44,.03),r0:.0386}),JT.col).add(lathe([[0,.1270],[.0150,.1270],[.0142,.1340],[0,.1340]],.0006,28),M.wht);
 // etiqueta de la ojiva
 {const f=(x)=>{x.fillStyle='#f1efe6';x.fillRect(0,0,100,62);x.fillStyle=i?'#1d6b3f':'#5c6462';x.fillRect(0,0,100,13);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='700 6.6px '+FONT;x.fillText(b.t[0],50,7);x.fillStyle='#1c1f22';x.font='700 21px '+FONT;x.fillText(b.t[1],37,30.5);x.font='500 5px '+FONT;x.fillText(b.t[2],50,52);x.save();x.translate(76,31);x.rotate(Math.PI/4);x.fillStyle='#2f9a56';x.fillRect(-8.6,-8.6,17.2,17.2);x.strokeStyle='#fff';x.lineWidth=.6;x.strokeRect(-7.4,-7.4,14.8,14.8);x.restore();x.fillStyle='#fff';x.save();x.translate(76,31);x.rotate(-.42);x.beginPath();x.moveTo(-6.4,-1.7);x.lineTo(3.4,-1.7);x.quadraticCurveTo(5.2,-1.4,5.4,-.6);x.lineTo(6.6,-.6);x.lineTo(6.6,.6);x.lineTo(5.4,.6);x.quadraticCurveTo(5.2,1.4,3.4,1.7);x.lineTo(-6.4,1.7);x.fill();x.restore()},t=canvasTex(1000,620,x=>{x.setTransform(10,0,0,10,0,0);f(x)});FONTS.push(()=>{const x=t.image.getContext('2d');x.setTransform(10,0,0,10,0,0);f(x);t.needsUpdate=true});
  const q=POJ.filter(p=>p[1]>-.012&&p[1]<.060);BOB.add(parche(q,-.62,.62,.0002),mat('#ffffff',.55,0,{map:t,nocast:true,id:'eti',order:1,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),MX(0,0,0,0,i?.34:.16))}
 BOB.pop();
 // grifo de la botella
 const v=mul(m,MX(0,YVA,0,0,b.a)),L=JT.lat;BOB.push(v);BOB.add(lathe([[0,-.0290],[.0136,-.0290],[.0128,-.0140],[.0118,-.0100],[.0118,.0130],[.0100,.0150],[.0100,.0230],[.0072,.0236],[.0072,.0290],[0,.0290]],.0010,34),L).add(rbox(.0260,.0230,.0220,.0030,.008),L,MX(.0020,0,0)).add(cyl(.0060,.0070,.0160,.0008,6),L,MX(-.0030,0,0,0,0,Math.PI/2)).add(cyl(.0112,.0130,.0230,.0004,28,{cell:.0012}),L,AXX);
 // manorreductor: tuerca, tubo de entrada, cuerpo, tapa, campana del muelle, válvula de seguridad y salida
 BOB.add(cyl(.0166,.0232,.0410,.0009,6),L,AXX).add(cyl(.0125,.0408,.0440,.0008,28),L,AXX).add(cyl(.0070,.0438,.0880,.0004,24),L,AXX).add(lathe([[0,.0860],[.0108,.0860],[.0120,.0880],[.0120,.1040],[.0135,.1070],[.0135,.1450],[.0110,.1480],[.0110,.1700],[0,.1700]],.0010,32),L,AXX);
 BOB.push(MX(.1250,0,0));BOB.add(lathe([[0,-.0380],[.0190,-.0380],[.0300,-.0360],[.0310,-.0340],[.0310,-.0270],[.0285,-.0250],[.0275,-.0240],[.0275,-.0060],[.0255,-.0030],[.0150,.0020],[0,.0020]],.0012,56),L).add(new THREE.CylinderGeometry(.02765,.02765,.0085,16,1,true,-.62,1.24).translate(0,-.0150,0),M.blk2,MX(0,0,0,0,-b.a+.05)).add(lathe([[0,-.0880],[.0125,-.0880],[.0142,-.0860],[.0142,-.0560],[.0165,-.0540],[.0165,-.0380],[0,-.0380]],.0010,36),L);
 for(let k=0;k<6;k++)BOB.add(cyl(.0016,.0135,.01435,.0001,10),M.blk2,mul(MX(0,-.0800,0,0,k*Math.PI/3),AXX));BOB.add(cyl(.0062,.0110,.0220,.0008,6),L).add(cyl(.0040,.0215,.0290,.0008,18),L);
 for(const s of[-1,1]){const a=s*.46;BOB.add(cyl(.0074,.0060,.0240,.0008,22),L,MX(s*.0110,0,0,0,0,-a)).add(cyl(.0074,.0160,.0270,.0006,6),L,mul(MX(s*.0110,0,0,0,0,-a),MX(0,.0040,0))).add(cyl(.0042,.0200,.0420,.0004,18),L,MX(s*.0110,0,0,0,0,-a))}BOB.pop();
 // salida hacia abajo, con su tuerca y la boquilla
 const n=mul(MX(.1560,-.0040,0),MX(0,0,0,0,0,-150*DEG));BOB.add(cyl(.0080,0,.0200,.0008,24),L,n).add(cyl(.0084,.0190,.0290,.0008,6),L,n);boquilla(BOB,mul(n,MX(0,.0285,0)),.0290,.0042,L);BOB.pop();b.v=v;b.n=mul(v,n);
 // los dos manómetros miran hacia delante aunque el manorreductor esté girado
 for(const [k,s] of[['hi',-1],['lo',1]])manometro(BOB,mul(v,MX(.1250+s*.0412,.0609,0),MX(0,0,0,-.10,-b.a+.10),MX(0,0,.0090)),1+2*i+(s>0?1:0),.0300,JT.lat,k,WINB,.0230);
 // lo que gira: volante de la botella, tornillo del reductor y llave de paso
 const q=MX(0,.0290,0,-Math.PI/2),pv=mul(v,q),VOL=lathe([[0,0],[.0125,0],[.0150,.0020],[.0185,.0120],[.0262,.0150],[.0275,.0175],[.0275,.0225],[.0255,.0250],[.0160,.0262],[0,.0262]],.0016,72,{mod:t=>1-.085*Math.pow(Math.max(0,Math.cos(6*t)),3),r0:.0240}).rotateX(Math.PI/2);
 MV.add(BOB,5+i,VOL,NEG,pv,pv);const LAM=JT.mvl=JT.mvl||MV.mt('#d2b272',.28,.93,{cloud:.35,scr:.3,id:'l'}),CRO=JT.mvc=JT.mvc||MV.mt('#d9dcdd',.12,.96,{cloud:.2,scr:.2,id:'c',dust:.02});
 const pt=mul(v,MX(.1250,-.0880,0,Math.PI/2)),TOR=juntaG([rosca(.0042,.0050,0,.0170,.0015,{n:18,q:6}),cyl(.0042,-.002,.0170,.0003,16),lathe([[0,.0165],[.0080,.0165],[.0090,.0180],[.0090,.0290],[.0076,.0305],[0,.0305]],.0010,28),cyl(.0042,-.0185,.0185,.0008,18).rotateZ(Math.PI/2).translate(0,.0235,0),...[-1,1].map(s=>cyl(.0056,-.0040,.0040,.0012,20).rotateZ(Math.PI/2).translate(s*.0165,.0235,0))]).rotateX(Math.PI/2);
 MV.add(BOB,7+i,TOR,LAM,pt,pt);const pl=mul(v,MX(.1700,0,0,0,Math.PI/2)),LLA=juntaG([cyl(.0050,-.001,.0060,.0003,18),lathe([[0,.0050],[.0110,.0050],[.0122,.0064],[.0122,.0240],[.0108,.0262],[.0050,.0266],[.0050,.0256],[0,.0256]],.0010,72,{mod:KN(18,.10),r0:.0112})]).rotateX(Math.PI/2);
 MV.add(BOB,9+i,LLA,CRO,pl,pl)});
// carro: poste con manillar, plataforma con dos ruedas y abrazadera que sujeta las botellas
{const C=JT.car,xm=(BOT[0].x+BOT[1].x)/2,zp=-.5750,yp=.3180;BOB.add(rbox(.0600,yp-YF-.030,.0400,.0040,.034),C,MX(xm,(yp+YF+.030)/2,zp)).add(rbox(.0560,.0050,.0360,.0016,.01),M.wht,MX(xm,yp+.0020,zp));BOB.add(cyl(.0125,-.1300,.1300,.0016,28,{cell:.03}),C,MX(xm,yp-.0360,zp,0,0,Math.PI/2));
 BOB.add(rbox(.5000,.0050,.2100,.0016,.03),C,MX(xm,YF+.0490,-.4750)).add(rbox(.5000,.0300,.0040,.0014,.03),C,MX(xm,YF+.0620,-.3710));for(const s of[-1,1])BOB.add(rbox(.0040,.0300,.2100,.0014,.03),C,MX(xm+s*.2490,YF+.0620,-.4750)).add(cyl(.0100,YF+.0002,YF+.0470,.0010,20),M.gom,MX(xm+s*.225,0,-.3900));
 BOB.add(cyl(.0080,-.2770,.2770,.0008,18,{cell:.05}),M.nik,MX(xm,YF+.0750,-.6080,0,0,Math.PI/2));for(const s of[-1,1])BOB.add(lathe([[.0085,-.0150],[.0300,-.0130],[.0520,-.0110],[.0560,-.0170],[.0700,-.0170],[.0745,-.0120],[.0745,.0120],[.0700,.0170],[.0560,.0170],[.0520,.0110],[.0300,.0130],[.0085,.0150]],.0030,44,{cl:true}),M.gom,MX(xm+s*.2730,YF+.0750,-.6080,0,0,Math.PI/2)).add(rbox(.0060,.0700,.0500,.0016,.03),C,MX(xm+s*.2430,YF+.0780,-.5950));
 // abrazadera: chapa de atrás, soldada al poste, y chapa de delante, que se ciñe a las dos botellas; dos tornillos las cierran
 const yA=-.0550,ha=.0440,zc=ZBO+.0480,tira=(p,h)=>{const s=new THREE.Shape(),t=.0016,n=p.length,O=[],Q=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;O.push([q[0]+nx*t,q[1]+ny*t]);Q.unshift([q[0]-nx*t,q[1]-ny*t])});[...O,...Q].forEach((q,i)=>i?s.lineTo(q[0],-q[1]):s.moveTo(q[0],-q[1]));s.closePath();return crease(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:4,steps:3}),30).rotateX(-Math.PI/2)},R=.0720,w=.92,P=[],arc=(x,s)=>{for(let i=0;i<=14;i++){const a=-w+2*w*i/14;P.push([x+R*Math.sin(a),ZBO+s*R*Math.cos(a)])}};
 P.push([xm-.2420,zc]);arc(BOT[0].x,1);arc(BOT[1].x,1);P.push([xm+.2420,zc]);BOB.add(tira(P,ha),C,MX(0,yA,0));
 P.length=0;P.push([xm-.2420,ZBO-.0480]);arc(BOT[0].x,-1);arc(BOT[1].x,-1);P.push([xm+.2420,ZBO-.0480]);BOB.add(tira(P,ha),C,MX(0,yA,0));BOB.add(rbox(.0400,.0400,Math.abs(zp+.0200-(ZBO-.0500))+.004,.0020,.02),C,MX(xm,yA+.0220,(zp+.0200+ZBO-.0500)/2+.004));
 for(const s of[-1,1]){const m=MX(xm+s*.2330,yA+.0220,0,Math.PI/2);BOB.add(cyl(.0040,ZBO-.0620,zc+.0190,.0006,16,{cell:.03}),M.nik,m).add(cyl(.0085,ZBO-.0580,ZBO-.0500,.0008,6),M.nik,m).add(cyl(.0100,zc+.0018,zc+.0034,.0003,22),M.nik,m);wingAt(BOB,mul(MX(xm+s*.2330,yA+.0220,zc+.0036),MX(0,0,0,Math.PI/2)),M.nik,.001)}}
BOB.done();
const CRB=wetMesh(GC,juntaG(WINB),glassMat({a:.018,e:.30,k:.9}),4);
// suelo del laboratorio, solo alrededor del carro
{const g=new THREE.PlaneGeometry(2.6,2.2,52,44).rotateX(-Math.PI/2).translate(0,YF,-.56),B=new Body(SC);B.add(g,mat('#8c8a84',.46,0,{transparent:true,depthWrite:false,nocast:true,id:'suelo',frag:'{if(vOP.z<'+ROOM.a[2].toFixed(4)+')discard;float r=length((vOP.xz-vec2(0.,-.60))/vec2(1.3,1.1));vec4 a=texture2D(tN,vOP.xz*1.7),b=texture2D(tN,vOP.xz*9.);diffuseColor.rgb*=.90+.10*a.g+.10*(b.r-.5);diffuseColor.a*=1.-smoothstep(.45,.95,r);}'}));B.done();B.g.traverse(q=>{q.userData.noFit=true;if(q.isMesh)q.renderOrder=-2})}

/* ================= dos disposiciones, y los cables y la goma de cada una ================= */
// a: aparato [x, z, giro]; t: medidor; b: el carro de las botellas; g: por dónde pasa la goma desde cada botella; c: los cables de las dos sondas; r: el de red
const LAY=[{a:[.135,.115,-.10],t:[-.335,.125,.22],b:[.300,0,0],
  g:[[[.328,.050,-.326],[.352,.014,-.298],[.374,.0080,-.240],[.388,.0080,-.150],[.384,.0080,-.050]],[[.650,.100,-.392],[.655,.045,-.350],[.640,.012,-.300],[.590,.0080,-.230],[.510,.0080,-.150],[.430,.0080,-.070],[.385,.0080,-.005]]],
  c:[[[-.148,.060,.104],[-.160,.010,.122],[-.190,.0024,.165],[-.250,.0024,.215],[-.330,.0024,.240],[-.392,.0030,.246],[-.412,.012,.236]],[[.418,.062,.160],[.424,.010,.178],[.400,.0024,.215],[.300,.0024,.245],[.100,.0024,.262],[-.100,.0024,.268],[-.250,.0024,.264],[-.350,.0030,.258],[-.386,.012,.242]]],r:[[-.424,-.160],[-.380,-.270]]},
 {a:[.075,.245,-.40],t:[-.158,-.065,.14],b:[.030,-.090,0],
  g:[[[.055,.060,-.405],[.080,.030,-.360],[.105,.012,-.315],[.165,.0080,-.240],[.240,.0080,-.120],[.290,.0080,.030],[.308,.0080,.150]],[[.372,.110,-.470],[.378,.060,-.410],[.376,.024,-.350],[.368,.0085,-.290],[.350,.0080,-.180],[.332,.0080,-.030],[.318,.0080,.130]]],
  c:[[[-.196,.050,.146],[-.225,.008,.142],[-.258,.0024,.134],[-.276,.0026,.108],[-.269,.0060,.086],[-.255,.016,.062]],[[.318,.062,.362],[.300,.010,.380],[.215,.0024,.384],[.035,.0024,.330],[-.110,.0024,.262],[-.194,.0024,.170],[-.225,.012,.086]]],r:[[-.258,-.300]]}];
const EN=(m,x,y,z)=>{const v=V3(x,y,z).applyMatrix4(m);return [v.x,v.y,v.z]},MAA=o=>MX(o.a[0],0,o.a[1],0,o.a[2]),MTT=o=>MX(o.t[0],0,o.t[1],0,o.t[2]),MCC=o=>MX(o.b[0],0,o.b[1],0,o.b[2]);
const RGO=.0070,clampG=(B,m)=>{B.add(ring(RGO+.0001,RGO+.0009,-.0045,.0045,.0003,36),M.nik,m).add(rbox(.0110,.0080,.0062,.0008,.006),M.nik,mul(m,MX(0,0,RGO+.0034)));tornC(B,mul(m,MX(.0056,0,RGO+.0036),MX(0,0,0,0,0,-Math.PI/2)),.0030,'ran',M.nik,.5)};
// la goma: de la boquilla del manorreductor (i: qué botella) a la de entrada del serpentín
const GOM=LAY.map(o=>BOT.map((b,i)=>{const B=new Body(SC),A=MAA(o),n=mul(MCC(o),b.n),q=(x,y,z)=>EN(A,x,y,z),bx=XBA,bz=-ZBA,P=[EN(n,0,.0305,0),EN(n,0,.0420,0),EN(n,0,.0640,0),...o.g[i],q(bx+.0480,.0350,bz-.0400),q(bx+.0440,.1150,bz-.0300),q(bx+.0280,.1960,bz-.0160),q(bx+.0080,.2180,bz-.0040),q(bx+.0004,.1900,bz),q(bx,.1560,bz),q(bx,YSH+.0200,bz),q(bx,YSH+.0034,bz)],c=relaja(new PathM(P,RGO+.0002),RGO,{s:.030}),L=c.getLength();
 B.add(new THREE.TubeGeometry(c,Math.min(300,Math.round(L/.0045)),RGO,14,false),JT.gom);clampG(B,mul(n,MX(0,.0480,0)));clampG(B,mul(A,MX(bx,YSH+.0125,bz,0,2.4)));B.done();B.cu=c;return B}));
// los cables de las sondas, de silicona
const CAS=LAY.map(o=>{const B=new Body(SC),A=MAA(o),T=mul(MTT(o),PMT),r=.0021;for(const i of[0,1]){const s=i?1:-1,z=.0017+DINL;cableAt(B,[EN(A,s*(XSO+.0060),YT,0),EN(A,s*(XSO+.0150),YT-.0004,0),EN(A,s*(XSO+.0330),YT-.0100,.0030),EN(A,s*(XSO+.0480),YT-.0420,.0090),...o.c[i],EN(T,DIN[i],YDI-.0060,z+.0300),EN(T,DIN[i],YDI,z+.0080),EN(T,DIN[i],YDI,z-.0020)],JT.sil,r)}B.done();return B});
// cable de red del medidor: cruza la mesa, cae por detrás y se enchufa en la toma que lleva el propio mueble
const ENC=[-.300,-.150];{const B=new Body(SC),z=SCN.tbl.z0+.0280,[x,y]=ENC,w=mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'}),q=(X,Z)=>MX(X,y,z-Z,0,Math.PI);for(const s of[-1,1]){const X=x+s*.0360;B.add(rbox(.0700,.0800,.0090,.0030,.01,3),w,q(X,.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),w,mul(q(X,.0088),AZ)).add(cyl(.0195,-.004,.0004,.0001,36),w,mul(q(X,.0088),AZ));if(s>0)for(const a of[-1,1])B.add(cyl(.0024,0,.0004,.0001,14),M.blk2,mul(q(X+a*.0095,.0093),AZ)).add(rbox(.0050,.0030,.0020,.0004,.01),M.nik,mul(q(X,.0096),MX(0,a*.0185,0)))}
 B.add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(x-.0360,.0094),AZ)).add(cyl(.0055,0,.0200,.0012,20),M.pla,MX(x-.0360,y+.0120,z-.0200));B.done();
 const P=new Body(SC),T=SCN.tbl;P.add(rbox(T.x1-T.x0-.120,-YF-.648,T.z1-T.z0-.120,.002,.10),M.gom,MX((T.x0+T.x1)/2,(YF-.648)/2,(T.z0+T.z1)/2));P.done();P.g.traverse(q=>{q.userData.noFit=true})}
const RED=LAY.map(o=>{const B=new Body(SC),T=mul(MTT(o),PMT),m=mul(T,MX(-.0600,.0560,-TD,0,Math.PI)),z0=SCN.tbl.z0,r=.0032,xe=ENC[0]-.0360,ye=ENC[1]+.0300,ze=z0+.0080;cableRed(B,m);
 cableAt(B,[EN(m,0,0,.0380),EN(m,0,-.0006,.0460),EN(m,0,-.0330,o.t[1]<-.05?.0520:.0600),...o.r.map(q=>[q[0],r+.0002,q[1]]),[xe-.0040,r+.0002,z0+.0120],[xe-.0010,.0010,z0-.0050],[xe,-.0200,z0-.0110],[xe,-.0700,z0-.0040],[xe,ye+.0240,ze],[xe,ye,ze],[xe,ye-.0100,ze]],M.cab,r);B.done();return B});
movil(...MV.L.map(b=>b.g));
