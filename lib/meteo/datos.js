/* Tratamiento de datos del laboratorio de Meteorología y Clima.
 * Cada tabla conserva las lecturas originales. Solo se redondea al presentar. */
(() => {
  'use strict';
  const en = document.documentElement.lang === 'en';
  const tr = (es, english) => en ? english : es;
  const by = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  function fmt(v, d = 2) {
    if (!Number.isFinite(v)) return '—';
    d = Math.max(0, Math.min(12, d));
    let s = v.toFixed(d);
    if (+s === 0) s = (0).toFixed(d);
    return en ? s : s.replace('.', ',');
  }
  function sig(v, digits = 4) {
    if (!Number.isFinite(v)) return '—';
    if (!v) return '0';
    const s = String(+v.toPrecision(digits));
    return en ? s : s.replace('.', ',');
  }
  function number(s) {
    const v = String(s ?? '').trim().replace('−','-').replace(',','.');
    return /^[-+]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(v) && Number.isFinite(+v) ? +v : NaN;
  }
  function pm(v, error, unit = '') {
    const suffix = unit ? ' ' + unit : '';
    if (!Number.isFinite(v)) return '—';
    if (!Number.isFinite(error) || error < 0) return sig(v, 6) + suffix;
    if (error === 0) return sig(v, 6) + ' ± 0' + suffix;
    // Guion, ap. 5. Dos cifras cuando las dos primeras forman un número < 25.
    const k = Math.floor(Math.log10(error));
    const places = (error/10**k < 2.5 - 1e-12 ? 1 : 0) - k;
    const step = 10 ** -places;
    const round = x => Math.sign(x)*Math.floor(Math.abs(x)/step + .500000000001)*step;
    const d = Math.max(0, places);
    if (d > 9 || Math.abs(v) > 1e8) {
      const n = Math.floor(Math.log10(Math.max(Math.abs(v),error)));
      if (n && Math.abs(n) < 280 && Math.abs(n + places) < 10)
        return '(' + pm(v/10**n, error/10**n) + ') × 10^' + n + suffix;
      return sig(v,5) + ' ± ' + sig(error,2) + suffix;
    }
    const result = fmt(round(v),d)+' ± '+fmt(round(error),d);
    return (unit ? '('+result+')' : result) + suffix;
  }
  function stats(list, scale = 0) {
    const values = list.filter(Number.isFinite), n = values.length;
    const mean = values.reduce((a,b)=>a+b,0)/n;
    const sd = n > 1 ? Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0)/(n-1)) : NaN;
    const random = 3*sd/Math.sqrt(n);
    return {n,mean,sd,random,se:sd/Math.sqrt(n),error:n>1?Math.max(scale,random):n?scale:NaN};
  }
  // Mínimos cuadrados ordinarios con intercepto. Los errores en x e y se
  // representan aparte. No se quitan puntos por el tamaño de su residuo.
  function fit(data) {
    const pts = data.filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)), n = pts.length;
    if (n < 2) return null;
    const x = pts.reduce((s,p)=>s+p.x,0)/n, y = pts.reduce((s,p)=>s+p.y,0)/n;
    let xx=0, xy=0, yy=0, min=Infinity, max=-Infinity;
    for (const p of pts) {
      xx+=(p.x-x)**2; xy+=(p.x-x)*(p.y-y); yy+=(p.y-y)**2;
      min=Math.min(min,p.x); max=Math.max(max,p.x);
    }
    if (!(xx>0) || min===max) return null;
    const a=xy/xx, b=y-a*x;
    const rows = pts.map((p,i)=>{
      const pred=a*p.x+b;
      return {...p,num:p.num??i+1, pred, r:p.y-pred};
    });
    const rss=rows.reduce((s,p)=>s+p.r**2,0), sigma=n>2?Math.sqrt(rss/(n-2)):NaN;
    const r2=yy>0?Math.max(0,1-rss/yy):NaN;
    const da=sigma/Math.sqrt(xx), db=sigma*Math.sqrt(1/n+x*x/xx);
    const floor=32*Number.EPSILON*Math.max(1,Math.abs(y),Math.sqrt(yy));
    for (const p of rows) p.flag = Math.abs(p.r)>Math.max(2*sigma,floor);
    return {a,b,da,db,sigma,r2,n,min,max,x,y,xx,cov:-x*da*da,rows,
      flagged:rows.filter(p=>p.flag), line:[min,max].map(x=>({x,y:a*x+b}))};
  }
  function save(blob,name) {
    const a=document.createElement('a');
    a.download=name; a.href=URL.createObjectURL(blob);
    document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  }
  function csv(name,header,rows) {
    function cell(x) {
      if (typeof x==='number') return Number.isFinite(x)?sig(x,12):'';
      let s=String(x??'');
      if (/^\s*[=+@-]/.test(s)&&!Number.isFinite(number(s))) s="'"+s;
      return /[;"\n\r]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;
    }
    const lines=[header,...rows].map(row=>row.map(cell).join(';')).join('\r\n');
    save(new Blob(['\ufeff',lines,'\r\n'],{type:'text/csv;charset=utf-8'}),name+'.csv');
  }
  function parse(text) {
    const lines=text.replace(/^\ufeff/,'').trim().split(/\r?\n/).filter(s=>s.trim());
    if (!lines.length) return [];
    const sep=lines[0].includes('\t')?'\t':lines[0].includes(';')?';':',';
    return lines.map(line=>{
      const row=[]; let value='', quote=false;
      for(let i=0;i<line.length;i++){
        const c=line[i];
        if(c==='"'&&quote&&line[i+1]==='"'){value+='"';i++}
        else if(c==='"') quote=!quote;
        else if(!quote&&c===sep){row.push(value.trim());value=''}
        else value+=c;
      }
      if(quote)throw Error(tr('Hay comillas sin cerrar.','Unclosed quotes in the data.'));
      row.push(value.trim()); return row;
    });
  }
  function gaussian(random=Math.random) {
    return Math.sqrt(-2*Math.log(Math.max(Number.EPSILON,random())))*Math.cos(2*Math.PI*random());
  }
  function rng(seed) {
    return () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  }
  function table(titles,rows,empty=tr('Aún no hay lecturas.','No readings yet.')) {
    return '<div class="table-wrap" tabindex="0"><table><thead><tr>'+
      titles.map(s=>'<th scope="col">'+esc(s)+'</th>').join('')+
      '</tr></thead><tbody>'+(rows.length?rows.map(r=>'<tr'+(r.flag?' class="review"':'')+'>'+
        r.map((v,i)=>'<'+(i?'td':'th scope="row"')+'>'+esc(v)+'</'+(i?'td':'th')+'>').join('')+'</tr>').join(''):
        '<tr><td class="empty" colspan="'+titles.length+'">'+esc(empty)+'</td></tr>')+'</tbody></table></div>';
  }
  function summary(f,uA='',uB='',slope='a',intercept='b') {
    if(!f) return '<p class="note">'+tr('Faltan puntos con distintos valores de x.','More points with distinct x values are needed.')+'</p>';
    const lines=[[slope,pm(f.a,f.da,uA)],[intercept,pm(f.b,f.db,uB)],['R²',fmt(f.r2,5)],['n',f.n]];
    return '<dl class="stats">'+lines.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'+
      (f.n<3?'<p class="note">'+tr('Con dos puntos no se estiman las incertidumbres del ajuste.','Fit uncertainties require more than two points.')+'</p>':'')+
      (f.flagged.length?'<p class="notice">'+tr('Revisa las medidas con |r| > 2σ','Check readings with |r| > 2σ')+' ('+f.flagged.map(p=>esc(p.num)).join(', ')+').</p>':'');
  }
  const paperColors=['#145b99','#c35313','#007462','#7541a5','#b22242','#627790'];
  const colors = document.documentElement.classList.contains('dk') ?
    ['#93caff','#ffab72','#72dbbf','#ccacff','#f88d9d','#acb9cc'] :paperColors;
  function ticks(lo,hi,n) {
    const rough=(hi-lo)/n, k=10**Math.floor(Math.log10(rough));
    const step=([1,2,2.5,5,10].find(v=>v*k>=rough-1e-12)??10)*k;
    const out=[];
    const first=Math.ceil(lo/step-1e-10);
    for(let i=0;i<40;i++){
      const v=(first+i)*step; if(v>hi+step*1e-8)break;
      out.push(v);
    }
    return out;
  }
  function range(arr,lo,hi) {
    let a=Infinity,b=-Infinity;
    for(const n of arr)if(Number.isFinite(n)){a=Math.min(a,n);b=Math.max(b,n)}
    if(!Number.isFinite(a)){a=0;b=1}
    const pad=(b-a||Math.max(Math.abs(a)*.1,1))*.09;
    const min=lo??(a-pad),max=hi??(b+pad);
    return [min,max>min?max:min+1];
  }
  // Los ejes, las barras de error y los marcadores se dibujan en píxeles
  // de pantalla. Se puede explorar cada traza con el puntero o las flechas.
  const cards = new WeakMap(),figures=new WeakMap();
  const observer = new ResizeObserver(items=>{
    for(const {target} of items)if(cards.has(target))paint(target);
  });
  function plot(id,opts) {
    const box=typeof id==='string'?by(id):id;
    if(!box)return;
    let card=cards.get(box);
    if(!card){
      box.classList.add('graph');
      box.innerHTML='<div class="graph-keys"></div><div class="graph-body"><canvas tabindex="0" role="img"></canvas><output hidden></output></div>';
      const [keys,wrap]=box.children, [canvas,tip]=wrap.children;
      card={keys,wrap,canvas,tip,idx:-1,points:[]};cards.set(box,card);
      const show=i=>{
        const pt=card.points[i]; card.idx=i;
        if(!pt){tip.hidden=true;return}
        tip.textContent=pt.label; tip.hidden=false;
        tip.style.left=Math.max(0,Math.min(wrap.clientWidth-tip.offsetWidth,pt.x-tip.offsetWidth/2))+'px';
        tip.style.top=Math.max(0,pt.y>tip.offsetHeight+12?pt.y-tip.offsetHeight-9:pt.y+8)+'px';
      };
      canvas.onpointermove=canvas.onpointerdown=e=>{
        const r=canvas.getBoundingClientRect();let best=Infinity,sel=-1;
        card.points.forEach((p,i)=>{
          const d=(e.clientX-r.left-p.x)**2+(e.clientY-r.top-p.y)**2;
          if(d<best){best=d;sel=i}
        }); show(sel);
      };
      canvas.onpointerleave=canvas.onblur=()=>show(-1);
      canvas.onkeydown=e=>{
        if(e.key==='Escape')show(-1);
        if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){
          e.preventDefault();
          show(Math.min(card.points.length-1,Math.max(0,e.key==='Home'?0:e.key==='End'?card.points.length-1:card.idx+(e.key==='ArrowRight'?1:-1))));
        }
      };
      observer.observe(box);
    }
    card.opts=opts;
    const html = opts.series.filter(s=>s.name).map((s,i)=>
      '<span style="--key:'+esc(s.color||colors[i%colors.length])+'" class="'+(s.style||'dots')+'">'+esc(s.name)+'</span>').join('');
    if(card.legend!==html){
      card.keys.innerHTML=html;
      card.legend=html;
      if(figures.has(box))card.keys.append(figures.get(box));
    }
    const button=figures.get(box);
    if(button)button.disabled=!opts.series.some(s=>s.inspect!==false&&s.points.some(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)));
    card.canvas.setAttribute('aria-label',(opts.title||opts.y+' / '+opts.x)+'. '+tr('Usa las flechas para leer los puntos.','Arrow keys read the points.'));
    paint(box);
  }
  function paint(box,copy=null) {
    const c=copy||cards.get(box),o=c?.opts;
    if(!o||(!copy&&!box.isConnected))return;
    const palette=copy?paperColors:colors;
    const w=c.wrap.clientWidth,h=c.wrap.clientHeight;
    if(w<80||h<80)return;
    const dark=!copy&&document.documentElement.classList.contains('dk');
    const ink=dark?'#e1eaf4':'#203448',axis=dark?'#9caec0':'#678096',grid=dark?'#354553':'#e0e6ea';
    const dpi=copy?copy.dpi:Math.min(2.5,Math.max(1.5,window.devicePixelRatio||1)),cv=c.canvas;
    if(cv.width!==Math.round(w*dpi))cv.width=Math.round(w*dpi);
    if(cv.height!==Math.round(h*dpi))cv.height=Math.round(h*dpi);
    const ctx=cv.getContext('2d');
    ctx.setTransform(cv.width/w,0,0,cv.height/h,0,0);ctx.clearRect(0,0,w,h);
    const xs=[],ys=[];
    for(const s of o.series)for(const p of s.points){
      if(!Number.isFinite(p.x)||!Number.isFinite(p.y))continue;
      xs.push(p.x-(p.dx||0),p.x+(p.dx||0));ys.push(p.y-(p.dy||0),p.y+(p.dy||0));
    }
    for(const v of o.refs||[])ys.push(v);
    const [xl,xh]=range(xs,o.xmin,o.xmax),[yl,yh]=range(ys,o.ymin,o.ymax);
    const fs=w<410?11:w<580?12:13;
    ctx.font=fs+'px system-ui, sans-serif';
    const yTicks=ticks(yl,yh,Math.max(2,(h-40)/40));
    let l=40;
    for(const v of yTicks) l=Math.max(l,Math.ceil(ctx.measureText(sig(v,5)).width)+32);
    const r=w-18,b=h-43,t=11, X=v=>l+(r-l)*(v-xl)/(xh-xl),Y=v=>b-(b-t)*(v-yl)/(yh-yl);
    function line(x1,y1,x2,y2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
    ctx.strokeStyle=grid;ctx.fillStyle=ink;ctx.lineWidth=1;ctx.textBaseline='middle';
    ctx.textAlign='right';
    for(const v of yTicks){line(l,Y(v),r,Y(v));ctx.fillText(sig(v,5),l-7,Y(v))}
    ctx.textAlign='center';
    for(const v of ticks(xl,xh,Math.max(2,(w-l)/64))){
      line(X(v),t,X(v),b);
      const label=sig(v,5);
      ctx.fillText(label,Math.min(X(v),w-ctx.measureText(label).width/2-2),b+13);
    }
    ctx.strokeStyle=axis;line(l,t,l,b);line(l,b,r,b);
    ctx.font='600 '+(fs+1)+'px system-ui, sans-serif';
    ctx.fillText(o.x,(r+l)/2,h-9,w-l-4);
    ctx.save();ctx.translate(9,(b+t)/2);ctx.rotate(-Math.PI/2);ctx.fillText(o.y,0,0,b-t+11);ctx.restore();
    ctx.save();ctx.beginPath();ctx.rect(l-1,t-1,r-l+2,b-t+2);ctx.clip();
    for(const strip of o.bands||[]){
      ctx.fillStyle=strip.color||palette[2];ctx.globalAlpha=.13;
      ctx.fillRect(X(strip.from),t,X(strip.to)-X(strip.from),b-t);ctx.globalAlpha=1;
    }
    for(const val of o.refs||[]){ctx.setLineDash(val===0?[]:[6,5]);ctx.strokeStyle=val===0?axis:palette[4];line(l,Y(val),r,Y(val))}
    c.points=[];
    o.series.forEach((s,i)=>{
      const col=s.color||palette[i%palette.length],pts=s.points.filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y));
      ctx.strokeStyle=ctx.fillStyle=col;
      ctx.setLineDash(s.style==='dash'?[6,4]:[]);
      if(['line','dash','both'].includes(s.style)){
        ctx.lineWidth=s.width||2;ctx.lineJoin='round';ctx.beginPath();
        pts.forEach((p,j)=>j?ctx.lineTo(X(p.x),Y(p.y)):ctx.moveTo(X(p.x),Y(p.y)));ctx.stroke();
      }
      ctx.setLineDash([]);
      for(const p of pts){
        const x=X(p.x),y=Y(p.y),flag=p.flag;
        if(s.inspect!==false)c.points.push({x,y,label:p.label||[s.name,sig(p.x,6)+' '+(o.xu||''),sig(p.y,6)+' '+(o.yu||'')].filter(Boolean).join(' · ')});
        if(['line','dash'].includes(s.style))continue;
        ctx.strokeStyle=ctx.fillStyle=flag?palette[4]:col;ctx.lineWidth=1.25;
        if(s.style==='bar'){
          const width=Math.max(1,Math.abs(X(p.x+s.bar)-x)*.82);
          ctx.fillRect(x-width/2,y,width,Y(0)-y);continue;
        }
        if(p.dx>0){const a=X(p.x-p.dx),b=X(p.x+p.dx);line(a,y,b,y);line(a,y-3,a,y+3);line(b,y-3,b,y+3)}
        if(p.dy>0){const a=Y(p.y-p.dy),b=Y(p.y+p.dy);line(x,a,x,b);line(x-3,a,x+3,a);line(x-3,b,x+3,b)}
        const radius=s.radius||(pts.length>100?1.9:3.3);
        ctx.beginPath();
        if(s.square)ctx.rect(x-radius,y-radius,radius*2,radius*2);
        else ctx.arc(x,y,radius,0,2*Math.PI);
        ctx.fill();
        if(flag){ctx.beginPath();ctx.arc(x,y,radius+3,0,2*Math.PI);ctx.stroke()}
      }
    });
    ctx.restore();
    if(!xs.length){ctx.fillStyle=axis;ctx.fillText(o.empty||tr('Sin medidas','No readings'),(l+r)/2,(b+t)/2,r-l-14)}
    if(c.idx>=0)c.tip.hidden=true;
  }
  // Para la ficha se vuelve a trazar con los valores originales. El área
  // útil y la paleta impresa son independientes del móvil y del modo oscuro.
  // Los dos lienzos de alta resolución solo existen al pedir el fichero.
  function equation(f,y='y',x='x'){
    if(!f)return '';
    const term=(v,e)=>Number.isFinite(e)&&e>1e-14?'('+pm(v,e)+')':sig(v,6);
    return y+' = '+term(f.a,f.da)+' '+x+(f.b<0?' − ':' + ')+term(Math.abs(f.b),f.db)+'    ·    R² = '+fmt(f.r2,5);
  }
  function figure(id,file,title,note=''){
    const box=by(id);
    if(!box)return;
    const previous=figures.get(box),button=previous||document.createElement('button');
    button.type='button';button.textContent='PNG';button.id=id+'PNG';
    button.title=tr('Guardar gráfica en PNG','Save plot as PNG')+' · '+title;
    button.setAttribute('aria-label',button.title);
    button.style.cssText='font-size:12px;padding:3px 9px;min-height:28px;margin-left:auto';
    figures.set(box,button);
    const existing=cards.get(box);
    if(existing&&!previous){existing.legend=null;plot(box,existing.opts)}
    button.onclick=()=>{
      const src=cards.get(box)?.opts;
      if(!src||button.disabled)return;
      const color=v=>paperColors[colors.indexOf(v)]||v;
      const convert=s=>({...s,color:color(s.color)});
      const opts={...src,series:src.series.map(convert),bands:src.bands?.map(convert)};
      const dpi=3,w=724,h=355,margin=22,W=w+margin*2;
      const canvas=document.createElement('canvas'),out=document.createElement('canvas');
      const ctx=out.getContext('2d');
      const lines=[].concat(typeof note==='function'?note():note).flatMap(s=>String(s||'').split('\n')).filter(Boolean);
      const items=opts.series.map((s,i)=>({...s,color:s.color||paperColors[i%paperColors.length]}))
        .filter(s=>s.name);
      if(items.some(s=>s.points.some(p=>p.flag)))items.push({name:tr('Revisar','Review'),color:paperColors[4]});
      const labelFont='13px system-ui, sans-serif';
      ctx.font=labelFont;
      let y=62+lines.length*22,x=margin;
      for(const s of items){
        const size=Math.min(w,Math.ceil(ctx.measureText(s.name).width)+32);
        if(x>margin&&x+size>W-margin){y+=22;x=margin}
        s.x=x;s.y=y;s.width=size;x+=size+18;
      }
      const top=y+(items.length?18:-6),H=top+h+44;
      paint(null,{opts,wrap:{clientWidth:w,clientHeight:h},canvas,dpi,idx:-1});
      out.width=W*dpi;out.height=H*dpi;
      ctx.scale(dpi,dpi);ctx.fillStyle='white';ctx.fillRect(0,0,W,H);
      ctx.textBaseline='middle';ctx.fillStyle='#153955';
      ctx.font='650 20px system-ui, sans-serif';
      ctx.fillText(title,margin,29,w);
      ctx.fillStyle='#374d61';ctx.font='14px system-ui, sans-serif';
      lines.forEach((v,i)=>ctx.fillText(v,margin,56+i*22,w));
      ctx.font=labelFont;
      for(const {x,y,width,color,style,name,square} of items){
        ctx.fillStyle=ctx.strokeStyle=color;
        if(['line','dash','both'].includes(style)){
          ctx.setLineDash(style==='dash'?[5,3]:[]);
          ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+21,y);ctx.stroke();ctx.setLineDash([]);
        }
        if(!['line','dash'].includes(style)){
          if(square||style==='bar')ctx.fillRect(x+6,y-4,8,8);
          else{ctx.beginPath();ctx.arc(x+10.5,y,3.8,0,Math.PI*2);ctx.fill()}
        }
        ctx.fillStyle='#203448';ctx.fillText(name,x+28,y,width-27);
      }
      ctx.drawImage(canvas,margin,top,w,h);
      ctx.fillStyle='#d5e0e8';ctx.fillRect(margin,H-32,w,1);
      ctx.fillStyle='#4b6275';ctx.font='11px system-ui, sans-serif';
      ctx.fillText(document.title,margin,H-16,w-128);
      ctx.textAlign='right';ctx.fillText('CC BY-NC-SA 4.0',W-margin,H-16);
      out.toBlob(blob=>{if(blob)save(blob,file+'.png')},'image/png');
    };
  }
  function chart(id,pts,f,x,y,opts={}) {
    const series=[];
    if(f)series.push({points:f.line,color:colors[1],style:'line',inspect:false,name:tr('Ajuste lineal','Linear fit')});
    series.push({points:f?f.rows:pts,color:colors[0],name:tr('Medidas','Readings')});
    plot(id,{x,y,series,...opts});
  }
  function residuals(id,f,x,y) {
    const refs=f&&f.sigma>1e-12?[-2*f.sigma,0,2*f.sigma]:[0];
    const points=f?f.rows.map(p=>({x:p.x,y:p.r,flag:p.flag,label:'#'+p.num+' · '+sig(p.r,5)})):[];
    plot(id,{x,y,refs,series:[{points,name:tr('Residuos','Residuals')+(refs.length>1?' · ±2σ':''),color:colors[0]}]});
  }
  window.MetData={en,tr,by,esc,fmt,sig,pm,number,stats,fit,csv,parse,save,table,summary,colors,figure,equation,plot,chart,residuals,rng,gaussian};
})();
