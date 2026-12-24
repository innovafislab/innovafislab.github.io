// Irradiación solar, medida como un alumno: P=_met-sol.html node met-sol_med.js
require('./base.js')({p:'_met-sol.html',w:1100,h:700},async T=>{const {ev,ok}=T;const R=await ev(()=>{const a=__app,O=[],L=a.LABF(),L0=Object.assign({},L),r3=v=>Math.round(v*1000)/1000,u=q=>1+(Math.random()-.5)*q,g=()=>{let s=0;for(let i=0;i<12;i++)s+=Math.random();return s-6},
 fit=D=>{const n=D.length,x=D.reduce((s,p)=>s+p[0],0)/n,y=D.reduce((s,p)=>s+p[1],0)/n,sx=D.reduce((s,p)=>s+(p[0]-x)**2,0),sy=D.reduce((s,p)=>s+(p[1]-y)**2,0),m=D.reduce((s,p)=>s+(p[0]-x)*(p[1]-y),0)/sx,b=y-m*x,q=Math.sqrt(D.reduce((s,p)=>s+(p[1]-m*p[0]-b)**2,0)/(n-2));return {m,b,em:q/Math.sqrt(sx),eb:q*Math.sqrt(1/n+x*x/sx),r2:1-(n-2)*q*q/sy}},
 // cinco lecturas con la luz oscilando y el polímetro en 2 V
 V5=(al,d)=>{let s=0;for(let i=0;i<5;i++)s+=r3(a.voltios(al,d,1+.0042*g())+.00035*g());return s/5};
 const lx=d=>{a.setD(d);const m=a.LXO.S.g.matrixWorld;a.sensor(1);a.lee_&&a.lee_();const p=a.LXO.S.dom.clone().applyMatrix4(m),n=new THREE.Vector3(0,1,0).transformDirection(m),[x,y]=a.W2B(p.x,p.z),[U,W]=[a.B2W(1,0).map((v,i)=>v-a.B2W(0,0)[i]),a.B2W(0,1).map((v,i)=>v-a.B2W(0,0)[i])],[f,c]=a.luzP(x,p.y,y,[n.x*U[0]+n.z*U[1],n.y,n.x*W[0]+n.z*W[1]]);return (L.I*f*c*(1+.0042*g())+L.s)*L.c};
 const esc=E=>E<1999.5?Math.round(E):Math.round(E/10)*10,efc=E=>{const v=E/10.7639;return v<=186?Math.round(v*10)/10:Math.round(v)};
 for(let k=0;k<8;k++){Object.assign(L,{K:u(.12),b:.021*u(.4),I:1480*u(.12),s:58*u(.4),c:u(.05)});const A=[0,15,30,45,60,75,90].map(al=>[Math.sin(al*Math.PI/180),V5(al,1)]),fa=fit(A),ds=[.55,.63,.73,.86,1],D=ds.map(d=>[1/d/d,V5(90,d)]),fd=fit(D),E=ds.map(d=>{const e=lx(d);return [efc(e),esc(lx(d))]}),fe=fit(E),cer=[.3,.35,.4,.45,.5].map(d=>+((a.voltios(90,d,1)/(fd.m/d/d+fd.b)-1)*100).toFixed(1));
  O.push({V90:+a.voltios(90,1,1).toFixed(4),V0:+a.voltios(0,1,1).toFixed(4),a:+fa.m.toFixed(4),ea:+fa.em.toFixed(4),b:+fa.b.toFixed(4),eb:+fa.eb.toFixed(4),r2:+fa.r2.toFixed(5),ad:+fd.m.toFixed(4),ead:+fd.em.toFixed(4),bd:+fd.b.toFixed(4),ebd:+fd.eb.toFixed(4),r2d:+fd.r2.toFixed(5),c:+fe.m.toFixed(3),ec:+fe.em.toFixed(3),d0:+fe.b.toFixed(1),lx:E.map(e=>e[1]),V:D.map(e=>+e[1].toFixed(4)),cer})}
 Object.assign(L,L0);return O});
 for(const o of R)console.log(JSON.stringify(o));
 // con luz muy rasante la lámina refleja más, y el punto de 15° queda algo por debajo de la recta
 ok('ángulo: recta con R² > 0,995',R.every(o=>o.r2>.995));ok('ángulo: a compatible con V(90°)',R.every(o=>Math.abs(o.a-o.V90)<2*o.ea));ok('ángulo: b compatible con cero',R.every(o=>Math.abs(o.b)<2*o.eb));
 // b: la luz de la sala (unos 5 mV) y lo poco que ya se nota el diodo a 55 cm
 ok('distancia: recta con R² > 0,999',R.every(o=>o.r2d>.999));ok('distancia: b, menos del 7 % de V a 1 m',R.every(o=>Math.abs(o.bd)<.07*o.V90));ok('distancia: a, a menos del 6 % de V a 1 m',R.every(o=>Math.abs(o.ad/(o.V90-o.V0)-1)<.06));
 ok('fotómetro: 10,76 lx por fc, a menos del 2,5 %',R.every(o=>Math.abs(o.c/10.764-1)<.025));ok('cerca del foco se aparta de la recta',R.every(o=>o.cer[0]<-6))});
