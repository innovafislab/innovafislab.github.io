/* ================= mandos giratorios de los aparatos y botones de los polímetros (prácticas de Cuántica) ================= */
// Un mando se gira arrastrando alrededor de su eje, con la rueda o tocando un número de su escala. k: su clave; o: lo que devuelve mandoIN; par: aparato al que pertenece; g(): ángulo; I(a): posición de un ángulo (grados desde arriba, en sentido horario); w(q, e): muescas de la rueda; r: radio de la zona que recoge los toques; r0: por fuera de qué radio un toque elige un número
function mando(k,o,par,g,I,w,r=.016,r0=.0078){const c=V3(),n=V3(),x=V3(),y=V3(),pr=()=>{const m=o.g.parent.matrixWorld;n.set(0,0,1).transformDirection(m);c.setFromMatrixPosition(m).addScaledVector(n,o.h);x.set(1,0,0).transformDirection(m);y.set(0,1,0).transformDirection(m)},an=p=>{const v=p.clone().sub(c);return [Math.atan2(v.dot(x),v.dot(y))/DEG,v.length()]};
 KEYS[k]={wheel(q,h,e){w(q,e)},grab(){pr();const p=planePt(n,c),f=planePt(n,c.clone().addScaledVector(n,.0004-o.h));if(!p)return null;let a=an(p)[0],u=-g()/DEG,mv=false;const [b0,l0]=f?an(f):[a,0];return {move(){pr();const q=planePt(n,c);if(!q)return;const b=an(q)[0];let d=b-a;d-=360*Math.round(d/360);if(Math.abs(d)>.4)mv=true;a=b;u=cl(u+d,-150,150);I(u)},end(){if(!mv&&l0>r0)I(b0)}}},dbl:KEYS[par].dbl};tag(o.B,k);
 tocable(o.g.parent,k,r)}
// zona invisible, redonda, que recoge los toques; g: grupo del mando o del pulsador
const tocable=(g,k,r=.0085,h=.012)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24).rotateX(Math.PI/2).translate(0,0,h/2),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k,noFit:true};g.add(m)};
// conmutadores: una posición por muesca de la rueda; y la posición más cercana a un ángulo
const pasoR=f=>{let ac=0,tw=0;return (q,e)=>{if(e&&e.timeStamp-tw>400)ac=0;tw=e?e.timeStamp:0;ac+=q;if(Math.abs(ac)>=.5||Math.abs(q)>=.5){f(Math.sign(ac||q));ac=0}}},cercaDe=(a,n,f)=>{let b=0,d=1e9;for(let i=0;i<n;i++){const e=Math.abs(a-f(i));if(e<d){d=e;b=i}}return b};
// botones de los polímetros: dicen en qué alcance está cada uno y acercan la vista a él; otro toque la devuelve. L: [[rótulo, polímetro, posición del selector]…]
const mcMet=L=>mcActs(L.map(([t,O,g],i)=>({h:()=>{const p=PDI[g()];return '<span>'+t+' <small>'+p.lab.replace(/[mk]/,'')+' '+(p.fn==='OHM'?(p.lab==='2k'?'kΩ':'Ω'):(p.lab.endsWith('m')?'m':'')+p.sym.replace('~','')+(p.fn[0]==='A'?' ∼':' ⎓'))+'</small></span>'},on:()=>{const a=O.cerca(PM()&&TALL?1.02:1.12);zoomTo('met'+i,a[0],a[1],a[2],a[3])}})));
// los cables no paran los toques: un botón que queda detrás de uno se puede pulsar igual
const sinTocar=B=>{for(const q of B.casters)q.userData.paso=true};
pickList=(f=>()=>{f();for(let i=PICK.length-1;i>=0;i--)if(PICK[i].userData.paso)PICK.splice(i,1)})(pickList);
