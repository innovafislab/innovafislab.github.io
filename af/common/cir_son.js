/* ================= los toques de este bloque ================= */
// Las grabaciones las pone cada práctica en su mue.js (cir_mue.py): toques blandos, de dominio público. Aquí se les da nombre, para emo_viv.js y para las prácticas: p, dónde suena; f, fuerza; t, dentro de cuántos segundos; r, tono.
// boton, una tecla; bascula, un interruptor de red; dial, un selector que salta de posición; muesca, un mando pequeño; enchufa y saca, una clavija; tope, una pinza que muerde; relev, el relé de la entrada del osciloscopio
for(const k of['boton','bascula','dial','muesca','enchufa','saca','tope','relev'])SON[k]=(p,f=1,t=0,r=1)=>SON.golpe(k,{v:f,r,t,pos:p});
