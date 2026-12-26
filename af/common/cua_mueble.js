/* ================= el mueble de debajo de la mesa, gris cálido y con cajones (prácticas de Cuántica) ================= */
// El mismo que llevan los demás bloques (fai_mueble.js y mueble_mate.js, del motor 2), con el sombreador de este: bajo el tablero, una baranda de tubo gris; debajo, algo metidos, los cajones, en un número entero a lo ancho, con su rendija de 2,6 mm y su tirador redondeado. Los cajones, solo por delante. Va en mods, detrás de cua_motor.js
BANCO.traverse(q=>{const m=q.isMesh&&q.material,o=m&&m.userData.o;if(!o||o.id!=='mueble')return;const f=v=>v.toFixed(5),t=SCN.edge?SCN.edge.t:.030,w=TBL.x1-TBL.x0-(SCN.edge?.150:.068)+.012,n=Math.max(1,Math.round(w/.45)),h=f(w/n);
 o.cu=`{float y=-(oP.y+${f(t)}),x=oP.x-(${f((TBL.x0+TBL.x1)/2)}),w=max(length(fwidth(oP)),1e-5);D=vec3(${lin('#9d9585').toArray().map(f).join(',')})*(.955+.08*texture2D(tN,vec2(oP.x+oP.z,oP.y)*2.3).g);
float ba=1.-smoothstep(.046-w,.046+w,y),X=x/${h}+${f(n/2)},c=(fract(X)-.5)*${h},g=${h}*.5-abs(c),R=(y-.052)/.152,h=fract(R)*.152,de=step(.5,oN.z);
// j: 0, en la rendija entre dos frentes, con su grosor de verdad en cada dirección; t1: el tirador; t2: la sombra que da
vec2 wj=max(fwidth(vec2(x,y)),vec2(1e-5)),jj=clamp((.0013-vec2(g,min(h,.152-h)))/wj+.5,0.,1.)*min(vec2(1.),.0026/wj);float j=1.-max(jj.x,jj.y);if(y<.048||de<.5)j=1.;vec3 cj=D*(1.-.78*(1.-j));
float t1=de*(1.-smoothstep(.0048,.0048+w,length(vec2(max(abs(c)-.0632,0.),h-.046)))),t2=de*(1.-smoothstep(.050,.078,abs(c)))*smoothstep(.030,.052,h)*(1.-smoothstep(.054,.074,h));if(y>.052){cj*=1.-.38*t2;cj=mix(cj,vec3(.46,.47,.48)*(.62+.90*smoothstep(.0515,.0425,h)),t1);}
cj*=1.-.55*exp(-max(y-.046,0.)*26.);D=mix(cj,vec3(.42,.445,.465)*(1.+.24*smoothstep(.020,.008,abs(y-.018))),ba)*(1.-.80*exp(-y*150.));}`});
