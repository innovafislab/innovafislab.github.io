// imitación mínima del formato de SharePoint: expresiones, forEach, tarjetas encadenadas y referencias a columnas (una pasada, como en SharePoint)
const VALEN=new Set('background-color fill background-image border border-bottom border-top border-left border-right border-radius border-color border-style border-width box-shadow box-sizing overflow overflow-x overflow-y opacity cursor height max-height max-width min-height min-width width flex-grow flex-shrink flex-flow flex-direction flex-wrap flex justify-content align-items align-self font font-family font-size font-style font-weight margin margin-bottom margin-left margin-right margin-top padding padding-bottom padding-left padding-right padding-top bottom clear clip display float left position right top visibility z-index color direction letter-spacing line-height text-align text-decoration text-overflow text-shadow text-transform unicode-bidi vertical-align white-space word-spacing word-break word-wrap transform object-fit object-position outline'.split(' '));
window.QUITADOS=new Set;window.ERR=[];
const COL=window.COLUMNAS;
const resuelve=j=>JSON.parse(JSON.stringify(j).replace(/\{"columnFormatterReference":"\[\$(\w+)\]"\}/g,(m,c)=>JSON.stringify(COL[c])));
function ev(x,c){x=x.replace(/^=/,'');const L=[];let s=x.replace(/'[^']*'/g,m=>{L.push(m);return '\u0001'+(L.length-1)+'\u0002'});if(/!(?!=)/.test(s)){ERR.push('«!» no vale: '+x.slice(0,80));throw Error('«!» no vale en SharePoint: '+x.slice(0,80))}
 s=s.replace(/\[\$([\w.]+)\]/g,(m,n)=>'V("'+n+'")').replace(/@currentWeb/g,'WEB').replace(/@window\.innerWidth/g,'innerWidth').replace(/@group\.fieldData\.displayValue/g,'"Lab A"').replace(/\bif\(/g,'IF(').replace(/\btoString\(/g,'STR(').replace(/\u0001(\d+)\u0002/g,(m,i)=>JSON.stringify(L[+i].slice(1,-1)));
 const F={V:n=>{if(!(n in c.v)){if(!window.FALTAN)window.FALTAN=new Set;FALTAN.add(n);return ''}return c.v[n]},WEB:'https://x',IF:(a,b,d)=>a?b:d,STR:String,indexOf:(a,b)=>String(a).indexOf(b),lastIndexOf:(a,b)=>String(a).lastIndexOf(b),substring:(a,b,d)=>String(a).substring(b,d),length:a=>Array.isArray(a)?a.length:(a===''?0:1),split:(a,b)=>String(a).split(b),replaceAll:(a,b,d)=>String(a).split(b).join(d),replace:(a,b,d)=>String(a).replace(b,d),startsWith:(a,b)=>String(a).startsWith(b),endsWith:(a,b)=>String(a).endsWith(b),toLowerCase:a=>String(a).toLowerCase(),loopIndex:n=>c.v[n+'.index']};
 try{return new Function(...Object.keys(F),'return ('+s+')')(...Object.values(F))}catch(e){ERR.push(e.message+' :: '+x.slice(0,300));return ''}}
const val=(x,c)=>typeof x!=='string'?x:x[0]==='='?ev(x,c):/^\[\$[\w.]+\]$/.test(x)||x[0]==='@'?ev(x,c):x;
const NS='http://www.w3.org/2000/svg';
function pinta(f,c){if(f.forEach&&!f.__h){const m=f.forEach.match(/^\s*(\S+)\s+in\s+(.+)$/);const L=ev(m[2],c);return [].concat(...L.map((v,i)=>pinta(Object.assign({},f,{__h:1}),{v:Object.assign({},c.v,{[m[1]]:v,[m[1]+'.index']:i})})))}
 const e=document.createElement(f.elmType);for(const [k,v] of Object.entries(f.style||{})){const r=String(val(v,c));if(/calc\(/.test(r))ERR.push('calc');if(k==='display'&&r==='none'){return []}if(!VALEN.has(k)){QUITADOS.add(k);continue}e.style.setProperty(k,r)}
 for(const [k,v] of Object.entries(f.attributes||{})){const r=val(v,c);if(k==='iconName')e.dataset.icono=r;else e.setAttribute(k==='class'?'class':k,r)}
 if(f.txtContent!==undefined)e.textContent=val(f.txtContent,c);
 if(f.customCardProps){e.dataset.customCardPath='1';e.tabIndex=0;e.__card={p:f.customCardProps,c}}
 if(f.customRowAction)e.dataset.actionname=f.customRowAction.action;
 for(const h of f.children||[])for(const k of pinta(h,c))e.appendChild(k);return [e]}
// tarjetas
let nivel=0,fila=null,oye=false;const T=[];
const cierra=d=>{while(T.length>d)T.pop().remove()};
function clic(ev,fi){const t=ev.target.closest('[data-custom-card-path]');if(!t)return;const o=ev.target;if(fi!==fila){fila=fi;cierra(0);nivel=0;ev.stopPropagation()}
 if(!oye){document.addEventListener('click',fuera);oye=true;ev.stopPropagation()}
 const g=nivel++;const K=o.__card;const s=document.createElement('div');s.className='fui-PopoverSurface';s.style.cssText='position:absolute;left:0;top:0;margin:0;border:1px solid transparent;box-sizing:border-box;border-radius:4px;background:#fff;box-shadow:0 8px 16px rgba(0,0,0,.24);z-index:'+(1000+g);
 const m=document.createElement('div');m.style.cssText='overflow-x:hidden;overflow-y:auto;position:relative;width:100%';const w=document.createElement('div');w.className='customCard_1';w.style.display='flex';const cf=document.createElement('cf-view');
 if(K)for(const k of pinta(resuelve(K.p.formatter),K.c))cf.appendChild(k);w.appendChild(cf);m.appendChild(w);s.appendChild(m);
 w.addEventListener('click',()=>{cierra(g+1);nivel=g+1},true);w.addEventListener('click',e=>clic(e,fi));s.addEventListener('click',e=>e.stopPropagation());
 document.body.appendChild(s);T.length=g;T.push(s);const r=o.getBoundingClientRect(),W=s.offsetWidth;const x=Math.max(0,Math.min(r.left,innerWidth-W));s.style.transform='translate3d('+x+'px,'+(r.bottom+8)+'px,0)';
 s.animate([{opacity:0,transform:s.style.transform+' translateY(-10px)'},{opacity:1,transform:s.style.transform}],{duration:400,easing:'cubic-bezier(.1,.9,.2,1)'})}
function fuera(e){if(!e.target.closest('[class^="customCard"]')){cierra(0);nivel=0;document.removeEventListener('click',fuera);oye=false}}
window.TT=T;
window.pagina=(F,filas)=>{const g=document.getElementById('g');filas.forEach((v,i)=>{const d=document.createElement('div');d.draggable=true;d.style.cssText='position:relative;width:'+F.tileProps.width+'px;flex:1 0 '+F.tileProps.width+'px;max-width:290px;height:'+F.tileProps.height+'px';for(const k of pinta(F.tileProps.formatter,{v}))d.appendChild(k);d.addEventListener('click',e=>clic(e,v.ID));g.appendChild(d)})};
