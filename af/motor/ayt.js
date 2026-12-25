/* ================= la ayuda de lo que se repite ================= */
// Lo que comparten las prácticas del bloque que usan tfe_ayu.js.
// Qué se explica (lo dijo el profesor el 25 de diciembre de 2026): cada aparato de medida, con una sola explicación; las piezas que tienen un papel en la medida; y los mandos. Lo que se ve a simple vista (un chorro, una manguera, un soporte, un cable, una mordaza) no se explica. Textos cortos y en tono universitario, que se entiendan solos y con los nombres de la ficha
// cinta graduada pegada a un depósito. x: su eje; R, radio de fuera; y0, el cero de la cinta; m, hasta dónde llega; w, la mitad de su ancho (m)
const AYT={cinta:(x,R,y0,m,w)=>zCaja(-w,w,y0-.004,y0+m+.002,R-.004,R+.0015,SC,MX(x,0,0))};
// con una ventana de medir abierta, tampoco se ve el texto del recuadro de la ayuda. Un recuadro de lectura que la ayuda tapa se borra de la imagen, y vuelve cuando se destapa (rectIn, en core.js)
setTimeout(()=>{const st=document.createElement('style');st.textContent='.card.meas .ayu>div{visibility:hidden!important}';document.head.append(st);const v=new MutationObserver(L=>{if(L.some(m=>(m.oldValue||'').includes('tapado')!==m.target.classList.contains('tapado')))invalidate()});for(const e of box.querySelectorAll('.pin'))v.observe(e,{attributes:true,attributeOldValue:true,attributeFilter:['class'],subtree:true})},0);
