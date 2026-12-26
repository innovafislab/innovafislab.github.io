// La práctica es la de cua-ste; aquí solo cambian la mesa y la pared. Es siempre la del laboratorio de Termodinámica
document.body.dataset.lab='termo';
// las juntas de la baldosa, tan marcadas como en las demás prácticas del bloque (tfe_lab.js)
if(PARED)PARED.mt.fragmentShader=PARED.mt.fragmentShader.replace('(1.-.34*k)','(1.-.74*k)').replace('vec2(.0022)/w+.10','vec2(.0022)/w+.15');
{ // estos polímetros (tfe_polc.js) son más altos que los de cua-ste: con el móvil de pie, el de la tensión va algo más cerca, para que no tape el de la salida, y sus dos cables con él
 const d=.036;polim=(f=>(...q)=>{if(q[1]==='sa')LAY.T.m3[1]+=d;return f(...q)})(polim);
 cuCab=(f=>(a,z,v,...q)=>f(a,z,v.map(p=>p[p.length-1]>.35?[...p.slice(0,-1),p[p.length-1]+d]:p),...q))(cuCab)}
//@@FILE ../cua-ste/a.js
{ // sobre la pared blanca, el vidrio de la bombilla se distingue por el borde, más oscuro
 const v=LAM.userData.vi,q=new THREE.Mesh(v.geometry,new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float c=isOrthographic?abs(normalize(n).z):abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.27,.29,.29,.50*pow(1.-c,2.6));}'}));
 // y su resplandor no quema lo que ya es claro
 {const m=RES.s.material;m.blending=THREE.CustomBlending;m.blendEquation=THREE.AddEquation;m.blendSrc=THREE.OneMinusDstColorFactor;m.blendDst=THREE.OneFactor}
 q.renderOrder=110;q.raycast=()=>{};q.userData.noFit=q.userData.noFis=true;v.parent.add(q)}
