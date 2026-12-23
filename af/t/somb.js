// ¿la sombra rehecha por trozos es la misma que rehecha entera?  node somb.js pagina 'mueve(i,A)' pasos
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog']});
const p=await b.newPage({viewport:{width:900,height:700}});await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.__draw=false});await p.goto('http://localhost:8790/'+process.argv[2]+'.html',{waitUntil:'load'});await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0,null,{timeout:200000});
console.log(await p.evaluate(([mv,n])=>{const A=__app,L=A.LUZ,q=L.partes,f=new Function('i','A',mv),R=A.R3;
 const lee=t=>{const o=new Uint16Array(t.width*t.height*4);R.readRenderTargetPixels(t,0,0,t.width,t.height,o);return Float32Array.from(o,h=>{const s=h&32768?-1:1,e=(h>>10)&31,m=h&1023;return e?s*Math.pow(2,e-15)*(1+m/1024):s*m*Math.pow(2,-24)})};
 let ms=0;for(let i=0;i<n;i++){f(i,A);const t=performance.now();A.BAKE.step(performance.now());ms+=performance.now()-t}
 const a=q.PLS.map(p=>lee(p.K));L.pasoK(null);
 const res=q.PLS.map((p,k)=>{const c=lee(p.K),w=p.K.width;let mx=0,m=0,x0=1e9,x1=-1,y0=1e9,y1=-1;for(let i=1;i<c.length;i+=4){const d=Math.abs(a[k][i]-c[i]);mx=Math.max(mx,d);if(d>.15){m++;const x=(i>>2)%w,y=((i>>2)/w)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}return p.k+': dif '+mx.toFixed(2)+' puntos '+m+(m?' en '+[x0,x1,y0,y1]+' de '+w+'x'+p.K.height:'')});
 return 'ms por paso '+(ms/n).toFixed(1)+' · '+res.join(' · ')},[process.argv[3],+process.argv[4]||6]));await b.close()})();
