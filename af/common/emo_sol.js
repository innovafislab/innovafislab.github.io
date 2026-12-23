/* ================= solenoides, bobina de excitación y caja de conexiones ================= */
// Los siete solenoides de la foto: un tubo con una capa de hilo de cobre esmaltado entre dos bridas grises de canto plano, para que no rueden; una de las bridas lleva las dos hembrillas.
// Marco propio: de pie, con la brida de las hembrillas arriba; y, el eje; el canto plano mira a +z y las hembrillas quedan detrás
const SO={R:.0345,ch:.0300,e:.0026,mg:.0125,hz:.0105,sk:.0095,sy:.0225,sh:.0115};
// n, espiras; d, diámetro del devanado; l, su longitud; w, grueso del hilo (m); i, corriente máxima
const SOL=[{n:300,d:.0400,l:.1600,w:.00050,i:'1,2 A'},{n:300,d:.0320,l:.1600,w:.00050,i:'1,2 A'},{n:300,d:.0260,l:.1600,w:.00050,i:'1,2 A'},{n:200,d:.0400,l:.1050,w:.00050,i:'1,2 A'},{n:100,d:.0400,l:.0530,w:.00050,i:'1,2 A'},{n:150,d:.0260,l:.1600,w:.00100,i:'4 A'},{n:75,d:.0260,l:.1600,w:.00100,i:'4 A'}];
const soH=i=>SOL[i].l+2*(SO.e+SO.mg); // alto total, sin las hembrillas
const soGri=mat('#a29f97',.48,0,{grain:.000030,gs:.024,cloud:.22,scr:.28,id:'sog'}),soCar=mat('#47474a',.50,0,{grain:.000020,gs:.02,cloud:.2,scr:.2,id:'soc'}),soHil=mat('#c8691e',.30,.80,{id:'soh'});
// Hilo de cobre esmaltado en una capa: cada espira refleja la luz por su cuenta, y por eso las luces de la sala salen como franjas a lo largo de la bobina. W: parte del paso que ocupa el hilo; hu: color de lo que se ve entre espiras; eje: el de la bobina, en su marco
const cobreS=(id,W,hu,o={})=>mat(o.col||'#d27a48',o.ro??.22,.90,{id:'cs'+id,uv:true,dust:.012,head:`uniform mat4 modelMatrix;float cuF=0.;vec3 cuA,cuN;`,frag:`
vec3 hA=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(${(o.eje||[0,1,0]).map(v=>v.toFixed(1)).join(',')})),hN=normal;float hu=vUU.x+(texture2D(tN,vec2(vUU.y*2.1,vUU.x*.013)).g-.5)*${(o.irr??.30).toFixed(2)},hi=floor(hu),hr=fract(sin(hi*12.9898)*43758.5453),hp=fwidth(vUU.x),hf=smoothstep(.22,.55,hp);
float hq=(fract(hu)*2.-1.)/${W.toFixed(3)},hin=${W>.93?'1.':'1.-smoothstep(1.-min(.9,hp*1.3),1.+hp*1.3,abs(hq))'},ht=clamp(hq*(1.+.08*step(.86,hr)),-.97,.97),hc=sqrt(1.-ht*ht);normal=normalize(hN*hc+hA*ht);normal=mix(normal,hN,hf);
float hg=texture2D(tN,vec2(vUU.y*.9,vUU.x*.021)).g;
{float s=texture2D(tN,vec2(vUU.y*9.+hr,hr)).r;diffuseColor.rgb*=mix(1.,.80+.34*hr+.12*(s-.5),1.-smoothstep(.12,.40,hp))*(.90+.20*hg);roughnessFactor*=mix(1.02,.80+.45*hr,1.-hf);}
// algunas espiras quedan algo separadas: rayas oscuras alrededor del tubo
{float k=step(.962,hr)*mix(smoothstep(.45,.95,abs(hq)),.42,smoothstep(.10,.32,hp))*(1.-smoothstep(.6,1.5,hp));diffuseColor.rgb*=1.-.72*k;}
float hv=mix(hin,${Math.min(1,W>.93?1:W*1.04).toFixed(3)},hf);diffuseColor.rgb=mix(vec3(${lin(hu).toArray().map(v=>v.toFixed(4)).join(',')}),diffuseColor.rgb,hv);metalnessFactor*=hv;roughnessFactor=mix(.6,roughnessFactor,hv);
float hs=mix(.30+.70*smoothstep(0.,.8,hc),.80,hf);hs=mix(.42,hs,hv);diffuseColor.rgb=mix(pow(diffuseColor.rgb,vec3(1.15)),diffuseColor.rgb,mix(hc,.7,hf));IR*=vec4(vec3(hs),hs);cuF=hv*mix(.55+.45*smoothstep(.2,1.,hc),.86,hf)*(.62+.76*mix(hr,hg,hf));cuA=hA;cuN=hN;`,
 rad:`if(hf>.01){vec3 r=vec3(0.);float W=0.;for(int i=0;i<7;i++){float t=(float(i)-3.)*.29,c=sqrt(1.-t*t);vec3 n=normalize(hN*c+hA*t);r+=radi(geometry.viewDir,n,material.specularRoughness)*c;W+=c;}radiance=mix(radiance,r/W,hf);}`,
 // lo que refleja de las paredes, más apagado que las luces; y las luces: la ventana y dos tubos del techo
 after:`{float L=max(radiance.r,max(radiance.g,radiance.b));radiance*=mix(.86,1.12,smoothstep(.35,2.6,L));vec3 T=normalize(cross(cuA,cuN)),V=geometry.viewDir;float s=0.;
#define FRJ(l,w,k) {vec3 H=normalize((viewMatrix*vec4(l,0.)).xyz+V);float a=dot(H,T)/w,b=dot(H,cuA)/.95,c=max(dot(H,cuN),.04);s+=k*exp(-(a*a+b*b)/(c*c))*step(.04,dot(H,cuN));}
FRJ(vec3(${KEYL.map(v=>v.toFixed(3)).join(',')}),.105,5.)FRJ(vec3(-.18,.93,.32),.050,8.)FRJ(vec3(.52,.80,-.10),.055,5.5)
radiance+=vec3(1.,1.45,1.9)*s*cuF*(.25+.75*clamp(IR.a,0.,1.));}`});
const CUS={a:cobreS('a',.97,'#2c150a'),g:cobreS('g',.94,'#1e1512',{irr:.12,col:'#c26d3e',ro:.18}),s:cobreS('s',.469,'#3a3634',{irr:.16,col:'#c26d3e',ro:.18})};
// contorno de una brida: círculo con un canto plano
const soCon=(()=>{const P=[],R=SO.R*1000,a=Math.acos(SO.ch/SO.R),n=72;for(let i=0;i<=n;i++){const t=-Math.PI/2+a+(2*Math.PI-2*a)*i/n;P.push([R*Math.cos(t),R*Math.sin(t)])}return P})();
// la brida: malla en polares, del agujero al canto; e, su grueso
const G_SBR=(()=>{const {R,ch,e,hz}=SO,h=.0005,n=120,a0=Math.PI/2,P=[],N=[],U=[],I=[],q=Math.acos(ch/R),A=[];for(let i=0;i<=n;i++){const t=2*Math.PI*i/n;A.push(t)}for(const t of[q-.0005,q+.0005,2*Math.PI-q-.0005,2*Math.PI-q+.0005])A.push(t);A.sort((a,b)=>a-b);const B=t=>{const d=Math.min(t,2*Math.PI-t);return d<q?ch/Math.cos(t):R},m=A.length;
 const cara=(L,f)=>{const b=P.length/3,k=L.length;for(const t of A){const r1=B(t),c=Math.cos(t+a0),d=Math.sin(t+a0);for(const [u,y,nr,ny] of L){const r=u[0]+u[1]*r1;P.push(r*c,y,r*d);let nx=nr*c,nz=nr*d;if(nr>0&&Math.min(t,2*Math.PI-t)<q){nx=0;nz=nr}N.push(nx,ny,nz);U.push(r*c/R,r*d/R)}}for(let i=0;i<m-1;i++)for(let j=0;j<k-1;j++){const p=b+i*k+j,o=p+k;f?I.push(p,o,p+1,o,o+1,p+1):I.push(p,p+1,o,o,p+1,o+1)}};
 const g=[0,.12,.3,.5,.7,.86,1].map(v=>[hz*(1-v)-h*v,v]);cara(g.map(u=>[u,e,0,1]),true);cara(g.map(u=>[u,0,0,-1]),false);const w=Math.SQRT1_2;cara([[[-h,1],e,w,w],[[0,1],e-h,1,0],[[0,1],h,1,0],[[-h,1],0,w,-w]],true);cara([[[hz,0],e,-1,0],[[hz,0],0,-1,0]],false);
 return geo(P,N,I,U)})();
const G_SHE=lathe([[.0021,-.0005],[.0054,-.0005],[.0052,.0006],[.0047,.0016],[.0043,SO.sh-.0006],[.0038,SO.sh],[.0021,SO.sh]],.0004,30,{cl:true});
function solenoide(k,i){const O=apa(k),B=O.B=new Cuerpo(O.g),{R,ch,e,mg,hz,sk,sy,sh}=SO,{n,d,l,w}=SOL[i],H=soH(i),y0=e+mg,mt=soGri,rc=d/2-w;O.H=H;O.i=i;
 B.add(G_SBR,mt).add(G_SBR,mt,MX(0,H-e,0));
 // tubo: el hueco se ve por el agujero de las bridas; casquillos junto a ellas
 B.add(ring(hz,rc,e-.0004,H-e+.0004,.0002,56,{cell:.03}),soCar);for(const y of[[e-.0002,e+mg-.0034],[H-e-mg+.0034,H-e+.0002]])B.add(ring(rc-.0002,d/2+.0016,...y,.0006,64),mt);
 {const f=(a,b)=>devanado(d/2,y0,y0+l,l/n,{n:a,k:b}),g=f(72,Math.round(l/.0055));g.lo=f(36,Math.round(l/.011));B.add(g,CUS[n===75?'s':w>.0008?'g':'a'])}
 // hembrillas; por debajo de la brida asoman sus terminales, con el hilo soldado
 for(const s of[-1,1]){B.add(G_SHE,mt,MX(s*sk,H,-sy)).add(ring(.0020,.0026,-.0060,sh-.0004,.0002,16),M.nik,MX(s*sk,H,-sy)).add(cyl(.0021,sh-.0090,sh-.0086,.0001,14),M.blk2,MX(s*sk,H,-sy)).add(lathe([[0,-e-.0096],[.0036,-e-.0096],[.0040,-e-.0080],[.0044,-e+.0004],[0,-e+.0004]],.0004,24),mt,MX(s*sk,H,-sy)).add(rbox(.0044,.0052,.0010,.0004,.006),M.nik,MX(s*sk,H-e-.0118,-sy));
  const a=s*Math.min(.72,sk/(d/2)*.9),ye=s<0?H-y0+w*.5:H-e-mg*.52,q=[[s*sk,H-e-.0130,-sy],[s*sk*.96,H-e-.0140,-sy+.0012]];q.push([Math.sin(a)*(d/2+.0022),ye+.0012,-Math.cos(a)*(d/2+.0022)],[Math.sin(a*.55)*(d/2+(s<0?-w*.4:-.0004)),ye,-Math.cos(a*.55)*(d/2+(s<0?-w*.4:-.0004))]);if(d/2+.0022<sy-.0010)B.add(tube(q,Math.min(w,.0009)*.55,18,6),soHil)}
 // lo que pone en la brida: espiras, diámetro y longitud del devanado
 rotulo(B,2*R,2*R,COARSE?7:10,(x,W,Z)=>{const c=W/2;x.fillStyle=x.strokeStyle='#1d2022';tx(x,String(n),c-22.4,c-.6,7.4,'center',700);tx(x,'espiras',c-22.2,c+3.9,3.5,'center',600);tx(x,'Ø '+Math.round(d*1000)+' mm',c+22.0,c-1.4,3.6,'center',600);tx(x,'l = '+Math.round(l*1000)+' mm',c+21.6,c+3.2,3.4,'center',600);tx(x,'máx. '+SOL[i].i,c,c+18.6,3.3,'center',500);tx(x,'Bobina '+(i+1),c,c+23.4,3.3,'center',500)},'sol'+i,MX(0,H+.00012,0,-Math.PI/2));
 B.done();
 // boca de cada hembrilla (−1, izquierda; 1, derecha), en su marco: el eje z sale de ella
 O.j=s=>MX(s*sk,H+sh,-sy,-Math.PI/2);return O}
/* ----- bobina de excitación, de 1200 espiras: carcasa gris con el devanado a la vista, dos hembrillas arriba y hueco cuadrado de 31 mm. Marco propio: x, su eje; y = 0, la mesa ----- */
const EXB={L:.0680,zc:.0335,y0:.0500,y1:.0650,y2:.0800,zt:.0170,yh:.0325,b:.0044,sx:.0205,hm:.0276,rm:.0125},exGri=mat('#7f8b88',.50,0,{grain:.000034,gs:.024,cloud:.22,scr:.28,id:'exg'});
// el devanado, bajo una lámina barnizada: solo se adivinan las espiras
const exHil=mat('#b9683d',.36,.30,{id:'exh',uv:true,cloud:.22,scr:.10,dust:.02,frag:`{float hp=fwidth(vUU.x),k=1.-smoothstep(.20,.55,hp),h=texture2D(tN,vec2(vUU.y*.5,vUU.x*.0097)).r,g=texture2D(tN,vec2(vUU.y*.22,vUU.x*.0031)).g;diffuseColor.rgb*=.82+.20*h+.18*g;float t=fract(vUU.x)*2.-1.;normal=bumpN(normal,-vViewPosition,(1.-t*t)*.00006*k);diffuseColor.rgb*=1.-.22*k*smoothstep(.6,1.,abs(t));}`});
// devanado de sección cuadrada de cantos redondos alrededor del eje x: medio lado a, radio de los cantos r, entre −L/2 y L/2, con paso p
function devCua(a,r,L,p,k){const S=[],P=[],N=[],U=[],I=[],q=a-r;let s=0;const pon=(y,z,ny,nz)=>{if(S.length){const e=S[S.length-1];s+=Math.hypot(y-e[0],z-e[1])}S.push([y,z,ny,nz,s])},C=[[q,q,0],[q,-q,-1],[-q,-q,-2],[-q,q,-3]];C.forEach(([y,z,g])=>{const m=Math.max(3,k);if(g){const e=S[S.length-1];for(let i=1;i<4;i++){const t=i/4,u=(g*90+90)*DEG;pon(e[0]+(y+r*Math.cos(u)-e[0])*t,e[1]+(z+r*Math.sin(u)-e[1])*t,Math.cos(u),Math.sin(u))}}for(let i=0;i<=m;i++){const u=(g*90+90-90*i/m)*DEG;pon(y+r*Math.cos(u),z+r*Math.sin(u),Math.cos(u),Math.sin(u))}});const e0=S[S.length-1],f=S[0];for(let i=1;i<=4;i++)pon(e0[0]+(f[0]-e0[0])*i/4,e0[1]+(f[1]-e0[1])*i/4,f[2],f[3]);
 const n=Math.max(4,k),m=S.length;for(let i=0;i<=n;i++){const x=-L/2+L*i/n;for(const [y,z,ny,nz,l] of S){P.push(x,y,z);N.push(0,ny,nz);U.push((x+L/2)/p,l)}}for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}const g=geo(P,N,I,U);{const A=V3().fromArray(P,0),b=V3().fromArray(P,3*m),c=V3().fromArray(P,3),q=b.sub(A).cross(c.sub(A));if(q.dot(V3(...N.slice(0,3)))<0)for(let i=0;i<I.length;i+=3){const u=g.index.array[i];g.index.array[i]=g.index.array[i+1];g.index.array[i+1]=u}}return g}
// o.cl: {i: [color, salida], d: …}: clavijas puestas en la hembrilla de la izquierda y en la de la derecha
function excitadora(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{L,zc,y0,y1,y2,zt,yh,b,sx,hm,rm}=EXB,w2=L/2,q=.0155,A=(g,x)=>g.rotateY(Math.PI/2).translate(x,0,0); // del plano (z, y) al de la bobina
 // placas de los lados, con patas y el hueco cuadrado
 for(const s of[-1,1]){const c=new THREE.Shape(),z=zc-.0016;c.moveTo(-z+.0060,0);c.lineTo(-z+.0150,0);c.quadraticCurveTo(-z+.0170,.0014,-z+.0200,.0014);c.lineTo(z-.0200,.0014);c.quadraticCurveTo(z-.0170,.0014,z-.0150,0);c.lineTo(z-.0060,0);c.quadraticCurveTo(z,0,z,.0060);c.lineTo(z,y0+.0040);c.lineTo(-z,y0+.0040);c.lineTo(-z,.0060);c.quadraticCurveTo(-z,0,-z+.0060,0);const h=new THREE.Path();h.moveTo(-q,yh-q);h.lineTo(-q,yh+q);h.lineTo(q,yh+q);h.lineTo(q,yh-q);h.closePath();c.holes.push(h);const v=.0008;B.add(A(crease(new THREE.ExtrudeGeometry(c,{depth:b-2*v,bevelEnabled:true,bevelThickness:v,bevelSize:v,bevelOffset:-v,bevelSegments:2,curveSegments:5}).translate(0,0,v),36),s<0?-w2+.0006:w2-.0006-b),exGri);
  // en la cara de fuera, la raya negra que indica el sentido del devanado
  B.add(new THREE.TorusGeometry(.0245,.00042,5,40,4.6).rotateY(Math.PI/2),M.blk2,mul(MX(s*(w2-.0006+.0001),yh,0),MX(0,0,0,-Math.PI/2-2.3)))}
 for(const [y,z,h,d] of[[yh+q+.0008,0,.0016,2*q+.0032],[yh-q-.0008,0,.0016,2*q+.0032],[yh,q+.0008,2*q,.0016],[yh,-q-.0008,2*q,.0016]])B.add(rbox(L-.0040,h,d,.0003,.02),exGri,MX(0,y,z));
 // devanado
 {const l=L-2*b+.0012,g=devCua(hm,rm,l,.00062,9);g.lo=devCua(hm,rm,l,.00062,4);B.add(g,exHil,MX(0,yh,0))}
 // tapa: faldón con ranuras y hombros en rampa
 {const c=new THREE.Shape(),P=[[-zc,y0],[zc,y0],[zc,y1],[zt,y2],[-zt,y2],[-zc,y1]],n=P.length,f=[.0004,.0004,.0022,.0024,.0024,.0022];P.forEach((p,i)=>{const a=P[(i+n-1)%n],d=P[(i+1)%n],t=u=>{const l=Math.hypot(u[0]-p[0],u[1]-p[1]);return [p[0]+(u[0]-p[0])*f[i]/l,p[1]+(u[1]-p[1])*f[i]/l]},X=t(a),Y=t(d);i?c.lineTo(...X):c.moveTo(...X);c.quadraticCurveTo(...p,...Y)});c.closePath();const v=.0010;B.add(A(crease(new THREE.ExtrudeGeometry(c,{depth:L-2*v,steps:5,bevelEnabled:true,bevelThickness:v,bevelSize:v,bevelOffset:-v,bevelSegments:2,curveSegments:4}).translate(0,0,v),34),-w2),exGri)}
 for(const s of[-1,1]){for(let i=0;i<7;i++)B.add(rbox(.0030,.0092,.0012,.0005,.006),M.blk2,MX((i-3)*.0078,(y0+y1)/2-.0004,s*(zc-.0003)));for(const e of[-1,1])B.add(rbox(.0008,.0100,.0050,.0003,.006),exGri,MX(e*(w2-.0002),(y0+y1)/2,s*(zc-.0060)))}
 {const a=Math.atan2(zc-zt,y2-y1),m=mul(MX(0,(y1+y2)/2,(zc+zt)/2),MX(0,0,0,-a));B.add(rbox(.0580,.0148,.0006,.0003,.02),M.wht,mul(m,MX(0,0,.0001)));rotulo(B,.0580,.0148,13,(x,W,H)=>{x.fillStyle='#1c1f22';tx(x,'1200 espiras',W/2,6.7,5.4,'center',700);tx(x,'12 Ω    35 mH    máx. 1 A',W/2,11.8,3.5,'center',500)},'exr',mul(m,MX(0,0,.00052)))}
 // arriba: dos hembrillas en su resalte y el botón ciego del centro
 O.cl={};for(const [j,x] of[['i',-sx],['d',sx]]){B.add(lathe([[0,y2-.0008],[.0092,y2-.0008],[.0090,y2+.0016],[.0076,y2+.0026],[.0070,y2+.0044],[0,y2+.0044]],.0006,34),exGri,MX(x,0,0));const m=MX(x,y2+.0044,0,-Math.PI/2);hembC(B,m,exGri);const c=(o.cl||{})[j];if(c)O.cl[j]=clav(B,mul(m,MX(0,0,.0020)),c[0],c[1])}
 B.add(lathe([[0,y2-.0008],[.0074,y2-.0008],[.0074,y2+.0010],[0,y2+.0010]],.0005,32),exGri).add(lathe([[0,y2],[.0060,y2],[.0060,y2+.0022],[0,y2+.0026]],.0007,30),M.gry);
 B.done();O.cen=()=>hacia(O.W,0,.045,0);return O}
/* ----- caja de conexiones: seis nudos de pista ancha en tres columnas; entre los dos de cada columna se enchufan los elementos (patas a 19 mm). Marco propio: centro de la base; −z, hacia atrás ----- */
const CX6={w:.1600,d:.1060,h:.0360,cx:[-.0500,0,.0500],xi:.0100,zi:.0095,xo:.0195,zo:.0390};
// sitio de una hembrilla exterior de la columna c: s, −1 izquierda o 1 derecha; f, −1 la de atrás o 1 la de delante
const cx6=(c,s,f)=>cajaH(CX6.cx[c]+s*CX6.xo,f*CX6.zo,CX6.h);
function cajaC(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{w,d,h,cx,xi,zi,xo,zo}=CX6;cajaB(B,w,h,d);
 // pistas: las de las dos primeras columnas solo salen a un lado; las de la tercera, a los dos
 cajaR(B,w,h,d,(x,X,Y)=>{x.lineWidth=2.9;cx.forEach((c,i)=>{const C=c*1000;for(const f of[-1,1]){const a=Y(f*zi*1000),b=Y(f*zo*1000);x.beginPath();x.moveTo(X(C-xi*1000),a);x.lineTo(X(C+xi*1000),a);x.moveTo(X(C),a);x.lineTo(X(C),b);const l=i===2||f<0,r=i===2||f>0;x.moveTo(X(C-(l?xo*1000:1.45)),b);x.lineTo(X(C+(r?xo*1000:1.45)),b);x.stroke()}});tx(x,'60 V ⎓ / 25 V ∼   máx. 10 A',X(-50),Y(-49.4),3.3,'center',600)},'cx6');
 const hue=(x,z)=>B.add(ring(.0021,.0034,-.0070,.00035,.0003,22),M.nik,MX(x,h,z)).add(cyl(.0021,-.0060,-.0050,.0001,14),M.blk2,MX(x,h,z));cx.forEach((c,i)=>{for(const f of[-1,1]){for(const s of[-1,1])hue(c+s*xi,f*zi);const z=-f;for(const s of[-1,1])if(i===2||s===f)hue(c+s*xo,z*zo)}});
 O.cl={};for(const [j,[c,s,f,col,a]] of Object.entries(o.cl||{}))O.cl[j]=clav(B,mul(cx6(c,s,f),MX(0,0,.0004)),col,a);
 for(const [c,s,t,n,b] of o.cond||[])condE(B,MX(cx[c]+s*xi,h,0),t,n,b);
 B.done();O.cen=()=>hacia(O.W,0,.04,0);return O}
/* ----- condensador en su cápsula transparente de dos patas, a 19 mm una de otra según z. t: lo que pone en la tapa; cla: tapa blanca en vez de negra ----- */
const cxTra=mat('#dfe7e4',.10,0,{transparent:true,opacity:1,depthWrite:false,nocast:true,id:'cxt',order:4,frag:'{vec3 V=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);float f=1.-abs(dot(normal,V));diffuseColor.a=.10+.55*f*f*f+.05*texture2D(tN,vOP.xy*9.+vOP.z*7.).g;}'}),cxPel=mat('#c9b44a',.30,.10,{cloud:.3,id:'cxp',frag:'{float a=vOP.z*900.;diffuseColor.rgb*=.86+.20*smoothstep(-.6,.8,sin(a*.7));}'});
function condE(B,m,t,n=0,cla=0){const w=.0184,l=.0340,h=.0330,g=.0013;B.push(m);
 B.add(rbox(w,.0040,l,.0008,.01),soGri,MX(0,.0022,0));for(const s of[-1,1]){B.add(cyl(.0019,-.0060,.0050,.0003,14),M.nik,MX(0,0,s*CX6.zi)).add(cyl(.0024,.0040,.0062,.0004,16),M.bra,MX(0,0,s*CX6.zi));B.add(tube([[0,.0058,s*CX6.zi],[0,.0110,s*(CX6.zi+.0016)],[0,.0160,s*(CX6.zi-.0004)],[0,.0166,s*.0062]],.00034,16,6),M.nik)}
 // el condensador: un rollo de película con los extremos sellados
 B.add(lathe([[0,-.0068],[.0040+n*.0010,-.0068],[.0046+n*.0010,-.0050],[.0046+n*.0010,.0050],[.0040+n*.0010,.0068],[0,.0068]],.0010,26),cxPel,mul(MX(0,.0166,0),AZ));
 // paredes y tapa
 for(const s of[-1,1])B.add(rbox(g,h-.0040,l,.0003,.02),cxTra,MX(s*(w-g)/2,.0040+(h-.0040)/2,0)).add(rbox(w-2*g,h-.0040,g,.0003,.02),cxTra,MX(0,.0040+(h-.0040)/2,s*(l-g)/2));
 B.add(rbox(w,.0018,l,.0006,.01),cla?ME.bla:ME.neg,MX(0,h+.0006,0));rotulo(B,w-.0012,l-.0014,16,(x,W,H)=>{x.fillStyle=x.strokeStyle=cla?'#1f2124':'#f1f1ec';const c=W/2,d=H/2-2.2;x.lineWidth=1.15;x.beginPath();x.moveTo(c,2.0);x.lineTo(c,d-1.7);x.moveTo(c,d+1.7);x.lineTo(c,H-9.4);x.moveTo(c-5,d-1.7);x.lineTo(c+5,d-1.7);x.moveTo(c-5,d+1.7);x.lineTo(c+5,d+1.7);x.stroke();tx(x,t,c,H-3.0,4.9,'center',700)},'ce'+t.replace(/\W/g,''),MX(0,h+.00164,0,-Math.PI/2));B.pop();return B}
