// repetidas.js página.html… : funciones con el mismo nombre declaradas dos veces en el mismo ámbito (la segunda pisa a la primera sin avisar)
const fs=require('fs');let P;for(const n of['acorn','esprima','typescript'])try{P=[n,require('/opt/npm-tools/node_modules/'+n)];break}catch(e){}
if(!P){console.log('sin analizador');process.exit(1)}
const ts=P[0]==='typescript'?P[1]:null;let mal=0;
for(const f of process.argv.slice(2)){const h=fs.readFileSync(f,'utf8');let m;const R=/<script(?![^>]*src=)([^>]*)>([\s\S]*?)<\/script>/g;while((m=R.exec(h))){if(/json|template|x-shader|math/.test(m[1]))continue;const c=m[2];if(c.length<200)continue;
 const visto=(L,donde)=>{const D={};for(const n of L){(D[n]=D[n]||0);D[n]++}for(const n in D)if(D[n]>1){mal++;console.log(f.split('/').pop(),n,'×'+D[n],donde)}};
 if(ts){const s=ts.createSourceFile('a.js',c,ts.ScriptTarget.Latest,false);const rec=(n,d)=>{const L=[];const hij=n.statements||(n.body&&n.body.statements)||null;if(hij)for(const q of hij)if(q.kind===ts.SyntaxKind.FunctionDeclaration&&q.name)L.push(q.name.text);if(L.length)visto(L,'nivel '+d);ts.forEachChild(n,q=>rec(q,d+1))};rec(s,0)}
 else{const a=P[1].parse?P[1].parse(c,{ecmaVersion:'latest'}):P[1].parseScript(c);const rec=(n,d)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(q=>rec(q,d));return}if(!n.type)return;const b=n.type==='Program'||n.type==='BlockStatement'?n.body:null;if(b){const L=b.filter(q=>q.type==='FunctionDeclaration').map(q=>q.id.name);if(L.length)visto(L,'nivel '+d)}for(const k in n)if(k!=='type')rec(n[k],d+1)};rec(a,0)}}}
console.log(mal?mal+' repetidas':'ninguna repetida');
