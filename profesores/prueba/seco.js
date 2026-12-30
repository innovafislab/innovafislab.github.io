// ejecuta el guion entero contra un SharePoint de mentira, en memoria
const fs=require('fs');const src=fs.readFileSync(__dirname+'/../guion.js','utf8');const i=src.lastIndexOf('})([')+3;const D=JSON.parse(src.slice(i,src.lastIndexOf(']')+1).replace(/\)\s*;?\s*$/,''));
const S='/sites/gr_doc.innova-fis-lab/',R=S+'Documentos compartidos',T=R+'/General/Fotos de prácticas/';let id=80;const IT=[];
D.forEach(([b,ps],i)=>{IT.push({Id:++id,FileRef:T+b,FSObjType:1,IFLBloque:b,IFLOrden:(i+1)*100});ps.forEach(([n,f,c],k)=>{const v={IFLBloque:b,IFLPractica:n==='Resistencia interna'?'Resistencia interna de una pila':n,IFLOrden:(i+1)*100+k+1,IFLFicha:f};const F=++id,A=++id,B=++id;IT.push({Id:F,FileRef:T+b+'/'+c,FSObjType:1,IFLFotos:A+';'+B,...v},{Id:A,FileRef:T+b+'/'+c+'/1.jpg',FSObjType:0,...v},{Id:B,FileRef:T+b+'/'+c+'/2.jpg',FSObjType:0,...v})})});
const POST=[],GET=[];const dec=decodeURIComponent;const VIS=['Mosaico','Fotos de una práctica','Álbum en el móvil','Mosaico en el móvil','Laboratorios','Tarjetas','Tarjetas en el móvil'];
global.location={href:'x'};global.document={};global.alert=()=>0;
global.fetch=async(u,o={})=>{const q=dec(u).replace('https://urjc.sharepoint.com/sites/gr_doc.innova-fis-lab','');const m=(o.method||'GET');let r={};
 if(q.includes('contextinfo'))r={FormDigestValue:'x'};
 else if(m==='GET'){GET.push(q);
  if(/fields\?\$select=InternalName/.test(q))r={value:['IFLBloque','IFLPractica','IFLOrden','IFLFicha','IFLFotos','IFLDocs','IFLOtros'].map(InternalName=>({InternalName}))};
  else if(q.includes("('Documentos')/items"))r={value:IT.map(x=>({...x}))};
  else if(/EventReceivers/.test(q))r={value:[{ReceiverName:'LocationBasedX'}]};
  else if(/contenttypes\?/.test(q))r={value:[{StringId:'0x0101AA'}]};else if(/fieldlinks/.test(q))r={value:[]};
  else if(/ViewFields/.test(q))r={Items:[]};
  else if(/\/views\?/.test(q))r={value:VIS.map((t,i)=>({Id:'v'+i,Title:t,DefaultView:i===0}))};
  else if(/Páginas del sitio'\)\/items/.test(q)){const L=[];const pg=(f,t)=>L.push({Id:++id,FileRef:S+'SitePages/'+f,Title:t});global.PG=pg;r={value:L}}
  else if(/items/.test(q))r={value:[]};
  else r={Id:'L'+q.length,value:[]};
 }else{POST.push([q,o.body]);r={Id:++id,ListItemAllFields:{Id:++id},value:[]}}
 return {ok:true,status:200,headers:{get:()=>null},json:async()=>r,text:async()=>JSON.stringify(r)}};
(async()=>{const r=await eval(src);console.log('termina:',JSON.stringify(r).slice(0,300));const f=x=>POST.filter(([q])=>x.test(q));
 console.log('columna nueva',f(/createfieldasxml/).map(x=>x[1].slice(0,260)));
 console.log('diseño del visor',f(/getbyinternalnameortitle\('IFLVisor/).map(x=>[x[0].slice(-60),x[1].length,JSON.parse(JSON.parse(x[1]).CustomFormatter).elmType]));
 console.log('práctica cambiada',f(/ValidateUpdateListItem/).filter(x=>/Resistencia interna"/.test(x[1])).length);
 console.log('vistas',f(/views\('/).filter(x=>/CustomFormatter/.test(x[1]||'')).map(x=>[x[0].slice(-30),x[1].length]));console.log('campos IFLVisor',f(/addviewfield\('IFLVisor'\)/).length,'· peticiones',POST.length)})().catch(e=>{console.error('FALLA',e.message);process.exit(1)});
