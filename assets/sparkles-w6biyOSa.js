import{al as n,aC as l,aD as s,af as f,A as u,ar as v,B as c,ac as g}from"./three.module-aT1DfkgG.js";const d=`
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
varying vec3 vColor;
varying float vAlpha;
uniform float uScale;
#include <fog_pars_vertex>
void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(-mvPosition.z, 0.5);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,p=`
varying vec3 vColor;
varying float vAlpha;
#include <fog_pars_fragment>
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d);
  a = a * a;
  if (vAlpha * a < 0.003) discard;
  gl_FragColor = vec4(vColor * (0.6 + a), vAlpha * a);
  #include <fog_fragment>
}`,i={value:typeof window>"u"?400:window.innerHeight*.5};function A(){i.value=window.innerHeight*.5}function h(t=!0){const a=l.merge([s.fog]);return a.uScale=i,new f({uniforms:a,vertexShader:d,fragmentShader:p,transparent:!0,depthWrite:!1,blending:t?u:v,fog:!0})}function S(t){const a=new n,e=o=>{const r=new c(new Float32Array(t*o),o);return r.setUsage(g),r};return a.setAttribute("position",e(3)),a.setAttribute("aColor",e(3)),a.setAttribute("aSize",e(1)),a.setAttribute("aAlpha",e(1)),a}export{S as p,A as r,h as s};
