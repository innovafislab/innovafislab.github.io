/* ================= los sonidos de la práctica ================= */
// Cuando se dibuja el viento, se oye el que hace en el punto marcado, a la altura elegida: más fuerte y más agudo cuanto más rápido, con sus rachas. En la capa de lluvia, la que cae allí. Y suenan los mandos, el dedo sobre el globo y la cámara al guardar una imagen
const sV1=SON.soplo(null,{f:260,q:.6,s:.35}),sV2=SON.soplo(null,{f:700,q:.8,s:.30}),sV3=SON.soplo(null,{f:1500,q:3.2,bl:true,s:.30}),sLl=SON.agua(null,{fc:9500}),RA=[0,0,0];let vS=0;
function sonar(dt){let v=0;if(vientoOn()){const p=pV();if(LISTO[p?'altura':'superficie']&&(!p||LISTO.perfiles)&&!suelo(S.lo,S.la,p))v=viento(S.lo,S.la,p).m}vS+=(v-vS)*(1-Math.exp(-dt/.5));if(vS<.05&&!v)vS=0;
 for(let i=0;i<3;i++)RA[i]+=(-RA[i]*(.55+.5*i)+(Math.random()-.5)*(3.2+2*i))*dt;const r=1+.42*RA[0]+.22*RA[1],k=Math.min(1.5,vS/28)*Math.max(.3,r);
 sV1.set(vS?.135*Math.pow(k,.8):0,190+260*k);sV2.set(vS?.150*Math.pow(k,1.1):0,430+760*k);sV3.set(vS>9?.040*Math.pow(k,1.8)*(1+.5*RA[2]):0,900+1150*k);
 {const l=S.capa==='lluv'&&LISTO.superficie?vale('rate',S.lo,S.la):0;sLl.set(l>.05?{Q:7*Math.pow(l,.7),v:1.6,k:1.8}:{Q:0,v:1})}
 if(cam('c',S.capa))SON.golpe('clic',{v:.20,r:1.05});if(cam('n',S.niv))SON.golpe('salto',{v:.24,r:1.15});if(cam('h',S.hora))SON.golpe('dedo',{v:.20,r:1.5});if(cam('t',SO.toca))SON.golpe('dedo',{v:.42});if(cam('f',SO.foto||0)){SON.golpe('clic',{v:.30,r:1.25});SON.golpe('salto',{v:.26,r:1.5,t:.07})}if(cam('a',AUGON))SON.golpe('clic',{v:.20,r:1.05})}
