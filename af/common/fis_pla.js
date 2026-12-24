/* ================= plano inclinado: perfiles de aluminio, transportador, carro, pesas de botón, pinzas y muñones de la varilla ================= */
// De la foto del 24 de noviembre de 2021 (01_Fisica/Plano_inclinado). Las medidas salen de la propia foto: con la cámara ajustada a los perfiles y al transportador, y el dinamómetro de 2 N como patrón. Sin marcas
MF.anz=mat('#bfbfbd',.37,.82,{grain:.000004,gs:.010,cloud:.07,scr:.26,dust:.012,id:'anz',frag:'{float b=texture2D(tN,vec2(vOP.x*2.3+.1,vOP.y*47.+vOP.z*39.)).a;diffuseColor.rgb*=.965+.07*b;roughnessFactor*=.90+.20*b;}'}); // aluminio anodizado, satinado, con una veta muy fina a lo largo
MF.azc=mat('#1a3270',.44,0,{grain:.000016,gs:.020,cloud:.20,scr:.36,wear:.50,wcol:'#566d9f',dust:.035,id:'azc'});      // plástico azul del carro, mecanizado
MF.roc=mat('#9e1d22',.36,0,{grain:.000008,gs:.020,cloud:.16,scr:.28,wear:.25,wcol:'#bd6163',dust:.025,id:'roc'});      // plástico rojo de las ruedas
MF.roi=mat('#a81d22',.42,0,{grain:.000010,gs:.022,cloud:.14,scr:.22,dust:.02,id:'roi'});                               // plástico rojo del índice
MF.pin=mat('#c9c4b8',.24,.94,{cloud:.35,scr:.38,dust:.03,id:'pin'});                                                    // fleje niquelado de las pinzas
MF.lzz=mat('#1b56a4',.36,0,{grain:.000006,gs:.02,cloud:.15,id:'lzz'});                                                  // lámina azul del dinamómetro de 5 N

/* Medidas (mm). Origen de la base: el eje de la bisagra en x, la mesa en y, el plano medio en z; +x, hacia el extremo que se levanta; +z, hacia delante.
   h: altura de la bisagra; hb, zb, x0, x1: cara de arriba, media anchura y extremos de la base; zp, vb, vl, zm, vm, u0, u1: media anchura del plano, fondo de su pared, repisa por la que ruedan las ruedas, media anchura y altura de la meseta del centro, y extremos;
   R: radio del transportador; xv, yv, uv, vv, zv, rv, Lv: muñón de la varilla en la base y en el plano, su plano, su radio y lo que sobresale del muñón de abajo; ud, vd: el gancho de arriba y el eje del dinamómetro; up: las dos pinzas */
const PLI={h:34.5,hb:24.9,zb:33.35,x0:-7.4,x1:662,zp:31.35,vb:-9.3,vl:12.3,zm:26.6,vm:16.9,u0:-9.3,u1:657.5,R:88.7,xv:273,yv:14,uv:275,vv:1.5,zv:-43.4,rv:5,Lv:415,ud:726.3,vd:32.3,up:[534,630]};

/* ----- perfil extruido: sección cerrada S, [z, y, radio de la esquina] en mm, en sentido contrario a las agujas (z a la derecha, y arriba), a lo largo de x por las estaciones X ----- */
// fy(x, y, z): altura de cada punto en cada estación, para los extremos recortados; devuelve [y, nx, ny] o nada
function perfilX(S,X,o={}){const R=prof(S.map(p=>p[2]===undefined?[mm(p[0]),mm(p[1])]:[mm(p[0]),mm(p[1]),mm(p[2])]),o.f??.00025,true,o.cell||.012,o.fs||2),m=R.length,P=[],N=[],I=[],U=[];
 for(const x of X)for(const q of R){const c=o.fy&&o.fy(x,q[1]*1000,q[0]*1000);P.push(mm(x),c?mm(c[0]):q[1],q[0]);if(c&&c[1]!==undefined&&q[3]<-.5)N.push(c[1],c[2],0);else N.push(0,q[3],q[2]);U.push(0,0)}
 for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(a,c,b,b,c,d)}
 // los dos extremos, planos
 for(const e of[0,X.length-1]){const s=e?1:-1,x=X[e],K=[],T=[];for(let j=0;j<m-1;j++){const q=R[j],r=R[(j+m-2)%(m-1)];if(Math.hypot(q[0]-r[0],q[1]-r[1])>1e-6){const c=o.fy&&o.fy(x,q[1]*1000,q[0]*1000);K.push(new THREE.Vector2(q[0],c?mm(c[0]):q[1]))}}
  const b0=P.length/3;for(const k of K){P.push(mm(x),k.y,k.x);N.push(s,0,0);U.push(0,0)}for(const t of THREE.ShapeUtils.triangulateShape(K,[]))T.push(...(s>0?[t[0],t[2],t[1]]:t));for(const t of T)I.push(b0+t)}
 return geo(P,N,I,U)}
const pasosX=(a,b,d)=>{const n=Math.max(1,Math.round((b-a)/d));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)};

/* ----- la base: canal boca abajo, dos pies de chapa, bisagra y transportador ----- */
const G_BAS=()=>{const {hb,zb,x0,x1}=PLI,e=2;return perfilX([[zb,3.3],[zb,hb,.7],[-zb,hb,.7],[-zb,3.3],[-zb+e,3.3],[-zb+e,hb-e],[zb-e,hb-e],[zb-e,3.3]],pasosX(x0,x1,13),{cell:.013,fs:3})},
 G_PPL=()=>placaR([[-13.2,-79.3],[13.2,-79.3],[17.4,-75],[17.4,75],[13.2,79.3],[-13.2,79.3],[-17.4,75],[-17.4,-75]],.003,.0004,[],2,.014).applyMatrix4(MX(0,0,0,-Math.PI/2)),
 // placa del transportador: cuarto de círculo centrado en la bisagra
 G_TRA=()=>{const {R,h}=PLI,p=[[-6,2,1.2],[R,2,1.2]];for(let i=0;i<=48;i++){const a=i/48*Math.PI/2;p.push([R*Math.cos(a),h+R*Math.sin(a),0])}p.push([-6,h+R,1.2]);return placaR(redon(p,0,3),.002,.0003,[],2,.012)};
// Graduación: un grado, con las rayas de cinco y de diez más largas y las cifras derechas, cada diez
MF.tra=mat('#d5d3ce',.36,0,{envMapIntensity:.85,grain:.000005,gs:.02,cloud:.12,scr:.22,dust:.015,id:'tra',uniforms:uD,head:GLSL_NUM,frag:`{vec2 p=vOP.xy*1000.-vec2(0.,${PLI.h.toFixed(1)});float px=max(max(fwidth(p.x),fwidth(p.y)),1e-4);if(vON.z>.7){float r=length(p),a=degrees(atan(p.y,p.x)),g=57.296/max(r,20.),pa=px*g,s=step(-.4,a)*step(a,90.4)*step(r,87.2),d=clamp((1.55/px-1.3)/1.2,0.,1.),
 f=.36*px,t=tick(a,1.,.130*g,pa)*step(82.8,r)*d;t=max(t,.29*step(82.8,r)*(1.-d));t=max(t,tick(a,5.,max(.150,f)*g,pa)*step(80.7,r)*min(1.,.22/f));t=max(t,tick(a,10.,max(.175,f)*g,pa)*step(78.3,r)*min(1.,.30/f));t*=s; // de lejos, las rayas no bajan de un píxel: se aclaran
 float k=clamp(floor(a/10.+.5),0.,9.),b=radians(k*10.),n=0.;const float H=3.35;vec2 q=(p-(k<.5?76.:75.)*vec2(cos(b),sin(b)))/H;q.y+=.5;n=num(q,k*10.)*clamp((H/px-1.7)/1.9,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.029,.032),max(t,n));}}`});
// muñón: cilindro de aluminio que gira en la pieza, con el agujero de la varilla, y su pomo negro. El eje y de m sale de la pieza
const G_MUN=lathe([[0,0],[.0095,0],[.0095,.0215],[0,.0215]],.0007,40,{fs:3,cell:.006}),G_POM=lathe([[0,.0215],[.0092,.0215],[.0105,.0230],[.0105,.0325],[.0096,.0345],[0,.0345]],.0009,72,{fs:3,cell:.006,mod:KN(18,.085),r0:.0085});
const munonP=(B,m)=>B.add(G_MUN,MF.anz,m).add(G_POM,M.pla,m).add(cyl(.0042,.0343,.0349,.0002,24),M.gom,m);
function baseP(B){const {h,hb,zb,x1}=PLI,z=mm(zb),zt=z+.0020;B.add(G_BAS(),MF.anz);for(const x of[0,656])B.add(G_PPL(),MF.anz,Mm(x,0,0));
 // tacos de los extremos, a los que van atornillados los pies
 B.add(rbox(.0225,.0190,.0622,.0008,.02),MF.anz,Mm(6.0,12.95,0)).add(rbox(.0190,.0190,.0622,.0008,.02),MF.anz,Mm(651.3,12.95,0));
 // bisagra: dos orejas que entran en el plano y su pasador
 const or=placaR(redon([[-7,hb-.4],[7,hb-.4],[7,h],...Array.from({length:9},(_,i)=>{const a=(i+1)/10*Math.PI;return [7*Math.cos(a),h+7*Math.sin(a)]}),[-7,h]].map(p=>[p[0],p[1],0]),0),.0024,.0003,[],2,.02);for(const s of[-1,1])B.add(or,MF.anz,MX(0,0,s*.0276-.0012));
 B.add(cyl(.0028,-.0311,.0320,.0003,24,{cell:.02}),MF.zic||M.nik,MX(0,mm(h),0,Math.PI/2));
 B.add(G_TRA(),MF.tra,MX(0,0,z));
 // tornillos: los dos del transportador, los de los extremos y el de la bisagra por detrás
 const T=(x,y,zz,s,r,t)=>{const m=MX(mm(x),mm(y),zz,s*Math.PI/2);B.add(ring(.0010,r*1.20,.00002,.00030,.0001,28),M.blk2,m);tornC(B,m,r,t,M.nik,x*.7)};
 T(12.8,13.2,zt,1,.0029,'cruz');T(68.6,13.2,zt,1,.0029,'cruz');T(654,13.9,z,1,.0027,'cruz');T(654,13.9,-z,-1,.0027,'cruz');T(8,13.9,-z,-1,.0027,'cruz');
 return B}

/* ----- el plano: meseta central, dos repisas por las que ruedan las ruedas y paredes; el extremo de abajo, redondeado para que gire sin tocar la base ----- */
// Origen: la bisagra; +x, a lo largo del plano; +y, su normal
const G_RAI=()=>{const {zp,vb,vl,zm,vm,u0,u1}=PLI,e=2,S=[[zp,vb],[zp,vl,.55],[zm+.5,vl,.1],[zm+.5,vl-.75,.1],[zm,vl-.75,.1],[zm,vm,.45],[-zm,vm,.45],[-zm,vl-.75,.1],[-zm-.5,vl-.75,.1],[-zm-.5,vl,.1],[-zp,vl,.55],[-zp,vb],[-zp+e,vb],[-zp+e,vl-e],[-zm+e,vl-e],[-zm+e,vm-e],[zm-e,vm-e],[zm-e,vl-e],[zp-e,vl-e],[zp-e,vb]],
  X=[u0,-9.15,-8.7,-8,-7,-5.6,-4,-2,...pasosX(0,u1,8.5)],r=-u0;return perfilX(S,X,{cell:.0078,fs:3,fy(x,y,z){if(x>=0||y>vl-e)return null;const v=-Math.sqrt(Math.max(0,r*r-x*x)),w=vl-e;return [w+(y-w)*(w-v)/(w-vb),x/r,v/r]}})};
const G_IND=()=>placaR(redon([[89.1,-.05],[112.4,-8.3],[112.4,8.2]],.5,3),.0016,.0003,[hoyo(104.2,0,1.5,20)],2,.012);
function planoP(B){const {zp,vb,vl}=PLI,z=mm(zp);B.add(G_RAI(),MF.anz);
 B.add(rbox(.0160,.0187,.0584,.0008,.02),MF.anz,Mm(648.6,.45,0)); // taco del extremo de arriba
 B.add(G_IND(),MF.roi,MX(0,0,z+.0001));tornC(B,MX(.1042,0,z+.0006,Math.PI/2),.0021,'cruz',M.nik,.5);
 for(const s of[-1,1])B.add(ring(.0012,.0037,.00002,.00030,.0001,28),M.blk2,MX(.6493,.0008,s*z,s*Math.PI/2)),tornC(B,MX(.6493,.0008,s*z,s*Math.PI/2),.0030,'cruz',M.nik,s*.8);
 tornC(B,MX(0,0,-z,-Math.PI/2),.0042,'hex',M.nik,.3);return B}

/* ----- pinza de fleje para el dinamómetro, sobre su columnita. Origen: el pie; +y, la normal del plano; el tubo va a lo largo de x, con el eje a la altura H ----- */
const G_PIN=(()=>{const H=PLI.vd-PLI.vm,r=9.0,t=.75,L=[],q=(x,y)=>L.push([x,y]);// mitad de delante, de abajo arriba: base, arco que abraza el tubo y labio hacia fuera
 q(0,5.6);q(3.4,5.6);for(let i=0;i<=16;i++){const a=(-62+i/16*100)*Math.PI/180;q(r*Math.cos(a),H+r*Math.sin(a))}
 {const a=38*Math.PI/180,x=r*Math.cos(a),y=H+r*Math.sin(a);q(x+.2,y+1.2);q(x+1.0,y+2.6);q(x+2.2,y+4.0);q(x+3.4,y+4.9)}
 const n=L.length,A=[],C=[];for(let i=0;i<n;i++){const a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;A.push([L[i][0]+nx*t,L[i][1]+ny*t]);C.push(L[i])}
 const me=[...A,...C.slice().reverse()],P=[...A.slice().reverse().map(p=>[-p[0],p[1]]),...A.slice(1),...C.slice().reverse(),...C.slice(1).map(p=>[-p[0],p[1]])];
 // z es −x de la lámina: se dibuja en (z, y) y se extiende a lo largo de x
 return placaR(P,.0160,.0003,[],2,.02).applyMatrix4(MX(0,0,0,0,Math.PI/2)).applyMatrix4(MX(-.0080,0,0))})();
function pinzaP(B,m){B.push(m);B.add(lathe([[0,0],[.0064,0],[.0064,.0048],[0,.0048]],.0005,36,{fs:2}),M.nik).add(G_PIN,MF.pin);B.pop();return B}

/* ----- carro: cuerpo azul con cuatro pozos, ruedas rojas taladradas y ganchos de banana ----- */
// Origen: el centro del carro, a la altura de la repisa por la que rueda; +x, cuesta arriba. rw: radio de la rueda; e: media distancia entre ejes; h0, h1: fondo y cara de arriba del cuerpo; p: hondura de los pozos; yb: altura del gancho de cuesta arriba, a la del dinamómetro; P: centros de los pozos (x, z), en el orden en que se llenan
const CRR={yb:PLI.vd-PLI.vl,rw:16.9,e:33.75,h0:7.2,h1:28.4,p:14.3,rp:12.05,L:52.75,zw:28.75,P:[[19.6,0],[-19.6,0],[0,16.3],[0,-16.3]]};
const G_CUE=()=>{const {L,h0,h1,rp,P}=CRR,w=23.5,W=29.1,c=2.4,a=15,Q=[[L,-w],[L,w],[a+c,w],[a,w+c],[a,W-c],[a-c,W],[c-a,W],[-a,W-c],[-a,w+c],[-a-c,w],[-L,w],[-L,-w],[-a-c,-w],[-a,-w-c],[-a,c-W],[c-a,-W],[a-c,-W],[a,c-W],[a,-w-c],[a+c,-w]];
  return placaR(redon(Q,.5,2),mm(h1-h0),.0005,P.map(p=>hoyo(p[0],-p[1],rp,44)),2,.0085).applyMatrix4(MX(0,mm(h0),0,-Math.PI/2))},
 // rueda: disco con ocho taladros y llanta de canto redondo; el eje, según z
 G_RUE=()=>placaR(Array.from({length:72},(_,i)=>[15.3*Math.cos(i/36*Math.PI),15.3*Math.sin(i/36*Math.PI)]),.0030,.0002,[hoyo(0,0,5.05,36),...Array.from({length:8},(_,i)=>hoyo(9.6*Math.cos((i+.5)*Math.PI/4),9.6*Math.sin((i+.5)*Math.PI/4),2.5,24))],2,.008).translate(0,0,-.0015),
 G_LLR=lathe([[.0149,-.0018],[.0169,-.0018],[.0169,.0018],[.0149,.0018]],.0008,84,{cl:true,fs:3});
let G_CAR_=null;
function ruedaC(par,s){G_CAR_=G_CAR_||{r:G_RUE()};const g=new THREE.Group();par.add(g);const B=new Body(g),Z=s>0?new THREE.Matrix4():MX(0,0,0,0,Math.PI);B.push(Z).add(G_CAR_.r,MF.roc).add(G_LLR,MF.roc,AZ);
 // rodamiento: aro de fuera, tapa negra y cabeza del tornillo
 B.add(lathe([[.0042,-.0014],[.0050,-.0014],[.0050,.0014],[.0042,.0014]],.0002,40,{cl:true}),M.ste,AZ).add(ring(.0024,.0043,-.0011,.0011,.0001,32),M.blk2,AZ).add(ring(.0012,.0031,-.0013,.0012,.0001,28),M.ste,AZ);tornC(B,mul(MX(0,0,.0012),AZ),.0028,'hex',M.nik,.5);B.pop();B.done();return {g,B}}
// gancho de banana: cuerpo niquelado y, en su punta, un gancho de alambre. El eje y de m sale del carro. BAN.g: del carro al punto en el que apoya lo que se engancha; a: hacia dónde queda el plano del gancho
const BAN={L:23.5,r:4.0,g:34.6,w:.95,R:3.3};
function bananaP(B,m,a=0){const {L,r,g,w,R}=BAN,yc=g+w-R;B.push(m).add(lathe([[0,-.0010],[.0031,-.0010],[.0031,.0006],[mm(r),.0006],[mm(r),mm(L)],[0,mm(L)]],.0006,40,{fs:3,cell:.006}),MP.cro);
 const p=[[0,L-3],[0,L+.5],[0,yc-R-2.4],[.25,yc-R-1.2],[1.35,yc-R-.05]];for(let i=1;i<=9;i++){const t=(-66+i/9*262)*Math.PI/180;p.push([R*Math.cos(t),yc+R*Math.sin(t)])}
 B.add(tube(p.map(q=>[mm(q[0]),mm(q[1]),0]),mm(w),70,12),MP.cro,MX(0,0,0,0,a)).add(new THREE.SphereGeometry(mm(w),12,8),MP.cro,mul(MX(0,0,0,0,a),Mm(p[p.length-1][0],p[p.length-1][1],0)));B.pop();return B}
function carroP(par,o={}){const g=new THREE.Group();par.add(g);const B=new Body(g),{L,e,rw,h0,h1,p,rp,zw,P}=CRR;B.add(G_CUE(),MF.azc);for(const [x,z] of P)B.add(cyl(mm(rp)+.0002,mm(h1-p-2),mm(h1-p),.0001,40,{cell:.005}),MF.azc,Mm(x,0,z));
 // ejes
 for(const s of[-1,1])for(const x of[-e,e])B.add(cyl(.0021,.0225,mm(zw)-.0010,.0001,18),M.ste,mul(Mm(x,rw,0),MX(0,0,0,s*Math.PI/2))).add(ring(.0021,.0036,.0233,.0262,.0002,24),M.nik,mul(Mm(x,rw,0),MX(0,0,0,s*Math.PI/2)));
 // casquillo del orificio de arriba y los dos ganchos
 B.add(ring(.0021,.0042,mm(h1)-.0010,mm(h1)+.0004,.0002,30),M.nik);bananaP(B,MX(0,mm(h1)+.0004,0),o.a1??Math.PI/2);bananaP(B,mul(MX(mm(L),mm(CRR.yb),0),AXX),o.a2??Math.PI/2);B.done();
 const R=[];for(const s of[-1,1])for(const x of[-e,e]){const q=ruedaC(g,s);q.g.position.set(mm(x),mm(rw),s*mm(zw));R.push(q)}
 return {g,B,R}}

/* ----- pesa de 50 g: cilindro niquelado con un botón para cogerla. Origen: el centro de la cara de abajo ----- */
const PBO={r:11.8,h:14.0,H:24.4},G_PBO=lathe([[0,0],[.0118,0],[.0118,.0140],[.0021,.0140],[.0021,.0204],[.0034,.0204],[.0048,.0214],[.0048,.0238],[.0043,.0244],[0,.0244]],.0006,60,{fs:3,cell:.005});
function pesaB(par){const g=new THREE.Group();par.add(g);const B=new Body(g);B.add(G_PBO,MF.niq);rotulo(B,.0080,.0036,40,(x,w,h)=>{x.fillStyle='#3a352f';x.textAlign='center';x.textBaseline='middle';x.font='600 2.7px '+FONT;x.fillText('50 g',w/2,h/2+.12)},'p50',MX(0,.01404,.0078,-Math.PI/2));B.done();return {g,B}}
/* ----- cordel de algodón crudo, del que cuelga el dinamómetro que en el laboratorio se sujeta con la mano ----- */
MF.cdl=mat('#cdc6b6',.88,0,{grain:.00004,gs:.003,cloud:.15,dust:0,id:'cdl'});
