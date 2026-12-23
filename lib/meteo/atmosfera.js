/* Observación meteorológica. Análisis GFS del 29-10-2024, 12 UTC (f000).
 * https://noaa-gfs-bdp-pds.s3.amazonaws.com/gfs.20241029/12/atmos/gfs.t12z.pgrb2.0p25.f000
 * Recorte de 0,25° en torno a la península ibérica y submuestreo global
 * de 1°. Las alturas se guardan en m geopotenciales. La temperatura del
 * aire a 2 m y el viento a 10 m se tratan como observaciones de superficie.
 * El archivo corresponde a un único análisis. La animación sigue un campo
 * estacionario, sin inventar observaciones de otras horas. */
(() => {
  'use strict';
  const {tr,fit}=MetData;
  const when='2024-10-29T12:00',utc='29/10/2024 · 12:00 UTC';
  const levels=[1000,850,700,500,250],zRef=[.11,1.46,3.01,5.57,10.5];
  const deg=Math.PI/180;
  const wrap=x=>x-360*Math.floor((x+180)/360);
  const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(n,hi));
  const grid=[{w:360,h:181,west:0,north:90,scale:1},{w:165,h:129,west:-22,north:55,scale:4}];
  const link='lib/meteo/tierra/';
  const fields={
    superficie:['t0','u0','v0','r0','ps','z0','land','mslp','cloud','water','rate'],
    perfiles:levels.flatMap(k=>['t'+k,'z'+k]),
    altura:levels.flatMap(k=>['u'+k,'v'+k,'r'+k])
  };
  const scale=k=>({'u':.25,'v':.25,'t':.1,'r':1,'z':1})[k[0]]&&/\d/.test(k[1])?
    ({u:.25,v:.25,t:.1,r:1,z:1})[k[0]]:({ps:.1,mslp:.1,rate:.1,water:.1})[k]||1;
  const store={},loading=new Map();
  // Los enteros se codifican con predicción espacial y códigos de Rice
  // por bloques de 32 muestras. No se necesita un lector GRIB en el equipo.
  function unpack(bytes,n,w){
    const out=new Int16Array(n);
    let at=0,bits=0,buffer=0;
    function take(len){
      while(bits<len){
        if(at>=bytes.length)throw Error('GFS · EOF');
        buffer|=bytes[at++]<<bits;bits+=8;
      }
      const v=buffer&((1<<len)-1);
      buffer>>>=len;bits-=len;
      return v;
    }
    let k=0;
    for(let i=0;i<n;i++){
      if((i&31)===0)k=take(4);
      let d=0;
      if(k!==15){
        let q=0;
        while(!take(1))q++;
        const v=(q<<k)+take(k);
        d=(v>>>1)^-(v&1);
      }
      const a=i%w?out[i-1]:0,b=i>=w?out[i-w]:0,c=i%w&&i>=w?out[i-1-w]:0;
      out[i]=clamp(a+b-c,Math.min(a,b),Math.max(a,b))+d;
    }
    return out;
  }
  const crcTable=Uint32Array.from({length:256},(_,j)=>{
    let q=j;
    for(let k=0;k<8;k++)q=q&1?(q>>>1)^0xedb88320:q>>>1;
    return q;
  });
  function decode(kind,buf){
    const view=new DataView(buf),bytes=new Uint8Array(buf);
    const group=fields[kind];
    const end=bytes.length-4;
    if(end<10||view.getUint32(0)!==0x47465331||view.getUint32(4,true)!==20241029||
       bytes[8]!==12||bytes[9]!==group.length)throw Error('GFS · '+kind);
    let crc=0xffffffff;
    for(let i=0;i<end;i++)crc=crcTable[(crc^bytes[i])&255]^(crc>>>8);
    if((~crc>>>0)!==view.getUint32(end,true))throw Error('GFS · CRC');
    let offset=10;
    const values={};
    for(const k of group){
      const f=scale(k);
      values[k]=grid.map(({w,h})=>{
        const bytes=view.getUint32(offset,true);offset+=4;
        const a=unpack(new Uint8Array(buf,offset,bytes),w*h,w);
        offset+=bytes;
        // Conservar las décimas originales del GRIB cuantificado al exportar.
        // Las alturas y los porcentajes ya son enteros y no requieren copia.
        if(f===1)return a;
        return f===.1?Float64Array.from(a,x=>x/10):Float32Array.from(a,x=>x*f);
      });
    }
    if(offset!==end)throw Error('GFS · '+end);
    Object.assign(store,values);
    return values;
  }
  async function fetchData(file){
    const r=await fetch(link+file);
    if(!r.ok)throw Error(file+' · '+r.status);
    return r.arrayBuffer();
  }
  function load(kind){
    if(!loading.has(kind)){
      const handle=fetchData(kind+'.bin').then(buf=>decode(kind,buf)).catch(err=>{
        loading.delete(kind);throw err;
      });
      loading.set(kind,handle);
    }
    return loading.get(kind);
  }
  const ready=kind=>!!store[fields[kind][0]];
  // Interpolación bilineal. La primera columna vuelve a aparecer después
  // de 359° E. En el borde del recorte se funden ambas mallas en 1°.
  function bilinear(arr,x,y,w,h,cycle){
    if(cycle&&x>=w)x=0;
    const i=Math.floor(x),j=Math.min(h-2,Math.floor(y));
    const a=cycle&&i===w-1?1-w:1,k=j*w+i,fx=x-i,fy=y-j;
    const north=arr[k]+fx*(arr[k+a]-arr[k]);
    const south=arr[k+w]+fx*(arr[k+w+a]-arr[k+w]);
    return north+fy*(south-north);
  }
  const local=(lon,lat)=>clamp(Math.min(lon+22,19-lon,55-lat,lat-23));
  function value(k,lon,lat){
    const a=store[k];
    if(!a)return NaN;
    lon=wrap(lon);lat=clamp(lat,-90,90);
    const blend=local(lon,lat);
    const global=blend>=1?0:bilinear(a[0],lon<0?lon+360:lon,90-lat,360,181,true);
    if(blend<=0)return global;
    const region=bilinear(a[1],(lon+22)*4,(55-lat)*4,165,129,false);
    return global+blend*(region-global);
  }
  function below(lon,lat,p){
    return p>0&&(p>value('ps',lon,lat)||value('z'+p,lon,lat)<value('z0',lon,lat));
  }
  function observation(lon,lat,p=0){
    const get=k=>value(k,lon,lat),hidden=below(lon,lat,p);
    const level=k=>hidden?NaN:get(k+p);
    const u=level('u'),v=level('v'),speed=Math.hypot(u,v);
    const direction=speed<.25?NaN:(Math.atan2(-u,-v)/deg+360)%360;
    return {lon:wrap(lon),lat,p,hidden,t:level('t'),z:level('z'),rh:level('r'),u,v,speed,direction,
      ps:get('ps'),h:get('z0'),land:get('land'),mslp:get('mslp'),cloud:get('cloud'),
      water:get('water'),rate:get('rate'),step:local(wrap(lon),lat)};
  }
  function profile(lon,lat,type='',note=''){
    const a=observation(lon,lat);
    const layers=levels.map(p=>observation(lon,lat,p));
    if(!Number.isFinite(a.t)||layers.some(q=>!q.hidden&&!Number.isFinite(q.t+q.z)))throw Error(
      tr('Faltan datos del perfil.','Profile data are missing.'));
    return {lon:wrap(lon),lat,type,note,date:when,mode:'GFS',ps:a.ps,h:a.h,ts:a.t,
      rows:layers.map(q=>({p:q.p,t:q.hidden?null:q.t,z:q.hidden?null:q.z/1000,use:!q.hidden}))};
  }
  function analyse(site,actual=false){
    // No introducir TSfc en la regresión. Una fila sin valor o bajo tierra
    // queda también fuera de la búsqueda de inversiones.
    const rows=site.rows.map((v,j)=>({...v,y:v.t,x:actual?v.z:zRef[j],num:v.p}));
    const pts=rows.filter(q=>q.use&&Number.isFinite(q.y)&&Number.isFinite(q.x));
    const f=fit(pts);
    const differences=[];
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i];
      if(!(b.x>a.x))continue;
      differences.push({start:a.p,end:b.p,dz:b.x-a.x,dT:b.y-a.y,inversion:b.y>a.y,
        rate:-(b.y-a.y)/(b.x-a.x)});
    }
    const base=pts.find(q=>q.p===1000);
    return {rows,pts,f,gamma:f?-f.a:NaN,error:f?.da??NaN,differences,
      dt:base&&Number.isFinite(site.ts)?site.ts-base.y:NaN};
  }
  // Perspectiva finita de una esfera. La coordenada z apunta al observador,
  // el radio se mide en píxeles hasta el horizonte, no al ecuador.
  const distance=4.2,k=Math.sqrt(distance**2-1);
  function camera(lon,lat,x,y,r){
    const L=lon*deg,F=lat*deg,c=Math.cos(F),s=Math.sin(F),horizon=1/distance;
    function project(lo,la,out={}){
      const a=lo*deg-L,b=la*deg,cb=Math.cos(b),sb=Math.sin(b);
      const q=cb*Math.cos(a),z=c*q+s*sb;
      const scale=r*k/(distance-z);
      out.x=x+scale*cb*Math.sin(a);
      out.y=y-scale*(c*sb-s*q);out.z=z;out.front=z>=horizon;
      return out;
    }
    function invert(px,py,out={}){
      let u=(px-x)/r,v=(y-py)/r,rr=u*u+v*v;
      if(rr>1+1e-10)return null;
      const z=(distance*rr+k*k*Math.sqrt(Math.max(0,1-rr)))/(rr+k*k);
      const f=(distance-z)/k;u*=f;v*=f;
      out.lon=wrap(lon+Math.atan2(u,z*c-v*s)/deg);
      out.lat=Math.asin(clamp(z*s+v*c,-1,1))/deg;out.z=z;
      return out;
    }
    return {lon,lat,x,y,r,c,s,horizon,project,invert};
  }
  window.MetWeather={when,utc,deg,wrap,clamp,distance,levels,zRef,link,grid,fields,scale,store,decode,load,ready,
    fetchData,local,value,below,observation,profile,analyse,camera};
})();
