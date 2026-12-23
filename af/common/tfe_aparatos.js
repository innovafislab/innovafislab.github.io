/* ================= aparatos que comparten las prácticas de Termodinámica ================= */
// Copiados de las fotos de las fichas, a su tamaño, sin marcas y con los rótulos en español. Usa phy.js, fino.js y tfe_mov.js
const TXT=(x,t,X,Y,h,al='center',w=600)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.fillText(t,X,Y)};
// rejillas: ranuras estampadas en una chapa, dibujadas. n × m grupos, cada uno de a × b ranuras
const ranuras=(x,w,h,gx,gy,a,b,rw,rh)=>{for(let i=0;i<gx;i++)for(let j=0;j<gy;j++)for(let p=0;p<a;p++)for(let q=0;q<b;q++){const W=w/gx,H=h/gy,X=W*i+W*.12+(W*.76)*(p+.5)/a,Y=H*j+H*.12+(H*.76)*(q+.5)/b;x.fillStyle='rgba(255,250,235,.55)';x.beginPath();x.roundRect(X-rw/2+.12,Y-rh/2+.22,rw,rh,Math.min(rw,rh)/2);x.fill();x.fillStyle='#17150f';x.beginPath();x.roundRect(X-rw/2,Y-rh/2,rw,rh,Math.min(rw,rh)/2);x.fill()}};

// lámina con ranuras: son huecos, así que no reflejan nada
const ranurasAt=(B,w,h,k,f,id,m)=>{const t=canvasTex(Math.round(w*1000*k),Math.round(h*1000*k),x=>{x.setTransform(k,0,0,k,0,0);f(x,w*1000,h*1000)});t.minFilter=THREE.LinearMipMapLinearFilter;return B.add(new THREE.PlaneGeometry(w,h),mat('#ffffff',1,0,{map:t,transparent:true,depthWrite:false,nocast:true,envMapIntensity:0,dust:0,id:'rj'+id,order:3}),m)};

/* ----- cubierta lateral de las cajas de sobremesa de los equipos: plástico gris claro con nervios a lo largo, encajada en el costado. s: −1, la izquierda; 1, la derecha. W, H, D: medidas de la caja, con el origen en el borde de abajo del frente; h: alto de la cubierta ----- */
const MTLP=mat('#c6c3b8',.50,0,{grain:.000030,gs:.012,cloud:.22,scr:.28,id:'lph'});
function lateralPH(B,s,W,H,D,h=H*.355){const L=D*.84,y=H*(H<.2?.46:.555),z=-D*.125-L/2,x=s*(W/2+.0011),l=L*.70;B.add(rbox(.0052,h,L,.0018,.010,2),MTLP,MX(x,y,z));
 for(let i=0;i<7;i++)B.add(rbox(.0024,.0030,l,.0011,.010,2),MTLP,MX(x+s*.0027,y+h*(.5-(i+.9)/7.8),z-(L-l)/2+.0050));return B}

/* ----- fuente de alimentación de banco: caja de chapa beis, dos pantallas de cifras verdes, tres mandos, pulsador y tres bornes. Origen: el borde de abajo del frente, en el centro, sobre la mesa; la caja va hacia −z ----- */
const FBK={W:.1660,H:.1440,D:.2050,y0:.0080,kx:[-.0520,0,.0520],ky:.0580,bx:[-.0560,-.0370,-.0180],by:.0210,bz:.0140,px:.0560,py:.0200};
const FBD=new Disp(1144,316,(x,w,h,s)=>{const [a,v,m]=s.split('|'),g='#8dff5a',o='rgba(120,255,90,.06)';x.fillStyle='#080a08';x.fillRect(0,0,w,h);const k=3.1,t=(q,X)=>seg7Text(x,X-seg7W(q)*k,62,q,k,g,o);if(a){t(a,420);t(v,944)}x.fillStyle='#d9d6c8';x.textBaseline='alphabetic';TXT(x,'A',482,222,72,'center',700);TXT(x,'V',1006,222,72,'center',700);for(const [n,X] of[['cc',330],['cv',854]]){const on=m===n;x.fillStyle=on?'#ff5a3a':'#3a1712';x.beginPath();x.arc(X-58,277,11,0,7);x.fill();x.fillStyle='#d9d6c8';TXT(x,n.toUpperCase(),X,290,36,'center',700)}});
const FBM={cha:mat('#b7ae94',.50,.03,{grain:.000060,gs:.011,cloud:.28,scr:.30,wear:.35,wcol:'#8d8671',id:'fbc'}),fre:mat('#ccc4ae',.46,0,{grain:.000030,gs:.012,cloud:.2,scr:.2,id:'fbf'}),ven:mat('#0b0c0b',.10,0,{id:'fbv',scr:.15}),azu:mat('#1d5fae',.36,0,{cloud:.15,id:'fba'}),ver:mat('#c9c321',.40,0,{cloud:.15,id:'fbg'}),rjo:mat('#c2231c',.36,0,{cloud:.15,id:'fbr'})};
const G_MFB=k=>[lathe([[0,.0004],[.0134*k,.0004],[.0134*k,.0026],[.0116*k,.0044],[.0112*k,.0150],[.0102*k,.0168],[0,.0168]],.0007,64,{mod:KN(26,.030),r0:.0110*k}).rotateX(Math.PI/2),lathe([[0,.0162],[.0092*k,.0162],[.0092*k,.0176],[.0084*k,.0182],[0,.0180]],.0004,44).rotateX(Math.PI/2),rbox(.0011,.0088*k,.0006,.0002,.01).translate(0,.0044*k,.0182)];
// mv: piezas que giran; i: la primera de cuatro (corriente, ajuste fino, tensión, interruptor)
function fuenteB(par,mv,i){const B=new Body(par),{W,H,D,y0}=FBK,O={B};B.push(MX(0,y0,0));
 B.add(rbox(W-.0010,H-.0010,D-.0130,.0026,.016,2),FBM.cha,MX(0,H/2,-(D+.0130)/2)).add(rbox(W,H,.0140,.0042,.014,3),FBM.fre,MX(0,H/2,-.0070));
 for(const s of[-1,1])for(const z of[-.028,-D+.030])B.add(cyl(.0085,-y0+.0001,.0010,.0010,24),M.gom,MX(s*(W/2-.018),0,z));
 for(const s of[-1,1])for(const z of[-.040,-D+.022])tornC(B,mul(MX(s*(W/2-.0004),.0130,z),AXX,new THREE.Matrix4().makeRotationX(s<0?Math.PI:0)),.0026,'cruz',M.nik,z*31);
 ranurasAt(B,W-.026,D-.060,5,(x,w,h)=>ranuras(x,w,h,2,3,9,3,3.0,13),'fbt',MX(0,H-.0005+.00018,-(D+.013)/2,-Math.PI/2));for(const s of[-1,1])ranurasAt(B,D-.070,.070,5,(x,w,h)=>ranuras(x,w,h,2,1,11,3,3.0,14),'fbs',MX(s*(W/2-.0005+.00016),H*.56,-(D+.013)/2,0,s*Math.PI/2));
 espaldaPH(B,W-.001,H-.001,D,.0420,.0380,['Fuente de alimentación','230 V ~  50/60 Hz','Salida  0-20 V  0-5 A','Fusible  T 2 A'],'fb');
 // frente
 B.add(rbox(.1360,.0390,.0022,.0010,.012),FBM.ven,MX(0,.1080,.0003));
 rotulo(B,W-.008,H-.008,10,(x,w,h)=>{const X=v=>w/2+v*1000,Y=v=>h-(v*1000-4);x.fillStyle=x.strokeStyle='#23262a';x.textBaseline='alphabetic';TXT(x,'FUENTE DE ALIMENTACIÓN',X(-.0660),Y(.1318),4.0,'left',700);TXT(x,'0-20 V   0-5 A',X(.0660),Y(.1318),3.2,'right',600);
  ['CORRIENTE','FINO','TENSIÓN'].forEach((t,j)=>TXT(x,t,X(FBK.kx[j]),Y(FBK.ky+.0208),3.2,'center',700));for(const j of[0,1,2])for(let q=0;q<=10;q++){const a=(-225+27*q)*DEG,r=[15.2,q%5?16.4:17.4];x.lineWidth=.3;x.beginPath();x.moveTo(X(FBK.kx[j])+r[0]*Math.cos(a),Y(FBK.ky)+r[0]*Math.sin(a));x.lineTo(X(FBK.kx[j])+r[1]*Math.cos(a),Y(FBK.ky)+r[1]*Math.sin(a));x.stroke()}
  x.lineWidth=.35;x.strokeStyle='#5a5a52';x.beginPath();x.roundRect(X(-.0665),Y(FBK.by+.0125),59,25,2.5);x.stroke();x.fillStyle='#23262a';['−','TIERRA','+'].forEach((t,j)=>TXT(x,t,X(FBK.bx[j]),Y(FBK.by+(j===1?.0142:.0138)),j===1?2.6:4.6,'center',700));TXT(x,'ENCENDIDO',X(FBK.px),Y(FBK.py+.0098),2.9,'center',700);TXT(x,'I / O',X(FBK.px-.0112),Y(FBK.py-.0010),2.8,'right',700)},'fbl',MX(0,H/2,.00022));
 const K=[mv.mt('#cfccc3',.44,0,{grain:.00001,gs:.02,cloud:.15}),mv.mt('#d6d8d9',.24,.92,{scr:.3,id:'c'}),mv.mt('#24272b',.45,0,{id:'l'})];FBK.kx.forEach((x,j)=>{const p=MX(x,y0+FBK.ky,.0002);B.pop();G_MFB(j===1?.90:1).forEach((g,q)=>mv.add(B,i+j,g,K[q],p,p));B.push(MX(0,y0,0))});
 B.add(rbox(.0150,.0150,.0020,.0010,.01),M.pla,MX(FBK.px,FBK.py,.0004));{const p=MX(FBK.px,y0+FBK.py,.0006);B.pop();mv.add(B,i+3,rbox(.0112,.0112,.0110,.0014,.008),K[0],mul(p,MX(0,0,.0020)),p);B.push(MX(0,y0,0))}
 FBK.bx.forEach((x,j)=>{const m=MX(x,FBK.by,0),c=[FBM.azu,FBM.ver,FBM.rjo][j];B.add(cyl(.0074,-.001,.0016,.0004,6),M.nik,mul(m,AZ)).add(lathe([[0,.0014],[.0062,.0014],[.0066,.0024],[.0066,.0128],[.0060,FBK.bz],[0,FBK.bz]],.0006,40,{mod:KN(20,.045),r0:.0064}),c,mul(m,AZ));sockAt(B,mul(m,MX(0,0,FBK.bz-.0004)),c)});
 B.pop();B.done();O.d=dispMesh(par,.1300,.0359,dispMat(FBD.t),MX(0,y0+.1080,.00160));O.d.userData.noFit=true;
 O.J=j=>MX(FBK.bx[j],y0+FBK.by,FBK.bz+.0010); // boca del borne j, con el eje z hacia fuera
 return O}

/* ----- polímetro de mano: funda de goma azul, frente gris claro, selector y cuatro bornes, apoyado en su pata. Origen: el centro del borde de abajo, en la mesa; la cara mira hacia +z y arriba ----- */
const PG={W:.0900,H:.1840,D:.0400,th:.46,jx:[-.0285,-.0095,.0095,.0285],jy:.0215,ky:.0800,ly:.1500};
const pgd=()=>new Disp(600,300,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bcc4a9');g.addColorStop(1,'#a9b295');x.fillStyle=g;x.fillRect(0,0,w,h);const [v,u]=s.split('|'),k=3.05;seg7Text(x,462-seg7W(v)*k,70,v,k,lcdInk,lcdOff);x.fillStyle=lcdInk;x.textBaseline='alphabetic';TXT(x,u,528,122,62,'center',700);x.lineWidth=3;x.strokeStyle=lcdInk;x.strokeRect(30,22,44,20);x.fillRect(74,28,5,8);for(let i=0;i<3;i++)x.fillRect(36+12*i,27,8,10)}),PGD=pgd();
const PGM={fun:mat('#1f4fb0',.55,0,{grain:.000050,gs:.010,cloud:.25,scr:.25,wear:.30,wcol:'#5b80c8',id:'pgf'}),car:mat('#d3d6d6',.44,0,{grain:.000020,gs:.012,cloud:.2,scr:.25,id:'pgc'}),sel:mat('#8f9599',.42,0,{grain:.00002,gs:.012,cloud:.2,scr:.3,id:'pgs'}),ama:mat('#e3b51f',.42,0,{cloud:.15,id:'pga'}),lcd:mat('#1b1d1f',.22,0,{scr:.2,id:'pgl'})};
const PGS=[['OFF','#23262a'],['1000','V⎓'],['200','V⎓'],['20','V⎓'],['2','V⎓'],['200m','V⎓'],['750','V∼'],['200','V∼'],['10A','A⎓'],['200m','A⎓'],['20m','A⎓'],['2m','A⎓'],['°C','T'],['hFE','T'],['200','Ω'],['2k','Ω'],['20k','Ω'],['200k','Ω'],['2M','Ω'],['20M','Ω']];
// role: qué mide, escrito bajo la pantalla; pos: posición del selector (índice de PGS)
function polimG(par,pos,id,PD=PGD){const {W,H,D,th}=PG,r=.0070,y0=r-r*Math.cos(th)+(D-r)*Math.sin(th)+.0002,T=mul(MX(0,y0,0),MX(0,0,0,-th)),B=new Body(par),O={B,T};B.push(T);
 const con=(e,rr)=>{const s=new THREE.Shape(),w=W/2-e,h=H-e;s.moveTo(-w+rr,e);s.lineTo(w-rr,e);s.quadraticCurveTo(w,e,w,e+rr);s.lineTo(w-.0016,.0760);s.lineTo(w-.0016,.1010);s.lineTo(w,.1200);s.lineTo(w,h-rr);s.quadraticCurveTo(w,h,w-rr,h);s.lineTo(-w+rr,h);s.quadraticCurveTo(-w,h,-w,h-rr);s.lineTo(-w,.1200);s.lineTo(-w+.0016,.1010);s.lineTo(-w+.0016,.0760);s.lineTo(-w,e+rr);s.quadraticCurveTo(-w,e,-w+rr,e);return s};
 {const b=.0060;B.add(crease(new THREE.ExtrudeGeometry(con(0,.0120),{depth:D-2*b,steps:4,bevelEnabled:true,bevelThickness:b,bevelSize:b*.8,bevelOffset:-b*.8,bevelSegments:4,curveSegments:8}),40),PGM.fun,MX(0,0,-D+b))}
 {const b=.0008,s=con(.0070,.0080);B.add(crease(new THREE.ExtrudeGeometry(s,{depth:.0030-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:8}),40),PGM.car,MX(0,0,-.0016+b))}
 for(const s of[-1,1])for(let i=0;i<6;i++)B.add(rbox(.0022,.0040,.0180,.0008,.01),PGM.fun,MX(s*(W/2-.0002),.0460+i*.0066,-D/2));
 B.add(rbox(.0660,.0360,.0024,.0012,.010),PGM.lcd,MX(0,PG.ly,.0011));
 // pulsadores, selector y bornes
 for(const [x,m] of[[-.0235,PGM.sel],[0,PGM.ama],[.0235,PGM.sel]])B.add(cyl(.0048,.0010,.0030,.0010,26),m,mul(MX(x,.1220,0),AZ));
 const an=pos*18*DEG;B.add(lathe([[0,.0012],[.0208,.0012],[.0208,.0030],[.0196,.0042],[.0190,.0046],[0,.0046]],.0008,56),PGM.sel,mul(MX(0,PG.ky,0),AZ)).add(rbox(.0098,.0372,.0086,.0030,.006,3),PGM.sel,mul(MX(0,PG.ky,.0080),MX(0,0,0,0,0,-an))).add(rbox(.0016,.0100,.0006,.0002,.01),M.wht,mul(MX(0,PG.ky,.0122),MX(0,0,0,0,0,-an),MX(0,.0120,0)));
 PG.jx.forEach((x,j)=>B.add(lathe([[.0072,.0008],[.0072,.0022],[.0064,.0030],[.0046,.0030],[.0046,.0016],[.0024,.0014],[.0024,-.0040]],.0004,30),j<2?PGM.ama:j===3?M.pla:M.red,mul(MX(x,PG.jy,0),AZ)).add(lathe([[.0024,.0004],[0,.0004]],.0001,16),M.blk2,mul(MX(x,PG.jy,0),AZ)));
 rotulo(B,.0740,.1680,11,(x,w,h)=>{const X=v=>w/2+v*1000,Y=v=>h-(v*1000-8);x.textBaseline='alphabetic';x.fillStyle='#1d2a55';TXT(x,'POLÍMETRO DIGITAL',X(0),Y(.1706),3.6,'center',700);x.fillStyle='#23272b';[['LUZ',-.0235],['RETENER',0],['MÁX',.0235]].forEach(([t,a])=>TXT(x,t,X(a),Y(.1290),2.3,'center',600));
  const col={'V⎓':'#1b3f8f','V∼':'#a3271d','A⎓':'#1d6b3a',T:'#7a4a10','Ω':'#23272b'};PGS.forEach(([t,g],i)=>{const a=i*18*DEG,s=Math.sin(a),c=-Math.cos(a),R=28.2;x.strokeStyle=x.fillStyle=col[g]||g;x.lineWidth=.35;x.beginPath();x.moveTo(X(0)+22.4*s,Y(PG.ky)+22.4*c);x.lineTo(X(0)+24.4*s,Y(PG.ky)+24.4*c);x.stroke();TXT(x,t,X(0)+R*s,Y(PG.ky)+R*c+1.0,t==='°C'?3.6:2.7,'center',700)});
  const G=[['V⎓',3],['V∼',6.5],['A⎓',9.5],['Ω',16.5]];for(const [t,i] of G){const a=i*18*DEG;x.fillStyle=col[t];TXT(x,t,X(0)+34*Math.sin(a),Y(PG.ky)-34*Math.cos(a)+1.4,3.8,'center',700)}
  x.fillStyle='#23272b';['10A','mA','V·Ω·°C','COM'].forEach((t,j)=>TXT(x,t,X(PG.jx[j]),Y(PG.jy+.0098),j===2?2.6:2.9,'center',700));x.strokeStyle='#a3271d';x.lineWidth=.3;x.beginPath();x.moveTo(X(.0128),Y(.0135));x.lineTo(X(.0252),Y(.0135));x.stroke();x.fillStyle='#a3271d';TXT(x,'máx. 600 V',X(.0190),Y(.0105),2.1,'center',600)},'pg'+id,MX(0,.0920,.00165));
 // tapa de la pila y tornillos, detrás
 for(const [x,y] of[[-.030,.020],[.030,.020],[0,.168]])tornC(B,mul(MX(x,y,-D),MX(0,0,0,0,Math.PI),AZ),.0024,'cruz',M.nik,x*40+y);B.pop();
 // pata: sale de la espalda y apoya en la mesa
 {const a=V3(0,.1180,-D-.0006).applyMatrix4(T),dz=.0320,b=V3(0,.0016,a.z-dz),v=b.clone().sub(a),L=v.length();v.normalize();const X=V3(1,0,0),m=new THREE.Matrix4().makeBasis(X,v.clone().negate(),V3().crossVectors(X,v.clone().negate())).setPosition(a.clone().add(b).multiplyScalar(.5));B.add(rbox(.0480,L,.0030,.0012,.014),PGM.fun,m).add(rbox(.0540,.0070,.0060,.0020,.01),PGM.fun,MX(0,a.y,a.z+.0006,-th))}
 B.done();O.d=dispMesh(par,.0560,.0280,dispMat(PD.t),mul(T,MX(0,PG.ly,.00245)));O.d.userData.noFit=true;O.J=j=>mul(T,MX(PG.jx[j],PG.jy,.0029));return O}

// botón redondo y hembrilla como los de phy.js y lib_b.js, con menos caras: para los frentes que llevan muchos
const G_BTL=[lathe([[.0062,0],[.0062,.0012],[.0052,.0012]],.0004,22,{fs:2}),lathe([[.0052,0],[.0052,.0062],[0,.0062]],.0009,22,{fs:3})],botonL=(B,m)=>B.add(G_BTL[0],M.gry,mul(m,AZ)).add(G_BTL[1],M.wht,mul(m,AZ)),
 G_SKL=lathe([[.0064,0],[.0062,.0009],[.0050,.0018],[.0021,.0018],[.0021,-.0010]],.0004,20,{fs:1}),G_HOL=lathe([[.0022,.0002],[0,.0002]],.0001,10),sockL=(B,m,mt)=>B.add(G_SKL,mt,mul(m,AZ)).add(G_HOL,M.blk2,mul(m,AZ)),
 G_LDL=lathe([[.0012,0],[.0012,.0012],[0,.0014]],.0004,10,{fs:1}),ledL=(B,m,mt)=>B.add(G_LDL,mt,mul(m,AZ));
/* ----- el trípode azul de phy.js (tripode), igual por fuera y con la tercera parte de caras ----- */
const G_BRL=(()=>{const g=rbox(.108,.0230,.0280,.0058,.018,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/.108+.5,k=1.04-.30*u+.42*Math.pow(1-u,7)+.16*Math.pow(u,9);p.setZ(i,p.getZ(i)*k);p.setY(i,p.getY(i)*(1-.10*u+.10*Math.pow(1-u,6)))}g.computeVertexNormals();return suave(g)})();
function tripodeL(B,x,z,a=0,L=.112){B.push(MX(x,0,z));B.add(lathe([[0,.0060],[.0270,.0060],[.0270,.0330],[.0250,.0350],[0,.0350]],.0024,40),MP.azu).add(ring(.0062,.0085,.0345,.0358,.0004,24),MP.azu);
 for(let i=0;i<3;i++){B.push(MX(0,0,0,0,a+i*2*Math.PI/3));B.add(G_BRL,MP.azu,MX(.0580,.0205,0)).add(lathe([[0,.0006],[.0155,.0006],[.0165,.0030],[.0165,.0330],[.0140,.0352],[0,.0352]],.0018,32),MP.azu,MX(L,0,0)).add(cyl(.0130,.0001,.0012,.0004,20),M.gom,MX(L,0,0));B.pop()}B.pop();return B}

/* ----- toma de corriente en el propio mueble, detrás de la mesa, y el cable de red que llega a ella ----- */
// [x, y]: el centro de las dos tomas. enchufeM(n) dibuja las tomas, con n clavijas puestas; redM(B, m, P, r, s): cable desde la entrada m del aparato, por los puntos P [x, z], hasta la toma de la izquierda (s = −1) o la de la derecha (s = 1)
const ENCH=[-.150,-.150];
function enchufeM(n=1){const B=new Body(SC),z=SCN.tbl.z0+.0280,[x,y]=ENCH,w=mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'}),q=(X,Z)=>MX(X,y,z-Z,0,Math.PI);for(const s of[-1,1]){const X=x+s*.0360;B.add(rbox(.0700,.0800,.0090,.0030,.01,3),w,q(X,.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),w,mul(q(X,.0088),AZ)).add(cyl(.0195,-.004,.0004,.0001,36),w,mul(q(X,.0088),AZ));if(s>0&&n<2)for(const a of[-1,1])B.add(cyl(.0024,0,.0004,.0001,14),M.blk2,mul(q(X+a*.0095,.0093),AZ)).add(rbox(.0050,.0030,.0020,.0004,.01),M.nik,mul(q(X,.0096),MX(0,a*.0185,0)))}
 for(const s of n>1?[-1,1]:[-1])B.add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(x+s*.0360,.0094),AZ)).add(cyl(.0055,0,.0200,.0012,20),M.pla,MX(x+s*.0360,y+.0120,z-.0200));B.done();ATRAS.push(B.g);return B}
const redM=(B,m,P,r=.0032,s=-1)=>{const z0=SCN.tbl.z0,xe=ENCH[0]+s*.0360,ye=ENCH[1]+.0300,ze=z0+.0080,e=(x,y,z)=>{const v=V3(x,y,z).applyMatrix4(m);return [v.x,v.y,v.z]};cableRed(B,m);cableAt(B,[e(0,0,.0380),e(0,-.0006,.0460),e(0,-.0300,.0560),...P.map(q=>[q[0],q[2]??r+.0002,q[1]]),[xe-.0010,.0010,z0-.0050],[xe,-.0200,z0-.0110],[xe,-.0700,z0-.0040],[xe,ye+.0240,ze],[xe,ye,ze],[xe,ye-.0100,ze]],M.cab,r)};

/* ----- metal torneado: surcos finos alrededor del eje y en la pared y en círculos en las caras, con el brillo estirado por ellos. to: color de las zonas empañadas; o.pie: se apoya en la mesa por y = 0, y ahí abajo refleja su propia sombra ----- */
const torneado=(id,col,ro,to,o={})=>{const T=TORN(o.ani||.075);return mat(col,ro,.96,Object.assign({id:'tor'+id,vhead:T.vhead,vert:T.vert,rad:T.rad+(o.pie?'radiance*=mix(.22,1.,smoothstep(0.,.0030,vOP.y))*mix(.74,1.,smoothstep(0.,.0180,vOP.y));':''),head:'varying vec3 vAx,vRd;'+(o.head||''),dust:.02,uniforms:o.uniforms||{},frag:`{vec3 n=normalize(vON);float r=length(vOP.xz),cara=step(.7,abs(n.y)),u=mix(vOP.y,r,cara),s1=texture2D(tN,vec2(u*46.,.31)).a,s2=texture2D(tN,vec2(u*17.,.77)).a,s3=texture2D(tN,vec2(u*170.,.12)).a,w=clamp((.00022/max(fwidth(u),1e-7)-.3)/1.2,0.,1.),w2=clamp((.0011/max(fwidth(u),1e-7)-.3)/1.2,0.,1.);
 vec4 a=tri(vOP*13.,n),b=tri(vOP*37.+.3,n);float ox=smoothstep(.46,.80,a.g*.75+b.g*.35);diffuseColor.rgb*=(.84+.24*s2+(s1-.5)*.30*w2+(s3-.5)*.24*w)*mix(vec3(1.),${to},ox*.75);
 roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.16+.10*ox+.16*b.b+(s2-.5)*.14,.09,.8);normal=bumpN(normal,-vViewPosition,((s3-.5)*w+(s1-.5)*1.6*w2)*.0000042);}`+(o.frag||'')},o.after?{after:o.after}:{}))};
