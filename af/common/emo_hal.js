/* ================= efecto Hall en metales: fuente de 20 A, placa de cinc, electroimán y soporte ================= */
// De la figura de la ficha, con las medidas del catálogo (m). Usa emo_apa.js, emo_fue.js, emo_sop.js, emo_cob.js y emo_his.js
/* ----- fuente regulada grande, de 0 a 30 V y de 0 a 20 A: instrumentos de aguja arriba, un mando debajo de cada uno y las dos tomas en el centro. Medidas del panel desde el centro del borde de abajo del frente ----- */
const F2={W:.3700,H:.2360,D:.2340,y:.0060,mV:[-.0850,.1860],mA:[.0930,.1860],pi:[.0040,.1870],V:[-.0850,.0880],lV:[-.0850,.1200],A:[.0930,.0880],lA:[.0930,.1200],p:[.0040,.0490],n:[.0040,.0304],w:.0850,h:.0420};
const f2Mar=mat('#e4dfcf',.38,0,{grain:.000010,gs:.018,cloud:.16,scr:.18,id:'f2m'}),f2Agu=mat('#1b1c1e',.45,0,{id:'f2a'});
const f2AN=v=>(-50+100*v)*DEG; // ángulo de la aguja, de 0 a 1
// esfera de un instrumento: vm, fondo de escala; g, de cuánto en cuánto lleva número; m, raya mediana; p, raya pequeña
const f2Esf=(u,vm,g,m,p)=>canvasTex(COARSE?700:1180,COARSE?294:496,(c,cw,ch)=>{const K=cw/79.4,X=v=>(v+39.7)*K,Y=v=>(16.7-v)*K,cy=-17.4,R=25.4;const G=c.createLinearGradient(0,0,0,ch);G.addColorStop(0,'#f1efe6');G.addColorStop(1,'#faf9f3');c.fillStyle=G;c.fillRect(0,0,cw,ch);c.strokeStyle=c.fillStyle='#1d1f22';c.lineCap='butt';
 const L=(a,r0,r1,l)=>{c.lineWidth=l*K;c.beginPath();c.moveTo(X(r0*Math.sin(a)),Y(cy+r0*Math.cos(a)));c.lineTo(X(r1*Math.sin(a)),Y(cy+r1*Math.cos(a)));c.stroke()};c.lineWidth=.34*K;c.beginPath();c.arc(X(0),Y(cy),R*K,-Math.PI/2+f2AN(0),-Math.PI/2+f2AN(1));c.stroke();
 const n=Math.round(vm/p);for(let i=0;i<=n;i++){const v=i*p,E=q=>Math.abs(v/q-Math.round(v/q))<1e-6;L(f2AN(v/vm),R,R+(E(g)?3.1:E(m)?2.4:1.5),E(g)?.60:E(m)?.42:.30)}
 c.textAlign='center';c.textBaseline='alphabetic';c.font='700 '+3.7*K+'px '+FONT;for(let v=0;v<=vm;v+=g){const a=f2AN(v/vm),r=R+4.6;c.fillText(String(v),X(r*Math.sin(a)),Y(cy+r*Math.cos(a)-.9))}
 c.font='600 '+5.6*K+'px '+FONT;c.fillText(u,X(27),Y(-7.4));c.lineWidth=.5*K;c.beginPath();c.moveTo(X(24.7),Y(-9.0));c.lineTo(X(29.3),Y(-9.0));c.stroke();c.font='600 '+2.6*K+'px '+FONT;c.fillText('2,5',X(-28),Y(-8.6))});
// o.k, clave; o.cl: clavijas puestas en p (positivo) y n (negativo): [color, salida]
function fuente20(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,w,h}=F2,F=O.F=MX(0,F2.y,0),Q=(q,z=0)=>MX(q[0],q[1],z);B.push(F);cajaAZ(B,W,H,D,{n:5,ab:Array.from({length:33},(_,i)=>i-16)});espaldaAZ(B,W,H,D,-.1100,RYE,['Fuente regulada','230 V ∼  50/60 Hz','Fusible  T 6,3 A','0 … 30 V ⎓ · 0 … 20 A'],'f20');tomaRed(O,B,F,D,-.1100,RYE);
 hemb(B,Q(F2.p),'r');hemb(B,Q(F2.n),'b');
 [[F2.mV,'V',30,10,5,1,'v'],[F2.mA,'A',20,5,5,1,'a']].forEach(([[x,y],u,vm,g,m,p,id])=>{
  // caja del instrumento, con la esfera hundida; abajo, la tapa del eje, con el tornillo del cero
  const s=rrS(new THREE.Shape(),-w/2,-h/2,w/2,h/2,.0022);s.holes.push(rrS(new THREE.Path(),-w/2+.0032,-h/2+.0088,w/2-.0032,h/2-.0030,.0012));B.add(plancha(s,.0062,.0010,.012,2),f2Mar,Q([x,y],-.0002));
  const t=f2Esf(u,vm,g,m,p);B.add(panG(w-.0056,.0334,.009),mat('#ffffff',.40,0,{map:t,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.8,nocast:true,dust:.02,id:'f2e'+id}),Q([x,y+.0028],.0030));
  B.add(cyl(.0032,.0050,.0066,.0004,24),ME.neg,mul(Q([x,y-.0166]),AZ)).add(rbox(.0044,.0008,.0004,.0001,.01,1),M.blk2,Q([x,y-.0166],.0066));
  const G0=new THREE.Group(),G=new THREE.Group();O.g.add(G0);G0.applyMatrix4(mul(F,Q([x,y-.0146],.0042)));G0.add(G);const A=new Cuerpo(G,{quieto:true});A.add(rbox(.0007,.0262,.0003,.0001,.01,1),f2Agu,MX(0,.0131,0));A.done();O['g'+u]=G});
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(F2[j],.0016),c,a));
 frenteAZ(B,W,H,(x,X,Y)=>{const k=q=>q*1000,cu=([a,b])=>{x.beginPath();const u=k(a),v=k(b),r=17.2,n=36;for(let i=0;i<=n;i++){const t=(-46+92*i/n)*DEG;x[i?'lineTo':'moveTo'](X(u+r*Math.sin(t)),Y(v+r*Math.cos(t)))}for(let i=n;i>=0;i--){const t=(-46+92*i/n)*DEG,e=r+.5+3.4*i/n;x.lineTo(X(u+e*Math.sin(t)),Y(v+e*Math.cos(t)))}x.closePath();x.fill()};
  tx(x,'Fuente regulada  0 … 30 V / 20 A',X(-167),Y(214.6),5.4,'left',600);cu(F2.V);cu(F2.A);tx(x,'V',X(k(F2.V[0])),Y(128.6),7.2,'center',600);tx(x,'A',X(k(F2.A[0])),Y(128.6),7.2,'center',600);tx(x,'Encendida',X(k(F2.pi[0])),Y(194.6),4.4);
  tx(x,'0 … 30 V ⎓',X(k(F2.p[0])),Y(69.4),5.0);tx(x,'0 … 20 A',X(k(F2.p[0])),Y(61.8),5.0);tx(x,'+',X(k(F2.p[0])+12.6),Y(46.8),6.0);tx(x,'−',X(k(F2.n[0])+12.6),Y(28.4),6.0)},'f20',COARSE?5:7);
 B.pop();patasA(B,W,D,F2.y);B.done();
 O.V=mandoG(O,F,...F2.V,{v1:30,k:1.12,rd:.0215});O.A=mandoG(O,F,...F2.A,{v1:20,k:1.12,rd:.0215});
 O.led=piloto(O,mul(F,Q(F2.pi)),PIV,PIVo,.0024);O.lvo=piloto(O,mul(F,Q(F2.lV)),PIV,PIVo,.0019);O.lim=piloto(O,mul(F,Q(F2.lA)),PIR,PIRo,.0019);O.led(1);O.lvo(0);O.lim(0);B.enc=v=>{O.sinRed=!v;O.led(v);if(O.alRed)O.alRed(v)};
 // agujas: I, V, lo que tienen que marcar; paso(dt): se acercan en unas décimas. Devuelve true mientras se mueven
 O.ag=[0,0];O.meta=[0,0];O.gira=()=>{O.gA.rotation.z=-f2AN(O.ag[0]/20);O.gV.rotation.z=-f2AN(O.ag[1]/30)};O.marca=(I,V)=>{const a=cl(I,0,20.8),b=cl(V,0,31);if(Math.abs(a-O.meta[0])<1e-5&&Math.abs(b-O.meta[1])<1e-5)return false;O.meta=[a,b];return true};
 O.paso=dt=>{let m=false;const k=1-Math.exp(-dt/.11);[20,30].forEach((f,i)=>{const d=O.meta[i]-O.ag[i];if(!d)return;O.ag[i]=Math.abs(d)<f*4e-4?O.meta[i]:O.ag[i]+d*k;m=true});if(m)O.gira();return m};O.ya=()=>{O.ag=O.meta.slice();O.gira()};O.gira();
 O.vista=()=>{const n=rumbo(O.W,0,0,1),t=2*Math.tan(CAM.fov*DEG/2);return [hacia(O.W,0,.120,0),Math.max(.29/t,.42/(t*CAM.aspect)),Math.atan2(n.x,n.z),.16]};O.cen=()=>hacia(O.W,0,.12,-.06);return O}
/* ================= electroimán: núcleo de chapas en U, en su pie, con dos piezas polares ================= */
// g: entrehierro; yp: altura de su centro; los polos, de 30 × 30 × 48 mm, se apoyan en las ramas. Marco: x, de un polo al otro; y, arriba, desde la mesa; z, delante
const HA={g:.0100,p:.0480,yp:HI.b0+HI.H[1]+.0150,xs:-.0298,zs:-.1500};
function imanH(k){const O=apa(k),B=O.B=new Cuerpo(O.g),{a,ex,b0}=HI,H=HI.H[1],{g,p,yp}=HA,fr=MX(0,0,0,Math.PI/2),tr=MX(0,0,0,-Math.PI/2);pieH(B);
 B.add(G_UHI[1],hiMar,MX(0,b0,0));for(const s of[-1,1]){B.add(rbox(a-.0014,.0004,a-.0014,.0001,.008,1),hiLam,MX(s*ex,b0+H,0));for(const q of[-1,1])B.add(cyl(.0021,-.0001,.0003,.0001,20),M.blk2,mul(MX(s*ex,b0+H-.0072,q*a/2),q>0?fr:tr));
  // pieza polar: hierro pintado, con la cara del polo y la de abajo al aire
  const x=s*(g/2+p/2);B.add(rbox(p,a,a,.0011,.010,2),hiPin,MX(x,yp,0)).add(rbox(.0004,a-.0024,a-.0024,.0001,.008,1),hiCar,MX(s*(g/2+.00012),yp,0))}
 B.done();O.cen=()=>hacia(O.W,0,yp-.02,0);return O}
/* ================= placa del efecto Hall ================= */
// Circuito impreso de 160 × 100 mm con una hoja de cinc de 25 µm en el centro de la cinta de cobre. Marco: origen en el centro de la hoja; x, perpendicular a la placa, hacia la cara de la hoja; y, arriba; z, a lo largo de la cinta, con la varilla en −z. Las tomas y el potenciómetro van en la cara de atrás
const HP={t:.0016,w:.1600,y0:-.0510,y1:.0490,yi:.0294,yf:-.0430,yv:-.0265,xb:-.0066,lz:.0180,ly:.0125,po:[.0310,-.0470],ex:-.0058};
const haFR=mat('#adb740',.34,0,{grain:.000008,gs:.004,cloud:.14,scr:.20,id:'haf',frag:'{vec2 q=vOP.zy;float w=clamp((.0009/max(length(fwidth(vOP)),1e-7)-.6)/1.6,0.,1.),a=sin(q.x*5200.)*sin(q.y*5200.);diffuseColor.rgb*=1.+.035*a*w;}'}),
 haCan=mat('#c9c98a',.60,0,{cloud:.2,id:'hac'}),haZn=mat('#c6cacd',.36,.82,{cloud:.40,scr:.55,grain:.000030,gs:.030,id:'haz',after:'{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.6);}'}),haEs=mat('#c2c6c8',.26,.88,{cloud:.30,grain:.000040,gs:.008,id:'hae'}),haZo=mat('#1a1b1e',.36,0,{grain:.000014,gs:.02,cloud:.18,scr:.18,id:'hao',after:GRIS}),haPo=mat('#23509b',.36,0,{grain:.000010,gs:.02,cloud:.15,scr:.12,id:'hap'}),haCe=mat('#cdb68a',.44,0,{cloud:.12,id:'har'});
// de los milímetros medidos en la placa tumbada, desde el borde de la varilla (u) y desde arriba (v), al marco
const haP=(u,v,x=0)=>[x,HP.y1-v/1000,u/1000-HP.w/2];
const G_GOT=lathe([[0,-.0004],[.0020,-.0004],[.0019,.00012],[.0012,.00042],[.00078,.00092],[.00062,.0015],[.0004,.0017],[0,.00172]],.0002,18),G_ZOC=(()=>{const s=rrS(new THREE.Shape(),-.0050,-.0055,.0050,.0055,.0012),h=new THREE.Path();h.absarc(0,-.0003,.0031,0,2*Math.PI,true);s.holes.push(h);const b=.0005;return crease(new THREE.ExtrudeGeometry(s,{depth:.0220-2*b,steps:2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:7}).translate(0,0,b-.0220),36)})();
// toma tumbada: m, su boca, con el eje z hacia fuera; el lado de la placa queda en +x (e = 1) o en −x (−1) de m
const zocH=(B,m,c)=>{B.add(G_ZOC,haZo,mul(m,MX(0,0,0,0,0,Math.PI/2))).add(ring(.0020,.0030,-.0060,-.0004,.0002,18),M.nik,mul(m,AZ)).add(cyl(.0034,-.0218,-.0206,.0002,18),haZo,mul(m,AZ)).add(lathe([[.0021,-.0040],[0,-.0040]],.0001,16),M.blk2,mul(m,AZ));if(c)B.add(ring(.0031,.0044,-.0002,.0006,.0002,26),SKC[c],mul(m,AZ))};
// tomas: hr y hb, tensión Hall, arriba y abajo; il, corriente, en el extremo de la varilla; ic, corriente, en el otro
const HZO={hr:[-1,HP.yi,'r'],hb:[-1,HP.yf,'b'],il:[-1,0,'k'],ic:[1,0,'k']},hzM=j=>{const [s,y]=HZO[j];return s<0?MX(HP.xb,y,-HP.w/2-.0002,0,Math.PI):MX(HP.xb,y,HP.w/2+.0002)};
function placaH(k,cl){const O=apa(k),B=O.B=new Cuerpo(O.g),{t,w,y0,y1,lz,ly,po,yv,ex}=HP,ym=(y0+y1)/2,fr=MX(0,0,0,0,Math.PI/2),X=t/2;
 // placa, con los cantos más claros
 B.add(rbox(t-.0001,y1-y0,w,.0002,.012,1),haCan,MX(0,ym,0));for(const s of[-1,1])B.add(panG(w-.0006,y1-y0-.0006,.012),haFR,mul(MX(s*X,ym,0),MX(0,0,0,0,s*Math.PI/2)));
 // pistas de cobre bajo la laca, taladros y rótulos: la cara de la hoja
 const cu='rgba(150,112,46,.80)',cl2='rgba(66,78,14,.88)';rotulo(B,w-.0006,y1-y0-.0006,COARSE?8:12,(x,U,V)=>{const P=(u,v)=>[U-(u-.3),v-.3],R=(u0,v0,u1,v1,r=0)=>{const [a,b]=P(u1,v0);x.beginPath();r&&x.roundRect?x.roundRect(a,b,u1-u0,v1-v0,r):x.rect(a,b,u1-u0,v1-v0);x.fill()},L=(...q)=>{x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](...P(...p)));x.stroke()};
  x.fillStyle=cu;R(4,36.2,156.5,61.8,8);R(5.5,17.2,25.5,22,2.4);R(6.5,89.6,28.5,94.4,2.4);x.strokeStyle=cu;x.lineWidth=.9;x.lineJoin='round';L([78.6,36.5],[78.6,14],[56.5,14]);L([82.2,36.5],[82.2,20.5],[56.5,20.5]);L([44.5,14],[36.5,14]);L([44.5,20.5],[36.5,20.5]);L([30.5,19.6],[24,19.6]);L([80.4,61.5],[80.4,92],[27,92]);
  x.fillStyle=cl2;const T=(t,u,v,h,a='left')=>{const [p,q]=P(u,v);tx(x,t,p,q,h,a,600)};T('Efecto Hall · cinc',152,10,5.2);T('hoja de 25 µm · máx. 20 A',152,16.6,3.7);T('I',12,33.4,5);T('I',148,33.4,5);x.font='italic 600 5px '+FONT;{const [a,b]=P(12.6,86.6);x.fillText('U',a-1,b)}{const [a,b]=P(12.6,14.6);x.fillText('U',a-1,b)}},'hap1',mul(MX(X+.00010,ym,0),fr));
 // hoja de cinc soldada a la cinta por sus dos extremos
 B.add(rbox(.0001,2*ly,2*lz,.00003,.0040,1),haZn,MX(X+.00016,0,0));for(const s of[-1,1])B.add(tiraP([[-.0010,0],[-.0004,.00026],[.0004,.00030],[.0011,0]],2*ly-.0004,.0002,3),haEs,mul(MX(X+.00012,0,s*lz),new THREE.Matrix4().makeBasis(V3(0,1,0),V3(1,0,0),V3(0,0,-1))));
 // puntas soldadas y remaches de la varilla
 const go=(u,v,e=1)=>{const [,y,z]=haP(u,v);B.add(G_GOT,haEs,mul(MX(X,y,z,0,0,-Math.PI/2),new THREE.Matrix4().makeScale(e,1,e)))};for(const [u,v,e] of[[8.5,19.6,1.1],[23.5,19.6,1.1],[8.5,49,1.35],[27,49,1.35],[10,92,1.1],[26,92,1.1],[135.5,49,1.35],[152,49,1.35],[30.5,19.6],[36.5,14],[36.5,20.5],[44.5,14],[44.5,20.5],[56.5,14],[56.5,20.5]])go(u,v,e);
 for(const u of[8.5,16.5]){const [,y,z]=haP(u,75.5);B.add(lathe([[0,-.0002],[.0030,-.0002],[.0028,.0007],[.0016,.0013],[0,.0014]],.0004,22),M.nik,MX(X,y,z,0,0,-Math.PI/2))}
 // por detrás: varilla, tomas, resistencias y potenciómetro
 {const m=mul(MX(ex,yv,0),MX(0,0,0,Math.PI/2)),z=haP(0,0)[2];B.add(cyl(.0050,-.1800,z+.0010,.0006,34,{cell:.02}),M.nik,m).add(rbox(.0050,.0092,.0220,.0006,.01,1),M.nik,MX(-X-.0025,yv,z+.0112))}
 for(const j in HZO)zocH(B,hzM(j),HZO[j][2]==='k'?null:HZO[j][2]);
 for(const v of[14,20.5]){const [,y]=haP(0,v),z0=haP(44.5,0)[2],z1=haP(56.5,0)[2],m=mul(MX(-X-.0014,y,(z0+z1)/2),MX(0,0,0,Math.PI/2));B.add(lathe([[0,-.0033],[.0010,-.0033],[.0013,-.0026],[.0011,-.0018],[.0011,.0018],[.0013,.0026],[.0010,.0033],[0,.0033]],.0003,18),haCe,m);for(const s of[-1,1])B.add(tube([[-X-.0014,y,(z0+z1)/2+s*.0031],[-X-.0014,y,(z0+z1)/2+s*.0050],[-X-.0008,y,(z0+z1)/2+s*.0059],[-X+.0004,y,(z0+z1)/2+s*.0060]],.0003,14,6),M.nik)}
 B.add(rbox(.0062,.0105,.0105,.0006,.01,2),haPo,MX(-X-.0031,po[0],po[1]));
 rotulo(B,.0360,.0050,16,(x,U,V)=>{x.fillStyle='rgba(70,82,14,.9)';tx(x,'Compensación',U/2,3.8,3.7,'center',600)},'hap2',mul(MX(-X-.00012,po[0]+.0098,po[1]+.0100),MX(0,0,0,0,-Math.PI/2)));
 O.cl={};for(const [j,[c,a]] of Object.entries(cl))O.cl[j]=clav(B,hzM(j),c,a);B.done();
 // mando del potenciómetro, de plástico blanco, con su ranura
 O.P=mandoG(O,mul(MX(-X-.0062,po[0],po[1]),MX(0,0,0,0,-Math.PI/2)),0,0,{a0:-150,a1:150,v0:-1,v1:1,rd:.0100,dib(b){b.add(lathe([[0,-.0004],[.0042,-.0004],[.0042,.0030],[.0036,.0036],[0,.0036]],.0004,40,{mod:KN(18,.03),r0:.0042}),M.wht,AZ).add(rbox(.0012,.0066,.0006,.0001,.01,1),M.blk2,MX(0,0,.0035))}});
 O.cen=()=>hacia(O.W,0,0,0);return O}
/* ================= soporte de tres patas, con la varilla de la placa y la sonda de pie ================= */
// En el marco del electroimán. yt: altura de la punta de la sonda; xp: dónde queda su lámina
function soporteH(k,yt,xp,tri=Math.PI/2-.12){const O=apa(k),B=O.B=new Cuerpo(O.g),{xs,zs,yp}=HA,yc=yt+SOH.lh+SOH.zc,yv=yp+HP.yv;triE(B,MX(xs,0,zs,0,tri),hiBas,hiGom);rodQ(B,xs,zs,TRI.y0+.0060,yc+.0400,toGal);
 nuezE(B,xs,yv,zs,HP.ex-xs);nuezE(B,xs,yc,zs,xp-xs);pinzaC(B,mul(MX(xp,yc,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(1,0,0))),.0131,-zs+.0420,.0050,true);
 const N=O.N=new Cuerpo(O.g),e=sondaP(N,mul(MX(xp,yt,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(1,0,0),V3(0,-1,0))));O.cab=()=>O.sal(e);N.done();B.done();O.cen=()=>hacia(O.W,xp,yc-.03,0);return O}
