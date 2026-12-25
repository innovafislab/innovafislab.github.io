/* ================= pared de baldosa blanca detrás de la mesa, y el laboratorio en lo demás ================= */
// pared({k,kb,az,el}): se usa en vez de sala(), con fis_fondo2.js y fis_sala2.js delante. Es la baldosa blanca del motor (azulejo, en eng.js), con la sombra del montaje. A los lados y por detrás está la sala en 360°: al girar la vista, la pared se acaba y se ve el laboratorio.
// La mesa está contra la pared y el montaje, en el borde de delante: entre los dos queda casi un metro. k: brillo de la sala; kb: brillo de la baldosa; az y el, como en sala(). uPw a 0 quita la pared y deja solo el laboratorio desenfocado (la viñeta de Maxwell)
const pared=(o={})=>{const m=FON.material,S0=m.fragmentShader,u=sala(o),A=ROOM.a,XM=7,f=v=>v.toFixed(4),i=S0.indexOf('vec3 azulejo('),az=S0.slice(i,S0.indexOf('return L;}',i)+10);
 if(i<0)console.warn('fis_pared: el motor ya no trae azulejo()');
 u.uPw={value:1};Object.assign(m.uniforms,uEN,uPA,{uPw:u.uPw});
 m.fragmentShader=m.fragmentShader.replace('varying vec3 vD;','varying vec3 vD;uniform sampler2D tPA;uniform samplerCube tEC;uniform float uRoom,uPw;'+SKYG)
  // la junta, algo más marcada que en el motor: con esta luz, la baldosa casi llega al blanco y la junta se perdía
  .replace('void main(){',az.replace('+.0009*t','+.0012*t').replace('(1.-.38*k)','(1.-.62*k)')+'void main(){')
  .replace('gl_FragColor=vec4(tonS(c*uFz.y),1.);',`c*=uFz.y;vec3 o=cameraPosition;if(uPw>0.&&!isOrthographic&&o.z>${f(A[2])}){
  // el suelo de alrededor de la mesa, con sus losas; más lejos, el de la imagen
  if(d.y<0.&&o.y>0.){float t=(${f(A[1])}-o.y)/d.y;vec3 P=o+d*t;float r=length(P.xz-vec2(${f((TBL.x0+TBL.x1)/2)},${f((TBL.z0+TBL.z1)/2)}));if(r<3.6){vec2 g=abs(fract(P.xz/.6+.31)-.5)*.6,w=max(fwidth(P.xz),vec2(1e-4))+.008*t;g=clamp((g-.297)/w+.5,0.,1.)*min(vec2(1.),vec2(.006)/w);c=mix(vec3(.470,.420,.345)*uFz.y*(1.-.35*max(g.x,g.y))*(1.-.40*exp(-max(P.z-(${f(A[2])}),0.)*5.)),c,smoothstep(2.6,3.6,r));}}
  // la baldosa; el final de la pared, a ${XM} m, desenfocado como lo que tiene al lado
  if(d.z<0.){float t=(${f(A[2])}-o.z)/d.z;vec3 P=o+d*t;float r=max(${DESF}*(t-1.6),.002),a=smoothstep(-r,r,${f(XM)}-abs(P.x))*smoothstep(-r,r,P.y-(${f(A[1])}))*step(P.y,2.75);if(a>0.)c=mix(c,azulejo(P,d,t)*(uRoom*${f((o.kb??1)*1.72)}),a);}}
 gl_FragColor=vec4(tonS(c),1.);`);
 if(!/azulejo\(P,d,t\)/.test(m.fragmentShader))console.warn('fis_pared: sala() ha cambiado');m.needsUpdate=true;return u};
