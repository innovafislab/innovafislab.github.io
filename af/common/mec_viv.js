/* ================= teclas, pulsadores y conmutadores que responden ================= */
// Todo lo que en un aparato de verdad se puede pulsar, aquí también, sirva o no para la práctica.
// TEC.nueva(par, dir, rec): una tecla que cuelga de par y se hunde rec metros hacia dir; se construye en su cuerpo B. TEC.toca(q): se hunde y vuelve sola. TEC.paso(dt): true si alguna se mueve
const TEC=(()=>{const L=[];return {L,nueva(par,dir,rec){const g=new THREE.Group();par.add(g);const q={g,B:new Body(g),d:dir.clone().normalize().multiplyScalar(rec),t:0,u:0};L.push(q);return q},toca(q){q.t=.10;invalidate()},
 paso(dt){let m=false;for(const q of L){const o=q.t>0?1:0;q.t=Math.max(0,q.t-dt);if(q.u!==o){q.u=o>q.u?Math.min(1,q.u+dt/.03):Math.max(0,q.u-dt/.06);q.g.position.copy(q.d).multiplyScalar(q.u);m=true}if(q.t>0)m=true}return m}}})();
// El contador de la puerta fotoeléctrica. Su estado va en D[k], para que el doble clic lo pueda deshacer. m: 0, cuenta los cortes del haz; 1, lo que dura un corte; 2, de un corte al siguiente; 3, del primero al tercero (una oscilación completa)
// Al terminar una medida la deja puesta hasta que se pulsa «Retorno a cero». corta(e), abre(e): el haz se corta o se abre hace e segundos; fin(v): el valor exacto de la medida que acaba de terminar; der: el modo que pide la práctica
const contador=(k,der)=>{const n=()=>({m:der,n:0,v:0,on:0,k:0,f:0});D[k]=n();const C={der,get e(){return D[k]},get bien(){return D[k].m===der},
 cero(){const c=D[k];c.n=0;c.v=0;c.on=0;c.k=0;c.f=0},modo(i){D[k].m=i;C.cero()},nuevo(){D[k]=n()},
 corta(e=0){const c=D[k];if(c.m===0)c.n++;else if(c.f)return;else if(c.m===1){c.v=e;c.on=1}else if(!c.on){c.v=e;c.on=1;c.k=0}else if(++c.k>=(c.m===2?1:2)){c.v=Math.max(0,c.v-e);c.on=0;c.f=1}},
 abre(e=0){const c=D[k];if(c.m===1&&c.on){c.v=Math.max(0,c.v-e);c.on=0;c.f=1}},fin(v){const c=D[k];c.v=v;c.on=0;c.f=1},
 paso(dt){const c=D[k];if(c.on){c.v+=dt;return true}return false},get txt(){const c=D[k];return c.m===0?String(c.n%10000):Math.min(9.999,c.v).toFixed(3)}};return C};
// La hora, en la pantalla del cronómetro. tic(): pide un dibujo cada segundo, con un solo aviso pendiente; true si ha cambiado
const HORA=(()=>{let t=0,g=-1;return {tic(){const n=Date.now(),s=Math.floor(n/1000),c=s!==g;g=s;if(!t)t=setTimeout(()=>{t=0;invalidate()},1005-n%1000);return c},get txt(){const d=new Date(),z=q=>String(q).padStart(2,'0');return z(d.getHours())+':'+z(d.getMinutes())+','+z(d.getSeconds())}}})();
// Un mando que gira, en el plano z = 0 de su grupo fijo (O.g.parent), con z hacia fuera. Se arrastra alrededor o se toca un número de su escala. lee(), pon(v): su valor, de 0 a mx, entre −135° y 135°; r0, r1: la corona de la escala (m); red: a cuánto se redondea al tocar un número
const mandoV=(k,O,lee,pon,mx,o={})=>{const P=O.g.parent,I=new THREE.Matrix4(),n=()=>V3(0,0,1).transformDirection(P.matrixWorld),an=p=>{I.copy(P.matrixWorld).invert();const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]},va=a=>cl((a+135)/270*mx,0,mx),r0=o.r0??.0100,r1=o.r1??.0200,di=new THREE.Mesh(new THREE.CircleGeometry(r1,36),new THREE.MeshBasicMaterial({visible:false}));di.position.z=o.z??.0012;di.userData={k,pick:true,noFit:true,noFis:true};P.add(di);tag(O.b||O.B,k);
 KEYS[k]={grab(h){const p=planePt(n(),h.point);if(!p)return null;let a=an(p)[0],u=-135+270*lee()/mx;return {move(){const q=planePt(n(),h.point);if(!q)return;const b=an(q)[0],d=((b-a)%360+540)%360-180;a=b;u=cl(u+d,-135,135);pon(va(u))}}},tap(h){const [a,r]=an(h.point);if(r>r0&&Math.abs(a)<150){const q=o.red||mx/100;pon(Math.round(va(cl(a,-135,135))/q)*q)}},dbl:o.dbl}};
// El cronómetro, con sus tres pulsadores: MARCHA/PARO, PARCIAL/A CERO y MODO, que enseña la hora. auto(): [segundos, si está en marcha] según el experimento; en cuanto se toca, manda quien lo toca, hasta la siguiente medida (libre)
const cronoV=(O,k,auto)=>{const n=()=>({a:0,run:0,v:0,p:-1,h:0});D[k]=n();const C={get e(){return D[k]},libre(){const h=D[k].h;D[k]=n()},get v(){const c=D[k];return c.a?c.v:auto()[0]},get run(){const c=D[k];return c.a?!!c.run:!!auto()[1]},
 toca(i){SNM.abre();SNM.tecla();if(O.t)TEC.toca(O.t[i]);const c=D[k];if(i===2){c.h=c.h?0:1}else if(!c.h){const v=C.v,r=C.run;if(i===0){c.a=1;c.v=v;c.run=r?0:1;c.p=-1}else if(r)c.p=c.p<0?v:-1;else{c.a=1;c.run=0;c.v=0;c.p=-1}}sig()},
 paso(dt){const c=D[k];let m=false;if(c.a&&c.run){c.v+=dt;m=true}if(c.h&&HORA.tic())m=true;return m},
 get txt(){const c=D[k];if(c.h)return HORA.txt;return chrTxt(c.p>=0?c.p:C.v)}};return C};
/* ----- la luz, la primera vez ----- */
// Como en fai_cod.js: hasta que la luz está calculada por primera vez, lo que ya se mueve al abrir no la rehace. Si no, en un equipo lento la escena salía a oscuras hasta el final de la cuenta
{const m=BAKE.mueve,s=BAKE.step;let en=false;BAKE.mueve=()=>{if(BAKE.done||en)m()};BAKE.step=t=>{en=true;try{return s(t)}finally{en=false}}}
