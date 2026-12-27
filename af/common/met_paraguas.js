/* ================= paraguas clásico, colgado de la pared (prácticas de Meteorología y Clima) ================= */
// Usa met_muro.js y met_paraguas_d.js. De 70 cm: mango curvo de madera barnizada, virola de latón viejo y tela negra enrollada, con su cinta. La tela sale de un cálculo aparte (met-idf/paraguas): ocho paños doblados y enrollados, cada uno una lámina delgada a la que le sobra tela y que se arruga donde la cinta y la virola la aprietan. Cuelga del mango, así que se inclina lo justo para que su centro de masas quede debajo del gancho; la punta baja por detrás de la mesa. Al tocarlo, se balancea. Origen: el gancho, en la pared. O.toca(); O.paso(dt)
const PGT=(()=>{const t=new THREE.Texture(),im=new Image();t.flipY=false;t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=1;im.onload=()=>{t.image=im;t.needsUpdate=true;PGU.uPk.value=1;invalidate()};im.src='data:image/webp;base64,'+PGD.im;return t})(),PGU={tPg:{value:PGT},uPk:{value:0}};
// Tela: la normal, la luz que llega a cada punto y el tono salen de la textura. vUU: a lo largo (fracción) y ángulo (vueltas), sin el giro de la hélice. De la mesa solo refleja que es más oscura: con su azul, una tela negra parecía azul marino, y se cortaba en seco a la altura del tablero
const TELPG=(()=>{const L=k=>CORTO?'textureLod(tPg,vec2(x,(f+'+k+'.)*.25),l).r':'texture2D(tPg,vec2(x,(f+'+k+'.)*.25)).r',H=(PGD.yb/PGD.xb).toFixed(4),H2=((480-PGD.yb)/(1-PGD.xb)).toFixed(4);return {uv:1,nocast:true,id:'pgt',uniforms:PGU,head:'uniform sampler2D tPg;uniform float uPk;',frag:'{float x=vUU.x,y=x<'+PGD.xb.toFixed(3)+'?x*'+H+':'+PGD.yb.toFixed(1)+'+(x-'+PGD.xb.toFixed(3)+')*'+H2+',f=fract(vUU.y)*.9375+.03125,l=max(0.,log2(gW/.00030)),a='+L(0)+'*2.-1.,b='+L(1)+'*2.-1.,o='+L(2)+',t=('+L(3)+'-.3765)*1.594,g=vUU.y*6.2831853-3.1415927-2.35*y/480.-.16*sin(y/95.),s=sin(g),c=cos(g);a*=abs(a)*'+PGD.sa.toFixed(1)+';b*=abs(b)*'+PGD.sb.toFixed(1)+';if(uPk<.5){a=b=t=0.;o=1.;}\n'+
 // el hilo de la tela, solo de muy cerca
 'float w=clamp(1.-gW/.00016,0.,1.);if(w>0.){vec2 q=vec2(vUU.x*.402,vUU.y*.138)*6.2831853/.00034;a+=w*.16*cos(q.y)*(.6+.4*sin(q.x));b+=w*.16*cos(q.x)*(.6-.4*sin(q.y));}\n'+
 'vec3 n=normalize(normalMatrix*normalize(vec3(s-a*c,b,c+a*s)));'+(CORTO?'{float k0=dot(textureLod(tEC,alMundo(normal),6.).rgb,vec3(.333)),k1=dot(textureLod(tEC,alMundo(n),6.).rgb,vec3(.333));IR.rgb*=clamp(k1/max(k0,.05),.35,2.2);}':'')+'normal=n;IR.a*=o;IR.rgb*=.15+.85*o;diffuseColor.rgb*=max(.35,1.+1.9*t);roughnessFactor=clamp(roughnessFactor+.10*t-.05*(1.-o),.3,1.);}',after:CORTO?'{vec3 e=textureLod(tEC,mix(Rv,alMundo(normal),r*r),clamp(7.43+2.*log2(r),0.,6.)).rgb;radiance=vec3(dot(e,vec3(.42))*mix(.32,1.,smoothstep(-.45,.10,Rv.y))*so*uRoom);}':''}})();
// Madera de una pieza, a lo largo del mango. vUU: metros desde la virola y vuelta (0…1). L: donde empieza el corte de la punta, sin barnizar
const MADPG=L=>({uv:1,nocast:true,id:'pgm',frag:'{float u=vUU.x,v=vUU.y*.060;vec4 n1=texture2D(tN,vec2(u*3.3+.21,v*11.+.3)),n2=texture2D(tN,vec2(u*13.+.4,v*47.)),n3=texture2D(tN,vec2(u*34.+.1,v*36.+.6));float q=v+(n1.g-.5)*.0060+.0030*sin(u*31.+1.)+(n2.g-.5)*.0010,f0=texture2D(tN,vec2(u*1.1+.62,q*3.1)).a,f1=texture2D(tN,vec2(u*2.1+.1,q*12.)).a,f2=texture2D(tN,vec2(u*6.3+.37,q*37.)).a,po=texture2D(tN,vec2(u*8.,q*430.)).r,h=clamp(1.6-gW/.00022,0.,1.),d=smoothstep(.62,.80,po)*h;'+
 'float m=.50+(f0-.5)*.42+(f1-.5)*.44+(f2-.5)*.56+.07*sin(u*150.+5.*n1.g+v*90.)+(n1.g-.5)*.55;vec3 c=mix(vec3(.092,.037,.014),vec3(.345,.172,.074),clamp(m,0.,1.));c*=1.-.50*d;'+
 // de la mano, el barniz algo comido en lo alto de la curva; un cerco oscuro junto a la virola
 'float g=smoothstep(.085,.120,u)*smoothstep(.215,.165,u)*smoothstep(.42,.72,n1.g*.6+n2.g*.4);c=mix(c,c*1.18+vec3(.022,.014,.008),g*.7);c*=1.-.45*exp(-u/.0012);float r=.22+.10*(1.-f1)+.24*g+.10*(n2.g-.5)+.10*d;'+
 // roces
 'float s=n3.b*h;c=mix(c,c*1.35+.018,s*.55);r+=.18*s;'+
 // el corte: más claro, con los anillos
 'float e=smoothstep(0.,.0006,u-'+L.toFixed(5)+');if(e>0.){float ra=.0094-(u-'+L.toFixed(5)+'),an=.5+.5*sin(ra*5200.+2.*sin(vUU.y*12.6)+4.*n1.g);vec3 k=mix(vec3(.330,.200,.105),vec3(.520,.365,.225),an*.6+.4*n3.r);c=mix(c,k,e);r=mix(r,.74,e);}'+
 'diffuseColor.rgb=c;roughnessFactor=clamp(r,.2,1.);normal=bumpN(normal,-vViewPosition,(f1*.000022+f2*.000012-d*.000030)*(1.-e));}'});
function paraguasM(par){const G=new THREE.Group();par.add(G);const B=new Body(G),O={g:G,B,a:0,v:0},zc=.0350,p=new THREE.Group();G.add(p);p.position.set(0,0,zc);const C=new Body(p,{mov:true}),RC=.0365,rm=.0094,ri=RC-rm,sx=-RC, // RC: radio de la curva del mango, por su eje; rm: medio grueso; sx: dónde está la vara
 ace=mat('#b4b7b9',.34,.90,{grain:.000004,gs:.004,cloud:.30,scr:.5,id:'pga'}),lat=mat('#857457',.40,.88,{grain:.000006,gs:.003,cloud:.45,scr:.8,wear:.4,wcol:'#c9b894',id:'pgl'}),neg=mat('#1d1e20',.38,.10,{grain:.000004,gs:.003,cloud:.2,scr:.4,id:'pgn'});
 // gancho de acero, con su bola
 B.add(lathe([[0,0],[.0125,0],[.0125,.0014],[.0108,.0028],[.0052,.0036],[0,.0036]],.0008,40),ace,AZ).add(cyl(.0036,.0032,zc+.0125,.0005,22),ace,mul(MX(0,-.0037,0),AZ)).add(new THREE.SphereGeometry(.0054,24,18),ace,MX(0,-.0037,zc+.0150));
 /* mango: recto desde la virola, y la curva, que pasa por encima del gancho y se cierra un poco; la punta, cortada a sierra */
 const cy=-ri,yv=cy-.0640,E=[],AF=-.42;for(let i=0;i<=5;i++)E.push([sx,yv+(cy-.010-yv)*i/5,0]);for(let i=0;i<=22;i++){const a=Math.PI-(Math.PI-AF)*(i+1)/23;E.push([RC*Math.cos(a),cy+RC*Math.sin(a),.0011*Math.sin(i/22*3.4)])}
 {const cu=new THREE.CatmullRomCurve3(E.map(q=>V3(...q)),false,'centripetal'),n=78,m=26,P=[],U=[],I=[],N=[],a=V3(),t=V3(),b=V3(0,0,1),nn=V3(),K=[],L=cu.getLength();cu.arcLengthDivisions=600;cu.updateArcLengths();
  const gr=u=>rm*(1.03-.05*sst(.05,.10,u*L)+.012*Math.sin(u*17)+.008*Math.sin(u*41+1)); // no es del todo regular
  for(let i=0;i<=n;i++)K.push([i/n,gr(i/n),0,0]);const r1=gr(1),bo=.0011;for(let j=1;j<=4;j++){const f=j/4*Math.PI/2;K.push([1,r1-bo+bo*Math.cos(f),bo*Math.sin(f),f])}for(const k of[.66,.33,.02])K.push([1,(r1-bo)*k,bo,Math.PI/2]);
  for(const [u,r,s,f] of K){cu.getPointAt(u,a);cu.getTangentAt(u,t);nn.set(-t.y,t.x,0).normalize();b.crossVectors(t,nn);a.addScaledVector(t,s);const cu_=sst(.30,.45,u),uu=u*L+(f?bo*f:0)+(r<r1-bo?r1-bo-r:0);for(let i=0;i<=m;i++){const h=i/m*2*Math.PI-Math.PI/2,c=Math.cos(h),e=Math.sin(h),k=1-.030*cu_*c*c+.004*Math.sin(3*h+u*9);P.push(a.x+(nn.x*c+b.x*e)*r*k,a.y+(nn.y*c+b.y*e)*r*k,a.z+(nn.z*c+b.z*e)*r*k);const cf=Math.cos(f),sf=Math.sin(f);N.push((nn.x*c+b.x*e)*cf+t.x*sf,(nn.y*c+b.y*e)*cf+t.y*sf,(nn.z*c+b.z*e)*cf+t.z*sf);U.push(uu,i/m)}}
  for(let j=0;j<K.length-1;j++)for(let i=0;i<m;i++){const q=j*(m+1)+i,w=q+m+1;I.push(q,q+1,w,q+1,w+1,w)}
  C.add(geo(P,N,I,U),mat('#a8713f',.32,0,MADPG(L+bo*1.2)))}
 // virola: una copa que recoge las puntas de las varillas y los picos de la tela
 C.add(lathe([[.0104,yv-.0148],[.0121,yv-.0150],[.0125,yv-.0143],[.0124,yv-.0128],[.0119,yv-.0121],[.0122,yv-.0113],[.0117,yv-.0050],[.0112,yv-.0040],[.0114,yv-.0032],[.0110,yv-.0006],[.0101,yv+.0004],[.0090,yv+.0004]],.0004,48),lat,MX(sx,0,0));
 /* tela */
 const y1=yv-.0118,M=PGD.n,W=PGD.m,s=atob(PGD.d),nv=M*W,P=[],N=[],U=[],I=[],Rm=[],mm_=.001;for(let j=0;j<M;j++){let t=0;for(let i=0;i<W-1;i++)t+=s.charCodeAt(2*nv+j*W+i);Rm.push((6+t/(W-1)/255*23)*mm_)}
 for(let j=0;j<M;j++){const y=PGD.ys[j],j0=Math.max(0,j-1),j2=Math.min(M-1,j+1),dr=(Rm[j2]-Rm[j0])/((PGD.ys[j2]-PGD.ys[j0])*mm_),x=y<PGD.yb?y/PGD.yb*PGD.xb:PGD.xb+(y-PGD.yb)/(480-PGD.yb)*(1-PGD.xb),l=1/Math.hypot(1,dr);for(let i=0;i<W;i++){const k=j*W+i,h=PGD.t[0]+(s.charCodeAt(2*k)+256*s.charCodeAt(2*k+1))/65535*(PGD.t[1]-PGD.t[0]),r=(6+s.charCodeAt(2*nv+k)/255*23)*mm_,a=h*2*Math.PI-Math.PI,sn=Math.sin(a),cs=Math.cos(a);P.push(r*sn,y1-y*mm_,r*cs);N.push(sn*l,dr*l,cs*l);U.push(x,h+(2.35*y/480+.16*Math.sin(y/95))/(2*Math.PI))}}
 for(let j=0;j<M-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i,b=a+W;I.push(a,b,a+1,a+1,b,b+1)}
 {const g=geo(P,N,I,U);g.userData.rj=[[0,M,W,-1]];C.add(g,mat('#2b2b2c',.57,0,TELPG),MX(sx,0,0))}
 // casquillo de abajo y contera
 const y2=y1-.4790;C.add(lathe([[0,y2-.0720],[.0030,y2-.0716],[.0038,y2-.0600],[.0044,y2-.0080],[.0082,y2-.0040],[.0092,y2+.0030],[.0086,y2+.0060],[0,y2+.0060]],.0008,26),neg,MX(sx,0,0));
 // el automático de la cinta
 {const a=.3067-.0110/.0215,r=.0222,q=mul(MX(sx,y1-.0999,0),MX(0,0,0,0,a),MX(0,0,r),AZ);C.add(lathe([[0,0],[.0050,0],[.0053,.0006],[.0050,.0013],[.0040,.0016],[.0036,.0013],[.0024,.0014],[0,.0016]],.0003,30),mat('#262627',.36,.30,{grain:.000003,gs:.002,cloud:.3,scr:.6,wear:.35,wcol:'#8d877b',id:'pgb',after:TELPG.after}),q)}
 // para acertar con el dedo o el puntero, una caja que no se ve
 p.add(new THREE.Mesh(new THREE.BoxGeometry(.092,.640,.020).translate(-.012,-.300,0),new THREE.MeshBasicMaterial({visible:false})));
 B.noda=C.noda=true;B.done();C.done();O.C=C;noCu(G); // noda: no da sombra en el montaje; si contara entre lo que se mueve, la de las piezas pequeñas saldría basta, y la del gancho se quedaría en la pared al cambiarlo de sitio
 // cuelga de la curva: el centro de masas, en la vara, queda debajo del centro de la curva
 const th=Math.atan(RC/.3400);p.rotation.z=th;
 // caja: lo que se tiene que ver, el mango y el principio de la tela. Lo demás puede quedar detrás de la mesa
 O.caja=[-.0600,.0560,-.3000,.0230,zc+.030];
 const c0=Math.cos(th),s0=Math.sin(th),Rt=y=>{const v=(y1-y)*1000;let k=0;while(k<M-2&&PGD.ys[k+1]<v)k++;const f=cl((v-PGD.ys[k])/(PGD.ys[k+1]-PGD.ys[k]),0,1);return Rm[k]+(Rm[k+1]-Rm[k])*f},
  sil=(X,Y)=>{const x=X*c0+Y*s0,y=-X*s0+Y*c0,d=Math.abs(x-sx);if(y<yv)return d<(y>yv-.015?.0118:y>y2?Rt(y)*1.05:y>y2-.072?.0040:0)?zc:0;const a=Math.atan2(y-cy,x);if(y<cy&&x<0)return d<rm?zc:0;return a>AF-.05&&Math.abs(Math.hypot(x,y-cy)-RC)<rm?zc:0};
 O.S=sombraMu(G,[-.140,.180,-.56,.070],[{z:zc,d:sil},{z:zc*.45,d:(x,y)=>y<-.12?sil(x*1.25+.006,y)*.45:0},{s:1,z:zc+.018,n:5,d:(x,y)=>Math.hypot(x,y+.0037)<.0045?zc+.018:0}],{c:.0045});
 O.toca=()=>{O.v+=O.v>0||!O.a?.62:-.62};
 // péndulo amortiguado, en el plano de la pared: dos tercios de su largo, 1,4 s
 O.paso=dt=>{if(!O.a&&!O.v)return false;const s=Math.min(.02,dt/3);for(let j=0;j<3;j++){O.v+=(-20.5*O.a-.85*O.v)*s;O.a+=O.v*s}if(Math.abs(O.a)<.0008&&Math.abs(O.v)<.005)O.a=O.v=0;p.rotation.z=th+O.a;O.S.q.rotation.z=O.a;return true};
 O.cen=()=>V3(-.0160,-.150,zc).applyMatrix4(G.matrixWorld);return O}
