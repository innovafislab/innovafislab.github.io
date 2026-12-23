/* Lectura óptica del termómetro. Mismos 6 mm de diámetro, división de
 * 1,5 mm y posición del capilar que en el banco. Al mirar oblicuamente se
 * proyectan las marcas cilíndricas y se refracta el rayo del menisco. */
(() => {
  'use strict';
  function viewer(canvas,mark,describe=()=>{}){
    const W=MetThermal,ctx=canvas.getContext('2d',{alpha:false});
    const {fmt,tr,rng}=MetData;
    let r=null,selected=NaN,scale=1,center=0,steps=16,grid=false;
    const grain=document.createElement('canvas');
    grain.width=96;grain.height=96;
    const g=grain.getContext('2d'),noise=g.createImageData(96,96),rand=rng(1821);
    for(let i=0;i<noise.data.length;i+=4){
      const n=(rand()+rand()-1)*11;
      noise.data[i]=noise.data[i+1]=noise.data[i+2]=n>0?255:0;
      noise.data[i+3]=Math.abs(n);
    }
    g.putImageData(noise,0,0);
    const film=ctx.createPattern(grain,'repeat');
    function gradient(x0,y0,x1,y1,stops){
      const a=ctx.createLinearGradient(x0,y0,x1,y1);
      for(const [x,color] of stops)a.addColorStop(x,color);
      return a;
    }
    function draw(){
      if(!r||!canvas.clientWidth||!canvas.clientHeight)return;
      const w=canvas.clientWidth,h=canvas.clientHeight,k=Math.min(3,devicePixelRatio||1);
      if(canvas.width!==Math.round(w*k))canvas.width=Math.round(w*k);
      if(canvas.height!==Math.round(h*k))canvas.height=Math.round(h*k);
      const c=ctx,X=w*.5,Y=h*.5;
      c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
      const a=r.angle*Math.PI/180;
      scale=grid?Math.min(h/3.5,w*.8*Math.cos(a)):Math.min(h/12,w*.19*Math.cos(a))*12/steps;
      const m=scale/W.pitch/Math.cos(a),R=3*m;
      center=grid?Math.round(r.glass):Math.round(r.glass/5)*5;
      const y=t=>Y-(t-center)*scale,tip=y(r.apparent);
      function strip(x0,x1,colors){
        c.fillStyle=gradient(x0,0,x1,0,colors);
        c.fillRect(x0,0,x1-x0,h);
      }
      // Fondo del baño, fuera del plano de enfoque.
      const band=Math.max(.15,Math.min(.9,.6+(r.glass-40)*.006-.37*a));
      c.fillStyle=gradient(0,-.12*h,.05*w,h*1.14,[
        [0,'#383d43'],[band*.6,'#626974'],[band,'#b3b7b7'],
        [band+(1-band)*.27,'#cbcdc4'],[band+(1-band)*.68,'#727f84'],[1,'#7896a0']]);
      c.fillRect(0,0,w,h);
      strip(0,w,[[0,'#0e1e2c70'],[.32,'#25324022'],[.64,'#14152104'],[.82,'#e1f3fb33'],[.9,'#12223122'],[1,'#0f1f3154']]);
      // Refracción de las paredes, esmalte posterior y filetes especulares.
      strip(X-R,X+R,[[0,'#4e646a'],[.007,'#eaf9fa'],[.017,'#9aa8a6'],[.035,'#3b4448'],
        [.061,'#c7cdcc'],[.087,'#879c9c'],[.133,'#ebeade'],[.21,'#f8f6e8'],[.44,'#efeddf'],
        [.63,'#eaeadd'],[.815,'#d7d4cb'],[.858,'#b4bab5'],[.889,'#858d90'],[.926,'#c8d6d3'],
        [.95,'#857f76'],[.964,'#2f4247'],[.975,'#acb8b9'],[.987,'#f4fcfd'],[1,'#485254']]);
      for(const sign of [-1,1]){
        const x=X+R*.857*sign;
        strip(x-.027*R,x+.027*R,[[0,'#e9ffff00'],[.29,'#f9ffff38'],[.49,'#f1ffffaa'],[1,'#bfd7c306']]);
      }
      const cap=m*W.apparentRadius;
      strip(X-1.42*cap,X+1.42*cap,[[0,'#e5e2d7'],[.075,'#888b8a'],[.12,'#d4d7cf'],[.17,'#fffff8'],
        [.37,'#eeefdd'],[.77,'#f4f3e7'],[.83,'#d0d5ce'],[.905,'#a3aba9'],[.955,'#f4fff7'],[1,'#e2ddcc']]);
      // El líquido moja la pared. El centro del menisco cóncavo es la
      // referencia que se compara con el indicador, también en la lupa 2D.
      c.beginPath();c.moveTo(X-cap,h);c.lineTo(X-cap,tip-.66*cap);
      c.bezierCurveTo(X-.91*cap,tip+.22*cap,X+.9*cap,tip+.22*cap,X+cap,tip-.66*cap);
      c.lineTo(X+cap,h);c.closePath();
      c.fillStyle=gradient(X-cap,0,X+cap,0,[[0,'#500506'],[.045,'#810608'],[.17,'#b80910'],
        [.24,'#ed3026'],[.36,'#d70c10'],[.64,'#cc0b10'],[.87,'#a2060e'],[1,'#520608']]);c.fill();
      c.save();c.clip();c.fillStyle=gradient(0,tip,0,tip+cap*1.2,[[0,'#380305bb'],[.4,'#83000068'],[1,'#7f080800']]);
      c.fillRect(X-cap,tip-cap,2*cap,2.4*cap);c.restore();
      c.beginPath();c.ellipse(X-cap*.28,tip-.25*cap,.4*cap,.145*cap,.08,0,Math.PI*2);
      c.fillStyle='#fffcdfa8';c.fill();
      strip(X-cap,X+cap,[[0,'#fff0'],[.1,'#fff2'],[.16,'#fff6'],[.18,'#fff2'],[.31,'#fff0'],[.83,'#fff0'],[.95,'#fff3'],[1,'#fff0']]);
      // Longitudes de las marcas medidas sobre la superficie de la varilla.
      const ink='#1c2021';
      function point(s,t){
        return [X+R*Math.sin(s/3),y(t)+R*(Math.cos(s/3)-1)*Math.sin(a)];
      }
      function line(start,end,t,width){
        c.lineWidth=Math.max(.88,m*width*Math.cos(a));
        c.strokeStyle=ink;c.beginPath();c.moveTo(...point(start,t));
        for(let i=1;i<=16;i++)c.lineTo(...point(start+(end-start)*i/16,t));
        c.stroke();
      }
      for(let t=-10;t<=110;t++){
        const big=t%10===0,mid=t%5===0;
        if(y(t)<-1.7*R||y(t)>h+1.7*R)continue;
        line(big?-3.75:mid?-3.12:-2.28,-.43,t,big?.19:mid?.17:.135);
        if(big&&!grid){
          const [x0,y0]=point(2.01,t);
          c.save();c.translate(x0,y0);
          c.transform(.815,-.61*Math.sin(a),0,Math.cos(a),0,0);
          c.font='600 '+m*1.83+'px Arial,sans-serif';c.fillStyle=ink;
          c.textAlign='center';c.textBaseline='middle';
          c.fillText(t,0,0,2.74*m);c.restore();
        }else if(mid&&!big)line(.52,2.1,t,.174);
      }
      strip(X-R,X+R,[[0,'#eaf4ea22'],[.022,'#fff0'],[.057,'#ecffff5e'],[.104,'#ecffff22'],
        [.109,'#fff8'],[.12,'#fff4'],[.18,'#fff0'],[.232,'#fff1'],[.262,'#fff0'],
        [.787,'#fff0'],[.82,'#ffffffe2'],[.857,'#ffffff3c'],[.96,'#fff0'],[1,'#ebffff70']]);
      c.fillStyle=film;c.fillRect(0,0,w,h);
      // Al aumentar, la cámara queda fija en la varilla. La retícula
      // permanece en el plano de las marcas incluso cuando el menisco
      // se desplaza por paralaje. Se mide el punto que ha marcado el alumno.
      const dist=grid?W.division(selected,r.angle):null;
      describe(dist);
      if(grid){
        const gutter=Math.min(w*.285,Math.max(31,Math.min(w*.22,54)));
        const size=Math.max(11,Math.min(15,gutter*.4));
        c.save();c.fillStyle='#ecf5f9';
        c.fillRect(w-gutter,0,gutter,h);
        c.fillStyle='#152f5224';c.fillRect(w-gutter,0,1,h);
        c.font='600 '+size+'px Arial,sans-serif';
        c.textBaseline='middle';
        c.textAlign='right';
        const min=Math.floor(center-h*.5/scale),max=Math.ceil(center+h*.5/scale);
        for(let i=10*min;i<=10*max;i++){
          const v=i/10,z=y(v),big=i%10===0,mid=i%5===0;
          const len=big?gutter*.33:mid?gutter*.49:gutter*.26;
          c.beginPath();c.moveTo(big?X+1.4*cap:w-gutter,z);c.lineTo(w-gutter+len,z);
          c.lineWidth=big?1.6:1;
          c.strokeStyle=big?'#153b59':mid?'#245579':'#86a2b3';c.stroke();
          if(big){
            c.fillStyle='#153b59';c.fillText(String(v),w-2,z,gutter-len-3);
          }
        }
        // El corchete izquierdo señala una división. El derecho muestra
        // la fracción medida. Se desplazan a la izquierda de la columna.
        if(dist){
          const x1=dist.base,z1=y(x1),z2=y(x1+1),z0=y(selected);
          const edge=Math.max(X-cap*1.22,0);
          const bracket=(x,start,end,color,label)=>{
            c.strokeStyle=color;c.fillStyle=color;c.lineWidth=1.6;
            for(const z of [start,end]){
              c.beginPath();c.moveTo(x-3,z);c.lineTo(x+3,z);c.stroke();
            }
            c.beginPath();c.moveTo(x,start);c.lineTo(x,end);c.stroke();
            if(Math.abs(end-start)<size+1)return;
            const y=Math.min(h-size,Math.max(size,(start+end)*.5));
            c.font='600 '+size+'px Arial,sans-serif';c.textAlign='center';
            c.fillStyle='#f8fcff';c.fillRect(x-size*.65,y-size*.59,1.3*size,1.18*size);
            c.fillStyle=color;c.fillText(label,x,y);
          };
          const gap=Math.min(35,(edge-1)*.5),x1p=gap*.5;
          if(z1>0&&z2<h){
            bracket(x1p,z1,z2,'#20425a','d₁');
            if(dist.fraction>.01)bracket(x1p+gap,z1,z0,'#0061a3','d₂');
          }
          if(z1>=0&&z1<=h) {
            c.lineWidth=1;c.strokeStyle='#3968869e';c.setLineDash([3,3]);
            c.beginPath();c.moveTo(x1p+2,z1);c.lineTo(w-gutter,z1);c.stroke();
          }
        }
        c.restore();
      }
      if(Number.isFinite(selected)){
        const fy=y(selected);
        c.setLineDash([6,3]);c.strokeStyle='#c6ebffc9';c.lineWidth=3;
        c.beginPath();c.moveTo(0,fy);c.lineTo(w,fy);c.stroke();
        c.strokeStyle='#005895';c.lineWidth=1.4;c.stroke();c.setLineDash([]);
        for(const [p,d] of (grid?[[X+cap*1.3,1]]:[[X-R-5,-1],[X+R+5,1]])){
          c.fillStyle='#00365c';c.beginPath();c.moveTo(p,fy);
          c.lineTo(p+d*14,fy-7);c.lineTo(p+d*14,fy+7);
          c.closePath();c.fill();c.strokeStyle='#ffffff';c.stroke();
        }
      }
      canvas.setAttribute('aria-valuetext',Number.isFinite(selected)?fmt(selected,1)+' °C':tr('Sin marcar','No mark'));
      canvas.setAttribute('aria-valuenow',Number.isFinite(selected)?selected:center);
    }
    function change(v){
      if(!Number.isFinite(v))return;
      selected=W.clamp(W.round(v,10),-10,110);
      mark(selected);draw();
    }
    function pointAt(e){
      const b=canvas.getBoundingClientRect();
      change(center+(b.height*.5-W.clamp(e.clientY-b.top,0,b.height))/scale);
    }
    canvas.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      e.preventDefault();canvas.setPointerCapture(e.pointerId);pointAt(e);
    };
    canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))pointAt(e)};
    canvas.onkeydown=e=>{
      const delta={ArrowDown:-.1,ArrowLeft:-.1,ArrowRight:.1,ArrowUp:.1,PageUp:1,PageDown:-1}[e.key];
      if(!delta)return;
      e.preventDefault();change((Number.isFinite(selected)?selected:center)+delta);
    };
    new ResizeObserver(draw).observe(canvas);
    return {
      update:(a,t=NaN)=>{r=a;selected=t;draw()},
      zoom:v=>{steps=v;draw()},
      reticle:on=>{grid=on;draw()},
      draw
    };
  }
  window.MetLoupe=viewer;
})();
