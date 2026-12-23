const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const k=process.argv[2],C=JSON.parse(require('fs').readFileSync('/home/claude/w/taller/vin/af/cfg.json','utf8'))[k];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-background-networking','--disable-sync','--disable-component-update','--no-first-run']});
for(const sch of ['light','dark']){const ctx=await b.newContext({viewport:{width:1280,height:900},deviceScaleFactor:2,colorScheme:sch});const p=await ctx.newPage();const bad=[];p.on('response',r=>{if(r.status()>=400&&r.url().includes('localhost'))bad.push(r.status()+' '+r.url())});
await p.goto('http://localhost:8790/laboratorios.html#termo');await p.evaluate(()=>{const d=document.querySelector('#termo');d.open=true});await p.waitForTimeout(1200);
const a=await p.evaluateHandle(C=>[...document.querySelectorAll('article.practice')].find(a=>a.querySelector('h4').textContent.trim()===C.h4),C);
await a.asElement().scrollIntoViewIfNeeded();await p.waitForTimeout(800);await a.asElement().screenshot({path:'/tmp/card_'+k+'_'+sch+'.png'});
console.log(sch,await a.asElement().evaluate(e=>[...e.querySelectorAll('.plinks a')].map(x=>x.textContent.trim()+' → '+x.getAttribute('href'))),bad);
if(sch==='light'){await a.asElement().evaluate(e=>e.querySelector('a.simlink').click());await p.waitForTimeout(2500);console.log('abre:',p.url(),await p.title())}
await ctx.close()}
await b.close()})();
