/* ================= las ventanitas de lectura, donde menos estorben ================= */
// Se prueban abajo en fila, a la izquierda en columna y a la derecha en columna, con el panel de mandos arriba o abajo, y se queda la combinación con la que el montaje sale más grande (misma idea que tfe_ven.js). Solo se decide al abrir o al cambiar el tamaño de la ventana: durante la práctica nada se mueve. Se compara lo lejos que queda la cámara en la dirección en que se mira (dist se mide hasta TG, que cambia de sitio)
// P: lo que devuelve mkPin. o: {port, movil, tumb}: sitios que se prueban en el ordenador, en el móvil de pie y en el móvil tumbado
function ventanitas(P,o={}){const E=P.el,L=['vfi','viz','vde'],pon=k=>{for(const c of L)E.classList.toggle(c,c===k)},hue=(a,b,m)=>a.right+m>b.left&&a.left-m<b.right&&a.bottom+m>b.top&&a.top-m<b.bottom,
 cabe=()=>{const a=E.getBoundingClientRect(),b=box.getBoundingClientRect();if(!a.width)return true;if(a.top<b.top+4||a.right>b.right-4||a.left<b.left)return false;for(const q of document.querySelectorAll('.ctls .ctl>*'))if(q.offsetParent&&hue(a,q.getBoundingClientRect(),6))return false;return PM()||!hue(a,mcBox.getBoundingClientRect(),6)};
 let ul='vfi';pon(ul);
 fitV0=()=>{const v=V0(),pm=PM(),C=pm?(TALL?o.movil||['vfi']:o.tumb||['vfi','viz']):o.port||L;let b=null,bp=false,bk=C[0];
  for(const p of pm?[false]:[false,true]){mcBox.classList.toggle('bt',p);for(const k of C){pon(k);if(!cabe())continue;const r=fitDesk(v);if(!r)continue;const q=(r.dist+r.tg.x*Math.cos(v.el)*Math.sin(v.az)+r.tg.y*Math.sin(v.el)+r.tg.z*Math.cos(v.el)*Math.cos(v.az))*(p?.985:1)*(k===C[0]?.985:1);if(!b||q<b.q-1e-4){b=Object.assign(r,{q});bp=p;bk=k}}}
  mcBox.classList.toggle('bt',bp);pon(bk);ul=bk;return b||fitDesk(v)||{az:v.az,el:v.el,dist:TALL?2.6:1.9,tg:V3(0,.12,.05)}};
 return {get k(){return ul}}}
