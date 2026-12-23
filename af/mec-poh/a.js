/* ================= medidas y valores del montaje ================= */
// Como en la figura de la ficha: el péndulo de Pohl, con su freno magnético y su motor, en una peana; la fuente universal, el rectificador, el amperímetro y el cronómetro.
// En el péndulo las medidas van en milímetros desde el eje de la rueda: x, a la derecha; y, hacia arriba; z, hacia delante. El plano z = 0 es el de la rueda y el aro. DV: una división de la escala; YB: cara de arriba de la peana; YA: altura del eje
const HP=COD.q('mec-pohl','Y14Wpgi+jxlt5MMTO8ORjcZ9oz7ipMyTn0vPVwh74e/QnqMMaLNpqB2hvwKIwtZsHxEuCPdgxAyTqAlubGHxzsUMoqt2mi9S4JIHWFsfrpzMMt0RJfx0MJyygmx0OLiwqxXhVbE='),DV=7.2*DEG,YB=.0300,YA=.1720;
const PEN=new THREE.Group();SC.add(PEN);const EJ=new THREE.Group();PEN.add(EJ);EJ.position.y=YA;
/* ----- materiales ----- */
const MH={ivo:mat('#d8d2bf',.40,.02,{grain:.000045,gs:.018,cloud:.22,scr:.30,dust:.05,id:'phi'}),
 neg:mat('#1c1e20',.44,.05,{grain:.00003,gs:.016,cloud:.24,scr:.32,wear:.30,wcol:'#5b5d60',dust:.05,id:'phn'}),
 cob:mat('#cf8355',.38,.50,{cloud:.42,scr:.42,dust:.04,id:'phc',frag:'{vec4 a=tri(vOP*3.1,normalize(vON)),b=tri(vOP*11.,normalize(vON));diffuseColor.rgb*=mix(vec3(.80,.74,.70),vec3(1.10,1.06,1.02),smoothstep(.25,.75,a.g*.65+b.r*.35));roughnessFactor=clamp(roughnessFactor*(.80+.45*a.b),.1,1.);}'}),
 bla:mat('#f3f1ea',.40,0,{cloud:.15,scr:.30,dust:.03,id:'phb'}),bob:mat('#b5642a',.30,.10,{uv:true,cloud:.3,scr:.2,id:'phw',frag:'{float s=fract(vOP.z*2600.),h=abs(s-.5)*2.;diffuseColor.rgb*=mix(1.18,.52,smoothstep(.55,1.,h));roughnessFactor*=mix(.8,1.3,h);}'}),bak:mat('#8a4a1f',.34,0,{grain:.00001,gs:.02,cloud:.35,scr:.3,id:'phk'}),
 azu:mat('#2b5f9e',.36,.25,{cloud:.2,scr:.35,id:'pha'}),mue:null};
// el aro: pintura negra con la escala blanca; la escala se dibuja en el sombreador para que se lea con cualquier aumento
MH.aro=mat('#1b1d20',.54,.04,{grain:.00003,gs:.014,cloud:.24,scr:.26,dust:.05,id:'phr',uniforms:uD,head:GLSL_NUM,frag:`if(vON.z>.7){vec2 p=(vOP.xy)*1000.;float r=length(p),px=max(length(fwidth(p))*.71,1e-4),d=atan(p.x,p.y)*57.29578,k=.01745329*r,u=d/7.2,I=0.;
 if(r<127.5&&abs(u)<20.6){float m=step(abs(u),20.05),f=clamp((1.44*k/px-1.6)/1.4,0.,1.);I=m*tick(d*k,1.44*k,.17,px)*clamp((r-111.7)/px+.5,0.,1.)*clamp((116.-r)/px+.5,0.,1.)*f;I=max(I,m*tick(d*k,7.2*k,.21,px)*clamp((r-111.7)/px+.5,0.,1.)*clamp((118.6-r)/px+.5,0.,1.));
 float n=floor(abs(u)+.5),a=sign(u)*n*.1256637,s=sin(a),c=cos(a),rc=119.3+abs(s)*(n>9.5?3.2:1.6)+abs(c)*2.4;vec2 q=p-rc*vec2(s,c);I=max(I,num(vec2(q.x/4.8,q.y/4.8+.5),n)*clamp((4.8/px-2.6)/2.6,0.,1.));}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.85,.83),I);roughnessFactor=mix(roughnessFactor,.42,I);}`});
/* ----- piezas propias ----- */
const tuercaP=(r,h)=>cyl(r,0,h,.0004,6);
// muelle espiral en el plano de la rueda, de ri a ro (mm), con n vueltas y w de ancho, centrado en z. El extremo de dentro gira con la rueda y el de fuera, con el balancín: set(fi, al), los dos ángulos en el sentido de las agujas (rad). Su largo no cambia
function muelleP(par,o){const g=new THREE.Group();par.add(g);g.position.z=mm(o.z);const B=new Body(g),uFi={value:0},uAl={value:0},ri=mm(o.ri),ro=mm(o.ro),W0=o.n*2*Math.PI,H=mm(o.w),e=.00030,N=300,mt=MH.mue=mat('#1d1f23',.24,.55,{cloud:.30,scr:.40,dust:.05,uv:true,id:'phe',uniforms:{uFi,uAl},vhead:'uniform float uFi,uAl;',
  vert:`{float W=${W0.toFixed(4)}+uFi,s=uv.x,q=${(ro-ri).toFixed(5)}/(${(W0*(ri+ro)/2).toFixed(6)}/W-${ri.toFixed(5)})-1.,a=1.5707963-uAl-(1.-s)*W,r=${ri.toFixed(5)}+${(ro-ri).toFixed(5)}*pow(max(s,1e-5),q);vec3 n=vec3(cos(a),sin(a),0.);transformed=n*(r+(uv.y-.5)*${(2*e).toFixed(6)})+vec3(0.,0.,position.z);if(abs(normal.z)<.5)vNormal=normalize(normalMatrix*(uv.y>.5?n:-n));}`,
  frag:'{vec4 a=texture2D(tN,vec2(vUU.x*7.,vOP.z*30.));diffuseColor.rgb*=.80+.42*a.g;roughnessFactor*=.8+.4*a.r;if(abs(vON.z)>.5){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.23,.25),.5);roughnessFactor=.32;}}'});
 const P=[],Q=[],I=[],U=[],pt=s=>{const a=Math.PI/2-(1-s)*W0;return [Math.cos(a),Math.sin(a),ri+(ro-ri)*s]};
 for(const sd of[1,0]){const b=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N),k=r+(sd-.5)*2*e;for(const y of[-H/2,0,H/2]){P.push(c*k,z*k,y);const u=sd?1:-1;Q.push(c*u,z*u,0);U.push(i/N,sd)}}for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=b+3*i+j,d=a+1,c=a+3,f=c+1;if(sd)I.push(a,c,d,d,c,f);else I.push(a,d,c,d,f,c)}}
 for(const y of[H/2,-H/2]){const b=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N);for(const sd of[0,1]){const k=r+(sd-.5)*2*e;P.push(c*k,z*k,y);Q.push(0,0,Math.sign(y));U.push(i/N,sd)}}for(let i=0;i<N;i++){const a=b+2*i;if(y>0)I.push(a,a+1,a+2,a+1,a+3,a+2);else I.push(a,a+2,a+1,a+1,a+2,a+3)}}
 B.add(geo(P,Q,I,U),mt);B.done();for(const q of B.casters)q.userData.lod=[[0,q.geometry.index.count]];return {g,B,set(f,a){uFi.value=f-a;uAl.value=a}}}
// mando del motor: botón negro estriado con tapa plateada sobre un disco azul con su escala, de 0 a 10. set(v)
function mandoP(par,M0,PB,i){const g0=new THREE.Group(),g=new THREE.Group();par.add(g0);g0.applyMatrix4(M0);g0.add(g);PB.add(lathe([[0,0],[.0230,0],[.0230,.0010],[0,.0010]],.0003,60,{cell:.008}),MH.azu,mul(M0,AZ));
 rotulo(PB,.0460,.0460,11,(x,w,h)=>{const c=w/2;x.strokeStyle=x.fillStyle='#eef1f4';x.textBaseline='middle';for(let k=0;k<=50;k++){const a=(-135+270*k/50)*DEG,s=Math.sin(a),q=-Math.cos(a),l=k%5?1.3:2.3;x.lineWidth=k%5?.2:.34;x.beginPath();x.moveTo(c+14.6*s,c+14.6*q);x.lineTo(c+(14.6+l)*s,c+(14.6+l)*q);x.stroke();if(k%5===0)txF(x,String(k/5),c+19.6*s,c+19.6*q,3.1)}txF(x,i?'APROXIMADO':'FINO',c,c+19.4,2.3,'center',700)},'phd'+i,mul(M0,MX(0,0,.00112)));
 const b=new Body(g);b.add(lathe([[0,.0014],[.0113,.0014],[.0113,.0036],[.0105,.0046],[.0101,.0190],[.0092,.0200],[0,.0200]],.0006,80,{mod:KN(30,.045),r0:.0100}),ME_.neg,AZ).add(lathe([[0,.0198],[.0086,.0198],[.0086,.0210],[.0078,.0217],[0,.0217]],.0004,44),ME_.gri,AZ).add(rbox(.0011,.0078,.0006,.0002,.01,1),ME_.neg,MX(0,.0040,.0217));b.done();return {g0,g,B:b,M0,set(v){g.rotation.z=-(-135+27*v)*DEG}}}
/* ================= la peana, el aro, el soporte, el freno y la caja del motor ================= */
// en tres cuerpos, para que al moverse la rueda se rehaga solo la luz de lo que ella tapa: PB, la peana y el motor; AB, el aro; SB, el soporte y el freno
const PB=new Body(EJ),AB=new Body(EJ),SB=new Body(EJ),G_=(o,m,x)=>PB.add(o,m,x),GS=(o,m,x)=>SB.add(o,m,x);PB.push(MX(0,-YA,0));
G_(rbox(.4300,.0265,.1400,.0042,.0075,3),MH.ivo,MX(.0600,.01675,.0060));for(const x of[-.135,.255])for(const z of[-.046,.058])G_(cyl(.0085,0,.0050,.0008,22),M.gom,MX(x,0,z));PB.pop();
{const R=150,ri=111,yc=-141.6,g=40,a0=Math.asin(yc/R),c=Math.acos(g/ri),n=150,p=[];for(let i=0;i<=n;i++){const a=a0+(Math.PI-2*a0)*i/n;p.push([R*Math.cos(a),R*Math.sin(a)])}p.push([-g,yc]);for(let i=0;i<=n;i++){const a=Math.PI+c-(Math.PI+2*c)*i/n;p.push([ri*Math.cos(a),ri*Math.sin(a)])}p.push([g,yc]);
 const H=[];for(let k=-20;k<=20;k++){const a=k*DV,s=Math.sin(a),q=Math.cos(a),r2=k%5?138:142.5;H.push(hueco([[127,-1.7],[r2,-1.7],[r2,1.7],[127,1.7]].map(([r,t])=>[r*s+t*q,r*q-t*s])))}AB.add(placaR(p,.0030,.00035,H,2,.0125,34).translate(0,0,-.0015),MH.aro)}
// soporte de fundición: el cubo del eje, el cuello, los hombros y las dos paredes, con el freno en el hueco; a los lados, las escuadras atornilladas a la peana, que sujetan el aro
{const B0=12,q=[];q.push([-21,-142,0],[-39,-142,0],[-39,-61.5,4.5],[-24,-54.5,5],[-11.1,-35,16]);for(let i=0;i<=18;i++){const a=(201-222*i/18)*DEG;q.push([B0*Math.cos(a),B0*Math.sin(a),.01])}q.push([11.1,-35,16],[24,-54.5,5],[39,-61.5,4.5],[39,-142,0],[21,-142,0],[21,-72,5],[-21,-72,5]);
 GS(placaR(redon(q,1,5),.0140,.0022,[],3,.0060,40).translate(0,0,.0160),MH.ivo);
 // la parte de abajo llega más atrás, hasta casi el plano de la rueda
 for(const s of[-1,1])GS(rbox(.0180,.0790,.0125,.0016,.0065,2),MH.ivo,Mm(s*30,-102.4,11.4));
 GS(cyl(.0120,.0145,.0330,.0012,40,{cell:.007}),MH.ivo,AZ);
 for(const s of[-1,1]){{const w=[[38,-142,0],[89,-142,0],[89,-118,3],[38,-118,0]].map(([x,y,r])=>[s*x,y,r]);if(s<0)w.reverse();GS(placaR(redon(w,1,4),.0040,.0009,[],2,.007).translate(0,0,.0016),MH.ivo)}
  GS(rbox(.0510,.0044,.0300,.0012,.007,2),MH.ivo,Mm(s*63.5,-139.7,16.6));tornC(SB,mul(Mm(s*56,-137.4,20),MX()),.0030,'ran',M.nik,.7*s);tornC(SB,mul(Mm(s*78,-137.4,20),MX()),.0030,'ran',M.nik,1.9*s);for(const [x,y,a] of[[52,-125,.3],[78,-125,1.5]])tornC(SB,mul(Mm(s*x,y,5.6),AZ),.0026,'ran',M.nik,a*s);
  // tope de alambre: para la flecha antes de que se pase de la escala
  const a=139.6*DEG,P=(r,t)=>[s*mm(r*Math.sin(t)),mm(r*Math.cos(t))],w=[[124,a,-.0024],[117,a+.004,-.0024],[109,a+.002,-.0020],[104,a-.004,.0004],[100,a-.010,.0032],[98,a-.030,.0036],[96.8,a-.075,.0036]];tornC(SB,mul(MX(...P(124,a),-.0018),MX(0,0,0,-Math.PI/2)),.0028,'cruz',M.nik,.4);SB.add(tube(w.map(([r,t,z])=>[...P(r,t),z]),.00050,40,7),M.nik)}
 // eje de acero y tuerca del balancín
 GS(cyl(.0030,-.0078,.0392,.0004,22),M.ste,AZ)}
// freno: dos bobinas enfrentadas, con el borde de la rueda entre sus polos
{const yb=-86;for(const s of[-1,1]){const W=(z0,z1,w,h,r,m)=>GS(rbox(mm(w),mm(h),mm(z1-z0),mm(r),.009,2),m,Mm(0,yb,s*(z0+z1)/2));for(const z of[4.2,22.6])GS(placaR(redon([[-19.5,-20.5],[19.5,-20.5],[19.5,20.5],[-19.5,20.5]],2.5,4),.0014,.0003,[],2,.010).translate(0,mm(yb),mm(s>0?z:-z-1.4)),MH.bak);GS(placaR(redon([[-16.5,-17.5],[16.5,-17.5],[16.5,17.5],[-16.5,17.5]],6,6),.0171,.0006,[],2,.009).translate(0,mm(yb),mm(s>0?5.55:-22.65)),MH.bob);W(3,27,15,17,.8,MH.neg);GS(rbox(.0180,.0620,.0054,.0020,.010,2),MH.neg,Mm(0,-108.5,s*26.8))}
 GS(rbox(.0180,.0160,.0560,.0012,.010,2),MH.neg,Mm(0,-131.5,0));GS(rbox(.0400,.0030,.0700,.0008,.012,2),MH.ivo,Mm(0,-140.4,0));
 // regleta con las dos hembrillas, detrás
 // cuña negra, con la cara de las hembrillas hacia atrás y hacia arriba
 {const F=mul(Mm(-8,-125,-52,0,Math.PI),MX(0,0,0,-.727));GS(placaR([[-60,-141.9],[-34,-141.9],[-34,-116],[-44,-116],[-60,-134]],.0500,.0012,[],2,.011).applyMatrix4(MX(.0170,0,0,0,-Math.PI/2)),MH.neg);SB.push(F);PB.BRN=[MX(.0125,-.0010,0),MX(-.0125,-.0010,0)];hemE(SB,PB.BRN[0],M.red);hemE(SB,PB.BRN[1],M.blu);rotulo(SB,.0420,.0050,12,(x,w,h)=>{x.fillStyle='#e8e6e0';x.textBaseline='middle';txF(x,'FRENO  máx. 1 A ⎓',w/2,h/2,2.6)},'phf',MX(0,.0092,.00015));SB.pop();PB.BRN=PB.BRN.map(m=>mul(F,m))}}
// caja del motor, con tapa delante. MO: centro del disco; MZ: cara de delante de la caja
const MO={x:227,y:-105},MZ=26,MW=110,MHt=116;
{const cx=205,cy=-142+MHt/2+.4;const w=55,h=MHt/2,cj=(e,r)=>redon([[-w-e,-h-e],[w+e,-h-e],[w+e,h+e],[-w-e,h+e]],r,8);G_(placaR(cj(.1,9.5),.0526,.0012,[],3,.012,40),MH.ivo,Mm(cx,cy,-40)).add(placaR(cj(-.25,9.2),.0040,.0002,[],1,.03),M.blk2,Mm(cx,cy,9.1)).add(placaR(cj(0,9.5),.0230,.0052,[],5,.012,34),MH.ivo,Mm(cx,cy,3));G_(rbox(.1040,.0100,.0040,.0010,.02,2),MH.ivo,Mm(cx,cy,2));tornC(PB,mul(Mm(cx-28,-96,MZ-.2),AZ),.0030,'ran',M.nik,.5);
 // índice fijo, encima del disco
 G_(rbox(.0150,.0110,.0150,.0010,.01,2),MH.neg,Mm(MO.x,-105+33.5+17,MZ+7));G_(placaR([[-6.5,5.5],[-1,-8.5],[1,-8.5],[6.5,5.5]].reverse(),.0010,.0002,[],1,.02),MH.bla,Mm(MO.x,-105+33.5+17,MZ+14.6));
 // hembrillas, en el costado derecho: arriba, la alimentación
 const S=(y,z)=>mul(Mm(cx+MW/2,y,z),MX(0,0,0,0,Math.PI/2));PB.MOT=[S(-48,-27),S(-48,-9)];hemE(PB,PB.MOT[0],M.red);hemE(PB,PB.MOT[1],M.blu);hemE(PB,S(-84,-27),M.red);hemE(PB,S(-84,-9),M.blu);rotulo(PB,.0420,.0600,9,(x,w,h)=>{x.fillStyle='#33383c';x.textBaseline='middle';txF(x,'MOTOR',w/2,5,3.4,'center',700);txF(x,'24 V ⎓  máx. 650 mA',w/2,10.4,2.9);txF(x,'MEDIDA',w/2,40.5,3)},'phm',mul(Mm(cx+MW/2+.15,-58,-18),MX(0,0,0,0,Math.PI/2)))}
// placa de características, en la peana
rotulo(PB,.0480,.0200,9,(x,w,h)=>{x.fillStyle='#d9dadb';x.fillRect(0,0,w,h);x.strokeStyle='#55595d';x.lineWidth=.35;x.strokeRect(.8,.8,w-1.6,h-1.6);x.fillStyle='#22262a';x.textBaseline='middle';txF(x,'PÉNDULO DE TORSIÓN',w/2,5,3.1,'center',700);txF(x,'Freno: máx. 1 A ⎓ (2 A, poco tiempo)',w/2,10,2.2);txF(x,'Motor: 24 V ⎓   650 mA',w/2,14.6,2.4)},'php',mul(Mm(112,-141.85,-38),MX(0,0,0,-Math.PI/2)));
/* ================= lo que gira ================= */
// ROT: la rueda de cobre con su flecha blanca y su cubo
const ROT=new THREE.Group();EJ.add(ROT);const RB=new Body(ROT);{const R=94,r=75.5,h=5.3,H=[];
 for(let k=0;k<5;k++){const f0=(-90+72*k)*DEG,f1=f0+72*DEG,q=[],P=(ra,f,s)=>{const t=Math.asin(h/ra)*s;return [ra*Math.cos(f+t),ra*Math.sin(f+t)]};const A=P(r,f0,1),Z=P(r,f1,-1),a0=Math.atan2(A[1],A[0]),a1=a0+((Math.atan2(Z[1],Z[0])-a0)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);q.push([...P(12.5,f0,1),1],[...A,7]);for(let i=1;i<14;i++){const a=a0+(a1-a0)*i/14;q.push([r*Math.cos(a),r*Math.sin(a),.01])}q.push([...Z,7],[...P(12.5,f1,-1),1]);H.push(hueco(redon(q,1,5)))}
 RB.add(placaR(circ(R,160),.0020,.0003,H,2,.0105,34).translate(0,0,-.0010),MH.cob);
 RB.add(lathe([[0,-.0068],[.0145,-.0068],[.0145,.0046],[0,.0046]],.0008,54,{cell:.006}),MH.neg,AZ).add(lathe([[0,.0040],[.0088,.0040],[.0088,.0122],[0,.0122]],.0006,40),MH.neg,AZ);for(let k=0;k<3;k++){const a=(90+120*k)*DEG;tornC(RB,mul(MX(.0088*Math.cos(a),.0088*Math.sin(a),-.0066),MX(0,0,0,-Math.PI/2)),.0024,'cruz',M.nik,k)}
 RB.add(placaR(redon([[0,109.4,0],[-5.3,99.5,1],[-5.3,78,1.5],[-1.1,69.6,.8],[1.1,69.6,.8],[5.3,78,1.5],[5.3,99.5,1]],1,3),.0009,.0002,[],2,.010).translate(0,0,.0010),MH.bla);for(const y of[80.5,90.5])tornC(RB,mul(Mm(0,y,1.9),AZ),.0018,'ran',M.nik,.4+y)}RB.done();
// LEV: el balancín, que gira en el mismo eje: mueve el extremo de fuera del muelle y lleva la flecha negra; abajo, la ranura donde se sujeta la biela. BR: del eje a la biela (mm)
const LEV=new THREE.Group();EJ.add(LEV);const LB=new Body(LEV),BR=102;
LB.add(placaR(redon([[-6,-129,5],[6,-129,5],[6,20.6,1],[-6,20.6,1]],1,5),.0030,.0006,[hoyo(0,0,3.1,20),hueco(redon([[-2.4,-123,2.3],[2.4,-123,2.3],[2.4,-61,2.3],[-2.4,-61,2.3]],2,4))],2,.0105).translate(0,0,.0336),MH.neg).add(rbox(.0120,.0030,.0246,.0010,.008,2),MH.neg,Mm(0,19.1,24.3)).add(placaR(redon([[-5.6,17.6,.6],[5.6,17.6,.6],[5.6,50,1],[0,62.5,0],[-5.6,50,1]],1,4),.0026,.0004,[],2,.009).translate(0,0,.0121),MH.neg);
LB.add(ring(.0032,.0068,.0366,.0384,.0004,28),M.nik,AZ).add(tuercaP(.0052,.0034),M.nik,mul(Mm(0,0,38.4),AZ)).add(rbox(.0074,.0070,.0070,.0008,.01,2),MH.neg,Mm(-1.2,46.2,8.7));tornC(LB,mul(Mm(0,46.2,14.7),AZ),.0024,'ran',M.nik,.5);
// abrazadera de la biela en la ranura
LB.add(cyl(.0052,.0366,.0386,.0005,24),M.nik,mul(Mm(0,-BR,0),AZ)).add(cyl(.0022,.0312,.0420,.0003,16),M.nik,mul(Mm(0,-BR,0),AZ)).add(tuercaP(.0045,.0022),M.nik,mul(Mm(0,-BR,31.5),AZ));LB.done();
// el muelle espiral: una cinta negra que se abre y se cierra según lo que giran la rueda y el balancín
const MUE=muelleP(EJ,{ri:9.4,ro:46.2,n:4.75,w:5.4,z:8.4});
// DIC: el disco del motor, con su marca blanca; BIE: la biela, entre las dos rótulas
const DIC=new THREE.Group();EJ.add(DIC);DIC.position.set(mm(MO.x),mm(MO.y),0);const DCB=new Body(DIC),EX=BR*Math.sin(HP.td*DV),BZ=.0462;
DCB.add(lathe([[0,.0272],[.0335,.0272],[.0335,.0362],[0,.0362]],.0011,84,{cell:.008}),MH.neg,AZ).add(cyl(.0050,.0200,.0290,.0004,20),M.ste,AZ).add(lathe([[0,.0360],[.0072,.0360],[.0066,.0376],[0,.0376]],.0005,30),MH.neg,AZ).add(placaR(redon([[0,31.2,.3],[-4.6,17.2,.6],[4.6,17.2,.6]],.5,3),.0010,.0002,[],1,.02).translate(0,0,.0360),MH.bla).add(cyl(.0022,.0360,.0440,.0003,16),M.nik,mul(MX(EX/1000,0,0),AZ)).add(cyl(.0050,.0360,.0380,.0004,22),M.nik,mul(MX(EX/1000,0,0),AZ));DCB.done();
const BIE=new THREE.Group();EJ.add(BIE);const BIB=new Body(BIE),BL=MO.x+BR*Math.sin(HP.z0*DV);{const X=MX(0,0,0,0,0,-Math.PI/2),e=new THREE.SphereGeometry(.0070,26,18);BIB.add(cyl(.0030,.0150,mm(BL)-.0150,.0003,20,{cell:.016}),MH.neg,X);for(const s of[0,1]){const m=s?mul(MX(mm(BL),0,0),MX(0,0,0,0,0,Math.PI/2)):X;BIB.add(e,M.ste,m).add(lathe([[0,.0052],[.0048,.0052],[.0048,.0215],[.0036,.0228],[0,.0228]],.0005,26),M.ste,m)}}BIB.done();
// los dos mandos del motor, encima de la caja: a la derecha, el aproximado; a la izquierda, el fino
const MAN=[[178,-7],[229,-7]].map(([x,z],i)=>mandoP(EJ,mul(Mm(x,-25.6,z),MX(0,0,0,-Math.PI/2)),PB,i));
PB.done();AB.done();SB.done();
/* ================= los aparatos ================= */
const FUE=fuenteU(SC),REC=rectif(SC),AMP=amperim(SC),CRG=new THREE.Group();SC.add(CRG);const CRO=stopwatch(MX(),[[-4,36],[-13,46],[-26,50],[-38,44],[-41,30],[-36,16],[-37,2]]);CRG.add(CRO.B.g);
/* ----- los cables ----- */
// de la continua al motor (mr, ma), de la alterna al rectificador (a1, a2), del rectificador al freno (br) y, pasando por el amperímetro, de vuelta (bb, ab); red: el de la corriente
const CAB={mr:new Cabo(M.red),ma:new Cabo(M.blu),a1:new Cabo(M.yel,M.yel,90),a2:new Cabo(M.yel,M.yel,90),br:new Cabo(M.red),bb:new Cabo(M.blu),ab:new Cabo(M.blu,M.blu,90)},CRE=new CabV(M.cab,.0032,80);
// PQM: dónde queda el puente cuando se deja en la mesa, delante de la fuente
const PQM=new THREE.Matrix4();
function cablea(){SC.updateMatrixWorld(true);const r=.0019,F=FUE.g.matrixWorld,E=EJ.matrixWorld,R=REC.g.matrixWorld,A=AMP.g.matrixWorld,px=PEN.position.x,pz=PEN.position.z,X=v=>px+mm(v),Z=v=>pz+mm(v),fx=FUE.g.position.x,fz=FUE.g.position.z,ax=AMP.g.position.x,az=AMP.g.position.z,zb=Z(-64),zf=Z(76),xi=X(-155),
 // los puntos de la mesa: [x, z] o [x, z, altura]
 U=(c,a,b,L,o)=>c.pon(a,b,L.map(([x,z,y])=>[x,y??r,z]),o),rj=mul(F,FUE.mt('rj')),nz=mul(F,FUE.mt('az')),t1=mul(F,FUE.mt('a1')),t2=mul(F,FUE.mt('a2')),fr=mul(E,PB.BRN[0]),fa=mul(E,PB.BRN[1]),mr=mul(E,PB.MOT[0]),ma=mul(E,PB.MOT[1]);
 // los dos tramos finales hasta la regleta del freno: el rojo, por dentro; el azul, por fuera
 const zr=[[X(-80),zb-.0065],[X(-50),zb-.0170],[X(-30),zb-.0310,.008]],za=[[X(-95),zb-.0140],[X(-60),zb-.0320],[X(-24),zb-.0425],[X(-2),zb-.0385,.008]];
 if(TALL){
  U(CAB.mr,rj,mr,[[fx-.034,fz+.040,.012],[fx-.002,fz+.0330],[X(200),zb-.0200],[X(270),zb-.0110],[X(304),Z(-50),.006]],{ga:.45,gb:-.25});
  U(CAB.ma,nz,ma,[[fx-.044,fz+.048,.007],[fx-.004,fz+.0400],[X(200),zb-.0130],[X(270),zb-.0040],[X(311),Z(-30),.006]],{ga:.45,gb:-.12});
  U(CAB.a2,t1,mul(R,REC.s.a1),[[fx+.096,fz+.0310,.016],[X(278),fz+.0290],[X(310),Z(-64)],[X(313),Z(10)],[X(307),Z(86)],[X(289),Z(105),.008],[X(282),Z(108),.044]],{ga:1.35,gb:1.5});
  U(CAB.a1,t2,mul(R,REC.s.a2),[[fx+.073,fz+.0190,.012],[fx+.096,fz+.0190],[X(280),fz+.0190],[X(317),Z(-70)],[X(320.5),Z(20)],[X(317),Z(140)],[X(298),Z(186),.010],[X(286),Z(190),.046]],{ga:.55,gb:1.5});
  U(CAB.br,mul(R,REC.s.ma),fr,[[X(161),Z(173),.028],[X(161),Z(146),.005],[X(158),Z(112)],[X(120),zf+.0090],[X(20),zf+.0070],[xi+.016,zf+.0072],[xi-.0060,zf+.0050],[xi-.0100,Z(50)],[xi-.0105,Z(-40)],[xi-.0065,zb-.0040],[xi+.014,zb-.0065],...zr],{ga:-1.9,gb:-.35});
  U(CAB.bb,mul(A,AMP.s.a),fa,[[ax-.034,zf+.0200,.012],[X(20),zf+.0145],[xi+.010,zf+.0147],[xi-.0125,zf+.0110],[xi-.0175,Z(50)],[xi-.0180,Z(-44)],[xi-.0135,zb-.0100],[xi+.010,zb-.0140],...za],{ga:Math.PI,gb:0});
  U(CAB.ab,mul(A,AMP.s.c),mul(R,REC.s.me),[],{ga:1.9,gb:-1.9,s:.008});
  PQM.copy(MX(-.040-fx,.0064,.128-fz,0,.5))}
 else{
  U(CAB.mr,rj,mr,[[fx-.036,fz+.060,.012],[fx+.004,fz+.0700],[fx+.070,fz+.0480],[X(-160),zb-.0270],[X(-70),zb-.0470],[X(-20),zb-.0550],[X(40),zb-.0500],[X(120),zb-.0325],[X(270),zb-.0150],[X(308),Z(-52),.006]],{ga:.35,gb:-.25});
  U(CAB.ma,nz,ma,[[fx-.042,fz+.068,.008],[fx+.004,fz+.0775],[fx+.070,fz+.0555],[X(-160),zb-.0200],[X(-70),zb-.0400],[X(-20),zb-.0480],[X(40),zb-.0430],[X(120),zb-.0255],[X(276),zb-.0060],[X(317),Z(-34),.006]],{ga:.35,gb:-.12});
  U(CAB.br,mul(R,REC.s.ma),fr,[[xi-.0088,Z(70),.010],[xi-.0088,Z(40)],[xi-.0092,Z(-20)],[xi-.0085,zb+.0040],[xi+.010,zb-.0055],...zr],{ga:2.1,gb:-.35});
  U(CAB.bb,mul(A,AMP.s.a),fa,[[ax-.028,az-.108,.016],[ax+.012,az-.112],[fx+.030,fz+.0860],[fx+.078,fz+.0620],[xi+.002,zb-.0125],...za],{ga:Math.PI,gb:0});
  U(CAB.ab,mul(A,AMP.s.c),mul(R,REC.s.me),[],{ga:1.35,gb:3.9,s:.008});
  U(CAB.a1,t2,mul(R,REC.s.a1),[],{ga:-.30,gb:2.95,s:.02});U(CAB.a2,t1,mul(R,REC.s.a2),[],{ga:.45,gb:3.4,s:.02});
  PQM.copy(MX(.034,.0064,.028,0,.35))}
 PQM.multiply(MX(0,0,0,0,0,Math.PI/2));
 const m=mul(F,FUE.B.RED),e=p=>enM(m,p),z0=SCN.tbl.z0,q=e([0,0,0]),x=q[0]-.030;CRE.pon([e([0,0,.038]),e([0,-.001,.050]),[q[0]-.004,.030,e([0,0,.075])[2]],[x,.0032,(e([0,0,.09])[2]+z0)/2],[x,.0032,z0+.030],[x,.0010,z0-.0020],[x,-.0150,z0-.0115],[x,-.0700,z0-.0130],[x,-.3000,z0-.0135]],{s:.013})}
/* ================= lo que se mueve: su sombra va con ello ================= */
for(const o of[ROT,LEV,MUE.g,DIC,BIE,FUE.PO,AMP.ag])LUZ.movil(o);for(const k of MAN)LUZ.movil(k.g,{sim:true});LUZ.movil(FUE.kv.g,{sim:true});
