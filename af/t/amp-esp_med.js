// la práctica entera, como un alumno: para cada travesaño (R = 2, 3, 4 y 5 cm), V de 120 a 190 V, de 10 en 10; en cada una se ajusta I con el deslizador, de centésima en centésima, hasta que el haz cae lo más centrado que se puede, y se leen los dos polímetros
(()=>{const A=__app;A.DA.ms=A.DV.ms=-1;const n=l=>{const [sg,c,dp]=l.split('|');if(/^1 +$/.test(c))return Infinity;let t=c;if(+dp>=0)t=c.slice(0,+dp+1)+'.'+c.slice(+dp+1);return (sg?-1:1)*parseFloat(t.trim())},LAM=2.393e-7,
 aj=(x,y)=>{const n=x.length,s=a=>a.reduce((p,q)=>p+q,0),X=s(x)/n,Y=s(y)/n,sxx=s(x.map(v=>(v-X)**2)),sxy=s(x.map((v,i)=>(v-X)*(y[i]-Y))),syy=s(y.map(v=>(v-Y)**2)),a=sxy/sxx,b=Y-a*X,sr=Math.sqrt(s(y.map((v,i)=>(v-a*x[i]-b)**2))/(n-2)),ea=sr/Math.sqrt(sxx);return {a,ea,b,eb:ea*Math.sqrt(s(x.map(v=>v*v))/n),r:sxy/Math.sqrt(sxx*syy)}};
 const o={g:A.LAB().g};for(const [k,R] of[.02,.03,.04,.05].entries()){const T=[];for(let v=120;v<=190;v+=10){A.setR(2,v);
   // el alumno sube I poco a poco: primero el haz pasa de largo, luego toca el travesaño y brilla; se queda donde más brilla
   let mejor=null;for(let i=30;i<=500;i++){A.setL(1,i/100);const e=A.TUB.P&&A.TUB.P.end;if(e&&e.t==='rung'&&e.k===k&&(!mejor||Math.abs(e.dx)<mejor[1]))mejor=[i/100,Math.abs(e.dx)]}
   if(!mejor){T.push([v,'fuera']);continue}A.setL(1,mejor[0]);A.mide();T.push([n(A.DV.L.s),n(A.DA.L.s),+(mejor[1]*1000).toFixed(2)])}
  const f=aj(T.map(t=>t[1]**2*R*R),T.map(t=>t[0]));o['R='+R*100]={T:T.map(t=>t.join(' ')).join(' | '),'q/m':(f.a/LAM/1e11).toFixed(3)+' ± '+(f.ea/LAM/1e11).toFixed(3)+' ·10¹¹',b:f.b.toFixed(1)+' ± '+f.eb.toFixed(1),r:f.r.toFixed(5)}}
 return o})()
