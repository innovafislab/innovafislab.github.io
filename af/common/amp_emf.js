/* ================= medidor de campo eléctrico, y resistencia de alto valor en tubo ================= */
// El de las fotos y las instrucciones del aparato: caja de 150 × 70 × 70 mm, con la tapa crema doblada en U sobre un bastidor negro; en un extremo, el aro dorado con la rueda de aspas; en el otro, el pulsador de escala con sus tres pilotos, la ruedecilla de cero, la entrada de alimentación, la salida y el conector para el ordenador. Va en su varilla, sobre un jinete, y lleva atornillada la placa fija. Usa amp_banco.js, amp_py.js y amp_base.js
// Marco propio: el eje de la varilla; x, hacia los bornes; el centro del aro, a la altura BO.yc. EM.hx: de la varilla a la cara interior de la placa
const EM={x0:-.0510,L:.1500,W:.0700,hx:.0580,ya:.0170,btn:[-.0217,.0189],led:[[-.0028,.0259],[-.0028,.0182],[-.0028,.0105]],zer:[.0168,.0172],J:{pp:[-.0217,-.0021],pn:[-.0217,-.0211],op:[.0007,-.0021],on:[.0007,-.0211]},db:[.0214,-.0104]};
const EMM={
 cr:mat('#cfc8ae',.42,.04,{grain:.000016,gs:.018,cloud:.26,scr:.34,wear:.16,wcol:'#8f8a78',id:'ecr'}),   // tapa: pintura crema
 ng:mat('#1b1c1d',.46,.05,{grain:.000018,gs:.018,cloud:.26,scr:.36,wear:.26,wcol:'#6a6a66',id:'eng',after:GRIS}), // bastidor negro
 or:mat('#c99a36',.24,.94,{cloud:.26,scr:.30,id:'eor'}),                                                  // aro y aspas doradas
 os:mat('#6b4e1c',.40,.80,{cloud:.20,id:'eos'}),                                                          // fondo del aro, en sombra
 gr:mat('#8b8d8c',.46,0,{grain:.000014,gs:.018,cloud:.2,id:'egr'}),                                       // ruedecilla
 bt:mat('#d9cda6',.40,0,{grain:.000012,gs:.020,cloud:.2,id:'ebt'}),                                       // pulsador
 pc:mat('#b9bcbd',.34,.80,{cloud:.2,scr:.3,id:'epc'})};
// pieza en U de chapa, doblada: P, contorno [u, y]; l, largo; el largo va según x
const G_TAPA=perfil(redon([[-.0350,-.0341],[-.0350,.0350,.0030],[.0350,.0350,.0030],[.0350,-.0341],[.0340,-.0341],[.0340,.0340,.0020],[-.0340,.0340,.0020],[-.0340,-.0341]],.0002,3),.1478,.0085,{b:.0002}).translate(-.0739,0,0),
 G_BAST=perfil(redon([[-.0750,.0338,.0010],[-.0750,-.0350,.0032],[.0750,-.0350,.0032],[.0750,.0338,.0010],[.0740,.0338],[.0740,-.0340,.0022],[-.0740,-.0340,.0022],[-.0740,.0338]],.0002,3),.0698,.0085,{b:.0002}).translate(-.0349,0,0);
const G_ASPA=(()=>{const s=new THREE.Shape(),a=15*DEG,r0=.0040,r1=.0212;s.moveTo(r0*Math.cos(-a),r0*Math.sin(-a));s.lineTo(r1*Math.cos(-a),r1*Math.sin(-a));s.absarc(0,0,r1,-a,a,false);s.lineTo(r0*Math.cos(a),r0*Math.sin(a));s.closePath();return crease(new THREE.ExtrudeGeometry(s,{depth:.0008,bevelEnabled:true,bevelThickness:.0002,bevelSize:.0002,bevelOffset:-.0002,bevelSegments:1,curveSegments:8}),36)})();
// rueda en marcha: a esa velocidad solo se ve una mancha dorada con cercos
const EMT=canvasTex(512,512,(x,w,h)=>{const c=w/2;x.fillStyle='#6b4e1c';x.fillRect(0,0,w,h);const g=x.createRadialGradient(c,c,0,c,c,c);g.addColorStop(0,'#8a6a2c');g.addColorStop(.18,'#a5803a');g.addColorStop(.55,'#b08a40');g.addColorStop(.93,'#a47f38');g.addColorStop(.97,'#6b4e1c');x.fillStyle=g;x.beginPath();x.arc(c,c,c,0,7);x.fill();for(let i=0;i<26;i++){x.strokeStyle='rgba('+(i%2?'255,232,170':'70,48,14')+','+(.05+.06*((i*37)%7)/7)+')';x.lineWidth=1+((i*13)%5)*.7;x.beginPath();x.arc(c,c,c*(.16+.80*i/26),0,7);x.stroke()}});
// BN: el banco (o el aparato que lo lleva), con su cuerpo B; x: sitio de la varilla; o.cl: clavijas {pp, pn, op, on, t}: [color, ángulo]
function campimetro(BN,x,o={}){const B=BN.B,E=EM,O={BN,x},y=BO.yc,C=MX(x+E.x0+E.L/2,y,0),Q=(a,b,c)=>MX(a,b,c);
 // jinete, con el pomo detrás y la raya de lectura delante; su varilla llega a la base de la caja
 jineteB(B,MX(x,0,0,0,Math.PI),{h:y-.0350-(BO.e+.0422),raya:1});
 B.push(C);B.add(G_TAPA,EMM.cr).add(G_BAST,EMM.ng,MX(0,0,0,0,Math.PI/2)).add(ring(.0051,.0085,-.0372,-.0350,.0005,36),M.ste,MX(-E.x0-E.L/2-DXV,0,0));
 // tornillos: dos en cada costado, junto al borde de abajo, y dos arriba
 for(const s of[-1,1])for(const u of[-.0535,.0550])tornC(B,mul(MX(u,-.0270,s*.0350),MX(0,0,0,s*Math.PI/2)),.0025,'cruz',M.nik,u*90+s);for(const u of[-.0700,.0690])tornC(B,MX(u,.0350,-.0060),.0024,'cruz',M.nik,u*50);
 // rótulos de los costados, y tabla de escalas encima, que se lee desde el lado de los mandos
 const ro=(id,m)=>rotulo(B,.1300,.0300,12,(c,w,h)=>{c.fillStyle='#1f2224';c.textBaseline='alphabetic';tx(c,'Medidor de campo eléctrico',w/2,12.4,8.6,'center',500);tx(c,'Escalas: 1, 10 y 100 kV/m',w/2,20.6,5.0,'center',500)},id,m);ro('emr',Q(0,.0030,.03512));ro('emr',mul(Q(0,.0030,-.03512),MX(0,0,0,0,Math.PI)));
 rotulo(B,.0600,.0520,12,(c,w,h)=>{c.fillStyle=c.strokeStyle='#1f2224';c.textBaseline='alphabetic';tx(c,'Escala',w*.27,7.6,4.6,'center',600);tx(c,'10 V de salida',w*.72,7.6,4.6,'center',600);c.lineWidth=.45;c.beginPath();c.moveTo(3,11);c.lineTo(w-3,11);c.moveTo(w*.46,3);c.lineTo(w*.46,h-7);c.stroke();['1','10','100'].forEach((t,i)=>{tx(c,t,w*.27,19.4+9.6*i,5.0,'center',600);tx(c,t+' kV/m',w*.72,19.4+9.6*i,5.0,'center',500)})},'emt',mul(Q(.0360,.03512,0),MX(0,0,0,-Math.PI/2),MX(0,0,0,0,0,Math.PI/2)));
 B.pop();
 // aro dorado, que asoma por el agujero de la placa, con su electrodo de seis sectores dentro
 const R=mul(MX(x+E.x0,y,0),MX(0,0,0,0,0,Math.PI/2));B.add(lathe([[.0229,-.0002],[.0275,-.0002],[.0275,.0131],[.0268,.0138],[.0238,.0138],[.0229,.0130],[.0229,.0010]],.0005,72,{cl:true,cell:.004}),EMM.or,R).add(lathe([[.0232,.0066],[0,.0066]],.0002,48),EMM.os,R);
 for(let i=0;i<6;i++)B.add(G_ASPA,EMM.or,mul(R,MX(0,.0070,0),MX(0,0,0,-Math.PI/2),MX(0,0,0,0,0,i*60*DEG)));
 // eje del motor y separadores que llevan la placa
 B.add(cyl(.0018,.0066,.0107,.0002,16),M.ste,R);for(const s of[-1,1])B.add(cyl(.0042,0,E.hx-BO.TP+E.x0,.0002,20),M.ste,mul(R,MX(0,0,0),MX(0,0,0),MX(s*.0262,0,s*.0262)));
 // rueda de aspas (parada o girando) y su mancha cuando va a toda velocidad
 const g0=new THREE.Group(),gr=new THREE.Group(),gd=new THREE.Group();BN.g.add(g0);g0.applyMatrix4(mul(R,MX(0,.0098,0)));g0.add(gr,gd);
 {const r=new Cuerpo(gr);for(let i=0;i<6;i++)r.add(G_ASPA,EMM.or,mul(MX(0,0,0,-Math.PI/2),MX(0,0,0,0,0,(30+i*60)*DEG)));r.add(cyl(.0046,-.0004,.0018,.0004,28),EMM.or).add(cyl(.0021,.0016,.0030,.0003,20),M.nik).add(rbox(.0034,.0004,.0006,.0001,.01),M.blk2,MX(0,.0030,0));r.done();
  const d=new Cuerpo(gd);d.add(new THREE.CircleGeometry(.0214,60).rotateX(-Math.PI/2).translate(0,.0010,0),mat('#ffffff',.36,.55,{map:EMT,id:'emd'})).add(cyl(.0046,.0008,.0018,.0004,28),EMM.or).add(cyl(.0021,.0016,.0030,.0003,20),M.nik);d.done();O.rot=[r,d]}
 // placa fija, con su agujero y sus dos tornillos
 B.add(G_PLH,ALU(null,'balf'),MX(x-E.hx+BO.TP/2,y,0));for(const s of[-1,1])tornC(B,mul(MX(x-E.hx,y+s*.0262,s*.0262),MX(0,0,0,0,0,Math.PI/2)),.0032,'cruz',M.nik,s*2);
 /* cara de los mandos: X, hacia la derecha mirándola; Y, arriba */
 const F=O.F=mul(MX(x+E.x0+E.L,y,0),MX(0,0,0,0,Math.PI/2));B.push(F);
 for(const [k,p] of Object.entries(E.J))hemb(B,Q(...p,0),k[1]==='p'?'r':'k');
 rotulo(B,.0690,.0680,14,(c,w,h)=>{const X=v=>w/2+v,Y=v=>h/2-v,T=(t,a,b,s,al='center',q=600)=>tx(c,t,X(a),Y(b),s,al,q);c.fillStyle=c.strokeStyle='#e9e6d8';c.lineJoin=c.lineCap='round';c.textBaseline='alphabetic';
  T('Escala',-21.7,9.0,3.1);['1','10','100'].forEach((t,i)=>{const v=E.led[i][1]*1000-1.1;T(t,-5.7,v,3.1,'right');T('kV/m',.1,v,3.1,'left')});
  T('0',16.8,25.0,3.5);T('Cero',16.8,9.0,3.1);c.lineWidth=.42;for(const s of[-1,1]){c.beginPath();c.arc(X(16.8),Y(17.2),8.6,(-90+s*20)*DEG,(-90+s*58)*DEG,s<0);c.stroke();const a=(-90+s*60)*DEG,u=X(16.8)+8.6*Math.cos(a),v=Y(17.2)+8.6*Math.sin(a),t=a+s*Math.PI/2;c.beginPath();c.moveTo(u+1.5*Math.cos(t),v+1.5*Math.sin(t));c.lineTo(u+1.0*Math.cos(t+2.3),v+1.0*Math.sin(t+2.3));c.lineTo(u+1.0*Math.cos(t-2.3),v+1.0*Math.sin(t-2.3));c.closePath();c.fill()}
  T('14…18 V ⎓',-21.2,-12.8,2.9);T('±10 V',.7,-12.8,2.9);T('+',-31.4,-3.4,4.2);T('−',-31.4,-22.4,4.2);T('Entrada',-21.7,-32.0,2.9);T('Salida',.7,-32.0,2.9);T('PC',21.4,-31.0,2.9);
  // la salida negativa va unida a la caja
  c.lineWidth=.42;const u=X(11.0),v=Y(-21.1);c.beginPath();c.moveTo(X(8.2),v);c.lineTo(u,v);c.lineTo(u,v+2.2);c.moveTo(u-2,v+2.2);c.lineTo(u+2,v+2.2);c.moveTo(u-1.3,v+3.1);c.lineTo(u+1.3,v+3.1);c.moveTo(u-.6,v+4);c.lineTo(u+.6,v+4);c.stroke()},'emf',Q(0,0,.00012));
 // conector de nueve contactos, con sus dos tuercas
 {const [a,b]=E.db,s=new THREE.Shape(),f=(p,k)=>p.forEach((q,i)=>s[i?'lineTo':'moveTo'](mm(q[0]*k),mm(q[1]*k)));f([[-4.1,7.8],[-3.3,8.6],[2.9,7.0],[3.7,6.0],[3.7,-6.0],[2.9,-7.0],[-3.3,-8.6],[-4.1,-7.8]],1);s.closePath();const G=(d,k)=>crease(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.0004,bevelSize:.0004,bevelOffset:-.0004,bevelSegments:1}).scale(k,k,1),36);
  B.add(rbox(.0126,.0310,.0010,.0008,.01,2),EMM.pc,Q(a,b,.0005)).add(G(.0050,1),EMM.pc,Q(a,b,.0008)).add(G(.0010,.86),M.blk2,Q(a,b,.0052));for(const [n,u] of[[5,-.0014],[4,.0014]])for(let i=0;i<n;i++)B.add(cyl(.00055,0,.0008,.0001,10),M.blk2,mul(Q(a+u,b+(i-(n-1)/2)*.00277,.0062),AZ));for(const q of[-1,1])B.add(cyl(.0028,0,.0044,.0004,6),M.nik,mul(Q(a,b+q*.0125,.0009),AZ)).add(cyl(.0013,.0040,.0046,.0001,16),M.blk2,mul(Q(a,b+q*.0125,.0009),AZ))}
 // aro del pulsador
 B.add(ring(.0056,.0066,0,.0012,.0003,34),EMM.ng,mul(Q(...E.btn,0),AZ));
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))if(E.J[j])O.cl[j]=enM(F,clav(B,Q(...E.J[j],.0016),c,a));B.pop();
 // clavija de tierra, en el agujero de la varilla, justo debajo de la caja
 if(o.cl&&o.cl.t){const a=o.cl.t[2]??.60;O.cl.t=clav(B,mul(MX(x-DXV,y-.0350-E.ya,0),MX(0,0,0,0,Math.PI/2-a),MX(0,0,.0046)),o.cl.t[0],o.cl.t[1])}
 O.W=()=>mul(BN.W,F);
 /* lo que se maneja: pulsador, pilotos y ruedecilla de cero */
 const b0=new THREE.Group(),bg=new THREE.Group();BN.g.add(b0);b0.applyMatrix4(mul(F,Q(...E.btn,0)));b0.add(bg);O.Bt=new Cuerpo(bg);O.Bt.add(lathe([[0,-.0010],[.0053,-.0010],[.0053,.0026],[.0046,.0034],[0,.0036]],.0007,36),EMM.bt,AZ);O.Bt.done();
 const PG=E.led.map(p=>piloto(BN,mul(F,Q(...p,0)),PIV,PIVo,.0017));O.rng=i=>PG.forEach((f,j)=>f(j===i));O.pulsa=v=>{bg.position.z=v?-.0014:0};
 O.Z=mandoG(BN,F,...E.zer,{a0:-330,a1:330,v0:-330,v1:330,rd:.0088,dib(q,e){q.add(lathe([[0,.0002],[.0037,.0002],[.0037,.0072],[.0031,.0080],[0,.0082]],.0005,48,{mod:KN(20,.05),r0:.0034}),EMM.gr,mul(e,AZ)).add(rbox(.0007,.0030,.0004,.0001,.01),M.blk2,mul(e,MX(0,.0017,.0081)))}});
 // v: 0, parada; 1, a toda velocidad; entre medias se ven las aspas girar
 O.vel=v=>{gr.visible=v<.999;gd.visible=!gr.visible};O.gira=a=>{gr.rotation.y=a};O.vel(0);
 O.vista=()=>{const m=O.W(),n=rumbo(m,0,0,1);return [hacia(m,0,-.0020,0),TALL?.30:.22,Math.atan2(n.x,n.z)+.22,.30]};
 O.cen=()=>hacia(BN.W,x+E.x0+E.L/2,y,0);return O}
// placa de 283 mm con el agujero del aro
const G_PLH=(()=>{const h=BO.PL/2,b=.00035,s=new THREE.Shape();s.moveTo(-h,-h);s.lineTo(h,-h);s.lineTo(h,h);s.lineTo(-h,h);s.closePath();const c=new THREE.Path();c.absarc(0,0,.0282,0,2*Math.PI,true);s.holes.push(c);return fina(crease(new THREE.ExtrudeGeometry(s,{depth:BO.TP-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:40}).translate(0,0,b-BO.TP/2),36),.0150).rotateY(Math.PI/2)})();
/* ----- resistencia de 10 MΩ en un tubo gris, con clavija abajo y hembrilla arriba. m: hembrilla en la que se enchufa, con z hacia fuera. Devuelve la hembrilla de arriba ----- */
const RTB=mat('#5a6570',.50,0,{grain:.000022,gs:.018,cloud:.24,scr:.30,wear:.16,wcol:'#8b959d',id:'rtb'}),RTL=.1230;
function resisT(B,m,t='10 MΩ'){const q=mul(m,AZ);B.add(lathe([[0,.0002],[.0050,.0002],[.0052,.0030],[.0078,.0080],[.0082,.0092],[.0082,.0124],[0,.0126]],.0006,44),ME.rj,q).add(lathe([[0,.0122],[.0084,.0122],[.0086,.0128],[.0086,.0560],[.0083,.0566],[0,.0567]],.0004,52,{cell:.008}),RTB,q).add(lathe([[0,.0562],[.0082,.0562],[.0083,.0570],[.0083,.1170],[.0080,.1176],[0,.1177]],.0004,52,{cell:.008}),RTB,q).add(lathe([[0,.1172],[.0085,.1172],[.0085,.1216],[.0070,.1230],[.0022,.1230],[.0022,.1190]],.0006,52),ME.rj,q).add(lathe([[.0023,.1192],[0,.1192]],.0001,18),M.blk2,q);
 // rótulo a lo largo del tubo, por el lado que se ve desde delante
 {const w=.0110,h=.0400,k=16,W=Math.round(w*1000*k),H=Math.round(h*1000*k),x=canvasTex(W,H,(c,a,b)=>{c.clearRect(0,0,a,b);c.setTransform(k,0,0,k,0,0);c.translate(w*500,h*500);c.rotate(-Math.PI/2);c.fillStyle='#e4e7e6';c.textBaseline='alphabetic';tx(c,t,0,2.4,6.6,'center',700);c.setTransform(1,0,0,1,0,0)});x.minFilter=THREE.LinearMipMapLinearFilter;const r=.00842;B.add(new THREE.CylinderGeometry(r,r,h,18,1,true,-w/r/2,w/r),mat('#ffffff',.5,0,{map:x,transparent:true,depthWrite:false,nocast:true,id:'rtl',order:3}),mul(q,MX(0,.0880,0)))}
 return mul(m,MX(0,0,RTL))}
