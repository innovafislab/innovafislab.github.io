/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye, con grabaciones: el chasquido de cada interruptor de la caja; las teclas; las muescas de los mandos de escala del osciloscopio y, al cambiar los voltios, el relé que cambia la entrada. Un mando sin muescas no hace ruido, y los aparatos encendidos, tampoco
//@@FILE mue.js
const pOs=()=>OSC.g.position;
function sonar(){const r=cam('r',S.r.join(''));if(r){let n=0;for(let i=0;i<28;i++)if(+r[0][i]!==S.r[i])SON.golpe('muesca',{v:.30,r:.92+.12*Math.random(),pos:CAJ.sitio(i),t:.036*n++})}
 if(cam('td',S.td))SON.golpe('dial',{v:.26,pos:pOs});if(cam('vd',S.vd)){SON.golpe('dial',{v:.26,r:1.06,pos:pOs});SON.golpe('rele',{v:.26,r:.95,pos:pOs,t:.055})}}
// lo que pide emo_viv.js: una tecla y una muesca de un mando
Object.assign(SON,{boton(p,f=1){SON.golpe('boton',{v:.24*f,pos:p})},muesca(p,f=1){SON.golpe('dial',{v:.20*f,r:1.1,pos:p})}});
//@@FILE met_voz.js
