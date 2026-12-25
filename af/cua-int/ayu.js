/* ================= la ayuda: qué es y por qué está ahí cada cosa ================= */
// Los sitios, en milímetros. BAN: el banco, con x a lo largo; LAS, PLE, POR y PAN.g: el láser, los dos discos y la pantalla, cada uno en su jinete o en su base
{const Y=YAX*1000,yp=Y-190,EX=XE*1000,LZ=()=>D.I>.5,
 jin=(x,q)=>['j'+q[0],aB((x-XB)*1000-20,(x-XB)*1000+34,53,114,-62,37.5),q[1],'Corre por el banco. El pomo de atrás lo fija, y el tornillo gris sujeta la varilla a su altura.',q[2],{n:62}],
 // las cuatro placas: título, qué es y contexto. Cada una sale dos veces, puesta y en la mesa
 PL=[['Cuatro dobles rendijas','Son cuatro parejas de ranuras transparentes en una película negra. Debajo de cada una pone su anchura, <i>b</i>, y su separación, <i>g</i>.','El haz pasa por una sola pareja. Para usar otra se corre la placa, con los botones del panel.'],
  ['Placa con la abertura','Es una chapa con un agujero redondo, de 0,4 mm de diámetro.','¿Por qué tan pequeño? La luz se abre más cuanto más estrecho es el paso. Con un agujero grande no se notaría.'],
  ['Red de 4 líneas por milímetro','Son muchas ranuras iguales y paralelas: cuatro en cada milímetro.','¿Qué cambia respecto a dos rendijas? Al haber más, la luz se suma solo en unas pocas direcciones, y los máximos salen más limpios.'],
  ['Red de 10 líneas por milímetro','Son muchas ranuras iguales y paralelas: diez en cada milímetro.','Tiene las líneas más juntas que la otra red. Se puede comparar cómo cambia la separación de los máximos.']],
 // la figura de luz, en el papel: mitad de lo que ocupa a lo ancho y a lo alto (mm)
 fg=()=>{if(S.p===1){const r=1.35*LAMB*S.a/(LAB.dia/2)+2;return [r,r]}let w=0;for(const o of orders())if(o.w>.03&&Math.abs(o.x)<135)w=Math.max(w,Math.abs(o.x));return [w+5,Math.max(4,1.4*haz(ZEL+S.a)+2)]},
 fig=(id,p,t,d,c)=>[id,{f:(x,y,z)=>{if(x<-2||x>1.5)return false;const q=centre(),[a,b]=fg();return Math.abs(z-q[0])<a&&Math.abs(y-Y-q[1])<b},o:()=>{const q=centre(),[a,b]=fg();return p===1?[...Array(20)].map((_,i)=>V3(-.0003,(Y+q[1]+b*Math.sin(i*Math.PI/10))/1000,(q[0]+a*Math.cos(i*Math.PI/10))/1000)):[[-1,-1],[-1,1],[1,1],[1,-1]].map(k=>V3(-.0003,(Y+q[1]+k[0]*b)/1000,(q[0]+k[1]*a)/1000))},n:24},t,d,c,{si:()=>S.p===p&&LZ()}];
AYU=ayuda([
{a:'Láser',g:LAS,L:[
 ['las',aB(-128,110,-192,34,-28,28),'Láser de helio-neón','Da un haz fino, de un solo color y con todas sus ondas al compás. Así las figuras salen nítidas.','¿Cómo lo hace? Dentro, la luz va y viene entre dos espejos por un tubo con helio y neón, y en cada paso los átomos de neón añaden más luz igual.',{gen:1,de:()=>[LSB,...PIL,LLB]}],
 ['pil',aC(0,0,8,20,33),'Piloto','En rojo, el láser está en marcha.','¿Y por qué no se ve el haz en el aire? Va todo hacia delante. Solo se vería si algo, como el humo, desviara un poco de luz hacia el ojo.',{m:MX(0,0,0,-Math.PI/2)}],
 ['lav',{f:(x,y,z)=>Math.abs(Math.abs(z)-23.1)<1.6&&Math.abs(x+66.5)<21&&Math.abs(y+20)<32,o:()=>[-1,1].flatMap(s=>[[-87,-51.5],[-46,-51.5],[-46,11.5],[-87,11.5]].map(p=>V3(p[0]/1000,p[1]/1000,s*.0232))),n:52},'Aviso de seguridad','Es de clase 2: da menos de 1 mW de luz visible.','El parpadeo protege el ojo de un destello, pero no de quedarse mirando el haz. Por eso nunca hay que ponerse delante.'],
 ['lda',{f:(x,y,z)=>Math.abs(Math.abs(z)-23.1)<1.6&&Math.abs(x-44)<32&&Math.abs(y+48)<9.5,o:()=>[-1,1].flatMap(s=>[[12.5,-57],[60,-57],[60,-39],[12.5,-39]].map(p=>V3(p[0]/1000,p[1]/1000,s*.0232))),n:35},'Datos del láser','Aquí pone su longitud de onda, en nanómetros.','Es el valor con el que se compara el que se mide en la parte 1.'],
 ['ped',aB(-6,6,-191,-66,-6,6),'Varilla','Sujeta el láser a la altura del centro de los discos.','El haz tiene que ir paralelo al banco. Si no, al alejar la pantalla la figura se saldría del papel.']]},
{a:'Láser',g:LAS,m:MX(0,0,0,0,Math.PI/2),L:[
 ['lbo',aC(0,0,17,88,109),'Salida del haz','Por aquí sale la luz. El haz mide menos de 1 mm de ancho.','Nunca hay que mirar hacia aquí de frente: el ojo lo concentra en un punto de la retina.'],
 ['llv',aC(0,0,12.5,-144,-103),'Llave','Enciende y apaga el láser.','¿Por qué con llave? Para que se pueda guardar, y nadie lo encienda por descuido.',{k:'llv',v:()=>S.on?'encendido':'apagado'}]]},
{a:'Banco óptico',g:BAN,L:[
 ['ban',aB(-305,305,-1,112,-62,62),'Banco óptico','Es un raíl en el que se montan el láser, la lente y la placa, en línea y a la misma altura.','Las piezas van sobre jinetes, que corren por él y se fijan con un tornillo.',{gen:1,de:BAB}],
 ['reg',aB(-300,300,42,57,30,46),'Regla del banco','Dice dónde está cada jinete.','En esta práctica las piezas del banco no se mueven. La distancia que importa se mide con la cinta de la mesa.',{n:60}],
 jin(XLA,['a','Jinete del láser','La raya blanca de delante señala su posición en la regla.']),jin(XLE,['e','Jinete del portalentes','La raya blanca de delante señala su posición en la regla.']),jin(XE+PDV,['p','Jinete del portadiafragmas','No se mueve: la cinta de la mesa tiene el cero justo debajo de la placa.'])]},
{a:'Portalentes',g:PLE,L:[['len',aB(-13,7,-184,62,-62,62),'Portalentes','En su casquillo se enchufa una lente.','Si no lleva ninguna, el haz pasa por el centro sin tocar nada.',{gen:1,de:LEB}]]},
{a:'Portalentes',g:LEH.g,m:MX(0,0,0,-Math.PI/2),L:[['leh',aC(0,0,28,-11,20),'Lente de 10 mm','Junta el haz en un punto, a 10 mm, y a partir de ahí lo abre como un cono.','¿Para qué? El haz es casi tan estrecho como el agujero de la placa. Abierto lo ilumina entero y por igual, y los anillos salen bien.']]},
{a:'En la mesa',g:LET.g,m:MX(0,0,0,-Math.PI/2),L:[['let',aC(0,0,28,-11,20),'Lente de 10 mm','Se usa en la parte 2, para abrir el haz antes de la placa.','El 10 es su distancia focal, en milímetros, y el signo + quiere decir que junta la luz.']]},
{a:'Portadiafragmas',g:POR,L:[
 ['por',aB(-9,20,-184,90,-62,62),'Portadiafragmas','Sujeta la placa en el camino de la luz.','Diafragma es cualquier pieza que deja pasar la luz solo por una parte, como estas placas.',{gen:1,de:POB}],
 ['mor',aB(-8,12,23,90,-19,19),'Mordaza','Aprieta la placa por arriba. Se levanta con la lengüeta para cambiarla.','La placa no debe moverse durante las medidas: la figura se mueve con ella.'],
 ['par',aB(-2.4,1.6,-6.5,12.5,-2.2,2.2),'Rendijas iluminadas','El haz pasa por las dos a la vez, y cada una se convierte en una fuente de luz.','Las dos ondas se cruzan en la pantalla. Donde llegan al compás, se suman. Donde una llega media onda más tarde, se anulan.',{si:()=>S.p===0,con:1}],
 ['abe',aB(-2.4,1.6,-2.6,2.6,-2.6,2.6),'Abertura','Por aquí pasa la luz. Al otro lado ya no sigue recta: se abre.','¿Por qué? La luz es una onda, y todas las ondas se abren al pasar por un hueco estrecho. Es la difracción.',{si:()=>S.p===1,con:1}],
 ['rie',aB(-2.4,1.6,-3,3,-3,3),'Zona iluminada de la red','El haz pasa por varias ranuras a la vez, y cada una manda luz en todas direcciones.','Solo hay unas pocas direcciones en las que todas llegan al compás. En las demás se anulan unas a otras.',{si:()=>S.p===2,con:1}]]},
...PL.map((q,k)=>({a:'Portadiafragmas',g:PLH[k].g,L:[['pu'+k,aB(-2.6,2,-26,26,-26,26),...q]]})),
...PL.map((q,k)=>({a:'En la mesa',g:PLT_[k].g,L:[['me'+k,aB(-4,4,-26,26,-26,26),q[0],q[1],['Se usa en la parte 1.','Se usa en la parte 2.','Se usa en la parte 3.','Se usa en la parte 3.'][k]+' Pulsando sobre ella, pasa al portadiafragmas, y la que había vuelve a la mesa.',{k:'m'+k}]]})),
{a:'Pantalla',g:PAN.g,L:[
 ['scr',aB(-5,60,-1,Y+152,-152,152),'Pantalla','Es una chapa con un papel milimetrado, en el que se dibuja la figura de luz.','Se arrastra a lo largo de la cinta. Más lejos, la figura es más grande y se mide mejor, pero también más débil.',{gen:1,de:PAN.B,k:'scr'}],
 ['pap',aB(-2.4,1.3,Y-150,Y+150,-150,150),'Papel milimetrado','Con él se mide a qué distancia está cada máximo del central.','Al pulsar sobre la pantalla se ve de frente y se puede ampliar.'],
 fig('f0',0,'Máximos y mínimos','Donde hay luz, las ondas de las dos rendijas llegan al compás y se suman. Donde no la hay, se anulan.','¿Por qué unos brillan más que otros? Cada rendija manda más luz hacia el centro que hacia los lados.'),
 fig('f1',1,'Disco central y anillos','El disco del centro se lleva casi toda la luz, y los anillos son cada vez más débiles.','Entre uno y otro hay anillos oscuros. Para ver bien los de fuera conviene apagar la luz.'),
 fig('f2',2,'Máximos de la red','Son puntos separados: solo ahí se suma la luz de todas las ranuras iluminadas.','Según lo anchas que sean las ranuras, algún máximo puede salir casi sin luz. Aunque no se vea, hay que contarlo.'),
 ['pie',aB(-36,46,-1,62,-46,46),'Base de tonel','Es de hierro. Pesa mucho, y la pantalla no se mueve al tocarla.','El tornillo de palomilla aprieta la varilla.'],
 ['abz',aB(-8,28,62,Y-140,-22,22),'Varilla y abrazadera','Fijan la altura de la pantalla, para que el haz dé hacia el centro del papel.','La pantalla tiene que quedar perpendicular al haz. Torcida, un lado de la figura saldría más ancho que el otro.']]},
{a:'Cinta métrica',g:TPG,L:[
 ['cin',aB(-5,1656,-1,12,-11,11),'Cinta métrica','Mide la distancia <i>a</i>, de la placa a la pantalla. Se lee donde la corta la pantalla.','Hay que leerla desde arriba, mirando en vertical. Desde un lado parece que marca otra cosa.',{n:120}],
 ['cga',aB(-8,22,-1,12,-11,11),'Cero de la cinta','El gancho está justo debajo de la placa: desde ahí se cuenta la distancia.','Si no estuviera bien colocado, todas las distancias saldrían mal en lo mismo.',{n:30}],
 ['cca',aB(1652,1732,-1,68,-22,22),'Caja de la cinta','Un muelle recoge la cinta, y el freno rojo la deja quieta.','']]},
{a:'Camino de la luz',g:new THREE.Matrix4(),m:MX(0,YAX,0,0,Math.PI/2),L:[
 ['ha1',Object.assign(aC(0,0,5,(XLA+.112)*1000,EX-3),{con:1}),'Haz del láser','Va recto del láser a la placa. En la parte 2, la lente lo abre antes de llegar.','En el laboratorio no se ve en el aire: solo se nota donde da en algo. Aquí se dibuja para seguir su camino.',{vol:1,si:()=>AUGON&&LZ(),n:9}],
 ['ha2',Object.assign(aC(0,0,14,EX+14,EX+396),{con:1}),'Luz que sale de la placa','Al pasar por la placa, la luz deja de ir recta y se abre.','Cada rayo dibujado va a uno de los sitios en los que se suma. Es más vivo cuanta más luz lleva.',{vol:1,si:()=>AUGON&&LZ(),n:13}]]},
ayCab(null,[['cab',CRED[0],'Cable del láser','Trae los 230 V de un enchufe que está detrás de la mesa.','El tubo del láser necesita más de mil voltios. Los saca de esos 230 un circuito que lleva dentro.']])
],{pan:{'Distancia de la pantalla':'scr','Ver la pantalla':'pap'}})}
