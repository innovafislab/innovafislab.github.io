/* ================= el mueble de la mesa, con sus cajones ================= */
// Para cuando la mesa se ve por delante. Es el mueble que pone tablero() en fis_sala2.js, sin el laboratorio de detrás: bajo el tablero, una baranda de tubo gris; debajo, algo metidos, los cajones, de 45 cm, con su rendija y su tirador redondeado. cajones() se llama una vez, antes del primer dibujo
const cajones=()=>BANCO.traverse(q=>{const c=q.isMesh&&q.material.userData.o;if(!c||c.id!=='mueble'||c.fis)return;c.fis=1;const f=v=>v.toFixed(4),y0=SCN.edge?SCN.edge.t:.030;
 c.frag=`{float y=-(vOP.y+${f(y0)}),x=vOP.x,w=max(gW,1e-5);vec4 a=texture2D(tN,vec2(vOP.x+vOP.z,vOP.y)*2.3);diffuseColor.rgb*=vec3(.96,.945,.915)*(.955+.08*a.g);
float ba=1.-smoothstep(.046-w,.046+w,y),X=(x-(${f((TBL.x0+TBL.x1)/2)}))/.45+.5,c=(fract(X)-.5)*.45,g=.225-abs(c),r=(y-.052)/.152,h=fract(r)*.152;
// j: 0, en la rendija entre dos frentes (2,6 mm), con su grosor de verdad en cada dirección; de: solo por delante y por detrás, que los costados son lisos
vec2 wj=max(fwidth(vec2(x,y)),vec2(1e-5)),jj=clamp((.0013-vec2(g,min(h,.152-h)))/wj+.5,0.,1.)*min(vec2(1.),.0026/wj);float j=1.-max(jj.x,jj.y),de=step(.5,abs(vON.z));if(y<.052||de<.5)j=1.;vec3 cj=diffuseColor.rgb*(1.-.78*(1.-j));
float t1=de*(1.-smoothstep(.0048,.0048+w,length(vec2(max(abs(c)-.0632,0.),h-.046)))),t2=de*(1.-smoothstep(.050,.078,abs(c)))*smoothstep(.030,.052,h)*(1.-smoothstep(.054,.074,h));if(y>.052){cj*=1.-.38*t2;cj=mix(cj,vec3(.40,.41,.42)*(.62+1.30*smoothstep(.0515,.0425,h)),t1);}
cj*=1.-.55*exp(-max(y-.046,0.)*26.);diffuseColor.rgb=mix(cj,vec3(.46,.47,.48)*(1.+.30*smoothstep(.020,.008,abs(y-.018))),ba);diffuseColor.rgb*=1.-.80*exp(-y*150.);}`});
