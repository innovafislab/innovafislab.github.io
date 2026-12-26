/* ================= la hoja de la mesa, de cerca ================= */
// hojaV(): la vista en la que HOJA (hoja(), amp_hoj.js) sale entera y sin botones, panel ni recuadros encima. Mientras se mira, los recuadros de lectura se retiran. Con la ayuda (tfe_ayu.js) encendida, en una pantalla grande se le deja también sitio al bocadillo, en la columna del panel o en una franja; en un móvil no cabe: el texto de entrada se retira, y solo sale el de la hoja, si se toca. La clave de la hoja en KEYS es 'ho'. Va después de emo_ven.js
const hojaCe=()=>!!zb&&zb.key==='ho'&&dclCerca(),
 hojaV=()=>{const P=[],a=HOJA.g.rotation.y,e=1.22;for(const s of[-1,1])for(const t of[-1,1])P.push(hacia(HOJA.W,s*HOJA.w/2,0,t*HOJA.h/2));const c=!PM()&&AYU&&AYU.on&&box.querySelector('.ayu');let r=null;
  if(c){const W=box.clientWidth,H=box.clientHeight,b=box.getBoundingClientRect(),m=10,B=[...document.querySelectorAll('.ctls .ctl>*')].filter(q=>q.offsetParent).map(q=>q.getBoundingClientRect()),t=Math.max(0,...B.map(q=>q.bottom-b.top))+8,bx=Math.max(0,...B.map(q=>q.right-b.left))+7,q=mcBox.getBoundingClientRect(),x0=q.left-b.left,y0=q.top-b.top,y1=q.bottom-b.top,ar=(y0+y1)/2<H/2,L=[],F=[],an=c.style.width;
   for(const w of[280,310,350,400,480,560]){if(w>W*(w>400?.72:.55)&&w>280)continue;c.style.width=w+'px';const h=c.offsetHeight,x=W-m-w,y=ar?y1+8:Math.min(m,y0-8-h);
    // L: debajo del panel, o encima, en la esquina. F: abajo a la izquierda, con la hoja encima; solo si así sale bastante más grande
    if(ar?y+h<=H-m:y>=m&&(x>bx||y>=t))L.push([8,t,Math.min(x,x0)-16,H-8]);if(ar||m+w<x0-7){const v=H-m-h-10;F.push(ar?[8,y1+10,W-8,v]:[8,t,W-8,Math.min(v,y0-10)],[8,t,x0-10,v])}}
   c.style.width=an;const f=HUE.h,ve=R=>{HUE.h=()=>R;return R.length?cerca(P,a,e):null},s=ve(F);r=ve(L);HUE.h=f;if(!r||s&&s[1]<r[1]*.9)r=s}
  return r||cerca(P,a,e)||HOJA.vista()};
{const s=document.createElement('style');s.textContent='body.dehoja .pin figure{visibility:hidden!important}@media (max-width:820px),(max-height:520px){body.dehoja .ayu:has(>.ini.v){opacity:0!important}}';document.head.append(s);
 // las imágenes de los recuadros van en el lienzo: se quitan aparte, y se mira en cada imagen, porque la ayuda las vuelve a poner cuando su bocadillo deja de taparlas
 let u=false;const f=insDraw,mira=()=>{const c=hojaCe();if(c!==u){u=c;document.body.classList.toggle('dehoja',c);if(!c)for(const q of box.querySelectorAll('.pin .rz'))if(q._ho){q._ho=q._off=false;INS.v=-1}}if(c)for(const q of box.querySelectorAll('.pin .rz'))if(!q._off){q._off=q._ho=true;INS.v=-1}};insDraw=(...a)=>{mira();return f(...a)};setTimeout(()=>MC.push(mira),0);
 // al encender o apagar la ayuda con la hoja delante, se vuelve a encuadrar, para que ninguna tape a la otra
 addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#ayuBtn'))setTimeout(()=>{if(!hojaCe()||PM())return;const v=hojaV();zb.tg.copy(v[0]);zb.d=v[1];FOC=v[0].clone();flyTo(...v)},0)},true)}
