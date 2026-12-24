// node --expose-internals cierra.js <página montada> <plantilla> <salida>
// app-amp-campo-magnetico.html es, a la vez, esta práctica y la plantilla de la que build.py saca la cabecera, el diálogo y la cola de todas las demás: toma sus líneas 1–144, 187–193 y 1244–1304 y exige que tenga 1304.
// Aquí se deja la página nueva con ese mismo reparto: las tres zonas, idénticas; lo que va entre ellas, juntando líneas. Al juntar no cambia nada más: los comentarios de línea pasan a ser de bloque y se escriben los puntos y coma que ponía el salto. Se comprueba que el programa, leído otra vez, es el mismo.
const fs=require('fs'),acorn=require('internal/deps/acorn/acorn/dist/acorn'),[,,E,P,O]=process.argv,lee=f=>fs.readFileSync(f,'utf8').replace(/\n+$/,'').split('\n'),mal=t=>{console.error('CIERRA: '+t);process.exit(1)};
const N=1304,A=lee(E),B=lee(P);if(B.length!==N)mal('la plantilla tiene '+B.length+' líneas');
const TI=/^<title>.*<\/title>$/;for(let i=0;i<144;i++)if(A[i]!==B[i]&&!(TI.test(A[i])&&TI.test(B[i])))mal('la cabecera no coincide en la línea '+(i+1));
const d=A.indexOf(B[186]),c0=A.length-61;if(d<0)mal('no encuentro el diálogo');for(let i=0;i<7;i++)if(A[d+i]!==B[186+i])mal('línea '+(187+i));for(let i=0;i<61;i++)if(A[c0+i]!==B[1243+i])mal('la cola no coincide en la línea '+(1244+i));
// junta las líneas de L hasta que quedan n, empezando por las más cortas; no[i]: tras la línea i no se puede juntar
const junta=(L,n,no=new Set())=>{const V=L.map((t,i)=>({t,i,no:no.has(i),cab:/^\/\* [=-]{5}/.test(t.trim())}));while(V.length>n){let b=-1,m=1e9;for(let i=0;i<V.length-1;i++){if(V[i].no)continue;const l=V[i].t.length+V[i+1].t.length+(V[i+1].cab?6000:0);if(l<m){m=l;b=i}}if(b<0)mal('no quedan líneas que juntar');const q=V[b+1];V[b]={t:V[b].t.replace(/\s+$/,'')+' '+q.t.replace(/^\s+/,''),i:q.i,no:q.no,cab:V[b].cab};V.splice(b+1,1)}if(V.length<n)mal('sobran huecos: '+V.length+' de '+n);return V.map(v=>v.t)};
const html=junta(A.slice(144,d),42);
// el programa entero, de <script> a </script>
const s0=d+2,s1=A.findIndex((l,i)=>i>s0&&/^<\/script>/.test(l)),pref=A.slice(s0,s1).join('\n'),of=[0];for(let i=s0;i<s1;i++)of.push(of[of.length-1]+A[i].length+1);const z0=of[d+7-s0],z1=of[c0-s0];
const arbol=t=>JSON.stringify(acorn.parse(t,{ecmaVersion:'latest',sourceType:'script'}),(k,v)=>k==='start'||k==='end'?undefined:typeof v==='bigint'?String(v):v);
const C=[],PC=[],TP=[];acorn.parse(pref,{ecmaVersion:'latest',sourceType:'script',onComment:(bl,t,a,b)=>{if(!bl&&a>=z0&&a<z1)C.push([a,b,'/*'+t.replace(/\*\//g,'* /')+' */'])},onInsertedSemicolon:p=>{if(p>=z0&&p<z1)PC.push([p,p,';'])},onToken:t=>{if(t.type.label==='template')TP.push([t.start,t.end])}});
const X=[...C,...PC].sort((a,b)=>a[0]-b[0]);let js='',k=z0;const mapa=[];for(const [a,b,t] of X){js+=pref.slice(k,a)+t;k=b}js+=pref.slice(k,z1);js=js.replace(/\n$/,'');
// los saltos que caen dentro de un texto entre acentos graves (sombreadores) no se tocan
const L=js.split('\n'),no=new Set();{const ini=pref.slice(0,z0),fin=pref.slice(z1),t=ini+js+'\n'+fin,T=[];acorn.parse(t,{ecmaVersion:'latest',sourceType:'script',onToken:q=>{if(q.type.label==='template')T.push([q.start,q.end])}});let p=ini.length,j=0;for(let i=0;i<L.length;i++){p+=L[i].length;while(j<T.length&&T[j][1]<=p)j++;if(j<T.length&&T[j][0]<=p&&p<T[j][1])no.add(i);p++}}
const J=junta(L,1050,no),S=[...B.slice(0,144),...html,...B.slice(186,193),...J,...B.slice(1243)];if(S.length!==N)mal('salen '+S.length+' líneas');
const nuevo=S.slice(188,S.findIndex((l,i)=>i>190&&/^<\/script>/.test(l))).join('\n');if(arbol(nuevo)!==arbol(pref))mal('el programa ha cambiado al juntar líneas');
fs.writeFileSync(O,S.join('\n')+(fs.readFileSync(P,'utf8').endsWith('\n')?'\n':''));console.log(O,fs.statSync(O).size,'bytes,',S.length,'líneas; programa de',L.length,'líneas en 1050, la más larga de',Math.max(...J.map(l=>l.length)),'signos');
