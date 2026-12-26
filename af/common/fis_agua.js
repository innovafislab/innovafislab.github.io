/* ================= lo que se ve a través del agua y del vidrio, con el laboratorio de fis_sala2.js detrás ================= */
// Un vaso o una probeta con agua es una lente: por ella se ve casi todo el alrededor, también lo que queda fuera de la imagen. Ahí el motor pone el panorama de los reflejos y un azul liso, con otra curva de tono, y con el laboratorio detrás el agua salía partida: en el centro, lo que hay en la imagen; a los lados, otra sala y otra mesa. Aquí lo de fuera sale de la misma imagen del fondo, con su giro y su brillo (uFz), o de la mesa con el brillo que tiene según se la mire, y con la misma curva que el resto de la escena (PEL).
// Va después de fis_sala2.js, y hay que llamar a sala() antes de hacer los vidrios. AGF.uAn: cuánto se abre esa vista en horizontal (1, lo que toca; menos, si lo que hay detrás tiene que llenar el agua entera)
const AGF={uAn:{value:1}};
wetMat=(f=>(o,n)=>{const u=FON.material.uniforms,s=o.fragmentShader,T='textureLod(tBc,d,0.).rgb*uFb',P=[[TONS,PEL+`uniform sampler2D tFo;uniform vec3 uFz;uniform float uAn;
vec3 labo(vec3 d){vec2 q=vec2(atan(d.x,-d.z)*.1591549*uAn+.5+uFz.x,asin(clamp(d.y,-1.,1.))*.8425850+.5+uFz.z);vec3 c=vec3(0.);for(int i=0;i<5;i++)c+=textureLod(tFo,vec2(q.x+(float(i)-2.)*.0022,max(q.y,.02)),0.).rgb;c*=.2;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c))*1.6;c*=1.+3.*smoothstep(1.2,1.6,min(c.r,min(c.g,c.b)));return c*uFz.y;}`],
  // la mesa: su color y, de refilón, el brillo de la sala (medido en la propia escena, de 3 a 60 grados; se aparta menos de un 1 %)
  ['uniform float uFb;',`uniform float uFb;vec3 mesaL(float y){return uBn*1.031+vec3(${(MESA.esp||[.346,.260,.166]).join(',')})*pow(clamp(1.-abs(y),0.,1.),3.5);}`],
  ['uBn,smoothstep(-.02,.06,min(e.x,e.y)));}return c;}','mesaL(d.y),smoothstep(-.02,.06,min(e.x,e.y)));}return c;}'],['return tm(m?uBn:'+T,'return tm(m?mesaL(d.y):'+T],
  // con el punto de llegada ya sabido (L = 0) la dirección del rayo está en dR
  ['s?salaE(p,d,-1.):uBn);return k<=0.','s?salaE(p,d,-1.):wR>0.?(p.y<.004&&msa(p.xz)?mesaL(dR.y):labo(dR)):uBn);return k<=0.']];
 if(!u||!u.tFo||!P.every(q=>s.includes(q[0])))return f(o,n);let t=s;for(const q of P)t=t.replace(q[0],()=>q[1]);
 return f(Object.assign({},o,{uniforms:Object.assign({},o.uniforms,{tFo:u.tFo,uFz:u.uFz},AGF),fragmentShader:t.split(T).join('labo(d)')}),n)})(wetMat);
