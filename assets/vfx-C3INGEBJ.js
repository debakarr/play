var ke=Object.defineProperty;var Pe=(v,t,o)=>t in v?ke(v,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):v[t]=o;var x=(v,t,o)=>Pe(v,typeof t!="symbol"?t+"":t,o);import{PlaneGeometry as se,Points as Ce,Color as H,Vector3 as w,ShaderMaterial as B,DoubleSide as z,Mesh as F,Group as te,NormalBlending as R,AdditiveBlending as K,MathUtils as I,FrontSide as Ae,BufferGeometry as W,Float32BufferAttribute as T,CylinderGeometry as Ue,Matrix4 as Ge,Quaternion as Te,ConeGeometry as ae,UniformsUtils as Fe,UniformsLib as ze,BufferAttribute as Ie,DynamicDrawUsage as Oe}from"./three.module-BdMZo7zQ.js";function A(v){return v.userData.isVfx=!0,v.userData.noOutline=!0,v}const Be=`
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
varying vec3 vColor;
varying float vAlpha;
uniform float uScale;
#include <fog_pars_vertex>
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  float dist = max(-mvPosition.z, 0.8);
  float nearFade = smoothstep(0.85, 2.35, -mvPosition.z);
  vColor = aColor;
  vAlpha = aAlpha * nearFade;
  gl_PointSize = clamp(aSize * uScale / dist, 1.5, 18.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,De=`
varying vec3 vColor;
varying float vAlpha;
#include <fog_pars_fragment>
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float halo = 1.0 - smoothstep(0.0, 0.5, d);
  float core = 1.0 - smoothstep(0.0, 0.19, d);
  float shape = halo * halo * 0.58 + core * core * 0.55;
  float outAlpha = vAlpha * shape;
  if (outAlpha < 0.004) discard;
  vec3 col = clamp(vColor * (0.56 + core * 0.68), vec3(0.0), vec3(1.55));
  gl_FragColor = vec4(col, outAlpha);
  #include <fog_fragment>
}`,Ve=`
varying vec2 vUv;
varying float vViewDist;
void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewDist = length(mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}`,We=`
uniform float uProgress;
uniform float uTime;
uniform int uStyle;
uniform float uFullLoop;
varying vec2 vUv;
varying float vViewDist;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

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

// Seamless periodic noise along circular u when uFullLoop > 0.5
float loopNoise(float u, float freqU, float v, float tShift) {
  if (uFullLoop > 0.5) {
    float a = u * 6.2831853 - tShift;
    vec2 ring = vec2(cos(a), sin(a)) * (freqU * 0.24);
    return noise(ring + vec2(v * 2.4, tShift * 0.65));
  }
  return noise(vec2(u * freqU - tShift, v));
}

void main() {
  // vUv.x = along sweep arc (0..1), vUv.y = across ribbon width (0=inner, 1=outer)
  float uClamped = clamp(vUv.x, 0.0, 1.0);
  float nearFade = smoothstep(0.95, 2.25, vViewDist);

  float arcMask = 1.0;
  float arcTaper = 1.0;
  float tail = 0.0;
  float lifeFade = 1.0;

  if (uFullLoop > 0.5) {
    // Unbroken 360-degree vertical water wheel (fast pop-in, smooth late dissipation)
    float intro = smoothstep(0.0, 0.14, uProgress);
    lifeFade = intro * (1.0 - smoothstep(0.72, 1.0, uProgress));
    float waveMod = 0.86 + 0.14 * sin(uClamped * 18.849556 - uTime * 9.0);
    arcTaper = waveMod;
  } else {
    float head = clamp(uProgress * 1.72, 0.0, 1.18);
    tail = clamp((uProgress - 0.22) * 1.48, 0.0, 1.0);
    float arcIn = smoothstep(tail, tail + 0.17, vUv.x);
    float arcOut = 1.0 - smoothstep(head - 0.10, head, vUv.x);
    arcMask = arcIn * arcOut;
    arcTaper = pow(max(1e-4, sin(uClamped * 3.14159265)), 0.56);
    lifeFade = 1.0 - smoothstep(0.70, 1.0, uProgress);
  }

  // ---- STYLE 0: Cel-Outlined Ufotable Water Breathing (NormalBlending) ----
  if (uStyle == 0) {
    float n1 = loopNoise(uClamped, 7.0, vUv.y * 5.2, uTime * 7.5);
    float n2 = loopNoise(uClamped, 16.0, vUv.y * 12.5, uTime * 11.5);
    float nLace = loopNoise(uClamped, 24.0, vUv.y * 19.0, uTime * 9.5);

    float warpV = vUv.y + (n1 - 0.5) * 0.11 + (n2 - 0.5) * 0.035;
    float lo = mix(0.45, 0.07, arcTaper);
    float hi = mix(0.57, 0.84, arcTaper);
    float span = max(0.06, hi - lo);
    float nv = (warpV - lo) / span;

    // Curling ukiyo-e foam crest scallops along outer edge
    float crestFreq = uFullLoop > 0.5 ? 25.132741 : 18.0;
    float curl = pow(max(1e-4, 0.5 + 0.5 * sin(uClamped * crestFreq - uTime * 8.5 + n1 * 2.5)), 2.2);
    float nvAdj = nv - curl * 0.08 * smoothstep(0.5, 1.0, nv);

    float mainSil = smoothstep(0.0, 0.045, nvAdj) * (1.0 - smoothstep(0.95, 1.0, nvAdj));
    // Crisp webbed white lace spray band clinging outside the outer crest
    float laceZone = smoothstep(0.74, 0.86, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
    float laceNet = smoothstep(0.56, 0.66, nLace) * (1.0 - smoothstep(0.78, 0.86, n2));
    float laceMask = laceZone * laceNet * smoothstep(0.20, 0.52, arcTaper);

    // Late-life / tail breakup into sharp droplets
    float erode = uFullLoop > 0.5
      ? smoothstep(0.68, 1.0, uProgress) * 0.72
      : (1.0 - smoothstep(tail, tail + 0.24, vUv.x)) * 0.65;
    float breakKeep = 1.0 - smoothstep(0.28, 0.42, erode - (n2 * 0.58 + nLace * 0.28));

    float combined = max(mainSil * breakKeep, laceMask * 0.92 * breakKeep);
    float alpha = combined * arcMask * lifeFade * nearFade * 0.96;
    if (alpha < 0.015) discard;

    // Linearized exact sRGB palette from TANJIRO_REF_SPEC.md
    vec3 inkNavy = vec3(0.0033, 0.0212, 0.0648);   // #0b2848
    vec3 inkPruss = vec3(0.0060, 0.0452, 0.1413);  // #123c69
    vec3 cobalt = vec3(0.0080, 0.1441, 0.4793);    // #166ab8
    vec3 cerulean = vec3(0.0382, 0.3140, 0.6654);  // #3798d5
    vec3 skyCyan = vec3(0.1356, 0.6939, 0.9131);   // #67d9f5
    vec3 foamWhite = vec3(0.84, 0.985, 1.01);      // #e8fdfc / #f8fefc

    // Woodblock stepped longitudinal flow waves
    float waveU = uFullLoop > 0.5 ? uClamped * 12.56637 : uClamped * 10.5;
    float striation = sin(nv * 19.0 - waveU + n1 * 4.2 - uTime * 7.0) * 0.12;
    float fineLine = 1.0 - smoothstep(0.0, 0.085, abs(sin(nv * 12.5 + waveU * 0.5 + n1 * 2.6)));
    float bandVal = nv + striation + (n1 - 0.5) * 0.16;

    vec3 col = cobalt;
    col = mix(col, cerulean, smoothstep(0.24, 0.29, bandVal));
    col = mix(col, skyCyan, smoothstep(0.55, 0.60, bandVal));
    col = mix(col, foamWhite, smoothstep(0.76, 0.81, bandVal));

    // Subtle crisp ukiyo-e inner cobalt line strokes
    float innerStroke = fineLine * smoothstep(0.16, 0.32, nv) * (1.0 - smoothstep(0.68, 0.80, nv));
    col = mix(col, inkPruss, innerStroke * 0.52);

    // Leading frothy crest surge near sweeping tip (non-loop arcs)
    if (uFullLoop < 0.5) {
      float leadTip = smoothstep(0.58, 0.92, uClamped) * smoothstep(0.32, 0.82, nv);
      col = mix(col, foamWhite, leadTip * 0.58);
    }

    // Crisp outer + inner dark Prussian/navy ink contour rim
    float innerInk = 1.0 - smoothstep(0.035, 0.115, nvAdj);
    float outerInk = smoothstep(0.895, 0.96, nvAdj);
    float tipInk = uFullLoop > 0.5 ? 0.0 : (1.0 - smoothstep(0.06, 0.18, arcTaper)) * 0.65;
    float rimInk = clamp(max(max(innerInk, outerInk * 0.88), tipInk), 0.0, 1.0);
    col = mix(col, inkNavy, rimInk * 0.92);

    // Outer detached webbed lace foam crests stay bright white with tiny cobalt border
    if (laceMask > mainSil) {
      float laceEdge = 1.0 - smoothstep(0.56, 0.64, nLace);
      col = mix(foamWhite, inkPruss, laceEdge * 0.65);
    }

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.38)), clamp(alpha, 0.0, 0.96));
    return;
  }

  // ---- STYLE 1: Stepped Maroon-Ink Cel Fire (Hinokami Kagura, NormalBlending, Kurosawa-safe!) ----
  if (uStyle == 1) {
    // Backward-skewed jagged licking flame tongues matching MP4 f62-f83
    float skewU = uClamped + vUv.y * 0.14;
    float n1 = loopNoise(skewU, 9.5, vUv.y * 5.0, uTime * 9.5);
    float n2 = loopNoise(skewU, 21.0, vUv.y * 11.5, uTime * 15.0);
    float tFreq = uFullLoop > 0.5 ? 31.415926 : 24.0;
    float tPhase = uClamped * tFreq - vUv.y * 5.8 - uTime * 13.0 + n1 * 3.1;
    // Asymmetric hooked triangular flame teeth (sharp tips curling aft)
    float toothA = pow(max(1e-4, 0.5 + 0.5 * sin(tPhase)), 1.75);
    float toothB = pow(max(1e-4, 0.5 + 0.5 * sin(tPhase * 1.9 + n2 * 2.4)), 2.3);

    float centerDist = abs(vUv.y - 0.48) * 2.0;
    float widthScale = mix(0.28, 0.96, arcTaper);
    float baseField = 1.0 - centerDist / max(0.24, widthScale);

    // Outer edge flares wilder tongues than inner concave rim
    float outerBias = smoothstep(0.32, 0.92, vUv.y);
    float jag = (toothA * 0.34 + toothB * 0.22) * (0.55 + 0.65 * outerBias) + (n1 - 0.45) * 0.28 + (n2 - 0.5) * 0.14;

    // Late breakup fractures trailing ring into detached barbed cel flame chips (f80-f85)
    float breakup = smoothstep(0.52, 0.98, uProgress) * 0.78;
    float tailErode = uFullLoop > 0.5 ? 0.0 : (1.0 - smoothstep(tail, tail + 0.28, vUv.x)) * 0.48;
    float field = baseField + jag - breakup * (0.45 + 0.85 * (1.0 - n2)) - tailErode * (0.5 + 0.7 * (1.0 - n1));

    if (field < 0.12) discard;
    float sil = smoothstep(0.12, 0.165, field);
    float alpha = sil * arcMask * lifeFade * nearFade * 0.98;
    if (alpha < 0.015) discard;

    // Exact linear palette biased rich vermilion/tangerine (rOverG > 0.10 keeps color in Kurosawa R!)
    vec3 maroonInk = vec3(0.088, 0.015, 0.0055);  // #5a2919-#672a18 dark maroon ink contour
    vec3 vermilion = vec3(0.791, 0.100, 0.009);   // #e65918
    vec3 tangerine = vec3(0.947, 0.235, 0.020);   // #f98527
    vec3 warmGold = vec3(1.12, 0.61, 0.032);      // #fcd231 (rOverG = 0.45 Kurosawa-safe!)
    vec3 paleCore = vec3(1.26, 0.94, 0.26);       // #fcfeaa (rOverG = 0.25 Kurosawa-safe!)

    // Sharp stepped 3-band + core + bold maroon contour rim
    vec3 col = maroonInk;
    col = mix(col, vermilion, smoothstep(0.22, 0.265, field));
    col = mix(col, tangerine, smoothstep(0.43, 0.48, field));
    col = mix(col, warmGold, smoothstep(0.70, 0.75, field));
    // Hot core spine cools away first during breakup so chips stay crisp vermilion/tangerine
    float coreHeat = 1.0 - smoothstep(0.56, 0.90, uProgress);
    col = mix(col, paleCore, smoothstep(0.89, 0.95, field) * coreHeat);

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.48)), clamp(alpha, 0.0, 0.98));
    return;
  }

  // ---- STYLE 5: Clean White-Silver Dry Steel Slash (f22 / 4-Hit Chain Opener, NormalBlending) ----
  if (uStyle == 5) {
    float nS = noise(vec2(uClamped * 9.0 - uTime * 14.0, vUv.y * 22.0));
    float lo = mix(0.60, 0.28, arcTaper);
    float hi = mix(0.70, 0.92, arcTaper);
    float span = max(0.06, hi - lo);
    float nv = (vUv.y - lo) / span;
    float body = smoothstep(0.0, 0.16, nv) * (1.0 - smoothstep(0.88, 1.0, nv));
    float wire = 1.0 - smoothstep(0.0, 0.065, abs(nv - 0.88));
    float lines = pow(max(1e-4, 0.5 + 0.5 * sin(nv * 32.0 - uClamped * 6.0)), 4.0) * (0.45 + 0.55 * nS);
    float raw = max(body * (0.28 + 0.56 * lines), wire * 0.95);
    float alpha = raw * arcMask * (0.35 + 0.65 * arcTaper) * lifeFade * nearFade * 0.88;
    if (alpha < 0.015) discard;

    vec3 coolEdge = vec3(0.694, 0.799, 0.784);    // #d9e7e5
    vec3 mistMid = vec3(0.831, 0.947, 0.913);     // #ebf9f5
    vec3 razorWhite = vec3(0.98, 1.01, 1.01);     // #f7fbfb
    vec3 col = mix(coolEdge, mistMid, smoothstep(0.18, 0.62, nv));
    col = mix(col, razorWhite, clamp(wire + smoothstep(0.68, 0.92, nv) * 0.7, 0.0, 1.0));
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.32)), clamp(alpha, 0.0, 0.92));
    return;
  }

  // ---- STYLES 2/3/4: Nezuko pink, Demon/Boss crimson, Perfect Parry gold (AdditiveBlending, preserved) ----
  float n1 = noise(vec2(vUv.x * 7.5 - uTime * 8.5, vUv.y * 6.5));
  float n2 = noise(vec2(vUv.x * 16.0 - uTime * 13.5, vUv.y * 14.0));
  float nStreak = noise(vec2(vUv.x * 4.5 - uTime * 11.0, vUv.y * 28.0));

  float warpV = vUv.y + (n1 - 0.5) * 0.12;
  float lo = mix(0.42, 0.08, arcTaper);
  float hi = mix(0.64, 0.79, arcTaper);
  float bodyMask = smoothstep(lo, lo + 0.15, warpV) * (1.0 - smoothstep(hi - 0.14, hi + 0.03, warpV));

  float fA = pow(max(1e-4, 0.5 + 0.5 * sin(vUv.y * 34.0 + n1 * 3.0 + vUv.x * 4.5)), 2.8);
  float fB = pow(max(1e-4, 0.5 + 0.5 * sin(vUv.y * 62.0 - n2 * 3.4 - vUv.x * 7.0)), 4.2);
  float fC = smoothstep(0.48, 0.88, nStreak);
  float filaments = clamp(fA * 0.68 + fB * 0.55 + fC * 0.35, 0.0, 1.0);

  float spineDist = abs(warpV - mix(0.54, 0.68, arcTaper));
  float spine = 1.0 - smoothstep(0.0, 0.10, spineDist);
  float hotCore = clamp(spine * (0.48 + 0.52 * fA) + fB * fC * 0.72 * bodyMask, 0.0, 1.0);

  float whipPos = 0.88 + sin(vUv.x * 13.5 - uTime * 10.5) * 0.034 + (n2 - 0.5) * 0.02;
  float whipDist = abs(vUv.y - whipPos);
  float whip = (1.0 - smoothstep(0.0, 0.028, whipDist)) * smoothstep(0.14, 0.48, arcTaper);

  float tailBreak = smoothstep(tail, tail + 0.32, vUv.x);
  float bodyAlpha = bodyMask * mix(0.14, 0.86, filaments * (0.55 + 0.45 * tailBreak) + spine * 0.35);
  float rawAlpha = max(bodyAlpha, whip * 0.88);
  float alpha = rawAlpha * arcMask * (0.28 + 0.72 * arcTaper) * lifeFade * nearFade;
  if (alpha < 0.015) discard;

  vec3 outerCol = vec3(0.44, 0.84, 0.96);
  vec3 midCol = vec3(1.00, 0.827, 0.306);
  vec3 coreCol = vec3(1.22, 1.15, 0.92);
  if (uStyle == 2) {
    outerCol = vec3(0.56, 0.09, 0.31);
    midCol = vec3(0.99, 0.447, 0.643);
    coreCol = vec3(1.16, 1.02, 1.09);
    alpha *= 0.72;
  } else if (uStyle == 3) {
    outerCol = vec3(0.42, 0.035, 0.09);
    midCol = vec3(0.878, 0.208, 0.294);
    coreCol = vec3(1.16, 0.96, 0.98);
    alpha *= 0.76;
  } else {
    alpha *= 0.84;
  }

  float edgeBlend = smoothstep(0.12, 0.72, filaments * 0.72 + spine * 0.42);
  vec3 col = mix(outerCol, midCol, edgeBlend);
  col = mix(col, coreCol, smoothstep(0.46, 0.90, hotCore));
  col = mix(col, coreCol * 0.96, whip * 0.82);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.55)), clamp(alpha, 0.0, 0.90));
}`,fe=`
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 wn = mat3(modelMatrix) * normal;
  vWorldNormal = wn / max(length(wn), 1e-4);
  vec3 vd = cameraPosition - wp.xyz;
  vViewDir = vd / max(length(vd), 1e-4);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,de=`
uniform float uProgress;
uniform float uTime;
uniform float uInner;
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;

float wfHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float wfNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(wfHash(i), wfHash(i + vec2(1.0, 0.0)), f.x),
    mix(wfHash(i + vec2(0.0, 1.0)), wfHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  // Fast top-to-bottom plunge reveal
  float dropBot = clamp(1.0 - uProgress * 6.8, 0.0, 1.0);
  float topDrain = smoothstep(0.62, 1.0, uProgress);
  float botMask = smoothstep(dropBot - 0.06, dropBot + 0.06, vUv.y);
  float topFade = 1.0 - smoothstep(0.84, 1.0, vUv.y);

  // Seamless angular vertical torrent striations scrolling rapidly downward (+uTime on vUv.y)
  float ang = vUv.x * 6.2831853;
  vec2 ring = vec2(cos(ang), sin(ang));
  float nA = wfNoise(ring * 4.2 + vec2(0.0, vUv.y * 4.5 + uTime * 11.5));
  float nB = wfNoise(ring * 9.0 + vec2(3.7, vUv.y * 9.0 + uTime * 17.5));
  float ribbon = 0.5 + 0.5 * sin(ang * 8.0 + nA * 2.2);
  float fine = pow(max(1e-4, 0.5 + 0.5 * sin(ang * 16.0 - nB * 2.8)), 2.2);
  float stream = clamp(ribbon * 0.56 + fine * 0.34 + nB * 0.28, 0.0, 1.0);

  // Late thinning breaks pillar into falling vertical streaks
  float breakup = 1.0 - smoothstep(0.0, 0.24, topDrain * 1.15 - stream);
  float alpha = botMask * topFade * breakup * (1.0 - smoothstep(0.76, 1.0, uProgress));
  if (uInner > 0.5) {
    alpha *= smoothstep(0.24, 0.42, stream) * 0.92;
  } else {
    alpha *= (0.86 + 0.14 * stream);
  }
  if (alpha < 0.015) discard;

  vec3 inkNavy = vec3(0.0033, 0.0212, 0.0648);   // #0b2848
  vec3 cobalt = vec3(0.0080, 0.1441, 0.4793);    // #166ab8
  vec3 cerulean = vec3(0.0382, 0.3140, 0.6654);  // #3798d5
  vec3 skyCyan = vec3(0.1356, 0.6939, 0.9131);   // #67d9f5
  vec3 foamWhite = vec3(0.90, 0.99, 1.01);       // #f8fefc

  // Extra roaring white foam near ground impact base (vUv.y near 0)
  float baseFoam = 1.0 - smoothstep(0.0, 0.22, vUv.y);
  float val = clamp(stream + baseFoam * 0.45, 0.0, 1.0);

  vec3 col = cobalt;
  col = mix(col, cerulean, smoothstep(0.26, 0.32, val));
  col = mix(col, skyCyan, smoothstep(0.54, 0.60, val));
  col = mix(col, foamWhite, smoothstep(0.74, 0.80, val));

  // Bold vertical Prussian-navy ink silhouette borders on cylinder flanks
  if (uInner < 0.5) {
    float ndv = abs(dot(vWorldNormal, vViewDir));
    float silInk = 1.0 - smoothstep(0.18, 0.34, ndv);
    col = mix(col, inkNavy, silInk * 0.92);
  }

  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.38)), clamp(alpha * 0.94, 0.0, 0.96));
}`,me=`
uniform float uProgress;
uniform float uTime;
varying vec2 vUv;

float crHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float crNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(crHash(i), crHash(i + vec2(1.0, 0.0)), f.x),
    mix(crHash(i + vec2(0.0, 1.0)), crHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  float ang = vUv.x * 6.2831853;
  // Crisp serrated splash spike profile rising from ground (vUv.y = 0) to tips (vUv.y = 1)
  float spikeA = abs(sin(ang * 7.0 + 0.3));
  float spikeB = abs(sin(ang * 13.0 - 0.8));
  float n = crNoise(vec2(cos(ang), sin(ang)) * 4.5 + vec2(0.0, uTime * 3.0));
  float peakH = 0.42 + spikeA * 0.36 + pow(max(1e-4, spikeB), 1.8) * 0.24 + (n - 0.5) * 0.12;

  float dissolve = smoothstep(0.55, 1.0, uProgress) * 0.62;
  float edge = peakH - vUv.y - dissolve * (0.4 + 0.6 * vUv.y);
  if (edge < 0.0) discard;

  // Punched frothy foam holes near upper splash teeth
  float holeN = crNoise(vec2(cos(ang), sin(ang)) * 10.5 + vec2(vUv.y * 8.0, -uTime * 5.0));
  if (vUv.y > 0.42 && holeN < 0.24 + dissolve * 0.35) discard;

  float intro = smoothstep(0.0, 0.12, uProgress + 0.03);
  float outro = 1.0 - smoothstep(0.68, 1.0, uProgress);
  float alpha = smoothstep(0.0, 0.04, edge) * intro * outro * 0.96;
  if (alpha < 0.015) discard;

  vec3 inkCobalt = vec3(0.0021, 0.1022, 0.2423);  // #075a87
  vec3 skyCyan = vec3(0.1356, 0.6939, 0.9131);    // #67d9f5
  vec3 paleFoam = vec3(0.604, 0.939, 0.973);      // #ccf8fc
  vec3 pureFoam = vec3(0.92, 0.995, 1.01);        // #f8fefc

  vec3 col = skyCyan;
  col = mix(col, paleFoam, smoothstep(0.14, 0.20, vUv.y + n * 0.14));
  col = mix(col, pureFoam, smoothstep(0.32, 0.39, vUv.y + spikeA * 0.12));

  // Crisp #075a87 cel ink outline along jagged outer splash crest teeth
  float rimInk = 1.0 - smoothstep(0.015, 0.075, edge);
  col = mix(col, inkCobalt, rimInk * 0.88);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.36)), clamp(alpha, 0.0, 0.96));
}`,pe=`
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 wn = mat3(modelMatrix) * normal;
  vWorldNormal = wn / max(length(wn), 1e-4);
  vec3 vd = cameraPosition - wp.xyz;
  vViewDir = vd / max(length(vd), 1e-4);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Ne=`
uniform float uProgress;
uniform float uTime;
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;

float dbHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float dbNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dbHash(i), dbHash(i + vec2(1.0, 0.0)), f.x),
    mix(dbHash(i + vec2(0.0, 1.0)), dbHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  // vUv.x: 0 = tail tip, 1 = neck entering roaring head
  // vUv.y: 0..0.55 = hexagonal sculpted body tube, 0.55..1.0 = jagged dorsal flame fin ridge
  float isFin = step(0.55, vUv.y);
  float finV = clamp((vUv.y - 0.55) / 0.45, 0.0, 1.0);

  // Unfurl smoothly from head back along coil, dissipate from tail toward head
  float tailReveal = 1.0 - smoothstep(0.0, 0.22, uProgress);
  float tailDissolve = smoothstep(0.54, 1.0, uProgress) * 1.08;
  float minU = max(tailReveal * 0.55, tailDissolve);
  float uMask = smoothstep(minU - 0.08, minU + 0.08, vUv.x);

  float n1 = dbNoise(vec2(vUv.x * 14.0 - uTime * 11.0, vUv.y * 8.0));
  float n2 = dbNoise(vec2(vUv.x * 28.0 - uTime * 17.0, vUv.y * 14.0));
  float breakup = smoothstep(0.58, 1.0, uProgress);

  // Kurosawa-safe linear Hinokami Dragon palette (heavy vermilion #e65918 & tangerine #f98527!)
  vec3 maroonInk = vec3(0.088, 0.015, 0.0055);  // #5a2919-#672a18
  vec3 crimson = vec3(0.638, 0.013, 0.001);     // #d11e02
  vec3 vermilion = vec3(0.791, 0.100, 0.009);   // #e65918 (rOverG = 0.87)
  vec3 tangerine = vec3(0.947, 0.235, 0.020);   // #f98527 (rOverG = 0.75)
  vec3 warmGold = vec3(1.12, 0.61, 0.032);      // #fcd231 (rOverG = 0.45)
  vec3 paleCore = vec3(1.26, 0.94, 0.25);       // #fcfeaa (rOverG = 0.25)

  if (isFin > 0.5) {
    // Jagged sweeping licking flame mane tongues along dorsal spine
    float tPhase = vUv.x * 46.0 - finV * 6.5 - uTime * 16.0 + n1 * 2.8;
    float tooth = pow(max(1e-4, 0.5 + 0.5 * sin(tPhase)), 1.65);
    float tooth2 = pow(max(1e-4, 0.5 + 0.5 * sin(tPhase * 1.85 + n2 * 2.0)), 2.2);
    float ridgeH = 0.28 + tooth * 0.46 + tooth2 * 0.28 + (n1 - 0.5) * 0.22;
    float field = ridgeH - finV - breakup * (0.45 + 0.65 * (1.0 - n2));
    if (field < 0.06) discard;

    float alpha = smoothstep(0.06, 0.11, field) * uMask * (1.0 - smoothstep(0.80, 1.0, uProgress)) * 0.98;
    if (alpha < 0.015) discard;

    vec3 col = maroonInk;
    col = mix(col, vermilion, smoothstep(0.14, 0.19, field));
    col = mix(col, tangerine, smoothstep(0.32, 0.38, field));
    col = mix(col, warmGold, smoothstep(0.56, 0.62, field) * (1.0 - breakup * 0.65));
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.48)), clamp(alpha, 0.0, 0.98));
    return;
  }

  // Sculpted 3D dragon tube body with Fresnel dark maroon ink silhouette rim & stepped flame-scale ridges
  float ndv = abs(dot(vWorldNormal, vViewDir));
  float erode = breakup * (0.55 + 0.65 * (1.0 - n2)) - ndv * 0.35;
  if (erode > 0.62) discard;

  float alpha = uMask * (1.0 - smoothstep(0.78, 1.0, uProgress)) * 0.99;
  if (alpha < 0.015) discard;

  float scaleWave = 0.5 + 0.5 * sin(vUv.x * 58.0 - uTime * 14.0 + abs(vUv.y - 0.275) * 18.0);
  float heat = ndv * 0.72 + scaleWave * 0.16 + n1 * 0.24 + vUv.x * 0.14 - breakup * 0.38;

  vec3 col = crimson;
  col = mix(col, vermilion, smoothstep(0.22, 0.27, heat));
  col = mix(col, tangerine, smoothstep(0.45, 0.50, heat));
  col = mix(col, warmGold, smoothstep(0.70, 0.75, heat));
  col = mix(col, paleCore, smoothstep(0.89, 0.94, heat) * (1.0 - breakup * 0.7));

  // Crisp #672a18 dark maroon anime ink contour around tube silhouette
  float inkRim = 1.0 - smoothstep(0.19, 0.33, ndv);
  float scaleInk = (1.0 - smoothstep(0.0, 0.10, scaleWave)) * 0.32 * (1.0 - smoothstep(0.55, 0.85, ndv));
  col = mix(col, maroonInk, clamp(max(inkRim * 0.94, scaleInk), 0.0, 0.96));

  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.48)), clamp(alpha, 0.0, 0.99));
}`,Re=`
uniform float uProgress;
uniform float uTime;
uniform int uPart; // 0 = skull/jaw/horns, 1 = flame mane/whiskers, 2 = glowing eye slit, 3 = fangs
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vViewDir;

void main() {
  float fade = smoothstep(0.0, 0.08, uProgress + 0.02) * (1.0 - smoothstep(0.76, 1.0, uProgress));
  if (fade < 0.015) discard;

  vec3 maroonInk = vec3(0.088, 0.015, 0.0055);  // #5a2919-#672a18
  vec3 vermilion = vec3(0.791, 0.100, 0.009);   // #e65918
  vec3 tangerine = vec3(0.947, 0.235, 0.020);   // #f98527
  vec3 warmGold = vec3(1.14, 0.64, 0.036);      // #fcd231 (rOverG = 0.44 Kurosawa-safe!)
  vec3 paleCore = vec3(1.34, 1.04, 0.28);       // #fcfeaa (rOverG = 0.22 Kurosawa-safe!)

  if (uPart == 2) {
    // Piercing glowing anime dragon eye slit
    gl_FragColor = vec4(paleCore, fade);
    return;
  }
  if (uPart == 3) {
    // Crisp glowing dragon fangs with faint maroon root edge
    vec3 col = mix(warmGold, paleCore, smoothstep(0.15, 0.72, vUv.y));
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.45)), fade);
    return;
  }

  float ndv = abs(dot(vWorldNormal, vViewDir));
  float flicker = sin(vUv.x * 18.0 - uTime * 19.0 + vUv.y * 9.0) * 0.09;

  if (uPart == 1) {
    // Flowing jagged flame mane crown & sweeping dragon whiskers
    float tipFade = 1.0 - smoothstep(0.78, 1.0, vUv.y);
    float edgeDist = min(vUv.x, 1.0 - vUv.x) * 2.0;
    float taper = max(0.06, 1.0 - vUv.y * 0.86);
    float jag = 0.5 + 0.5 * sin(vUv.y * 22.0 - uTime * 20.0 + vUv.x * 8.0);
    float f = edgeDist / taper + (jag - 0.5) * 0.34 - vUv.y * 0.28;
    if (f < 0.14) discard;
    float a = smoothstep(0.14, 0.22, f) * (0.35 + 0.65 * tipFade) * fade;
    if (a < 0.015) discard;

    vec3 col = maroonInk;
    col = mix(col, vermilion, smoothstep(0.24, 0.30, f));
    col = mix(col, tangerine, smoothstep(0.46, 0.52, f));
    col = mix(col, warmGold, smoothstep(0.72, 0.78, f) * (1.0 - vUv.y * 0.6));
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.46)), clamp(a, 0.0, 0.98));
    return;
  }

  // Skull, upturned snout, roaring jaw & swept-back antler horns
  float topLight = clamp(vWorldNormal.y * 0.5 + 0.5, 0.0, 1.0);
  float band = ndv * 0.58 + topLight * 0.34 + flicker + vUv.y * 0.12;
  vec3 col = vermilion;
  col = mix(col, tangerine, smoothstep(0.32, 0.37, band));
  col = mix(col, warmGold, smoothstep(0.64, 0.70, band));
  col = mix(col, paleCore, smoothstep(0.86, 0.92, band));

  // Crisp #672a18 maroon-ink cel contour rim framing snout, brow & horns
  float ink = 1.0 - smoothstep(0.22, 0.37, ndv);
  col = mix(col, maroonInk, ink * 0.95);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.48)), clamp(fade, 0.0, 0.99));
}`,oe=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Le=`
uniform vec3 uColor;
uniform float uProgress;
uniform float uSeed;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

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
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  vec2 safeP = r < 1e-4 ? vec2(1e-4, 0.0) : p;
  float ang = atan(safeP.y, safeP.x);
  vec2 dir = vec2(cos(ang), sin(ang));

  float n1 = noise(dir * 4.5 + vec2(uSeed, uProgress * 2.4));
  float n2 = noise(dir * 11.0 - vec2(uProgress * 3.8, uSeed * 1.7));
  float wisp = 0.45 + 0.55 * n1 * (0.55 + 0.45 * n2);

  float outerCenter = 0.78 + (n1 - 0.5) * 0.07;
  float outerBand = smoothstep(outerCenter - 0.14, outerCenter, r) * (1.0 - smoothstep(outerCenter, outerCenter + 0.12, r));

  float innerDist = abs(r - (0.56 + (n2 - 0.5) * 0.035));
  float innerLine = (1.0 - smoothstep(0.0, 0.036, innerDist)) * smoothstep(0.24, 0.70, n1);

  float dustWash = smoothstep(0.32, outerCenter, r) * (1.0 - smoothstep(outerCenter - 0.02, outerCenter + 0.08, r)) * 0.26 * n2;

  float tickWave = 0.5 + 0.5 * sin(ang * 12.0 + uSeed * 6.2831);
  float ticks = pow(max(1e-4, tickWave), 6.0) * (1.0 - smoothstep(0.0, 0.055, abs(r - 0.87))) * 0.55;

  float fade = (1.0 - smoothstep(0.18, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress + 0.04);
  float edgeClip = 1.0 - smoothstep(0.88, 1.0, r);
  float density = (outerBand * wisp * 0.86 + innerLine * 0.62 + dustWash + ticks) * edgeClip;
  float alpha = density * fade * 0.78;
  if (alpha < 0.01) discard;

  vec3 col = mix(uColor * 0.82, mix(uColor, vec3(1.0, 0.98, 0.96), 0.56), clamp(innerLine + outerBand * 0.48, 0.0, 1.0));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.42)), alpha);
}`,ue=`
uniform float uScale;
uniform float uAngle;
varying vec2 vUv;
void main() {
  vUv = uv;
  float c = cos(uAngle);
  float s = sin(uAngle);
  vec2 local = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * uScale;
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 worldOrigin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 worldPos = worldOrigin + camRight * local.x + camUp * local.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}`,_e=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  vec2 safeP = r < 1e-4 ? vec2(1e-4, 0.0) : p;
  float ang = atan(safeP.y, safeP.x);

  // Irregular 10-12 unequal razor-sharp golden anime parry clash spikes
  float wA = pow(max(1e-4, 0.5 + 0.5 * cos(ang * 5.0 + uSeed)), 14.0);
  float wB = pow(max(1e-4, 0.5 + 0.5 * cos(ang * 7.0 - uSeed * 1.9 + 0.7)), 18.0);
  float wC = pow(max(1e-4, 0.5 + 0.5 * cos(ang * 11.0 + uSeed * 2.7 + 1.4)), 24.0);
  float spikeLen = clamp(0.18 + wA * 0.82 + wB * 0.68 + wC * 0.52, 0.14, 0.98);
  float jaggedStar = 1.0 - smoothstep(max(0.02, spikeLen - 0.06), spikeLen, r);

  // Anamorphic razor horizontal + vertical flash wires
  float hSpike = exp(-abs(p.y) * 34.0) * (1.0 - smoothstep(0.0, 0.96, abs(p.x))) * 0.85;
  float vSpike = exp(-abs(p.x) * 38.0) * (1.0 - smoothstep(0.0, 0.78, abs(p.y))) * 0.78;

  // Detached tiny golden clash flecks orbiting between spike tips
  float fleckAng = pow(max(1e-4, 0.5 + 0.5 * cos(ang * 13.0 + uSeed * 4.1)), 42.0);
  float fleckRad = 1.0 - smoothstep(0.0, 0.075, abs(r - (0.58 + 0.22 * sin(ang * 5.0 + uSeed))));
  float flecks = fleckAng * fleckRad * 0.92;

  float core = 1.0 - smoothstep(0.08, 0.24, r);
  float softCore = exp(-dot(p, p) * 18.0);
  float halo = exp(-dot(p, p) * 6.5) * 0.30;

  float shape = clamp(max(jaggedStar * 0.96, flecks) + (hSpike + vSpike) * 0.55 + softCore * 0.65 + halo, 0.0, 1.25);
  float alpha = clamp(shape * uOpacity, 0.0, 0.98);
  if (alpha < 0.015) discard;

  // #e6d130 / #fbf66e outer spikes -> #fbfef7 cream-white clash core
  vec3 brightRay = mix(uColor, vec3(0.98, 0.95, 0.22), 0.35);
  vec3 creamCore = vec3(1.24, 1.22, 1.05);
  vec3 col = mix(uColor * 0.92, brightRay, smoothstep(0.18, 0.62, jaggedStar + flecks * 0.5));
  col = mix(col, creamCore, clamp(core + softCore * 0.65 + (hSpike + vSpike) * 0.32, 0.0, 1.0));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.45)), alpha);
}`,ve=`
uniform vec3 uVelDir;
uniform float uLength;
uniform float uWidth;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 origin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 worldVel = mat3(modelMatrix) * uVelDir;
  float wvLen = max(length(worldVel), 1e-4);
  vec3 velNorm = worldVel / wvLen;
  vec3 toCam = cameraPosition - origin;
  vec3 viewDir = toCam / max(length(toCam), 1e-4);
  vec3 side = cross(viewDir, velNorm);
  float sideLen = length(side);
  if (sideLen < 1e-3) {
    side = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  } else {
    side /= sideLen;
  }
  vec3 worldPos = origin + velNorm * (position.x * uLength) + side * (position.y * uWidth);
  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}`,ge=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float lx = abs(vUv.x - 0.5) * 2.0;
  float ly = abs(vUv.y - 0.5) * 2.0;
  float taper = 1.0 - smoothstep(0.0, 1.0, lx);
  float across = 1.0 - smoothstep(0.0, max(0.08, taper), ly);
  float core = (1.0 - smoothstep(0.0, 0.44, ly)) * taper;
  float alpha = across * taper * uOpacity;
  if (alpha < 0.015) discard;
  vec3 col = mix(uColor, vec3(1.16, 1.14, 1.10), core * 0.72);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.42)), clamp(alpha, 0.0, 0.96));
}`,He=`
uniform int uMode;
uniform float uProgress;
uniform float uOpacity;
uniform float uSeed;
varying vec2 vUv;

float csHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float csNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(csHash(i), csHash(i + vec2(1.0, 0.0)), f.x),
    mix(csHash(i + vec2(0.0, 1.0)), csHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  vec2 safeP = r < 1e-4 ? vec2(1e-4, 0.0) : p;
  float ang = atan(safeP.y, safeP.x);

  if (uMode == 0) {
    // Webbed white frothy anime water lace splash cluster (f28 / f33 / f36)
    float lobe = 0.62 + 0.24 * sin(ang * 5.0 + uSeed * 6.2) + 0.14 * cos(ang * 8.0 - uSeed * 4.0);
    float n = csNoise(p * 3.4 + vec2(uSeed, uProgress * 1.4));
    float field = lobe - r + (n - 0.5) * 0.30 - uProgress * 0.28;
    // Netted foam hole cutouts inside the cluster
    float holeA = length(p - vec2(0.24 * cos(uSeed), 0.24 * sin(uSeed)));
    float holeB = length(p - vec2(-0.26 * sin(uSeed), 0.22 * cos(uSeed)));
    float holeMask = min(holeA, holeB);
    if (field < 0.05 || (holeMask < 0.20 + uProgress * 0.12 && r < 0.58)) discard;

    float rim = max(
      1.0 - smoothstep(0.05, 0.12, field),
      1.0 - smoothstep(0.20 + uProgress * 0.12, 0.26 + uProgress * 0.12, holeMask)
    );
    vec3 inkCobalt = vec3(0.006, 0.045, 0.141);   // #123c69
    vec3 skyTint = vec3(0.136, 0.694, 0.913);     // #67d9f5
    vec3 foam = vec3(0.89, 0.99, 1.01);           // #e8fdfc / #f8fefc
    vec3 col = mix(foam, skyTint, smoothstep(0.45, 0.85, r) * 0.35);
    col = mix(col, inkCobalt, clamp(rim * 0.72, 0.0, 0.78));
    float a = smoothstep(0.05, 0.10, field) * uOpacity;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.32)), clamp(a, 0.0, 0.94));
    return;
  }

  if (uMode == 1) {
    // Detached barbed curved triangular cel flame shard with dark maroon #672a18 outline (f80-f85)
    vec2 q = p;
    q.y += q.x * q.x * 0.52; // fierce anime crescent hook bend
    float taper = clamp(1.0 - abs(q.x), 0.0, 1.0);
    float barb = 0.16 * sin(q.x * 9.0 + uSeed * 5.0) * smoothstep(0.0, 0.5, taper);
    float halfH = pow(max(1e-4, taper), 1.35) * 0.52 + barb;
    float d = halfH - abs(q.y - 0.08 * q.x) - uProgress * 0.18;
    if (d < 0.02) discard;

    vec3 maroonInk = vec3(0.088, 0.015, 0.0055);  // #672a18
    vec3 vermilion = vec3(0.791, 0.100, 0.009);   // #e65918
    vec3 tangerine = vec3(0.947, 0.235, 0.020);   // #f98527
    vec3 warmGold = vec3(1.12, 0.61, 0.032);      // #fcd231 (Kurosawa-safe)

    vec3 col = maroonInk;
    col = mix(col, vermilion, smoothstep(0.08, 0.12, d));
    col = mix(col, tangerine, smoothstep(0.18, 0.22, d));
    col = mix(col, warmGold, smoothstep(0.30, 0.35, d) * (1.0 - uProgress * 0.75));
    float a = smoothstep(0.02, 0.06, d) * uOpacity;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(1.42)), clamp(a, 0.0, 0.96));
    return;
  }

  if (uMode == 2) {
    // Translucent billowing dark charcoal ash smoke puff (f83: #2a2f2e - #3d4240)
    float puff =
      0.66 +
      0.16 * sin(ang * 4.0 + uSeed * 5.1) +
      0.11 * cos(ang * 6.0 - uSeed * 3.3);
    float n = csNoise(p * 2.5 + vec2(uSeed * 2.1, -uProgress * 1.1));
    float field = puff - r + (n - 0.5) * 0.20;
    if (field < 0.0) discard;
    float softEdge = smoothstep(0.0, 0.24, field);

    vec3 sootDark = vec3(0.0232, 0.0284, 0.0273);  // #2a2f2e
    vec3 sootMid = vec3(0.0467, 0.0545, 0.0513);   // #3d4240
    vec3 warmAsh = vec3(0.11, 0.068, 0.046);       // faint cooling ember rim when young
    float topBand = smoothstep(-0.25, 0.45, p.y + (n - 0.5) * 0.35);
    vec3 col = mix(sootDark, sootMid, smoothstep(0.28, 0.68, topBand));
    col = mix(col, warmAsh, (1.0 - uProgress) * smoothstep(0.65, 0.95, topBand) * 0.32);
    float a = softEdge * uOpacity;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(0.6)), clamp(a, 0.0, 0.56));
    return;
  }

  // uMode == 3: Billowing cel-matte tan/khaki ground dust plume (#d0ba9b / #bcb899 / #948b77)
  float puffD =
    0.66 +
    0.18 * sin(ang * 5.0 + uSeed * 6.3) +
    0.10 * cos(ang * 7.0 - uSeed * 2.9);
  float nD = csNoise(p * 2.8 + vec2(uSeed, uProgress * 0.9));
  float fD = puffD - r + (nD - 0.5) * 0.16 - uProgress * 0.16;
  if (fD < 0.02) discard;

  vec3 dustOutline = vec3(0.185, 0.160, 0.115);   // subtle warm umber lower contour
  vec3 dustShadow = vec3(0.296, 0.258, 0.185);    // #948b77
  vec3 dustMid = vec3(0.503, 0.479, 0.319);       // #bcb899
  vec3 dustHi = vec3(0.631, 0.491, 0.328);        // #d0ba9b

  float lit = p.y * 0.62 + (nD - 0.5) * 0.32 + 0.12;
  vec3 col = dustShadow;
  col = mix(col, dustMid, smoothstep(-0.14, -0.02, lit));
  col = mix(col, dustHi, smoothstep(0.24, 0.36, lit));
  float rimD = (1.0 - smoothstep(0.02, 0.10, fD)) * smoothstep(-0.6, 0.2, -p.y);
  col = mix(col, dustOutline, rimD * 0.55);

  float aD = smoothstep(0.02, 0.11, fD) * uOpacity;
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(0.95)), clamp(aD, 0.0, 0.88));
}`;function Ee(v){const t=new W,o=a=>{const s=new Ie(new Float32Array(v*a),a);return s.setUsage(Oe),s};return t.setAttribute("position",o(3)),t.setAttribute("aColor",o(3)),t.setAttribute("aSize",o(1)),t.setAttribute("aAlpha",o(1)),t}function je(v){const t=Fe.merge([ze.fog]);return t.uScale=v,new B({uniforms:t,vertexShader:Be,fragmentShader:De,transparent:!0,depthWrite:!1,blending:K,fog:!0})}function qe(v){switch(v){case"water":return 0;case"sun":return 1;case"pink":return 2;case"crimson":return 3;case"parry":return 4;case"silver":return 5}}function Ye(v){return v==="water"||v==="sun"||v==="silver"?R:K}function q(v,t,o,a=32,s=0){const i=[],h=[],c=[],m=-o*.5;for(let e=0;e<=a;e++){const r=e/a,l=m+r*o,f=Math.cos(l),d=Math.sin(l),g=Math.sin(r*Math.PI)*s;if(i.push(f*v,g*.32,d*v),h.push(r,0),i.push(f*t,g,d*t),h.push(r,1),e<a){const p=e*2;c.push(p,p+1,p+2,p+1,p+3,p+2)}}const n=new W;return n.setAttribute("position",new T(i,3)),n.setAttribute("uv",new T(h,2)),n.setIndex(c),n}function Ke(v,t,o=48,a=.08){const s=[],i=[],h=[];for(let m=0;m<=o;m++){const n=m/o,e=n*Math.PI*2,r=Math.cos(e),l=Math.sin(e),f=Math.sin(e*3)*a;if(s.push(r*v,-f*.35,l*v),i.push(n,0),s.push(r*t,f,l*t),i.push(n,1),m<o){const d=m*2;h.push(d,d+1,d+2,d+1,d+3,d+2)}}const c=new W;return c.setAttribute("position",new T(s,3)),c.setAttribute("uv",new T(i,2)),c.setIndex(h),c}function Xe(v=1.45,t=-.58,o=.62,a=56){const s=[],i=[],h=[];for(let m=0;m<=a;m++){const n=m/a,e=n*Math.PI*2*v,r=Math.cos(e),l=Math.sin(e),f=1-.14*Math.sin(n*Math.PI),d=.96*f,g=(1.88+.18*Math.sin(n*Math.PI*2))*f,p=I.lerp(t,o,n),M=.18*Math.cos(n*Math.PI*2);if(s.push(r*d,p-M*.4,l*d),i.push(n,0),s.push(r*g,p+M,l*g),i.push(n,1),m<a){const y=m*2;h.push(y,y+1,y+2,y+1,y+3,y+2)}}const c=new W;return c.setAttribute("position",new T(s,3)),c.setAttribute("uv",new T(i,2)),c.setIndex(h),c}function we(v,t,o,a=24){const s=new Ue(v,t,o,a,1,!0);return s.translate(0,o*.5,0),s}function Ze(v=.44,t=1.56,o=1.48,a=28){const s=[],i=[],h=[];for(let e=0;e<=4;e++){const r=e/4,l=Math.pow(r,.82),f=I.lerp(v,t,l);for(let d=0;d<=a;d++){const g=d/a,p=g*Math.PI*2,M=.72+.34*Math.abs(Math.sin(p*7+.3))+.16*Math.sin(p*14),y=f*(1+r*(M-.85)*.38),S=.02+Math.pow(r,1.08)*o*(.68+.32*M);s.push(Math.cos(p)*y,S,Math.sin(p)*y),i.push(g,r)}}const m=a+1;for(let e=0;e<4;e++)for(let r=0;r<a;r++){const l=e*m+r,f=l+1,d=l+m,g=d+1;h.push(l,d,f,f,d,g)}const n=new W;return n.setAttribute("position",new T(s,3)),n.setAttribute("uv",new T(i,2)),n.setIndex(h),n}function Y(v){const t=[],o=[],a=[];let s=0;for(const h of v){const c=h.getAttribute("position"),m=h.getAttribute("uv");for(let e=0;e<c.count;e++)t.push(c.getX(e),c.getY(e),c.getZ(e)),m?o.push(m.getX(e),m.getY(e)):o.push(.5,.5);const n=h.getIndex();if(n)for(let e=0;e<n.count;e++)a.push(n.getX(e)+s);else for(let e=0;e<c.count;e++)a.push(e+s);s+=c.count,h.dispose()}const i=new W;return i.setAttribute("position",new T(t,3)),i.setAttribute("uv",new T(o,2)),i.setIndex(a),i.computeVertexNormals(),i}function Me(v,t=8){const o=[],a=[],s=[],i=v.length;for(let l=0;l<i;l++){const f=v[l],d=l/(i-1);for(let g=0;g<=t;g++){const p=g/t,M=p*Math.PI*2,y=Math.cos(M),S=Math.sin(M),C=S>=0?f.ryT:f.ryB;o.push(y*f.rx,f.y+S*C,f.z),a.push(p,d)}}const h=t+1;for(let l=0;l<i-1;l++)for(let f=0;f<t;f++){const d=l*h+f,g=d+1,p=d+h,M=p+1;s.push(d,g,p,g,M,p)}const c=o.length/3;o.push(0,v[0].y,v[0].z),a.push(.5,0);for(let l=0;l<t;l++)s.push(c,l+1,l);const m=o.length/3,n=v[i-1],e=(i-1)*h;o.push(0,n.y,n.z),a.push(.5,1);for(let l=0;l<t;l++)s.push(m,e+l,e+l+1);const r=new W;return r.setAttribute("position",new T(o,3)),r.setAttribute("uv",new T(a,2)),r.setIndex(s),r.computeVertexNormals(),r}function Q(v,t,o=5){const a=[],s=[],i=[],h=new w,c=new w,m=new w,n=new w(0,1,0);for(let l=0;l<v.length;l++){const f=v[l],d=v[Math.max(0,l-1)],g=v[Math.min(v.length-1,l+1)];h.subVectors(g,d).normalize(),Math.abs(h.dot(n))>.94?c.set(1,0,0):c.crossVectors(h,n).normalize(),m.crossVectors(c,h).normalize();const p=t[l],M=l/(v.length-1);for(let y=0;y<=o;y++){const S=y/o,C=S*Math.PI*2,k=Math.cos(C)*p,V=Math.sin(C)*p;a.push(f.x+c.x*k+m.x*V,f.y+c.y*k+m.y*V,f.z+c.z*k+m.z*V),s.push(S,M)}}const e=o+1;for(let l=0;l<v.length-1;l++)for(let f=0;f<o;f++){const d=l*e+f,g=d+1,p=d+e,M=p+1;i.push(d,g,p,g,M,p)}const r=new W;return r.setAttribute("position",new T(a,3)),r.setAttribute("uv",new T(s,2)),r.setIndex(i),r.computeVertexNormals(),r}function xe(v,t,o,a,s,i=.16,h=6){const c=[],m=[],n=[],e=o.clone().normalize(),r=t.clone().normalize(),l=new w().crossVectors(e,r).normalize();for(let d=0;d<=h;d++){const g=d/h,p=s*(1-Math.pow(g,1.45)*.88),M=Math.sin(g*Math.PI*1.4)*i,y=v.x+r.x*(a*g)+l.x*M,S=v.y+r.y*(a*g)+l.y*M,C=v.z+r.z*(a*g)+l.z*M;if(c.push(y-e.x*p,S-e.y*p,C-e.z*p),m.push(0,g),c.push(y+e.x*p,S+e.y*p,C+e.z*p),m.push(1,g),d<h){const k=d*2;n.push(k,k+1,k+2,k+1,k+3,k+2)}}const f=new W;return f.setAttribute("position",new T(c,3)),f.setAttribute("uv",new T(m,2)),f.setIndex(n),f.computeVertexNormals(),f}function Qe(){const o=Math.PI*1.72,a=-o+.35,s=(u,b)=>{const P=a+u*o,U=1.66+Math.sin(u*Math.PI*2.6)*.14+(u>.8?(u-.8)*.45:0),G=-.26+Math.sin(u*Math.PI*1.05)*.72+Math.sin(u*Math.PI*3)*.1;b.set(Math.sin(P)*U,G,Math.cos(P)*U)},i=[];for(let u=0;u<=50;u++){const b=new w;s(u/50,b),i.push(b)}const h=[],c=[],m=[],n=new w,e=new w,r=new w;for(let u=0;u<=50;u++){const b=u/50,P=i[u];n.subVectors(i[Math.min(50,u+1)],i[Math.max(0,u-1)]).normalize(),e.set(P.x,.25,P.z).normalize(),r.crossVectors(n,e).normalize(),e.crossVectors(r,n).normalize();const U=(.04+.24*Math.pow(Math.sin(Math.min(1,b*.96)*Math.PI*.72),.72))*(b<.12?b/.12*.7+.3:1),G=U*1.12;for(let D=0;D<=6;D++){const O=D/6*Math.PI*2,L=Math.cos(O)*U,_=Math.sin(O)*G;h.push(P.x+e.x*L+r.x*_,P.y+e.y*L+r.y*_,P.z+e.z*L+r.z*_),c.push(b,D/6*.52)}}const l=7;for(let u=0;u<50;u++)for(let b=0;b<6;b++){const P=u*l+b,U=P+1,G=P+l,D=G+1;m.push(P,G,U,U,G,D)}const f=(u,b,P)=>{const U=h.length/3;for(let G=0;G<=50;G++){const D=G/50,O=i[G];n.subVectors(i[Math.min(50,G+1)],i[Math.max(0,G-1)]).normalize(),e.set(O.x,0,O.z).normalize();const L=e.x*b,_=u,ie=e.z*b,$=Math.max(1e-4,Math.hypot(L,_,ie)),le=L/$,ce=_/$,he=ie/$,ee=(.28+.56*Math.pow(Math.max(1e-4,Math.sin(D*Math.PI)),.45))*P;if(h.push(O.x+le*.06,O.y+ce*.06,O.z+he*.06),c.push(D,.56),h.push(O.x+le*ee,O.y+ce*ee,O.z+he*ee),c.push(D,1),G<50){const j=U+G*2;m.push(j,j+1,j+2,j+1,j+3,j+2)}}};f(.25,1,1.08),f(1,.32,.92),f(-.65,.78,.66);const d=new W;d.setAttribute("position",new T(h,3)),d.setAttribute("uv",new T(c,2)),d.setIndex(m),d.computeVertexNormals();const g=i[50].clone(),p=new w().subVectors(i[50],i[48]).normalize(),M=new w(0,1,0),y=new Ge().lookAt(new w(0,0,0),p.clone().negate(),M),S=new Te().setFromRotationMatrix(y),k=[Me([{z:-.28,y:.04,rx:.24,ryT:.22,ryB:.14},{z:-.06,y:.09,rx:.29,ryT:.27,ryB:.1},{z:.14,y:.11,rx:.24,ryT:.25,ryB:.06},{z:.34,y:.09,rx:.16,ryT:.15,ryB:.05},{z:.56,y:.13,rx:.18,ryT:.16,ryB:.06},{z:.7,y:.23,rx:.11,ryT:.11,ryB:.05}],8)];for(const u of[-1,1])k.push(Q([new w(u*.14,.27,.02),new w(u*.24,.42,-.24),new w(u*.33,.54,-.58),new w(u*.38,.68,-.94)],[.065,.052,.032,.008],5)),k.push(Q([new w(u*.24,.42,-.26),new w(u*.29,.58,-.4),new w(u*.3,.7,-.49)],[.038,.022,.006],4)),k.push(Q([new w(u*.15,.24,.3),new w(u*.25,.3,.14),new w(u*.31,.35,-.1)],[.036,.048,.012],4));const V=Y(k),E=Me([{z:-.18,y:-.04,rx:.2,ryT:.06,ryB:.1},{z:.08,y:-.05,rx:.18,ryT:.05,ryB:.1},{z:.36,y:-.04,rx:.13,ryT:.04,ryB:.08},{z:.58,y:.02,rx:.08,ryT:.04,ryB:.06}],6),N=Q([new w(0,-.1,.36),new w(0,-.22,.1),new w(0,-.32,-.26)],[.07,.045,.008],4),X=Y([E,N]),J=[],re=[0,.55,-.55,1.18,-1.18,1.85,-1.85,2.55,-2.55,Math.PI];for(let u=0;u<re.length;u++){const b=re[u],P=Math.sin(b),U=Math.cos(b),G=new w(P*.22,U*.2+.04,-.06-u%2*.08),D=new w(P*.52,U*.5+.08,-1),O=new w(U,-P,.15),L=.72+u%3*.24,_=.16+u%2*.06;J.push(xe(G,D,O,L,_,.14*(u%2===0?1:-1),6))}for(const u of[-1,1])J.push(xe(new w(u*.17,.11,.48),new w(u*.58,.18,-.92),new w(0,1,0),1.18,.068,u*.18,8));const ye=Y(J),ne=[];for(const u of[-1,1]){const b=new se(.18,.072);b.rotateY(u*1.18),b.rotateZ(u*-.34),b.translate(u*.235,.21,.16),ne.push(b)}const be=Y(ne),Z=[];for(const u of[-1,1]){const b=new ae(.032,.15,4);b.rotateX(Math.PI),b.translate(u*.11,.02,.5),Z.push(b);const P=new ae(.026,.12,4);P.rotateX(Math.PI),P.translate(u*.14,.02,.3),Z.push(P);const U=new ae(.022,.09,4);U.rotateX(Math.PI),U.translate(u*.18,.03,.12),Z.push(U)}const Se=Y(Z);return{body:d,skullAndHorns:V,jaw:X,mane:ye,eyes:be,fangs:Se,headPos:g,headQuat:S}}class tt{constructor(t,o){x(this,"slashes",[]);x(this,"rings",[]);x(this,"starbursts",[]);x(this,"needles",[]);x(this,"sprites",[]);x(this,"waterfalls",[]);x(this,"crowns",[]);x(this,"dragons",[]);x(this,"maxNeedles",68);x(this,"maxSprites",110);x(this,"particles",[]);x(this,"particleGeo");x(this,"particleMat");x(this,"particlePoints");x(this,"sparkScale",{value:typeof window>"u"?320:window.innerHeight*.42});x(this,"maxParticles",720);x(this,"particleCursor",0);x(this,"ambientTimer",0);x(this,"ambientEnabled");x(this,"wideArcGeo");x(this,"fullWheelGeo");x(this,"wheelThickGeo");x(this,"archArcGeo");x(this,"helixGeo");x(this,"bossArcGeo");x(this,"kickArcGeo");x(this,"waterfallOuterGeo");x(this,"waterfallInnerGeo");x(this,"crownSplashGeo");x(this,"dragonGeos");x(this,"ringPlaneGeo");x(this,"quadGeo");x(this,"tmpDir",new w);x(this,"tmpPos",new w);x(this,"tmpOff",new w);x(this,"tmpColorA",new H);x(this,"tmpColorB",new H);this.scene=t,this.ambientEnabled=(o==null?void 0:o.ambient)??!0,this.wideArcGeo=q(1.02,2.34,Math.PI*1.18,38,.24),this.fullWheelGeo=q(1.12,2.36,Math.PI*1.88,44,.26),this.wheelThickGeo=Ke(1.06,1.94,48,.085),this.archArcGeo=q(1.12,2.46,Math.PI*1.24,40,.16),this.helixGeo=Xe(1.42,-.58,.62,54),this.bossArcGeo=q(1.8,3.85,Math.PI*1.24,36,.34),this.kickArcGeo=q(.7,1.62,Math.PI*1.28,28,.22),this.waterfallOuterGeo=we(.42,.58,6.8,24),this.waterfallInnerGeo=we(.24,.36,6.8,16),this.crownSplashGeo=Ze(.42,1.56,1.48,28),this.dragonGeos=Qe(),this.ringPlaneGeo=new se(2.05,2.05,1,1),this.quadGeo=new se(1,1,1,1),this.particleGeo=Ee(this.maxParticles),this.particleMat=je(this.sparkScale),this.particlePoints=A(new Ce(this.particleGeo,this.particleMat)),this.particlePoints.frustumCulled=!1,t.add(this.particlePoints);for(let a=0;a<this.maxParticles;a++)this.particles.push({active:!1,pos:new w,vel:new w,color:new H(1,1,1),size:.2,age:0,life:1,gravity:0,drag:1,ambient:!1})}resize(t,o=1){this.sparkScale.value=Math.max(120,t*Math.min(o,2)*.34)}spawnSlash(t){const o=t.shape==="wheelThick"?this.wheelThickGeo:t.shape==="wheel"?this.fullWheelGeo:t.shape==="arch"?this.archArcGeo:t.shape==="helix"?this.helixGeo:t.shape==="boss"?this.bossArcGeo:t.shape==="kick"?this.kickArcGeo:this.wideArcGeo,a=t.fullLoop??t.shape==="wheelThick",s=new B({uniforms:{uProgress:{value:0},uTime:{value:0},uStyle:{value:qe(t.style)},uFullLoop:{value:a?1:0}},vertexShader:Ve,fragmentShader:We,transparent:!0,side:z,depthWrite:!1,fog:!1,blending:Ye(t.style)}),i=A(new F(o,s));i.position.copy(t.pos),i.rotation.order="YXZ",i.rotation.set(t.pitch??0,t.yaw,t.roll??0),i.scale.setScalar(t.scale??1),i.renderOrder=4,this.scene.add(i),this.slashes.push({mesh:i,mat:s,age:0,duration:t.duration??.34,spinSpeed:t.spinSpeed??3.8,expandRate:t.expandRate??(t.shape==="wheel"?.24:t.shape==="wheelThick"?.08:.2),follow:t.follow,offset:t.offset?t.offset.clone():new w(0,1.1,0),breakupSmoke:t.breakupSmoke??!1,smokeEmitted:!1,breakupRadius:t.breakupRadius??(t.scale??1)*1.65})}spawnWaterWheel(t,o,a,s,i){const h=(i==null?void 0:i.scale)??.94,c=(i==null?void 0:i.duration)??.54,m=-Math.PI*.48,n=(i==null?void 0:i.spinSpeed)??9.6,e=s?s.clone():new w(0,1.38,0);this.spawnSlash({style:"water",pos:t,yaw:o,pitch:.04,roll:m,scale:h,duration:c,spinSpeed:n,expandRate:.06,shape:"wheelThick",fullLoop:!0,follow:a,offset:e}),this.spawnSlash({style:"water",pos:t,yaw:o+.06,pitch:-.05,roll:m+.09,scale:h*1.07,duration:c*.94,spinSpeed:n*1.18,expandRate:.1,shape:"wheelThick",fullLoop:!0,follow:a,offset:e});const r=Math.sin(o),l=Math.cos(o);for(let f=0;f<10;f++){const d=f/10*Math.PI*2+Math.random()*.35,g=(1.35+Math.random()*.55)*h,p=Math.cos(d)*g,M=Math.sin(d)*g;this.tmpPos.set(t.x+r*p+(Math.random()-.5)*.24,Math.max(.14,t.y+M),t.z+l*p+(Math.random()-.5)*.24);const y=Math.sin(d)*3.8,S=-Math.cos(d)*3.4;this.spawnCelSprite(0,this.tmpPos,new w(r*y,S+.8,l*y),{life:.24+Math.random()*.22,startScale:.28+Math.random()*.2,endScale:.52+Math.random()*.26,gravity:-4.8,drag:.93,opacity:.92,renderOrder:5})}}spawnWhirlpoolVortex(t,o,a,s){const i=(s==null?void 0:s.scale)??.98,h=(s==null?void 0:s.duration)??.44,c=a?t.y-a.position.y:t.y;this.spawnSlash({style:"water",pos:this.tmpPos.set(t.x,t.y-.52,t.z),yaw:o,pitch:.18,roll:-.14,scale:i*.94,duration:h,spinSpeed:8.6,expandRate:.14,shape:"wheel",follow:a,offset:new w(0,c-.52,0)}),this.spawnSlash({style:"water",pos:this.tmpPos.set(t.x,t.y+.36,t.z),yaw:o+Math.PI*.72,pitch:-.2,roll:.16,scale:i*1.02,duration:h,spinSpeed:9.8,expandRate:.18,shape:"wheel",follow:a,offset:new w(0,c+.36,0)}),this.spawnSlash({style:"water",pos:t,yaw:o-.5,pitch:.04,roll:.06,scale:i*.98,duration:h*.96,spinSpeed:7.4,expandRate:.12,shape:"helix",follow:a,offset:new w(0,c-.06,0)}),this.spawnWaterFoamSplashes(t,10,{radius:1.55*i,heightSpan:.95,speedMin:2.2,speedMax:4.8,scaleMin:.3,scaleMax:.54,lifeMin:.22,lifeMax:.38})}spawnWaterfallPillar(t,o){const a=(o==null?void 0:o.scale)??1,s=(o==null?void 0:o.duration)??.62,i=A(new te);i.position.copy(t),i.scale.setScalar(a);const h=new B({uniforms:{uProgress:{value:0},uTime:{value:0},uInner:{value:0}},vertexShader:fe,fragmentShader:de,transparent:!0,side:z,depthWrite:!1,fog:!1,blending:R}),c=new B({uniforms:{uProgress:{value:0},uTime:{value:0},uInner:{value:1}},vertexShader:fe,fragmentShader:de,transparent:!0,side:z,depthWrite:!1,fog:!1,blending:R}),m=new B({uniforms:{uProgress:{value:0},uTime:{value:0}},vertexShader:oe,fragmentShader:me,transparent:!0,side:z,depthWrite:!1,fog:!1,blending:R}),n=A(new F(this.waterfallOuterGeo,h));n.renderOrder=4;const e=A(new F(this.waterfallInnerGeo,c));e.renderOrder=4;const r=A(new F(this.crownSplashGeo,m));r.renderOrder=5,r.scale.set(.55,.25,.55),i.add(n,e,r),this.scene.add(i),this.waterfalls.push({group:i,outerMat:h,innerMat:c,crownMat:m,crownMesh:r,age:0,duration:s,baseScale:a,splashTriggered:!1}),this.spawnGroundRing(t,.55*a,2.85*a,13433084,.44),this.spawnGroundRing(t,.85*a,4.45*a,3643605,.58)}spawnWaterGroundSplash(t,o=.74,a=.36){const s=new B({uniforms:{uProgress:{value:0},uTime:{value:0}},vertexShader:oe,fragmentShader:me,transparent:!0,side:z,depthWrite:!1,fog:!1,blending:R}),i=A(new F(this.crownSplashGeo,s));i.position.copy(t),i.rotation.y=Math.random()*Math.PI*2,i.scale.set(o*.55,o*.35,o*.55),i.renderOrder=5,this.scene.add(i),this.crowns.push({mesh:i,mat:s,age:0,duration:a,baseScale:o}),this.spawnGroundRing(t,.4*o,2.2*o,6806005,a*1.1),this.spawnWaterFoamSplashes(this.tmpPos.set(t.x,t.y+.35,t.z),7,{radius:.65*o,heightSpan:.35,speedMin:2.5,speedMax:5.5,upBias:3.4})}spawnWaterFoamSplashes(t,o,a){const s=(a==null?void 0:a.radius)??1.45,i=(a==null?void 0:a.heightSpan)??.45,h=(a==null?void 0:a.speedMin)??1.8,c=(a==null?void 0:a.speedMax)??4.2,m=(a==null?void 0:a.upBias)??1.2,n=(a==null?void 0:a.scaleMin)??.28,e=(a==null?void 0:a.scaleMax)??.54,r=(a==null?void 0:a.lifeMin)??.2,l=(a==null?void 0:a.lifeMax)??.38;for(let f=0;f<o;f++){const d=f/Math.max(1,o)*Math.PI*2+(Math.random()-.5)*.55,g=s*(.72+Math.random()*.42);this.tmpPos.set(t.x+Math.cos(d)*g,t.y+(Math.random()-.5)*i,t.z+Math.sin(d)*g);const p=h+Math.random()*(c-h),M=n+Math.random()*(e-n);this.spawnCelSprite(0,this.tmpPos,new w(Math.cos(d)*p,m+Math.random()*1.4,Math.sin(d)*p),{life:r+Math.random()*(l-r),startScale:M,endScale:M*1.65,gravity:-5.8,drag:.92,opacity:.94,renderOrder:5})}}spawnSunDragon(t,o,a,s){const i=(s==null?void 0:s.scale)??1.06,h=(s==null?void 0:s.duration)??.88,c=(s==null?void 0:s.spinSpeed)??6.8,m=s!=null&&s.offset?s.offset.clone():new w(0,1.28,0),n=A(new te);n.position.copy(t),n.rotation.order="YXZ",n.rotation.set(.08,o,-.09),n.scale.setScalar(i);const e=new B({uniforms:{uProgress:{value:0},uTime:{value:0}},vertexShader:pe,fragmentShader:Ne,transparent:!0,side:z,depthWrite:!1,fog:!1,blending:R}),r=(E,N=Ae)=>new B({uniforms:{uProgress:{value:0},uTime:{value:0},uPart:{value:E}},vertexShader:pe,fragmentShader:Re,transparent:!0,side:N,depthWrite:!1,fog:!1,blending:R}),l=r(0,z),f=r(1,z),d=r(2,z),g=r(3,z),p=A(new F(this.dragonGeos.body,e));p.renderOrder=4,n.add(p);const M=A(new te);M.position.copy(this.dragonGeos.headPos),M.quaternion.copy(this.dragonGeos.headQuat),M.scale.setScalar(1.22);const y=A(new F(this.dragonGeos.skullAndHorns,l));y.renderOrder=5;const S=A(new F(this.dragonGeos.jaw,l));S.position.set(0,-.02,.02),S.rotation.x=.56,S.renderOrder=5;const C=A(new F(this.dragonGeos.mane,f));C.renderOrder=5;const k=A(new F(this.dragonGeos.eyes,d));k.renderOrder=6;const V=A(new F(this.dragonGeos.fangs,g));V.renderOrder=6,M.add(y,S,C,k,V),n.add(M),this.scene.add(n),this.dragons.push({carrier:n,headGroup:M,jawMesh:S,maneMesh:C,bodyMat:e,headMat:l,maneMat:f,eyeMat:d,fangMat:g,age:0,duration:h,spinSpeed:c,scale:i,follow:a,offset:m,shardTimer:0,smokeEmitted:!1,smokeMidEmitted:!1}),this.spawnFlameShards(t,10,1.85*i)}spawnFlameShards(t,o,a=1.65){for(let s=0;s<o;s++){const i=s/Math.max(1,o)*Math.PI*2+(Math.random()-.5)*.45,h=a*(.76+Math.random()*.46);this.tmpPos.set(t.x+Math.cos(i)*h,t.y+(Math.random()-.35)*.95,t.z+Math.sin(i)*h);const c=1.8+Math.random()*3.8,m=2.6+Math.random()*2.8,n=Math.cos(i)*c-Math.sin(i)*m,e=Math.sin(i)*c+Math.cos(i)*m,r=.28+Math.random()*.26;this.spawnCelSprite(1,this.tmpPos,new w(n,1.1+Math.random()*2.2,e),{life:.26+Math.random()*.26,startScale:r,endScale:r*.22,gravity:.6,drag:.93,opacity:.98,angVel:(Math.random()-.5)*7.5,renderOrder:5})}}spawnSmokePuffs(t,o,a=1.7){for(let s=0;s<o;s++){const i=s/Math.max(1,o)*Math.PI*2+(Math.random()-.5)*.5,h=a*(.68+Math.random()*.44);this.tmpPos.set(t.x+Math.cos(i)*h,Math.max(.28,t.y+(Math.random()-.35)*.85),t.z+Math.sin(i)*h);const c=.55+Math.random()*.45;this.spawnCelSprite(2,this.tmpPos,new w(Math.cos(i)*1.1,.85+Math.random()*1.25,Math.sin(i)*1.1),{life:.46+Math.random()*.36,startScale:c,endScale:c*1.95,gravity:.55,drag:.94,opacity:.4+Math.random()*.12,angVel:(Math.random()-.5)*1.8,renderOrder:3})}}spawnDashBurst(t,o){const a=Math.hypot(o.x,o.z),s=a>1e-4?o.x/a:0,i=a>1e-4?o.z/a:1,h=-i,c=s,m=[15921388,14737890,14081495];for(let n=0;n<10;n++){if(this.needles.length>=this.maxNeedles){const k=this.needles.shift();this.scene.remove(k.mesh),k.mat.dispose()}const e=.25+Math.random()*1.25,r=(Math.random()-.5)*1.05,l=.48+n/9*1.12+(Math.random()-.5)*.12,f=6.5+Math.random()*6.5,d=new w(-s*f,0,-i*f),g=new w(-s,0,-i),p=1.05+Math.random()*1.15,M=.026+Math.random()*.028,y=new B({uniforms:{uColor:{value:new H(m[n%m.length])},uOpacity:{value:.92},uVelDir:{value:g},uLength:{value:p},uWidth:{value:M}},vertexShader:ve,fragmentShader:ge,transparent:!0,depthWrite:!1,fog:!1,blending:R,side:z}),S=new w(t.x-s*e+h*r,t.y+l,t.z-i*e+c*r),C=A(new F(this.quadGeo,y));C.position.copy(S),C.frustumCulled=!1,C.renderOrder=5,this.scene.add(C),this.needles.push({mesh:C,mat:y,pos:S,vel:d,age:0,life:.2+Math.random()*.12,length:p,width:M,gravity:0,drag:.95})}this.spawnDustScuff(t,this.tmpDir.set(-s,0,-i),9,1)}spawnDustScuff(t,o,a=5,s=.65){const i=Math.hypot(o.x,o.z),h=i>1e-4?o.x/i:0,c=i>1e-4?o.z/i:-1,m=-c,n=h;for(let e=0;e<a;e++){const r=e/Math.max(1,a-1),l=(.12+r*1.15)*s,f=(Math.random()-.5)*.58*s;this.tmpPos.set(t.x+h*l+m*f,t.y+(.14+Math.random()*.3)*s,t.z+c*l+n*f);const d=(1.6+(1-r*.45)*3)*s,g=(.34+(1-r*.3)*.34+Math.random()*.16)*s;this.spawnCelSprite(3,this.tmpPos,new w(h*d+m*(Math.random()-.5)*1.1,(.65+Math.random()*1.05)*s,c*d+n*(Math.random()-.5)*1.1),{life:.34+Math.random()*.24,startScale:g,endScale:g*1.85,gravity:-.4,drag:.91,opacity:.84,angVel:(Math.random()-.5)*2.2,renderOrder:2})}}spawnCelSprite(t,o,a,s){if(this.sprites.length>=this.maxSprites){const n=this.sprites.shift();this.scene.remove(n.mesh),n.mat.dispose()}const i=Math.random()*Math.PI*2,h=new B({uniforms:{uMode:{value:t},uProgress:{value:0},uOpacity:{value:s.opacity},uScale:{value:s.startScale},uAngle:{value:i},uSeed:{value:Math.random()*19.7}},vertexShader:ue,fragmentShader:He,transparent:!0,depthWrite:!1,fog:!1,blending:R,side:z}),c=A(new F(this.quadGeo,h)),m=o.clone();c.position.copy(m),c.frustumCulled=!1,c.renderOrder=s.renderOrder,this.scene.add(c),this.sprites.push({mesh:c,mat:h,pos:m,vel:a,age:0,life:s.life,startScale:s.startScale,endScale:s.endScale,angle:i,angVel:s.angVel??(Math.random()-.5)*3,gravity:s.gravity,drag:s.drag,maxOpacity:s.opacity})}spawnGroundRing(t,o,a,s,i=.5){const h=new B({uniforms:{uColor:{value:new H(s)},uProgress:{value:0},uSeed:{value:Math.random()*17.3}},vertexShader:oe,fragmentShader:Le,transparent:!0,side:z,fog:!1,blending:K,depthWrite:!1}),c=A(new F(this.ringPlaneGeo,h));c.rotation.x=-Math.PI*.5,c.position.set(t.x,t.y+.08,t.z),c.scale.setScalar(o),c.renderOrder=2,this.scene.add(c),this.rings.push({mesh:c,mat:h,age:0,duration:i,startR:o,endR:a})}spawnStarburst(t,o=16512622,a=2.6,s=.24){const i=new B({uniforms:{uColor:{value:new H(o)},uOpacity:{value:1},uScale:{value:a*.35},uAngle:{value:(Math.random()-.5)*.5},uSeed:{value:Math.random()*12.6}},vertexShader:ue,fragmentShader:_e,transparent:!0,depthWrite:!1,fog:!1,blending:K,side:z}),h=A(new F(this.quadGeo,i));h.position.copy(t),h.frustumCulled=!1,h.renderOrder=6,this.scene.add(h),this.starbursts.push({mesh:h,mat:i,age:0,duration:s,baseScale:a})}spawnNeedleSparks(t,o,a,s){const i=(s==null?void 0:s.speedMin)??9.5,h=(s==null?void 0:s.speedMax)??19,c=(s==null?void 0:s.lengthMin)??.42,m=(s==null?void 0:s.lengthMax)??1.05,n=(s==null?void 0:s.width)??.042,e=(s==null?void 0:s.lifeMin)??.14,r=(s==null?void 0:s.lifeMax)??.3,l=(s==null?void 0:s.upBias)??1.2,f=(s==null?void 0:s.gravity)??-6,d=(s==null?void 0:s.spread)??.3;for(let g=0;g<o;g++){if(this.needles.length>=this.maxNeedles){const X=this.needles.shift();this.scene.remove(X.mesh),X.mat.dispose()}const p=Math.random()*Math.PI*2,M=(Math.random()-.42)*.65,y=i+Math.random()*(h-i),S=new w(Math.cos(p)*Math.cos(M)*y,Math.sin(M)*y+l,Math.sin(p)*Math.cos(M)*y),C=S.clone().normalize(),k=c+Math.random()*(m-c),V=new B({uniforms:{uColor:{value:new H(a)},uOpacity:{value:1},uVelDir:{value:C},uLength:{value:k},uWidth:{value:n}},vertexShader:ve,fragmentShader:ge,transparent:!0,depthWrite:!1,fog:!1,blending:K,side:z}),E=new w(t.x+(Math.random()-.5)*d,t.y+(Math.random()-.5)*d*.7,t.z+(Math.random()-.5)*d),N=A(new F(this.quadGeo,V));N.position.copy(E),N.frustumCulled=!1,N.renderOrder=5,this.scene.add(N),this.needles.push({mesh:N,mat:V,pos:E,vel:S,age:0,life:e+Math.random()*(r-e),length:k,width:n,gravity:f,drag:.91})}}burst(t,o,a){this.tmpColorA.setHex(a.colorA),this.tmpColorB.setHex(a.colorB??a.colorA);const s=a.speedMin??2.5,i=a.speedMax??8,h=a.upBias??2.2,c=a.sizeMin??.16,m=a.sizeMax??.36,n=a.lifeMin??.25,e=a.lifeMax??.72,r=a.spread??.35;for(let l=0;l<o;l++){const f=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.maxParticles;const d=Math.random()*Math.PI*2,g=(Math.random()-.35)*Math.PI,p=s+Math.random()*(i-s);f.active=!0,f.ambient=!1,f.pos.set(t.x+(Math.random()-.5)*r,t.y+(Math.random()-.5)*r,t.z+(Math.random()-.5)*r),f.vel.set(Math.cos(d)*Math.cos(g)*p,Math.sin(g)*p+h,Math.sin(d)*Math.cos(g)*p),f.color.copy(this.tmpColorA).lerp(this.tmpColorB,Math.random()),f.size=c+Math.random()*(m-c),f.age=0,f.life=n+Math.random()*(e-n),f.gravity=a.gravity??-9.5,f.drag=.94}}spawnParryBurst(t){this.spawnStarburst(t,16512622,2.75,.3),this.spawnStarburst(t,15126832,1.85,.22),this.spawnSlash({style:"parry",pos:t,yaw:Math.random()*Math.PI*2,pitch:Math.PI*.48,scale:.62,duration:.24,spinSpeed:8.5,shape:"wheel"}),this.spawnNeedleSparks(t,18,16512622,{speedMin:10,speedMax:21,lengthMin:.48,lengthMax:1.18,width:.044,lifeMin:.16,lifeMax:.32,upBias:1.8,gravity:-8,spread:.14}),this.burst(t,26,{colorA:16512622,colorB:16514807,speedMin:4.5,speedMax:13.5,upBias:2.6,sizeMin:.15,sizeMax:.34,lifeMin:.2,lifeMax:.48,gravity:-11,spread:.14})}spawnAmbient(t,o){const a=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.maxParticles,a.active=!0,a.ambient=!0,a.age=0,a.drag=.995;const s=t.x+(Math.random()-.5)*32,i=t.z+(Math.random()-.5)*34-5;o==="wisteria"?(a.pos.set(s,t.y+2.5+Math.random()*4.5,i),a.vel.set((Math.random()-.5)*1.1,-.65-Math.random()*.45,(Math.random()-.5)*.8),a.color.setHex(Math.random()>.38?13149420:15255796),a.size=.16+Math.random()*.13,a.life=3.2+Math.random()*2,a.gravity=0):o==="forest"?(a.pos.set(s,t.y+.6+Math.random()*4.8,i),a.vel.set((Math.random()-.5)*.7,.25+Math.random()*.3,(Math.random()-.5)*.7),a.color.setHex(Math.random()>.4?8046031:9350852),a.size=.15+Math.random()*.12,a.life=3+Math.random()*2,a.gravity=0):o==="village"||o==="courtyard"?(a.pos.set(s,t.y+.2+Math.random()*2.2,i),a.vel.set((Math.random()-.5)*1.4,1.3+Math.random()*2.1,(Math.random()-.5)*1.4),a.color.setHex(Math.random()>.42?15426348:16569198),a.size=.14+Math.random()*.12,a.life=2+Math.random()*1.8,a.gravity=.2):(a.pos.set(s,t.y+.4+Math.random()*5.2,i),a.vel.set((Math.random()-.5)*.8,.6+Math.random()*.65,(Math.random()-.5)*.8),a.color.setHex(Math.random()>.38?15914139:15250790),a.size=.16+Math.random()*.14,a.life=3.4+Math.random()*2.2,a.gravity=0)}update(t,o,a){for(let n=this.slashes.length-1;n>=0;n--){const e=this.slashes[n];e.age+=t;const r=e.age/e.duration;if(r>=1){this.scene.remove(e.mesh),e.mat.dispose(),this.slashes.splice(n,1);continue}e.mat.uniforms.uProgress.value=r,e.mat.uniforms.uTime.value=e.age,e.mesh.rotateY(e.spinSpeed*t),e.mesh.scale.multiplyScalar(1+e.expandRate*t),e.follow&&e.mesh.position.copy(e.follow.position).add(e.offset),e.breakupSmoke&&!e.smokeEmitted&&r>=.56&&(e.smokeEmitted=!0,this.tmpOff.copy(e.mesh.position),this.spawnFlameShards(this.tmpOff,8,e.breakupRadius),this.spawnSmokePuffs(this.tmpOff,7,e.breakupRadius*.96))}for(let n=this.waterfalls.length-1;n>=0;n--){const e=this.waterfalls[n];e.age+=t;const r=e.age/e.duration;if(r>=1){this.scene.remove(e.group),e.outerMat.dispose(),e.innerMat.dispose(),e.crownMat.dispose(),this.waterfalls.splice(n,1);continue}e.outerMat.uniforms.uProgress.value=r,e.outerMat.uniforms.uTime.value=e.age,e.innerMat.uniforms.uProgress.value=r,e.innerMat.uniforms.uTime.value=e.age,e.crownMat.uniforms.uProgress.value=r,e.crownMat.uniforms.uTime.value=e.age,e.group.rotation.y+=1.4*t;const l=r<.22?I.lerp(.42,1.16,r/.22):I.lerp(1.16,1.38,(r-.22)/.78),f=r<.24?I.lerp(.28,1.18,r/.24):I.lerp(1.18,.72,(r-.24)/.76);e.crownMesh.scale.set(l,f,l),!e.splashTriggered&&r>=.14&&(e.splashTriggered=!0,this.tmpOff.set(e.group.position.x,e.group.position.y+.45,e.group.position.z),this.spawnWaterFoamSplashes(this.tmpOff,10,{radius:.95*e.baseScale,heightSpan:.55,speedMin:3,speedMax:6.4,upBias:3.8,scaleMin:.34,scaleMax:.62}))}for(let n=this.crowns.length-1;n>=0;n--){const e=this.crowns[n];e.age+=t;const r=e.age/e.duration;if(r>=1){this.scene.remove(e.mesh),e.mat.dispose(),this.crowns.splice(n,1);continue}e.mat.uniforms.uProgress.value=r,e.mat.uniforms.uTime.value=e.age;const l=e.baseScale*I.lerp(.58,1.32,Math.pow(r,.55)),f=e.baseScale*(r<.28?I.lerp(.35,1.15,r/.28):I.lerp(1.15,.62,(r-.28)/.72));e.mesh.scale.set(l,f,l)}for(let n=this.dragons.length-1;n>=0;n--){const e=this.dragons[n];e.age+=t;const r=e.age/e.duration;if(r>=1){this.scene.remove(e.carrier),e.bodyMat.dispose(),e.headMat.dispose(),e.maneMat.dispose(),e.eyeMat.dispose(),e.fangMat.dispose(),this.dragons.splice(n,1);continue}e.bodyMat.uniforms.uProgress.value=r,e.bodyMat.uniforms.uTime.value=e.age,e.headMat.uniforms.uProgress.value=r,e.headMat.uniforms.uTime.value=e.age,e.maneMat.uniforms.uProgress.value=r,e.maneMat.uniforms.uTime.value=e.age,e.eyeMat.uniforms.uProgress.value=r,e.eyeMat.uniforms.uTime.value=e.age,e.fangMat.uniforms.uProgress.value=r,e.fangMat.uniforms.uTime.value=e.age;const l=e.spinSpeed*(1-r*.42);e.carrier.rotateY(l*t);const f=r<.14?I.lerp(.58,1,r/.14):1+(r-.14)*.14;e.carrier.scale.setScalar(e.scale*f),e.follow&&e.carrier.position.copy(e.follow.position).add(e.offset),e.jawMesh.rotation.x=.54+Math.sin(e.age*18)*.11;const d=1+Math.sin(e.age*24)*.08;e.maneMesh.scale.set(d,d,1+Math.cos(e.age*20)*.06),e.shardTimer+=t,e.shardTimer>=.11&&r<.78&&(e.shardTimer-=.11,this.tmpOff.copy(e.carrier.position),this.spawnFlameShards(this.tmpOff,4,1.85*e.scale)),!e.smokeMidEmitted&&r>=.46&&(e.smokeMidEmitted=!0,this.tmpOff.copy(e.carrier.position),this.spawnSmokePuffs(this.tmpOff,5,1.75*e.scale)),!e.smokeEmitted&&r>=.68&&(e.smokeEmitted=!0,this.tmpOff.copy(e.carrier.position),this.spawnFlameShards(this.tmpOff,10,1.95*e.scale),this.spawnSmokePuffs(this.tmpOff,9,1.85*e.scale))}for(let n=this.rings.length-1;n>=0;n--){const e=this.rings[n];e.age+=t;const r=e.age/e.duration;if(r>=1){this.scene.remove(e.mesh),e.mat.dispose(),this.rings.splice(n,1);continue}const l=1-Math.pow(1-r,2.4);e.mesh.scale.setScalar(I.lerp(e.startR,e.endR,l)),e.mat.uniforms.uProgress.value=r}for(let n=this.starbursts.length-1;n>=0;n--){const e=this.starbursts[n];e.age+=t;const r=e.age/e.duration;if(r>=1){this.scene.remove(e.mesh),e.mat.dispose(),this.starbursts.splice(n,1);continue}const l=r<.18?I.lerp(.32,1.12,r/.18):I.lerp(1.12,.72,(r-.18)/.82),f=r<.12?r/.12:Math.pow(1-(r-.12)/.88,1.75);e.mat.uniforms.uScale.value=e.baseScale*l,e.mat.uniforms.uOpacity.value=f}for(let n=this.needles.length-1;n>=0;n--){const e=this.needles[n];e.age+=t;const r=e.age/e.life;if(r>=1){this.scene.remove(e.mesh),e.mat.dispose(),this.needles.splice(n,1);continue}e.vel.y+=e.gravity*t,e.vel.multiplyScalar(Math.pow(e.drag,t*60)),e.pos.addScaledVector(e.vel,t),e.mesh.position.copy(e.pos);const l=e.vel.length();l>.001&&(this.tmpDir.copy(e.vel).divideScalar(l),e.mat.uniforms.uVelDir.value.copy(this.tmpDir)),e.mat.uniforms.uLength.value=e.length*(1-r*.42),e.mat.uniforms.uWidth.value=e.width*(1-r*.58),e.mat.uniforms.uOpacity.value=(1-r*r)*.94}for(let n=this.sprites.length-1;n>=0;n--){const e=this.sprites[n];e.age+=t;const r=e.age/e.life;if(r>=1){this.scene.remove(e.mesh),e.mat.dispose(),this.sprites.splice(n,1);continue}e.vel.y+=e.gravity*t,e.vel.multiplyScalar(Math.pow(e.drag,t*60)),e.pos.addScaledVector(e.vel,t),e.mesh.position.copy(e.pos),e.angle+=e.angVel*t;const l=r<.14?r/.14:1-Math.pow((r-.14)/.86,1.55);e.mat.uniforms.uProgress.value=r,e.mat.uniforms.uAngle.value=e.angle,e.mat.uniforms.uScale.value=I.lerp(e.startScale,e.endScale,Math.pow(r,.72)),e.mat.uniforms.uOpacity.value=e.maxOpacity*l}if(this.ambientEnabled){this.ambientTimer+=t;const n=a==="courtyard"?.036:.052;for(;this.ambientTimer>=n;)this.ambientTimer-=n,this.spawnAmbient(o,a)}const s=this.particleGeo.getAttribute("position"),i=this.particleGeo.getAttribute("aColor"),h=this.particleGeo.getAttribute("aSize"),c=this.particleGeo.getAttribute("aAlpha");let m=!1;for(let n=0;n<this.maxParticles;n++){const e=this.particles[n];if(!e.active){c.setX(n,0);continue}if(e.age+=t,e.age>=e.life){e.active=!1,c.setX(n,0);continue}m=!0,e.vel.y+=e.gravity*t,e.vel.multiplyScalar(Math.pow(e.drag,t*60)),e.pos.addScaledVector(e.vel,t);const r=e.age/e.life,l=e.ambient?Math.sin(r*Math.PI)*.72:1-r*r;s.setXYZ(n,e.pos.x,e.pos.y,e.pos.z),i.setXYZ(n,e.color.r,e.color.g,e.color.b),h.setX(n,e.size*(e.ambient?1:1-r*.45)),c.setX(n,l)}this.particlePoints.visible=m,s.needsUpdate=!0,i.needsUpdate=!0,h.needsUpdate=!0,c.needsUpdate=!0}clear(){for(const o of this.slashes)this.scene.remove(o.mesh),o.mat.dispose();this.slashes.length=0;for(const o of this.waterfalls)this.scene.remove(o.group),o.outerMat.dispose(),o.innerMat.dispose(),o.crownMat.dispose();this.waterfalls.length=0;for(const o of this.crowns)this.scene.remove(o.mesh),o.mat.dispose();this.crowns.length=0;for(const o of this.dragons)this.scene.remove(o.carrier),o.bodyMat.dispose(),o.headMat.dispose(),o.maneMat.dispose(),o.eyeMat.dispose(),o.fangMat.dispose();this.dragons.length=0;for(const o of this.rings)this.scene.remove(o.mesh),o.mat.dispose();this.rings.length=0;for(const o of this.starbursts)this.scene.remove(o.mesh),o.mat.dispose();this.starbursts.length=0;for(const o of this.needles)this.scene.remove(o.mesh),o.mat.dispose();this.needles.length=0;for(const o of this.sprites)this.scene.remove(o.mesh),o.mat.dispose();this.sprites.length=0;for(const o of this.particles)o.active=!1;const t=this.particleGeo.getAttribute("aAlpha");t.array.fill(0),t.needsUpdate=!0,this.particlePoints.visible=!1}dispose(){this.clear(),this.scene.remove(this.particlePoints),this.particleGeo.dispose(),this.particleMat.dispose(),this.wideArcGeo.dispose(),this.fullWheelGeo.dispose(),this.wheelThickGeo.dispose(),this.archArcGeo.dispose(),this.helixGeo.dispose(),this.bossArcGeo.dispose(),this.kickArcGeo.dispose(),this.waterfallOuterGeo.dispose(),this.waterfallInnerGeo.dispose(),this.crownSplashGeo.dispose(),this.dragonGeos.body.dispose(),this.dragonGeos.skullAndHorns.dispose(),this.dragonGeos.jaw.dispose(),this.dragonGeos.mane.dispose(),this.dragonGeos.eyes.dispose(),this.dragonGeos.fangs.dispose(),this.ringPlaneGeo.dispose(),this.quadGeo.dispose()}}export{tt as AnimeVfx};
