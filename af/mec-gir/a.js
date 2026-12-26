/* ================= medidas y valores del montaje ================= */
// El giróscopo de tres ejes del laboratorio: el disco crema con su rodamiento y su tambor, el contrapeso torneado y el eje de acero, que puede girar en horizontal y cabecear. En el borde del disco, la lengüeta de cartón pegada con cinta que corta el haz, como en la foto de la URJC.
// Todo va en metros, con el origen de alturas en la mesa. H0: del suelo a la mesa; YE: altura del eje; XE: canto derecho de la mesa; XD: del pivote al centro del disco. PX, PZE: dónde está el pivote en cada parte: en la primera, junto a la esquina de la mesa, para que la pesa caiga por fuera
const HP=COD.q('giroscopio','Y14Wpgi+jxlt5MMTO96b4rttvCe/u9OOiFzOGwkw+Pn3jMYKaKxpth+8uh+Oxco1Tx1OCes8hwbzshVwcGf3yNsVoO0llEpT/O4LP18frprGKslHJegQKp+umnU8MsOsrhKsTaEz97sa9DlLLSvPwkC3GZNIHaQ4dWdluoZVS0U='),
 H0=.790,YE=.255,XE=SCN.tbl.x1,XD=.150,PX=[XE-.078,-.020],PZE=[.270,0],XCO=-.185,LTB=.026,XTB=XD-HP.d/2-LTB,XHI=XTB+.0100,LCR=.1335,FTB=.0026; // XTB: principio del tambor; XHI: de dónde sale el hilo; LCR: del gancho a la base de la pesa; FTB: grosor de la pestaña del tambor
/* ----- materiales ----- */
const uDI={uGi:{value:0},uNi:{value:1},uEi:{value:new THREE.Vector3(...BAKE.E0)},uEo:{value:new THREE.Vector3(...BAKE.E0)}};
const GK=(n,d)=>t=>1-d*Math.pow(Math.abs(Math.sin(t*n/2)),.6),GM={
 azu:mat('#263e5c',.46,.03,{grain:.000026,gs:.011,cloud:.04,scr:.16,wear:.24,wcol:'#8393a6',dust:0,id:'gaz'}),
 // el disco es redondo: su malla no gira, giran sus marcas. uGi: lo que ha girado; uNi: lo que se distinguen, que de prisa se borran. En sus caras, la luz es sobre todo la que llega a una cara así sin nada delante (uEi, la del tambor; uEo, la otra), más la del resto de la sala: las sombras de piezas tan finas darían rayas. Junto al tambor y al rodamiento, la sombra se da aquí
 dsc:mat('#a89d85',.46,0,{id:'gds',uniforms:uDI,head:'uniform float uGi,uNi;uniform vec3 uEi,uEo;',frag:`{float c=cos(uGi),s=sin(uGi),r=length(vOP.xz),y=abs(vON.y);vec2 q=vec2(vOP.x*c-vOP.z*s,vOP.x*s+vOP.z*c),k=y>.7?q:vec2(atan(q.y,q.x)*.122,vOP.y);vec4 a=texture2D(tN,k*3.1+.2),b=texture2D(tN,k*11.3+.5),d=texture2D(tN,vec2(k.x*.9+k.y*.5,k.y*21.-k.x*9.));
  float m=(.055*(a.g-.5)+.035*(b.g-.5)-.030*smoothstep(.62,.80,b.b)-.05*smoothstep(.70,.86,d.r)*smoothstep(.45,.75,a.b));
  diffuseColor.rgb*=1.+m*uNi;roughnessFactor+=.10*(a.b-.5)*uNi;if(isOrthographic)IR=vec4(${BAKE.E0.map(v=>(v*.80).toFixed(4)).join(',')},1.);else if(y>.7)IR=mix(IR,vec4(vON.y<0.?uEi:uEo,1.),.78);IR.rgb*=mix(.86,1.10,smoothstep(-.125,.125,vWP.y-${YE.toFixed(4)}));IR*=vON.y<-.7?1.-(isOrthographic?.16:.46)*exp(-(r-${HP.r.toFixed(5)})/.0080):vON.y>.7?1.-.30*exp(-(r-.0149)/.0036):1.;}`}),
 aro:mat('#c6c8c9',.27,.90,Object.assign({nocast:true,id:'gao',frag:SURCO(52,.5)},TORNA(),{end:'if(isOrthographic)gl_FragColor.rgb*=.50;'})),
 tam:mat('#c6c8c9',.27,.90,Object.assign({nocast:true,id:'gta',frag:SURCO()},TORNA())),
 lat:mat('#a58c50',.34,.85,{cloud:.2,scr:.3,dust:.05,id:'glt'}),
 // el extremo del eje, sin sombra: tan fino, sobre la cara del disco daría rayas y no una sombra suave
 eje:mat('#d3d6d9',.19,.95,{cloud:.35,scr:.30,dust:.03,nocast:true,id:'gej'}),
 blq:mat('#b6babc',.42,.55,{scr:.22,cloud:.10,dust:.03,id:'gbl',frag:'{float b=texture2D(tN,vec2(vOP.y*2.6,(vOP.x+vOP.z)*43.)).a;roughnessFactor*=.80+.40*b;diffuseColor.rgb*=.95+.10*b;}'}),
 // fundición de aluminio, mate, de la nuez
 fun:mat('#a9abac',.44,.48,{grain:.000070,gs:.007,cloud:.16,scr:.20,wear:.20,wcol:'#d6d7d7',dust:.04,id:'gfu'}),
 neg:mat('#19191b',.40,.03,{grain:.00003,gs:.016,cloud:.16,scr:.26,wear:.24,wcol:'#5d5f62',dust:.04,id:'gne'}),
 nea:mat('#19191b',.40,.03,{nocast:true,id:'gnn'}),
 pes:mat('#1c1c1e',.38,.10,{grain:.00004,gs:.014,cloud:.18,scr:.32,wear:.34,wcol:'#77797c',dust:.04,id:'gpe'}),
 // cartón ondulado: las ondas se ven en el canto
 car:mat('#a3845a',.86,0,{grain:.000060,gs:.005,cloud:.30,dust:.05,id:'gca',frag:'{vec3 n=abs(normalize(vON));vec4 a=tz(9.,.1);diffuseColor.rgb*=.90+.18*a.g;if(n.y<.5){float y=(vOP.y-'+XD.toFixed(4)+')*1000.,x=(n.x>n.z?vOP.z:vOP.x)*1000.,w=sin(x*1.05)*.62,l=smoothstep(.34,.16,abs(y-w));diffuseColor.rgb*=mix(.46,1.,max(l,smoothstep(.95,1.10,abs(y))));}}'}),
 cel:mat('#e6e9e6',.12,0,{transparent:true,opacity:.26,nocast:true,depthWrite:false,order:4,side:THREE.DoubleSide,id:'gce'})};
const HIM=hiloM({c:'#bd9c69',ro:.8,r:.00045});
/* ================= la base, con sus dos soportes, y la varilla del pivote ================= */
// GIR: todo el giróscopo, con el origen en la mesa, bajo el pivote. BAS: la base, que en la parte I está algo girada (RHO) para que la segunda varilla quede al lado del eje. DNZ: de una varilla a otra en la nuez
const DNZ=.0280,RHO=Math.asin(DNZ/.145),GIR=new THREE.Group();SC.add(GIR);const BAS=new THREE.Group();GIR.add(BAS);ayz('bas');const BB=new Body(BAS);
BB.add(placaR(redon([[-95,0,2.6],[-95,25,3],[95,25,3],[95,0,2.6],[83,0,.4],[83,1.8,.4],[93.2,1.8,1],[93.2,23.2,1.4],[-93.2,23.2,1.4],[-93.2,1.8,1],[-83,1.8,.4],[-83,0,.4]],1,2),.2500,.0004,[],1,.046).applyMatrix4(MX(-.1975,.0001,0,0,Math.PI/2)),GM.azu);
for(const [x,s] of[[0,1],[-.145,-1]]){const m=MX(x,0,0);BB.add(ring(.0052,.0122,.0248,.0550,.0014,48),GM.neg,m).add(cyl(.0053,.0246,.0262,.0001,20),M.blk2,m);
 const q=mul(MX(x+s*.0118,.0425,0),MX(0,0,0,0,0,-s*Math.PI/2));BB.add(cyl(.0026,0,.0080,.0003,16),GM.lat,q).add(lathe([[0,.0066],[.0080,.0066],[.0082,.0074],[.0082,.0168],[.0076,.0180],[0,.0180]],.0006,72,{mod:GK(30,.05),r0:.0074}),MQ.gri,q)}
varilla(BB,0,0,.0262,.1560,.0050);BB.done();
/* ================= la nuez doble de fundición, con sus dos tornillos de cabeza plana ================= */
// Origen: el eje de la primera varilla, que es y; la segunda, según z, a DNZ en +x. En medio, un taco con una V para cada una; un brazo en C rodea la primera por el lado de +z y otro la segunda por debajo, y en la punta de cada uno entra el tornillo que la aprieta contra su V
const G_NA=(()=>{const h=Math.PI/2,ar=(R,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*DEG;return [-1+R*Math.cos(t),R*Math.sin(t),.01]}),V=[[.55,-6.6,.4],[6.65,-.35,.3],[6.65,.35,.3],[.55,6.6,.4],[2.2,8.4,1],[14.6,8.4,1],[14.6,-8.4,1],[2.2,-8.4,1]],
 v=placaR(redon(V,.5,2),.0170,.0011,[],2,.012).translate(0,0,-.0085),c=placaR(redon([[7.5,3.2,.5],...ar(11.2,34,180,14),[-12.2,-5.4,1.5],[-22.4,-5.4,2.5],...ar(19.2,176,30,16),[16.8,3.2,.5]],.5,3),.0136,.0034,[],3,.012,50).translate(0,0,-.0068),
 // la V y la C se dibujan en el plano x y; m las lleva a su sitio: la primera, al plano x z; la segunda, al x y, vuelta del revés
 A=MX(0,0,0,h),B=mul(MX(.0280,0,0),MX(0,0,0,0,0,Math.PI));return [[v,A],[c,A],[v,B],[c,mul(B,MX(0,0,0,Math.PI),MX(0,0,0,Math.PI))]]})();
function nuezA(B,m,a=0,b=0){B.push(m);for(const [g,q] of G_NA)B.add(g,GM.fun,q);for(const [q,g] of[[MX(0,0,0,0,0,Math.PI/2),a],[mul(MX(.0280,0,0),MX(0,0,0,0,0,-Math.PI/2)),b]]){B.push(q);B.add(lathe([[0,.0118],[.0063,.0118],[.0066,.0130],[.0066,.0232],[.0058,.0244],[0,.0244]],.0008,34),GM.fun).add(cyl(.0029,.0052,.0385,.0004,18,{cell:.0010}),M.nik)
  .add(lathe([[0,.0372],[.0092,.0372],[.0098,.0378],[.0098,.0412],[.0092,.0418],[0,.0418]],.0004,96,{mod:GK(56,.020),r0:.0094}),MQ.tof,MX(0,0,0,0,g));B.pop()}B.pop();return B}
// VAR: la segunda varilla con la nuez; origen, el pie de la varilla. En la parte I va en el segundo soporte de la base y sujeta el eje; en la parte II se quita y queda echada en la mesa, apoyada en las cabezas de los tornillos
const VAR=new THREE.Group();SC.add(VAR);ayz('var');const VB=new Body(VAR);varilla(VB,0,0,0,.2640,.0050);nuezA(VB,MX(0,YE-.0262,0,0,Math.PI/2),.4,1.1);VB.done();
/* ================= la cabeza: gira alrededor de la varilla ================= */
// CAB: origen, el pivote. EJE: cabecea alrededor de z. EY: el mismo eje, con y a lo largo de él, para lo torneado. DIS: lo que gira con el disco
ayz('cab');const CAB=new THREE.Group();GIR.add(CAB);CAB.position.y=YE;const CB=new Body(CAB),EJE=new THREE.Group();CAB.add(EJE);const EY=new THREE.Group();EY.rotation.z=-Math.PI/2;EJE.add(EY);const DIS=new THREE.Group();EY.add(DIS);
CB.add(rbox(.0300,.0885,.0300,.0009,.012,2),GM.blq,MX(0,-.05575,0)).add(cyl(.0060,-.0148,.0148,.0005,34),M.ste,AZ);
// las dos placas: el lado del contrapeso es un arco con la escala del cabeceo
{const p=[];for(let i=0;i<=14;i++){const a=(-47+82*i/14)*DEG;p.push([-42*Math.cos(a),42*Math.sin(a),.01])}const P=redon([[-24,-35,3],[36,-35,5],[36,27,6],[-29,27,3],...p.slice().reverse()],5,5),G=placaR(P,.0025,.0005,[],2,.014).translate(0,0,-.00125);
for(const s of[-1,1]){ayz('esc');CB.add(G,GM.azu,MX(0,0,s*.01640));ayz('cab');const F=(x,y,z=0)=>MX(mm(x),mm(y),s*(.01765+z));
 tornM(CB,mul(F(0,0),MX(0,0,0,s>0?0:Math.PI),AZ),.0040,'ran',M.nik,.5);for(const x of[-8,10])tornM(CB,mul(F(x,-19.5),MX(0,0,0,s>0?0:Math.PI),AZ),.0034,'ran',GM.lat,x*.7);
 // de 130°, arriba, a 50°, con 90° cuando el eje está horizontal
 ayz('esc');rotulo(CB,.0840,.0620,14,(x,w,h)=>{const cx=w/2,cy=h/2-4,q=s>0?-1:1;x.strokeStyle=x.fillStyle='#f6f7f8';x.textBaseline='middle';x.textAlign='center';for(let a=50;a<=130;a+=10){const t=(a-90)*DEG,c=Math.cos(t),d=-Math.sin(t);x.lineWidth=1.10;x.beginPath();x.moveTo(cx+q*41.2*c,cy+41.2*d);x.lineTo(cx+q*32.2*c,cy+32.2*d);x.stroke();if((a-50)%20===0){x.save();x.translate(cx+q*24.4*c,cy+24.4*d);x.rotate(-q*(a-90)*DEG*.94);x.font='700 5.3px '+FONT;x.fillText(a+'°',0,0);x.restore()}}},'ges'+s,mul(MX(0,-.004,s*.01777),MX(0,0,0,0,s>0?0:Math.PI)))}}
ayz('');CB.done();
/* ================= el eje, el contrapeso y el puntero del cabeceo ================= */
const XF=.250,EB=new Body(EY);ayz('eje');{const a=-(HP.rs+.0150),g=-HP.rs,b=XF-.0110;EB.add(lathe([[0,a],[.0046,a],[.0050,a+.0006],[.0050,g-.0017],[.0037,g-.0010],[.0037,g+.0010],[.0050,g+.0017],[.0050,-.0075],[0,-.0075]],.0004,30,{cell:.020}),M.ste).add(cyl(.0040,.0075,XD+HP.d/2-.0030,.0003,28,{cell:.020}),GM.eje).add(lathe([[0,XD+HP.d/2-.0040],[.0040,XD+HP.d/2-.0040],[.0040,b-.0017],[.0029,b-.0010],[.0029,b+.0010],[.0040,b+.0017],[.0040,XF-.0006],[.0036,XF],[0,XF]],.0004,28,{cell:.020}),GM.eje);
 // casquillo en el que se cruzan el eje y el pasador del pivote, y el aro negro que sujeta el rodamiento por fuera
 EB.add(rbox(.0130,.0160,.0140,.0012,.01,2),M.ste).add(ring(.0040,.0062,XD+HP.d/2-.0012,XD+HP.d/2+.0062,.0008,34),GM.nea)}EB.done();
const CNB=new Body(EY);ayz('cnt');{const a=XCO-.0155,b=XCO+.0155;CNB.add(ring(.0050,.0350,a,b,.0010,110,{cell:.010}),MQ.tor);ayz('cnt.tor');const q=MX(0,XCO,0,0,0,Math.PI/2);CNB.add(cyl(.0026,.0340,.0400,.0003,16),GM.lat,q).add(lathe([[0,.0372],[.0094,.0372],[.0100,.0380],[.0100,.0452],[.0092,.0462],[0,.0462]],.0007,72,{mod:GK(30,.05),r0:.0090}),GM.neg,q)}CNB.done();
// puntero: una tira fina doblada, que sale del eje y pasa por delante de la placa
ayz('pun');{const B=new Body(EJE);B.add(placaR(redon([[-52,-1.4,.3],[-39.4,-1.4,.8],[-39.4,1.4,.8],[-52,1.4,.3]],.3,2),.0008,.0002,[],1,.02),M.nik,MX(0,0,.0189)).add(rbox(.0008,.0028,.0150,.0002,.02,1),M.nik,MX(-.0516,0,.0121)).add(ring(.0050,.0070,-.0035,.0035,.0004,26),M.nik,mul(MX(-.0516,0,0),MX(0,0,0,0,0,-Math.PI/2)));B.done()}
/* ================= el disco, con su rodamiento, el tambor y la lengüeta de cartón ================= */
ayz('dsc');const DB=new Body(EY),TB=new Body(EY),y0=XD-HP.d/2,y1=XD+HP.d/2;
DB.add(ring(.0148,HP.R,y0,y1,.0007,160,{cell:.013}),GM.dsc);ayz('dsc.rod');DB.add(ring(.0112,.0149,y1-.0050,y1+.0005,.0004,70),GM.aro).add(cyl(.0113,y1-.0060,y1-.0036,.0002,40),M.blk2).add(ring(.0092,.0112,y1-.0040,y1-.0006,.0003,50),GM.eje).add(ring(.0066,.0092,y1-.0040,y1-.0012,.0002,44),GM.nea).add(ring(.0040,.0066,y1-.0040,y1-.0005,.0003,40),GM.eje).done();
// la pestaña de fuera del tambor, FTB de gruesa: entre ella y el disco se enrolla la cuerda
ayz('tam');TB.add(ring(.0042,HP.r,XTB+FTB-.0003,y0+.0004,.0003,90,{cell:.009}),GM.tam).add(ring(.0042,HP.r+.0052,XTB,XTB+FTB,.0007,100,{cell:.009}),GM.tam).done();
// cinta adhesiva: una tira de ancho w que sigue el camino P, de puntos [radio, y]
const cinta=(P,w,m)=>{const p=[],n=[],I=[],k=m||1;P.forEach(([r,y],i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dr=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dr,dy);for(let j=0;j<=6;j++){const x=(j/6-.5)*w,R=Math.sqrt(Math.max(0,r*r-x*x*k));p.push(x,y,R);n.push(0,dr/l,-dy/l)}if(i)for(let j=0;j<6;j++){const e=(i-1)*7+j;I.push(e,e+1,e+7,e+1,e+8,e+7)}});return geo(p,n,I)};
ayz('len');const FLG=new Body(DIS);{const R=HP.R,c=XD;FLG.add(rbox(.0280,.0026,.0265,.0004,.009,1),GM.car,MX(0,c,R+.01395)).add(rbox(.0280,.0100,.0024,.0004,.009,1),GM.car,MX(0,c+.0040,R+.0014));
 // por fuera y por dentro, del cartón a la cara del disco
 FLG.add(cinta([[R+.0190,c+.00145],[R+.0045,c+.00155],[R+.0030,c+.0032],[R+.0029,c+.0085],[R+.0012,y1-.0002],[R-.0010,y1+.00025],[R-.0230,y1+.00025]],.0190),GM.cel).add(cinta([[R+.0170,c-.00145],[R+.0030,c-.00155],[R+.0010,c-.0030],[R+.0004,c-.0060],[R-.0002,y0-.0002],[R-.0215,y0-.00025]],.0190),GM.cel);
 // y otra tira, a lo largo del canto
 {const a=.36,n=14,p=[],q=[],I=[];for(let i=0;i<=n;i++){const t=-a+2*a*i/n,x=R*Math.sin(t),d=Math.abs(x)<.0150?.0032:.0004+.0028*Math.max(0,1-(Math.abs(x)-.0150)/.0060);for(const y of[c-.0050,c+.0095]){p.push((R+d)*Math.sin(t),y,(R+d)*Math.cos(t));q.push(Math.sin(t),0,Math.cos(t))}if(i){const e=2*i-2;I.push(e,e+2,e+1,e+1,e+2,e+3)}}FLG.add(geo(p,q,I),GM.cel)}}FLG.done();
// con el disco deprisa, la lengüeta se ve como un arco borroso: lo que recorre en un fotograma. uA: dónde está; uW: lo que barre (rad)
const FAN=(()=>{const g=new THREE.RingGeometry(HP.R+.0006,HP.R+.0268,120,1).rotateX(-Math.PI/2).translate(0,XD,0),u={uA:{value:0},uW:{value:1},uK:{value:0}},m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:THREE.DoubleSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 p;uniform float uA,uW,uK;void main(){float a=atan(p.x,p.z),d=mod(uA-a,6.2831853),w=.226,k=min(1.,w/max(uW,.01)),t=smoothstep(0.,w,d)*(1.-smoothstep(uW,uW+w,d));if(uW>6.)t=1.;gl_FragColor=vec4(.565,.470,.345,uK*k*t*.95);}'}));m.renderOrder=6;m.visible=false;m.raycast=()=>{};m.userData.noFit=true;EY.add(m);return {m,u}})();
/* ================= el hilo: lo que queda enrollado en el tambor y el tramo que tira ================= */
// Según se desenrolla, la hélice gira y se acorta por el extremo por el que sale. pon(u, a): quedan u vueltas y el hilo sale por el ángulo a (0, por delante; −90°, por arriba). NVU: vueltas; PAS: lo que avanza en cada una
const NVU=8,PAS=.00098,HEL=(()=>{const S=NVU*40,R=HP.r+.00045,p=[];for(let k=0;k<=S;k++){const u=k/S*NVU,a=u*2*Math.PI;p.push(V3(R*Math.sin(a),XHI-.0040+PAS*u,R*Math.cos(a)))}const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),S,.00045,6,false),m=new THREE.Mesh(g,HIM);EY.add(m);return {m,S,pon(u,a){m.visible=u>.02;if(m.visible){m.rotation.y=a-u*2*Math.PI;g.setDrawRange(0,Math.ceil(Math.min(1,u/NVU)*S)*36)}}}})();
const HLg=hiloL(SC,HIM,.00045),HNU=new THREE.Mesh(new THREE.SphereGeometry(.0016,12,9),HIM);SC.add(HNU);
// el seno que hace el hilo junto al gancho cuando sobra: de fondo 1; se estira en y
const HSE=(()=>{const p=[];for(let i=0;i<=24;i++){const t=i/24;p.push(V3(.0042*Math.cos(Math.PI*t),-Math.sin(Math.PI*t),0))}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),30,.00045,6,false),HIM);m.visible=false;SC.add(m);return m})();
/* ================= la pesa: portapesas de 10 g con una pesa de 50 g y otra de 10 g ================= */
// Origen: dentro del gancho, donde se cuelga; el gancho queda en el plano de y y z
const PES=new THREE.Group();SC.add(PES);const PSB=new Body(PES);ayz('pes');{const b=-LCR,p=[];for(let i=0;i<=16;i++){const a=(5+195*i/16)*DEG;p.push([0,-.0052+.0052*Math.sin(a),-.0052*Math.cos(a)])}p.push([0,-.0098,.0034],[0,-.0135,.0004],[0,-.0170,0],[0,-.0300,0]);PSB.add(tube(p,.00085,60,8),M.nik).add(cyl(.00085,b+.0020,-.0290,.0002,12,{cell:.02}),M.nik).add(cyl(.0112,b,b+.0028,.0005,48),M.nik);
 // pesas ranuradas: cilindros negros con una ranura hasta el centro
 const G=(h)=>{const q=[],R=12,w=1.7;for(let i=0;i<=52;i++){const a=(8.2+343.6*i/52)*DEG;q.push([R*Math.cos(a),R*Math.sin(a)])}q.push([.6,-w,.3]);for(let i=0;i<=8;i++){const a=(-90-180*i/8)*DEG;q.push([w*Math.cos(a),w*Math.sin(a)])}q.push([.6,w,.3]);return placaR(q,h,.0005,[],2,.010,38)};
 const A=G(.0142),B=G(.0030);PSB.add(A,GM.pes,MX(0,b+.0029,0,-Math.PI/2,.7)).add(B,GM.pes,MX(0,b+.0172,0,-Math.PI/2,2.9))}PSB.done();ayz('');
/* ================= parte I: el suelo, el zócalo de la mesa y la regla vertical con su cursor ================= */
// El suelo solo se dibuja alrededor de la mesa y se funde con el de la sala. El terrazo de una baldosa de 40 cm se calcula una vez, en una imagen, y se gira de unas a otras. La sombra se calcula aquí mismo: la de la mesa, la del pie de la regla y la de la pesa, que se oscurece al acercarse. uP: x, z y altura de la base de la pesa
const RGX=PX[0]+XHI-.0200,RGZ=PZE[0]+HP.r+.00045-.0120-.0080-.0071,uSU={uP:{value:new THREE.Vector3(0,9,0)}};
const TSU=(()=>{const n=COARSE?512:1024,t=new THREE.WebGLRenderTarget(n,n,{format:THREE.RGBAFormat,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false}),m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{tN:{value:NOISE}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 u;uniform sampler2D tN;vec2 h2(vec2 i){return fract(sin(vec2(dot(i,vec2(127.1,311.7)),dot(i,vec2(269.5,183.3))))*43758.5453);}
  // esquirlas de piedra: celdas deformadas; devuelve la distancia al borde (menor que cero, dentro) y su número
  vec2 cel(vec2 p,float k){p*=k;p+=(texture2D(tN,p*.021).rg-.5)*.5;vec2 i=floor(p),f=p-i;float m=9.,id=0.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=vec2(float(a),float(b)),h=h2(i+o+k),d=f-o-.15-.7*h;float t=6.28*h2(i+o-k).x,q=length(vec2(d.x*cos(t)+d.y*sin(t),(d.y*cos(t)-d.x*sin(t))*(1.+1.1*h.y)))-(.10+.30*h.x*h.x+.06*h.y);if(q<m){m=q;id=h.x*.6+h.y*.4;}}return vec2(m/k,id);}
  void main(){vec2 p=u*.4;vec4 a=texture2D(tN,p*2.1),b=texture2D(tN,p*9.7+.3);vec3 c=vec3(.560,.512,.430)*(.95+.09*a.g+.05*b.g);vec2 g=cel(p,190.);c=mix(c,mix(vec3(.66,.62,.54),vec3(.47,.42,.34),step(.42,g.y)),smoothstep(.0003,-.0003,g.x)*.8);g=cel(p+.31,96.);c=mix(c,g.y<.30?vec3(.73,.70,.63):g.y<.52?vec3(.60,.53,.42):g.y<.72?vec3(.43,.38,.31):vec3(.36,.32,.27),smoothstep(.0004,-.0004,g.x)*.85);gl_FragColor=vec4(sqrt(c),1.);}`}),z=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),o=R3.getRenderTarget();q.frustumCulled=false;z.add(q);R3.setRenderTarget(t);R3.render(z,new THREE.Camera());R3.setRenderTarget(o);m.dispose();q.geometry.dispose();return t.texture})();
const SUE=(()=>{const x0=XE-1.10,x1=XE+2.60,z0=SCN.tbl.z0-.108,z1=2.30,g=new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2).translate((x0+x1)/2,-H0,(z0+z1)/2),f=v=>v.toFixed(4),n=(COARSE?512:1024)/.4;uSU.tSu={value:TSU};
 const m=mat('#ffffff',.30,0,{nocast:true,transparent:true,depthWrite:false,order:-5,id:'gsu',uniforms:uSU,head:'uniform vec3 uP;uniform sampler2D tSu;',
  frag:`{vec2 p=vOP.xz-vec2(${f(XE)},.10),t=p/.4,i=floor(t),q=t-i;float px=max(length(fwidth(p)),1e-5),h=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453);if(h>.5)q=vec2(1.-q.x,q.y);if(fract(h*7.)>.5)q=q.yx;if(fract(h*17.)>.5)q.y=1.-q.y;
  vec3 c=${CORTO?`textureLod(tSu,q,log2(px*${(n*.6).toFixed(1)}))`:'texture2D(tSu,q)'}.rgb;c*=c;vec4 b=texture2D(tN,vOP.xz*2.7);c*=.965+.05*fract(h*31.)+.05*(b.g-.5);
  // juntas entre baldosas
  vec2 g=.2-abs(t-i-.5)*.4;float j=1.-smoothstep(.0006,.0012+px,min(g.x,g.y));c*=1.-.42*j*clamp(.0036/px,0.,1.);diffuseColor.rgb=c;roughnessFactor=mix(.26+.16*b.g,.75,j);
  // la mesa tapa parte de la luz: d, distancia al mueble
  vec2 w=vOP.xz,lo=vec2(${f(SCN.tbl.x0)},${f(SCN.tbl.z0)}),hi=vec2(${f(XE-.034)},${f(SCN.tbl.z1-.075)}),e=max(max(lo-w,w-hi),0.);float d=length(e),oc=(.46+.54*smoothstep(0.,.60,d))*(1.-.60*exp(-d*24.));
  vec2 k=max(abs(w-vec2(${f(RGX)},${f(RGZ-.0170)}))-vec2(.048,.028),0.);oc*=1.-.66*exp(-length(k)*60.);float v=length(w-uP.xz),y=max(uP.y,0.);oc*=1.-.80*exp(-v*v/(.00016+y*y*.55+y*.0030))/(1.+y*55.);
  IR=vec4(vec3(${BAKE.E0.map(v=>(v*.86).toFixed(4)).join(',')})*oc,oc);
  // hacia los bordes se funde con el suelo de la sala
  vec2 u=(w-vec2(${f(x0)},${f(z0)}))/vec2(${f(x1-x0)},${f(z1-z0)});diffuseColor.a=smoothstep(0.,.14,u.x)*smoothstep(1.,.74,u.x)*smoothstep(1.,.70,u.y);}`}),
 q=new THREE.Mesh(g,m);q.renderOrder=-5;q.userData.noFit=true;q.raycast=()=>{};SC.add(q);return q})();
// ZOC: el zócalo del mueble, que solo se ve al mirar hacia el suelo
const ZOC=new Body(SC);ZOC.add(rbox(XE-.034-SCN.tbl.x0-.034-.080,H0-.6565,SCN.tbl.z1-SCN.tbl.z0-.17,.001,.20,1),mat('#3b3d40',.6,0,{cloud:.1,dust:.08,nocast:true,id:'gzo'}),MX((XE+SCN.tbl.x0)/2,-(H0+.6565)/2,(SCN.tbl.z0+SCN.tbl.z1)/2-.030)).done();for(const q of ZOC.casters)q.userData.noFit=true;ZOC.g.traverse(q=>q.userData.noFit=true);
// REG: la regla de un metro del laboratorio, blanca por delante y negra por detrás, con el canto derecho en bisel, que es donde van los milímetros. De pie en el suelo, donde está su cero, pegada al costado de la mesa y metida en la ranura de una base. La pesa baja por delante de su canto graduado: la altura de su base se lee directamente
const REG=new THREE.Group();SC.add(REG);REG.position.set(RGX,-H0,RGZ);const RB=new Body(REG);ayz('reg.bas');
{const w=6.0,q=8.4,B=MX(0,.0001,.0010,-Math.PI/2);RB.add(placaR(redon([[-50,-9],[50,-9],[50,45],[-50,45]],5,4),.0300,.0024,[hueco([[-22,-q/2],[-22,q/2],[22,q/2],[22,-q/2]])],2,.021),MQ.nav,B);
 // el tornillo que la aprieta, por el costado
 RB.add(cyl(.0030,.0470,.0620,.0004,18,{cell:.001}),M.nik,MX(0,.0160,-.0200,0,0,-Math.PI/2)).add(cyl(.0066,.0490,.0520,.0008,28),MQ.nav,MX(0,.0160,-.0200,0,0,-Math.PI/2));palaG(RB,MX(.0620,.0160,-.0200,0,0,-Math.PI/2),.35)}
const RGM=mat('#eeede8',.32,0,{cloud:.10,scr:.24,dust:.03,id:'grg',uniforms:uD,head:GLSL_NUM+TIN,frag:`IR.rgb=max(IR.rgb,vec3(${BAKE.E0.map(v=>(v*.62).toFixed(4)).join(',')}));{vec3 n=normalize(vON);vec2 p=vec2(20.-vOP.x*1000.,vOP.y*1000.);if(vOP.z<.0036&&n.z<.5||n.z<-.5){/* de lejos, el canto negro mide menos de un píxel y saldría a trozos */diffuseColor.rgb=vec3(mix(.016,.46,clamp(fwidth(vOP.y)*900.-.55,0.,1.)));roughnessFactor=.45;}else if(p.x<6.4)diffuseColor.rgb*=vec3(.70,.71,.72);
 if(n.z>.3){vec2 ax=dFdx(p),ay=dFdy(p);float wx=max(length(vec2(ax.x,ay.x)),1e-4),wy=max(length(vec2(ax.y,ay.y)),1e-4),y=p.y,t=rayT(y,1.,.10,wy)*bor(5.6-p.x,wx);t=max(t,rayT(y,5.,.13,wy)*bor(7.6-p.x,wx));t=max(t,rayT(y,10.,.18,wy)*bor(10.2-p.x,wx));t=max(t,rayT(y,100.,.30,wy)*bor(16.-p.x,wx));t*=step(-.3,y)*step(y,1000.3);t=min(1.,t*(1.5-.5*t));
 // en cada centímetro, su número; los cientos, más grandes
 float k=floor(y/10.+.5),c=mod(k,10.),n1=step(.5,c)*step(.5,k)*step(k,99.5)*cifT(vec2(((k<9.5?14.4:16.2)-p.x)/4.8,(y-10.*k)/4.8+.5),10.*k,vec2(-ax.x,ax.y)/4.8,vec2(-ay.x,ay.y)/4.8),h=floor(y/100.+.5),n2=step(.5,h)*step(h,9.5)*cifT(vec2((26.0-p.x)/8.4,(y-100.*h)/8.4+.5),100.*h,vec2(-ax.x,ax.y)/8.4,vec2(-ay.x,ay.y)/8.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),max(t,max(n1,n2)));}}`});
ayz('reg');RB.add(placaR(redon([[-20,0],[20,0],[20,-2.2],[13.6,-7],[-20,-7]],.4,1),1.0030,.0003,[],1,.066,30).applyMatrix4(MX(0,.0002,0,-Math.PI/2)),RGM);rotulo(RB,.0140,.0080,20,(x,w,h)=>{x.fillStyle='#17191c';x.textAlign='center';x.textBaseline='middle';x.font='600 5.6px '+FONT;x.fillText('mm',w/2,h/2)},'rmm',MX(-.0070,.9760,.00712));RB.done();sinLod(RB);
/* ================= parte II: la puerta fotoeléctrica, delante del disco, y su adaptador ================= */
// PTA: origen, la mesa, bajo el haz. El disco pasa entre los brazos; el haz queda justo por fuera de su borde. Para la precesión se aparta hacia delante
const YH=.2100,ZH=Math.sqrt((HP.R+.0125)**2-(YE-YH)**2),ZF=.360,PTA=new THREE.Group();SC.add(PTA);const LED=ledDisp(),PFB=new Body(PTA),MPF=MX(0,YH,0);
const PVG=puertaV(PTA,PFB,LED,MPF,{k:"pf"});PVG.modo(2);ayz('pf.dc');PFB.push(MPF);clavR(PFB,pfSock(PFS.mas),M.red);clavR(PFB,pfSock(PFS.men),M.pla);PFB.pop();ayz('pf.bas');varilla(PFB,0,0,.0300,YH-.0846);tonelG(PFB,0,0,2.2);PFB.done();
// El cable de red no se queda cortado en el aire: entra en una toma del propio mueble, debajo de donde cae, como en Cuántica, Termodinámica y Electromagnetismo. RYT: altura del centro de las tomas; RZT: la cara de atrás del mueble
const RYT=-.150,RZT=TBL.z0+(SCN.edge?.069:.028),ENCM=mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'});
// dónde va la toma de un cable que cae en x: debajo, salvo que se salga del mueble o pise la junta de dos puertas
const tomaX=x=>{const c=(TBL.x0+TBL.x1)/2,h=RZT-TBL.z0+.0450;x=cl(x,TBL.x0+h,TBL.x1-h);const j=c+(Math.round((x-c)/.46-.5)+.5)*.46,d=x-j;return Math.abs(d)<.046?j+(d<0?-.046:.046):x};
// caeM(k, x, par): el último tramo del cable k, que llega al canto en x; pone su toma, con la clavija, en par. La toma no da sombra en el cálculo de la luz, porque el mueble tiene muy pocos puntos y le saldría una mancha, ni cuenta para el encuadre
const TOMM=new Map(),caeM=(k,x,par=SC)=>{const z=TBL.z0,e=tomaX(x),u=t=>x+(e-x)*t;let g=TOMM.get(k);if(!g){TOMM.set(k,g=new THREE.Group());g.userData.noFit=true;par.add(g);const T=new Body(g),q=z=>MX(0,RYT,RZT-z,0,Math.PI);T.add(rbox(.0700,.0800,.0090,.0030,.01,3),ENCM,q(.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),ENCM,mul(q(.0088),AZ)).add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(.0094),AZ)).add(lathe([[0,.0100],[.0062,.0100],[.0062,.0210],[.0046,.0330],[0,.0330]],.0010,20),M.pla,MX(0,RYT,RZT-.0200)).done();T.noda=true;for(const c of T.casters)c.raycast=()=>{}}g.position.x=e;
 return [[x,.0010,z-.0020],[u(.05),-.0150,z-.0120],[u(.30),-.0470,z-.0110],[u(.70),-.0740,z+.0120],[e,-.0960,RZT-.0270],[e,RYT+.0300,RZT-.0200],[e,RYT+.0200,RZT-.0200]]};
ayz('ada.cab');const ADP=new Body(SC),MAD=MX(.268,0,-.330,0,-.42),AD=adapta(ADP,MAD),ALI=new Alim(170,cabM);ADP.g.traverse(q=>q.userData.noFit=true);ayz('ada.red');SOMC.abre();cableAt(ADP,[AD.ac,AD.acd,[AD.acd[0]+.020,.0032,AD.acd[2]-.022],...caeM('ada',AD.acd[0]+.034,ADP.g)],cabM(ME_N),.0029);SOMC.cierra();ADP.done();
// la sombra de los cables en la mesa: la del que va a la puerta se rehace al moverla (mec_som.js). Solo están en la parte II
const SOE=SOMC.pon([SOMC.mesa(.170,TBL.x1-.002,TBL.z0+.001,-.300)],{paso:COARSE?.0011:.0007}),SOA=somV([SOMC.mesa(-.020,TBL.x1-.002,TBL.z0+.001,TBL.z1-.002)],[ALI.c,ALI.r,ALI.k],{paso:COARSE?.0016:.0011,dl:.3}),SOL=[...SOE,...SOA.capas];
// el conector cuelga cerca de la mesa, algo tumbado hacia el adaptador; de su punta, el cable baja a la mesa y va hasta el adaptador, con las esquinas redondeadas (tende, de mec_som.js)
function cables(x,z){PTA.position.set(x,0,z);PTA.updateMatrixWorld(true);const M0=mul(PTA.matrixWorld,MPF),c=[x-.0600,YH-.1130,z-.0700],d=V3(.24,-1,-.36).normalize(),l=CNL+.024,e=V3(AD.dcd[0]-AD.dc[0],0,AD.dcd[2]-AD.dc[2]).normalize(),E=AD.dcd,a=[c[0]+d.x*l,c[2]+d.z*l];
 ALI.pon(M0,c,d,tende([a,[a[0]+d.x*.12,a[1]+d.z*.12],[E[0]+e.x*.055,E[2]+e.z*.055]],E,AD.dc,{h:c[1]+d.y*l-.0021,b:.055}));SOA()}
/* ================= cronómetro, calibre y regla de acero, en la mesa ================= */
const CRO=cronoM(MX(),[[13,31],[22,39],[35,33],[43,14],[44,-10],[36,-33],[14,-46],[-14,-47],[-35,-34],[-43,-10],[-42,14],[-33,33],[-20,39],[-12,33]]);
// MCT, MRG: dónde quedan el calibre y la regla, tumbados. En el móvil en vertical, junto al canto izquierdo de la mesa, a lo largo: fuera de la vista de partida, que así solo tiene lo que se usa
CMV.userData.noFit=true;const TUMBA=(x,y,z,a)=>mul(MX(x,y,z,0,a),MX(0,0,0,-Math.PI/2)),MCT=()=>TALL?TUMBA(-.565,.0004,.150,Math.PI/2):TUMBA(-.600,.0004,-.040,-.12),MRG=()=>TALL?TUMBA(-.625,.0001,.200,Math.PI/2):TUMBA(-.625,.0001,.060,-.10);
ayz('rgl');const RGG=new THREE.Group();SC.add(RGG);const RGB=reglaP(RGG,300,25,.0010,{col:'#c3c6c8',ro:.30,me:.86});RGB.g.traverse(q=>q.userData.noFit=true);ayz('');
/* ================= lo que se mueve: su sombra va con ello ================= */
for(const o of[DIS,PES,PTA,...ALI.todo,RGG,CAL,...CRO.t.map(q=>q.g)])LUZ.movil(o);LUZ.pared();muebleMate();mesaLisa();revela();reflejoLigero();alcance();
