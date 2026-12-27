/* ================= la mesa en el laboratorio, en las prácticas de este bloque ================= */
// tablero() cambia el tablero por un rectángulo entero; aquí se le vuelve a abrir el hueco (SCN.hole). Mismas opciones que sala()
// paredA(o): la mesa, contra la pared de azulejo blanco del motor, como en Electromagnetismo, con el laboratorio (lab3d.js) a los lados y por detrás. El tablero, el canto y el mueble, los de fis_sala2.js; mismas opciones que tablero()
const paredA=o=>{tablero(Object.assign({br:.43,pared:1},o));LAB3.baldosa()};
// salaH(o): la mesa, en medio del laboratorio. En los recuadros, el fondo liso es el mismo que el agua supone fuera de la imagen: si no, un recuadro con agua sale partido en dos tonos
const salaH=o=>{const u=LAB3.pon({lado:o.az||0,dx:o.dx,pre:'uniform vec3 uCB;',liso:'uCB'}),H=SCN.hole;FON.material.uniforms.uCB=WET.u.uCB;LAB3.vidrio(TONS);tablero(o);
 let T=null,L=null;BANCO.traverse(q=>{const c=q.isMesh&&q.material.userData.o;if(!c)return;if(c.id==='orilla')L=q;else if(c.plane==='t')T=q});
 if(L){L.renderOrder=-10;SC.add(L);RF.hide.push(L)} // la orilla del tablero se dibuja antes que lo demás que es transparente: si no, borra lo impreso en un vidrio que tenga delante
 if(!H||!CORTO)return u;const b=T.geometry;b.computeBoundingBox();const {min:a,max:c}=b.boundingBox,X=[a.x,H[0],H[1],c.x],Z=[a.z,H[2],H[3],c.z],P=[],N=[],I=[];for(const z of Z)for(const x of X){P.push(x,0,z);N.push(0,1,0)}for(let j=0;j<3;j++)for(let i=0;i<3;i++){if(i===1&&j===1)continue;const k=j*4+i;I.push(k,k+4,k+1,k+1,k+4,k+5)}b.dispose();T.geometry=geo(P,N,I);return u};
// limpiaF(): los defectos de las superficies, con mesura, como limpio() (fis_real.js), pero también en las prácticas que no llevan soportes (phy.js); y las varillas, de acero claro, sin el tono tostado
const limpiaF=()=>{for(const m of MATS){const o=m.userData.o||{},u=m.userData.u;if(!u||o.plane||/^(canto|mueble)$/.test(o.id||''))continue;const g=u.uGr.value,c=m.color,L=.2126*c.r+.7152*c.g+.0722*c.b,me=m.metalness>.5;g.z=Math.min(g.z,me?.03:.05);g.w=Math.min(g.w,.06);u.uDs.value=Math.min(u.uDs.value,L<.06?.010:.022);if(o.wear)o.wear=me?0:Math.min(o.wear,.06)}
 if(typeof MP!=='undefined'&&MP.cro){MP.cro.color.copy(lin('#bcc0c3'));MP.cro.roughness=.135}};
