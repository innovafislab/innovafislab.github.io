/* ================= rayas y cifras impresas que no se pierden de lejos ni de lado ================= */
// Lo mismo que en mec_luz.js, sin sus cambios de luz: el tamaño del píxel se mide por separado a lo ancho y a lo largo de cada trazo, y lo que ya no cabe en un píxel queda como lo que es, un gris más o menos claro, como en una fotografía.
// rayT(c, P, hw, w): rayas cada P, de ancho 2hw; w: lo que mide un píxel a través de ellas. bor(d, w): 1 dentro, 0 fuera, con el borde de un píxel. cifT(q, k, dx, dy): como num, con el filtro de la tarjeta gráfica en las dos direcciones; dx y dy: lo que cambia q de un píxel al de al lado y al de arriba. tinta(t): lo que se ve de un trazo que no llena el píxel. Va detrás de GLSL_NUM
DIG.anisotropy=Math.min(16,R3.capabilities.getMaxAnisotropy());DIG.needsUpdate=true;
const TINTA=`float bor(float d,float w){return clamp(d/w+.5,0.,1.);}
float tinta(float t){return min(1.,t*(1.6-.6*t));}
float rayT(float c,float P,float hw,float w){return mix(2.*hw/P,box(abs(fract(c/P+.5)-.5)*P,hw,w),clamp((P/w-1.2)/1.3,0.,1.));}
#if __VERSION__ >= 300
float cif1(vec2 p,float g,vec2 a,vec2 b){vec2 c=clamp(p,vec2(.02,.005),vec2(ADV-.02,.995)),k=vec2(.125,1.);return textureGrad(tD,vec2((g+c.x/ADV)/12.,c.y),a*k,b*k).r;}
#else
float cif1(vec2 p,float g,vec2 a,vec2 b){vec2 c=clamp(p,vec2(.02,.005),vec2(ADV-.02,.995));return texture2D(tD,vec2((g+c.x/ADV)/12.,c.y)).r;}
#endif
float cifT(vec2 q,float k,vec2 a,vec2 b){float nd=k<9.5?1.:(k<99.5?2.:3.),x=q.x+nd*ADV*.5,i=floor(x/ADV),e=max(abs(a.y),abs(b.y))*.5;if(i<-.5||i>nd-.5||q.y<-e||q.y>1.+e)return 0.;float p=nd-1.-i,dv=p<.5?1.:(p<1.5?10.:100.),g=mod(floor(k/dv+.001),10.);vec2 u=vec2(x-i*ADV,q.y);
 a*=.5;b*=.5;float s=(cif1(u-a*.5-b*.5,g,a,b)+cif1(u+a*.5-b*.5,g,a,b)+cif1(u-a*.5+b*.5,g,a,b)+cif1(u+a*.5+b*.5,g,a,b))*.25;return s*(2.1-1.1*s);}
// un número de una regla: en un recuadro sale entero o no sale
float cifE(vec2 q,float k,vec2 a,vec2 b){return cifT(q,k,a,b)*ent(q,(k<9.5?1.:(k<99.5?2.:3.))*ADV*.5,a,b);}
`;
