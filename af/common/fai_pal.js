/* ================= aparatos de FAI: lo común ================= */
// Usa el motor 2 (af/motor) y emo_m2.js (Cuerpo). Aquí van la paleta, el modelador de carcasas y las piezas pequeñas que comparten los aparatos
/* ----- una sola llamada de dibujo para los plásticos y metales lisos de un aparato: cada pieza lleva en uv.x el número de su material y la tarjeta lo busca en una tabla ----- */
const FPL=(()=>{const N=64,q=n=>Array.from({length:N},()=>new THREE.Vector4(...n)),A=q([.5,.5,.5,.5]),B=q([0,0,40,0]),C=q([0,0,0,0]);let n=0;
 const m=mat('#ffffff',.5,0,{id:'fpl',dust:0,uniforms:{uKa:{value:A},uKb:{value:B},uKc:{value:C}},vhead:`uniform vec4 uKa[${N}],uKb[${N}],uKc[${N}];varying vec4 vKa,vKb,vKc;`,vert:'{int i=int(uv.x+.5);vKa=uKa[i];vKb=uKb[i];vKc=uKc[i];}',head:'varying vec4 vKa,vKb,vKc;',frag:`
{vec3 pN=normalize(vON);float pd=max(length(fwidth(vOP)),1e-7),pw=clamp((.0011/pd-.45)/1.5,0.,1.);vec4 pA=tri(vOP*vKb.z,pN),pB=tri(vOP*vKb.z*.23+.37,pN),pC=tri(vOP*6.1+.13,pN);diffuseColor.rgb=vKa.rgb;roughnessFactor=vKa.a;metalnessFactor=vKb.x;
 normal=bumpN(normal,-vViewPosition,(pA.r-.5)*vKb.y*pw);diffuseColor.rgb*=1.+(pC.g-.5)*.05+(pA.r-.5)*.05*pw*step(1e-7,vKb.y);roughnessFactor=clamp(roughnessFactor*(1.+vKb.w*(pB.g-.5)*2.)+(pC.g-.5)*.10*vKb.w,.03,1.);
 {float q=pB.b*vKc.x;roughnessFactor=mix(roughnessFactor,min(1.,roughnessFactor*1.8),q);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.22+.006,q);}
 if(vKc.z>0.){float cu=length(fwidth(vON))/pd,wq=texture2D(tN,vOP.xy*9.+vOP.z*7.).r*.6+pB.r*.4,we=smoothstep(170.,420.,cu)*smoothstep(.72-.30*vKc.z,.92-.30*vKc.z,wq);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.45+.035,we*.7);roughnessFactor=mix(roughnessFactor,.40,we*.5);}
 {float g=(1.-smoothstep(.12,.62,IR.a))*vKc.w*(.55+.9*pB.g);diffuseColor.rgb*=mix(vec3(1.),vec3(.70,.66,.58),clamp(g,0.,1.));}
 {float wy=inverseTransformDirection(normal,viewMatrix).y,du=smoothstep(.40,.95,wy)*(.36+.55*pB.g*pB.g+.45*pA.r)*vKc.y;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.33,.31),du);roughnessFactor=mix(roughnessFactor,.88,min(1.,du*2.6));metalnessFactor*=1.-du;}}`});
 // color, rugosidad, metal; o: grain (relieve del grano, m), gs (su tamaño), cloud (brillo desigual), scr (rayas), dust (polvo), wear (cantos gastados), gri (suciedad en los rincones)
 return {m,n:()=>n,nuevo(hex,r,me=0,o={}){const i=n++;if(i>=N)throw Error('paleta llena');const c=lin(hex);A[i].set(c.r,c.g,c.b,r);B[i].set(me,o.grain||0,1/(o.gs||.025),o.cloud??.2);C[i].set(o.scr??.15,o.dust??.045,o.wear||0,o.gri??.45);return {pal:i}}}})();
class CuerpoF extends Cuerpo{add(g,mt,m){if(mt&&mt.pal!==undefined){aligera(g);const q=g.clone(),n=q.attributes.position.count,u=new Float32Array(2*n);for(let k=0;k<n;k++)u[2*k]=mt.pal;q.setAttribute('uv',new THREE.BufferAttribute(u,2));return super.add(q,FPL.m,m)}return super.add(g,mt,m)}}
const fp=(...a)=>FPL.nuevo(...a);
// lo que se repite en varios aparatos
const FM={
 nik:fp('#cfcfca',.24,.95,{cloud:.35,scr:.30,dust:.02,gri:.3}),       // níquel
 bra:fp('#d3ad58',.30,.92,{cloud:.30,scr:.25,dust:.02,gri:.3}),       // latón y contactos dorados
 osc:fp('#0c0c0d',.90,0,{scr:0,dust:0,gri:0}),                        // interiores oscuros
 neg:fp('#1b1c1e',.46,0,{grain:.000030,gs:.024,cloud:.25,scr:.22,wear:.35}), // plástico negro
 gom:fp('#232426',.74,0,{grain:.000038,gs:.028,cloud:.2,scr:.1}),     // goma negra
 tef:fp('#e9e7de',.42,0,{cloud:.2,scr:.05})};                          // dieléctrico blanco

/* ----- modelador: caras planas con agujeros, secciones unidas y contornos barridos. Todo en milímetros; geo(ang) devuelve la pieza en metros, con los cantos de menos de ang grados suavizados ----- */
class Malla{constructor(){this.P=[]}
 tri(a,b,c){this.P.push(...a,...b,...c);return this}
 quad(a,b,c,d){return this.tri(a,b,c).tri(a,c,d)}
 // cara de contorno C ([x, y]…) con agujeros H; z(x, y): su altura; mira hacia +z (o hacia −z, si inv)
 cara(C,H=[],z=0,inv=false){const f=typeof z==='function'?z:()=>z,V=q=>q.filter((p,i)=>{const a=q[(i+q.length-1)%q.length];return Math.hypot(a[0]-p[0],a[1]-p[1])>1e-5}).map(p=>new THREE.Vector2(p[0],p[1])),c=V(C),h=H.map(V);if(THREE.ShapeUtils.isClockWise(c))c.reverse();for(const q of h)if(!THREE.ShapeUtils.isClockWise(q))q.reverse();const T=THREE.ShapeUtils.triangulateShape(c,h),L=c.concat(...h).map(p=>[p.x,p.y,f(p.x,p.y)]);for(const [a,b,d] of T)inv?this.tri(L[a],L[d],L[b]):this.tri(L[a],L[b],L[d]);return this}
 // une secciones de igual número de puntos (R[i][j] = [x, y, z]); cerrada: cada sección es un anillo; tapas: cierra la primera y la última. Las caras quedan hacia fuera (inv las cambia)
 une(R,o={}){const M=new Malla(),n=R[0].length,ce=o.cerrada!==false;for(let i=0;i+1<R.length;i++)for(let j=0;j<(ce?n:n-1);j++){const k=(j+1)%n;M.quad(R[i][j],R[i][k],R[i+1][k],R[i+1][j])}
  if(o.tapas)for(const [q,s] of[[R[0],1],[R[R.length-1],0]]){const c=[0,1,2].map(k=>q.reduce((a,p)=>a+p[k],0)/n);for(let j=0;j<n;j++){const k=(j+1)%n;s?M.tri(c,q[k],q[j]):M.tri(c,q[j],q[k])}}
  if(ce&&o.auto!==false){let v=0;const p=M.P,c=[0,1,2].map(k=>{let s=0;for(let i=k;i<p.length;i+=3)s+=p[i];return s/(p.length/3)});for(let i=0;i<p.length;i+=9){const a=[0,1,2].map(k=>p[i+k]-c[k]),b=[0,1,2].map(k=>p[i+3+k]-c[k]),d=[0,1,2].map(k=>p[i+6+k]-c[k]);v+=a[0]*(b[1]*d[2]-b[2]*d[1])+a[1]*(b[2]*d[0]-b[0]*d[2])+a[2]*(b[0]*d[1]-b[1]*d[0])}if(v<0)M.gira()}
  if(o.inv)M.gira();this.P.push(...M.P);return this}
 gira(){const p=this.P;for(let i=0;i<p.length;i+=9)for(let k=0;k<3;k++){const t=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=t}return this}
 mas(M,f){for(let i=0;i<M.P.length;i+=3){const q=[M.P[i],M.P[i+1],M.P[i+2]];this.P.push(...(f?f(q):q))}return this}
 // parte los lados de más de L, para que la luz calculada en los vértices tenga detalle
 refina(L){for(let v=0;v<9;v++){const p=this.P,o=[],l=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];let c=false;for(let i=0;i<p.length;i+=9){const A=[p[i],p[i+1],p[i+2]],B=[p[i+3],p[i+4],p[i+5]],C=[p[i+6],p[i+7],p[i+8]],e=[l(A,B)>L,l(B,C)>L,l(C,A)>L],k=e[0]+e[1]*1+e[2]*1;if(!k){o.push(...A,...B,...C);continue}c=true;const ab=m(A,B),bc=m(B,C),ca=m(C,A),T=(...q)=>q.forEach(t=>o.push(...t[0],...t[1],...t[2]));
    if(e[0]&&e[1]&&e[2])T([A,ab,ca],[ab,B,bc],[ca,bc,C],[ab,bc,ca]);else if(e[0]&&e[1])T([ab,B,bc],[A,ab,bc],[A,bc,C]);else if(e[1]&&e[2])T([bc,C,ca],[A,B,bc],[A,bc,ca]);else if(e[2]&&e[0])T([A,ab,ca],[ab,B,C],[ab,C,ca]);else if(e[0])T([A,ab,C],[ab,B,C]);else if(e[1])T([A,B,bc],[A,bc,C]);else T([A,B,ca],[ca,B,C])}
   this.P=o;if(!c)break}return this}
 // corta los triángulos por una cuadrícula de paso p en los ejes u y v: en una cara grande, la luz calculada en los vértices queda repartida por igual
 corta(p,u=0,v=1){const P=this.P,o=[],cl2=(Q,k,c,s)=>{const R=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],da=s*(a[k]-c),db=s*(b[k]-c);if(da>=0)R.push(a);if(da*db<0){const t=da/(da-db);R.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t])}}return R};
  for(let i=0;i<P.length;i+=9){const T=[[P[i],P[i+1],P[i+2]],[P[i+3],P[i+4],P[i+5]],[P[i+6],P[i+7],P[i+8]]],r=k=>{const a=T.map(q=>q[k]);return [Math.floor(Math.min(...a)/p+1e-5),Math.ceil(Math.max(...a)/p-1e-5)]},[a0,a1]=r(u),[b0,b1]=r(v);for(let a=a0;a<Math.max(a1,a0+1);a++){let Q=a>a0?cl2(T,u,a*p,1):T;if(a<a1-1)Q=cl2(Q,u,(a+1)*p,-1);if(Q.length<3)continue;for(let b=b0;b<Math.max(b1,b0+1);b++){let R=b>b0?cl2(Q,v,b*p,1):Q;if(b<b1-1)R=cl2(R,v,(b+1)*p,-1);for(let j=1;j+1<R.length;j++)o.push(...R[0],...R[j],...R[j+1])}}}
  this.P=o;return this}
 geo(ang=34){const g=new THREE.BufferGeometry(),p=new Float32Array(this.P.length);for(let i=0;i<p.length;i++)p[i]=this.P[i]/1000;g.setAttribute('position',new THREE.BufferAttribute(p,3));const q=crease(g,ang);q.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(2*q.attributes.position.count),2));return q}}
// contornos, en milímetros y en sentido contrario a las agujas del reloj
const cRec=(x0,y0,x1,y1,r=0,n=5)=>{if(r<=0)return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];const R=Array.isArray(r)?r:[r,r,r,r],o=[],q=(cx,cy,a,s)=>{for(let i=0;i<=n;i++){const t=a+i/n*Math.PI/2;o.push([cx+s*Math.cos(t),cy+s*Math.sin(t)])}};q(x1-R[1],y0+R[1],-Math.PI/2,R[1]);q(x1-R[2],y1-R[2],0,R[2]);q(x0+R[3],y1-R[3],Math.PI/2,R[3]);q(x0+R[0],y0+R[0],Math.PI,R[0]);return o}; // r: un radio, o uno por esquina (abajo izquierda, abajo derecha, arriba derecha, arriba izquierda)
const cCir=(x,y,r,n=40,a0=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(a0+i/n*2*Math.PI),y+r*Math.sin(a0+i/n*2*Math.PI)]);
// polígono con las esquinas redondeadas: P = [[x, y, r]…]
const cPol=(P,n=4)=>{const o=[],m=P.length;P.forEach((b,i)=>{const a=P[(i+m-1)%m],c=P[(i+1)%m],r=b[2]||0;if(!r){o.push([b[0],b[1]]);return}const u=(p)=>{const l=Math.hypot(p[0]-b[0],p[1]-b[1]),k=Math.min(r,l*.48)/l;return [b[0]+(p[0]-b[0])*k,b[1]+(p[1]-b[1])*k]},A=u(a),C=u(c);for(let j=0;j<=n;j++){const s=j/n,t=1-s;o.push([t*t*A[0]+2*t*s*b[0]+s*s*C[0],t*t*A[1]+2*t*s*b[1]+s*s*C[1]])}});return o};
// contorno desplazado hacia fuera d (o hacia dentro, si es negativo)
const cDes=(C,d)=>{const n=C.length,s=Math.sign(C.reduce((a,p,i)=>{const q=C[(i+1)%n];return a+p[0]*q[1]-p[1]*q[0]},0))||1;return C.map((p,i)=>{let ia=i,ib=i;const dis=q=>Math.hypot(q[0]-p[0],q[1]-p[1])>1e-5;for(let k=1;k<n;k++)if(dis(C[(i+n-k)%n])){ia=(i+n-k)%n;break}for(let k=1;k<n;k++)if(dis(C[(i+k)%n])){ib=(i+k)%n;break}const a=C[ia],b=C[ib],u=(x,y)=>{const l=Math.hypot(x,y)||1;return [x/l,y/l]},A=u(p[0]-a[0],p[1]-a[1]),B=u(b[0]-p[0],b[1]-p[1]),N=[A[1]*s,-A[0]*s],Q=[B[1]*s,-B[0]*s],k=d/Math.max(.35,1+N[0]*Q[0]+N[1]*Q[1]);return [p[0]+(N[0]+Q[0])*k,p[1]+(N[1]+Q[1])*k]})};
// Prisma de contorno C entre las alturas z0 y z1, con el canto de arriba redondeado con radio r (y el de abajo, con r0). H: agujeros, con sus paredes hasta z0. z(x, y): lo que baja la cara de arriba en cada punto
function prisma(C,z0,z1,r=.6,o={}){if(THREE.ShapeUtils.isClockWise(C.map(p=>new THREE.Vector2(p[0],p[1]))))C=C.slice().reverse();const M=new Malla(),n=o.n||3,f=o.z||(()=>0),Z=(q,h)=>q.map(p=>[p[0],p[1],h+f(p[0],p[1])]),R=[],r0=o.r0||0;if(r0)for(let i=0;i<=2;i++){const a=i/2*Math.PI/2;R.push(cDes(C,-r0*(1-Math.sin(a))).map(p=>[p[0],p[1],z0+r0*(1-Math.cos(a))]))}else R.push(C.map(p=>[p[0],p[1],z0]));
 const h=z1-r-z0-r0,k=Math.max(1,Math.round(h/(o.cel||14)));for(let i=1;i<=k;i++)R.push(C.map(p=>[p[0],p[1],z0+r0+(h+f(p[0],p[1]))*i/k]));if(r>0)for(let i=1;i<=n;i++){const a=i/n*Math.PI/2;R.push(Z(cDes(C,-r*(1-Math.cos(a))),z1-r+r*Math.sin(a)))}
 M.une(R,{auto:false});const top=R[R.length-1],rh=o.rh??Math.min(.5,r),H=(o.H||[]).map(q=>{if(THREE.ShapeUtils.isClockWise(q.map(p=>new THREE.Vector2(...p))))q=q.slice().reverse();const L=[];if(rh>0)for(let i=0;i<=2;i++){const a=i/2*Math.PI/2;L.push(Z(cDes(q,rh*(1-Math.sin(a))),z1-rh*(1-Math.cos(a))))}else L.push(Z(q,z1));L.push(q.map(p=>[p[0],p[1],o.zh??z0]));M.une(L,{auto:false});return L[0]});
 const T=new Malla();T.cara(top,H,0);{const A=[...top,...H.flat()],K=new Map(A.map(p=>[p[0].toFixed(4)+','+p[1].toFixed(4),p[2]]));for(let i=0;i<T.P.length;i+=3)T.P[i+2]=K.get(T.P[i].toFixed(4)+','+T.P[i+1].toFixed(4))??z1}if(o.cor)T.corta(o.cor);else if(o.ref)T.refina(o.ref);M.mas(T);if(o.fondo)M.cara(R[0],[],z0,true);return M}
// secciones a lo largo de z: S = [[z, contorno]…]; devuelve la pieza cerrada
const cuerpoS=(S,o={})=>new Malla().une(S.map(([z,c])=>c.map(p=>[p[0],p[1],z])),Object.assign({tapas:true},o));
// canal de chapa doblada: S = [[z, semiancho, y de los bordes, y del lomo]…]; t: grosor; r: radio de las esquinas
const canalG=(S,t=.45,r=1.5)=>new Malla().une(S.map(([z,w,a,b])=>{const s=Math.sign(b-a)||1,R=Math.min(r,Math.abs(b-a)*.8,w*.8),L=(w,b,R)=>{const o=[[-w,a]];for(let i=0;i<=3;i++){const q=i/3*Math.PI/2;o.push([-w+R*(1-Math.cos(q)),b-s*R*(1-Math.sin(q))])}for(let i=3;i>=0;i--){const q=i/3*Math.PI/2;o.push([w-R*(1-Math.cos(q)),b-s*R*(1-Math.sin(q))])}o.push([w,a]);return o};return [...L(w,b,R),...L(w-t,b-s*t,Math.max(.05,R-t)).reverse()].map(p=>[p[0],p[1],z])}),{tapas:false});
// elipse o rectángulo muy redondeado de semiejes a y b (e: 2, elipse; más, más cuadrado)
const cSup=(a,b,e=2,n=24,cx=0,cy=0)=>Array.from({length:n},(_,i)=>{const t=(i+.5)/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t);return [cx+a*Math.sign(c)*Math.pow(Math.abs(c),2/e),cy+b*Math.sign(s)*Math.pow(Math.abs(s),2/e)]});
// una pieza viva de un aparato (Cuerpo.viva): la devuelve, para que su letrero se mueva con ella
const vivaF=(B,o,f)=>{B.viva(o,f);return B.V[B.V.length-1]};
/* ----- letreros pequeños de muchas teclas en una sola imagen: L = [{w, h (mm), m (matriz), f(x, w, h), v (la pieza viva en la que va, si va en una)}…]. Devuelve su material; userData.otra(), vuelve a dibujarlos ----- */
function letreros(B,L,k,id,o={}){const W=Math.min(2048,Math.ceil(Math.max(...L.map(q=>q.w))*k*6)+8);let x=2,y=2,h=0;for(const q of L){const w=Math.ceil(q.w*k),e=Math.ceil(q.h*k);if(x+w+2>W){x=2;y+=h+2;h=0}q.x=x;q.y=y;q.a=w;q.b=e;x+=w+2;h=Math.max(h,e)}const H=y+h+2,di=(c)=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);for(const q of L){c.save();c.setTransform(q.a/q.w,0,0,q.b/q.h,q.x,q.y);c.beginPath();c.rect(0,0,q.w,q.h);c.clip();q.f(c,q.w,q.h);c.restore()}},t=canvasTex(W,H,di);t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{di(t.image.getContext('2d'));t.needsUpdate=true});
 const mt=mat('#ffffff',o.ro??.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'let'+id,order:3,frag:o.luz?'totalEmissiveRadiance+=diffuseColor.rgb*'+o.luz.toFixed(2)+';':''});for(const q of L){const g=new THREE.PlaneGeometry(q.w/1000,q.h/1000),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,(q.x+u.getX(i)*q.a)/W,1-(q.y+(1-u.getY(i))*q.b)/H);const p=B.vv;if(q.v)B.vv=q.v;B.add(g,mt,q.m);B.vv=p}mt.userData.otra=()=>{di(t.image.getContext('2d'));t.needsUpdate=true};return mt}
const tF=(x,t,X,Y,h,al='center',w=600)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(t,X,Y)};
// texto que no pasa de w milímetros de ancho: si no cabe, se estrecha
const tW=(x,t,X,Y,h,w,al='center',p=600)=>{x.font=p+' '+h+'px '+FONT;const l=x.measureText(t).width,k=Math.min(1,w/l);x.save();x.translate(X,Y);x.scale(k,1);x.textAlign=al;x.textBaseline='alphabetic';x.fillText(t,0,0);x.restore()};

// serigrafía de una cara: w × h (m), a k puntos por milímetro; f(x, w, h) dibuja en milímetros. Como rotulo, pero se rehace cuando llega la letra
const serig=(B,w,h,k,f,id,m,o={})=>{const W=Math.round(w*1000*k),H=Math.round(h*1000*k),di=x=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.setTransform(k,0,0,k,0,0);f(x,w*1000,h*1000)},t=canvasTex(W,H,di);t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{di(t.image.getContext('2d'));t.needsUpdate=true});return B.add(new THREE.PlaneGeometry(w,h),mat('#ffffff',o.ro??.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'ser'+id,order:3}),m)};

/* ----- conector coaxial de panel: brida, casquillo de bayoneta con sus dos pivotes, dieléctrico y contacto. El eje z sale del panel ----- */
const G_FB=lathe([[.0048,-.0090],[.0048,.0104],[.0044,.0110],[.0039,.0110],[.0037,.0104],[.0037,.0022]],.0002,34),G_FBd=lathe([[.0037,.0024],[.0012,.0024]],.0001,28),G_FBt=lathe([[.0011,.0020],[.0026,.0020],[.0026,.0076],[.0022,.0080],[.0011,.0080]],.0002,26),G_FBr=lathe([[.0048,-.0016],[.0066,-.0016],[.0066,.0006],[.0060,.0010],[.0048,.0010]],.0002,34);
const bncF=(B,m,o={})=>{B.add(G_FB,FM.nik,mul(m,AZ)).add(G_FBd,FM.osc,mul(m,AZ)).add(G_FBt,FM.tef,mul(m,AZ)).add(ring(.0005,.0010,.0030,.0082,.0002,14),FM.bra,mul(m,AZ));if(o.tuerca!==false)B.add(cyl(.0074,0,.0020,.0003,6),o.mt||FM.nik,mul(m,AZ));B.add(G_FBr,FM.nik,mul(m,MX(0,0,.0020),AZ));for(const s of[-1,1])B.add(cyl(.0009,.0046,.0060,.0002,12),FM.nik,mul(m,MX(0,0,.0076),MX(0,0,0,0,0,-s*Math.PI/2)));return B};
