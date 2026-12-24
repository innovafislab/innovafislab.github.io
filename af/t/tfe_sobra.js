// comprueba sobra() de tfe_vivo.js: de cerca, el recuadro que repite lo que ya se lee en el aparato se retira; en la vista inicial está. L: [[clave de la pieza, selector del recuadro], …]
// dib(ev): dibuja unas imágenes (los recuadros se deciden al dibujar, y las pruebas van sin dibujar)
const dib=ev=>ev(()=>new Promise(r=>{window.__draw=true;let k=0;const f=()=>{__app.inv();++k>3?(window.__draw=false,r(1)):requestAnimationFrame(f)};requestAnimationFrame(f)}));
module.exports=async({p,ev,w,ok},L)=>{const fuera=s=>ev(s=>{const f=document.querySelector(s).closest('figure');return [f.offsetWidth>0,f.classList.contains('sob')]},s);
 for(const [k,s] of L){await ev(k=>{const f=__app.KEYS[k].dbl,v=typeof f==='function'?f():f,q=v[0].isVector3?v[0]:new THREE.Vector3(...v[0]);__app.view(v[2],v[3],v[1],q.x,q.y,q.z)},k);await dib(ev);let f=await fuera(s);ok('de cerca ('+k+'), sin el recuadro que lo repite',f[0]&&f[1],f);await p.locator('#vwBtn').click();await w(900);await dib(ev);f=await fuera(s);ok('y en la vista inicial, otra vez',f[0]&&!f[1],f)}};
module.exports.dib=dib;
