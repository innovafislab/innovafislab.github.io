/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// Con todo quieto no se oye nada. Saltan el interruptor del foco y el selector del polímetro, y suenan las teclas del fotómetro y el sensor al dejarlo en la mesa. Son grabaciones
const pSe=()=>LXO.S.g.position;
function sonar(dt){if(cam('on',S.on))SON.golpe('bascula',{v:.36,pos:()=>SWI.g.position});
 if(cam('pos',S.pos))SON.golpe('dial',{v:.30,pos:()=>POL.g.position});
 for(const [k,t] of Object.entries(LXO.T))if(cam('t'+k,t.t>0)&&t.t>0)SON.golpe('boton',{v:.20,r:1.08,pos:()=>LXO.g.position});
 const f=cam('f',!!AN);if(f){if(AN)SON.golpe('capsula',{v:.06,r:1.3,pos:pSe});else SON.golpe('capsula',{v:.18,pos:pSe})}}
//@@FILE ../common/met_voz.js
