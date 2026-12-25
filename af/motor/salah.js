/* ================= la sala de Física (fis_sala.js), en las prácticas de este bloque ================= */
// sala() cambia el tablero por un rectángulo entero; aquí se le vuelve a abrir el hueco (SCN.hole). Mismas opciones que sala()
const salaH=o=>{const u=sala(o),H=SCN.hole;let T=null,L=null;BANCO.traverse(q=>{const c=q.isMesh&&q.material.userData.o;if(!c)return;if(c.id==='orilla')L=q;else if(c.plane==='t')T=q});if(L){L.renderOrder=-10;SC.add(L)} // la orilla del tablero se dibuja antes que lo demás que es transparente: si no, borra lo impreso en un vidrio que tenga delante
 if(!H||!CORTO)return u;const b=T.geometry;b.computeBoundingBox();const {min:a,max:c}=b.boundingBox,X=[a.x,H[0],H[1],c.x],Z=[a.z,H[2],H[3],c.z],P=[],N=[],I=[];for(const z of Z)for(const x of X){P.push(x,0,z);N.push(0,1,0)}for(let j=0;j<3;j++)for(let i=0;i<3;i++){if(i===1&&j===1)continue;const k=j*4+i;I.push(k,k+4,k+1,k+1,k+4,k+5)}b.dispose();T.geometry=geo(P,N,I);return u};
// limpiaF(): como limpio() (fis_real.js), y las varillas, de acero claro, sin el tono tostado
const limpiaF=()=>{limpio();if(typeof MP!=='undefined'&&MP.cro)MP.cro.color.copy(lin('#bcc0c3'))};
