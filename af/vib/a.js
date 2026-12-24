/* ================= el montaje, en el canto de la mesa ================= */
// Como en la figura del manual: tres mordazas con varilla cuadrada; el hilo va del gancho de la izquierda al dinamómetro, que tira de él desde el tensor de la derecha.
// Medidas (m): YC, altura del hilo sobre las cuñas; YE, la de sus extremos; XG, gancho; XF, final del hilo; XT, eje del tensor; el cero de la escena está en la rendija
const YC=.0455,YE=.0410,XG=-.3620,XF=.3560,XT=.6720,ZV=ZF+.016,XVI=-.3900,XVD=.7260,BAN=new Body(SC);
{for(const [x,y0] of[[XVI,.0001],[0,.0013],[XVD,.0001]]){tableClamp(BAN,x,ZF,TH,{y0});if(x)rodQ(BAN,x,ZV,-.060,.190)}
 // gancho: varilla con la punta doblada, sujeta con una nuez
 nuezPH(BAN,XVI,YE,ZV,Math.PI/2,.0280);BAN.add(cyl(.0050,-.0120,.082,.0010,22),MP.cro,mul(MX(XVI+.0280,YE,0),AZ)).add(tube([[XG,YE,-.0110],[XG,YE,-.0150],[XG,YE+.0025,-.0185],[XG,YE+.0080,-.0190]],.0022,30,12),MP.cro);
 // tensor: horquilla de chapa con su eje, rueda de latón y tornillo sin fin, en el extremo de un vástago
 nuezPH(BAN,XVD,YE,ZV,Math.PI,ZV);BAN.push(MX(XT,YE,0));BAN.add(cyl(.0050,.0120,.120,.0010,22),MP.cro,AXX).add(rbox(.0016,.0220,.0220,.0005,.01),MP.cro,MX(.0120,0,0));for(const s of[-1,1])BAN.add(rbox(.0260,.0220,.0015,.0005,.01),MP.cro,MX(-.0008,0,s*.0110));
 BAN.add(rbox(.0100,.0024,.0085,.0006,.01),MP.cro,MX(-.0085,.0100,.0145)).add(rbox(.0100,.0024,.0085,.0006,.01),MP.cro,MX(-.0085,-.0100,.0145)).pop()}BAN.done();
/* ================= la regla de un metro, sujeta por las mordazas ================= */
const RG0=-.350,RGG=new THREE.Group();SC.add(RGG);const RGL=regla(RGG,1000,18,{H:6.0,big:1.1,col:'#e4e2d8'});RGG.rotation.x=-Math.PI/2;RGG.position.set(RG0,.0006,.0104);
/* ================= las dos cuñas ================= */
// Pie de letrero de plástico gris, triangular: el hilo se apoya en la arista de arriba, que marca el extremo de la parte que vibra
const G_CUN=sheet([[-45,.2],[45,.2],[45,2.6],[1.8,44.5],[1.0,45.0],[-1.0,45.0],[-1.8,44.5],[-45,2.6]],.0200,.0005,[-1,1].map(q=>{const c=new THREE.Path();c.absarc(q*.0340,.0062,.0023,0,2*Math.PI,true);return c})).translate(0,0,-.0100),CUNM=mat('#7f8a8a',.52,0,{grain:.000040,gs:.026,cloud:.25,scr:.30,wear:.45,wcol:'#c3caca',id:'cun'});
const CUN=[0,1].map(()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);B.add(G_CUN,CUNM);B.done();return {g,B}});
/* ================= el hilo ================= */
// Vibra de arriba abajo: la luz va en horizontal, así que su sombra sube y baja sobre la rendija
const RHI=.00048,CHI=['#b3ac9e','#d98452'],INC=0,HI=[0,1].map(i=>cuerda(SC,{n:160,r:RHI,col:CHI[i],me:.92,ro:.22})),HS=HI.map((c,i)=>{c.G.position.y=YC;c.G.rotation.x=INC;const m=new THREE.MeshStandardMaterial({color:lin(CHI[i]),roughness:.22,metalness:.92,envMapIntensity:1}),G=new THREE.Group();G.position.y=YC;SC.add(G);const a=c.tb(m),b=c.tb(m);G.add(a,b);const z=new THREE.Mesh(new THREE.TorusGeometry(.0018,RHI,8,24).rotateX(Math.PI/2),m);z.position.set(XF-.0020,YE-YC,0);G.add(z);a.G=G;return [a,b,z]}); // cada hilo, con su lazada en el dinamómetro
{const L=new Body(SC);L.add(new THREE.TorusGeometry(.0056,RHI,8,30),mat('#b3ac9e',.22,.92,{id:'laz'}),MX(XG,YE,0));L.done()} // lazada en el gancho
/* ================= el dinamómetro de 100 N, tumbado ================= */
const DYT=new THREE.Group();SC.add(DYT);DYT.rotation.x=-.40;const DYN=dinamo(DYT,{n:100,c:'#df7d1c',m:100,gt:-Math.PI/2,e:{p:[1,5,10],n:10,n0:-.5}});DYN.g.rotation.z=-Math.PI/2;
// las cifras de la escala, derechas con el dinamómetro tumbado, como el rótulo «100 N»
for(const q of DYN.E.children){const f=q.material.fragmentShader,g=f.replace(/num\(vec2\(\(s-\(.*?\)\)\/H,-\(y-10\.0000\*k\)\/H\+\.5\),/,'num(vec2(-(y-10.*k)/H,-(s+2.15)/H+.5),');if(g===f)throw Error('escala');q.material.fragmentShader=g;q.material.needsUpdate=true}
/* ================= el tensor: eje con el sedal, rueda y palomilla ================= */
const EJE=new THREE.Group(),PAL=new THREE.Group();SC.add(EJE,PAL);EJE.position.set(XT-.0060,YE,0);PAL.position.set(XT-.0135,YE,.0150);const EJB=new Body(EJE),PAB=new Body(PAL);
EJB.add(cyl(.0024,-.0135,.0165,.0004,20),M.nik,AZ).add(lathe([[0,-.0040],[.0034,-.0040],[.0034,.0040],[0,.0040]],.0004,24,{cell:.0009,mod:null}),mat('#dfe4e6',.35,0,{id:'sed'}),AZ).add(lathe([[0,.0125],[.0058,.0125],[.0058,.0162],[0,.0162]],.0002,162,{mod:t=>{const u=Math.abs(((t*18/(2*Math.PI))%1)-.5)*2;return 1-.17*Math.max(0,Math.min(1,(u-.36)/.34))},r0:.0050}),M.bra,AZ).add(cyl(.0034,.0160,.0170,.0003,24),M.bra,AZ);tornC(EJB,mul(MX(0,0,.0169),AZ),.0021,'ran',M.nik,.4);EJB.done();
PAB.add(cyl(.0014,-.0135,.0180,.0003,18),M.nik).add(rosca(.0017,.0027,-.0070,.0070,.0019,{n:30,q:9}),M.nik).add(lathe([[0,.0112],[.0026,.0112],[.0026,.0150],[.0019,.0170],[0,.0170]],.0003,24),M.nik);
{const e=(a,b,z)=>{const p=[];for(let i=0;i<40;i++){const t=i/40*2*Math.PI;p.push([a*Math.cos(t)*(1+.10*Math.cos(2*t)),b*Math.sin(t)])}return p},q=sheet(e(10.5,7.6),.0016,.0005).translate(0,0,-.0008);PAB.add(q,MP.cro,MX(0,.0242,0));for(const s of[-1,1])for(const x of[-1,1])PAB.add(new THREE.SphereGeometry(1,22,10).scale(.0034,.0046,.0005),MP.cro,MX(x*.0054,.0242,s*.0007))}PAB.done();
// sedal, del gancho del dinamómetro al eje
const SED=new THREE.Mesh(new THREE.CylinderGeometry(.00045,.00045,1,8,1).rotateZ(-Math.PI/2).translate(.5,0,0),new THREE.MeshStandardMaterial({color:lin('#c8d0d3'),roughness:.35,envMapIntensity:.9}));SED.userData.noFit=true;SC.add(SED);
const LZ=new THREE.Mesh(new THREE.TorusGeometry(.0016,.00045,8,22).rotateX(Math.PI/2),SED.material);LZ.userData.noFit=true;SC.add(LZ); // lazada del sedal en el gancho

/* ================= la luz: lámpara detrás del hilo y fotocélula delante, a su misma altura ================= */
// Los dos van enchufados en sendos distribuidores. El de la fotocélula, de pie en la mordaza del centro; el de la lámpara, tumbado y sujeto con una nuez a una varilla con su base. El haz va en horizontal, de la bombilla a la rendija, y el hilo está en medio.
const ZD=ZV,ZR=ZD-DIZ-.0165,ZL=-.0520,YH=YC+.0170+DIZ,ZBB=-.1080,XBB=.0280,ZBU=-.0290;
const caG1=(B,z,q)=>{B.add(rbox(.0340,.0340,.0160,.0020,.009),M.ano,MX(0,YC,z));for(const s of[-1,1])B.add(cyl(.0034,0,.0010,.0003,18),M.nik,mul(MX(s*DIX,YC,z),q))};
const FOT=new Body(SC);{distrib(FOT,MX(0,YC,ZD),.118);caG1(FOT,ZR+.0080,MX(0,0,.0078,Math.PI/2));
 // cara de la fotocélula, hacia la lámpara: chapa con la rendija, paralela al hilo
 FOT.add(rbox(.0250,.0200,.0010,.0004,.006),mat('#c9ccce',.42,.4,{cloud:.25,scr:.4,id:'pre',frag:'if(vON.z<-.7){vec2 p=vec2(vOP.x,vOP.y-'+YC.toFixed(5)+')*1000.;float px=max(fwidth(p.y),1e-4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004),clamp((.45-abs(p.y))/px+.5,0.,1.)*step(abs(p.x),9.));}'}),MX(0,YC,ZR));
 for(const x of[-.0145,.0145])for(const y of[-.0145,.0145])FOT.add(cyl(.0013,-.0002,.0006,.0003,14),M.nik,MX(x,YC+y,ZR+.0002,-Math.PI/2));
 const m=mul(MX(0,YC,ZD+DIZ),MX(0,0,0,0,0,Math.PI/2));adapBNC(FOT,m);bncPlug(FOT,mul(m,MX(0,0,ADZ)))}FOT.done();
const LAM=new Body(SC);{barrelBase(LAM,XBB,ZBB,-.6);rodQ(LAM,XBB,ZBB,.046,.290);nuezPH(LAM,XBB,YH,ZBB,-Math.PI/2,XBB);
 const h=MX(0,YH,ZL,Math.PI/2);distrib(LAM,h,.100);caG1(LAM,ZL,MX(0,.0170,0));
 for(const [s,c] of[[-1,M.blu],[1,M.red]])plugAt(LAM,MX(s*(DIL+.0004),YH,ZL,0,s*Math.PI/2),c);
 // portalámparas de rosca E10 y su bombilla, a 3 cm del hilo
 LAM.add(ring(.0052,.0072,.0078,.0100,.0005,30),M.ano,MX(0,YC,ZL,Math.PI/2)).add(lathe([[0,.0078],[.0050,.0078],[.0050,.0150],[.0044,.0162],[0,.0162]],.0005,30,{cell:.0008,mod:null}),mat('#b99a55',.30,.9,{id:'ros',frag:'diffuseColor.rgb*=.62+.38*smoothstep(-.5,.5,sin(vOP.z*4200.));'}),MX(0,YC,ZL,Math.PI/2))}LAM.done();
{const g=glassMat({a:.10,e:.62,p:2.0,col:'#fff3d8'}),q=lathe([[0,-.0072],[.0040,-.0070],[.0046,-.0050],[.0054,.0000],[.0040,.0042],[0,.0054]],.0010,26).rotateX(Math.PI/2).translate(0,YC,ZBU);wetMesh(SC,q,g,3)}
const BUL=new THREE.Mesh(new THREE.SphereGeometry(.0026,20,14),new THREE.MeshBasicMaterial({color:lin('#fff1c4'),toneMapped:false}));BUL.position.set(0,YC,ZBU);BUL.scale.x=1.3;BUL.userData.noFit=true;BUL.userData.noFis=true;SC.add(BUL); // el filamento encendido
// mancha de luz sobre la rendija, con la sombra del hilo
const MAN=new THREE.Mesh(new THREE.CircleGeometry(.0098,44),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uA:{value:0}},vertexShader:'varying vec2 vP;void main(){vP=position.xy*1000.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vP;uniform float uA;void main(){float r=length(vP),a=.60*(1.-smoothstep(5.0,9.8,r)),s=1.-clamp((.75+uA-abs(vP.y))/.5,0.,1.)*mix(.85,.30,clamp(uA/2.,0.,1.));gl_FragColor=vec4(vec3(1.,.93,.70)*s,a);}'}));MAN.rotation.y=Math.PI;MAN.position.set(0,YC,ZR-.0009);MAN.userData.noFit=true;SC.add(MAN);
/* ================= los carretes de hilo ================= */
// Cada uno: alas de plástico moldeado con su muesca, tubo hueco, el hilo enrollado espira a espira (la última capa, a medio gastar), el cabo que sale por la muesca y la etiqueta de papel pegada en el ala
// deLejos: de lejos, las espiras de una en una ya no caben en un píxel y el carrete parecía un cilindro liso. En uno de verdad se siguen viendo rayas: grupos de espiras algo más juntas o más separadas. Aquí se dibujan esos grupos, de 2 a 11 espiras, y a cada distancia salen los que miden de tres a siete píxeles
const deLejos=h=>{const o=h.userData.o;o.frag+=`
float hLj=1.;for(int i=0;i<4;i++){float L=i==0?1.6:i==1?3.05:i==2?5.7:10.7,n=L/max(hp,1e-4),w=smoothstep(1.9,3.,n)*(1.-smoothstep(4.6,8.4,n)),v=vUU.x/L+(texture2D(tN,vec2(vUU.y*1.9+float(i)*.31,.17+float(i)*.23)).g-.5)*.5,c=floor(v),t=abs(fract(v)-.5)*2.,q=fract(sin(c*(17.13+float(i)))*9173.7);hLj*=1.-w*(.46*smoothstep(.40,1.,t)*(.55+.45*q)-.12*(q-.3));}
diffuseColor.rgb*=hLj;IR.rgb*=.5+.5*hLj;`;o.after=(o.after||'')+'radiance*=hLj;';return h};
const CAR=new Body(SC);{const pl=mat('#e6e3da',.42,0,{grain:.000030,gs:.018,cloud:.3,scr:.35,wear:.3,wcol:'#f6f4ee',dust:.10,id:'crt'});
 const carrete=(x,z,gi,o)=>{const Ra=.0190,Rh=.0166,y0=.0026,y1=.0352,p=o.p,m=MX(x,0,z,0,gi),yc=y0+(y1-y0)*o.q,a0=.55,mu=t=>{const d=Math.abs(((t-a0+3*Math.PI)%(2*Math.PI))-Math.PI);return 1-.105*Math.max(0,1-d/.085)},R2=Rh-p*.87;
  for(const [a,b,c] of[[.0001,.0026,1],[.0352,.0378,0]])CAR.add(lathe(c?[[.0058,a],[Ra,a],[Ra,b],[.0058,b]]:[[.0058,a],[Ra,a],[Ra,b],[Ra-.0011,b],[Ra-.0014,b-.0004],[.0078,b-.0004],[.0074,b+.0003],[.0058,b+.0003]],.0003,96,{cl:true,mod:mu,r0:.0172,cell:.0045}),pl,m);
  CAR.add(lathe([[.0058,y0-.0004],[.0058,y1+.0004]],.0001,40,{cell:.004,cl:false}).scale(1,1,1),o.den,m).add(cyl(.0100,y0-.0002,y1+.0002,.0002,36),pl,m);
  const h=deLejos(hiloMat(o.id,o.c,o.ro+.06,.58,{irr:o.irr})),r=p*.5;CAR.add(devanado(R2,y0,y1,p,{sg:-1,n:80,k:12}),h,m).add(devanado(Rh,y0,yc,p,{sg:1,esc:true,bar:.00010,n:80,k:10}),h,m);
  // el cabo: deja la última espira, cruza la capa de abajo, sube, dobla en la muesca y queda suelto, con el recuerdo de la curva del carrete
  const P=[],q=(a,R,y)=>P.push([R*Math.cos(a),y,R*Math.sin(a)]);for(let i=0;i<=10;i++){const t=i/10;q(a0-2.1+2.0*t,Rh-r*.5+(t>.85?(t-.85)*.004:0),yc-p*.4+(y1-.0006-yc)*Math.pow(t,1.5))}q(a0-.02,Rh+.0012,y1+.0006);q(a0+.02,Rh+.0019,y1+.0026);q(a0+.10,Rh+.0040,y1+.0052);for(let i=1;i<=6;i++){const t=i/6;q(a0+.10+o.lb*t,Rh+.0040+.0060*t+o.la*t*t,y1+.0052+o.lh*Math.sin(t*2.4))}
  CAR.add(hebra(P,r,110,9),h,m);
  rotulo(CAR,.0350,.0350,20,(X,w)=>{const c=w/2;X.save();X.translate(c,c);X.beginPath();X.arc(0,0,16.4,0,2*Math.PI);X.moveTo(8.2,0);X.arc(0,0,8.2,0,2*Math.PI,true);X.clip('evenodd');X.fillStyle='#f3ecd6';X.fillRect(-20,-20,40,40);X.fillStyle=o.et;X.beginPath();X.arc(0,0,16.4,Math.PI*1.02,Math.PI*1.98);X.arc(0,0,12.0,Math.PI*1.98,Math.PI*1.02,true);X.closePath();X.fill();
    for(let i=0;i<260;i++){X.fillStyle='rgba(120,95,50,'+(.02+.05*rnd())+')';X.fillRect(-17+34*rnd(),-17+34*rnd(),.1+.7*rnd(),.08)}X.restore();X.save();X.translate(c,c);X.textBaseline='middle';X.fillStyle='#fff';X.textAlign='center';X.font='700 2.5px '+FONT;{const t=o.t[0],n=t.length;let L=0;const W=[...t].map(u=>X.measureText(u).width+.22);const T=W.reduce((a,b)=>a+b,0);[...t].forEach((u,i)=>{const a=-Math.PI/2+(L+W[i]/2-T/2)/14.1;X.save();X.rotate(a+Math.PI/2);X.translate(0,-14.2);X.fillText(u,0,0);X.restore();L+=W[i]})}
    X.fillStyle='#26282b';X.font='700 2.7px '+FONT;X.fillText(o.t[1],0,10.2);X.font='500 1.75px '+FONT;X.fillText(o.t[2],0,13.1);X.strokeStyle='rgba(60,50,30,.45)';X.lineWidth=.12;X.beginPath();X.arc(0,0,16.3,0,2*Math.PI);X.stroke();X.beginPath();X.arc(0,0,8.3,0,2*Math.PI);X.stroke();X.restore()},'car'+o.id,mul(m,MX(0,.0378-.0003,0,-Math.PI/2,0,o.gr)))};
 const den=mat('#cfccc2',.6,0,{side:THREE.DoubleSide,id:'crd'});
 carrete(-.235,-.130,.35,{id:'k',c:'#c3bcae',ro:.24,p:.00040,q:.72,irr:.6,den,et:'#5b6470',gr:.2,lb:.85,la:.0040,lh:.0045,t:['HILO DE CONSTANTÁN','Ø 0,40 mm','100 m · 3,9 Ω/m']});
 carrete(-.183,-.112,-.5,{id:'u',c:'#e08a58',ro:.17,p:.00050,q:.58,irr:.8,den,et:'#a8441f',gr:-.75,lb:1.05,la:.0060,lh:.0030,t:['HILO DE COBRE','Ø 0,50 mm','50 m · 0,09 Ω/m']})}CAR.done();

/* ================= amplificador y contador ================= */
// Los de la foto del laboratorio (mec_acu.js): caja azul marino y frente blanco. AMP.F, CON.F: marco de su frente. La señal sale del amplificador dos veces: por el conector coaxial, al osciloscopio, y por las dos hembrillas, al contador; de los 5 V del contador sale la corriente de la lámpara
const AMX=.142,COX=.412,AMZ=-.222,AMP=ampliV({k:'amp',bin:1,bnc:1,cl:{y:['y','r',-90],k:['k1','b',-90]}}).sit(AMX,AMZ),CON=contadorV({k:'con',cl:{p:['p','r',-90],n:['n','b',-90],a:['v1','r',-90],b:['v2','b',-90]}}).sit(COX,AMZ),DSC=CON.D,DCM=CON.P;

/* ================= el osciloscopio ================= */
// Analógico, como el de la foto de la ficha de Mecánica Clásica; aquí, con todos sus mandos vivos (mec_osc.js). Enseña la señal amplificada de la fotocélula
const OSC=osciloscopioV(-.190,-.225,trazaV);
/* ================= cables ================= */
{const CAB=new Body(SC),w=(m,p)=>{const v=V3(...p).applyMatrix4(m);return [v.x,v.y,v.z]},R=.0024,zc=ZD+DIZ+ADZ+BNCL,rec=(e,l)=>{const v=e.p.clone().addScaledVector(e.d,l);return [v.x,v.y,v.z]};
 // de la fotocélula, por delante y por encima del hilo, a la entrada del amplificador
 {const e=AMP.sal(AMP.bin);cableAt(CAB,[[0,YC,zc-.002],[0,YC-.0010,zc+.010],[.0170,YC-.0030,zc+.026],[.0480,YC+.0040,zc+.012],[.0700,.0700,.0800],[.0790,.0940,.0200],[.0790,.0990,-.0500],[.0780,.0930,-.1150],rec(e,.022),rec(e,.010),rec(e,-.002)],M.cab,R)}
 // de su salida, al contador, tendidos en la mesa entre los dos
 cabo(CAB,AMP.sal(AMP.cl.y),CON.sal(CON.cl.p),[[.1830,-.1490],[.2500,-.1330],[.3240,-.1430]]);cabo(CAB,AMP.sal(AMP.cl.k),CON.sal(CON.cl.n),[[.1790,-.1560],[.2470,-.1400],[.3240,-.1520]]);
 // y por el coaxial, al osciloscopio
 {const e=AMP.sal(AMP.bnc),K=(x,y,v)=>w(OSC.M,[x,y,v]),[bx,by]=OBN[0],zb=BNCL-.0030;cableAt(CAB,[rec(e,-.002),rec(e,.008),[AMX+.0540,.0560,-.1520],[AMX+.0420,.0130,-.1240],[.1300,.0026,-.1130],[.0800,.0026,-.1290],[.0420,.0026,-.1500],[.0020,.0026,-.1540],[-.0400,.0026,-.1390],[-.0820,.0050,-.1290],[-.1180,.0260,-.1270],[-.1500,.0640,-.1360],K(bx+.0060,by-.0060,zb+.0340),K(bx,by-.0006,zb+.0100),K(bx,by,zb)],M.cab,R)}
 // de los 5 V del contador a la lámpara
 {const x=DIL+.0004+PLUGL,E=s=>({p:V3(s*(x-.002),YH,ZL),d:V3(s,0,0),c:s>0?'r':'b'});cabo(CAB,E(1),CON.sal(CON.cl.a),[[.1300,-.0860],[.2300,-.0960],[.3500,-.1010],[.4600,-.1160]]);
 cabo(CAB,E(-1),CON.sal(CON.cl.b),[[-.0720,.0300,ZL-.0030],[-.0560,-.0600],[-.0100,-.0560],[.0500,-.0560],[.1300,-.0760],[.2300,-.0860],[.3500,-.0910],[.4600,-.1050]])}
 // los tres aparatos, enchufados a la red
 cabo(CAB,...redA(AMP.red(),AMX-.060),{mt:M.cab});cabo(CAB,...redA(CON.red(),COX-.060),{mt:M.cab});
 {const m=mul(OSC.M,MX(.0600,.0480,-OSD,0,Math.PI)),q=(y,z)=>{const v=V3(0,y,z).applyMatrix4(m);return [v.x,v.y,v.z]};cableRed(CAB,m,null,.0032);const e=q(0,.0380),f=q(-.0004,.0480);cableAt(CAB,[e,f,[f[0],f[1]-.0150,f[2]-.0130],[f[0],f[1]-.0500,f[2]-.0170],[f[0],f[1]-.1400,f[2]-.0180],[f[0],-.3200,f[2]-.0180],[f[0],-.6480,f[2]-.0180]],M.cab,.0032,{libre:1})}
CAB.done()}
// lo que se mueve: su sombra se calcula en cada fotograma
movil(...CUN.map(c=>c.g),DYT,EJE,PAL);
/* ================= el dedo que pulsa el hilo ================= */
// Solo se ve mientras lo pulsa. SDE: su sombra en el tablero, muy suave
const DEDO=mano(SC),SDE=(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uA:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float uA;void main(){float q=exp(-dot(u,u)*3.2)-.04;if(q<=0.)discard;gl_FragColor=vec4(.02,.04,.08,q*uA);}'}),g=new THREE.PlaneGeometry(.050,.110).rotateX(-Math.PI/2).rotateY(-.62),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getZ(i)>ZF)p.setZ(i,ZF);const q=new THREE.Mesh(g,m);q.renderOrder=1;q.userData.noFit=true;q.visible=false;SC.add(q);return q})();
// la mesa, sin manchas de sombra, y la luz de un día claro, como en las demás prácticas de Mecánica (mec_m2.js)
mesaLisa();revela({g:[1.028,1.012,1.007]});reflejoLigero();alcance();
