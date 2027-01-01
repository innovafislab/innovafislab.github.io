// hueco.js página WxH radio x0,x1,z0,z1 [paso]: en qué sitios de la mesa cabe una pieza plana de ese radio y qué parte de ella (%) se ve desde la vista de ahora, sin aparatos, recuadros ni mandos delante; una x, que pisa algo. A="[grupo,…]": lo que se va a mover, que no cuenta. JS="…": algo que hacer antes (otra parte, un mando). PC=1: en el ordenador. PX=1: también dónde cae en la pantalla
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const [,,pg,wh,R,caja,paso]=process.argv,[w,h]=wh.split('x').map(Number),pc=!!process.env.PC;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog']});
const c=await b.newContext({viewport:{width:w,height:h},hasTouch:!pc,isMobile:!pc,deviceScaleFactor:1}),p=await c.newPage();p.setDefaultTimeout(150000);await p.addInitScript(()=>{window.__draw=false});
await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
await p.goto('http://localhost:8790/'+pg.replace(/(\.html)?$/,'.html'));await p.waitForFunction(()=>window.__app&&(__app.BAKE.done>0||!__app.HQ));await p.waitForTimeout(1200);if(process.env.JS){await p.evaluate(process.env.JS);await p.waitForTimeout(900)}
const r=await p.evaluate(([R,caja,paso,fuera])=>{const A=__app,G=(0,eval)(fuera||'[]'),[x0,x1,z0,z1]=caja.split(',').map(Number),ray=new THREE.Raycaster(),Q=[],cv=document.querySelector('#cv').getBoundingClientRect();A.scrP(new THREE.Vector3());A.SC.updateMatrixWorld(true);A.CAM.updateMatrixWorld();
 const de=o=>{for(let q=o;q;q=q.parent)if(G.includes(q))return true;return false};
 for(const b of A.BODIES)for(const q of b.casters)if(!de(q))Q.push(q);A.SC.traverse(q=>{if(q.isMesh&&q.visible&&q.userData.pick&&!Q.includes(q)&&!de(q))Q.push(q)});
 const S=[[0,0]];for(let i=0;i<12;i++)S.push([Math.cos(i*Math.PI/6),Math.sin(i*Math.PI/6)]);for(let i=0;i<6;i++)S.push([.5*Math.cos(i*Math.PI/3),.5*Math.sin(i*Math.PI/3)]);
 const tapa=[...document.querySelectorAll('.pin,.pinx,[id^=pin],.mctl,.fbtn,#augBtn,#rstBtn,.hdr button,.vbtn,.pn3')].filter(e=>e.offsetWidth&&getComputedStyle(e).visibility!=='hidden').map(e=>e.getBoundingClientRect());
 const out=[];for(let z=z0;z<=z1+1e-9;z+=paso)for(let x=x0;x<=x1+1e-9;x+=paso){let libre=1,ve=0,n=0,px=[1e9,1e9,-1e9,-1e9];
  for(const [u,v] of S){const P=new THREE.Vector3(x+u*R,.012,z+v*R);ray.far=.4;ray.set(new THREE.Vector3(P.x,.4,P.z),new THREE.Vector3(0,-1,0));const h=ray.intersectObjects(Q,false).filter(q=>q.point.y>.0016&&q.point.y<.06);if(h.length)libre=0;
   const s=A.scrP(P),d=P.clone().sub(A.CAM.position),L=d.length();px=[Math.min(px[0],s[0]),Math.min(px[1],s[1]),Math.max(px[2],s[0]),Math.max(px[3],s[1])];ray.far=L-.002;ray.set(A.CAM.position,d.normalize());const t=ray.intersectObjects(Q,false).length>0,f=s[0]<cv.left+3||s[0]>cv.right-3||s[1]<cv.top+3||s[1]>cv.bottom-3||tapa.some(q=>s[0]>q.left-3&&s[0]<q.right+3&&s[1]>q.top-3&&s[1]<q.bottom+3);n++;if(!t&&!f)ve++}
  out.push([+x.toFixed(3),+z.toFixed(3),libre,Math.round(100*ve/n),px.map(Math.round)])}
 return {T:A.TBL?[A.TBL.x0,A.TBL.x1,A.TBL.z0,A.TBL.z1]:null,out}},[+R,caja,+(paso||.03),process.env.A]);
const xs=[...new Set(r.out.map(q=>q[0]))],zs=[...new Set(r.out.map(q=>q[1]))];console.log(pg,wh,'mesa',JSON.stringify(r.T));console.log('   z\\x '+xs.map(x=>x.toFixed(2).padStart(5)).join(' '));for(const z of zs)console.log(z.toFixed(3).padStart(6)+' '+xs.map(x=>{const q=r.out.find(o=>o[0]===x&&o[1]===z);return ((q[2]?'':'x')+q[3]).padStart(5)}).join(' '));
if(process.env.PX)for(const q of r.out)if(q[2]&&q[3]===100)console.log(q[0],q[1],JSON.stringify(q[4]));await b.close()})();
