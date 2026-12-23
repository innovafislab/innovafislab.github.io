/* ================= medidas y valores del montaje ================= */
// Como en la foto de la ficha: el disco, atornillado por uno de sus agujeros al eje de un muelle espiral; el soporte del eje, en un trípode; a la izquierda, la puerta fotoeléctrica en su base.
// AX: dónde está el eje. YD: cara de arriba del disco; TD, su grosor; RD, su radio. AH: distancia de cada agujero al centro. FHZ: del borde del disco al haz. El disco sale del eje hacia −x
const HP=COD.q('steiner','Y14Wpgi+jxlt5MMTO9Ob4rtlvCDootCOgVzHTBMz+PnojMYKaKxtsB2jvx2K3MouUXlBde9+2g2Soxdycn/wzccdp/N5mi9S4JIIXUIDsYXEKcRCaO8I'),RD=HP.R,AH=(()=>{const r=COD.r('agujeros');return [0,1,2,3,4].map(i=>i?mm(30*i+(r()-.5)*.5):0)})();
const AX=.115,YD=SCN.yp,TD=.0045,YH=YD+.0110,FHZ=.0090,BX=a=>AX-RD-a-FHZ;
const pol=(r,a,y=0)=>V3(AX+r*Math.cos(a),y,-r*Math.sin(a));
/* ================= el disco ================= */
// ROT gira con el eje; DIS, dentro, se desplaza según el agujero por el que se sujeta. x, z del disco: desde su centro; los agujeros, en la línea z = 0
const ROT=new THREE.Group();SC.add(ROT);ROT.position.set(AX,0,0);const DIS=new THREE.Group();ROT.add(DIS);DIS.position.y=YD;
const XH=[-4,-3,-2,-1,0,1,2,3,4].map(i=>Math.sign(i)*AH[Math.abs(i)]),RHO=.0030;
// uPo: altura de la tuerca sobre el disco (m); el hueco oscuro que deja a su alrededor es lo que tapa un círculo a esa altura
const uPo={value:.0018},DM=mat('#f7f7f4',.37,0,{plane:'p',nocast:true,id:'dst',uniforms:Object.assign({uPo},uD),head:'uniform float uPo;'+GLSL_NUM,frag:`{vec2 g=vWP.xz-vec2(${AX.toFixed(4)},0.);float r=dot(g,g),h=uPo*uPo,s=h+r+.000231;IR.rgb*=1.-.27*(1.-(h+r-.000231)/sqrt(max(s*s-.000924*r,1e-14)));}
{vec2 p=vOP.xz*1000.;float r=length(p),px=max(length(fwidth(p))*.71,1e-4),R=${(RD*1000).toFixed(3)},d=atan(p.y,p.x)*57.29578,k=.01745329*max(r,1.),e1=clamp((R-.8-r)/px+.5,0.,1.);
 float f5=clamp((5.*k/px-1.6)/1.4,0.,1.),t=tick(d*k,5.*k,.21,px)*clamp((r-(R-10.6))/px+.5,0.,1.)*f5*.93;
 float az=abs(p.y),ax=abs(p.x),m=box(az,1.05,px)*clamp((ax-(R-9.5))/px+.5,0.,1.);m=max(m,box(ax,1.25,px)*clamp((az-(p.y<0.?R-47.:R-13.))/px+.5,0.,1.));t=max(t,m)*e1;
 vec4 u1=texture2D(tN,vOP.xz*2.3),u2=texture2D(tN,vOP.xz*9.1+.3),u3=texture2D(tN,vOP.xz*37.);
 // cercos que deja la tuerca alrededor de los agujeros donde se atornilla
 float h=clamp(floor(p.x/30.+.5),0.,4.),c=length(p-vec2(30.*h,0.)),w=smoothstep(14.8,13.6,c)*smoothstep(7.5,13.2,c)*(.35+.9*u2.g);
 diffuseColor.rgb*=.968+.05*u1.g-.055*w;roughnessFactor=clamp(roughnessFactor*(.88+.26*u1.g)+u2.b*.12+u1.b*.08-.09*w,.08,1.);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.017,.020)*(1.+.5*u3.r),t);roughnessFactor=mix(roughnessFactor,.45,t);}`}),DB=new Body(DIS);
{const n=170,R=RD-.0007,cor=(r,k)=>{const s=new THREE.Shape(circ(r*1000,n).map(q=>new THREE.Vector2(mm(q[0]),mm(q[1]))));for(const x of XH)s.holes.push(hoyo(x*1000,0,RHO*1000+.4,24));return new THREE.ShapeGeometry(s,k)};
 DB.add(cor(R,1).rotateX(-Math.PI/2),DM);const pl=mat('#eceae4',.42,0,{cloud:.25,scr:.35,dust:.02,id:'dsc'});
 DB.add(parte(cor(R,1),.016).rotateX(Math.PI/2).translate(0,-TD,0),pl).add(lathe([[RD-.0016,-TD],[RD,-TD],[RD,-.00001],[RD-.0016,-.00001]],.0007,n,{cell:.003,fs:2}),pl);
 for(const x of XH)DB.add(lathe([[RHO+.0004,0],[RHO,-.0004],[RHO,-TD+.0004],[RHO+.0004,-TD]],.0001,24),pl,MX(x,0,0))}DB.done();
// la lengüeta que corta el haz: tira de cartulina blanca pegada con cinta adhesiva en la línea de los agujeros
const LEN=new Body(DIS),LW=.0080,LX=.0215;{const car=mat('#f1efe6',.80,0,{grain:.00002,gs:.008,cloud:.25,scr:.15,dust:.02,id:'dcr'}),cin=mat('#f3eedb',.13,0,{transparent:true,opacity:.34,depthWrite:false,nocast:true,polygonOffset:true,polygonOffsetFactor:-2,id:'dcn',order:2,frag:'{vec4 a=texture2D(tN,vOP.xz*21.);diffuseColor.a*=.75+.7*a.g;normal=bumpN(normal,-vViewPosition,(a.g-.5)*.00012);}'}),x1=RD-.0480,x2=RD+LX;
 LEN.add(rbox(x2-x1,.0005,LW,.0002,.008),car,MX(-(x1+x2)/2,.0003,0));LEN.add(new THREE.PlaneGeometry(.0190,.0380,6,10).rotateX(-Math.PI/2),cin,MX(-(RD-.0125),.00062,0)).add(new THREE.PlaneGeometry(.0190,.0300,6,8).rotateX(-Math.PI/2),cin,MX(-(RD-.0400),.00062,0));
 const bor=mat('#d8d5c8',.4,0,{transparent:true,opacity:.34,depthWrite:false,nocast:true,polygonOffset:true,polygonOffsetFactor:-3,id:'dcb',order:3});for(const [x,l] of[[RD-.0125,.0380],[RD-.0400,.0300]])for(const s of[-1,1]){LEN.add(new THREE.PlaneGeometry(.00030,l).rotateX(-Math.PI/2),bor,MX(-x+s*.0095,.00066,0)).add(new THREE.PlaneGeometry(.0190,.00030).rotateX(-Math.PI/2),bor,MX(-x,.00066,s*l/2))}}LEN.done();
/* ================= el eje con su muelle espiral, en su soporte y en el trípode ================= */
// YS: cara de abajo del soporte; HS, su alto; ASO: hacia dónde queda su columna (de x hacia atrás), para que se vea el muelle; el hueco del muelle va de YS + HB a YS + HS − HB. El eje, cromado, pasa por los dos brazos y acaba en un casquillo, en el que apoya el disco, y en una espiga roscada
const YS=.0760,HS=.0940,HB=.0240,YM=YS+HS/2-.0010,ASO=.62,EST=new Body(SC);tripodeP(EST,AX,0,142*DEG,MQ.ena);varilla(EST,AX,0,.0200,YS+.004);
EST.push(MX(AX,0,0,0,ASO));{const bz=(y0,y1,r,t)=>EST.add(lathe([[0,y0],[r,y0],[r,y1],[0,y1]],t,56,{cell:.010,fs:3}),MQ.sop);
 // brazos: el cubo, de sección redonda, y la viga hasta la columna
 bz(YS,YS+HB,.0172,.0030);bz(YS+HS-HB,YS+HS,.0172,.0030);const ala=placaR(redon([[-2,-15.2,.2],[44,-15.2,3],[44,15.2,3],[-2,15.2,.2]],.2,4),HB-.0030,.0028,[],3,.011);for(const y of[YS+.0015,YS+HS-HB+.0015])EST.add(ala,MQ.sop,MX(0,y,0,-Math.PI/2));
 // columna, con un resalte por detrás que se estrecha arriba y abajo
 EST.add(rbox(.0160,HS-.0004,.0330,.0036,.011,3),MQ.sop,MX(.0480,YS+HS/2,0)).add(rbox(.0090,HS-.0180,.0290,.0030,.011,3),MQ.sop,MX(.0575,YS+HS/2,0));
 // rodamientos: aro de acero en cada cubo
 for(const y of[YS+HS-.0004,YS+HB-.0004])EST.add(ring(.0050,.0092,y,y+.0010,.0003,40),M.ste).add(ring(.0040,.0052,y-.0010,y+.0003,.0002,36),M.blk2);
 // pletina que sujeta el extremo de fuera del muelle a la columna, con sus dos tornillos
 EST.add(rbox(.0022,.0300,.0150,.0006,.008),M.pla,MX(.0389,YM,.0010));for(const s of[-1,1])tornC(EST,mul(MX(.0379,YM+s*.0118,.0010),MX(0,0,0,0,0,Math.PI/2)),.0025,'ran',M.nik,.5+s);
 EST.add(cyl(.0062,.0,.0100,.0006,28),MQ.sop,MX(-.0085,YS+HB*.5,.0100,Math.PI/2)).add(cyl(.0030,.0080,.0150,.0004,18,{cell:.001}),M.nik,MX(-.0085,YS+HB*.5,.0100,Math.PI/2))}EST.pop();EST.done();
// el muelle: una cinta de acero pavonado de 18 mm de ancho; se abre y se cierra con el giro (uFi), con su largo siempre igual
const MUE=(()=>{const g=new THREE.Group();SC.add(g);g.position.set(AX,YM,0);g.rotation.y=ASO;const B=new Body(g),uFi={value:0},ri=.0074,ro=.0352,W0=6.35*2*Math.PI,H=.0180,e=.00026,N=300,mt=mat('#474c57',.27,.42,{cloud:.35,scr:.45,dust:.05,uv:true,id:'mue',uniforms:{uFi},vhead:'uniform float uFi;',
  vert:`{float W=${W0.toFixed(4)}+uFi,s=uv.x,q=${(ro-ri).toFixed(5)}/(${(W0*(ri+ro)/2).toFixed(6)}/W-${ri.toFixed(5)})-1.,a=${(.10).toFixed(3)}-(1.-s)*W,r=${ri.toFixed(5)}+${(ro-ri).toFixed(5)}*pow(max(s,1e-5),q);vec3 n=vec3(cos(a),0.,-sin(a));transformed=n*(r+(uv.y-.5)*${(2*e).toFixed(6)})+vec3(0.,position.y,0.);if(abs(normal.y)<.5)vNormal=normalize(normalMatrix*(uv.y>.5?n:-n));}`,
  frag:'{vec4 a=texture2D(tN,vec2(vUU.x*7.,vOP.y*30.));diffuseColor.rgb*=.78+.45*a.g;roughnessFactor*=.8+.4*a.r;if(abs(vON.y)>.5){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.31,.33),.55);roughnessFactor=.34;}}'});
 const P=[],Q=[],I=[],U=[],pt=s=>{const a=.10-(1-s)*W0,r=ri+(ro-ri)*s;return [Math.cos(a),-Math.sin(a),r]};
 for(const sd of[1,0]){const o=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N),k=r+(sd-.5)*2*e;for(const y of[-H/2,0,H/2]){P.push(c*k,y,z*k);const u=sd?1:-1;Q.push(c*u,0,z*u);U.push(i/N,sd)}}for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=o+3*i+j,b=a+1,c=a+3,d=c+1;if(sd)I.push(a,b,c,b,d,c);else I.push(a,c,b,b,c,d)}}
 for(const y of[H/2,-H/2]){const o=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N);for(const sd of[0,1]){const k=r+(sd-.5)*2*e;P.push(c*k,y,z*k);Q.push(0,Math.sign(y),0);U.push(i/N,sd)}}for(let i=0;i<N;i++){const a=o+2*i;if(y>0)I.push(a,a+2,a+1,a+1,a+2,a+3);else I.push(a,a+1,a+2,a+1,a+3,a+2)}}
 B.add(geo(P,Q,I,U),mt);
 // último tramo, ya fuera de la espiral, hasta la pletina
 const [c,z,r]=pt(1),x0=c*r,z0=z*r;B.add(rbox(.0040,H,.0006,.0002,.01,1),mt,MX(x0+.0006,0,z0-.0002));B.done();for(const q of B.casters)q.userData.lod=[[0,q.geometry.index.count]];return {g,B,uFi}})();
/* ----- lo que gira con el disco: el eje, el casquillo y la espiga ----- */
const EJE=new Body(ROT);EJE.add(cyl(.0040,YS+.0100,YD-TD-.0085,.0003,30,{cell:.012}),MP.cro).add(lathe([[0,YM-.0095],[.0072,YM-.0095],[.0072,YM+.0095],[0,YM+.0095]],.0006,30),M.nik).add(lathe([[0,YD-TD-.0100],[.0070,YD-TD-.0100],[.0088,YD-TD-.0086],[.0088,YD-TD-.00005],[0,YD-TD-.00005]],.0006,40,{cell:.006}),MP.cro).add(cyl(.0026,YD-TD-.001,YD+.0065,.0004,20),M.nik);
EJE.add(cyl(.0018,.0080,.0096,.0003,16),M.nik,MX(0,YD-TD-.0050,0,Math.PI/2)).add(rbox(.0024,.0005,.0010,.0001,.01,1),M.blk2,MX(0,YD-TD-.0050,.0096));EJE.done();
/* ----- la tuerca de sujeción: dos platillos moleteados y un cuello, niquelados ----- */
const POM=new THREE.Group();ROT.add(POM);POM.position.y=YD;const PMB=new Body(POM);{const ni=MQ.niq=mat('#d8d3c7',.17,.95,Object.assign({cloud:.30,scr:.40,dust:.05,id:'niq',frag:SURCO(60,1)},TORNA(.16)));
 PMB.add(lathe([[.0030,.0001],[.0136,.0001],[.0142,.0008],[.0142,.0026],[.0136,.0032],[.0050,.0034],[.0046,.0038],[.0046,.0128],[.0052,.0133],[.0086,.0134],[.0092,.0140],[.0092,.0172],[.0086,.0178],[.0040,.0180],[.0034,.0174],[.0030,.0150],[0,.0150]],.0003,132,{cell:.006,mod:t=>1-.022*Math.pow(Math.abs(Math.sin(t*33)),.6),r0:.0088}),ni);PMB.add(cyl(.0029,.0080,.0151,.0002,18),M.blk2)}PMB.done();
/* ================= la puerta fotoeléctrica, su base y sus cables ================= */
const PTA=new THREE.Group();SC.add(PTA);PTA.position.set(BX(0),YH,0);const LED=ledDisp(),PFB=new Body(PTA),MPF=MX(0,0,0,0,0,-Math.PI/2),BOT=new THREE.Group();PTA.add(BOT);const BOB=new Body(BOT);
BOB.push(MPF);PFB.push(MPF);puertaF(PFB,LED,{k:'pf',per:true,modo:3,bot:BOB});clavA(PFB,pfSock(PFS.mas,-60*DEG),M.red);clavA(PFB,pfSock(PFS.men,-78*DEG),M.blu);PFB.pop();BOB.pop();BOB.done();
varilla(PFB,-.077,0,-YH+.0300,-.0846);PFB.push(MX(0,-YH,0));tonelG(PFB,-.077,0,-.9);PFB.pop();PFB.done();
const CA1=new CabV(M.cab,.0011,130,6),CA2=new CabV(M.cab,.0011,130,6);
// los cables de la alimentación siguen a la puerta: bajan por detrás a la mesa y se van por el canto de atrás
function cables(x){PTA.updateMatrixWorld(true);const M0=mul(PTA.matrixWorld,MPF),z0=SCN.tbl.z0;[[CA1,PFS.mas,-60*DEG,0],[CA2,PFS.men,-78*DEG,1]].forEach(([c,s,g,d])=>{const m=mul(M0,pfSock(s,g)),a=enM(m,CLE),b=enM(m,[0,-.0260,.0275]),X=x-.112-.0065*d,xe=X-.010;c.pon([a,b,[x-.106-.009*d,.175-.016*d,-.0700+.004*d],[X,.0760,-.1080],[X,.0200,-.1330],[X,.0014,-.1620],[X-.004+.010*Math.sin(X*30),.0014,(z0-.16)/2],[xe,.0014,z0+.030],[xe,.0004,z0-.0020],[xe,-.0150,z0-.0115],[xe,-.0700,z0-.0130],[xe,-.3000,z0-.0135]],{s:.013})})}
/* ================= la regla, en la mesa ================= */
const RGG=new THREE.Group();SC.add(RGG);const RGB=reglaP(RGG,200),MRG=mul(MX(-.1260,.0002,.1090,0,.045),MX(0,0,0,-Math.PI/2));RGG.applyMatrix4(MRG);
/* ================= lo que se mueve: su sombra va con ello ================= */
LUZ.movil(DIS,{x:0,z:0,r:.300});LUZ.movil(PTA,{x:-.077,z:0,r:.070});for(const o of[CA1.B,CA2.B,RGG,POM])LUZ.movil(o);LUZ.movil(EJE,{sim:true});
