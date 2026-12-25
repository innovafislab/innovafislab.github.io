// La práctica es la de cua-ste; aquí solo cambian la mesa y la pared. Es siempre la del laboratorio de Termodinámica
document.body.dataset.lab='termo';
// La tarima, un bloque macizo de los mismos listones que la mesa: por arriba, a lo largo; por delante y por detrás, el costado del último listón; en las testas, la madera cortada de través, más oscura, con sus anillos
const TARIMA=`{vec3 w=abs(normalize(vON));vec2 o=vec2(.31,.138),p=vOP.xz+o;float e=0.;if(w.z>=max(w.x,w.y)){p=vec2(vOP.x+o.x,(floor((sign(vOP.z)*.120+o.y)/.046)+.5+vOP.y*11.)*.046);}else if(w.x>w.y){p=vec2(sign(vOP.x)*.318+o.x,vOP.z+o.y);e=1.;}vec4 q=cuMad(p,dFdx(p),dFdy(p));if(e>.5){float n=floor(p.y/.046),h=fract(sin(n*37.7+2.1)*4375.85);vec2 r=vec2(p.y-(n+.5+(h-.5)*1.4)*.046,vOP.y+(h>.5?.052:-.050));float g=length(r),v=sin(g*1500.+4.*texture2D(tN,vOP.zy*3.).g),t=texture2D(tN,vOP.zy*vec2(41.,37.)).r;q.rgb*=.80+.05*v+.22*(t-.5);q.a+=.12;}diffuseColor.rgb*=q.rgb;roughnessFactor=clamp(roughnessFactor+q.a,.3,.85);}`;
mat=(f=>(h,r,q,o)=>f(h,r,q,o&&o.id==='tar'?Object.assign({},o,{frag:TARIMA}):o))(mat);
//@@FILE ../cua-ste/a.js
{ // sobre la pared blanca, el vidrio de la bombilla se distingue por el borde, más oscuro
 const v=LAM.userData.vi,q=new THREE.Mesh(v.geometry,new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float c=isOrthographic?abs(normalize(n).z):abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.27,.29,.29,.50*pow(1.-c,2.6));}'}));
 // y su resplandor no quema lo que ya es claro
 {const m=RES.s.material;m.blending=THREE.CustomBlending;m.blendEquation=THREE.AddEquation;m.blendSrc=THREE.OneMinusDstColorFactor;m.blendDst=THREE.OneFactor}
 q.renderOrder=110;q.raycast=()=>{};q.userData.noFit=q.userData.noFis=true;v.parent.add(q)}
