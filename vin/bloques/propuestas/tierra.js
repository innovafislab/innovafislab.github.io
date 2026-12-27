// node tierra.js lista.json ANCHOxALTO dsf : [{o,dia,capa,hora,niv,v:[...],ve,js,wait}]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const [F,W='960x600',D='1']=process.argv.slice(2),L=JSON.parse(require('fs').readFileSync(F,'utf8')),[w,h]=W.split('x').map(Number);
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--no-first-run']});
 const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:+D})).newPage();p.setDefaultTimeout(170000);p.on('pageerror',e=>console.log('ERR',e.message));
 await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
 await p.goto('http://localhost:8790/app-met-earth.html');await p.waitForFunction(()=>window.__app&&window.__env,null,{polling:200});
 await p.addStyleTag({content:'.ctls,#mctl,.mctl,.mar,.dias,canvas.rot,.pin,.foto,header,.top,.barra,.lect,.side,.guia{visibility:hidden!important}'});
 for(const q of L){const t=Date.now();await p.evaluate(q=>{const A=__app;if(q.dia!=null)A.setDia(q.dia);if(q.capa)A.setCapa(q.capa);if(q.niv!=null)A.setNiv(q.niv);if(q.hora!=null)A.setHora(q.hora);if(q.ve)A.ve(q.ve);if(q.v)A.view?A.view(...q.v):0;if(q.js)(0,eval)('(A=>{'+q.js+'})')(A);A.inv()},q);
  await p.waitForTimeout(q.wait||12000);if(q.v)await p.evaluate(q=>{__app.view&&__app.view(...q.v);__app.inv()},q);await p.waitForTimeout(q.w2||2500);
  const R=await p.evaluate(()=>{const c=[...document.querySelectorAll('canvas')].map(c=>c.getBoundingClientRect()).sort((a,b)=>b.width*b.height-a.width*a.height)[0];return [c.left,c.top,c.width,c.height]});let [x,y,cw,ch]=R;const a=1.6;let ww=Math.min(cw,ch*a),hh=ww/a;const u=q.u==null?.5:q.u;x+=(cw-ww)*u;y+=(ch-hh)*(q.vv==null?.5:q.vv);await p.screenshot({path:q.o,clip:{x,y,width:ww,height:hh}});console.log('ok',q.o,((Date.now()-t)/1000).toFixed(1),JSON.stringify(await p.evaluate(()=>({c:__app.camState(),v:!!__app.view,}))))}
 await b.close()})();
