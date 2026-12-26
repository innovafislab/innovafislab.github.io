/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Los sitios, en milímetros y en el marco de cada pieza. Lo que es de vidrio (divisores, filtros, lente) no lo toca la mirada: lleva además un sitio que se atraviesa (es), que explica la pieza entera
{const MUN=new THREE.Matrix4(),K=()=>['1','2','3'].map(n=>S['s'+n]),
 // qué se ve en cada pantalla. h: la luz pasa por el sitio de P3 (SC1). Devuelve mix (un marco corta el haz), ani (anillos), sin (los dos caminos sin interferir), uno (solo llega luz de uno) o nada
 est=h=>{if(!S.l)return 'nada';const s=K(),w=[3.3,6.3,9.3],pa=i=>{const e=W2*1000;return Math.abs(s[i]-e)<w[i]*1.1||Math.abs(s[i]-55)<w[i]*1.1},st=i=>s[i]<W2*1000?1:s[i]>55?0:2; // 1: por el filtro; 0: por fuera del disco; 2: lo tapa el marco
  if(pa(0)||pa(1)||h&&pa(2))return 'mix';const E=i=>{const q=st(i),a=S['t'+(i+1)]*DEG;return q===2?[0,0,0,0]:q?[Math.sin(a),0,Math.cos(a),0]:[1,0,0,1]};let A=E(0),B=E(1);
  if(h&&st(2)){if(st(2)===2)return 'nada';const c=[Math.sin(S.t3*DEG),Math.cos(S.t3*DEG)],pr=e=>{const a=e[0]*c[0]+e[2]*c[1],b=e[1]*c[0]+e[3]*c[1];return [a*c[0],b*c[0],a*c[1],b*c[1]]};A=pr(A);B=pr(B)}
  const I=e=>e.reduce((a,x)=>a+x*x,0),a=I(A),b=I(B),re=A.reduce((q,x,i)=>q+x*B[i],0),im=A[1]*B[0]-A[0]*B[1]+A[3]*B[2]-A[2]*B[3];if(a+b<.02)return 'nada';if(Math.min(a,b)<.02*Math.max(a,b))return 'uno';return 2*Math.hypot(re,im)/(a+b)>.12?'ani':'sin'},
 // la mancha de luz de una pantalla: r, su radio (mm)
 man=(id,U,h,q,t,d,c)=>{const r=()=>U.uG.value.y*1.12;return [id,{f:(x,y,z)=>z>-1&&z<1.5&&Math.hypot(x,y)<r(),o:()=>Array.from({length:28},(_,i)=>V3(r()*Math.cos(i*Math.PI/14)/1000,r()*Math.sin(i*Math.PI/14)/1000,.0002)),n:30},t,d,c,{si:()=>est(h)===q}]},
 MAN=(id,U,h)=>[
  man(id+'a',U,h,'ani','Anillos','En los rojos, las ondas de los dos caminos llegan en fase y se refuerzan. Entre ellos llegan en oposición de fase y se restan.',h?'En la parte 2 se miden los tres primeros anillos rojos: sus radios son <i>r</i><sub>1</sub>, <i>r</i><sub>2</sub> y <i>r</i><sub>3</sub>.':'¿Y si los fotones pasaran de uno en uno? Se formarían los mismos anillos, punto a punto.'),
  man(id+'s',U,h,'sin','Mancha sin anillos','La luz de los dos caminos se suma, pero no interfiere, porque vibra en direcciones perpendiculares.',''),
  man(id+'u',U,h,'uno','Luz de un solo camino','La del otro camino no llega, así que no hay con qué interferir.',''),
  man(id+'m',U,h,'mix','Patrón mixto','El borde de un polarizador corta el haz. A un lado de ese borde se ven los anillos, y al otro no.','')],
 esp=(k,d,c)=>({a:'Espejo '+k,g:MI[k].g,L:[[k,aB(-26,26,-126,24,-50,36),'Espejo '+k,d,c,{gen:1,de:()=>k==='M4'?[MI[k],...SCREW]:MI[k],k:k==='M4'?'m4':0}]]}),
 div=(k,B,d,c)=>({a:'Divisor de haz '+k,g:B.g,L:[[k,aB(-26,26,-126,23,-36,36),'Divisor de haz '+k,d,c,{gen:1,de:()=>B.g}],[k+'v',aB(-15.4,15.4,-20,21.2,-1.6,1.6),'','','',{vol:1,es:k,con:1}]]}),
 pol=(k,t,d,c)=>({a:'Polarizador '+t,g:POL[k].g,L:[
  [k,aB(-66,66,-126,67,-36,36),'Polarizador '+t,d,c,{gen:1,de:()=>[POL[k].B,POL[k].R],k,v:()=>S['s'+k[1]]>55?'fuera del haz':S['s'+k[1]]>W2*1000-4?'corta el haz':'en el haz'}],
  [k+'v',aC(0,0,16.6,-1,1),'','','',{vol:1,es:k,con:1}],
  [k+'e',{f:(x,y,z)=>z>1.5&&Math.hypot(x,y)>27&&Math.hypot(x,y)<66&&y>-7,o:()=>Array.from({length:25},(_,i)=>V3(.054*Math.cos(i*Math.PI/24),.054*Math.sin(i*Math.PI/24)-(i%24?0:.004),.003)),n:60},'Ángulo de '+t,'Se lee en la escala, bajo el hilo rojo de la palanca. A 0°, la luz sale vibrando en vertical.','Cada división es de 1°.']]}),
 // un tramo de luz, de p a q (x, z), con el tamaño de la onda dibujada; el último llega hasta donde esté la pantalla
 tramo=(p,q)=>aB(p[0],q[0],-9,9,p[1],q[1]).b.map((v,i)=>i===0||i===4?v-9:i===1||i===5?v+9:v),
 luz=(id,p,q,t,d,c)=>[id,{b:tramo(p,q)},t,d,c,{vol:1,si:()=>AUG.on,n:17,con:1}],
 LL=['Luz del láser','Vibra en una sola dirección hasta que llega a la lámina λ/4.','Lo que se dibuja es el campo eléctrico de la luz. En el laboratorio no se ve.'],LC=['Luz con polarización circular','Su campo eléctrico gira sin cambiar de tamaño. Por eso un polarizador deja pasar la misma luz en cualquier ángulo.',''],
 L1=['Camino de P1 y M4','En naranja, la luz que ha atravesado BS1. Después de P1 vibra en la dirección de su palanca.',''],L2=['Camino de M3 y P2','En azul, la luz que se ha reflejado en BS1. Después de P2 vibra en la dirección de su palanca.',''],
 L3=['Luz de los dos caminos','Aquí van juntas. Si las dos vibran en la misma dirección, interfieren, y si lo hacen en direcciones perpendiculares, no.'];
AYU=ayuda([
{a:'Láser',g:LAS.g,L:[
 ['las',aB(-200,85,75,268,-212,-148),'Láser de helio-neón','Da luz coherente y de una sola longitud de onda, <i>λ</i>. Con la de una lámpara corriente no se formarían los anillos.','',{gen:1,de:()=>[LAS,LAB_L]}],
 ['lla',aB(1000*(LASX+LASL/2)+.5,1000*(LASX+LASL/2)+37,1000*YB+1,1000*YB+27,1000*LASZ-15,1000*LASZ+15),'Llave del láser','Apaga y enciende el láser. Sin su luz no hay anillos en ninguna de las dos pantallas.','',{de:()=>LLB}],
 ['lav',{f:(x,y,z)=>z>-161&&z<-158&&x>-160&&x<-114&&y>172&&y<238,o:()=>[[-158.5,174.5],[-115,174.5],[-115,236],[-158.5,236]].map(p=>V3(p[0]/1000,p[1]/1000,LASZ+LASD/2+.0003)),n:50},'Aviso de seguridad','Nunca hay que mirar de frente al haz ni a su reflejo en un espejo.',''],
 ['lda',{f:(x,y,z)=>z>-161&&z<-158&&x>-38&&x<27&&y>176&&y<206,o:()=>[[-36,178],[25,178],[25,203],[-36,203]].map(p=>V3(p[0]/1000,p[1]/1000,LASZ+LASD/2+.0003)),n:42},'Longitud de onda del láser','Es el dato <i>λ</i> con el que se calcula Δ<i class=ele>l</i> en la parte 2.','']]},
esp('M1','Dirige el haz del láser hacia M2, a través de la lámina λ/4.','En el laboratorio se orienta con sus dos tornillos, hasta que el haz va siempre a la misma altura.'),
{a:'Lámina λ/4',g:QWP.g,L:[
 ['qwp',aB(-56,56,-126,56,-36,36),'Lámina λ/4','Da a la luz del láser polarización circular. Así, P1 y P2 dejan pasar la misma cantidad de luz en cualquier ángulo.','La luz del láser vibra en una sola dirección. Sin la lámina, cada polarizador dejaría pasar más o menos luz según su ángulo.',{gen:1,de:()=>QWP.B}]]},
esp('M2','Dirige el haz hacia la lente y hacia el primer divisor, BS1.',''),
{a:'Lente',g:LENS.g,L:[
 ['lens',aB(-56,56,-126,56,-36,36),'Lente','Abre el haz, para que en las pantallas haya una mancha grande, en la que se distingan los anillos.','Su focal es de 20 mm. La luz se abre desde su foco, y por eso los anillos crecen al alejar la pantalla.',{gen:1,de:()=>LENS.B}],['lensv',aC(0,0,12,-2,8),'','','',{vol:1,es:'lens',con:1}]]},
div('BS1',BS1,'Reparte la luz entre los dos caminos: la mitad lo atraviesa y va hacia P1 y M4, y la otra mitad se refleja hacia M3 y P2.','Cada fotón tiene la misma probabilidad de atravesarlo que de reflejarse.'),
pol('p1','P1','Deja la luz de su camino vibrando en una sola dirección, la que marca su palanca. Si P2 está en otro ángulo, la polarización dice por qué camino ha ido la luz.','Para el patrón mixto se aparta, arrastrando su pie, hasta que el marco tapa medio haz.'),
esp('M4','Envía hacia BS2 la luz que ha pasado por P1. Con sus dos tornillos se lleva el centro de los anillos al centro de la mancha.','Basta un giro muy pequeño, porque los anillos dependen de la dirección con la que se juntan las dos ondas.'),
...SCREW.map((B,i)=>({a:'Espejo M4',g:B.g,L:[['k'+i,aC(0,0,9,-50,-10),'Tornillo '+(i+1)+' de M4',i?'Mueve los anillos hacia arriba o hacia abajo.':'Mueve los anillos hacia un lado o hacia el otro.','Con los dos se lleva el centro de los anillos al centro de la mancha.',{k:'k'+i,de:()=>B}]]})),
esp('M3','Envía hacia P2 y BS2 la luz que se ha reflejado en BS1.',''),
pol('p2','P2','Deja la luz de su camino vibrando en una sola dirección, la que marca su palanca. Si P1 está en otro ángulo, la polarización dice por qué camino ha ido la luz.','Para el patrón mixto se aparta, arrastrando su pie, hasta que el marco tapa medio haz.'),
div('BS2',BS2,'Junta los dos caminos. Una parte de la luz va hacia SC1 y otra hacia SC2, y en cada una hay luz de los dos.','La distancia <i>d</i> de la parte 2 se cuenta desde aquí hasta SC1.'),
pol('p3','P3','Es el borrador. A 45° de los otros dos, deja vibrando en la misma dirección la luz de los dos caminos, y ya no se puede saber por cuál ha ido.','La luz que va a SC2 no pasa por él.'),
{a:'Pantalla SC1',g:G1,L:[
 ['sc1',aB(-76,76,-206,76,-36,36),'Pantalla SC1','En ella se observan los anillos y se mide su diámetro. Se arrastra a lo largo de la regla, para cambiar la distancia <i>d</i>.','Entre BS2 y ella está el sitio de P3.',{gen:1,de:()=>SC1,k:'sc1'}],...MAN('f1',U1,1),
 ['cur',aB(-70,-8,-126,-114,-11,11),'Cursor de SC1','Su hilo rojo marca en la regla la distancia <i>d</i>.','Está justo debajo de la cara blanca de la pantalla.',{vol:1,sil:1,de:()=>IDX.g,n:28}]]},
{a:'Pantalla SC2',g:G2,L:[
 ['sc2',aB(-76,76,-126,76,-36,36),'Pantalla SC2','Recibe la luz de los dos caminos sin que pase por P3. Al compararla con SC1 se ve qué hace P3.','',{gen:1,de:()=>SC2}],...MAN('f2',U2,0)]},
{a:'Regla',g:RUL.g,L:[['reg',aB(92,629,79,83,-90,-62),'Regla','Mide la distancia <i>d</i>, de BS2 a SC1. Se lee bajo el hilo rojo del cursor, y su error es de 1 mm.','El cero está justo debajo de BS2.',{n:110}]]},
{a:'Calibre',g:CAL,L:[['cal',aB(-14,173,-41,35,-1,9),'Calibre','Mide el diámetro de los anillos, apoyado en SC1. Al pulsarlo se ve la pantalla de frente, con el calibre en su sitio.','Su nonio aprecia 0,05 mm.',{gen:1,de:()=>{const L=[];CAL.traverse(q=>{if(q.isMesh)L.push(q)});return L},n:90}]]},
{a:'Placa óptica',g:CASE.g,L:[['pla',aB(-312,312,-1,80.6,-232,232),'Placa óptica','Sujeta las piezas del interferómetro, para que los dos caminos no cambien mientras se mide.','Si uno se alarga media longitud de onda, unos 0,3 µm, donde había luz deja de haberla.',{gen:1,de:()=>CASE}]]},
{a:'Camino de la luz',g:MUN,m:MX(0,YB,0),L:[
 luz('hz0',[-180,-180],[-250,-180],...LL),luz('hz1',[-250,-180],[-250,-56],...LL),luz('hz2',[-250,-40],[-250,125],...LC),luz('hz3',[-250,125],[-100,125],...LC),
 luz('h10',[-100,125],[100,125],...L1),luz('h11',[100,125],[100,-25],...L1),luz('h20',[-100,125],[-100,-25],...L2),luz('h21',[-100,-25],[100,-25],...L2),
 luz('h30',[100,-25],[380,-25],...L3,'Con P3 en el haz, a partir de él las dos vibran en la misma dirección.'),luz('h40',[100,-25],[100,-122],...L3,'La luz de este lado no pasa por P3.')]}
],{pan:{'P1':'p1','P2':'p2','P3':'p3','M4':'M4','SC1':'sc1','Ángulo de P1':'p1e','Ángulo de P2':'p2e','Ángulo de P3':'p3e','Apartar P1':'p1','Apartar P2':'p2','Apartar P3':'p3','Tornillo 1':'k0','Tornillo 2':'k1','Distancia de la pantalla':'cur','Medir anillos':'cal'}});
{const z=AYU.ID.get('h30'),q=()=>tramo([100,-25],[G1.position.x*1000-11,-25]);Object.defineProperty(z,'b',{get:q});z.o=()=>{const b=q();return Array.from({length:8},(_,i)=>V3(b[i&1]/1000,b[2+(i>>1&1)]/1000,b[4+(i>>2&1)]/1000))}}}
