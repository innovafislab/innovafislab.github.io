// la práctica entera, como un alumno: válvula, diámetro, presión y diez veces 300 oscilaciones
(()=>{const A=__app,L=A.LAB(),N=()=>{let s=0;for(let i=0;i<12;i++)s+=Math.random();return s-6},O=[];
for(let j=0;j<4;j++){A.setU(.57+.06*Math.random());for(let i=0;i<20000;i++)A.simStep(5e-4);
 // recorrido del borde de abajo respecto al orificio
 let lo=9,hi=-9;for(let i=0;i<6000;i++){A.simStep(5e-4);lo=Math.min(lo,A.OS.y);hi=Math.max(hi,A.OS.y)}
 const T=[];for(let k=0;k<10;k++){const S=A.S();A.crono();while(A.S().n<300)A.simStep(5e-4);const t=A.S().t+.12+.07*N();A.crono();T.push(Math.round(t*100)/100);for(let i=0;i<700+1500*Math.random();i++)A.simStep(5e-4)}
 const m=T.reduce((a,b)=>a+b)/10,sm=Math.sqrt(T.reduce((a,t)=>a+(t-m)**2,0)/90),d=Math.round(L.d/.05)*.05,r=d/2e3,er=.05/2e3,p0=Math.round(L.p0/100+(Math.random()-.5)*.4)*100,p=p0+4.59e-3*9.81/(Math.PI*r*r),Tt=m/300,g=4*4.59e-3*1.14e-3/(Tt*Tt*p*r**4),eg=g*Math.sqrt((.01/4.59)**2+(.01/1.14)**2+(2*Math.max(sm,.01)/m)**2+(4*er/r)**2+(50/p)**2),nu=2/(g-1);
 O.push({u:+A.S().u.toFixed(3),rec:[+(lo*1e3).toFixed(1),+(hi*1e3).toFixed(1)],T,media:+m.toFixed(3),sm:+sm.toFixed(3),d:+d.toFixed(2),p0,g:+g.toFixed(4),eg:+eg.toFixed(4),nu:+nu.toFixed(2),enu:+(2*eg/(g-1)**2).toFixed(2),ok:Math.abs(g-1.40)<2*eg})}
return {LAB:L,O}})()
