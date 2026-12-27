/* ================= la hoja de Principio de Arquímedes: el barco, el ancla y la piscina (fis_hoj.js) ================= */
// Un barco con un ancla en una piscina: si la echa al agua, ¿el nivel sube o baja? Flotando, el barco desaloja el peso de agua de todo lo que lleva, también el del ancla; en el fondo, el ancla solo desaloja su volumen
function dibPiscina(x,W,H,en){const P=PLU(x,29),N='#23262e',R='#bf3a2c',A='#2f74c0',M='#a8622a',L=20,D=196,n0=88,F=184;P.cuadros(W,H);
 // el casco: C(q) lo traza
 const casco=q=>{q.moveTo(58,70);q.bezierCurveTo(63,94,72,110,86,112);q.lineTo(134,112);q.bezierCurveTo(152,111,163,94,170,66);q.bezierCurveTo(140,76,92,78,58,70);q.closePath()};
 // el agua, a trazos de lápiz azul, y más cargada hacia el fondo
 const agua=q=>{q.rect(L,n0,D-L,F-n0);q.moveTo(58,70);q.bezierCurveTo(63,94,72,110,86,112);q.lineTo(134,112);q.bezierCurveTo(152,111,163,94,170,66);q.lineTo(170,60);q.lineTo(58,60);q.closePath()};
 x.save();x.beginPath();x.rect(0,0,W,H);casco(x);x.clip('evenodd');P.lapiz(q=>q.rect(L,n0,D-L,F-n0),[L,n0,D,F],A,{ang:.03,d:.95,a:.34,g:.95});P.lapiz(q=>q.rect(L,n0+44,D-L,F-n0-44),[L,n0+44,D,F],A,{ang:-.04,d:1.05,a:.30,g:.95,n:1});x.restore();
 // la superficie, con sus ondas, a los dos lados del barco
 const on=(a,b)=>{const Q=[];for(let i=0,n=Math.max(2,Math.round((b-a)/5));i<=n;i++)Q.push([a+(b-a)*i/n,n0+(i%2?-.9:.9)]);P.curva(Q,1.6,A)};on(L+1,63);on(163,D-1);
 // el vaso de la piscina
 P.raya([[L,60],[L,F]],2.0,N);P.raya([[L-1,F],[D+1,F]],2.0,N);P.raya([[D,F],[D,60]],2.0,N);P.lapiz(q=>{q.rect(L-7,60,7,F-60+7);q.rect(L-7,F,D-L+14,7);q.rect(D,60,7,F-60+7)},[L-7,60,D+7,F+7],'#6f747c',{ang:-.8,d:1.7,a:.5,g:.5,n:1});
 // el barco
 P.lapiz(casco,[58,60,172,114],R,{ang:.12,a:.52,d:.62});P.lapiz(q=>{q.moveTo(70,99);q.lineTo(158,97);q.lineTo(134,114);q.lineTo(84,114);q.closePath()},[66,96,160,114],R,{ang:-.1,a:.45,n:1});
 P.curva([[58,70],[63,88],[72,104],[86,112],[110,112.6],[134,112],[151,104],[163,86],[170,66]],1.7,N);P.curva([[57,69.6],[80,75],[112,76.4],[144,73],[171,65.6]],1.7,N);
 // la caseta y la chimenea
 P.lapiz(q=>q.rect(120,54,27,20),[120,54,147,74],'#e0b13a',{a:.5});P.raya([[120,75.6],[120.4,54]],1.1,N);P.raya([[118,54],[149.5,53.4]],1.3,N);P.raya([[147,54],[147,73]],1.1,N);P.aro(133.5,63.5,4.1,.9,N);
 // el marinero, con el ancla en alto
 {const X=84,y=75;P.raya([[X-4,y],[X,y-14]],1.45,N);P.raya([[X+4.4,y],[X,y-14]],1.45,N);P.raya([[X,y-13.6],[X+.4,y-31]],1.5,N);P.aro(X+.6,y-37.4,6.2,1.45,N);P.raya([[X+.2,y-27],[X-14,y-37]],1.45,N);P.raya([[X+.2,y-26],[X-13,y-31]],1.45,N);P.raya([[X+3.0,y-38.5],[X+3.1,y-38.0]],1.0,N);P.raya([[X-2.2,y-38.3],[X-2.1,y-37.8]],1.0,N);P.curva([[X-2.6,y-34.6],[X+.3,y-33.3],[X+3.4,y-34.9]],1.05,N)}
 const ancla=(X,Y,k,c,q)=>{const g=q?1.35:2.3,l=(L_,G=g)=>q?trozos(L_,G,c):P.curva(L_,G,c);P.aro(X,Y-17*k,2.6*k,q?1.2:1.8,c);l([[X,Y-14*k],[X,Y+8*k]]);l([[X-7*k,Y-9*k],[X+7*k,Y-9*k]]);l([[X-11*k,Y-1*k],[X-8*k,Y+6*k],[X,Y+9*k],[X+8*k,Y+6*k],[X+11*k,Y-1*k]]);if(!q)for(const s of[-1,1])P.raya([[X+s*14*k,Y+3*k],[X+s*11*k,Y-2.4*k],[X+s*6.6*k,Y+1.6*k]],1.4,c)};
 const trozos=(L_,g,c)=>{const Q=P.fina(L_);for(let i=0;i<Q.length-2;i+=5)P.raya(Q.slice(i,i+4),g,c,{t:.05})};
 ancla(63,40.5,1,N,false);
 // por dónde bajaría, y dónde se quedaría
 trozos([[46,50],[43,64],[41.5,84],[41,120],[41,146]],1.1,N);P.raya([[37,141],[41,148]],1.2,N,{t:.05});P.raya([[45.4,141],[41,148]],1.2,N,{t:.05});ancla(41,170,1,N,true);
 // la marca del nivel, con su duda
 P.raya([[D+3,n0],[D+17,n0]],1.8,R);P.flecha([[D+13,n0-5],[D+13.4,n0-14],[D+13,n0-23]],1.9,R,7);P.flecha([[D+13,n0+5],[D+12.6,n0+14],[D+13,n0+23]],1.9,R,7);P.letra('?',D+21,n0+8.5,30,R,{g:1.4});
 const T=en?['If he drops','the anchor…','does the','water go','up or','down?']:['Si tira','el ancla…','¿el agua','sube','o baja?'],h=en?16:17.5;P.letra(T[0],182,28,22,N,{w:100,g:.95});P.letra(T[1],192,50,22,N,{w:96,g:.95});T.slice(2).forEach((t,i)=>P.letra(t,207+4*i,(en?129:141)+i*(en?17:19.5),h,N,{w:84,g:.85}))}
/* ----- un barco de papel, doblado con otra hoja cuadriculada ----- */
// barcoM(O, x, z, giro): sobre la mesa, en el grupo O. 15 cm de punta a punta; el casco, abierto por el centro, y en medio el pico del doblez
function barcoM(O,x,z,a){const B=O.C=new Body(O.g),M0=MX(x,.0004,z,0,a),L=.075,b=.043,w=.0235,w0=.0100,
 pa=mat('#ffffff',.90,0,{map:cuadT(),uv:false,id:'barco',dust:0,frag:'{float q=texture2D(tN,vOP.xy*31.+vOP.z*17.).r-.5;diffuseColor.rgb*=.965+.05*q;}'}),
 // una cara de papel: F(u, v), con u y v de 0 a 1; T(u, v), por dónde van los cuadros (m); por los dos lados, con la normal de cada uno
 cara=(F,T,n,m,s,m2=pa)=>{const P=[],U=[],I=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const q=F(i/n,j/m),t=T(i/n,j/m);P.push(...q);U.push(t[0]/.005,t[1]/.005)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const e=j*(n+1)+i,f=e+n+1;s>0?I.push(e,e+1,f,e+1,f+1,f):I.push(e,f,e+1,e+1,f,f+1)}const g=geo(P,new Float32Array(P.length),I,U);g.computeVertexNormals();
  g.userData.rj=[[0,m+1,n+1,s>0?1:-1]];B.add(g,m2,M0);const h=g.clone(),N=h.attributes.normal.array,V=h.attributes.position.array,K=h.index.array;for(let i=0;i<V.length;i++){V[i]-=N[i]*.00028;N[i]=-N[i]}for(let i=0;i<K.length;i+=3){const e=K[i+1];K[i+1]=K[i+2];K[i+2]=e}h.userData={rj:[[0,m+1,n+1,s>0?-1:1]]};B.add(h,m2,M0)};
 for(const s of[1,-1]){
  // el casco: del fondo, estrecho, al borde, más abierto por el centro y levantado en las puntas
  const bor=u=>[u*L,.0345+.0125*Math.pow(Math.abs(u),2.1),s*w*(1-u*u)],fon=u=>[u*b,0,s*w0*(1-u*u)],F=(U,v)=>{const u=U*2-1,p=bor(u),q=fon(u),k=v+.045*Math.sin(Math.PI*v);return [q[0]+(p[0]-q[0])*v,q[1]+(p[1]-q[1])*v,q[2]+(p[2]-q[2])*k]};cara(F,(U,v)=>[(U*2-1)*(b+(L-b)*v),v*.036],28,5,s);
  // la solapa: el papel va doble en la mitad de arriba, y su canto se nota
  cara((U,v)=>{const p=F(U,.46+.54*v),n=.00042;return [p[0]*1.001,p[1]+.0001,p[2]+s*n*(1-Math.abs(U*2-1))]},(U,v)=>[(U*2-1)*(b+(L-b)*(.46+.54*v))+.0013,v*.0195+.002],28,3,s);
  // el pico, de punta a escuadra: dos triángulos que se juntan arriba, con el doblez en medio. Dentro del casco se estrecha con él
  {const h=.0655,an=v=>Math.min(h*(1-v),.0400+.0320*(.0085+h*v)/.0395);cara((U,v)=>{const u=U*2-1;return [u*an(v),.0085+h*v,s*(.0125*(1-Math.abs(u)*.96)*(1-v)+.0004)]},(U,v)=>{const u=(U*2-1)*an(v),q=h*v;return [(u+q)*.7071,(q-u)*.7071+.0011]},8,12,s)}}
 // el fondo
 cara((U,v)=>{const u=U*2-1;return [u*b,.0003,(v*2-1)*w0*(1-u*u)*.98]},(U,v)=>[(U*2-1)*b,(v*2-1)*w0],20,2,-1);
 B.done();return B}
