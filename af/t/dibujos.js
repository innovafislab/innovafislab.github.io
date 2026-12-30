// recorre los dibujos de las páginas ligeras: node dibs.js carpeta salida [página…]
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const D=process.argv[2],O=process.argv[3];fs.mkdirSync(O,{recursive:true});const L=process.argv.slice(4).length?process.argv.slice(4):fs.readdirSync(D).filter(f=>f.endsWith('.html')).sort();
const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:900},deviceScaleFactor:1.5});let E=[];p.on('pageerror',e=>E.push(e.message.slice(0,160)));const R={};
for(const f of L){E=[];await p.goto((process.env.URL||'http://127.0.0.1:8792/')+f);await p.waitForTimeout(250);
 const r=await p.evaluate(()=>{const g=[...document.querySelectorAll('#side figure.esq')].map(e=>e.className);if(!window.__ev)return [g,'sin DIBV'];const V=__ev('DIBV');for(const P of V){P.ve=false;cancelAnimationFrame(P.r);P.o.disconnect()}return [g,V.map(P=>[P.s.className.baseVal||P.s.className,P.T||0])]});
 R[f]=r;const nF=r[0].length;if(Array.isArray(r[1]))for(let j=0;j<r[1].length;j++){const T=r[1][j][1];for(let k=0;k<(T?T.length:1);k++){const er=await p.evaluate(([j,k])=>{try{const P=__ev('DIBV')[j];if(P.T){P.caso(k,0);for(let q=.05;q<P.T[k];q+=.05)P.pinta(k,q,.05)}else{for(let q=0;q<4;q+=.05)P.pinta(0,q,.05)}}catch(e){return e.message}},[j,k]);if(er){console.log(f,j,k,er)}
  const h=await p.evaluateHandle(j=>__ev('DIBV')[j].s.closest('figure')||__ev('DIBV')[j].s,j);await h.asElement().screenshot({path:`${O}/${f.replace('.html','')}__${j}_${k}.png`})}}
 else for(let j=0;j<nF;j++)await (await p.$$('#side figure.esq'))[j].screenshot({path:`${O}/${f.replace('.html','')}__${j}_x.png`});
 if(E.length)console.log(f,E.slice(0,3))}
fs.writeFileSync(O+'/lista.json',JSON.stringify(R));console.log(Object.keys(R).length,'páginas');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
