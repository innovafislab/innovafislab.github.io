(async()=>{const A=__app,w=t=>new Promise(r=>setTimeout(r,t)),R={},L=A.LAB();
 const num=s=>{const p=s.split('|'),dp=+p[2],c=p[1].replace(/ /g,'0');return (p[0]==='-'?-1:1)*+(dp<0?c:c.slice(0,dp+1)+'.'+c.slice(dp+1))};
 const lee=async()=>{A.quieta();await w(400);A.TES.ya();A.mide();await w(20);return [num(A.MIB.L.s),num(A.TES.L.s)]};
 const lI={0:.364,1:.354},Vol={0:9e-4*.364,1:9e-4*.354};
 const nucleo=async k=>{if(A.S().part!==k){A.setPart(k);A.salta()}const P=[];let vi=[];
  const sube=async(guarda)=>{const v=[.05,.10,.15,.2,.4,.6,.8,1,1.2,1.4,1.6,1.8,2];for(const i of v){if(i<A.S().i)continue;A.setI(i);const q=await lee();if(guarda)P.push(q)}},baja=async()=>{for(let i=1.8;i>-.01;i-=.2){A.setI(Math.max(0,+i.toFixed(2)));P.push(await lee())}};
  await sube(false);vi=await lee();P.push(vi);await baja();A.invierte();A.salta();await sube(true);await baja();A.invierte();A.salta();await sube(true);
  const H=P.map(q=>1200*q[0]/lI[k]),B=P.map(q=>q[1]*1e-3);let ar=0;for(let i=0;i<P.length;i++){const j=(i+1)%P.length;ar+=H[i]*B[j]-H[j]*B[i]}ar=Math.abs(ar)/2;
  const z=[];for(let i=1;i<P.length;i++)if(B[i-1]*B[i]<0)z.push(H[i-1]+(H[i]-H[i-1])*(-B[i-1])/(B[i]-B[i-1]));const r=P.map((q,i)=>[q,i]).filter(([q])=>q[0]===0).map(([q])=>q[1]);
  return {n:P.length,Bs:Math.max(...B),cierra:[vi[1],P[P.length-1][1]],Br:r,Hc:z.map(v=>+v.toFixed(0)),HcTeor:+(A.HNU[k].Hc*L.kH[k]).toFixed(0),area:+ar.toFixed(0),U:+(ar*Vol[k]).toFixed(3),P50:+(ar*Vol[k]*50).toFixed(1),datos:P.map(q=>q.join('/')).join(' ')}};
 R.inicial=await lee();R.macizo=await nucleo(0);R.laminado=await nucleo(1);R.lab=L;return R})()
