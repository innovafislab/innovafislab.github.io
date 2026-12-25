// node fai_apr.js : la postura de la mano para las pesas de latón de los péndulos acoplados → af/fai-aco/mano.js
// Sale de la de las pesas de Hooke (fis_mano2_hoo.js), que son 1,4 mm más estrechas: la piel que quedaría dentro de la pesa cede justo hasta su superficie, como en af/mano_fis, y lo que la rodea la acompaña un poco. Se vuelve a pasar si cambian la mano (fis_mano2_d.js), aquella postura o la pesa
const fs=require('fs'),path=require('path'),AQ=__dirname,lee=f=>fs.readFileSync(path.join(AQ,f),'utf8'),t=lee('fis_mano2.js'),i=t.indexOf('const geoMano='),j=t.indexOf('/* ----- la piel y la manga');
const {G,Q,D}=new Function(lee('fis_mano2_d.js')+'\n'+t.slice(i,j)+'\n'+lee('fis_mano2_hoo.js')+'\nreturn {G:geoMano,Q:MANO_HOO,D:MANO_D}')();
// la pesa: radio, media altura (m) y lo redondeado del canto; MAR, lo que se separa la piel
const R=.01335,H=.0052,B=.0008,MAR=.00012;
const CV=G.bin(D.cv,Uint16Array),QC=G.bin(D.q,Uint16Array),nV=CV.reduce((a,b)=>Math.max(a,b),0)+1,V=Float64Array.from(G.bin(Q.ce,Int16Array),v=>v*1e-5),mv=G.bin(Q.mv,Uint16Array),ab=Float64Array.from(G.bin(Q.ab,Int16Array),v=>v*1e-5);
const V2=V.slice();mv.forEach((k,n)=>{for(let e=0;e<3;e++)V2[3*k+e]=ab[3*n+e]});
// distancia a la pesa (negativa, dentro) y hacia dónde se sale; el eje de la pieza es x
const sd=(x,y,z)=>{const r=Math.hypot(y,z)||1e-9,a=r-(R-B),b=Math.abs(x)-(H-B),A=Math.max(a,0),C=Math.max(b,0),l=Math.hypot(A,C);if(l>0)return [l-B,Math.sign(x)*C/l,A/l*y/r,A/l*z/r];return a>b?[a-B,0,y/r,z/r]:[b-B,Math.sign(x),0,0]};
// vecinos en la malla
const N=Array.from({length:nV},()=>new Set());for(let f=0;f<QC.length;f+=4)for(let k=0;k<4;k++){const a=CV[QC[f+k]],b=CV[QC[f+(k+1)%4]];N[a].add(b);N[b].add(a)}
const hondo=P=>{let m=0,n=0;for(let k=0;k<G.nR;k++){const d=sd(P[3*k],P[3*k+1],P[3*k+2])[0];if(d<0)n++;m=Math.min(m,d)}return [(-m*1000).toFixed(2)+' mm',n+' puntos']};
// de qué vértices de la malla sale cada punto dibujado: los rincones, el centro de cada cara y la mitad de cada arista (en el orden de geoMano)
const DE=Array.from(CV,v=>[v]);{const rm=new Set();for(let f=0;f<QC.length/4;f++){const c=[0,1,2,3].map(j=>QC[4*f+j]);DE.push(c.map(k=>CV[k]));for(let j=0;j<4;j++){const p=c[j],q=c[(j+1)%4],k=p<q?p*65536+q:q*65536+p;if(!rm.has(k)){rm.add(k);DE.push([CV[p],CV[q]])}}}}if(DE.length>G.nR)throw 'no cuadra '+DE.length+' '+G.nR; // detrás van las uñas, que son piezas rígidas y quedan al otro lado
// un paso: lo que está dentro empuja a sus vértices hacia fuera; devuelve cuántos puntos quedaban dentro
const paso=(V,k,u)=>{const P=G.sub(Float32Array.from(V),u).P,U=new Float64Array(3*nV),S=new Float64Array(nV);let n=0;for(let i=0;i<DE.length;i++){const q=sd(P[3*i],P[3*i+1],P[3*i+2]);if(q[0]>=MAR)continue;if(q[0]<0)n++;const s=MAR-q[0];for(const v of DE[i]){S[v]+=s;for(let e=0;e<3;e++)U[3*v+e]+=q[1+e]*s*s}}for(let v=0;v<nV;v++)if(S[v])for(let e=0;e<3;e++)V[3*v+e]+=k*U[3*v+e]/S[v];return n};
function cede(V,u){const S_=V=>G.sub(Float32Array.from(V),u).P;console.log('antes',hondo(S_(V)).join(', '));const V0=V.slice();for(let it=0;it<200&&paso(V,.9,u);it++);
 // lo de alrededor acompaña: se reparte el movimiento entre los vecinos, sin tocar lo que ya cedió
 const W=new Float64Array(3*nV),fi=new Uint8Array(nV);for(let v=0;v<nV;v++){const l=Math.hypot(V[3*v]-V0[3*v],V[3*v+1]-V0[3*v+1],V[3*v+2]-V0[3*v+2]);if(l>1e-6){fi[v]=1;for(let e=0;e<3;e++)W[3*v+e]=V[3*v+e]-V0[3*v+e]}}
 for(let it=0;it<14;it++){const X=W.slice();for(let v=0;v<nV;v++)if(!fi[v])for(let e=0;e<3;e++){let s=0;for(const w of N[v])s+=X[3*w+e];W[3*v+e]=.93*s/N[v].size}}
 for(let v=0;v<nV;v++)if(!fi[v])for(let e=0;e<3;e++)V[3*v+e]=V0[3*v+e]+W[3*v+e];
 for(let it=0;it<200&&paso(V,.9,u);it++);
 let m=0;for(let k=0;k<nV;k++)m=Math.max(m,Math.hypot(V[3*k]-V0[3*k],V[3*k+1]-V0[3*k+1],V[3*k+2]-V0[3*k+2]));console.log('después',hondo(S_(V)).join(', '),'· ha cedido',(m*1000).toFixed(2)+' mm como mucho');return V}
const b64=A=>Buffer.from(A.buffer,A.byteOffset,A.byteLength).toString('base64'),e16=V=>Int16Array.from(V,v=>Math.round(v*1e5));
const C=e16(cede(V.slice(),Q.u.ce)),A=e16(cede(V2.slice(),Q.u.ab)),m2=[];for(let v=0;v<nV;v++)if([0,1,2].some(e=>C[3*v+e]!==A[3*v+e]))m2.push(v);const a2=new Int16Array(3*m2.length);m2.forEach((v,n)=>{for(let e=0;e<3;e++)a2[3*n+e]=A[3*v+e]});
const O=Object.assign({},Q,{ce:b64(C),mv:b64(Uint16Array.from(m2)),ab:b64(a2)});fs.writeFileSync(path.join(AQ,'../fai-aco/mano.js'),'/* la mano sobre las pesas de latón de los péndulos acoplados: lo escribe common/fai_apr.js a partir de la postura de Hooke (fis_mano2_hoo.js); no se toca a mano */\nconst MANO_ACO='+JSON.stringify(O)+';\n');console.log('vértices',nV,'movidos al abrir',m2.length,'·',(fs.statSync(path.join(AQ,'../fai-aco/mano.js')).size/1024).toFixed(0),'kB');
