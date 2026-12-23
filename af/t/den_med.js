(()=>{const A=__app,V=[[],[]];let T=0;const st=t=>{T+=t;for(let i=0;i<t/.02;i++)A.paso(.02)},D=A.D;
// el alumno: la mayor en la muesca más alta que no se pase; la menor, por bisección mirando el fiel, y se lee a media división
const equi=()=>{A.setB(0);A.setA(20);st(1);while(D.th>.02){A.setA(A.S().A-1);st(1.5)}let a=0,b=.1998;for(let i=0;i<11;i++){const m=Math.round((a+b)/2*5000)/5000;A.setB(m);st(3.5);if(D.th>0)b=m;else a=m}return Math.round(A.lec()*2000)/2000};
for(const l of[0,1]){A.liq(l);A.setP(20);st(60);for(const t of[20,25,30,35,40,45,50]){A.setP(t);st(t>20?18:1);const r=equi();V[l].push([Math.round(A.S().T*2)/2,r,+A.ro(l,A.S().T).toFixed(5)])}}
const v=V[0],X=v.map(q=>q[0]),Y=v.map(q=>q[1]),n=7,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let s=0,sx=0,sy=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2;sy+=(Y[i]-my)**2}const a=s/sx,b=my-a*mx;
return {V,alfaG:-a/(a*20+b),r:s/Math.sqrt(sx*sy),alfaA:V[1].slice(1).map((q,i)=>+(-(q[1]-V[1][i][1])/V[1][i][1]/(q[0]-V[1][i][0])*1e4).toFixed(2)),min:T/60}})()
