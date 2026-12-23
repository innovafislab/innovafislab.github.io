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
        // Un único recuento de los ceros del prefijo de Rice. Los
        // octetos completos a cero ya no se leen bit por bit.
        let q=0;
        while(!buffer){
          if(at>=bytes.length)throw Error('GFS · EOF');
          q+=bits;bits=8;buffer=bytes[at++];
        }
        const zeros=31-Math.clz32(buffer&-buffer);
        bits-=zeros+1;buffer>>>=zeros+1;
        const v=((q+zeros)<<k)+take(k);
        d=(v>>>1)^-(v&1);
      }
      const col=i%w,a=col?out[i-1]:0,b=i>=w?out[i-w]:0,c=col&&i>=w?out[i-1-w]:0;
      const lo=Math.min(a,b),hi=Math.max(a,b);
      out[i]=(c>=hi?lo:c<=lo?hi:a+b-c)+d;
    }
    return out;
  }
  const crcTable=Uint32Array.from({length:256},(_,j)=>{
    let q=j;
    for(let k=0;k<8;k++)q=q&1?(q>>>1)^0xedb88320:q>>>1;
    return q;
  });
  // Fin (exclusivo) y CRC32 de cada par de mallas, en el orden de fields.
  // Los tramos pertenecen al mismo análisis GFS. Al cambiar de presión
  // solo se descargan las componentes de ese nivel que falten.
  const ranges={
    superficie:[
      [50386,0x9786a449],[92440,0x23568e4e],[134498,0x527debd0],[174953,0x2d20b912],
      [244817,0x043ad2f7],[301270,0xe5a4d6bd],[307390,0x5c5bd24c],[348552,0xdc8fe962],
      [412265,0x6e3323b7],[466844,0x3dd51815],[487124,0xcb6b4ede]
    ],
    perfiles:[
      [47650,0x56ed3d33],[85703,0x7bcb0790],[131725,0x646cfecd],[165087,0x7d735ab7],
      [205509,0x838c9d73],[237827,0x5746ae46],[276613,0x8e799a36],[310995,0x1d9d3777],
      [350331,0xd5e652f4],[388635,0x62674eee]
    ],
    altura:[
      [42536,0x3f5cff61],[85133,0xf6416339],[127154,0xbeade014],[170468,0x39a11c53],
      [213842,0x0d9c56b9],[263699,0xceab93e7],[306011,0x1c14a8a0],[348654,0xd0043e21],
      [399305,0x63472428],[443276,0xfcad2882],[487484,0x9355cb05],[539002,0x0461ad71],
      [586102,0x5459f498],[633368,0xb6818601],[682723,0x2d43494b]
    ]
  };
  function crc32(bytes,begin=0,end=bytes.length){
    let crc=0xffffffff;
    for(let i=begin;i<end;i++)crc=crcTable[(crc^bytes[i])&255]^(crc>>>8);
    return ~crc>>>0;
  }
  // Para dibujar las nubes se conservan tres coberturas independientes
  // LCDC, MCDC, HCDC, sin el submuestreo de color de una foto. CLD1:
  // tamaño, 10 bits de estado bajo, 10 opacidades, frecuencias rANS por
  // par de vecinos (oeste y norte), estado inicial, flujo y CRC32.
  // El lector numérico consulta TCDC del análisis, nunca esta textura.
  function decodeSky(buf){
    const src=new Uint8Array(buf),v=new DataView(buf),end=buf.byteLength-4;
    const bad=()=>{throw Error('GFS · LCDC/MCDC/HCDC')};
    if(end<2024||v.getUint32(0)!==0x434c4431||v.getUint16(4,true)!==1440||
        v.getUint16(6,true)!==721||src[8]!==10||src[9]!==10||crc32(src,0,end)!==v.getUint32(end,true))bad();
    const width=1440,height=721,table=new Uint32Array(100*1024);
    let at=20;
    for(let i=0;i<100;i++){
      let total=0;
      for(let j=0;j<10;j++){
        const count=v.getUint16(at,true);at+=2;
        if(!count||count+total>1024)bad();
        const code=(j<<20)|(count<<10);
        for(let k=0;k<count;k++)table[(i<<10)+total+k]=code+k;
        total+=count;
      }
      if(total!==1024)bad();
    }
    const data=new Uint8Array(width*height*4).fill(255),north=new Uint8Array(width);
    let state=v.getUint32(at,true);at+=4;
    for(let c=0;c<3;c++){
      north.fill(0);
      let i=c;
      for(let y=0;y<height;y++){
        let left=0;
        for(let x=0;x<width;x++,i+=4){
          const item=table[((left*10+north[x])<<10)+(state&1023)];
          left=north[x]=item>>>20;
          data[i]=src[10+left];
          state=(state>>>10)*((item>>>10)&1023)+(item&1023);
          while(state<1048576){
            if(at>=end)bad();
            state=state*256+src[at++];
          }
        }
      }
    }
    if(state!==1048576||at!==end)bad();
    return {width,height,data};
  }
  function decode(kind,buf){
    const view=new DataView(buf),bytes=new Uint8Array(buf);
    const group=fields[kind];
    const end=bytes.length-4;
    if(end<10||view.getUint32(0)!==0x47465331||view.getUint32(4,true)!==20241029||
       bytes[8]!==12||bytes[9]!==group.length)throw Error('GFS · '+kind);
    if(crc32(bytes,0,end)!==view.getUint32(end,true))throw Error('GFS · CRC');
    return readFields(buf,group,10,end);
  }
  function readFields(buf,group,offset,end){
    const view=new DataView(buf);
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
        const result=f===.1?new Float64Array(a.length):new Float32Array(a.length);
        if(f===.1)for(let i=0;i<a.length;i++)result[i]=a[i]/10;
        else for(let i=0;i<a.length;i++)result[i]=a[i]*f;
        return result;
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
  // Si el servidor o la red del aula no admiten Range, se acepta también
  // el archivo completo. Verificar cada bloque antes de exponer sus datos.
  const start=(index,i)=>i===0?10:index[i-1][0];
  async function part(kind,i,j) {
    const file=kind+'.bin',index=ranges[kind];
    const left=start(index,i),right=start(index,j);
    if(i>0||j<index.length){
      let response;
      try{
        response=await fetch(link+file,{headers:{Range:'bytes='+left+'-'+(right-1)}});
      }catch{ /* Red sin soporte para rangos. */ }
      if(response?.status===200)return decode(kind,await response.arrayBuffer());
      if(response?.status===206){
        const buf=await response.arrayBuffer(),bytes=new Uint8Array(buf);
        let valid=buf.byteLength===right-left;
        for(let k=i;valid&&k<j;k++){
          const [limit,crc]=index[k];
          valid=crc32(bytes,start(index,k)-left,limit-left)===crc;
        }
        if(valid)return readFields(buf,fields[kind].slice(i,j),0,right-left);
      }
    }
    return decode(kind,await fetchData(file));
  }
  async function load(kind,needed=fields[kind]){
    const list=fields[kind],jobs=new Set();
    const missing=k=>needed.includes(k)&&!store[k]&&!loading.has(k);
    for(let i=0;i<list.length;){
      const key=list[i];
      if(!needed.includes(key)||store[key]){i++;continue}
      if(loading.has(key)){jobs.add(loading.get(key));i++;continue}
      let j=i+1;
      while(j<list.length&&missing(list[j]))j++;
      const batch=list.slice(i,j);
      const job=part(kind,i,j).finally(()=>{for(const k of batch)loading.delete(k)});
      for(const k of batch)loading.set(k,job);
      jobs.add(job);i=j;
    }
    await Promise.all(jobs);
    return store;
  }
  const ready=(kind,keys=fields[kind])=>keys.every(k=>!!store[k]);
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
    return gridValue(a,wrap(lon),clamp(lat,-90,90));
  }
  // Para recorrer una imagen, resolver la matriz una sola vez. Las
  // coordenadas que devuelve camera.invert ya están normalizadas.
  function gridValue(a,lon,lat){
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
    const cosL=Math.cos(L),sinL=Math.sin(L);
    function invert(px,py,out={},normal=false){
      let u=(px-x)/r,v=(y-py)/r,rr=u*u+v*v;
      if(rr>1+1e-10)return null;
      const mu=Math.sqrt(Math.max(0,1-rr)),z=(distance*rr+k*k*mu)/(rr+k*k);
      const f=(distance-z)/k;u*=f;v*=f;
      const x0=z*c-v*s,z0=clamp(z*s+v*c,-1,1);
      out.lon=wrap(lon+Math.atan2(u,x0)/deg);
      out.lat=Math.asin(z0)/deg;out.z=z;
      if(normal){
        // Normal geocéntrica y coseno de salida para el sombreado 2D.
        out.nx=x0*cosL-u*sinL;out.ny=x0*sinL+u*cosL;out.nz=z0;out.mu=mu;
      }
      return out;
    }
    return {lon,lat,x,y,r,c,s,horizon,project,invert};
  }
  window.MetWeather={when,utc,deg,wrap,clamp,distance,levels,zRef,link,grid,fields,scale,store,decode,load,ready,decodeSky,
    fetchData,local,value,gridValue,below,observation,profile,analyse,camera};
})();
