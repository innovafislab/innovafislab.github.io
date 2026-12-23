// modos normales de la cuerda, de FAI: la práctica entera, medida como un alumno. Se sube la frecuencia de 0,1 en 0,1 Hz y se mira la amplitud en el recuadro, donde no se distinguen diferencias menores de un par de píxeles
require('./base.js')({p:'_fai-cue.html',w:1440,h:860},async({p,U,ev,w,ok})=>{
 for(const c of['','12345','90001','31415','27182'].map(c=>c&&c+[1,3,7,9,1].reduce((t,k,i)=>t+k*+c[i],0)%10)){await p.goto(U+(c?'?c='+c:''),{waitUntil:'load'});await p.waitForFunction(()=>window.__app);
  const r=await ev(()=>{window.__frz=true;const A=__app,H=A.HP,g=()=>{let u=0;for(let i=0;i<12;i++)u+=Math.random();return u-6},px=.112/244,R=[]; // px: metros por píxel del recuadro «Cuerda»
   // lo que se ve: la anchura de la banda en el vientre, redondeada a dos píxeles, con un píxel de duda
   const ve=f=>{const a=Math.max(...A.amp(f));return Math.round((2*a/px+g()*.7)/2)*2};A.setA(70);
   let f=10,n=0,ba=0;const L=[];while(f<99.95&&n<6){L.push([f,ve(f)]);f=Math.round((f+.1)*10)/10;const k=L.length;if(k>25){const q=L.slice(-26),m=Math.max(...q.map(t=>t[1])),i=q.findIndex(t=>t[1]===m);if(m>24&&q[25][1]<m*.45&&q[0][1]<m*.8&&L[k-1][0]-ba>4){const z=q.filter(t=>t[1]>=m-2).map(t=>t[0]);n++;ba=L[k-1][0];R.push([n,(z[0]+z[z.length-1])/2,Math.max(.1,(z[z.length-1]-z[0])/2)])}}}
   return {R,H,F1:A.F1}});
  const x=r.R.map(q=>q[0]),y=r.R.map(q=>q[1]),N=x.length,X=x.reduce((a,b)=>a+b)/N,Y=y.reduce((a,b)=>a+b)/N,sx=x.reduce((s,q)=>s+(q-X)**2,0),B=x.reduce((s,q,i)=>s+(q-X)*(y[i]-Y),0)/sx,A=Y-B*X,sr=Math.sqrt(y.reduce((s,q,i)=>s+(q-A-B*x[i])**2,0)/(N-2)),eB=Math.max(sr/Math.sqrt(sx),Math.max(...r.R.map(q=>q[2]))/Math.sqrt(sx)),rr=x.reduce((s,q,i)=>s+(q-X)*(y[i]-Y),0)/Math.sqrt(sx*y.reduce((s,q)=>s+(q-Y)**2,0)),mu=.0200*9.81/(4*r.H.L**2*B*B),em=mu*Math.hypot(2*eB/B,.1/20,2*.0005/r.H.L);
  ok(`código ${c||'(ninguno)'}: f = ${r.R.map(q=>q[1].toFixed(2)+'±'+q[2].toFixed(2)).join('  ')} Hz; B = ${B.toFixed(3)} ± ${eB.toFixed(3)} (${r.F1.toFixed(3)}); A = ${A.toFixed(2)}; r = ${rr.toFixed(5)}; μ = ${(mu*1e3).toFixed(4)} ± ${(em*1e3).toFixed(4)} g/m (${(r.H.mu*1e3).toFixed(4)})`,N===6&&Math.abs(mu-r.H.mu)<2.5*em&&rr>.9995)}
});
