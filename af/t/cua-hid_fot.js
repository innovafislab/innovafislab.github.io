// fotografías de la ventana «Por la red» junto a cada raya, de las reglas de los cursores y de la regla de madera, para medir sobre ellas como el alumno: node cua-hid_fot.js [veces] → /tmp/hid/*.png y casos.json (después, cua-hid_med.py)
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs');
(async()=>{fs.rmSync('/tmp/hid',{recursive:true,force:true});fs.mkdirSync('/tmp/hid');const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog']});let p;const C=[],LL=[];const N=+(process.argv[2]||1);
const foto=async(sel,n)=>{await p.evaluate(()=>new Promise(r=>{window.__draw=true;let k=0;const f=()=>{k++;if(k>3)r();else requestAnimationFrame(f)};__app.inv();requestAnimationFrame(f)}));await p.waitForTimeout(120);const e=await p.locator(sel).boundingBox();await p.locator(sel).screenshot({path:'/tmp/hid/'+n+'.png'});await p.evaluate(()=>{window.__draw=false});return e};
for(let v=0;v<N;v++){const x=await b.newContext({viewport:{width:1500,height:860},deviceScaleFactor:2});p=await x.newPage();p.setDefaultTimeout(120000);await p.addInitScript(()=>{window.__draw=false});await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());await p.goto('http://localhost:8790/_cua-hid.html',{waitUntil:'load'});await p.waitForFunction(()=>window.__app&&window.__app.BAKE.done>0);await p.waitForTimeout(500);const L=await p.evaluate(()=>__app.LAB());LL.push(L);
 await foto('.r2','d'+v);
 for(const k of[0,1]){await p.evaluate(k=>{const A=__app;A.setTubo(k);A.setLz(0);for(let i=0;i<200;i++)A.paso(.03,0);if(A.WIN()!==A.MED)A.MED.show();A.VL.home()},k);await p.waitForTimeout(200);
  for(const l of k?[656.28,486.13,434.05]:[578.0,546.07,435.83])for(const s of[-1,1]){
   // el alumno amplía junto a la raya y lleva el canto del cursor a su centro: primero, la foto de la raya con el cursor lejos
   const g=await p.evaluate(([l,s])=>{const A=__app,x=s*A.posR(l);A.setC(0,s<0?250:70);A.setC(1,s<0?578:400);A.VL.z=9;A.VL.cx=x;A.VL.cy=-8;A.VL.clamp();return {cx:A.VL.cx,cy:A.VL.cy,sx:A.VL.geo().sx,sy:A.VL.geo().sy,yr:(A.YR-A.YT)*1000,x}},[l,s]);const n='r'+v+'_'+k+'_'+Math.round(l)+(s<0?'i':'d');await foto('.pw .zi',n);
   C.push({n,v,k,l,s,g})}}
 // el canto de los cursores en sus reglas
 for(const [i,c] of[[0,112],[0,163.5],[1,467],[1,541.5]]){await p.evaluate(([i,c])=>{__app.setC(i,c)},[i,c]);const n='c'+v+'_'+i+'_'+c;await foto('.pw .t'+i,n);C.push({n,v,cur:i,c})}}
fs.writeFileSync('/tmp/hid/casos.json',JSON.stringify({C,LL}));console.log(JSON.stringify(LL));await b.close()})();
