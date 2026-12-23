// un alumno que mide mirando la pantalla: busca los máximos del trazo en la imagen, los lee con 0,1 divisiones de error y calcula T, f y L; después, los tres ajustes
(async()=>{const A=__app,R={},ajusta=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let s=0,sx=0,sy=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2;sy+=(Y[i]-my)**2}return {a:+(s/sx).toFixed(3),b:+(my-s/sx*mx).toFixed(3),r:+(s/Math.sqrt(sx*sy)).toFixed(5)}};
 const TD=[.2,.1,.05,.02,.01,.005,.002,.001,5e-4,2e-4,1e-4,5e-5,2e-5,1e-5,5e-6,2e-6,1e-6,5e-7,2e-7,1e-7],N=[300,300,300,200,100,150,75],l=[.16,.16,.16,.105,.053,.16,.16],r=[.02,.016,.013,.02,.02,.013,.013],Ct=1.49e-9;
 // máximos del trazo, en divisiones: el borde de arriba de lo brillante, columna a columna
 const pico=()=>{const c=A.OSC.D.c,W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,B=REF,u=W/10.4,x0=.2*u,T=new Float32Array(W).fill(NaN);for(let x=0;x<W;x++)for(let y=0;y<H;y++){const o=(y*W+x)*4;if(d[o+1]-B[o+1]>70&&d[o+1]>150){T[x]=y;break}}const P=[],X=[];for(let x=0;x<W;x++)if(!isNaN(T[x]))X.push([x,T[x]]);let up=true,b=[0,1e9,0],lo=-1e9;for(const [x,y] of X){if(up){if(y<b[1])b=[x,y,x];else if(y===b[1])b[2]=x;if(y>b[1]+.4*u){if(lo>b[1]+.4*u)P.push([b[0],b[2]]);up=false;lo=y}}else{if(y>lo)lo=y;if(y<lo-.4*u){up=true;b=[x,y,x]}}}
  return P.map(p=>((p[0]+p[1])/2-x0)/u)};
 // la retícula sola, para distinguir el trazo
 A.setOn(0);A.setPy(-4);const REF=A.OSC.D.c.getContext('2d').getImageData(0,0,A.OSC.D.c.width,A.OSC.D.c.height).data;A.setOn(1);
 const mide=i=>{A.setPart([1,1,0,1,1,0,0][i]);A.setC(i);A.salta();A.setPx(0);A.setPy(-1.6);
  // sensibilidad: la mayor en la que el trazo no se sale
  let p=[],td=19;const q=A.onda(),am=3*q.E;for(let v=9;v>=0;v--){A.setVd(v);if(am/[5,2,1,.5,.2,.1,.05,.02,.01,.005][v]<5.2)break}
  for(;td>0;td--){A.setTd(td);p=pico();if(p.length>=4)break}if(p.length>9){A.setTd(td+1);const z=pico();if(z.length>=3){p=z;td++}}
  const n=p.length-1,D=Math.round((p[n]-p[0])*10)/10,T=D/n*TD[td],L=T*T/(4*Math.PI**2*Ct);return {i:i+1,td,vd:A.S().vd,n,D,T:+(T*1e6).toFixed(3),f:+(1e-3/T).toFixed(1),L:+(L*1e6).toFixed(1),real:+(A.Lc(i)*1e6).toFixed(1)}};
 R.m=[0,1,2,3,4,5,6].map(mide);const L=R.m.map(q=>q.L*1e-6),ln=Math.log,F=(i,j)=>{};
 R.I=ajusta([2,5,6].map(i=>ln(N[i])),[2,5,6].map(i=>ln(L[i])));R.II=ajusta([0,3,4].map(i=>ln(l[i])),[0,3,4].map(i=>ln(L[i]/N[i]**2)));R.III=ajusta([0,1,2].map(i=>ln(r[i])),[0,1,2].map(i=>ln(L[i])));
 R.teo={I:[2,+ln(2.1e-6*.013*(.013/.16)**.75).toFixed(3)],II:[-.75,+ln(2.1e-6*.02**1.75).toFixed(3)],III:[1.75,+ln(2.1e-6*9e4/.16**.75).toFixed(3)]};R.lab=A.LAB();return R})()
