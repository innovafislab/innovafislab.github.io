module.exports=async({p,st,foto,pide,W,H})=>{
 const A=.82*W,Y=8+.97*H*.46+28;const T=async i=>p.evaluate(i=>{const e=document.querySelectorAll('#g>div')[i].querySelector('[data-custom-card-path]').parentElement.parentElement.getBoundingClientRect();return [e.x+e.width/2,e.y+e.height/2]},i);
 const abre=async i=>{const c=await T(i);await p.mouse.click(...c)};const cierra=()=>p.mouse.click(W-6,H-10);
 await abre(1);await p.waitForTimeout(300);console.log('horizontales',await st(),pide.slice(-4).join(' | '));await foto('a');
 await p.mouse.click(A*.8,H*.2);console.log('amplía arriba derecha',await st());await foto('b');await cierra();console.log('fuera',(await st())[0]);
 await abre(4);await foto('c');console.log('seis',await st());
 await p.mouse.click(A+75,8+(.18+5*.62/6)*H+12);await foto('d');console.log('miniatura 6',await st());await cierra();
 {const c=await p.evaluate(()=>{const e=[...document.querySelectorAll('#g>div')[4].querySelectorAll('[data-custom-card-path]')].slice(-1)[0].parentElement.parentElement.getBoundingClientRect();return [e.x+e.width/2,e.y+e.height/2,e.width,e.height]});await p.mouse.click(c[0],c[1]);await foto('h');console.log('«+3»',c.map(Math.round).join(' '),await st());await cierra()}
 await abre(5);await foto('e');console.log('muy ancha',await st());await p.mouse.click(A*.2,H*.75);await foto('f');console.log('ampliada',await st());await cierra();
 await abre(2);await foto('g');console.log('una sola',await st());await cierra();
 const sel=await p.evaluate(()=>getSelection().toString().length);console.log('texto marcado',sel)};
