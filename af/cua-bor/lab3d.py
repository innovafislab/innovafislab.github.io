# Borrador cuántico: la mesa, en el laboratorio de las demás prácticas (common/lab3d.js y lab3d_d.js), en vez de la sala desenfocada que se veía a los lados. python3 lab3d.py entrada.html salida.html  (se puede repetir sobre una página que ya lo tiene, para poner la última versión)
import sys,os,re
ent,sal=sys.argv[1:3];C=os.path.dirname(os.path.abspath(__file__))+'/../common/';s=open(ent,encoding='utf8').read();lee=lambda f:open(C+f,encoding='utf8').read().rstrip('\n')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
MA='/* ================= el laboratorio que se ve alrededor ================= */';MB='/* ================= la pared de baldosa blanca ================= */';ya=s.count('const LAB3D=')
if ya:MA='/* ================= el laboratorio que rodea la mesa ================= */'
i=s.index(MA);j=s.index(MB);v=s[i:j];cut=re.search(r'(?m)^const CUTG=.*$',v).group(0)
s=s[:i]+'''/* ================= el laboratorio que rodea la mesa ================= */
// El de las demás prácticas (af/common/lab3d.js; lo pone af/cua-bor/lab3d.py). Aquí se le da lo que en ellas encuentra hecho: la mesa, el mueble, el fondo que se pinta detrás de todo y cuándo se dibuja
'''+cut+'\n'+lee('lab3d_d.js')+'''
const LAB3=(()=>{const TBL={x0:-.56,x1:1.06,z0:-.43,z1:.60},SCN={},BANCO=SC,RF={hide:[]},FON=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,toneMapped:false,vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}'}));
FON.frustumCulled=false;FON.renderOrder=60;FON.userData.noFit=true;FON.raycast=()=>{};SC.add(FON);let drawView=()=>{};
'''+lee('lab3d.js')+'''
const nada=new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat);nada.needsUpdate=true;LAB3.pon({pared:-.525});
// dibuja(): lo que hay alrededor, visto desde la cámara; antes de cada fotograma. sin(f): f, que dibuja la escena desde otro sitio (los espejos), sin él
return Object.assign(LAB3,{dibuja:()=>drawView(CAM,null),sin(f){LAB3.u.tL.value=nada;FON.visible=false;f();FON.visible=true}})})(),SALA={uK:LAB3.u.uFo};
const CUSA={a:[LAB3.x[0],LAB3.y[0],-.540],b:[LAB3.x[1],LAB3.y[1],6.6]};

'''+s[j:]
if not ya:
    r('uniforms:{tVA:uL.tVA,tVB:uL.tVB,uMx:uL.uMx,uNm:uL.uNm,uRoom:uL.uRoom,uTo},','uniforms:{tVA:uL.tVA,tVB:uL.tVB,uMx:uL.uMx,uNm:uL.uNm,uRoom:uL.uRoom,uTo,...LAB3.u},')
    r("uniform float uRoom;uniform vec2 uTo;\\n'+CUTG+CUOSC+`void main()","uniform float uRoom;uniform vec2 uTo;\\n'+CUTG+CUOSC+LAB3.GL+`void main()")
    r("gl_FragColor=vec4(cuT(cuOsc(E*A*(1.-k),uRoom,0.327)),1.);}`});","vec4 q3=lab3();gl_FragColor=vec4(cuT(cuOsc(E*A*(1.-k),uRoom,0.327))*(1.-q3.a)+q3.rgb,1.);}`});")
    n=s.count('drawMirrors(CAM.position,');s=re.sub(r'drawMirrors\(CAM\.position,([^()]*)\)',r'LAB3.sin(()=>drawMirrors(CAM.position,\1))',s);print('espejos',n)
    n=s.count('R3.render(SC,CAM)');s=re.sub(r'(else )?R3\.render\(SC,CAM\);',lambda m:(m.group(1) or '')+('{LAB3.dibuja();R3.render(SC,CAM)}' if m.group(1) else 'LAB3.dibuja();R3.render(SC,CAM);'),s);print('vistas',n)
open(sal,'w',encoding='utf8').write(s);print(len(s))
