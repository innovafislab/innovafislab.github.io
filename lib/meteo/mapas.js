/* Leyenda del globo y guardado de mapas con fecha, posición y escala. */
(() => {
  'use strict';
  const C=MetCartography,W=MetWeather,{tr,fmt,save}=MetData;
  const latlon=(s,n=2)=>fmt(Math.abs(s.lat),n)+'° '+(s.lat<0?'S':'N')+' · '+
    fmt(Math.abs(s.lon),n)+'° '+(s.lon<0?tr('O','W'):'E');
  const surface=tr('Superficie','Surface');
  const ground=tr('Bajo el terreno','Below ground');
  const weatherName=mode=>C.isPhoto(mode)?'NASA EOSDIS · '+C.names[mode]:'NOAA GFS';
  const when=mode=>C.isPhoto(mode)?tr('29/10/2024 · mosaico diario','29/10/2024 · daily mosaic'):W.utc;
  function levelLabel(mode,p){
    if(p)return p+' hPa';
    if(mode==='temp'||mode==='rh')return surface+' (2 m)';
    if(mode==='speed')return surface+' (10 m)';
    if(mode==='water'||mode==='cloud')return tr('Columna','Column');
    if(mode==='rate')return surface;
    return '';
  }
  const title=(desc,p)=>[desc.title,levelLabel(desc.mode,p),desc.unit].filter(Boolean).join(' · ');
  function legend(desc,p,o){
    const value=o&&C.reading(o,desc.mode);
    const tick=t=>W.clamp(desc.ratio(t))*100;
    return `<div id="mapName">${title(desc,p)}</div>
      ${desc.rgb?`<div class="bar-scale" style="background:linear-gradient(to right,${desc.colors.join(',')})">
        ${desc.ticks.map(t=>`<span style="left:${tick(t)}%">${fmt(t,0)}</span>`).join('')}
        ${Number.isFinite(value)?`<i style="left:${tick(value)}%"></i>`:''}</div>`:''}
      <div id="mapTime">${desc.photo?'NASA GIBS':'NOAA GFS'} · ${when(desc.mode)}</div>`;
  }
  function format(q,mode){
    const desc=C.style(mode,q.p),v=C.reading(q,mode);
    if(!desc.rgb)return '';
    if(q.hidden)return ground;
    return fmt(v,mode==='gh'||mode==='rh'||mode==='cloud'?0:mode==='rate'&&v<.1?2:1)+' '+desc.unit;
  }
  const captureId=(mode,p)=>{
    if(mode==='temp'&&!p)return 0;
    if(mode==='speed'&&!p)return 1;
    if(mode==='mslp')return 2;
    if(mode==='water'||mode==='rh')return 3;
    if(mode==='temp'&&(p===500||p===700))return 4;
    return -1;
  };
  function capture(map,S,id,done){
    const picture=map.snapshot();
    if(!picture){done(null);return}
    const desc=map.style,{mode,level:p,pin,wind,coast,grid,view}=S;
    const prefix=desc.mode==='viirs'?'VIIRS_20241029':desc.photo?'MODIS_20241029':'GFS_20241029T1200Z';
    const name=prefix+'_'+mode+(p?'_'+p+'hPa':'')+'_'+view.lat.toFixed(2)+'_'+view.lon.toFixed(2)+'_'+String(id).padStart(2,'0')+'.png';
    const date=desc.photo?'2024-10-29':W.when;
    const meta={file:name,date,mode,level:p,pin:{...pin},view:{...view},wind,coast,grid,note:'',id,
      hasPin:map.visible(pin),sites:S.points.map((q,i)=>q&&map.visible(q)?'P'+(i+1)+' '+latlon(q):'').filter(Boolean).join('   ')};
    const c=document.createElement('canvas'),pw=picture.width,ph=picture.height;
    const scale=W.clamp(pw/1030,.83,1.35);
    const header=78,footer=desc.rgb?140:98;
    c.width=Math.max(pw,Math.ceil(610*scale));c.height=ph+Math.round(scale*(header+footer));
    const a=c.getContext('2d',{alpha:false}),width=c.width/scale;
    a.scale(scale,scale);a.fillStyle='#061425';a.fillRect(0,0,width,c.height/scale);
    a.drawImage(picture,(width-pw/scale)/2,header,pw/scale,ph/scale);
    function text(s,y,size,bold=false,x=20,color='#d1e5fb',align='left'){
      a.textAlign=align;a.fillStyle=color;
      a.font=(bold?'650 ':'')+size+'px system-ui, sans-serif';
      a.fillText(s,x,y,width-40);
    }
    text(title(desc,p),31,22,true,20,'#ffffff');
    text(weatherName(mode)+'   ·   '+when(mode),58,16);
    a.translate(0,ph/scale+header);
    let at=21;
    if(desc.rgb){
      const size=width-80;
      const grad=a.createLinearGradient(40,0,size+40,0);
      desc.colors.forEach((v,i)=>grad.addColorStop(i/(desc.colors.length-1),v));
      a.fillStyle=grad;a.fillRect(40,9,size,12);
      for(const v of desc.ticks)text(fmt(v,0),40,15,true,40+size*desc.ratio(v),'#fff','center');
      at=65;
    }
    const q=W.observation(pin.lon,pin.lat,p);
    const data=desc.rgb?format(q,mode):'';
    const air=p?tr(' · Rayado bajo el terreno',' · Hatching below ground'):'';
    const origin=tr('Centro','Centre')+'  '+latlon(view);
    const value=meta.hasPin?'     ⊕  '+latlon(pin)+(data?'   '+data:''):'';
    text(origin+value,at,15,true);
    const label=wind?'  '+tr(' · Flechas de viento GFS',' · GFS wind arrows')+' '+(p?p+' hPa':'10 m')+(desc.photo?' (12 UTC)':''):'';
    text('INNOVA-FIS-LAB'+label+air,at+23,14);
    const credit=(desc.mode==='viirs'?'NASA GIBS / Worldview · VIIRS NOAA-20':desc.photo?'NASA GIBS / Worldview · MODIS':desc.rgb?'NOAA / NCEP · GFS f000':'NASA Blue Marble · NOAA / NCEP GFS')+(coast?' · Natural Earth':'');
    text(credit,at+45,13);
    if(meta.sites)text(meta.sites,at+64,13);
    c.toBlob(blob=>{
      if(!blob){done(null);return}
      save(blob,name);done(meta);
    },'image/png');
  }
  window.MetMaps={surface,ground,weatherName,when,levelLabel,title,legend,format,captureId,capture,latlon};
})();
