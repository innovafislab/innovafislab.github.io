/* ================= medidas y valores del montaje ================= */
// Los aparatos del laboratorio de la URJC, medidos en sus fotos: el péndulo de Pohl, con su freno magnético y su motor, en una tabla de haya; la fuente universal, el rectificador, el amperímetro y el cronómetro. Conectados como dice la ficha.
// En el péndulo las medidas van en milímetros desde el eje de la rueda: x, a la derecha; y, hacia arriba; z, hacia delante. El plano z = 0 es el de la rueda y el aro. DV: una división de la escala; HB: del eje a la cara de arriba de la tabla, que queda en y = YT; YA: altura del eje sobre la mesa
const HP=COD.q('mec-pohl','Y14Wpgi+jxlt5MMTO8ORjcZ9oz7ipMyTn0vPVwh74e/QnqMMaLNpqB2hvwKIwtZsHxEuCPdgxAyTqAlubGHxzsUMoqt2mi9S4JIHWFsfrpzMMt0RJfx0MJyygmx0OLiwqxXhVbE='),DV=7.2*DEG,HB=128,YT=-HB,YA=mm(HB+20)+.0015;
const PEN=new THREE.Group();SC.add(PEN);const EJ=new THREE.Group();PEN.add(EJ);EJ.position.y=YA;
/* ----- materiales ----- */
const MH={ivo:mat('#d3d0c5',.42,.02,{grain:.000030,gs:.018,cloud:.20,scr:.28,dust:.05,id:'phi'}),
 neg:mat('#1b1b1d',.42,.05,{grain:.00003,gs:.016,cloud:.24,scr:.32,wear:.30,wcol:'#5b5d60',dust:.05,id:'phn'}),
 // la rueda: cobre pintado de un barniz mate, con el canto a la vista
 cob:mat('#7e5445',.50,.10,{cloud:.30,scr:.34,dust:.04,id:'phc',frag:'{vec4 a=tri(vOP*3.1,normalize(vON)),b=tri(vOP*11.,normalize(vON));diffuseColor.rgb*=mix(vec3(.90,.88,.86),vec3(1.06,1.05,1.04),smoothstep(.25,.75,a.g*.65+b.r*.35));float c=smoothstep(.75,.55,abs(normalize(vON).z));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.255,.150),c);metalnessFactor=mix(metalnessFactor,.80,c);roughnessFactor=mix(roughnessFactor,.34,c);}'}),
 bla:mat('#efece3',.40,0,{cloud:.15,scr:.30,dust:.03,id:'phb'}),
 cin:mat('#ae8856',.44,0,{grain:.000040,gs:.010,cloud:.35,scr:.20,dust:.04,id:'phw',frag:'{float s=abs(fract(vOP.z*620.+.004*vOP.x)-.5);diffuseColor.rgb*=1.-.05*smoothstep(.36,.5,s);vec4 a=tri(vOP*6.,normalize(vON));diffuseColor.rgb*=.90+.20*a.g;}'}), // las bobinas, forradas de cinta
 bak:mat('#5f3425',.36,0,{grain:.00001,gs:.02,cloud:.30,scr:.3,id:'phk'}),
 // la caja del motor: plástico crema, con cinco ranuras que bajan de la tapa al costado izquierdo
 caj:mat('#c9c2b6',.46,0,{grain:.000045,gs:.016,cloud:.18,scr:.28,dust:.05,id:'phj',frag:`{vec3 n=abs(normalize(vON)),p=vOP*1000.;bool a=vON.y>.7&&p.x<200.&&p.y>-72.,b=vON.x<-.7;if(a||b){float q=(p.z+30.)/9.5,k=floor(q+.5);if(k>-.5&&k<4.5){float d=(q-k)*9.5,xe=198.-abs(d)*abs(d)*.9,h=1.55,w=max(fwidth(p.z),.02),m=smoothstep(h+w,h-w,abs(d))*(a?smoothstep(xe+.4,xe-.4,p.x):1.),e=smoothstep(h-1.0,h-.1,abs(d))*m;normal=normalize(normal+mat3(viewMatrix)*vec3(0.,0.,-sign(d)*.75*e));diffuseColor.rgb*=1.-.42*m;IR.rgb*=1.-.40*m;}}}`}),
 tap:mat('#8d99a3',.36,.55,{cloud:.20,scr:.45,dust:.04,id:'pht'}),mue:null};
// el aro: pintura negra con la escala grabada; la escala se dibuja en el sombreador para que se lea con cualquier aumento
// uWf: coseno y seno de un ángulo: en el recuadro que gira con la flecha, las cifras se enderezan lo mismo para que se lean derechas
const uWf={value:new THREE.Vector2(1,0)},ARO_T=typeof TIN!=='undefined';
MH.aro=mat('#19191b',.56,.03,{grain:.00003,gs:.014,cloud:.22,scr:.26,dust:.05,id:'phr',uniforms:Object.assign({uWf},uD),head:'uniform vec2 uWf;'+GLSL_NUM+(ARO_T?TIN:''),frag:ARO_T?`if(vON.z>.7){vec2 p=vOP.xy*1000.,ax=dFdx(p),ay=dFdy(p);float r=length(p),d=atan(p.x,p.y)*57.29578,k=.01745329*r,u=d/7.2,I=0.;
 if(r<129.&&abs(u)<20.6){vec2 er=p/max(r,1.),et=vec2(er.y,-er.x);float pr=max(length(vec2(dot(er,ax),dot(er,ay))),1e-4),pt=max(length(vec2(dot(et,ax),dot(et,ay))),1e-4),m=step(abs(u),20.05);
  I=m*rayT(d*k,1.44*k,.19,pt)*bor(r-111.7,pr)*bor(115.4-r,pr);I=max(I,m*rayT(d*k,7.2*k,.26,pt)*bor(r-111.7,pr)*bor(118.4-r,pr));I=min(1.,I*(1.5-.5*I));
  float n=floor(abs(u)+.5),a=sign(u)*n*.1256637,s=sin(a),c=cos(a);mat2 w=isOrthographic?mat2(uWf.x,uWf.y,-uWf.y,uWf.x):mat2(1.,0.,0.,1.);vec2 v=abs(w*vec2(s,c)),q=w*(p-(119.0+v.x*(n>9.5?3.6:1.9)+v.y*2.7)*vec2(s,c));
  I=max(I,m*cifT(vec2(q.x/5.2,q.y/5.2+.5),n,w*ax/5.2,w*ay/5.2));}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.82,.80),I);roughnessFactor=mix(roughnessFactor,.50,I);}`:`if(vON.z>.7){vec2 p=(vOP.xy)*1000.;float r=length(p),px=max(length(fwidth(p))*.71,1e-4),d=atan(p.x,p.y)*57.29578,k=.01745329*r,u=d/7.2,I=0.;
 if(r<127.5&&abs(u)<20.6){float m=step(abs(u),20.05),f=clamp((1.44*k/px-1.6)/1.4,0.,1.);I=m*tick(d*k,1.44*k,.17,px)*clamp((r-111.7)/px+.5,0.,1.)*clamp((115.4-r)/px+.5,0.,1.)*f;I=max(I,m*tick(d*k,7.2*k,.20,px)*clamp((r-111.7)/px+.5,0.,1.)*clamp((118.4-r)/px+.5,0.,1.));
 float n=floor(abs(u)+.5),a=sign(u)*n*.1256637,s=sin(a),c=cos(a),rc=119.0+abs(s)*(n>9.5?3.2:1.6)+abs(c)*2.4;vec2 q=p-rc*vec2(s,c);I=max(I,num(vec2(q.x/4.6,q.y/4.6+.5),n)*clamp((4.6/px-2.6)/2.6,0.,1.));}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.78,.76),I);roughnessFactor=mix(roughnessFactor,.50,I);}`});
/* ----- piezas propias ----- */
const tuercaP=(r,h)=>cyl(r,0,h,.0004,6);
// muelle espiral en el plano de la rueda, de ri a ro (mm), con n vueltas y w de ancho, centrado en z. El extremo de dentro gira con la rueda y el de fuera, con el balancín: set(fi, al), los dos ángulos en el sentido de las agujas (rad). Su largo no cambia
function muelleP(par,o){const g=new THREE.Group();par.add(g);g.position.z=mm(o.z);const B=new Body(g),uFi={value:0},uAl={value:0},ri=mm(o.ri),ro=mm(o.ro),W0=o.n*2*Math.PI,H=mm(o.w),e=.00026,N=220,mt=MH.mue=mat('#35302c',.28,.58,{cloud:.35,scr:.45,dust:.05,uv:true,id:'phe',uniforms:{uFi,uAl},vhead:'uniform float uFi,uAl;',
  vert:`{float W=${W0.toFixed(4)}+uFi,s=uv.x,q=${(ro-ri).toFixed(5)}/(${(W0*(ri+ro)/2).toFixed(6)}/W-${ri.toFixed(5)})-1.,a=1.5707963-uAl-(1.-s)*W,r=${ri.toFixed(5)}+${(ro-ri).toFixed(5)}*pow(max(s,1e-5),q);vec3 n=vec3(cos(a),sin(a),0.);transformed=n*(r+(uv.y-.5)*${(2*e).toFixed(6)})+vec3(0.,0.,position.z);if(abs(normal.z)<.5)vNormal=normalize(normalMatrix*(uv.y>.5?n:-n));}`,
  frag:'{vec4 a=texture2D(tN,vec2(vUU.x*7.,vOP.z*30.)),b=texture2D(tN,vec2(vUU.x*2.3,.31));diffuseColor.rgb*=mix(vec3(.80,.80,.84),vec3(1.35,1.16,.98),smoothstep(.35,.70,b.g))*(.85+.30*a.g);roughnessFactor*=.8+.4*a.r;if(abs(vON.z)>.5){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.23,.22),.5);roughnessFactor=.34;}}'});
 const P=[],Q=[],I=[],U=[],pt=s=>{const a=Math.PI/2-(1-s)*W0;return [Math.cos(a),Math.sin(a),ri+(ro-ri)*s]};
 for(const sd of[1,0]){const b=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N),k=r+(sd-.5)*2*e;for(const y of[-H/2,0,H/2]){P.push(c*k,z*k,y);const u=sd?1:-1;Q.push(c*u,z*u,0);U.push(i/N,sd)}}for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=b+3*i+j,d=a+1,c=a+3,f=c+1;if(sd)I.push(a,c,d,d,c,f);else I.push(a,d,c,d,f,c)}}
 for(const y of[H/2,-H/2]){const b=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N);for(const sd of[0,1]){const k=r+(sd-.5)*2*e;P.push(c*k,z*k,y);Q.push(0,0,Math.sign(y));U.push(i/N,sd)}}for(let i=0;i<N;i++){const a=b+2*i;if(y>0)I.push(a,a+1,a+2,a+1,a+3,a+2);else I.push(a,a+2,a+1,a+1,a+2,a+3)}}
 B.add(geo(P,Q,I,U),mt);B.done();sinLod(B);return {g,B,set(f,a){uFi.value=f-a;uAl.value=a}}}
// mando del motor: botón negro estriado, con la tapa gris y su raya negra, sobre la rampa de la caja. M0: su sitio, con z hacia fuera e y hacia arriba de la rampa. i = 1, el aproximado, de 0 a 100; i = 0, el fino, de − a +. set(v), de 0 a 10
const G_MAN=lathe([[0,.0022],[.0104,.0022],[.0106,.0030],[.0100,.0066],[.0092,.0074],[.0083,.0186],[.0076,.0196],[0,.0196]],.0005,80,{mod:t=>1-.055*Math.pow(Math.max(0,Math.cos(t*10)),6),r0:.0082,cell:.006});
function mandoP(par,M0,PB,i){ayz(i?'mot.apr':'mot.fin');const g0=new THREE.Group(),g=new THREE.Group();par.add(g0);g0.applyMatrix4(M0);g0.add(g);PB.add(cyl(.0046,.0001,.0016,.0002,20),M.blk2,mul(M0,AZ));
 rotulo(PB,.0410,.0400,12,(x,w,h)=>{const c=w/2,d=h/2;x.strokeStyle=x.fillStyle='#26282a';x.textBaseline='middle';const P=(r,a)=>[c+r*Math.sin(a*DEG),d-r*Math.cos(a*DEG)];
  if(i){for(let k=0;k<=10;k++){const a=-135+27*k;x.lineWidth=.32;x.beginPath();x.moveTo(...P(11.7,a));x.lineTo(...P(k%2?13.0:14.2,a));x.stroke();if(k%2===0)txF(x,String(10*k),...P(16.9,a),2.9,'center',500)}}
  else{for(const a of[-135,-112,-68,-45,0,45,68,112,135]){x.beginPath();x.arc(...P(12.6,a),.38,0,7);x.fill()}txF(x,'−',...P(13.4,-90),4.2);txF(x,'+',...P(13.4,90),4.2)}},'phd'+i,mul(M0,MX(0,0,.00012)));
 const b=new Body(g),z=-.0012;b.add(G_MAN,ME_.neg,mul(MX(0,0,z),AZ)).add(cyl(.0069,.0190,.0200,.0002,40),MH.tap,mul(MX(0,0,z),AZ)).add(rbox(.0012,.0066,.0004,.0001,.01,1),M.blk2,MX(0,.0034,z+.0200));b.done();return {g0,g,B:b,M0,set(v){g.rotation.z=-(-135+27*v)*DEG}}}
/* ================= la tabla, el aro, el soporte, el freno y la caja del motor ================= */
// en tres cuerpos, para que al moverse la rueda se rehaga solo la luz de lo que ella tapa: PB, la tabla y el motor; AB, el aro; SB, el soporte y el freno
ayz('tab');const PB=new Body(EJ),AB=new Body(EJ),SB=new Body(EJ),G_=(o,m,x)=>PB.add(o,m,x),GS=(o,m,x)=>SB.add(o,m,x),TAB=[-152,348];
G_(rbox(.5,.0200,.1400,.0012,.0100,2),MQ.haya,Mm(98,YT-10,6));for(const x of[-128,324])for(const z of[-46,58])G_(cyl(.0075,-.0015,.0004,.0004,20),M.gom,Mm(x,YT-20,z));
{const R=150,ri=111,yc=YT+.25,g=40,a0=Math.asin(yc/R),c=Math.acos(g/ri),n=150,p=[];for(let i=0;i<=n;i++){const a=a0+(Math.PI-2*a0)*i/n;p.push([R*Math.cos(a),R*Math.sin(a)])}p.push([-g,yc]);for(let i=0;i<=n;i++){const a=Math.PI+c-(Math.PI+2*c)*i/n;p.push([ri*Math.cos(a),ri*Math.sin(a)])}p.push([g,yc]);
 // ranuras de cantos redondos, una por división
 const H=[];for(let k=-20;k<=20;k++){const a=k*DV,s=Math.sin(a),q=Math.cos(a),r2=k%5?138.2:142.4;H.push(hueco(redon([[127,-1.7],[r2,-1.7],[r2,1.7],[127,1.7]],1.66,3).map(([r,t])=>[r*s+t*q,r*q-t*s])))}ayz('aro');AB.add(placaR(p,.0030,.00035,H,1,.022,34).translate(0,0,-.0015),MH.aro)}
// soporte: el cuello, los hombros y las dos patas, con el freno en el hueco; a los lados, las escuadras atornilladas a la tabla, que sujetan el aro
ayz('sop');{const B0=12.4,q=[];q.push([-21.5,YT,0],[-39,YT,0],[-39,-54.5,4.5],[-24,-47.5,5],[-11.4,-29,15]);for(let i=0;i<=18;i++){const a=(201-222*i/18)*DEG;q.push([B0*Math.cos(a),B0*Math.sin(a),.01])}q.push([11.4,-29,15],[24,-47.5,5],[39,-54.5,4.5],[39,YT,0],[21.5,YT,0],[21.5,-61.5,5],[-21.5,-61.5,5]);
 GS(placaR(redon(q,1,4),.0104,.0020,[],2,.0095,40).translate(0,0,.0142),MH.ivo);
 for(const s of[-1,1])GS(rbox(.0174,.0660,.0125,.0016,.0065,2),MH.ivo,Mm(s*30.2,YT+33.05,11.2));
 GS(cyl(.0095,.0138,.0253,.0008,36,{cell:.007}),MH.ivo,AZ).add(cyl(.0024,.0105,.0158,.0003,16),M.nik,Mm(0,0,19.4));tornM(SB,Mm(0,12.6,19.4),.0030,'ran',M.nik,.5);
 for(const s of[-1,1]){{const w=[[38,YT,0],[85,YT,0],[85,YT+26.5,2],[38,YT+26.5,0]].map(([x,y,r])=>[s*x,y,r]);if(s<0)w.reverse();GS(placaR(redon(w,1,4),.0040,.0008,[],2,.007).translate(0,0,.0016),MH.ivo)}
  GS(rbox(.0468,.0044,.0312,.0010,.007,2),MH.ivo,Mm(s*61.6,YT+2.25,20.2));for(const [x,a] of[[53,.7],[74,1.9]])tornM(SB,Mm(s*x,YT+4.6,23),.0029,'cruz',M.nik,a*s);for(const [x,y,a] of[[53,YT+9,.3],[76,YT+18,1.5]])tornM(SB,mul(Mm(s*x,y,5.7),AZ),.0026,'cruz',M.nik,a*s);
  // tope de alambre, sujeto con dos tornillos por detrás del aro: para la flecha antes de que se pase de la escala
  ayz('top');const a=139.6*DEG,P=(r,t)=>[s*mm(r*Math.sin(t)),mm(r*Math.cos(t))],w=[[125.4,a+.120,-.0021],[125,a+.060,-.0021],[125.4,a,-.0021],[127.4,a-.030,-.0022],[125,a-.044,-.0022],[113,a-.022,-.0023],[107,a-.006,-.0012],[102,a-.006,.0022],[99,a-.020,.0036],[97.6,a-.045,.0036],[96.8,a-.075,.0036]];for(const u of[.105,.004])tornM(SB,mul(MX(...P(124.2,a+u),-.0016),MX(0,0,0,-Math.PI/2)),.0034,'cruz',M.nik,.4+9*u);SB.add(tube(w.map(([r,t,z])=>[...P(r,t),z]),.00055,64,7),M.nik);ayz('sop')}
 // eje: de acero, con un casquillo de latón entre el soporte y el balancín
 GS(cyl(.0030,-.0078,.0572,.0004,22),M.ste,AZ).add(cyl(.0049,.0250,.0442,.0004,28,{cell:.007}),MQ.lat,AZ)}
// freno: dos bobinas enfrentadas, forradas de cinta, con el borde de la rueda entre sus polos; el núcleo, negro, en forma de U, sobre una bandeja negra que acaba detrás en la placa de las hembrillas
ayz('fre');{const yb=-86,R=Math.PI/2;for(const s of[-1,1]){for(const z of[4.2,22.4])GS(placaR(redon([[-19,-20.5],[19,-20.5],[19,20.5],[-19,20.5]],2.5,3),.0014,.0003,[],1,.016).translate(0,mm(yb),mm(s>0?z:-z-1.4)),MH.bak);GS(placaR(redon([[-16.6,-17.6],[16.6,-17.6],[16.6,17.6],[-16.6,17.6]],7,6),.0169,.0010,[],2,.014).translate(0,mm(yb),mm(s>0?5.55:-22.45)),MH.cin);GS(rbox(.0150,.0170,.0230,.0008,.009,2),MH.neg,Mm(0,yb,s*14.5))}
 GS(placaR(redon([[-42,YT+3.6,2],[42,YT+3.6,2],[42,-72,17],[24.2,-72,1.5],[24.2,YT+15.5,2],[-24.2,YT+15.5,2],[-24.2,-72,1.5],[-42,-72,17]],2,7),.0180,.0014,[],2,.015,40).applyMatrix4(MX(-.0090,0,0,0,R)),MH.neg);
 GS(rbox(.0420,.0034,.1080,.0008,.012,2),MH.neg,Mm(0,YT+1.75,-8));for(const s of[-1,1])GS(rbox(.0020,.0100,.0800,.0006,.012,1),MH.neg,Mm(s*20,YT+6.5,-22));
 // placa de las hembrillas, detrás, algo echada hacia atrás
 {const F=mul(Mm(0,YT+1.2,-60.8,0,Math.PI),MX(0,.0170,0,-.15));ayz('fre.bor');GS(rbox(.0480,.0345,.0022,.0007,.010,2),MH.neg,mul(F,MX(0,0,-.0011)));SB.push(F);PB.BRN=[MX(.0125,-.0030,0),MX(-.0125,-.0030,0)];for(const [m,c] of[[PB.BRN[0],M.red],[PB.BRN[1],M.blu]]){hemE(SB,m,c);SB.add(cyl(.0052,-.0170,-.0022,.0006,24),c,mul(m,AZ)).add(cyl(.0064,-.0060,-.0024,.0004,6),M.nik,mul(m,AZ))}
  rotulo(SB,.0440,.0110,12,(x,w,h)=>{x.fillStyle=x.strokeStyle='#d9d7d1';x.textBaseline='middle';x.lineWidth=.4;const c=w/2;x.strokeRect(c-4,1.6,8,3.2);x.beginPath();x.moveTo(c-12.5,h);x.lineTo(c-12.5,3.2);x.lineTo(c-4,3.2);x.moveTo(c+4,3.2);x.lineTo(c+12.5,3.2);x.lineTo(c+12.5,h);x.stroke();txF(x,'máx. 1 A',c,8.2,2.9)},'phf',MX(0,.0096,.00012));SB.pop();PB.BRN=PB.BRN.map(m=>mul(F,m));ayz('fre');
  for(const s of[-1,1])SB.add(tube([[s*-.0110,mm(-104),-.0150],[s*-.0150,mm(YT+16),-.0190],[s*-.0145,mm(YT+7),-.0300],[s*-.0130,mm(YT+10),-.0400],[s*-.0125,mm(YT+14.6),-.0450]],.0009,30,7),MH.bak)}}
// caja del motor, en dos mitades. MO: centro del disco; CJM: extremos en x, alto, principio de la rampa, alto al final y fondo; su altura se cuenta desde la tabla
const MO={x:215,y:-90},CJM={x0:164,x1:331,h:60,xr:247,hr:22,z0:-43,z1:21},RAM=Math.atan2(CJM.h-CJM.hr,CJM.x1-CJM.xr);
ayz('mot');{const {x0,x1,h,xr,hr,z0,z1}=CJM,d=mm(z1-z0);G_(placaR(redon([[x0,YT+10.2,0],[x1,YT+10.2,0],[x1,YT+hr,3],[xr,YT+h,2.5],[x0,YT+h,3.5]],1,5),d,.0036,[],3,.017,40).translate(0,0,mm(z0)),MH.caj).add(placaR(redon([[x0,YT+.2,1.6],[x1,YT+.2,1.6],[x1,YT+9.6,0],[x0,YT+9.6,0]],1,3),d,.0036,[],3,.020,40).translate(0,0,mm(z0)),MH.caj).add(rbox(mm(x1-x0-2.4),.0012,d-.0024,.0003,.03,1),M.blk2,Mm((x0+x1)/2,YT+9.9,(z0+z1)/2));
 // índice fijo: una pletina negra doblada, con la punta blanca encima del disco
 ayz('ind');G_(placaR(redon([[-21.3,YT+49,.4],[-21.3,YT+84.4,.5],[-46,YT+84.4,1.6],[-46,YT+79,.4],[-44.6,YT+79,.4],[-44.6,YT+82.9,.8],[-22.8,YT+82.9,.8],[-22.8,YT+49,.4]].reverse(),1,3),.0140,.0003,[],1,.010).applyMatrix4(MX(mm(MO.x)-.0070,0,0,0,Math.PI/2)),MH.neg);G_(placaR([[-7,YT+83.4],[0,YT+71.6],[7,YT+83.4]],.0008,.0002,[],1,.02).translate(mm(MO.x),0,.0461),MH.bla);for(const s of[-1,1])tornM(PB,mul(Mm(MO.x+s*4,YT+53,22.9),AZ),.0021,'cruz',M.nik,.4*s);
 // hembrillas, en la espalda: dos para el voltímetro y, junto al péndulo, las dos de la alimentación. El esquema va dibujado entre ellas
 const S=(x,y)=>Mm(x,YT+y,z0,0,Math.PI);PB.MOT=[S(191.5,38),S(191.5,18)];for(const [x,y,c] of[[191.5,38,M.red],[191.5,18,M.blu],[235,38,M.red],[235,18,M.blu]]){ayz(x<200?'mot.ali':'mot.vol');hemE(PB,S(x,y),c)}ayz('mot');
 rotulo(PB,.0930,.0360,11,(x,w,hh)=>{const K=.1426,P=(a,b)=>[(a-600)*K,(b-350)*K],L=(...q)=>{x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](...P(...p)));x.stroke()},pt=(a,b,r=5)=>{x.beginPath();x.arc(...P(a,b),r*K,0,7);x.fill()},fl=(a,b,t,s=2.1)=>{const [X,Y]=P(a,b);x.save();x.translate(X,Y);x.rotate(t);x.beginPath();x.moveTo(0,0);x.lineTo(-s,s*.42);x.lineTo(-s,-s*.42);x.fill();x.restore()};x.strokeStyle=x.fillStyle='#26282a';x.lineWidth=.42;x.textBaseline='middle';
  // voltímetro
  x.beginPath();x.arc(...P(681,487),30*K,0,7);x.stroke();L([671,508],[690,466]);fl(692,462,-1.15,1.7);L([681,457],[681,418],[708,418]);fl(724,417,0);L([681,517],[681,551],[708,551]);fl(730,551,0);txF(x,'U',...P(615,486),5);txF(x,'x',...P(637,500),3.2);
  // motor
  L([828,411],[933,411],[933,438],[1008,462]);fl(1014,464,.32);pt(883,411);L([883,411],[883,452]);x.fillRect(...P(873,449),20*K,7*K);x.beginPath();x.arc(...P(882,479),28*K,0,7);x.stroke();txF(x,'M',...P(882,476),4.2);L([871,493],[893,493]);x.fillRect(...P(872,504),20*K,7*K);L([882,510],[882,545]);pt(882,545);L([828,547],[1027,540]);
  // los dos mandos
  x.strokeRect(...P(968,425),22*K,40*K);L([979,425],[979,408],[1035,406]);L([979,465],[976,487]);x.strokeRect(...P(964,487),22*K,38*K);L([975,525],[975,542]);L([930,496],[1004,520]);fl(1011,522,.32);txF(x,'24 V ≃',...P(1176,455),4.4);txF(x,'650 mA',...P(1180,486),4.4)},'phm',Mm(260.7-46.5,YT+28.3,z0-.13,0,Math.PI));}
/* ================= lo que gira ================= */
// ROT: la rueda de cobre con su flecha blanca y su cubo
const ROT=new THREE.Group();EJ.add(ROT);ayz('rue');const RB=new Body(ROT);{const R=94,r=75.5,h=5.3,H=[];
 for(let k=0;k<5;k++){const f0=(-90+72*k)*DEG,f1=f0+72*DEG,q=[],P=(ra,f,s)=>{const t=Math.asin(h/ra)*s;return [ra*Math.cos(f+t),ra*Math.sin(f+t)]};const A=P(r,f0,1),Z=P(r,f1,-1),a0=Math.atan2(A[1],A[0]),a1=a0+((Math.atan2(Z[1],Z[0])-a0)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);q.push([...P(12.5,f0,1),1],[...A,7]);for(let i=1;i<14;i++){const a=a0+(a1-a0)*i/14;q.push([r*Math.cos(a),r*Math.sin(a),.01])}q.push([...Z,7],[...P(12.5,f1,-1),1]);H.push(hueco(redon(q,1,5)))}
 RB.add(placaR(circ(R,128),.0020,.0003,H,1,.017,34).translate(0,0,-.0010),MH.cob);
 RB.add(lathe([[0,-.0068],[.0145,-.0068],[.0145,.0030],[0,.0030]],.0008,54,{cell:.006}),MH.neg,AZ).add(lathe([[0,.0026],[.0084,.0026],[.0084,.0078],[0,.0078]],.0006,40),MH.neg,AZ);for(let k=0;k<3;k++){const a=(90+120*k)*DEG;tornM(RB,mul(MX(.0088*Math.cos(a),.0088*Math.sin(a),-.0066),MX(0,0,0,-Math.PI/2)),.0024,'cruz',M.nik,k)}
 ayz('fbl');RB.add(placaR(redon([[0,109.4,0],[-5.3,99.5,1],[-5.3,78,1.5],[-1.1,69.6,.8],[1.1,69.6,.8],[5.3,78,1.5],[5.3,99.5,1]],1,3),.0009,.0002,[],2,.010).translate(0,0,.0010),MH.bla);for(const y of[80.5,90.5])tornM(RB,mul(Mm(0,y,1.9),AZ),.0018,'cruz',M.nik,.4+y)}RB.done();
// LEV: el balancín, que gira en el mismo eje: una barra negra por delante del soporte que se dobla hacia atrás por encima de él, mueve el extremo de fuera del muelle y lleva la flecha negra; abajo se le sujeta la biela. BR: del eje a la biela (mm)
const LEV=new THREE.Group();EJ.add(LEV);ayz('bal');const LB=new Body(LEV),BR=90;
LB.add(placaR(redon([[-58.6,-117,1],[-55.4,-117,1],[-55.4,42.8,3],[-4.6,42.8,.5],[-4.6,46,.5],[-58.6,46,6]],1,6),.0120,.0007,[],2,.0105,40).applyMatrix4(MX(-.0060,0,0,0,Math.PI/2)),MH.neg).add(rbox(.0044,.0380,.00336,.0004,.03,1),M.blk2,Mm(0,-94,57));ayz('fne');LB.add(placaR(redon([[-5.8,43,.4],[5.8,43,.4],[5.8,51,1],[0,62.5,0],[-5.8,51,1]],1,4),.0014,.0003,[],2,.009).translate(0,0,.0034),MH.neg);ayz('bal');tornM(LB,Mm(0,46.1,11),.0030,'cruz',M.nik,.5);
LB.add(cyl(.0066,.0444,.0556,.0006,34),MH.neg,AZ);tornM(LB,mul(Mm(0,0,58.7),AZ),.0030,'cruz',M.nik,.6);LB.add(rbox(.0070,.0060,.0110,.0008,.01,2),MH.neg,Mm(-1.4,41.4,9.4));
// tornillo de la biela, con su tuerca moleteada por detrás del balancín
LB.add(cyl(.0095,.0508,.0553,.0006,60,{mod:KN(40,.02),r0:.0095}),M.nik,mul(Mm(0,-BR,0),AZ)).add(tuercaP(.0045,.0026),M.nik,mul(Mm(0,-BR,58.7),AZ)).add(cyl(.0022,.0500,.0690,.0003,16),M.nik,mul(Mm(0,-BR,0),AZ));LB.done();
// el muelle espiral: una cinta de acero que se abre y se cierra según lo que giran la rueda y el balancín
ayz('mue');const MUE=muelleP(EJ,{ri:9.0,ro:41.4,n:4.75,w:9.0,z:8.6});
// DIC: el disco del motor, con su raya blanca; BIE: la biela, entre las dos rótulas
const DIC=new THREE.Group();ayz('dic');EJ.add(DIC);DIC.position.set(mm(MO.x),mm(MO.y),0);const DCB=new Body(DIC),EX=BR*Math.sin(HP.td*DV),BZ=.0690;
DCB.add(lathe([[0,.0360],[.0320,.0360],[.0320,.0450],[0,.0450]],.0011,90,{cell:.008}),MH.neg,AZ).add(cyl(.0045,.0200,.0368,.0004,20),M.ste,AZ).add(lathe([[0,.0446],[.0140,.0446],[.0140,.0600],[.0088,.0600],[.0084,.0592],[0,.0592]],.0009,48,{cell:.006}),MH.neg,AZ);ayz('ind');DCB.add(rbox(.0100,.0014,.0004,.0001,.01,1),MH.bla,Mm(-25,0,45.05));ayz('dic');DCB.add(cyl(.0022,.0590,.0690,.0003,16),M.nik,mul(Mm(EX,0,0),AZ)).add(tuercaP(.0044,.0026),M.nik,mul(Mm(EX,0,60),AZ));DCB.done();
const BIE=new THREE.Group();ayz('bie');EJ.add(BIE);const BIB=new Body(BIE),BL=MO.x+BR*Math.sin(HP.z0*DV);{const X=MX(0,0,0,0,0,-Math.PI/2);BIB.add(cyl(.0030,.0200,mm(BL)-.0200,.0003,20,{cell:.016}),MH.neg,X);for(const s of[0,1]){const m=s?mul(MX(mm(BL),0,0),MX(0,0,0,0,0,Math.PI/2)):X;BIB.add(lathe([[0,-.0062],[.0030,-.0062],[.0048,-.0040],[.0048,.0125],[.0040,.0135],[0,.0135]],.0010,30,{cell:.005}),ME_.neg,m).add(cyl(.0058,-.0056,.0050,.0010,30),ME_.neg,mul(m,AZ)).add(cyl(.0021,.0130,.0212,.0002,14),MQ.lat,m).add(tuercaP(.0045,.0030),M.nik,mul(m,MX(0,.0145,0)))}}BIB.done();
// los dos mandos del motor, en la rampa de la caja: arriba, el aproximado; abajo, el fino. Su escala mira hacia el extremo de la tabla
const MAN=[305,275].map((x,i)=>{const n=V3(Math.sin(RAM),Math.cos(RAM),0),u=V3(-Math.cos(RAM),Math.sin(RAM),0),m=new THREE.Matrix4().makeBasis(u.clone().cross(n),u,n);m.setPosition(mm(x),mm(YT+CJM.h-(x-CJM.xr)*Math.tan(RAM)),-.0110);return mandoP(EJ,m,PB,i)});
ayz('');PB.done();AB.done();SB.done();
/* ================= los aparatos ================= */
const FUE=fuenteU(SC),REC=rectif(SC),AMP=amperim(SC),CRG=new THREE.Group();SC.add(CRG);const CRO=cronoM(MX(),[[13,31],[22,39],[35,33],[43,14],[44,-10],[36,-33],[14,-46],[-14,-47],[-35,-34],[-43,-10],[-42,14],[-33,33],[-20,39],[-12,33]]);CRG.add(CRO.B.g);
/* ----- los cables ----- */
// de la continua al motor (mr, ma), de la alterna al rectificador (a1, a2), del rectificador al freno (br) y, pasando por el amperímetro, de vuelta (bb, ab); red: el de la corriente
// El cable de red no se queda cortado en el aire: entra en una toma del propio mueble, debajo de donde cae, como en Cuántica, Termodinámica y Electromagnetismo. RYT: altura del centro de las tomas; RZT: la cara de atrás del mueble
const RYT=-.150,RZT=TBL.z0+(SCN.edge?.069:.028),ENCM=mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'});
// dónde va la toma de un cable que cae en x: debajo, salvo que se salga del mueble o pise la junta de dos puertas
const tomaX=x=>{const c=(TBL.x0+TBL.x1)/2,h=RZT-TBL.z0+.0450;x=cl(x,TBL.x0+h,TBL.x1-h);const j=c+(Math.round((x-c)/.46-.5)+.5)*.46,d=x-j;return Math.abs(d)<.046?j+(d<0?-.046:.046):x};
// caeM(k, x, par): el último tramo del cable k, que llega al canto en x; pone su toma, con la clavija, en par. La toma no da sombra en el cálculo de la luz, porque el mueble tiene muy pocos puntos y le saldría una mancha, ni cuenta para el encuadre
const TOMM=new Map(),caeM=(k,x,par=SC)=>{const z=TBL.z0,e=tomaX(x),u=t=>x+(e-x)*t;let g=TOMM.get(k);if(!g){TOMM.set(k,g=new THREE.Group());g.userData.noFit=true;par.add(g);const T=new Body(g),q=z=>MX(0,RYT,RZT-z,0,Math.PI);T.add(rbox(.0700,.0800,.0090,.0030,.01,3),ENCM,q(.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),ENCM,mul(q(.0088),AZ)).add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(.0094),AZ)).add(lathe([[0,.0100],[.0062,.0100],[.0062,.0210],[.0046,.0330],[0,.0330]],.0010,20),M.pla,MX(0,RYT,RZT-.0200)).done();T.noda=true;for(const c of T.casters)c.raycast=()=>{}}g.position.x=e;
 return [[x,.0010,z-.0020],[u(.05),-.0150,z-.0120],[u(.30),-.0470,z-.0110],[u(.70),-.0740,z+.0120],[e,-.0960,RZT-.0270],[e,RYT+.0300,RZT-.0200],[e,RYT+.0200,RZT-.0200]]};
const caN=(n,...a)=>{ayz(n);const c=new Cabo(...a);ayz('');return c},CAB={mr:caN('cab.mot',M.red),ma:caN('cab.mot',M.blu),a1:caN('cab.alt',M.yel,M.yel,90),a2:caN('cab.alt',M.yel,M.yel,90),br:caN('cab.fre',M.red),bb:caN('cab.fre',M.blu),ab:caN('cab.fre',M.blu,M.blu,90)};ayz('fu.red');const CRE=new CabV(M.cab,.0032,80);ayz('');
// PQM: dónde queda el puente cuando se deja en la mesa, delante de la fuente
const PQM=new THREE.Matrix4();
function cablea(){SC.updateMatrixWorld(true);const r=.0019,F=FUE.g.matrixWorld,E=EJ.matrixWorld,R=REC.g.matrixWorld,A=AMP.g.matrixWorld,px=PEN.position.x,pz=PEN.position.z,X=v=>px+mm(v),Z=v=>pz+mm(v),fx=FUE.g.position.x,fz=FUE.g.position.z,ax=AMP.g.position.x,az=AMP.g.position.z,zb=Z(-64),zf=Z(76),xi=X(TAB[0]),xd=X(TAB[1]),yb=YA-mm(HB)+r+.0004,tb=[[xi,xd,YA-mm(HB),zb,zf]],
 // los puntos de la mesa: [x, z] o [x, z, altura]
 U=(c,a,b,L,o)=>c.pon(a,b,L.map(([x,z,y])=>[x,y??r,z]),{cajas:tb,...o}),rj=mul(F,FUE.mt('rj')),nz=mul(F,FUE.mt('az')),t1=mul(F,FUE.mt('a1')),t2=mul(F,FUE.mt('a2')),fr=mul(E,PB.BRN[0]),fa=mul(E,PB.BRN[1]),mr=mul(E,PB.MOT[0]),ma=mul(E,PB.MOT[1]),
 // los dos tramos finales hasta la placa del freno: el rojo, por dentro; el azul, por fuera
 zr=[[X(-86),zb-.0060],[X(-52),zb-.0170],[X(-30),zb-.0300,.0055]],za=[[X(-90),zb-.0130],[X(-54),zb-.0310],[X(-22),zb-.0440],[X(-2),zb-.0400,.0065]];
 if(TALL){
  U(CAB.mr,rj,mr,[],{ga:.55,gb:-1.10,s:.012});U(CAB.ma,nz,ma,[],{ga:-.45,gb:.60,s:.012});
  U(CAB.a2,t1,mul(R,REC.s.a1),[[fx+.098,fz+.0420,.014],[xd-.012,fz+.0560],[xd+.012,zb-.0120],[xd+.0145,Z(6)],[xd+.0110,zf+.0020],[xd+.0020,zf+.0190,.022]],{ga:1.25,gb:-2.40});
  U(CAB.a1,t2,mul(R,REC.s.a2),[[fx+.074,fz+.0320,.012],[fx+.100,fz+.0330],[xd-.008,fz+.0480],[xd+.0195,zb-.0140],[xd+.0220,Z(10)],[xd+.0215,zf+.0500],[xd+.0120,zf+.0880,.016]],{ga:.45,gb:-2.70});
  // al freno, por encima de la tabla: entre el péndulo y el motor, por debajo de la biela
  U(CAB.br,mul(R,REC.s.ma),fr,[[REC.g.position.x-.0628,REC.g.position.z-.012,.030],[REC.g.position.x-.0636,REC.g.position.z-.034,.006],[REC.g.position.x-.066,zf+.0240],[X(178),zf+.0110,.006],[X(158),zf+.0056,.0190],[X(149),zf+.0010,yb+.0010],[X(137),Z(58),yb],[X(130),Z(22),yb],[X(127),Z(-28),yb],[X(121),Z(-52),yb],[X(117),Z(-61),yb+.0010],[X(114),zb-.0050,yb-.0004],[X(107),zb-.0130,.0100],[X(84),zb-.0270],[X(46),zb-.0410],[X(10),zb-.0445],[X(-7),zb-.0390,.0060]],{ga:-1.27,gb:.20});
  U(CAB.bb,mul(A,AMP.s.a),fa,[[X(92),zf+.0190,.050],[X(106),zf+.0040,.0275],[X(120),Z(58),yb],[X(121),Z(22),yb],[X(118),Z(-28),yb],[X(112),Z(-52),yb],[X(108),Z(-61),yb+.0010],[X(104),zb-.0050,yb-.0004],[X(97),zb-.0118,.0100],[X(76),zb-.0195],[X(50),zb-.0285],[X(32),zb-.0305,.0050]],{ga:2.6,gb:.20});
  U(CAB.ab,mul(A,AMP.s.c),mul(R,REC.s.me),[],{ga:1.9,gb:-1.9,s:.008});
  PQM.copy(MX(.335-fx,.0065,-.150-fz,0,.25))}
 else{
  U(CAB.mr,rj,mr,[[fx-.036,fz+.060,.012],[fx+.004,fz+.0700],[fx+.070,fz+.0500],[X(-150),zb-.0290],[X(-70),zb-.0480],[X(-20),zb-.0590],[X(40),zb-.0560],[X(110),zb-.0400],[X(152),zb-.0250,.006]],{ga:.62,gb:1.15});
  U(CAB.ma,nz,ma,[[fx-.042,fz+.068,.008],[fx+.004,fz+.0775],[fx+.070,fz+.0575],[X(-150),zb-.0215],[X(-70),zb-.0405],[X(-20),zb-.0515],[X(40),zb-.0485],[X(112),zb-.0325],[X(160),zb-.0195,.004]],{ga:.35,gb:.60});
  U(CAB.br,mul(R,REC.s.ma),fr,[[xi-.0098,Z(74),.012],[xi-.0098,Z(44)],[xi-.0100,Z(-20)],[xi-.0098,Z(-48)],[xi-.0066,zb-.0050],[xi+.0070,zb-.0088],[xi+.028,zb-.0068],...zr],{ga:2.1,gb:-.20});
  U(CAB.bb,mul(A,AMP.s.a),fa,[[ax-.028,az-.106,.016],[ax+.012,az-.110],[fx+.030,fz+.0880],[fx+.074,fz+.0620],[xi+.002,zb-.0160],[xi+.030,zb-.0140],...za],{ga:Math.PI,gb:-.20});
  U(CAB.ab,mul(A,AMP.s.c),mul(R,REC.s.me),[],{ga:1.35,gb:3.9,s:.008});
  U(CAB.a1,t2,mul(R,REC.s.a1),[],{ga:-.30,gb:2.95,s:.02});U(CAB.a2,t1,mul(R,REC.s.a2),[],{ga:.72,gb:3.4,s:.02});
  PQM.copy(MX(.008,.0065,.036,0,.35))}
 PQM.multiply(MX(0,0,0,0,0,Math.PI/2));
 const m=mul(F,FUE.B.RED),e=p=>enM(m,p),z0=SCN.tbl.z0,q=e([0,0,0]),x=q[0]-.030;CRE.pon([e([0,0,.038]),e([0,-.001,.050]),[q[0]-.004,.030,e([0,0,.075])[2]],[x,.0032,(e([0,0,.09])[2]+z0)/2],[x,.0032,z0+.030],...caeM('fu',x)],{s:.013})}
/* ================= lo que se mueve: su sombra va con ello ================= */
for(const o of[ROT,LEV,MUE.g,DIC,BIE,FUE.PO,AMP.ag])LUZ.movil(o);for(const k of MAN)LUZ.movil(k.g);LUZ.movil(FUE.kv.g);LUZ.pared();
