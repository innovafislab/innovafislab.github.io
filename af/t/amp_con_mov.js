// amp_con_mov.js: Condensador, todo lo que se mueve: planchas que entran y salen, la pila que va al canto de la mesa, el calibre y la regla. En cada paso mira que nada se meta en nada (cajas orientadas) y que ningún cable pase por dentro de una pieza
(()=>{const A=__app,V=(x,y,z)=>new THREE.Vector3(x,y,z),out={},SL=.283,mm=v=>v/1000;let pasos=0;
 const caja=(n,g,c,h,o={})=>({n,g,c:V(...c),h,...o}),E=(b)=>{const e=b.g.matrixWorld.elements;b.o=b.c.clone().applyMatrix4(b.g.matrixWorld);b.u=[0,1,2].map(i=>V(e[4*i],e[4*i+1],e[4*i+2]).normalize());return b},B=A.BNC.g;
 const PL=A.PLA.map((p,i)=>caja('plancha '+(i+1),p.g,[0,0,0],[p.t/2,SL/2,SL/2],{k:'pl',i})),q=()=>A.CM.on||A.CM.s<1?0:0;
 const CAL=A.CMV,CS=CAL.children[0].children.find(c=>c.type==='Group')||CAL.children[0];
 const F=[...PL,caja('placa móvil',A.MG,[.077,.2725,.038],[.002,SL/2,SL/2],{k:'pm'}),caja('placa fija',B,[.162,.2725,.038],[.002,SL/2,SL/2],{k:'pf'}),
  caja('regla del calibre',CAL,[.0795,.0075,.0015],[.0925,.0075,.0015],{k:'ca'}),caja('pata fija',CAL,[-.004,-.018,.0015],[.004,.018,.0015],{k:'ca'}),caja('corredera',CS,[.019,.005,.0023],[.0205,.013,.0023],{k:'ca'}),caja('pata móvil',CS,[.004,-.022,.0015],[.004,.014,.0015],{k:'ca'}),
  caja('regla',A.RGG,[.150,-.014,0],[.155,.014,.0005],{k:'re'}),caja('polímetro',A.MM.g,[0,.09,-.09],[.125,.05,.13],{k:'mm'}),
  caja('carriles',B,[0,.077,0],[.30,.0155,.041],{k:'ba'}),caja('pie izq.',B,[-.2,.045,0],[.010,.018,.115],{k:'ba'}),caja('pie der.',B,[.2,.045,0],[.010,.018,.115],{k:'ba'})];
 const cr=V(0,0,0),d=V(0,0,0),pen=(a,b)=>{d.subVectors(b.o,a.o);let m=1e9;const ej=[...a.u,...b.u];for(const x of a.u)for(const y of b.u){cr.crossVectors(x,y);if(cr.lengthSq()>1e-3)ej.push(cr.clone().normalize())}for(const e of ej){const r=x=>x.h[0]*Math.abs(e.dot(x.u[0]))+x.h[1]*Math.abs(e.dot(x.u[1]))+x.h[2]*Math.abs(e.dot(x.u[2])),s=r(a)+r(b)-Math.abs(d.dot(e));if(s<=0)return 0;if(s<m)m=s}return m};
 const mal=(k,v,t)=>{const o=out[k]=out[k]||{n:0,mm:0,t};o.n++;if(v*1000>o.mm){o.mm=+(v*1000).toFixed(1);o.t=t}},mov=b=>/pl|ca|re|pm/.test(b.k);
 const mira=t=>{A.SC.updateMatrixWorld(true);F.forEach(E);for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],b=F[j];if(!mov(a)&&!mov(b)||a.k===b.k&&a.k!=='pl'||a.k==='pm'&&b.k==='pf')continue;const v=pen(a,b);if(v>.0006)mal(a.n+' × '+b.n,v,t)}
  for(const [n,c] of[['cable V',A.HV.c.V],['cable G',A.HZ.c.G]])for(let k=8;k<=112;k++){const p=c.getPoint(k/120);for(const b of F){if(b.k==='mm'||b.k==='pf'&&n==='cable G'||b.k==='pm'&&n==='cable V'&&k<14)continue;d.subVectors(p,b.o);const v=Math.min(...[0,1,2].map(i=>b.h[i]+.0018-Math.abs(d.dot(b.u[i]))));if(v>.0010)mal(n+' × '+b.n,v,t)}}
  for(const b of F)if(/pl|ca|re/.test(b.k)){let y=1e9;for(let i=0;i<8;i++){const p=b.o.clone();[0,1,2].forEach(j=>p.addScaledVector(b.u[j],b.h[j]*(i>>j&1?1:-1)));if(p.z<A.TBL.z1&&p.y<y)y=p.y}if(y<-.0006)mal(b.n+' en la mesa',-y,t)}};
 const corre=(t,n=700)=>{let q=0;for(let i=0;i<n;i++){const r=A.paso(1/60,performance.now()+i*16);pasos++;mira(t+' @'+i);if(!r){if(++q>3)break}else q=0}};
 A.S().d=.36;A.enSitio();mira('inicial');
 for(const n of[1,2,3,4,5,6,7,4,0,7,0]){A.setN(n);corre('planchas → '+n)}
 for(const n of[0,3,7]){A.setN(n);corre('n='+n);for(const k of[0,3,6,8,13,14,5,14]){A.mide_(k);corre('n='+n+', mide '+k);if(A.CM.u[k]!==1)mal('no llega a medir',1,'n='+n+', mide '+k)}A.CM.hide();corre('n='+n+', cierra');if(A.CM.u.some(u=>u>0)||A.CM.on||A.PLA.some((p,i)=>p.q!==(i<n?1:0)))mal('no vuelve todo a su sitio',1,'n='+n)}
 return {TALL:A.TALL(),pasos,out}})()
