/* ================= la ayuda: textos y sitios de los aparatos que se repiten en las prácticas de Meteorología y Clima ================= */
// Va detrás de tfe_ayu.js, que explica el formato (tfe_ayu.md). AYA: aparatos. AYL: sus partes y sus mandos. Cada práctica añade lo suyo en su ayu.js, que acaba con ayuda({AP: AYA, L: AYL})
// Cada texto dice primero para qué sirve la cosa en esa práctica: qué se mide o se consigue con ella y dónde entra. Lo que tiene que ver con la medida (cómo se lee, qué pasa si no se hace bien) va después. Cómo es el aparato por dentro no se cuenta: en el laboratorio puede haber otro. Lo que se ve a simple vista (un interruptor, un piloto, el cable de la red) no lleva texto: sale el de su aparato
// Por eso los textos de aquí son los que valen en cualquier práctica, y el papel de cada aparato lo pone la suya
const AYA={},AYL={},ayN=d=>Array.isArray(d)?d.map(ayN):d.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d) (?=(?:MΩ|kΩ|lx|mm|°C|%|hPa|mL|µV|años|km|cm²|m)(?![\wáéíóúñ]))/g,'$1\u00a0'), // un número no se separa de su unidad
 ayApa=(id,n,p,d,o)=>{AYA[id]=Object.assign({n,p,d:ayN(d)},o)},ayPar=(id,a,t,d,o)=>{AYL[id]=Object.assign({a,t,d:ayN(d)},o)},
 ayZ=(x0,x1,y0,y1,z0,z1,en,m)=>zCaja(x0/1000,x1/1000,y0/1000,y1/1000,z0/1000,z1/1000,en,m), // una caja, en milímetros
 aySN=f=>()=>f()?'SÍ':'NO';
/* ----- termómetro de vidrio (termoV). id: su clave; TV: el termómetro. o: n, su nombre; d, qué mide aquí y para qué; dep, qué toca su depósito; e, hasta dónde llega la parte que explica la escala (mm sobre el cero): por encima sale el texto del termómetro. Pasa por delante del vidrio o del agua en que está metido ----- */
function ayTer(id,TV,o={}){const c=(a,b)=>ayZ(-6,6,a,b,-6,6),y0=TV.y(0)*1000,p=[TV.B];AYA[id]={n:o.n||'Termómetro',p,pr:1,d:ayN(o.d||'Mide la temperatura.')};
 if(o.dep)ayPar(id+'_dep',id,'Depósito',o.dep,{z:c(-1,15),n:1});
 ayPar(id+'_esc',id,'Escala','Tiene una raya por grado. Se lee con el ojo a la altura de la columna: desde más arriba o más abajo sale otro valor.',{z:c(y0-15,y0+(o.e||180)),n:1})}
/* ----- polímetro (met_pol.js). o: n, qué polímetro es; d, qué mide aquí y para qué; s: en qué posición tiene que estar y por qué; b: {borne: texto}, los que se usan; p, piezas a mayores (clavijas que van aparte) ----- */
function ayPol(O,o){const k=O.k,F=O.F,M=[O.g].concat(o.p||[]),z=(...b)=>ayZ(...b,O.g,F),q=PO,b=o.b||{},NO_='En esta práctica no se usa.';ayApa(k,o.n,M,o.d);
 ayPar(k+'_sel',k,'Selector',o.s||'Elige qué mide el polímetro y hasta qué valor.',{p:k+'s',v:()=>{const p=O.p();return p.sy+' '+p.lab}});
 ayPar(k+'_h',k,'Retener','Deja fija la lectura para anotarla con calma. Hasta que se pulsa otra vez, el número no cambia, aunque cambie lo que se mide.',{p:k+'h',v:aySN(()=>O.ret)});
 const bo=(j,n,d)=>{const x=q.J[j]*1000;ayPar(k+'_b'+j,k,n,b[j]||d,{p:M,z:z(x-8.9,x+8.9,8,34,-2,40)})};
 bo('V','Borne V·Ω','Aquí llega uno de los dos cables. La tensión se mide entre este borne y COM.');bo('COM','Borne COM','Aquí llega el otro cable. Si se cambian los dos entre sí, sale el mismo número con signo menos.');
 bo('10A','Borne de 10 A',NO_);bo('mA','Borne de miliamperios',NO_)}
/* ----- cronómetro (cronoA). d: qué se cronometra y para qué; m: cuándo se pone en marcha y se para ----- */
function ayCro(C,d,m){ayApa('cro','Cronómetro',[C.B,...C.bt.map(b=>b.B)],d);const t=(i,n,x)=>ayPar('cro_'+i,'cro',n,x,{p:'crb'+i});
 t(1,'Marcha y paro',m||'Pone en marcha la cuenta y la para.');
 t(0,'Parcial y puesta a cero','En marcha, deja fijo el número para anotarlo, y la cuenta sigue por dentro. Parado, vuelve a cero.');t(2,'Hora','En esta práctica no se usa. Pasa del cronómetro a la hora del día.')}
/* ----- foco e interruptor (met_foco.js). C: los cuerpos de sus cables; o: d, qué hace aquí; on(), si luce ----- */
function ayFoc(F,W,C,o){ayApa('foc','Foco',[F.B,F.Q,F.P],o.d);const c=(a,b,r)=>zCil('z',a,b,r,0,0,F.B);
 ayPar('foc_bom','foc','Bombilla','Dentro hay un hilo de wolframio que la corriente pone a unos 2500 °C. Menos de una décima parte de lo que emite es luz visible; casi todo es radiación infrarroja, que no se ve, pero calienta.',{p:[F.B],mat:[FOM.bom,FOM.esp]});
 ayPar('foc_pan','foc','Pantalla','Es de aluminio y manda hacia delante la luz que sale hacia los lados. Por dentro está abollada a propósito: cada bollo refleja hacia un sitio, y la luz queda repartida, sin manchas.',{p:[F.B],mat:[FOM.ext,FOM.int]});
 ayPar('foc_ven','foc','Agujeros de ventilación','Dejan que el aire pase por dentro y enfríe la bombilla. Aun así, la pantalla quema.',{p:[F.B],mat:[FOM.ext,FOM.int],z:c(-.0165,-.0030,.106)});
 ayPar('foc_man','foc','Mango','Es de plástico y está lejos de la bombilla. Por aquí se coge el foco cuando está caliente.',{p:[F.B],z:c(-.330,-.226,.030)});
 ayPar('foc_art','foc','Articulación','Une el foco con su varilla. Se afloja con la palanca, para cambiar la altura o girarlo hacia otro lado.',{p:[F.Q]});
 ayPar('swi','foc','Interruptor','Enciende y apaga el foco. Va en el cable, lejos de la pantalla: así, al pulsarlo, no se mueve nada del montaje y nadie se quema.',{p:[W.B,W.K],v:aySN(o.on)});
 ayPar('foc_cab','foc','Cable','La bombilla es de 120 W. Con los 230 V del enchufe, por este cable pasa medio amperio.',{p:C,z:zCaja(-2,2,-.0015,1,-2,2,SC)})}
// con una ventana de medir abierta, el recuadro no se queda encima de ella
{const s=document.createElement('style');s.textContent='.card.meas .ayu>div{visibility:hidden!important}';document.head.append(s)}
