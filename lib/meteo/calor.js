/* Balance energético y tratamiento de las lecturas. El reloj no decide la
 * física. Se resuelve cada intervalo de capacidad constante con la solución
 * analítica de C dT/dt = P + G(Tamb − T), y cada cambio de fase con dQ/dt. */
(() => {
  'use strict';
  const {fit,rng,gaussian}=MetData;
  const C={ice:2100,water:4180,vapor:2010},L={fusion:334400,vaporization:2257000};
  const room=22, scale={V:.01,I:.01,T:.1,m:.1,time:.01};
  const initial=()=>({volt:6,res:2,rangeV:20,rangeA:10,mass:100,t0:-10,maxT:25,dtm:10,speed:30,
    fine:true,auto:true,real:false,errV:.01,errI:.01,errT:.1,errM:.1,errTime:.01});
  const round=(n,q=.01)=>Math.round(n/q)*q;
  function extended(p) {
    return p.mass>130||p.maxT>45||![6,12].includes(p.volt)||p.volt/p.res>5;
  }
  // Solo las tomas de CA se usan en el banco. Un dígito es la
  // incertidumbre mínima que se asigna a la lectura de cada escala.
  function meters(p){
    const V=[0,2,20,200,750].includes(p.rangeV)?p.rangeV:20;
    const A=p.rangeA===0?0:10;
    const digits=V===2?3:V===20?2:V===200?1:0;
    return {V,A,digits,ready:!!A&&V>=p.volt};
  }
  function model(p) {
    const m=p.mass*.001,V=p.volt,I=V/p.res,P=V*I;
    const G=p.real?.08:0,wall=p.real?60:0,stages=[];
    let at=0,stalled=false,t=p.t0;
    const net=t=>P+G*(room-t);
    function ramp(name,target) {
      if(stalled||t>=target)return;
      const capacity=C[name]*m+wall,u=net(t),a=t;
      if(G>0&&net(target)<=1e-10){
        // El equilibrio se alcanza asintóticamente. Se detiene la observación
        // a media división de la asíntota sin inventar una ebullición posterior.
        target=Math.max(t,room+P/G-.05);stalled=true;
      }
      const dt=G>0?-Math.log1p(-G*(target-t)/u)*capacity/G:(target-t)*capacity/P;
      stages.push({name,start:at,end:at+dt,a,b:target,
        temperature:h=>a+(G>0?-Math.expm1(-G*h/capacity)*u/G:u*h/capacity)});
      at+=dt;t=target;
    }
    function plateau(name) {
      if(stalled)return;
      const a=t,dt=L[name]*m/net(t);
      stages.push({name,start:at,end:at+dt,a,b:a,temperature:()=>a});
      at+=dt;
    }
    ramp('ice',0);plateau('fusion');ramp('water',Math.min(p.maxT,100));
    if(p.maxT>100){plateau('vaporization');ramp('vapor',p.maxT)}
    const total=at,extendedMode=extended(p);
    function state(time){
      const seconds=Math.min(total,Math.max(0,time));
      const stage=stages.find(z=>seconds<z.end-1e-8)||stages.at(-1);
      const h=Math.min(stage.end-stage.start,Math.max(0,seconds-stage.start));
      const f=h/Math.max(1e-12,stage.end-stage.start),name=stage.name;
      const liquid=name==='fusion'?f:name==='water'?1:name==='vaporization'?1-f:0;
      return {time:seconds,T:stage.temperature(h),name,liquid,energy:P*seconds,f};
    }
    const ranges=meters(p);
    const errV=extendedMode||!ranges.ready?p.errV:Math.max(p.errV,10**(-ranges.digits));
    const error={V:errV,I:p.errI,m:p.errM*.001,T:p.errT,time:p.errTime};
    const observedI=round(I),W=V*observedI,dW=Math.hypot(observedI*error.V,V*error.I);
    return {m,V,I,ranges,observedI,P,W,dW,error,extended:extendedMode,G,wall,net,stages,total,stalled,state};
  }
  function schedule(p,model,seed) {
    const rand=rng(seed),noise=()=>Math.min(1.95,Math.max(-1.95,gaussian(rand)));
    const times=[],end=model.total;
    // En el análisis ampliado, una potencia próxima al umbral de ebullición
    // puede dar mesetas de meses. Se indica el paso efectivo de esas series.
    const dt=model.extended?Math.max(p.dtm,5*Math.ceil(end/30000)):p.dtm;
    const change=model.stages.find(q=>q.name==='fusion').end;
    const fine=p.fine&&dt>5&&dt===p.dtm;
    const small=fine?Math.max(5,Math.round(dt/10)*5):dt;
    const first=Math.max(0,change-Math.min(120,dt*6)),last=change+Math.min(90,dt*4);
    for(let t=0;t<end-1e-6;t+=fine&&t>=first&&t<last?small:dt){
      const obs=t?round(t+noise()*.42*p.errTime):0;
      if(obs<end-.1)times.push(obs);
    }
    times.push(end);
    const rows=times.map((sec,i)=>{
      const s=model.state(sec);
      return {n:i+1,sec,time:round(sec),T:round(s.T+.46*p.errT*noise(),scale.T),name:s.name};
    });
    function visible(at){
      let lo=0,hi=rows.length;
      while(lo<hi){
        const j=(lo+hi)>>1;
        if(rows[j].sec<=at+1e-8)lo=j+1;else hi=j;
      }
      return lo;
    }
    function reading(at) {
      const n=visible(at),s=rows[Math.max(n-1,0)],b=rows[n];
      if(!b||at<=s.sec+1e-8)return s.T;
      const f=(at-s.sec)/(b.sec-s.sec);
      const e=s.T-model.state(s.sec).T,q=b.T-model.state(b.sec).T;
      return round(model.state(at).T+e+(q-e)*f,scale.T);
    }
    return {rows,dt,small,visible,reading};
  }
  function results(M,seen,limits) {
    const u=M.error,curves={},heat={},latent={};
    for(const key of ['ice','water','vapor']){
      const segment=seen.filter(q=>q.name===key),origin=segment[0];
      const range=limits?.[key]||[0,Infinity];
      const sample=segment.map(q=>{
        const water=key==='water';
        return {num:q.n,x:q.time-origin.time,y:water?q.T-origin.T:q.T,
          dx:water?(q===origin?0:Math.SQRT2*u.time):u.time,
          dy:water?(q===origin?0:Math.SQRT2*u.T):u.T,
          in:q.n>=range[0]&&q.n<=(range[1]??Infinity)};
      });
      const used=sample.filter(q=>q.in),f=used.length>=3?fit(used):null;
      curves[key]={key,segment,points:sample,origin,f};
      if(f&&f.a>0){
        const v=M.W/(M.m*f.a);
        heat[key]={v,e:v*Math.hypot(M.dW/M.W,u.m/M.m,f.da/f.a)};
      }
    }
    function intercept(key,t){
      const {f,origin}=curves[key];
      if(!f||f.a<=0)return null;
      const x=(t-(key==='water'?origin.T:0)-f.b)/f.a;
      // Pendiente y ordenada del mismo ajuste no son independientes.
      const variance=(f.db**2+x*x*f.da**2+2*x*f.cov)/f.a**2+u.time*u.time;
      return {v:x+origin.time,e:Math.sqrt(Math.max(0,variance)),line:true};
    }
    function edge(start,end,fitEdge) {
      if(!start)return {v:0,e:u.time};
      if(fitEdge&&fitEdge.v>=0&&fitEdge.v>=start.time-3*fitEdge.e&&fitEdge.v<=end.time+3*fitEdge.e)return fitEdge;
      return {v:(start.time+end.time)*.5,e:Math.hypot((end.time-start.time)*.5,u.time)};
    }
    for(const [key,a,b,t] of [['fusion','ice','water',0],['vaporization','water','vapor',100]]){
      const prior=seen.filter(p=>p.name===a).at(-1),after=seen.find(p=>p.name===b);
      const inside=seen.filter(p=>p.name===key);
      if(!inside.length)continue;
      const left=edge(prior,inside[0],intercept(a,t));
      const right=after?edge(inside.at(-1),after,intercept(b,t)):null;
      const result=latent[key]={left,right};
      if(!right||left.v>=right.v)continue;
      const duration=right.v-left.v,err=Math.hypot(left.e,right.e);
      const v=M.W*duration/M.m;
      Object.assign(result,{v,e:v*Math.hypot(M.dW/M.W,u.m/M.m,err/duration),duration,err});
    }
    return {heat,curves,latent};
  }
  window.MetHeat={C,L,room,scale,meters,initial,model,schedule,results,extended};
})();
