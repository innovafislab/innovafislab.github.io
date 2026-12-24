(async()=>{const A=__app,w=t=>new Promise(r=>setTimeout(r,t)),R={},ser=[];
 const aj=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let s=0,sx=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2}const a=s/sx,b=my-a*mx;let e=0;for(let i=0;i<n;i++)e+=(Y[i]-a*X[i]-b)**2;const sa=Math.sqrt(e/(n-2)/sx);return {R:+a.toFixed(2),e:+(2*sa).toFixed(2),b:+b.toFixed(4)}};
 A.M1.ms=A.M2.ms=-1;const num=l=>{const [sg,c,dp]=l.split('|');if(/^1 +$/.test(c))return Infinity;let t=c;if(+dp>=0)t=c.slice(0,+dp+1)+'.'+c.slice(+dp+1);return (sg?-1:1)*parseFloat(t.trim())},lee=()=>{A.mide();return [num(A.M1.L.s)/1e3,num(A.M2.L.s)]};
 const una=async(fija,nom)=>{fija();await w(450);const I=[],V=[];for(let u=1;u<=12;u++){A.setU(0,u);const [i,v]=lee();if(i>.120)break;I.push(i);V.push(v)}A.setU(0,6);R[nom]=aj(I,V);R[nom].n=I.length};
 A.irA(1);await w(500);await una(()=>A.mideEn(()=>{A.S().vm=0}),'serie');await una(()=>A.mideEn(()=>{A.S().vm=1}),'R1');await una(()=>A.mideEn(()=>{A.S().vm=2}),'R2');
 A.irA(2);await w(500);await una(()=>A.mideEn(()=>{A.S().am=0}),'paralelo');await una(()=>A.mideEn(()=>{A.S().am=1}),'R3');await una(()=>A.mideEn(()=>{A.S().am=2}),'R4');
 const p=1/(1/R.R3.R+1/R.R4.R);R.reglas={suma:+(R.R1.R+R.R2.R).toFixed(2),paralelo:+p.toFixed(2)};
 A.irA(0);R.verdad=A.RES;R.eq={serie:+(A.RES.R1+A.RES.R2).toFixed(2),paralelo:+(1/(1/A.RES.R3+1/A.RES.R4)).toFixed(2)};return R})()
