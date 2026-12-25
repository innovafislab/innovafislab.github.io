/* ================= la ayuda: textos y sitios de los aparatos que se repiten en las prácticas de Meteorología y Clima ================= */
// Va detrás de tfe_ayu.js, que explica el formato (tfe_ayu.md). AYA: aparatos. AYL: sus partes y sus mandos. Cada práctica añade lo suyo en su ayu.js, que acaba con ayuda({AP: AYA, L: AYL})
// Cada texto dice primero para qué sirve la cosa en esa práctica: qué se mide o se consigue con ella y dónde entra. Lo que tiene que ver con la medida (cómo se lee, qué pasa si no se hace bien) va después. Cómo es el aparato por dentro no se cuenta: en el laboratorio puede haber otro. Lo que se ve a simple vista (un interruptor, un piloto, el cable de la red) no lleva texto: sale el de su aparato
// Por eso los textos de aquí son los que valen en cualquier práctica, y el papel de cada aparato lo pone la suya
const AYA={},AYL={},ayN=d=>Array.isArray(d)?d.map(ayN):d.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d) (?=(?:MΩ|kΩ|lx|mm|°C|%|hPa|mL|µV|años|km|cm²|m)(?![\wáéíóúñ]))/g,'$1\u00a0'), // un número no se separa de su unidad
 ayApa=(id,n,p,d,o)=>{AYA[id]=Object.assign({n,p,d:ayN(d)},o)},ayPar=(id,a,t,d,o)=>{AYL[id]=Object.assign({a,t,d:ayN(d)},o)},
 ayZ=(x0,x1,y0,y1,z0,z1,en,m)=>zCaja(x0/1000,x1/1000,y0/1000,y1/1000,z0/1000,z1/1000,en,m), // una caja, en milímetros
 aySN=f=>()=>f()?'SÍ':'NO';
/* ----- termómetro de vidrio (termoV): una sola explicación. id: su clave; TV: el termómetro. o: n, su nombre; d, qué mide aquí y para qué. Pasa por delante del vidrio o del agua en que está metido ----- */
function ayTer(id,TV,o={}){AYA[id]={n:o.n||'Termómetro',p:[TV.B],pr:1,d:ayN(o.d||o.dep||'Mide la temperatura.')}}
/* ----- polímetro (met_pol.js). o: n, qué polímetro es; d, qué mide aquí y para qué; s: en qué posición tiene que estar y por qué; t: para qué sirven aquí sus teclas; b: {borne: texto}, solo si en la práctica importa cuál es; p, piezas a mayores (clavijas que van aparte) ----- */
function ayPol(O,o){const k=O.k,F=O.F,M=[O.g].concat(o.p||[]),b=o.b||{};ayApa(k,o.n,M,o.d);
 ayPar(k+'_sel',k,'Selector',o.s||'Elige qué mide el polímetro y hasta qué valor.',{p:k+'s',v:()=>{const p=O.p();return p.sy+' '+p.lab}});
 ayPar(k+'_tec',k,'Teclas',o.t||'La única que puede hacer falta es «Retener», que deja fija la lectura para anotarla con calma.',{p:[k+'p',k+'h',k+'l']});
 for(const j in b){const x=PO.J[j]*1000;ayPar(k+'_b'+j,k,{V:'Borne V·Ω',COM:'Borne COM','10A':'Borne de 10 A',mA:'Borne de miliamperios'}[j],b[j],{p:M,z:ayZ(x-8.9,x+8.9,8,34,-2,40,O.g,F)})}}
/* ----- cronómetro (cronoA): una sola explicación. d: qué se cronometra y para qué ----- */
function ayCro(C,d){ayApa('cro','Cronómetro',[C.B,...C.bt.map(b=>b.B)],d)}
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
