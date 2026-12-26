// mide como un alumno: en manual, sube Umín y anota la tensión del polímetro en cada máximo y en cada mínimo del punto; E = media de las diferencias
(()=>{const A=__app,num=s=>{const [,c,dp]=s.split('|');if(c.trim()==='1'&&+dp<0)return null;const t=c.replace(/ /g,'0'),d=+dp;return d>=0?+(t.slice(0,d+1)+'.'+t.slice(d+1)):+t},g=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random()),est=L=>{const m=L.reduce((a,b)=>a+b)/L.length;return [m,Math.sqrt(L.reduce((s,v)=>s+(v-m)**2,0)/(L.length-1)/L.length)]},out=[];
 for(let v=0;v<4;v++){A.S().man=1;const Y=[],V=[];for(let u=0;u<=60.001;u+=.1){A.S().um=+u.toFixed(1);A.mide();Y.push(A.uYde?0:A.OSE.v(1,0));V.push(num(A.D.s))}
  const mx=[],mn=[],lee=i=>{const j=Math.max(0,Math.min(V.length-1,i+Math.round(1.2*g())));return V[j]}; // el ojo se equivoca una o dos décimas al parar en el punto más alto o más bajo
  for(let i=8;i<Y.length-8;i++){const w=Y.slice(i-8,i+9);if(Y[i]===Math.max(...w)&&Y[i]>.12)mx.push(lee(i));if(Y[i]===Math.min(...w)&&Y[i-8]>.10)mn.push(lee(i))}
  const df=L=>L.slice(1).map((x,i)=>+(x-L[i]).toFixed(2)),a=df(mx),b=df(mn);out.push({max:mx,min:mn,dmax:a,dmin:b,E:est(a.concat(b)).map(x=>+x.toFixed(3))})}
 // la curva en el osciloscopio: tensión de los picos leída a 0,2 divisiones
 A.S().man=0;A.S().um=0;A.S().ux=60;A.mide();const T=A.D.R.xy.map(([a,b])=>[a+3,b+3]),pk=[];for(let i=20;i<T.length-20;i++)if(T[i][1]===Math.max(...T.slice(i-20,i+21).map(q=>q[1]))&&T[i][1]>.2)pk.push([+(Math.round(T[i][0]*5)/5*10).toFixed(0),+(Math.round(T[i][1]*5)/5*12).toFixed(1)]);
 return JSON.stringify({out,osc:pk,lambda:out.map(o=>Math.round(1239.84/o.E[0]))})})()
