
/* ================= el depósito ================= */
// Medidas (m): RI y RO, radios interior y exterior; YF, fondo; YO, altura del centro del tubo de salida, que es el origen de alturas; YT, borde; XS, boca del tubo; RD, su radio interior
const RI=.060,RO=.064,YF=.040,YO=.062,YT=.470,XS=TX+.112,RD=.004;
const DEP=new Body(SC);DEP.add(lathe([[0,.0004],[.080,.0004],[.082,.0024],[.082,.0220],[.0795,.0245],[.0700,.0245],[.0700,.0400],[.0648,.0400],[.0648,.0300],[0,.0300]],.0010,80),M.wht,MX(TX,0,0)).add(cyl(.0594,.030,YF,.0004,64),M.wht,MX(TX,0,0));DEP.done();
// tubo de salida, con su casquillo en la pared
const TUB=new Body(SC);{const m=mul(MX(XS,YO,0),AXX);TUB.add(lathe([[.0060,-.0530],[.0060,0],[RD,0],[RD,-.0530]],.0003,44,{cl:true}),M.bra,m).add(lathe([[.0062,-.0520],[.0110,-.0520],[.0110,-.0420],[.0098,-.0405],[.0062,-.0405]],.0006,44),M.pla,m).add(lathe([[RD,-.012],[0,-.012]],.0001,30),M.blk2,m)}TUB.done();
glassCyl(new THREE.Group().translateX(TX),RI,RO,.0302,YT).forEach(q=>{if(!q.parent.parent)SC.add(q.parent)});
const LQU={uHl:{value:YO+.3},uRp:{value:new THREE.Vector4()}};
const LQM=liquidMat({cyl:true,B:[RI,YF,0,YT-.002],col:'#c9dfe4',per:.12,sc:[.49,.615,.665,.40],steps:12,sl:'(abs(uRp.x)+.00162)',uniforms:LQU,head:'uniform float uHl;uniform vec4 uRp;',h:'float hs(vec2 q){float r=length(q-vec2(.0339,-.0182));return uHl+uRp.x*sin(r*230.-uRp.y)*exp(-r*18.)+MS*.0016*exp((length(q)-.060)/.0018);}'});
const LG=new THREE.Group();LG.position.x=TX;SC.add(LG);const LIQ=liquidMesh(LG,(()=>{const g=new THREE.CylinderGeometry(RI,RI,YT-.002-YF,72,1);g.translate(0,(YT-.002+YF)/2,0);return g})(),LQM);
/* ================= escala y marcas de altura, pegadas al depósito ================= */
// Cinta de papel con una raya por milímetro y su número cada centímetro, con el cero en el centro del tubo de salida; cada 5 cm, de 5 a 35, una raya roja de rotulador alrededor del vidrio
const ESU={tD:{value:DIG},uDk:{value:dk()?1:0}};
const ESM=side=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side,toneMapped:false,uniforms:ESU,vertexShader:'varying vec3 vP;varying vec3 vN;void main(){vP=position;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:GLSL_NUM+`varying vec3 vP,vN;void main(){float s=atan(vP.x,vP.z)*64.3,y=(vP.y-${YO.toFixed(4)})*1000.;float px=max(fwidth(y),max(fwidth(s),1e-4));vec3 c=vec3(0.);float a=0.;
 float in1=step(-6.,y)*step(y,372.),w=in1*clamp((9.-abs(s))/px+.5,0.,1.);
 if(w>0.){float t=0.,x=9.-s,b=9.+s;float iy=step(-.2,y)*step(y,370.2);t=max(t,tick(y,1.,.085,px)*step(x,3.2)*clamp((1./px-1.4)/1.4,0.,1.));t=max(t,tick(y,5.,.10,px)*step(x,4.8)*clamp((5./px-1.4)/1.4,0.,1.));t=max(t,tick(y,10.,.13,px)*step(x,6.4));t*=iy;
  float k=floor(y/10.+.5);const float H=5.4;float n=step(-.5,k)*step(k,36.5)*num(vec2((s+3.6)/H,(y-10.*k)/H+.5),k)*clamp((H/px-3.5)/3.,0.,1.);
  c=mix(vec3(.955,.950,.925),vec3(.07,.08,.10),max(t,n));a=w;}
 float r=clamp((.55-abs(y-50.*floor(y/50.+.5)))/px+.5,0.,1.)*step(40.,y)*step(y,360.)*step(9.,abs(s));c=mix(c,vec3(.80,.13,.10),r);a=max(a,r*.95);
 if(a<.01)discard;gl_FragColor=vec4(c*(.80+.20*clamp(vN.z*.8+vN.y+.35,0.,1.)),a);}`});
{const g=new THREE.CylinderGeometry(.0643,.0643,.380,60,1,true,-1.36,2.72).translate(0,YO+.182,0),f=new THREE.Mesh(g,ESM(THREE.FrontSide)),b=new THREE.Mesh(g,ESM(THREE.BackSide));f.layers.set(6);f.renderOrder=5;b.renderOrder=3;f.userData.noFit=b.userData.noFit=true;LG.add(f,b)}

/* ================= fregadero ================= */
const FRG=new Body(SC);{const m=INOX([SX0,SX1,-SZ,SZ]),cx=(SX0+SX1)/2,W=SX1-SX0,t=.006;
 FRG.add(rbox(W-.001,t,2*SZ-.001,.002,.025),m,MX(cx,-SD-t/2+.001,0));for(const s of[-1,1]){FRG.add(rbox(W-.001,SD,t,.002,.025),m,MX(cx,-SD/2,s*(SZ-t/2-.0004))).add(rbox(t,SD,2*SZ-2*t,.002,.025),m,MX(s>0?SX1-t/2-.0004:SX0+t/2+.0004,-SD/2,0))}
 FRG.push(MX(cx,0,0));FRG.add(frameSweep([[.0170,.0004],[.0160,.0040],[.0140,.0052],[.0010,.0052],[-.0062,.0020],[-.0062,-.0060],[-.0010,-.0060],[0,.0004]],W/2,SZ,.004,.0008),m);FRG.pop();
 FRG.add(ring(.012,.020,-SD+.0008,-SD+.0030,.0006,40),M.ste,MX(SX1-.06,0,-.085)).add(cyl(.0121,-SD+.0006,-SD+.0012,.0002,30),M.blk2,MX(SX1-.06,0,-.085))}FRG.done();
const YP0=-SD+.0065,POOL=pool(SC,new THREE.PlaneGeometry(SX1-SX0-.013,2*SZ-.013).rotateX(-Math.PI/2).translate((SX0+SX1)/2,YP0,0),{hue:[SX0,SX1,-SZ,SZ]});POOL.userData.noFit=true;

/* ================= grifo de laboratorio y manguera ================= */
const GX=.150,GZ=-.205,GRI=new Body(SC),MAN=new THREE.Group();SC.add(MAN);{const ep=EPOX();
 GRI.push(MX(GX,0,GZ));GRI.add(lathe([[0,.0004],[.0250,.0004],[.0265,.0020],[.0265,.0090],[.0240,.0120],[.0135,.0135],[.0125,.0150],[.0125,.2350],[.0165,.2400],[.0165,.2700],[.0140,.2730],[0,.2730]],.0014,48),ep);
 const f=mul(MX(0,.2550,0),AZ);GRI.add(lathe([[0,.010],[.0125,.010],[.0125,.034],[.0105,.037],[.0075,.040],[.0075,.052],[0,.052]],.0010,36),ep,f);
 // boquilla portagomas, hacia abajo
 GRI.add(lathe([[0,-.0360],[.0032,-.0360],[.0050,-.0290],[.0040,-.0288],[.0052,-.0215],[.0042,-.0213],[.0054,-.0140],[.0044,-.0138],[.0044,-.0020],[.0070,0],[0,0]],.0003,30),M.nik,MX(0,.2550,.0440));GRI.pop();GRI.done();
 MAN.position.set(GX,.2730,GZ)}
// mando del grifo, verde (agua fría)
const MND=new Body(MAN);MND.add(cyl(.0060,-.001,.010,.0006,24),M.nik).add(lathe([[0,.0085],[.0200,.0085],[.0215,.0100],[.0215,.0190],[.0190,.0225],[0,.0235]],.0012,60,{mod:t=>1+.085*Math.cos(4*t),r0:.010}),M.gre);MND.done();
// manguera transparente de 12 mm: cuelga de la boquilla del grifo, sube y monta sobre el borde del depósito, con el extremo por dentro. Va toda en el plano vertical que pasa por el eje del depósito y la boquilla; r, distancia al eje
const HLR=.0385,HLL=Math.hypot(GX-TX,GZ+.0440),HX=TX+(GX-TX)/HLL*HLR,HZ=(GZ+.0440)/HLL*HLR,HY=.4300,HOS={g:new THREE.Group()};SC.add(HOS.g);{const q=(r,y)=>[TX+(GX-TX)/HLL*r,y,(GZ+.0440)/HLL*r],yb=YT+.0096,r0=.300,a=.108,C=r=>q(r,.1725+a*(Math.cosh((r0-r)/a)-1));
 const p=[q(HLL,.2360),q(HLL,.2200),q(HLL-.0045,.1990),q(HLL-.0170,.1810),C(r0),C(.265),C(.230),C(.195),C(.160),C(.128),C(.104),C(.0890),q(.0790,yb-.0070),q(.0625,yb),q(.0470,yb-.0065),q(.0395,yb-.0210),[HX,HY+.0100,HZ],[HX,HY,HZ]];
 mangT(HOS.g,p,.0060,.0042,{s:.006})}

/* ================= tapón, cronómetro y calibre ================= */
const TAP=new THREE.Group();SC.add(TAP);const TPN=new Body(TAP);TPN.add(lathe([[0,-.0100],[.0034,-.0100],[.0046,.0010],[.0076,.0012],[.0084,.0160],[.0078,.0170],[0,.0170]],.0006,40),M.red,AXX);TPN.done();
const TP1=V3(XS+.0006,YO,0),TP0=V3(TX+.074,.0076,.112); // puesto y en la mesa
const STW=stopwatch(MX(-.205,0,.150,0,.14));const CAU=caustica({x:TX,z:0,ri:RI,ro:RO,h:YT-YF,y0:YF,n:150});CAU.upd(YO+.3,true);
CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=.05;CAL_T.position.set(.020,.0004,.215);
/* ================= el agua que cae ================= */
const JO=boca(SC,V3(XS-.001,YO-.0002,0),{n:110,ond:.55,ord:2}),JI=jet(SC,{r:.0040,n:60,ord:1,ond:.8});
// lo que se mueve: su sombra se calcula en cada fotograma
movil(MAN,TAP,CAL);
