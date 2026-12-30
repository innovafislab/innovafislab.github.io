// ¿Se puede pulsar en cualquier punto? Mira una rejilla de puntos en cada zona que se pulsa (tarjetas, foto entera, foto ampliada, flechas y miniaturas): node prueba.js 0 1875 930 1 x ./cubre.js
module.exports=async({p,W,H})=>{
 const mira=n=>p.evaluate(n=>{const raiz=TT.length?TT[TT.length-1]:document.querySelector('#g');let mal=[],k=0;
  for(const e of raiz.querySelectorAll('[data-custom-card-path]')){const z=e.parentElement.parentElement.getBoundingClientRect();
   for(let i=0;i<=12;i++)for(let j=0;j<=8;j++){const x=z.x+2+(z.width-4)*i/12,y=z.y+2+(z.height-4)*j/8;if(x<0||y<0||x>=innerWidth||y>=innerHeight)continue;const q=document.elementFromPoint(x,y);if(!q||!raiz.contains(q))continue;k++;if(!q.closest('[data-custom-card-path]'))mal.push([Math.round(x),Math.round(y),q.tagName,(q.parentElement&&q.parentElement.title)||q.title||''].join(' '))}}
  return n+': '+k+' puntos, '+mal.length+' sin respuesta '+mal.slice(0,4).join(' | ')},n);
 const c=await p.evaluate(()=>[...document.querySelectorAll('#g>div')].map(d=>[...d.querySelectorAll('[data-custom-card-path]')].map(e=>{const r=e.parentElement.parentElement.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2].map(Math.round)})));
 console.log(await mira('página'));const A=.82*W,Y=8+.97*H*.46+28;
 for(const f of [0,1,2,5]){if(!c[f]||!c[f].length)continue;await p.mouse.click(...c[f][0]);await p.waitForTimeout(700);console.log(await mira('práctica '+f+', abierta'));
  if(c[f].length>1){await p.mouse.click(A-44,Y);await p.waitForTimeout(500);console.log(await mira('  siguiente'))}
  await p.mouse.click(A*.7,8+.97*H*.8);await p.waitForTimeout(900);console.log(await mira('  ampliada abajo'));
  await p.mouse.move(A/2,H/2);await p.mouse.wheel(0,-4000);await p.waitForTimeout(300);console.log(await mira('  ampliada, arriba'));
  await p.mouse.wheel(-6000,0);await p.waitForTimeout(300);console.log(await mira('  ampliada, a la izquierda'));
  await p.mouse.click(W-30,H-10);await p.waitForTimeout(400)}};
