/* Banco de irradiación. Modelo de transferencia para una fuente, un
 * espectro y una carga fijos. Unidades internas en m, V y lx. */
(() => {
  'use strict';
  const foot=.3048,candela=1090;
  // Iluminancia del fondo sobre el plano de medida. Modelamos un campo
  // difuso para comparar la ordenada del ajuste con la lámpara apagada.
  const background=s=>[.07,5.2,316][s.room]??5.2;
  // El filamento vertical tiene 16 mm de alto y 3 mm de diámetro.
  // Integramos cos(θ) / r² sobre la superficie de 99 × 88 mm con
  // cuadratura de Gauss, incluyendo la variación de r al girarla.
  const quad=[[-Math.sqrt(.6),5/18],[0,8/18],[Math.sqrt(.6),5/18]];
  const filament=[[-.008/Math.sqrt(3),-.00106],[-.008/Math.sqrt(3),.00106],
    [.008/Math.sqrt(3),-.00106],[.008/Math.sqrt(3),.00106]];
  function transfer(d,alpha,dy=0,dz=0){
    const a=alpha*Math.PI/180,nx=Math.sin(a),nz=Math.cos(a);
    let sum=0;
    for(const [Y,Z] of filament){
      // La proyección escalar sobre la normal no depende del punto
      // elegido en el plano. Se excluye la cara trasera del panel.
      const dot=Math.max(0,d*nx+(Z+dz)*nz);
      for(const [i,wi] of quad){
        const u=.0495*i,x=d-u*nz,z=Z+dz+u*nx;
        for(const [j,wj] of quad){
          const y=Y+dy-.044*j;
          sum+=wi*wj*dot/(x*x+y*y+z*z)**1.5;
        }
      }
    }
    return sum/filament.length;
  }
  const indirect=.0054,load=22;
  const toVolts=(s,flux)=>load*6.64e-6*(flux+background(s));
  // Mientras se cambia el detector, ambos medidores siguen conectados.
  // El cono tiene la misma apertura y penumbra que el foco de la escena.
  // El emisor y las posiciones en la escena se expresan en milímetros.
  const outer=Math.cos(.645),inner=Math.cos(.645*.51);
  function moving(s,emitter,cell,probe){
    function beam({position:p}){
      const x=(emitter.x-p.x)/1000,y=-p.y/1000,z=(emitter.z-p.z)/1000;
      const r=Math.hypot(x,y,z),k=Math.max(0,Math.min(1,(x/r-outer)/(inner-outer)));
      return {x,y,z,r,I:s.power?candela*k*k*(3-2*k):0};
    }
    const a=beam(cell),theta=cell.rotation.y;
    const direct=transfer(a.x,s.alpha+theta*180/Math.PI,a.y,a.z);
    const diffuse=Math.max(0,Math.cos(theta))/a.r**2;
    const b=beam(probe),yaw=probe.rotation.y;
    const mu=Math.max(0,(b.x*Math.cos(yaw)-b.z*Math.sin(yaw))/b.r);
    const D=Math.hypot(b.r,.0195);
    return {voltage:toVolts(s,a.I*((1-indirect)*direct+indirect*diffuse)),
      lux:s.cap?0:background(s)+b.I*mu*2/(D*(D+b.r))};
  }
  function light(s){
    const d=s.dist/1000,pv=s.unit==='V',power=s.power?candela:0;
    const incident=pv?power*((1-indirect)*transfer(d,s.alpha)+indirect/(d*d)):0;
    // Corriente eficaz para el espectro de esta lámpara y seis celdas
    // en serie. La tensión se mide con una resistencia en paralelo.
    const voltage=toVolts(s,incident);
    // Media del flujo normal sobre un receptor circular de radio R.
    // 2/R² ∫ r d (d²+r²)^(-3/2) dr = 2/[D(D+d)].
    const D=Math.hypot(d,.0195),direct=pv?0:power*2/(D*(D+d));
    return {voltage,lux:s.cap?0:direct+background(s)};
  }
  const rangesV=[.2,2,20,200,1000,0],rangesLx=[0,2000,20000,50000],rangesFc=[0,200,2000,5000];
  const off={on:false,over:false,screen:'',unit:'',status:'',value:NaN};
  function multimeter(v,range){
    if(!range)return off;
    const step=range>=1000?1:range/2000;
    const count=Math.round(Math.max(0,v)/step),value=+(count*step).toFixed(4);
    const unit=range<1?'mV':'V',digits=range<1?1:-Math.round(Math.log10(step));
    const over=count>=2000||value>range;
    const screen=over?'1   ':(value*(range<1?1000:1)).toFixed(digits);
    return {on:true,unit,screen,status:'DC',value,step,over,digits};
  }
  // Tres escalas por unidad, con selectores comunes. En las escalas
  // superiores se leen las cifras de la pantalla por el multiplicador.
  function photometer(lux,fc,setting,offset=0){
    if(setting===0)return {...off,range:0};
    const level=(lux+offset)*(fc?foot**2:1);
    const range=setting<0?(level<(fc?199.95:1999.5)?1:level<(fc?1999.5:19995)?2:3):setting;
    const step=(fc?[0,.1,1,10]:[0,1,10,100])[range],max=(fc?rangesFc:rangesLx)[range];
    const value=+(Math.round(level/step)*step).toFixed(1),over=range===3?value>max:value>=max;
    const multiplier=Math.max(step,1),digits=step<1?1:0;
    const screen=over?'1   ':(value/multiplier).toFixed(digits);
    return {on:true,unit:fc?'fc':'lx',screen,status:multiplier>1?'×'+multiplier:'',value,step,over,digits,range};
  }
  window.MetPhoto={transfer,light,moving,multimeter,photometer,rangesV,rangesLx,rangesFc};
})();
