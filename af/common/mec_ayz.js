/* ================= piezas con nombre ================= */
// Un aparato suele ser un solo cuerpo, con todo unido en una malla por material. Aquí se apunta qué vértices son de cada parte, para que la ayuda sepa qué señala el puntero y por dónde va su contorno. No cambia nada de lo que se dibuja. Va delante de mec_piezas.js, mec_cal.js y mec_ele.js, que ya ponen nombre a las partes de sus aparatos; sin él, siguen funcionando igual
// AYZ.pon(n): lo que se añada desde ahora a cualquier cuerpo es la parte n ('' : ninguna); devuelve el nombre que había. AYZ.malla(me, n): una malla suelta, entera (una pantalla). AYZ.trozos(n): los de la parte n, [[malla, primer vértice, último + 1]…]. AYZ.nombres(): todos
const AYZ=(()=>{let on='';const P=new Map(),{add,done}=Body.prototype,mete=(n,q)=>(P.get(n)||P.set(n,[]).get(n)).push(q);
 Body.prototype.add=function(g,mt,m){add.call(this,g,mt,m);const L=this.m&&this.m.get(mt);if(L){const Z=this.az||(this.az=new Map());let q=Z.get(mt);if(!q)Z.set(mt,q=[]);q[L.length-1]=on}return this};
 Body.prototype.done=function(){const R=[],k=this.g.children.length;for(const [mt,L] of this.m){const q=this.az&&this.az.get(mt)||[];let o=0;R.push(L.map((g,i)=>[o,o+=g.attributes.position.count,q[i]||'']))}done.call(this);
  this.g.children.slice(k).forEach((me,i)=>{for(const [a,b,s] of R[i]||[])if(s)mete(s,[me,a,b])});this.az=null;return this};
 return {pon(n){const a=on;on=n;return a},malla(me,n){mete(n,[me,0,me.geometry.attributes.position.count]);return me},trozos:n=>P.get(n)||[],nombres:()=>[...P.keys()]}})();
