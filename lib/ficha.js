/* Botón «Ficha» de las simulaciones, a la izquierda de «Ocultar guía rápida». En azul, como las pestañas, va siempre lo que se está viendo: el de la guía mientras se ve la guía, y el de la ficha solo mientras se ve la ficha (el profesor, 28 dic 2026: «si pones el botón del Word también azul, parece que la guía que estamos viendo realmente es el Word»). Aquí se escriben también el rótulo de los dos y, si hay una ficha por parte, la línea que abre la guía, con la parte que se ve.
   Enseña la ficha de la práctica en el panel de la guía, en su mismo sitio y con su mismo ancho: el montaje no se mueve ni cambia de tamaño.
   También convierte en un enlace el «rellenar en Word» de la guía: abre la ficha por esa misma tabla.
   Es uno para todas. Cada página lo carga con una línea en su <head>:  <script src="lib/ficha.js"></script>
   La lista F sale de laboratorios.html: si entra una práctica nueva, o cambian sus fichas, se rehace con af/common/ficha.py (rama taller). Lo de aquí se cambia en af/common/ficha_base.js. */
(function(){
'use strict';
// página: { laboratorio: fichas }. Primero, el laboratorio de la práctica; después, los que la abren con ?lab=…
// Cada ficha: archivo de fichas/ (sin .docx), «|» y su rótulo. «pdf/» delante, si es un PDF.
// La parte en marcha la dice <body data-part> (o data-ficha, si la página lo pone).
// «*» delante de la lista: hay una ficha por parte de la práctica (Ficha P1, Ficha P2…); cada parte es una práctica distinta, y al cambiar de parte cambia la ficha.
var F={
 'app-fis-rueda-maxwell':{fisica:'*rueda-maxwell-1|Ficha P1,rueda-maxwell-2|Ficha P2',faioi:'*ioi-maxwell-1|Ficha P1,ioi-maxwell-2|Ficha P2',mecanica:'mec-energia-mecanica|Ficha'},
 'simulador-newton':{fisica:'*leyes-newton-1|Ficha P1,leyes-newton-2|Ficha P2'},
 'app-fis-pendulo-simple':{fisica:'pendulo-simple|Ficha'},
 'app-fis-hooke':{fisica:'*ley-hooke-1|Ficha P1,ley-hooke-2|Ficha P2'},
 'app-fis-plano-inclinado':{fisica:'*plano-inclinado-1|Ficha P1,plano-inclinado-2|Ficha P2'},
 'app-fis-arquimedes':{fisica:'*arquimedes-1|Ficha P1,arquimedes-3|Ficha P2'},
 'app-fis-caida-libre':{fisica:'caida-libre|Ficha'},
 'app-amp-ley-ohm-3d':{ampliacion:'*ley-ohm-1|Ficha P1,ley-ohm-2|Ficha P2',circuitos:'faie-ley-ohm|Ficha'},
 'app-amp-induccion':{ampliacion:'*induccion-1|Ficha P1,induccion-2|Ficha P2'},
 'app-amp-resistencia-interna':{ampliacion:'*resistencia-interna-1|Ficha P1,resistencia-interna-2|Ficha P2'},
 'app-amp-campo-electrico':{ampliacion:'*campo-electrico-1|Ficha P1,campo-electrico-2|Ficha P2'},
 'app-amp-condensador':{ampliacion:'condensador-2|Ficha'},
 'app-amp-campo-magnetico':{ampliacion:'campo-magnetico|Ficha',electromagnetismo:'emo-campo-magnetico|Ficha'},
 'app-amp-carga-especifica':{ampliacion:'carga-especifica|Ficha'},
 'app-cua-difraccion-electrones':{cuantica:'difraccion-electrones|Ficha'},
 'app-cua-planck':{cuantica:'planck|Ficha'},
 'app-cua-stefan-boltzmann':{cuantica:'stefan-boltzmann|Ficha'},
 'app-cua-banda-germanio':{cuantica:'banda-germanio|Ficha'},
 'app-cua-interferencias':{cuantica:'interferencias|Ficha'},
 'app-cua-hidrogeno':{cuantica:'hidrogeno|Ficha'},
 'app-cua-franck-hertz-digital':{cuantica:'franck-hertz|Ficha'},
 'app-cua-franck-hertz':{cuantica:'franck-hertz|Ficha'},
 'app-cua-franck-hertz-neon':{cuantica:'franck-hertz|Ficha'},
 'app-cua-borrador-cuantico':{cuantica:'borrador-cuantico|Ficha'},
 'app-cua-zeeman':{cuantica:'zeeman|Ficha,zeeman-2027|Ficha 2027'},
 'app-flu-liquido-rotacion':{fluidos:'liquido-rotacion|Ficha,pdf/af3-liquido-rotacion|Nueva ficha'},
 'app-flu-vaciado-deposito':{fluidos:'vaciado-deposito|Ficha,pdf/af3-vaciado-deposito|Nueva ficha'},
 'app-flu-darcy-weisbach':{fluidos:'darcy-weisbach|Ficha'},
 'app-flu-viscosidad-agua':{fluidos:'viscosidad-agua|Ficha'},
 'app-flu-arquimedes':{fluidos:'arquimedes-fluidos|Ficha,pdf/af3-arquimedes|Nueva ficha'},
 'app-flu-tension-superficial':{fluidos:'tension-superficial|Ficha'},
 'app-flu-densidad-temperatura':{fluidos:'densidad-temperatura|Ficha'},
 'app-flu-modos-normales':{fluidos:'modos-normales|Ficha,pdf/af3-modos-normales|Nueva ficha'},
 'app-flu-vibracion-cuerdas':{fluidos:'vibracion-cuerdas|Ficha,pdf/af3-vibracion-cuerdas|Nueva ficha',mecanica:'mec-vibracion-cuerdas|Ficha'},
 'app-flu-ondas-sonoras':{fluidos:'ondas-sonoras|Ficha,ondas-sonoras-anexo|Anexo,pdf/af3-ondas-sonoras|Nueva ficha'},
 'app-met-contraste-termometro':{meteo:'contraste-termometro|Ficha'},
 'app-met-calor-latente':{meteo:'calor-latente|Ficha'},
 'app-calorimetria':{meteo:'calor-latente|Ficha'},
 'app-met-invernadero':{meteo:'efecto-invernadero|Ficha'},
 'app-met-coef-adiabatico':{meteo:'coef-adiabatico|Ficha'},
 'app-met-irradiacion-solar':{meteo:'irradiacion-solar|Ficha'},
 'app-met-curvas-idf':{meteo:'curvas-idf|Ficha'},
 'app-met-conveccion':{meteo:'conveccion-termica|Ficha'},
 'app-conveccion':{meteo:'conveccion-termica|Ficha'},
 'app-met-earth':{meteo:'web-earth|Ficha,meteo-guia-interpretacion|Guía meteorológica'},
 'app-emo-equipo-basico':{electromagnetismo:'emo-equipo-basico|Ficha'},
 'app-emo-campo-terrestre':{electromagnetismo:'emo-campo-terrestre|Ficha'},
 'app-emo-transformador':{electromagnetismo:'emo-transformador|Ficha'},
 'app-emo-inductancia':{electromagnetismo:'emo-inductancia|Ficha'},
 'app-cir-rc':{circuitos:'faie-rc|Ficha',electromagnetismo:'emo-rc|Ficha'},
 'app-emo-carga-condensador':{electromagnetismo:'emo-carga-condensador|Ficha'},
 'app-emo-momento-espiras':{electromagnetismo:'emo-momento-espiras|Ficha'},
 'app-emo-esferas':{electromagnetismo:'emo-esferas|Ficha'},
 'app-emo-induccion':{electromagnetismo:'emo-induccion|Ficha'},
 'app-emo-histeresis':{electromagnetismo:'emo-histeresis|Ficha'},
 'app-emo-hall':{electromagnetismo:'emo-hall|Ficha'},
 'app-emo-puente-rlc':{electromagnetismo:'emo-puente-rlc|Ficha'},
 'app-cir-osciloscopio':{circuitos:'faie-osciloscopio|Ficha'},
 'app-cir-thevenin':{circuitos:'faie-thevenin|Ficha'},
 'app-cir-potencia':{circuitos:'faie-potencia|Ficha'},
 'app-cir-impedancias':{circuitos:'faie-impedancias|Ficha'},
 'app-fai-pendulo-simple':{fai:'fai-pendulo-simple|Ficha'},
 'app-fai-pendulo-simple-exp':{fai:'fai-pendulo-simple|Ficha'},
 'app-fai-hooke':{fai:'fai-hooke|Ficha'},
 'app-fai-hooke-exp':{fai:'fai-hooke|Ficha'},
 'app-fai-pohl-amortiguadas':{fai:'fai-pohl-amortiguadas|Ficha'},
 'app-fai-pohl-amortiguadas-exp':{fai:'fai-pohl-amortiguadas|Ficha'},
 'app-fai-rlc':{fai:'fai-rlc|Ficha'},
 'app-fai-rlc-exp':{fai:'fai-rlc|Ficha'},
 'app-fai-osciloscopio':{fai:'fai-rlc|Ficha'},
 'app-fai-modos-cuerda':{fai:'fai-modos-cuerda|Ficha'},
 'app-fai-modos-cuerda-exp':{fai:'fai-modos-cuerda|Ficha'},
 'app-fai-pendulos-acoplados':{fai:'fai-pendulos-acoplados|Ficha'},
 'app-fai-pendulos-acoplados-exp':{fai:'fai-pendulos-acoplados|Ficha'},
 'app-mec-momento-angular':{mecanica:'mec-momento-angular|Ficha',faioi:'*ioi-momento-angular-1|Ficha P1,ioi-momento-angular-2|Ficha P2,ioi-momento-angular-3|Ficha P3'},
 'app-mec-steiner':{mecanica:'mec-steiner|Ficha',faioi:'ioi-steiner|Ficha'},
 'app-mec-giroscopo':{mecanica:'mec-giroscopo|Ficha',faioi:'ioi-giroscopo|Ficha'},
 'app-mec-oscilaciones-forzadas':{mecanica:'mec-oscilaciones-forzadas|Ficha'},
 'app-tfe-motor-stirling':{termo:'pdf/tfe-motor-stirling|Guion'},
 'app-tfe-area-stirling':{termo:'pdf/tfe-motor-stirling|Guion'},
 'app-tfe-calor-latente':{termo:'pdf/tfe-calor-latente|Guion'},
 'app-tfe-coeficiente-adiabatico':{termo:'pdf/tfe-coeficiente-adiabatico|Guion'},
 'app-tfe-equivalente-mecanico':{termo:'pdf/tfe-equivalente-mecanico|Guion'},
 'app-tfe-capacidad-gases':{termo:'pdf/tfe-capacidad-gases|Guion'},
 'app-tfe-capacidad-metales':{termo:'pdf/tfe-capacidad-metales|Guion'},
 'app-tfe-stefan-boltzmann':{termo:'pdf/tfe-stefan-boltzmann|Guion'},
 'app-tfe-joule-thomson':{termo:'pdf/tfe-joule-thomson|Guion'}
};
var D=document,H=D.documentElement,pag=(location.pathname.split('/').pop()||'').replace(/\.html$/,''),e=F[pag];if(!e)return;
var lab=(location.search.match(/[?&]lab=([\w-]+)/)||[])[1],lista=e[lab]||e[Object.keys(e)[0]],sigue=lista.charAt(0)==='*';
var DOC=lista.replace(/^\*/,'').split(',').map(function(s){var p=s.split('|'),f=/^pdf\//.test(p[0]);return {id:p[0].replace(/^pdf\//,''),pdf:f,rot:p[1]}});
var MQ=matchMedia('(max-width:820px),(max-height:520px)'),movil=function(){return MQ.matches},en=function(){return H.lang==='en'};
var EN={'Guion':'Lab script','Nueva ficha':'New worksheet','Anexo':'Appendix','Guía meteorológica':'Weather guide'},rot=function(t){return en()?EN[t]||t.replace(/^Ficha/,'Worksheet'):t};
var ICO=function(f){return '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="3.5" fill="'+(f?'#c4302b"/><text x="10" y="13.4" text-anchor="middle" font-size="7.2" font-weight="700" fill="#fff" font-family="Arial,sans-serif">PDF</text>':'#2b579a" class="fr"/><path class="fw" d="M4.6 6 L6.4 14 L8.3 14 L10 8.6 L11.7 14 L13.6 14 L15.4 6 L13.6 6 L12.6 11.2 L10.9 6 L9.1 6 L7.4 11.2 L6.4 6 Z" fill="#fff"/>')+'</svg>'};
var CSS=
// el botón de la ficha, en blanco y con su símbolo; con la ficha a la vista, en azul
'html body .fibt{flex:none;display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;font:600 14px/1.45 Inter,system-ui,sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums;color:#17324d!important;background:var(--bg,#fff);border:1px solid #c9d3dd;border-radius:8px;padding:6px 12px;cursor:pointer}'
+'.fibt svg{width:17px;height:17px;flex:none;display:block}html body .fibt:hover{background:#eef2f7}html body .fibt[aria-pressed=true]{background:#1d5fa8;border-color:#1d5fa8;color:#fff!important}.fibt[aria-pressed=true] .fr{fill:#fff}.fibt[aria-pressed=true] .fw{fill:#1d5fa8}'
+'html.dk body .fibt{border-color:#3a4957;color:#e3e8ee!important}html.dk .fibt .fr{fill:#3f74bf}html.dk body .fibt:hover{background:#1c2a3a}html.dk body .fibt[aria-pressed=true]{background:#6ea6e8;border-color:#6ea6e8;color:#0b1622!important}html.dk .fibt[aria-pressed=true] .fr{fill:#0b1622}html.dk .fibt[aria-pressed=true] .fw{fill:#6ea6e8}'
+'html body .fibt.fia{font-size:clamp(12px,1.7vh,15px);line-height:1.4;padding:.25em .7em}header.filng .fibt{padding:0 .7em!important}'
// el de la guía: «Ocultar guía rápida»; si no cabe, «Guía rápida»; en el móvil, en dos líneas
+'.gc{display:none;font-weight:inherit;text-transform:none}.gc b{font-weight:inherit}header.figc .gv{display:none}header.figc .gc{display:inline}'
// y en azul mientras se ve la guía
+'@media (min-width:821px) and (min-height:521px){html body:not(#_):not(.noside):not(.verficha):not(.fisu) header :is(#gbtn,.gbtn){background:#1d5fa8!important;border-color:#1d5fa8!important;color:#fff!important}html.dk body:not(#_):not(.noside):not(.verficha):not(.fisu) header :is(#gbtn,.gbtn){background:#6ea6e8!important;border-color:#6ea6e8!important;color:#0b1622!important}}@media (max-width:820px),(max-height:520px){html body.guide:not(#_):not(.verficha) header :is(#gbtn,.gbtn){background:#1d5fa8!important;border-color:#1d5fa8!important;color:#fff!important}html.dk body.guide:not(#_):not(.verficha) header :is(#gbtn,.gbtn){background:#6ea6e8!important;border-color:#6ea6e8!important;color:#0b1622!important}}'
+'.fibt.fico{padding:6px 8px!important}.fibt.fico span{display:none}@media (max-width:1300px) and (min-width:821px){.fibt{padding:6px 10px}.fibt.fia{padding:.25em .7em}}'
+'@media (max-width:820px),(max-height:520px){html body .fibt,html body .fibt.fia{height:34px;padding:0 8px!important;gap:5px;justify-content:center;font-size:13px}html body .fibt.fia{height:30px}.fibt svg{width:18px;height:18px}html body .fibt.fip2{line-height:1.05;text-align:left;white-space:normal}.fibt.fip2 span{width:min-content}html body .fibt.fico{width:32px;padding:0!important}.fibt.fisi:not([aria-pressed=true]) svg{display:none}'
+'.gv{display:none!important}.gc{display:inline-block;font-size:11.5px;font-weight:600;line-height:1.08;text-align:left}.gc b{display:block}html body:not(#_):not(#_) header :is(#gbtn,.gbtn):has(.gc){padding-top:3px!important;padding-bottom:3px!important;gap:5px}'
+'header.filng .gbtn{order:1}.fibt[aria-pressed=true] svg{display:none}.fibt[aria-pressed=true]::before{content:"\\2715";font-size:14px;line-height:1;width:18px;text-align:center}'
+'html body:not(#_):not(#_) header.fimin :is(#gbtn,.gbtn){padding-left:6px!important;padding-right:6px!important}header.fimin :is(#gbtn,.gbtn):has(.gc)::before{display:none!important}body.guide:not(.verficha) header.fimin :is(#gbtn,.gbtn){position:relative}body.guide:not(.verficha) header.fimin :is(#gbtn,.gbtn):has(.gc)::before{display:grid!important;place-items:center;position:absolute;inset:0;margin:auto;font-size:14px}body.guide:not(.verficha) header.fimin .gc{visibility:hidden}'
+'body.verficha.guide :is(#gbtn,.gbtn){background:var(--bg,#fff);color:var(--navy);border-color:#9fb0c2}body.verficha.guide :is(#gbtn,.gbtn)::before{content:"i";border:1.5px solid currentColor;font-style:italic;font-family:Georgia,serif}}'
+'@media (orientation:landscape) and (max-height:520px){html body:not(#_) header .fibt:not(.fia){order:1;height:30px;margin:0!important}html body .fibt.fip2{white-space:nowrap}.fibt.fip2 span{width:auto}}'
// la línea que abre la guía
+'.side .fiav,#guide .fiav{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;margin:0 0 12px;padding:0;color:#51606f;line-height:1.35}.fiav b{font-size:1.32em;font-weight:700;color:#1d5fa8}.fiav span{font-size:.94em}html.dk .side .fiav{color:#a9b7c6}html.dk .fiav b{color:#8fbcec}'
// «rellenar en el Word de la ficha», al lado del título de cada tabla
+'.fiwr.fiwr.fiwr{font-size:.84em;font-weight:500}html body .fiw.fiw{color:#1d5fa8;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:2px;white-space:nowrap;padding:9px 5px;margin:-9px -5px;cursor:pointer}html body .fiw.fiw:hover{color:#123f73}.fiw svg{width:1.2em;height:1.2em;vertical-align:-.24em;margin-right:.38em}html.dk body .fiw.fiw{color:#8fbcec}html.dk body .fiw.fiw:hover{color:#bcd8f6}html.dk .fiw .fr{fill:#3f74bf}'
// el panel: ocupa el sitio de la guía
+'.fipan{display:none!important}body.verficha .fipan{display:flex!important;flex-direction:column;align-items:stretch!important;padding:0!important;overflow:hidden!important;color:var(--ink)}body.verficha .side:not(.fipan),body.verficha #guide:not(.fipan){display:none!important}'
+'body .fipan.fipan>div{width:100%;max-width:none;margin:0}.fibar{flex:none;display:flex;align-items:center;gap:8px;min-height:38px;box-sizing:border-box;padding:5px 10px;border-bottom:1px solid var(--line,#e2e6eb);font:600 13px/1.25 Inter,system-ui,sans-serif;background:var(--bg,#fff)}'
+'.fibar svg{width:17px;height:17px;flex:none}.fibar .fin{color:var(--ink)}.fibar .fits{display:flex;border:1px solid #1d5fa8;border-radius:8px;overflow:hidden}'
+'.fibar .fits button{font:inherit;border:0;background:none;color:#1d5fa8;padding:4px 10px;cursor:pointer;white-space:nowrap}.fibar .fits button+button{border-left:1px solid #1d5fa8}.fibar .fits .on{background:#1d5fa8;color:#fff}'
+'.fibar a{margin-left:auto;display:inline-flex;align-items:center;gap:5px;color:#1d5fa8;text-decoration:none;white-space:nowrap;padding:3px 4px;border-radius:6px}.fibar a:hover{background:var(--paper,#f4f6f8)}.fibar a svg{width:14px;height:14px}.fibar.ficor a span{display:none}.fibar.ficor a{padding:4px 7px}.fibar.ficor .fits button{padding:4px 8px}'
+'html.dk .fibar a,html.dk .fibar .fits button{color:#9cc3ea}html.dk .fibar .fits,html.dk .fibar .fits button+button{border-color:#6ea6e8}html.dk .fibar .fits .on{background:#6ea6e8;color:#0b1622}'
+'.ficue{flex:1;min-height:0;position:relative;background:#fff}html.dk .ficue{background:#0f141a}.ficue iframe{position:absolute;left:0;top:0;width:100%;height:100%;border:0;visibility:hidden}.ficue iframe.on.ya{visibility:visible}'
+'.ficue.ficar::before{content:"Cargando…";position:absolute;top:26px;left:0;right:0;text-align:center;font:500 14px/1.4 Inter,system-ui,sans-serif;color:#7d8896;animation:ficar .2s .35s both}html[lang=en] .ficue.ficar::before{content:"Loading…"}@keyframes ficar{from{opacity:0}to{opacity:1}}'
+'@media (max-width:820px),(max-height:520px){body.verficha:not(.guide):not(.fisu) .fipan{display:none!important}}'
// páginas sin botón de guía: el panel, a la derecha y a toda la altura; en el móvil, encima
+'@media (min-width:821px) and (min-height:521px){body.fisu.verficha .fipan.ficaj{position:fixed;right:0;bottom:0;top:var(--fitop,56px);width:clamp(340px,30vw,560px);z-index:60;margin:0;border-left:1px solid var(--line,#e2e6eb);background:var(--bg,#fff)}body.ficajon.verficha .app,body.ficajon.verficha .wrap{margin-right:clamp(340px,30vw,560px)!important}}'
+'@media (max-width:820px),(max-height:520px){body.fisu.verficha .fipan{position:fixed;left:0;right:0;bottom:0;top:var(--fitop,56px);width:auto!important;height:auto;z-index:60;margin:0;border:0;border-top:1px solid var(--line,#e2e6eb);border-radius:0;background:var(--bg,#fff)}}';
var st=D.createElement('style');st.id='fichacss';st.textContent=CSS;(D.head||H).appendChild(st);

var B,cab,g,b,pan,barra,cue,mar=[],cual=0,parte=0,on=false,antes=false,mio=false,CL='ifl:ficha',K=pag+'|'+(lab||'');
var GU='.side:not(.fipan),#guide:not(.fipan)',gy=0,meta=null; // la guía, por dónde iba y la tabla de la ficha a la que hay que ir
var q=function(s){return D.querySelector(s)},guarda=function(){try{sessionStorage.setItem(CL,JSON.stringify({k:K,on:on&&!movil(),i:cual}))}catch(x){}};
var vista=function(){return !g||(movil()?B.classList.contains('guide'):!B.classList.contains('noside'))}; // ¿se ve el panel de la derecha?
var toca=function(){mio=true;try{g.click()}finally{mio=false}}; // el botón de la guía, pulsado desde aquí: así cada práctica hace lo que tenga que hacer al abrir o cerrar su panel

// en el móvil, «atrás» cierra la ficha y vuelve al experimento. Casi todas las prácticas ya lo hacen con su guía (navjs); en las que no, la ficha pone su propio paso en el historial
var propia=function(){return movil()&&!D.getElementById('navjs')},paso=function(){return history.state&&history.state.ficha};

/* ---------- el botón ---------- */
function pon(){
 if(b)return true;g=q('#gbtn,header .gbtn');var r=g||(D.readyState!=='loading'&&(q('header .lng')||q('header')));if(!r)return false;
 B=D.body;cab=r.closest('header')||r.parentNode;b=D.createElement('button');b.type='button';b.id='fibt';b.className=g&&g.id==='gbtn'?'hbtn fibt':'fibt fia';b.setAttribute('aria-pressed','false');b.innerHTML=ICO(DOC[0].pdf)+'<span></span>';letra();
 if(r===cab)cab.appendChild(b);else r.parentNode.insertBefore(b,r);
 b.onclick=function(){on?cierra():abre()};
 // con la ficha a la vista, el botón de la guía enseña la guía
 if(g)g.addEventListener('click',function(ev){if(!on||mio||movil()&&!ev.isTrusted)return;ev.stopImmediatePropagation();ev.preventDefault();fuera()},true);
 else B.classList.add('fisu');
 guia();return true}
// las demás cosas de la cabecera llegan después: al acabar de cargar la página, otra vez al lado del botón de la guía
function sitio(){
 var l=q('header .lng');if(!g){if(l&&l.previousElementSibling!==b)l.parentNode.insertBefore(b,l);
  if(l&&!q('header.snav')){b.style.marginLeft='auto';l.style.marginLeft='6px';return}
  // en las dos páginas con la cabecera de la web, en el móvil, junto al nombre: en su fila no cabe y haría otra
  var m=q('header.snav .br');b.style.cssText='';if(m&&movil()){var a=m.getBoundingClientRect(),p=(b.offsetParent||cab).getBoundingClientRect();b.style.cssText='position:absolute;margin:0;left:'+(a.right-p.left+5)+'px;top:'+(a.top+a.height/2-p.top-15)+'px'}
  return}
 if(!movil()&&!g.offsetParent&&l&&l.offsetParent){cab.classList.add('filng');if(l.previousElementSibling!==b)l.parentNode.insertBefore(b,l)}
 else if(!cab.classList.contains('filng')&&g.previousElementSibling!==b)g.parentNode.insertBefore(b,g);
 if(g.id!=='gbtn')b.style.order=cab.classList.contains('filng')?'':getComputedStyle(g).order}
function letra(){if(!b)return;var t=rot(sigue?DOC[cual].rot:DOC[0].pdf?DOC[0].rot:'Ficha');b.lastChild.textContent=t;b.classList.toggle('fip2',/ /.test(t));var a=en()?'Show the '+t.toLowerCase().replace(/ p(\d)$/,' of part $1')+' next to the experiment':'Ver '+(DOC[0].pdf?'el guion':'la ficha'+(sigue?' de la parte '+(cual+1):''))+' junto al experimento';b.title=a;b.setAttribute('aria-label',a);if(barra)rotulos();aviso();word()}
// El de la guía: «Ocultar guía rápida» y «Mostrar guía rápida»; si no cabe, y en el móvil, «Guía rápida». Cada página pone el suyo («Ocultar guía»): se cambia en cuanto lo pone
var QG=function(m){return en()?(m?'Show':'Hide')+' quick guide':(m?'Mostrar':'Ocultar')+' guía rápida'},QC=function(){return en()?'<b>Quick</b> <b>guide</b>':'<b>Guía</b> <b>rápida</b>'};
function guia(){
 if(!g)return;var h='<span class="gv">'+QG(on||!vista())+'</span><b class="gc">'+QC()+'</b>';
 if(g._fi!==h||g.innerHTML!==h){g.innerHTML=h;g._fi=h}}
// si hay una ficha por parte, cada parte es una práctica distinta: la guía empieza diciendo cuál es la que se ve. El profesor, 28 dic 2026: «pon Parte 1 o Parte 2 directamente y una nota de haz solo la parte que te corresponda»; con una sola ficha, nada
function aviso(){
 if(!sigue)return;var s=q(GU);if(!s||!b||s.closest('header'))return;var a=s.querySelector('.fiav');if(!a){var h=s.querySelector('h2,h3');if(!h)return;a=D.createElement('p');a.className='fiav';h.parentNode.insertBefore(a,h)}
 var z=B.getAttribute('data-part')==='0',x=(z?'':'<b>'+(en()?'Part ':'Parte ')+(cual+1)+'</b>')+'<span>'+(en()?'Do only the part assigned to you'+(z?': choose it above.':'.'):'Haz solo la parte que te corresponda'+(z?': elígela arriba.':'.'))+'</span>';
 if(a._x!==x){a._x=x;a.innerHTML=x}}

/* ---------- el panel ---------- */
function monta(){
 if(pan)return;var s=q('main .side,.side.card,#guide,.side');pan=D.createElement(s?s.tagName:'aside');pan.className=(s?s.className:'')+' fipan'+(s?'':' ficaj');pan.id='fipan';
 if(s&&s.id==='guide')pan.style.cssText='width:'+s.offsetWidth+'px;flex:none;box-sizing:border-box;border-left:1px solid var(--line);background:var(--bg,#fff)';
 barra=D.createElement('div');barra.className='fibar';cue=D.createElement('div');cue.className='ficue';pan.appendChild(barra);pan.appendChild(cue);
 if(s)s.parentNode.insertBefore(pan,s.nextSibling);else{B.appendChild(pan);B.classList.add('ficajon')}
 rotulos()}
var archivo=function(d){return d.pdf?'fichas/pdf/'+d.id+'.pdf':'fichas/'+d.id+'.docx'};
function rotulos(){
 var d=DOC[cual],n=((q('h1')||{}).textContent||'').trim()+' - '+rot(d.rot);n=n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ._()-]+/g,'').trim();barra.innerHTML='';
 var t;if(DOC.length>1){t=D.createElement('div');t.className='fits';DOC.forEach(function(x,i){var k=D.createElement('button');k.type='button';k.textContent=rot(x.rot);k.className=i===cual?'on':'';k.onclick=function(){elige(i)};t.appendChild(k)});barra.appendChild(t)}
 else barra.insertAdjacentHTML('beforeend',ICO(d.pdf)+'<span class="fin"></span>'),barra.lastChild.textContent=rot(d.rot);
 var a=D.createElement('a');a.href=archivo(d);a.setAttribute('download',n+(d.pdf?'.pdf':'.docx'));
 a.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M4.5 6.8 8 10.3l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>';a.title=a.lastChild.textContent=(en()?'Download ':'Descargar ')+(d.pdf?'PDF':'Word');barra.classList.remove('ficor');barra.appendChild(a);
 if(t&&t.scrollWidth>t.clientWidth+1)barra.classList.add('ficor')} // con tres fichas y poco ancho, la descarga se queda en su icono
function elige(i){cual=i;if(!pan)return;if(!mar[i]){var d=DOC[i],f=mar[i]=D.createElement('iframe');f.title=d.rot;var ya=function(){f.classList.add('ya');espera();salta()},v=0,ver=function(){if(v)return;v=1;clearInterval(t);try{arregla(f.contentWindow,f.contentDocument,d,ya)}catch(x){ya()}};f.onload=ver;
  // se enseña en cuanto está el texto, sin esperar a sus imágenes
  var t=setInterval(function(){try{var x=f.contentDocument;if(x&&x.readyState!=='loading'&&x.location.href!=='about:blank')ver()}catch(e){clearInterval(t)}},60);
  f.src='fichas/ver/'+d.id+'.html';cue.appendChild(f)}
 mar.forEach(function(f,j){if(f)f.classList.toggle('on',j===i)});espera();rotulos();guarda()}
function espera(){cue.classList.toggle('ficar',!mar[cual].classList.contains('ya'))}
function abre(){if(on)return;monta();antes=!vista();var s=q(GU);gy=s?s.scrollTop:0;if(antes&&g)toca();if(!g)H.style.setProperty('--fitop',Math.max(0,Math.round(cabeza().getBoundingClientRect().bottom))+'px');if(propia()&&!paso())try{history.pushState({ficha:1},'')}catch(x){}
 on=true;B.classList.add('verficha');elige(cual);pinta()}
function cierra(){if(!on)return;if(propia()&&paso()){history.back();return}var c=g&&(antes||movil());fuera();if(c&&vista())toca()}
function fuera(){on=false;B.classList.remove('verficha');var s=q(GU);if(s&&gy)s.scrollTop=gy;pinta()} // la guía vuelve por donde iba
function pinta(){b.setAttribute('aria-pressed',on?'true':'false');guia();guarda()}
function cabeza(){return q('header.snav')||q('header')}

/* ---------- «rellenar en Word» ---------- */
// Al lado del título de cada tabla, la guía de cada página dice <small class="rw">(rellenar en Word)</small>. Aquí se convierte en un enlace que abre la ficha por esa misma tabla. El profesor, 28 dic 2026: «debería ser un enlace que si pinchas te lleve a la ficha correspondiente, para que no haya ninguna duda de que el Word que queremos que rellenen es el de la ficha». Donde no hay Word, sino un guion en PDF (Termodinámica), dice «rellenar según el guion» y lleva a él
function deWord(){var s=function(i){return !DOC[i].pdf&&/^Ficha/.test(DOC[i].rot)};if(sigue||s(cual))return cual;for(var i=0;i<DOC.length;i++)if(s(i))return i;return 0} // la que se rellena: ni un anexo, ni la guía meteorológica, ni una ficha en PDF
function word(){
 var d=DOC[deWord()],h=archivo(d),x=ICO(d.pdf)+'<span>'+(en()?d.pdf?'fill in following the lab script':'fill in the Word worksheet':d.pdf?'rellenar según el guion':'rellenar en el Word de la ficha')+'</span>';
 [].forEach.call(D.querySelectorAll('.rw'),function(e){var a=e.querySelector('.fiw');if(!a){e.textContent='';e.classList.add('fiwr');a=e.appendChild(D.createElement('a'));a.className='fiw'}
  if(a._x!==x+h){a._x=x+h;a.innerHTML=x;a.href=h;a.title=en()?d.pdf?'Open the lab script':'Open the worksheet at this table':d.pdf?'Abrir el guion':'Abrir la ficha por esta tabla'}})}
D.addEventListener('click',function(ev){
 var a=ev.target.closest&&ev.target.closest('.fiw');if(!a||!b||ev.button||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();
 var h=a.closest('h1,h2,h3,h4')||a.parentNode,T=[],e=h,ve=function(x){return x.getClientRects().length},i=deWord();
 while((e=e.nextElementSibling)&&!(/^H[1-4]$/.test(e.tagName)&&ve(e)))T.push.apply(T,[].filter.call(e.tagName==='TABLE'?[e]:e.querySelectorAll('table'),ve)); // las tablas que se ven debajo de ese título
 meta={T:T,k:!sigue&&/\d/.test(h.className)?+B.getAttribute('data-part')||0:0};if(on)elige(i);else{cual=i;abre()}salta()},true);
// lleva la ficha a esa tabla, con la línea que la presenta. Las letras y las imágenes llegan después y la mueven: se sigue hasta que el alumno toca algo
function salta(){
 var f=mar[cual];if(!meta||!f||!f.classList.contains('ya'))return;var W=f.contentWindow,d=f.contentDocument,t=DOC[cual].pdf?null:busca(d,meta.T,meta.k),o=null;meta=null;
 if(t){t=t.closest('.tw')||t;var p=t.previousElementSibling;if(t.className==='tw'&&p&&p.className!=='tw'&&p.offsetHeight<140)t=p}
 var ve=function(){W.scrollTo(0,t?t.getBoundingClientRect().top+W.pageYOffset-10:0)},no=function(){if(o)o.disconnect();o=null};ve();
 if(t&&W.ResizeObserver){o=new W.ResizeObserver(ve);o.observe(d.body);['wheel','touchstart','pointerdown','keydown'].forEach(function(k){d.addEventListener(k,no,{once:true,passive:true})});setTimeout(no,6000)}}
// La tabla de la ficha es la que tiene las mismas letras en la cabecera que la de la guía. Si no hay ninguna que se parezca, la que toque por orden; si la ficha no trae tablas, el apartado de resultados (y, si hay partes, el de esa parte); y si tampoco, el principio
var PAL={measurement:'medida',reading:'lectura',mean:'media',colour:'color',line:'linea',rings:'anillos',series:'serie',sphere:'esfera',cylinder:'cilindro',generator:'generador',remarks:'observaciones'}; // con la guía en inglés: las fichas están en español
function letras(t,n,col){ // las de sus n primeras filas y, con col, también las de la primera columna: sin errores, unidades, acentos ni paréntesis
 var s=[],C=[];[].forEach.call(t.rows,function(r,i){if(i<n)C.push.apply(C,r.cells);else if(col&&r.cells[0])C.push(r.cells[0])});
 C.forEach(function(c){c=c.cloneNode(true);[].forEach.call(c.querySelectorAll('.katex-mathml'),function(k){k.remove()});
  c.textContent.normalize('NFKD').replace(/\s|[\u0300-\u036f\u200b\u2061^ˉ¯‾ˆ˙]/g,'').replace(/ϵ/g,'ε').replace(/ϕ/g,'φ').replace(/∆/g,'Δ').replace(/\(?±.*$/,'').split(/,|:|\.\.\./).forEach(function(x){
   x=x.replace(/\./g,'').replace(/^(.+?)=.*$/,'$1');var m=x.match(/^(.+?)\(([^()]*)\)$/);if(m&&!/(ln|tg|sin|cos)$/i.test(m[1]))x=m[1];x=x.replace(/[()]/g,'');if(/^[a-z]{3}/i.test(x)){x=x.toLowerCase();x=PAL[x]||x}if(x&&x.charAt(0)!=='ε')s.push(x)})});return s}
function busca(d,T,k){
 var hu=function(t){return [].filter.call(t.querySelectorAll('td,th'),function(c){return !c.textContent.trim()}).length},X=[].filter.call(d.querySelectorAll('table'),function(t){return hu(t)>1&&!t.parentElement.closest('table')}),r=null,M=0;
 [0,1].some(function(col){return T.some(function(g){var G=letras(g,1,col),S=X.map(function(t){return letras(t,2,col)}),j=-1,m=0;if(!G.length)return false;
  S.forEach(function(F,i){var n=0,e=0;G.forEach(function(x){if(F.indexOf(x)>=0){n++;e++}else if(F.some(function(y){return y.indexOf(x)===0||x.indexOf(y)===0}))n+=.5});var p=n?n/G.length+.1*e/F.length:0;if(p>m+1e-6){m=p;j=i}});
  for(var i=0;i<j;i++)if(G.some(function(x){return x.length<4&&S[i].indexOf(x)>=0&&S[j].indexOf(x)<0})){j=i;break} // la de la guía puede estar partida en dos: la primera
  if(m>M){M=m;r=X[j]}return m>=.45})});
 if(M>=.25)return r;
 var Y=X.filter(function(t){return t.rows.length>1&&hu(t)>3}),H=[].slice.call(d.querySelectorAll('h2,h3,h4')),i=0;if(Y.length)return Y[Math.min(Math.max(k-1,0),Y.length-1)];
 while(i<H.length&&!/resultado/i.test(H[i].textContent))i++;return H[i+k]||H[i]||null}

/* ---------- lo de dentro ---------- */
function arregla(W,d,doc,ya){
 // los enlaces de la ficha, en otra pestaña
 d.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href]');if(a&&a.getAttribute('href').charAt(0)!=='#'){a.target='_blank';a.rel='noopener'}});
 if(!doc.pdf){ya();return}
 // PDF: las páginas, sin sus márgenes en blanco, para que la letra salga lo más grande posible; se amplían con dos dedos o con doble clic
 var I=[].slice.call(d.images),m=d.querySelector('main'),fin=0;I.forEach(function(i){i.loading='eager'});
 var lee=function(i){var w=310,h=Math.round(w*i.naturalHeight/i.naturalWidth),c=d.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);var p=x.getImageData(0,0,w,h).data,l=w,r=0,t=h,b=0;for(var y=0;y<h;y++)for(var k=0;k<w;k++)if(p[4*(y*w+k)]<190){if(k<l)l=k;if(k>r)r=k;if(y<t)t=y;if(y>b)b=y}return [l/w,t/h,1-(r+1)/w,1-(b+1)/h]};
 var corta=function(){if(fin)return;fin=1;try{var R=I.map(lee),o=function(k){return Math.max(0,Math.min.apply(0,R.map(function(r){return r[k]}))-.012)},l=o(0),r=o(2);
   m.style.cssText='display:block;padding:4px 0 10px;transform-origin:0 0';d.body.style.background=d.documentElement.style.background=H.classList.contains('dk')?'#0f141a':'#fff';
   I.forEach(function(i,k){var t=Math.max(0,R[k][1]-.014),a=Math.max(0,R[k][3]-.014),c=d.createElement('div');c.style.cssText='position:relative;overflow:hidden;background:#fff;aspect-ratio:'+(1-l-r)*i.naturalWidth+'/'+(1-t-a)*i.naturalHeight;i.parentNode.insertBefore(c,i);c.appendChild(i);i.style.cssText='position:absolute;max-width:none;box-shadow:none;border-radius:0;height:auto;width:'+100/(1-l-r)+'%;left:'+-100*l/(1-l-r)+'%;top:'+-100*t/(1-t-a)+'%'})}catch(x){}
  amplia(W,d,m);ya()};
 Promise.all(I.map(function(i){return i.decode().catch(function(){})})).then(corta);setTimeout(corta,5000)}
function amplia(W,d,m){ // la página se ensancha y se desplaza; el punto que se señala queda quieto
 var z=1,E=d.scrollingElement||d.documentElement,a=function(n,x,y){n=Math.max(1,Math.min(4,n));if(n===z)return;var k=n/z,X=(E.scrollLeft+x)*k-x,Y=(E.scrollTop+y)*k-y;z=n;m.style.width=z>1?100*z+'%':'';E.scrollLeft=X;E.scrollTop=Y};
 d.addEventListener('wheel',function(ev){if(!ev.ctrlKey)return;ev.preventDefault();a(z*Math.exp(-ev.deltaY*.01),ev.clientX,ev.clientY)},{passive:false});
 d.addEventListener('dblclick',function(ev){a(z>1?1:1.8,ev.clientX,ev.clientY);try{W.getSelection().removeAllRanges()}catch(x){}});
 var p=0,P=function(ev){var s=ev.touches;return [Math.hypot(s[0].clientX-s[1].clientX,s[0].clientY-s[1].clientY),(s[0].clientX+s[1].clientX)/2,(s[0].clientY+s[1].clientY)/2]};
 d.addEventListener('touchstart',function(ev){p=ev.touches.length===2?P(ev):0},{passive:true});d.addEventListener('touchmove',function(ev){if(!p||ev.touches.length!==2)return;ev.preventDefault();var n=P(ev);E.scrollLeft-=n[1]-p[1];E.scrollTop-=n[2]-p[2];a(z*n[0]/p[0],n[1],n[2]);p=n},{passive:false})}

/* ---------- que quepa en la cabecera ---------- */
function cabe(){
 if(!b||!cab)return;var h=q('header h1'),c=cab.classList,l=q('header .lng');c.remove('fimin');b.classList.remove('fico','fisi');if(h)h.style.fontSize='';
 if(!movil()){if(h)h.style.minWidth='';
  // si no cabe todo, se encoge el título lo justo; después, el de la guía pierde el verbo; luego, lo que ya hacía cada página (ap2 y ap3); y lo último, la ficha en su icono
  c.remove('ap2','ap3','figc');if(g)g.style.minWidth='';b.style.display='none';var H1=cab.offsetHeight;b.style.display='';
  var no1=function(){return l&&l.offsetParent&&l.getBoundingClientRect().right>innerWidth-7||cab.offsetHeight>H1+1};
  if(h&&no1()){var F0=parseFloat(getComputedStyle(h).fontSize),F1=Math.min(F0,18.5);while(no1()&&F0>F1)h.style.fontSize=(F0-=.5)+'px';['figc','ap2','ap3'].forEach(function(k){if(no1()){if(k!=='figc')h.style.fontSize='';c.add(k)}});if(no1())b.classList.add('fico');F0=parseFloat(getComputedStyle(h).fontSize);while(no1()&&F0>14)h.style.fontSize=(F0-=.5)+'px'}
  if(ox)ox.takeRecords();
  // «Ocultar guía» y «Mostrar guía» no miden lo mismo: con el ancho de la mayor, lo que hay a su izquierda no se mueve al cambiar
  if(g&&g.offsetParent&&!c.contains('figc')){var s=getComputedStyle(g),x=D.createElement('canvas').getContext('2d');x.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;var w=Math.max.apply(0,[QG(0),QG(1)].map(function(t){return x.measureText(t).width}));g.style.boxSizing='border-box';g.style.minWidth=Math.ceil(w+parseFloat(s.paddingLeft)+parseFloat(s.paddingRight)+2)+'px'}
  return}
 if(!g){if(l&&l.offsetParent&&b.getBoundingClientRect().right>l.getBoundingClientRect().left-5&&b.getBoundingClientRect().left<l.getBoundingClientRect().left)b.classList.add('fico');return}
 // en el móvil, la cabecera no puede ser más alta que sin el botón: el montaje se quedaría con menos sitio
 c.remove('figc');g.style.minWidth='';if(h)h.style.minWidth='';b.style.display='none';
 var v=h&&h.offsetParent,alto=function(){return cab.getBoundingClientRect().height},filas=function(){var s=getComputedStyle(h);return Math.round(h.getBoundingClientRect().height/(parseFloat(s.lineHeight)||1.2*parseFloat(s.fontSize)))};
 var H0=alto(),c0=v&&h.scrollWidth>h.clientWidth+1,L0=v?filas():0,W0=v?h.clientWidth:0,m0=v?getComputedStyle(h).minWidth:'';b.style.display='';
 if(/%$/.test(m0))h.style.setProperty('min-width','calc('+m0+' - '+(b.offsetWidth+(parseFloat(getComputedStyle(cab).columnGap)||0))+'px)','important'); // el título cede su sitio al botón: las filas quedan como estaban
 var no=function(L){if(alto()>H0+.3)return true;if(!v)return false;var r=h.getBoundingClientRect(),k=cab.getBoundingClientRect();return (c0?h.clientWidth<Math.min(W0-1,110):h.scrollWidth>h.clientWidth+1||filas()>L)||r.top<k.top-.5||r.bottom>k.bottom+.5};
 // el título, con las mismas filas o, si no puede ser, en dos; la letra, un poco menor; después, la guía sin su icono, la ficha sin el suyo y, lo último, la ficha con su icono solo
 var va=function(L,m){if(!v)return !no(L);h.style.fontSize='';var f=parseFloat(getComputedStyle(h).fontSize);while(no(L)&&f>m)h.style.fontSize=(f-=.5)+'px';return !no(L)},dos=Math.max(2,L0);
 if(va(L0,14.5)||va(dos,14.5))return;c.add('fimin');if(va(L0,14)||va(dos,13.5))return;b.classList.add('fisi');if(va(L0,14)||va(dos,12.5))return;b.classList.remove('fisi');b.classList.add('fico');va(L0,14)||va(dos,12)}
var ox; // la página vuelve a apretar la cabecera al cambiar de tamaño o de idioma: se repasa justo después

function listo(){var vis=false;
 if(!pon())return;letra();sitio();
 var u=function(){if(on&&!vista())fuera();if(g&&g.id!=='gbtn'&&movil()&&vis!==vista()){vis=vista();guia();cabe()}if(sigue){var p=+(B.getAttribute('data-ficha')||B.getAttribute('data-part'))||0;if(p!==parte){parte=p;if(p>=1&&p<=DOC.length){elige(p-1);letra()}}else aviso()}};u();new MutationObserver(u).observe(B,{attributes:true,attributeFilter:['class','data-part','data-ficha']});
 var rot2=function(){guia();aviso()};if(g){guia();new MutationObserver(guia).observe(g,{childList:true,characterData:true,subtree:true})}
 var gs=q(GU);if(gs)new MutationObserver(function(){aviso();word()}).observe(gs,{childList:true});new MutationObserver(function(){letra();rot2();cabe();setTimeout(rot2,80)}).observe(H,{attributes:true,attributeFilter:['lang']});
 var c=function(){if(on)fuera()};if(MQ.addEventListener)MQ.addEventListener('change',c);else MQ.addListener(c);
 var otra=function(){sitio();cabe();if(on)rotulos()};addEventListener('resize',function(){requestAnimationFrame(otra)});new MutationObserver(function(M){if(M.some(function(m){return m.addedNodes.length&&m.addedNodes[0]!==b}))otra()}).observe(cab,{childList:true});ox=new MutationObserver(function(){if(!movil())cabe()});ox.observe(cab,{attributes:true,attributeFilter:['class']});cabe();if(D.fonts&&D.fonts.ready)D.fonts.ready.then(cabe);
 addEventListener('popstate',function(){if(!propia()||!on&&!(g&&vista()))return;fuera();if(g&&vista())toca()});
 // en la misma sesión, la ficha sigue abierta al volver a entrar en la práctica
 try{var o=JSON.parse(sessionStorage.getItem(CL)||'null');if(o&&o.k===K){if(!sigue&&DOC[o.i])cual=o.i;if(o.on&&!movil())abre()}}catch(x){}}
if(D.readyState!=='loading')listo();else{var ob=new MutationObserver(function(){if(pon())ob.disconnect()});ob.observe(H,{childList:true,subtree:true});D.addEventListener('DOMContentLoaded',function(){ob.disconnect();listo()})}
})();
