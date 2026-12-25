/* ================= una lámpara que alumbra el montaje (prácticas de Cuántica) ================= */
// Lo que llega a cada punto desde una lámpara pequeña, con las sombras que dan las demás piezas. Se calcula de una vez, con seis vistas desde la lámpara, cuando cambia el montaje; encenderla o darle más tensión es cambiar un número, así que no cuesta nada.
// FOCO.at: función que da el sitio de la lámpara; FOCO.rs: su radio (m), que hace las sombras más o menos suaves; FOCO.br: cuánto se refleja en lo pulido, si la luz que da va exagerada respecto de lo que ella brilla; SCN.fn0: distancia a partir de la cual una pieza le da sombra (m); SCN.fr0: tamaño de la lámpara (m), para que lo que casi la toca no se queme; FOCO.luz(r, g, b): luz que da a 10 cm (0: apagada). La mesa clara, a la luz de la ventana, recibe unas 9 unidades
const FOCO=(()=>{const F={n:-1,at:null,rs:.005,br:1,u:{tVF:{value:null},tTF:{value:null},uFc:{value:V3()},uFp:{value:V3()}},luz(r,g,b){F.u.uFc.value.set(r,g,b)},calc(){},pinta(){}};if(!HQ)return F;
 const SZ=1024,N0=SCN.fn0||.012,N1=2.6,TH=1.07237,dt=new THREE.WebGLRenderTarget(SZ,SZ,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,stencilBuffer:false,generateMipmaps:false});dt.depthTexture=new THREE.DepthTexture(SZ,SZ,THREE.UnsignedIntType);dt.depthTexture.minFilter=dt.depthTexture.magFilter=THREE.NearestFilter;
 const C=new THREE.PerspectiveCamera(94,1,N0,N1);C.layers.set(1);const zM=new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide}),PC=new THREE.Camera(),C0=new THREE.Camera();PC.layers.set(2);
 const hf=(w,h,f)=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:f,magFilter:f,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}),
 U={tZ:{value:dt.depthTexture},uM:{value:new THREE.Matrix4()},uP:F.u.uFp,uRs:{value:.005},uVT:{value:new THREE.Vector2()}},
 // devuelve la luz (1 a 10 cm y de frente) y qué parte de la lámpara se ve desde el punto
 G=`uniform sampler2D tZ;uniform mat4 uM;uniform vec3 uP;uniform float uRs;float lz(vec2 u){float d=texture2D(tZ,clamp(u,.0005,.9995)).r;return ${(N0*N1).toFixed(5)}/(${N1.toFixed(3)}-d*${(N1-N0).toFixed(4)});}
vec2 dsc(int i,float n){float a=float(i)*2.39996;return sqrt((float(i)+.5)/n)*vec2(cos(a),sin(a));}
vec2 foc(vec3 p,vec3 n){vec3 L=uP-p;float d2=dot(L,L),d=sqrt(d2),c=dot(n,L)/d;if(c<=.0)return vec2(0.);vec4 s=uM*vec4(p+n*.0016,1.);if(s.w<=0.||max(abs(s.x),abs(s.y))*${TH.toFixed(5)}>s.w)return vec2(0.);vec2 u=s.xy/s.w*.5+.5;float z=s.w,b=.0012+.010*z*z*(1.-c),S=0.,k=0.;
 for(int i=0;i<16;i++){float q=lz(u+dsc(i,16.)*uRs/z*.9);if(q<z-b){S+=q;k+=1.;}}float v=1.;if(k>.5){float r=clamp(uRs*(z-S/k)/(S/k)/(2.*z),.0010,max(.03,uRs*6.));v=0.;for(int i=0;i<56;i++)v+=step(z-b,lz(u+dsc(i,56.)*r));v/=56.;}
 return vec2(c/(d2+${((SCN.fr0||0)**2).toFixed(7)})*.01*v,v);}
`,add={blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,depthTest:false,depthWrite:false,transparent:true,toneMapped:false},
 pM=new THREE.ShaderMaterial(Object.assign({uniforms:U,vertexShader:'attribute float vid;uniform vec2 uVT;varying vec2 vC;'+G+'void main(){vec4 w=modelMatrix*vec4(position,1.);vC=foc(w.xyz,normalize(mat3(modelMatrix)*normal));float i=mod(vid,uVT.x),j=floor(vid/uVT.x);gl_Position=vec4((vec2(i,j)+.5)/uVT*2.-1.,0.,1.);gl_PointSize=1.;}',fragmentShader:'varying vec2 vC;void main(){gl_FragColor=vec4(vC,0.,1.);}'},add)),
 tM=new THREE.ShaderMaterial(Object.assign({uniforms:Object.assign({uR:{value:new THREE.Vector4(TBL.x0,TBL.z0,TBL.x1-TBL.x0,TBL.z1-TBL.z0)}},U),vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;uniform vec4 uR;'+G+'void main(){gl_FragColor=vec4(foc(vec3(uR.x+vU.x*uR.z,0.,uR.y+vU.y*uR.w),vec3(0.,1.,0.)),0.,1.);}'},add)),sT=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),tM);q.frustumCulled=false;sT.add(q);
 let V=null,T=null;const DIR=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 F.calc=()=>{if(!F.at||!LM.a)return;if(!V||V.height!==LM.a.v.height){if(V){V.dispose();T.dispose()}V=hf(LM.a.v.width,LM.a.v.height,THREE.NearestFilter);T=hf(LM.a.t.width,LM.a.t.height,THREE.LinearFilter);F.u.tVF.value=V.texture;F.u.tTF.value=T.texture}
  SC.updateMatrixWorld(true);U.uRs.value=F.rs;const p=F.at(),old=R3.getRenderTarget(),cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha(),bg=SC.background,au=R3.autoClear;F.u.uFp.value.copy(p);U.uVT.value.set(V.width,V.height);SC.background=null;R3.autoClear=false;R3.setClearColor(0,0);for(const t of[V,T]){R3.setRenderTarget(t);R3.clear(true,false,false)}
  // cada pieza, con todos sus triángulos
  const D=typeof CUB==='undefined'?[]:CUB.map(m=>{const r=m.geometry.drawRange,a=[r.start,r.count];m.geometry.setDrawRange(...m.userData.lod[0]);return a});
  for(const d of DIR){C.position.copy(p);C.up.set(0,d[1]?0:1,d[1]?1:0);C.lookAt(p.x+d[0],p.y+d[1],p.z+d[2]);C.updateMatrixWorld();U.uM.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);
   SC.overrideMaterial=zM;R3.setRenderTarget(dt);R3.clear();R3.render(SC,C);SC.overrideMaterial=pM;R3.setRenderTarget(V);R3.render(SC,PC);SC.overrideMaterial=null;R3.setRenderTarget(T);R3.render(sT,C0)}
  D.forEach((a,i)=>CUB[i].geometry.setDrawRange(...a));R3.setRenderTarget(old);R3.setClearColor(cc,ca);SC.background=bg;R3.autoClear=au;invalidate()};
 // lo que se añade a cada material: la luz de la lámpara, su brillo en lo pulido y la mesa que alumbra, reflejada en las piezas
 const LU='(vWP.xz-vec2('+TBL.x0.toFixed(4)+','+TBL.z0.toFixed(4)+'))/vec2('+(TBL.x1-TBL.x0).toFixed(4)+','+(TBL.z1-TBL.z0).toFixed(4)+')';
 F.pinta=(s,m)=>{const pl=m.userData.o&&m.userData.o.plane,c=CUV.cam;Object.assign(s.uniforms,F.u);let v=s.vertexShader,f=s.fragmentShader;
  v=c(v,'#include <common>','#include <common>\nuniform sampler2D tVF;uniform vec3 uFc;varying float vFv;');v=c(v,'#include <project_vertex>',pl?'vFv=0.;\n#include <project_vertex>':'vFv=0.;if(uFc.x>0.){int q=int(vid+.5);vec2 f=texelFetch(tVF,ivec2(q%'+VTW+',q/'+VTW+'),0).rg;vIr.rgb+=uFc*f.x;vFv=f.y;}\n#include <project_vertex>');
  f=c(f,'#include <common>','#include <common>\nvarying float vFv;uniform sampler2D tTF;uniform vec3 uFc,uFp;');
  f=c(f,'{vec3 oN=normalize(vON);','float cuFv=vFv;'+(pl==='t'?'if(uFc.x>0.){vec2 f=texture2D(tTF,'+LU+').rg;IR.rgb+=uFc*f.x;cuFv=f.y;}':'')+'{vec3 oN=normalize(vON);');
  if(!pl)f=c(f,'vec3 tb=textureLod(tTA,q,0.).rgb*uNm;','vec3 tb=textureLod(tTA,q,0.).rgb*uNm+uFc*textureLod(tTF,q,0.).r;',1);
  // su brillo en lo pulido: la mancha alrededor de la dirección reflejada, más ancha cuanto más mate y cuanto más grande y cerca está la lámpara (así nada refleja más luz de la que tiene delante). Con la luz del laboratorio apagada ya no hay ventanas que reflejar: lo pulido se oscurece más que lo mate
  f=c(f,'radiance*=so*uRoom;','{vec3 Lw=uFp-vWP;float q=dot(Lw,Lw),r=material.specularRoughness*material.specularRoughness,l=.5/(r*r+.006);l/=1.+l*'+(F.rs*F.rs/2).toFixed(8)+'/q;radiance+=uFc*(cuFv*'+(.00159*F.br).toFixed(6)+'*l/q)*exp2(1.44*l*(dot(cuR,Lw)*inversesqrt(q)-1.));}radiance*=so*uRoom*mix(.72,1.,smoothstep(.15,.85,uRoom));');
  s.vertexShader=v;s.fragmentShader=f};
 {const f=BAKE.step;BAKE.step=now=>{const r=f(now);if(F.at&&BAKE.done&&!BAKE.busy&&F.n!==BAKE.done){F.n=BAKE.done;F.calc()}return r}}
 return F})();
// Color de un cuerpo incandescente a T kelvin (rojo = 1) y cuánto brilla respecto de otro a T0
const cuIncan=T=>{const x=cl((T-800)/1700,0,1);return [1,.10+.62*Math.pow(x,.85),.005+.42*Math.pow(x,2.1)]},cuBrillo=(T,T0)=>T<500?0:Math.exp(-24807*(1/T-1/T0));
