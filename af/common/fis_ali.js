/* ================= el cable de una puerta fotoeléctrica tumbada, hasta su adaptador ================= */
// De la foto del 21 de febrero de 2023: de los bornes, bajo la puerta, salen dos hilos cortos, rojo y negro, a un conector que cuelga; de él baja un solo cable negro, que en la mesa da unas vueltas y llega al adaptador.
// El cable mide siempre lo mismo: al bajar la puerta sobra más en la mesa y las vueltas se abren; al subirla se cierran.
const RCA=.0021,herm=(a,u,b,v,n,o)=>{for(let i=1;i<=n;i++){const t=i/n,q=t*t,c=q*t,A=2*c-3*q+1,B=c-2*q+t,C=3*q-2*c,E=c-q;o.push([0,1,2].map(k=>{const x=A*a[k]+B*u[k]+C*b[k]+E*v[k];return k===1?Math.max(RCA,x):x}))}return o},larg=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return l};
// aliP(o): o.ad, dónde va el adaptador (matriz); o.red, puntos del cable de la red desde el adaptador; o.c, centro de las vueltas [x, z]; o.v, cuántas; o.s, hacia dónde giran (1 o −1); o.L, largo del cable (m); o.in, hacia dónde se inclina el conector que cuelga [x, z]; o.sa, hacia dónde sale el cable al llegar a la mesa [x, z] (si no se da, derecho a las vueltas). pon(M): M, matriz de la puerta. sitio(o2): cambia de sitio (la disposición del móvil). o.som: trozo de mesa [x0, x1, z0, z1] por el que pasa el cable; entonces su sombra no la calcula la luz de lo que se mueve, que a un cable tan fino se la sacaba a trocitos, sino somc.js (hay que ponerlo en mods)
function aliP(o){const A=new Alim(270),n=V3(),X=[];let q=null,cur=null;
 const mk=o=>{const B=new Body(SC),a=adapta(B,o.ad);B.g.userData.noFit=true;cableAt(B,[a.ac,a.acd,...o.red(a)],ME_N,.0029);B.done();return Object.assign({B,a},o)};
 const E={g:A.g,todo:A.todo.map(t=>t.isObject3D?t:t.g),sitios:o.map(mk),
  sitio(i){E.sitios.forEach((s,j)=>{const v=i===j;s.B.g.visible=v;s.B.g.position.y=v?0:-9;s.B.g.updateMatrixWorld(true)});q=E.sitios[i];cur=null},
  pon(M){const y=M.elements[13],k=y.toFixed(5)+q.L;if(cur===k)return;cur=k;
   const a=V3(0,0,CLR).applyMatrix4(mul(M,pfSock(PFS.mas))),b=V3(0,0,CLR).applyMatrix4(mul(M,pfSock(PFS.men))),c=a.add(b).multiplyScalar(.5);c.y-=.040;const [ix,iz]=q.in||[.03,-.02],d=V3(ix,-1,iz).normalize(),CN=CNL-.004,e=[c.x+d.x*CN,c.y+d.y*CN,c.z+d.z*CN],{c:[cx,cz],v,s}=q,D=q.a.dcd,G=q.a.dc,hc=V3(cx-e[0],0,cz-e[2]).normalize(),h=q.sa?V3(q.sa[0],0,q.sa[1]).normalize():hc;
   // las vueltas, algo ovaladas (ov) y giradas (gi), nunca un círculo de compás
   const ov=q.ov??.80,gi=q.gi??.5,cg=Math.cos(gi),sg=Math.sin(gi),Rb=.042;
   const ruta=r=>{const F=2*Math.PI*v,gp=.0060,hx=hc.x*cg+hc.z*sg,hz=-hc.x*sg+hc.z*cg,a0=Math.atan2(-s*hx,s*hz/ov)+s*.12,at=t=>{const R=r-gp*t/(2*Math.PI),f=a0+s*t,x=R*Math.cos(f),z=R*Math.sin(f)*ov,dx=-s*Math.sin(f),dz=s*Math.cos(f)*ov,l=Math.hypot(dx,dz);return [cx+x*cg-z*sg,cz+x*sg+z*cg,(dx*cg-dz*sg)/l,(dx*sg+dz*cg)/l]},u=at(0),p=[e],y1=Rb+RCA;
    // cae casi a plomo, se dobla con holgura al llegar a la mesa y entra en las vueltas
    if(e[1]>y1+.01)for(let i=1;i<=8;i++){const t=i/8;p.push([e[0]+h.x*.012*t*t,e[1]+(y1-e[1])*t,e[2]+h.z*.012*t*t])}const w=p[p.length-1];
    for(let i=1;i<=9;i++){const f=Math.PI/2*i/9,k=Rb*(1-Math.cos(f));p.push([w[0]+h.x*k,RCA+(w[1]-RCA)*(1-Math.sin(f)),w[2]+h.z*k])}const b=p[p.length-1],l=Math.hypot(b[0]-u[0],b[2]-u[1]);
    herm(b,[h.x*l*1.1,0,h.z*l*1.1],[u[0],RCA,u[1]],[u[2]*l*1.5,0,u[3]*l*1.5],22,p);
    const m=Math.round(30*v);for(let i=1;i<=m;i++){const t=F*i/m,z=at(t);p.push([z[0],RCA+.0043*sst(F-1.0,F-.15,t),z[1]])}
    const f=at(F),t=p[p.length-1],z=Math.hypot(D[0]-t[0],D[2]-t[2]),nn=[G[0]-D[0],G[1]-D[1],G[2]-D[2]],ln=Math.hypot(...nn);herm(t,[f[2]*z*1.2,.006,f[3]*z*1.2],D,nn.map(x=>x/ln*z*1.1),16,p);p.push(G);return p};
   let lo=.018,hi=.110;for(let i=0;i<15;i++){const m=(lo+hi)/2;if(larg(ruta(m))<q.L)lo=m;else hi=m}E.r=lo;const p=ruta(lo);A.c.pon=()=>CabV.prototype.pon.call(A.c,p,{recto:true});A.pon(M,[c.x,c.y,c.z],d,[]);if(q.som&&HQ&&typeof SOMC!=='undefined'){if(!q.sv){q.sv=SOMC.vivo([SOMC.mesa(...q.som)],{paso:COARSE?.0011:.0007,dl:.3});A.c.B.L.I=new Uint32Array(0);A.c.m.layers.disable(1)}const T=A.c.m.geometry.attributes.position.array,w=[];for(let i=0;i<T.length;i+=27)w.push(V3((T[i]+T[i+12])/2,(T[i+1]+T[i+13])/2,(T[i+2]+T[i+14])/2));q.sv([{c:{points:w},r:.0019,mt:ME_N}])}}};
 E.sitio(0);return E}
