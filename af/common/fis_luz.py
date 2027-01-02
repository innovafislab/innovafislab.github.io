#!/usr/bin/env python3
"""Hace common/fis_luz.js a partir de motor/luz.js: la misma luz, con menos trabajo en cada fotograma. Uso: python3 fis_luz.py
Una práctica lo usa con un luz.js suyo que solo lleva la línea «//@@FILE fis_luz.js». Si cambia motor/luz.js, basta con volver a pasar este programa: avisa si algún trozo ya no está.
Lo que cambia (nada de ello se nota en la imagen):
1. Lo quieto que recibe la sombra de lo que se mueve se repasa por trozos de 64 puntos, y solo los que la sombra puede tocar; antes, piezas enteras: con el soporte, decenas de miles de puntos para una sombra de un palmo. Y todo de una vez, en un solo dibujo, en lugar de uno por pieza; también los móviles que están parados, que se apuntan ya en la sala.
2. BAKE.zona={c,r}: la esfera por la que se va a mover todo. Los mapas de lo fijo se hacen una vez para ella. Antes la zona iba creciendo y se rehacían a mitad de camino: un tirón cada diez centímetros.
3. BAKE.grupo=Set de cuerpos que se mueven juntos (la rueda y las manos). Con todo quieto se deja su luz preparada, y al empezar no hay que esperar. Si uno se esconde o aparece, no se rehace nada.
4. L.som={P,I}: malla más ligera con la que un cuerpo da sombra. L.mu=[puntos que cambian de sitio], y L.mr=[el primero, el último]: en una mano, los de los dedos que se mueven.
5. SCN.sinPared: detrás no está la pared de azulejo, y su sombra no se calcula.
6. La sombra en la mesa de lo que pasa a más de 8 cm de ella, muy difuminada, se hace por turnos: en un fotograma, la de las luces principales; en el siguiente, la de ambiente, y se llevan a la mesa. Al pararse, todo.
7. Un cuerpo con b.turno=0 o 1 (cada mano) recibe su luz en un fotograma de cada dos; y el que va en el grupo pero está quieto (la mano, mientras corre el carrito), en uno de cada seis.
8. SCN.paredFija: a la pared de detrás, que está a un metro, no llega la sombra de lo que se mueve, y no hay que rehacerla en cada fotograma.
9. b.leve: un cuerpo que se mueve un milímetro, como una tecla, conserva la luz que tenía.
10. Lo que se mueve va en KE esferas ceñidas (uSe), en vez de en una sola que lo envuelve todo: con un carrito a un lado de la mesa y la mano al otro, esa esfera abarcaba el carril entero, y en cada fotograma se rehacían sus puntos y toda la sombra de la mesa. Y solo se rehace lo que toca la sombra de lo que ha cambiado de sitio desde el fotograma anterior (uSm: por cada cuerpo, donde estaba y donde está); la de la mano quieta, no. Cuentan con lo que llega la penumbra: la imagen sale igual, punto por punto. mesaSuave (fis_vis.js) cambia ahí ese alcance.
11. b.eje: gira sobre su eje (una polea) y su sombra no cambia; solo se rehace la luz que recibe.
12. BAKE.alterna, para la práctica que lo pida: lo que queda lejos de lo que se mueve (fuera de su esfera), adonde la sombra llega ya muy difuminada, se rehace por mitades, un trozo sí y otro no; la sombra en la mesa, por turnos, como en 6, si lo que se mueve va a más de 8 cm de ella o queda fuera, aunque en el grupo haya algo más bajo y quieto; y lo que va en el grupo pero está quieto y lejos conserva su luz. Al pararse todo, en el fotograma siguiente se termina lo que quedaba. Con un portátil sin tarjeta gráfica, al soltar el carrito la tarjeta venía de no hacer nada e iba a media velocidad más de un segundo: ahí es donde iba a tirones.
13. De los mapas de profundidad solo se borra la profundidad."""
import pathlib
A = pathlib.Path(__file__).resolve().parent.parent
t = (A/'motor'/'luz.js').read_text(encoding='utf8')
def c(a, b):
    global t
    assert t.count(a) == 1, (t.count(a), a[:90])
    t = t.replace(a, b)
c('/* ================= luz calculada: sombras suaves y oclusión en cada vértice y en la mesa ================= */', '/* ================= luz calculada: sombras suaves y oclusión en cada vértice y en la mesa ================= */\n// Hecho con common/fis_luz.py a partir de motor/luz.js; allí se explica qué cambia. No tocar aquí')
# 5. sin pared
c('N:V3(0,0,1),ym:0}],uPL=', 'N:V3(0,0,1),ym:0}].slice(0,SCN.sinPared?1:2),uPL=')
c("for(const k of['e2','t2','p2']){R3.setRenderTarget(LM[k]);R3.clear(true,false,false)}", "for(const k of['e2','t2','p2'])if(LM[k]){R3.setRenderTarget(LM[k]);R3.clear(true,false,false)}")
c('uPA.tPA.value=LM.p.texture;', 'if(LM.p)uPA.tPA.value=LM.p.texture;')
# 1. por trozos
c(" // una dirección en un número entero de 24 cifras binarias", """ // los puntos de L, [[el primero, cuántos], …], en trozos de TZ seguidos, cada uno con la esfera que lo contiene (esf); G: la imagen con sus sitios (gF)
  TZ=64,trozos=(L,G)=>{const W=VTW,H=uVT.value.y,P=[],E=[],l=[0,0,0],h=[0,0,0],c=[0,0,0];for(const [v,n] of L)for(let i=v,m;i<v+n;i+=m){const x=i%W,y=Math.floor(i/W);m=Math.min(TZ,v+n-i,W-x);l.fill(1e9);h.fill(-1e9);for(let j=4*i;j<4*(i+m);j+=4)for(let k=0;k<3;k++){l[k]=Math.min(l[k],G[j+k]);h[k]=Math.max(h[k],G[j+k])}for(let k=0;k<3;k++)c[k]=(l[k]+h[k])/2;let r=0;for(let j=4*i;j<4*(i+m);j+=4)r=Math.max(r,(G[j]-c[0])**2+(G[j+1]-c[1])**2+(G[j+2]-c[2])**2);
   const x0=x/W*2-1,x1=(x+m)/W*2-1,y0=y/H*2-1,y1=(y+1)/H*2-1;P.push(x0,y0,0,x1,y0,0,x1,y1,0,x0,y0,0,x1,y1,0,x0,y1,0);for(let k=0;k<6;k++)E.push(...c,Math.sqrt(r)+.0012)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('esf',new THREE.BufferAttribute(new Float32Array(E),4));return g},
  // una dirección en un número entero de 24 cifras binarias""")
c('uCt:{value:new THREE.Vector4(0,0,0,1)}', 'uCt:{value:new THREE.Vector4(0,0,0,1)},uCp:{value:new THREE.Vector4(0,0,0,1)}')
c("const pt=(f,v,tG)=>new THREE.ShaderMaterial(Object.assign({uniforms:Object.assign({tG},Q),vertexShader:'varying vec3 m0,m1,m2,m3;void main(){m0=modelMatrix[0].xyz;m1=modelMatrix[1].xyz;m2=modelMatrix[2].xyz;m3=modelMatrix[3].xyz;gl_Position=vec4(position.xy,0.,1.);}',", """// tr: por trozos. Un trozo se salta si la esfera de lo que se mueve no le tapa ninguna de las luces que dan sombra, ni ahora (uCt) ni en el fotograma anterior (uCp: entonces hay que devolverle su luz). Con uTo=1 se repasan todos
 const pt=(f,v,tG,tr)=>new THREE.ShaderMaterial(Object.assign({uniforms:Object.assign({tG},Q),vertexShader:'varying vec3 m0,m1,m2,m3;'+(tr?`attribute vec4 esf;uniform vec4 uCt,uCp;uniform vec3 uDj[${NM}];uniform float uTo;bool toca(vec3 p,vec4 e){for(int j=0;j<${NK};j++){vec3 o=p-e.xyz;float t=dot(o,uDj[j]),r=e.w+esf.w;if(t<r&&dot(o,o)-t*t<r*r)return true;}return false;}`:'')+'void main(){m0=modelMatrix[0].xyz;m1=modelMatrix[1].xyz;m2=modelMatrix[2].xyz;m3=modelMatrix[3].xyz;gl_Position=vec4(position.xy,0.,1.);'+(tr?'if(uTo<.5){vec3 p=(modelMatrix*vec4(esf.xyz,1.)).xyz;if(!toca(p,uCt)&&!toca(p,uCp))gl_Position=vec4(2.,2.,2.,1.);}':'')+'}',""")
c('cMat=pt(false,QUITA,gM),cFij=pt(false,QUITA,gF)', 'cFij=pt(false,QUITA,gF,1)')
c('m:new THREE.Mesh(h,cMat),', '')
c('for(const q of[D.z,D.r,D.m,D.f])', 'for(const q of[D.z,D.r,D.f])')
c('sT.children[0].material,cMat,mMat', 'sT.children[0].material,cFij,mMat') # en el mismo sitio: mesaSuave (fis_vis.js) los busca por su número
c(' m: recibe la sombra de otra pieza que se mueve; f:', ' f:')
c('for(const f of Fs){f.m=new THREE.Mesh(mr([[f.v,f.n]]),cFij);f.m.frustumCulled=false;f.on=false;', '{const gt=trozos(Fs.map(f=>[f.v,f.n]),G4);G.push(gt);Z.mf=new THREE.Mesh(gt,cFij);Z.mf.frustumCulled=false}for(const f of Fs){')
# los móviles parados: sus puntos, ya en la sala, en la misma imagen que los de lo fijo (gF), y un dibujo para todos
c('// Los móviles se reparten en dos:', '''const _n3=new THREE.Matrix3(),enSala=b=>{const l=b.L,D=puntos(b),m=b.g.matrixWorld.elements;if(D.fe===D.ve&&D.fw&&m.every((v,i)=>v===D.fw[i]))return;D.fe=D.ve;D.fw=m.slice();const G=gF.value.image.data,E=_n3.getNormalMatrix(b.g.matrixWorld).elements;for(let i=0;i<l.n;i++){const a=3*i,v=4*l.V[i],x=l.P[a],y=l.P[a+1],z=l.P[a+2],p=l.N[a],q=l.N[a+1],r=l.N[a+2];G[v]=m[0]*x+m[4]*y+m[8]*z+m[12];G[v+1]=m[1]*x+m[5]*y+m[9]*z+m[13];G[v+2]=m[2]*x+m[6]*y+m[10]*z+m[14];G[v+3]=nP(E[0]*p+E[3]*q+E[6]*r,E[1]*p+E[4]*q+E[7]*r,E[2]*p+E[5]*q+E[8]*r)}filas(gF.value,l.V[0],l.n)};
 // Los móviles se reparten en dos:''')
c("for(const f of Fs)f.on=false;const Zs=Fs.filter(f=>f.z);", "const Zs=Fs.filter(f=>f.z);")
c("for(const f of Fs)f.on=false;B.O=O.map(b=>{const d=puntos(b);esf(b);for(const e of[d.m,d.f])e.matrixWorld.copy(b.g.matrixWorld);return {c:_s.center.clone(),r:_s.radius,m:d.m,z:b.L.I.length?d.f:null,on:false}});", "B.O=O.map(b=>{const d=puntos(b);esf(b);d.f.matrixWorld.copy(b.g.matrixWorld);return {b,c:_s.center.clone(),r:_s.radius,z:b.L.I.length?d.f:null}});if(B.O.length){for(const b of O)enSala(b);if(B.O.m)B.O.m.geometry.dispose();const g=trozos(O.map(b=>[b.L.V[0],b.L.n]),gF.value.image.data);B.O.m=new THREE.Mesh(g,cFij);B.O.m.frustumCulled=false}")
c("dibuja([...Fs,...O].filter(f=>{const h=JK.some(e=>llega(q,e.d,f.c,f.r)),d=h||f.on;f.on=h;return d}).map(f=>f.m),sv);dibuja(D.map(d=>d.r),sv);", "dibuja(O.m?[Z.mf,O.m]:[Z.mf],sv);++nf;{const v=D.filter((d,i)=>{const b=L[i],t=b.turno,s=Q.uTo.value<.5&&(t!==undefined&&nf-d.nl===1&&(nf+t)%2||b.tr!==tR&&nf-d.nl<6);if(s)medias=true;else d.nl=nf;return !s});if(v.length)dibuja(v.map(d=>d.r),sv)}")
c('Q.uCt.value.set(q.c.x,q.c.y,q.c.z,q.r);', 'Q.uCp.value.copy(Q.uCt.value);Q.uCt.value.set(q.c.x,q.c.y,q.c.z,q.r);')
# 2. la zona
c('if(!At.r){At.c.copy(q.c);At.r=q.r+.10}', 'if(!At.r){if(B.zona){At.c.copy(B.zona.c);At.r=Math.max(B.zona.r,q.c.distanceTo(At.c)+q.r+.02)}else{At.c.copy(q.c);At.r=q.r+.10}}')
# 3. los que se mueven juntos
c('let A=new Set(),tA=0;', 'let A=new Set(),tA=0,tU=-1e9,gA=false;')
c('if(!M.length&&!B.sucio&&!gira)return;const nuevo=B.sucio||M.some(b=>!A.has(b)||!activo(b))||t-tA>1500&&[...A].some(b=>t-b.tm>1500);B.sucio=false;',
  """for(const b of M)b.tr=t;tR=t;const G=B.grupo,gm=!!G&&M.some(b=>G.has(b)),pre=!!G&&!gA&&!M.length&&!!B.done&&!RF.v&&t-tU>120; // gm: se mueve el grupo; pre: todo está quieto y se va a afinar la imagen (foto.js): es el momento de dejar preparada su luz
  if(M.length)tU=t;if(!M.length&&!B.sucio&&!gira&&!pre)return;if(gm)for(const b of G)b.tm=t;
  const nuevo=B.sucio||pre||M.some(b=>!A.has(b))||M.length>0&&![...A].some(activo)||t-tA>1500&&[...A].some(b=>activo(b)&&t-b.tm>1500);B.sucio=false;""")
c("A=new Set(BODIES.filter(b=>b.mov&&activo(b)&&t-(b.tm??-1e9)<1500));", """const va=b=>gm||pre?M.includes(b):t-(b.tm??-1e9)<1500;gA=!!G&&(gm||!BODIES.some(b=>b.mov&&activo(b)&&!G.has(b)&&va(b)));
   A=new Set(BODIES.filter(b=>b.mov&&(gA&&G.has(b)||activo(b)&&va(b))));""")
# 4. mallas ligeras y puntos que cambian
c("const l=b.L,p=new THREE.BufferAttribute(l.P,3),ix=new THREE.BufferAttribute(l.I,1),g=new THREE.InstancedBufferGeometry()", "const l=b.L,p=new THREE.BufferAttribute(l.P,3),ps=l.som?new THREE.BufferAttribute(l.som.P,3):p,ix=new THREE.BufferAttribute(l.som?l.som.I:l.I,1),g=new THREE.InstancedBufferGeometry()")
c("g.setAttribute('position',p);g.setIndex(ix);g.setAttribute('aj'", "g.setAttribute('position',ps);g.setIndex(ix);g.setAttribute('aj'")
c("k.setAttribute('position',p);k.setIndex(ix);", "k.setAttribute('position',ps);k.setIndex(ix);")
c("if(un)gM.value=imG();const G=gM.value.image.data;for(let i=0;i<l.n;i++){const a=3*i,v=4*l.V[i];", "if(un)gM.value=imG();const G=gM.value.image.data,mu=!un&&D.ya?l.mu:null,nm=mu?mu.length:l.n;D.ya=true;for(let j=0;j<nm;j++){const i=mu?mu[j]:j,a=3*i,v=4*l.V[i];")
c("if(!un)filas(gM.value,l.V[0],l.n);return D}", "if(!un)filas(gM.value,l.V[0]+(mu?l.mr[0]:0),mu?l.mr[1]-l.mr[0]+1:l.n);return D}")
# 6. la sombra de lo que está alto, por turnos
c("return {c:bx.getCenter(V3()),r:bx.min.distanceTo(bx.max)/2+.006}}", "return {c:bx.getCenter(V3()),r:bx.min.distanceTo(bx.max)/2+.006,y:bx.min.y}}")
c("const REC={},une4=", "let turno=0,falta=false,nf=0,medias=false,tR=0;const REC={},une4=")
c("for(const P of PLA){uT_.value=LM[P.k+et].texture;uSi.value=0;let rc=null;", "const al=st===''&&!!q&&q.y>.08&&Q.uTo.value<.5&&!B.entera,par=al&&++turno%2;falta=al||medias;medias=false;for(const P of PLA){uT_.value=LM[P.k+et].texture;uSi.value=0;let rc=null;")
# 9. lo que apenas se mueve
c("if(!d)continue;anota(b);b.tm=t;", "if(!d)continue;anota(b);if(b.leve&&b.mov&&B.done)continue;b.tm=t;")
# 8. la pared, sin la sombra de lo que se mueve: B.np cuenta las veces que cambia
c("for(const P of PLA){uT_.value=LM[P.k+et].texture;uSi.value=0;let rc=null;if(q){", "for(const P of PLA){const fp=P.k==='p'&&SCN.paredFija;if(fp&&st===''){if(!B.entera)continue;B.np=(B.np||0)+1}uT_.value=LM[P.k+et].texture;uSi.value=0;let rc=null;if(q&&!fp){")
c("x1=Math.min(x1,la+.08);z0=Math.max(z0,-.08);z1=Math.min(z1,lb+.08);if(x1>x0&&z1>z0){", "x1=Math.min(x1,la+.08);z0=Math.max(z0,-.08);z1=Math.min(z1,lb+.08);if(st===''&&q.y>.08){x0=z0=0;x1=la;z1=lb}if(x1>x0&&z1>z0){") # siempre la mesa entera: así valen las dos imágenes aunque sean de fotogramas distintos
c("pinta(sO,LM[kk]);pinta(sO2,LM[kk+'2']);rc=", "if(!al||par)pinta(sO,LM[kk]);if(!al||!par)pinta(sO2,LM[kk+'2']);rc=")
c("const T=LM[P.k+st],c=P.k+st,", "if(par){REC[P.k+st]=rc||[0,0,0,0];continue}const T=LM[P.k+st],c=P.k+st,")
c("if(!M.length&&!B.sucio&&!gira&&!pre)return;", "const fin=falta&&!M.length&&!RF.v;if(!M.length&&!B.sucio&&!gira&&!pre&&!fin)return;") # fin: se ha parado y se va a afinar la imagen
# 10. esferas ceñidas a lo que se mueve
c('uCt:{value:new THREE.Vector4(0,0,0,1)},uCp:{value:new THREE.Vector4(0,0,0,1)}', 'uSe:{value:esfs()},uSm:{value:esfs()},uTs:{value:1},uTn:{value:-1}')
c(' const At={m:null,', """ // Esferas [x, y, z, radio]. jun: la menor que contiene dos; cine: pone las de L en u, en KE como mucho, juntando las que menos crecen; m: la holgura
 const KE=5,esfs=()=>Array.from({length:KE},()=>new THREE.Vector4(0,0,0,-1e3)),jun=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],d=Math.hypot(x,y,z);if(d+b[3]<=a[3])return a;if(d+a[3]<=b[3])return b;const r=(d+a[3]+b[3])/2,k=(r-a[3])/d;return [a[0]+x*k,a[1]+y*k,a[2]+z*k,r]},
  cine=(u,L,m)=>{const C=[];for(const s of L){C.push(s);if(C.length>KE){let v=1e9,p=0,q=1,c=null;for(let i=1;i<C.length;i++)for(let j=0;j<i;j++){const n=jun(C[j],C[i]),w=n[3]**2-C[i][3]**2-C[j][3]**2;if(w<v){v=w;p=j;q=i;c=n}}C[p]=c;C.splice(q,1)}}for(let k=0;k<KE;k++)if(C[k])u.value[k].set(C[k][0],C[k][1],C[k][2],C[k][3]+m);else u.value[k].set(0,0,0,-1e3)},
  // en GLSL: ¿puede llegar a p, en una cara que mira a la luz j con coseno c, la sombra de alguna de las esferas de u? h: el radio en el que oc() busca lo que tapa; s: lo que la cara se aleja de la luz en ese radio
  CZ=(f,u)=>`bool ${f}(vec3 p,int j,float c){float h=clamp(uOj[j].y*.12,.010,.050),s=h*min(2.5,sqrt(max(1.-c*c,0.))/c);bool b=false;for(int k=0;k<${KE};k++){vec4 e=${u}[k];vec3 o=p-e.xyz;float t=dot(o,uDj[j]),r=e.w+h;b=b||t<r+s&&dot(o,o)-t*t<r*r;}return b;}`;
 const At={m:null,""")
c('uniform vec4 uQ,uCt;uniform float uYm;', 'uniform vec4 uQ,uSe[${KE}],uSm[${KE}];uniform float uYm;')
c("// ¿pasa por la esfera e (centro y radio) el rayo que sale de p hacia la luz j?\nbool cz(vec3 p,vec4 e,int j){vec3 o=p-e.xyz;float t=dot(o,uDj[j]);return t<e.w&&dot(o,o)-t*t<e.w*e.w;}", "// ¿puede llegar a p la sombra de algo de lo que se mueve? (mesaSuave, en fis_vis.js, busca esta línea)\n${CZ('cz','uSe')}")
c('cz(q,uCt,j)', 'cz(q,j,c)')
c('Un trozo se salta si la esfera de lo que se mueve no le tapa ninguna de las luces que dan sombra, ni ahora (uCt) ni en el fotograma anterior (uCp: entonces hay que devolverle su luz).', 'Un trozo se salta si nada de lo que ha cambiado de sitio (uSm) le tapa, ni le tapaba, ninguna de las luces que dan sombra.')
c('`attribute vec4 esf;uniform vec4 uCt,uCp;uniform vec3 uDj[${NM}];uniform float uTo;bool toca(vec3 p,vec4 e){for(int j=0;j<${NK};j++){vec3 o=p-e.xyz;float t=dot(o,uDj[j]),r=e.w+esf.w;if(t<r&&dot(o,o)-t*t<r*r)return true;}return false;}`', '`attribute vec4 esf;uniform vec4 uSm[${KE}];uniform vec3 uDj[${NM}];uniform vec2 uOj[${NM}];uniform float uTo,uTn;bool toca(vec3 p){bool m=uTn>=0.&&abs(position.z-uTn)>.5;for(int k=0;k<${KE};k++){vec4 e=uSm[k];if(e.w<0.)continue;vec3 o=p-e.xyz;float l=dot(o,o),q=e.w+esf.w;if(m&&l>q*q)continue;for(int j=0;j<${NK};j++){float r=q+clamp(uOj[j].y*.12,.010,.050),t=dot(o,uDj[j]);if(t<r+.125&&l-t*t<r*r)return true;}}return false;}`')
c('if(!toca(p,uCt)&&!toca(p,uCp))gl_Position', 'if(!toca(p))gl_Position')
c('Q.uCp.value.copy(Q.uCt.value);Q.uCt.value.set(q.c.x,q.c.y,q.c.z,q.r);', "const mg=.002+3*q.r/TS,Se=L.map(b=>{if(b.eje){const m=b.g.matrixWorld.elements,P=b.L.P;if(!b.rE){let r=0;for(let i=0;i<P.length;i+=3)r=Math.max(r,P[i]**2+P[i+1]**2+P[i+2]**2);b.rE=Math.sqrt(r)}return [m[12],m[13],m[14],b.rE]}esf(b);return [_s.center.x,_s.center.y,_s.center.z,_s.radius]});cine(Q.uSe,Se,mg);")
c("return d});R3.setRenderTarget(At.m);R3.clear();", """return d});
   // T: de cada cuerpo que ha cambiado de sitio o de forma, o que se ha escondido o ha aparecido, la esfera que contiene la de ahora y la de antes (b.s0) o, si se va por mitades, las dos de antes (b.s1), y también la vez siguiente (b.mq)
   if(st===''){const T=[],al=B.alterna;for(const b of A){const i=L.indexOf(b),s=i<0?null:Se[i],a=b.s0||null,e=i<0?0:D[i].p.version+D[i].n.version;if(b.tr===tR&&!(b.eje&&s&&a&&Math.abs(s[0]-a[0])+Math.abs(s[1]-a[1])+Math.abs(s[2]-a[2])<1e-6)||!s!==!a||s&&b.v0!==e)b.mq=al?2:1;
     if(b.mq>0){b.mq--;let u=null;for(const x of[s,a,al?b.s1:null])if(x)u=u?jun(u,x):x;if(u)T.push(u)}b.s1=a;b.s0=s;b.v0=e}cine(Q.uSm,T,mg)}
   R3.setRenderTarget(At.m);R3.clear();""")
# en la mesa, solo los puntos a los que llega, o llegaba, la sombra de algo que ha cambiado de sitio. T.rec: el rectángulo al que corresponde lo que hay en la imagen T
c("fragmentShader:'varying vec2 vU;uniform vec4 uR,uW;uniform vec3 uPo,uPa,uPb,uPn;'+OCL(...a)+'void main(){vec4 E,W;vec2 a=uR.xy+vU*uR.zw;luz(uPo+uPa*a.x+uPb*a.y,uPn,E,W);gl_FragColor=E/uW;}'},MD)))", "fragmentShader:'varying vec2 vU;uniform vec4 uR,uW;uniform vec3 uPo,uPa,uPb,uPn;uniform float uTs;'+OCL(...a)+CZ('cm','uSm')+`void main(){vec4 E,W;vec2 a=uR.xy+vU*uR.zw;vec3 P=uPo+uPa*a.x+uPb*a.y;if(uTs<.5){bool b=false;for(int j=${a[4]};j<${a[5]};j++){float c=dot(uPn,uDj[j]);b=b||c>.001&&uDj[j].y>uYm&&cm(P,j,c);}if(!b)discard;}luz(P,uPn,E,W);gl_FragColor=E/uW;}`},MD)))")
c("let rc=null;if(q&&!fp){", "let rc=null;const Lo=LM[P.k+'o'+st],re=Lo?Lo.rec:'';if(Lo)Lo.rec='';if(q&&!fp){")
c("if(!al||par)pinta(sO,LM[kk]);", "{const c=RT_.value.toArray().join();Q.uTs.value=st===''&&!al&&!B.entera&&Q.uTo.value<.5&&re===c?0:1;if(!al)LM[kk].rec=c}if(!al||par)pinta(sO,LM[kk]);")
# 12. por mitades
c("P.push(x0,y0,0,x1,y0,0,x1,y1,0,x0,y0,0,x1,y1,0,x0,y1,0);for(let k=0;k<6;k++)E.push(...c,", "const z=P.length/18%2;P.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y0,z,x1,y1,z,x0,y1,z);for(let k=0;k<6;k++)E.push(...c,") # z: a cuál de las dos mitades pertenece el trozo
c("dibuja(O.m?[Z.mf,O.m]:[Z.mf],sv);++nf;{", "++nf;Q.uTn.value=st===''&&B.alterna&&Q.uTo.value<.5?nf%2:-1;if(Q.uTn.value>=0)medias=true;dibuja(O.m?[Z.mf,O.m]:[Z.mf],sv);{")
c("const al=st===''&&!!q&&q.y>.08&&", "const al=st===''&&!!q&&(q.y>.08||B.alterna&&yT>.08)&&")
c("let turno=0,falta=false,", "let yT=9,turno=0,falta=false,") # yT: lo más bajo de lo que se está moviendo encima de la mesa
c("esf(b);return [_s.center.x,_s.center.y,_s.center.z,_s.radius]});", "esf(b);return [_s.center.x,_s.center.y,_s.center.z,_s.radius,_b.min.x<TBL.x1&&_b.max.x>TBL.x0&&_b.min.z<TBL.z1&&_b.max.z>TBL.z0?_b.min.y:9]});")
c("if(b.mq>0){b.mq--;let u=null;", "if(b.mq>0){b.mq--;if(s&&s[4]<yT)yT=s[4];let u=null;")
c("if(st===''&&q.y>.08){x0=z0=0;", "if(st===''&&B.alterna){x0=z0=-.08;x1=la+.08;z1=lb+.08}else if(st===''&&q.y>.08){x0=z0=0;") # la sombra se apaga al llegar al borde del rectángulo: que quede fuera de la mesa
c("Q.uTs.value=st===''&&!al&&!B.entera&&Q.uTo.value<.5&&re===c?0:1;if(!al)LM[kk].rec=c", "Q.uTs.value=st===''&&(!al||B.alterna)&&!B.entera&&Q.uTo.value<.5&&re===c?0:1;if(!al||B.alterna)LM[kk].rec=c")
c("||b.tr!==tR&&nf-d.nl<6);if(s)medias=true;", "||b.tr!==tR&&(nf-d.nl<6||B.alterna&&!Tm.some(u=>Math.hypot(u[0]-Se[i][0],u[1]-Se[i][1],u[2]-Se[i][2])<u[3]+Se[i][3]+.10)));if(s)medias=true;")
c("if(u)T.push(u)}b.s1=a;b.s0=s;b.v0=e}cine(Q.uSm,T,mg)}", "if(u)T.push(u)}b.s1=a;b.s0=s;b.v0=e}cine(Q.uSm,T,mg);Tm=T}")
c("   if(st===''){const T=[],al=B.alterna;", "   let Tm=[];if(st===''){yT=9;const T=[],al=B.alterna;")
c("const fin=falta&&!M.length&&!RF.v;", "const fin=falta&&!M.length&&(!RF.v||!!B.alterna);")
c("  R3.setRenderTarget(old);R3.autoClear=au;R3.setClearColor(cc,ca)};\n /* ---------- reparto", "  R3.setRenderTarget(old);R3.autoClear=au;R3.setClearColor(cc,ca);if(falta&&B.alterna)invalidate()};\n /* ---------- reparto")
# 13. solo la profundidad
c("R3.setRenderTarget(At.m);R3.clear();", "R3.setRenderTarget(At.m);R3.clear(false,true,false);")
c("R3.setRenderTarget(rt);R3.clear();rt.scissorTest=true;", "R3.setRenderTarget(rt);R3.clear(false,true,false);rt.scissorTest=true;")
# el salto de lo que solo gira donde está (B.gira, trozos.js): en motor/luz.js va delante del bucle de las superficies; aquí, delante de él hay ya otra línea
c("if(!(st===''&&B.gira&&!B.entera))const al=", "const al=")
c("medias=false;for(const P of PLA){const fp", "medias=false;if(!(st===''&&B.gira&&!B.entera))for(const P of PLA){const fp")
(A/'common'/'fis_luz.js').write_text(t, encoding='utf8'); print('fis_luz.js', len(t))
