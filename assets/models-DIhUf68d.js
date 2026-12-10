var je=Object.defineProperty;var Ye=(i,e,t)=>e in i?je(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var g=(i,e,t)=>Ye(i,typeof e!="symbol"?e+"":e,t);import{styleSkinnedCharacter as pe,SkinnedRigHelper as ve,CombatAnimPlayer as fe,SecondarySpringSolver as ge,BladeTrailRibbon as te,bakeFormaLayers as be}from"./formaStyle-DQHUXyk3.js";import{Group as W,Vector3 as R,OctahedronGeometry as Ee,PlaneGeometry as he,ShaderMaterial as F,AdditiveBlending as z,DoubleSide as T,Mesh as P,MeshBasicMaterial as Z,SphereGeometry as Oe,FrontSide as ke,MathUtils as U,Quaternion as Xe,SkinnedMesh as qe,BufferGeometry as ne,BufferAttribute as $,Float32BufferAttribute as Ae,TorusGeometry as $e,IcosahedronGeometry as Le,CatmullRomCurve3 as Qe,TubeGeometry as Ze,MeshToonMaterial as Je,Color as me,ConeGeometry as et,CylinderGeometry as tt}from"./three.module-BdMZo7zQ.js";import{animeToonMaterial as Fe,attachOutline as oe,outlineGroup as ot}from"./toon-CMRaLgkt.js";import"./BufferGeometryUtils-B4XoyysS.js";import"./GLTFLoader-w2cmQ54J.js";const we=28,ye=14,re=28,ee=18,at=10,st=6,it=6,Ce=14,Te=12,Ge=16,ae=16733352,nt=16639984,rt=11013944,lt=7147546,de=16749087,le=16765002,A=new R,X=new R,H=new R,De=new R,se=new Xe,ct=new R(0,1,0);function xe(i){return i.userData.isVfx=!0,i.userData.noOutline=!0,i.traverse(e=>{e.userData.isVfx=!0,e.userData.noOutline=!0,e.isMesh&&(e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1)}),i}function D(i){const e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}const q=`
float nzHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float nzNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(nzHash(i), nzHash(i + vec2(1.0, 0.0)), f.x),
    mix(nzHash(i + vec2(0.0, 1.0)), nzHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
`,_=`
varying vec2 vUv;
varying float vViewDist;
void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewDist = length(mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}`,ce=`
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vViewDist;
void main() {
  vUv = uv;
  vNormal = normal;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vec3 wn = mat3(modelMatrix) * normal;
  float wnLen = length(wn);
  vWorldNormal = wnLen > 1e-4 ? wn / wnLen : vec3(0.0, 1.0, 0.0);
  vec3 vd = cameraPosition - worldPos.xyz;
  float vdLen = length(vd);
  vViewDir = vdLen > 1e-4 ? vd / vdLen : vec3(0.0, 0.0, 1.0);
  vec4 mvPos = viewMatrix * worldPos;
  vViewDist = length(mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}`,Ie=`
uniform float uTime;
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vViewDist;
${q}
void main() {
  float nearFade = smoothstep(0.55, 1.45, vViewDist);
  float vFade = smoothstep(0.0, 0.24, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
  float ndv = clamp(abs(dot(normalize(vWorldNormal), normalize(vViewDir))), 0.0, 1.0);
  // Hugging crescent silhouette rims (stronger at glancing edges like Sheet A #01)
  float fresnel = pow(max(1e-4, 1.0 - ndv), 1.45);
  float swirlA = nzNoise(vec2(vUv.x * 8.0 + uSeed, vUv.y * 4.5 - uTime * 1.45));
  float swirlB = nzNoise(vec2(vUv.x * 16.0 - uSeed * 1.7, vUv.y * 8.0 - uTime * 2.2));
  float streak = smoothstep(0.28, 0.78, swirlA * 0.68 + swirlB * 0.32);
  float breath = 0.84 + 0.16 * sin(uTime * 2.6 + uSeed);
  float arcBand = 0.52 + 0.48 * sin(vUv.x * 12.56637 + vUv.y * 4.0 - uTime * 1.9 + uSeed);
  float alpha = vFade * (0.20 + 0.80 * fresnel) * (0.45 + 0.55 * streak) * arcBand * breath * nearFade * uOpacity;
  if (alpha < 0.008) discard;
  vec3 paleMint = vec3(0.479, 0.863, 0.552);  // #B8EFC4
  vec3 paleRose = vec3(0.905, 0.578, 0.716);  // #F4C8DC
  vec3 softWhite = vec3(0.90, 0.98, 0.93);
  vec3 col = mix(paleMint, paleRose, smoothstep(0.32, 0.82, vUv.y * 0.55 + swirlB * 0.45) * 0.42);
  col = mix(col, softWhite, smoothstep(0.62, 0.96, fresnel * streak) * 0.45);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.18)), clamp(alpha, 0.0, 0.65));
}`,ht=`
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
${q}
void main() {
  float radial = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
  float n = nzNoise(vec2(vUv.x * 10.0 - uTime * 0.9, vUv.y * 3.5));
  float wisp = smoothstep(0.22, 0.75, sin(vUv.x * 12.56637 - uTime * 1.8) * 0.5 + 0.5) * (0.5 + 0.5 * n);
  float alpha = radial * wisp * uOpacity;
  if (alpha < 0.006) discard;
  vec3 col = mix(vec3(0.479, 0.863, 0.552), vec3(0.905, 0.578, 0.716), 0.30);
  gl_FragColor = vec4(col, alpha);
}`,dt=`
uniform float uProgress;
uniform float uOpacity;
uniform float uSeed;
uniform float uRoseTint;
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
${q}
void main() {
  float nLen = length(vWorldNormal);
  float vLen = length(vViewDir);
  vec3 n = nLen > 1e-4 ? vWorldNormal / nLen : vec3(0.0, 1.0, 0.0);
  vec3 v = vLen > 1e-4 ? vViewDir / vLen : vec3(0.0, 0.0, 1.0);
  float ndl = dot(n, normalize(vec3(0.35, 0.86, 0.36))) * 0.5 + 0.5;
  float ndv = clamp(abs(dot(n, v)), 0.0, 1.0);
  // Seamless triplanar-style spherical noise avoids UV seam / pole pinch on smooth spheres
  float nA = nzNoise(n.xy * 2.8 + vec2(uSeed * 3.1, uProgress * 1.1));
  float nB = nzNoise(n.yz * 3.6 - vec2(uSeed * 1.9, -uProgress * 1.4));
  float cloudN = nA * 0.58 + nB * 0.42;
  float shade = ndl + (cloudN - 0.5) * 0.24;

  // Soft anime cel-matte 3-band tan dust (#D0BA9B / #948B77 / #6E6A5E)
  vec3 dustShadow = vec3(0.180, 0.165, 0.128); // #6E6A5E lifted softly for moonlit air
  vec3 dustMid    = vec3(0.328, 0.286, 0.206); // #948B77
  vec3 dustLit    = vec3(0.648, 0.512, 0.348); // #D0BA9B

  vec3 col = dustShadow;
  col = mix(col, dustMid, smoothstep(0.28, 0.48, shade));
  col = mix(col, dustLit, smoothstep(0.56, 0.76, shade));

  // Optional subtle pale-rose mist tint during Exploding Blood low charge crouch
  if (uRoseTint > 0.01) {
    vec3 mistCol = mix(vec3(0.32, 0.24, 0.29), vec3(0.68, 0.54, 0.61), smoothstep(0.32, 0.74, shade));
    col = mix(col, mistCol, uRoseTint);
  }

  // Soft scalloped Fresnel edge feathering reads as billowing cloud vapor, never solid rock
  float rimFeather = smoothstep(0.10, 0.50, ndv + (cloudN - 0.5) * 0.28);
  float fadeIn = smoothstep(0.0, 0.16, uProgress);
  float fadeOut = 1.0 - smoothstep(0.58, 1.0, uProgress);
  float erode = smoothstep(0.42, 1.0, uProgress);
  float mask = 1.0 - smoothstep(0.08, 0.36, erode - cloudN * 0.62);
  float alpha = fadeIn * fadeOut * rimFeather * mask * uOpacity;
  if (alpha < 0.015) discard;
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.0)), clamp(alpha, 0.0, 0.72));
}`,Be=`
uniform float uTime;
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;
void main() {
  float u = clamp(vUv.x, 0.0, 1.0);
  float v = clamp(vUv.y, 0.0, 1.0);
  float taper = pow(max(1e-4, sin(u * 3.14159265)), 0.72);
  float widthMask = 1.0 - smoothstep(0.0, max(0.06, 0.46 * taper), abs(v - 0.5));
  float dash = smoothstep(0.18, 0.55, 0.5 + 0.5 * sin(u * 9.0 + uTime * 22.0 + uSeed * 6.2831));
  float headFade = smoothstep(0.0, 0.18, u) * (1.0 - smoothstep(0.76, 1.0, u));
  float alpha = widthMask * headFade * (0.52 + 0.48 * dash) * uOpacity;
  if (alpha < 0.015) discard;
  vec3 silver = vec3(0.807, 0.871, 0.839); // #E8F0EC
  vec3 core = vec3(1.00, 1.02, 1.01);
  vec3 col = mix(silver, core, (1.0 - smoothstep(0.02, 0.22, abs(v - 0.5))) * 0.55);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.12)), clamp(alpha, 0.0, 0.86));
}`,Se=`
uniform float uProgress;
uniform float uTime;
uniform float uOpacity;
uniform int uVariant;
varying vec2 vUv;
varying float vViewDist;
${q}
void main() {
  float u = clamp(vUv.x, 0.0, 1.0);
  float v = clamp(vUv.y, 0.0, 1.0);
  float nearFade = smoothstep(0.65, 1.55, vViewDist);

  float head = clamp(uProgress * 1.85 + 0.14, 0.05, 1.24);
  float tail = clamp((uProgress - 0.26) * 1.48, 0.0, 0.96);
  float arcIn = smoothstep(tail, tail + 0.16, u);
  float arcOut = 1.0 - smoothstep(head - 0.11, head, u);
  float arcMask = arcIn * arcOut;
  float arcTaper = pow(max(1e-4, sin(u * 3.14159265)), 0.46);
  float lifeFade = smoothstep(0.0, 0.08, uProgress) * (1.0 - smoothstep(0.76, 1.0, uProgress));

  float n1 = nzNoise(vec2(u * 9.5 - uTime * 9.0, v * 5.0));
  float n2 = nzNoise(vec2(u * 21.0 - uTime * 15.0, v * 11.0));
  float warpV = v + (n1 - 0.5) * 0.085 + (n2 - 0.5) * 0.03;

  // Separate crisp outer thin white wind whip filament (kick_peak f64..f70 + Sheet A #03)
  if (uVariant == 1) {
    float bandA = 1.0 - smoothstep(0.04, 0.18 * (0.35 + 0.65 * arcTaper), abs(warpV - 0.72));
    float bandB = 1.0 - smoothstep(0.02, 0.11 * (0.25 + 0.75 * arcTaper), abs(warpV - 0.34));
    float whip = max(bandA, bandB * 0.72);
    float alpha = whip * arcMask * lifeFade * nearFade * uOpacity;
    if (alpha < 0.015) discard;
    vec3 windWhite = vec3(0.90, 0.96, 0.93);   // #EEF4F0
    vec3 pinkEdge  = vec3(1.000, 0.089, 0.392); // #FF54A8 (keep 1.00)
    vec3 col = mix(pinkEdge, windWhite, smoothstep(0.18, 0.55, bandA + (1.0 - u) * 0.2));
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.18)), clamp(alpha, 0.0, 0.92));
    return;
  }

  float lo = mix(0.47, 0.08, arcTaper);
  float hi = mix(0.56, 0.92, arcTaper);
  float span = max(0.06, hi - lo);
  float nv = (warpV - lo) / span;

  // Additive soft magenta bloom rim
  if (uVariant == 2) {
    float soft = smoothstep(0.0, 0.35, nv) * (1.0 - smoothstep(0.65, 1.0, nv));
    float alpha = soft * arcMask * lifeFade * nearFade * uOpacity;
    if (alpha < 0.01) discard;
    vec3 col = mix(vec3(1.000, 0.024, 0.246), vec3(1.000, 0.089, 0.392), nv);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.55));
    return;
  }

  // Primary NormalBlending cel-stepped magenta + white-hot core crescent ring
  float sil = smoothstep(0.0, 0.055, nv) * (1.0 - smoothstep(0.945, 1.0, nv));
  // Split streak breakup near trailing tail
  float tailBreak = (1.0 - smoothstep(tail, tail + 0.28, u)) * 0.62;
  float keep = 1.0 - smoothstep(0.24, 0.42, tailBreak - (n2 * 0.62 + n1 * 0.24));
  float alpha = sil * keep * arcMask * lifeFade * nearFade * uOpacity;
  if (alpha < 0.015) discard;

  vec3 inkPlum  = vec3(0.112, 0.006, 0.030); // #5E1230 (keep 1.00)
  vec3 magenta  = vec3(1.000, 0.024, 0.246); // #FF2B88 (keep 1.00)
  vec3 hotPink  = vec3(1.000, 0.089, 0.392); // #FF54A8 (keep 1.00)
  vec3 pastel   = vec3(1.000, 0.381, 0.658); // #FFA6D4 (thin highlight)
  vec3 coreW    = vec3(1.10, 0.97, 1.02);    // #FFF6FA white-hot spine

  float streak = sin(nv * 18.0 - u * 12.0 + n1 * 3.2 - uTime * 8.0) * 0.09;
  // Center white-hot core spine biased slightly toward outer sweeping edge (nv ~ 0.60)
  float distCore = abs(nv + streak - 0.58);
  float coreBand = 1.0 - distCore * 1.95;

  vec3 col = magenta;
  col = mix(col, hotPink, smoothstep(0.12, 0.20, coreBand));
  col = mix(col, pastel, smoothstep(0.46, 0.54, coreBand));
  col = mix(col, coreW, smoothstep(0.62, 0.70, coreBand + smoothstep(0.55, 0.92, u) * 0.18));

  // Crisp subtle dark plum outline rim on outer/inner crescent contour
  float innerInk = 1.0 - smoothstep(0.03, 0.11, nv);
  float outerInk = smoothstep(0.90, 0.965, nv);
  float rimInk = clamp(max(innerInk * 0.78, outerInk * 0.92), 0.0, 1.0);
  col = mix(col, inkPlum, rimInk * 0.85);

  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.22)), clamp(alpha, 0.0, 0.96));
}`,_e=`
uniform vec3 uCoreColor;
uniform vec3 uMidColor;
uniform vec3 uTipColor;
uniform float uProgress;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  // vUv.x = 0 at center, 1 at needle tip; vUv.y = across blade width (0..1)
  float r = clamp(vUv.x, 0.0, 1.0);
  float w = abs(vUv.y - 0.5) * 2.0;
  float grow = smoothstep(0.0, 0.22, uProgress);
  float tipCutoff = 0.22 + 0.78 * grow;
  float innerHole = smoothstep(0.32, 0.95, uProgress) * 0.55;
  float lenMask = smoothstep(innerHole, innerHole + 0.14, r) * (1.0 - smoothstep(tipCutoff - 0.12, tipCutoff, r));
  float taper = max(0.04, 1.0 - r * 0.92);
  float blade = 1.0 - smoothstep(taper * 0.55, taper, w);
  float fade = (1.0 - smoothstep(0.42, 1.0, uProgress)) * smoothstep(0.0, 0.10, uProgress);
  float alpha = lenMask * blade * fade * uOpacity;
  if (alpha < 0.015) discard;
  vec3 col = mix(uCoreColor, uMidColor, smoothstep(0.18, 0.46, r));
  col = mix(col, uTipColor, smoothstep(0.56, 0.84, r));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.26)), clamp(alpha, 0.0, 0.95));
}`,ue=`
uniform float uTime;
uniform float uProgress;
uniform float uOpacity;
uniform float uFullLoop;
varying vec2 vUv;
${q}
void main() {
  float u = clamp(vUv.x, 0.0, 1.0);
  float v = clamp(vUv.y, 0.0, 1.0);
  float n1 = nzNoise(vec2(u * 10.0 - uTime * 11.0, v * 4.5));
  float n2 = nzNoise(vec2(u * 20.0 - uTime * 16.0, v * 9.0));
  float taper = uFullLoop > 0.5
    ? (0.55 + 0.45 * sin(u * 12.56637 - uTime * 14.0 + n1 * 2.0))
    : pow(max(1e-4, sin(u * 3.14159265)), 0.52);
  float nv = (v + (n1 - 0.5) * 0.12 - 0.5) / max(0.12, taper * 0.46) * 0.5 + 0.5;
  float sil = smoothstep(0.0, 0.07, nv) * (1.0 - smoothstep(0.93, 1.0, nv));
  float erode = smoothstep(0.62, 1.0, uProgress) * 0.72;
  float keep = 1.0 - smoothstep(0.20, 0.40, erode - n2 * 0.55);
  float alpha = sil * keep * uOpacity;
  if (alpha < 0.015) discard;

  vec3 inkPlum = vec3(0.112, 0.006, 0.030); // #5E1230 (keep 1.00)
  vec3 magenta = vec3(1.000, 0.024, 0.246); // #FF2B88 (keep 1.00)
  vec3 rose    = vec3(1.000, 0.089, 0.392); // #FF54A8 (keep 1.00)
  vec3 coreW   = vec3(1.12, 0.88, 0.96);    // #FDE7F0

  float center = 1.0 - abs(nv - 0.5) * 2.0;
  vec3 col = magenta;
  col = mix(col, rose, smoothstep(0.24, 0.34, center));
  col = mix(col, coreW, smoothstep(0.60, 0.72, center + (n1 - 0.5) * 0.14));
  float rim = clamp(max(1.0 - smoothstep(0.04, 0.14, nv), smoothstep(0.86, 0.96, nv)), 0.0, 1.0);
  col = mix(col, inkPlum, rim * 0.72);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.24)), clamp(alpha, 0.0, 0.95));
}`,ut=`
uniform float uProgress;
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
${q}
void main() {
  float ndv = clamp(abs(dot(normalize(vWorldNormal), normalize(vViewDir))), 0.0, 1.0);
  float fresnel = pow(max(1e-4, 1.0 - ndv), 1.85);
  float baseBand = 1.0 - smoothstep(0.02, 0.26, vUv.y);
  float rays = nzNoise(vec2(vUv.x * 26.0, vUv.y * 5.0 - uTime * 9.0));
  float ridge = smoothstep(0.48, 0.78, rays) * (0.35 + 0.65 * fresnel);
  float fade = smoothstep(0.0, 0.10, uProgress) * (1.0 - smoothstep(0.45, 1.0, uProgress));
  float alpha = (0.09 + fresnel * 0.68 + baseBand * 0.42 + ridge * 0.22) * fade * uOpacity;
  if (alpha < 0.01) discard;
  vec3 coreW = vec3(1.08, 0.92, 0.98);    // #FDE7F0
  vec3 rose  = vec3(1.000, 0.089, 0.392); // #FF54A8 (keep 1.00)
  vec3 mag   = vec3(1.000, 0.024, 0.246); // #FF2B88 (keep 1.00)
  vec3 col = mix(coreW, rose, smoothstep(0.22, 0.72, fresnel));
  col = mix(col, mag, baseBand * 0.58);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.22)), clamp(alpha, 0.0, 0.72));
}`,mt=`
uniform float uProgress;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  float ringR = 0.26 + 0.66 * uProgress;
  float outerRing = 1.0 - smoothstep(0.02, 0.12, abs(r - ringR));
  float innerGlow = (1.0 - smoothstep(0.0, 0.85, r)) * (1.0 - smoothstep(0.25, 0.92, uProgress)) * 0.55;
  float alpha = clamp(outerRing * 0.92 + innerGlow, 0.0, 1.0) * (1.0 - smoothstep(0.55, 1.0, uProgress)) * uOpacity;
  if (alpha < 0.01) discard;
  vec3 mag  = vec3(1.000, 0.024, 0.246); // #FF2B88
  vec3 core = vec3(1.08, 0.84, 0.92);    // #FDE7F0
  vec3 col = mix(mag, core, smoothstep(0.55, 0.95, outerRing) * 0.65);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.22)), alpha);
}`,pt=`
uniform float uTime;
uniform float uProgress;
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;
${q}
void main() {
  float u = clamp(vUv.x, 0.0, 1.0);
  float v = clamp(vUv.y, 0.0, 1.0);
  float xCenter = abs(u - 0.5) * 2.0;

  // Jagged roaring anime flame tongue carving
  float n1 = nzNoise(vec2(u * 4.5 + uSeed * 3.7, v * 3.8 - uTime * 8.5));
  float n2 = nzNoise(vec2(u * 9.5 - uSeed * 2.1, v * 7.4 - uTime * 13.0));
  float warpX = xCenter + (n1 - 0.5) * 0.34 * smoothstep(0.05, 0.85, v) + (n2 - 0.5) * 0.16;
  float widthEnv = pow(max(1e-4, 1.0 - v), 0.72) * (0.85 + 0.30 * sin(u * 9.4247 + uSeed * 5.0));
  float tongue = widthEnv - warpX * 0.78 + (n1 * 0.42 + n2 * 0.22 - 0.26) * (0.4 + 0.6 * v);

  float riseMask = smoothstep(0.0, 0.14, v);
  float erode = smoothstep(0.42, 1.0, uProgress) * 0.75;
  float val = tongue - erode * (0.45 + 0.55 * v);
  float sil = smoothstep(0.02, 0.075, val) * riseMask;
  float fade = smoothstep(0.0, 0.10, uProgress) * (1.0 - smoothstep(0.76, 1.0, uProgress));
  float alpha = sil * fade * uOpacity;
  if (alpha < 0.015) discard;

  vec3 inkPlum = vec3(0.112, 0.006, 0.030); // #5E1230 (keep 1.00)
  vec3 magenta = vec3(1.000, 0.024, 0.246); // #FF2B88 (keep 1.00)
  vec3 rose    = vec3(1.000, 0.089, 0.392); // #FF54A8 (keep 1.00)
  vec3 coreW   = vec3(1.12, 0.88, 0.95);    // #FDE7F0

  float heat = val + (1.0 - v) * 0.38;
  vec3 col = inkPlum;
  col = mix(col, magenta, smoothstep(0.08, 0.14, val));
  col = mix(col, rose, smoothstep(0.32, 0.40, heat));
  col = mix(col, coreW, smoothstep(0.64, 0.73, heat));

  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.24)), clamp(alpha, 0.0, 0.96));
}`,vt=`
uniform float uProgress;
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;
${q}
void main() {
  float u = clamp(vUv.x, 0.0, 1.0);
  float v = clamp(vUv.y, 0.0, 1.0);
  float n1 = nzNoise(vec2(u * 8.0 + uSeed * 4.3, v * 4.5));
  float n2 = nzNoise(vec2(u * 16.0 - uSeed * 1.9, v * 11.0));
  // 3 jagged liquid spikes fanning outward along +v
  float forks = 0.5 + 0.5 * sin((u - 0.5) * 16.0 + uSeed * 3.14 + (n1 - 0.5) * 2.2);
  float reach = (0.42 + 0.56 * pow(max(1e-4, forks), 1.4)) * (0.28 + 0.72 * smoothstep(0.0, 0.28, uProgress));
  float sideEnv = 1.0 - smoothstep(0.32, 0.50, abs(u - 0.5));
  float spikeVal = (reach - v) + (n2 - 0.5) * 0.16;
  // Detached splatter beads near tip
  float beads = smoothstep(0.70, 0.80, n2) * smoothstep(0.35, 0.85, v) * (1.0 - smoothstep(0.86, 0.98, v)) * sideEnv;
  float body = smoothstep(0.02, 0.065, spikeVal) * sideEnv;
  float breakOut = smoothstep(0.55, 1.0, uProgress) * 0.65;
  float keep = 1.0 - smoothstep(0.14, 0.28, breakOut - n1 * 0.58);
  float mask = max(body, beads) * keep;
  float fade = smoothstep(0.0, 0.08, uProgress) * (1.0 - smoothstep(0.72, 1.0, uProgress));
  float alpha = mask * fade * uOpacity;
  if (alpha < 0.015) discard;

  vec3 deepBlood   = vec3(0.153, 0.005, 0.011); // #6D101A (keep 1.00)
  vec3 brightBlood = vec3(0.392, 0.005, 0.040); // #A80F38 (keep 1.00)
  vec3 specRose    = vec3(0.956, 0.037, 0.262); // #FA368C (keep 1.00)
  vec3 col = deepBlood;
  col = mix(col, brightBlood, smoothstep(0.09, 0.17, spikeVal + beads * 0.25));
  col = mix(col, specRose, smoothstep(0.34, 0.44, spikeVal * (1.0 - v * 0.5)) * 0.72);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.15)), clamp(alpha, 0.0, 0.96));
}`,ft=`
uniform float uProgress;
uniform float uOpacity;
uniform float uSeed;
uniform vec3 uToCenterDir;
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
${q}
void main() {
  float nLen = length(vWorldNormal);
  float vLen = length(vViewDir);
  vec3 wn = nLen > 1e-4 ? vWorldNormal / nLen : vec3(0.0, 1.0, 0.0);
  vec3 vd = vLen > 1e-4 ? vViewDir / vLen : vec3(0.0, 0.0, 1.0);
  // Seamless spherical billow noise avoids UV seam / faceted look
  float cloudN = nzNoise(wn.xy * 3.1 + vec2(uSeed * 2.9, -uProgress * 1.4)) * 0.6
               + nzNoise(wn.yz * 3.8 - vec2(uSeed * 2.1, uProgress * 1.2)) * 0.4;
  float fineN  = nzNoise(wn.xz * 6.8 - vec2(uSeed * 4.1, uProgress * 2.0));
  // Inner rim lit strongly by vivid magenta blast center (blood_sheet row 4 f74..f81!)
  float tcLen = length(uToCenterDir);
  vec3 toCenter = tcLen > 1e-4 ? uToCenterDir / tcLen : vec3(0.0, -1.0, 0.0);
  float innerLit = dot(wn, toCenter) * 0.5 + 0.5 + (cloudN - 0.5) * 0.32;
  float ndv = clamp(abs(dot(wn, vd)), 0.0, 1.0);
  float hotRim = smoothstep(0.56, 0.74, innerLit) * (1.0 - smoothstep(0.45, 0.95, uProgress));
  float whiteEdge = smoothstep(0.76, 0.92, innerLit) * (1.0 - smoothstep(0.25, 0.72, uProgress));

  vec3 plumDark = vec3(0.068, 0.005, 0.020); // deep outer smoke shadow
  vec3 plumMid  = vec3(0.112, 0.006, 0.030); // #5E1230 (keep 1.00)
  vec3 plumLit  = vec3(0.191, 0.014, 0.030); // #792030 (keep 1.00)
  vec3 magenta  = vec3(1.000, 0.024, 0.246); // #FF2B88 (keep 1.00)
  vec3 coreW    = vec3(1.06, 0.82, 0.92);    // #FDE7F0

  vec3 col = plumDark;
  col = mix(col, plumMid, smoothstep(0.22, 0.40, innerLit));
  col = mix(col, plumLit, smoothstep(0.42, 0.58, innerLit));
  col = mix(col, magenta, hotRim * 0.92);
  col = mix(col, coreW, whiteEdge * 0.68);

  // Scalloped soft-edged cloud rim feathering (no faceted crystal edges)
  float rimFeather = smoothstep(0.08, 0.46, ndv + (cloudN - 0.5) * 0.32);
  float fadeIn = smoothstep(0.0, 0.16, uProgress);
  float erode = smoothstep(0.32, 1.0, uProgress);
  float hole = 1.0 - smoothstep(0.08, 0.34, erode - (cloudN * 0.58 + fineN * 0.28));
  float alpha = fadeIn * (1.0 - smoothstep(0.68, 1.0, uProgress)) * rimFeather * hole * uOpacity;
  if (alpha < 0.015) discard;
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.22)), clamp(alpha, 0.0, 0.80));
}`,gt=`
uniform vec3 uWorldOffset;
uniform float uStretch;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vHeight;
#include <skinning_pars_vertex>
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 worldPos = modelMatrix * vec4(transformed, 1.0);
  worldPos.xyz += uWorldOffset * (1.0 + uStretch * smoothstep(0.10, 1.30, transformed.y));
  vec3 wn = mat3(modelMatrix) * objectNormal;
  float wnLen = length(wn);
  vWorldNormal = wnLen > 1e-4 ? wn / wnLen : vec3(0.0, 1.0, 0.0);
  vec3 vd = cameraPosition - worldPos.xyz;
  float vdLen = length(vd);
  vViewDir = vdLen > 1e-4 ? vd / vdLen : vec3(0.0, 0.0, 1.0);
  vHeight = clamp(transformed.y / 1.53, 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}`,Mt=`
uniform float uOpacity;
uniform float uTime;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vHeight;
void main() {
  float nLen = length(vWorldNormal);
  float vLen = length(vViewDir);
  vec3 wn = nLen > 1e-4 ? vWorldNormal / nLen : vec3(0.0, 1.0, 0.0);
  vec3 vd = vLen > 1e-4 ? vViewDir / vLen : vec3(0.0, 0.0, 1.0);
  float ndv = clamp(abs(dot(wn, vd)), 0.0, 1.0);
  float fresnel = pow(max(1e-4, 1.0 - ndv), 1.42);
  // Subtle horizontal speed-slice scanline texture
  float scan = 0.86 + 0.14 * sin(vHeight * 44.0 - uTime * 18.0);
  float footFade = smoothstep(0.0, 0.08, vHeight);
  vec3 jadeCore = vec3(0.058, 0.235, 0.138); // lifted translucent jade-slate silhouette
  vec3 jadeRim  = vec3(0.165, 0.585, 0.355); // crisp jade Fresnel contour
  vec3 paleEdge = vec3(0.76, 0.96, 0.85);
  vec3 col = mix(jadeCore, jadeRim, smoothstep(0.14, 0.62, fresnel));
  col = mix(col, paleEdge, smoothstep(0.54, 0.88, fresnel) * 0.68);
  float alpha = (0.58 + 0.42 * fresnel) * scan * footFade * uOpacity;
  if (alpha < 0.015) discard;
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.08)), clamp(alpha, 0.0, 0.74));
}`,Re=`
uniform float uProgress;
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
${q}
void main() {
  float u = clamp(vUv.x, 0.0, 1.0);
  float v = clamp(vUv.y, 0.0, 1.0);
  float n = nzNoise(vec2(u * 11.0 - uTime * 10.0, v * 5.0));
  float arcTaper = pow(max(1e-4, sin(u * 3.14159265)), 0.58);
  float warpV = v + (n - 0.5) * 0.08;
  // Crisp double-walled wind crescent filaments matching evade_peak f40..f56
  float outerLine = 1.0 - smoothstep(0.03, max(0.04, 0.22 * arcTaper), abs(warpV - 0.76));
  float innerLine = 1.0 - smoothstep(0.02, max(0.03, 0.14 * arcTaper), abs(warpV - 0.34));
  float softWash  = smoothstep(0.18, 0.55, warpV) * (1.0 - smoothstep(0.55, 0.92, warpV)) * 0.26 * arcTaper;
  float sweep = smoothstep(0.0, 0.14, uProgress) * (1.0 - smoothstep(0.62, 1.0, uProgress));
  float head = clamp(uProgress * 2.2 + 0.15, 0.1, 1.25);
  float headMask = 1.0 - smoothstep(head - 0.18, head, u);
  float alpha = max(max(outerLine, innerLine * 0.74), softWash) * sweep * headMask * uOpacity;
  if (alpha < 0.015) discard;
  vec3 windShadow = vec3(0.50, 0.58, 0.54);
  vec3 windSilver = vec3(0.807, 0.871, 0.839); // #E8F0EC
  vec3 windCore   = vec3(1.00, 1.03, 1.01);
  vec3 col = mix(windShadow, windSilver, smoothstep(0.15, 0.65, max(outerLine, innerLine)));
  col = mix(col, windCore, smoothstep(0.62, 0.92, outerLine) * 0.6);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.12)), clamp(alpha, 0.0, 0.84));
}`;function ie(i,e,t,s,o,a=0,n=0){const r=new Float32Array((o+1)*2*3),d=new Float32Array((o+1)*2*2),l=[];for(let p=0;p<=o;p++){const u=p/o,v=t+u*s,h=Math.cos(v),c=Math.sin(v),f=Math.sin(u*Math.PI*2)*n,M=p*6;r[M+0]=h*i,r[M+1]=f,r[M+2]=c*i,r[M+3]=h*e,r[M+4]=f+a,r[M+5]=c*e;const k=p*4;if(d[k+0]=u,d[k+1]=0,d[k+2]=u,d[k+3]=1,p<o){const w=p*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}}const m=new ne;return m.setAttribute("position",new $(r,3)),m.setAttribute("uv",new $(d,2)),m.setIndex(l),m.computeVertexNormals(),m}function bt(i,e,t,s,o){const a=new Float32Array((o+1)*2*3),n=new Float32Array((o+1)*2*2),r=[];for(let l=0;l<=o;l++){const m=l/o,p=m*s,u=i*(.92+.16*Math.sin(m*Math.PI)),v=(m-.5)*t+Math.sin(m*Math.PI*2)*.14,h=Math.cos(p),c=Math.sin(p),f=e*(.35+.65*Math.sin(m*Math.PI)),M=l*6;a[M+0]=h*(u-f*.35),a[M+1]=v-f,a[M+2]=c*(u-f*.35),a[M+3]=h*(u+f*.35),a[M+4]=v+f,a[M+5]=c*(u+f*.35);const k=l*4;if(n[k+0]=m,n[k+1]=0,n[k+2]=m,n[k+3]=1,l<o){const w=l*2;r.push(w,w+1,w+2,w+1,w+3,w+2)}}const d=new ne;return d.setAttribute("position",new $(a,3)),d.setAttribute("uv",new $(n,2)),d.setIndex(r),d.computeVertexNormals(),d}function Ue(i,e,t,s=28,o=12){const a=new Float32Array((s+1)*(o+1)*3),n=new Float32Array((s+1)*(o+1)*2),r=[];for(let l=0;l<=o;l++){const m=l/o,p=Math.sin(m*Math.PI*.92+.12),u=i*(.48+.56*p),v=e*(.48+.56*p),h=.04+m*t;for(let c=0;c<=s;c++){const f=c/s,M=f*Math.PI*2,k=l*(s+1)+c;if(a[k*3+0]=Math.cos(M)*u,a[k*3+1]=h,a[k*3+2]=Math.sin(M)*v,n[k*2+0]=f,n[k*2+1]=m,c<s&&l<o){const w=k,x=k+1,S=k+s+1,C=S+1;r.push(w,S,x,x,S,C)}}}const d=new ne;return d.setAttribute("position",new $(a,3)),d.setAttribute("uv",new $(n,2)),d.setIndex(r),d.computeVertexNormals(),d}function We(i,e,t,s){const o=[],a=[],n=[],r=new R,d=new R,l=new R,m=new R;let p=0;for(let v=0;v<i;v++){const h=Math.acos(1-2*(v+.5)/i),c=v*2.3999632+e*3.1;r.set(Math.sin(h)*Math.cos(c),Math.cos(h)*.78+.14,Math.sin(h)*Math.sin(c)),r.lengthSq()<1e-4&&r.set(0,1,0),r.normalize();const f=t*(.58+.62*D(v*1.7+e)),M=s*(.65+.55*D(v*3.3+e+7));m.set(Math.abs(r.y)>.9?1:0,Math.abs(r.y)>.9?0:1,0),d.crossVectors(r,m).normalize(),l.crossVectors(r,d).normalize();for(let k=0;k<2;k++){const w=k===0?d:l,x=w.x*M,S=w.y*M,C=w.z*M,O=r.x*f,G=r.y*f,B=r.z*f,J=r.x*(f*.24),K=r.y*(f*.24),Q=r.z*(f*.24);o.push(J-x,K-S,Q-C,J+x,K+S,Q+C,O-x*.08,G-S*.08,B-C*.08,O+x*.08,G+S*.08,B+C*.08),a.push(0,0,0,1,1,0,1,1),n.push(p,p+1,p+2,p+1,p+3,p+2),p+=4}}const u=new ne;return u.setAttribute("position",new Ae(o,3)),u.setAttribute("uv",new Ae(a,2)),u.setIndex(n),u}function Ve(i,e,t=.16){const s=new he(i,e,4,6),o=s.getAttribute("position");for(let a=0;a<o.count;a++){const n=o.getX(a),r=o.getY(a),d=(r+e*.5)/Math.max(1e-4,e),l=n/Math.max(1e-4,i*.5),m=-l*l*t+Math.sin(d*Math.PI)*t*.55;o.setXYZ(a,n*(.72+.42*d),r+e*.5,m)}return s.computeVertexNormals(),s}function kt(i=.22){const e=new Oe(i,18,12),t=e.getAttribute("position"),s=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){const n=t.getX(a),r=t.getY(a),d=t.getZ(a),l=Math.max(1e-4,Math.hypot(n,r,d)),m=n/l,p=r/l,u=d/l;s[a*3+0]=m,s[a*3+1]=p,s[a*3+2]=u;const v=1+.095*Math.sin(m*3.8+p*2.9)*Math.cos(u*3.4)+.065*Math.cos(p*4.2-u*3.1+m*2.3);t.setXYZ(a,n*v,r*v*.84,d*v)}e.computeVertexNormals();const o=e.getAttribute("normal");for(let a=0;a<o.count;a++){const n=s[a*3+0]*.62+o.getX(a)*.38,r=s[a*3+1]*.62+o.getY(a)*.38,d=s[a*3+2]*.62+o.getZ(a)*.38,l=Math.max(1e-4,Math.hypot(n,r,d));o.setXYZ(a,n/l,r/l,d/l)}return o.needsUpdate=!0,e}function wt(){const i=new Float32Array([0,0,-.5,.5,0,0,0,0,.5,-.5,0,0,0,0,-.5,0,.5,0,0,0,.5,0,-.5,0]),e=[0,1,2,0,2,3,4,5,6,4,6,7],t=new ne;return t.setAttribute("position",new $(i,3)),t.setIndex(e),t}function yt(){const i=new Ee(.065,0);return i.scale(.55,.55,2.25),i}function ze(i,e,t,s=26){const o=new Float32Array((s+1)*2*3),a=new Float32Array((s+1)*2*2),n=[],r=-Math.PI*.42,d=Math.PI*1.18;for(let m=0;m<=s;m++){const p=m/s,u=r+p*d,v=Math.cos(u),h=Math.sin(u),c=-.28-v*e,f=.72+h*i,M=Math.sin(p*Math.PI)*.24,k=m*6;o[k+0]=-M,o[k+1]=f-h*t*.5,o[k+2]=c+v*t*.5,o[k+3]=M,o[k+4]=f+h*t*.5,o[k+5]=c-v*t*.5;const w=m*4;if(a[w+0]=p,a[w+1]=0,a[w+2]=p,a[w+3]=1,m<s){const x=m*2;n.push(x,x+1,x+2,x+1,x+3,x+2)}}const l=new ne;return l.setAttribute("position",new $(o,3)),l.setAttribute("uv",new $(a,2)),l.setIndex(n),l.computeVertexNormals(),l}class xt{constructor(e,t,s){g(this,"ownerRoot");g(this,"handBoneR");g(this,"footBoneR");g(this,"localGroup",new W);g(this,"poolGroup",new W);g(this,"worldMode",!1);g(this,"ownedGeos",[]);g(this,"ownedMats",[]);g(this,"idleGroup",new W);g(this,"idleOuterMat");g(this,"idleInnerMat");g(this,"idleOuterMesh");g(this,"idleInnerMesh");g(this,"idleRingMat");g(this,"idleRingMesh");g(this,"idleSparks",[]);g(this,"idleSparkMat");g(this,"idleFade",0);g(this,"sprintStreakGroup",new W);g(this,"sprintStreakMats",[]);g(this,"sprintDustAccum",0);g(this,"kickGroup",new W);g(this,"kickTiltCarrier",new W);g(this,"kickMainMesh");g(this,"kickMainMat");g(this,"kickWhipMesh");g(this,"kickWhipMat");g(this,"kickGlowMesh");g(this,"kickGlowMat");g(this,"kickStarMesh");g(this,"kickStarMat");g(this,"kickImpactFired",!1);g(this,"kickLandFired",!1);g(this,"kickSparkAccum",0);g(this,"bloodGroup",new W);g(this,"bloodRibbonA");g(this,"bloodRibbonB");g(this,"bloodRibbonMatA");g(this,"bloodRibbonMatB");g(this,"bloodStarMesh");g(this,"bloodStarMat");g(this,"bloodDomeMesh");g(this,"bloodDomeMat");g(this,"bloodGroundMesh");g(this,"bloodGroundMat");g(this,"bloodRingHoriz");g(this,"bloodRingVert");g(this,"bloodRingHorizMat");g(this,"bloodRingVertMat");g(this,"flameCards",[]);g(this,"splatterCards",[]);g(this,"plumSmokes",[]);g(this,"bloodDetonated",!1);g(this,"bloodMistAccum",0);g(this,"evadeGroup",new W);g(this,"evadeArchOuter");g(this,"evadeArchInner");g(this,"evadeArchOuterMat");g(this,"evadeArchInnerMat");g(this,"evadeLeadArc");g(this,"evadeLeadArcMat");g(this,"evadeStreakMats",[]);g(this,"ghostsPrimary",[]);g(this,"ghostsSecondary",[]);g(this,"dodgeOriginWorld",new R);g(this,"dodgeTrailDir",new R(0,0,-1));g(this,"hasDodgeOrigin",!1);g(this,"evadeDustAccum",0);g(this,"dustPool",[]);g(this,"pebblePool",[]);g(this,"sparkPool",[]);g(this,"dropletPool",[]);g(this,"dustCursor",0);g(this,"pebbleCursor",0);g(this,"sparkCursor",0);g(this,"dropletCursor",0);g(this,"prevAttackKind","none");g(this,"prevAttackT",0);g(this,"prevDodge",!1);g(this,"prevDodgeT",0);g(this,"randCounter",1);this.ownerRoot=e,this.handBoneR=t.bone("Hand.R")??t.bone("Forearm.R")??e,this.footBoneR=t.bone("Foot.R")??t.bone("Shin.R")??e,this.ownerRoot.add(this.localGroup),this.ownerRoot.add(this.poolGroup);const o=b=>(this.ownedGeos.push(b),b),a=b=>(this.ownedMats.push(b),b),n=o(wt()),r=o(kt(.22)),d=o(new Ee(.036,0)),l=o(yt()),m=o(new he(1,.11,1,1));m.rotateY(Math.PI*.5);const p=o(Ue(.76,.68,1.5,26,10)),u=o(Ue(.58,.52,1.38,22,8));this.idleOuterMat=a(new F({uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:.3}},vertexShader:ce,fragmentShader:Ie,transparent:!0,side:T,blending:z,depthWrite:!1,fog:!1})),this.idleInnerMat=a(new F({uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:2.7}},vertexShader:ce,fragmentShader:Ie,transparent:!0,side:T,blending:z,depthWrite:!1,fog:!1})),this.idleOuterMesh=new P(p,this.idleOuterMat),this.idleInnerMesh=new P(u,this.idleInnerMat),this.idleOuterMesh.renderOrder=3,this.idleInnerMesh.renderOrder=3,this.idleGroup.add(this.idleOuterMesh,this.idleInnerMesh);const v=o(ie(.42,.96,0,Math.PI*2,28,.02,0));this.idleRingMat=a(new F({uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:_,fragmentShader:ht,transparent:!0,side:T,blending:z,depthWrite:!1,fog:!1})),this.idleRingMesh=new P(v,this.idleRingMat),this.idleRingMesh.position.y=.035,this.idleRingMesh.renderOrder=2,this.idleGroup.add(this.idleRingMesh),this.idleSparkMat=a(new Z({color:15925224,transparent:!0,opacity:.65,blending:z,side:T,depthWrite:!1,fog:!1}));for(let b=0;b<at;b++){const y=new P(n,this.idleSparkMat);y.renderOrder=5,this.idleSparks.push(y),this.idleGroup.add(y)}this.idleGroup.visible=!1,this.localGroup.add(this.idleGroup);const h=[[-.36,.24,-.78,1.05,.72],[.34,.3,-.84,1.12,.68],[-.5,.66,-.96,1.38,.85],[.48,.72,-.92,1.3,.8],[-.28,1.06,-1.04,1.24,.64],[.3,1.12,-1.08,1.18,.6]];for(let b=0;b<st;b++){const[y,L,E,Y,N]=h[b],I=a(new F({uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:b*.27+.13}},vertexShader:_,fragmentShader:Be,transparent:!0,side:T,depthWrite:!1,fog:!1})),j=new P(m,I);j.position.set(y,L,E),j.scale.set(1,N,Y),j.rotation.z=(b%2===0?1:-1)*.22,j.renderOrder=4,this.sprintStreakMats.push(I),this.sprintStreakGroup.add(j)}this.sprintStreakGroup.visible=!1,this.localGroup.add(this.sprintStreakGroup);const c=o(ie(.56,1.54,0,Math.PI*1.72,40,.08,.04)),f=o(ie(1.26,1.68,-.18,Math.PI*1.84,40,.11,.05)),M=o(ie(.72,1.52,0,Math.PI*1.68,32,.06,.03)),k=o(We(12,1.7,.78,.095));this.kickMainMat=a(new F({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0},uVariant:{value:0}},vertexShader:_,fragmentShader:Se,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.kickWhipMat=a(new F({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0},uVariant:{value:1}},vertexShader:_,fragmentShader:Se,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.kickGlowMat=a(new F({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0},uVariant:{value:2}},vertexShader:_,fragmentShader:Se,transparent:!0,side:T,blending:z,depthWrite:!1,fog:!1})),this.kickStarMat=a(new F({uniforms:{uCoreColor:{value:new R(1.16,1.08,.74)},uMidColor:{value:new R(1,.631,.068)},uTipColor:{value:new R(1,.287,.014)},uProgress:{value:0},uOpacity:{value:0}},vertexShader:_,fragmentShader:_e,transparent:!0,side:T,blending:z,depthWrite:!1,fog:!1})),this.kickMainMesh=new P(c,this.kickMainMat),this.kickWhipMesh=new P(f,this.kickWhipMat),this.kickGlowMesh=new P(M,this.kickGlowMat),this.kickMainMesh.renderOrder=6,this.kickWhipMesh.renderOrder=7,this.kickGlowMesh.renderOrder=5,this.kickWhipMesh.position.y=.04,this.kickTiltCarrier.position.set(0,.98,.06),this.kickTiltCarrier.rotation.set(-.2,0,.24),this.kickTiltCarrier.add(this.kickGlowMesh,this.kickMainMesh,this.kickWhipMesh),this.kickStarMesh=new P(k,this.kickStarMat),this.kickStarMesh.position.set(.08,1.04,1.18),this.kickStarMesh.renderOrder=8,this.kickStarMesh.visible=!1,this.kickGroup.add(this.kickTiltCarrier,this.kickStarMesh),this.kickGroup.visible=!1,this.localGroup.add(this.kickGroup);const w=o(bt(.92,.16,1.05,Math.PI*1.28,32));this.bloodRibbonMatA=a(new F({uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uFullLoop:{value:0}},vertexShader:_,fragmentShader:ue,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.bloodRibbonMatB=a(new F({uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uFullLoop:{value:0}},vertexShader:_,fragmentShader:ue,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.bloodRibbonA=new P(w,this.bloodRibbonMatA),this.bloodRibbonB=new P(w,this.bloodRibbonMatB),this.bloodRibbonA.renderOrder=6,this.bloodRibbonB.renderOrder=6,this.bloodGroup.add(this.bloodRibbonA,this.bloodRibbonB);const x=o(We(16,4.2,2.55,.18));this.bloodStarMat=a(new F({uniforms:{uCoreColor:{value:new R(1.16,.94,1.02)},uMidColor:{value:new R(1,.089,.392)},uTipColor:{value:new R(1,.024,.246)},uProgress:{value:0},uOpacity:{value:0}},vertexShader:_,fragmentShader:_e,transparent:!0,side:T,blending:z,depthWrite:!1,fog:!1})),this.bloodStarMesh=new P(x,this.bloodStarMat),this.bloodStarMesh.position.set(0,.94,.12),this.bloodStarMesh.renderOrder=8,this.bloodGroup.add(this.bloodStarMesh);const S=o(new Oe(1,24,14,0,Math.PI*2,0,Math.PI*.52));this.bloodDomeMat=a(new F({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:ce,fragmentShader:ut,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.bloodDomeMesh=new P(S,this.bloodDomeMat),this.bloodDomeMesh.position.y=.02,this.bloodDomeMesh.renderOrder=7,this.bloodGroup.add(this.bloodDomeMesh);const C=o(new he(2,2));C.rotateX(-Math.PI*.5),this.bloodGroundMat=a(new F({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:_,fragmentShader:mt,transparent:!0,side:T,blending:z,depthWrite:!1,fog:!1})),this.bloodGroundMesh=new P(C,this.bloodGroundMat),this.bloodGroundMesh.position.y=.035,this.bloodGroundMesh.renderOrder=2,this.bloodGroup.add(this.bloodGroundMesh);const O=o(ie(.84,1.14,0,Math.PI*2,42,.04,.04));this.bloodRingHorizMat=a(new F({uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uFullLoop:{value:1}},vertexShader:_,fragmentShader:ue,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.bloodRingVertMat=a(new F({uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uFullLoop:{value:1}},vertexShader:_,fragmentShader:ue,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.bloodRingHoriz=new P(O,this.bloodRingHorizMat),this.bloodRingHoriz.position.set(0,.86,.04),this.bloodRingHoriz.renderOrder=7,this.bloodRingVert=new P(O,this.bloodRingVertMat),this.bloodRingVert.position.set(0,1.06,.04),this.bloodRingVert.renderOrder=7,this.bloodGroup.add(this.bloodRingHoriz,this.bloodRingVert);const G=o(Ve(.95,1.85,.16));for(let b=0;b<Ce;b++){const y=b<6?0:1,L=y===0?6:Ce-6,Y=(y===0?b:b-6)/L*Math.PI*2+(y===1?.36:.08)+(D(b*5.1)-.5)*.18,N=a(new F({uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uSeed:{value:b*.73+.4}},vertexShader:_,fragmentShader:pt,transparent:!0,side:T,depthWrite:!1,fog:!1})),I=new P(G,N);I.renderOrder=y===0?6:5,this.bloodGroup.add(I),this.flameCards.push({mesh:I,mat:N,angle:Y,baseRadius:y===0?.56:1.04,heightScale:(y===0?1.12:.96)+(D(b*2.9+3)-.5)*.36,widthScale:(y===0?.88:1.08)+(D(b*4.3+1)-.5)*.25,tilt:(y===0?.24:.48)+(D(b*7.1)-.5)*.16,layer:y})}const B=o(Ve(.78,1.45,.08));for(let b=0;b<Te;b++){const y=b/Te*Math.PI*2+(D(b*8.3)-.5)*.22,L=a(new F({uniforms:{uProgress:{value:0},uOpacity:{value:0},uSeed:{value:b*1.19+.2}},vertexShader:_,fragmentShader:vt,transparent:!0,side:T,depthWrite:!1,fog:!1})),E=new P(B,L);E.renderOrder=6,this.bloodGroup.add(E),this.splatterCards.push({mesh:E,mat:L,angle:y,pitch:.72+D(b*3.7+11)*.58,baseRadius:.58+D(b*6.1)*.26,scale:.84+D(b*2.3+5)*.42})}for(let b=0;b<Ge;b++){const y=b/Ge*Math.PI*2+(D(b*4.7)-.5)*.14,L=.08+D(b*9.1+2)*.86,E=new R(-Math.cos(y),-L*.45,-Math.sin(y)).normalize(),Y=a(new F({uniforms:{uProgress:{value:0},uOpacity:{value:0},uSeed:{value:b*.61+.9},uToCenterDir:{value:E}},vertexShader:ce,fragmentShader:ft,transparent:!0,side:ke,depthWrite:!1,fog:!1})),N=new P(r,Y);N.renderOrder=5,this.bloodGroup.add(N),this.plumSmokes.push({mesh:N,mat:Y,angle:y,elev:L,speedScale:.86+D(b*3.9+8)*.3,baseScale:.86+D(b*5.7+4)*.48,seed:b*.91})}this.bloodGroup.visible=!1,this.localGroup.add(this.bloodGroup);const J=o(ze(.96,1.12,.36,28)),K=o(ze(.74,.86,.24,24)),Q=o(ie(.46,.72,-Math.PI*.55,Math.PI*1.1,20,.03,0));this.evadeArchOuterMat=a(new F({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:_,fragmentShader:Re,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.evadeArchInnerMat=a(new F({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:_,fragmentShader:Re,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.evadeLeadArcMat=a(new F({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:_,fragmentShader:Re,transparent:!0,side:T,depthWrite:!1,fog:!1})),this.evadeArchOuter=new P(J,this.evadeArchOuterMat),this.evadeArchInner=new P(K,this.evadeArchInnerMat),this.evadeArchInner.rotation.y=.22,this.evadeArchOuter.renderOrder=6,this.evadeArchInner.renderOrder=6,this.evadeLeadArc=new P(Q,this.evadeLeadArcMat),this.evadeLeadArc.position.set(0,.62,.52),this.evadeLeadArc.rotation.set(0,0,Math.PI*.5),this.evadeLeadArc.renderOrder=6,this.evadeGroup.add(this.evadeArchOuter,this.evadeArchInner,this.evadeLeadArc);const He=[[-.42,.22,-.78,1.38,.85],[.42,.26,-.86,1.44,.82],[-.52,.56,-.96,1.62,.92],[.5,.62,-.92,1.56,.86],[-.24,.96,-1.04,1.48,.72],[.26,.92,-1.02,1.42,.68]];for(let b=0;b<it;b++){const[y,L,E,Y,N]=He[b],I=a(new F({uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:b*.41+1.1}},vertexShader:_,fragmentShader:Be,transparent:!0,side:T,depthWrite:!1,fog:!1})),j=new P(m,I);j.position.set(y,L,E),j.scale.set(1,N,Y),j.rotation.z=(b%2===0?1:-1)*.18,j.renderOrder=5,this.evadeStreakMats.push(I),this.evadeGroup.add(j)}if(this.evadeGroup.visible=!1,this.localGroup.add(this.evadeGroup),s){const b=[];s.traverse(y=>{y.isSkinnedMesh&&!y.userData.isOutline&&!y.userData.isVfx&&!String(y.userData.matName??"").includes("cornea")&&b.push(y)});for(const y of b){const L=(E,Y)=>{const N=a(new F({uniforms:{uWorldOffset:{value:new R},uStretch:{value:E},uOpacity:{value:0},uTime:{value:0}},vertexShader:gt,fragmentShader:Mt,transparent:!0,side:ke,depthWrite:!1,fog:!1})),I=new qe(y.geometry,N);return I.position.copy(y.position),I.quaternion.copy(y.quaternion),I.scale.copy(y.scale),I.bindMode=y.bindMode,I.bind(y.skeleton,y.bindMatrix),I.visible=!1,I.renderOrder=Y,xe(I),(y.parent??s).add(I),{mesh:I,mat:N}};this.ghostsPrimary.push(L(.18,4)),this.ghostsSecondary.push(L(.32,3))}}for(let b=0;b<we;b++){const y=a(new F({uniforms:{uProgress:{value:0},uOpacity:{value:0},uSeed:{value:b*.53+.17},uRoseTint:{value:0}},vertexShader:ce,fragmentShader:dt,transparent:!0,side:ke,depthWrite:!1,fog:!1})),L=new P(r,y);L.visible=!1,L.renderOrder=3,this.poolGroup.add(L),this.dustPool.push({mesh:L,mat:y,active:!1,pos:new R,vel:new R,age:0,life:.4,startScale:.4,endScale:1.2,rotSpeed:1.2,maxOpacity:.72,roseTint:0})}const Ke=a(new Z({color:3880237,fog:!1}));for(let b=0;b<ye;b++){const y=new P(d,Ke);y.visible=!1,y.renderOrder=3,this.poolGroup.add(y),this.pebblePool.push({mesh:y,active:!1,pos:new R,vel:new R,age:0,life:.35,scale:1})}for(let b=0;b<re;b++){const y=a(new Z({color:de,transparent:!0,opacity:0,blending:z,side:T,depthWrite:!1,fog:!1})),L=new P(n,y);L.visible=!1,L.renderOrder=8,this.poolGroup.add(L),this.sparkPool.push({mesh:L,mat:y,active:!1,pos:new R,vel:new R,age:0,life:.45,len:.24,width:.045,gravity:2,drag:3})}for(let b=0;b<ee;b++){const y=a(new Z({color:b%3===0?lt:rt,transparent:!0,opacity:0,side:T,depthWrite:!1,fog:!1})),L=new P(l,y);L.visible=!1,L.renderOrder=7,this.poolGroup.add(L),this.dropletPool.push({mesh:L,mat:y,active:!1,grounded:!1,pos:new R,vel:new R,age:0,life:.55,scale:1})}xe(this.localGroup),xe(this.poolGroup)}attachWorldScene(e){this.poolGroup.parent!==e&&e.add(this.poolGroup),this.worldMode=!0}reset(){this.clearPools(),this.idleGroup.visible=!1,this.sprintStreakGroup.visible=!1,this.kickGroup.visible=!1,this.bloodGroup.visible=!1,this.evadeGroup.visible=!1,this.hideGhosts(),this.kickImpactFired=!1,this.kickLandFired=!1,this.bloodDetonated=!1,this.hasDodgeOrigin=!1,this.sprintDustAccum=0,this.evadeDustAccum=0,this.kickSparkAccum=0,this.bloodMistAccum=0}startKick(){this.kickImpactFired=!1,this.kickLandFired=!1,this.kickSparkAccum=0}triggerKickImpact(e){this.kickImpactFired=!0;const t=14;for(let s=0;s<t;s++){const o=s/t*Math.PI*2+this.nextRand()*.35,a=4.2+this.nextRand()*5.8,n=Math.cos(o)*a,r=.6+this.nextRand()*3.8,d=Math.sin(o)*a,l=s%3===0?ae:s%2===0?le:de;e&&this.worldMode?this.spawnSparkRaw(e.x,e.y,e.z,n,r,d,l,.24+this.nextRand()*.22,.048,.26+this.nextRand()*.2,-3.5,4.2):this.emitSparkLocal(.08,1.04,1.12,n,r,d,l,.24+this.nextRand()*.22,.048,.26+this.nextRand()*.2,-3.5,4.2)}}startBloodBurst(){this.bloodDetonated=!1,this.bloodMistAccum=0}startDodge(e,t,s){if(e?(this.dodgeOriginWorld.copy(e),this.hasDodgeOrigin=!0):(this.ownerRoot.getWorldPosition(this.dodgeOriginWorld),this.hasDodgeOrigin=!0),t!==void 0&&s!==void 0){const o=Math.hypot(t,s);o>1e-4&&this.dodgeTrailDir.set(-t/o,0,-s/o)}this.evadeDustAccum=0}update(e){const t=e.snap?0:Math.min(.05,Math.max(0,e.dt)),s=Math.min(1,Math.max(0,e.speed)),o=Math.min(1,Math.max(0,e.attackT)),a=Math.min(1,Math.max(0,e.dodgeT));e.attackKind==="kick"&&(this.prevAttackKind!=="kick"||o<this.prevAttackT-.35)&&(this.kickImpactFired=!1,this.kickLandFired=!1,this.kickSparkAccum=0),e.attackKind==="blood_burst"&&(this.prevAttackKind!=="blood_burst"||o<this.prevAttackT-.35)&&(this.bloodDetonated=!1,this.bloodMistAccum=0),e.dodge&&(!this.prevDodge||a<this.prevDodgeT-.35)&&(this.evadeDustAccum=0,this.worldMode||(this.hasDodgeOrigin=!1)),!e.dodge&&this.prevDodge&&(this.hasDodgeOrigin=!1),this.prevAttackKind=e.attackKind,this.prevAttackT=o,this.prevDodge=e.dodge,this.prevDodgeT=a;const r=!e.dodge&&e.attackKind==="none"&&s<.25?e.titleShowcase&&!e.playgroundLoop?.11:.21:0;e.snap?this.idleFade=r:this.idleFade+=(r-this.idleFade)*Math.min(1,t*6.5),this.updateIdleAura(e.time,this.idleFade);const d=!e.dodge&&e.attackKind==="none"&&s>.38;this.updateSprint(e.time,t,d?s:0,e.snap),this.updateKick(e.time,t,e.attackKind==="kick",o,e.snap),this.updateBloodBurst(e.time,t,e.attackKind==="blood_burst",o,e.snap),this.updateDodge(e.time,t,e.dodge,a,e.snap),e.snap?this.applySnapPoolPreview(e):t>0&&this.stepPools(t)}dispose(){this.localGroup.removeFromParent(),this.poolGroup.removeFromParent();for(const e of this.ghostsPrimary)e.mesh.removeFromParent();for(const e of this.ghostsSecondary)e.mesh.removeFromParent();for(const e of this.ownedGeos)e.dispose();for(const e of this.ownedMats)e.dispose();this.ownedGeos.length=0,this.ownedMats.length=0}updateIdleAura(e,t){const s=t>.008;if(this.idleGroup.visible=s,!s)return;this.idleOuterMat.uniforms.uTime.value=e,this.idleOuterMat.uniforms.uOpacity.value=t,this.idleInnerMat.uniforms.uTime.value=e*1.18,this.idleInnerMat.uniforms.uOpacity.value=t*.72,this.idleOuterMesh.rotation.y=e*.42,this.idleInnerMesh.rotation.y=-e*.58;const o=1+Math.sin(e*2.5)*.032;this.idleOuterMesh.scale.set(o,1+Math.sin(e*2.5-.4)*.02,o),this.idleRingMat.uniforms.uTime.value=e,this.idleRingMat.uniforms.uOpacity.value=t*.65,this.idleRingMesh.rotation.y=-e*.55,this.idleSparkMat.opacity=Math.min(.75,t*3.1);for(let a=0;a<this.idleSparks.length;a++){const n=this.idleSparks[a],r=(e*(.28+a%3*.07)+a*.137)%1,d=a*2.3999+e*(.45+a%2*.18),l=.48+.34*Math.sin(a*1.7+r*Math.PI);n.position.set(Math.cos(d)*l,.12+r*1.38,Math.sin(d)*l);const m=Math.sin(r*Math.PI),p=(.022+a%3*.009)*m;n.scale.set(p,p,p*1.65),n.rotation.set(e*1.2+a,d,0)}}updateSprint(e,t,s,o){const a=s>.38;if(this.sprintStreakGroup.visible=a,!a){this.sprintDustAccum=0;return}const n=U.clamp((s-.38)/.62,0,1);for(let r=0;r<this.sprintStreakMats.length;r++){const d=this.sprintStreakMats[r];d.uniforms.uTime.value=e,d.uniforms.uOpacity.value=(.34+.14*(r%2))*n}if(!o&&t>0&&s>.55&&(this.sprintDustAccum+=t*(.75+n*.55),this.sprintDustAccum>=.095)){this.sprintDustAccum-=.095;const r=(this.randCounter%2===0?1:-1)*(.14+this.nextRand()*.18),d=this.worldMode?-1.4-this.nextRand()*1.2:-4.4-this.nextRand()*1.6;this.emitDustLocal(r,.08+this.nextRand()*.05,-.28-this.nextRand()*.18,r*.85+(this.nextRand()-.5)*.45,.42+this.nextRand()*.42,d,.34+this.nextRand()*.16,.96+this.nextRand()*.32,.32+this.nextRand()*.14,.54*n,0),this.nextRand()>.32&&this.emitPebbleLocal(r*.8,.06,-.24,(this.nextRand()-.5)*1.4,1.6+this.nextRand()*1.4,d*1.15,.3+this.nextRand()*.16,.75+this.nextRand()*.65)}}updateKick(e,t,s,o,a){if(!s){this.kickGroup.visible=!1;return}this.kickGroup.visible=!0;const n=U.clamp((o-.14)/.72,0,1),r=o>=.14&&o<=.88;if(this.kickTiltCarrier.visible=r,r){const l=Math.sin(U.clamp((o-.14)/.58,0,1)*Math.PI);this.kickTiltCarrier.position.set(0,.82+l*.26,.06),this.kickTiltCarrier.rotation.set(-.24+n*.3,0,.28-n*.36);const m=-Math.PI*.85+n*Math.PI*2.15;this.kickMainMesh.rotation.y=m,this.kickGlowMesh.rotation.y=m-.06,this.kickWhipMesh.rotation.y=m+.14;const p=.86+.22*Math.sin(n*Math.PI);this.kickMainMesh.scale.setScalar(p),this.kickGlowMesh.scale.setScalar(p*1.02),this.kickWhipMesh.scale.setScalar(p*1.03),this.kickMainMat.uniforms.uProgress.value=n,this.kickMainMat.uniforms.uTime.value=e,this.kickMainMat.uniforms.uOpacity.value=.96,this.kickGlowMat.uniforms.uProgress.value=n,this.kickGlowMat.uniforms.uTime.value=e,this.kickGlowMat.uniforms.uOpacity.value=.36;const u=U.clamp((o-.28)/.58,0,1);this.kickWhipMat.uniforms.uProgress.value=u,this.kickWhipMat.uniforms.uTime.value=e,this.kickWhipMat.uniforms.uOpacity.value=o>=.28?.84:0}const d=o>=.38&&o<=.62;if(this.kickStarMesh.visible=d,d){const l=(o-.38)/.24;this.kickStarMat.uniforms.uProgress.value=l,this.kickStarMat.uniforms.uOpacity.value=.96,this.ownerRoot.updateMatrixWorld(!1),A.set(0,.08,.08).applyMatrix4(this.footBoneR.matrixWorld),this.ownerRoot.worldToLocal(A),Number.isFinite(A.x)&&A.lengthSq()>.08&&A.lengthSq()<4.5?this.kickStarMesh.position.set(A.x,Math.max(.72,A.y),A.z+.22):this.kickStarMesh.position.set(.08,1.04,1.14),this.kickStarMesh.rotation.set(l*.4,l*1.1,l*.6),this.kickStarMesh.scale.setScalar(.85+l*.48)}if(!a&&t>0){if(o>=.22&&o<=.74&&(this.kickSparkAccum+=t,this.kickSparkAccum>=.032)){this.kickSparkAccum-=.032;const l=-Math.PI*.8+n*Math.PI*2.1+(this.nextRand()-.5)*.7,m=1.05+this.nextRand()*.48,p=this.nextRand()>.42?ae:le;this.emitSparkLocal(Math.cos(l)*m,.88+(this.nextRand()-.5)*.42,Math.sin(l)*m,-Math.sin(l)*2.8+Math.cos(l)*1.8,.5+this.nextRand()*1.8,Math.cos(l)*2.8+Math.sin(l)*1.8,p,.16+this.nextRand()*.14,.036,.24+this.nextRand()*.16,-2.4,3.2)}!this.kickImpactFired&&o>=.42&&this.triggerKickImpact(),!this.kickLandFired&&o>=.73&&(this.kickLandFired=!0,this.emitLandingDustRing(9,.34,2.3))}}updateBloodBurst(e,t,s,o,a){if(!s){this.bloodGroup.visible=!1;return}this.bloodGroup.visible=!0;const n=o>=.04&&o<=.42;if(this.bloodRibbonA.visible=n,this.bloodRibbonB.visible=n,n){const h=(o-.04)/.38,c=1.18-.52*h*h,f=V((h-.45)/.55),M=V(h/.16)*(1-V((h-.8)/.2));if(this.bloodRibbonA.position.set(.06*f,.88+f*.36,.04),this.bloodRibbonA.rotation.set(.26-f*.16,e*7.8+h*6.4,.18),this.bloodRibbonA.scale.set(c,.92+f*.25,c),this.bloodRibbonB.position.set(-.04*f,.62+f*.28,.04),this.bloodRibbonB.rotation.set(-.24,e*7.8+h*6.4+Math.PI,-.22),this.bloodRibbonB.scale.set(c*1.06,.82,c*1.06),this.bloodRibbonMatA.uniforms.uTime.value=e,this.bloodRibbonMatA.uniforms.uProgress.value=h*.55,this.bloodRibbonMatA.uniforms.uOpacity.value=.94*M,this.bloodRibbonMatB.uniforms.uTime.value=e+1.3,this.bloodRibbonMatB.uniforms.uProgress.value=h*.55,this.bloodRibbonMatB.uniforms.uOpacity.value=.9*M,!a&&t>0&&(this.bloodMistAccum+=t,this.bloodMistAccum>=.055)){this.bloodMistAccum-=.055;const k=this.nextRand()*Math.PI*2,w=.42+this.nextRand()*.58;this.emitDustLocal(Math.cos(k)*w,.09,Math.sin(k)*w,Math.cos(k)*.65,.35+this.nextRand()*.25,Math.sin(k)*.65,.46,1.15,.32,.44,.65),this.ownerRoot.updateMatrixWorld(!1),A.set(0,.04,0).applyMatrix4(this.handBoneR.matrixWorld),this.ownerRoot.worldToLocal(A);const x=Number.isFinite(A.x)?U.clamp(A.x,-.8,.8):-.18,S=Number.isFinite(A.y)?U.clamp(A.y,.6,1.9):1.35,C=Number.isFinite(A.z)?U.clamp(A.z,-.8,.8):.14,O=Math.cos(k+1.2)*(.75*c),G=.28+this.nextRand()*.85,B=Math.sin(k+1.2)*(.75*c);this.emitSparkLocal(O,G,B,(x-O)*2.6,(S-G)*2.6+.8,(C-B)*2.6,this.nextRand()>.3?ae:nt,.14+this.nextRand()*.1,.032,.22,.6,1.6)}}const r=o>=.36&&o<=.58;if(this.bloodStarMesh.visible=r,r){const h=(o-.36)/.22;this.bloodStarMat.uniforms.uProgress.value=h,this.bloodStarMat.uniforms.uOpacity.value=.96;const c=.58+.66*Math.pow(Math.max(1e-4,h),.45);this.bloodStarMesh.scale.setScalar(c),this.bloodStarMesh.rotation.y=h*.35}const d=o>=.38&&o<=.66;if(this.bloodDomeMesh.visible=d,d){const h=(o-.38)/.28,f=.55+(1-(1-h)*(1-h)*(1-h))*2.65;this.bloodDomeMesh.scale.set(f,f*.88,f),this.bloodDomeMat.uniforms.uProgress.value=h,this.bloodDomeMat.uniforms.uTime.value=e,this.bloodDomeMat.uniforms.uOpacity.value=.56}const l=o>=.37&&o<=.86;if(this.bloodGroundMesh.visible=l,l){const h=(o-.37)/.49,c=1+(1-(1-h)*(1-h))*2.45;this.bloodGroundMesh.scale.setScalar(c),this.bloodGroundMat.uniforms.uProgress.value=h,this.bloodGroundMat.uniforms.uOpacity.value=.72}const m=o>=.39&&o<=.86;for(let h=0;h<this.flameCards.length;h++){const c=this.flameCards[h];if(c.mesh.visible=m,!m)continue;const f=(o-.39)/.47,M=1-Math.pow(Math.max(1e-4,1-Math.min(1,f*3)),3),k=c.baseRadius+f*(c.layer===0?.62:1.08);c.mesh.position.set(Math.cos(c.angle)*k,.02,Math.sin(c.angle)*k),c.mesh.rotation.set(0,-c.angle+Math.PI*.5,0),c.mesh.rotateX(c.tilt*(.65+f*.55));const w=c.heightScale*(.28+.92*M)*(1-V((f-.62)/.38)*.32),x=c.widthScale*(.55+.55*M);c.mesh.scale.set(x,w,1),c.mat.uniforms.uTime.value=e,c.mat.uniforms.uProgress.value=f,c.mat.uniforms.uOpacity.value=c.layer===0?.95:.88}const p=o>=.44&&o<=.82;if(this.bloodRingHoriz.visible=p,this.bloodRingVert.visible=p,p){const h=(o-.44)/.38,c=V(h/.14)*(1-V((h-.66)/.34)),f=1.05+h*1.48;this.bloodRingHoriz.scale.set(f,1,f),this.bloodRingHoriz.rotation.set(.11,h*7.4+e*4.5,-.07),this.bloodRingHorizMat.uniforms.uTime.value=e,this.bloodRingHorizMat.uniforms.uProgress.value=h,this.bloodRingHorizMat.uniforms.uOpacity.value=.9*c;const M=.92+h*1.18;this.bloodRingVert.scale.set(M,1,M),this.bloodRingVert.rotation.set(1.24,-h*6.6-e*3.8,.36),this.bloodRingVertMat.uniforms.uTime.value=e+2.1,this.bloodRingVertMat.uniforms.uProgress.value=h,this.bloodRingVertMat.uniforms.uOpacity.value=.84*c}const u=o>=.4&&o<=.84;for(let h=0;h<this.splatterCards.length;h++){const c=this.splatterCards[h];if(c.mesh.visible=u,!u)continue;const f=(o-.4)/.44,M=c.baseRadius+f*1.12;c.mesh.position.set(Math.cos(c.angle)*M,.16+(1-f)*.18,Math.sin(c.angle)*M),c.mesh.rotation.set(0,-c.angle+Math.PI*.5,0),c.mesh.rotateX(c.pitch+f*.24);const k=.45+.78*Math.pow(Math.max(1e-4,f),.38);c.mesh.scale.set(c.scale*k*.9,c.scale*k,1),c.mat.uniforms.uProgress.value=f,c.mat.uniforms.uOpacity.value=.94}!a&&!this.bloodDetonated&&o>=.39&&(this.bloodDetonated=!0,this.fireBloodDetonationBurst());const v=o>=.58&&o<=.995;v&&this.ownerRoot.getWorldQuaternion(se);for(let h=0;h<this.plumSmokes.length;h++){const c=this.plumSmokes[h];if(c.mesh.visible=v,!v)continue;const f=(o-.58)/.42,M=1-(1-f)*(1-f),k=(1.12+M*1.56)*c.speedScale,w=.34+c.elev*(1.28+M*.72);c.mesh.position.set(Math.cos(c.angle)*k,w,Math.sin(c.angle)*k);const x=c.baseScale*(.68+M*.88);c.mesh.scale.setScalar(x),c.mesh.rotation.set(c.seed+f*.6,c.angle+f*.4,c.seed*.5),c.mat.uniforms.uToCenterDir.value.set(-Math.cos(c.angle),-c.elev*.45,-Math.sin(c.angle)).normalize().applyQuaternion(se),c.mat.uniforms.uProgress.value=f,c.mat.uniforms.uOpacity.value=.74}}updateDodge(e,t,s,o,a){if(!s){this.evadeGroup.visible=!1,this.hideGhosts();return}this.evadeGroup.visible=!0;const n=o>=.08&&o<=.32;if(this.evadeLeadArc.visible=n,n){const m=(o-.08)/.24;this.evadeLeadArcMat.uniforms.uProgress.value=m,this.evadeLeadArcMat.uniforms.uTime.value=e,this.evadeLeadArcMat.uniforms.uOpacity.value=.78,this.evadeLeadArc.scale.setScalar(.85+m*.55)}const r=o>=.14&&o<=.84;if(this.evadeArchOuter.visible=r,this.evadeArchInner.visible=r,r){const m=(o-.14)/.7,p=.88+m*.28;this.evadeArchOuter.scale.setScalar(p),this.evadeArchOuter.position.set(0,.04,-.06-m*.24),this.evadeArchOuterMat.uniforms.uProgress.value=m,this.evadeArchOuterMat.uniforms.uTime.value=e,this.evadeArchOuterMat.uniforms.uOpacity.value=.78,this.evadeArchInner.scale.setScalar(p*.94),this.evadeArchInner.position.set(0,.06,-.1-m*.18),this.evadeArchInnerMat.uniforms.uProgress.value=m,this.evadeArchInnerMat.uniforms.uTime.value=e+.8,this.evadeArchInnerMat.uniforms.uOpacity.value=.58}const d=V((o-.12)/.12)*(1-V((o-.64)/.2));for(let m=0;m<this.evadeStreakMats.length;m++){const p=this.evadeStreakMats[m];p.uniforms.uTime.value=e,p.uniforms.uOpacity.value=.62*d}const l=V((o-.14)/.12)*(1-V((o-.58)/.26));if(l>.02&&this.ghostsPrimary.length>0){if(this.ownerRoot.getWorldQuaternion(se),A.set(0,0,-1).applyQuaternion(se),this.worldMode&&this.hasDodgeOrigin){this.ownerRoot.getWorldPosition(X),H.subVectors(this.dodgeOriginWorld,X),H.y=0;const u=H.length();if(u>.08){const v=U.clamp(u*.58,.36,1.05);H.multiplyScalar(v/u)}else H.copy(this.dodgeTrailDir).multiplyScalar(.42)}else{const u=.42+.16*Math.sin(o*Math.PI);H.copy(A).multiplyScalar(u)}const m=.9+.1*Math.sin(e*28);for(const u of this.ghostsPrimary)u.mesh.visible=!0,u.mat.uniforms.uWorldOffset.value.copy(H),u.mat.uniforms.uOpacity.value=.56*l*m,u.mat.uniforms.uTime.value=e;De.copy(H).multiplyScalar(1.72);const p=.3*l*(1-V((o-.46)/.24));for(const u of this.ghostsSecondary)u.mesh.visible=p>.015,u.mat.uniforms.uWorldOffset.value.copy(De),u.mat.uniforms.uOpacity.value=p,u.mat.uniforms.uTime.value=e+.4}else this.hideGhosts();if(!a&&t>0&&o>=.14&&o<=.76&&(this.evadeDustAccum+=t,this.evadeDustAccum>=.048)){this.evadeDustAccum-=.048;const m=(this.nextRand()-.5)*.48,p=this.worldMode?-1.8-this.nextRand()*1.4:-4.8-this.nextRand()*1.8;this.emitDustLocal(m,.07+this.nextRand()*.05,-.36-this.nextRand()*.28,m*1.25,.42+this.nextRand()*.52,p,.38+this.nextRand()*.16,1.02+this.nextRand()*.32,.34+this.nextRand()*.14,.56,0),this.nextRand()>.35&&this.emitPebbleLocal(m*.9,.05,-.32,m*2.2+(this.nextRand()-.5)*.8,1.4+this.nextRand()*1.6,p*1.15,.34,.8+this.nextRand()*.7)}}applySnapPoolPreview(e){if(this.clearPools(),e.attackKind==="blood_burst"){const t=U.clamp(e.attackT,0,1);if(t>=.08&&t<.4)for(let o=0;o<6;o++){const a=o/6*Math.PI*2+.4,n=this.dustPool[o];n.active=!0,n.mesh.visible=!0,n.mesh.position.set(Math.cos(a)*.72,.12,Math.sin(a)*.72),n.mesh.scale.setScalar(.88),n.mat.uniforms.uProgress.value=.38,n.mat.uniforms.uOpacity.value=.42,n.mat.uniforms.uRoseTint.value=.65}else if(t>=.4){const s=(t-.39)*.82;for(let o=0;o<ee;o++){const a=o/ee*Math.PI*2+D(o*3.1)*.25,n=3.6+D(o*5.7)*4.4,r=2.8+D(o*7.3)*3.4,d=this.dropletPool[o],l=Math.cos(a)*(.35+n*s*.68),m=Math.sin(a)*(.35+n*s*.68),p=.78+r*s-7.8*s*s,u=1-V((s-.3)/.22);u<=.02||(d.active=!0,d.mesh.visible=!0,p<=.03?(d.mesh.position.set(l,.03,m),d.mesh.rotation.set(0,a,0),d.mesh.scale.set(1.65,.16,.92)):(d.mesh.position.set(l,p,m),A.set(l+Math.cos(a)*n,p+r-15.6*s,m+Math.sin(a)*n),d.mesh.lookAt(A),d.mesh.scale.setScalar(.95+D(o*2.1)*.55)),d.mat.opacity=.95*u)}for(let o=0;o<re;o++){const a=o/re*Math.PI*2+D(o*4.3)*.3,n=3.2+D(o*6.7)*5.4,r=1.6+D(o*8.9)*4.2,d=this.sparkPool[o],l=1-V((s-.26)/.28);if(l<=.02)continue;const m=Math.cos(a)*(.38+n*s*.72),p=Math.max(.08,.72+r*s-1.4*s*s),u=Math.sin(a)*(.38+n*s*.72);d.active=!0,d.mesh.visible=!0,d.mesh.position.set(m,p,u),A.set(m+Math.cos(a),p+.5,u+Math.sin(a)),d.mesh.lookAt(A),d.mesh.scale.set(.052,.052,.28+D(o*1.9)*.18),d.mat.color.setHex(o%4===0?ae:o%2===0?de:le),d.mat.opacity=.94*l}}return}if(e.attackKind==="kick"){const t=U.clamp(e.attackT,0,1);if(t>=.4&&t<=.68){const s=(t-.4)*.72;for(let o=0;o<12;o++){const a=o/12*Math.PI*2+.3,n=this.sparkPool[o];n.active=!0,n.mesh.visible=!0;const r=.22+s*4.2;n.mesh.position.set(.08+Math.cos(a)*r,1.02+Math.sin(a)*r*.65,1.12+Math.sin(a*2)*r*.4),n.mesh.scale.set(.044,.044,.24),n.mat.color.setHex(o%2===0?le:ae),n.mat.opacity=.92*(1-s/.24)}}if(t>=.72){const s=(t-.72)/.28;for(let o=0;o<8;o++){const a=o/8*Math.PI*2,n=this.dustPool[o];n.active=!0,n.mesh.visible=!0,n.mesh.position.set(Math.cos(a)*(.36+s*.68),.08+s*.1,Math.sin(a)*(.36+s*.68)),n.mesh.scale.setScalar(.44+s*.68),n.mat.uniforms.uProgress.value=s,n.mat.uniforms.uOpacity.value=.56,n.mat.uniforms.uRoseTint.value=0}}return}if(e.dodge&&e.dodgeT>=.16&&e.dodgeT<=.82){for(let t=0;t<10;t++){const s=t/9,o=this.dustPool[t];o.active=!0,o.mesh.visible=!0;const a=(D(t*5.3)-.5)*(.34+s*.4);o.mesh.position.set(a,.07+s*.22,-.34-s*1.44),o.mesh.scale.setScalar(.4+s*.8),o.mat.uniforms.uProgress.value=s*.85,o.mat.uniforms.uOpacity.value=.56,o.mat.uniforms.uRoseTint.value=0}return}if(!e.dodge&&e.attackKind==="none"&&e.speed>.55)for(let t=0;t<7;t++){const s=t/6,o=this.dustPool[t];o.active=!0,o.mesh.visible=!0;const a=(t%2===0?1:-1)*(.16+s*.2);o.mesh.position.set(a,.08+s*.16,-.26-s*1.22),o.mesh.scale.setScalar(.36+s*.72),o.mat.uniforms.uProgress.value=s*.82,o.mat.uniforms.uOpacity.value=.54,o.mat.uniforms.uRoseTint.value=0}}fireBloodDetonationBurst(){for(let e=0;e<ee;e++){const t=e/ee*Math.PI*2+(this.nextRand()-.5)*.32,s=3.8+this.nextRand()*5.2,o=2.6+this.nextRand()*4.4;this.emitDropletLocal(Math.cos(t)*.34,.72+this.nextRand()*.35,Math.sin(t)*.34,Math.cos(t)*s,o,Math.sin(t)*s,.48+this.nextRand()*.26,.85+this.nextRand()*.68)}for(let e=0;e<24;e++){const t=e/24*Math.PI*2+(this.nextRand()-.5)*.28,s=3.4+this.nextRand()*6.8,o=1.6+this.nextRand()*5.4,a=e%5===0?ae:e%2===0?de:le;this.emitSparkLocal(Math.cos(t)*.32,.68+this.nextRand()*.55,Math.sin(t)*.32,Math.cos(t)*s,o,Math.sin(t)*s,a,.24+this.nextRand()*.26,.048,.42+this.nextRand()*.28,-1.2,2.6)}this.emitLandingDustRing(8,.56,3.6)}emitLandingDustRing(e,t,s){for(let o=0;o<e;o++){const a=o/e*Math.PI*2+(this.nextRand()-.5)*.24;this.emitDustLocal(Math.cos(a)*t,.07,Math.sin(a)*t,Math.cos(a)*(s*(.78+this.nextRand()*.44)),.3+this.nextRand()*.36,Math.sin(a)*(s*(.78+this.nextRand()*.44)),.36+this.nextRand()*.14,.92+this.nextRand()*.28,.32+this.nextRand()*.12,.56,0)}}localToPool(e,t,s,o,a,n){A.set(e,t,s),X.set(o,a,n),this.worldMode&&(this.ownerRoot.updateMatrixWorld(!1),A.applyMatrix4(this.ownerRoot.matrixWorld),this.ownerRoot.getWorldQuaternion(se),X.applyQuaternion(se))}emitDustLocal(e,t,s,o,a,n,r,d,l,m,p){this.localToPool(e,t,s,o,a,n);const u=this.dustPool[this.dustCursor];this.dustCursor=(this.dustCursor+1)%we,u.active=!0,u.pos.copy(A),u.vel.copy(X),u.age=0,u.life=l,u.startScale=r,u.endScale=d,u.rotSpeed=(this.nextRand()-.5)*3.2,u.maxOpacity=m,u.roseTint=p,u.mesh.position.copy(u.pos),u.mesh.rotation.set(this.nextRand()*6,this.nextRand()*6,this.nextRand()*6),u.mesh.scale.setScalar(r),u.mat.uniforms.uProgress.value=0,u.mat.uniforms.uOpacity.value=m,u.mat.uniforms.uRoseTint.value=p,u.mesh.visible=!0}emitPebbleLocal(e,t,s,o,a,n,r,d){this.localToPool(e,t,s,o,a,n);const l=this.pebblePool[this.pebbleCursor];this.pebbleCursor=(this.pebbleCursor+1)%ye,l.active=!0,l.pos.copy(A),l.vel.copy(X),l.age=0,l.life=r,l.scale=d,l.mesh.position.copy(l.pos),l.mesh.scale.setScalar(d),l.mesh.visible=!0}emitSparkLocal(e,t,s,o,a,n,r,d,l,m,p,u){this.localToPool(e,t,s,o,a,n),this.spawnSparkRaw(A.x,A.y,A.z,X.x,X.y,X.z,r,d,l,m,p,u)}spawnSparkRaw(e,t,s,o,a,n,r,d,l,m,p,u){const v=this.sparkPool[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%re,v.active=!0,v.pos.set(e,t,s),v.vel.set(o,a,n),v.age=0,v.life=m,v.len=d,v.width=l,v.gravity=p,v.drag=u,v.mat.color.setHex(r),v.mat.opacity=.95,v.mesh.position.copy(v.pos),v.mesh.scale.set(l,l,d),v.mesh.visible=!0}emitDropletLocal(e,t,s,o,a,n,r,d){this.localToPool(e,t,s,o,a,n);const l=this.dropletPool[this.dropletCursor];this.dropletCursor=(this.dropletCursor+1)%ee,l.active=!0,l.grounded=!1,l.pos.copy(A),l.vel.copy(X),l.age=0,l.life=r,l.scale=d,l.mat.opacity=.96,l.mesh.position.copy(l.pos),l.mesh.scale.setScalar(d),l.mesh.visible=!0}stepPools(e){const t=this.worldMode?this.ownerRoot.position.y+.03:.03;for(let s=0;s<we;s++){const o=this.dustPool[s];if(!o.active)continue;if(o.age+=e,o.age>=o.life){o.active=!1,o.mesh.visible=!1;continue}const a=o.age/o.life,n=Math.exp(-3.4*e);o.vel.x*=n,o.vel.z*=n,o.vel.y=o.vel.y*Math.exp(-2.2*e)+.25*e,o.pos.addScaledVector(o.vel,e),o.mesh.position.copy(o.pos),o.mesh.rotation.y+=o.rotSpeed*e,o.mesh.rotation.x+=o.rotSpeed*.5*e;const r=o.startScale+(o.endScale-o.startScale)*(1-(1-a)*(1-a));o.mesh.scale.setScalar(r),o.mat.uniforms.uProgress.value=a,o.mat.uniforms.uOpacity.value=o.maxOpacity}for(let s=0;s<ye;s++){const o=this.pebblePool[s];if(!o.active)continue;if(o.age+=e,o.age>=o.life){o.active=!1,o.mesh.visible=!1;continue}o.vel.y-=12.5*e,o.pos.addScaledVector(o.vel,e),o.pos.y<t&&(o.pos.y=t,o.vel.y*=-.25,o.vel.x*=.6,o.vel.z*=.6),o.mesh.position.copy(o.pos),o.mesh.rotation.x+=9*e,o.mesh.rotation.z+=7*e;const a=1-V((o.age/o.life-.65)/.35);o.mesh.scale.setScalar(o.scale*a)}for(let s=0;s<re;s++){const o=this.sparkPool[s];if(!o.active)continue;if(o.age+=e,o.age>=o.life){o.active=!1,o.mesh.visible=!1;continue}const a=o.age/o.life,n=Math.exp(-o.drag*e);o.vel.multiplyScalar(n),o.vel.y+=o.gravity*e,o.pos.addScaledVector(o.vel,e),o.mesh.position.copy(o.pos),o.vel.lengthSq()>.04&&(H.copy(o.pos).add(o.vel),o.mesh.lookAt(H));const r=1-V((a-.45)/.55);o.mesh.scale.set(o.width*(.5+.5*r),o.width*(.5+.5*r),o.len*(.45+.55*r)),o.mat.opacity=.96*r}for(let s=0;s<ee;s++){const o=this.dropletPool[s];if(!o.active)continue;if(o.age+=e,o.age>=o.life){o.active=!1,o.mesh.visible=!1;continue}const a=o.age/o.life;o.grounded||(o.vel.y-=15.8*e,o.pos.addScaledVector(o.vel,e),o.pos.y<=t?(o.pos.y=t,o.grounded=!0,o.mesh.quaternion.setFromAxisAngle(ct,Math.atan2(o.vel.x,o.vel.z)),o.mesh.scale.set(o.scale*1.65,o.scale*.14,o.scale*.95)):o.vel.lengthSq()>.04&&(H.copy(o.pos).add(o.vel),o.mesh.lookAt(H)),o.mesh.position.copy(o.pos)),o.mat.opacity=.96*(1-V((a-.55)/.45))}}clearPools(){for(const e of this.dustPool)e.active=!1,e.mesh.visible=!1;for(const e of this.pebblePool)e.active=!1,e.mesh.visible=!1;for(const e of this.sparkPool)e.active=!1,e.mesh.visible=!1;for(const e of this.dropletPool)e.active=!1,e.mesh.visible=!1}hideGhosts(){for(const e of this.ghostsPrimary)e.mesh.visible=!1;for(const e of this.ghostsSecondary)e.mesh.visible=!1}nextRand(){return this.randCounter=(this.randCounter+1)%4096,D(this.randCounter*1.6180339)}}function V(i){const e=i<=0?0:i>=1?1:i;return e*e*(3-2*e)}const St=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Rt=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
void main() {
  float lenFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.84, 1.0, vUv.y));
  float shimmer = 0.65 + 0.35 * sin(vUv.y * 22.0 - uTime * 14.0 + vUv.x * 6.2831);
  float core = pow(max(1e-4, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265)), 1.4);
  float alpha = lenFade * shimmer * (0.35 + 0.65 * core) * uOpacity;
  if (alpha < 0.015) discard;
  vec3 col = mix(uColor, vec3(0.90, 0.95, 1.0), smoothstep(0.55, 0.98, core) * 0.56);
  gl_FragColor = vec4(col, alpha);
}`,Pt=`
uniform float uTime;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  float tip = smoothstep(0.15, 1.0, uv.y);
  p.x += sin(uv.y * 9.0 - uTime * 14.0 + position.z * 12.0) * 0.025 * tip;
  p.z += cos(uv.y * 8.0 - uTime * 12.0 + position.x * 12.0) * 0.025 * tip;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,Ot=`
uniform vec3 uCoreColor;
uniform vec3 uOuterColor;
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
void main() {
  float n1 = noise(vec2(vUv.x * 6.0, vUv.y * 4.5 - uTime * 7.5));
  float n2 = noise(vec2(vUv.x * 12.0 + 3.1, vUv.y * 9.0 - uTime * 11.0));
  float lick = (1.0 - vUv.y) + (n1 * 0.42 + n2 * 0.24 - 0.30);
  float mask = smoothstep(0.08, 0.42, lick) * smoothstep(0.0, 0.16, vUv.y);
  float alpha = mask * uOpacity;
  if (alpha < 0.02) discard;
  vec3 col = mix(uOuterColor, uCoreColor, smoothstep(0.32, 0.82, lick));
  gl_FragColor = vec4(col, alpha);
}`;function At(){const i=new F({uniforms:{uColor:{value:new me(3723519)},uOpacity:{value:0},uTime:{value:0}},vertexShader:St,fragmentShader:Rt,transparent:!0,side:T,blending:z,depthWrite:!1}),e=new tt(.005,.015,.72,8,6,!0),t=new P(e,i);return t.position.set(0,.49,0),t.visible=!1,t.userData.isVfx=!0,t.userData.noOutline=!0,{mesh:t,mat:i}}function Pe(i,e){const t=new F({uniforms:{uCoreColor:{value:new me(1.16,.78,.94)},uOuterColor:{value:new me(.96,.14,.42)},uOpacity:{value:0},uTime:{value:0}},vertexShader:Pt,fragmentShader:Ot,transparent:!0,side:T,blending:z,depthWrite:!1}),s=new et(i,e,10,5,!0);s.translate(0,e*.42,0);const o=new P(s,t);return o.visible=!1,o.userData.isVfx=!0,o.userData.noOutline=!0,{mesh:o,mat:t}}const Lt=`
varying vec3 vObjPos;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
void main() {
  vObjPos = position;
  vec3 inflated = position + normal * 0.032;
  vec4 worldPos = modelMatrix * vec4(inflated, 1.0);
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - worldPos.xyz);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}`,Ft=`
uniform float uTime;
uniform float uPulse;
varying vec3 vObjPos;
varying vec3 vWorldNormal;
varying vec3 vViewDir;

float hash2(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  float ang = atan(vObjPos.z, vObjPos.x + 1e-5);
  vec2 ring = vec2(cos(ang), sin(ang));
  float h = vObjPos.y;

  // Seamless twisted vascular ridge channels using periodic angular coords
  float twist = h * 0.52;
  vec2 twisted = vec2(
    ring.x * cos(twist) - ring.y * sin(twist),
    ring.x * sin(twist) + ring.y * cos(twist)
  );
  float n1 = noise2(twisted * 3.2 + vec2(h * 0.65, -uTime * 0.25));
  float n2 = noise2(twisted * 7.4 - vec2(h * 1.45, uTime * 0.42));

  // Primary vertical fluted arterial fissures + secondary branching capillaries
  float ridgeA = abs(sin(ang * 4.0 + h * 0.72 + (n1 - 0.5) * 2.4));
  float veinA = 1.0 - smoothstep(0.02, 0.22, ridgeA);
  float ridgeB = abs(sin(ang * 8.0 - h * 1.35 + (n2 - 0.5) * 3.0));
  float veinB = (1.0 - smoothstep(0.015, 0.14, ridgeB)) * smoothstep(0.32, 0.78, n1);

  // Rhythmic bottom-to-top heartbeat surge
  float heartWave = 0.5 + 0.5 * sin(h * 1.6 - uTime * 4.4);
  float surge = 0.55 + 0.45 * pow(max(1e-4, heartWave), 2.2) + uPulse * 0.45;

  // Crisp subtle Fresnel silhouette ember separating obsidian shell from moonlit sky
  float ndv = clamp(abs(dot(normalize(vWorldNormal), normalize(vViewDir))), 0.0, 1.0);
  float fresnel = pow(max(1e-4, 1.0 - ndv), 2.6);

  // Fade fissures smoothly near base & crown tips
  float vMask = smoothstep(0.15, 1.15, h) * (1.0 - smoothstep(4.95, 5.75, h));
  float veinCore = clamp(veinA * 0.92 + veinB * 0.62, 0.0, 1.0) * vMask;
  float emberHalo = (1.0 - smoothstep(0.08, 0.44, ridgeA)) * vMask * 0.28;

  vec3 deepCrimson = vec3(0.76, 0.10, 0.18);
  vec3 hotAmber = vec3(1.16, 0.58, 0.18);
  vec3 coolRim = vec3(0.55, 0.18, 0.28);

  vec3 col = deepCrimson * emberHalo * surge;
  col += mix(deepCrimson, hotAmber, smoothstep(0.35, 0.92, veinCore * surge * 0.78)) * veinCore * surge;
  col += coolRim * fresnel * 0.48;

  float alpha = clamp((veinCore * 0.85 + emberHalo * 0.55) * (0.65 + uPulse * 0.35) + fresnel * 0.34, 0.0, 0.92);
  if (alpha < 0.015) discard;
  gl_FragColor = vec4(col, alpha);
}`,Ne=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ct=`
uniform float uTime;
uniform float uSeed;
varying vec2 vUv;

float hash2(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x + 1e-5);
  float safeR = max(0.06, r);
  float swirlA = ang + log(safeR) * 3.6 - uTime * 1.65 + uSeed;
  float swirlB = ang - log(safeR) * 2.4 + uTime * 1.15 - uSeed * 0.7;

  float armA = pow(max(1e-4, 0.5 + 0.5 * sin(swirlA * 3.0)), 2.8);
  float armB = pow(max(1e-4, 0.5 + 0.5 * sin(swirlB * 5.0)), 3.4);
  float smoke = noise2(vec2(cos(swirlA), sin(swirlA)) * 2.6 + vec2(r * 3.5, -uTime * 0.6));

  float radialMask = 1.0 - smoothstep(0.56, 0.96, r);
  float centerAbyss = 1.0 - smoothstep(0.0, 0.42, r);
  float outerVortex = smoothstep(0.14, 0.62, r) * (1.0 - smoothstep(0.68, 0.95, r));

  vec3 inkVoid = vec3(0.022, 0.032, 0.055);
  vec3 slateMist = vec3(0.08, 0.11, 0.16);
  vec3 crimsonVein = vec3(0.66, 0.09, 0.18);
  vec3 amberSpark = vec3(0.95, 0.48, 0.18);

  vec3 col = mix(slateMist, inkVoid, clamp(centerAbyss + (1.0 - smoke) * 0.45, 0.0, 1.0));
  float wisps = clamp(armA * 0.75 + armB * 0.48, 0.0, 1.0) * outerVortex * (0.45 + 0.55 * smoke);
  col = mix(col, crimsonVein, wisps * 0.85);
  col += amberSpark * pow(max(1e-4, wisps), 2.4) * 0.55;

  float alpha = radialMask * (0.88 - (1.0 - smoke) * 0.18 * smoothstep(0.45, 0.9, r));
  if (alpha < 0.015) discard;
  gl_FragColor = vec4(col, alpha);
}`,Tt=`
uniform float uTime;
uniform float uPulse;
uniform float uSeed;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x + 1e-5);
  float aOuter = ang + uTime * 0.45 + uSeed;
  float aInner = ang - uTime * 0.85 - uSeed;

  // Outer Fresnel-like ember rim
  float outerRim = 1.0 - smoothstep(0.0, 0.042, abs(r - 0.84));
  float outerGlow = exp(-pow(max(1e-4, abs(r - 0.84) * 9.5), 2.0)) * 0.42;

  // Segmented arcane arc glyphs hugging r ~ 0.72
  float arcSeg = step(0.18, fract(aOuter * 6.0 / 6.2831853)) * step(fract(aOuter * 6.0 / 6.2831853), 0.86);
  float arcBand = (1.0 - smoothstep(0.0, 0.022, abs(r - 0.72))) * arcSeg;

  // Crisp inner rune notches & dashed ring at r ~ 0.56
  float glyphWave = 0.5 + 0.5 * sin(aInner * 18.0);
  float innerTicks = pow(max(1e-4, glyphWave), 5.0) * (1.0 - smoothstep(0.0, 0.045, abs(r - 0.58)));
  float innerHair = 1.0 - smoothstep(0.0, 0.014, abs(r - 0.49));

  // 4 warm amber cardinal diamond nodes
  float cardWave = 0.5 + 0.5 * cos(aOuter * 4.0);
  float nodes = pow(max(1e-4, cardWave), 16.0) * (1.0 - smoothstep(0.0, 0.065, abs(r - 0.78)));

  // Soft rising spiral shimmer inside ring
  float innerSpiral = pow(max(1e-4, 0.5 + 0.5 * sin(ang * 4.0 + r * 9.0 - uTime * 2.8)), 4.0)
    * smoothstep(0.16, 0.48, r) * (1.0 - smoothstep(0.62, 0.86, r)) * 0.36;

  float beat = 0.78 + 0.22 * sin(uTime * 4.2 + uSeed) + uPulse * 0.25;
  float edgeFade = 1.0 - smoothstep(0.90, 1.0, r);

  vec3 crimson = vec3(0.88, 0.18, 0.28);
  vec3 ember = vec3(1.12, 0.62, 0.22);
  vec3 paleGold = vec3(1.20, 0.96, 0.62);

  float lines = clamp(outerRim * 0.85 + arcBand * 0.92 + innerTicks * 0.78 + innerHair * 0.52, 0.0, 1.15);
  vec3 col = crimson * (outerGlow + innerSpiral + lines * 0.65);
  col += ember * clamp(outerRim * 0.48 + arcBand * 0.42 + innerTicks * 0.35, 0.0, 1.0);
  col += paleGold * nodes * 0.95;

  float alpha = clamp((lines * 0.78 + outerGlow + innerSpiral + nodes * 0.92) * beat * edgeFade * 0.82, 0.0, 0.92);
  if (alpha < 0.012) discard;
  gl_FragColor = vec4(col, alpha);
}`;function Me(i){i.traverse(e=>{const t=e;if(!t.isMesh||t.userData.isVfx)return;const s=Array.isArray(t.material)?t.material:[t.material];for(const o of s)o&&(o instanceof Z&&!o.map?o.color.r>.94&&o.color.g>.94&&o.color.b>.94&&o.color.setRGB(.84,.89,.93):o instanceof Je&&!o.map&&o.color.r>.92&&o.color.g>.91&&o.color.b>.89&&o.color.multiply(new me(.84,.9,.95)))})}function Wt(i,e){const t=new W,s=[];let o=t,a=[];if(e!=null&&e.tanjiro){const c=pe(e.tanjiro,{tex:i,outlineThickness:.0045,trackFlashMats:s});o=c,a=c.userData.animations??[],Me(c),t.add(c)}const n=new ve(t),r=new fe(o,a),d=new ge(o),l=n.bone("WeaponBone")??t,{mesh:m,mat:p}=At();l.add(m);const u=new R(0,.14,0),v=new R(0,.88,0),h=new te(t,l,u,v,"water",20);return{root:t,skel:n,anim:r,springs:d,bladeTrail:h,swordPivot:l,bladeGlow:m,bladeGlowMat:p,swordTipLocal:v,swordBaseLocal:u,hitFlashMats:s}}function Vt(i,e){if(i.anim.hasClips()){const h=i.anim.resolveDt(e.time,e.dt),c=Math.min(1,Math.max(0,e.speed));if(i.springs.preMixer(),e.snap){const S=e.comboChain&&i.anim.has("combo_chain")?"combo_chain":e.victoryPose?"victory":e.attackKind!=="none"?e.attackKind:e.dashT>0?"dash":e.hurtT>0?"hurt":e.parrying?"parry":e.titleShowcase||c<.08?"idle":e.sprinting?"run":"walk";i.anim.snapLoop(S,e.time,h)}else if(e.comboChain&&i.anim.has("combo_chain"))i.anim.playLoop("combo_chain",h,.12,1,e.time);else if(e.victoryPose)i.anim.playLoop("victory",h,.2,1,e.time);else if(e.attackKind!=="none")e.playgroundLoop?i.anim.playLoop(e.attackKind,h,.12,1,e.time):i.anim.playPhase(e.attackKind,e.attackT,h,.055,e.attackDuration);else if(e.dashT>0)e.playgroundLoop?i.anim.playLoop("dash",h,.1,1,e.time):i.anim.playPhase("dash",e.dashT,h,.05,e.dashDuration??.28);else if(e.hurtT>0)e.playgroundLoop?i.anim.playLoop("hurt",h,.1,1,e.time):i.anim.playPhase("hurt",1-Math.min(1,e.hurtT),h,.05,.32);else if(e.parrying)i.anim.playLoop("parry",h,.08,1,e.time);else if(e.playgroundLoop)e.titleShowcase||c<.08?i.anim.playLoop("idle",h,.16,1,e.time):e.sprinting?i.anim.playLoop("run",h,.12,1,e.time):i.anim.playLoop("walk",h,.14,1,e.time);else if(e.titleShowcase)i.anim.playLoop("idle",h,.16,1,e.time);else{const S=e.sprinting?Math.max(.55,c):Math.min(.5,c);i.anim.playLocomotion({idleClip:"idle",walkClip:"walk",runClip:"run",speed:S,dt:h,fadeSec:.14})}i.springs.postMixer(h,e.time,e.motion);const f=i.bladeGlowMat.uniforms.uOpacity.value;let M=0;e.bladeElement==="water"?(i.bladeGlowMat.uniforms.uColor.value.setHex(3723519),i.bladeTrail.setStyle("water"),M=.44):e.bladeElement==="sun"?(i.bladeGlowMat.uniforms.uColor.value.setHex(16742938),i.bladeTrail.setStyle("sun"),M=.62):e.bladeElement==="surge"&&(i.bladeGlowMat.uniforms.uColor.value.setHex(16764992),i.bladeTrail.setStyle("surge"),M=.68);const k=f+(M-f)*Math.min(1,h*14);i.bladeGlowMat.uniforms.uOpacity.value=k,i.bladeGlowMat.uniforms.uTime.value=e.time,i.bladeGlow.visible=k>.02;const w=e.attackKind!=="none"||!!e.comboChain||e.dashT>0,x=e.bladeElement==="sun"||e.bladeElement==="surge"?.96:.84;i.bladeTrail.update(h,e.time,w,x);return}const t=i.skel;t.reset();const s=Math.min(1,Math.max(0,e.speed)),o=e.sprinting?11.4:7.8,a=e.time*o,n=Math.sin(a)*s,r=Math.abs(Math.cos(a))*s,d=.44,l=-.44,m=e.sprinting?.36*s:.1*s,p=e.airY+(e.sprinting?r*.075-.04*s:r*.03);t.offset("Pelvis",0,p,0),t.pose("Pelvis",0,0,0),t.pose("Spine",m*.55,Math.sin(a)*.07*s,0),t.pose("Chest",m*.45,Math.sin(a)*.06*s,0),t.pose("Neck",-m*.35,0,0),t.pose("Head",-m*.45,0,0);const u=e.sprinting?.85:.5;t.pose("Thigh.L",-n*u,0,0),t.pose("Thigh.R",n*u,0,0),t.pose("Shin.L",Math.max(0,n)*(e.sprinting?1.05:.58)+.06,0,0),t.pose("Shin.R",Math.max(0,-n)*(e.sprinting?1.05:.58)+.06,0,0),t.pose("Foot.L",-Math.max(0,n)*.28,0,0),t.pose("Foot.R",-Math.max(0,-n)*.28,0,0),t.pose("UpperArm.L",n*.65+(e.sprinting?.35:-.08),0,l+.08),t.pose("Forearm.L",e.sprinting?-.95*s:-.35,0,0),t.pose("UpperArm.R",-.26-n*.22,.18,d-.1),t.pose("Forearm.R",-.52,-.14,0),t.pose("Hand.R",.12,.1,.06),t.pose("WeaponBone",.06,.08,0);const v=Math.sin(e.time*13)*.06*s;if(t.pose("HaoriBack1",.12+(e.sprinting?.58*s:.22*s)+v,0,0),t.pose("ScabbardBone",(e.sprinting?.16*s:.04*s)+n*.05,0,0),e.titleShowcase||s<.08&&e.attackKind==="none"){const h=Math.sin(e.time*2.4);t.offset("Pelvis",0,e.airY+h*.012,0),t.pose("Spine",.04+h*.018,-.18,0),t.pose("Chest",.04+h*.014,-.14,0),t.pose("Head",-.04,.28,0),t.pose("Thigh.R",-.14,.06,.03),t.pose("Shin.R",.2,0,0),t.pose("Thigh.L",.14,-.06,-.03),t.pose("Shin.L",.14,0,0),t.pose("UpperArm.R",.16,-.22,d-.14),t.pose("Forearm.R",-.36,-.1,.08),t.pose("WeaponBone",.42,-.26,-.12),t.pose("UpperArm.L",-.14,-.22,l+.08),t.pose("Forearm.L",-.42,.18,0),t.pose("HaoriBack",.12+Math.sin(e.time*3.1)*.04,0,0)}if(e.victoryPose){const h=Math.sin(e.time*2);t.offset("Pelvis",0,h*.01,0),t.pose("Spine",.04,.14,0),t.pose("Chest",.03,.1,0),t.pose("Head",-.06,-.2,0),t.pose("UpperArm.R",-.18,.15,d-.18),t.pose("Forearm.R",-.36,0,0),t.pose("WeaponBone",.22,.1,0),t.pose("UpperArm.L",-.1,-.12,l+.08),t.pose("Forearm.L",-.24,0,0)}if(e.dashT>0){const h=Math.sin(e.dashT*Math.PI);t.pose("Spine",.28*h,-.2*h,0),t.pose("Chest",.22*h,-.16*h,0),t.pose("UpperArm.R",-.78,-.45,d-.15),t.pose("Forearm.R",-.82,0,0),t.pose("WeaponBone",.12,-.65,.35),t.pose("HaoriBack",.78*h,0,0)}else e.parrying&&(t.pose("Spine",.08,-.24,0),t.pose("Chest",.06,-.18,0),t.pose("Head",-.06,.32,0),t.pose("UpperArm.R",-1.08,.58,d-.28),t.pose("Forearm.R",-.88,.18,.24),t.pose("WeaponBone",-.25,-.72,.85),t.pose("UpperArm.L",-.92,-.42,l+.22),t.pose("Forearm.L",-.85,0,0));if(e.attackKind!=="none"){const h=Math.min(1,Math.max(0,e.attackT)),c=h<.35?h/.35:1-Math.pow(1-h,3);if(t.pose("HaoriBack",.68,0,0),e.attackKind==="combo1"){const f=U.lerp(-1.05,1.18,c);t.pose("Spine",.14,f*.5,0),t.pose("Chest",.14,f*.5,-.1),t.pose("UpperArm.R",-1.02,f*.45+.28,-.45),t.pose("Forearm.R",-.26,0,0),t.pose("WeaponBone",.08,-.18,.35)}else if(e.attackKind==="combo2"){const f=U.lerp(1.15,-1.15,c);t.pose("Spine",.12,f*.5,0),t.pose("Chest",.12,f*.5,.12),t.pose("UpperArm.R",-1.28+c*.38,f*.45,-.2),t.pose("Forearm.R",-.22,0,0),t.pose("WeaponBone",-.12,.18,-.28)}else if(e.attackKind==="combo3")t.pose("Pelvis",0,c*Math.PI*2,0),t.pose("Spine",.16,.14,-.1),t.pose("Chest",.16,.12,-.1),t.pose("UpperArm.R",-1.05,.35,-.68),t.pose("Forearm.R",-.18,0,0),t.pose("WeaponBone",.08,-.28,.2);else if(e.attackKind==="combo4"){const f=U.lerp(-2.35,.85,c);t.offset("Pelvis",0,e.airY+Math.sin(h*Math.PI)*.82,0),t.pose("Spine",.18*c,.06,0),t.pose("Chest",.16*c,.06,0),t.pose("UpperArm.R",f,.16,.15),t.pose("Forearm.R",-.22,0,0),t.pose("UpperArm.L",f*.78,-.22,-.18),t.pose("WeaponBone",.16,0,0)}else e.attackKind==="water_wheel"?(t.offset("Pelvis",0,e.airY+Math.sin(h*Math.PI)*1.42,0),t.pose("Pelvis",h*Math.PI*2,0,0),t.pose("UpperArm.R",-1.52,.12,.1),t.pose("Forearm.R",-.15,0,0),t.pose("WeaponBone",.12,0,0)):e.attackKind==="hinokami"?(t.offset("Pelvis",0,e.airY+Math.sin(h*Math.PI)*1.6,0),t.pose("Pelvis",0,h*Math.PI*4,0),t.pose("Spine",.2,0,-.12),t.pose("Chest",.18,0,-.12),t.pose("UpperArm.R",-1.02,.35,-.74),t.pose("Forearm.R",-.14,0,0),t.pose("WeaponBone",.08,-.22,.2)):e.attackKind==="dragon_halo"&&(t.offset("Pelvis",0,e.airY+Math.sin(h*Math.PI)*1.8,0),t.pose("Pelvis",0,h*Math.PI*6,0),t.pose("Spine",.24,0,0),t.pose("Chest",.2,0,0),t.pose("UpperArm.R",-1.25,-.15,-.68),t.pose("UpperArm.L",-1.15,.35,.55),t.pose("WeaponBone",.15,-.2,0))}e.hurtT>0&&(t.pose("Spine",-.24*e.hurtT,0,0),t.pose("Chest",-.22*e.hurtT,0,0),t.pose("Head",-.24*e.hurtT,0,0)),e.bladeElement==="water"?(i.bladeGlowMat.uniforms.uColor.value.setHex(3723519),i.bladeGlowMat.uniforms.uOpacity.value=.48):e.bladeElement==="sun"?(i.bladeGlowMat.uniforms.uColor.value.setHex(16742938),i.bladeGlowMat.uniforms.uOpacity.value=.65):e.bladeElement==="surge"?(i.bladeGlowMat.uniforms.uColor.value.setHex(16764992),i.bladeGlowMat.uniforms.uOpacity.value=.72):i.bladeGlowMat.uniforms.uOpacity.value=Math.max(0,i.bladeGlowMat.uniforms.uOpacity.value-.12),i.bladeGlowMat.uniforms.uTime.value=e.time,i.bladeGlow.visible=i.bladeGlowMat.uniforms.uOpacity.value>.02}function zt(i,e){const t=new W;let s=t,o=[];if(e!=null&&e.nezuko){const S=pe(e.nezuko,{tex:i,outlineThickness:.0048});s=S,o=S.userData.animations??[],Me(S),t.add(S)}const a=new ve(t),n=new fe(s,o),r=new ge(s),d=a.bone("Hand.L")??a.bone("Forearm.L")??t,l=a.bone("Hand.R")??a.bone("Forearm.R")??t,m=a.bone("Foot.R")??a.bone("Shin.R")??t,{mesh:p,mat:u}=Pe(.085,.24);p.position.set(0,.03,0),u.fog=!1,u.uniforms.uCoreColor.value.setRGB(1.06,.84,.92),u.uniforms.uOuterColor.value.setRGB(1,.024,.246),d.add(p);const{mesh:v,mat:h}=Pe(.085,.24);v.position.set(0,.03,0),h.fog=!1,h.uniforms.uCoreColor.value.setRGB(1.06,.84,.92),h.uniforms.uOuterColor.value.setRGB(1,.024,.246),l.add(v);const{mesh:c,mat:f}=Pe(.11,.34);c.position.set(0,.02,0),f.fog=!1,f.uniforms.uCoreColor.value.setRGB(1.08,.94,.99),f.uniforms.uOuterColor.value.setRGB(1,.024,.246),m.add(c);const M=new te(t,m,new R(0,-.1,-.02),new R(0,.28,.14),"pink",20),k=new te(t,d,new R(0,-.04,0),new R(0,.18,0),"pink",15),w=new te(t,l,new R(0,-.04,0),new R(0,.18,0),"pink",15),x=new xt(t,a,s!==t?s:void 0);return{root:t,skel:a,anim:n,springs:r,kickTrail:M,handTrailL:k,handTrailR:w,kickFlame:c,handFlameL:p,handFlameR:v,vfx:x}}function Nt(i,e){if(i.anim.hasClips()){const u=i.anim.resolveDt(e.time,e.dt),v=Math.min(1,Math.max(0,e.speed));if(i.springs.preMixer(),e.snap){const G=e.dodge&&i.anim.has("dodge")?"dodge":e.attackKind!=="none"?e.attackKind:e.titleShowcase||v<.08?"idle":"run";i.anim.snapLoop(G,e.time,u)}else e.dodge&&i.anim.has("dodge")?!e.playgroundLoop&&e.dodgeT!==void 0?i.anim.playPhase("dodge",e.dodgeT,u,.06,.56):i.anim.playLoop("dodge",u,.1,1,e.time):e.attackKind!=="none"?e.playgroundLoop?i.anim.playLoop(e.attackKind,u,.12,1,e.time):i.anim.playPhase(e.attackKind,e.attackT,u,.06,e.attackDuration):e.playgroundLoop||e.titleShowcase?e.titleShowcase||v<.08?i.anim.playLoop("idle",u,.16,1,e.time):i.anim.playLoop("run",u,.12,1,e.time):i.anim.playLocomotion({idleClip:"idle",runClip:"run",speed:v,dt:u,fadeSec:.14});i.springs.postMixer(u,e.time,e.motion);const h=i.kickFlame.material,c=i.handFlameL.material,f=i.handFlameR.material;h.uniforms.uTime.value=e.time,c.uniforms.uTime.value=e.time,f.uniforms.uTime.value=e.time;const M=e.playgroundLoop||e.snap?i.anim.normalizedTime():Math.min(1,Math.max(0,e.attackT)),k=e.playgroundLoop||e.snap?i.anim.normalizedTime():Math.min(1,Math.max(0,e.dodgeT??0));let w=0,x=0,S=0;if(e.attackKind==="kick"){const G=Math.max(0,Math.sin(U.clamp((M-.22)/.5,0,1)*Math.PI));w=.88*G,i.kickFlame.scale.setScalar(.75+G*.6)}else if(e.attackKind==="blood_burst"){const G=Math.max(0,Math.sin(U.clamp((M-.16)/.36,0,1)*Math.PI)),B=Math.max(0,Math.sin(U.clamp((M-.34)/.38,0,1)*Math.PI));S=Math.min(.92,G*.78+B*.88),x=Math.min(.88,G*.32+B*.86),i.handFlameL.scale.setScalar(.76+B*.68),i.handFlameR.scale.setScalar(.82+Math.max(G*.55,B*.72))}h.uniforms.uOpacity.value=w,c.uniforms.uOpacity.value=x,f.uniforms.uOpacity.value=S,i.kickFlame.visible=w>.02,i.handFlameL.visible=x>.02,i.handFlameR.visible=S>.02;const C=e.attackKind==="kick"&&M>=.22&&M<=.72,O=e.attackKind==="blood_burst"&&M>=.16&&M<=.56;i.kickTrail.update(u,e.time,C,.94),i.handTrailL.update(u,e.time,O,.84),i.handTrailR.update(u,e.time,O,.92),i.vfx.update({time:e.time,dt:u,speed:v,attackKind:e.attackKind,attackT:M,dodge:!!e.dodge,dodgeT:k,titleShowcase:!!e.titleShowcase,playgroundLoop:!!e.playgroundLoop,snap:!!e.snap});return}const t=i.skel;t.reset();const s=Math.min(1,Math.max(0,e.speed)),o=e.time*11.2,a=Math.sin(o)*s,n=.48,r=-.48;t.offset("Pelvis",0,e.airY+Math.abs(Math.cos(o))*.055*s,0),t.pose("Spine",.16*s,0,0),t.pose("Chest",.16*s,0,0),t.pose("Head",-.2*s,0,0),t.pose("Thigh.L",-a*.78,0,0),t.pose("Thigh.R",a*.78,0,0),t.pose("Shin.L",Math.max(0,a)*.88+.06,0,0),t.pose("Shin.R",Math.max(0,-a)*.88+.06,0,0),t.pose("UpperArm.L",a*.65+.22*s,0,r+.08),t.pose("Forearm.L",-.28-.32*s,0,0),t.pose("UpperArm.R",-a*.65+.22*s,0,n-.08),t.pose("Forearm.R",-.28-.32*s,0,0);const d=Math.sin(e.time*4.5);if(t.pose("Hair1",.08+.32*s+d*.04,0,0),t.pose("Hair2",.06+.26*s+Math.sin(e.time*4.5-.9)*.06,0,0),t.pose("Hair3",.05+.2*s+Math.sin(e.time*4.5-1.8)*.08,0,0),e.titleShowcase||s<.08&&e.attackKind==="none"){const u=Math.sin(e.time*2.6+.8);t.offset("Pelvis",0,e.airY+u*.01,0),t.pose("Spine",.03,.14,0),t.pose("Head",-.02+u*.02,-.18,.05),t.pose("UpperArm.L",-.18,-.16,r+.04),t.pose("Forearm.L",-.42,0,0),t.pose("UpperArm.R",-.14,.14,n-.04),t.pose("Forearm.R",-.36,0,0)}const l=i.kickFlame.material,m=i.handFlameL.material,p=i.handFlameR.material;if(l.uniforms.uOpacity.value=0,m.uniforms.uOpacity.value=0,p.uniforms.uOpacity.value=0,l.uniforms.uTime.value=e.time,m.uniforms.uTime.value=e.time,p.uniforms.uTime.value=e.time,i.kickFlame.visible=!1,i.handFlameL.visible=!1,i.handFlameR.visible=!1,e.attackKind==="kick"){const u=Math.min(1,e.attackT),v=Math.sin(u*Math.PI);t.offset("Pelvis",0,e.airY+v*1.1,0),t.pose("Pelvis",0,u*Math.PI*2,0),t.pose("Spine",-.22*v,0,.2*v),t.pose("Chest",-.16*v,0,.12*v),t.pose("Thigh.R",-1.48*v,0,.32*v),t.pose("Shin.R",.12,0,0),t.pose("Thigh.L",.52*v,0,0),t.pose("Hair1",.48,0,0),t.pose("Hair2",.42,0,0),l.uniforms.uOpacity.value=.85*v,i.kickFlame.visible=v>.03,i.kickFlame.scale.setScalar(.75+v*.55)}else if(e.attackKind==="blood_burst"){const u=Math.min(1,e.attackT),v=Math.sin(u*Math.PI);t.pose("Spine",.16*v,0,0),t.pose("UpperArm.L",-1.25*v,-.28,r*(1-v*.7)),t.pose("UpperArm.R",-1.25*v,.28,n*(1-v*.7)),t.pose("Hair1",.38,0,0),t.pose("Hair2",.32,0,0),m.uniforms.uOpacity.value=.88*v,p.uniforms.uOpacity.value=.88*v,i.handFlameL.visible=v>.03,i.handFlameR.visible=v>.03;const h=.8+v*.6;i.handFlameL.scale.setScalar(h),i.handFlameR.scale.setScalar(h)}i.vfx.update({time:e.time,dt:e.dt??1/60,speed:s,attackKind:e.attackKind,attackT:Math.min(1,Math.max(0,e.attackT)),dodge:!!e.dodge,dodgeT:Math.min(1,Math.max(0,e.dodgeT??0)),titleShowcase:!!e.titleShowcase,playgroundLoop:!!e.playgroundLoop,snap:!!e.snap})}function Et(i,e,t){const s=new W,o=[],a=e==="stalker";let n=s,r=[];if(t!=null&&t.lesserDemon){const c=pe(t.lesserDemon,{tex:i,outlineThickness:.0052,trackFlashMats:o});if(a)for(const f of o)f.color.setHex(12370146);n=c,r=c.userData.animations??[],Me(c),s.add(c)}s.scale.setScalar(a?1.16:.98);const d=new ve(s),l=new fe(n,r),m=new ge(n),p=d.bone("Hand.L")??d.bone("Forearm.L")??s,u=d.bone("Hand.R")??d.bone("Forearm.R")??s,v=new te(s,p,new R(0,-.02,0),new R(0,.24,0),"indigo",14),h=new te(s,u,new R(0,-.02,0),new R(0,.24,0),"indigo",14);return{root:s,skel:d,anim:l,springs:m,clawTrailL:v,clawTrailR:h,flashMats:o,variant:e}}function Ht(i,e){if(i.anim.hasClips()){const r=i.anim.resolveDt(e.time,e.dt);i.springs.preMixer(),e.snap?i.anim.snapLoop(e.state,e.time+e.phaseOffset*.37,r):e.state==="idle"||e.state==="chase"?e.playgroundLoop||e.moveSpeed===void 0?i.anim.playLoop(e.state,r,.14,1,e.time+e.phaseOffset*.37):i.anim.playLocomotion({idleClip:"idle",runClip:"chase",speed:e.state==="chase"?e.moveSpeed:0,dt:r,fadeSec:.14,phaseOffset:e.phaseOffset*.37}):e.playgroundLoop||e.stateT===void 0?i.anim.playLoop(e.state,r,.1,1,e.time):i.anim.playPhase(e.state,e.stateT,r,.06,e.stateDuration),i.springs.postMixer(r,e.time,e.motion);const d=e.state==="attack";i.clawTrailL.update(r,e.time,d,.78),i.clawTrailR.update(r,e.time,d,.78);return}const t=i.skel;t.reset();const s=.45,o=-.45;if(e.state==="stagger"){t.pose("Spine",-.22,0,0),t.pose("Chest",-.18,0,0),t.pose("Head",-.24,0,0),t.pose("UpperArm.L",-.42,0,o+.25),t.pose("UpperArm.R",-.42,0,s-.25);return}if(e.state==="windup"){t.pose("Spine",.14,0,0),t.pose("Chest",.1,0,0),t.pose("Head",-.22,0,0),t.pose("UpperArm.L",-1.85,-.24,o*.3),t.pose("Forearm.L",-.55,0,0),t.pose("UpperArm.R",-1.85,.24,s*.3),t.pose("Forearm.R",-.55,0,0);return}if(e.state==="attack"){t.pose("Spine",.28,0,0),t.pose("Chest",.26,0,0),t.pose("Head",-.32,0,0),t.pose("UpperArm.L",.32,.22,o+.14),t.pose("Forearm.L",-.35,0,0),t.pose("UpperArm.R",.32,-.22,s-.14),t.pose("Forearm.R",-.35,0,0);return}const a=e.time*10.5+e.phaseOffset,n=Math.sin(a);t.offset("Pelvis",0,Math.abs(Math.cos(a))*.055,0),t.pose("Spine",.24,n*.1,0),t.pose("Chest",.22,n*.08,0),t.pose("Head",-.36,-n*.08,0),t.pose("Thigh.L",-n*.72,0,0),t.pose("Thigh.R",n*.72,0,0),t.pose("Shin.L",Math.max(0,n)*.72+.18,0,0),t.pose("Shin.R",Math.max(0,-n)*.72+.18,0,0),t.pose("UpperArm.L",n*.58-.42,0,o+.1),t.pose("Forearm.L",-.55,0,0),t.pose("UpperArm.R",-n*.58-.42,0,s-.1),t.pose("Forearm.R",-.55,0,0)}function Kt(i,e){const t=new W,s=[],o=new Z({color:14690374,transparent:!0,opacity:.78,blending:z,depthWrite:!1});let a=t,n=[];if(e!=null&&e.bossKurotsuki){const v=pe(e.bossKurotsuki,{tex:i,outlineThickness:.0085,trackFlashMats:s,materialOverrides:{blood_glow:o}});a=v,n=v.userData.animations??[],Me(v),t.add(v)}const r=new ve(t),d=new fe(a,n),l=new ge(a),m=r.bone("WeaponBone")??r.bone("Hand.R")??t,p=new te(t,m,new R(0,.22,0),new R(0,1.56,0),"crimson",22),u=new P(new $e(1.62,.06,8,32),new Z({color:14230078,transparent:!0,opacity:0,blending:z,depthWrite:!1}));return u.rotation.x=Math.PI*.5,u.position.y=.12,u.userData.isVfx=!0,u.userData.noOutline=!0,t.add(u),{root:t,skel:r,anim:d,springs:l,odachiTrail:p,cleaverEdgeMat:o,enrageAura:u,flashMats:s}}function jt(i,e){if(i.anim.hasClips()){const n=i.anim.resolveDt(e.time,e.dt);if(i.springs.preMixer(),e.snap){const r=e.staggered?"stagger":e.move!=="none"?e.move:e.moving?"stalk":"idle";i.anim.snapLoop(r,e.time,n)}else e.staggered?i.anim.playLoop("stagger",n,.1,1,e.time):e.move!=="none"?e.playgroundLoop?i.anim.playLoop(e.move,n,.14,1,e.time):i.anim.playPhase(e.move,e.moveT,n,.07,e.moveDuration):e.playgroundLoop||e.moveSpeed===void 0?e.moving?i.anim.playLoop("stalk",n,.16,1,e.time):i.anim.playLoop("idle",n,.18,1,e.time):i.anim.playLocomotion({idleClip:"idle",runClip:"stalk",speed:e.moving?e.moveSpeed:0,dt:n,fadeSec:.18});i.springs.postMixer(n,e.time,e.motion),i.odachiTrail.update(n,e.time,e.move!=="none",.94);return}const t=i.skel;t.reset();const s=.44,o=-.44;if(e.staggered){t.pose("Spine",-.18+Math.sin(e.time*24)*.04,0,0),t.pose("Chest",-.16,0,0),t.pose("Head",-.22,0,0),t.pose("UpperArm.R",.24,0,s-.2),t.pose("UpperArm.L",.2,0,o+.2);return}if(e.move==="none"){const n=e.moving?Math.sin(e.time*6.5):0;t.offset("Pelvis",0,Math.abs(Math.cos(e.time*6.5))*(e.moving?.06:.015),0),t.pose("Spine",.06,-.14,0),t.pose("Chest",.05,-.12,0),t.pose("Head",-.05,.22,0),t.pose("Thigh.L",-n*.54,0,0),t.pose("Thigh.R",n*.54,0,0),t.pose("Shin.L",Math.max(0,n)*.55+.08,0,0),t.pose("Shin.R",Math.max(0,-n)*.55+.08,0,0),t.pose("UpperArm.R",.14,-.18,s-.14),t.pose("Forearm.R",-.34,0,0),t.pose("WeaponBone",.34,-.18,-.08),t.pose("UpperArm.L",-.12,-.16,o+.08),t.pose("Forearm.L",-.36,0,0);return}const a=Math.min(1,Math.max(0,e.moveT));if(e.move==="cleave")if(a<.45){const n=a/.45,r=U.lerp(0,-1.05,n);t.pose("Spine",.08,r*.5,0),t.pose("Chest",.08,r*.5,0),t.pose("UpperArm.R",-1.25,.55,-.48),t.pose("Forearm.R",-.35,0,0),t.pose("UpperArm.L",-.25,-.25,o+.1)}else{const n=(a-.45)/.55,r=U.lerp(-1.05,1.25,n);t.pose("Spine",.12,r*.5,0),t.pose("Chest",.12,r*.5,0),t.pose("UpperArm.R",-1.02,-.68,-.68),t.pose("Forearm.R",-.2,0,0),t.pose("UpperArm.L",.22,-.18,o+.1)}else if(e.move==="dash_strike")a<.32?(t.pose("Spine",.24,-.28,0),t.pose("Chest",.24,-.28,0),t.pose("UpperArm.R",-.82,.48,-.25),t.pose("UpperArm.L",.35,0,o)):(t.pose("Spine",.22,.35,0),t.pose("Chest",.22,.42,0),t.pose("UpperArm.R",-1.06,-.58,-.72),t.pose("Forearm.R",-.22,0,0),t.pose("UpperArm.L",.42,0,o));else if(e.move==="shockwave")if(a<.5){const n=Math.sin(a/.5*Math.PI)*2.15;t.offset("Pelvis",0,n,0),t.pose("Spine",-.15,0,0),t.pose("UpperArm.R",-2.25,0,.16),t.pose("Forearm.R",-.25,0,0),t.pose("UpperArm.L",-1.65,0,-.16),t.pose("Thigh.L",-.52,0,0),t.pose("Shin.L",.72,0,0)}else t.pose("Spine",.28,0,0),t.pose("Chest",.24,0,0),t.pose("UpperArm.R",.68,0,.12),t.pose("Forearm.R",-.22,0,0),t.pose("UpperArm.L",.32,0,o);else e.move==="blood_waves"&&(t.pose("Spine",.12,Math.sin(a*Math.PI)*.42,0),t.pose("Chest",.12,Math.sin(a*Math.PI)*.52,0),t.pose("UpperArm.R",-1.16,-Math.sin(a*Math.PI)*1.15,-.62),t.pose("Forearm.R",-.24,0,0),t.pose("UpperArm.L",-.25,0,o+.12))}function Yt(i,e){const t=new W,s=Fe({map:i.cocoonSurface,color:12751516,emissive:4983062,emissiveIntensity:.3,rimColor:13191774,rimStrength:.56,rimPower:2.3,shadowLift:.14}),o=Fe({color:1449256,emissive:3344146,emissiveIntensity:.24,rimColor:8825026,rimStrength:.54,rimPower:2.1,shadowLift:.14});let a;const n=[];if(e!=null&&e.crimsonCocoon){const c=e.crimsonCocoon.getObjectByName("shell"),f=c?be(c,{tex:i,materialOverrides:{cocoon_core:s}}):[],M=f.find(x=>x.matName==="cocoon_core")??f[0];if(M){a=new P(M.geometry,s),a.castShadow=!0,a.receiveShadow=!0,oe(a,.048,461586),a.userData.noOutline=!0,t.add(a);for(const x of f){if(x===M)continue;const S=new P(x.geometry,x.material);S.castShadow=!0,x.skipOutline||oe(S,.036,461586),S.userData.noOutline=!0,t.add(S)}}else a=new P(new Le(2.6,2),s),a.position.y=3.2,t.add(a);const k={tex:i,materialOverrides:{cocoon_tendril:o}},w=e.crimsonCocoon.getObjectByName("tendrils");if(w){const x=new W,S=be(w,k);for(const C of S){const O=new P(C.geometry,o);O.castShadow=!0,O.receiveShadow=!0,oe(O,.028,461586),O.userData.noOutline=!0,x.add(O)}t.add(x)}for(let x=0;x<8;x++){const S=e.crimsonCocoon.getObjectByName(`tendril_${x}`);if(!S)continue;const C=new W,O=be(S,k);for(const G of O){const B=new P(G.geometry,o);B.castShadow=!0,oe(B,.026,461586),B.userData.noOutline=!0,C.add(B)}t.add(C),n.push(C)}}else{const c=new Le(2.65,2);c.scale(1,1.38,1),a=new P(c,s),a.position.y=3.2,a.castShadow=!0,oe(a,.052,461586),t.add(a)}const r=new F({uniforms:{uTime:{value:0},uPulse:{value:0}},vertexShader:Lt,fragmentShader:Ft,transparent:!0,blending:z,depthWrite:!1}),d=new P(a.geometry,r);if(d.userData.isVfx=!0,d.userData.noOutline=!0,d.renderOrder=3,a.add(d),n.length<6)for(let f=0;f<6;f++){const M=f/6*Math.PI*2+.25,k=new W,w=f%2===0?.35:0,x=new Qe([new R(Math.cos(M)*2.75,1.35+w,Math.sin(M)*2.75),new R(Math.cos(M+.22)*3.25,2.85+w,Math.sin(M+.22)*3.25),new R(Math.cos(M+.42)*2.88,4.55+w,Math.sin(M+.42)*2.88),new R(Math.cos(M+.56)*1.92,6.05+w,Math.sin(M+.56)*1.92)]),S=new Ze(x,14,.095,6,!1),C=S.getAttribute("position");for(let G=0;G<C.count;G++){const J=Math.floor(G/7)/14,K=x.getPoint(Math.min(1,J)),Q=1-J*.82;C.setXYZ(G,K.x+(C.getX(G)-K.x)*Q,K.y+(C.getY(G)-K.y)*Q,K.z+(C.getZ(G)-K.z)*Q)}S.computeVertexNormals();const O=new P(S,o);O.castShadow=!0,oe(O,.022,395792),O.userData.noOutline=!0,k.add(O),t.add(k),n.push(k)}const l=new P(new Oe(2.05,16,14),new Z({color:12065320,transparent:!0,opacity:.18,blending:z,depthWrite:!1}));l.position.y=3.15,l.scale.set(.86,1.18,.86),l.userData.isVfx=!0,l.userData.noOutline=!0,t.add(l);const m=[],p=[],u=new he(4.1,4.1,1,1),v=new he(4.5,4.5,1,1),h=[[-5.5,4],[5.5,4],[-6.2,-3.5],[6.2,-3.5]];for(let c=0;c<h.length;c++){const[f,M]=h[c],k=c*1.618+.4,w=new W;w.position.set(f,.06,M);const x=new F({uniforms:{uTime:{value:0},uSeed:{value:k}},vertexShader:Ne,fragmentShader:Ct,transparent:!0,side:T,depthWrite:!1}),S=new P(u,x);S.rotation.x=-Math.PI*.5,S.userData.isVfx=!0,S.userData.noOutline=!0,S.renderOrder=1,w.add(S),p.push(x);const C=new F({uniforms:{uTime:{value:0},uPulse:{value:0},uSeed:{value:k}},vertexShader:Ne,fragmentShader:Tt,transparent:!0,blending:z,side:T,depthWrite:!1}),O=new P(v,C);O.rotation.x=-Math.PI*.5,O.position.y=.025,O.userData.isVfx=!0,O.userData.noOutline=!0,O.renderOrder=2,w.add(O),p.push(C),t.add(w),m.push({group:w,ring:O,core:S,pos:new R(f,0,M)})}return ot(t,.014),{root:t,shell:a,shellMat:s,innerGlow:l,tendrils:n,portals:m,veinMat:r,portalMats:p}}export{jt as animateBoss,Ht as animateDemon,Nt as animateNezuko,Vt as animateTanjiro,Kt as buildBossDemon,Yt as buildCocoon,Et as buildLesserDemon,zt as buildNezuko,Wt as buildTanjiro};
