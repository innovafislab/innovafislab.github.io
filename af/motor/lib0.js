
/* ================= materiales de las piezas ================= */
const M={
 ano:mat('#1b1c1e',.40,.12,{grain:.000016,gs:.024,cloud:.30,scr:.30}),   // aluminio anodizado negro, satinado
 pla:mat('#1a1b1c',.50,0,{grain:.000034,gs:.030,cloud:.22,scr:.22}),     // plástico negro de los mandos
 las:mat('#1e1f21',.46,.08,{grain:.000046,gs:.040,cloud:.25,scr:.35}),   // chapa pintada del láser
 alu:mat('#c9ccd0',.30,.92,{brush:2,scr:.30,cloud:.2}),                  // marco de aluminio cepillado
 nik:mat('#d3d4d2',.20,.95,{cloud:.35,scr:.30}),                         // níquel: cierres, llave, tornillos
 band:mat('#1c1d1f',.58,0,{grain:.000060,gs:.045,cloud:.2,scr:.2}),      // canto negro de la maleta
 gom:mat('#232426',.80,0,{grain:.000040,gs:.030}),                       // goma de las patas
 rub:mat('#4c4c47',.86,0,{grain:.000045,gs:.022,cloud:.10}),             // canto de la placa
 wht:mat('#f0efea',.50,0,{grain:.000014,gs:.020,cloud:.2}),              // plástico blanco
 gry:mat('#c9cccd',.46,0,{grain:.000030,gs:.030,cloud:.2,scr:.2}),       // plástico gris claro
 cab:mat('#8f9396',.55,0,{grain:.00001,gs:.02}),                          // cable de red
 blk2:mat('#0b0b0c',.9,0,{})};                                            // interiores oscuros
const AZ=MX(0,0,0,Math.PI/2),mul=(...a)=>a.reduce((p,q)=>p.clone().multiply(q)); // AZ: lleva el eje de un torneado al eje z
const cyl=(r,y0,y1,f=.0004,n=24,o)=>lathe([[0,y0],[r,y0],[r,y1],[0,y1]],f,n,o),ring=(ri,ro,y0,y1,f=.0004,n=48,o={})=>lathe([[ro,y0],[ro,y1],[ri,y1],[ri,y0]],f,n,Object.assign({cl:true},o));
class Path3 extends THREE.CatmullRomCurve3{constructor(p){super(p.map(q=>V3(...q)),false,'centripetal')}}
const tube=(p,r,n=80,k=10)=>new THREE.TubeGeometry(new Path3(p),n,r,k,false);

/* ================= cifras y escalas dibujadas en la propia superficie (nítidas a cualquier distancia) ================= */
// Cifras y letras de las escalas: una tira con 0…9, «c» y «m»
const DIG=(()=>{const K=2,c=document.createElement('canvas');c.width=768*K;c.height=96*K;const x=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;
 t.draw=()=>{x.setTransform(K,0,0,K,0,0);x.fillStyle='#000';x.fillRect(0,0,768,96);x.fillStyle='#fff';x.textBaseline='alphabetic';x.font='600 84px '+FONT;x.textAlign='center';for(let i=0;i<10;i++)x.fillText(String(i),64*i+32,79);x.font='600 68px '+FONT;x.textAlign='right';x.fillText('c',64*11-3,72);x.textAlign='left';x.translate(64*11+2,72);x.scale(.86,1);x.fillText('m',0,0);t.needsUpdate=true};t.draw();return t})();
//@@EXT /home/claude/w/bc/build/base_de.html 597-602
const NUMH=GLSL_NUM,uD={tD:{value:DIG}};

