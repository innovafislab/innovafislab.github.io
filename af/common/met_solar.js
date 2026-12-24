/* ================= célula solar en su pie de barril, disco graduado, regla de un metro y luxómetro (prácticas de Meteorología y Clima) ================= */
// La célula, el pie y el disco, copiados de la foto del armario del laboratorio (19 oct 2026); la regla, de la del laboratorio; el luxómetro, de uno de material escolar. Sin marcas y a su tamaño, en metros. Usa phy.js, fino.js, emo_apa.js (hembrillas y clavijas) y met_piezas.js
const sf=v=>v.toFixed(4);
/* ----- pie de barril, de 64 × 55 mm, pintado de gris verdoso, con la ranura de abajo y el tornillo que aprieta la varilla. Eje: y ----- */
const SLM={pie:mat('#5d6b69',.50,.03,{grain:.00011,gs:.011,cloud:.26,scr:.30,wear:.55,wcol:'#98a4a1',id:'slb',frag:'{float a=max(abs(vOP.x)-.0132,vOP.y-.0080),p=max(fwidth(a),1e-5),k=clamp(.5-a/p,0.,1.)*step(.024,abs(vOP.z));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.010,.011,.012),k);roughnessFactor=mix(roughnessFactor,.95,k);}'}),
 pla:mat('#e6e6e0',.36,0,{grain:.000008,gs:.02,cloud:.18,scr:.24,dust:.05,id:'slp'}),neg:mat('#1b1c1e',.44,0,{grain:.00002,gs:.012,cloud:.2,scr:.2,id:'sln'}),
 dis:mat('#e4dcc4',.44,0,{cloud:.12,dust:.04,nocast:true,id:'sld'})};
const BAR={R:.0322,Rc:.0258,h:.0549,hc:.0418};
function barril(B){B.add(lathe([[0,.0003],[.0316,.0003],[.0322,.0010],[.0322,.0388],[.0304,.0410],[.0264,.0418],[.0258,.0424],[.0256,.0532],[.0246,.0549],[.0066,.0549],[.0066,.0360],[0,.0360]],.0011,96,{cell:.008}),SLM.pie);
 // tornillo de apriete, por detrás de la célula
 const m=mul(MX(0,.0478,0),MX(0,0,0,-Math.PI/2));B.add(cyl(.0030,.0240,.0330,.0004,18),M.nik,m).add(lathe([[0,.0312],[.0050,.0312],[.0086,.0322],[.0090,.0332],[.0090,.0410],[.0080,.0420],[0,.0420]],.0008,72,{mod:KN(18,.07),r0:.0080}),SLM.neg,m);return B}
/* ----- célula: cuatro de silicio policristalino, de 25 × 50 mm, en serie, detrás de una lámina transparente, sobre una placa blanca de 112 × 112 mm con su varilla de 10 mm. Origen: el eje de la varilla, en la mesa; la cara mira a +z. CEL.z: dónde quedan las células ----- */
const CEL={W:.112,y0:.1300,H:.112,z:.0092,a:.052,b0:.0345,b1:.0880,jx:.0460,jy:.0120};
const celT=(()=>{const K=COARSE?8:12,N=112*K,f=(x,W,H)=>{const X=v=>(v+56)*K,Y=v=>(112-v)*K;x.fillStyle='#ecece7';x.fillRect(0,0,W,H);
  // silicio: granos de tonos distintos, dedos finos y barras colectoras
  let sm=77;const r=()=>{sm=(sm*48271)%2147483647;return sm/2147483647},x0=-52,x1=52,y0=34.5,y1=88,g=4.6,nx=Math.ceil(104/g)+2,ny=Math.ceil(53.5/g)+2,P=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)P.push([(i-1+r())*g,(j-1+r())*g,r(),r()]);
  const q=4,w=104*q,h=Math.round(53.5*q),c=document.createElement('canvas');c.width=w;c.height=h;const u=c.getContext('2d'),I=u.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=i/q,b=j/q,ci=Math.floor(a/g)+1,cj=Math.floor(b/g)+1;let d=1e9,m=P[0];for(let v=-1;v<2;v++)for(let s=-1;s<2;s++){const n=P[Math.min(ny-1,Math.max(0,cj+v))*nx+Math.min(nx-1,Math.max(0,ci+s))],e=(n[0]-a)**2+(n[1]-b)**2;if(e<d){d=e;m=n}}const t=.90+.20*m[2],k=4*(j*w+i);I.data[k]=(37+5*m[3])*t;I.data[k+1]=(42+4*m[3])*t;I.data[k+2]=(51+3*(1-m[3]))*t;I.data[k+3]=255}u.putImageData(I,0,0);
  x.imageSmoothingEnabled=true;x.drawImage(c,X(x0),Y(y1),104*K,53.5*K);
  x.strokeStyle='rgba(176,183,190,.42)';x.lineWidth=.13*K;for(let i=0;i<4;i++){const a=x0+i*26.4;for(let s=1.15;s<24.6;s+=2.05){x.beginPath();x.moveTo(X(a+s),Y(y0+.6));x.lineTo(X(a+s),Y(y1-.6));x.stroke()}}
  x.fillStyle='#b4b7b5';for(let i=0;i<4;i++)x.fillRect(X(x0+i*26.4),Y(62.2),24.8*K,1.9*K); // barra del centro
  x.fillStyle='#c9cbc7';for(let i=1;i<4;i++)x.fillRect(X(x0+i*26.4-1.6),Y(y1),1.6*K,53.5*K);x.fillStyle='#9fa3a3';for(let i=1;i<4;i++)x.fillRect(X(x0+i*26.4-1.15),Y(i%2?y1-1:y1-27),.7*K,26*K);
  x.strokeStyle='rgba(120,124,124,.5)';x.lineWidth=.25*K;x.strokeRect(X(x0),Y(y1),104*K,53.5*K);
  const T=(t,a,b,s,al='center',c='#202326',p=700)=>{x.fillStyle=c;x.font=p+' '+s*K+'px '+FONT;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(t,X(a),Y(b))};
  T('BATERÍA SOLAR',-1.5,99.6,4.1,'right','#1a1c1e',800);T('4 CÉLULAS',1.5,99.6,3.7,'left','#4c5052',600);
  ['Silicio policristalino','Cuatro células en serie','de 25 mm × 50 mm'].forEach((t,i)=>T(t,-52,30-i*3.3,2.25,'left','#1f2326',700));['Tensión máx.: 2,3 V','Temperatura máx.: 100 °C'].forEach((t,i)=>T(t,52,30-i*3.3,2.25,'right','#1f2326',700));
  T('−',-34.6,10.2,5.4,'center','#1a1c1e',800);T('+',34.6,10.2,5.4,'center','#1a1c1e',800)},t=canvasTex(N,N,f);t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{f(t.image.getContext('2d'),N,N);t.needsUpdate=true});return t})();
SLM.cel=mat('#ffffff',.40,0,{map:celT,clearcoat:1,clearcoatRoughness:.045,cloud:.10,scr:.10,dust:.03,id:'slc'});
// O.g: gira sobre el eje. O.J: por dónde salen los cables de sus dos clavijas, en O.g. a: hacia dónde sale cada uno (grados, visto de frente)
function celulaS(par,o={}){const G=new THREE.Group();par.add(G);const B=new Body(G),O={g:G,B},C=CEL,y=C.y0;barril(B);B.add(cyl(.0050,.0365,y+.0180,.0004,30),MP.cro);
 B.add(rbox(C.W,C.H,.0050,.0011,.012,2),SLM.pla,MX(0,y+C.H/2,.0065)).add(panG(C.W-.0014,C.H-.0014,.010),SLM.cel,MX(0,y+C.H/2,.00906));
 // por detrás: el taco que recibe la varilla, las tuercas de las hembrillas y la placa
 B.add(rbox(.0240,.0320,.0130,.0016,.008,2),SLM.pla,MX(0,y+.0150,-.0024));for(const s of[-1,1])B.add(cyl(.0062,-.0002,.0032,.0004,6),M.nik,mul(MX(s*C.jx,y+C.jy,.0040),MX(0,0,0,-Math.PI/2))).add(cyl(.0036,.0030,.0066,.0004,18),M.nik,mul(MX(s*C.jx,y+C.jy,.0040),MX(0,0,0,-Math.PI/2)));
 placaC(B,.0560,.0230,['Batería solar','4 células en serie','2,3 V máx. · 100 °C máx.'],'slr',mul(MX(0,y+.0700,.00385),MX(0,0,0,0,Math.PI)));
 // tornillos: los dos de arriba sujetan la lámina transparente; el del centro, la varilla
 for(const s of[-1,1])tornC(B,mul(MX(s*.0482,y+.1030,.0091),AZ),.0026,'cruz',SLM.neg,s*.7);tornC(B,mul(MX(0,y+.0140,.0091),AZ),.0034,'ranura' in G_TOR?'ranura':'cruz',M.nik,.4);
 const a=o.a||[-78,-60];O.J=[['k',-1],['r',1]].map(([c,s],i)=>{const m=MX(s*C.jx,y+C.jy,.0091);hemb(B,m,c);return clav(B,mul(m,MX(0,0,.0022)),c,a[i])});B.done();return O}
/* ----- disco graduado, de 205 mm: blanco hueso, con grados, marcas largas cada 10° y las dos rectas que pasan por el centro. Los números van de 0 a 90 en cada cuarto; los 0, en x. Se apoya en la mesa y toma su luz, así que la sombra cae en él como en ella ----- */
const DIS={R:.1025,t:.0018};
function discoG(par){const G=new THREE.Group();par.add(G);const m=mat('#e9e1ca',.42,0,{cloud:.14,scr:.26,dust:.05,nocast:true,plane:'r',id:'sldt',uniforms:uD,head:GLSL_NUM+'float raya(float d,float h,float p){return clamp((h-d)/p+.5,0.,1.)-clamp((-h-d)/p+.5,0.,1.);}float ban(float r,float a,float b,float p){return clamp((r-a)/p+.5,0.,1.)*clamp((b-r)/p+.5,0.,1.);}',
  frag:'{vec2 p=vOP.xz*1000.,fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),r=length(p),th=atan(p.y,p.x)*57.29578,k=.0174533*r,t=0.;'+
   'float d1=abs(fract(th+.5)-.5)*k,d5=abs(fract(th/5.+.5)-.5)*5.*k,dt=abs(fract(th/10.+.5)-.5)*10.*k,dz=abs(fract(th/30.+.5)-.5)*30.*k;'+
   't=raya(d1,.075,px)*ban(r,95.2,99.2,px)*clamp((1.6/px-1.3)/1.2,0.,1.);t=max(t,raya(d5,.11,px)*ban(r,93.4,99.2,px));t=max(t,raya(dt,.18,px)*ban(r,79.,91.5,px));t=max(t,raya(dz,.55,px)*ban(r,79.,91.5,px));'+
   't=max(t,raya(abs(p.y),.13,px)*ban(r,2.5,91.5,px));t=max(t,raya(abs(p.x),.13,px)*ban(r,2.5,102.5,px));t=max(t,max(raya(abs(r-99.2),.10,px),raya(abs(r-93.),.05,px)*.6));'+
   // cifras: derechas para quien mira desde +z
   'float n=floor(th/10.+.5),a=n*.1745329,f=abs(mod(n*10.+90.,180.)-90.);vec2 e=vec2(cos(a),sin(a)),u=e.y>.02?-e:e,w=vec2(-u.y,u.x),q=p-e*72.5;t=max(t,num(vec2(dot(q,w)/5.2,dot(q,u)/5.2+.5),f)*clamp((5.2/px-3.)/3.,0.,1.));'+
   'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.020,.017,.014),t*.93);diffuseColor.rgb*=1.-.16*smoothstep(100.6,102.5,r);}'}),
  q=new THREE.Mesh(new THREE.CircleGeometry(DIS.R-.0004,128).rotateX(-Math.PI/2).translate(0,DIS.t,0),m);q.userData={noFis:true};q.renderOrder=0;G.add(q);
 const B=new Body(G);B.add(ring(DIS.R-.0016,DIS.R,.0002,DIS.t,.0004,128),SLM.dis);B.done();
 // sombra de contacto: el disco solo levanta dos milímetros
 const s=new THREE.Mesh(new THREE.RingGeometry(DIS.R-.001,DIS.R+.0042,128,1).rotateX(-Math.PI/2).translate(0,.0004,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,vertexShader:'varying float r;void main(){r=length(position.xz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float r;void main(){float x=1.-clamp((r-'+sf(DIS.R)+')/.0042,0.,1.);gl_FragColor=vec4(0.,.01,.03,.30*x*x);}'}));s.userData.noFit=s.userData.noFis=true;s.raycast=()=>{};s.renderOrder=0;G.add(s);
 return {g:G,B,q}}
/* ----- regla de un metro del laboratorio: plástico blanco de 40 × 7 mm, con un canto en bisel, que es el de los milímetros. Origen: el cero, en ese canto; x, a lo largo; el cuerpo queda en z < 0, y sus números se leen desde +z ----- */
function reglaUM(par){const B=new Body(par);B.add(extR([[-40,0],[0,0],[0,2.2],[-6.6,7],[-40,7]],1.0080,.0005,1).translate(0,0,-.0040).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(1,0,0))),mat('#ecebe5',.32,0,{cloud:.12,scr:.30,dust:.05,id:'slg',uniforms:uD,head:GLSL_NUM,
 frag:'{vec3 n=normalize(vON);vec2 p=vec2(vOP.x,-vOP.z)*1000.;if(n.y<.3)diffuseColor.rgb*=vec3(.86,.87,.88);else{vec2 fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),x=p.x,t=tick(x,1.,.10,px)*step(p.y,5.4)*clamp((1./px-1.2)/1.2,0.,1.);t=max(t,tick(x,5.,.12,px)*step(p.y,7.4)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(x,10.,.16,px)*step(p.y,10.)*clamp((10./px-1.6)/1.4,0.,1.));t=max(t,tick(x,100.,.24,px)*step(p.y,16.));t*=step(-.3,x)*step(x,1000.3);'+
  'float k=floor(x/10.+.5),c=mod(k,10.),n1=step(.5,c)*step(-.5,k)*step(k,99.5)*num(vec2((x-10.*k)/4.4,(p.y-11.2)/4.4),10.*k)*clamp((4.4/px-3.)/3.,0.,1.),h=floor(x/100.+.5),n2=step(-.5,h)*step(h,9.5)*num(vec2((x-100.*h)/7.6,(p.y-18.6)/7.6),100.*h)*clamp((7.6/px-3.)/3.,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),max(t,max(n1,n2)));}}'}));
 rotulo(B,.0100,.0060,20,(x,w,h)=>{x.fillStyle='#17191c';x.textAlign='center';x.textBaseline='middle';x.font='600 4.6px '+FONT;x.fillText('mm',w/2,h/2)},'rgm',MX(.0145,.00712,-.0230,-Math.PI/2));B.done();return B}
/* ----- luxómetro: caja marfil de 200 × 72 × 30 mm con pantalla de cristal líquido, cinco teclas y conector arriba; sensor aparte, negro, de 82 × 55 × 22 mm, con su difusor blanco. Origen: su centro, en la mesa; −z, el lado del conector -----
   O.lee(E): iluminancia en lux que llega al sensor; O.u: 'lx' o 'fc'; O.on; O.ret: lectura retenida. Cambia de alcance solo: hasta 1999, de uno en uno; hasta 19 990, de diez en diez; por encima, un 1 a la izquierda */
const FCLX=10.7639,LXM={ca:mat('#d9d5c6',.50,0,{grain:.000050,gs:.014,cloud:.20,scr:.24,wear:.2,wcol:'#efece2',id:'lxc',frag:'{float a=abs(vOP.z+.0705)-.00035,k=clamp(.5-a/max(fwidth(vOP.z),1e-5),0.,1.);diffuseColor.rgb*=1.-.72*k;}'}),az:mat('#27479c',.40,0,{grain:.00001,gs:.02,cloud:.2,scr:.16,id:'lxa'}),
 taz:mat('#4d82b8',.55,0,{grain:.00002,gs:.012,cloud:.2,id:'lxt'}),tgr:mat('#5d6366',.58,0,{grain:.00002,gs:.012,cloud:.2,id:'lxg'}),sen:mat('#1d1e20',.50,0,{grain:.000070,gs:.010,cloud:.2,scr:.22,id:'lxs'}),hun:mat('#0c0d0e',.62,0,{cloud:.2,id:'lxh'}),dif:mat('#f1f1ec',.52,0,{cloud:.08,dust:.02,id:'lxd'})};
const lxTxt=(E,u)=>{const v=u==='fc'?E/FCLX:E;if(u==='fc')return v<=186?(Math.round(v*10)/10).toFixed(1):v<=1860?String(Math.round(v)):'1   ';return v<1999.5?String(Math.round(v)):v<=19990?String(Math.round(v/10)*10):'1    '};
const lxLCD=()=>new Disp(720,540,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8a957f');g.addColorStop(.14,'#98a28b');g.addColorStop(1,'#a0aa93');x.fillStyle=g;x.fillRect(0,0,w,h);const off=s==='off',[t,u,r]=off?['','','']:s.split('|'),k=4.1,D=off?[]:t.replace('.','').split(''),n=5;while(D.length<n)D.unshift(' ');const dp=off?-1:t.indexOf('.')<0?-1:n-(t.length-1-t.indexOf('.'))-1;
  x.save();x.translate(-14,0);for(let i=0;i<n;i++){x.save();x.translate(26+i*140,150);x.scale(k*.98,k*1.10);seg7(x,0,0,D[i],lcdInk,'rgba(26,35,32,.045)');x.restore()}if(dp>=0){x.fillStyle=lcdInk;x.beginPath();x.arc(26+dp*140+131,150+52*k*1.10+2,11,0,7);x.fill()}x.restore();
  if(off)return;x.fillStyle=lcdInk;x.textBaseline='alphabetic';x.font='800 84px '+FONT;x.textAlign='right';x.fillText(u==='fc'?'fc':'lx',w-34,h-40);if(r){x.font='700 56px '+FONT;x.textAlign='left';x.fillText('RETENIDA',34,92)}});
function luxometro(k){const O=apa(k),B=new Body(O.g),L=lxLCD(),F=MX(0,0,0,-Math.PI/2),yt=.0300;Object.assign(O,{B,L,u:'lx',on:true,ret:false});O.B=B;
 const con=redon([[-30.5,-100],[30.5,-100],[33,-34],[36,40],[36,100],[-36,100],[-36,40],[-33,-34]],[10,10,30,30,6,6,30,30],6);B.add(extR(con,.0296,.0052,4),LXM.ca,mul(MX(0,.0004,0),F));for(const [a,b] of[[-22,86],[22,86],[-20,-86],[20,-86]])B.add(cyl(.0042,0,.0010,.0003,18),M.gom,MX(a/1000,0,b/1000));
 // pantalla con su marco azul
 {const s=new THREE.Shape(redon([[-28,17],[28,17],[28,64],[-28,64]],4).map(p=>new THREE.Vector2(mm(p[0]),mm(p[1]))));s.holes.push(new THREE.Path(redon([[-23.6,21.4],[23.6,21.4],[23.6,59.6],[-23.6,59.6]],2).map(p=>new THREE.Vector2(mm(p[0]),mm(p[1])))));B.add(crease(new THREE.ExtrudeGeometry(s,{depth:.0010,bevelEnabled:true,bevelThickness:.0006,bevelSize:.0006,bevelOffset:-.0006,bevelSegments:2}).translate(0,0,0),40),LXM.az,mul(MX(0,yt-.0008,0),F))}
 const pm=mat('#ffffff',.30,0,{map:L.t,clearcoat:1,clearcoatRoughness:.05,nocast:true,dust:.03,id:'lxl'});B.add(new THREE.PlaneGeometry(.0474,.0384),pm,mul(MX(0,yt+.0002,-.0405),F));
 // rótulos
 rotulo(B,.0660,.0780,14,(x,w,h)=>{const T=(t,a,b,s,c='#2b3135',p=700)=>{x.fillStyle=c;x.font=p+' '+s+'px '+FONT;x.textAlign='center';x.textBaseline='alphabetic';x.fillText(t,w/2+a,b)};x.strokeStyle='#8d8f86';x.lineWidth=.35;x.beginPath();x.roundRect?x.roundRect(5.5,20.5,w-11,44,4):x.rect(5.5,20.5,w-11,44);x.stroke();T('FOTÓMETRO DIGITAL',0,46.8,4.0,'#30484d',800);T('Alcances: 2000 y 20 000 lx',0,52.4,2.7,'#3c4a4e',600);x.fillStyle='#3f5557';x.beginPath();x.moveTo(9,58.6);x.quadraticCurveTo(w/2,55.2,w-9,58.6);x.lineTo(w-9,61.8);x.quadraticCurveTo(w/2,58.6,9,61.8);x.closePath();x.fill()},'lxr',mul(MX(0,yt+.00012,.0240),F));
 // teclas: cada una en su grupo, para que se hunda
 O.T={};const tec=(id,a,b,w,h,r,mt,t)=>{const g0=new THREE.Group(),g=new THREE.Group();O.g.add(g0);g0.position.set(a/1000,yt-.0006,-b/1000);g0.add(g);const q=new Body(g),oval=r<0,C=oval?Array.from({length:36},(_,i)=>[w/2*Math.cos(i/18*Math.PI),h/2*Math.sin(i/18*Math.PI)]):redon([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],r);q.add(extR(C,.0026,.0007,2),mt,F);rotulo(q,mm(w),mm(h),24,(x,W,H)=>{x.fillStyle='#f3f4f1';x.font='700 '+t[1]+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(t[0],W/2,H/2+.1)},'lx'+id,mul(MX(0,.00268,0),F));q.done();O.T[id]={g,B:q,t:0}};
 tec('on',-18.6,6.4,14,9,1.6,LXM.taz,['ENC.',3.2]);tec('off',0,6.4,14,9,1.6,LXM.tgr,['APAG.',3.0]);tec('ret',18.6,6.4,14,9,1.6,LXM.tgr,['RET.',3.2]);tec('lx',-14,-10.6,15.5,10.5,-1,LXM.tgr,['lx',4.4]);tec('fc',14,-10.6,15.5,10.5,-1,LXM.tgr,['fc',4.4]);
 // conector, con su manguito
 {const m=MX(-.0130,.0150,-.0990,-Math.PI/2);B.add(lathe([[0,-.0010],[.0066,-.0010],[.0066,.0015],[.0076,.0022],[.0078,.0190],[.0070,.0235],[0,.0235]],.0010,34),LXM.sen,m);for(let i=0;i<5;i++)B.add(ring(.0022,.0046-.0004*i,.0235+.0034*i,.0259+.0034*i,.0005,24),LXM.sen,m);B.add(cyl(.0030,.0230,.0410,.0006,20),LXM.sen,m);O.sal0={p:hacia(m,0,.0408,0),d:rumbo(m,0,1,0),c:'k'}}
 // espalda: tapa de la pila y placa
 placaC(B,.0420,.0260,['Fotómetro digital','lux y pies-candela','Pila 9 V'],'lxp',mul(MX(0,.00025,.0350),MX(0,0,0,Math.PI/2)));B.done();
 O.paso=dt=>{let q=false;for(const t of Object.values(O.T)){const y=t.t>0?-.0010:0;t.t=Math.max(0,t.t-dt);if(t.g.position.y!==y){t.g.position.y=y;q=true}}return q||Object.values(O.T).some(t=>t.t>0)};
 let t0=0,ul=null,vl=0;O.lee=E=>{vl=E;const n=performance.now();if(!O.on)return L.set('off');if(O.ret&&ul)return L.set(ul+'|r');if(n-t0<420&&L.s&&L.s!=='off'&&!O.ya)return false;O.ya=false;t0=n;ul=lxTxt(E,O.u)+'|'+O.u;return L.set(ul+'|')};O.val=()=>vl;
 // sensor. O.S.g: tumbado, con el difusor hacia arriba (y); el cable sale por −x
 {const g=new THREE.Group();SC.add(g);const q=new Body(g),S=O.S={g,B:q};q.add(extR(redon([[-41,-27.5],[41,-27.5],[41,27.5],[-41,27.5]],[7,7,7,7],5),.0205,.0030,3),LXM.sen,F);q.add(extR(redon([[-41.07,-27.57],[41.07,-27.57],[41.07,27.57],[-41.07,27.57]],[7,7,7,7],5),.0007,.0001,1),LXM.hun,mul(MX(0,.0076,0),F));
  q.add(ring(.0178,.0222,.0190,.0232,.0010,64),LXM.sen,MX(.0125,0,0)).add(lathe([[.0180,.0226],[.0150,.0212],[.0104,.0207],[0,.0207]],.0004,56),LXM.hun,MX(.0125,0,0)).add(new THREE.SphereGeometry(.0099,48,16,0,Math.PI*2,0,1.2514).translate(0,.0175,0),LXM.dif,MX(.0125,0,0));
  for(let i=0;i<5;i++)q.add(rbox(.0012,.0006,.0200,.0002,.01),LXM.hun,MX(-.0240-.0032*i,.0206,0));q.add(lathe([[0,0],[.0044,0],[.0040,.0060],[.0026,.0130],[0,.0130]],.0006,24),LXM.sen,mul(MX(-.0405,.0100,0),MX(0,0,0,0,0,Math.PI/2)));q.done();S.sal={p:V3(-.0530,.0100,0),d:V3(-1,0,0),c:'k'};S.dom=V3(.0125,.0268,0)}
 return O}
// llave de una tecla: se hunde un momento
const lxPulsa=(O,id)=>{O.T[id].t=.14};
