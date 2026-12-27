/* ================= paraguas clásico, colgado de la pared (prácticas de Meteorología y Clima) ================= */
// Usa met_muro.js. A tamaño real: 86 cm, con mango curvo de madera, virola de latón y la tela enrollada con su cinta. Cuelga del mango, así que se inclina lo justo para que su centro de masas quede debajo del gancho; la punta baja por detrás de la mesa. Al tocarlo, se balancea. Origen: el gancho, en la pared. O.toca(); O.paso(dt)
// madera barnizada, a lo largo del mango: u, de la virola a la punta; v, alrededor
function madPz(x,W,H){const r=azM(61),az=(v,d)=>v+d*(2*r()-1);x.fillStyle='#8a5530';x.fillRect(0,0,W,H);x.lineCap='round';
 for(let i=0;i<340;i++){const Y=r()*H,L=az(W*.30,W*.22),X=r()*W-L*.3,c=r();x.strokeStyle=c<.55?'rgba(58,28,12,'+(.05+.12*r()).toFixed(3)+')':'rgba(196,132,78,'+(.04+.11*r()).toFixed(3)+')';x.lineWidth=.5+2.2*r()*r();const f=az(0,3),a=az(1.6,1.4);for(const o of[-H,0,H]){x.beginPath();for(let u=0;u<=L;u+=12){const y=Y+o+a*Math.sin(u*.008+f)+a*.5*Math.sin(u*.021+f*2);u?x.lineTo(X+u,y):x.moveTo(X,y)}x.stroke()}}
 // más tostada donde se curvó al vapor, y gastada en la punta
 const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(50,22,8,.28)');g.addColorStop(.18,'rgba(50,22,8,0)');g.addColorStop(.40,'rgba(50,22,8,.16)');g.addColorStop(.66,'rgba(50,22,8,.12)');g.addColorStop(.92,'rgba(230,170,110,.10)');g.addColorStop(1,'rgba(50,22,8,.20)');x.fillStyle=g;x.fillRect(0,0,W,H)}
function paraguasM(par,col='#6a2029'){const G=new THREE.Group();par.add(G);const B=new Body(G),O={g:G,B,a:0,v:0},zc=.0385,p=new THREE.Group();G.add(p);p.position.set(0,0,zc);const C=new Body(p,{mov:true}),RC=.0440,rm=.0114,ri=RC-rm,sx=-RC, // RC: radio de la curva del mango, por su eje; rm: medio grueso; sx: dónde está la vara
 lis=(c,r,o)=>mat(c,r,0,Object.assign({nocast:true,id:'pgu'},o)),osc=new THREE.Color(col).multiplyScalar(.62).getStyle(),tel=lis(col,.70,{grain:.000010,gs:.004,cloud:.16,id:'pgt'}),te2=lis(osc,.74),lat=mat('#ab8644',.40,.74,{nocast:true,id:'pgl'}),neg=lis('#26272a',.36);
 // gancho de latón, con su bola
 B.add(lathe([[0,0],[.0150,0],[.0150,.0018],[.0128,.0036],[.0062,.0046],[0,.0046]],.0010,40),lat,AZ).add(cyl(.0042,.0040,zc+.0135,.0006,22),lat,mul(MX(0,-.0044,0),AZ)).add(new THREE.SphereGeometry(.0078,24,18),lat,MX(0,-.0044,zc+.0175));B.done();
 /* mango: recto desde la virola, media vuelta por encima del gancho y una punta corta que se abre un poco */
 const cy=-ri,yv=cy-.0800,E=[];for(let i=0;i<=6;i++)E.push([sx,yv+(cy-yv)*i/6]);for(let i=1;i<=20;i++){const a=Math.PI*(1-i/20);E.push([RC*Math.cos(a),cy+RC*Math.sin(a)])}E.push([RC+.0004,cy-.0090],[RC+.0016,cy-.0180],[RC+.0036,cy-.0260]);
 {const cu=new THREE.CatmullRomCurve3(E.map(q=>V3(q[0],q[1],0)),false,'centripetal'),n=120,m=30,P=[],U=[],I=[],N=[],a=V3(),t=V3(),K=[];for(let i=0;i<=n;i++)K.push([i/n,rm*(1-.05*Math.pow(i/n,3)+.02*Math.sin(i/n*9))]);// el canto redondeado de la punta
  const L=cu.getLength(),r1=K[n][1];for(let j=1;j<=8;j++){const f=j/8*Math.PI/2;K.push([1,r1*Math.cos(f),r1*.62*Math.sin(f)])}
  for(const [u,r,s] of K){cu.getPointAt(u,a);cu.getTangentAt(u,t);if(s)a.addScaledVector(t,s);const nx=-t.y,ny=t.x;for(let i=0;i<=m;i++){const f=i/m*2*Math.PI,c=Math.cos(f),e=Math.sin(f);P.push(a.x+nx*c*r,a.y+ny*c*r,r*e);N.push(nx*c+(s?t.x*s/r1:0),ny*c+(s?t.y*s/r1:0),e);U.push((u*L+(s||0))/(L+.008),i/m)}}
  for(let j=0;j<K.length-1;j++)for(let i=0;i<m;i++){const q=j*(m+1)+i,w=q+m+1;I.push(q,q+1,w,q+1,w+1,w)}
  const tx=canvasTex(COARSE?1024:1536,COARSE?192:256,madPz);tx.wrapT=THREE.RepeatWrapping;tx.minFilter=THREE.LinearMipMapLinearFilter;const g=geo(P,N,I,U);C.add(g,mat('#ffffff',.34,0,{map:tx,nocast:true,id:'pgm'}))}
 // virola de latón y vara
 C.add(lathe([[.0050,yv-.0150],[.0098,yv-.0150],[.0112,yv-.0136],[.0112,yv-.0118],[.0104,yv-.0110],[.0118,yv-.0098],[.0126,yv-.0040],[.0126,yv+.0008],[.0118,yv+.0022],[.0100,yv+.0024]],.0007,40),lat,MX(sx,0,0));
 const y1=yv-.0800,lt=.5600,y2=y1-lt;C.add(cyl(.0050,y1-.030,yv-.0140,.0004,24),neg,MX(sx,0,0));
 /* tela: ocho paños enrollados en hélice, cada uno montado sobre el siguiente. La malla va con ellos, para que sus bordes salgan limpios */
 const n=128,m=60,R=v=>v<.20?.0238+.0092*Math.sin(v/.20*Math.PI/2):.0330-.0232*Math.pow((v-.20)/.80,1.35),gi=v=>-2.1*v-.10*Math.sin(v*8),ra=(q,v)=>{const f=8*q/(2*Math.PI)%1,e=f<.9999?Math.min(1,f/.9374):0,a=q+gi(v),k=1-.45*v;return R(v)*(1-.105*k+.130*k*Math.pow(e,.60)-.022*k+.010*Math.sin(3*a+v*17)+.005*Math.sin(23*v+5*a))},
  // el dobladillo hace ondas: baja entre varilla y varilla
  dy=(q,v)=>{const f=8*q/(2*Math.PI)%1;return v<.12?-.0062*Math.sin(Math.PI*f)*(1-v/.12):0},P=[],I=[];
 for(let j=0;j<=m;j++){const v=Math.pow(j/m,1.12);for(let i=0;i<=n;i++){const q=i%n/n*2*Math.PI,r=ra(q,v),a=q+gi(v);P.push(r*Math.sin(a),y1-v*lt+dy(q,v),r*Math.cos(a))}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,a+1,b,b+1)}
 {const g=geo(P,new Float32Array(P.length),I);g.computeVertexNormals();const N=g.attributes.normal;for(let j=0;j<=m;j++){const a=j*(n+1),b=a+n;for(const k of['X','Y','Z']){const s=(N['get'+k](a)+N['get'+k](b))/2;N['set'+k](a,s);N['set'+k](b,s)}}C.add(g,tel,MX(sx,0,0))}
 // por arriba se ve la tela recogida alrededor de la vara, y las puntas de las ocho varillas
 C.add(lathe([[.0232,y1-.0068],[.0150,y1-.0040],[.0054,y1-.0100]],.0010,48),te2,MX(sx,0,0));for(let i=0;i<8;i++){const a=i/8*2*Math.PI+.12,q=MX(sx+.0184*Math.sin(a),y1-.0022+.0016*Math.sin(i*2.6),.0184*Math.cos(a),.10*Math.cos(a+2.4),0,.10*Math.sin(a+2.4));C.add(cyl(.0015,-.0140,.0058,.0004,10),lat,q).add(new THREE.SphereGeometry(.0024,14,10),lat,mul(q,MX(0,.0068,0)))}
 // casquillo de abajo y contera
 C.add(lathe([[0,y2-.0700],[.0036,y2-.0696],[.0046,y2-.0600],[.0050,y2-.0100],[.0094,y2-.0060],[.0106,y2+.0030],[.0098,y2+.0090],[0,y2+.0090]],.0010,30),lat,MX(sx,0,0));
 // cinta con su botón
 {const v=.215,y=y1-v*lt,r=R(v)*1.028,q=MX(sx,y,0,.04,0,.07);C.add(lathe([[r-.0008,-.0080],[r+.0006,-.0080],[r+.0010,0],[r+.0006,.0080],[r-.0008,.0080]],.0003,72,{cl:true}),te2,q).add(lathe([[0,0],[.0062,0],[.0062,.0010],[.0046,.0024],[0,.0028]],.0006,28),lat,mul(q,MX(0,0,0,0,.34),MX(0,0,r+.0007),AZ))}
 // para acertar con el dedo o el puntero, una caja que no se ve
 p.add(new THREE.Mesh(new THREE.BoxGeometry(.104,.800,.020).translate(-.018,-.372,0),new THREE.MeshBasicMaterial({visible:false})));
 C.done();C.noda=true;O.C=C;noCu(G); // noda: no da sombra en el montaje; si contara entre lo que se mueve, la de las piezas pequeñas saldría basta
 // cuelga de la curva: el centro de masas, en la vara, queda debajo del centro de la curva
 const th=Math.atan(RC/.4300);p.rotation.z=th;
 // caja: lo que se tiene que ver, el mango y el principio de la tela. Lo demás puede quedar detrás de la mesa
 O.caja=[-.0700,.0640,-.3400,.0240,zc+.034];
 const c0=Math.cos(th),s0=Math.sin(th),sil=(X,Y)=>{const x=X*c0+Y*s0,y=-X*s0+Y*c0,d=Math.abs(x-sx);if(y<yv)return d<(y>yv-.015?.0122:y>y1+.009?.0052:y>y1?.0200:y>y2?R((y1-y)/lt):y>y2-.07?.0048:0)?zc:0;if(y<cy){return d<rm||x>RC-rm&&x<RC+rm+.002&&y>cy-.034?zc:0}return Math.abs(Math.hypot(x,y-cy)-RC)<rm?zc:0};
 O.S=sombraMu(G,[-.150,.200,-.62,.075],[{z:zc,d:sil},{z:zc*.55,d:(x,y)=>y<-.2?sil(x*1.25+.006,y)*.55:0},{s:1,z:zc+.02,n:5,d:(x,y)=>Math.hypot(x,y+.0044)<.0050?zc+.02:0}],{c:.0050});
 O.toca=()=>{O.v+=O.v>0||!O.a?.62:-.62};
 // péndulo amortiguado, en el plano de la pared: dos tercios de su largo, 1,5 s
 O.paso=dt=>{if(!O.a&&!O.v)return false;const s=Math.min(.02,dt/3);for(let j=0;j<3;j++){O.v+=(-17.5*O.a-.85*O.v)*s;O.a+=O.v*s}if(Math.abs(O.a)<.0008&&Math.abs(O.v)<.005)O.a=O.v=0;p.rotation.z=th+O.a;O.S.q.rotation.z=O.a;return true};
 O.cen=()=>V3(0,-.175,zc).applyMatrix4(G.matrixWorld);return O}
