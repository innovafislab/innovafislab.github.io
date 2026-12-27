/* ================= lo que hay alrededor de la mesa en las prácticas con la luz del motor: el laboratorio y, en algunas, una pared de baldosa blanca ================= */
// Va en mods detrás de lab3d.js, que lo dibuja; con el motor de Cuántica, además detrás de cua_motor.js. Según lo que haya en SCN:
// lab: la mesa está en medio del laboratorio. {az: hacia qué lado de él se mira de frente, en grados o con su letra; dx: cuánto se corre de lado (lab3d.js)}
// bald: la mesa va contra una pared de baldosa blanca, la del motor 2 (azulejo(), en eng.js), con la sombra del montaje, y tiene el laboratorio a los lados y por detrás. {k: su claridad, casi la del motor, que es la de Electromagnetismo; vi: sobre un fondo tan claro el vidrio se distingue por los bordes: cuánto conservan de su claridad (1, como estaban)}
// Ninguna de las dos: lo mismo, con la pared, el vidrio y el mueble tal como los pone el motor. Con el de Cuántica, la baldosa es la de cua_pared.js, detrás de este en mods
{const W=SCN.bald&&Object.assign({k:[.93,.925,.905],vi:.68},SCN.bald),f=v=>v.toFixed(4),f3=a=>'vec3('+a.map(f).join(',')+')',liso=f3(dk()?[.604,.631,.659]:[.914,.922,.918]),CU=typeof CUSA==='object';
 if(CU){CUSA.a[0]=LAB3.x[0];CUSA.b[0]=LAB3.x[1];[CUSA.a[1],CUSA.b[1]]=LAB3.y;LAB3.pon({pared:TBL.z0-.095,liso})}
 else if(SCN.lab){LAB3.pon({lado:SCN.lab.az||0,dx:SCN.lab.dx,liso});LAB3.vidrio(TONS)}
 // la junta, algo más marcada que en el motor, para que se lea como baldosa también de lejos
 // GP: lo que la separa de la mesa (11 cm; en Joule-Thomson, 46). La luz que le devuelve el tablero, según el ángulo con que lo ve cada punto, y la sombra que la mesa le echa por debajo, más suave cuanto más separada está: el motor las da por pegadas, y en Joule-Thomson se veía un escalón a la altura de la mesa
 else if(W){const GP=TBL.z0-ROOM.a[2];LAB3.baldosa({k:f3(W.k),liso,cam:[['+.0009*t','+.0012*t'],['(1.-.38*k)','(1.-.74*k)'],['(1.5708-1.5708*P.y*inversesqrt(P.y*P.y+.55));else{','(1.5708*P.y*(inversesqrt(P.y*P.y+'+f(GP*GP)+')-inversesqrt(P.y*P.y+'+f((GP+.742)**2)+')));{'],['*6.25+.625','*'+f(.69/GP)+'+.625'],['smoothstep(-.20,.015,P.y))*.75','smoothstep('+f(-.10-.95*GP)+','+f(.5*GP-.04)+',P.y))*'+f(.84-.8*GP)]]});
  uEN.uFb.value=W.k[1];glassMat=(g=>(o={})=>g(o.vl?o:Object.assign({},o,{col:new THREE.Color(o.col||'#b9cfc9').multiplyScalar(W.vi)})))(glassMat)}
 else LAB3.baldosa();
 // el mueble de debajo de la mesa, del color de los demás; con el motor 2, además, sus cajones con tirador (fai_mueble.js, delante de este en mods)
 if(SCN.lab&&!CU||W){const CAJ=typeof cajones==='function';if(CAJ)cajones();
  BANCO.traverse(q=>{const m=q.isMesh&&q.material,o=m&&m.userData.o;if(!o||o.id!=='mueble')return;m.color.copy(lin('#a69f93'));if(CAJ)o.frag=o.frag.replace('vec3(.40,.41,.42)','vec3(.27,.28,.29)').replace('vec3(.46,.47,.48)','vec3(.22,.225,.23)')})}} // el larguero y los tiradores, de un aluminio menos claro: con la luz de estas prácticas salían blancos
