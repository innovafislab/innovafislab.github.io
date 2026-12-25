/* ================= escalas impresas: reglas, cinta, calibre y papel milimetrado (Física Cuántica) ================= */
// Las rayas y las cifras se dibujan en la propia superficie, en milímetros, y cada píxel lleva la parte de tinta que le toca según lo que mide a lo largo y a lo ancho de la escala: así se leen también de lado y desde lejos, sin trozos sueltos ni temblores.
// Tira de cifras: 0…9, «c» y «m», cada una en el centro de una casilla ancha, para que al reducirla no se mezcle con la de al lado
const CUDIG=(()=>{const K=2,c=document.createElement('canvas');c.width=1152*K;c.height=96*K;const x=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearMipMapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=ANI;
 t.draw=()=>{x.setTransform(K,0,0,K,0,0);x.fillStyle='#000';x.fillRect(0,0,1152,96);x.fillStyle='#fff';x.textBaseline='alphabetic';x.font='600 84px '+FONT;x.textAlign='center';for(let i=0;i<10;i++)x.fillText(String(i),96*i+48,79);x.font='600 68px '+FONT;x.textAlign='right';x.fillText('c',96*10+77,72);x.textAlign='left';x.translate(96*11+18,72);x.scale(.86,1);x.fillText('m',0,0);t.needsUpdate=true};t.draw();FONTS.push(()=>t.draw());return t})(),uE={tD:{value:CUDIG}};
// ePx(p): lo primero, con la posición p en milímetros. eP: rayas cada P, de semiancho h, a lo largo de x (m: su tono cuando ya no se separan). eH: solo hasta la altura l. eC: un signo de H milímetros de alto, con su esquina de abajo a la izquierda en q = 0. eN: un número centrado. eI: tinta de color t sobre el color c. eM: lo mismo en el metal, donde la tinta quita la luz que ya se ha calculado
const CUESC=`uniform sampler2D tD;const float ADV=.6667;float gI=0.;vec2 eA,eB,eF;
void ePx(vec2 p){eA=dFdx(p);eB=dFdy(p);eF=max(sqrt(eA*eA+eB*eB),vec2(1e-5));}
float eT(float d,float h,float f){return clamp((h-d)/f+.5,0.,1.)-clamp((-h-d)/f+.5,0.,1.);}
float eQ(float c,float P,float h,float f,float m){return mix(m,eT(abs(fract(c/P+.5)-.5)*P,h,f),clamp((P/f-1.7)*.7,0.,1.));}
float eP(float c,float P,float h,float m){return eQ(c,P,max(h,.34*eF.x),eF.x,m);}
float eH(float y,float l){return clamp((l-y)/eF.y+.5,0.,1.);}
float eC(vec2 q,float g,float H){vec2 c=q/H,s=vec2(.8/(ADV*18.*H),.8/H);return step(0.,c.x)*step(c.x,ADV)*step(0.,c.y)*step(c.y,1.)*textureGrad(tD,vec2((g+(c.x/ADV+.25)/1.5)/12.,c.y),eA*s,eB*s).r;}
float eN(vec2 q,float k,float H){float n=k<9.5?1.:(k<99.5?2.:3.),w=ADV*H,x=q.x+n*w*.5,i=floor(x/w),p=n-1.-i,d=p<.5?1.:(p<1.5?10.:100.);return step(0.,i)*step(i,n-.5)*eC(vec2(x-i*w,q.y),mod(floor(k/d+.001),10.),H);}
float eU(vec2 q,float H){return eC(q,10.,H)+eC(q-vec2(ADV*H,0.),11.,H);}
vec3 eI(vec3 c,vec3 t,float I){float q=pow(1.-min(I,1.),2.2);return c*q+t*(1.-q);}
`,CUESM='gl_FragColor.rgb=eI(gl_FragColor.rgb,(IR.rgb*.0040+radiance*.03)*uRoom,gI*.97);',
 // el metal, sin quemarse cuando refleja una ventana de frente
 CUESR='{float v=max(radiance.r,max(radiance.g,radiance.b));radiance/=1.+max(0.,v-.55)*.9;}';
