/* ================= una hoja impresa, pegada en la pared (prácticas de Cuántica) ================= */
// La pidió el profesor para Stefan-Boltzmann (31 dic 2026, 19:47): «echo de menos en la pared […] un papel con el circuito de la parte 1 y el circuito que estamos montando en la parte 2 […] Da igual que esté un poco tapado por la bombilla». Es un A4 tumbado: el mismo papel que la de Calor latente (met_hoja.js), con las cuentas de esta pared (cua_pared.js)
// k: nombre para tocarla; pinta(q): lo impreso, con el lápiz de abajo, en milímetros, con la y hacia abajo. O.sit(x, y, tamaño): dónde va su centro; O.cerca(az, el): la vista en la que sale entera
const cuLap=x=>{const T='#1b1e21',q={x,T,R:'#bd2a2c',A:'#1c5fb0',V:'#1f8f49',N:'#d9601a',Y:'#c99400',
 ln(c,w,...P){x.strokeStyle=c;x.lineWidth=w;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()},
 pu(a,b,r=2.3){x.fillStyle=T;x.beginPath();x.arc(a,b,r,0,7);x.fill()},
 tx(t,a,b,h,al='center',w=500,c=T){x.fillStyle=c;cuT(x,t,a,b,h,al,w)},
 cir(a,b,r,c=T,w=2.2){x.fillStyle='#ffffff';x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.stroke()},
 // aparato de medida: su letra, en un círculo del color del polímetro
 med(a,b,r,t,c){q.cir(a,b,r,c,2.8);x.fillStyle=c;x.textAlign='center';x.font=r*1.42+'px KaTeX_Main,"Times New Roman",serif';x.fillText(t,a,b+r*.49)},
 // bombilla: un círculo con un aspa
 bom(a,b,r){const e=r*.707;q.cir(a,b,r);q.ln(T,2,[a-e,b-e],[a+e,b+e]);q.ln(T,2,[a-e,b+e],[a+e,b-e])},
 // fuente: 0, de continua; 1, de alterna
 fue(a,b,r,o){q.cir(a,b,r);if(o){x.lineWidth=2;x.beginPath();for(let i=0;i<=40;i++){const u=i/40;x[i?'lineTo':'moveTo'](a-.60*r+1.2*r*u,b-.36*r*Math.sin(2*Math.PI*u))}x.stroke()}else{q.ln(T,2,[a-.52*r,b-.17*r],[a+.52*r,b-.17*r]);for(const s of[-1,0,1])q.ln(T,2,[a+s*.38*r-.14*r,b+.22*r],[a+s*.38*r+.14*r,b+.22*r])}},
 res(a,b,l,g){x.fillStyle='#ffffff';x.strokeStyle=T;x.lineWidth=2.1;x.fillRect(a-l/2,b-g/2,l,g);x.strokeRect(a-l/2,b-g/2,l,g)},
 // radiación: una onda de (a, b) hacia abajo, de largo l, con su punta
 rad(a,b,l,c='#cf4a1c'){const n=44,m=l-7;x.strokeStyle=c;x.lineWidth=2;x.beginPath();for(let i=0;i<=n;i++){const u=i/n;x[i?'lineTo':'moveTo'](a+2.6*Math.sin(u*Math.PI*2*Math.round(m/11))*Math.min(1,5*(1-u)),b+m*u)}x.stroke();x.fillStyle=c;x.beginPath();x.moveTo(a,b+l);x.lineTo(a-3.6,b+m-.5);x.lineTo(a+3.6,b+m-.5);x.fill()}};
 x.lineCap='butt';x.lineJoin='miter';x.textBaseline='alphabetic';return q};
function cuHoja(k,{K=5,pinta}){const w=.297,h=.210,k0=(COARSE?.75:1)*K,z0=TBL.z0-.095,G=new THREE.Group(),B=new Body(G),O={g:G,B,w,h,s:1},f=c=>{c.setTransform(k0,0,0,k0,0,0);c.fillStyle='#fcfbf8';c.fillRect(0,0,297,210);pinta(cuLap(c));c.setTransform(1,0,0,1,0,0)},t=canvasTex(Math.round(297*k0),Math.round(210*k0),f);SC.add(G);
 t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;O.pinta=()=>{f(t.image.getContext('2d'));t.needsUpdate=true};FONTS.push(O.pinta);LNGU.cambio.push(()=>{O.pinta();invalidate()});
 // en el móvil la guía está cerrada y su tipografía aún no ha llegado: se pide
 if(document.fonts&&document.fonts.load)document.fonts.load('20px KaTeX_Main','AV').then(()=>{O.pinta();invalidate()}).catch(()=>{});
 // está pegada por arriba; por abajo se separa algo de la pared, y más por las esquinas
 const mx=v=>Math.max(0,v),alto=(u,v)=>.0010+.0048*Math.pow(mx(v),1.7)+.0075*mx((v-.60)/.40)**2*(mx((u-.62)/.38)**1.6+.45*mx((.28-u)/.28)**1.6)+.0004*Math.sin(u*5.5+v*3)*v,
  nx=36,ny=26,P=[],N=[],U=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,e=.004,n=V3(-(alto(u+e,v)-alto(u-e,v))/(2*e*w),(alto(u,v+e)-alto(u,v-e))/(2*e*h),1).normalize();P.push((u-.5)*w,(.5-v)*h,alto(u,v));N.push(n.x,n.y,n.z);U.push(u,1-v)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1)}
 B.add(geo(P,N,I,U),mat('#ffffff',.86,0,{map:t,nocast:true,id:'hop'+k,frag:'{float f=texture2D(tN,vOP.xy*23.).g-.5,l=dot(diffuseColor.rgb,vec3(.333));diffuseColor.rgb*=.972+.022*f;roughnessFactor=mix(.62,.88,smoothstep(.1,.5,l));}'}));B.done();
 // su sombra en la baldosa: corta por arriba, y más ancha donde el papel se separa
 {const n=128,m=96,c=document.createElement('canvas');c.width=n;c.height=m;const x=c.getContext('2d'),D=x.createImageData(n,m),W=w+.05,H=h+.05,sd=(a,b,s)=>1/(1+Math.exp((Math.abs(a)-b)/s));for(let j=0;j<m;j++)for(let i=0;i<n;i++){const X=((i+.5)/n-.5)*W+.0015,Y=(.5-(j+.5)/m)*H+.0060,v=Math.min(1,Math.max(0,.5-Y/h)),s=.0012+.0042*v;D.data[4*(j*n+i)+3]=255*.40*sd(X,w/2-.0005,s)*sd(Y,h/2-.0005,s)}x.putImageData(D,0,0);
  const e=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:0x20262c,transparent:true,depthWrite:false,toneMapped:false}));e.position.z=.0003;e.renderOrder=73;e.raycast=()=>{};G.add(e)}
 G.traverse(q=>{q.userData.noFit=q.userData.noFis=true});
 // desde detrás de la pared, y en los recuadros, no se dibuja, como la propia pared
 drawView=(d=>function(cam,...a){G.visible=!!PARED&&!cam.isOrthographicCamera&&cam.position.z>z0+.004;const r=d(cam,...a);G.visible=true;return r})(drawView);
 O.sit=(x,y,s=1)=>{O.s=s;G.position.set(x,y,z0);G.scale.setScalar(s);G.updateMatrixWorld(true)};
 O.cerca=(az=0,el=.15)=>{const t=2*Math.tan(CAM.fov*DEG/2);return [V3(0,0,.004).applyMatrix4(G.matrixWorld),Math.max(h*1.24/t,w*1.10/(t*CAM.aspect))*O.s,az,el]};return O}
