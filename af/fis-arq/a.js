/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('arquimedes',151318301,'cy/42AWuIfmKPoJuFIgmz6v0T0E4GlgFF8ufATmHC1/yNzNCRCjQrkdzHBlC9UGLFqko6LEGNvQCoJLcVd3cCgmZTPNOYCS6rEQ49xd4utQBxlttgiF0plMI39+cGKf9x1yN1E2Hh0lRR60RAmD86/hpAto4VueVzIVGGHgyE0/SzAZFS7+yTbCacERhssOxN9WNwSUQ1diqTq+/pvtcFadJdsgmPVSnbglWOkPtPcOTravqfRp3cn04da2Uq20qkKswrrJ/MBj8/RcFaBts653QJlqUyuFmFgUeUDdY0jtrENpQnpAa/eM8z4fgKBR1B9MqFa4=');
const SALA=sala({az:10,k:1.02});mate();fondoS(SALA);mesaSuave();
/* ================= las cuatro esferas ================= */
// R0, radio nominal (m): cada una se escala a su diámetro. Llevan un taladro de lado a lado por el que pasa el cordón, con un nudo por debajo
const PW=.246,PD=.176; // lados del paño en el que descansa lo que no se está usando
MF.niq=mat('#d2ccc2',.21,.94,refPano(Object.assign({},MF.niq.userData.o,{id:'niqp'}),PW,PD,'vON.y>.7?.92+.22*(texture2D(tN,vec2(length(vOP.xz)*95.,.31)).a-.5):(.56+.80*smoothstep(.25,.75,texture2D(tN,vec2(atan(vOP.z,vOP.x)*.42,.37)).g))*(.90+.24*texture2D(tN,vec2(vOP.y*70.,.83)).a)'));
const pano2=o=>refPano(o,PW,PD);
const R0=.0125,NE=4,ESN=['Aluminio','Hierro','Latón','Plomo'],ESF=[],RAG=.00115,ESM=(()=>{
 // acabado de cada esfera. Ninguna es un espejo: torneado (surcos finos en paralelos), roces en todas direcciones, huellas y, según el metal, óxido
 const F=(t,r0,r1,o)=>'{vec3 n=normalize(vOP),q=abs(n);float lo=atan(n.z,n.x)*.15915,la=asin(clamp(n.y,-1.,1.));vec4 a=tz(33.,0.),b=tz(78.,.3),c=tz(210.,.6);float hu=smoothstep(.52,.74,a.g)*(.86+.14*sin((n.x*41.+n.y*63.+a.g*16.)*3.));float su=texture2D(tN,vec2(la*'+t+',lo*.5+.2)).a,ro=max(b.b,c.b*.7);'+
  'vec3 op=vOP*1700.;float od=.16*(sin(op.x*.31+1.7*sin(op.y*.17))+sin(op.y*.29+1.3*sin(op.z*.21)+1.)+sin(op.z*.33+1.9*sin(op.x*.13)+2.));float w=clamp((.00016/gW-.25)/.9,0.,1.);float wt=clamp((.0055/max(fwidth(la)*'+t+',1e-7)-1.2)/2.,0.,1.);roughnessFactor=clamp('+r0+'+'+r1+'*(a.g*.55+hu*.35+ro*.55+(c.r-.5)*.5),.06,1.);normal=bumpN(normal,-vViewPosition,(su-.5)*'+(o.su||'.0000030')+'*w*wt+od*'+(o.on||'.00004')+'-ro*.0000020*w);'+(o.x||'')+'}';
 return [mat('#cfd1d2',.4,.96,pano2({id:'f1',frag:F('16.','.27','.34',{su:'.0000050',on:'.00002',x:'diffuseColor.rgb*=.86+.16*a.g-.10*hu;'})})),
  mat('#b3b4b4',.3,.98,pano2({id:'f2',frag:F('7.','.12','.34',{on:'.00003',x:'float ox=smoothstep(.62,.92,a.g*.7+b.g*.35);diffuseColor.rgb*=(.88+.14*b.g-.10*hu)*mix(vec3(1.),vec3(.80,.70,.62),ox*.6);'})})),
  mat('#bd9a58',.3,.97,pano2({id:'f3',frag:F('13.','.20','.36',{su:'.0000038',on:'.00003',x:'float ox=smoothstep(.42,.80,a.g*.7+b.g*.35);diffuseColor.rgb*=mix(vec3(1.02,1.,.96),vec3(.66,.56,.44),ox*.75);roughnessFactor=min(1.,roughnessFactor+.16*ox);'})})),
  mat('#777b80',.6,.75,pano2({id:'f4',frag:F('5.','.42','.34',{su:'.0000015',on:'.00020',x:'float ox=smoothstep(.35,.75,a.g*.6+b.g*.5);diffuseColor.rgb*=mix(vec3(1.),vec3(.58,.60,.64),ox);metalnessFactor*=1.-.55*ox;roughnessFactor=min(1.,roughnessFactor+.22*ox);'})}))]})();
const YTA=Math.sqrt(R0*R0-RAG*RAG); // altura de la boca del taladro sobre el centro
for(let i=0;i<NE;i++){const g=new THREE.Group();SC.add(g);const B=new Body(g);B.add(new THREE.SphereGeometry(R0,64,40),ESM[i]);for(const s of[1,-1])B.push(MX(0,0,0,s>0?0:Math.PI)).add(cyl(RAG,YTA-.0012,YTA+.00010,.00005,22),M.blk2).add(ring(RAG,RAG+.00030,YTA-.0002,YTA+.00016,.00012,28),ESM[i]).pop();
 B.done();
 // el nudo de abajo se dibuja con el vidrio y el agua: lo que se ve a través del agua se toma de lo ya dibujado, y ahí saldría repetido. Dentro del agua lo dibuja ella misma (NUDO)
 const N=new Body(g);N.add(nudoG(.00105),CORD,MX(0,-R0-.00075,0,0,i*1.3)).add(cordon([[.0004,-R0-.0012,0],[.0012,-R0-.0036,.0004],[.0006,-R0-.0062,.0012]],.00042,14),CORD);N.done();for(const q of N.casters){q.layers.set(6);q.renderOrder=-1}ESF.push({g,B})}
/* ================= soporte: base azul, varilla cromada y nuez con gancho ================= */
const RX=-.1150,RZ=-.0620,YRT=.7600,AB=Math.atan2(RZ,-RX),SOP=new Body(SC);tripode(SOP,RX,RZ,AB+Math.PI);rodV(SOP,RX,RZ,.0100,YRT,.0050,MP.cro);SOP.done();
const ARM=new THREE.Group();SC.add(ARM);const AR=new Body(ARM);{const L=Math.hypot(RX,RZ);AR.push(MX(RX,0,RZ,0,AB));nuezC(AR,MX(0,.0110,0));
 AR.add(tube([[.0300,.0110,0],[L-.0300,.0110,0],[L-.0210,.0104,0],[L-.0120,.0062,0],[L-.0040,.0004,0],[L,-.0025,0]],.0019,70,16),MP.cro).add(tube([[L,-.0025,0],[L+.0045,.0023,0],[L+.0085,.0066,0]],.0019,10,16),MP.cro).add(new THREE.SphereGeometry(.0019,18,12),MP.cro,MX(L,-.0025,0)).add(new THREE.SphereGeometry(.0019,18,12),MP.cro,MX(L+.0085,.0066,0));AR.pop()}AR.done();
/* ================= dinamómetro de 2 N ================= */
const DIN=dinaT(SC,{n:2,m:10,ga:AB+Math.PI/2,e:{p:[.1,.5,1],l:[2.6,3.8,5.2],n:1,n0:-.5,k:2,dec:true}});
/* ================= cordones ================= */
// Colgada: el cordón pasa por el fondo del gancho y sus dos cabos bajan juntos hasta el taladro; un nudo los une. Origen, el fondo del gancho; LH: de ahí al polo de la esfera
const LH=.0620,colgado=()=>{const r=.00150,y=-.00105,p=[];p.push([.00035,-LH-.0010,.00035],[.0004,-LH+.004,.0005],[.0005,-LH*.55,.0008],[.0004,-.0150,.0011],[.0001,-.0060,.00145]);for(let i=0;i<=6;i++){const t=i/6*Math.PI;p.push([0,y+r*Math.sin(t),r*Math.cos(t)])}p.push([-.0001,-.0060,-.00145],[-.0004,-.0150,-.0011],[-.0005,-LH*.55,-.0008],[-.0004,-LH+.004,-.0005],[-.00035,-LH-.0010,-.00035]);return cordon(p,.00042,150,8)};
const HILA=[0,1].map(()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);B.add(colgado(),CORD).add(nudoG(.00095),CORD,MX(0,-.0165,0,.4,.7)).add(cordon([[.0006,-.0165,.0004],[.0030,-.0185,.0020],[.0041,-.0222,.0016]],.00042,16),CORD).add(cordon([[-.0004,-.0168,-.0004],[-.0022,-.0194,.0010],[-.0020,-.0232,.0024]],.00042,16),CORD);B.done();g.userData.noFit=true;return {g,B}});
/* ================= el paño, con lo que no se está usando ================= */
// Todo lo que descansa en el paño va en sus coordenadas (GPA); tiende() lo coloca en la mesa, según la pantalla, y calcula dónde queda cada cosa
const GPA=new THREE.Group();SC.add(GPA);pano(GPA,0,0,PW,PD,0);const EY=V3(0,1,0);
// sitio de cada esfera (x, z), hacia dónde queda su taladro (f) y cuánto se inclina (t); el cordón, suelto sobre el paño
const SIT=[[-.080,.030,1.38,1.02],[-.028,.044,1.25,1.12],[.026,.032,1.75,.96],[.080,.043,1.35,1.08]].map(([x,z,f,t])=>{const a=V3(Math.sin(t)*Math.cos(f),Math.cos(t),-Math.sin(t)*Math.sin(f));return {l:V3(x,PAN.y+R0,z),a,q0:new THREE.Quaternion().setFromUnitVectors(EY,a),f,c:V3(),q:new THREE.Quaternion()}});
const SUE=SIT.map((s,i)=>{const B=new Body(GPA),r=.00042,y=PAN.y+r,d=V3(Math.cos(s.f),0,-Math.sin(s.f)),l=V3(-d.z,0,d.x),P=(u,v,h)=>s.l.clone().setY(h).addScaledVector(d,u).addScaledVector(l,v),t0=s.l.clone().addScaledVector(s.a,R0-.0008),t1=s.l.clone().addScaledVector(s.a,R0+.0050),k=[1,-1,1,-1][i],w=[.012,.015,.010,.013][i];
 B.add(cordon([t0.clone().addScaledVector(l,.0004),t1.clone().addScaledVector(l,.0007),P(.0215,.0016*k,.0062),P(.0290,.0050*k,y+.0011),P(.0400,w*k,y+.0002),P(.0530,w*.95*k,y),P(.0610,.0030*k,y),P(.0560,-w*.62*k,y),P(.0440,-w*.80*k,y),P(.0310,-.0050*k,y+.0008),P(.0220,-.0012*k,.0050),t1.clone().addScaledVector(l,-.0006),t0.clone().addScaledVector(l,-.0004)],r,150,8),CORD);
 const n=P(.0440,-w*.80*k,y+.0011);B.add(nudoG(.00095),CORD,MX(n.x,n.y,n.z,.5,i)).add(cordon([n,P(.0465,-w*1.15*k,y+.0003),P(.0505,-w*1.28*k,y+.00015)],r,16),CORD).add(cordon([n,P(.0425,-w*1.22*k,y+.0003),P(.0392,-w*1.48*k,y+.00015)],r,16),CORD);B.done();B.g.userData.noFit=true;return B});
/* ================= vaso de plástico con agua (polipropileno, como los del laboratorio: la pared es algo lechosa y el agua no tiene color propio; el azul que se ve en ella es el de la mesa) ================= */
// lo que se ve dentro del agua, además de la esfera. Primero, el fondo: si el punto que toca lo tapa el cordón en lo ya dibujado, se toma el de al lado. Después, el nudo que queda por debajo: se sigue el rayo ya refractado hasta el nudo (una bola) o hasta su cabo (un cilindro de puntas redondas)
const NUDO=`if(uOb.y<8.){if(!hit){float L=.30;if(dw.y<-1e-4&&pw.y>0.)L=min(L,pw.y/-dw.y);vec4 O=vec4((uMM*vec4(uOb.xyz,1.)).xyz,uOb.w*1.05);vec3 x=pw+dw*L,j=uOr>.5?x-uVd:uCm,v=x-j;float D=length(v);v/=D;float s=dot(O.xyz-j,v);vec3 r=j+v*s-O.xyz;float l=length(r);if(l<O.w&&s<D)x+=r/max(l,1e-6)*(O.w-l)*(uOr>.5?1.:D/max(s,1e-3));
 vec2 V=x.xz-j.xz;D=length(V);V/=max(D,1e-6);s=dot(O.xz-j.xz,V);vec2 g=j.xz+V*s-O.xz;l=length(g);if(l<.0021&&s>0.&&s<D&&mix(j.y,x.y,s/D)>O.y+O.w*.8){vec3 y=x;y.xz+=g/max(l,1e-6)*(.0021-l)*(uOr>.5?1.:D/max(s,1e-3));c+=(bgAt(y,vec3(0.,1.,0.),0.)-bgAt(x,vec3(0.,1.,0.),0.))*(1.-(Fx>.02?Fx:0.))*A*(1.-F)*(1.-ed*.44);}}
 vec3 e=normalize(mat3(uIM)*rw),m=f0<0.?wn:srn(p.xz);if(dot(m,e)>0.)m=-m;e=refract(e,m,.7502);float k=uOb.w/.0125,l=dot(uOb.xyz-vec3(0.,uOb.w+.0030*k,0.)-p,e);vec3 o=p+e*l-uOb.xyz;
 if(dot(o+vec3(0.,uOb.w+.0030*k,0.),o+vec3(0.,uOb.w+.0030*k,0.))<4e-5){float t=1e3,r=.00165*k;float W=1.;vec3 N=vec3(0.,1.,0.),a=o+vec3(0.,uOb.w+.00085*k,0.);a.y*=1.25;vec3 g=vec3(e.x,e.y*1.25,e.z);float A=dot(g,g),B=dot(a,g),h=B*B-A*(dot(a,a)-r*r);if(h>0.){t=(-B-sqrt(h))/A;N=normalize(a+g*t);W=.80+.30*sin(dot(N,vec3(4.,13.,3.)));}
 vec3 P=vec3(.0010,-.0139,.0002)*k,Q=vec3(.0007,-.0183,.0011)*k;r=.00046*k;vec3 b=Q-P,oa=o-P;float bb=dot(b,b),be=dot(b,e),bo=dot(b,oa),eo=dot(e,oa);A=bb-be*be;B=bb*eo-bo*be;h=B*B-A*(bb*dot(oa,oa)-bo*bo-r*r*bb);if(h>0.){float s=(-B-sqrt(h))/A,y=clamp((bo+s*be)/bb,0.,1.);vec3 z=o-P-b*y;float q=dot(e,z),w=q*q-dot(z,z)+r*r;if(w>0.){s=-q-sqrt(w);if(s<t){t=s;N=normalize(z+e*s);W=.78+.32*sin(y*34.+dot(N,vec3(2.4,0.,1.8)));}}}
 if(t<9e2&&uOb.y+o.y+e.y*t<uHl){float s=obH(p,e),w=l+t;if(w>0.&&(s<0.||s>w)){vec3 K=(vec3(.040,.043,.050)+vec3(.135,.140,.155)*max(dot(N,vec3(-.55,.62,.56)),0.))*W;c=(K*exp(-uSg*w)+dec(uSc.rgb)*(1.-exp(-w*uSc.w)))*(1.-F)+tm(R*F);}}}}`;
// VAS y PRO cambian de sitio con la parte de la práctica: uno, bajo el dinamómetro; el otro, detrás
const VRI=.0445,VRO=.0464,VH=.125,VA0=.0830,VAC=Math.PI*VRI*VRI,VA=vaso(SC,{ri:VRI,ro:VRO,h:VH,vol:600,m:{a:.26,ab:.12,e:.42,k:.6,rg:4,col:'#eef1f1',vl:[.82,.845,.85]},es:{p:[50,100,100],l:[8,14,14],n:100,n0:.5,H:6.4,x0:20,xn:31,g:.26,an:1.2,op:.62,ink:'.05,.24,.52'},agua:{mat:{per:.12,col:'#dbe7e6',sc:[.60,.70,.76,1.6],dif:true,frag:NUDO},u:{uOb:{value:new THREE.Vector4(0,9,0,.001)}},head:'uniform vec4 uOb;',
 // dentro del agua: la esfera y el cordón que sube
 ob:'vec3 c=p-uOb.xyz;float r=-1.,B=dot(c,d),C=dot(c,c)-uOb.w*uOb.w,q=B*B-C;if(q>0.){float s=-B-sqrt(q);if(s>0.)r=s;}float e=dot(d.xz,d.xz),f=dot(c.xz,d.xz),g=dot(c.xz,c.xz)-1.1e-6,h=f*f-e*g;if(h>0.&&e>1e-6){float s=(-f-sqrt(h))/e,y=c.y+d.y*s;if(s>0.&&y>uOb.w*.9&&y<uOb.w+.04&&(r<0.||s<r))r=s;}return r;'}});
const CAU=caustica({x:0,z:0,ri:VRI,ro:VRO,h:VH,par:VA.g});CAU.upd(VA0,true); // sombra del vaso, con la luz que concentra el agua
/* ================= probeta con 70 mL de agua ================= */
// lo sumergido: la pila de pesas (uOh: altura de abajo y de arriba, radio de la varilla y su extremo), que por la refracción llena la probeta de lado a lado. uOb: una esfera que la abarca, para no verla dos veces
const uOb={value:new THREE.Vector4(0,9,0,.001)},uOh={value:new THREE.Vector4(9,9,.0013,9)};
const PR=probetaV(SC,{ri:.0138,ro:.0160,rb:.0355,h:.2520,yb:.0185,pico:-1.05,gp:.12,ge:-.05,agua:{u:{uOb,uOh},head:'uniform vec4 uOb,uOh;',ob:'float a=dot(d.xz,d.xz),b=dot(p.xz,d.xz),r=-1.,C=dot(p.xz,p.xz)-1.44e-4,h=b*b-a*C;if(h>0.&&a>1e-8){float s=(-b-sqrt(h))/a,y=p.y+d.y*s;if(s>0.&&y>uOh.x&&y<uOh.y)r=s;}if(abs(d.y)>1e-6){float s=((d.y<0.?uOh.y:uOh.x)-p.y)/d.y;if(s>0.){vec2 q=p.xz+d.xz*s;if(dot(q,q)<1.44e-4&&(r<0.||s<r))r=s;}}C=dot(p.xz,p.xz)-uOh.z*uOh.z;h=b*b-a*C;if(h>0.&&a>1e-8){float s=(-b-sqrt(h))/a,y=p.y+d.y*s;if(s>0.&&y>uOh.y&&y<uOh.w&&(r<0.||s<r))r=s;}return r;',mat:{dif:true,steps:12,per:.30,sc:[.30,.55,.72,7]}}});PR.g.traverse(q=>{const u=q.material&&q.material.uniforms;if(u&&u.uGa)u.uGa.value.z*=.55}); // con el brillo entero, los reflejos de las ventanas tapaban las rayas blancas
const V70=70,CAP=caustica({x:0,z:0,ri:PR.ri,ro:PR.ro,h:PR.h,par:PR.g});CAP.upd(PR.y(V70),true);
/* ================= portapesas y pesas de 20 g ================= */
// La altura de cada pesa sale de su masa y de la densidad del metal, con la ranura descontada
const NP=5,HPE=.020/8550/(Math.PI*PES.R*PES.R-PES.w*(PES.R+PES.w*.2)),POS=new THREE.Group();SC.add(POS);const PB=new Body(POS);portaP(PB,MX(0,0,0),1.15);PB.done();
const GIR=[.5,2.9,-1.2,1.9,-2.6],PEW=Array.from({length:NP},(_,i)=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);pesaR(B,MX(0,0,0),HPE,'20 g');B.done();return {g,B}});
// sitio de cada pesa que no está en el portapesas: una pila de tres y otra de dos, algo descolocadas; el portapesas se queda de pie en el paño
const SPE=[[-.026,-.050,0],[-.0268,-.0494,1],[-.0254,-.0503,2],[.006,-.0540,0],[.0068,-.0546,1]].reverse().map(([x,z,k],i)=>({l:V3(x,PAN.y+k*(HPE+.00002),z),a0:[1.1,-2.2,.4,2.6,-.7][i],p:V3(),a:0})),SPO=V3(),SPL=V3(.050,PAN.y,-.052);
function tiende(x,z,a){GPA.position.set(x,0,z);GPA.rotation.y=a;uPan.value.set(x,z,Math.cos(a),Math.sin(a));const q=new THREE.Quaternion().setFromAxisAngle(EY,a),w=(l,o)=>o.copy(l).applyQuaternion(q).add(GPA.position);for(const s of SIT){w(s.l,s.c);s.q.copy(q).multiply(s.q0)}for(const s of SPE){w(s.l,s.p);s.a=s.a0+a}w(SPL,SPO)}
tiende(.264,.036,-.035);
/* ================= dónde esperan el vaso y la probeta ================= */
const ESP=V3(.140,0,-.150);
// lo que se mueve: su sombra se calcula en cada fotograma
movil(ARM,CAL,DIN.g,POS,VA.g,PR.g,...ESF.map(e=>e.g),...HILA.map(h=>h.g),...SUE.map(b=>b.g),...PEW.map(p=>p.g));
// se mueven juntos, y por aquí: con eso no hay que rehacer nada a mitad de camino (fis_luz.js). También lo que cuelga, que cambia (wSync)
BAKE.grupo=new Set(bajo(ARM,DIN.g,...HILA.map(h=>h.g)));BAKE.zona={c:V3(-.075,.375,.055),r:.44};const ESL=ESF.map(e=>bajo(e.g)),POL=bajo(POS);sombraQ(DIN.B,.002);
/* ================= detrás, un bloc con el barco y el ancla, y un barco de papel ================= */
const BLO=blocM('arq',{dib:dibPiscina,tapa:'#70403a'}),LAP=apaH('lap');{const B=LAP.B=new Body(LAP.g);lapizM(B,new THREE.Matrix4(),'#2c5ea8','#2a5cab');B.done()}
const BAR=apaH('bar');barcoM(BAR,0,0,0);
