/* ================= la ayuda: textos y sitios de los aparatos que se repiten en las prácticas de Meteorología y Clima ================= */
// Va detrás de tfe_ayu.js, que explica el formato (tfe_ayu.md). AYA: aparatos. AYL: sus partes y sus mandos. Cada práctica añade lo suyo en su ayu.js, que acaba con ayuda({AP: AYA, L: AYL})
// Los textos dicen qué es, de qué está hecho o qué pasa dentro, y sitúan con una frase cuando hace falta. No dan la medida ni cómo se saca el resultado: eso es la práctica
const AYA={},AYL={},ayN=d=>Array.isArray(d)?d.map(ayN):d.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d) (?=(?:MΩ|kΩ|lx|mm|°C|%|hPa|mL|µV|años|km|cm²|m)(?![\wáéíóúñ]))/g,'$1\u00a0'), // un número no se separa de su unidad
 ayApa=(id,n,p,d,o)=>{AYA[id]=Object.assign({n,p,d:ayN(d)},o)},ayPar=(id,a,t,d,o)=>{AYL[id]=Object.assign({a,t,d:ayN(d)},o)},
 ayZ=(x0,x1,y0,y1,z0,z1,en,m)=>zCaja(x0/1000,x1/1000,y0/1000,y1/1000,z0/1000,z1/1000,en,m), // una caja, en milímetros
 aySN=f=>()=>f()?'SÍ':'NO';
/* ----- termómetro de vidrio (termoV). id: su clave; TV: el termómetro. o: n, su nombre; d, qué mide aquí; dep, algo más de su depósito; e, hasta dónde llega la parte que explica la escala (mm sobre el cero): por encima se explica cómo funciona. Pasa por delante del vidrio o del agua en que está metido ----- */
function ayTer(id,TV,o={}){const c=(a,b)=>ayZ(-6,6,a,b,-6,6),y0=TV.y(0)*1000,n=o.n||'Termómetro de vidrio',p=[TV.B];AYA[id]={n,p};
 ayPar(id+'_',id,'Cómo funciona',(o.d||'')+'Al calentarse, el líquido rojo se dilata mucho más que el vidrio y, como no cabe, sube por el hueco del tubo. Por cada grado crece solo una milésima, pero el hueco es tan estrecho que la columna sube más de un milímetro.',{n:1});
 ayPar(id+'_dep',id,'Depósito','Guarda casi todo el líquido, un derivado del petróleo teñido de rojo; antes era mercurio, que se dejó de usar porque es tóxico. '+(o.dep||'Es la parte que toma la temperatura de lo que la rodea.'),{z:c(-1,15),n:1});
 ayPar(id+'_esc',id,'Escala','Tiene una raya por grado. Hay que mirarla con el ojo a la altura de la columna: como el líquido queda por detrás de las rayas, desde más arriba o más abajo se lee otro valor. Ese error se llama de paralaje.',{z:c(y0-15,y0+(o.e||180)),n:1})}
/* ----- polímetro (met_pol.js). o: n, qué polímetro es; d, qué hace aquí; b: {borne: texto propio}; p, piezas a mayores (clavijas que van aparte) ----- */
function ayPol(O,o){const k=O.k,F=O.F,M=[O.g].concat(o.p||[]),z=(...b)=>ayZ(...b,O.g,F),q=PO,b=o.b||{};ayApa(k,o.n,M,o.d);
 ayPar(k+'_pan',k,'Pantalla','Cuenta hasta 1999: por eso la primera cifra solo puede ser un 1. Conviene el alcance más pequeño en el que quepa la medida, que es el que da más decimales. Si se queda un 1 solo, la medida no cabe.',{p:M,z:z(-37,37,135,172,-1,4)});
 ayPar(k+'_sel',k,'Selector','Elige qué se mide y el alcance, que es la mayor lectura que cabe. V⎓ es para la tensión continua; V∼, para la alterna, como la del enchufe; A⎓, para la corriente, y Ω, para una resistencia suelta.',{p:k+'s',v:()=>{const p=O.p();return p.sy+' '+p.lab}});
 const t=(c,n,d,v)=>ayPar(k+'_'+c,k,n,d,{p:k+c,v});
 t('p','Encendido','Enciende y apaga el polímetro. Dentro lleva una pila de 9 V para la pantalla y sus circuitos.',aySN(()=>O.on));t('h','Retener','Deja fija la lectura para anotarla con calma. Hasta que se pulsa otra vez, el número no cambia, aunque cambie lo que se mide.',aySN(()=>O.ret));t('l','Luz','Ilumina la pantalla, para leerla con poca luz.',aySN(()=>O.luz));
 const bo=(j,n,d)=>{const x=q.J[j]*1000;ayPar(k+'_b'+j,k,n,b[j]||d,{p:M,z:z(x-8.9,x+8.9,8,34,-2,40)})};
 bo('V','Borne de tensiones','Entre este borne y COM hay por dentro 10 MΩ, una resistencia enorme. Así, el polímetro deja pasar tan poca corriente que lo que mide casi no lo nota.');
 bo('COM','Borne común','Es el punto de referencia: la pantalla da la tensión del otro borne respecto a este. Si se cambian los dos cables entre sí, sale el mismo número con signo menos.');
 bo('10A','Borne de 10 A','Para corrientes grandes. Aquí no se usa.');
 bo('mA','Borne de miliamperios','Para corrientes de hasta 200 mA. Un fusible lo protege: si pasa más, se funde y hay que cambiarlo. Aquí no se usa.');
 ayPar(k+'_det',k,'Tapa y pata','Detrás de la tapa están la pila y los fusibles. La pata lo deja inclinado para leerlo desde arriba.',{p:M,z:z(-32,32,2,175,-120,-29.4)})}
/* ----- cronómetro (cronoA). d: qué se cronometra ----- */
function ayCro(C,d,p=[]){ayApa('cro','Cronómetro',[C.B,...C.bt.map(b=>b.B)],d);const t=(i,n,x)=>ayPar('cro_'+i,'cro',n,x,{p:'crb'+i});
 ayPar('cro_pan','cro','Pantalla','Marca minutos, segundos y, más pequeñas, centésimas. Dentro, un cristal de cuarzo vibra 32 768 veces por segundo, y el aparato cuenta esas vibraciones.',{p:[C.B,C.L],z:ayZ(-26,26,16,19.5,-25,8)});
 t(1,'Marcha y paro','Pone en marcha el tiempo y lo detiene. A mano se pulsa siempre un par de décimas antes o después: ese error es mucho mayor que una centésima.');
 t(0,'Parcial y puesta a cero','En marcha, deja fijo el número para leerlo, pero el tiempo sigue contando por dentro. Parado, vuelve a cero.');t(2,'Hora','Cambia entre el cronómetro y la hora del día.')}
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
