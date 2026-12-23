function deskCorners(root,out){root.updateMatrixWorld(true);const M=new THREE.Matrix4(),v=new THREE.Vector3(),box8=(g,m,o)=>{if(g.attributes&&g.attributes.position)g.computeBoundingBox();else if(!g.boundingBox)return;const b=g.boundingBox; // la caja se recalcula: hay cables cuya forma cambia
 if(!b||b.isEmpty())return;const q=[];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
  for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z]){const p=new THREE.Vector3(x,y,z).applyMatrix4(m);q.push(p);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)}
  if(x1-x0>1.6||z1-z0>1.6)return; // el suelo y las sombras no cuentan
  const pos=g.attributes&&g.attributes.position;
  if(o&&pos&&pos.count>8&&Math.hypot(x1-x0,y1-y0,z1-z0)>.06){const n=pos.count,st=Math.max(1,Math.ceil(n/120));for(let i=0;i<n;i+=st)out.push(new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(m)); // de las piezas grandes o curvas (aros, cables), sus propios puntos: las esquinas de su caja quedarían muy por fuera
   if(st>1){const ex=[0,0,0,0,0,0],ev=[1e9,-1e9,1e9,-1e9,1e9,-1e9];for(let i=0;i<n;i++){const c=[pos.getX(i),pos.getY(i),pos.getZ(i)];for(let k=0;k<3;k++){if(c[k]<ev[2*k]){ev[2*k]=c[k];ex[2*k]=i}if(c[k]>ev[2*k+1]){ev[2*k+1]=c[k];ex[2*k+1]=i}}}for(const i of ex)out.push(new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(m))}}
  else for(const p of q)out.push(p)};
 (function walk(o){if(!o.visible||o.userData.noFit)return;if(o.isMesh&&o.geometry&&o.material&&!o.material.isShadowMaterial&&o.material.visible!==false){if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);box8(o.geometry,M.clone().premultiply(o.matrixWorld),null)}}else box8(o.geometry,o.matrixWorld,o)}for(const c of o.children)walk(c)})(root);const H=SCN.hole,T=SCN.tbl;return out.filter(p=>!(T&&p.y<.012&&p.z<T.z0+.12)&&(!H||p.y>-.004||p.x<H[0]||p.x>H[1]||p.z<H[2]||p.z>H[3]))} // los cables que se van por detrás de la mesa no empequeñecen el montaje
// esquinas de la escena ocupadas por los botones y el panel de mandos, en coordenadas de pantalla (−1…1): el montaje no entra en ellas
function deskZones(br){const Z=[],W=br.width,H=br.height,m=9,add=els=>{let l=1e9,r=-1e9,t=1e9,b=-1e9;for(const e of els){if(!e)continue;const q=e.getBoundingClientRect();if(!q.width||!q.height)continue;l=Math.min(l,q.left);r=Math.max(r,q.right);t=Math.min(t,q.top);b=Math.max(b,q.bottom)}if(r<l)return;
  const sx=(l+r)/2-br.left<W/2?-1:1,sy=(t+b)/2-br.top<H/2?1:-1,ex=sx<0?-((r+m-br.left)/W*2-1):(l-m-br.left)/W*2-1,ey=sy>0?1-(b+m-br.top)/H*2:(t-m-br.top)/H*2-1;Z.push({sx,sy,ex:Math.max(.03,ex),ey:Math.max(.03,ey)});
  if(ex<0)Z.push({sx:-sx,sy,ex:.03,ey:Math.max(.03,ey)});if(ey<0)Z.push({sx,sy:-sy,ex:Math.max(.03,ex),ey:.03})}; // y una columna de recuadros que pasa de media altura, todo su lado // un grupo de botones que pasa del centro (en el móvil) reserva toda su franja: nada del montaje queda bajo él
 add([...document.querySelectorAll('.ctls .ctl:first-child>*:not([hidden])')]);add([...document.querySelectorAll('.ctls .ctl:last-child>*')]);if(!PM())add([mcBox]);for(const p of PINS)if(p.zone!==false&&p.el.offsetParent)add([p.el]);return Z}
function fitDesk(v){const br=box.getBoundingClientRect(),W=br.width,H=br.height;if(W<50||H<50)return null;
 if(!DESK.pts){const all=deskCorners(SC,[]);if(DESK.ready)DESK.pts=all;var P0=all}else P0=DESK.pts;
 const ZN=deskZones(br),key=[W,H,v.az,v.el,P0.length,DESK.extra.length].concat(ZN.map(z=>[z.sx,z.sy,z.ex.toFixed(4),z.ey.toFixed(4)].join(':'))).join('|');if(DESK.pts!==DESK.src){DESK.src=DESK.pts;DESK.memo.clear()}const old=DESK.ready&&DESK.memo.get(key);if(old)return {az:v.az,el:v.el,dist:old.dist,m:old.m,alto:old.alto,tg:old.tg.clone()};
 const PA=P0.concat(DESK.extra,DESK.more?DESK.more():[]);if(!PA.length)return null;
 const ce=Math.cos(v.el),se=Math.sin(v.el),sa=Math.sin(v.az),ca=Math.cos(v.az),cell=new Map();
 // de cada punto: desplazamiento a derecha (a) y arriba (b) en pantalla y cercanía a la cámara (g); de los que caen casi en el mismo sitio de la pantalla basta el más cercano
 for(const p of PA){const a=p.x*ca-p.z*sa,b=-p.x*se*sa+p.y*ce-p.z*se*ca,g=p.x*ce*sa+p.y*se+p.z*ce*ca,k=Math.round(a/.007)+':'+Math.round(b/.007),o=cell.get(k);if(!o||g>o[2])cell.set(k,[a,b,g])}
 const n=cell.size,A=new Float64Array(n),B=new Float64Array(n),G=new Float64Array(n);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9,i=0;for(const q of cell.values()){A[i]=q[0];B[i]=q[1];G[i]=q[2];i++;a0=Math.min(a0,q[0]);a1=Math.max(a1,q[0]);b0=Math.min(b0,q[1]);b1=Math.max(b1,q[1])}
 const K=Math.tan(CAM.fov*Math.PI/360),asp=W/H,kx=1/(K*asp*.97),kt=1/(K*.95),kb=1/(K*.97),Z=ZN.map(z=>({sx:z.sx,sy:z.sy,kx:1/(K*asp*z.ex),ky:1/(K*z.ey)})),nz=Z.length;
 // distancia mínima de la cámara para que todo quepa, mirando al punto (u, w) del plano de la pantalla. Es el máximo de lo que pide cada punto del montaje, y casi ninguno cuenta: de los cuatro lados basta el que más pide en cada uno; de cada zona reservada, los que no tienen otro que pida más a la vez a lo ancho y a lo alto (F)
 let R=0,L=0,T=0,D=0;for(let i=0;i<n;i++){R=Math.max(R,G[i]+A[i]*kx);L=Math.max(L,G[i]-A[i]*kx);T=Math.max(T,G[i]+B[i]*kt);D=Math.max(D,G[i]-B[i]*kb)}
 const F=Z.map(z=>{const Q=[];for(let i=0;i<n;i++)Q.push([G[i]+z.sx*A[i]*z.kx,G[i]+z.sy*B[i]*z.ky]);Q.sort((p,q)=>q[0]-p[0]||q[1]-p[1]);const P=[];let m=-1e9;for(const q of Q)if(q[1]>m){m=q[1];P.push(q)}return {P,x:z.sx*z.kx,y:z.sy*z.ky}});
 const need=(u,w)=>{let d=Math.max(0,R-u*kx,L+u*kx,T-w*kt,D+w*kb);for(const f of F){const x=u*f.x,y=w*f.y;for(const p of f.P){const s=p[0]-x,t=p[1]-y,v=s<t?s:t;if(v>d)d=v}}return d};
 let bu=(a0+a1)/2,bw=(b0+b1)/2,bd=need(bu,bw),su=(a1-a0)/2,sw=(b1-b0)/2;
 for(let pass=0;pass<4;pass++){const cu=bu,cw=bw,N=pass?5:30;for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const u=cu+su*i/N,w=cw+sw*j/N,d=need(u,w);if(d<bd-1e-6){bd=d;bu=u;bw=w}}su*=pass?.35:.08;sw*=pass?.35:.08}
 // con esa distancia, el montaje se centra en el hueco que queda libre
 const dT=bd*1.002,mid=(f,c,s)=>{const st=s/60;let lo=c,hi=c;while(lo-st>c-s&&f(lo-st)<=dT)lo-=st;while(hi+st<c+s&&f(hi+st)<=dT)hi+=st;return (lo+hi)/2};
 bw=mid(w=>need(bu,w),bw,(b1-b0)/2);bu=mid(u=>need(u,bw),bu,(a1-a0)/2);let d=Math.min(dT,need(bu,bw));
 const c=new THREE.Vector3(bu*ca-bw*se*sa,bw*ce,-bu*sa-bw*se*ca),s=se>.15?((SCN.ty??.10)-c.y)/se:0;const m=d;c.x+=s*ce*sa;c.y+=s*se;c.z+=s*ce*ca;d-=s;if(!(d>.2))return null; // m: lo lejos que queda la cámara del montaje; dist, del punto alrededor del que se mueve la vista
 if(DESK.ready)DESK.memo.set(key,{dist:d,m,alto:(b1-b0)/(a1-a0),tg:c.clone()});return {az:v.az,el:v.el,dist:d,m,alto:(b1-b0)/(a1-a0),tg:c}}
