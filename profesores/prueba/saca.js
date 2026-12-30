// saca de sp.js las tarjetas (TARJ, FOT) con unos datos de mentira
const fs=require('fs');const s=fs.readFileSync(__dirname+'/../sp.js','utf8');const i0=s.indexOf('/* ---- las tarjetas de las prácticas ---- */'),i1=s.indexOf('/* ---- las vistas');let c=s.slice(i0,i1);
module.exports=(async()=>{const AF=Object.getPrototypeOf(async function(){}).constructor;
c=c.replace("lid=(await g(LI+'?$select=Id')).Id","lid='LID'");
const f=new AF('D','ensayo','I','B','S','LIG','SUBE','od','dl','g',c+'\n;return {TARJ,FOT,visor,ALB,MOVI}');
return f([['Lab A',[],3]],'',[{r:'Lab A',Id:1}],'https://x','/s/','?env=WebView','sube',{ver:'v',R:'r'},{ver:'v',R:'r',franja:''},async()=>({Id:'LID'}))})();
if(require.main===module)module.exports.then(r=>{console.log('TARJ',JSON.stringify(r.TARJ).length,'FOT',JSON.stringify(r.FOT).length,'paso',JSON.stringify(r.visor('','[$IFLFotos]').paso).length)}).catch(e=>{console.error(e);process.exit(1)});
