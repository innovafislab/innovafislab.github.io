/* ================= el laboratorio, detrás ================= */
salaH({az:70});mate();
/* ================= las cinco esferas ================= */
// Las del laboratorio (foto del 27 de febrero de 2024): macizas, de metal, con un taladro de lado a lado. R0, radio nominal (m); RAG, el del taladro, que va a lo largo de x. ESF[i]: {g: grupo con el origen en el centro, B}
const R0=.0175,RAG=.0014,NE=5,ESN=['Aluminio','Hierro','Latón','Cobre','Plomo'],PW=.292,PD=.104,ESF=[],ESM=(()=>{
 // acabado de cada esfera. Ninguna es un espejo: torneado (surcos finos en paralelos), roces en todas direcciones, huellas y, según el metal, óxido. Sobre el paño lo reflejan a él, no la mesa
 const F=(t,r0,r1,o)=>'{vec3 n=normalize(vOP),q=abs(n);float lo=atan(n.z,n.x)*.15915,la=asin(clamp(n.y,-1.,1.));vec4 a=tz(23.,0.),b=tz(56.,.3),c=tz(170.,.6);vec2 h=vec2(fract(n.x*3.7+n.y*2.1),fract(n.z*3.1-n.y*1.7));float hu=smoothstep(.52,.74,a.g)*(.86+.14*sin((n.x*41.+n.y*63.+a.g*16.)*3.));float su=texture2D(tN,vec2(la*'+t+',lo*.5+.2)).a,ro=max(b.b,c.b*.7);'+
  'vec3 op=vOP*1200.;float od=.16*(sin(op.x*.31+1.7*sin(op.y*.17))+sin(op.y*.29+1.3*sin(op.z*.21)+1.)+sin(op.z*.33+1.9*sin(op.x*.13)+2.));float w=clamp((.00016/gW-.25)/.9,0.,1.);float wt=clamp((.0055/max(fwidth(la)*'+t+',1e-7)-1.2)/2.,0.,1.);roughnessFactor=clamp('+r0+'+'+r1+'*(a.g*.55+hu*.35+ro*.55+(c.r-.5)*.5),.06,1.);normal=bumpN(normal,-vViewPosition,(su-.5)*'+(o.su||'.0000040')+'*w*wt+od*'+(o.on||'.00006')+'-ro*.0000025*w);'+(o.x||'')+'}',p=o=>{const q=refPano(o,PW,PD,'1.25');q.after='if(abs(vWP.x-uPan.x)<.161&&abs(vWP.z-uPan.y)<.104){'+q.after+'}';return q}; // lejos del paño, su reflejo es una mancha que no se entiende

 return [mat('#cfd1d2',.4,.96,p({id:'e1',frag:F('16.','.24','.34',{su:'.0000060',on:'.00003',x:'diffuseColor.rgb*=.86+.16*a.g-.10*hu;'})})),
  mat('#a3a5a7',.3,.98,p({id:'e2',frag:F('7.','.15','.36',{on:'.00004',x:'float ox=smoothstep(.62,.92,a.g*.7+b.g*.35);diffuseColor.rgb*=(.86+.16*b.g-.12*hu)*mix(vec3(1.),vec3(.74,.62,.52),ox*.6);roughnessFactor=min(1.,roughnessFactor+.12*ox);'})})),
  mat('#c2a263',.3,.97,p({id:'e3',frag:F('13.','.20','.36',{su:'.0000050',on:'.00004',x:'float ox=smoothstep(.42,.80,a.g*.7+b.g*.35);diffuseColor.rgb*=mix(vec3(1.02,1.,.96),vec3(.66,.56,.44),ox*.75);roughnessFactor=min(1.,roughnessFactor+.16*ox);'})})),
  mat('#c48a69',.3,.97,p({id:'e5',frag:F('11.','.19','.36',{su:'.0000045',on:'.00004',x:'float ox=smoothstep(.40,.80,a.g*.65+b.g*.42);diffuseColor.rgb*=mix(vec3(1.02,.99,.97),vec3(.62,.46,.40),ox*.85);roughnessFactor=min(1.,roughnessFactor+.18*ox);'})})),
  mat('#777b80',.6,.75,p({id:'e4',frag:F('5.','.44','.34',{su:'.0000020',on:'.00024',x:'float ox=smoothstep(.35,.75,a.g*.6+b.g*.5);diffuseColor.rgb*=mix(vec3(1.),vec3(.58,.60,.64),ox);metalnessFactor*=1.-.55*ox;roughnessFactor=min(1.,roughnessFactor+.22*ox);'})}))]})();
for(let i=0;i<NE;i++){const g=new THREE.Group();SC.add(g);const B=new Body(g),y=Math.sqrt(R0*R0-RAG*RAG);B.add(new THREE.SphereGeometry(R0,64,36),ESM[i]);for(const s of[-1,1])B.push(MX(0,0,0,0,0,s*Math.PI/2)).add(cyl(RAG,y-.0012,y+.00008,.00005,22),M.blk2).add(ring(RAG,RAG+.00034,y-.0002,y+.00014,.00012,28),ESM[i]).pop();B.done();ESF.push({g,B})}
/* ================= el cordón de cada esfera ================= */
// Pasa por el taladro y los dos cabos se anudan. Colgada, el cordón pasa por encima del alambre del gancho, el taladro queda horizontal y cada lado abraza un poco la esfera y sube recto; apoyada, cae suelto sobre el paño. En las coordenadas de la esfera. RCO, RGA: radios del cordón y del alambre del gancho; HCW: del centro de la esfera al centro del alambre
const RCO=.00075,RGA=.0009,HCW=.0669,CAN=Math.asin((R0-RGA)/HCW),NC=108,KC=7,NK=48,CORD=cordMat('ca','#5a5f64',{r:RCO,paso:.0031,cabos:4,L:.2,ro:.88,man:.8,man2:.85});
let CAB0; // los dos cabos, colgada la esfera: principio, mitad y final
const CUE=(()=>{const pasa=(c,n)=>{const q=new THREE.CatmullRomCurve3(c.map(p=>V3(...p)),false,'centripetal');q.arcLengthDivisions=900;return q.getSpacedPoints(n)},lar=P=>{let l=0;for(let i=1;i<P.length;i++)l+=P[i].distanceTo(P[i-1]);return l},c=Math.cos(CAN),s=Math.sin(CAN),R=R0+RCO,w=RGA+RCO,esp=L=>[...L,...L.slice().reverse().map(p=>[-p[0],p[1],p[2]])],
  // colgado: el lado de +x, de dentro del taladro a lo alto del gancho
  A=[[0,0,0],[.0060,0,0],[R0-.0016,0,0],[R0+.0001,.0002,0],[R0+.00072,.0013,0]];for(const a of[.45,.72,1])A.push([R*Math.cos(CAN*a),R*Math.sin(CAN*a),0]);for(const k of[.12,.35,.6,.85,1])A.push([R*c+(w*c-R*c)*k,R*s+(HCW+w*s-R*s)*k,0]);for(const a of[.45,.8])A.push([w*Math.cos(a+CAN*.2),HCW+w*Math.sin(a+CAN*.2),0]);
  const C0=esp(A);C0.splice(A.length,0,[0,HCW+w,0]);const P0=pasa(C0,NC),L0=lar(P0),
  // suelto: sale por las dos bocas, cae al paño y da la vuelta por delante; se estira hacia delante lo justo para que mida lo mismo
  y=-R0+RCO+.0001,suelto=(k,e,x)=>pasa([[0,0,0],[.0060,0,0],[R0-.0016,0,0],[R0+.0014,-.0002,.0002],[R0+.0046,-.0018,.0009],[R0+.0070,-.0062,.0024],[R0+.0078,-.0117,.0047],[R0+.0068,y+.0012,.0085],[.0232+x,y,.0140],[.0208+x,y,.0140+.0085*k],[.0150+x*2,y,.0140+.0160*k],[.0050+x*2.5,y,.0140+.0205*k],[-.0060+x*2,y,.0140+.0190*k],[-.0155+x,y,.0140+.0120*k],[-.0215,y,.0140+.0040*k],[-R0-.0072,y+.0009,.0092],[-R0-.0079,-.0112,.0046],[-R0-.0070,-.0058,.0022],[-R0-.0045,-.0016,.0008],[-R0-.0014,-.0002,.0002],[-R0+.0016,0,0],[-.0060,0,0],[0,0,0]].map(p=>[p[0]*e,p[1],p[2]]),NC);
  // tubo de radio r (o el de cada anillo) por los puntos P, escrito desde el vértice o
  const u=V3(),t=V3(),b=V3(),tubo=(P,r,p,n,o)=>{const N=P.length-1;u.set(0,1,0);for(let i=0;i<=N;i++){t.subVectors(P[Math.min(N,i+1)],P[Math.max(0,i-1)]).normalize();u.addScaledVector(t,-u.dot(t));if(u.lengthSq()<1e-6)u.set(t.y,t.z,t.x).addScaledVector(t,-(t.y*t.x+t.z*t.y+t.x*t.z));u.normalize();b.crossVectors(t,u);const q=Array.isArray(r)?r[i]:r;for(let j=0;j<=KC;j++){const v=j/KC*2*Math.PI,S=Math.sin(v),C=-Math.cos(v),k=3*(o+i*(KC+1)+j),x=C*u.x+S*b.x,y=C*u.y+S*b.y,z=C*u.z+S*b.z;n[k]=x;n[k+1]=y;n[k+2]=z;p[k]=P[i].x+q*x;p[k+1]=P[i].y+q*y;p[k+2]=P[i].z+q*z}}},
  // los cabos sueltos, de 17 y 20 mm, algo abiertos en la punta; y el nudo, que es un lazo apretado
  NP=12,RP=Array.from({length:NP+1},(_,i)=>RCO*(i<NP-2?1:i===NP-2?1.10:i===NP-1?1.16:.02)),NN=26,nud=Array.from({length:NN+1},(_,i)=>{const a=i/NN*2*Math.PI;return V3((Math.sin(a)+2*Math.sin(2*a))*.00062,(Math.cos(a)-2*Math.cos(2*a))*.00062,-Math.sin(3*a)*.00072)}),
  cab0=[[[0,0,0],[.0036,.0007,.0012],[.0086,-.0008,.0030],[.0132,-.0056,.0040],[.0150,-.0092,.0043]],[[0,0,0],[.0018,-.0030,.0026],[.0045,-.0082,.0052],[.0058,-.0140,.0064],[.0060,-.0172,.0066]]].map(c=>pasa(c,NP)),cab1=e=>[[[0,0,0],[.0040*e,-.0004,.0032],[.0098*e,-.0006,.0060],[.0162*e,-.0006,.0052]],[[0,0,0],[-.0006*e,-.0004,.0046],[.0018*e,-.0006,.0108],[.0072*e,-.0006,.0170]]].map(c=>pasa(c,NP)),
  nv=(NC+1+2*(NP+1)+NN+1)*(KC+1),pun=n=>Array.from({length:n},()=>V3()),Q=pun(NC+1),QC=pun(NP+1),K=V3();
  const L=ESF.map((q,i)=>{const e=i%2?-1:1,x=[.0004,-.0010,.0012,0,-.0006][i];let a=.4,z=1.8;for(let n=0;n<16;n++){const k=(a+z)/2;if(lar(suelto(k,e,x))<L0)a=k;else z=k}const P1=suelto((a+z)/2,e,x);if(e<0)P1.reverse();
   // apoyado en el paño, sin hundirse en él; el nudo, más grueso, lo levanta un poco. En todas queda a la derecha
   P1.forEach((p,j)=>{p.y=Math.max(p.y,y)+.00190*Math.exp(-(((j-NK)/3)**2))});return {P1,c1:cab1(1).map(c=>c.map(p=>{p.add(P1[NK]);p.y=Math.max(p.y,y+.00016);return p})),u:-1}}),c0=cab0.map(c=>c.map(p=>p.clone().add(P0[NK])));
  // mezcla de las dos formas: 0, colgado; 1, suelto. Se mezclan los puntos por los que pasa, y el tubo se hace de nuevo
  const pon=(o,k,p,n)=>{for(let i=0;i<=NC;i++)Q[i].copy(P0[i]).lerp(o.P1[i],k);tubo(Q,RCO,p,n,0);let v=(NC+1)*(KC+1);K.copy(Q[NK]);for(let c=0;c<2;c++){for(let i=0;i<=NP;i++)QC[i].copy(c0[c][i]).lerp(o.c1[c][i],k);tubo(QC,RP,p,n,v);v+=(NP+1)*(KC+1)}for(let i=0;i<=NN;i++)QC[i]=(QC[i]||V3()).copy(nud[i]).add(K);tubo(QC.slice(0,NN+1),RCO*.92,p,n,v)};
  CAB0=c0.map(c=>[0,NP/2,NP].map(i=>c[i]));
  return L.map((o,i)=>{const p=new Float32Array(3*nv),n=new Float32Array(3*nv),U=[],I=[];pon(o,0,p,n);let v=0;for(const [N,l] of[[NC,L0],[NP,.017],[NP,.020],[NN,.012]]){for(let a=0;a<=N;a++)for(let j=0;j<=KC;j++)U.push(a/N*l,j/KC);for(let a=0;a<N;a++)for(let j=0;j<KC;j++){const w=v+a*(KC+1)+j,x=w+KC+1;I.push(w,x,w+1,x,x+1,w+1)}v+=(N+1)*(KC+1)}
   const B=new Body(ESF[i].g);B.add(geo(p,n,I,U),CORD);B.done();const m=B.casters[0],P=m.geometry.attributes.position,N=m.geometry.attributes.normal;
   return {B,L0,set(k){k=Math.round(k*250)/250;if(k===o.u)return false;o.u=k;pon(o,k,P.array,N.array);P.needsUpdate=N.needsUpdate=true;B.deforma(m);return true}}})})();
/* ================= el paño en el que descansan ================= */
// WH[i]: sitio de cada esfera; WY[i]: hacia dónde queda su taladro. El cordón cae hacia delante
// tiende(x, z) lo coloca, con ellas encima: a la derecha del soporte o, en el móvil de pie, delante (layout)
const DXE=.0545,GPA=new THREE.Group(),WH=[0,1,2,3,4].map(()=>V3(0,PAN.y+R0,0)),WY=[.10,-.16,.05,.18,-.12];SC.add(GPA);pano(GPA,0,0,PW,PD,0);GPA.rotation.y=.012;
function tiende(x,z){GPA.position.set(x,0,z);GPA.updateMatrixWorld(true);uPan.value.set(x,z,Math.cos(.012),Math.sin(.012));WH.forEach((p,i)=>{p.x=x+(i-2)*DXE+[.001,-.0015,.001,.0005,-.001][i];p.z=z-.0195+[.002,-.003,.001,-.002,.003][i]})}
tiende(.256,-.062);

/* ================= los tres dinamómetros ================= */
// Los del laboratorio: cada alcance, con su color. LT0: del punto del que cuelga al cero de la escala; LGA: del cero a la punta del gancho, sin carga
const DIN=[{n:1,k:1,c:'#d9ab26'},{n:2,k:2,c:'#bb342c'},{n:5,k:5,c:'#2d5599'}],LT0=DR.z,LGA=DR.g-DR.z,GAN=.2530,GYA=.60; // GAN: de donde cuelga el dinamómetro al centro del alambre de su gancho, en lo más bajo; GYA: hacia dónde mira ese gancho
for(const d of DIN)Object.assign(d,dinamo(SC,{n:d.n,c:d.c,m:10,gt:-Math.PI/2,ga:Math.atan2(-.0620,.1150)+Math.PI/2,gb:GYA,e:{p:[.1,.5,1],n:1,n0:-.5,k:d.k,dec:true}}));
/* ================= el soporte ================= */
// Trípode azul de fundición, varilla cromada y nuez con gancho: de su V cuelga el dinamómetro
const RX=-.1150,RZ=-.0620,YRT=.618,AB=Math.atan2(RZ,-RX),SOP=new Body(SC);tripode(SOP,RX,RZ,AB+Math.PI);rodV(SOP,RX,RZ,.0100,YRT,.0050,MP.cro);SOP.done();
const ARM=new THREE.Group();SC.add(ARM);const AR=new Body(ARM);{const L=Math.hypot(RX,RZ);AR.push(MX(RX,0,RZ,0,AB));nuezC(AR,MX(0,.0110,0));
 AR.add(tube([[.0300,.0110,0],[L-.0300,.0110,0],[L-.0210,.0104,0],[L-.0120,.0062,0],[L-.0040,.0004,0],[L,-.0025,0]],.0019,70,16),MP.cro).add(tube([[L,-.0025,0],[L+.0045,.0023,0],[L+.0085,.0066,0]],.0019,10,16),MP.cro).add(new THREE.SphereGeometry(.0019,18,12),MP.cro,MX(L,-.0025,0)).add(new THREE.SphereGeometry(.0019,18,12),MP.cro,MX(L+.0085,.0066,0));AR.pop()}AR.done();
/* ================= lo que se ve dentro del agua: la esfera (uOb: centro y radio) y su cordón: los dos lados rectos y, si el agua llega, los cabos del nudo (uHi: hacia dónde va el taladro, x y z) ================= */
const HIW=(()=>{const f=v=>v.toFixed(6),lo=p=>`hiL(vec3(${f(p.x)},${f(p.y)},${f(p.z)}))`,cab=CAB0.flatMap(q=>[[q[0],q[1]],[q[1],q[2]]]).map(q=>q.map(lo).join(',')),bajo=Math.min(...CAB0.flat().map(p=>p.y)),c=Math.cos(CAN),s=Math.sin(CAN),R=R0+RCO,w=RGA+RCO,ex=k=>`uOb.xyz+vec3(${k}uHi.x*${f(R*c)},${f(R*s)},${k}uHi.y*${f(R*c)}),uOb.xyz+vec3(${k}uHi.x*${f(w*c)},${f(HCW+w*s)},${k}uHi.y*${f(w*c)})`;return {
 o:{u:{uOb:{value:new THREE.Vector4(0,9,0,.001)},uHi:{value:new THREE.Vector2(1,0)}},head:`uniform vec4 uOb;uniform vec2 uHi;vec3 hiL(vec3 q){return uOb.xyz+vec3(uHi.x*q.x-uHi.y*q.z,q.y,uHi.y*q.x+uHi.x*q.z);}
float hiO(vec3 p,vec3 d,vec3 A,vec3 B,float m){vec3 b=B-A;float L=length(b);b/=L;vec3 c=p-A;float k=dot(d,b),q=dot(c,b);vec3 u=d-k*b,w=c-q*b;float a=max(dot(u,u),1e-7),e=dot(u,w),h=e*e-a*(dot(w,w)-${(RCO*RCO*1.1).toExponential(3)});if(h<=0.)return m;float s=(-e-sqrt(h))/a,z=q+k*s;return s>0.&&s<m&&z>0.&&z<L?s:m;}
vec3 hiX(vec3 x,vec3 e,vec3 A,vec3 B){vec3 v=x-e,b=B-A,w=e-A;float L=length(b),D=length(v),R=.0017;b/=L;v/=D;float k=dot(v,b),q=1.-k*k;if(q<1e-4)return x;float g=dot(b,w),s=(k*g-dot(v,w))/q;vec3 P=A+b*clamp(g+k*s,0.,L);s=dot(P-e,v);vec3 r=e+v*s-P;float l=length(r);if(l<R&&s<D&&s>0.)x+=r/max(l,1e-6)*(R-l)*(uOr>.5?1.:D/s);return x;}`,
  ob:`if(uOb.y>8.)return -1.;vec3 c=p-uOb.xyz;float r=1e3,B=dot(c,d),C=dot(c,c)-uOb.w*uOb.w,q=B*B-C;if(q>0.){float s=-B-sqrt(q);if(s>0.)r=s;}r=hiO(p,d,${ex('')},r);r=hiO(p,d,${ex('-')},r);if(uOb.y+${f(bajo-.001)}<uHl){${cab.map(q=>`r=hiO(p,d,${q},r);`).join('')}}return r<1e3?r:-1.;`},
 x:`if(uOb.y<8.){x=hiX(x,e,${ex('')});x=hiX(x,e,${ex('-')});${cab.map(q=>`x=hiX(x,e,${q});`).join('')}}`}})();
/* ================= vaso de plástico con agua (polipropileno, como los del laboratorio: la pared es lechosa y el agua no tiene color propio) ================= */
const VRI=.0445,VAE=.0022,VH=.125,VA0=.0820,VAC=Math.PI*VRI*VRI,VA=vaso(SC,{ri:VRI,ro:.0464,h:VH,vol:600,m:{a:.34,ab:.17,e:.42,k:.6,rg:4,col:'#eef1f1',vl:[.82,.845,.85]},es:{p:[50,100,100],l:[8,14,14],n:100,n0:.5,H:6.4,x0:16,xn:27,g:.26,an:1.1,op:.55,ink:'.10,.22,.42'},agua:Object.assign({mat:{per:.12,col:'#dbe7e6',sc:[.68,.72,.73,1.9],dif:true,obX:HIW.x}},HIW.o)});
{const c=new THREE.Mesh(new THREE.CylinderGeometry(VRI,VRI,VH,20,1).translate(0,VH/2,0),new THREE.MeshBasicMaterial({visible:false}));c.userData={k:'vas',noFit:true};SC.add(c)}
const CAU=caustica({x:0,z:0,ri:VRI,ro:.0464,h:VH});CAU.upd(VA0,true); // sombra del vaso, con la luz que concentra el agua
CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=.05;CAL_T.position.set(-.150,.0004,.120);
/* ================= dónde descansa cada dinamómetro en la mesa ================= */
const QT=new THREE.Quaternion().setFromAxisAngle(V3(0,0,1),-.0087).multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0,0,1),V3(1,0,0),V3(0,1,0)))).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0,1,0),.62)),Q1=new THREE.Quaternion(),DT=[0,1,2].map(i=>V3(.410,.0080,.030+i*.0300));
// lo que se mueve: su sombra se calcula en cada fotograma
movil(ARM,CAL,...ESF.map(e=>e.g),...DIN.map(d=>d.g));
// la mesa, sin manchas de sombra
mesaLisa();limpiaF();reflejoLigero();alcance();
