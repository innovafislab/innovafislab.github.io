// Lo que se calcula en un hilo aparte (lo mete monta.py en vivo.js)
// Descifra un mensaje GRIB2 del GFS: malla regular, empaquetado simple (5.0) o por grupos con diferencias (5.2 y 5.3), con o sin mapa de huecos. Devuelve {ni, nj, v: Float32Array}
function grib(B){const D=new DataView(B.buffer,B.byteOffset,B.byteLength),u4=p=>D.getUint32(p),u2=p=>D.getUint16(p),s2=p=>{const v=D.getUint16(p);return v&32768?-(v&32767):v},sn=(p,n)=>{let v=B[p]&127;for(let i=1;i<n;i++)v=v*256+B[p+i];return B[p]&128?-v:v};
 let p=16,ni=0,nj=0,q=null,bm=null,da=0,fin=0;while(p<B.length-4){const l=u4(p),s=B[p+4];if(s===3){ni=u4(p+30);nj=u4(p+34)}else if(s===5)q=p;else if(s===6){if(B[p+5]===0)bm=p+6}else if(s===7){da=p+5;fin=p+l}p+=l;if(D.getUint32(p)===0x37373737)break}
 const N=ni*nj,n=u4(q+5),t=u2(q+9),R=D.getFloat32(q+11),E=2**s2(q+15),F=10**-s2(q+17),nb=B[q+19],X=new Float64Array(n);
 // lector de bits
 let bp=da,ac=0,nr=0;const bits=k=>{let v=0;while(k>0){if(!nr){ac=B[bp++];nr=8}const m=Math.min(k,nr);v=v*(1<<m)+((ac>>(nr-m))&((1<<m)-1));nr-=m;k-=m}return v},al=()=>{nr=0};
 if(t===0){for(let i=0;i<n;i++)X[i]=nb?bits(nb):0}
 else{const NG=u4(q+31),rw=B[q+35],bw=B[q+36],rl=u4(q+37),il=B[q+41],ul=u4(q+42),bl=B[q+46],or=t===3?B[q+47]:0,no=t===3?B[q+48]:0,mis=B[q+22];if(mis)throw Error('huecos');let h=[],mn=0;if(or){for(let i=0;i<or;i++){h.push(sn(bp,no));bp+=no}mn=sn(bp,no);bp+=no}
  const gr=new Float64Array(NG),gw=new Uint8Array(NG),gl=new Uint32Array(NG);for(let i=0;i<NG;i++)gr[i]=nb?bits(nb):0;al();for(let i=0;i<NG;i++)gw[i]=rw+(bw?bits(bw):0);al();for(let i=0;i<NG;i++)gl[i]=rl+il*(bl?bits(bl):0);gl[NG-1]=ul;al();
  let k=0;for(let i=0;i<NG;i++){const r=gr[i],w=gw[i];for(let j=gl[i];j>0;j--)X[k++]=w?r+bits(w):r}if(k!==n)throw Error('grupos '+k+' '+n);
  if(or===1){X[0]=h[0];for(let i=1;i<n;i++)X[i]+=X[i-1]+mn}else if(or===2){X[0]=h[0];X[1]=h[1];for(let i=2;i<n;i++)X[i]+=2*X[i-1]-X[i-2]+mn}}
 const v=new Float32Array(N);if(bm===null)for(let i=0;i<N;i++)v[i]=(R+X[i]*E)*F;else for(let i=0,k=0;i<N;i++)v[i]=B[bm+(i>>3)]>>(7-(i&7))&1?(R+X[k++]*E)*F:NaN;return {ni,nj,v}}
// Movimiento de las nubes entre dos imágenes seguidas: se busca, de lo grande a lo pequeño, adónde se ha ido cada trozo. a, b: opacidades (0…255) de w × h puntos; rep: si dan la vuelta al mundo; gw, gh: malla en que se devuelve; sg: cuánto se suaviza, en puntos. Devuelve [hacia la derecha, hacia abajo], en puntos
// Antes se quita el rastro del suelo, lo que es igual en las dos hasta una décima (fija, en globo.js): está quieto y engañaría a la búsqueda
function flujo(a,b,w,h,rep,gw,gh,sg){
 {const n=w*h,c=new Uint8Array(n),d=new Uint8Array(n);for(let i=0;i<n;i++){const m=Math.min(a[i],b[i],28);c[i]=a[i]-m;d[i]=b[i]-m}a=c;b=d}
 const mit=(s,w,h)=>{const W=w>>1,H=h>>1,o=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=2*j*w+2*i;o[j*W+i]=(s[k]+s[k+1]+s[k+w]+s[k+w+1]+2)>>2}return o};
 const N=[[a,b,w,h]];while(N.length<4&&N[N.length-1][2]>=180){const [p,q,x,y]=N[N.length-1];N.push([mit(p,x,y),mit(q,x,y),x>>1,y>>1])}
 // cada imagen, con BO puntos de más por cada lado (los del borde, repetidos, o los del otro extremo del mundo): así, al comparar trozos no hay que mirar punto por punto si se sale
 const P=4,BO=48,marco=(s,w,h)=>{const W=w+2*BO,o=new Uint8Array(W*(h+2*BO));for(let j=0;j<h+2*BO;j++){const y=Math.max(0,Math.min(h-1,j-BO))*w,k=j*W;o.set(s.subarray(y,y+w),k+BO);for(let i=0;i<BO;i++){o[k+i]=s[y+(rep?((i-BO)%w+w)%w:0)];o[k+BO+w+i]=s[y+(rep?i%w:w-1)]}}return o},pv=new Int32Array(144),of=new Int32Array(144),E=new Float64Array(81),A=new Float32Array(9),B=new Float32Array(9),ordena=a=>{for(let i=1;i<9;i++){const v=a[i];let k=i-1;for(;k>=0&&a[k]>v;k--)a[k+1]=a[k];a[k+1]=v}};let U=null,V=null,Q=null,nx=0,ny=0;
 for(let l=N.length-1;l>=0;l--){const [p0,q0,W,H]=N[l],mx=Math.ceil(W/P),my=Math.ceil(H/P),u=new Float32Array(mx*my),v=new Float32Array(mx*my),c=new Float32Array(mx*my),R=l===N.length-1?4:2,s=l?1:2,D=2*R+1,p=marco(p0,W,H),q=marco(q0,W,H),wb=W+2*BO,LI=BO-7;
  let n=0;for(let y=-6;y<6;y+=s)for(let x=-6;x<6;x+=s)of[n++]=y*wb+x;
  // lo que se diferencian, de media, el trozo que está en k0 y el de la otra imagen que está du y dv puntos más allá
  let k0=0;const co=(du,dv)=>{const k=k0+Math.max(-LI,Math.min(LI,dv))*wb+Math.max(-LI,Math.min(LI,du));let e=0;for(let z=0;z<n;z++){const d=q[k+of[z]]-pv[z];e+=d<0?-d:d}return e/n};
  for(let j=0;j<my;j++)for(let i=0;i<mx;i++){k0=(j*P+2+BO)*wb+i*P+2+BO;let u0=0,v0=0;if(U){const x=Math.min(nx-1,i>>1),y=Math.min(ny-1,j>>1);u0=2*U[y*nx+x];v0=2*V[y*nx+x]}
   // trozo de 12 × 12 alrededor del nudo
   let me=0,va=0;for(let z=0;z<n;z++){const t=p[k0+of[z]];pv[z]=t;me+=t;va+=t*t}
   me/=n;va=Math.sqrt(Math.max(0,va/n-me*me));const k=j*mx+i;if(va<4){u[k]=u0;v[k]=v0;c[k]=.02;continue}
   const iu=Math.round(u0),iv=Math.round(v0);let best=1e9,bu=0,bv=0,m=0;for(let dv=-R;dv<=R;dv++)for(let du=-R;du<=R;du++){const x=iu+du-u0,y=iv+dv-v0,e=co(iu+du,iv+dv)+.35*Math.sqrt(x*x+y*y);E[m++]=e;if(e<best){best=e;bu=du;bv=dv}}
   const at=(du,dv)=>Math.abs(du)>R||Math.abs(dv)>R?NaN:E[(dv+R)*D+du+R],fi=(m,z,p)=>{const d=m-2*z+p;return d>1e-3?Math.max(-.5,Math.min(.5,.5*(m-p)/d)):0},su=fi(at(bu-1,bv),best,at(bu+1,bv)),sv=fi(at(bu,bv-1),best,at(bu,bv+1));u[k]=iu+bu+(su||0);v[k]=iv+bv+(sv||0);
   const z0=co(0,0);c[k]=.03+Math.min(1,va/26)*Math.exp(-Math.pow(best/(va+6),2)*1.6)*(.35+.65*Math.min(1,Math.max(0,(z0-best)/(.25*z0+1))))}
  // la mediana de los vecinos quita los que se han equivocado
  const m=new Float32Array(mx*my),m2=new Float32Array(mx*my);for(let j=0;j<my;j++)for(let i=0;i<mx;i++){let z=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const X=rep?(i+x+mx)%mx:Math.max(0,Math.min(mx-1,i+x)),k=Math.max(0,Math.min(my-1,j+y))*mx+X;A[z]=u[k];B[z++]=v[k]}ordena(A);ordena(B);m[j*mx+i]=A[4];m2[j*mx+i]=B[4]}
  U=m;V=m2;Q=c;nx=mx;ny=my}
 // media con pesos, en dos anchuras: donde no hay dibujo cuentan los de más lejos
 const bl=(f,sg)=>{const r=Math.ceil(2.5*sg),K=[];for(let i=-r;i<=r;i++)K.push(Math.exp(-i*i/(2*sg*sg)));const t=new Float32Array(nx*ny),o=new Float32Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let s=0;for(let k=-r;k<=r;k++){let x=i+k;if(rep)x=(x+4*nx)%nx;else if(x<0||x>=nx)continue;s+=K[k+r]*f[j*nx+x]}t[j*nx+i]=s}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let s=0;for(let k=-r;k<=r;k++){const y=j+k;if(y<0||y>=ny)continue;s+=K[k+r]*t[y*nx+i]}o[j*nx+i]=s}return o};
 const u1=new Float32Array(nx*ny),v1=new Float32Array(nx*ny);for(let i=0;i<nx*ny;i++){u1[i]=U[i]*Q[i];v1[i]=V[i]*Q[i]}const g=sg/P,a1=bl(u1,g),b1=bl(v1,g),c1=bl(Q,g),a2=bl(u1,3*g),b2=bl(v1,3*g),c2=bl(Q,3*g),n1=2*Math.PI*g*g,ou=new Float32Array(gw*gh),ov=new Float32Array(gw*gh);
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const x=Math.min(nx-1,Math.max(0,(i+.5)/gw*w/P-.5)),y=Math.min(ny-1,Math.max(0,(j+.5)/gh*h/P-.5)),xi=Math.min(nx-2,Math.floor(x)),yi=Math.min(ny-2,Math.floor(y)),fx=x-xi,fy=y-yi,L=f=>{const k=yi*nx+xi;return (f[k]*(1-fx)+f[k+1]*fx)*(1-fy)+(f[k+nx]*(1-fx)+f[k+nx+1]*fx)*fy},q=L(c1),e=Math.min(1,q/n1*5),k=j*gw+i;ou[k]=e*L(a1)/Math.max(q,1e-6)+(1-e)*L(a2)/Math.max(L(c2),1e-6);ov[k]=e*L(b1)/Math.max(q,1e-6)+(1-e)*L(b2)/Math.max(L(c2),1e-6)}
 return [ou,ov]}
// nieve en tierra (m) y hielo en el mar (0…1), cada medio grado, en una imagen de 180° O a 180° E: de 0 a 255, sin el hueco que deja el modelo entre la nieve de la costa y el hielo
function blanco(sn,ic){const w=720,h=361,a=new Float32Array(w*360);for(let j=0;j<360;j++)for(let i=0;i<w;i++){let s=0;for(const [y,x] of[[0,0],[0,1],[1,0],[1,1]]){const k=(j+y)*w+(i+360+x)%w,p=sn[k],q=ic[k];s+=Math.max(Math.pow(Math.min(1,Math.max(0,(isNaN(p)?0:p)/.12)),.7),Math.min(1,Math.max(0,isNaN(q)?0:q)))}a[j*w+i]=s/4}
 const ve=(f,op)=>{const o=new Float32Array(w*360);for(let j=0;j<360;j++)for(let i=0;i<w;i++){let m=op>0?-1:2,s=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const v=f[Math.max(0,Math.min(359,j+y))*w+(i+x+w)%w];s+=v*(x?1:2)*(y?1:2);m=op>0?Math.max(m,v):Math.min(m,v)}o[j*w+i]=op?m:s/16}return o},b=ve(ve(ve(ve(ve(a,1),1),-1),-1),0),d=new Uint8Array(w*360*4);for(let i=0;i<w*360;i++){d[4*i]=d[4*i+1]=d[4*i+2]=Math.round(b[i]*255);d[4*i+3]=255}return d}
onmessage=e=>{const {id,q,a}=e.data;try{let r,t;if(q==='mapa'){const o=grib(new Uint8Array(a.b)),n=o.v.length;if(o.ni!==720||o.nj!==361)throw Error('malla');r=new Int16Array(n);for(let i=0;i<n;i++)r[i]=Math.round(((isNaN(o.v[i])?0:o.v[i])*a.m+a.s)/a.p);t=[r.buffer]}else if(q==='blanco'){r=blanco(grib(new Uint8Array(a.a)).v,grib(new Uint8Array(a.b)).v);t=[r.buffer]}else{r=flujo(...a);t=[r[0].buffer,r[1].buffer]}postMessage({id,r},t)}catch(x){postMessage({id,e:String(x)})}}
