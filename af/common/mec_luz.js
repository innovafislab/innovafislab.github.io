/* ================= acabado de Mecánica Clásica: superficies limpias y luz de un día claro ================= */
// Va el primero de los módulos: lo que se cree después con mat() ya sale limpio.
// En una sala de verdad, a los rincones llega también la luz que rebota en las paredes, en el techo y en los propios aparatos. El motor da en IR la luz de cada punto (rgb) y cuánto cielo ve (a): aquí se le suma una parte de la de una mesa despejada (E0V), más cuanto menos cielo ve. No quedan rincones negros, y lo que ya estaba bien iluminado no cambia.
// Las superficies van sin manchas de brillo, casi sin polvo y con pocos roces: en los plásticos negros, a contraluz, parecían grasa
const MLU={e0:'vec3('+E0V.map(v=>v.toFixed(3)).join(',')+')',k:.17};MLU.r=`IR.rgb+=(1.-clamp(IR.a,0.,1.))*${MLU.k}*${MLU.e0};`;
MLU.lim=u=>{const g=u.uGr.value;g.z*=.16;g.w*=.22;u.uDs.value*=.10};
{const f=mat;mat=(c,r,m,o={})=>{const z=o.lz,q=f(c,r,m,z?o:Object.assign({},o,o.wear?{wear:o.wear*.3}:{},{frag:(o.plane?'':MLU.r)+(o.frag||''),lz:1}));MLU.lim(q.userData.u);return q};
 for(const q of MATS){const o=q.userData.o;if(!o||o.lz)continue;MLU.lim(q.userData.u);if(!o.plane)o.frag=MLU.r+(o.frag||'');o.lz=1}}
// La mesa: laminado liso, con el moteado apenas marcado y las sombras más claras; el reflejo de los aparatos y de la pared, tenue: mirando a ras del tablero parecían manchas
{const q=MATS.find(m=>m.userData.o.id==='mesa'),o=q.userData.o,t='diffuseColor.rgb*=l.r;diffuseColor.rgb=mix(';if(!o.frag.includes(t))throw Error('mesa');
 o.frag='IR=mix(IR,vec4('+MLU.e0+',1.),.20);'+o.frag.replace(t,'l=vec3(1.+(l.r-1.)*.36,l.g*.08,l.b*.14);'+t);
 o.after=(o.after||'')+'{vec3 m=textureLod(tEC,alMundo(normal),6.).rgb*(envMapIntensity*so*uRoom);radiance=mix(m,radiance,.34)*mix(.50,1.,smoothstep(.04,.50,nv));}'}
/* ================= rayas y cifras impresas que no se pierden ================= */
// Visto de lado, un píxel abarca mucho más disco en una dirección que en la otra. Antes se tomaba el lado mayor para todo, y la numeración desaparecía salvo de cerca y de frente. Aquí el tamaño del píxel se mide por separado a lo ancho y a lo largo de cada trazo, y lo que ya no cabe en un píxel queda como lo que es: un gris más o menos claro, como en una fotografía.
// rayT(c, P, hw, w): rayas cada P, de ancho 2hw; w: lo que mide un píxel a través de ellas. bor(d, w): 1 dentro, 0 fuera, con el borde de un píxel. cifT(q, k, dx, dy): como num, con el filtro de la tarjeta gráfica en las dos direcciones
DIG.anisotropy=Math.min(16,R3.capabilities.getMaxAnisotropy());DIG.needsUpdate=true;
const TIN=`float bor(float d,float w){return clamp(d/w+.5,0.,1.);}
float rayT(float c,float P,float hw,float w){return mix(2.*hw/P,box(abs(fract(c/P+.5)-.5)*P,hw,w),clamp((P/w-1.2)/1.3,0.,1.));}
#if __VERSION__ >= 300
float cif1(vec2 p,float g,vec2 a,vec2 b){vec2 c=clamp(p,vec2(.02,.005),vec2(ADV-.02,.995)),k=vec2(.125,1.);return textureGrad(tD,vec2((g+c.x/ADV)/12.,c.y),a*k,b*k).r;}
#else
float cif1(vec2 p,float g,vec2 a,vec2 b){vec2 c=clamp(p,vec2(.02,.005),vec2(ADV-.02,.995));return texture2D(tD,vec2((g+c.x/ADV)/12.,c.y)).r;}
#endif
float cifT(vec2 q,float k,vec2 a,vec2 b){float nd=k<9.5?1.:(k<99.5?2.:3.),x=q.x+nd*ADV*.5,i=floor(x/ADV),e=max(abs(a.y),abs(b.y))*.5;if(i<-.5||i>nd-.5||q.y<-e||q.y>1.+e)return 0.;float p=nd-1.-i,dv=p<.5?1.:(p<1.5?10.:100.),g=mod(floor(k/dv+.001),10.);vec2 u=vec2(x-i*ADV,q.y);
 a*=.5;b*=.5;float s=(cif1(u-a*.5-b*.5,g,a,b)+cif1(u+a*.5-b*.5,g,a,b)+cif1(u-a*.5+b*.5,g,a,b)+cif1(u+a*.5+b*.5,g,a,b))*.25;return s*(2.1-1.1*s);}
`;
