// la sombra del tablero (una losa común de 1,1 m) acaba donde acaba esta mesa
for(const b of BODIES)for(const q of b.casters||[])if(q.layers.mask===2&&q.userData.noFit){const p=q.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,cl(p.getX(i),TBL.x0+.002,TBL.x1-.002));p.needsUpdate=true;q.geometry.computeBoundingBox();q.geometry.computeBoundingSphere()}
/* ================= el aparato: base, cojinete y manivela ================= */
// La misma pintura martelé del motor, más gris, como la de la foto. Lo que gira con la manivela recibe la luz según hacia dónde mira en cada momento (LGI), no la que le daba parado
const copia=(m,hex,o={})=>{const u=m.userData.o;return mat(hex,m.roughness,m.metalness,Object.assign({},u,o,{frag:(u.frag||'')+(o.frag||''),head:(u.head||'')+(o.head||''),uniforms:Object.assign({},u.uniforms||{},o.uniforms||{})}))};
const LGI=(()=>{const c=Array.from({length:9},()=>V3()),A=[3.141593,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];for(const q of COARSE?ENVD.m:ENVD.g){const [x,y,z]=q,Y=[.282095,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)];c.forEach((v,i)=>{v.x+=q[3]*Y[i]*A[i];v.y+=q[4]*Y[i]*A[i];v.z+=q[5]*Y[i]*A[i]})}return {head:'uniform vec3 uSH[9];vec3 shE(vec3 n){return uSH[0]*.282095+.488603*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)+1.092548*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[8]*.546274*(n.x*n.x-n.y*n.y);}',uniforms:{uSH:{value:c}},frag:'{vec3 nw=inverseTransformDirection(normal,viewMatrix);IR.rgb=max(shE(nw),vec3(.0))*(.45+.55*IR.a)+vec3(.50,.46,.40)*max(0.,.5-.5*nw.y);}'}})();
const MAR=copia(MP.mar,'#a3a9ae',{id:'marG'}),MARM=copia(MP.mar,'#a3a9ae',Object.assign({id:'marM'},LGI));
// Medidas (m). El eje del cilindro va a lo largo de x, a la altura YC; XS: extremo del cilindro que se enrosca en el eje; RC: radio de la parte en que roza la cinta; RBO: el de los rebordes
const YC=.058,RC=.0225,RBO=.025,LR=.011,XS=.022,ZB=RC+.0004,XB1=.0065,XB2=-.0065,HB=.0280,XV=-.082,ZV=-.030;
const BAS=new Body(SC);{const m=MAR,cx=-.166,w=.196;
 BAS.add(rbox(w,HB-.0004,.074,.0034,.012,3),m,MX(cx,(HB+.0004)/2,-.022)).add(rbox(.0008,.0080,.0150,.0003,.01),M.blk2,MX(cx-w/2-.0001,.0140,-.0320));
 for(const [x,z] of[[cx-.080,-.050],[cx-.080,.006],[cx+.075,-.050],[cx+.075,.006]])BAS.add(cyl(.0060,.0000,.0006,.0002,20),M.gom,MX(x,0,z));
 BAS.add(rbox(.158,HB-.0012,.040,.0032,.012,3),m,MX(.007,HB/2,-.027));
 // cojinete: bloque con la cabeza redonda, más bajo que el tablero
 {const p=[[-21,-9],[47,-9],[47,24],[30,30]];for(let i=0;i<=22;i++){const a=.10+i/22*(Math.PI-.10);p.push([20.5*Math.cos(a),YC*1000+20.5*Math.sin(a)])}BAS.add(perfX(p.map(q=>[-q[0],q[1]]).reverse(),.054,.090,.0022),m)}
 BAS.add(ring(.0062,.0135,.0895,.0912,.0005,40),M.nik,mul(MX(0,YC,0),AXX));
 // prisionero que sujeta la varilla curvada
 BAS.add(ring(.0062,.0105,HB-.0005,HB+.0040,.0008,34),m,MX(XV,0,ZV))}
BAS.done();
/* ----- lo que gira: el casquillo de plástico blanco, la manivela y el cilindro ----- */
const uGI={uGi:{value:0}},GIRO='mat3 gR(float a){float c=cos(a),s=sin(a);return mat3(c,0.,s,0.,1.,0.,-s,0.,c);}\n'; // el dibujo del metal gira aunque su luz no: el eje de cada pieza torneada es y
const EJE=new Body(SC);{const po=mat('#efeee8',.38,0,{cloud:.12,id:'pom',uniforms:uGI,head:'uniform float uGi;'+GIRO,frag:'{vec3 p=gR(uGi)*vOP;vec4 a=tri(p*21.,normalize(gR(uGi)*vON));diffuseColor.rgb*=.93+.10*a.g-.22*a.b;}'});
 const g=lathe([[0,0],[.0112,0],[.0112,.0215],[.0142,.0235],[.0142,.0312],[0,.0312]],.0007,48);const q=new THREE.Group();SC.add(q);q.rotation.z=-Math.PI/2;q.position.set(XS+.0003,YC,0);EJE.g.parent.remove(EJE.g);q.add(EJE.g);EJE.add(g,po)}EJE.done();
const LM_=.092,MAN=new THREE.Group();SC.add(MAN);MAN.position.set(0,YC,0);const MAB=new Body(MAN),PUB=new Body(MAN);{const m=MARM,x0=.0920;
 // cubo, con el tornillo moleteado que lo aprieta; brazo en U y mango negro. El brazo va hacia −y
 MAB.add(cyl(.0060,x0-.0030,x0+.0010,.0002,24),M.nik,AXX).add(cyl(.0118,x0,x0+.0215,.0016,40),m,AXX).add(cyl(.0060,x0+.0200,x0+.0228,.0006,28),M.nik,AXX).add(cyl(.0030,.0100,.0165,.0003,16),M.nik,MX(x0+.0105,0,0)).add(lathe([[0,.0160],[.0068,.0160],[.0076,.0170],[.0076,.0212],[.0066,.0224],[0,.0224]],.0006,60,{mod:KN(26,.07),r0:.0060}),mat('#8c9194',.42,.35,{grain:.00003,gs:.02,cloud:.2,scr:.3,id:'mol'}),MX(x0+.0105,0,0));
 MAB.add(perfX([[-10.5,-4],[-7.4,-LM_*1000],[7.4,-LM_*1000],[10.5,-4]],x0+.0050,x0+.0092,.0008),m);for(const s of[-1,1])MAB.add(perfX(s<0?[[-10.6,-3],[-7.6,-LM_*1000+3],[-4.6,-LM_*1000+3],[-6.6,-3]]:[[6.6,-3],[4.6,-LM_*1000+3],[7.6,-LM_*1000+3],[10.6,-3]],x0+.0086,x0+.0160,.0010),m);
 MAB.add(cyl(.0086,x0+.0020,x0+.0180,.0014,34),m,mul(MX(0,-LM_,0),AXX));tornC(MAB,mul(MX(x0+.0020,-LM_,0),MX(0,0,0,0,0,Math.PI/2)),.0042,'ran',M.nik,.5);MAB.done();
 PUB.add(lathe([[0,x0+.0182],[.0066,x0+.0182],[.0078,x0+.0200],[.0076,x0+.0500],[.0092,x0+.0900],[.0088,x0+.0975],[.0060,x0+.1000],[0,x0+.1000]],.0014,40,{cell:.012}),mat('#141517',.24,0,Object.assign({cloud:.3,scr:.5,wear:.2,id:'pun'},LGI)),mul(MX(0,-LM_,0),AXX));PUB.done()}
/* ================= los tres cilindros ================= */
// Eje y: 0, la cara del agujero de la sonda; L, la cara del vástago roscado. De pie en la mesa, el vástago queda arriba
const CIL=[{n:'Latón 1280 g',m:1.280,L:.094,c:385,h:.045},{n:'Latón 640 g',m:.640,L:.044,c:385,h:.030},{n:'Aluminio 390 g',m:.390,L:.094,c:897,h:.045}];
const uCA={uCa:{value:0}}; // calor que se enseña con el botón naranja (0 a 1)
const METT=(id,col,ro,tono)=>{const T=TORN(.085,id==="a"?.34:.24);return mat(col,ro,.96,{id:'cil'+id,vhead:T.vhead,vert:T.vert,rad:T.rad+'radiance*=mix(.30,1.,smoothstep(0.,.0030,vWP.y))*mix(.80,1.,smoothstep(0.,.0180,vWP.y));',uniforms:Object.assign({},uGI,uCA),head:'uniform float uGi,uCa;varying vec3 vAx,vRd;'+GIRO,dust:.02,frag:`{vec3 p=gR(uGi)*vOP,n=normalize(gR(uGi)*vON);float r=length(vOP.xz),cara=step(.7,abs(n.y));
 // torneado: surcos a lo largo del eje en la pared y en círculos en las caras
 float u=mix(vOP.y,r,cara),s1=texture2D(tN,vec2(u*46.,.31)).a,s2=texture2D(tN,vec2(u*17.,.77)).a,s3=texture2D(tN,vec2(u*170.,.12)).a;float w=clamp((.00022/max(fwidth(u),1e-7)-.3)/1.2,0.,1.),w2=clamp((.0011/max(fwidth(u),1e-7)-.3)/1.2,0.,1.);
 vec4 a=tri(p*13.,n),b=tri(p*37.+.3,n);float roce=(1.-cara)*step(r,${(RC+.0006).toFixed(5)}),mk=smoothstep(.50,.72,texture2D(tN,vec2(vOP.y*27.,.55)).a)*(.55+.45*a.g);
 float ox=smoothstep(.46,.80,a.g*.75+b.g*.35);diffuseColor.rgb*=(.90+.14*s2+(s1-.5)*.16*w2+(s3-.5)*.14*w)*mix(vec3(1.),${tono},ox*mix(.60,.25,roce));diffuseColor.rgb*=1.-.10*roce*mk;
 roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.05+.03*ox+.12*b.b+(s2-.5)*.08+.03*roce*mk,.10,.8);normal=bumpN(normal,-vViewPosition,((s3-.5)*w+(s1-.5)*1.6*w2)*.0000030);
 // taladro del reborde
 if(cara<.5&&r>${(RBO-.0012).toFixed(4)}&&vOP.y<.012){vec2 q=vec2(atan(p.x,p.z)*r,vOP.y-.0055);float d=length(q);float k=1.-smoothstep(.0015-fwidth(d),.0015,d);diffuseColor.rgb*=1.-.94*k;metalnessFactor*=1.-k;}}`,
 after:'totalEmissiveRadiance+=vec3(1.,.20,.03)*uCa*step(-.05,vWP.z)*step(.03,vWP.y)*(.35+.65*(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.)));'})};
const MLA=METT('l','#dcc286',.17,'vec3(.88,.80,.66)'),MAL=METT('a','#c6ccd4',.20,'vec3(.88,.90,.92)'),PASTA=mat('#d9d8d2',.62,0,{grain:.00012,gs:.012,cloud:.3,id:'pas'});
CIL.forEach((c,i)=>{const g=c.g=new THREE.Group();SC.add(g);const B=c.B=new Body(g),mt=i===2?MAL:MLA,L=c.L,rh=.0030;
 B.add(lathe([[0,c.h],[rh,c.h],[rh,.0012],[rh+.0011,0],[RBO,0],[RBO,LR],[RC,LR],[RC,L-LR],[RBO,L-LR],[RBO,L],[0,L]],.0005,84,{cell:.009}),mt).add(cyl(.0039,L-.001,L+.0092,.0005,24),mt).add(rosca(.0038,.0044,L+.0010,L+.0088,.00125,{n:26,q:6}),mt);
 // pasta térmica en la boca del agujero
 B.add(new THREE.TorusGeometry(rh+.0004,.0007,8,30).rotateX(Math.PI/2).scale(1.05,1,.94),PASTA,MX(0,.0005,0));B.done()});
/* ================= la varilla curvada, con el dinamómetro, la cinta y la pesa ================= */
const YH=.4260,GYH=-.42; // altura del agujero de la varilla; hacia dónde miran las escalas
const VAR=new THREE.Group();SC.add(VAR);VAR.position.set(XV,HB,ZV);const VAB=new Body(VAR);{const dx=XB1-XV,dz=ZB-ZV,l=Math.hypot(dx,dz),R=l/2,yc=YH+.026-HB,m=mat('#c3c6c8',.33,.80,{cloud:.3,scr:.35,id:'var',frag:'{float v=texture2D(tN,vec2(vOP.y*1.6,vOP.x*22.+vOP.z*17.)).a;roughnessFactor*=.80+.4*v;diffuseColor.rgb*=.93+.12*v;}'}),P=[];for(let i=0;i<=12;i++)P.push(V3(0,-.012+(yc+.012)*i/12,0));for(let i=1;i<=26;i++){const a=Math.PI*(1-i/26);P.push(V3(dx*(.5+.5*Math.cos(a)),yc+R*Math.sin(a),dz*(.5+.5*Math.cos(a))))}P.push(V3(dx,yc-.006,dz));
 const C=new THREE.CatmullRomCurve3(P,false,'centripetal');VAB.add(new THREE.TubeGeometry(C,120,.0060,18,false),m);
 // el extremo, aplastado y taladrado
 const h=new THREE.Path();h.absellipse(0,mm(-20),.0052,.0036,0,2*Math.PI,true);VAB.add(sheet([[-5.6,0],[-6.6,-7],[-7,-20],[-5,-26],[0,-28],[5,-26],[7,-20],[6.6,-7],[5.6,0]],.0042,.0010,[h]).translate(0,0,-.0021),m,mul(MX(dx,yc-.006,dz),MX(0,0,0,0,GYH)))}VAB.done();
const TOP=new THREE.Group();SC.add(TOP);TOP.position.set(XB1,YC,ZB); // de la varilla al cilindro: mosquetón, dinamómetro, anilla y cinta; gira un poco sobre el punto en que la cinta toca el cilindro
const YTP=YH-YC;{const B=new Body(TOP),c=[[0,0],[3.4,-.6],[6.4,-3.4],[7.6,-8],[8.8,-22],[9.6,-34],[8.4,-41.5],[4.6,-45.6],[0,-46.8],[-4.6,-45.6],[-8.4,-41.5],[-9.4,-34],[-8.0,-22],[-7.0,-8],[-5.8,-3.2],[-3.2,-.6]],p=c.map(q=>V3(mm(q[0]),mm(q[1]),0)),K=new THREE.CatmullRomCurve3(p,true,'centripetal');
 const mq=mul(MX(0,YTP-.0010,0,0,GYH+.62),MX(0,-.0004,0));B.add(new THREE.TubeGeometry(K,120,.0021,12,true),MP.cro,mq).add(ring(.0021,.0032,-.0230,-.0195,.0005,20),MP.cro,mul(mq,MX(.0089,-.0010,0,0,0,-.07))).add(cyl(.0026,-.0420,-.0385,.0006,16),M.nik,mul(mq,MX(.0089,0,0,0,0,.05)));B.done();TOP.m=B}
const DG=[{n:100,c:'#14663a'},{n:10,c:'#14663a'}].map(o=>dinV(SC,Object.assign({gh:Math.PI/2-GYH},o)));
const YO=YTP-.0010-.0468+.0021+.0021; // origen del dinamómetro colgado, sobre el alambre de abajo del mosquetón
const CIN=mat('#e9e5d8',.36,0,{cloud:.15,scr:.25,id:'cin',frag:'{float c=abs(dot(normalize(vViewPosition),normalize(vNormal)));diffuseColor.rgb*=mix(1.06,.90,c);}'}),WC=.0050,TC=.0005;
const ANS=new THREE.Group(),ANI_=new Body(ANS);TOP.add(ANS);{const R=.0072,r=.0010;// anilla de arriba: su centro, en el origen; la cinta sale de abajo
 ANI_.add(anilla(R,r),MP.cro);const y=-R;ANI_.add(rbox(WC,.0135,TC*2.2,.0004,.01),CIN,MX(0,y-.0070,0)).add(new THREE.CylinderGeometry(r+.0008,r+.0008,WC,18).rotateZ(Math.PI/2),CIN,MX(0,y,0)).add(rbox(WC+.0008,.0030,.0022,.0005,.01),MP.cro,MX(0,y-.0058,0));ANI_.done()}
const tira=()=>{const g=new THREE.Group(),B=new Body(g),n=12,P=[],N=[];for(let i=0;i<=n;i++){P.push(V3(0,-i/n,-TC));N.push(V3(0,0,1))}B.add(fleje(P,N,WC,TC),CIN);B.done();return g};
const TIR1=tira();TOP.add(TIR1);
{const B=new Body(SC),P=[],N=[],n=150;for(let i=0;i<=n;i++){const a=i/n*4*Math.PI,t=i/n;P.push(V3(XB1+(XB2-XB1)*t,YC-RC*1.004*Math.sin(a),RC*1.004*Math.cos(a)));N.push(V3(0,-Math.sin(a),Math.cos(a)))}B.add(fleje(P,N,WC,TC),CIN);B.done()}
// de la cinta para abajo: la segunda tira, su anilla, el cordón y la pesa; todo se balancea sobre el cilindro
const LOW=new THREE.Group();SC.add(LOW);LOW.position.set(XB2,YC,ZB);const TIR2=tira();LOW.add(TIR2);
const BAJ=new THREE.Group();LOW.add(BAJ);{const R=.0072,r=.0010,B=new Body(BAJ);B.add(anilla(R,r),MP.cro).add(rbox(WC,.0135,TC*2.2,.0004,.01),CIN,MX(0,R+.0070,0)).add(new THREE.CylinderGeometry(r+.0008,r+.0008,WC,18).rotateZ(Math.PI/2),CIN,MX(0,R,0)).add(rbox(WC+.0008,.0030,.0022,.0005,.01),MP.cro,MX(0,R+.0058,0));B.done()} // el origen, en el centro de la anilla
const HP=.0420; // de la anilla a lo alto del pomo de la pesa
const PES=[pesaF(SC,.046,.098,.0215,'5 kg'),pesaF(SC,.027,.054,.0145,'1 kg')];
// cordón de algodón: pasa por la anilla, baja por los dos lados del pomo y se ata al cuello
const cdM=cordMat('pes','#d9d0b8',{r:.0011,paso:.0030,cabos:3,man:.8});
const COR=PES.map((p,k)=>{const g=new THREE.Group();BAJ.add(g);const B=new Body(g),y1=-HP,yr=y1-(p.y1-p.yr),yn=y1-(p.y1-p.yn),rr=p.rp+.0014,rn=p.rn+.0018,a=.35,X=(r,y,s)=>[s*r*Math.cos(a),y,s*r*Math.sin(a)];
 const L=[];const top=-.0072-.0010-.0012;L.push([0,top+.0022,.0014]);B.add(cordon([X(rn,yn,-1),X(rr*.98,yr-.006*(k?.6:1),-1),X(rr,yr,-1),X(rr*.86,yr+.007,-1),X(.0030,top-.0065,-1),[-.0010,top-.0010,0],[0,top+.0022,0],[.0010,top-.0010,0],X(.0030,top-.0065,1),X(rr*.86,yr+.007,1),X(rr,yr,1),X(rr*.98,yr-.006*(k?.6:1),1),X(rn,yn,1)],.0011,110),cdM);
 // vueltas al cuello, nudo y cabos sueltos
 for(const d of[.0005,.0027])B.add((()=>{const t=[];for(let i=0;i<=24;i++){const q=i/24*2*Math.PI;t.push([rn*Math.cos(q),yn+d+.0003*Math.sin(3*q),rn*Math.sin(q)])}return cordon(t,.0011,60)})(),cdM);
 B.add(new THREE.SphereGeometry(.0021,14,10).scale(1.15,1.2,1),cdM,MX(0,top-.0045,0));const zf=rn*1.0;B.add(new THREE.SphereGeometry(.0020,14,10),cdM,MX(.002,yn,zf+.0008));const cb=k?[[[.002,yn,zf+.0010],[.0055,yn+.0004,zf+.0036],[.0100,yn-.0008,zf+.0062],[.0140,yn-.0024,zf+.0078]],[[.002,yn,zf+.0010],[-.0020,yn+.0003,zf+.0045],[-.0062,yn-.0010,zf+.0070],[-.0104,yn-.0025,zf+.0086]]]:[[[.002,yn,zf+.0010],[.0055,yn+.0002,zf+.0040],[.0095,yn-.0022,zf+.0070],[.0140,yn-.0044,zf+.0104]],[[.002,yn,zf+.0010],[-.0020,yn+.0002,zf+.0045],[-.0064,yn-.0022,zf+.0078],[-.0112,yn-.0044,zf+.0106]]];for(const q of cb)B.add(cordon(q,.0010,24),cdM);
 B.done();return g});
/* ================= la sonda de temperatura, su pinza y la mordaza ================= */
const XP=-.135,XQ=-.171,ZQ=ZF+.0174,ACQ=mat('#aeb4ba',.42,.72,{cloud:.3,scr:.45,wear:.4,wcol:'#dfe3e6',id:'acq',frag:'{float v=texture2D(tN,vec2(vOP.y*1.4,vOP.x*31.+vOP.z*27.)).a;roughnessFactor*=.80+.4*v;diffuseColor.rgb*=.92+.14*v;}'});
{const B=new Body(SC);tableClamp(B,XQ,ZF,TH,{y0:.0001});rodQ(B,XQ,ZF+.016+.0014,-.062,.205,ACQ);
 // nuez doble negra que une la varilla cuadrada con el vástago de la pinza, los dos verticales
 const y=.176;jaw(B,mul(MX(XQ,y,ZQ),MX(0,0,0,-Math.PI/2,0,Math.PI,'XYZ')));jaw(B,mul(MX(XP,y,ZQ),MX(0,0,0,-Math.PI/2,0,0,'XYZ')));B.add(rbox(.0060,.0220,.0260,.0010,.01),MP.pas,MX((XP+XQ)/2,y,ZQ));B.done()}
{const B=new Body(SC),D=.080,cb=ZQ/D,sb=Math.sqrt(1-cb*cb),yJ=YC+D*sb,vd=mat('#5f6b69',.40,.25,{grain:.00004,gs:.022,cloud:.3,scr:.3,wear:.6,wcol:'#a3aaa8',id:'pzu'});
 const m=new THREE.Matrix4().makeBasis(V3(0,sb,cb),V3(1,0,0),V3(0,cb,-sb)).setPosition(XP,YC,0);pinzaC(B,m,.0020,.0660,.0044,true);
 // articulación con su palomilla y vástago
 B.add(cyl(.0105,-.0085,.0085,.0012,34),vd,mul(MX(XP,yJ,ZQ),AXX)).add(rbox(.0110,.0180,.0100,.0016,.006),vd,mul(m,MX(.0690,0,0))).add(cyl(.0060,-.0104,-.0084,.0005,24),M.nik,mul(MX(XP,yJ,ZQ),AXX));wingAt(B,mul(MX(XP+.0085,yJ,ZQ),MX(0,0,0,0,0,-Math.PI/2)),M.nik,.006);
 B.add(lathe([[0,.0060],[.0072,.0060],[.0072,.0300],[.0050,.0325],[.0050,.1500],[0,.1500]],.0008,28,{cell:.02}),vd,MX(XP,yJ,ZQ));B.done()}
const SDA=new THREE.Group();SC.add(SDA);SDA.rotation.z=Math.PI/2;const SOB=sondaPt(SDA,.160);// el eje de la sonda, hacia −x; la punta, en el origen
// sargento que aprieta la base contra la mesa
{const B=new Body(SC),x=-.100,ch=mat('#2c3634',.36,.45,{cloud:.3,scr:.45,wear:.6,wcol:'#8d9492',id:'sar'}),z0=-.0060,z1=ZF+.0110,yt=HB+.0002,yb=-TH-.0560,q=.0085;
 B.add(perfX([[z0*1000,yt*1000],[(z1-.004)*1000,yt*1000],[z1*1000,(yt-.004)*1000],[z1*1000,(yb+.004)*1000],[(z1-.004)*1000,yb*1000],[.012*1000-14,yb*1000],[-2,(yb-q)*1000],[(z1+q-.006)*1000,(yb-q)*1000],[(z1+q)*1000,(yb-q+.006)*1000],[(z1+q)*1000,(yt+q-.006)*1000],[(z1+q-.006)*1000,(yt+q)*1000],[(z0+.003)*1000,(yt+q)*1000],[z0*1000,(yt+q-.003)*1000]],x-.0080,x+.0080,.0012),ch);
 const zs=.0080;B.add(cyl(.0034,yb-.050,-TH-.0070,.0005,20,{cell:.03}),M.nik,MX(x,0,zs)).add(rosca(.0034,.0041,yb-.034,-TH-.0110,.0015,{n:22,q:5}),M.nik,MX(x,0,zs)).add(lathe([[0,-TH-.0090],[.0050,-TH-.0090],[.0092,-TH-.0040],[.0092,-TH-.0006],[0,-TH-.0006]],.0006,30),M.nik,MX(x,0,zs));
 const l=[];for(let i=0;i<=28;i++){const a=Math.PI/2+i/28*2*Math.PI;l.push([.0100*Math.cos(a)*(1+.25*Math.sin(a)),yb-.0610+.0120*Math.sin(a),0])}B.add(tube(l,.0021,70,10),MP.cro,MX(x,0,zs,0,.6));B.done()}
/* ================= la mesa: termómetro, cronómetro y lo que no se usa ================= */
// sitio de cada cosa: apaisado y vertical
// en vertical, el otro dinamómetro y el calibre quedan más a la izquierda, fuera de la vista de partida, para que el montaje se vea más grande
const LAY={S:{ter:[-.372,.000,-.32],chr:[-.470,-.006,-.25],cil:[[-.292,-.178],[-.356,-.185]],pes:[-.434,-.193],din:[-.470,-.127,.02],cal:[-.292,-.264,-.03]},T:{ter:[-.222,-.090,-.36],chr:[-.304,.015,-.25],cil:[[-.100,-.186],[-.100,-.252]],pes:[-.166,-.292],din:[-.575,-.120,.02],cal:[-.590,-.230,-.03]}};
const TER=termoMano(MX()),TGR=new THREE.Group();SC.add(TGR);TGR.add(TER.B.g,TER.d);
const CRO=stopwatch(MX(),[[-4,36],[-13,46],[-26,50],[-38,44],[-41,30],[-36,16],[-37,2]]),CGR=new THREE.Group();SC.add(CGR);CGR.add(CRO.B.g);
const CBS=[]; // cable de la sonda: uno por cada sitio de la sonda y disposición
// del conector del termómetro, por arriba y a un lado, hasta la mesa, y de ahí al mango de la sonda
for(const k of['S','T'])for(const l of[0,1]){const L=LAY[k],B=new Body(SC),q=mul(MX(L.ter[0],0,L.ter[1],0,L.ter[2]),TER.cz),c=V3(0,0,0).applyMatrix4(q),d=V3(0,1,0).transformDirection(q),e=XS-CIL[l].L+CIL[l].h-.160-.0915,r=.0019,a=t=>{const v=c.clone().addScaledVector(d,t);return [v.x,v.y,v.z]},f=[[e-.010,YC-.0010,0],[e+.004,YC,0]];
 cableAt(B,[a(-.003),a(.010),...(k==='S'?[[c.x+.014,c.y+.023,c.z-.012],[c.x+.035,c.y+.010,c.z+.004],[c.x+.051,c.y-.045,c.z+.015],[c.x+.056,.045,c.z+.027],[c.x+.052,.010,c.z+.037],[c.x+(l?.046:.040),r+.0002,c.z+.050],[e-.031,.0080,-.031],[e-.027,.0320,-.012]]:[[c.x-.016,c.y+.023,c.z-.008],[c.x-.052,c.y+.016,c.z+.006],[c.x-.092,c.y-.035,c.z+.030],[c.x-.120,.050,c.z+.062],[-.302,.012,-.092],[-.306,r+.0040,-.062],[-.304,.0230,-.034],[e-(l?.040:.024),.0440,-.012]]),...f],M.cab,r);B.done();B.g.visible=false;CBS.push({k,l,B})}
