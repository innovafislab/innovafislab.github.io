// node af/t/fis_lado.js [_fis-max.html] : al volver a enrollar la rueda de Maxwell, el hilo sigue por el lado del eje por el que ya venía, que se invierte cada vez que la rueda llega abajo; sin saltos al cogerla, y con el mismo tiempo de caída después
require('./base.js')({p:process.argv[2]||'_fis-max.html'},async({ev,ok})=>{
 const prueba=(antes,cuando)=>ev(([antes,cuando])=>{const A=__app,D=A.D,o={lados:[],ds:[],mal:0};A.applyState();window.__frz=true;const ve=()=>[D.d,D.rot,A.LADO(),D.nb,D.ta];
  A.soltar();let n=0;while(n++<60000){A.paso(.002);if(cuando!=='media'&&D.nb===antes&&D.ta<0&&(cuando==='sube'?D.v<0:D.v>0)&&D.d<A.LMAX-.10&&D.d>.05)break;if(cuando==='media'&&D.nb===antes&&D.ta>.4)break}
  A.soltar();let a=ve(),k=0;while(D.f===3&&k++<4000){a=ve();A.paso(.002)}
  // recién cogida: nada salta
  const b=ve();o.lado=b[2];o.saltod=Math.abs(b[0]-a[0]);const dr=Math.abs(b[1]-a[1])%(2*Math.PI);o.saltor=Math.min(dr,2*Math.PI-dr);
  let p=ve(),m=0;while(D.f===2&&m++<4000){A.paso(.002);const q=ve();if(D.f!==2)break;if(q[2]!==o.lado)o.mal++;if(q[0]>p[0]+1e-9)o.mal++;o.ds.push((q[1]-p[1])/((p[0]-q[0])||1e-9));p=q}
  // con el eje en marcha, el giro por metro que sube es 1/r, con el signo del lado
  const L=o.ds.slice(Math.floor(o.ds.length*.3),Math.floor(o.ds.length*.7));o.giro=L.reduce((x,y)=>x+y,0)/L.length*A.r;o.f=D.f;o.fin=[D.d,D.rot,A.LADO()];delete o.ds;
  A.soltar();n=0;while(!D.med&&n++<20000)A.paso(.002);o.tc=D.tc;return o},[antes,cuando]);
 const E=[[0,'baja'],[1,'sube'],[1,'baja'],[2,'sube'],[2,'baja'],[3,'sube'],[0,'media'],[1,'media']];
 for(const [n,c] of E){const o=await prueba(n,c),L=n%2?-1:1,esp=c==='media'?0:L;ok(`cogida tras ${n} rebotes, ${c==='media'?'en la media vuelta de abajo':'cuando '+c}: se enrolla por ${o.lado>0?'delante':'detrás'}, hacia ${o.giro>0?'un':'otro'} lado`,(!esp||o.lado===esp)&&o.mal===0&&o.giro*o.lado>.02&&Math.abs(o.giro)<1.05&&o.saltod<.012&&o.saltor<.8&&o.f===0&&o.fin[0]===0&&o.fin[2]===o.lado&&Math.abs(o.tc-2.4)<4,o)}
});
