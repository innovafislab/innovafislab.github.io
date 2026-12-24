/* ================= pérdidas por histéresis: núcleos en U con su yugo, bobinas de 600 espiras, sonda Hall plana y su teslámetro ================= */
// De las fotos del laboratorio, con las medidas del catálogo (m). Marco del núcleo: x, a lo largo del yugo; y, arriba, desde la mesa; z, delante. Usa emo_sop.js y emo_cob.js
// a: lado de la sección; W: ancho de la U y largo del yugo; H: alto de la U, la maciza y la laminada; ex: eje de cada rama; b0: a qué altura queda la U dentro del pie; bw, bd, bh: pie; ch: alto de una bobina; yc: dónde se apoya; d: grueso de la sonda
const HI={a:.0300,W:.1020,H:[.1100,.1050],ex:.0360,b0:.0170,bw:.1240,bd:.1000,bh:.0350,ch:.0660,yc:.0473,d:.0020};
const hiPin=mat('#83837f',.44,.06,{id:'hip',cloud:.22,scr:.20,wear:.50,wcol:'#6e685f',frag:`{vec3 n=normalize(vON);float w=clamp((.0016/max(length(fwidth(vOP)),1e-7)-.6)/1.6,0.,1.);vec3 qx=dFdx(vOP),qy=dFdy(vOP);
#define HPA(q) tri((q)*38.,n).r
float h0=HPA(vOP);normal=bumpG(normal,-vViewPosition,(HPA(vOP+qx)-h0)*.00011*w,(HPA(vOP+qy)-h0)*.00011*w);diffuseColor.rgb*=.90+.18*h0;}`}), // pintura gris martillada
 hiCar=mat('#9b907f',.40,.62,{id:'hic',cloud:.35,scr:.40,frag:'{float v=texture2D(tN,vec2(vOP.x*3.+vOP.y*2.,vOP.z*160.)).r,g=texture2D(tN,vOP.xz*23.+vOP.y*5.).g,h=clamp((.0010/max(fwidth(vOP.z),1e-6)-.6)/1.6,0.,1.);diffuseColor.rgb*=mix(1.,.80+.36*v,h);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.112,.060),smoothstep(.46,.76,g)*.60);roughnessFactor=clamp(roughnessFactor+(g-.5)*.3,.2,.9);}'}), // cara de hierro rectificada, algo oxidada
 hiLam=mat('#7d8184',.38,.72,{id:'hil',cloud:.25,scr:.30,frag:'{float v=texture2D(tN,vec2(.31,vOP.z*46.)).r*.55+texture2D(tN,vec2(vOP.y*.6+vOP.x*.4,vOP.z*150.)).r*.45,h=clamp((.0010/max(fwidth(vOP.z),1e-6)-.6)/1.6,0.,1.);diffuseColor.rgb*=mix(1.,.58+.70*v,h);roughnessFactor=clamp(roughnessFactor+(v-.5)*.35*h,.2,.9);}'}), // la misma cara, en el de chapas
 hiMar=mat('#1b1e3b',.30,.02,{id:'him',grain:.000008,gs:.02,cloud:.30,scr:.60,wear:.40,wcol:'#8a8f9c',after:'{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.45);}'}), // esmalte azul marino
 hiAzu=mat('#394285',.30,0,{id:'hia',grain:.000012,gs:.022,cloud:.18,scr:.30,wear:.14,wcol:'#7a84bd'}),   // plástico azul de las bobinas
 hiNeg=mat('#111219',.28,.02,{id:'hin',grain:.000012,gs:.02,cloud:.22,scr:.45,after:GRIS}),               // pie, casi negro
 hiCol=mat('#cdd4c2',.30,0,{id:'hio',cloud:.15}),hiBla=mat('#5b544d',.46,.18,{id:'hib',grain:.000010,gs:.02,cloud:.25,scr:.45}),hiGom=mat('#b3aa9c',.72,0,{id:'hig',grain:.000020,gs:.02,cloud:.2}),hiBas=mat('#20243f',.50,.04,{id:'hiB',grain:.000050,gs:.012,cloud:.2,scr:.30,wear:.35,wcol:'#7a7f93'}),
 hiAlu=mat('#b9bcbb',.40,.30,{id:'hiL',grain:.000014,gs:.010,cloud:.18,scr:.16}),hiTap=mat('#26355a',.48,.02,{id:'hiT',grain:.000040,gs:.020,cloud:.16,scr:.26,wear:.20,wcol:'#5d6a8e'}),
 hiCob=cobreS('h',.95,'#3a1c0c',{irr:.10,col:'#d9763c',ro:.24,raya:0,vet:.12,hf:[.14,.36],luz:[1.5,1.9,1.45],tubos:[[KEYL,.10,3],[[-.18,.93,.32],.17,7.5],[[.52,.80,-.10],.055,7]],lado:'radiance*=mix(1.,.24,smoothstep(.24,.90,abs(normalize(vON).x)));'});
/* ----- núcleo k (0, macizo; 1, de chapas): O.U, la U, con el origen en el centro de su base; O.Y, el yugo, con el origen en el centro de su cara de abajo ----- */
const G_UHI=HI.H.map(H=>{const {a,W}=HI,s=new THREE.Shape(),w=W/2,b=.0008;[[-w,0],[w,0],[w,H],[w-a,H],[w-a,a],[-w+a,a],[-w+a,H],[-w,H]].forEach((q,i)=>s[i?'lineTo':'moveTo'](...q));s.closePath();return fina(crease(new THREE.ExtrudeGeometry(s,{depth:a-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2}).translate(0,0,b-a/2),36),.011)});
function nucleoH(k,i){const {a,W,ex}=HI,H=HI.H[i],mt=i?hiMar:hiPin,ca=i?hiLam:hiCar,pl=(B,w,m)=>B.add(rbox(w,.0004,a-.0014,.0001,.008,1),ca,m),ag=(B,x,y,z,r,q)=>B.add(cyl(r,-.0001,.0003,.0001,20),M.blk2,q?mul(MX(x,y,z),q):MX(x,y,z)),U=apa(k+'u'),Y=apa(k+'y'),A=U.B=new Cuerpo(U.g),C=Y.B=new Cuerpo(Y.g),fr=MX(0,0,0,Math.PI/2),tr=MX(0,0,0,-Math.PI/2);
 A.add(G_UHI[i],mt);for(const s of[-1,1]){pl(A,a-.0014,MX(s*ex,H,0));ag(A,s*ex,H-.00006,0,.0021);ag(A,s*ex,H-.0072,a/2,.0021,fr);ag(A,s*ex,H-.0072,-a/2,.0021,tr)}A.done();
 // yugo: tres agujeros de lado a lado el macizo, con rosca el del centro; dos el de chapas
 C.add(rbox(W,a,a,.0009,.010,2),mt,MX(0,a/2,0));pl(C,W-.0014,MX(0,0,0));for(const s of[-1,1])ag(C,s*ex,a,0,.0021);if(!i){ag(C,0,a,0,.0040);C.add(ring(.0036,.0042,-.0004,.0002,.0001,26),hiCar,MX(0,a,0))}C.done();
 return {k,i,U,Y,H}}
/* ----- pie negro en el que se mete la U ----- */
function pieH(B){const {bw,bd,bh,W,a}=HI;B.add(rbox(bw,bh-.0030,bd,.0042,.011,3),hiNeg,MX(0,(bh-.0030)/2+.0030,0)).add(rbox(bw-.012,.0034,bd-.012,.0008,.02),M.gom,MX(0,.0017,0)).add(rbox(W+.0014,.0004,a+.0014,.0001,.01,1),M.blk2,MX(0,bh,0));
 return rotulo(B,.0460,.0160,16,(x,X,Y)=>{x.fillStyle='#bfc2c2';x.fillRect(0,0,X,Y);x.strokeStyle='#7d8182';x.lineWidth=.5;x.strokeRect(.7,.7,X-1.4,Y-1.4);x.fillStyle='#16181c';tx(x,'Núcleo en U',X/2,6.6,4.8,'center',700);tx(x,'sección 30 mm × 30 mm',X/2,11.6,2.9,'center',600)},'hiR1',MX(0,bh*.52,bd/2+.00012))}
/* ----- las dos bobinas, con sus clavijas: van juntas. s: −1, la de la izquierda, girada media vuelta; 1, la de la derecha ----- */
// contorno de las bridas: redondo por dentro y recto donde empieza la caja de los bornes, en x1
const HB={x0:-.0345,x1:.0446,w:.0350,x2:.0625,x3:.0755,wb:.0362,wc:.0205,yb:[.0155,.0330,.0505],xb:.0800,xc:.0855};
const G_BRH=(()=>{const {x0,x1,w}=HB,R=.0200,q=.0164,s=new THREE.Shape();s.moveTo(x1,-w);s.lineTo(x0+R,-w);s.absarc(x0+R,-w+R,R,-Math.PI/2,-Math.PI,true);s.lineTo(x0,w-R);s.absarc(x0+R,w-R,R,Math.PI,Math.PI/2,true);s.lineTo(x1,w);s.closePath();const h=new THREE.Path();h.moveTo(-q,-q);h.lineTo(-q,q);h.lineTo(q,q);h.lineTo(q,-q);h.closePath();s.holes.push(h);return plancha(s,.0040,.0009,.011,2).rotateX(-Math.PI/2)})();
const G_CJH=(()=>{const {x1,x2,x3,wb,wc}=HB,s=new THREE.Shape();[[x1,-wb],[x2,-wb],[x3,-wc],[x3,wc],[x2,wb],[x1,wb]].forEach((q,i)=>s[i?'lineTo':'moveTo'](...q));s.closePath();return plancha(s,HI.ch+.0008,.0009,.011,2).rotateX(-Math.PI/2)})();
const G_DEV=(()=>{const L=HI.ch-.0078,g=devSup(.0290,2.8,L,.00106,14);g.lo=devSup(.0290,2.8,L,.00106,7);return g})();
function bobH(B,s){const {ch,ex,yc}=HI,{x1,x2,x3,wb,wc,yb,xb,xc}=HB,q=.0155,ac=Math.atan2(x3-x2,wb-wc);B.push(MX(s*ex,yc,0,0,s<0?Math.PI:0));
 B.add(G_BRH,hiAzu).add(G_BRH,hiAzu,MX(0,ch-.0040,0)).add(G_CJH,hiAzu,MX(0,-.0004,0)).add(G_DEV,hiCob,MX(0,ch/2,0,0,0,Math.PI/2));
 // tubo cuadrado por el que pasa la rama, y el fondo oscuro de la caja, con las puntas del hilo
 for(const [x,z,w,d] of[[q+.0006,0,.0012,2*q+.0024],[-q-.0006,0,.0012,2*q+.0024],[0,q+.0006,2*q,.0012],[0,-q-.0006,2*q,.0012]])B.add(rbox(w,ch-.0020,d,.0002,.016,1),hiAzu,MX(x,ch/2,z));
 B.add(rbox(.0006,ch-.0084,2*wb-.0060,.0002,.012,1),M.blk2,MX(x1-.0002,ch/2,0));for(const [y,z] of[[.0100,.0180],[ch-.0120,-.0160]])B.add(tube([[.0288,y,z*.6],[.0340,y+.0010,z*.8],[.0400,y+.0004,z],[x1,y,z]],.00055,16,6),hiCob);
 // rejillas de los costados de la caja, que siguen un poco por el chaflán; muescas de arriba; características, en el chaflán
 for(const v of[-1,1]){for(let i=0;i<8;i++){const y=.0116+i*.0061;B.add(rbox(.0104,.0020,.0008,.0003,.01,1),M.blk2,MX(x2-.0058,y,v*(wb-.0003))).add(rbox(.0008,.0020,.0040,.0003,.01,1),M.blk2,mul(MX(x2,y,v*wb),MX(0,0,0,0,-v*ac),MX(-.0003,0,-v*.0018)))}B.add(rbox(.0096,.0006,.0016,.0002,.01,1),M.blk2,MX(x2-.0070,ch+.0003,v*(wb-.0090),0,v*.10))}
 for(const v of[-1,1])rotulo(B,.0120,.0560,14,(x,X,Y)=>{x.fillStyle='#e9ebf2';x.save();x.translate(X/2,Y/2);x.rotate(-Math.PI/2);tx(x,'600 espiras',0,-.6,5.0,'center',700);tx(x,'2 A    2,5 Ω    9 mH',0,3.9,3.0,'center',600);x.restore()},'hiR2',mul(MX((x2+x3)/2+.00012*Math.cos(ac),ch/2,v*((wb+wc)/2+.00012*Math.sin(ac))),MX(0,0,0,0,v>0?Math.PI/2-ac:Math.PI/2+ac)));
 // sentido del devanado, en blanco, sobre la brida de arriba
 rotulo(B,x1-HB.x0,2*HB.w,12,(x)=>{const p=(u,v)=>[(u-HB.x0*1000),v+HB.w*1000],P=[[44.6,5],[37,4,36,-6,31,-13],[24,-23,8,-28,-2,-28],[-20,-28,-29,-14,-29,0],[-29,16,-18,27.6,-2,28],[8,28.2,14,27.6,20,26]];x.strokeStyle='#eef0f3';x.lineWidth=3.5;x.lineCap='butt';x.beginPath();P.forEach((c,i)=>i?x.bezierCurveTo(...p(c[0],c[1]),...p(c[2],c[3]),...p(c[4],c[5])):x.moveTo(...p(c[0],c[1])));x.stroke()},'hiR3',MX((x1+HB.x0)/2,ch+.00012,0,-Math.PI/2));
 // tres bornes en su resalte; el del centro es una toma que aquí no se usa
 for(const y of yb){const m=MX(x3,y,0,0,0,-Math.PI/2);B.add(lathe([[0,-.0010],[.0076,-.0010],[.0076,.0036],[.0068,.0045],[0,.0045]],.0007,30),hiAzu,m).add(ring(.0024,.0040,.0040,.0050,.0003,22),hiCol,m).add(cyl(.0023,.0040,.0048,.0001,14),M.blk2,m)}
 B.pop();return B}
// borne de una bobina, por fuera del collar claro de su clavija: s, la bobina; j, 0 el de abajo y 2 el de arriba. El eje z sale del borne
const borH=(s,j)=>mul(MX(s*HI.ex,HI.yc,0,0,s<0?Math.PI:0),MX(HB.xc,HB.yb[j],0,0,Math.PI/2));
function bobinasH(k,cl){const O=apa(k),B=O.B=new Cuerpo(O.g);bobH(B,-1);bobH(B,1);O.cl={};for(const [j,[s,t,c,a]] of Object.entries(cl)){const m=borH(s,t);B.add(lathe([[0,-.0062],[.0043,-.0062],[.0043,.0010],[0,.0010]],.0004,20),hiCol,mul(m,AZ));O.cl[j]=clav(B,m,c,a)}B.done();return O}
/* ----- sonda Hall plana, con su pinza, en el soporte de tres patas. O.g: lo fijo (base y varilla), con la varilla en el origen; O.b: lo que gira alrededor de la varilla. La punta de la sonda queda a (−L, y, z1) de la varilla; y: cara de abajo de la lámina ----- */
const SOH={L:.1180,z1:.1540,dn:.0240,h:.2360,r:.1250,w:.0170,y0:.0165,t:.0300,lh:.0800};
const G_TRI=(()=>{const {r,w}=SOH,P=[],R=r*1000,W=w*1000,c=11,q=W/Math.sin(Math.PI/3);for(let i=0;i<3;i++){const a=i*(2*Math.PI)/3,C=Math.cos(a),S=Math.sin(a),p=(u,v,k)=>P.push([u*C-v*S,u*S+v*C,k]);p(R-c,-W,3);p(R,-W+c,3);p(R,W-c,3);p(R-c,W,3);P.push([q*Math.cos(a+Math.PI/3),q*Math.sin(a+Math.PI/3),6])}const b=.0055;return fina(crease(new THREE.ExtrudeGeometry(poliR(P),{depth:SOH.t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:4}).translate(0,0,b),30),.016).rotateX(-Math.PI/2)})();
const G_PTR=lathe([[0,.0003],[.0190,.0003],[.0212,.0020],[.0216,.0060],[.0216,.0130],[.0200,.0165],[0,.0165]],.0010,56,{cell:.008});
function sondaH(k,y,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{L,z1,dn,h,r,y0,t,lh}=SOH,ta=o.tri||0;
 B.push(MX(0,0,0,0,ta));B.add(G_TRI,hiBas,MX(0,y0,0));for(let i=0;i<3;i++){const a=i*(2*Math.PI)/3;B.add(G_PTR,hiGom,MX((r-.0230)*Math.cos(a),0,-(r-.0230)*Math.sin(a)))}palaE(B,mul(MX(0,y0+t*.55,0),MX(0,0,0,0,Math.PI/3),MX(SOH.w/Math.sin(Math.PI/3)-.0030,0,0,0,0,-Math.PI/2)),.0120);B.pop();
 rodQ(B,0,0,y0+.0060,h,toGal);B.done();
 const g=new THREE.Group();O.g.add(g);O.b=g;const N=O.N=new Cuerpo(g),yh=y+.0010,zt=z1,zf=z1-lh,zc=dn; // zf: donde acaba la lámina y empieza el mango; zc: por donde lo coge la pinza
 // lámina, con el sensor cerca de la punta
 N.add(rbox(.0080,HI.d,lh+.0040,.0004,.010,1),hiBla,MX(-L,yh,zt-(lh+.0040)/2)).add(rbox(.0026,.0001,.0020,.00004,.01,1),M.blk2,MX(-L,yh+HI.d/2,zt-.0040));
 // mango: cuello, hombros y cuerpo; por detrás, el cable
 N.add(lathe([[0,0],[.0082,0],[.0094,.0012],[.0112,.0150],[.0112,.0240],[0,.0240]],.0010,36,{cell:.008}),ME.neg,mul(MX(-L,yh,zf+.0006),MX(0,0,0,-Math.PI/2)));
 {const s=poliR([[-8,14,3],[8,14,3],[19,31,6],[19,82,6],[13,88,4],[-13,88,4],[-19,82,6],[-19,31,6]]),b=.0048;N.add(fina(crease(new THREE.ExtrudeGeometry(s,{depth:.0260-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:4}).translate(0,0,b-.0130),34),.012),ME.neg,mul(MX(-L,yh,zf),MX(0,0,0,-Math.PI/2)))}
 for(const [u,v] of[[-10,24],[10,24],[-13,80],[13,80]])N.add(cyl(.0017,0,.0002,.0001,14),M.blk2,MX(-L+u/1000,yh+.0130,zf-v/1000));
 rotulo(N,.0250,.0110,16,(x,X,Y)=>{x.fillStyle='#e4e6e6';tx(x,'Sonda Hall',X/2,4.8,4.0,'center',700);tx(x,'grueso 2,0 mm',X/2,9.2,2.9,'center',600)},'hiR5',MX(-L,yh+.01312,zf-.0745,-Math.PI/2));
 N.add(lathe([[0,0],[.0052,0],[.0050,.0050],[.0036,.0180],[.0030,.0200],[0,.0200]],.0006,24),M.pla,mul(MX(-L,yh,zf-.0874),MX(0,0,0,-Math.PI/2)));
 O.cab=()=>{const m=mul(O.W,new THREE.Matrix4().makeRotationY(g.rotation.y));return {p:hacia(m,-L,yh,zf-.1070),d:rumbo(m,0,0,-1),c:'n'}};
 // pinza y nuez
 pinzaC(N,mul(MX(-L,yh,zc),new THREE.Matrix4().makeBasis(V3(1,0,0),V3(0,0,1),V3(0,-1,0))),.0131,L+.0460,.0050,true);N.push(MX(0,0,0,0,-Math.PI/2));nuezE(N,0,yh,0,dn);N.pop();N.done();
 O.gira=a=>{g.rotation.y=a};O.cen=()=>hacia(O.W,-L*.5,y,z1*.5);return O}
/* ----- teslámetro de sobremesa: caja de aluminio con dos tapas azules a los lados y pantalla de cristal líquido. Cambia solo de alcance: décimas de militesla hasta 200 mT, y unidades desde ahí ----- */
const TF={W:.1720,H:.1080,D:.0650,m:.0110,t:.05,son:[-.0540,.0635],dis:[.0015,.0635,.0470,.0152],pw:[.0560,.0635]};
const teL2=v=>{const u=v*1000,b=Math.abs(u),d=b<199.95?1:0,n=Math.round(b*(d?10:1));if(n>1999)return (u<0?'-':'')+'|1   |-1';const s=String(n).padStart(4,'0').split(''),h=d?2:3;for(let i=0;i<h;i++){if(s[i]==='0')s[i]=' ';else break}return (u<0&&n>0?'-':'')+'|'+s.join('')+'|'+(d?2:-1)};
const teLC=()=>new Disp(640,212,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7f8b7c');g.addColorStop(.14,'#8f9a88');g.addColorStop(1,'#98a390');x.fillStyle=g;x.fillRect(0,0,w,h);const off='rgba(26,35,32,.045)',k=2.72;if(s==='off'){for(let i=0;i<4;i++){x.save();x.translate(118+i*122,34);x.scale(k,k);seg7(x,0,0,' ','#000',off);x.restore()}return}
 const [sg,c,dp]=s.split('|');for(let i=0;i<4;i++){x.save();x.translate(118+i*122,34);x.scale(k,k);seg7(x,0,0,c[i],lcdInk,off);x.restore()}x.fillStyle=lcdInk;if(+dp>=0){x.beginPath();x.arc(118+dp*122+91,34+52*k+4,8.5,0,7);x.fill()}if(sg)x.fillRect(36,100,50,12)});
// tapa del costado: el perfil de lado, más gruesa hacia la mitad de la altura; por detrás sube por encima de la caja
const G_TAF=(()=>{const {H,D,m}=TF,z=D/2,s=new THREE.Shape();[[-z,.0020],[-z+.0020,0],[z-.0030,0],[z,.0030],[z-.0046,H-.0120],[z-.0130,H-.0010],[.0040,H],[.0010,H+.0090],[-z+.0040,H+.0090],[-z,H+.0050]].forEach((q,i)=>s[i?'lineTo':'moveTo'](...q));s.closePath();const b=.0014,g=fina(crease(new THREE.ExtrudeGeometry(s,{depth:m-2*b,steps:2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3}).translate(0,0,b),30),.010).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(1,0,0))),p=g.attributes.position,n=g.attributes.normal,T=y=>.42+.78*Math.pow(Math.sin(Math.PI*cl((y+.012)/(H+.040),0,1)),.8);
 // makeBasis deja el perfil en el plano zy, con el grueso hacia +x
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),k=T(y),dk=(T(y+.0005)-T(y-.0005))/.001,a=n.getX(i)/k,c=n.getY(i)-x*dk*n.getX(i)/k,e=n.getZ(i),l=Math.hypot(a,c,e)||1;p.setX(i,x*k);n.setXYZ(i,a/l,c/l,e/l)}return g})();
function teslaF(k){const O=apa(k),B=O.B=new Cuerpo(O.g),{W,H,D,m,t,son,dis,pw}=TF,w=W-2*m,z=D/2,F=O.F=MX(0,.0004,z-.0030,-t),Q=(x,y,q=0)=>MX(x,y,q),L=O.L=teLC();O.sL=L;
 // cuerpo, y las dos tapas
 B.add(rbox(w+.0010,.0900,D-.0140,.0020,.014,2),hiTap,MX(0,.0460,-.0060)).add(rbox(w+.0010,.0140,D-.0200,.0022,.012,2),hiTap,MX(0,.0968,-.0090));for(const s of[-1,1]){B.push(MX(s*(w/2),0,0));if(s>0)B.add(G_TAF,hiTap);else B.add(G_TAF,hiTap,MX(0,0,0,0,0,0).multiply(new THREE.Matrix4().makeScale(-1,1,1)));B.pop()}
 // frente: listón claro en rampa arriba, chapa y listón de abajo
 B.push(F);B.add(rbox(w-.0004,.0900,.0030,.0004,.010,1),hiAlu,Q(0,.0475,-.0015)).add(panG(w-.0012,.0890,.0090),hiAlu,Q(0,.0475,.00006)).add(rbox(w-.0004,.0032,.0040,.0010,.012,2),toAla,Q(0,.0014,-.0008));B.add(tiraP([[-.0003,.0918],[.0110,.1016],[.0130,.0918]],w-.0004,.0003,12),toAla);
 frisoT(B,w);
 // pantalla con su marco
 {const [x,y,a,b]=dis;B.add(crease(new THREE.ExtrudeGeometry((()=>{const s=rrS(new THREE.Shape(),-.0285,-.0118,.0285,.0118,.0014);s.holes.push(rrS(new THREE.Path(),-a/2,-b/2,a/2,b/2,.0008));return s})(),{depth:.0010,bevelEnabled:true,bevelThickness:.0005,bevelSize:.0005,bevelOffset:-.0005,bevelSegments:2,curveSegments:5}),40),M.blk2,Q(x,y,-.0002));const g=mat('#ffffff',.22,0,{map:L.t,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.7,nocast:true,dust:.02,id:'hilcd'});B.add(new THREE.PlaneGeometry(a,b),g,Q(x,y,.0003));O.mp=g}
 // clavija metálica de la sonda y la de la alimentación
 {const q=mul(Q(...son),AZ);B.add(ring(.0070,.0092,0,.0014,.0004,40),M.blk2,q).add(lathe([[0,.0004],[.0078,.0004],[.0078,.0100],[.0072,.0108],[.0072,.0118],[.0080,.0126],[.0080,.0200],[.0070,.0212],[0,.0212]],.0005,44,{mod:KN(24,.018),r0:.0079}),M.nik,q).add(lathe([[0,.0208],[.0062,.0208],[.0060,.0300],[.0044,.0420],[.0036,.0430],[0,.0430]],.0006,30),M.pla,q);O.son=()=>O.sal(enM(F,{p:hacia(Q(...son),0,0,.0424),d:V3(0,-.34,.94),m:Q(...son),c:'n'}))}
 {const q=mul(Q(...pw),AZ);B.add(ring(.0030,.0046,0,.0010,.0003,26),M.blk2,q).add(lathe([[0,.0004],[.0046,.0004],[.0050,.0014],[.0050,.0120],[.0040,.0136],[0,.0136]],.0006,28),M.pla,q).add(lathe([[0,-.0190],[.0030,-.0190],[.0046,-.0060],[.0046,.0010],[0,.0040]],.0006,22),M.pla,Q(pw[0],pw[1],.0086));O.ali=()=>O.sal(enM(F,{p:hacia(Q(...pw),0,-.0186,.0086),d:V3(0,-1,0),m:Q(...pw),c:'n'}))}
 B.pop();for(const [x,u] of[[-1,-1],[-1,1],[1,-1],[1,1]])B.add(cyl(.0050,0,.0016,.0004,18),M.gom,MX(x*(w/2-.0080),0,u*(z-.0140)));B.done();
 // el valor se refresca unas tres veces por segundo
 let t0=0,pd=0,vl=0;O.lee=v=>{vl=v;const s=O.off?'off':teL2(v);if(s===L.s){clearTimeout(pd);pd=0;return false}const now=performance.now();if(now-t0<330){if(!pd)pd=setTimeout(()=>{pd=0;if(O.lee(vl))refresca()},335-(now-t0));return false}t0=now;clearTimeout(pd);pd=0;return L.set(s)};O.ya=()=>{t0=0};
 L.dom=()=>{const e=Disp.prototype.dom.call(L);e.style.boxShadow='0 0 0 3px #3c4b73,0 0 0 4px rgba(20,30,45,.28),0 3px 9px rgba(20,30,45,.18)';return e};
 O.vista=()=>{const n=rumbo(O.W,0,0,1),d=.135/(2*Math.tan(CAM.fov*DEG/2)),w1=.200/(2*Math.tan(CAM.fov*DEG/2)*CAM.aspect);return [hacia(O.W,0,.055,z),Math.max(d,w1),Math.atan2(n.x,n.z),.26]};O.cen=()=>hacia(O.W,0,.055,0);return O}
// lo impreso en el frente
function frisoT(B,w){return rotulo(B,w-.0040,.0860,12,(x,X,Y)=>{const u=v=>X/2+v,y=v=>Y/2+47.5-v;x.fillStyle='#17191c';tx(x,'Teslámetro',4.5,y(84.5),5.0,'left',700);tx(x,'Sonda',u(-54),y(76.2),3.2,'center',600);tx(x,'12 V ⎓',u(56),y(72.0),3.2,'center',600);tx(x,'0 … 2000 mT',u(1.5),y(44.6),4.6,'center',700);x.fillRect(12,y(22),X-24,.45);tx(x,'Sonda Hall plana, para el entrehierro',u(0),y(13.6),3.3,'center',600)},'hiR4',MX(0,.0475,.00014))}
