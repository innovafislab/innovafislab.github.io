/* ================= lo que se toca, en las prácticas de este bloque ================= */
// Va detrás de emo_viv.js. tecla(B, n): el panel pulsa la tecla n del aparato B, que se hunde, suena y hace lo suyo; con solo, se hunde y suena, porque lo suyo ya lo ha hecho el panel
const tecla=(B,n,solo)=>{const i=PVIV.findIndex(v=>v.B===B&&v.n===n);if(i<0)return;if(!solo){KEYS['viv'+i].tap();return}const v=PVIV[i];SON.boton(hacia(v.me.matrixWorld,0,0,0),.7);v.t0=.09;vivPon(B,n,1)};
/* ----- el doble clic solo acerca la vista: sus dos toques se deshacen, cada pieza vuelve a su sitio y se recorre el tiempo que ha pasado ----- */
// el generador se enciende y se apaga con el mismo toque: para deshacerlo hay que saber cómo estaba
const D={toJSON:()=>({ge:typeof GE==='object'&&GE.off?1:0})};for(const k in KEYS)if(KEYS[k].tap&&KEYS[k].dbl)KEYS[k].des=1;
deshaz=d=>{vivDes(d);if(typeof GE==='object')GE.off=!!JSON.parse(d.D).ge;Object.assign(S,JSON.parse(d.S));applyState();Object.assign(S,JSON.parse(d.S));for(let r=RELOJ-d.r;r>1e-6;r-=.02)paso(Math.min(.02,r));mcSync();invalidate()};
