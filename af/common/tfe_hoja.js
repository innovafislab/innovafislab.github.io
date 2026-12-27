/* ================= la hoja de la pared, con el esquema de la expansión de Joule-Thomson hecho a mano ================= */
// Lo pidió el profesor el 27 dic 2026: en el hueco de la pared, junto al manómetro, «una hoja con un esquema de lo que es la expansión de Joule-Thomson, como hecho a mano, pero que quede bonito». Papel A3 pegado al azulejo con cinta de carrocero: pluma y lápices de colores. Con la notación de la guía, y en el idioma de la página. Usa met_muro.js (azar, grano, sombra en la pared y el sitio en el que se pone)
const HJT={w:420,h:297};
// El dibujo, en milímetros y con la y hacia abajo; k: puntos por milímetro. Tres capas: el papel; el lápiz, que solo agarra en lo que sobresale del grano; y la tinta, que no cubre igual todo el trazo
const dibJT=(x,k,en)=>{const {w:W,h:H}=HJT,r=azM(2311),az=(v,d)=>v+d*(2*r()-1),T=LETJ.t[en?'i':'e'],X_=LETJ.t.x,Q=LETJ.q,PI2=Math.PI*2,NA='226,104,34',AZ_='44,112,186',GR='96,98,108',TI='rgb(30,42,78)',
 capa=()=>{const c=document.createElement('canvas');c.width=x.canvas.width;c.height=x.canvas.height;const y=c.getContext('2d',{willReadFrequently:true});y.setTransform(k,0,0,k,0,0);y.lineCap=y.lineJoin='round';return y},L=capa(),P=capa();
 // la pluma: el pulso tiembla un poco, el trazo no es igual de ancho todo el rato y acaba más fino
 const pluma=(q,g,o={})=>{const f=az(0,3),h=az(0,3),w=o.pul??.38,y=o.en||P;let l=0;const D=[];q.forEach((p,i)=>{if(i){const a=q[i-1],d=Math.hypot(p[0]-a[0],p[1]-a[1]),n=Math.max(1,Math.ceil(d/.9));for(let j=1;j<=n;j++)D.push([a[0]+(p[0]-a[0])*j/n,a[1]+(p[1]-a[1])*j/n,l+=d/n])}else D.push([p[0],p[1],0])});
   y.strokeStyle=o.col||TI;const E=D.map((p,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(D.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,u=p[2],d=w*(.62*Math.sin(u*.075+f)+.38*Math.sin(u*.21+h));return [p[0]-dy/m*d,p[1]+dx/m*d]});
   for(let i=1;i<E.length;i++){const u=D[i][2],e=Math.min(u,l-u);y.lineWidth=g*Math.min(1,.55+e*.22)*(.93+.10*Math.sin(u*.055+h)+.05*Math.sin(u*.33+f));y.beginPath();y.moveTo(...E[i-1]);y.lineTo(...E[i]);y.stroke()}},
  curva=(q,g,o)=>pluma(curT(q,1.2),g,o),
  aro=(X,Y,R,g,o={})=>{const t0=az(0,3),n=Math.ceil(R*5)+10,q=[];for(let i=0;i<=n;i++){const t=t0+(PI2+.35)*i/n,s=R*(1+.035*Math.sin(2*t+t0)+.02*Math.sin(3*t));q.push([X+s*Math.cos(t)*(o.a||1),Y+s*Math.sin(t)])}pluma(q,g,{pul:.05,...o})},
  punta=(X,Y,a,l,g,o)=>{for(const s of[-1,1])curva([[X-l*Math.cos(a+s*.50),Y-l*Math.sin(a+s*.50)],[X-l*.45*Math.cos(a+s*.42),Y-l*.45*Math.sin(a+s*.42)],[X,Y]],g,{pul:.05,...o})},
  flecha=(q,g,l,o)=>{const c=curT(q,1.2),n=c.length,a=c[Math.max(0,n-5)],b=c[n-1];pluma(c,g,o);punta(b[0],b[1],Math.atan2(b[1]-a[1],b[0]-a[0]),l,g,o)};
 // el lápiz de color: pasadas juntas, casi paralelas, recortadas por la forma que dibuja f. a: cuánto aprieta; an: hacia dónde va; p: separación
 const lapiz=(f,[x0,y0,x1,y1],col,a,o={})=>{L.save();L.beginPath();f(L);L.clip('evenodd');const an=o.an??-.62,p=o.p||1.5,g=o.g||1.35,c0=Math.cos(an),s0=Math.sin(an),cx=(x0+x1)/2,cy=(y0+y1)/2,R=Math.hypot(x1-x0,y1-y0)/2+3;for(let v=-R;v<R;v+=p*az(1,.32)){const d=az(0,.035),b=az(0,1.6),n=9;L.strokeStyle='rgba('+col+','+(a*az(1,.26)).toFixed(3)+')';L.lineWidth=g*az(1,.22);L.beginPath();for(let i=0;i<=n;i++){const u=-R+2*R*i/n,z=v+d*u+b*(u/R)**2;L.lineTo(cx+u*c0-z*s0,cy+u*s0+z*c0)}L.stroke()}L.restore()};
 // las letras: cada una, con su propio temblor
 const GL=LETJ.g.map(([s,b])=>{const B=atob(b),V=[];for(let i=0;i<B.length;i++){let v=B.charCodeAt(i);if(v===128){v=B.charCodeAt(i+1)<<8|B.charCodeAt(i+2);i+=2;if(v>32767)v-=65536}else if(v>127)v-=256;V.push(v)}const p=new Path2D();let i=0,a=0,c=0;const n=()=>[a+=V[i++],-(c+=V[i++])];for(const [,z,m] of s.matchAll(/([MLCQZ])(\d*)/g))for(let j=0;j<(+m||1);j++)z==='M'?p.moveTo(...n()):z==='L'?p.lineTo(...n()):z==='C'?p.bezierCurveTo(...n(),...n(),...n()):z==='Q'?p.quadraticCurveTo(...n(),...n()):p.closePath();return p}),
  // t: la frase compuesta; (X, Y): el pie de la primera letra, o su centro; e: tamaño (mm)
  letra=(t,X,Y,e,o={})=>{const s=e/Q,w=t[0]*s,gi=o.gi??az(0,.008);P.save();P.translate(X,Y);P.rotate(gi);P.fillStyle=o.col||TI;if(o.cen)P.translate(-w/2,0);for(let i=1;i<t.length;i+=2){P.save();P.translate(t[i+1]*s,az(0,e*.010));P.rotate(az(0,.018));const q=s*az(1,.022);P.scale(q,q);P.fill(GL[t[i]]);P.restore()}P.restore();return w},
  sub=(c,n,X,Y,e,o)=>{const w=letra(X_[c],X,Y,e,o);let u=X+w*.98;for(const d of n)u+=letra(X_[d],u,Y+e*.17,e*.60,o)*.98;return u},
  delta=(X,Y,h,g)=>{pluma([[X+h*.40,Y-h],[X+h*.02,Y-h*.02],[X+h*.80,Y],[X+h*.42,Y-h*.98]],g,{pul:.12});return X+h*.86},
  mu=(X,Y,h,g)=>{curva([[X+h*.16,Y-h*.62],[X+h*.10,Y-h*.20],[X+h*.01,Y+h*.34]],g,{pul:.05});curva([[X+h*.15,Y-h*.40],[X+h*.17,Y-h*.06],[X+h*.36,Y-h*.02],[X+h*.52,Y-h*.30],[X+h*.55,Y-h*.62]],g,{pul:.05});curva([[X+h*.55,Y-h*.62],[X+h*.52,Y-h*.14],[X+h*.62,Y-h*.0],[X+h*.72,Y-h*.10]],g,{pul:.05});return X+h*.76};
 /* el tubo: x0 a x1; yc, su eje; hi, medio hueco; he, hasta fuera del aislante; el disco, de d0 a d1 */
 const x0=50,x1=370,yc=131,hi=25,he=34,d0=196,d1=222,caja=(a,b,c,d)=>y=>y.rect(a,b,c-a,d-b);
 lapiz(caja(x0+1,yc-hi+1,d0-1,yc+hi-1),[x0,yc-hi,d0,yc+hi],NA,.25,{an:-.55,p:1.30,g:1.6});lapiz(caja(d1+1,yc-hi+1,x1-1,yc+hi-1),[d1,yc-hi,x1,yc+hi],AZ_,.22,{an:-.55,p:1.30,g:1.6});
 for(const s of[-1,1]){const a=Math.min(yc+s*hi,yc+s*he),b=Math.max(yc+s*hi,yc+s*he);for(let u=x0+1;u<x1-4;u+=5.4*az(1,.10))pluma([[u,b-.8],[u+6.5+az(0,.5),a+.8]],.42,{pul:.10,col:'rgb(92,94,106)'});
  pluma([[x0-1,yc+s*hi],[x1+1,yc+s*hi]],1.05);pluma([[x0-1,yc+s*he],[x1+1,yc+s*he]],1.05);for(const u of[x0-1,x1+1])pluma([[u,yc+s*hi],[u,yc+s*he]],.95,{pul:.1})}
 // el disco poroso: granos con huecos entre ellos
 lapiz(caja(d0,yc-hi,d1,yc+hi),[d0,yc-hi,d1,yc+hi],GR,.50,{an:.9,p:1.2,g:1.4});lapiz(caja(d0,yc-hi,d1,yc+hi),[d0,yc-hi,d1,yc+hi],'150,112,74',.34,{an:-.4,p:1.6,g:1.5});
 {const q=[];for(let i=0;i<900&&q.length<44;i++){const R=az(2.35,.95),X=d0+R+.6+r()*(d1-d0-2*R-1.2),Y=yc-hi+R+.6+r()*(2*hi-2*R-1.2);if(q.every(([a,b,c])=>Math.hypot(X-a,Y-b)>R+c+.35))q.push([X,Y,R])}for(const [X,Y,R] of q){L.save();L.globalCompositeOperation='destination-out';L.globalAlpha=.86;L.beginPath();L.ellipse(X,Y,R*.94,R*.86,az(0,1),0,7);L.fill();L.restore();aro(X,Y,R,.46,{a:az(1,.10)})}}
 for(const u of[d0,d1])pluma([[u,yc-hi],[u,yc+hi]],.95,{pul:.3});
 // las moléculas: las mismas pasan a ocupar mucho más sitio
 const mole=(a,b,n,d,col)=>{const q=[];for(let i=0;i<9000&&q.length<n;i++){const X=a+r()*(b-a),Y=yc-hi+4.4+r()*(2*hi-8.8);if(q.every(p=>Math.hypot(X-p[0],Y-p[1])>d))q.push([X,Y])}for(const [X,Y] of q){L.save();L.globalCompositeOperation='destination-out';L.beginPath();L.arc(X,Y,2.5,0,7);L.fill();L.restore();lapiz(y=>y.arc(X,Y,2.45,0,7),[X-2.5,Y-2.5,X+2.5,Y+2.5],col,.92,{p:.62,g:.9});aro(X,Y,2.45,.55)}};
 mole(x0+4.5,d0-4.5,52,8.2,NA);mole(d1+5,x1-5,15,15.5,AZ_);
 // por dónde entra y por dónde sale
 flecha([[13,yc+1],[28,yc-.6],[45,yc]],2.0,8.5,{col:'rgb(214,92,28)',pul:.25});flecha([[375,yc],[391,yc-.8],[407,yc+.4]],2.0,8.5,{col:'rgb(38,100,172)',pul:.25});letra(T.ga,14,yc-8,17);
 /* título, subrayado con lápiz */
 {const w=letra(T.ti,W/2,43,30.5,{cen:true,gi:-.004})/2;for(const [a,b,c] of[[0,52,2.1],[5,55.4,1.3]]){L.strokeStyle='rgba('+NA+',.80)';const n=60;for(let i=0;i<n;i++){const u=W/2-w+a+(2*w-2*a)*i/n,v=W/2-w+a+(2*w-2*a)*(i+1)/n,f=t=>b+.9*Math.sin(t*.021+b)+.25*Math.sin(t*.11);L.lineWidth=c*az(1,.12);L.beginPath();L.moveTo(u,f(u));L.lineTo(v,f(v));L.stroke()}}}
 /* los nombres de las dos cosas que hacen falta: el disco y las paredes */
 {const w=letra(T.di,173,81,18.5,{cen:true});flecha([[173+w/2+4,76.5],[173+w/2+11,79],[(d0+d1)/2+1,90],[(d0+d1)/2,yc-hi-.6]],.85,5)}
 {const w=letra(T.ca,314,81,18.5,{cen:true});flecha([[314-w*.10,85.5],[314-w*.10+2,89.5],[314-w*.10+1,yc-he-1.6]],.85,4.4)}
 /* debajo de cada lado, su presión y su temperatura; en medio, lo que no cambia */
 const par=(c,n,X,Y,e)=>{let u=sub('P',n,X,Y,e);u+=letra(X_[','],u+e*.02,Y,e)*1.0+e*.16;return sub('T',n,u,Y,e)},mide=e=>e/Q*((X_.P[0]+X_.T[0]+2*.6*X_['1'][0])*.98+X_[','][0])+e*.18;
 for(const [n,X,t] of[['1',104,T.p1],['2',321,T.p2]]){par(0,n,X-mide(33)/2,197,33);letra(t,X,216,16.5,{cen:true})}
 {const e=24,w=e/Q*(2*X_.H[0]+1.2*X_['1'][0]+X_['='][0])+e*.24;let u=sub('H','1',210-w/2,195,e);u+=e*.12;u+=letra(X_['='],u,195,e)+e*.12;sub('H','2',u,195,e);letra(T.en,210,213,14.5,{cen:true})}
 /* por qué se enfría: al alejarse, las moléculas tiran unas de otras */
 {const Y=256;for(const X of[36,86]){L.save();lapiz(y=>y.arc(X,Y,7.2,0,7),[X-7.5,Y-7.5,X+7.5,Y+7.5],AZ_,.72,{p:1.0,g:1.3});L.restore();aro(X,Y,7.2,1.0)}const o={col:'rgb(214,92,28)',pul:.1};flecha([[46,Y+.3],[50.5,Y-.2],[57.5,Y]],1.35,4.8,o);flecha([[76,Y-.3],[71.5,Y+.2],[64.5,Y]],1.35,4.8,o);const e=Math.min(18,166*Q/Math.max(T.m1[0],T.m2[0]));letra(T.m1,101,252,e);letra(T.m2,101,270,e)}
 /* la ley, en un recuadro */
 {const a=277,b=237,c=404,d=276,q=5;lapiz(y=>y.rect(a+2,b+2,c-a-4,d-b-4),[a,b,c,d],'250,206,70',.40,{an:-.35,p:2.0,g:2.2});pluma([[a+q,b],[c-q,b-.6]],1.15);curva([[c-q-1,b-.6],[c-1,b+1.4],[c,b+q+1]],1.15,{pul:.05});pluma([[c,b+q],[c+.4,d-q]],1.15);curva([[c+.4,d-q-1],[c-1,d-1.2],[c-q-1,d]],1.15,{pul:.05});pluma([[c-q,d],[a+q,d+.5]],1.15);curva([[a+q+1,d+.5],[a+1.2,d-1],[a,d-q-1]],1.15,{pul:.05});pluma([[a,d-q],[a-.3,b+q]],1.15);curva([[a-.3,b+q+1],[a+1,b+1.2],[a+q+2,b]],1.15,{pul:.05});
  const Y=265,e=27,h=e*.62;let u=delta(a+7.5,Y,h,1.75)+.6;u+=letra(X_.T,u,Y,e)+e*.14;u+=letra(X_['='],u,Y,e)+e*.16;u=mu(u,Y,h*.98,1.75)+.4;for(const c_ of 'JK')u+=letra(X_[c_],u,Y+e*.17,e*.58)*.98;u=delta(u+e*.24,Y,h,1.75)+.6;letra(X_.P,u,Y,e)}
 /* el papel, y encima el lápiz y la tinta */
 const w=x.canvas.width,h=x.canvas.height,n=256,D=x.createImageData(w,h),d=D.data,A=L.getImageData(0,0,w,h).data,B=P.getImageData(0,0,w,h).data,e=1/(.30*k);
 for(let j=0,o=0;j<h;j++){const v=(j*e|0)%n*n,v2=((j*e*.23|0)+91)%n*n;for(let i=0;i<w;i++,o+=4){const g=GTZ[v+(i*e|0)%n],m=GTZ[v2+((i*e*.23|0)+37)%n],p=1-.022*(g-.5)-.014*(m-.5);let R=251*p,G=250*p,U=246*p;
  // el lápiz: más cuanto más se aprieta y menos hondo está el papel
  if(A[o+3]){const a=A[o+3]/255;let s=(a*1.55-g*.78+.10*(m-.5))/.62;s=s<0?0:s>1?1:s;s=(s*.72+a*.30)*Math.min(1,a*6);if(s>.96)s=.96;R*=1-s*(1-A[o]/255);G*=1-s*(1-A[o+1]/255);U*=1-s*(1-A[o+2]/255)}
  if(B[o+3]){const a=B[o+3]/255*(.90+.10*m-.10*(g>.90?1:0));R+=(B[o]-R)*a;G+=(B[o+1]-G)*a;U+=(B[o+2]-U)*a}
  d[o]=R;d[o+1]=G;d[o+2]=U;d[o+3]=255}}x.putImageData(D,0,0)};
/* ----- la hoja en la pared ----- */
// desde detrás no se ve, como la propia pared (la de met_piezas.js)
function cuelga(G,z=MURZ){const f=SC.onBeforeRender;SC.onBeforeRender=function(r,s,c,t){G.visible=!c.isPerspectiveCamera||c.position.z>z;f.call(this,r,s,c,t)}}
// HOJ.g: el grupo, con la pared en z = 0 y el origen en el centro de la hoja. La cinta la sujeta por las esquinas de arriba; por abajo se separa algo de la pared, y más por la derecha. HOJ.cerca(): la vista en la que sale entera
const HOJ=(()=>{const W=HJT.w/1000,H=HJT.h/1000,k=COARSE?3:4.6,g=muroG(),G=new THREE.Group();g.add(G);const B=new Body(G),O={g:G,B},en=()=>LNG.en(),pinta=x=>dibJT(x,k,en()),
 t=canvasTex(Math.round(HJT.w*k),Math.round(HJT.h*k),pinta);t.minFilter=THREE.LinearMipMapLinearFilter;LNG.cambio.push(()=>{pinta(t.image.getContext('2d'));t.needsUpdate=true;invalidate()});
 const mx=v=>Math.max(0,v),alto=(u,v)=>.0014+.0085*Math.pow(mx(v),1.7)+.0100*mx((v-.60)/.40)**2*(mx((u-.62)/.38)**1.6+.45*mx((.28-u)/.28)**1.6)+.0007*Math.sin(u*5.5+v*3)*v,
  nx=40,ny=28,P=[],N=[],U=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,e=.004,n=V3(-(alto(u+e,v)-alto(u-e,v))/(2*e*W),(alto(u,v+e)-alto(u,v-e))/(2*e*H),1).normalize();P.push((u-.5)*W,(.5-v)*H,alto(u,v));N.push(n.x,n.y,n.z);U.push(u,1-v)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1)}
 const f=geo(P,N,I,U);f.userData.rj=[[0,ny+1,nx+1,-1]];B.add(f,mat('#ffffff',.88,0,{map:t,nocast:true,id:'hoj'}));
 {const r=f.clone(),i=r.index.array;for(let a=0;a<i.length;a+=3){const b=i[a+1];i[a+1]=i[a+2];i[a+2]=b}const n=r.attributes.normal.array,p=r.attributes.position.array;for(let a=0;a<n.length;a++)n[a]=-n[a];for(let a=2;a<p.length;a+=3)p[a]-=.00015;r.userData={rj:[[0,ny+1,nx+1,1]]};B.add(r,mat('#e9e7e0',.9,0,{nocast:true,id:'hojr'}))}
 // la cinta: papel rizado, crema, rasgado a mano por las puntas; sigue el escalón del canto de la hoja
 const ci=mat('#dccb9c',.78,0,{nocast:true,id:'cic',uv:1,frag:'{float a=tz(260.,.2).r-.5,b=tz(38.,.4).g-.5,r=sin(vUU.y*760.+a*5.+b*7.);diffuseColor.rgb*=.96+.075*b+.040*a+.026*r;normal=bumpN(normal,-vViewPosition,(r*.00003+a*.00004)*clamp((.0009/gW-.4),0.,1.));}'}),r=azM(77);
 for(const [cx,cy,a,L] of[[-W/2+.0085,H/2-.0070,.80,.064],[W/2-.0100,H/2-.0075,-.71,.060]]){const A=.0190,m=26,n=5,p=[],q=[],w=[],v=[],c=Math.cos(a),s=Math.sin(a),d0=Array.from({length:n+1},()=>(r()-.5)*.0030),d1=Array.from({length:n+1},()=>(r()-.5)*.0030),
   z=(X,Y)=>{const u=X/W+.5,h=.5-Y/H,o=Math.hypot(Math.max(0,Math.abs(X)-W/2),mx(Y-H/2));return o>0?.00025+.0014*Math.exp(-((mx(o-.0030)/.0024)**2)):alto(u,h)+.00022},S=(i,j)=>{const l=(j/m-.5)*L+(j===0?d0[i]:j===m?d1[i]:0),b=(i/n-.5)*A;return [cx+l*c-b*s,cy+l*s+b*c]};
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const [X,Y]=S(i,j),e=.0006;p.push(X,Y,z(X,Y));const o=V3(-(z(X+e,Y)-z(X-e,Y))/(2*e),-(z(X,Y+e)-z(X,Y-e))/(2*e),1).normalize();q.push(o.x,o.y,o.z);w.push(i/n,j/m)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i,y=o+n+1;v.push(o,y,o+1,o+1,y,y+1)}B.add(geo(p,q,v,w),ci)}
 B.done();noCu(G);O.caja=[-W/2-.012,W/2+.012,-H/2,H/2+.012,.026];
 O.S=sombraMu(G,[-W/2-.05,W/2+.06,-H/2-.07,H/2+.03],[{z:.0205,d:(x,y)=>{const u=x/W+.5,v=.5-y/H;return u<0||u>1||v<0||v>1?0:alto(u,v)}}],{c:.0050});
 O.cen=()=>V3(0,0,.006).applyMatrix4(G.matrixWorld);
 // de cerca, entera y en lo que dejan libre los recuadros, los botones y el panel
 O.cerca=()=>{const b=box.getBoundingClientRect(),q=G.scale.x,V=(L,f)=>L.filter(e=>e&&e.offsetParent).map(e=>e.getBoundingClientRect()).filter(f||(()=>true)),ar=V([...document.querySelectorAll('.ctls .ctl>*'),mcBox],r=>r.top>=b.top-2&&r.top<b.top+60),ab=V([mcBox],r=>r.top>b.top+b.height/2),F=V(PINS.flatMap(p=>[...p.el.querySelectorAll('figure')])),a=Math.max(10,...ar.map(e=>e.bottom-b.top+10));let l=10,d=10,s=10;
  // lo de abajo: se deja a un lado o debajo, lo que permita verla más grande
  for(const e of F)if(e.left+e.right<2*b.left+b.width)l=Math.max(l,e.right-b.left+12);else d=Math.max(d,b.right-e.left+12);for(const e of[...F,...ab])s=Math.max(s,b.bottom-e.top+10);const m=(l,d,s)=>Math.max((W+.05)*q/(b.width-l-d),(H+.05)*q/(b.height-a-s)),A=m(l,ab.length?Math.max(d,...ab.map(e=>b.right-e.left+12)):d,10),C=m(10,10,s),x=A<C?[l,ab.length?Math.max(d,...ab.map(e=>b.right-e.left+12)):d,10]:[10,10,s],M=Math.min(A,C),c=O.cen();c.x-=(x[0]-x[1])/2*M;c.y+=(a-x[2])/2*M;return [c,M*b.height/2/Math.tan(CAM.fov*Math.PI/360),0,.03]};return O})();
