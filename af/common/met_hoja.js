/* ================= una hoja impresa, pegada a la pared de azulejo ================= */
// La pidió el profesor para Calor latente (31 dic 2026): «un pequeño papel en la pared con el esquema del circuito […] que aparezca el generador, la resistencia del hielo y los dos multímetros». Es la hoja de cir_hoj.js (el mismo papel, el mismo lápiz y los mismos colores), pero colgada. Usa met_muro.js (la pared y su sombra)
// k: nombre para tocarla; w: ancho (m), y el alto, el de un A5 tumbado; K: puntos por milímetro del dibujo; pinta(q), lo impreso, como en hojaC. O.sit(x, y, tamaño): dónde va; O.cerca(): la vista en la que sale entera
function hojaP(k,{w=.21,K=8,pinta}){const h=w*148.5/210,k0=(COARSE?.75:1)*K,g=muroG(),G=new THREE.Group();g.add(G);const B=new Body(G),O={g:G,B,w,h},f=c=>{c.setTransform(k0,0,0,k0,0,0);c.fillStyle='#fcfbf8';c.fillRect(0,0,210,149);pinta(lapiz(c));c.setTransform(1,0,0,1,0,0)},t=canvasTex(Math.round(210*k0),Math.round(148.5*k0),f);
 t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;O.pinta=()=>{f(t.image.getContext('2d'));t.needsUpdate=true};FONTS.push(O.pinta);LNG.cambio.push(()=>{O.pinta();invalidate()});
 // en el móvil la guía está cerrada y su tipografía aún no ha llegado: se pide
 if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(q=>document.fonts.load(q,'VRIA'))).then(()=>{O.pinta();invalidate()}).catch(()=>{});
 // está pegada por arriba; por abajo se separa algo de la pared, y más por la derecha
 const mx=v=>Math.max(0,v),alto=(u,v)=>.0012+.0050*Math.pow(mx(v),1.7)+.0065*mx((v-.60)/.40)**2*(mx((u-.62)/.38)**1.6+.45*mx((.28-u)/.28)**1.6)+.0004*Math.sin(u*5.5+v*3)*v,
  nx=36,ny=26,P=[],N=[],U=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,e=.004,n=V3(-(alto(u+e,v)-alto(u-e,v))/(2*e*w),(alto(u,v+e)-alto(u,v-e))/(2*e*h),1).normalize();P.push((u-.5)*w,(.5-v)*h,alto(u,v));N.push(n.x,n.y,n.z);U.push(u,1-v)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1)}
 const F=geo(P,N,I,U);F.userData.rj=[[0,ny+1,nx+1,-1]];B.add(F,mat('#ffffff',.86,0,{map:t,nocast:true,id:'hop'+k,frag:'{float f=tz(23.,.1).g-.5,l=dot(diffuseColor.rgb,vec3(.333));diffuseColor.rgb*=.972+.022*f;roughnessFactor=mix(.62,.88,smoothstep(.1,.5,l));}'}));
 {const r=F.clone(),i=r.index.array;for(let a=0;a<i.length;a+=3){const b=i[a+1];i[a+1]=i[a+2];i[a+2]=b}const n=r.attributes.normal.array,p=r.attributes.position.array;for(let a=0;a<n.length;a++)n[a]=-n[a];for(let a=2;a<p.length;a+=3)p[a]-=.00015;r.userData={rj:[[0,ny+1,nx+1,1]]};B.add(r,mat('#efeee9',.9,0,{nocast:true,id:'hopr'}))}
 B.done();noCu(G);
 O.S=sombraMu(G,[-w/2-.04,w/2+.05,-h/2-.055,h/2+.025],[{z:.0135,d:(x,y)=>{const u=x/w+.5,v=.5-y/h;return u<0||u>1||v<0||v>1?0:alto(u,v)}}],{c:.0040});
 O.sit=(x,y,s=1)=>{G.position.set(x,y,MURZ);G.scale.setScalar(s);G.updateMatrixWorld(true)};
 O.cen=()=>V3(0,0,.004).applyMatrix4(G.matrixWorld);
 // de cerca se mira algo desde arriba, por encima de lo que hay delante. az: desde qué lado, si justo delante hay algo alto
 O.cerca=(az=0,el=.40)=>cercaH([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>V3(a*w/2,b*h/2,.004).applyMatrix4(G.matrixWorld)),az,el);return O}
// La vista en la que una hoja sale entera, y lo más grande posible, en lo que dejan libre los recuadros, los botones y el panel. E: sus cuatro esquinas, en la sala; az y el: desde dónde se mira
function cercaH(E,az,el){const b=box.getBoundingClientRect(),m=10,W=b.width,H=b.height,L=[...document.querySelectorAll('.ctls .ctl>*,.pcb'),mcBox,...PINS.filter(p=>p.el.offsetParent).flatMap(p=>[...p.el.querySelectorAll('figure')])].filter(e=>e&&e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [r.left-b.left-m,r.top-b.top-m,r.right-b.left+m,r.bottom-b.top+m]}).filter(r=>r[2]>0&&r[0]<W&&r[3]>0&&r[1]<H),
  sa=Math.sin(az),ca=Math.cos(az),se=Math.sin(el),ce=Math.cos(el),X=V3(ca,0,-sa),Y=V3(-sa*se,ce,-ca*se),Z=V3(sa*ce,se,ca*ce),K=H/2/Math.tan(CAM.fov*Math.PI/360),g=V3(),v=V3();E.forEach(p=>g.addScaledVector(p,1/E.length));let d=.5;
 // lo que ocupa en la imagen, en píxeles
 const ocu=()=>{const r=[1e9,1e9,-1e9,-1e9];for(const p of E){v.copy(p).sub(g);const z=K/Math.max(.03,d-v.dot(Z)),x=W/2+z*v.dot(X),y=H/2-z*v.dot(Y);r[0]=Math.min(r[0],x);r[1]=Math.min(r[1],y);r[2]=Math.max(r[2],x);r[3]=Math.max(r[3],y)}return r};
 // el hueco más grande con la forma de la hoja: sus bordes son los de la imagen o los de alguna de esas cosas
 const o0=ocu(),w=o0[2]-o0[0],h=o0[3]-o0[1],xs=[m,...L.map(r=>r[2])],xd=[W-m,...L.map(r=>r[0])],ys=[m,...L.map(r=>r[3])],yb=[H-m,...L.map(r=>r[1])];let k=0,q=[m,m,W-m,H-m];
 for(const l of xs)for(const r of xd)if(r-l>60)for(const t of ys)for(const e of yb)if(e-t>40){const s=Math.min((r-l)/w,(e-t)/h);if(s>k&&!L.some(o=>o[0]<r-1&&o[2]>l+1&&o[1]<e-1&&o[3]>t+1)){k=s;q=[l,t,r,e]}}
 // y se encaja en él: como de lado se ve en perspectiva, por aproximaciones
 for(let i=0;i<9;i++){let r=ocu();d/=Math.min((q[2]-q[0])/(r[2]-r[0]),(q[3]-q[1])/(r[3]-r[1]))*.985;r=ocu();const z=K/d;g.addScaledVector(X,((r[0]+r[2])-(q[0]+q[2]))/2/z).addScaledVector(Y,-((r[1]+r[3])-(q[1]+q[3]))/2/z)}
 return [g,d,az,el]}
