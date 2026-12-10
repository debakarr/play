var E=Object.defineProperty;var _=(a,e,t)=>e in a?E(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var r=(a,e,t)=>_(a,typeof e!="symbol"?e+"":e,t);import{BufferGeometry as H,UniformsUtils as z,UniformsLib as F,ShaderMaterial as D,AdditiveBlending as A,NormalBlending as U,BufferAttribute as B,DynamicDrawUsage as I,Scene as P,OrthographicCamera as w,PlaneGeometry as q,Vector2 as C,DataTexture as W,RGBAFormat as G,Vector3 as S,Mesh as T,WebGLRenderTarget as N,HalfFloatType as V,UnsignedByteType as K,NearestFilter as p,LinearSRGBColorSpace as O,DepthTexture as j,UnsignedIntType as J,UnsignedShortType as X,PerspectiveCamera as $,MeshStandardMaterial as x,MeshPhongMaterial as y,MeshLambertMaterial as Q}from"./three.module-BdMZo7zQ.js";const Y=`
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
}`,Z=`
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
}`,d={value:typeof window>"u"?400:window.innerHeight*.5};function ne(){d.value=window.innerHeight*.5}function le(a=!0){const e=z.merge([F.fog]);return e.uScale=d,new D({uniforms:e,vertexShader:Y,fragmentShader:Z,transparent:!0,depthWrite:!1,blending:a?A:U,fog:!0})}function ue(a){const e=new H,t=o=>{const s=new B(new Float32Array(a*o),o);return s.setUsage(I),s};return e.setAttribute("position",t(3)),e.setAttribute("aColor",t(3)),e.setAttribute("aSize",t(1)),e.setAttribute("aAlpha",t(1)),e}const ee={glider:{baseHeight:270,levels:16,dither:.78,vibrance:.36,contrast:1.13,lift:.01,exposureBoost:1,warmHi:[1.05,1.01,.92],coolLo:[.89,.98,1.07],inkColor:[.1,.16,.24],depthEdge:.3,depthThresh:.095,lumaEdge:.18,lumaThresh:.085,maxInk:.27,fogFade:[180,660]},harbor:{baseHeight:270,levels:16,dither:.86,vibrance:.44,contrast:1.15,lift:.048,exposureBoost:1.28,warmHi:[1.09,1.02,.89],coolLo:[.82,1.05,1.07],inkColor:[.05,.11,.16],depthEdge:.28,depthThresh:.055,lumaEdge:.2,lumaThresh:.075,maxInk:.28,fogFade:[155,390]},dune:{baseHeight:270,levels:15,dither:.82,vibrance:.4,contrast:1.14,lift:.016,exposureBoost:1.03,warmHi:[1.07,1,.9],coolLo:[.87,.93,1.11],inkColor:[.13,.1,.22],depthEdge:.28,depthThresh:.085,lumaEdge:.19,lumaThresh:.08,maxInk:.27,fogFade:[120,400]}},he='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="5" height="5" fill="currentColor"/><rect x="9" y="2" width="5" height="5" fill="currentColor" opacity="0.45"/><rect x="2" y="9" width="5" height="5" fill="currentColor" opacity="0.45"/><rect x="9" y="9" width="5" height="5" fill="currentColor"/></svg>';function fe(a){if(typeof window>"u")return!1;try{const e=new URLSearchParams(window.location.search).get("retro");if(e==="1"||e==="true")return!0;if(e==="0"||e==="false")return!1}catch{}try{return window.localStorage.getItem(`${a}.retro`)==="1"}catch{return!1}}function ce(a,e){if(!(typeof window>"u"))try{window.localStorage.setItem(`${a}.retro`,e?"1":"0")}catch{}}function de(a){if(typeof window>"u")return()=>{};const e=window;return e.__retroSet=a,()=>{e.__retroSet===a&&delete e.__retroSet}}const v=new WeakMap,m=new WeakSet;function te(a){return a.transparent&&!a.depthWrite?!1:a instanceof x||a instanceof Q||a instanceof y}function b(a,e){if(!te(a))return;if(e){if(m.has(a))return;if(!v.has(a)){const i={flatShading:!!a.flatShading,dithering:a.dithering};a instanceof x?(i.roughness=a.roughness,i.metalness=a.metalness):a instanceof y&&(i.shininess=a.shininess),v.set(a,i)}const s=v.get(a),u=!a.flatShading;a.flatShading=!0,a.dithering=!1,a instanceof x?(a.roughness=Math.max(s.roughness??a.roughness,.72),a.metalness=Math.min(s.metalness??a.metalness,.18)):a instanceof y&&(a.shininess=Math.min(s.shininess??a.shininess,42)),u&&(a.needsUpdate=!0),m.add(a);return}const t=v.get(a);if(!t||!m.has(a))return;const o=a.flatShading!==t.flatShading;a.flatShading=t.flatShading,a.dithering=t.dithering,a instanceof x?(t.roughness!==void 0&&(a.roughness=t.roughness),t.metalness!==void 0&&(a.metalness=t.metalness)):a instanceof y&&t.shininess!==void 0&&(a.shininess=t.shininess),o&&(a.needsUpdate=!0),m.delete(a)}function g(a,e){a.traverse(t=>{if(!(t instanceof T))return;const o=t.material;if(Array.isArray(o))for(let s=0;s<o.length;s++)b(o[s],e);else o&&b(o,e)})}const ae=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,oe=`
precision highp float;

uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform float uHasDepth;
uniform vec2 uRes;
uniform float uNear;
uniform float uFar;
uniform float uExposure;
uniform float uLevels;
uniform float uDither;
uniform float uVibrance;
uniform float uContrast;
uniform float uLift;
uniform vec3 uWarmHi;
uniform vec3 uCoolLo;
uniform vec3 uInkColor;
uniform float uDepthEdge;
uniform float uDepthThresh;
uniform float uLumaEdge;
uniform float uLumaThresh;
uniform float uMaxInk;
uniform vec2 uFogFade;

varying vec2 vUv;

vec3 toneNeutral(vec3 color) {
  float startCompression = 0.76;
  float desaturation = 0.15;
  color = max(color, vec3(0.0));
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color = max(color - offset, vec3(0.0));
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  float d = 1.0 - startCompression;
  float newPeak = 1.0 - (d * d) / max(1e-4, peak + d - startCompression);
  color *= newPeak / max(1e-4, peak);
  float g = 1.0 - 1.0 / (desaturation * max(0.0, peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(max(c, vec3(1e-4)), vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(vec3(0.0031308), c));
}

float linearDepth(float d) {
  float z = clamp(d, 0.0, 1.0) * 2.0 - 1.0;
  float denom = max(1e-4, uFar + uNear - z * (uFar - uNear));
  return (2.0 * uNear * uFar) / denom;
}

vec3 sampleSrgb(vec2 uv) {
  vec3 lin = max(texture2D(tColor, clamp(uv, vec2(0.0), vec2(1.0))).rgb, vec3(0.0));
  return linearToSrgb(toneNeutral(lin * uExposure));
}

float bayer4(vec2 p) {
  vec2 c = mod(floor(p), 4.0);
  int x = int(c.x + 0.1);
  int y = int(c.y + 0.1);
  int b = 0;
  if (y == 0) {
    b = x == 0 ? 0 : (x == 1 ? 8 : (x == 2 ? 2 : 10));
  } else if (y == 1) {
    b = x == 0 ? 12 : (x == 1 ? 4 : (x == 2 ? 14 : 6));
  } else if (y == 2) {
    b = x == 0 ? 3 : (x == 1 ? 11 : (x == 2 ? 1 : 9));
  } else {
    b = x == 0 ? 15 : (x == 1 ? 7 : (x == 2 ? 13 : 5));
  }
  return (float(b) + 0.5) / 16.0 - 0.5;
}

void main() {
  vec2 px = floor(vUv * uRes);
  vec2 texel = 1.0 / max(uRes, vec2(1.0));
  vec2 uv = (px + 0.5) * texel;

  vec3 col = sampleSrgb(uv);
  float lC = dot(col, vec3(0.299, 0.587, 0.114));

  // Crisp 1px foreground wedge silhouette & subtle facet crease in low-res space.
  vec2 uvL = uv - vec2(texel.x, 0.0);
  vec2 uvR = uv + vec2(texel.x, 0.0);
  vec2 uvD = uv - vec2(0.0, texel.y);
  vec2 uvU = uv + vec2(0.0, texel.y);

  float dEdge = 0.0;
  float fogKeep = 1.0;
  if (uHasDepth > 0.5) {
    float zRaw = texture2D(tDepth, uv).r;
    if (zRaw < 0.9999) {
      float zC = linearDepth(zRaw);
      float zL = linearDepth(texture2D(tDepth, uvL).r);
      float zR = linearDepth(texture2D(tDepth, uvR).r);
      float zD = linearDepth(texture2D(tDepth, uvD).r);
      float zU = linearDepth(texture2D(tDepth, uvU).r);
      float jump = max(
        max(zL - zC, zR - zC),
        max(zD - zC, zU - zC)
      ) / max(zC, 1.0);
      float dHi = max(uDepthThresh + 0.01, uDepthThresh * 2.4);
      dEdge = smoothstep(uDepthThresh, dHi, jump) * uDepthEdge;
      float fLo = uFogFade.x;
      float fHi = max(fLo + 1.0, uFogFade.y);
      fogKeep = 1.0 - smoothstep(fLo, fHi, zC);
    } else {
      fogKeep = 0.0;
    }
  }

  float lL = dot(sampleSrgb(uvL), vec3(0.299, 0.587, 0.114));
  float lR = dot(sampleSrgb(uvR), vec3(0.299, 0.587, 0.114));
  float lD = dot(sampleSrgb(uvD), vec3(0.299, 0.587, 0.114));
  float lU = dot(sampleSrgb(uvU), vec3(0.299, 0.587, 0.114));
  // Darken only the slightly shaded side of a facet edge so sunlit highlights stay bright.
  float lJump = max(max(lL - lC, lR - lC), max(lD - lC, lU - lC));
  float lHi = max(uLumaThresh + 0.01, uLumaThresh * 2.5);
  float lEdge = smoothstep(uLumaThresh, lHi, lJump) * uLumaEdge * (uHasDepth > 0.5 ? fogKeep : 1.0);

  float edge = clamp(max(dEdge * fogKeep, lEdge), 0.0, uMaxInk);

  // Sunny retro palette lift, contrast, vibrance, and warm/cool split tone.
  col = col + vec3(uLift) * (1.0 - lC);
  col = (col - 0.5) * uContrast + 0.5;
  col = clamp(col, 0.0, 1.0);

  float mx = max(col.r, max(col.g, col.b));
  float mn = min(col.r, min(col.g, col.b));
  float sat = mx - mn;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 1.0 + uVibrance * (1.0 - sat));

  vec3 splitTint = mix(uCoolLo, vec3(1.0), smoothstep(0.0, 0.55, lum));
  splitTint = mix(splitTint, uWarmHi, smoothstep(0.45, 1.0, lum));
  col *= splitTint;

  // Apply crisp wedge outline ink before final Bayer quantization.
  col = mix(col, uInkColor, edge);
  col = clamp(col, 0.0, 1.0);

  // 4x4 ordered Bayer dithering + per-channel retro arcade color quantization.
  float q = max(2.0, uLevels - 1.0);
  col = floor(col * q + 0.5 + bayer4(px) * uDither) / q;
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}`;function se(a,e,t){const o=Math.max(1,a),s=Math.max(1,e),u=o/s;if(u>=1){const h=Math.max(120,Math.round(t));return[Math.max(120,Math.min(720,Math.round(h*u))),h]}const i=Math.max(120,Math.round(t*.8)),n=Math.max(120,Math.min(640,Math.round(i/Math.max(.25,u))));return[i,n]}class pe{constructor(e){r(this,"preset");r(this,"enabled",!1);r(this,"rt",null);r(this,"rtW",0);r(this,"rtH",0);r(this,"hasDepth",!1);r(this,"quadScene",new P);r(this,"quadCam",new w(-1,1,1,-1,0,1));r(this,"quadGeo",new q(2,2));r(this,"quadMat");r(this,"dummyDepth");r(this,"sizeTmp",new C);r(this,"styledScene",null);r(this,"styledCanvas",null);r(this,"prevImageRendering","");r(this,"refreshTick",0);this.preset=typeof e=="string"?ee[e]:e,this.dummyDepth=new W(new Uint8Array([255,255,255,255]),1,1,G),this.dummyDepth.needsUpdate=!0;const t=this.preset;this.quadMat=new D({uniforms:{tColor:{value:null},tDepth:{value:this.dummyDepth},uHasDepth:{value:0},uRes:{value:new C(480,270)},uNear:{value:.3},uFar:{value:1e3},uExposure:{value:t.exposureBoost},uLevels:{value:t.levels},uDither:{value:t.dither},uVibrance:{value:t.vibrance},uContrast:{value:t.contrast},uLift:{value:t.lift},uWarmHi:{value:new S(t.warmHi[0],t.warmHi[1],t.warmHi[2])},uCoolLo:{value:new S(t.coolLo[0],t.coolLo[1],t.coolLo[2])},uInkColor:{value:new S(t.inkColor[0],t.inkColor[1],t.inkColor[2])},uDepthEdge:{value:t.depthEdge},uDepthThresh:{value:t.depthThresh},uLumaEdge:{value:t.lumaEdge},uLumaThresh:{value:t.lumaThresh},uMaxInk:{value:t.maxInk},uFogFade:{value:new C(t.fogFade[0],t.fogFade[1])}},vertexShader:ae,fragmentShader:oe,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1});const o=new T(this.quadGeo,this.quadMat);o.frustumCulled=!1,this.quadScene.add(o)}get isEnabled(){return this.enabled}setEnabled(e,t,o){const s=!!e;t&&(this.styledScene=t),o&&this.attachCanvas(o),this.enabled=s,this.refreshTick=0,this.styledScene&&g(this.styledScene,s),this.syncCanvasStyle(s)}refreshScene(e){this.styledScene=e,this.enabled&&g(e,!0)}attachCanvas(e){this.styledCanvas!==e&&(this.styledCanvas&&(this.styledCanvas.style.imageRendering=this.prevImageRendering),this.styledCanvas=e,this.prevImageRendering=e.style.imageRendering)}syncCanvasStyle(e){this.styledCanvas&&(e?(this.styledCanvas.style.imageRendering="pixelated",this.styledCanvas.dataset.retro="1"):(this.styledCanvas.style.imageRendering=this.prevImageRendering,delete this.styledCanvas.dataset.retro))}ensureTarget(e,t,o){var h;if(this.rt&&this.rtW===t&&this.rtH===o)return this.rt;this.rt&&((h=this.rt.depthTexture)==null||h.dispose(),this.rt.dispose());const s=e.capabilities.isWebGL2,u=s&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")),i=s||e.extensions.has("WEBGL_depth_texture"),n=new N(t,o,{minFilter:p,magFilter:p,generateMipmaps:!1,type:u?V:K,depthBuffer:!0,stencilBuffer:!1});if(n.texture.colorSpace=O,i){const l=new j(t,o);l.type=s?J:X,l.minFilter=p,l.magFilter=p,l.generateMipmaps=!1,n.depthTexture=l,this.hasDepth=!0}else this.hasDepth=!1;return this.rt=n,this.rtW=t,this.rtH=o,n}render(e,t,o,s,u){if(!this.enabled){e.render(t,o);return}this.attachCanvas(e.domElement),this.syncCanvasStyle(!0),(this.styledScene!==t||this.refreshTick%30===0)&&(this.styledScene=t,g(t,!0)),this.refreshTick++;let i=s,n=u;(i===void 0||n===void 0)&&(e.getSize(this.sizeTmp),i=this.sizeTmp.x,n=this.sizeTmp.y);const[h,l]=se(i,n,this.preset.baseHeight),c=this.ensureTarget(e,h,l),M=e.getRenderTarget(),R=e.autoClear,L=e.shadowMap.autoUpdate,k=d.value;d.value=Math.min(h,l)*.5,e.setRenderTarget(c),e.autoClear=!0,e.clear(!0,!0,!1),e.render(t,o),d.value=k;const f=this.quadMat.uniforms;f.tColor.value=c.texture,f.tDepth.value=this.hasDepth&&c.depthTexture?c.depthTexture:this.dummyDepth,f.uHasDepth.value=this.hasDepth&&c.depthTexture?1:0,f.uRes.value.set(h,l),(o instanceof $||o instanceof w)&&(f.uNear.value=Math.max(.01,o.near),f.uFar.value=Math.max(o.near+1,o.far)),f.uExposure.value=Math.max(.05,e.toneMappingExposure*this.preset.exposureBoost),e.setRenderTarget(M),e.shadowMap.autoUpdate=!1,e.render(this.quadScene,this.quadCam),e.shadowMap.autoUpdate=L,e.autoClear=R}dispose(){var e,t,o;this.enabled&&this.styledScene&&g(this.styledScene,!1),this.enabled=!1,this.syncCanvasStyle(!1),(t=(e=this.rt)==null?void 0:e.depthTexture)==null||t.dispose(),(o=this.rt)==null||o.dispose(),this.rt=null,this.quadGeo.dispose(),this.quadMat.dispose(),this.dummyDepth.dispose(),this.styledScene=null,this.styledCanvas=null}}export{pe as R,d as S,he as a,de as b,ne as c,le as d,ue as p,fe as r,ce as s};
