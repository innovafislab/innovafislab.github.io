// mide como un alumno, con la luz apagada (con window.__LUZ=1, encendida, para ver cuánto estropea la medida): R0 en la parte 1 y, en la parte 2, V, I y Vterm de 1 a 6 V; ln Vterm frente a ln T
(()=>{const A=__app,out=[],num=s=>{const [ng,c,dp]=s.split('|');if(c.trim()==='1'&&+dp<0)return null;const t=c.replace(/ /g,'0'),d=+dp;return (ng.trim()?-1:1)*(d>=0?+(t.slice(0,d+1)+'.'+t.slice(d+1)):+t)};
 const esp=t=>{for(let i=0;i<t*20;i++)A.fis(.05);A.lee()},lee=i=>num(A.D.s[i]);
 for(let vez=0;vez<3;vez++){A.setP(0);A.setM(0,A.pdi('DCV2'));const R=[];for(const I0 of[60,100,140]){for(let k=4;k<15;k+=.01){A.setK(k);esp(.1);if(lee(1)>=I0)break}esp(2);R.push(lee(2)/lee(1))}
 const al=4.82e-3,be=6.76e-7,ta=Math.round(A.LAB().ta*2)/2,Ra=R.reduce((a,b)=>a+b)/3,R0=Ra/(1+al*ta+be*ta*ta);A.setP(1);A.setLz(window.__LUZ?1:0);for(let i=0;i<60;i++)A.paso(.05);const X=[],Y=[],F=[];
 for(let V0=1;V0<=6;V0++){A.setM(0,A.pdi('DCV20'));let k=A.S().k[1];for(let j=0;j<400;j++){A.setK(k);esp(.5);const v=lee(2);if(Math.abs(v-V0)<.006)break;k+=(V0-v)*.6}esp(14);if(Math.abs(A.D.out)<1.9){A.setM(0,A.pdi('DCV2'));esp(1)}const v=lee(2),i=lee(1),o=lee(0),r=v/i,T=273+(Math.sqrt(al*al+4*be*(r/R0-1))-al)/(2*be);F.push([v,i,o,+r.toFixed(4),Math.round(T)]);X.push(Math.log(T));Y.push(Math.log(o/1000))}
 const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n,sx=X.reduce((s,x)=>s+(x-mx)**2,0),a=X.reduce((s,x,i)=>s+(x-mx)*(Y[i]-my),0)/sx,b=my-a*mx,e=Math.sqrt(Y.reduce((s,y,i)=>s+(y-a*X[i]-b)**2,0)/(n-2)/sx),r=X.reduce((s,x,i)=>s+(x-mx)*(Y[i]-my),0)/Math.sqrt(sx*Y.reduce((s,y)=>s+(y-my)**2,0));
 out.push({R:R.map(v=>v.toFixed(4)),R0:+R0.toFixed(4),filas:F,a:+a.toFixed(3),ea:+e.toFixed(3),b:+b.toFixed(2),r:+r.toFixed(5),sig4:(Math.exp(my-4*mx)/7.5e-14).toExponential(2),sig:(Math.exp(b)/7.5e-14).toExponential(2)});
 // otro laboratorio
 if(vez<2){sessionStorage.clear()}}
 return JSON.stringify(out)})()
