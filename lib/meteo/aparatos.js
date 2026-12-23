/* Aparatos de lectura y conexiones eléctricas. Un solo valor alimenta el
 * visor físico, la lectura ampliada y el cuaderno. Medidas en milímetros. */
(() => {
  'use strict';
  function instruments(b) {
    const {T,V,pi,rad,m,root,texture,lin,group,mesh,mat,flat,finish,box,cyl,ring,ball,turn,
      foot,screw,knob,wire,plane,label,text,world,batch,live,studio,redraw}=b;
    const glyphs={
      0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',
      7:'abc',8:'abcdefg',9:'abcdfg','-':'g',L:'def',E:'adefg',r:'eg',C:'adef',H:'bcefg',P:'abefg'
    };
    function digit(x,k,c='#192323',off='rgba(29,38,34,.053)') {
      function stroke(id,cx,cy,angle,len) {
        x.save();x.translate(cx,cy);x.rotate(angle);
        const t=1.38;
        x.beginPath();x.moveTo(-len,0);x.lineTo(-len+t,t);x.lineTo(len-t,t);x.lineTo(len,0);
        x.lineTo(len-t,-t);x.lineTo(-len+t,-t);x.closePath();x.fillStyle=(glyphs[k]||'').includes(id)?c:off;x.fill();x.restore();
      }
      stroke('a',8,1.5,0,6.45);stroke('g',8,15.5,0,6.4);stroke('d',8,29.5,0,6.45);
      stroke('f',1.45,8.5,pi/2,6.45);stroke('b',14.55,8.5,pi/2,6.45);
      stroke('e',1.45,22.5,pi/2,6.45);stroke('c',14.55,22.5,pi/2,6.45);
    }
    function digits(ctx,value,x,y,w,h,places=4,color,off) {
      const s=String(value).replace(',','.').replace('−','-');
      const chars=s.replace(/[.:]/g,'').padStart(places,' ');
      const sep=s.includes('.')?chars.length-(s.length-s.indexOf('.')-1):s.includes(':')?2:-1;
      ctx.save();ctx.translate(x+w*.031,y);ctx.scale(w/(places*21.35),h/31);
      ctx.transform(1,0,-.071,1,1.3,0);
      for(let i=0;i<chars.length;i++){
        digit(ctx,chars[i],color,off);
        if(i===sep-1){
          ctx.fillStyle=color||'#192323';
          for(const y of s.includes(':')?[10,21]:[29]){ctx.beginPath();ctx.arc(18.47,y,1.48,0,pi*2);ctx.fill()}
        }
        ctx.translate(21.3,0);
      }
      ctx.restore();
    }
    function display(p,w,h,x,y,z,face='z',led=false) {
      const tex=texture(Math.round(w*10),Math.round(h*10),()=>{});
      const obj=plane(p,w,h,flat(0xffffff,{map:tex}),x,y,z,face);
      const canvas=tex.image,ctx=canvas.getContext('2d');
      let prev='';
      function write(value,unit='',status='',n=4){
        const id=[value,unit,status,n].join('/');
        if(id===prev)return;
        prev=id;
        const x=ctx;
        x.save();x.scale(canvas.width/w,canvas.height/h);
        const bg=x.createLinearGradient(0,0,w*.5,h);
        bg.addColorStop(0,led?'#281315':'#879584');
        bg.addColorStop(.26,led?'#170c10':'#afbaa8');
        bg.addColorStop(1,led?'#240e12':'#a0af9e');
        x.fillStyle=bg;x.fillRect(0,0,w,h);
        const ink=led?'#ff5337':'#14201d';
        const top=status?4.7:2.1,free=w-(unit?10:1)-(status?2:0);
        if(value!=='')digits(x,value,(w-free)*.22,top,free,Math.min(h-top-1.6,free/n*1.68),n,ink,led?'#461619':undefined);
        if(status)text(x,status,2.1,2.75,2.7,ink,650,'left');
        if(unit)text(x,unit,w-1.15,h*.72,Math.min(4.1,9.5/unit.length),ink,600,'right');
        const edge=x.createLinearGradient(0,0,0,h);
        edge.addColorStop(0,'rgba(0,0,0,.4)');edge.addColorStop(.09,'rgba(0,0,0,.025)');
        edge.addColorStop(.70,'rgba(255,255,255,0)');edge.addColorStop(.98,'rgba(236,245,245,.13)');
        x.fillStyle=edge;x.fillRect(0,0,w,h);
        x.restore();tex.needsUpdate=true;redraw(false,obj);
      }
      return {obj,tex,canvas,write};
    }
    function socket(p,x,y,z,color,plug=false,angle=0) {
      const part=group(p,x,y,z);part.rotation.z=angle;
      cyl(part,6,2.1,m.black,0,0,.9,'z');
      cyl(part,5.25,2.65,color,0,0,1.36,'z');
      cyl(part,3.4,.4,m.hole,0,0,2.6,'z');
      ring(part,2.25,.25,m.brass,0,0,2.78,'z',24,6);
      if(plug) {
        cyl(part,4.7,7,color,0,0,6,'z',24,4.4);
        box(part,9.6,16.3,10.1,4.4,color,0,-3.3,11.8);
        for(let i=0;i<4;i++)cyl(part,4.14-i*.2,1.8,color,0,-11.65-i*2.35,11.8,'y',18);
        cyl(part,3.07,10,color,0,-15,11.8,'y',18,2.7);
      }
      return (d=0)=>world(part,0,-19.5-d,11.8);
    }
    function post(p,x,y,z,color,connected=true) {
      const g=group(p,x,y,z);
      cyl(g,7,3,m.black,0,0,1,'z');
      cyl(g,5.9,6,color,0,0,4,'z');
      cyl(g,4.2,6,m.brass,0,0,8,'z');
      knob(g,6.8,8.1,color,0,0,10,'z',18);
      cyl(g,2.6,.41,m.hole,0,0,18.16,'z');
      ring(g,2.5,.34,m.brass,0,0,18.45,'z',24,6);
      if(connected){
        cyl(g,2,6,m.steel,0,0,20,'z');
        cyl(g,4.63,19.5,color,0,0,32,'z',24,4.95);
        for(let i=0;i<5;i++)cyl(g,5.07,1.32,color,0,0,24+i*2.3,'z',20);
        cyl(g,3.1,9,color,0,0,45,'z',18,4.5);
      }
      return (d=0)=>world(g,0,0,49+d);
    }
    function tiltStand(p,w,h,d,angle,round=5,stand=true) {
      const a=angle*rad,s=Math.sin(a),c=Math.cos(a);
      const cy=(h/2-round)*s+(d/2-round)*c+round;
      const body=group(p,0,cy,0);body.rotation.x=a-pi/2;
      const zBack=h/2*c-d/2*s;
      foot(p,0,0,w*1.7,h*1.44,.39,'box');
      if(stand&&a>0){
        const x=w*.29,z=-h*.398,yt=h*.23,zt=-d/2+1;
        const start=V(0,cy+s*yt+c*zt,-c*yt+s*zt);
        const link=V(0,2,z).sub(start),ctr=start.clone().addScaledVector(link,.5);
        for(const sign of [-1,1]){
          const strut=box(p,6.5,link.length(),4,1,m.black,x*sign,ctr.y,ctr.z);
          strut.quaternion.setFromUnitVectors(V(0,1,0),link.clone().normalize());
          cyl(p,4.6,9,m.rubber,x*sign,start.y,start.z,'x',18);
          foot(p,x*sign,z,29,18,.84);
        }
        box(p,x*2+5,4.5,5,1.1,m.black,0,2.25,z);
        foot(p,0,z,w,15,.53,'box');
      }
      foot(p,0,zBack-4,w*1.45,48,.67,'box');
      return body;
    }
    function dmm(mode='V',angle=21) {
      const g=group(),shell=tiltStand(g,87,165,37,angle,7);
      const guard=finish(0x244979),face=finish(0xcdd2ca);
      box(shell,87,165,37,7,guard);
      box(shell,82,161,22,6,m.black,0,0,7);
      box(shell,79,156,15,5,face,0,1,13);
      for(const sign of [-1,1]){
        for(let j=0;j<12;j++)box(shell,3.6,2,20,1,guard,sign*42,20-j*4,-1,1);
        for(const y of [-70,73])screw(shell,sign*32,y,20.44,1.46)
      }
      box(shell,69,34,4,2,m.black,0,51,21);
      box(shell,64,28,2,1,m.rubber,0,51,22.55);
      const screen=display(shell,60,24,0,51,23.64);
      const dial=group(shell,0,-9,20.51);
      label(shell,76,151,0,1,20.62,'z',(x,w,h)=>{
        x.translate(w/2,h/2);
        text(x,'DIGITAL MULTIMETER',0,-71.7,3.42,'#1c344f',700);
        text(x,'AUTO  POWER  OFF',0,-29.3,2.34,'#49566a');
        const dial=['OFF','200','750','20','200m','20m','2m','hFE','▶|','200','2k','20k','200k','2M','200m','2','20','200','1000','OFF'];
        for(let i=0;i<dial.length;i++){
          const a=i/20*pi*2,f=i>13&&i<19?'#174572':i>0&&i<8?'#a43320':'#27302e';
          const p=Math.sin(a),q=-Math.cos(a);
          x.fillStyle=f;x.beginPath();x.arc(24*p,10+24*q,.64,0,2*pi);x.fill();
          text(x,dial[i],28.42*p,10+28.42*q,2.82,f,640);
        }
        for(const [name,X,Y,col] of [['V ⎓',-29,-11,'#194d77'],['V ~',26,-12,'#9b321c'],['A ⎓',31,30,'#9b321c'],['Ω',-29,30,'#242c2d']])
          text(x,name,X,Y,4,col,740);
        ['20 A','mA','COM','V Ω'].forEach((s,i)=>text(x,s,-28.5+19*i,50,3.55,i===2?'#1a232d':'#953026',720));
        text(x,'FUSED       MAX 250 V         CAT II  600 V',0,71.8,2.49);
      },8);
      cyl(dial,21.5,4,m.dark,0,0,2,'z',48);
      const selector=live(knob(dial,19.6,7.9,guard,0,0,3.6,'z',36));
      box(selector,12,10.4,38,4,guard,0,12,0);
      box(selector,1.9,.45,10,.21,m.ivory,0,17.29,-10.7);
      selector.rotateY(-(mode==='I'?3:mode==='2V'?15:16)*pi/10);
      let red,black;
      for(let i=0;i<4;i++){
        const positive=i===(mode==='I'?0:3);
        const fn=socket(shell,-28.5+i*19,-59,20.53,i===2?m.black:m.red,positive||i===2,0);
        if(positive)red=fn;if(i===2)black=fn;
      }
      batch(g);
      screen.write('0.00',mode==='I'?'A':'V','DC');
      return {g,shell,screen,red,black,selector};
    }
    window.MetDisplayDigits=digits;
    return {display,digits,socket,post,tiltStand,dmm};
  }
  window.MetInstruments=instruments;
})();
