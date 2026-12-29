/* ----- contorno del perfil para la tabla de reflejos (fis_new_al.js): S, [z, y, lo que se redondea la esquina] en mm, en el sentido de perfilX(). Devuelve sus puntos, [z, y, nz, ny, s], en mm: s, su sitio en la tabla. Donde la luz cambia deprisa (esquinas y ranuras) hay más casillas; en lo que no se ve, casi ninguna ----- */
const secAL=(S,o={})=>{const M=S.length,Q=[];let s=0;const R=[],fs=o.fs||4,oc=(n,y)=>n[1]<-.5&&y<34; // la cara de abajo y el hueco no se ven
 for(let i=0;i<M;i++){const a=S[(i+M-1)%M],b=S[i],c=S[(i+1)%M],d0=[b[0]-a[0],b[1]-a[1]],d1=[c[0]-b[0],c[1]-b[1]],l0=Math.hypot(...d0),l1=Math.hypot(...d1),t=Math.min(b[2]??.25,l0*.45,l1*.45),A=[b[0]-d0[0]/l0*t,b[1]-d0[1]/l0*t],C=[b[0]+d1[0]/l1*t,b[1]+d1[1]/l1*t],P=[];
  for(let j=0;j<=fs;j++){const k=j/fs,u=1-k,tx=u*d0[0]/l0+k*d1[0]/l1,ty=u*d0[1]/l0+k*d1[1]/l1,l=Math.hypot(tx,ty)||1;P.push([u*u*A[0]+2*u*k*b[0]+k*k*C[0],u*u*A[1]+2*u*k*b[1]+k*k*C[1],ty/l,-tx/l])}R.push(P)}
 for(let i=0;i<M;i++){const P=R[i],q=R[(i+1)%M][0],e=P[fs],L=Math.hypot(q[0]-e[0],q[1]-e[1]),n=[(q[1]-e[1])/L,-(q[0]-e[0])/L],h=oc(n,(q[1]+e[1])/2),ha=oc([P[0][2],P[0][3]],P[0][1])&&oc([e[2],e[3]],e[1]);
  P.forEach((p,j)=>{if(j)s+=ha?.25:1;Q.push([...p,s])});
  // el tramo recto: nv, vértices (para la luz de la página); nt, casillas
  const nv=Math.max(1,Math.ceil(L/(h?26:L>30?5:3))),nt=h?Math.max(1,Math.round(L/9)):Math.max(1,Math.round(L/(L>30?2.2:1.1)));for(let j=1;j<nv;j++){const k=j/nv;Q.push([e[0]+(q[0]-e[0])*k,e[1]+(q[1]-e[1])*k,n[0],n[1],s+nt*k])}s+=nt}
 Q.push([...Q[0].slice(0,4),s]);return {Q,n:s}};
