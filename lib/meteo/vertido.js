/* Preparación del segundo Erlenmeyer. Milímetros, segundos, mm³.
 * La cámara encuadra la boca del matraz y el extremo de la medida.
 * Estas tomas no adelantan el reloj ni modifican las series térmicas. */
(() => {
  'use strict';
  const pi=Math.PI,rad=pi/180,G=9810;
  const limit=x=>Math.max(0,Math.min(1,x));
  const ease=t=>{const s=limit(t);return s*s*(3-2*s)};
  const mix=(a,b,t)=>a+(b-a)*t;
  // Perfil interior en el mismo sistema que la probeta y la medida rasa.
  const spoon=[[.02,.92],[5.8,1.3],[9.75,2.8],[12.6,5.13],[15,8.3],[16.4,11.75],[17,15.6]];
  // Área de un disco de radio r que queda por debajo de un plano x = a.
  function segment(r,a){
    if(a<=-r)return 0;
    if(a>=r)return pi*r*r;
    return r*r*Math.acos(-a/r)+a*Math.sqrt(r*r-a*a);
  }
  function model(water){
    const dose=water?10000:7500,base=water?16.5:.92,top=water?119:15.6;
    const lip=water?6:17*.9072,rest=water?0:32*rad;
    const lead=water?.34:.32,duration=water?1.57:1.04;
    function radius(y){
      if(water)return 6;
      for(let j=1;j<spoon.length;j++){
        const [r1,y1]=spoon[j],[r0,y0]=spoon[j-1];
        if(y<=y1)return .9072*mix(r0,r1,(y-y0)/(y1-y0));
      }
      return lip;
    }
    const n=96,dy=(top-base)/n;
    const sizes=Array.from({length:n},(_,i)=>radius(base+(i+.5)*dy));
    // Integrar los segmentos a lo largo del eje para recuperar la
    // inclinación a partir del contenido. En el polvo se descuenta
    // el ángulo de reposo del frente de caída.
    function volume(slope,intercept){
      let sum=0;
      for(let i=0;i<n;i++)sum+=segment(sizes[i],intercept+(n-.5-i)*dy*slope);
      return dy*sum;
    }
    const nominal=water?dose:volume(0,lip);
    const start=water?Math.atan((top-base-dose/(36*pi))/lip):0;
    function flow(t){
      const f=limit((t-lead)/duration);
      const q=6*f*(1-f)*dose/duration;
      const head=Math.pow(q/((water?6.6:13)*Math.sqrt(2*G)),2/3);
      const speed=Math.sqrt(2*G*head);
      return {q,head,speed,amount:ease(f)};
    }
    function state(t){
      const f=flow(t),v=nominal*(1-f.amount);
      let angle,slope,intercept;
      if(t<lead){
        angle=mix(water?start-.092:3*rad,start+rest,ease(t/lead));
        slope=water?1/Math.tan(angle):10000;
        intercept=water?(base+v/(36*pi)-top)*slope:-lip;
      }else if(v>.0001){
        // Una pequeña altura de carga mantiene el flujo por el labio.
        // A medida que se vacía la medida, el borde mojado se reduce
        // hasta que queda solo una película pegada al interior.
        intercept=-lip+f.head*(1-ease((f.amount-.38)/.62));
        let lo=0,hi=water?1:510;
        for(let i=0;i<26;i++){
          const mid=(lo+hi)*.5;
          if(volume(mid,intercept)>v)hi=mid;else lo=mid;
        }
        slope=(lo+hi)*.5;
        angle=Math.atan2(1,slope)+rest;
      }else{
        angle=(water?90:114)*rad+rad*4*ease((t-lead-duration)/.23);
        intercept=-lip;slope=0;
      }
      return {...f,angle,slope,intercept,v};
    }
    return {state,flow,volume,nominal,dose,radius,top,base,lead,duration};
  }

  window.MetPour=function(B,options){
    const {T,root,V,group,mesh,mat,studio,rad}=B;
    const {tray,gas,tip,lip,salt,vinegar,reaction,random}=options;
    const carrier=group(root),wrist=group(carrier),pieces=group(carrier);
    carrier.userData.noPick=carrier.userData.noFit=true;
    carrier.visible=false;
    const direction=.96;
    carrier.rotation.y=direction;
    const granular=group(wrist,15.54,-15.58,0),liquid=group(wrist,9.3,-125,0);
    // Malla cerrada por la superficie libre. No se inclina un cilindro
    // de líquido solidario con el recipiente. La cota es horizontal.
    function contents(parent,law,material,fluid){
      const n=64,sides=44,cap=fluid?7:16,cols=sides+cap+2;
      const count=cols*(n+1),indices=[];
      const geo=new T.BufferGeometry();
      const p=new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage);
      const uv=new T.BufferAttribute(new Float32Array(count*2),2);
      for(let i=0;i<n;i++)for(let j=0;j<cols-1;j++){
        if(j===sides)continue;
        const x=i*cols+j,y=x+cols;
        indices.push(x,x+1,y,x+1,y+1,y);
      }
      for(let j=1;j<sides;j++){
        const k=n*cols;
        indices.push(0,j+1,j,k,k+j,k+j+1);
      }
      geo.setIndex(indices);geo.setAttribute('position',p);geo.setAttribute('uv',uv);
      const body=mesh(parent,geo,material,0,0,0,false);
      body.renderOrder=4;body.frustumCulled=false;
      const rows=Array.from({length:n+1},(_,i)=>{
        const y=mix(law.base,law.top,i/n);
        return {r:law.radius(y)*.998,y};
      });
      return info=>{
        body.visible=info.v>.0001;
        if(!body.visible)return;
        let id=0;
        for(const {y,r} of rows){
          const x=info.intercept+(law.top-y)*info.slope;
          const ang=Math.acos(Math.max(-1,Math.min(1,-x/r)));
          for(let j=0;j<=sides;j++){
            const t=ang*(2*j/sides-1),a=-r*Math.cos(t),z=r*Math.sin(t);
            p.setXYZ(id,a,y,z);uv.setXY(id++,z/17,(y*.74-a)/17);
          }
          const a=Math.max(-r,Math.min(r,x)),dz=r*Math.sin(ang);
          for(let j=0;j<=cap;j++){
            const z=dz*(1-2*j/cap);
            const rough=fluid?0:.053*Math.sin(z*3.1+y)*Math.cos(y*5-z*2)*Math.sin(pi*j/cap);
            p.setXYZ(id,a+rough,y,z);uv.setXY(id++,z/17,(y*.74-a)/17);
          }
        }
        geo.computeVertexNormals();p.needsUpdate=uv.needsUpdate=true;
      };
    }
    const solid=model(false),fluid=model(true);
    const spoonFill=contents(granular,solid,salt,false);
    const tubeFill=contents(liquid,fluid,vinegar,true);
    const jet=group(pieces);
    // Cada sección del chorro corresponde al caudal en el instante en el
    // que salió por el borde. Al ganar velocidad, la sección se estrecha.
    const rows=98,around=16;
    const geo=new T.BufferGeometry(),indices=[];
    const p=new T.BufferAttribute(new Float32Array((rows+1)*(around+1)*3),3).setUsage(T.DynamicDrawUsage);
    const uv=new T.BufferAttribute(new Float32Array(p.count*2),2);
    for(let i=0;i<=rows;i++)for(let j=0;j<=around;j++){
      const a=i*(around+1)+j,b=a+around+1;
      if(j<around&&i<rows)indices.push(a,a+1,b,b,a+1,b+1);
      uv.setXY(a,j/around,9*i/rows);
    }
    geo.setIndex(indices);geo.setAttribute('position',p);geo.setAttribute('uv',uv);
    const spine=new T.BufferAttribute(new Float32Array(p.count*3),3).setUsage(T.DynamicDrawUsage);
    geo.setAttribute('spine',spine);
    const ground=mesh(jet,geo,salt,0,0,0,false);
    // Dos refracciones sucesivas en la sección local del chorro. El reflejo
    // en el borde y la imagen invertida del laboratorio siguen la curvatura.
    const film=studio.glass({color:0xe9d9b2,a0:.2,a1:.47,spec:1.06,pw:2.1});
    film.vertexShader='attribute vec3 spine; varying vec3 along;\n'+film.vertexShader.replace(
      'void main(){','void main(){ along=mat3(modelMatrix)*spine;');
    film.fragmentShader='varying vec3 along;\n'+film.fragmentShader.replace(
      'gl_FragColor=vec4(c,f);',`
        vec3 A=normalize(along);
        vec3 U=normalize(N-A*dot(N,A));
        vec3 D=refract(-V,U,.7496);
        vec3 E=D-A*dot(A,D);
        vec3 M=2.*E*(dot(U,E)/max(dot(E,E),.00001))-U;
        vec3 ray=refract(D,M,1.334);
        vec3 through=room(ray);
        float outerZone=smoothstep(.22,.88,k);
        float windowLight=smoothstep(.47,1.13,through.g);
        vec3 tint=mix(vec3(.40,.37,.31),min(through,vec3(1.))*vec3(1.,.97,.83),.8);
        c=mix(tint,c,.3+.44*outerZone);
        c=mix(c,min(vec3(1.),h*1.14),clamp(g*1.8,0.,1.));
        c+=windowLight*vec3(.46,.43,.42);
        // La película refractada se aclara junto a una banda oscura.
        // La anchura aparente depende de la vista respecto al eje local.
        vec3 across=cross(A,V);
        float s0=dot(U,across)/max(length(across),.001);
        float bar=smoothstep(.86,.99,abs(s0));
        float bright=1.-smoothstep(.012,.112,abs(s0+.618+.118*dot(N,A)));
        bright+=.85*(1.-smoothstep(.015,.083,abs(s0-.75)));
        c=mix(c,vec3(.24,.205,.135),.74*bar);
        c=mix(c,vec3(1.,.992,.922),bright*.91);
        gl_FragColor=vec4(c,clamp(.24*f+.24*bar+.64*bright+.12+windowLight*.52,.06,.93));`);
    const skin=mesh(jet,geo,film,0,0,0,false);
    const base=vinegar.clone();
    base.opacity=B.renderer.software?.28:.12;
    const core=mesh(jet,geo,base,0,0,0,false);
    core.renderOrder=4;skin.renderOrder=5;
    for(const o of [ground,skin,core])o.frustumCulled=false;
    const count=B.renderer?.software?214:520;
    const crumbs=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mat(0xf6f3eb,.9),count);
    crumbs.frustumCulled=false;jet.add(crumbs);
    const rand=random(1493);
    const particles=Array.from({length:count},()=>[rand(),2*pi*rand(),.28+.47*rand(),.41+rand()*.63,rand()]);
    const dot=new T.Object3D();
    const fall=lip-options.bottom-2.85;
    function stream(t,water,law,info){
      const start=wrist.position;
      const x0=start.x,y0=start.y,age=.244;
      ground.visible=crumbs.visible=!water;core.visible=skin.visible=water;
      let id=0;
      for(let i=0;i<=rows;i++){
        const a=age*(Math.max(0,i-2)/(rows-2))**1.57;
        const {speed,q}=law.flow(t-a);
        const vx=water?speed*.45:46,vy=water?speed*.89+7:82;
        const v=vy+G*a;
        let y=y0-vy*a-G*a*a*.5;
        let x=x0-vx*a,z=0;
        let r=Math.sqrt(q/(pi*Math.hypot(v,vx)));
        if(y<-fall){r=0;y=-fall}
        let co=v/Math.hypot(v,vx),si=-vx/Math.hypot(v,vx);
        if(i<2){
          const u=(2-i)/2;
          const dx=water?3.3+info.head*.46:2.3;
          const dy=water?-6:-1.5;
          x+=u*(dx*Math.cos(info.angle)-dy*Math.sin(info.angle));
          y+=u*(dy*Math.cos(info.angle)+dx*Math.sin(info.angle));
          co=mix(co,Math.cos(info.angle),u);
          si=mix(si,Math.sin(info.angle),u);
        }
        const seed=(t-a)*126;
        if(!water){
          r*=.91+.1*Math.sin(seed);
          z=.33*Math.sin(seed)*Math.min(1,a*53);
        }else if(r>0){
          // Inestabilidad capilar. La perturbación crece en la caída
          // con la escala temporal de Rayleigh para un líquido acuoso.
          const ratio=Math.min(1,Math.hypot(vy,vx)/Math.hypot(v,vx));
          const gain=.343*a*Math.sqrt(72000/Math.max(.001,r*r*r))*(4+3*ratio)/7;
          const breakup=ease((gain-1.6)/3.45);
          const wave=Math.cos((t-a)*pi*48+.18*Math.sin(seed*.31));
          const drops=1.50566*Math.max(0,.52+1.15*wave);
          r*=Math.sqrt(mix(1+.088*wave,drops,breakup));
        }
        for(let j=0;j<=around;j++){
          const theta=j*2*pi/around;
          const R=r*(1+(water?.014:.114)*Math.sin(5*theta+seed*3));
          const off=R*Math.cos(theta);
          spine.setXYZ(id,si,-co,0);
          p.setXYZ(id++,x+co*off,y+si*off,z+Math.sin(theta)*R);
        }
      }
      geo.computeVertexNormals();p.needsUpdate=true;
      if(water){spine.needsUpdate=true;return}
      let n=0;
      for(const [u,theta,r,d,f] of particles){
        const a=(u+t/age)%1*age;
        const {q}=law.flow(t-a);
        if(q<340)continue;
        const vy=67+32*d,y=y0-vy*a-G*a*a*.5;
        if(y<-fall+7)continue;
        const section=Math.sqrt(q/(pi*Math.hypot(46,vy+G*a)))*d;
        const R=section+(.14+f*.86)*a*34,scale=r*Math.min(1,q*.00045);
        dot.position.set(x0-46*a+R*Math.cos(theta),y,R*Math.sin(theta));
        dot.rotation.set(a*26,theta+5*a,theta);
        dot.scale.set(scale,scale*(.95+.58*f),scale*d);
        dot.updateMatrix();crumbs.setMatrixAt(n++,dot.matrix);
      }
      crumbs.count=n;crumbs.instanceMatrix.needsUpdate=true;
    }
    let take=null;
    const still=matchMedia('(prefers-reduced-motion: reduce)');
    const setFrame=(shot,water)=>{
      const aspect=B.camera.aspect,portrait=aspect<1;
      const stop=shot==='stopper';
      // El mango y la mano están fuera de campo. Se mira en diagonal
      // hacia el labio, nunca a través del fondo de la probeta.
      const el=stop?.28:portrait?.415:water?1.143:.76;
      const az=stop?-.55:direction-(portrait?.19:1.27);
      const radius=stop?Math.min(96,Math.max(58,aspect*110)):water?78:91;
      const dist=.0005*radius/(Math.min(1,aspect)*Math.tan(B.camera.fov*rad*.5));
      const tg=V(gas.g.position.x,lip+(stop?4:8),0).multiplyScalar(.001);
      B.moveTo({az,el,dist,tg},true);
    };
    function frame(){
      const {kind,t}=take;
      const water=kind==='vinegar';
      if(kind==='move'){
        const f=ease(t/1.26),far=B.tall()?78:133;
        for(const [i,s] of options.stands.entries())s.g.position.x=(2*i-1)*(options.dist+far*f);
        options.lamp.position(-235*ease(t/.94));
        B.redraw(true);return;
      }
      setFrame(kind,water);
      if(kind==='stopper'){
        const progress=ease(t/1.18);
        tip.g.position.y=lip+(lip-options.axis+12)*(1-progress);
        B.redraw(true);return;
      }
      const law=water?fluid:solid;
      const info=law.state(t);
      const arrival=law.flow(t-.202).amount;
      carrier.position.set(gas.g.position.x,lip,0);
      wrist.rotation.z=info.angle;
      if(water)tubeFill(info);else spoonFill(info);
      stream(t,water,law,info);
      const pile=Math.cbrt(water?1-arrival:arrival);
      reaction.dry.visible=pile>.004;
      reaction.dry.scale.set(pile,.891*pile,pile);
      reaction.pool.visible=water&&arrival>0;
      if(water&&arrival>0){
        const r=Math.sqrt(arrival);
        reaction.pool.scale.set(r,1,r);
        reaction.foam(t,.049*arrival);
      }
      B.redraw(true);
    }
    function finish(){
      if(!take)return;
      const {part,original,after,restore}=take;
      if(part){
        original.parent.add(part);
        part.position.copy(original.position);part.quaternion.copy(original.q);
      }
      take=null;carrier.visible=false;
      reaction.dry.scale.set(1,.891,1);reaction.pool.scale.set(1,1,1);
      options.layout(B.tall());
      B.focus(after||'',true);restore();B.redraw(true);
    }
    function play(kind){
      if(still.matches||!B.renderer)return;
      const water=kind==='vinegar',law=water?fluid:solid;
      const add=kind==='salt'||water;
      const part=add?(water?tray.measure:tray.spoon):null;
      const total=add?law.lead+law.duration+.25:1.28;
      take={kind,part,total,t:0,after:B.view()};
      take.restore=options.caption(kind);
      if(add){
        take.original={parent:part.parent,position:part.position.clone(),q:part.quaternion.clone()};
        carrier.visible=true;liquid.visible=water;granular.visible=!water;
        wrist.add(part);
        part.position.copy((water?liquid:granular).position);
        wrist.position.set(water?10.3:5.7,water?17.4:20,0);
      }else if(kind==='move'){
        B.focus('',true);
      }
      frame();
    }
    function step(dt){
      if(!take)return false;
      if(still.matches){finish();return false}
      take.t+=Math.min(.118,dt);
      if(take.t>=take.total){finish();return false}
      frame();return true;
    }
    // Al pedir la siguiente acción, mover la vista o pulsar Escape,
    // completar la toma sin perder el estado ni duplicar el reactivo.
    const atScene=e=>{
      if(!take)return;
      finish();
      e.stopImmediatePropagation();
      if(e.cancelable)e.preventDefault();
    };
    for(const ev of ['pointerdown','wheel'])options.ui.scene.addEventListener(ev,atScene,{capture:true,passive:false});
    options.ui.scene.addEventListener('keydown',finish,true);
    for(const id of ['home','view','dataBtn','restore','probe0','probe1','step','auto','rate']){
      document.getElementById(id)?.addEventListener('click',finish,true);
    }
    document.getElementById('view')?.addEventListener('change',finish,true);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')finish()});
    return {play,finish,step,busy:()=>!!take};
  };
})();
