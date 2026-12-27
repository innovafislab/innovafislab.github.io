/* ================= la pizarra del laboratorio, a tamaño real (Efecto invernadero) ================= */
// Usa met_muro.js y las tizas de met_pizarra.js. Mide 1,20 × 0,90 m: el 27 dic 2026 el profesor dijo que la de antes, de 44 cm, era de juguete, y que esta puede salir cortada por el borde de la imagen. Marco de pino, repisa con tizas y borrador. Lo que cuenta la práctica está dibujado abajo, que es lo que se ve con la vista de partida. Se dibuja otra vez al cambiar de idioma, o si el móvil pasa de estar de pie a tumbado
/* ----- el dibujo ----- */
// La luz del Sol atraviesa la atmósfera y calienta el suelo; el suelo emite infrarrojo; una molécula de CO₂ lo absorbe y lo vuelve a emitir, una parte hacia el espacio y otra de vuelta al suelo. Los mismos colores que «Visualizar radiación»: amarillo, la luz; rojo, el infrarrojo
// PZR, en mm: w × h, lo que mide el encerado; (x, y), dónde está en la pared su esquina de abajo a la izquierda (y, desde la mesa); u, lo que vale una unidad del dibujo: trazos de 5 a 6 mm, como los de una tiza, y letras de unos 3 cm
const PZR={w:1200,h:900,x:-780,y:60,u:2.2};
// k, puntos por mm; en, en inglés; T, con el móvil de pie: allí se ve otro trozo de pizarra, y el dibujo se coloca de otra forma. Los sitios se dan en la pared, en mm (X, Y): así se sabe qué tienen delante
function dibTierra(x,k,en=false,T=false){const {w,h,u}=PZR,W=w/u,H=h/u,C=CTZ,X=v=>(v-PZR.x)/u,Y=v=>(PZR.y+h-v)/u;pizFon(x,W,H,k*u,5,{gran:1,col:'#2d4239'});const O=tizaPz(x,W,H,k*u,12),{az}=O,
 // la Tierra, abombada: suelo (S) y límite de la atmósfera (A)
 c=T?{x:20,R:450,a:124,m:150}:{x:40,R:900,a:136,m:222},S=v=>137-(v-c.x)**2/(2*c.R),A=v=>S(v)+c.a,yS=q=>Y(S(q*u+PZR.x)),yA=q=>Y(A(q*u+PZR.x)),xm=X(c.m),
 sol=T?[-226,248,33]:[-352,256,44];
 // cielo: una bruma azul, con la tiza de lado, más densa cerca del suelo
 const capa=(f0,f1)=>y=>{y.moveTo(0,f0(0));for(let q=0;q<=W;q+=6)y.lineTo(q,f0(q));for(let q=W;q>=0;q-=6)y.lineTo(q,f1(q));y.closePath()};
 O.lado(capa(q=>yA(q)+c.a/u*.30,yS),0,H*.55,W,H,C.z,.085,{g:12,an:-.07});O.lado(capa(yA,q=>yS(q)-c.a/u*.32),0,H*.55,W,H,C.z,.055,{g:12,an:-.10});
 // tierra a la izquierda y mar a la derecha
 O.lado(y=>{y.moveTo(0,yS(0));for(let q=0;q<=xm;q+=4)y.lineTo(q,yS(q));y.lineTo(xm,yS(xm));y.lineTo(xm-8,H);y.lineTo(0,H);y.closePath()},0,H*.80,xm,H,C.v,.35,{g:8,an:-.32});
 O.lado(y=>{y.moveTo(xm,yS(xm)+5);for(let q=xm;q<=W;q+=4)y.lineTo(q,yS(q)+5);y.lineTo(W,H);y.lineTo(xm-8,H);y.closePath()},xm-10,H*.80,W,H,C.z,.36,{g:8,an:.10});
 {const P=[];for(let q=0;q<xm;q+=3)P.push([q,yS(q)+az(0,.25)]);O.trazo(P.filter(q=>q[1]<H+8),2.9,C.v);O.trazo([[xm-1,yS(xm)],[xm+3,yS(xm)+4],[xm-1,H-9],[xm-6,H+2]],2.5,C.v)}
 // olas
 {const P=[];for(let q=xm+4;q<=W;q+=1.4)P.push([q,yS(q)+5+1.6*Math.abs(Math.sin((q-xm)/8.2))]);O.trazo(P.filter(q=>q[1]<H+6),2.5,C.z)}
 // límite de la atmósfera, a trazos
 for(let q=6;q<W;q+=19){const a=q+5-X(sol[0]),b=yA(q)-Y(sol[1]);if(Math.hypot(a,b)<sol[2]/u+17||yA(q)>H+6||!T&&q>X(188)&&q<X(236))continue;O.trazo([0,1,2,3].map(i=>[q+i*3.3,yA(q+i*3.3)]),2.0,C.z,.85)}
 /* el Sol, con gafas de sol */
 {const [X0,Y0,R]=[X(sol[0]),Y(sol[1]),sol[2]/u],s=R/26,l=(y,q)=>{const a=X0+q*11.6*s;y.moveTo(a-9.4*s,Y0-8.6*s);y.lineTo(a+9.4*s,Y0-8.6*s);y.quadraticCurveTo(a+9.6*s,Y0+4.4*s,a+1.4*q*s,Y0+4.4*s);y.quadraticCurveTo(a-9.4*s,Y0+4.2*s,a-9.4*s,Y0-8.6*s);y.closePath()};
  O.quita(y=>{y.arc(X0,Y0,R+2,0,7)});O.lado(y=>{y.arc(X0,Y0,R,0,7);y.closePath();l(y,-1);l(y,1)},X0-R,Y0-R,X0+R,Y0+R,C.a,.60,{g:6,an:-.75});O.aro(X0,Y0,R,2.7,C.a);
  const n=12;for(let i=0;i<n;i++){const a=i/n*6.2832+.05,e=(a+3.1416)%6.2832-3.1416;if(e>-.25&&e<1.35)continue;const L=i%2?5.5:9.5,p=Math.cos(a),q=Math.sin(a);O.recta(X0+p*(R+5),Y0+q*(R+5),X0+p*(R+5+L),Y0+q*(R+5+L),2.7,C.a)}
  for(const q of[-1,1]){const a=X0+q*11.6*s,b=(i,j)=>[a+i*s,Y0+j*s];O.trazo(curT([b(-9.4,-8.6),b(9.4,-8.6)],1.2),2.2,C.b);O.curva([b(9.4,-8.6),b(8,1.8),b(0,4.8),b(-8,1.8),b(-9.4,-8.6)],1.9,C.b);O.recta(...b(-5,-1.4),...b(-1.6,-5.0),1.4,C.b,.8)}
  O.recta(X0-3*s,Y0-7.4*s,X0+3*s,Y0-7.4*s,2.1,C.b);O.curva([[-11,11.6],[-4,16.6],[4.6,16.4],[11.6,10.4]].map(q=>[X0+q[0]*s,Y0+q[1]*s]),2.4,C.b)}
 /* la luz del Sol, hasta el suelo */
 for(const [a,b,p,q] of T?[[-208,203,.42,.907],[-184,221,.42,.907]]:[[-318,203,.78,.626],[-292,230,.78,.626],[-277,264,.78,.626]]){let l=20;while(Y(b)+q*l<yS(X(a)+p*l)-4)l+=.5;O.flecha(X(a),Y(b),X(a)+p*l,Y(b)+q*l,2.9,C.a)}
 if(T)O.texto(L_('LUZ','LIGHT'),X(-166),Y(258),10.4,2.3,C.a);else O.texto(L_('LUZ DEL SOL','SUNLIGHT'),X(-260),Y(281),12.4,2.6,C.a);
 /* una molécula de CO₂: dos oxígenos y un carbono, en línea */
 const mol=(X,Y,a,s=1,f=1)=>{const c=Math.cos(a),e=Math.sin(a);for(const q of[-1,1]){const g=q*15.4*s;for(const d of[-1.9,1.9])O.recta(X+c*q*6.6*s-e*d*s,Y+e*q*6.6*s+c*d*s,X+c*q*8.4*s-e*d*s,Y+e*q*8.4*s+c*d*s,1.5*s,C.b,f);O.quita(y=>y.arc(X+c*g,Y+e*g,6.6*s,0,7));O.aro(X+c*g,Y+e*g,6.7*s,2.0*s,C.r,f);O.texto('O',X+c*g,Y+e*g+3.3*s,6.6*s,1.5*s,C.r,{cen:1,a:f})}O.quita(y=>y.arc(X,Y,6.0*s,0,7));O.aro(X,Y,6.1*s,2.0*s,C.b,f);O.texto('C',X,Y+3.3*s,6.6*s,1.5*s,C.b,{cen:1,a:f})},
 M=T?[-60,216,1.0]:[-24,230,1.14];mol(X(M[0]),Y(M[1]),-.20,M[2]);if(T)mol(X(78),Y(186),.16,.80,.85);else mol(X(128),Y(196),.22,.86,.75);
 /* el infrarrojo: del suelo a la molécula, y de la molécula al espacio y otra vez al suelo */
 const on=(a,b,c,d)=>O.onda(X(a),Y(b),X(c),Y(d),3.6,11,2.3,C.r);
 if(T){on(-108,130,-81,191);on(-50,240,-24,318);on(-43,192,-17,143)}else{on(-106,134,-53,204);on(-8,258,42,344);on(6,206,54,142)}
 if(!T)O.texto(L_('INFRARROJO','INFRARED'),X(206),Y(253),10.4,2.4,C.r);
 {const [a,b]=T?[48,216]:[-150,221],g=T?9.5:11,q=O.ancho('CO',g);O.texto('CO',X(a),Y(b),g,2.2,C.b);O.texto('2',X(a)+q+2,Y(b)+3.2,g*.62,1.8,C.b)}
 /* un pingüino con sombrilla, en lo que queda de hielo */
 {const z=T?.80:1,x0=T?207:300,y1=S(x0)+1,Q=(i,j)=>[X(x0)+i*z,Y(y1)+j*z],P=(y,...L)=>{y.moveTo(...Q(...L[0]));for(const q of L.slice(1))y.lineTo(...Q(...q));y.closePath()},hie=[[-23,-1],[22,-3],[18,8],[-18,8]],G=v=>v*(T?.90:1),qc=(y,...q)=>y.quadraticCurveTo(...Q(q[0],q[1]),...Q(q[2],q[3]));
  O.quita(y=>P(y,...hie));O.lado(y=>P(y,...hie),...Q(-24,-6),...Q(24,10),C.b,.62,{g:5,an:.1});O.trazo([[-23,-1],[-8,-3.4],[8,-1.8],[22,-3],[18,8],[-18,8],[-23,-1]].map(q=>Q(...q)),G(2.0),C.b);
  const e=-2.6,R=(i,j)=>Q(i,e+j),rec=(a,b,c,d,g,col,s)=>O.recta(...R(a,b),...R(c,d),G(g),col,s),cur=(L,g,col)=>O.curva(L.map(q=>R(...q)),G(g),col);
  O.quita(y=>y.ellipse(...R(-2,-14.5),9*z,14.5*z,0,0,7));cur([[-7,-.6],[-11.6,-11],[-9.6,-23],[-2,-30],[5.4,-23.4],[7.6,-11],[3.2,-.6]],2.2,C.b);O.lado(y=>{y.moveTo(...R(-6,-1));qc(y,-9,e-14,-3.4,e-20);qc(y,4.4,e-16,3.4,e-1);y.closePath()},...R(-10,-22),...R(6,0),C.b,.72,{g:4,an:1.1});
  rec(-7.4,-.4,-3,-.4,2.6,C.a);rec(.4,-.4,4.6,-.4,2.6,C.a);O.trazo(curT([[-6.6,-23.8],[-12.4,-22.2],[-6.8,-20.8]].map(q=>R(...q)),1),G(1.9),C.a);rec(-4.6,-25,-4.4,-25,1.9,C.b);
  // ala que agarra la sombrilla
  rec(5.6,-15,12.4,-19.4,2.2,C.b);rec(12.6,-8,9,-46,1.9,C.b);
  const D=(i,j)=>R(8.8+i,-46+j),qd=(y,a,b,c,d)=>y.quadraticCurveTo(...D(a,b),...D(c,d)),v=q=>7-(q+24)/48*3;O.quita(y=>{y.moveTo(...D(-24,7));qd(y,-16,-13,0,-13);qd(y,18,-13,24,4);y.closePath()});O.lado(y=>{for(const [a,b] of[[-24,-9.6],[4.6,15]]){y.moveTo(...D(a,v(a)));qd(y,a*.62,-12,-.6,-13);qd(y,b*.62,-12,b,v(b));y.closePath()}},...D(-24,-14),...D(24,8),C.r,.72,{g:4,an:.9});
  O.curva([[-24,7],[-15,-8.4],[0,-13],[16,-9.4],[24,4]].map(q=>D(...q)),G(2.1),C.r);for(let i=0;i<4;i++){const a=-24+12*i,b=a+12;O.curva([D(a,v(a)),D(a+6,v(a+6)-2.8),D(b,v(b))],G(1.9),C.r)}}
 /* más arriba, lo que se ve al apartarse: el título, la Luna, las estrellas y un satélite */
 {const t=T?L_(['EFECTO','INVERNADERO'],['GREENHOUSE','EFFECT']):[L_('EFECTO INVERNADERO','GREENHOUSE EFFECT')],g=T?23:26,a=X(T?0:-180),b=Y(T?738:792),q=O.ancho(t[t.length-1],g);t.forEach((l,i)=>O.texto(l,a,b-(t.length-1-i)*g*1.55,g,T?3.3:3.6,C.b,{cen:1}));O.curva([[a-q*.50,b+15],[a-q*.1,b+13.4],[a+q*.52,b+14.4]],2.6,C.a);
  const lx=X(T?-196:-612),ly=Y(T?588:640),r=T?22:27,lu=y=>{y.arc(lx,ly,r,.55,5.05);y.arc(lx+r*.48,ly-r*.24,r*.86,4.55,1.05,true);y.closePath()};O.lado(lu,lx-r,ly-r,lx+r,ly+r,C.b,.50,{g:6,an:-.7});{const P=[];for(let i=0;i<=26;i++){const a=.55+4.5*i/26;P.push([lx+r*Math.cos(a),ly+r*Math.sin(a)])}O.trazo(P,2.5,C.b);const Q=[];for(let i=0;i<=22;i++){const a=4.55-3.5*i/22;Q.push([lx+r*.48+r*.86*Math.cos(a),ly-r*.24+r*.86*Math.sin(a)])}O.trazo(Q,2.3,C.b)}
  for(const [a,b,r_,f] of T?[[-700,740,6,.9],[-560,560,5,.8],[-420,660,7,1],[-330,470,4.6,.8],[-262,690,5,.8],[-238,424,5.4,.85],[-92,610,6.4,1],[-70,470,4.6,.8],[20,560,5,.8],[-30,392,4.4,.75],[232,668,6,1],[276,392,5,.85],[352,560,4.6,.8]]:[[-716,770,6,.9],[-700,500,5,.8],[-500,664,4.6,.8],[-452,520,7,1],[-338,628,5,.8],[-262,452,4.4,.75],[-196,570,7,1],[-86,676,4.8,.8],[-30,484,5.6,.85],[52,548,4.6,.8],[326,684,6.4,1],[366,594,4.6,.8],[96,452,5.4,.85]]){const t=az(.3,.4);for(let i=0;i<3;i++){const e=t+i*1.0472,p=r_*Math.cos(e),q=r_*Math.sin(e);O.recta(X(a)-p,Y(b)-q,X(a)+p,Y(b)+q,1.9,C.b,f)}}
  // el satélite mira hacia abajo: cuerpo, dos paneles y una antena
  const sx=X(T?166:128),sy=Y(T?540:612),a_=.42,N=(i,j)=>[sx+i*Math.cos(a_)-j*Math.sin(a_),sy+i*Math.sin(a_)+j*Math.cos(a_)],caj=(a,b,c,d,g,col)=>O.trazo([[a,b],[c,b],[c,d],[a,d],[a,b-.6]].flatMap((q,i,L)=>i?Array.from({length:8},(_,j)=>N(L[i-1][0]+(q[0]-L[i-1][0])*(j+1)/8,L[i-1][1]+(q[1]-L[i-1][1])*(j+1)/8)):[N(...q)]),g,col);
  caj(-9,-10,9,10,2.3,C.b);for(const s of[-1,1]){O.recta(...N(s*9,0),...N(s*15,0),2.0,C.b);O.lado(y=>{y.moveTo(...N(s*15,-8));y.lineTo(...N(s*43,-8));y.lineTo(...N(s*43,8));y.lineTo(...N(s*15,8));y.closePath()},sx-50,sy-34,sx+50,sy+34,C.z,.42,{g:5,an:.5});caj(s*15,-8,s*43,8,2.0,C.z);for(const q of[24.3,33.6])O.recta(...N(s*q,-8),...N(s*q,8),1.5,C.z,.9)}
  O.recta(...N(0,10),...N(0,15),1.9,C.b);O.curva([N(-8.5,14),N(-5,18.6),N(0,20),N(5,18.6),N(8.5,14)],2.1,C.b)}
 /* y el aviso de siempre */
 {const t=L_('¡NO BORRAR!','DO NOT ERASE!'),g=9.4,q=O.ancho(t,g),x0=T?X(36):X(392)-q,y0=Y(T?432:498);O.texto(t,x0,y0,g,2.0,C.b,{gi:-.03});const a=x0-6.5,b=x0+q+6,c=y0-g-5.5,d=y0+4.8;O.trazo(curT([[a,c+2.4],[a+(b-a)*.5,c+.4],[b,c-2.4],[b+.6,(c+d)/2],[b-.6,d-3.4],[a+(b-a)*.45,d-.2],[a-.6,d+1.6],[a-.2,(c+d)/2],[a+.4,c+1.6]],1.6),1.7,C.b,.8)}
 function L_(a,b){return en?b:a}
 O.fin({grano:.30,polvo:1})}
/* ----- el pizarrón ----- */
// Origen: el centro del encerado, en la pared. dib(x, k, en, T): lo que hay dibujado. O.pon(T): lo dibuja; hay que llamarla al colocar el montaje, y solo repinta si T cambia
function pizarronM(par,dib){const G=new THREE.Group();par.add(G);const {w:w0,h:h0}=PZR,W=w0/1000,H=h0/1000,a=32,e=.0200,k=COARSE?1.3:2.2,B=new Body(G),O={g:G,B,T:null},en=()=>typeof LNG!=='undefined'&&LNG.en(),
 pinta=x=>{x.setTransform(1,0,0,1,0,0);dib(x,k,en(),O.T);
  // el marco da un poco de sombra en el encerado, sobre todo arriba y a la izquierda
  x.save();x.setTransform(k,0,0,k,0,0);for(const [X0,Y0,X1,Y1,c] of[[0,0,0,17,.40],[0,0,13,0,.34],[w0,0,w0-7,0,.18],[0,h0,0,h0-7,.18]]){const g=x.createLinearGradient(X0,Y0,X1,Y1);g.addColorStop(0,'rgba(8,14,12,'+c+')');g.addColorStop(.35,'rgba(8,14,12,'+c*.42+')');g.addColorStop(1,'rgba(8,14,12,0)');x.fillStyle=g;x.fillRect(Math.min(X0,X1),Math.min(Y0,Y1),X0===X1?w0:Math.abs(X1-X0),Y0===Y1?h0:Math.abs(Y1-Y0))}x.restore()},
 t=canvasTex(Math.round(w0*k),Math.round(h0*k),()=>{}),otra=()=>{pinta(t.image.getContext('2d'));t.needsUpdate=true;invalidate()};t.minFilter=THREE.LinearMipMapLinearFilter;O.pon=T=>{T=!!T;if(T!==O.T){O.T=T;otra()}};if(typeof LNG!=='undefined')LNG.cambio.push(()=>{if(O.T!==null)otra()});
 const lis=(c,q)=>mat(c,.95,0,Object.assign({nocast:true,id:'pzl'},q)),ma=mat('#ab8a60',.54,0,{wood:{ax:'x',s:1.3,k:.9},nocast:true,id:'pzm'});
 B.add(new THREE.PlaneGeometry(W+.002,H+.002,60,45),mat('#ffffff',.86,0,{map:t,nocast:true,id:'pze'}),MX(0,0,e-.0080));
 // marco: cuatro listones a inglete; los de pie, en un cuerpo girado, para que la veta vaya a lo largo
 const Bv=new THREE.Group();G.add(Bv);Bv.rotation.z=Math.PI/2;const C=new Body(Bv),li=(u,v)=>[[-u/2-a,v/2+a],[-u/2,v/2],[u/2,v/2],[u/2+a,v/2+a]];for(const s of[1,-1]){B.add(extM(li(w0,h0).map(q=>[q[0],q[1]*s]),e,.0022,3),ma);C.add(extM(li(h0,w0).map(q=>[q[0],q[1]*s]),e,.0022,3),ma)}
 for(const s of[-1,1])for(const q of[-1,0,1])tornC(B,mul(MX(s*(W/2+a/2000),q*H*.42,e),AZ),.0030,'ran',M.nik,s*31+q*17);for(const s of[-1,1])for(const q of[-1,0,1])tornC(B,mul(MX(q*W*.40,s*(H/2+a/2000),e),AZ),.0030,'ran',M.nik,s*13+q*29);
 // por detrás, un tablero
 B.add(new THREE.PlaneGeometry(W+.050,H+.050,8,6),lis('#8a6f4d'),MX(0,0,.0012,0,Math.PI));
 // repisa, con su borde; encima, las tizas de los colores del dibujo y el borrador. x: su sitio en la pared, contado desde el centro
 const yr=-H/2-a/1000-.0052,zr=.0660,yt=yr+.0052,cx=(PZR.x+w0/2)/1000;B.add(rbox(W+.0300,.0104,zr,.0020,.03,2),ma,MX(0,yr,zr/2)).add(rbox(W+.0300,.0190,.0082,.0022,.03,2),ma,MX(0,yr+.0043,zr+.0014));
 const tiza=(x,z,l,g,c,r=.0050)=>B.add(lathe([[0,0],[r*.72,0],[r,.0014],[r,l-.0006],[0,l]],.0007,20,{cell:.02}),lis(c),mul(MX(x-cx,yt+r,z),MX(0,0,0,0,g),MX(-l/2,0,0,0,0,-Math.PI/2)));
 tiza(-.392,.0400,.0780,.05,'#eceae0');tiza(-.322,.0470,.0520,-.14,'#e3cf86');tiza(-.268,.0390,.0410,.18,'#d9958a');tiza(-.214,.0450,.0300,-.10,'#a3c0d4');tiza(-.120,.0400,.0600,.08,'#e9e7dc');tiza(.386,.0430,.0360,-.22,'#a9cba0');
 {const m=mul(MX(.292-cx,yt,.0385),MX(0,0,0,0,.05));B.add(rbox(.1340,.0160,.0460,.0026,.02,2),lis('#5f6265',{grain:.00016,gs:.0011,cloud:.30,id:'pzf'}),mul(m,MX(0,.0122,0))).add(rbox(.1346,.0066,.0466,.0024,.02,2),lis('#8d8f8c',{grain:.00016,gs:.0011,cloud:.45,id:'pzg'}),mul(m,MX(0,.0034,0))).add(rbox(.1380,.0170,.0490,.0056,.02,4),mat('#86593c',.50,0,{wood:{ax:'x',s:1.6,k:.8},nocast:true,id:'pzb'}),mul(m,MX(0,.0286,0)))}
 B.done();C.done();O.C=C;noCu(G);
 const X=W/2+a/1000,Y=H/2+a/1000;O.caja=[-X,X,yr-.0060,Y,.070];
 O.S=sombraMu(G,[-X-.06,X+.15,yr-.15,Y+.03],[{s:1,z:e,d:(x,y)=>Math.abs(x)<X&&y<Y&&y>-Y?e:0},{s:1,z:zr,n:7,d:(x,y)=>Math.abs(x)<W/2+.015&&Math.abs(y-yr)<.0075?zr:0}],{c:.0105});
 G.position.set(cx,(PZR.y+h0/2)/1000,MURZ);O.cen=()=>V3(0,0,e).applyMatrix4(G.matrixWorld);return O}
