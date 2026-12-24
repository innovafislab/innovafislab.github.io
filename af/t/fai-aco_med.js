// péndulos acoplados de FAI: la práctica entera, medida como un alumno. Los tiempos se leen en la pantalla del cronómetro; al pararlo a mano se falla unas centésimas
require('./base.js')({p:'_fai-aco.html',w:1440,h:860},async({p,U,ev,w,ok})=>{
 const g=()=>{let u=0;for(let i=0;i<12;i++)u+=Math.random();return u-6},med=L=>L.reduce((a,b)=>a+b)/L.length,sig=L=>{const m=med(L);return Math.sqrt(L.reduce((a,b)=>a+(b-m)**2,0)/(L.length-1)/L.length)},aju=(x,y)=>{const n=x.length,X=med(x),Y=med(y),B=x.reduce((s,q,i)=>s+(q-X)*(y[i]-Y),0)/x.reduce((s,q)=>s+(q-X)**2,0),A=Y-B*X,r=x.reduce((s,q,i)=>s+(q-X)*(y[i]-Y),0)/Math.sqrt(x.reduce((s,q)=>s+(q-X)**2,0)*y.reduce((s,q)=>s+(q-Y)**2,0)),sr=Math.sqrt(y.reduce((s,q,i)=>s+(q-A-B*x[i])**2,0)/(n-2)),sx=x.reduce((s,q)=>s+(q-X)**2,0);return {A,B,r,eB:sr/Math.sqrt(sx),eA:sr*Math.sqrt(1/n+X*X/sx)}};
 // t10: se sueltan, se cuentan diez máximos de la pesa 1 a la derecha y se para; er: lo que se falla (s)
 const t10=(m,er)=>ev(([m,er])=>{const A=__app,D=A.D,h=.01;A.soltar(m);for(let i=0;i<2e4&&!(D.e===1&&!D.es);i++)A.paso(h);let n=0,a=D.x[0],b=a,tm=0;for(let i=0;i<1e5&&n<10;i++){A.paso(h);const c=D.x[0];if(b>a&&b>=c&&b>.012&&D.t>.5){n++;tm=D.t-h}a=b;b=c}
   // el máximo se ve pasar; la mano para el cronómetro er segundos después (o antes: se deshace)
   const t=tm+er;if(t>D.t)while(D.t<t-1e-9)A.paso(Math.min(h,t-D.t));else{D.ct+=t-D.t;D.t=t}A.crono();return [Math.round(D.ct*100)/100,D.con]},[m,er]);
 const masa=M=>ev(M=>{const A=__app,D=A.D;A.setM(M);for(let i=0;i<4000&&!(A.puestas()&&!D.e&&Math.abs(D.Me*1000-M)<1e-4);i++)A.paso(.01);return [D.Me,D.pi.length]},M);
 for(const c of['','123459','900010','314155','271828'].map(c=>c&&c.slice(0,5)+[1,3,7,9,1].reduce((t,k,i)=>t+k*+c[i],0)%10)){
  await p.goto(U+(c?'?c='+c:''),{waitUntil:'load'});await p.waitForFunction(()=>window.__app);const H=await ev(()=>__app.HP),W1=Math.sqrt(9.81/H.Le),W2=M=>Math.sqrt(W1*W1+H.c*M);
  // parte A
  const a=[];for(let i=0;i<3;i++)a.push((await t10(1,.07*g()))[0]);const T1=med(a)/10,w1=2*Math.PI/T1,ew1=w1*Math.max(sig(a),.02)/med(a);
  ok(`código ${c||'(ninguno)'}, parte A: t10 = ${a.join('  ')} s; T1 = ${T1.toFixed(4)} s; ω1 = ${w1.toFixed(4)} ± ${ew1.toFixed(4)} (${W1.toFixed(4)}); √(g/L) = ${Math.sqrt(9.81/H.Lm).toFixed(4)}`,Math.abs(w1-W1)<3*Math.max(ew1,.008)&&Math.abs(w1/Math.sqrt(9.81/H.Lm)-1)<.02);
  // parte B
  const x=[],y=[],tt=[];for(const M of[30,40,50,60]){await masa(M);const b=[];for(let i=0;i<3;i++)b.push((await t10(2,.07*g()))[0]);tt.push(M+': '+b.join(' '));x.push(M);y.push((20*Math.PI/med(b))**2)}const q=aju(x,y),wf=Math.sqrt(q.A);
  ok(`   parte B: ${tt.join(' | ')}; ω2² = ${y.map(v=>v.toFixed(3)).join('  ')}; B = ${q.B.toFixed(4)} ± ${q.eB.toFixed(4)} (${H.c.toFixed(4)}); A = ${q.A.toFixed(2)} ± ${q.eA.toFixed(2)} (${(W1*W1).toFixed(2)}); r = ${q.r.toFixed(4)}; ω1 del ajuste / medida = ${(wf/w1).toFixed(3)}`,q.r>.94q.r>.97&&Math.abs(q.B-H.c)&Math.abs(q.B-H.c)<.0105 /* tres veces lo que da fallar 0,07 s en cada tiempo */&&Math.abs(wf/w1-1)<.03);
  // parte C: con 60 g, se suelta el 1; se busca cuándo se queda parado (lo que se mueve en cada vaivén, lo menos posible) y se cuentan las oscilaciones que se ven (más de 1 mm: en el recuadro se distinguen) hasta la siguiente parada
  const C=[];for(let k=0;k<3;k++){C.push(await ev(([e1,e2])=>{const A=__app,D=A.D,h=.01;A.soltar(3);for(let i=0;i<2e4&&!(D.e===1&&!D.es);i++)A.paso(h);const L=[];for(let i=0;i<9000;i++){A.paso(h);L.push([D.t,D.x[0]])}const pk=[];for(let i=1;i<L.length-1;i++){const v=Math.abs(L[i][1]);if(v>=Math.abs(L[i-1][1])&&v>Math.abs(L[i+1][1]))pk.push([L[i][0],v,Math.sign(L[i][1])])}
     // paradas: entre los dos vaivenes más pequeños, pesando con lo que se mueven
     const pa=[];for(let i=2;i<pk.length-2;i++)if(pk[i][1]<=pk[i-1][1]&&pk[i][1]<pk[i+1][1]){const j=pk[i-1][1]<pk[i+1][1]?i-1:i+1,a=pk[Math.min(i,j)],b=pk[Math.max(i,j)];pa.push(a[0]+(b[0]-a[0])*a[1]/(a[1]+b[1]))}
     const t1=pa[0]+e1,t2=pa[1]+e2,N=pk.filter(q=>q[2]>0&&q[1]>.001&&q[0]>pa[0]&&q[0]<pa[1]).length;return [Math.round((t2-t1)*100)/100,N,pa.length]},[.25*g(),.25*g()]))}
  const Tb=med(C.map(q=>q[0])),N=med(C.map(q=>q[1])),Tt=2*Math.PI/(W2(60)-W1),T2=2*Math.PI/W2(60),T1t=2*Math.PI/W1;
  ok(`   parte C: Tb = ${C.map(q=>q[0]).join('  ')} s; N = ${C.map(q=>q[1]).join(' ')}; media ${Tb.toFixed(2)} s (teórico ${Tt.toFixed(2)}); Tb/N = ${(Tb/N).toFixed(3)} s, T2 = ${T2.toFixed(3)} y T1 = ${T1t.toFixed(3)}`,Math.abs(Tb/Tt-1)<.05&&Math.abs(N-Tt*(W1+W2(60))/4/Math.PI)<1.4)}
 // y el cronómetro de verdad, con el reloj del ordenador: se pulsa Paro al verlo
 {await p.goto(U,{waitUntil:'load'});await p.waitForFunction(()=>window.__app);await p.locator('#mctl .seg').nth(0).click();await p.waitForFunction(()=>__app.D.e===1&&!__app.D.es);const T=await ev(()=>2*Math.PI/__app.W1);await p.waitForFunction(T=>__app.D.t>=10*T,T,{polling:16,timeout:60000});await p.locator('#mctl button',{hasText:'Paro'}).click();const t=await ev(()=>__app.D.ct);ok('diez oscilaciones en fase, a tiempo real: '+t.toFixed(2)+' s; T1 = '+(t/10).toFixed(3)+' s ('+T.toFixed(3)+')',Math.abs(t/10/T-1)<.02)}
});
