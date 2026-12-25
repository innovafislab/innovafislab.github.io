/* ================= la lámpara, el distribuidor de metacrilato y la fotocélula ================= */
// De la misma foto que sujeta.js. El distribuidor: dos nudos a 19 mm, cada uno con un tubo hacia arriba, otro hacia abajo, otro hacia su lado y otro hacia delante, con un casquillo de 4 mm en cada punta; por detrás sale el vástago por el que lo coge la pinza. La lámpara: una caja transparente con dos patas de 4 mm y, en la tapa, el portalámparas
// varias formas en una: [[forma, matriz], …]
const unirG=L=>{const P=[],N=[],I=[];for(const [g,m] of L){const q=m?g.clone().applyMatrix4(m):g,o=P.length/3;for(const v of q.attributes.position.array)P.push(v);for(const v of q.attributes.normal.array)N.push(v);for(const i of q.index.array)I.push(i+o)}return geo(P,N,I)};
const DIA={n:.0095,u:.0210,d:.0220,l:.0300,f:.0130,r:.0046}; // de cada nudo al centro; largo de los tubos: arriba, abajo, lado y delante; radio
// B: cuerpo de lo opaco; par: grupo de lo transparente. Origen: entre los dos nudos; x, de uno a otro; z, hacia delante. L: largo del vástago
function distribA(par,B,m,L){const {n,r}=DIA,T=[],ni=M.nik,tb=(q,l)=>{T.push([lathe([[r,.0010],[r,l-.0009],[r-.0009,l],[.0033,l]],.0004,30,{cell:.012}),q]);
  // dentro del metacrilato, que hace de lupa, el casquillo se ve más ancho que en la punta
  B.add(lathe([[.0021,l-.0128],[.0021,l-.0003],[.0030,l-.0003],[.0039,l-.0024],[.0039,l-.0128]],.0002,26,{cl:true}),ni,mul(m,q)).add(cyl(.0021,l-.0126,l-.0120,.0001,16),M.blk2,mul(m,q)).add(cyl(.0022,.0010,l-.0126,.0003,18),MP.lat,mul(m,q))};
 for(const s of[-1,1]){const c=MX(s*n,0,0);tb(c,DIA.u);tb(mul(c,MX(0,0,0,Math.PI)),DIA.d);tb(mul(c,MX(0,0,0,0,0,-s*Math.PI/2)),DIA.l);tb(mul(c,MX(0,0,0,Math.PI/2)),DIA.f);B.add(rbox(.0060,.0060,.0060,.0008,.006),MP.lat,mul(m,c))}
 // el puente entre los dos nudos y el vástago, macizos
 T.push([cyl(r,-n,n,.0004,30,{cell:.012}),MX(0,0,0,0,0,Math.PI/2)],[lathe([[0,.0010],[.0050,.0010],[.0050,L-.0010],[.0040,L],[0,L]],.0005,34,{cell:.012}),MX(0,0,0,-Math.PI/2)]);
 const g=unirG(T),k={col:'#cfdedb',k:1.25},a=wetMesh(par,g,glassMat(Object.assign({a:.030,e:.50,p:2.0,side:THREE.BackSide},k)),2),b=wetMesh(par,g,glassMat(Object.assign({a:.055,e:.72,p:1.9},k)),4);for(const q of[a,b])q.applyMatrix4(m);
 const h=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));h.applyMatrix4(m);h.userData={pick:true,noFit:true};par.add(h);
 // dónde se enchufa en cada tubo: marco con z hacia fuera
 return {pick:h,arr:s=>mul(m,MX(s*n,DIA.u,0),MX(0,0,0,-Math.PI/2)),del:mul(m,MX(0,0,DIA.f))}}
/* ----- lámpara en su caja. Origen: entre las dos patas, en la cara de abajo; y, hacia la tapa. LMP.b: del origen al centro de la bombilla ----- */
const LMP={l:.0364,w:.0174,h:.0300,g:.0017,b:.0466,R:.0074};
const LMPM=(()=>{const f=v=>v.toFixed(5),{l,w,h}=LMP;return mat('#dfe2dd',.12,0,{transparent:true,depthWrite:false,nocast:true,order:4,id:'lmpc',scr:.25,frag:`vec3 pE=min(vOP-vec3(${f(-l/2)},0.,${f(-w/2)}),vec3(${f(l/2)},${f(h)},${f(w/2)})-vOP);float pD=pE.x+pE.y+pE.z-max(pE.x,max(pE.y,pE.z))-min(pE.x,min(pE.y,pE.z)),pF=1.-abs(dot(normal,isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition))),pW=gW*.6+.00006,pB=smoothstep(.0014+pW,.0014-pW,pD),pA=.050+.55*pF*pF*pF+pB*.26+.12*smoothstep(.00024+pW,.00024,abs(pD-.0014))+.05*tz(23.,.2).g;diffuseColor.rgb*=(1.-.16*pB)*pA;`,end:'{float l=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b)),a=clamp(pA+l*.55,0.,1.);gl_FragColor=vec4(gl_FragColor.rgb/max(a,.001),a);}'})})();
const G_PATA=lathe([[0,-.0130],[.0010,-.0130],[.0016,-.0125],[.0019,-.0116],[.0019,-.0108],[.0014,-.0102],[.0020,-.0080],[.0020,-.0056],[.0014,-.0038],[.0014,-.0034],[.00198,-.0030],[.00198,.0006],[0,.0006]],.00025,20,{cell:.004});
function lamparaC(par,B,m){const {l,w,h,g:e,b,R}=LMP,px=DIA.n,ni=M.nik;B.push(m);
 for(const s of[-1,1])B.add(rbox(l,h,e,.0004,.012),LMPM,MX(0,h/2,s*(w-e)/2)).add(rbox(e,h,w-2*e,.0004,.012),LMPM,MX(s*(l-e)/2,h/2,0));B.add(rbox(l-2*e,.0020,w-2*e,.0003,.012),LMPM,MX(0,.0010,0)).add(rbox(l-2*e,.0020,w-2*e,.0003,.012),LMPM,MX(0,h-.0010,0));
 // la tapa: papel blanco con dos franjas negras; la raya que queda entre las dos es el dibujo del conductor
 B.add(new THREE.PlaneGeometry(l-.0020,w-.0020),mat('#ffffff',.46,0,{id:'lmt',cloud:.2,scr:.2,map:canvasTex(1032,462,(x,W,H)=>{x.fillStyle='#e9e7df';x.fillRect(0,0,W,H);x.fillStyle='#17181a';x.fillRect(34,30,W-68,H/2-58);x.fillRect(34,H/2+28,W-68,H/2-58)})}),MX(0,h+.00012,0,-Math.PI/2));
 // patas, tuercas, espárragos e hilos que suben al portalámparas
 for(const s of[-1,1]){const q=MX(s*px,0,0);B.add(G_PATA,ni,q).add(cyl(.0042,.0021,.0029,.0002,26),ni,q).add(lathe([[0,.0029],[.0034,.0029],[.0034,.0054],[0,.0054]],.0003,6),ni,mul(q,MX(0,0,0,0,s*.4))).add(cyl(.0014,.0050,.0108,.0003,16),ni,q).add(tube([[s*px,.0100,0],[s*px*1.02,.0135,.0004],[s*px*.86,.0168,0],[s*.0056,.0182,0]],.00055,24,8),MP.lat)}
 // portalámparas: cuerpo de baquelita, casquillo roscado y contacto
 B.add(lathe([[0,.0150],[.0058,.0150],[.0062,.0160],[.0062,h-.0022],[0,h-.0022]],.0006,34),M.pla).add(lathe([[.0050,h-.0010],[.0059,h-.0010],[.0059,h+.0040],[.0064,h+.0048],[.0062,h+.0056],[.0053,h+.0054],[.0050,h+.0046]],.0002,40,{cl:true}),ni);
 // bombilla: casquillo E10 y ampolla redonda de vidrio
 B.add(rosca(.0042,.0047,h+.0004,h+.0092,.0018,{n:34,q:6}),MP.lat).add(cyl(.0043,h+.0002,h+.0096,.0005,30),MP.lat).add(cyl(.0040,h+.0090,h+.0104,.0006,28),mat('#d8d4c6',.5,0,{id:'lmy'}));
 // varillas del filamento, sobre su perla de vidrio
 for(const s of[-1,1])B.add(tube([[s*.0011,h+.0098,0],[s*.0012,h+.0125,0],[s*.0023,b-.0008,0],[s*.0025,b+.0006,0]],.00016,16,6),ni);B.pop();
 const y0=h+.0098,p=[];for(let i=0;i<=16;i++){const a=-1.28+(Math.PI/2+1.28)*i/16;p.push([Math.max(0,R*Math.cos(a)),b+R*Math.sin(a)])}p[p.length-1][0]=0;p.unshift([.0036,y0],[.0032,y0+.0012]);p[2]=[Math.max(.0036,p[2][0]*.9),p[2][1]];const gv=lathe(p,.0008,36,{cell:.004}),k={col:'#dfe6e2',k:1.3};
 for(const q of[wetMesh(par,gv,glassMat(Object.assign({a:.010,e:.42,p:3.0,side:THREE.BackSide},k)),3),wetMesh(par,gv,glassMat(Object.assign({a:.018,e:.66,p:3.0},k)),5)])q.applyMatrix4(m);
 // el filamento, una espiral que luce, y el resplandor que deja en el ojo
 const F=new THREE.Group();F.applyMatrix4(mul(m,MX(0,b+.0006,0)));par.add(F);{const q=[];for(let i=0;i<=110;i++){const t=i/110,a=t*11*2*Math.PI,r=.00034;q.push([-.0025+.0050*t,r*Math.cos(a)+.0004*Math.sin(Math.PI*t),r*Math.sin(a)])}const f=new THREE.Mesh(tube(q,.00011,220,6),new THREE.MeshBasicMaterial({color:lin('#fff4d2'),toneMapped:false}));f.userData.noFit=true;F.add(f)}
 const H=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(128,128,(x,W)=>{const c=W/2,g=x.createRadialGradient(c,c,0,c,c,c);g.addColorStop(0,'rgba(255,250,232,1)');g.addColorStop(.10,'rgba(255,238,196,.80)');g.addColorStop(.26,'rgba(255,214,140,.30)');g.addColorStop(.55,'rgba(255,196,110,.07)');g.addColorStop(1,'rgba(255,190,100,0)');x.clearRect(0,0,W,W);x.fillStyle=g;x.fillRect(0,0,W,W)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));H.scale.setScalar(.030);H.renderOrder=7;H.userData.noFit=H.userData.noFis=true;H.raycast=()=>{};F.add(H);
 return {F,H}}
/* ----- fotocélula: chapa fina negra con la rendija, cuerpo cilíndrico y dos tornillos moleteados de nailon. Origen: la rendija, en la cara que mira a la luz (−z) ----- */
const FCL={w:.0220,h:.0500,t:.0016,r:.0080,L:.0415},TMN_=mat('#c3c4c0',.46,0,{grain:.000016,gs:.016,cloud:.2,scr:.2,dust:.04,id:'tmn'});
const tornM=(B,m,r,l,L)=>B.add(cyl(.0015,-.0030,L+.0010,.0003,14,{cell:.01}),M.nik,m).add(lathe([[0,L],[r*.62,L],[r*.62,L+.0014],[r,L+.0016],[r,L+l],[r*.86,L+l+.0008],[0,L+l+.0008]],.0005,72,{mod:KN(28,.075),r0:r*.8}),TMN_,m);
function fotocelA(B,m){const {w,h,t,r,L}=FCL;B.push(m);B.add(rbox(w,h,t,.0003,.006),mat('#1a1b1d',.55,.10,{grain:.000020,gs:.02,cloud:.28,scr:.42,wear:.5,wcol:'#8a8c8e',dust:.06,id:'fcp',frag:'if(vON.z<-.7){vec2 p=(vOP.xy-vec2('+[12,13].map(i=>m.elements[i].toFixed(5)).join(',')+'))*1000.;float px=max(fwidth(p.y),1e-4),q=clamp((.95-abs(p.y))/px+.5,0.,1.)*step(abs(p.x),7.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.35,.35),q);metalnessFactor=mix(metalnessFactor,.4,q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.003),clamp((.42-abs(p.y))/px+.5,0.,1.)*step(abs(p.x),6.5));}'}),MX(0,0,t/2));
 B.add(lathe([[0,t],[.0098,t],[.0098,t+.0032],[r,t+.0040],[r,L-.0012],[r-.0010,L],[0,L]],.0006,44,{fs:2}),M.ano,AZ);
 tornM(B,mul(MX(-.0072,.0010,.0088),MX(0,0,0,0,0,Math.PI/2)),.0056,.0088,.0036);tornM(B,mul(MX(0,0,L-.0010),AZ),.0064,.0080,.0020);
 // por donde sale el cable, hacia abajo
 B.add(cyl(.0030,.0068,.0112,.0006,22),M.pla,mul(MX(0,0,.0088),MX(0,0,0,Math.PI)));B.pop();return {p:V3(0,-.0108,.0088).applyMatrix4(m),d:V3(0,-1,0).transformDirection(m)}}
/* ----- hilo atado a un gancho o a una varilla: llega recto, da n vueltas apretadas alrededor del alambre y el cabo se retuerce sobre el propio hilo -----
   c: curva del alambre (THREE.Curve); s0: sitio de las vueltas (0 a 1); rw, r: radios del alambre y del hilo; u: de dónde llega el hilo; o.n, vueltas; o.l, dónde acaba el trozo dibujado; o.t, vueltas del cabo. Devuelve los puntos; el primero es el extremo del que tira el resto del hilo */
function atado(c,s0,rw,r,u,o={}){const n=o.n||5,LC=c.getLength(),R=rw+r*.98,pa=r*2.06,q=16,P=[],T0=c.getTangentAt(s0),B0=V3().crossVectors(T0,u).normalize(),p=V3(),l=o.l||.018,N=Math.round((n+.5)*q);
 const sit=i=>{const s=s0+(i/q-(n+.5)/2)*pa/LC,T=c.getTangentAt(cl(s,0,1)),b=V3().crossVectors(T,u).normalize(),e=V3().crossVectors(b,T).normalize(),f=i/q*2*Math.PI;return c.getPointAt(cl(s,0,1)).addScaledVector(b,R*Math.cos(f)).addScaledVector(e,-R*Math.sin(f))};
 const a=sit(0),z=sit(N),A=[];A.push(a.clone().addScaledVector(u,l),a.clone().addScaledVector(u,l*.6),a.clone().addScaledVector(u,l*.25));for(let i=0;i<=N;i++)A.push(sit(i));
 // el cabo vuelve a lo largo del hilo y se enrosca en él
 const v=z.clone().sub(a);v.addScaledVector(u,-v.dot(u));const h=v.length(),e1=v.clone().normalize(),e2=V3().crossVectors(u,e1),tn=o.t||5,l0=rw+r+.0032,pt=r*(o.p||3.0),K=tn*12;for(let i=1;i<=6;i++)A.push(z.clone().addScaledVector(u,l0*i/7).addScaledVector(e1,-(h-2.05*r)*sst(.34,1.02,i/7)));
 for(let i=0;i<=K;i++){const f=i/12*2*Math.PI,g=i<K-5?2.04*r:2.04*r+(i-K+5)*.00035;A.push(a.clone().addScaledVector(u,l0+pt*i/12).addScaledVector(e1,g*Math.cos(f)).addScaledVector(e2,g*Math.sin(f)))}
 return A}
/* ----- adaptador de coaxial, que se enchufa en un aparato, a dos hembrillas de 4 mm separadas 19 mm. m: la toma del panel, con z hacia fuera. Devuelve el marco de cada hembrilla (−1 y 1) ----- */
function adapIN(B,m){B.push(m);B.add(lathe([[0,.0036],[.0070,.0036],[.0074,.0046],[.0074,.0112],[.0066,.0122],[.0066,.0160],[0,.0160]],.0004,40,{mod:KN(16,.05),r0:.0072}),M.nik,AZ).add(rbox(.0350,.0190,.0230,.0028,.006,3),M.pla,MX(0,0,.0262)).add(rbox(.0300,.0140,.0020,.0008,.006,2),M.pla,MX(0,0,.0380));
 for(const s of[-1,1])B.add(ring(.0021,.0041,.0386,.0396,.0003,28),s<0?M.red:M.blu,mul(MX(s*.0095,0,0),AZ)).add(cyl(.0022,.0384,.0388,.0001,18),M.blk2,mul(MX(s*.0095,0,0),AZ));B.pop();return s=>mul(m,MX(s*.0095,0,.0394))}
