/* ================= campo de espiras y de bobinas ================= */
const MU0=4e-7*Math.PI;
// Integrales elípticas completas K y E, por la media aritmético-geométrica
function ellKE(m){let a=1,b=Math.sqrt(1-m),c=Math.sqrt(m),s=m/2,p=1;for(let i=0;i<14&&Math.abs(c)>1e-15;i++){const n=(a+b)/2;c=(a-b)/2;b=Math.sqrt(a*b);a=n;p*=2;s+=p*c*c/2}const K=Math.PI/(2*a);return [K,K*(1-s)]}
// Campo de una espira de radio R por la que pasa 1 A, en el punto (z, r): [según el eje, hacia fuera], en teslas. A menos de wc del hilo no crece más
function espira(R,z,r,wc=.003){const a2=(R+r)*(R+r)+z*z,b2=Math.max(wc*wc,(R-r)*(R-r)+z*z),[K,E]=ellKE(1-b2/a2),C=MU0/(2*Math.PI*Math.sqrt(a2));return [C*(K+(R*R-r*r-z*z)/b2*E),r<1e-7?0:C*z/r*(-K+(R*R+r*r+z*z)/b2*E)]}
// Inductancia de un solenoide de una capa: n espiras de radio medio R en una longitud l (Nagaoka), con la corrección del hilo redondo de grueso w (Rosa)
function inducS(n,R,l,w){const k2=4*R*R/(4*R*R+l*l),k=Math.sqrt(k2),q=Math.sqrt(1-k2),[K,E]=ellKE(k2),N=4/(3*Math.PI*q)*((q*q/k2)*(K-E)+E-k);return MU0*n*n*Math.PI*R*R/l*N-MU0*R*n*(Math.log(1.7452*w*n/l)+.336)}
// línea de campo en el plano del eje: parte de (x0, y0) y sigue el campo f(x, y) → [bx, by] con pasos de h hasta salir de la caja L = [x0, x1, y0, y1] o volver al principio
function lineaC(f,x0,y0,h,L,n=600){const P=[[x0,y0]];let x=x0,y=y0;for(let i=0;i<n;i++){const b=f(x,y),m=Math.hypot(...b)||1e-30,u=x+b[0]/m*h/2,v=y+b[1]/m*h/2,c=f(u,v),k=Math.hypot(...c)||1e-30;x+=c[0]/k*h;y+=c[1]/k*h;P.push([x,y]);if(x<L[0]||x>L[1]||y<L[2]||y>L[3])return {P,c:false};if(i>8&&Math.hypot(x-x0,y-y0)<Math.abs(h)*1.1)return {P:P.slice(0,-1),c:true}}return {P,c:false}}
