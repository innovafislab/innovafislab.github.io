// Capturas para la viñeta de una app del bloque de fluidos: node cap.js <clave> (lee cfg.json: file, view, js). Claro (l_) y oscuro (k_), ventana 2000×1000 a doble resolución, sin botones ni panel
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),k=process.argv[2],C=JSON.parse(require('fs').readFileSync(__dirname+'/cfg.json','utf8'))[k];
const HIDE='.ctls,#mctl,.mctl{visibility:hidden!important}.pin,.foto{display:none!important}';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--no-first-run']});
 for(const sch of ['light','dark']){const ctx=await b.newContext({viewport:{width:2000,height:1000},deviceScaleFactor:2,colorScheme:sch});const p=await ctx.newPage();p.setDefaultTimeout(400000);p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(()=>{window.__draw=false});await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
  await p.goto('http://localhost:8790/'+C.file);await p.waitForFunction(()=>window.__app&&window.__env&&__app.BAKE.done>0&&!__app.BAKE.busy&&(!__app.uL.uMx||__app.uL.uMx.value===0));await p.addStyleTag({content:HIDE});
  // desenf, en cfg.json: el laboratorio de detrás (lab3d.js), tantas veces más desenfocado que en la práctica
  if(C.desenf)await p.evaluate(d=>__app.SC.traverse(q=>{const u=q.material&&q.material.uniforms;if(u&&u.uLv)u.uLv.des=d}),C.desenf);
  await p.evaluate(([v,js])=>{(0,eval)(js||'');__app.view(...v);__app.BAKE.per=36;__app.inv()},[C.view,C.js]);await p.waitForTimeout(500);await p.waitForFunction(()=>!__app.BAKE.busy&&!__app.BAKE.want&&(!__app.uL.uMx||__app.uL.uMx.value===0));await p.evaluate(()=>{window.__draw=true;__app.inv()});
  await p.waitForTimeout(C.wait||900);await p.waitForFunction(()=>!__app.BAKE.busy&&!__app.BAKE.want&&(!__app.uL.uMx||__app.uL.uMx.value===0));await p.evaluate(()=>{__app.inv()});await p.waitForFunction(()=>!__app.AFI||!__app.AFI.on||__app.AFI.ok,null,{polling:300,timeout:330000}).catch(()=>console.log('sin afinar'));
  await p.screenshot({path:__dirname+'/'+(sch==='dark'?'k_':'l_')+k+'.png'});console.log('ok',sch);await ctx.close()}
 await b.close()})();
