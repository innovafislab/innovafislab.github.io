// Las listas de símbolos del Fundamento (dl.ley), en los dos idiomas y en cada parte: que todos estén pintados, que ninguno se salga ni descoloque su texto, y cuántos dicen «objetivo de la práctica»
// node t/ley.js página.html …   W, H: la ventana (con menos de 821, el móvil)   Con el servidor de siempre en localhost:8790
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const W=+process.env.W||1920,H=+process.env.H||956,t=W<821,b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu','--disable-background-networking']});let mal=0;
for(const u of process.argv.slice(2)){const c=await b.newContext({viewport:{width:W,height:H},hasTouch:t,isMobile:t}),p=await c.newPage();p.setDefaultTimeout(150000);await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
 try{await p.goto('http://localhost:8790/'+u,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.querySelector('.side .ley dt .katex'));if(t)await p.evaluate(()=>document.body.classList.add('guide'));
 for(const l of['es','en']){if(l==='en'){await p.evaluate(()=>document.querySelector('.lng').click());await p.waitForTimeout(1500)}
  const R=await p.evaluate(async()=>{await document.fonts.ready;const s=document.querySelector('.side'),B=document.body,p0=B.dataset.part,N=new Set(['1']),O=[];for(const e of s.querySelectorAll('[class]'))for(const c of e.classList){const m=/^p{1,2}([1-9])$/.exec(c);if(m)N.add(m[1])}
   for(const k of [...N].sort()){if(p0!==undefined)B.dataset.part=k;const V=e=>e.getBoundingClientRect().width>0,A=[];let ob=0,n=0;for(const d of s.querySelectorAll('.ley'))if(V(d)){n++;const X=[...d.children].map(f=>[f.children[1].getBoundingClientRect().left-f.getBoundingClientRect().left,f.children[0].dataset.tex]),m=Math.min(...X.map(x=>x[0]));for(const x of X)if(x[0]>m+1.5)A.push('descoloca '+x[1]+' '+(x[0]-m).toFixed(1));if(d.scrollWidth>d.clientWidth+1)A.push('se sale');for(const e of d.querySelectorAll('dt'))if(!e.querySelector('.katex')||e.querySelector('.katex-error'))A.push('sin pintar '+e.dataset.tex);ob+=[...d.querySelectorAll('b')].filter(V).length}O.push([k,n,ob,A])}
   if(p0!==undefined)B.dataset.part=p0;return O});
  for(const [k,n,ob,A] of R){if(A.length)mal++;console.log(u,l,'parte',k,'| listas',n,'| objetivos',ob,A.length?'!! '+A.join(' ; '):'')}}}
 catch(e){mal++;console.log('FALLO',u,e.message.slice(0,160))}await c.close()}
await b.close();console.log(mal?mal+' con algo que mirar':'bien')})();
