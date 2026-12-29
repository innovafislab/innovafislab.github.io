/* ================= partes de la práctica, en la cabecera ================= */
// L: [[número, nombre]…]; cur(): la parte en marcha (0…); go(i). La guía enseña los trozos .ppN de la parte N
function partes(L,cur,go){const n=document.createElement('div');n.className='tabs'+(L.length<3?' t2':'');n.id='ptabs';n.setAttribute('role','tablist');L.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('role','tab');b.innerHTML='<span class="pl">Parte </span>'+t[0]+'<span class="pr">: '+t[1]+'</span>';b.onclick=()=>go(i);n.appendChild(b);MC.push(()=>{const on=cur()===i;if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)}})});document.querySelector('header h1').after(n);
 // el nombre de la parte, sin los dos puntos: en un móvil estrecho va debajo del número (emo_css.html)
 const nom=()=>{for(const b of n.children){const t=b.querySelector('.pr').textContent.replace(/^\s*:\s*/,'');if(b.dataset.n!==t)b.dataset.n=t}};nom();MC.push(nom);LNG.cambio.push(nom);
 const p=()=>{const k=String(cur()+1);if(document.body.dataset.part!==k)document.body.dataset.part=k};p();MC.push(p);return n}
