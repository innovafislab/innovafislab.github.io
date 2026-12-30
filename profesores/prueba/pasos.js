module.exports=async({p,st,foto,pide,W,H})=>{
 const c=await p.evaluate(()=>[...document.querySelectorAll('#g>div')].map(d=>[...d.querySelectorAll('[data-custom-card-path]')].map(e=>{const r=e.parentElement.parentElement.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width,r.height].map(Math.round)}).slice(0,4)));
 console.log(JSON.stringify(c.slice(0,3)));await foto('0');
 await p.mouse.click(c[0][0][0],c[0][0][1]);await foto('1');console.log('abre',await st());
 const A=.82*W,Y=8+.97*H*.46+28;await p.mouse.click(A-16-28,Y);await foto('2');console.log('›',await st());
 await p.mouse.click(A-16-28,Y);await foto('3');console.log('›',await st());
 await p.mouse.click(A-16-28,Y);console.log('› (vuelve a la primera)',await st());await p.waitForTimeout(400);
 await p.mouse.click(16+28,Y);await foto('4');console.log('‹',await st());
 await p.mouse.click(A*.55,8+.97*H*.8);await foto('5');console.log('amplía abajo derecha',await st());
 await p.mouse.wheel(0,-300);await foto('6');
 await p.mouse.click(A*.55,8+.97*H*.8);await foto('7');console.log('entera',await st());
 await p.mouse.click(A+75,8+.97*H*.0+.18*H+20);await foto('8');console.log('miniatura 1',await st());
 await p.mouse.click(W-40,30);await foto('9');console.log('fuera',await st());console.log(pide.join(' | '))};
