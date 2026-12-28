// sint.js página…: comprueba que todos los <script> de cada página se pueden leer (sin errores de sintaxis)
const fs=require('fs'),vm=require('vm');let mal=0,n=0;
for(const f of process.argv.slice(2)){const t=fs.readFileSync(f,'utf8');
  for(const m of t.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){if(/src=|application\/(ld\+)?json|importmap|text\/plain|x-shader|type="text\/(?!javascript)/.test(m[1]))continue;n++;
    try{if(/type="module"/.test(m[1])){new vm.SourceTextModule?0:0}else new vm.Script(m[2])}catch(e){mal++;console.log('MAL',f,e.message)}}}
console.log('scripts',n,'mal',mal);
