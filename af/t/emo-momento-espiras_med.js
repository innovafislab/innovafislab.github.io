(async()=>{const A=__app,w=t=>new Promise(r=>setTimeout(r,t)),R={},L=A.LAB(),br=.12;
 const ajusta=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let s=0,sx=0,sy=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2;sy+=(Y[i]-my)**2}const a=s/sx,b=my-a*mx,r=s/Math.sqrt(sx*sy),se=n>2?Math.sqrt(Math.max(0,(sy-a*s)/(n-2))/sx):0;return {a:+a.toExponential(4),ea:+se.toExponential(1),b:+b.toExponential(2),r:+r.toFixed(5)}};
 const num=s=>{const p=s.split('|'),dp=+p[2],c=p[1].replace(/ /g,'0');return (p[0]==='-'?-1:1)*+(dp<0?c:c.slice(0,dp+1)+'.'+c.slice(dp+1))},leeI=async o=>{await w(420);A.mide();return num(o.L.s)};
 // la barra, centrada a ojo en la señal: se nota una desviación de 0,15 mm
 const centra=(get,set,a,b)=>{for(let k=0;k<22;k++){const m=(a+b)/2;set(m);A.quieta();if(Math.abs(A.D.f)<.0034)break;if(A.D.f>0)b=m;else a=m}return A.D.f};
 const mideF=()=>{A.setOn(0);A.setT(0);const z=centra(()=>A.S().z,A.setZ,-1e-4,1e-4);A.setOn(1);const f=centra(()=>A.S().T,A.setT,0,3.1e-3*br);return {F:Math.round(A.S().T/br*1e3/.05)*.05,z,f}};
 const c0=A.CHB,fl=v=>+v.toFixed(2);R.inicial={T:fl(A.S().T/br*1e3),f:+A.D.f.toFixed(4),I:await leeI(A.MIE),Ip:await leeI(A.MIB)};
 // parte I
 {const X=[],F=[];A.setPart(0);A.salta();for(let a=0;a<=90;a+=15){A.setAn(a);A.salta();const r=mideF();X.push(Math.sin(a*Math.PI/180));F.push(fl(r.F))}const i=await leeI(A.MIE),j=await leeI(A.MIB),q=ajusta(X,F.map(f=>f*1e-3*br)),S=3*Math.PI/4*.12*.12;R.I={F,i,j,...q,c:+(q.a/(i*j*S)).toExponential(4),teor:+c0.toExponential(4)};R.I.err=+((R.I.c/c0-1)*100).toFixed(1)}
 // parte II
 {const X=[],F=[];A.setPart(1);A.setAn(90);A.salta();A.setOn(0);A.setT(0);centra(()=>0,A.setZ,-1e-4,1e-4);A.setOn(1);for(let k=1;k<=8;k++){A.setLb(k*.25);centra(()=>0,A.setT,0,3.1e-3*br);X.push(await leeI(A.MIB));F.push(fl(Math.round(A.S().T/br*1e3/.05)*.05))}const i=await leeI(A.MIE),q=ajusta(X,F.map(f=>f*1e-3*br));R.II={X,F,...q,teor:+(c0*i*3*Math.PI/4*.0144).toExponential(4)};R.II.err=+((q.a/R.II.teor-1)*100).toFixed(1);A.setLb(2)}
 // partes III y IV
 const serie=(p,E,x)=>{const X=[],F=[];A.setPart(p);A.salta();for(const e of E){A.setE(e);A.salta();const r=mideF();X.push(x(e));F.push(fl(r.F))}return {X,F,...ajusta(X,F.map(f=>f*1e-3*br))}};
 {const i=await leeI(A.MIE),j=2;R.III=serie(2,[2,1,0],e=>[3,2,1][e]);R.III.teor=+(c0*i*j*Math.PI/4*.0144).toExponential(4);R.III.err=+((R.III.a/R.III.teor-1)*100).toFixed(1);const D2={2:.12,3:.085,4:.06};R.IV=serie(3,[4,3,2],e=>+(D2[e]**2).toFixed(6));R.IV.teor=+(c0*i*j*Math.PI/4).toExponential(4);R.IV.err=+((R.IV.a/R.IV.teor-1)*100).toFixed(1)}
 R.lab=L;R.maxF=(()=>{A.setPart(0);A.salta();A.setGe(2,5);A.setAn(90);A.salta();return fl(mideF().F)})();return R})()
