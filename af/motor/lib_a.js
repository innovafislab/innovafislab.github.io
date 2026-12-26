
/* ================= materiales de las piezas ================= */
const M={
 ano:mat('#1b1c1e',.40,.12,{grain:.000016,gs:.024,cloud:.30,scr:.30}),   // aluminio anodizado negro
 pla:mat('#1c1d1f',.50,0,{grain:.000034,gs:.030,cloud:.22,scr:.22}),     // plástico negro
 las:mat('#1e1f21',.46,.08,{grain:.000046,gs:.040,cloud:.25,scr:.35,wear:.45,wcol:'#6d7073'}),   // chapa pintada de negro
 alu:mat('#c9ccd0',.30,.92,{brush:2,scr:.30,cloud:.2}),                  // aluminio cepillado
 aluv:mat('#c9ccd0',.34,.90,{brush:1,scr:.25,cloud:.25}),                // aluminio torneado
 nik:mat('#d3d4d2',.20,.95,{cloud:.35,scr:.30}),                         // níquel: tornillos y varillas
 ste:mat('#d3d6d9',.19,.95,{cloud:.35,scr:.30,dust:.03}),                         // acero inoxidable
 bra:mat('#d8b25a',.28,.92,{cloud:.30,scr:.25}),                         // latón
 gom:mat('#232426',.80,0,{grain:.000040,gs:.030}),                       // goma
 wht:mat('#f0efea',.50,0,{grain:.000014,gs:.020,cloud:.2}),              // plástico blanco
 gry:mat('#c9cccd',.46,0,{grain:.000030,gs:.030,cloud:.2,scr:.2}),       // plástico gris claro
 pnt:mat('#8a8f92',.40,.10,{cloud:.25,scr:.30,wear:.35,wcol:'#b4b8ba',id:'pnt',frag:'{float w=clamp((.0016/gW-.7)/1.6,0.,1.);vec4 b=tz(4.1,.2);float ar,cr;if(w>0.){vec3 a=grd(13.,0.),c=grd(37.,.4);float t=clamp(a.x*2.-.5,0.,1.);normal=incl(normal,(a.yz*(t*(1.-t)*.0012)+c.yz*.000025)*w);ar=a.x;cr=c.x;}else{ar=tz(13.,0.).r;cr=tz(37.,.4).r;}diffuseColor.rgb*=.90+.13*b.g+(ar-.5)*.12*w;roughnessFactor=clamp(roughnessFactor+(b.g-.5)*.22+(ar-.5)*.10,.2,.9);float q=smoothstep(.80,.98,cr+b.g*.18)*.5;diffuseColor.rgb*=1.-.35*q;}'}),   // fundición pintada de gris
 red:mat('#c4302b',.42,0,{grain:.00001,gs:.02}),blu:mat('#2458a6',.42,0,{grain:.00001,gs:.02}),yel:mat('#e2b91c',.44,0,{grain:.00001,gs:.02}),gre:mat('#2f8f4e',.44,0,{grain:.00001,gs:.02}),
 cab:mat('#26282b',.55,0,{grain:.00001,gs:.02}),cgr:mat('#8f9396',.55,0,{grain:.00001,gs:.02}), // cables
 blk2:mat('#0b0b0c',.9,0,{})};                                            // interiores oscuros
// acero inoxidable de fregadero: satinado, con la veta del pulido, roces y cercos de cal; y pintura epoxi de grifería, con golpes
// h: [x0, x1, z0, z1], el hueco de un fregadero; b: la altura de su borde. Desde dentro, un reflejo solo llega a la sala si sale por la boca; si no, lo que se refleja es otra pared
const HUC=(h,b=0)=>h?{uniforms:{uHo:{value:new THREE.Vector4(h[0],h[2],h[1],h[3])}},head:'uniform vec4 uHo;',rad:'if(vWP.y<'+(b-.0005).toFixed(4)+'){vec3 e=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix);vec2 q=e.xz+mix(vec2(-1e-4),vec2(1e-4),step(vec2(0.),e.xz)),s=(mix(uHo.xy,uHo.zw,step(vec2(0.),e.xz))-vWP.xz)/q;float t=max(min(s.x,s.y),0.),w=.010+.55*material.specularRoughness*t;float x=min(saturate(dot(geometry.normal,geometry.viewDir))+IR.a,1.),g=exp2(-16.*material.specularRoughness-1.);g=mix(clamp(x/(g*(1.-x)+x)-1.+IR.a,0.,1.),IR.a,.35);radiance=mix((min(IR.rgb,vec3('+E0V.map(v=>(v*.30).toFixed(4)).join(',')+'))*.17+vec3('+E0V.map(v=>(v*.050).toFixed(4)).join(',')+'))/max(g,.25),radiance,e.y>0.?smoothstep(-w,w,vWP.y-'+b.toFixed(4)+'+e.y*t):0.);}'}:{};
const INOX=h=>mat('#cfd2d3',.34,.78,{id:h?'inoxh':'inox',...HUC(h),frag:'{vec3 w=abs(vON);vec2 u=w.y>.6?vOP.xz:w.x>.6?vOP.zy:vOP.xy;float h=clamp((.0010/gW-.4)/1.2,0.,1.),h2=clamp((.0026/gW-.4)/1.2,0.,1.),v=texture2D(tN,vec2(u.x*2.2,u.y*52.)).a,v2=texture2D(tN,vec2(u.x*4.7+.3,u.y*131.)).a,v3=texture2D(tN,vec2(u.x*.8+.6,u.y*3.)).a;vec4 a=tz(2.3,0.);float b=tz(7.7,.2).b;roughnessFactor=clamp(roughnessFactor+(v-.5)*.16+(a.g-.5)*.22+b*.10,.16,.8);diffuseColor.rgb*=.955+(v-.5)*.10*h2+(v2-.5)*.12*h+(v3-.5)*.05;normal=bumpN(normal,-vViewPosition,(v2-.5)*.0000045*h+(a.g-.5)*.00018);}'});
// los fregaderos de las mesas: de plástico duro, color crema, con el fondo algo mate por el uso
const GRES=h=>mat('#d7d2c1',.40,0,{id:h?'gresh':'gres',...HUC(h,.0095),frag:'{vec4 a=tz(7.,0.),b=tz(33.,.4);float k=smoothstep(.0005,-.012,vWP.y);roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.16+k*.16+b.b*.08,.2,.85);diffuseColor.rgb*=(.975+(a.g-.5)*.06+(b.g-.5)*.03)*mix(1.,.96,k);normal=bumpN(normal,-vViewPosition,(b.g-.5)*.00003);}'});
const EPOX=()=>mat('#e3e4df',.30,0,{id:'epox',frag:'{vec4 a=tz(9.,0.),b=tz(31.,.4);roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.20+b.b*.12,.14,.7);diffuseColor.rgb*=.93+.08*a.g-.05*b.b;normal=bumpN(normal,-vViewPosition,(b.g-.5)*.00005);}'});
const MANG=()=>mat('#b3c2c5',.16,0,{grain:.000006,gs:.02,cloud:.2,id:'mang',frag:'{float c=abs(dot(normalize(vViewPosition),normalize(vNormal)));diffuseColor.rgb*=mix(.50,1.10,smoothstep(.10,.75,c))*(1.-.22*smoothstep(.90,.99,c));}'}); // plástico transparente: oscuro en los bordes, con el hueco algo más apagado
const AZ=MX(0,0,0,Math.PI/2),AXX=MX(0,0,0,0,0,-Math.PI/2),mul=(...a)=>a.reduce((p,q)=>p.clone().multiply(q)); // AZ: lleva el eje de un torneado al eje z; AXX, al x
const cyl=(r,y0,y1,f=.0004,n=24,o)=>lathe([[0,y0],[r,y0],[r,y1],[0,y1]],f,n,o),ring=(ri,ro,y0,y1,f=.0004,n=48,o={})=>lathe([[ro,y0],[ro,y1],[ri,y1],[ri,y0]],f,n,Object.assign({cl:true},o));
class Path3 extends THREE.CatmullRomCurve3{constructor(p){super(p.map(q=>V3(...q)),false,'centripetal')}}
const tube=(p,r,n=80,k=10,hu=0)=>conTapas(new THREE.TubeGeometry(new Path3(p),n,r,k,false),hu); // hu: parte hueca del radio, si es un tubo abierto
const TALL0=()=>box.clientHeight>Math.max(box.clientWidth,SCN.tall||0);let TALL=TALL0(); // pantalla más alta que ancha (móvil en vertical)
const DEG=Math.PI/180,cl=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ================= cifras y escalas dibujadas en la propia superficie (nítidas a cualquier distancia) ================= */
// Cifras y letras de las escalas: una tira con 0…9, «c» y «m», en varios tamaños (mipmaps), para que se lean enteras también cuando miden pocos píxeles
const DIG=(()=>{const K=2,c=document.createElement('canvas');c.width=768*K;c.height=96*K;const x=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=Math.min(16,R3.capabilities.getMaxAnisotropy());
 t.draw=()=>{x.setTransform(K,0,0,K,0,0);x.fillStyle='#000';x.fillRect(0,0,768,96);x.fillStyle='#fff';x.textBaseline='alphabetic';x.font='600 84px '+FONT;x.textAlign='center';for(let i=0;i<10;i++)x.fillText(String(i),64*i+32,79);x.font='600 68px '+FONT;x.textAlign='right';x.fillText('c',64*11-3,72);x.textAlign='left';x.translate(64*11+2,72);x.scale(.86,1);x.fillText('m',0,0);t.needsUpdate=true};t.draw();return t})();
const GLSL_NUM=`uniform sampler2D tD;const float ADV=.6667;
#if __VERSION__ >= 300
#define TND(u,a,b) textureGrad(tD,u,a,b).r
#else
#define TND(u,a,b) texture2D(tD,u).r
#endif
float box(float d,float hw,float px){return clamp((hw-d)/px+.5,0.,1.)-clamp((-hw-d)/px+.5,0.,1.);}
// Visto de lado, un píxel abarca mucho más de la escala en una dirección que en la otra: cada cosa se mide en la suya. tick(c, P, hw, px): rayas cada P, de ancho 2·hw; px, lo que mide un píxel a través de ellas. Las que ya no caben en un píxel quedan en el gris que les toca, como en una fotografía. ver(H, w): cuánto se ve una cifra de alto H si un píxel mide w; con que quepa en una de las dos direcciones, se dibuja
float tick(float c,float P,float hw,float px){return mix(2.*hw/P,box(abs(fract(c/P+.5)-.5)*P,hw,px),clamp((P/px-1.2)/1.3,0.,1.));}
float ver(float H,vec2 w){return clamp((H/max(min(w.x,w.y),1e-5)-2.2)/2.,0.,1.);}
float gl1(vec2 p,float g,vec2 a,vec2 b){vec2 c=clamp(p,vec2(.015,.005),vec2(ADV-.015,.995)),o=step(vec2(0.),p)*step(p,vec2(ADV,1.)),k=vec2(.125,1.);return o.x*o.y*TND(vec2((g+c.x/ADV)/12.,c.y),a*k,b*k);}
// cifra g en su casilla: x, de 0 a ADV; y, de 0 a 1. dx, dy: lo que cambia q de un píxel al siguiente. Cuatro lecturas por píxel, cada una con el filtro de la tarjeta en las dos direcciones; el trazo se refuerza, porque la tinta se mezcla en luz y no en tono
float glyph(vec2 q,float g,vec2 dx,vec2 dy){vec2 a=dx*.5,b=dy*.5;dx*=.25;dy*=.25;float s=(gl1(q-dx-dy,g,a,b)+gl1(q+dx-dy,g,a,b)+gl1(q-dx+dy,g,a,b)+gl1(q+dx+dy,g,a,b))*.25;return s*(1.75-.75*s);}
// una cifra suelta: donde q salta de una cifra a otra, lo que cambia de un punto a otro no vale para elegir el nivel
float glyph(vec2 q,float g){vec2 dx=dFdx(q),dy=dFdy(q);if(max(dot(dx,dx),dot(dy,dy))>.12)dx=dy=vec2(0.);return glyph(q,g,dx,dy);}
// en un recuadro, un número que el borde cortaría no se dibuja: aparece cuando cabe entero. a: la mitad de su ancho
uniform vec4 uIW;float ent(vec2 q,float a,vec2 dx,vec2 dy){float D=dx.x*dy.y-dy.x*dx.y,m=1e3;if(uIW.z<1.||abs(D)<1e-12)return 1.;for(int i=0;i<4;i++){vec2 c=vec2(i<2?-a:a,i==0||i==2?0.:1.)-q,p=gl_FragCoord.xy-uIW.xy+vec2(c.x*dy.y-c.y*dy.x,dx.x*c.y-dx.y*c.x)/D;m=min(m,min(min(p.x,p.y),min(uIW.z-p.x,uIW.w-p.y)));}return clamp(m*1.5,0.,1.);}
// un número centrado en q = 0. dx, dy: lo que cambia q de un píxel al siguiente; hay que darlas si q salta de un número a otro a mitad de una cifra
float num(vec2 q,float k,vec2 dx,vec2 dy){float nd=k<9.5?1.:(k<99.5?2.:3.),x=q.x+nd*ADV*.5,i=floor(x/ADV),p=nd-1.-i,dv=p<.5?1.:(p<1.5?10.:100.),dg=mod(floor(k/dv+.001),10.);if(i<-.5||i>nd-.5||abs(q.y-.5)>.5+max(.15,.5*max(abs(dx.y),abs(dy.y))))return 0.;return glyph(vec2(x-i*ADV,q.y),dg,dx,dy)*ent(q,nd*ADV*.5,dx,dy);}
float num(vec2 q,float k){vec2 dx=dFdx(q),dy=dFdy(q);if(max(dot(dx,dx),dot(dy,dy))>.12)dx=dy=vec2(0.);return num(q,k,dx,dy);}
float cm(vec2 q,vec2 dx,vec2 dy){return q.y<-.15||q.y>1.15?0.:(glyph(q,10.,dx,dy)+glyph(q-vec2(ADV,0.),11.,dx,dy))*ent(q-vec2(ADV,0.),ADV,dx,dy);}
float cm(vec2 q){return cm(q,dFdx(q),dFdy(q));}`;
const uD={tD:{value:DIG},uIW:{value:new THREE.Vector4()}}; // uIW: el sitio y el tamaño, en puntos, del recuadro que se está dibujando
const FONTS=[()=>DIG.draw()]; // lo que hay que volver a dibujar cuando llega la tipografía

/* ================= cifras de siete segmentos ================= */
const SEG={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgedc','7':'abc','8':'abcdefg','9':'abcdfg','-':'g',' ':''};
// Las caras contiguas comparten la misma diagonal de inglete. Un pequeño
// retranqueo en cada cara deja visible la junta entre dos electrodos del LCD.
const electrodosLCD=(()=>{
 const ancho=27,alto=52,r=6.15/2,m=alto/2,separacion=.64;
 const a=[[-r/2,-r/2],[0,-r],[ancho,-r],[ancho+r/2,-r/2],[ancho-r,r],[r,r]];
 const f=[[-r,0],[-r/2,-r/2],[r,r],[r,m-r],[0,m],[-r,m]];
 const g=[[0,m],[r,m-r],[ancho-r,m-r],[ancho,m],[ancho-r,m+r],[r,m+r]];
 const derecha=pts=>pts.map(([x,y])=>[ancho-x,y]),abajo=pts=>pts.map(([x,y])=>[x,alto-y]);
 const piezas={a,b:derecha(f),c:abajo(derecha(f)),d:abajo(a),e:abajo(f),f,g};
 for(const [id,p] of Object.entries(piezas)){
  const n=p.length;
  const signo=Math.sign(p.reduce((s,[x,y],i)=>{const b=p[(i+1)%n];return s+x*b[1]-y*b[0]},0));
  const normales=p.map(([x,y],i)=>{const b=p[(i+1)%n],dx=b[0]-x,dy=b[1]-y,k=signo/Math.hypot(dx,dy);return [-dy*k,dx*k]});
  piezas[id]=p.map(([x,y],i)=>{
   const a=normales[(i+n-1)%n],b=normales[i],k=separacion*.5/(1+a[0]*b[0]+a[1]*b[1]);
   return [x+k*(a[0]+b[0]),y+k*(a[1]+b[1])];
  });
 }
 return piezas;
})();
function seg7(ctx,x,y,caracter,on,off){
 ctx.save();ctx.translate(x,y);ctx.transform(1,0,-.1,1,0,0);
 const encendidos=SEG[caracter]||'';
 for(const [id,contorno] of Object.entries(electrodosLCD)){
  ctx.beginPath();ctx.moveTo(contorno[0][0],contorno[0][1]);
  for(let i=1;i<contorno.length;i++)ctx.lineTo(contorno[i][0],contorno[i][1]);
  ctx.closePath();ctx.fillStyle=encendidos.includes(id)?on:off;ctx.fill();
 }
 ctx.restore();
}
