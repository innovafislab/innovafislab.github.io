(()=>{const A=__app,D=A.D,lee=(s)=>{const [c,dp,n]=s.split('|');let t='';for(let i=0;i<4;i++){t+=c[i]===' '?'':c[i];if(+dp===i)t+='.'}if(+dp<0&&c.trim()==='1')return n==='1'?-99:99;return (n==='1'?-1:1)*parseFloat(+dp===0?c.replace(/^(.)(...)$/,(m,a,b)=>(a===' '?'0':a)+'.'+b.replace(/ /g,'0')):t)},
 espera=n=>{for(let i=0;i<n;i++){A.mide(.36);A.pant()}},sal=()=>{espera(5);return lee(D.s1)},ult=[],F=[366,405,436,546,578],R=[];
 for(let k=0;k<5;k++){const L=[];A.S().fi=k;for(const f of A.FIL)f.u=f.a=0;A.FIL.forEach((f,i)=>{f.u=f.a=i===k?1:0});for(let r=0;r<3;r++){
  // cero, con la célula tapada
  A.S().sh=1;let a=-.3,b=.3;for(let i=0;i<9;i++){const m=(a+b)/2;A.S().ze=m;const v=sal();if(v===0)break;if(v>0)b=m;else a=m}
  A.S().sh=0;a=0;b=1;for(let i=0;i<14;i++){const m=(a+b)/2;A.S().rh=m;const v=sal();if(v===0)break;if(v>0)a=m;else b=m}L.push(lee(D.s2))}R.push(L)}
 const X=F.map(l=>2.998e8/(l*1e-9)/1e14),Y=R.map(L=>L.reduce((p,q)=>p+q,0)/3),n=5,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n,sxy=X.reduce((s,x,i)=>s+(x-mx)*(Y[i]-my),0),sxx=X.reduce((s,x)=>s+(x-mx)**2,0),syy=Y.reduce((s,y)=>s+(y-my)**2,0),m=sxy/sxx,c=my-m*mx,r=sxy/Math.sqrt(sxx*syy),se=Math.sqrt((syy-m*sxy)/(n-2)/sxx);
 return JSON.stringify({U0:R,h:(m*1e-14*1.602e-19).toExponential(3),err:(se*1e-14*1.602e-19).toExponential(1),b:+c.toFixed(3),r:+r.toFixed(5),W:A.LAB().W})})()
