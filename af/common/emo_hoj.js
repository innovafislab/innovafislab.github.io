/* ================= una hoja impresa, suelta en la mesa o sujeta en la pared ================= */
// La de amp_hoj.js, sin celo (al profesor le parece «bastante cutre»). Papel de imprimir que ha pasado por una carpeta: se dobló por la mitad, y la marca se nota; no asienta del todo y tres esquinas se levantan un poco. En la mesa no la sujeta nada; en la pared, masilla por detrás, que no se ve. Lo impreso, en un lienzo: pinta(x, W, H), con las unidades en milímetros y la y hacia abajo
// k: nombre para tocarla; w, h: medidas (m); K: puntos por milímetro. O.pinta(): la vuelve a imprimir; O.cambia(): la levanta un momento y la deja con lo nuevo (paso(dt) la mueve); O.sit(x, z, giro)
const HOJ={mat:null};
function hoja(k,{w,h,K=6.4,pinta}){const O=apa(k),k0=COARSE?.75:1,W=Math.round(w*1000*K*k0),H=Math.round(h*1000*K*k0),f=c=>{c.setTransform(K*k0,0,0,K*k0,0,0);c.fillStyle='#fdfdfb';c.fillRect(0,0,w*1000,h*1000);pinta(c,w*1000,h*1000);c.setTransform(1,0,0,1,0,0)},t=canvasTex(W,H,f);t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;FONTS.push(()=>{f(t.image.getContext('2d'));t.needsUpdate=true});
 // el relieve: el doblez en medio, de arriba abajo, ondas muy suaves, y tres esquinas que se levantan: las dos de abajo y, menos, la de arriba a la izquierda
 const s5=u=>u*u*(3-2*u),alto=(u,v)=>{const a=(u-.5)*w,b=(v-.5)*h,d=Math.abs(a+.0015),pl=.0016*Math.exp(-d/.011)+.0004*Math.exp(-d/.045),e1=Math.max(0,Math.min(1,((u-.72)/.28+(v-.55)/.45-1.05)/.95)),e2=Math.max(0,Math.min(1,((.20-u)/.20+(v-.70)/.30-1.0)/1.0)),e3=Math.max(0,Math.min(1,((.17-u)/.17+(.25-v)/.25-.95)/1.05)),bo=.0007*s5(Math.max(0,(v-.80)/.20));return .00035+pl+.0062*e1*e1+.0026*e2*e2+.0024*e3*e3+bo+.00025*(1+Math.sin(a*38+1.2)*Math.sin(b*31+.4))};
 const nx=44,ny=30,P=[],N=[],U=[],I=[],y=(u,v)=>alto(Math.min(1,Math.max(0,u)),Math.min(1,Math.max(0,v)));for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,e=.004,dx=(y(u+e,v)-y(u-e,v))/(2*e*w),dz=(y(u,v+e)-y(u,v-e))/(2*e*h),n=V3(-dx,1,-dz).normalize();P.push((u-.5)*w,y(u,v),(v-.5)*h);N.push(n.x,n.y,n.z);U.push(u,1-v)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1)}
 const g=geo(P,N,I,U),gr=new THREE.Group();O.g.add(gr);const B=O.B=new Cuerpo(gr);g.userData.rj=[[0,ny+1,nx+1,-1]];
 // papel: mate, con su fibra; la tinta, algo más lisa. Por la raya del doblez, el blanco se ha gastado un poco
 const pm=O.pm=mat('#ffffff',.86,0,{map:t,uv:false,id:'hoj'+k,dust:0,frag:'{float f=tz(23.,.1).g-.5,q=tz(140.,.3).r-.5,l=dot(diffuseColor.rgb,vec3(.333));diffuseColor.rgb*=.955+.030*f+.030*q*clamp((.0008/gW-.5),0.,1.);roughnessFactor=mix(.62,.88,smoothstep(.1,.5,l));float d=abs(vOP.x+.0015);diffuseColor.rgb*=1.-.05*exp(-d*2600.);}'});
 B.add(g,pm);
 // el revés, que asoma por la esquina levantada
 {const r=g.clone(),i=r.index.array;for(let a=0;a<i.length;a+=3){const b=i[a+1];i[a+1]=i[a+2];i[a+2]=b}const n=r.attributes.normal.array;for(let a=0;a<n.length;a++)n[a]=-n[a];const p=r.attributes.position.array;for(let a=1;a<p.length;a+=3)p[a]-=.00012;r.userData={rj:[[0,ny+1,nx+1,1]]};B.add(r,mat('#efeee9',.88,0,{id:'hojr'}))}
 B.done();O.w=w;O.h=h;O.pinta=()=>{f(t.image.getContext('2d'));t.needsUpdate=true};
 let T=0,hecho=true;O.cambia=()=>{T=1;hecho=false};O.paso=dt=>{if(T<=0)return false;T=Math.max(0,T-dt/.34);const u=1-T,s=Math.sin(Math.PI*u);if(!hecho&&u>=.5){hecho=true;O.pinta()}gr.position.set(0,.012*s,.004*s);gr.rotation.set(-.05*s,0,.02*s);return true};
 // el mismo papel en otro tamaño (0.707: de A4 a A5), antes de colocarlo
 O.esc=1;O.tam=e=>{O.esc=e;O.g.scale.setScalar(e)};
 O.vista=()=>{const t=2*Math.tan(CAM.fov*DEG/2);return [hacia(O.W,0,.002,0),Math.max(h*1.18/t,w*1.07/(t*CAM.aspect))*O.esc,O.g.rotation.y,1.22]};return O}
