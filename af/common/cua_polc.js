/* ================= los polímetros de colores (tfe_polc.js), en las prácticas de Cuántica ================= */
// Va en mods detrás de tfe_polc.js. Los colores, ajustados a esta película para que en pantalla queden como en Electromagnetismo: [funda, su roce, frente, selector]; y sin roces claros en el canto, que de cerca se veían como puntos sueltos
Object.assign(POCO,{am: ['#dc7a15','#efcf88','#d6ba90','#e9891c'], ve: ['#306040','#8fc0a5','#afd7b9','#285c3d'], na: ['#c14723','#eeb394','#dab299','#c75527']});
polim=(f=>(r,id,o={})=>{poMt(o.col).fun.userData.o.wear=0;return f(r,id,o)})(polim);
// En Stefan-Boltzmann: su selector es más estrecho que el de los que había, de 8 mm, y la mano cierra un poco más los dedos al girarlo. En la práctica de Termodinámica (tfe-stefan) esto mismo está en su cambio.js
if(typeof manoEn==='function')manoEn=(f=>(W,g,ab=0,...q)=>f(W,g,g[0]==='dic'?ab*1.34-.34:ab,...q))(manoEn);
