/* ================= la ayuda: todos los mandos de los aparatos de Termodinámica ================= */
// Desde el 28 dic 2026 (el profesor: «deberíamos todos los botones de los aparatos estar explicados y saber su función cuál es»). Va detrás de tfe_ayu.js y de ayu_gen.js, que tiene los textos. Cada función apunta en L las partes del aparato a que la práctica no explica por su cuenta
const ayPt=(L,a,Q)=>{for(const id in Q)if(!L[id])L[id]=Object.assign({a},Q[id])},ayMm=(x0,x1,y0,y1,z0,z1,en,m)=>zCaja(x0/1000,x1/1000,y0/1000,y1/1000,z0/1000,z1/1000,en,m);
// polímetro de mano O (tfe_pol.js). k: con qué empiezan sus claves; us: [función que se usa, …los bornes que se usan (0 a 3)]; cab: las clavijas, si van en otro cuerpo; q: textos de la práctica, {clave: {t, d}}
function ayPoM(L,a,O,k,us,cab,q={}){const N=O.n===7,g=O.G,[f,...J]=us,Q={},b=(i,r)=>{const [x,y]=O.jx[i];return ayMm(x-r,x+r,y-r,y+r,-3,J.includes(i)?42:4,g)},p=[O.B].concat(cab||[]);
 (N?['p.rng','p.hz','p.rel','p.rtl','p.on','p.azl']:['p.on','p.ret','p.luz','p.cca']).forEach((c,i)=>{Q[k+'t'+i]=Object.assign({p:[k+'t'+i]},AYG(c),q['t'+i])});
 (N?['p.10A','p.bmT','p.COM','p.V']:['p.20A','p.mA','p.COM','p.V']).forEach((c,i)=>{Q[k+'b'+i]=Object.assign({p,z:b(i,N?8.6:7.8)},AYG(c,J.includes(i)?1:0),q['b'+i])});
 if(N)AYS(Q,a,k+'f',g,null,0,.0713,.0300,.0405,['Vm','OHM','FRE','TEM','uA','mAm','Am'].map((c,i)=>[c,-75+25*i]),25,f);
 else AYS(Q,a,k+'f',g,null,0,.0855,.0246,.0350,PBP.map((c,i)=>[{L:'IND',C:'CAP',D:'DIO','Ω':'OHM',V:'Vm',Hz:'FRE',A:'Az'}[c[1]],-156+12*i]),12,f,{Az:'p.Az',Vm:'p.Vz'});
 ayPt(L,a,Q)}
// cronómetro amarillo (tfe_uni.js): crd, cri y crm son las claves de sus tres pulsadores. g: su grupo, si los pulsadores van en la misma pieza que la caja
const ayCrM=(L,a,g)=>{const b=(s,k)=>g?{p:[g],s:s?zCaja(-.0140,.0140,-.0110,.0110,-.0091,.0091,g,MX(s*.0255,.0088,-.0246,0,-s*.886)):zCaja(-.0115,.0115,.0020,.0210,-.0425,-.0275,g),z:s?zCaja(-.0100,.0100,-.0060,.0060,-.0046,.0046,g,MX(s*.0255,.0088,-.0246,0,-s*.886)):zCaja(-.0072,.0072,.0050,.0136,-.0382,-.0322,g)}:{p:[k],s:AYB(AYK(k))};ayPt(L,a,{[a+'_m']:Object.assign(b(1,'crd'),AYG('c.mar')),[a+'_c']:Object.assign(b(-1,'cri'),AYG('c.cer')),[a+'_o']:Object.assign(b(0,'crm'),AYG('c.mod'))})};
// fuente universal (tfe_uni.js). g: su grupo; cab: sus clavijas; fus: la clave del disyuntor; ms: la del selector
function ayFuU(L,a,g,cab,fus='fus',ms='ms'){const F=FUN,z=(x,y,r,z1=.0070)=>zCil('z',F.zp-.0012,F.zp+z1,r,x,F.y0+y,g),p=[g].concat(cab||[]);
 ayPt(L,a,{[a+'_dc']:Object.assign({p,z:[F.jp,F.jn].map(q=>z(...q,.0092,.0600))},AYG('f.dc')),[a+'_ti']:Object.assign({p:[g],z:z(...F.jt,.0088)},AYG('f.ti',0)),
  [a+'_as']:Object.assign({p:[g],z:[F.a1,F.a2].map(y=>z(F.cx,y,.0078))},AYD('Salida de alterna','Alternating current output','Da la tensión alterna que elige el puente negro, con 5 A como máximo.','Gives the alternating voltage chosen with the black bridge, with 5 A at most.',0)),
  [a+'_di']:Object.assign({p:[g,fus],z:z(F.cx,F.fu,.0082,.0140)},AYD('Disyuntor','Circuit breaker','Protege la salida de alterna: si la corriente pasa de 5 A, salta y la corta. Se rearma al pulsarlo.','Protects the alternating current output: if the current goes over 5 A, it trips and cuts it off. Pressing it resets it.',0)),
  [a+'_le']:Object.assign({p:[g],z:z(F.cx,.1291,.0036)},AYG('f.led')),[a+'_li']:Object.assign({p:[g],z:z(F.kx[1],.1079,.0036)},AYG('f.lim'))})}
// termómetro de precisión (tfe_piezas.js). K: las claves de sus seis teclas, por filas; q: textos de la práctica
const ayTeP=(L,a,K,q={})=>{const Q={};['h.on','h.mm','h.ret','h.cer','h.cal','h.luz'].forEach((c,i)=>{Q[K[i]]=Object.assign({p:[K[i]]},AYG(c),q[i])});ayPt(L,a,Q)};
// osciloscopio digital (tfe_osc.js, cir_osc.js). of: una caja del frente, en milímetros; ot: las teclas con ese nombre; ya: lo que explica la práctica; u: 0, lo demás no se usa
const ayOsD=(L,a,of,ot,ya='',u=0)=>{const Q={};for(const c of['util','med','adq','cur','hor','mat','tme','for','cop','auto','run'])if(!ya.split(' ').includes(c))Q[a+'_'+c]=Object.assign({z:ot(c)},AYG('o.'+c,u));
 for(const i of[0,1])if(!ya.split(' ').includes('c'+i))Q[a+'_c'+i]=Object.assign({z:ot('c'+i)},AYD('Tecla del canal '+(i+1),'Channel '+(i+1)+' key','Abre el menú del canal '+(i+1)+': quitarlo o ponerlo, invertirlo y elegir cómo entra la señal.','Opens the menu of channel '+(i+1)+': switch it off or on, invert it and choose how the signal goes in.',u));
 Q[a+'_on']=Object.assign({z:of(14.8,34.8,7.3,19.3,-.0040,.0070)},AYG('o.on'));Q[a+'_cal']=Object.assign({z:of(290.6,298,3.4,20.4,-.0030,.0070)},AYG('o.cal'));ayPt(L,a,Q)};
