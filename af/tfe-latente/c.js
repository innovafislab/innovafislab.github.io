//@@FILE ../met-cal/c.js
// Los destellos de la corriente, por el centro del cable: a todo lo ancho, sobre un cable claro o una mesa clara, parecerían huecos
for(const O of [CO1,CO2])for(const k in O.L){const m=O.L[k].m;
 m.vertexShader='uniform float uE;varying vec2 vU;varying float vN;void main(){vU=uv;vec4 q=modelViewMatrix*vec4(position+normal*uE,1.);vN=dot(normalize(normalMatrix*normal),normalize(-q.xyz));gl_Position=projectionMatrix*q;}';
 m.fragmentShader='uniform float uF,uL,uA;varying vec2 vU;varying float vN;void main(){float p=fract((vU.x*uL-uF)/.046),a=smoothstep(.78,.93,sin(3.14159*p))*smoothstep(.52,.80,vN);gl_FragColor=vec4(1.,.95,.72,a*min(1.,uA*1.2));}'}
