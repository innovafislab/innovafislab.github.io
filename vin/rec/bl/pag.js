// pag.js url salida W H dpr "js" ms [dk]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const [U,O,W,H,D,J,M,DK]=process.argv.slice(2);const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking','--disable-sync','--no-first-run']});
const p=await b.newPage({viewport:{width:+W,height:+H},deviceScaleFactor:+(D||1),hasTouch:+W<900,isMobile:+W<900});p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join('|')));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load/.test(m.text()))console.log('CON',m.text().slice(0,300))});
if(DK==='dk')await p.addInitScript(()=>localStorage.setItem('theme','dark'));
await p.route('**/*',r=>r.request().url().startsWith('http://localhost')||r.request().url().startsWith('data:')||r.request().url().startsWith('blob:')?r.continue():r.abort());
await p.goto('http://localhost:8790/'+U,{waitUntil:'load'});await p.waitForTimeout(500);if(J&&J!=='0'){const r=await p.evaluate(J);if(r!==undefined&&r!==null)console.log(JSON.stringify(r).slice(0,3000))}await p.waitForTimeout(+(M||300));await p.screenshot({path:O});await b.close()})();
