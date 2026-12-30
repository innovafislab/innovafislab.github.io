const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const NV=+process.argv[2]||0,W=+process.argv[3]||1875,H=+process.argv[4]||930,DPR=+process.argv[5]||1,out=process.argv[6]||'v';
const r=await require('./saca.js');const v=r.visor('','[$IFLFotos]');
const J=process.env.FOT?r.FOT:r.TARJ;
const FOTOS={11:'h',12:'h',13:'h',21:'v',22:'v',23:'v',31:'h',41:'h',42:'v',51:'h',52:'h',53:'h',54:'h',55:'h',56:'h',61:'a'};
const filas=[['Péndulos acoplados: modos normales y batidos','21;22;23'],['Experimento de Franck-Hertz: mercurio y neón','11;12;13'],['Rueda de Maxwell','31'],['Caída libre','41;42'],['Leyes de Newton','51;52;53;54;55;56'],['Borrador cuántico','61;11'],['Momento de inercia y conservación de la energía mecánica','41;42'],['Sin foto','']].map(([n,f],i)=>({ID:String(80+i),FSObjType:'1',IFLPractica:n,IFLFotos:f,IFLDocs:'',IFLOtros:'',IFLFicha:'https://x',ItemChildCount:String(f?f.split(';').length:0),FileRef:'/a',FileLeafRef:n}));
if(process.env.FOT){filas.length=0;for(const k of [11,21,61,31,99])filas.push({ID:String(k),FSObjType:'0',IFLPractica:'Experimento de Franck-Hertz: mercurio y neón',IFLFotos:'',File_x0020_Type:k==99?'docx':'jpg',FileLeafRef:'IMG_'+k+(k==99?'.docx':'.jpg'),FileRef:'/s/IMG_'+k})}
const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:DPR});const pide=[];
await p.route('https://x/**',x=>{const m=x.request().url().match(/items\/(\d+)\/.*\/(c\d+x\d+)\//);if(!m||m[1]==='99')return x.abort();pide.push(m[1]+' '+m[2]);return x.fulfill({path:`/tmp/w/vis/im/${FOTOS[m[1]]}-${m[1]}-${m[2]}.jpg`})});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.setContent('<!doctype html><body style="margin:0;font:14px Segoe UI,Inter,sans-serif"><div style="padding:12px 23px;font-size:25px;font-weight:700">Lab A</div><div id="g" style="display:flex;flex-wrap:wrap"></div><div style="height:1500px"></div></body>');
await p.evaluate(c=>{window.COLUMNAS=c},{IFLVisor:v.paso});await p.addScriptTag({path:__dirname+'/emu.js'});await p.evaluate(([F,f])=>pagina(F,f),[J,filas]);
await p.waitForTimeout(500);const st=()=>p.evaluate(()=>[TT.length,ERR.slice(0,4),[...QUITADOS],window.FALTAN?[...FALTAN]:0,TT.map(s=>{const r=s.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(' ')}).slice(-1)[0]]);
const foto=async n=>{await p.waitForTimeout(600);await p.screenshot({path:`${process.env.SAL||'/tmp'}/${out}${n}.png`})};
module.exports={p,b,st,foto,pide,filas,W,H};
await require(process.argv[7]||'./pasos.js')(module.exports);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
