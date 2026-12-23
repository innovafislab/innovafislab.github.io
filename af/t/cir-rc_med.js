// Un alumno que mide la práctica entera con los cursores y lee lo que dice la pantalla (con su coma y sus unidades): nueve puntos de la carga, V inicial y final, el método del 63,2 % y el ajuste del logaritmo; después, la descarga. N montajes distintos
require('./base.js')({p:'_cir-rc.html',w:1440,h:860},async({p,ev,S,w,ok})=>{const N=+process.env.N||6,R=[];
 for(let k=0;k<N;k++){const r=await ev(async()=>{const A=__app,Q=()=>new Promise(r=>setTimeout(r,20)),num=t=>{const m=t.match(/^(−?)([\d.]*\d(?:,\d+)?) (n|µ|m|k)?(s|V|Hz)$/);if(!m)throw 'no se lee: '+t;return (m[1]?-1:1)*parseFloat(m[2].replace(',','.'))*({n:1e-9,'µ':1e-6,m:1e-3,k:1e3}[m[3]]||1)};
  A.nuevo();const o=A.S().o,lee=()=>Object.fromEntries(A.osLee(o,A.TR()).map(([a,b])=>[a,num(b)]));
  // la imagen: solo el canal 2, y la subida ocupa el ancho
  A.S().p&&A.setP(0);o.run=1;o.t=A.osT(5e-4);o.x=-6.6;o.c[1].v=6;o.c[1].p=0;A.adq();
  const en=x=>{o.cu.x[1]=Math.round(x*50)/50;return lee()},t0=-6.6,div=5e-4;
  // V inicial, justo antes del salto; V final, en la siguiente escala, con la curva ya horizontal
  const Vi=(()=>{const L=[];for(let i=0;i<4;i++){A.adq();L.push(en(-6.8-.1*i).Vb)}return L.reduce((a,b)=>a+b)/4})();
  o.t=A.osT(1e-3);A.adq();const Vf=(()=>{const L=[];for(let i=0;i<4;i++){A.adq();L.push(en(-6.6+8.6+.3*i).Vb)}return L.reduce((a,b)=>a+b)/4})();o.t=A.osT(5e-4);
  const P=[0,.2,.4,.6,.9,1.2,1.6,2.1,2.7].map(t=>{A.adq();const q=en(t0+t*1e-3/div);return [q.Tb,q.Vb]}),fit=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let s=0,sx=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2}const a=s/sx,b=my-a*mx;let e=0;for(let i=0;i<n;i++)e+=(Y[i]-a*X[i]-b)**2;return {a,b,ea:Math.sqrt(e/(n-2)/sx)}};
  const G=P.filter(q=>Vf-q[1]>.1),f=fit(G.map(q=>q[0]),G.map(q=>Math.log(Vf-q[1]))),tau=-1/f.a,et=f.ea/f.a**2;
  // 63,2 %: se busca el punto de la curva con esa tensión
  const V63=Vi+.632*(Vf-Vi);let b=[1e9,0];for(let x=t0;x<t0+5;x+=.02){const q=en(x),d=Math.abs(q.Vb-V63);if(d<b[0])b=[d,q.Tb]}
  // la descarga: el cursor a, en la bajada
  o.t=A.osT(1e-3);o.x=-7.4;A.adq();o.cu.x[0]=-7.4+10;const D=[.2,.5,.8,1.2,1.6,2.2].map(t=>{A.adq();const q=en(-7.4+10+t);return [q['ΔT'],q.Vb]}),gd=fit(D.map(q=>q[0]),D.map(q=>Math.log(q[1]-Vi)));
  return {Vi,Vf,tau,et,t63:b[1],td:-1/gd.a,RC:A.LAB().r*A.LAB().c,real:A.tauR(),P}});R.push(r)}
 const ms=v=>(v*1e3).toFixed(3);for(const r of R)console.log('ajuste',ms(r.tau),'±',ms(r.et),' 63 %',ms(r.t63),' descarga',ms(r.td),' real',ms(r.real),' RC',ms(r.RC),' Vi',r.Vi.toFixed(3),'Vf',r.Vf.toFixed(3));
 console.log('puntos',R[0].P.map(q=>ms(q[0])+' '+q[1].toFixed(3)).join(' | '));
 ok('el ajuste da la constante de tiempo del circuito (5 %)',R.every(r=>Math.abs(r.tau/r.real-1)<.05),R.map(r=>r.tau/r.real));ok('el 63,2 % también (6 %)',R.every(r=>Math.abs(r.t63/r.real-1)<.06),R.map(r=>r.t63/r.real));ok('y la descarga (6 %)',R.every(r=>Math.abs(r.td/r.real-1)<.06),R.map(r=>r.td/r.real));
 ok('cuadra con RC = 1,0 ± 0,11 ms',R.every(r=>Math.abs(r.tau-1e-3)<1.15e-4+2*r.et),R.map(r=>r.tau));ok('va de −1 V a 1 V',R.every(r=>Math.abs(r.Vi+1)<.06&&Math.abs(r.Vf-1)<.06),R.map(r=>[r.Vi,r.Vf]))});
