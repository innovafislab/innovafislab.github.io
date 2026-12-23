/* ================= bobinas de Helmholtz ================= */
// Las de las fotos de las fichas: dos bobinas iguales de 154 espiras y 20 cm de radio, de hilo de cobre esmaltado, en zócalos negros, separadas por tres travesaños de aluminio. Las dos miran hacia fuera, así que una está girada respecto de la otra.
// Marco propio: x, el eje; y, arriba; z, delante. El centro del par, a HC.y de la mesa
const HC={R:.2000,n:154,w:.0238,t:.0187,y:.2280,e:.1000,b0:[.1600,.0680],b1:[.0940,.0440],bh:.0860,pl:.0040,yb:.0420,zb:.0095};
// una pieza que se afila hacia arriba (kx, kz: lo que mide arriba respecto de abajo) y otra que se curva siguiendo un arco de radio R (y: hacia fuera; x: a lo largo del arco)
const deforma=(g,f)=>{for(const q of[g,g.lo])if(q){const p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){const [x,y,z,a,b,c]=f(p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i)),l=Math.hypot(a,b,c)||1;p.setXYZ(i,x,y,z);n.setXYZ(i,a/l,b/l,c/l)}}return g};
const afila=(g,h,kx,kz)=>{const X=(kx-1)/h,Z=(kz-1)/h;return deforma(g,(x,y,z,a,b,c)=>{const u=y+h/2,s=1+X*u,t=1+Z*u,p=a/s,q=c/t;return [x*s,y,z*t,p,b-x*X*p-z*Z*q,q]})},curva=(g,R)=>deforma(g,(x,y,z,a,b,c)=>[x,y-x*x/(2*R),z,a+b*x/R,b,c]);
// fleje doblado: P, su línea media en milímetros; e, grosor (mm); w, ancho (m)
const fleje=(P,e,w)=>{const c=new THREE.CatmullRomCurve3(P.map(q=>V3(q[0],q[1],0)),false,'centripetal').getPoints(P.length*4),A=[],B=[];c.forEach((q,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y),nx=-(b.y-a.y)/l*e/2,ny=(b.x-a.x)/l*e/2;A.push([q.x+nx,q.y+ny]);B.push([q.x-nx,q.y-ny])});return sheet(A.concat(B.reverse()),w,.0002).translate(0,0,-w/2)};
// Haz de hilos esmaltados, uno al lado de otro. uv.x: número de hilo a lo ancho del haz; uv.y: metros a lo largo. El hilo vecino está hacia el producto del rumbo del hilo por la normal, así que vale para todas las caras del haz
const hiloH=mat('#e6561f',.30,0,{id:'hlh',uv:true,dust:.03,head:'uniform mat4 modelMatrix;vec3 cobr(vec3 r){float q=max(r.r,max(r.g,r.b));return r*mix(vec3(.80,.33,.14),vec3(1.,.80,.62),smoothstep(2.8,9.,q));}',frag:`
vec3 hN=normal,oT=normalize(cross(vec3(1.,0.,0.),vOP-vec3(0.,${HC.y.toFixed(4)},0.))),hA=normalize(mat3(viewMatrix)*mat3(modelMatrix)*cross(oT,normalize(vON)));
float hu=vUU.x+(texture2D(tN,vec2(vUU.y*.16,vUU.x*.011)).g-.5)*2.0,hi=floor(hu),hr=fract(sin(hi*12.9898)*43758.5453),hp=fwidth(vUU.x),hf=smoothstep(.17,.44,hp);
float ht=clamp((fract(hu)*2.-1.)*(1.+.10*step(.80,hr)),-.96,.96),hc=sqrt(1.-ht*ht);normal=normalize(hN*hc+hA*ht);normal=mix(normal,hN,hf);
{float s=texture2D(tN,vec2(vUU.y*7.+hr,hr)).r;diffuseColor.rgb*=mix(vec3(.96),mix(vec3(.58,.44,.40),vec3(1.38,1.38,1.20),hr)*(.90+.20*s),1.-smoothstep(.16,.50,hp));roughnessFactor*=mix(1.05,.80+.45*hr,1.-hf);}
// de lejos, donde ya no se distingue cada hilo, quedan las vetas de los que asoman más
{float g=texture2D(tN,vec2(vUU.y*.040,vUU.x*.071)).r*.6+texture2D(tN,vec2(vUU.y*.025+.3,vUU.x*.019)).g*.4,k=smoothstep(.10,.40,hp)*(1.-smoothstep(1.6,3.2,hp));diffuseColor.rgb*=mix(1.,.30+1.32*smoothstep(.20,.80,g),k*.90);}
float hs=mix(.14+.86*smoothstep(.10,.90,hc),.66,hf);diffuseColor.rgb=mix(pow(diffuseColor.rgb,vec3(1.45)),diffuseColor.rgb,mix(hc,.80,hf));diffuseColor.rgb*=mix(1.,1.26,hf);IR*=vec4(vec3(hs),hs*mix(.62,.85,hf));`,
 rad:`radiance=cobr(radiance);if(hf>.01){vec3 r=vec3(0.);float W=0.;for(int i=0;i<5;i++){float t=(float(i)-2.)*.42,c=sqrt(1.-t*t);vec3 n=normalize(hN*c+hA*t);r+=cobr(radi(geometry.viewDir,n,material.specularRoughness))*c;W+=c;}radiance=mix(radiance,r/W*1.2,hf);}`});
// el haz: anillo de sección rectangular de cantos redondos, alrededor del eje x. La costura del dibujo queda abajo, dentro del zócalo
const G_HAZ=(()=>{const f=(n,k,lo)=>{const {R,w,t}=HC,r=.0050,S=[],a=w/2-r,b=t/2-r;let s=0;const pon=(x,y,nx,ny)=>{if(S.length){const q=S[S.length-1];s+=Math.hypot(x-q[0],y-q[1])}S.push([x,y,nx,ny,s])};
 pon(0,-t/2,0,-1);const C=[[a,-b,-90],[a,b,0],[-a,b,90],[-a,-b,180]];C.forEach(([x,y,g],j)=>{for(let i=0;i<=k;i++){const u=(g+90*i/k)*DEG;pon(x+r*Math.cos(u),y+r*Math.sin(u),Math.cos(u),Math.sin(u))}if(!lo&&j<3){const [X,Y]=[C[j+1][0],C[j+1][1]],u=(g+90)*DEG;pon((x+X)/2+r*Math.cos(u),(y+Y)/2+r*Math.sin(u),Math.cos(u),Math.sin(u))}});pon(0,-t/2,0,-1);
 const P=[],N=[],U=[],I=[],m=S.length,h=Math.round(s/.0017);for(let i=0;i<=n;i++){const q=i/n*2*Math.PI,c=-Math.cos(q),d=Math.sin(q);for(const [x,y,nx,ny,l] of S){P.push(x,(R+y)*c,(R+y)*d);N.push(nx,ny*c,ny*d);U.push(l/s*h,q*R)}}for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const p=i*m+j,q=p+m;I.push(p,p+1,q,q,p+1,q+1)}return geo(P,N,I,U)},g=f(132,4,false);g.lo=f(72,2,true);return g})();
const heZoc=mat('#1c1e20',.46,0,{grain:.000046,gs:.020,cloud:.26,scr:.30,id:'hez'}),heAlu=mat('#a9afb3',.42,.60,{brush:2,scr:.16,cloud:.12,id:'hea'}),heCin=mat('#aeb3b5',.46,.45,{grain:.000020,gs:.018,cloud:.22,scr:.20,id:'hec'});
// o.cl: clavijas puestas: {'i1': [color, salida], …}; i, d: bobina de la izquierda y de la derecha; 1, 2: el número del borne
function helmholtz(k,o={}){const O=apa(k),B=new Cuerpo(O.g),{R,w,t,y,e,b0,b1,bh,pl,yb,zb}=HC,hb=bh-pl;O.cl={};
 const zoc=afila(rbox(b0[0],hb,b0[1],.0062,.014,3),hb,b1[0]/b0[0],b1[1]/b0[1]),prof=v=>(b0[1]+(b1[1]-b0[1])*(v-pl)/hb)/2,inc=Math.atan((b0[1]-b1[1])/2/hb),mor=(l,h)=>curva(rbox(l,h,.0460,.0036,.012,3),R*1.15),ML=mor(.0540,.0360),MA=mor(.0640,.0380);
 for(const s of[-1,1]){const x=s*e;B.add(G_HAZ,hiloH,MX(x,y,0)).add(zoc,heZoc,mul(MX(x,pl+hb/2,0),MX(0,0,0,0,Math.PI/2))).add(rbox(.0745,pl,.1690,.0008,.03),heCin,MX(x,pl/2+.0001,0));
  // mordazas: arriba y a los lados; el eje y de cada una va hacia fuera del aro
  for(const [a,G] of[[Math.PI,MA],[Math.PI/2,ML],[-Math.PI/2,ML]]){const c=Math.cos(a),d=Math.sin(a),m=new THREE.Matrix4().makeBasis(V3(0,d,c),V3(0,-c,d),V3(1,0,0));m.setPosition(x,y-R*c,R*d);B.add(G,heZoc,m)}
  // cara de fuera: hembrillas con su número y las características
  const F=v=>mul(MX(x+s*prof(v),v,0,0,s*Math.PI/2),MX(0,0,0,-inc)),q=s<0?'i':'d';for(const n of[1,2]){const m=mul(F(yb),MX((n===1?-1:1)*zb,0,.0001));hemb(B,m,'k');const c=(o.cl||{})[q+n];if(c)O.cl[q+n]=clav(B,mul(m,MX(0,0,.0017)),c[0],c[1])}
  rotulo(B,.0900,.0240,12,(x,W,H)=>{x.fillStyle='#e6e7e4';tx(x,'1',W/2-zb*1000-13,H/2+3.4,8.6,'center',600);tx(x,'2',W/2+zb*1000+13,H/2+3.4,8.6,'center',600)},'hel1',mul(F(yb),MX(0,0,.00025)));
  rotulo(B,.0800,.0060,14,(x,W,H)=>{x.fillStyle='#c9cbc9';tx(x,'154 espiras  ·  R = 20 cm  ·  máx. 5 A',W/2,4.3,3.5,'center',500)},'hel2',mul(F(.0150),MX(0,0,.00025)))}
 // travesaños: los dos de los lados llevan una pinza de fleje; el de abajo va entre los zócalos
 const l=2*(e-.0225),li=2*(e-prof(.0600))+.001;for(const s of[-1,1]){const z=s*R;B.add(rbox(l,.0160,.0160,.0011,.02),heAlu,MX(0,y,z));for(const q of[-1,1]){B.add(rbox(.0085,.0034,.0164,.0008,.01),M.blk2,MX(q*(l/2-.0060),y-.0010,z)).add(cyl(.0026,-.0098,.0098,.0006,16),M.bra,mul(MX(q*(l/2-.0072),y-.0010,z),MX(0,0,0,Math.PI/2)));
   const P=[[2.0,.5],[7.2,.5],[9.2,3.2],[11.8,13.0],[12.2,18.0],[10.2,24.0],[10.6,28.5],[13.6,33.5],[13.4,36.4]].map(p=>[q*p[0],p[1]]);B.add(fleje(q<0?P:P,.75,.0125),M.nik,MX(0,y+.0081,z))}
  B.add(rbox(.0100,.0007,.0128,.0002,.01),M.nik,MX(0,y+.0084,z));tornC(B,MX(0,y+.0088,z),.0026,'cruz',M.nik,.7+s)}
 B.add(rbox(li,.0160,.0160,.0011,.02),heAlu,MX(0,.0600,0));for(const q of[-1,1])B.add(lathe([[0,0],[.0072,0],[.0072,.0062],[.0062,.0070],[0,.0070]],.0005,36,{mod:KN(26,.05),r0:.0066}),M.nik,mul(MX(q*(li/2-.0100),.0600,.0081),AZ));
 B.done();O.B=B;
 // salida de la clavija de un borne, en la escena
 O.j=n=>O.sal(O.cl[n]);O.cen=()=>hacia(O.W,0,y,0);return O}
