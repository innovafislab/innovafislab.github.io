/* ================= puente de medida de hilo, cápsulas y bobinas que se miden, y auriculares ================= */
// En las fotos del laboratorio no está esta práctica. El puente y los auriculares se han hecho con las del catálogo del que sale la ficha; lo demás (generador, caja de conexiones, cápsulas y bobinas) es lo que se ve en otras prácticas del laboratorio.
// Usa emo_apa.js, emo_caj.js, emo_rc.js y emo_his.js
/* ----- barrido: una sección cerrada llevada a lo largo de una línea. F: marcos {p, t, a, b, ka, kb} (a, a lo ancho; b = t × a, a lo grueso; ka, kb, escalas); S: sección, [u, v, normal en u, normal en v]…, en sentido antihorario ----- */
const barrido=(F,S,tapas=true)=>{const P=[],N=[],U=[],I=[],m=S.length,n=F.length,q=V3(),w=V3();let s=0;
 F.forEach((f,i)=>{if(i)s+=f.p.distanceTo(F[i-1].p);const ka=f.ka??1,kb=f.kb??1;for(let j=0;j<=m;j++){const [u,v,a,b]=S[j%m];q.copy(f.p).addScaledVector(f.a,u*ka).addScaledVector(f.b,v*kb);w.copy(f.a).multiplyScalar(a/ka).addScaledVector(f.b,b/kb).normalize();P.push(q.x,q.y,q.z);N.push(w.x,w.y,w.z);U.push(j/m,s)}});
 for(let i=0;i<n-1;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;I.push(a,a+1,b,b,a+1,b+1)}
 if(tapas)for(const e of[0,n-1]){const f=F[e],k=e?1:-1,c=P.length/3,ka=f.ka??1,kb=f.kb??1;P.push(f.p.x,f.p.y,f.p.z);N.push(f.t.x*k,f.t.y*k,f.t.z*k);U.push(.5,.5);for(let j=0;j<=m;j++){const [u,v]=S[j%m];q.copy(f.p).addScaledVector(f.a,u*ka).addScaledVector(f.b,v*kb);P.push(q.x,q.y,q.z);N.push(f.t.x*k,f.t.y*k,f.t.z*k);U.push(u,v)}for(let j=0;j<m;j++)e?I.push(c,c+1+j,c+2+j):I.push(c,c+2+j,c+1+j)}
 return geo(P,N,I,U)};
// marcos de una línea f(t), t de 0 a 1; A: hacia dónde queda lo ancho; e(t): [ka, kb]
const marcosL=(f,n,A,e)=>Array.from({length:n+1},(_,i)=>{const t=i/n,h=1e-4,p=f(t),T=f(Math.min(1,t+h)).sub(f(Math.max(0,t-h))).normalize(),a=(typeof A==='function'?A(t):A).clone();a.addScaledVector(T,-a.dot(T)).normalize();const [ka,kb]=e?e(t):[1,1];return {p,t:T,a,b:T.clone().cross(a),ka,kb}});
// sección rectangular de w × h con las esquinas redondeadas; circular, de radio r
const secR=(w,h,r,k=3)=>{const S=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([a,b,g])=>{for(let i=0;i<=k;i++){const q=(g+90*i/k)*DEG,c=Math.cos(q),s=Math.sin(q);S.push([a*(w/2-r)+r*c,b*(h/2-r)+r*s,c,s])}});return S},secC=(r,k=8)=>Array.from({length:k},(_,i)=>{const q=2*Math.PI*i/k,c=Math.cos(q),s=Math.sin(q);return [r*c,r*s,c,s]});
/* ================= el puente ================= */
// Marco: x, a lo largo del hilo, con el cero de la escala en −0,5 m; y = 0, la mesa; z, hacia delante
// L, D, h: perfil; zs, ws, hs: listón de la escala (centro, ancho, alto); zw: el hilo; xb: hembrillas de los extremos
const PH={L:1.1040,D:.1020,h:.0180,zs:.0095,ws:.0370,hs:.0070,zw:.0235,xb:[.5205,.5395]};PH.ys=PH.h+PH.hs;PH.yw=PH.ys+.0014;PH.zf=PH.zs+PH.ws/2;
const phGri=mat('#596b73',.46,.04,{grain:.000030,gs:.020,cloud:.18,scr:.34,wear:.16,wcol:'#8d9aa0',id:'phg'}),phCon=mat('#c2ab8d',.26,.90,{id:'phc',scr:.2}),phLis=mat('#1f2023',.50,0,{grain:.000020,gs:.02,cloud:.2,scr:.3,id:'phl',after:GRIS});
// escala de 0 a 100 cm: rayas cada milímetro, más largas cada 5 y cada 10; un número en cada centímetro, mayor en las decenas. p.y: milímetros desde el canto de delante
const phEsc=mat('#f1f0ea',.42,0,{grain:.000010,gs:.020,cloud:.12,scr:.16,id:'phe',uniforms:uD,head:GLSL_NUM,frag:`if(vON.y>.7){vec2 p=vec2((vOP.x+.5)*1000.,(${PH.zf.toFixed(4)}-vOP.z)*1000.),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),on=step(-.2,p.x)*step(p.x,1000.2)*step(.9,p.y);
 float t=tick(p.x,1.,max(.070,.28*px),px)*step(p.y,7.4)*clamp((1./px-1.3)/1.2,0.,1.);t=max(t,tick(p.x,5.,max(.080,.30*px),px)*step(p.y,9.0)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(p.x,10.,max(.100,.34*px),px)*step(p.y,10.6));t=max(t,tick(p.x,100.,max(.130,.36*px),px)*step(p.y,11.2));t*=on;
 float k=floor(p.x/10.+.5),X=p.x-10.*k,d=step(mod(k+.001,10.),.5),h=mix(2.7,3.7,d),y0=11.3;vec2 q=vec2(X/h,(p.y-y0)/h);float n=step(-.5,k)*step(k,100.5)*num(q,k,vec2(dFdx(p.x)/h,dFdx(p.y)/h),vec2(dFdy(p.x)/h,dFdy(p.y)/h))*clamp((h/px-3.)/3.,0.,1.);
 n=max(n,cm(vec2((p.x-3.0)/2.4,(p.y-11.3)/2.4))*clamp((2.4/px-3.)/3.,0.,1.));
 float I_=max(t,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.020,.022,.026),I_*.96);}`});
// o.cl: {i: [color, salida], d: …}: clavijas de los dos extremos del hilo
function puenteHilo(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{L,D,h,zs,ws,hs,zw,xb,ys,yw}=PH,z=D/2,A=(x,y,q)=>MX(x,y,q,-Math.PI/2);
 // perfil: chapa pintada, con los costados algo metidos hacia abajo; cuatro pies de goma
 {const P=[[-z+.0055,.0012],[-z+.0008,.0136],[-z+.0005,.0160],[-z+.0022,h]];for(const u of pasosE(-z+.0022,z-.0022,.0125).slice(1,-1))P.push([u,h]);P.push([z-.0022,h],[z-.0005,.0160],[z-.0008,.0136],[z-.0055,.0012]);B.add(tiraP(P,L,.0005,58),phGri)}
 for(const x of[-1,1])for(const q of[-1,1])B.add(cyl(.0062,0,.0014,.0003,18),M.gom,MX(x*(L/2-.045),0,q*(z-.0200)));
 // listón de la escala, con tres tornillos
 B.add(rbox(1.0070,hs-.0006,ws,.0004,.016,1),phLis,MX(0,h+(hs-.0006)/2,zs)).add(losaE(-.5034,.5034,-zs-ws/2+.0002,-zs+ws/2-.0002,.0095),phEsc,MX(0,ys,0)).add(tiraP([[-zs-ws/2+.0001,ys-.0007],[-zs-ws/2+.0002,ys],[-zs+ws/2-.0002,ys],[-zs+ws/2-.0001,ys-.0007]],1.0069,.0001,40).translate(0,-.00004,0),M.wht);
 for(const x of[-.4850,.0050,.4850])B.add(lathe([[0,-.0010],[.0030,-.0010],[.0030,.0002],[.0022,.0009],[0,.0011]],.0003,20),M.nik,MX(x,ys,zs-.0125)).add(rbox(.0042,.0003,.0007,.0001,.01,1),M.blk2,MX(x,ys+.00105,zs-.0125,0,x*9));
 // hilo, tensado entre los dos bornes
 B.add(new THREE.CylinderGeometry(.00026,.00026,1.0110,8,40,false).rotateZ(Math.PI/2),phCon,MX(0,yw,zw));
 for(const s of[-1,1]){
  // pletina de latón niquelado con sus dos hembrillas
  B.add(rbox(.0430,.0014,.0260,.0004,.012,1),M.nik,MX(s*.5282,h+.0007,zs+.0030));for(const x of xb)B.add(lathe([[.0021,.0012],[.0046,.0012],[.0046,.0030],[.0040,.0036],[.0021,.0036]],.0003,26,{cl:true}),M.nik,MX(s*x,h,zs)).add(cyl(.0021,.0020,.0030,.0001,14),M.blk2,MX(s*x,h,zs));
  // borne: taco con una ranura, y el tornillo que aprieta el hilo; su cara de dentro está justo en el cero (o en 100 cm)
  B.add(rbox(.0070,yw-h+.0030,.0090,.0007,.006,2),M.nik,MX(s*.5035,h+(yw-h+.0030)/2,zw)).add(lathe([[0,0],[.0036,0],[.0036,.0022],[.0030,.0030],[0,.0030]],.0004,24),M.nik,MX(s*.5038,yw+.0029,zw)).add(rbox(.0060,.0008,.0009,.0001,.01,1),M.blk2,MX(s*.5038,yw+.0057,zw,0,.5+s*.7))}
 rotulo(B,.0700,.0100,12,(x)=>{x.fillStyle='#e6eaeb';x.textBaseline='alphabetic';tx(x,'Puente de medida de hilo',1,5.0,4.2,'left',700);tx(x,'longitud 100 cm',1,9.0,2.9,'left',600)},'ph1',A(-L/2+.0460,h+.00012,-z+.0110));
 O.cl={};for(const [j,s] of[['i',-1],['d',1]]){const c=(o.cl||{})[j];if(c)O.cl[j]=clav(B,A(s*xb[c[2]??1],h+.0036,zs),c[0],c[1])}
 B.done();
 // punto de la escala a x milímetros del cero, en la mesa: O.en(x)
 O.en=(x,y=PH.ys,q=PH.zs)=>MX(x/1000-.5,y,q);O.cen=x=>hacia(O.W,x/1000-.5,ys+.010,zs);return O}
/* ----- cursor: marco negro con una ventana; dentro, una lámina transparente con la raya roja que marca la posición y la lengüeta que toca el hilo. Detrás, el borne del cable. Marco propio: la raya en x = 0; y = 0, la cara de la escala; z = 0, el centro del listón ----- */
const PC={w:.0330,d:.0450,y0:.0021,t:.0072,vx:.0125,v0:.0016,v1:.0178,zp:-.0110,yp:.0163};
const pcTra=mat('#e4efee',.08,0,{transparent:true,opacity:.16,depthWrite:false,nocast:true,id:'pct',order:6}),pcRoj=mat('#d3131a',.5,0,{nocast:true,id:'pcr'}),pcBro=mat('#c98f4e',.30,.92,{cloud:.25,scr:.2,id:'pcb'});
function cursorP(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{w,d,y0,t,vx,v0,v1,zp,yp}=PC,b=.0007;
 {const s=rrS(new THREE.Shape(),-w/2,-d/2,w/2,d/2,.0030);s.holes.push(rrS(new THREE.Path(),-vx-b,-v1-b,vx+b,-v0+b,.0012));B.add(plancha(s,t,b,.008,2).rotateX(-Math.PI/2),phLis,MX(0,y0,0))}
 // costados: abrazan el listón y tienen estrías para cogerlo
 for(const q of[-1,1]){B.add(rbox(w-.0030,.0100,.0030,.0009,.008,2),phLis,MX(0,y0-.0030,q*(PH.ws/2+.0019)));for(let i=-3;i<=3;i++)B.add(rbox(.0016,.0056,.0010,.0004,.01,1),phLis,MX(i*.0036,y0+.0034,q*(d/2+.0001)))}
 // lámina, raya y lengüeta de bronce
 B.add(rbox(2*vx+.0004,.0009,v1-v0+.0004,.0002,.012,1),pcTra,MX(0,y0+.0024,(v0+v1)/2)).add(rbox(.00018,.00010,v1-v0,.00003,.012,1),pcRoj,MX(0,y0+.0017,(v0+v1)/2));
 {const zc=PH.zw-PH.zs,s=new THREE.Shape();[[0,-.0002],[vx+.0004,-.0012],[vx+.0004,.0012]].forEach((q,i)=>s[i?'lineTo':'moveTo'](...q));s.closePath();const g=plancha(s,.0003,.0001,.004,1).rotateX(-Math.PI/2),p=g.attributes.position,yb=PH.yw-PH.ys+.00026;for(let i=0;i<p.count;i++){const u=Math.max(0,p.getX(i)/vx);p.setY(i,p.getY(i)+yb+(y0+.0006-yb)*u*u)}p.needsUpdate=true;g.computeVertexNormals();B.add(g,pcBro,MX(0,0,zc))}
 // borne
 B.add(lathe([[0,y0+t-.0006],[.0080,y0+t-.0006],[.0080,yp-.0022],[.0068,yp-.0006],[0,yp-.0006]],.0008,34),phLis,MX(0,0,zp)).add(lathe([[.0021,yp-.0010],[.0046,yp-.0010],[.0046,yp-.0001],[.0040,yp],[.0021,yp]],.0003,24,{cl:true}),M.nik,MX(0,0,zp)).add(cyl(.0021,yp-.0016,yp-.0008,.0001,14),M.blk2,MX(0,0,zp));
 B.done();
 // la clavija gira en su borne, según de dónde venga el cable. a: hacia dónde sale (0, hacia +x)
 const g=O.q=new THREE.Group();O.g.add(g);g.position.set(0,yp,zp);const Q=O.Q=new Cuerpo(g);O.e=clav(Q,MX(0,0,0,-Math.PI/2),o.c||'y',0);Q.done();
 O.gira=a=>{g.rotation.y=a};O.cab=()=>{const m=mul(O.W,MX(0,yp,zp,0,g.rotation.y));return {p:O.e.p.clone().applyMatrix4(m),d:O.e.d.clone().transformDirection(m),m:mul(m,O.e.m),c:O.e.c}};return O}
/* ================= cápsulas ================= */
// colores de las bandas: 0, negro; 1, marrón; 2, rojo; 4, amarillo; 5, verde; 7, violeta
const crRoj=mat('#a8221d',.40,0,{id:'crj'}),crVio=mat('#5b3a86',.40,0,{id:'crv2'}),crAmi=mat('#d9b81f',.40,0,{id:'crai'}),BAN={0:ME.neg,1:crMar,2:crRoj,4:crAmi,5:crVer,7:crVio};
// letra con subíndice x y un número: Rₓ 1. c, y: centro y línea base (mm)
const txSub=(x,l,n,c,y,h)=>{x.textBaseline='alphabetic';x.textAlign='left';const f=(s,q)=>{x.font=q+' '+s+'px '+FONT},a=(f(h,'italic 700'),x.measureText(l).width),b=(f(h*.68,'italic 700'),x.measureText('x').width),e=(f(h,'700'),x.measureText(n).width),g=h*.26;let u=c-(a+b+g+e)/2;f(h,'italic 700');x.fillText(l,u,y);u+=a;f(h*.68,'italic 700');x.fillText('x',u,y+h*.20);u+=b+g;f(h,'700');x.fillText(n,u,y)};
const capRot=(q,sim)=>(x,W,H)=>{x.save();x.translate(W/2,H/2);x.rotate(-Math.PI/2);x.textBaseline='alphabetic';if(q.i)txSub(x,q.l,String(q.i),0,3.4,10.2);else{sim(x,H,W);tx(x,q.t,0,q.l==='C'?-3.2:1.8,q.l==='C'?5.0:5.2,'center',700)}x.restore()};
// resistencia de carbón: q.b, las tres primeras bandas; q.t, lo que pone en la tapa (la conocida) o q.i, su número (las desconocidas, con la tapa blanca)
function resP(B,m,q){const h=.0325;B.push(m);capsula(B,.0186,.0342,h,capRot(q,(x,L)=>{x.lineWidth=1.4;x.strokeRect(-9.6,-5.2,19.2,10.4);x.beginPath();x.moveTo(-L/2+1.2,0);x.lineTo(-9.6,0);x.moveTo(9.6,0);x.lineTo(L/2-1.2,0);x.stroke()}),'rp'+(q.i||0),{blanca:!!q.i});
 const y=.0172,R=.0025,L=.0058;B.push(MX(0,y,0,Math.PI/2));B.add(lathe([[0,-L],[R*.80,-L],[R*1.12,-L+.0014],[R*1.12,-L+.0028],[R,-L+.0038],[R,L-.0038],[R*1.12,L-.0028],[R*1.12,L-.0014],[R*.80,L],[0,L]],.0007,22),crRes);
 for(const [z,mt,r] of[[L-.0021,BAN[q.b[0]],R*1.12],[.0014,BAN[q.b[1]],R],[-.0007,BAN[q.b[2]],R],[-L+.0021,crOro,R*1.12]])B.add(cyl(r+.00007,z-.00055,z+.00055,.00005,22),mt);B.pop();
 for(const s of[-1,1])B.add(tube([[0,.0070,s*CN6.zi],[0,.0125,s*(CN6.zi+.0009)],[0,.0164,s*(CN6.zi-.0002)],[0,y,s*(L+.0014)],[0,y,s*(L-.0010)]],.00036,20,6),M.nik);B.pop();return B}
// condensador de película, en su cajita de plástico claro, con el valor en código: q.k
const cpCaj=mat('#d9d4c4',.36,0,{grain:.000010,gs:.014,cloud:.2,id:'cpc'});
function capP(B,m,q){const h=.0325,y=.0168;B.push(m);capsula(B,.0186,.0342,h,capRot(q,(x,L)=>{x.lineWidth=1.5;x.beginPath();x.moveTo(-L/2+1.2,2.6);x.lineTo(-1.6,2.6);x.moveTo(1.6,2.6);x.lineTo(L/2-1.2,2.6);x.stroke();x.lineWidth=1.9;x.beginPath();x.moveTo(-1.6,-2.2);x.lineTo(-1.6,7.4);x.moveTo(1.6,-2.2);x.lineTo(1.6,7.4);x.stroke()}),'cp'+(q.i||0),{blanca:!!q.i});
 B.add(rbox(.0054,.0104,.0128,.0008,.006,2),cpCaj,MX(0,y+.0014,0));for(const s of[-1,1])rotulo(B,.0118,.0094,26,(x,W,H)=>{x.fillStyle='#22242a';x.textBaseline='alphabetic';tx(x,q.k,W/2,4.8,4.3,'center',700);tx(x,'250 V',W/2,8.3,2.3,'center',600)},'ck'+q.k,mul(MX(s*.00274,y+.0014,0,0,s*Math.PI/2),MX(0,0,0,0,0,s<0?Math.PI:0)));
 for(const s of[-1,1])B.add(tube([[0,.0070,s*CN6.zi],[0,.0100,s*(CN6.zi+.0002)],[0,.0112,s*(CN6.zi-.0016)],[0,.0114,s*.0062],[0,.0122,s*.0052],[0,.0136,s*.0050]],.00034,20,6),M.nik);B.pop();return B}
// una cápsula suelta, que va de la mesa a la caja y vuelve. Marco: el de capsula(), con el origen en la cara de la caja
function capSuelta(k,q){const O=apa(k);O.B=new Cuerpo(O.g);(q.l==='R'?resP:capP)(O.B,new THREE.Matrix4(),q);O.B.done();O.q=q;return O}
// tumbada en la mesa: la tapa mira a +z y se lee de izquierda a derecha; las patas quedan detrás
const TUMC=new THREE.Matrix4().makeBasis(V3(0,-1,0),V3(0,0,1),V3(-1,0,0)),capTum=(x,z,a)=>mul(MX(x,.0095,z,0,a),TUMC);
/* ================= bobinas sueltas, de pie en la mesa ================= */
// Marco: y, su eje; los bornes miran a +x. o.n: espiras; o.t: lo que pone en los chaflanes; o.i: número de la bobina desconocida (etiqueta blanca pegada encima); o.r: letrero de la de referencia
function bobinaS(k,o){const O=apa(k),B=O.B=new Cuerpo(O.g);B.push(MX(-HI.ex,.0006-HI.yc,0));bobH(B,1,o.n,o.t);B.pop();
 {const x=(HB.x1+HB.x2)/2+.0010,w=.0148,l=o.i?.0340:.0460,m=mul(MX(x,HI.ch+.00115,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(-1,0,0),V3(0,1,0)));B.add(rbox(w,.0003,l,.0001,.012,1),M.wht,MX(x,HI.ch+.00105,0));
  rotulo(B,l,w,14,(c,W,H)=>{c.fillStyle='#1b1e22';if(o.i)txSub(c,'L',String(o.i),W/2,11.0,10.0);else{c.textBaseline='alphabetic';tx(c,o.r[0],W/2,7.4,6.6,'center',700);tx(c,o.r[1],W/2,12.8,4.0,'center',600)}},'lb'+(o.i||0),mul(m,MX(0,0,.00012)))}
 B.done();O.H=HI.ch;
 // borne j (0, el de abajo; 1, el de arriba): el eje z sale de él
 O.j=j=>MX(HB.x3+.0051,HB.yb[j?2:0]+.0006,0,0,Math.PI/2);O.cen=()=>hacia(O.W,.02,.035,0);return O}
/* ================= auriculares ================= */
// Marco de los auriculares antes de apoyarlos: x, de un oído a otro; y, a lo ancho de la diadema; −z, hacia lo alto. Se apoyan en la mesa por los pernos de los estribos y por la diadema, que queda inclinada: yc, altura del eje de las copas; ta, inclinación
const AU={x0:.0036,R:.0430,xs:.0206,py:.0462,zf:-.0520,zb:-.0700,ax:.0765,az:.0700,yc:.0479,ta:.2270};
const auPie=mat('#17181a',.46,0,{id:'aup',grain:.000045,gs:.011,cloud:.30,scr:.16,after:GRIS}),auNeg=mat('#1a1b1d',.38,.04,{id:'aun',grain:.000014,gs:.02,cloud:.25,scr:.40,after:GRIS}),auTel=mat('#111214',.92,0,{id:'aut',grain:.000060,gs:.006}),auGri=mat('#8c9194',.36,.55,{id:'aug',grain:.000010,gs:.014,cloud:.22,scr:.34});
function auricularesA(B,m){const {x0,R,xs,py,zf,zb,ax,az,yc,ta}=AU;B.push(mul(m,MX(0,yc,0,-ta)));
 // diadema acolchada en cuatro gajos, y la tira de fuera
 const arco=(da,g=.10)=>t=>{const q=-g+t*(Math.PI+2*g);return V3((ax+da)*Math.cos(q),0,zb-(az+da)*Math.sin(q))},Y=V3(0,1,0),gajo=t=>{let k=1;for(const c of[.25,.5,.75])k-=.20*Math.exp(-Math.pow((t-c)/.011,2));const e=Math.min(t,1-t);return [.78+.22*sst(0,.10,e),k*(.62+.38*sst(0,.13,e))]};
 B.add(barrido(marcosL(arco(0),84,Y,gajo),secR(.0300,.0140,.0052,4)),auPie).add(barrido(marcosL(arco(.0080,.02),48,Y),secR(.0262,.0026,.0011,2)),auNeg);
 for(const s of[-1,1]){const C=MX(0,0,0,0,0,-s*Math.PI/2);
  // copa: almohadilla, rejilla de dentro y carcasa con su aro
  B.add(lathe([[.0186,x0+.0166],[.0196,x0+.0050],[.0236,x0+.0008],[.0310,x0],[.0380,x0+.0014],[.0424,x0+.0060],[R,x0+.0110],[.0416,x0+.0172]],.0034,64,{cl:true,fs:3}),auPie,C).add(lathe([[0,x0+.0128],[.0200,x0+.0128]],.0004,40),auTel,C)
   .add(lathe([[0,xs-.0010],[.0396,xs-.0010,.0003],[.0400,xs+.0004,.0003],[.0424,xs+.0010,.0007],[.0429,xs+.0090,.0036],[.0412,xs+.0188,.0046],[.0330,xs+.0240,.0040],[.0296,xs+.0240,.0005],[.0290,xs+.0226,.0004],[0,xs+.0226]],.0005,72,{fs:5}),auNeg,C).add(ring(.0262,.0288,xs+.0220,xs+.0234,.0004,56),auGri,C).add(lathe([[0,xs+.0230],[.0120,xs+.0230],[.0130,xs+.0224]],.0004,40),auNeg,C);
  // estribo: pletina que abraza la copa y sube hasta la diadema; sus dos pernos
  const lin=t=>{const q=(-94+188*t)*DEG,c=Math.max(0,Math.cos(q));return V3(s*(.0330+.0420*Math.pow(c,1.25)),py*Math.sin(q),zf*Math.cos(q))};
  B.add(barrido(marcosL(lin,64,V3(1,0,0),t=>[.80+.55*Math.pow(Math.sin(Math.PI*t),3),1]),secR(.0100,.0014,.0005,1)),auGri);for(const q of[-1,1])B.add(lathe([[0,.0408],[.0042,.0408],[.0042,py+.0006],[.0036,py+.0014],[0,py+.0014]],.0004,24),auGri,MX(s*.0330,0,0,q<0?Math.PI:0));
  // corredera del final de la diadema
  B.add(rbox(.0112,.0236,.0330,.0030,.010,3),auNeg,MX(s*(ax-.0006),0,zf-.0110,0,s*.03)).add(rbox(.0006,.0100,.0190,.0002,.01,1),auGri,MX(s*(ax+.0052),0,zf-.0110,0,s*.03))}
 // salida del cable, en la copa de la derecha
 B.add(lathe([[0,R-.0020],[.0046,R-.0020],[.0044,R+.0040],[.0030,R+.0130],[0,R+.0130]],.0006,20),auNeg,MX(xs+.0110,0,0,Math.PI/2));B.pop();
 const q=mul(m,MX(0,yc,0,-ta));return {p:hacia(q,xs+.0110,0,R+.0122),d:rumbo(q,0,0,1),c:'k'}}
/* ----- cable rizado: sigue la línea c (THREE.Curve, en la mesa, y = 0); entre s0 y s1 (metros) va enrollado en espiral, de radio R y paso p; el resto, tendido. alt(s): altura del eje donde no está enrollado ----- */
function rizado(c,r,R,p,s0,s1,alt){const L=c.getLength(),F=[],S=[],G=2.2*p;let s=0;while(s<L){S.push(s);s+=s>s0-G&&s<s1+G?p/15:.0045}S.push(L);const T=V3(),W=V3(),Y=V3(0,1,0),q=(s,o)=>{const u=cl(s/L,0,1),e=R*sst(s0-G,s0+G*.4,s)*(1-sst(s1-G*.4,s1+G,s)),th=2*Math.PI*(cl(s,s0-G,s1+G)-s0)/p;c.getPointAt(u,o);c.getTangentAt(u,T);T.y=0;T.normalize();W.crossVectors(T,Y);const h=e/R;o.y=(r+e+.0002)*Math.min(1,h*4)+Math.max(alt(s),r+.0002)*(1-Math.min(1,h*4));o.addScaledVector(Y,Math.cos(th)*e).addScaledVector(W,Math.sin(th)*e);return {n:V3().addScaledVector(Y,Math.cos(th)).addScaledVector(W,Math.sin(th))}};
 const a=V3(),b=V3();for(const s of S){const o=V3(),k=q(s,o);q(Math.max(0,s-3e-4),a);q(Math.min(L,s+3e-4),b);const t=b.clone().sub(a).normalize(),n=k.n;n.addScaledVector(t,-n.dot(t)).normalize();F.push({p:o,t,a:n,b:t.clone().cross(n)})}return barrido(F,secC(r,8))}
/* ----- adaptador de clavija de auriculares a dos de 4 mm: las dos clavijas, sus hilos, la funda en la que se juntan, el cable gris y el casquillo metálico; en él entra la clavija negra de los auriculares. Todo, en el marco de B. e1, e2: salidas de las dos clavijas; f: punto y rumbo de la funda; j: [x, z, giro] del casquillo, tumbado en la mesa con la boca hacia +x; via: por dónde baja el cable gris. Devuelve la salida del cable de los auriculares ----- */
const adSil=mat('#7d8387',.50,0,{grain:.000010,gs:.02,cloud:.25,dust:.03,id:'ads'});
function adaptadorA(B,e1,e2,f,j,via){const d=f.d.clone().normalize(),Q=(p,r)=>new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),r),V3(1,1,1)),w=V3().crossVectors(d,V3(0,1,0)).normalize();
 for(const [e,s,mt] of[[e1,-1,ME.cng],[e2,1,adSil]])cabo(B,e,{p:f.p.clone().addScaledVector(w,s*.0011),d:d.clone().negate(),c:'k'},[],{r:.0012,mt,k:.010,k2:.010,libre:true,kr:7});
 B.add(lathe([[0,-.0020],[.0026,-.0020],[.0032,-.0004],[.0032,.0150],[.0027,.0170],[0,.0170]],.0005,18),ME.ng,Q(f.p,d));
 const m=mul(MX(j[0],.0056,j[1],0,j[2]),AXX),a={p:f.p.clone().addScaledVector(d,.0160),d,c:'s'},z={p:hacia(m,0,.0006,0),d:rumbo(m,0,-1,0),c:'s'};cabo(B,a,z,via,{r:.0022,mt:adSil,k:.012,k2:.012});
 B.add(lathe([[0,-.0020],[.0028,-.0020],[.0034,.0010],[.0050,.0040],[.0053,.0060],[.0053,.0110],[.0047,.0118],[.0047,.0130],[.0053,.0138],[.0053,.0160],[.0047,.0168],[.0047,.0180],[.0053,.0188],[.0053,.0420],[.0048,.0428],[0,.0428]],.0004,34),M.nik,m)
  .add(lathe([[0,.0424],[.0044,.0424],[.0044,.0436],[.0054,.0446],[.0054,.0700],[.0048,.0740],[.0034,.0770],[.0030,.0860],[0,.0860]],.0006,30,{mod:KN(10,.035),r0:.0054}),auNeg,m);
 return {p:hacia(m,0,.0852,0),d:rumbo(m,0,1,0),c:'k'}}
