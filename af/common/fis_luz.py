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
9. b.leve: un cuerpo que se mueve un milímetro, como una tecla, conserva la luz que tenía."""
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
(A/'common'/'fis_luz.js').write_text(t, encoding='utf8'); print('fis_luz.js', len(t))
