/* ================= acabado del bloque de Ampliación: superficies limpias y sombras más claras ================= */
// El motor calcula la luz que llega a cada punto (IR: rgb, luz; a, cuánto cielo ve). En una sala de verdad, entre un aparato y otro y dentro de un tubo llega además la que rebota de las paredes, del techo y de los propios aparatos: LUZR le añade una parte de la luz de una mesa despejada (E0V), más donde menos cielo se ve. Así no quedan rincones negros ni manchas, sin subir el contraste ni la luz de lo que ya está bien iluminado
// Y las superficies van limpias: menos polvo en las caras de arriba (de lado, en los plásticos negros, parecía nieve), menos brillo a manchas (parecía grasa) y menos roces
const E0T='vec3('+E0V.map(v=>v.toFixed(3)).join(',')+')',LUZR='IR.rgb+=(1.-clamp(IR.a,0.,1.))*.15*'+E0T+';',
 limpia=u=>{const g=u.uGr.value;g.z*=.34;g.w*=.40;u.uDs.value*=.16};
{const f=mat;mat=(c,r,m,o={})=>{const z=o.lz,q=f(c,r,m,z?o:Object.assign({},o,o.wear?{wear:o.wear*.45}:{},{frag:(o.plane?'':LUZR)+(o.frag||''),lz:1}));limpia(q.userData.u);return q};
 for(const q of MATS){const o=q.userData.o;if(!o||o.lz)continue;limpia(q.userData.u);if(!o.plane)o.frag=LUZR+(o.frag||'');o.lz=1}}
// La mesa: laminado liso, con el moteado apenas marcado, y con las sombras más claras y sin manchas de brillo
{const q=MATS.find(m=>m.userData.o.id==='mesa'),o=q.userData.o,t='diffuseColor.rgb*=l.r;diffuseColor.rgb=mix(';if(!o.frag.includes(t))throw Error('mesa');
 o.frag='IR=mix(IR,vec4('+E0T+',1.),.17);'+o.frag.replace(t,'l=vec3(1.+(l.r-1.)*.42,l.g*.16,l.b*.26);'+t);
 // el reflejo de los aparatos y de la pared, tenue: mirando a ras de mesa parecían manchas
 if(CORTO)o.after=(o.after||'')+'{vec3 m=textureLod(tEC,alMundo(normal),6.).rgb*(envMapIntensity*so*uRoom);radiance=mix(m,radiance,.42)*mix(.50,1.,smoothstep(.04,.50,nv));}'}
// La pared: la sombra del montaje, más suave
{const m=FON.material,t='E=mix(E,textureLod(tPA,max(u,0.),0.).rgb,';if(!m.fragmentShader.includes(t))throw Error('pared');m.fragmentShader=m.fragmentShader.replace(t,t+'.62*')}
