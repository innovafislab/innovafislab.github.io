module.exports=async({p,st,foto,pide,W,H})=>{const A=.82*W;
 const c=await p.evaluate(()=>[...document.querySelectorAll('#g>div')].map(d=>{const e=d.querySelector('[data-custom-card-path]');const a=d.querySelector('a');return [d.innerText.trim().replace(/\s+/g,' ').slice(0,30),e?Math.round(e.parentElement.parentElement.getBoundingClientRect().width):0,a?a.getAttribute('href').slice(0,60)+' '+a.title:'']}));console.log(JSON.stringify(c));await foto('0');
 const abre=async i=>{const q=await p.evaluate(i=>{const r=document.querySelectorAll('#g>div')[i].getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]},i);await p.mouse.click(...q)};
 await abre(0);await foto('1');console.log('abre',await st());await p.mouse.click(A*.8,H*.8);await foto('2');console.log('amplía',await st());await p.mouse.click(A*.8,H*.8);await foto('3');console.log('entera',await st());
 await p.mouse.click(A*.2,H*.2);await p.mouse.click(A*.2,H*.2);await p.mouse.click(A*.2,H*.2);console.log('y otra vez',await st());
 await p.mouse.click(W-6,H-10);console.log('fuera',(await st())[0]);await abre(1);await foto('4');console.log('vertical',await st())};
