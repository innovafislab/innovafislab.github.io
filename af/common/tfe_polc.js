/* ================= polímetros de colores: los de Electromagnetismo, en las prácticas con el motor de Cuántica ================= */
// El mismo aparato, tomado de emo_pol.js: su contorno, su frente, sus alcances, sus colores y su pantalla. Aquí se hace con las piezas de cua_aparatos.js, que es como lo ilumina el motor de Cuántica, y sustituye al suyo: polim(), PDI, pLee() y pMando() se usan igual que allí. Va en mods detrás de cua_in.js. Su ayuda, en tfe-stefan/ayu.js
const tx=(x,t,X,Y,h,al='center',w=600)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.fillText(t,X,Y)}; // la que espera encontrar emo_pol.js
//@@FILE emo_pol.js
// La película del motor de Cuántica aclara más los colores que la de Electromagnetismo: con estos, en pantalla quedan como allí. Y el rojo de los bornes y de la tecla, igual
Object.assign(POCO,{am:['#e6871f','#efcf88','#d6ba90','#e28425'],ve:['#3d6c4d','#8fc0a5','#afd7b9','#346247'],na:['#c64d31','#eeb394','#d5a794','#b25130']});
const PCB=mat('#74221e',.42,0,{grain:.000018,gs:.022,cloud:.25,scr:.2,id:'pcb'}),PCT=mat('#fb3f28',.42,0,{cloud:.2,id:'popw'});
// Los alcances: primero, los que tenía el de Cuántica y en su mismo orden, para que valga lo que se guardó en la sesión; después, los demás. Los de µA van por el mismo borne que los de mA, y por eso llevan su mismo nombre: el circuito los trata igual, y la lectura no cabe. al: el alcance, como se dice
{const L=['DCV200m','DCV2','DCV20','DCV200','ACV20','ACV200','ACA10','DCA10','DCA200m','DCA20m','OHM200','OHM20k'],Q=POD.slice().sort((a,b)=>{const i=L.indexOf(a.id),j=L.indexOf(b.id);return (i<0?99:i)-(j<0?99:j)});
 PDI.length=0;for(const p of Q)PDI.push(Object.assign({},p,{id:p.fn==='DCA'?p.id.replace(/[mµ]$/,''):p.id,sym:p.sy[0],al:p.lab.replace(/[a-zµM]$/,'')+' '+p.un+(p.fn[0]==='D'?' ⎓':p.fn[0]==='A'?' ∼':'')}))}
// en capacidad no hay nada que medir: el circuito tiene tensión
pLee=(v,p)=>polL(p.fn==='CAP'?null:v,p);
// en los botones del panel, el alcance de cada uno
mcActs=(f=>L=>f(L.map((o,i)=>o.h&&/<small>/.test(o.h())?Object.assign({},o,{h:()=>o.h().replace(/<small>.*<\/small>/,'<small>'+PDI[DIA(i)].al+'</small>')}):o)))(mcActs);
const PCF=(()=>{const D=PO.D,
 // los contornos, en mm: el de fuera, el del frente, el de dentro del borde y otro más adentro. De los puntos que da poCon() se dejan los mismos en los cuatro: se quitan los que se apartan menos de 0,025 mm de la recta entre sus vecinos, sin dejar tramos de más de 8 mm
 C=(()=>{const G=[0,3.2,3.6,8].map(e=>poCon(e).getPoints().map(q=>[q.x*1000,q.y*1000]).slice(0,-1)),n=G[0].length,sim=(a,b)=>{let m=0,k=-1;for(const P of G){const A=P[a],B=P[b%n],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;for(let i=a+1;i<b;i++){const d=Math.abs((B[0]-A[0])*(P[i][1]-A[1])-(B[1]-A[1])*(P[i][0]-A[0]))/l;if(d>m){m=d;k=i}}}return m>.025?[...sim(a,k),...sim(k,b)]:[a]},parte=(a,b)=>b-a>1&&Math.hypot(G[0][a][0]-G[0][b%n][0],G[0][a][1]-G[0][b%n][1])>8?[...parte(a,a+b>>1),...parte(a+b>>1,b)]:[a],K=[...sim(0,n>>1),...sim(n>>1,n)].flatMap((a,i,k)=>parte(a,i+1<k.length?k[i+1]:n));return G.map(P=>K.map(i=>P[i]))})(),
 // el borde: su perfil, barrido entre el contorno de fuera (A) y el de dentro (B). Empieza bajo la funda y acaba bajo el frente. f: hacia dónde mira cada punto del perfil (grados: 0, afuera; 90, al frente; 180, adentro)
 borde=(A,B)=>{const n=A.length,P=[],N=[],I=[],L=[0,0,0,30,60,90,90,120,150,180,180],m=L.length;for(let i=0;i<=n;i++){const q=i%n,[x,y]=A[q],a=A[(q+n-1)%n],b=A[(q+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[1]-a[1])/l,v=(a[0]-b[0])/l,X=B[q][0]-x,Y=B[q][1]-y,W=Math.hypot(X,Y),r=Math.min(1.2,W/2-.05);
   L.forEach((f,j)=>{const c=Math.cos(f*DEG),s=Math.sin(f*DEG),e=j?j<6?r*(1-c):W-r*(1+c):.08,z=j===0?-8.4:j===1?-7.45:j===m-1?-1:1.8-r+r*s;P.push((x+X*e/W)/1000,(y+Y*e/W)/1000,D+z/1000);N.push(u*c,v*c,s)});if(i<n)for(let j=0;j<m-1;j++){const k=i*m+j;I.push(k,k+m,k+m+1,k,k+m+1,k+1)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);return g},
 // el frente: junto al borde, tiras a su paso, para que su sombra salga lisa; por dentro, celdas de 8 mm
 cara=(A,B)=>{const n=A.length,V=[],I=[],U=B.map(p=>[p[0]/1000,p[1]/1000]),T=THREE.ShapeUtils.triangulateShape(U.map(p=>new THREE.Vector2(...p)),[]).map(([a,b,c])=>(U[b][0]-U[a][0])*(U[c][1]-U[a][1])<(U[b][1]-U[a][1])*(U[c][0]-U[a][0])?[a,c,b]:[a,b,c]);
  for(const t of[0,.2,.55,1])A.forEach((a,i)=>V.push([0,1].map(k=>(a[k]+(B[i][k]-a[k])*t)/1000)));for(let j=0;j<3;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;I.push(a,b,b+n,a,b+n,a+n)}for(const q of cuMalla(U,T,.008))for(const k of q)I.push(3*n+k);V.push(...U.slice(n));
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V.flatMap(p=>[p[0],p[1],D-.0004]),3));g.setAttribute('normal',new THREE.Float32BufferAttribute(V.flatMap(()=>[0,0,1]),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(V.flatMap(p=>[(p[0]*1000+41)/82,(p[1]*1000-4)/182]),2));g.setIndex(I);return g};
 const s=new THREE.Shape(),w=.0040,l=PO.rk-.0014;s.moveTo(-w,-l+.003);s.quadraticCurveTo(-w,-l,0,-l);s.quadraticCurveTo(w,-l,w,-l+.003);s.quadraticCurveTo(w*.70,0,w*.86,l-.0040);s.lineTo(0,l+.0008);s.lineTo(-w*.86,l-.0040);s.quadraticCurveTo(-w*.70,0,-w,-l+.003);const q=s.getPoints(8).map(q=>[q.x*1000,q.y*1000]);q.pop();
 return {f:cuExt(C[0],D-.0030,.0044,3,[],.030,34),a:borde(C[0],C[2]),c:cara(C[1],C[3]),k:cuExt(q,.0082,.0012,3,[],.014,40).translate(0,0,.0046),m:cuExt(cuRR(-37,133,37,172.2,4,5),.0016,.0006,2,[cuRR(-33.6,136.4,33.6,168.8,2,3).reverse()],.022).translate(0,0,D-.0004)}})();
// o.col: su color, 'am' amarillo, 've' verde o 'na' naranja; o.lean: cuánto se echa hacia atrás (rad). El origen: borde de abajo de la espalda, en el centro; T: su marco, con y hacia arriba por el frente y z hacia fuera
polim=(role,id,o={})=>{const D=PO.D,ln=o.lean??.52,T=mul(MX(0,.0002-.0044*(Math.cos(ln)+Math.sin(ln)-1),0),MX(0,0,0,-ln)),G=new THREE.Group();SC.add(G);const B=new Body(G),O={B,T,G},Q=poMt(o.col||'az'),am=o.col==='am';
 B.push(T);B.add(PCF.f,Q.fun).add(PCF.a,Q.fun).add(PCF.c,Q.car);
 // nervios de la funda, a los lados
 for(const s of[-1,1])for(const [y,w] of[[.150,.0447],[.156,.0448],[.162,.0448],[.168,.0447],[.0790,.0414],[.0850,.0413],[.0910,.0413],[.0970,.0414],[.0180,.0447],[.0240,.0447],[.0300,.0446]])B.add(rbox(.0024,.0026,.0220,.0009,.02),Q.fun,MX(s*w,y,D-.0190));
 // marco de la pantalla, tecla de encendido y bornes
 B.add(PCF.m,poMar).add(rbox(.0110,.0062,.0026,.0010,.006,2),PCT,MX(-.0320,.1298,D+.0006));
 for(const [j,x] of Object.entries(PO.J)){const m=mul(MX(x,PO.ys,D-.0002),AZ);B.add(aroIN(.0040,.0080,-.0004,.0012,.0005,34),j==='COM'?CU.neg:PCB,m).add(aroIN(.0021,.0041,-.0010,.0008,.0003,20),CU.neg,m).add(discoIN(.0045,.0003,16),M.blk2,m)}
 // etiqueta con lo que mide
 rotulo(B,.0336,.0070,16,(x,w,h)=>{x.fillStyle='#f4f5f1';x.beginPath();x.roundRect?x.roundRect(.15,.15,w-.3,h-.3,.7):x.rect(0,0,w,h);x.fill();x.strokeStyle='rgba(40,48,54,.45)';x.lineWidth=.18;x.stroke();x.fillStyle='#20262b';cuT(x,role,w/2,5.15,4.6,'center',700)},'polr'+id,MX(.0212,.1287,D-.0002));
 // espalda: tapa con tornillos y placa
 B.push(MX(0,0,0,0,Math.PI));B.add(rbox(.0560,.1500,.0016,.0007,.02),poCue,MX(0,.0930,.0002));for(const s of[-1,1])for(const y of[.0260,.1590]){const m=MX(s*.0210,y,.0008,0,0,s+y*20);B.add(lathe([[.0022,-.0002],[.0022,.0006],[0,.0010]],.0003,18),M.nik,mul(m,AZ));for(const a of[0,Math.PI/2])B.add(cuTaco(.0026,.0005,.0003),M.blk2,mul(m,MX(0,0,.0009,0,0,a)))}
 rotulo(B,.0420,.0260,12,(x,w,h)=>{x.fillStyle='#b9bcbd';x.beginPath();x.roundRect?x.roundRect(.2,.2,w-.4,h-.4,1.2):x.rect(.2,.2,w-.4,h-.4);x.fill();x.fillStyle=x.strokeStyle='#23272b';x.lineWidth=.18;x.strokeRect(1.4,1.4,w-2.8,h-2.8);x.textBaseline='alphabetic';x.textAlign='left';['Polímetro digital','Fusibles: F 0,2 A y 10 A','Pila de 9 V'].forEach((t,i)=>{x.font=(i?'500 2.9px ':'700 3.7px ')+FONT;x.fillText(t,3.6,7+i*5.1)});x.lineWidth=.42;x.strokeRect(w-10.4,h-9.6,6,6);x.strokeRect(w-9.2,h-8.4,3.6,3.6)},'po',MX(0,.0520,.0011));B.pop();B.pop();
 // pata: dos barras, de la bisagra a la mesa
 {const a=V3(0,.1330,-.0030).applyMatrix4(T),b=V3(0,.0009,a.z-.044),d=a.clone().sub(b),l=d.length(),X=V3(1,0,0),Y=d.normalize(),R=new THREE.Matrix4().makeBasis(X,Y,X.clone().cross(Y)).setPosition(b);for(const s of[-1,1])B.add(rbox(.0070,l,.0030,.0012,.03),poCue,mul(R,MX(s*.0210,l/2,0)));B.add(rbox(.0490,.0100,.0030,.0012,.02),poCue,mul(R,MX(0,l-.0050,0))).add(rbox(.0420,.0070,.0028,.0010,.02),poCue,mul(R,MX(0,.0050,0)))}
 B.done();
 // pantalla
 O.D=poLCD();O.P=dispMesh(G,.0676,.0328,dispMat(O.D.t,{color:new THREE.Color(1.45,1.45,1.45)}),mul(T,MX(0,.1526,D+.0001)));O.P.userData.noFit=true;
 // selector, y la superficie que recoge los toques en su escala
 const kg=new THREE.Group(),F=mul(T,MX(PO.cx,PO.cy,D-.0003)),r=PO.rk;kg.applyMatrix4(F);G.add(kg);O.K=new THREE.Group();kg.add(O.K);
 O.KB=new Body(O.K).add(lathe([[r,0],[r,.0016],[r-.0010,.0030],[0,.0030]],.0007,48),poBas,AZ).add(lathe([[r-.0022,.0028],[r-.0030,.0056],[0,.0056]],.0008,48),Q.sel,AZ).add(PCF.k,Q.sel).add(cuTaco(.0011,.0085,.0006),am?poMar:M.wht,MX(0,r-.0068,.0128)).done();
 cuGira({g:O.K,B:O.KB},8,{som:[lathe([[r,0],[r,.0016],[r-.0010,.0030],[0,.0030]],.0007,40).applyMatrix4(AZ),lathe([[r-.0022,.0028],[r-.0030,.0056],[0,.0056]],.0008,40).applyMatrix4(AZ)],asa:[.0032,-.0142,.0116,.0042,.0124]});
 O.R=new THREE.Mesh(new THREE.CircleGeometry(.0355,48),new THREE.MeshBasicMaterial({visible:false}));O.R.applyMatrix4(F);O.R.userData={pick:true,noFit:true};G.add(O.R);
 O.at=(x,z,a)=>{G.position.set(x,0,z);G.rotation.y=a;const M=O.M=mul(MX(x,0,z,0,a),T),v=(x,y,z)=>V3(x,y,z).transformDirection(M);O.n=v(0,0,1);O.x=v(1,0,0);O.y=v(0,1,0);O.c=V3().setFromMatrixPosition(mul(M,MX(PO.cx,PO.cy,D)))};O.at(0,0,0);
 O.ang=p=>{const v=p.clone().sub(O.c);return [Math.atan2(v.dot(O.x),v.dot(O.y))/DEG,v.length()]};
 O.jack=(j,l=0)=>mul(T,MX(PO.J[j],PO.ys,D+.0002+l));
 O.pon=(i,on,s)=>{O.K.rotation.z=-PDI[i].an*DEG;return O.D.set(on&&s?s:'off')};
 O.cerca=(k=1)=>[V3(0,PO.H/2,D).applyMatrix4(O.M),.42*k,Math.atan2(O.n.x,O.n.z),Math.asin(O.n.y)-.04];return O};
// su selector y su tecla de encendido. g(): posición; s(i): la cambia; on(): enciende o apaga; k: su clave
pMando=(O,k,g,s,on)=>{KEYS[k+'s']={grab(h){const w=O.n.clone().multiplyScalar(h.object===O.R?0:.0125),c=O.c.clone().add(w),pt=()=>{const p=planePt(O.n,c);return p&&p.sub(w)},p=pt();if(!p)return null;let a=O.ang(p)[0],u=PDI[g()].an,mv=false;return {move(){const q=pt();if(!q)return;const b=O.ang(q)[0];let d=b-a;d-=360*Math.round(d/360);if(Math.abs(d)>1)mv=true;a=b;u+=d;s(pCerca(u))},end(){if(!mv){const [b,r]=O.ang(p);if(r>PO.rk)unToque(()=>s(pCerca(b)))}}}},dbl:()=>O.cerca()};
 const enT=h=>{const p=h.point.clone().applyMatrix4(O.M.clone().invert());return Math.abs(p.x+.0320)<.0110&&Math.abs(p.y-.1298)<.0055};KEYS[k]={dcl:h=>!enT(h),tap(h){if(h&&enT(h))on()},dbl:()=>O.cerca()};tag(O.B,k);tag(O.KB,k+'s');O.P.userData.k=k;O.P.userData.pick=true;O.R.userData.k=k+'s'};
