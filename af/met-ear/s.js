/* ================= los sonidos de la práctica ================= */
// Al tocar un punto, al cambiar de nivel o al pedir el viento se oye, unos segundos, el que sopla en el punto marcado a la altura elegida: más fuerte y más agudo cuanto más rápido, con sus rachas. En la capa de lluvia, la que cae allí. Después, silencio. Mientras suena, unas ondas al lado de la lectura dicen qué es. Nada más suena: ni los botones ni el globo hacen ruido
const sV1=SON.soplo(null,{f:260,q:.6,s:.35}),sV2=SON.soplo(null,{f:700,q:.8,s:.30}),sV3=SON.soplo(null,{f:1500,q:3.2,bl:true,s:.30}),sLl=SON.agua(null,{fc:9500}),RA=[0,0,0],DURA=4.4;let OYE=99;
function sonar(dt,on){const vi=vientoOn(),ll=S.capa==='lluv',p=pV();if(cam('o',[S.lo,S.la,vi&&'v'+p,ll].join())&&(vi||ll))OYE=0;
 const F=p?'altura':'superficie',ya=ll&&!vi?LISTO.superficie:LISTO[F]&&(!p||LISTO.perfiles);if(!vi&&!ll)OYE=99;else if(ya)OYE+=dt;const en=OYE<DURA&&ya?Math.min(1,OYE/.45)*Math.min(1,(DURA-OYE)/2.2):0,v=vi&&en&&!suelo(S.lo,S.la,p)?viento(S.lo,S.la,p).m:0,l=ll&&en?vale('rate',S.lo,S.la):0;
 for(let i=0;i<3;i++)RA[i]+=(-RA[i]*(.55+.5*i)+(Math.random()-.5)*(3.2+2*i))*dt;const k=Math.min(1.5,v/28)*Math.max(.35,1+.36*RA[0]+.18*RA[1]);
 sV1.set(v?.072*Math.pow(k,.8)*en:0,190+260*k);sV2.set(v?.078*Math.pow(k,1.1)*en:0,430+760*k);sV3.set(v>9?.018*Math.pow(k,1.8)*(1+.5*RA[2])*en:0,900+1150*k);sLl.set(l>.05?{Q:4*Math.pow(l,.7)*en,v:1.6,k:1.8}:{Q:0,v:1});ondas(on&&(v>.4||l>.05)&&en>.04);}
//@@FILE ../common/met_voz.js
