// la práctica entera, como un alumno. Parte I: d = 10 cm y ΔV de 0 a 150 V, de 15 en 15; parte II: ΔV = 150 V y d de 5 a 15 cm, de 1 en 1. En cada una se pone antes el cero (ΔV = 0, escala de 1 kV/m) y se usa la escala más baja que no satura
(()=>{const A=__app;A.DV.ms=A.DE.ms=-1;const n=l=>{const [sg,c,dp]=l.split('|');if(/^1 +$/.test(c))return Infinity;let t=c;if(+dp>=0)t=c.slice(0,+dp+1)+'.'+c.slice(+dp+1);return (sg?-1:1)*parseFloat(t.trim())},V=()=>{A.mide();return n(A.DV.L.s)},O=()=>{A.mide();return n(A.DE.L.s)},R=[1,10,100],
 cero=()=>{A.setU(2,0);A.setRng(0);let z=A.S().zero;for(let i=0;i<400;i++){const o=O();if(Math.abs(o)<.005)break;z-=Math.sign(o)*(Math.abs(o)>.05?3:1);A.setZero(z)}return O()},
 mideE=()=>{let i=0;for(;i<3;i++){A.setRng(i);if(Math.abs(O())<10)break}const o=O();return [o/10*R[i],R[i]*.01/10,R[i]]},
 aj=(x,y)=>{const n=x.length,s=a=>a.reduce((p,q)=>p+q,0),X=s(x)/n,Y=s(y)/n,sxx=s(x.map(v=>(v-X)**2)),sxy=s(x.map((v,i)=>(v-X)*(y[i]-Y))),syy=s(y.map(v=>(v-Y)**2)),a=sxy/sxx,b=Y-a*X,sr=Math.sqrt(s(y.map((v,i)=>(v-a*x[i]-b)**2))/(n-2)),ea=sr/Math.sqrt(sxx);return {a:+a.toFixed(5),ea:+ea.toFixed(5),b:+b.toFixed(4),eb:+(ea*Math.sqrt(s(x.map(v=>v*v))/n)).toFixed(4),r:+(sxy/Math.sqrt(sxx*syy)).toFixed(6)}};
 const T1=[],T2=[];A.setD(.10);const z1=cero();for(let v=0;v<=150;v+=15){A.setU(2,v);const e=mideE();T1.push([V(),+e[0].toFixed(4),e[2]])}
 for(let d=5;d<=15;d++){A.setD(d/100);cero();A.setU(2,150);const e=mideE();T2.push([d,+e[0].toFixed(4),e[2]])}
 const U=V(),f1=aj(T1.map(t=>t[0]),T1.map(t=>t[1]*1000)),f2=aj(T2.map(t=>Math.log(t[0]/100)),T2.map(t=>Math.log(t[1]*1000)));
 return {z1,T1,'E = a ΔV + b (a debería ser 1/d = 10 1/m; b, 0)':f1,T2,'ln E = a ln d + b (a, −1; b, ln ΔV)':f2,lnV:+Math.log(U).toFixed(4),g:A.LAB().g}})()
