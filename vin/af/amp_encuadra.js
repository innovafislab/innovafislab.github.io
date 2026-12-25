// Copia de vin/emo/encuadra.js para las claves de vin/af (página local _clave.html, si está)
// node amp_encuadra.js clave[:az,el[,esquina[,escala]]]…: busca, para cada viñeta, la vista más cercana en la que cabe el montaje entero, con sus cables y sin nada debajo de la etiqueta de la ecuación; la escribe en cfg.json (view) y deja una prueba rápida en pr_<clave>.png
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs'),P=__dirname+'/cfg.json';let CF=JSON.parse(fs.readFileSync(P,'utf8'));
const HIDE='.ctls,#mctl,.mctl{visibility:hidden!important}.pin,.foto{display:none!important}';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--no-first-run']});
for(const q of process.argv.slice(2)){const [k,ang]=q.split(':'),C=CF[k],[a_,e_,co,es]=(ang||'').split(','),[az,el]=ang?[+a_,+e_]:C.view.slice(0,2),eq=JSON.parse(fs.readFileSync(__dirname+'/eq_'+k+'.json','utf8'));
 const p=await b.newPage({viewport:{width:2000,height:1000},deviceScaleFactor:1});p.setDefaultTimeout(300000);p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
 const f=fs.existsSync('/home/claude/w/webrepo/_'+k+'.html')?'_'+k+'.html':C.file;await p.goto('http://localhost:8790/'+f);await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0&&!__app.BAKE.busy);await p.addStyleTag({content:HIDE});
 if(co)C.corner=co;const v=await p.evaluate(([js,az,el,cr,crop,bb,es])=>{(0,eval)(js||'');const A=__app;A.SC.updateMatrixWorld(true);A.DESK.pts=null;A.fitDesk({az,el});const cv=document.querySelector('#cv').getBoundingClientRect(),W=cv.width,H=cv.height,x0=crop[0]/2-cv.left,y0=crop[1]/2-cv.top,w=crop[2]/2,h=w/1.6;
  // el recorte, en coordenadas de pantalla (−1 a 1); la etiqueta, en su esquina, con su tamaño (es: 1,25 en la tarjeta del bloque)
  const X=x=>(x/W)*2-1,Y=y=>1-(y/H)*2,mx=.030,mt=.045,mb=.040,L=X(x0+w*mx),R=X(x0+w*(1-mx)),T=Y(y0+h*mt),B=Y(y0+h*(1-mb)),lw=(bb[2]+14)*es/240*w,lh=(bb[3]+12)*es/150*h,pad=w*.012;
  const c=cr||'TR',Z=[...(c[1]==='R'?[X(x0+w*(236/240)-lw-pad),2]:c[1]==='L'?[-2,X(x0+w*4/240+lw+pad)]:[X(x0+w/2-lw/2-pad),X(x0+w/2+lw/2+pad)]),...(c[0]==='T'?[Y(y0+h*4/150+lh+pad),2]:[-2,Y(y0+h*146/150-lh-pad)])];
  const ce=Math.cos(el),se=Math.sin(el),sa=Math.sin(az),ca=Math.cos(az),K=Math.tan(A.CAM.fov*Math.PI/360),as=W/H,Q=A.DESK.pts||[];const P=Q.map(p=>[p.x*ca-p.z*sa,-p.x*se*sa+p.y*ce-p.z*se*ca,p.x*ce*sa+p.y*se+p.z*ce*ca]);
  const cabe=(u,s,d)=>{for(const [a,b,g] of P){const z=d-g;if(z<.05)return false;const x=(a-u)/(K*as*z),y=(b-s)/(K*z);if(x<L||x>R||y>T||y<B)return false;if(x>Z[0]&&x<Z[1]&&y>Z[2]&&y<Z[3])return false}return true};
  let best=null;let u0=0,s0=0;for(const q of P){u0+=q[0]/P.length;s0+=q[1]/P.length}
  // para cada distancia, ¿hay algún punto de mira con el que quepa?
  const busca=d=>{const O=[];for(let i=-34;i<=34;i++)for(let j=-34;j<=34;j++){const u=u0+i*.012,s=s0+j*.012;if(cabe(u,s,d))O.push([u,s])}if(!O.length)return null;let mu=0,ms=0;for(const o of O){mu+=o[0]/O.length;ms+=o[1]/O.length}O.sort((a,b)=>Math.hypot(a[0]-mu,a[1]-ms)-Math.hypot(b[0]-mu,b[1]-ms));return O[0]};
  let lo=.4,hi=4;for(let i=0;i<13;i++){const m=(lo+hi)/2;busca(m)?hi=m:lo=m}const d0=hi*1.006,o=busca(d0)||busca(hi);const [u,s]=o,c0=[u*ca-s*se*sa,s*ce,-u*sa-s*se*ca],t=(.05-c0[1])/se,tg=[c0[0]+t*ce*sa,c0[1]+t*se,c0[2]+t*ce*ca];
  return {n:P.length,view:[az,el,+(d0-t).toFixed(3),...tg.map(q=>+q.toFixed(3))]}},[C.js,az,el,C.corner,C.crop,eq.bb,+es||1]);
 console.log(k,JSON.stringify(v),'antes',JSON.stringify(C.view));CF=JSON.parse(fs.readFileSync(P,'utf8'));CF[k].view=v.view;if(co)CF[k].corner=co;fs.writeFileSync(P,JSON.stringify(CF,null,1));
 await p.evaluate(v=>{__app.view(...v);__app.inv()},v.view);await p.waitForTimeout(500);await p.waitForFunction(()=>!__app.BAKE.busy&&!__app.BAKE.want);await p.waitForTimeout(900);await p.screenshot({path:__dirname+'/pr_'+k+(process.env.N||'')+'.png',clip:{x:C.crop[0]/2,y:C.crop[1]/2,width:C.crop[2]/2,height:C.crop[2]/3.2}});await p.close()}
await b.close()})();
