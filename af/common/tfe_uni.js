/* ================= aparatos del laboratorio, copiados de sus fotos (de 2021 a 2026) ================= */
// Sin marcas y con los rótulos en español: la fuente universal, el cronómetro amarillo y los bornes. Usa phy.js, tfe_mov.js, tfe_piezas.js y tfe_aparatos.js
// contorno cerrado (mm) con las esquinas redondeadas: r, el radio; n, puntos por esquina
const redU=(P,r,n=4)=>{const o=[],m=P.length;P.forEach((b,i)=>{const a=P[(i+m-1)%m],c=P[(i+1)%m],R=b[2]??r,la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(R,la*.49,lc*.49),p=[b[0]+(a[0]-b[0])/la*k,b[1]+(a[1]-b[1])/la*k],q=[b[0]+(c[0]-b[0])/lc*k,b[1]+(c[1]-b[1])/lc*k];if(k<.02){o.push([b[0],b[1]]);return}for(let j=0;j<=n;j++){const t=j/n,u=1-t;o.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]])}});return o},
 huecoU=P=>{const c=new THREE.Path();P.forEach((q,k)=>k?c.lineTo(mm(q[0]),mm(q[1])):c.moveTo(mm(q[0]),mm(q[1])));c.closePath();return c},
 // pieza plana de canto redondeado: q, contorno (mm); t, grueso; b, radio del canto; n, pasos del canto
 extU=(q,t,b,n=3)=>crease(new THREE.ExtrudeGeometry(new THREE.Shape(q.map(p=>new THREE.Vector2(mm(p[0]),mm(p[1])))),{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:n,curveSegments:8}).translate(0,0,b));
const UNM={caj:mat('#212844',.46,.02,{grain:.000050,gs:.0080,cloud:.20,scr:.28,wear:.32,wcol:'#5f6990',dust:.05,id:'unc'}),fre:mat('#eceae2',.46,0,{grain:.000012,gs:.016,cloud:.18,scr:.22,dust:.04,id:'unf'}),neg:mat('#1a1b1d',.44,0,{grain:.000014,gs:.012,cloud:.2,scr:.2,id:'unn'}),ama:mat('#d6cf1d',.42,0,{cloud:.12,id:'una'}),ver:mat('#2c943a',.42,0,{cloud:.12,id:'unv'})};
/* ----- hembrillas: hemU, la normal, de 13 mm, que sobresale 5; hemP, la pequeña del selector. El eje z sale del panel ----- */
// piloto naranja de la fuente: se enciende (uL = 1) si da toda la corriente que marca su mando A
const LEA=mat('#5a2a12',.3,0,{id:'lea',uniforms:{uL:{value:0}},head:'uniform float uL;',frag:'totalEmissiveRadiance+=vec3(.95,.34,.03)*uL;'});LEA.uL=LEA.userData.u.uL;
const G_HMU=lathe([[.0065,0],[.0065,.0010],[.0055,.0045],[.0048,.0050],[.0025,.0050],[.0025,-.0030]],.0005,28,{fs:1}),G_HMP=lathe([[.0038,-.0010],[.0038,.0046],[.0032,.0054],[.0021,.0054],[.0021,-.0004]],.0004,18,{fs:1}),G_HMF=lathe([[.0026,.0008],[0,.0008]],.0001,12),HMU=.0050;
const hemU=(B,m,mt)=>B.add(G_HMU,mt,mul(m,AZ)).add(G_HMF,M.blk2,mul(m,AZ)),hemP=(B,m)=>B.add(G_HMP,UNM.neg,mul(m,AZ)).add(G_HMF,M.blk2,mul(m,AZ));

/* ----- clavija con el cable a un lado y otra hembrilla encima, para apilar dos: el eje z sale del panel y el cable, hacia −y. CLH: de su pie a la hembrilla de encima ----- */
const CLH=.0284,G_CLL=juntaG([lathe([[0,.0002],[.0054,.0002],[.0057,.0012],[.0057,.0045],[0,.0045]],.0005,22).applyMatrix4(AZ),rbox(.0112,.0146,.0226,.0032,.008,3).translate(0,0,.0154),lathe([[0,-.004],[.0040,-.004],[.0035,.0056],[.0026,.0130],[0,.0130]],.0006,18).applyMatrix4(MX(0,-.0065,.0170,150*DEG))]);
const clavL=(B,m,mt)=>{B.add(G_CLL,mt,m);sockL(B,mul(m,MX(0,0,CLH-.0018)),mt)},rol=(m,f)=>mul(m,MX(0,0,0,0,0,f)),EN=(m,x,y,z)=>{const v=V3(x,y,z).applyMatrix4(m);return [v.x,v.y,v.z]};
// por dónde sale el cable de la clavija
const sL=m=>[EN(m,0,-.0160,.0225),EN(m,0,-.0262,.0284)],inv=L=>L.slice().reverse();

/* ----- fuente universal: caja azul marino con el frente claro. Salida continua de 0 a 18 V y de 0 a 5 A, y alterna de 2 a 15 V, que se elige con un puente. Origen: el borde de abajo del frente, en el centro, en la mesa; la caja va hacia −z ----- */
// Las alturas se cuentan desde el borde de abajo de la caja. kx, ky: mandos de V y de A; jp, jn: hembrillas + y −; cx, cy, R: el selector; zp: el plano del frente
const FUN={W:.2300,H:.1680,D:.2360,y0:.0058,w:.2030,h:.1500,zp:-.0062,kx:[-.0750,-.0240],ky:.0828,jp:[-.0490,.0437],jn:[-.0490,.0237],jt:[.0006,.0236],cx:.0510,cy:.0972,R:.0192,fu:.0655,a1:.0430,a2:.0243,VS:[2,4,6,8,10,12,15]};
const G_MUN=[lathe([[0,.0004],[.0088,.0004],[.0088,.0020],[.0077,.0032],[.0071,.0152],[0,.0152]],.0006,60,{mod:KN(22,.05),r0:.0060}).applyMatrix4(AZ),lathe([[0,.0148],[.0069,.0148],[.0069,.0162],[.0060,.0170],[0,.0168]],.0004,40).applyMatrix4(AZ),rbox(.0010,.0062,.0006,.0002,.01).translate(0,.0033,.0170)];
// ángulo de cada mando: cero, a −135°; la tensión llega a 18 V a 135°, y la corriente, a 5 A a 90°
const angV=v=>(-135+15*v)*DEG,angA=a=>(-135+45*a)*DEG;
// mv: piezas que se mueven; i: la primera de cuatro (tensión, corriente, puente del selector y disyuntor)
function fuenteUni(par,mv,i){const B=new Body(par),{W,H,D,y0,w,h,zp,cx,cy,R}=FUN,O={B},P=(x,y,z=zp)=>MX(x,y,z);B.push(MX(0,y0,0));
 // marco del frente, cuerpo y panel
 B.add(sheet(redU([[-W*500,-H*500],[W*500,-H*500],[W*500,H*500],[-W*500,H*500]],5,5),.0430,.0020,[huecoU(redU([[-w*500,-h*500],[-w*500,h*500],[w*500,h*500],[w*500,-h*500]],1.5,3))]),UNM.caj,MX(0,H/2,-.0430)).add(rbox(W-.0030,H-.0004,D-.0420,.0040,.016,3),UNM.caj,MX(0,H/2,-(D+.0420)/2)).add(rbox(w+.0020,h+.0020,.0024,.0004,.012),UNM.fre,MX(0,H/2,zp-.0012));
 for(const s of[-1,1]){B.add(rbox((W-w)/2-.0004,.0007,D-.0040,.0002,.03,1),M.blk2,MX(s*((W+w)/4+.0003),.0830,-D/2+.0021));for(const z of[-.026,-D+.028])B.add(cyl(.0095,-y0+.0001,.0012,.0010,24),M.gom,MX(s*(W/2-.024),0,z));lateralPH(B,s,W-.0030,H,D,.0820)}
 // tapa: ranuras, asa plegada en su hueco y rebajes para apilar
 const yt=H-.0002;for(const z of[-.0640,-.1900])ranurasAt(B,.1980,.0380,6,(x,a,b)=>ranuras(x,a,b,1,1,15,1,4.4,29),'unt',MX(0,yt+.00018,z,-Math.PI/2));
 B.add(rbox(.1580,.0010,.0400,.0004,.02,1),M.blk2,MX(0,yt-.0003,-.1270)).add(rbox(.1560,.0086,.0170,.0032,.014,3),UNM.caj,MX(0,yt+.0022,-.1270));for(const s of[-1,1]){B.add(rbox(.0240,.0072,.0640,.0022,.012,3),UNM.caj,MX(s*.0870,yt+.0018,-.1180)).add(rbox(.0130,.0008,.0044,.0003,.01,1),M.blk2,MX(s*.0870,yt+.0053,-.0900));for(const z of[-.0560,-.2080])B.add(ring(.0110,.0122,yt-.0002,yt+.0003,.0002,36),UNM.caj,MX(s*.0960,0,z))}
 espaldaPH(B,W-.0030,H-.0020,D,.0620,.0400,['Fuente universal','230 V ~  50/60 Hz','Salida  0-18 V  0-5 A','Fusible  T 1,6 A'],'un');
 // lo impreso en el frente
 rotulo(B,w-.0010,h-.0010,7,(x,a,b)=>{const X=v=>a/2+v*1000,Y=v=>b/2-(v*1000-H*500),L=(p,l)=>{x.lineWidth=l;x.beginPath();p.forEach((q,k)=>k?x.lineTo(...q):x.moveTo(...q));x.stroke()};x.fillStyle=x.strokeStyle='#23262b';x.textBaseline='alphabetic';TXT(x,'FUENTE UNIVERSAL',X(-.0930),Y(.1488),5.6,'left',700);
  TXT(x,'V',X(FUN.kx[0]),Y(.1138),4.0,'center',600);TXT(x,'A',X(FUN.kx[1]),Y(.1138),4.0,'center',600);TXT(x,'EN MARCHA',X(cx),Y(.1352),3.4,'center',600);
  const esc=(x0,f,n,u,g,N)=>{const X0=X(x0),Y0=Y(FUN.ky);x.lineWidth=.55;x.beginPath();x.arc(X0,Y0,12.2,(-225)*DEG,45*DEG);x.stroke();for(let k=0;k<=n;k++){const q=f(k*u),l=k%g?1.8:2.8,s=Math.sin(q),c=-Math.cos(q);L([[X0+12.2*s,Y0+12.2*c],[X0+(12.2+l)*s,Y0+(12.2+l)*c]],.42)}for(const v of N){const q=f(v);TXT(x,String(v),X0+18.6*Math.sin(q),Y0-18.2*Math.cos(q)+1.3,3.7,'center',600)}};
  esc(FUN.kx[0],angV,18,1,5,[0,5,10,15]);esc(FUN.kx[1],angA,10,.5,2,[0,1,2,3,4,5]);
  FUN.VS.forEach((v,k)=>{const q=(-135+45*k)*DEG;TXT(x,String(v),X(cx)+(k===6?31:27.6)*Math.sin(q),Y(cy)-26.4*Math.cos(q)+1.3,3.7,'center',600)});
  TXT(x,'2…15 V ∼',X(cx),Y(.0549),3.6,'center',600);TXT(x,'máx. 5 A',X(cx),Y(.0504),3.6,'center',600);TXT(x,'∼',X(cx),Y(.0322),4.2,'center',700);TXT(x,'0…18 V ⎓',X(FUN.jp[0]),Y(.0562),3.6,'center',600);TXT(x,'0…5 A',X(FUN.jp[0]),Y(.0517),3.6,'center',600);TXT(x,'+',X(FUN.jp[0]+.0105),Y(FUN.jp[1]-.0014),4.6,'center',700);TXT(x,'−',X(FUN.jp[0]+.0105),Y(FUN.jn[1]-.0014),4.6,'center',700);
  {const X0=X(FUN.jt[0]),Y0=Y(FUN.jt[1])+8.4;L([[X0,Y0],[X0,Y0+2]],.4);for(const [l,k] of[[2.8,2],[1.8,3],[.8,4]])L([[X0-l,Y0+k],[X0+l,Y0+k]],.4)}},'unl',P(0,H/2,zp+.00012));
 ledAt(B,P(cx,.1291),LEDV,.0020);ledAt(B,P(FUN.kx[1],.1079),LEA,.0020);
 // hembrillas, disyuntor y puente del selector
 hemU(B,P(...FUN.jp),M.red);hemU(B,P(...FUN.jn),M.blu);B.add(cyl(.0080,-.0004,.0008,.0003,32),UNM.ama,mul(P(...FUN.jt),AZ)).add(ring(.0062,.0074,.0006,.0014,.0002,32),UNM.ver,mul(P(...FUN.jt),AZ));hemU(B,P(...FUN.jt),UNM.ama);hemU(B,P(cx,FUN.a1),UNM.neg);hemU(B,P(cx,FUN.a2),UNM.neg);
 hemP(B,P(cx,cy));for(let k=0;k<7;k++){const q=(-135+45*k)*DEG;hemP(B,P(cx+R*Math.sin(q),cy+R*Math.cos(q)))}
 B.add(lathe([[.0048,0],[.0077,0],[.0077,.0016],[.0066,.0026],[.0048,.0026]],.0004,30),M.nik,mul(P(cx,FUN.fu),AZ));
 // mandos
 const K=[mv.mt('#1a1b1d',.44,0,{grain:.000014,gs:.012,cloud:.2,scr:.2}),mv.mt('#c9cac6',.42,0,{cloud:.15,scr:.15,id:'c'}),mv.mt('#17181a',.45,0,{id:'l'}),mv.mt('#c3c7ca',.26,.92,{scr:.2,id:'n'})];B.pop();FUN.kx.forEach((x,j)=>{const p=MX(x,y0+FUN.ky,zp+.0002);G_MUN.forEach((g,q)=>mv.add(B,i+j,g,K[q],p,p))});
 // el puente que elige la tensión alterna: gira entero alrededor del centro (0: 2 V); y el botón del disyuntor, que se hunde
 {const p0=MX(cx,y0+cy,zp+.0001),add=(g,m,q)=>mv.add(B,i+2,g,m===UNM.neg?K[0]:K[3],q,p0),p=[[6,-5.5],[6,4.2]];for(let k=0;k<=12;k++){const q=k/12*Math.PI;p.push([9.6+5.4*Math.sin(q),9.6-5.4*Math.cos(q)])}p.push([6,15],[6,24.7],[24.4,24.7,2],[24.4,-5.5,2]);const m=mul(p0,MX(0,0,0,0,0,135*DEG));add(perfX(redU(p,.6,2),-.0035,.0035,.0007),UNM.neg,m);for(const y of[0,R])add(cyl(.0019,.0010,.0080,.0003,12),M.nik,mul(m,MX(0,y,0),AZ));for(const y of[-3.6,22.8])for(let k=0;k<4;k++)add(rbox(.0076,.0008,.0090,.0002,.01,1),UNM.neg,mul(m,MX(0,mm(y+(y<0?1:-1)*k*1.7),.0166)))}
 {const p=MX(cx,y0+FUN.fu,zp);mv.add(B,i+3,lathe([[0,0],[.0046,0],[.0046,.0080],[.0038,.0090],[0,.0090]],.0005,26),K[0],mul(p,AZ),p)}B.done();
 O.J=k=>MX(FUN[k][0],y0+FUN[k][1],zp+HMU); // boca de la hembrilla k, con el eje z hacia fuera
 return O}

/* ----- cronómetro de mano, amarillo, con la carátula verde: 64 × 74 × 18 mm, tumbado, con la pantalla hacia arriba y la anilla hacia +z. k: por dónde va su cordón, una cinta negra, en mm desde el centro (x, z); null, sin él; mv, i: si se dan, el pulsador de marcha y paro (i), el de poner a cero (i + 1) y el de modo (i + 2) se hunden. Su pantalla es la del motor (CHR) ----- */
const CRA={ama:mat('#dc9616',.40,0,{grain:.000016,gs:.020,cloud:.18,scr:.28,wear:.22,wcol:'#f0cc78',dust:.03,id:'cra'}),ver:mat('#0e5f3c',.16,0,{cloud:.16,scr:.38,dust:.03,id:'crv'}),gri:mat('#2f3133',.48,0,{grain:.00002,gs:.02,cloud:.2,scr:.25,id:'crg'}),cor:mat('#17171a',.86,0,{grain:.00006,gs:.004,cloud:.2,dust:.06,id:'cro'})};
const CORD=[[-7,31],[-7.8,38.5],[-13.5,46],[-25,52.5],[-37,60],[-36,70],[-22,73],[-4,70],[10,66],[17,57],[12,46.5],[7,38.5],[6.5,31]];
// su cordón: una cinta que sale por los dos lados de la anilla
const correa=(B,k)=>{const n=120,c=new THREE.CatmullRomCurve3(k.map(([x,z],j)=>{const e=Math.min(j,k.length-1-j);return V3(mm(x),e===0?.0070:e===1?.0040:.0011,mm(z))}),false,'centripetal'),C=c.getSpacedPoints(n),P=[],N=[],I=[],w=.0024,h=.00060,q=10;for(let a=0;a<=n;a++){const p0=C[Math.max(0,a-1)],p1=C[Math.min(n,a+1)],d=p1.clone().sub(p0);d.y=0;d.normalize();const s=V3(d.z,0,-d.x);for(let j=0;j<=q;j++){const t=j/q*2*Math.PI,u=Math.cos(t),v=Math.sin(t),y=Math.max(C[a].y,h+.0001);P.push(C[a].x+s.x*w*u,y+h*v,C[a].z+s.z*w*u);const l=Math.hypot(u/w,v/h);N.push(s.x*u/w/l,v/h/l,s.z*u/w/l)}}for(let a=0;a<n;a++)for(let j=0;j<q;j++){const e=a*(q+1)+j,b=e+q+1;I.push(e,e+1,b,b,e+1,b+1)}B.add(geo(P,N,I),CRA.cor);return B};
function cronoA(par,k=CORD,mv=null,i=0){const B=new Body(par),O={B},F=MX(0,0,0,-Math.PI/2),arco=(R,a,b,n)=>Array.from({length:n+1},(_,j)=>{const t=(a+(b-a)*j/n)*DEG;return [R*Math.cos(t),R*Math.sin(t),.01]});
 // caja: arriba, tres lados rectos con sus pulsadores; abajo, redonda, con la anilla del cordón
 const con=redU([[10.5,34,2],[18,31.5,3],[31,15.5,3],...arco(32,8,-62,13),[12,-35,3],[-12,-35,3],...arco(32,242,172,13),[-31,15.5,3],[-18,31.5,3],[-10.5,34,2]].reverse(),2,4);
 B.add(extU(con,.0170,.0042,4),CRA.ama,mul(MX(0,.0002,0),F));for(const s of[-1,1])for(let j=0;j<5;j++){const a=(-14-9*j)*DEG;B.add(lathe([[0,.0036],[.0013,.0036],[.0013,.0134],[0,.0134]],.0009,12),CRA.ama,MX(s*mm(31.9*Math.cos(a)),0,-mm(31.9*Math.sin(a))))}
 // pulsadores: a la derecha, marcha y paro; a la izquierda, parcial y a cero; en medio, el modo
 const gb=rbox(.0185,.0088,.0062,.0018,.006,3);[1,-1].forEach((s,j)=>{const m=MX(s*.0255,.0088,-.0246,0,-s*.886);if(mv){const p=mul(MX(s*.0255,.0088,-.0246),MX(0,0,0,0,-s*.886+Math.PI));mv.add(B,i+j,gb,mv.mt('#2f3133',.48,0,{grain:.00002,gs:.02,cloud:.2,scr:.25,id:'p'}),m,p)}else B.add(gb,CRA.gri,m)});{const g=rbox(.0125,.0060,.0040,.0012,.006,2),m=MX(0,.0092,-.0350);if(mv)mv.add(B,i+2,g,mv.mt('#2f3133',.48,0,{grain:.00002,gs:.02,cloud:.2,scr:.25,id:'p'}),m,mul(MX(0,.0092,-.0350),MX(0,0,0,0,Math.PI)));else B.add(g,CRA.gri,m)}
 // carátula verde, con la ventana de la pantalla
 const ov=[];for(let j=0;j<=16;j++){const a=(196-212*j/16)*DEG;ov.push([26.4*Math.cos(a),5.6+16.6*Math.sin(a)*(Math.sin(a)>0?1:.9),.01])}B.add(extU(redU(ov.concat([[23,-5.6,4],[-23,-5.6,4]]).reverse(),4,4),.0011,.0004,2),CRA.ver,mul(MX(0,.0167,0),F));
 rotulo(B,.0540,.0360,16,(x,w,h)=>{const T=(t,X,Y,s,c='#dfe9e2',q=700)=>{x.fillStyle=c;x.font=q+' '+s+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2+X,h/2-(Y-8))};T('ALARMA',-13,17.0,1.75);T('HORA',-3.6,17.6,1.75);T('PARCIAL',5.2,17.6,1.75);T('PARO',14.0,17.0,1.75);T('MIN',-10.2,-.9,1.75);T('SEG',.8,-.9,1.75);T('1/100 S',11.4,-.9,1.75);T('CRONÓMETRO',0,-3.7,3.0,'#f0f5f1',800);x.fillStyle='#101513';x.fillRect(w/2-18,h/2-8.2,36,14.4)},'crt',mul(MX(0,.01786,-.0080),F));
 rotulo(B,.0600,.0640,14,(x,w,h)=>{const T=(t,X,Y,s,a=0)=>{x.save();x.translate(w/2+X,h/2-Y);x.rotate(a);x.fillStyle='#2a2519';x.font='700 '+s+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,0);x.restore()};T('PARCIAL/A CERO',-19.6,21.6,1.95,-.886);T('MODO',0,27.6,2.4);T('MARCHA/PARO',19.6,21.6,2.1,.886);T('RESISTENTE AL AGUA',0,-14.6,2.1)},'crr',mul(MX(0,.01735,0),F));
 if(k)correa(B,k);
 B.done();O.d=dispMesh(par,.0345,.01232,dispMat(CHR.t),MX(0,.01792,-.0072,-Math.PI/2));O.d.userData.noFit=true;CHR.set(chrTxt(0));return O}
/* ----- el mismo cronómetro, recostado en un taco de madera, con la pantalla hacia quien mide y el cordón en la mesa. al: lo que se levanta (radianes) ----- */
const cronoT=(par,mv,i,al=.62)=>{const g=new THREE.Group();par.add(g);const O=cronoA(g,null,mv,i),B=new Body(par),h=.0220;
 // apoya el canto de abajo (z = 35 mm) en la mesa; el de arriba del taco lo sujeta por detrás
 g.rotation.x=al;g.position.set(0,.0350*Math.sin(al)+.0003,.0350-.0350*Math.cos(al));const zt=.0350-h/Math.tan(al)-.0006,agl=mat('#c89f6a',.90,0,Object.assign({},CORCHO.userData.o,{id:'agl'})),mel=mat('#dfe6d2',.36,0,{grain:.000008,gs:.02,cloud:.16,scr:.30,dust:.05,id:'mel'});
 B.add(rbox(.0900,h-.0018,.0560,.0007,.010),agl,MX(.004,(h-.0018)/2+.0001,zt-.0280)).add(rbox(.0902,.0016,.0562,.0004,.012),mel,MX(.004,h-.0008,zt-.0280));
 correa(B,[[-7,36.4],[-8.4,40.5],[-20,44],[-34,42],[-46,33],[-52,20],[-51,6],[-58,2],[-64,9],[-65,22],[-59,37],[-44,49.5],[-26,54],[-10,52.5],[2,47],[7.6,40.5],[6.6,36.4]]);B.done();O.GR=g;return O};
