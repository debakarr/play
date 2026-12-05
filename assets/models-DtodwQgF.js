import{styleSkinnedCharacter as _,SkinnedRigHelper as W,CombatAnimPlayer as I,SecondarySpringSolver as K,BladeTrailRibbon as C,bakeFormaLayers as N}from"./formaStyle-N2_8DKO_.js";import{animeToonMaterial as Y,attachOutline as O,outlineGroup as $}from"./toon-nvBfe3A-.js";import{G as g,Z as H,A,V as S,t as R,aq as J,ab as Z,af as B,aL as Q,aN as ee,ag as oe,a4 as q,D,b as F,as as ae,C as G,aj as te,ak as se}from"./three.module-aT1DfkgG.js";import"./BufferGeometryUtils-C9DWRM4i.js";import"./SkeletonUtils-BCVmgslc.js";const ne=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ie=`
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
}`,re=`
uniform float uTime;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  float tip = smoothstep(0.15, 1.0, uv.y);
  p.x += sin(uv.y * 9.0 - uTime * 14.0 + position.z * 12.0) * 0.025 * tip;
  p.z += cos(uv.y * 8.0 - uTime * 12.0 + position.x * 12.0) * 0.025 * tip;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,le=`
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
}`;function me(){const a=new B({uniforms:{uColor:{value:new G(3723519)},uOpacity:{value:0},uTime:{value:0}},vertexShader:ne,fragmentShader:ie,transparent:!0,side:D,blending:A,depthWrite:!1}),o=new se(.005,.015,.72,8,6,!0),e=new R(o,a);return e.position.set(0,.49,0),e.visible=!1,e.userData.isVfx=!0,e.userData.noOutline=!0,{mesh:e,mat:a}}function j(a,o){const e=new B({uniforms:{uCoreColor:{value:new G(1.16,.78,.94)},uOuterColor:{value:new G(.96,.14,.42)},uOpacity:{value:0},uTime:{value:0}},vertexShader:re,fragmentShader:le,transparent:!0,side:D,blending:A,depthWrite:!1}),t=new te(a,o,10,5,!0);t.translate(0,o*.42,0);const i=new R(t,e);return i.visible=!1,i.userData.isVfx=!0,i.userData.noOutline=!0,{mesh:i,mat:e}}const ce=`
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
}`,pe=`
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
}`,X=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,he=`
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
}`,de=`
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
}`;function V(a){a.traverse(o=>{const e=o;if(!e.isMesh||e.userData.isVfx)return;const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i&&(i instanceof H&&!i.map?i.color.r>.94&&i.color.g>.94&&i.color.b>.94&&i.color.setRGB(.84,.89,.93):i instanceof ae&&!i.map&&i.color.r>.92&&i.color.g>.91&&i.color.b>.89&&i.color.multiply(new G(.84,.9,.95)))})}function ye(a,o){const e=new g,t=[];let i=e,n=[];if(o!=null&&o.tanjiro){const c=_(o.tanjiro,{tex:a,outlineThickness:.0045,trackFlashMats:t});i=c,n=c.userData.animations??[],V(c),e.add(c)}const s=new W(e),p=new I(i,n),u=new K(i),w=s.bone("WeaponBone")??e,{mesh:M,mat:k}=me();w.add(M);const m=new S(0,.14,0),l=new S(0,.88,0),r=new C(e,w,m,l,"water",20);return{root:e,skel:s,anim:p,springs:u,bladeTrail:r,swordPivot:w,bladeGlow:M,bladeGlowMat:k,swordTipLocal:l,swordBaseLocal:m,hitFlashMats:t}}function be(a,o){if(a.anim.hasClips()){const r=a.anim.resolveDt(o.time,o.dt),c=Math.min(1,Math.max(0,o.speed));if(a.springs.preMixer(),o.snap){const v=o.comboChain&&a.anim.has("combo_chain")?"combo_chain":o.victoryPose?"victory":o.attackKind!=="none"?o.attackKind:o.dashT>0?"dash":o.hurtT>0?"hurt":o.parrying?"parry":o.titleShowcase||c<.08?"idle":o.sprinting?"run":"walk";a.anim.snapLoop(v,o.time,r)}else if(o.comboChain&&a.anim.has("combo_chain"))a.anim.playLoop("combo_chain",r,.12,1,o.time);else if(o.victoryPose)a.anim.playLoop("victory",r,.2,1,o.time);else if(o.attackKind!=="none")o.playgroundLoop?a.anim.playLoop(o.attackKind,r,.12,1,o.time):a.anim.playPhase(o.attackKind,o.attackT,r,.055,o.attackDuration);else if(o.dashT>0)o.playgroundLoop?a.anim.playLoop("dash",r,.1,1,o.time):a.anim.playPhase("dash",o.dashT,r,.05,o.dashDuration??.28);else if(o.hurtT>0)o.playgroundLoop?a.anim.playLoop("hurt",r,.1,1,o.time):a.anim.playPhase("hurt",1-Math.min(1,o.hurtT),r,.05,.32);else if(o.parrying)a.anim.playLoop("parry",r,.08,1,o.time);else if(o.playgroundLoop)o.titleShowcase||c<.08?a.anim.playLoop("idle",r,.16,1,o.time):o.sprinting?a.anim.playLoop("run",r,.12,1,o.time):a.anim.playLoop("walk",r,.14,1,o.time);else if(o.titleShowcase)a.anim.playLoop("idle",r,.16,1,o.time);else{const v=o.sprinting?Math.max(.55,c):Math.min(.5,c);a.anim.playLocomotion({idleClip:"idle",walkClip:"walk",runClip:"run",speed:v,dt:r,fadeSec:.14})}a.springs.postMixer(r,o.time,o.motion);const h=a.bladeGlowMat.uniforms.uOpacity.value;let f=0;o.bladeElement==="water"?(a.bladeGlowMat.uniforms.uColor.value.setHex(3723519),a.bladeTrail.setStyle("water"),f=.44):o.bladeElement==="sun"?(a.bladeGlowMat.uniforms.uColor.value.setHex(16742938),a.bladeTrail.setStyle("sun"),f=.62):o.bladeElement==="surge"&&(a.bladeGlowMat.uniforms.uColor.value.setHex(16764992),a.bladeTrail.setStyle("surge"),f=.68);const x=h+(f-h)*Math.min(1,r*14);a.bladeGlowMat.uniforms.uOpacity.value=x,a.bladeGlowMat.uniforms.uTime.value=o.time,a.bladeGlow.visible=x>.02;const y=o.attackKind!=="none"||!!o.comboChain||o.dashT>0,d=o.bladeElement==="sun"||o.bladeElement==="surge"?.96:.84;a.bladeTrail.update(r,o.time,y,d);return}const e=a.skel;e.reset();const t=Math.min(1,Math.max(0,o.speed)),i=o.sprinting?11.4:7.8,n=o.time*i,s=Math.sin(n)*t,p=Math.abs(Math.cos(n))*t,u=.44,w=-.44,M=o.sprinting?.36*t:.1*t,k=o.airY+(o.sprinting?p*.075-.04*t:p*.03);e.offset("Pelvis",0,k,0),e.pose("Pelvis",0,0,0),e.pose("Spine",M*.55,Math.sin(n)*.07*t,0),e.pose("Chest",M*.45,Math.sin(n)*.06*t,0),e.pose("Neck",-M*.35,0,0),e.pose("Head",-M*.45,0,0);const m=o.sprinting?.85:.5;e.pose("Thigh.L",-s*m,0,0),e.pose("Thigh.R",s*m,0,0),e.pose("Shin.L",Math.max(0,s)*(o.sprinting?1.05:.58)+.06,0,0),e.pose("Shin.R",Math.max(0,-s)*(o.sprinting?1.05:.58)+.06,0,0),e.pose("Foot.L",-Math.max(0,s)*.28,0,0),e.pose("Foot.R",-Math.max(0,-s)*.28,0,0),e.pose("UpperArm.L",s*.65+(o.sprinting?.35:-.08),0,w+.08),e.pose("Forearm.L",o.sprinting?-.95*t:-.35,0,0),e.pose("UpperArm.R",-.26-s*.22,.18,u-.1),e.pose("Forearm.R",-.52,-.14,0),e.pose("Hand.R",.12,.1,.06),e.pose("WeaponBone",.06,.08,0);const l=Math.sin(o.time*13)*.06*t;if(e.pose("HaoriBack",.12+(o.sprinting?.58*t:.22*t)+l,0,0),e.pose("ScabbardBone",(o.sprinting?.16*t:.04*t)+s*.05,0,0),o.titleShowcase||t<.08&&o.attackKind==="none"){const r=Math.sin(o.time*2.4);e.offset("Pelvis",0,o.airY+r*.012,0),e.pose("Spine",.04+r*.018,-.18,0),e.pose("Chest",.04+r*.014,-.14,0),e.pose("Head",-.04,.28,0),e.pose("Thigh.R",-.14,.06,.03),e.pose("Shin.R",.2,0,0),e.pose("Thigh.L",.14,-.06,-.03),e.pose("Shin.L",.14,0,0),e.pose("UpperArm.R",.16,-.22,u-.14),e.pose("Forearm.R",-.36,-.1,.08),e.pose("WeaponBone",.42,-.26,-.12),e.pose("UpperArm.L",-.14,-.22,w+.08),e.pose("Forearm.L",-.42,.18,0),e.pose("HaoriBack",.12+Math.sin(o.time*3.1)*.04,0,0)}if(o.victoryPose){const r=Math.sin(o.time*2);e.offset("Pelvis",0,r*.01,0),e.pose("Spine",.04,.14,0),e.pose("Chest",.03,.1,0),e.pose("Head",-.06,-.2,0),e.pose("UpperArm.R",-.18,.15,u-.18),e.pose("Forearm.R",-.36,0,0),e.pose("WeaponBone",.22,.1,0),e.pose("UpperArm.L",-.1,-.12,w+.08),e.pose("Forearm.L",-.24,0,0)}if(o.dashT>0){const r=Math.sin(o.dashT*Math.PI);e.pose("Spine",.28*r,-.2*r,0),e.pose("Chest",.22*r,-.16*r,0),e.pose("UpperArm.R",-.78,-.45,u-.15),e.pose("Forearm.R",-.82,0,0),e.pose("WeaponBone",.12,-.65,.35),e.pose("HaoriBack",.78*r,0,0)}else o.parrying&&(e.pose("Spine",.08,-.24,0),e.pose("Chest",.06,-.18,0),e.pose("Head",-.06,.32,0),e.pose("UpperArm.R",-1.08,.58,u-.28),e.pose("Forearm.R",-.88,.18,.24),e.pose("WeaponBone",-.25,-.72,.85),e.pose("UpperArm.L",-.92,-.42,w+.22),e.pose("Forearm.L",-.85,0,0));if(o.attackKind!=="none"){const r=Math.min(1,Math.max(0,o.attackT)),c=r<.35?r/.35:1-Math.pow(1-r,3);if(e.pose("HaoriBack",.68,0,0),o.attackKind==="combo1"){const h=F.lerp(-1.05,1.18,c);e.pose("Spine",.14,h*.5,0),e.pose("Chest",.14,h*.5,-.1),e.pose("UpperArm.R",-1.02,h*.45+.28,-.45),e.pose("Forearm.R",-.26,0,0),e.pose("WeaponBone",.08,-.18,.35)}else if(o.attackKind==="combo2"){const h=F.lerp(1.15,-1.15,c);e.pose("Spine",.12,h*.5,0),e.pose("Chest",.12,h*.5,.12),e.pose("UpperArm.R",-1.28+c*.38,h*.45,-.2),e.pose("Forearm.R",-.22,0,0),e.pose("WeaponBone",-.12,.18,-.28)}else if(o.attackKind==="combo3")e.pose("Pelvis",0,c*Math.PI*2,0),e.pose("Spine",.16,.14,-.1),e.pose("Chest",.16,.12,-.1),e.pose("UpperArm.R",-1.05,.35,-.68),e.pose("Forearm.R",-.18,0,0),e.pose("WeaponBone",.08,-.28,.2);else if(o.attackKind==="combo4"){const h=F.lerp(-2.35,.85,c);e.offset("Pelvis",0,o.airY+Math.sin(r*Math.PI)*.82,0),e.pose("Spine",.18*c,.06,0),e.pose("Chest",.16*c,.06,0),e.pose("UpperArm.R",h,.16,.15),e.pose("Forearm.R",-.22,0,0),e.pose("UpperArm.L",h*.78,-.22,-.18),e.pose("WeaponBone",.16,0,0)}else o.attackKind==="water_wheel"?(e.offset("Pelvis",0,o.airY+Math.sin(r*Math.PI)*1.42,0),e.pose("Pelvis",r*Math.PI*2,0,0),e.pose("UpperArm.R",-1.52,.12,.1),e.pose("Forearm.R",-.15,0,0),e.pose("WeaponBone",.12,0,0)):o.attackKind==="hinokami"?(e.offset("Pelvis",0,o.airY+Math.sin(r*Math.PI)*1.6,0),e.pose("Pelvis",0,r*Math.PI*4,0),e.pose("Spine",.2,0,-.12),e.pose("Chest",.18,0,-.12),e.pose("UpperArm.R",-1.02,.35,-.74),e.pose("Forearm.R",-.14,0,0),e.pose("WeaponBone",.08,-.22,.2)):o.attackKind==="dragon_halo"&&(e.offset("Pelvis",0,o.airY+Math.sin(r*Math.PI)*1.8,0),e.pose("Pelvis",0,r*Math.PI*6,0),e.pose("Spine",.24,0,0),e.pose("Chest",.2,0,0),e.pose("UpperArm.R",-1.25,-.15,-.68),e.pose("UpperArm.L",-1.15,.35,.55),e.pose("WeaponBone",.15,-.2,0))}o.hurtT>0&&(e.pose("Spine",-.24*o.hurtT,0,0),e.pose("Chest",-.22*o.hurtT,0,0),e.pose("Head",-.24*o.hurtT,0,0)),o.bladeElement==="water"?(a.bladeGlowMat.uniforms.uColor.value.setHex(3723519),a.bladeGlowMat.uniforms.uOpacity.value=.48):o.bladeElement==="sun"?(a.bladeGlowMat.uniforms.uColor.value.setHex(16742938),a.bladeGlowMat.uniforms.uOpacity.value=.65):o.bladeElement==="surge"?(a.bladeGlowMat.uniforms.uColor.value.setHex(16764992),a.bladeGlowMat.uniforms.uOpacity.value=.72):a.bladeGlowMat.uniforms.uOpacity.value=Math.max(0,a.bladeGlowMat.uniforms.uOpacity.value-.12),a.bladeGlowMat.uniforms.uTime.value=o.time,a.bladeGlow.visible=a.bladeGlowMat.uniforms.uOpacity.value>.02}function ke(a,o){const e=new g;let t=e,i=[];if(o!=null&&o.nezuko){const f=_(o.nezuko,{tex:a,outlineThickness:.0048});t=f,i=f.userData.animations??[],V(f),e.add(f)}const n=new W(e),s=new I(t,i),p=new K(t),u=n.bone("Hand.L")??n.bone("Forearm.L")??e,w=n.bone("Hand.R")??n.bone("Forearm.R")??e,M=n.bone("Foot.R")??n.bone("Shin.R")??e,{mesh:k}=j(.085,.24);k.position.set(0,.03,0),u.add(k);const{mesh:m}=j(.085,.24);m.position.set(0,.03,0),w.add(m);const{mesh:l}=j(.11,.34);l.position.set(0,.02,0),M.add(l);const r=new C(e,M,new S(0,-.06,0),new S(0,.24,.12),"pink",18),c=new C(e,u,new S(0,-.04,0),new S(0,.18,0),"pink",15),h=new C(e,w,new S(0,-.04,0),new S(0,.18,0),"pink",15);return{root:e,skel:n,anim:s,springs:p,kickTrail:r,handTrailL:c,handTrailR:h,kickFlame:l,handFlameL:k,handFlameR:m}}function Se(a,o){if(a.anim.hasClips()){const m=a.anim.resolveDt(o.time,o.dt),l=Math.min(1,Math.max(0,o.speed));if(a.springs.preMixer(),o.snap){const d=o.dodge&&a.anim.has("dodge")?"dodge":o.attackKind!=="none"?o.attackKind:o.titleShowcase||l<.08?"idle":"run";a.anim.snapLoop(d,o.time,m)}else o.dodge&&a.anim.has("dodge")?a.anim.playLoop("dodge",m,.1,1,o.time):o.attackKind!=="none"?o.playgroundLoop?a.anim.playLoop(o.attackKind,m,.12,1,o.time):a.anim.playPhase(o.attackKind,o.attackT,m,.06,o.attackDuration):o.playgroundLoop||o.titleShowcase?o.titleShowcase||l<.08?a.anim.playLoop("idle",m,.16,1,o.time):a.anim.playLoop("run",m,.12,1,o.time):a.anim.playLocomotion({idleClip:"idle",runClip:"run",speed:l,dt:m,fadeSec:.14});a.springs.postMixer(m,o.time,o.motion);const r=a.kickFlame.material,c=a.handFlameL.material,h=a.handFlameR.material;r.uniforms.uTime.value=o.time,c.uniforms.uTime.value=o.time,h.uniforms.uTime.value=o.time;const f=o.playgroundLoop?a.anim.normalizedTime():Math.min(1,Math.max(0,o.attackT));let x=0,y=0;if(o.attackKind==="kick"){const d=Math.max(0,Math.sin(F.clamp((f-.18)/.62,0,1)*Math.PI));x=.85*d,a.kickFlame.scale.setScalar(.75+d*.55)}else if(o.attackKind==="blood_burst"){const d=Math.max(0,Math.sin(F.clamp((f-.2)/.58,0,1)*Math.PI));y=.88*d;const v=.8+d*.6;a.handFlameL.scale.setScalar(v),a.handFlameR.scale.setScalar(v)}r.uniforms.uOpacity.value=x,c.uniforms.uOpacity.value=y,h.uniforms.uOpacity.value=y,a.kickFlame.visible=x>.02,a.handFlameL.visible=y>.02,a.handFlameR.visible=y>.02,a.kickTrail.update(m,o.time,o.attackKind==="kick",.92),a.handTrailL.update(m,o.time,o.attackKind==="blood_burst",.88),a.handTrailR.update(m,o.time,o.attackKind==="blood_burst",.88);return}const e=a.skel;e.reset();const t=Math.min(1,Math.max(0,o.speed)),i=o.time*11.2,n=Math.sin(i)*t,s=.48,p=-.48;e.offset("Pelvis",0,o.airY+Math.abs(Math.cos(i))*.055*t,0),e.pose("Spine",.16*t,0,0),e.pose("Chest",.16*t,0,0),e.pose("Head",-.2*t,0,0),e.pose("Thigh.L",-n*.78,0,0),e.pose("Thigh.R",n*.78,0,0),e.pose("Shin.L",Math.max(0,n)*.88+.06,0,0),e.pose("Shin.R",Math.max(0,-n)*.88+.06,0,0),e.pose("UpperArm.L",n*.65+.22*t,0,p+.08),e.pose("Forearm.L",-.28-.32*t,0,0),e.pose("UpperArm.R",-n*.65+.22*t,0,s-.08),e.pose("Forearm.R",-.28-.32*t,0,0);const u=Math.sin(o.time*4.5);if(e.pose("Hair1",.08+.32*t+u*.04,0,0),e.pose("Hair2",.06+.26*t+Math.sin(o.time*4.5-.9)*.06,0,0),e.pose("Hair3",.05+.2*t+Math.sin(o.time*4.5-1.8)*.08,0,0),o.titleShowcase||t<.08&&o.attackKind==="none"){const m=Math.sin(o.time*2.6+.8);e.offset("Pelvis",0,o.airY+m*.01,0),e.pose("Spine",.03,.14,0),e.pose("Head",-.02+m*.02,-.18,.05),e.pose("UpperArm.L",-.18,-.16,p+.04),e.pose("Forearm.L",-.42,0,0),e.pose("UpperArm.R",-.14,.14,s-.04),e.pose("Forearm.R",-.36,0,0)}const w=a.kickFlame.material,M=a.handFlameL.material,k=a.handFlameR.material;if(w.uniforms.uOpacity.value=0,M.uniforms.uOpacity.value=0,k.uniforms.uOpacity.value=0,w.uniforms.uTime.value=o.time,M.uniforms.uTime.value=o.time,k.uniforms.uTime.value=o.time,a.kickFlame.visible=!1,a.handFlameL.visible=!1,a.handFlameR.visible=!1,o.attackKind==="kick"){const m=Math.min(1,o.attackT),l=Math.sin(m*Math.PI);e.offset("Pelvis",0,o.airY+l*1.1,0),e.pose("Pelvis",0,m*Math.PI*2,0),e.pose("Spine",-.22*l,0,.2*l),e.pose("Chest",-.16*l,0,.12*l),e.pose("Thigh.R",-1.48*l,0,.32*l),e.pose("Shin.R",.12,0,0),e.pose("Thigh.L",.52*l,0,0),e.pose("Hair1",.48,0,0),e.pose("Hair2",.42,0,0),w.uniforms.uOpacity.value=.85*l,a.kickFlame.visible=l>.03,a.kickFlame.scale.setScalar(.75+l*.55)}else if(o.attackKind==="blood_burst"){const m=Math.min(1,o.attackT),l=Math.sin(m*Math.PI);e.pose("Spine",.16*l,0,0),e.pose("UpperArm.L",-1.25*l,-.28,p*(1-l*.7)),e.pose("UpperArm.R",-1.25*l,.28,s*(1-l*.7)),e.pose("Hair1",.38,0,0),e.pose("Hair2",.32,0,0),M.uniforms.uOpacity.value=.88*l,k.uniforms.uOpacity.value=.88*l,a.handFlameL.visible=l>.03,a.handFlameR.visible=l>.03;const r=.8+l*.6;a.handFlameL.scale.setScalar(r),a.handFlameR.scale.setScalar(r)}}function xe(a,o,e){const t=new g,i=[],n=o==="stalker";let s=t,p=[];if(e!=null&&e.lesserDemon){const c=_(e.lesserDemon,{tex:a,outlineThickness:.0052,trackFlashMats:i});if(n)for(const h of i)h.color.setHex(12370146);s=c,p=c.userData.animations??[],V(c),t.add(c)}t.scale.setScalar(n?1.16:.98);const u=new W(t),w=new I(s,p),M=new K(s),k=u.bone("Hand.L")??u.bone("Forearm.L")??t,m=u.bone("Hand.R")??u.bone("Forearm.R")??t,l=new C(t,k,new S(0,-.02,0),new S(0,.24,0),"indigo",14),r=new C(t,m,new S(0,-.02,0),new S(0,.24,0),"indigo",14);return{root:t,skel:u,anim:w,springs:M,clawTrailL:l,clawTrailR:r,flashMats:i,variant:o}}function Le(a,o){if(a.anim.hasClips()){const p=a.anim.resolveDt(o.time,o.dt);a.springs.preMixer(),o.snap?a.anim.snapLoop(o.state,o.time+o.phaseOffset*.37,p):o.state==="idle"||o.state==="chase"?o.playgroundLoop||o.moveSpeed===void 0?a.anim.playLoop(o.state,p,.14,1,o.time+o.phaseOffset*.37):a.anim.playLocomotion({idleClip:"idle",runClip:"chase",speed:o.state==="chase"?o.moveSpeed:0,dt:p,fadeSec:.14,phaseOffset:o.phaseOffset*.37}):o.playgroundLoop||o.stateT===void 0?a.anim.playLoop(o.state,p,.1,1,o.time):a.anim.playPhase(o.state,o.stateT,p,.06,o.stateDuration),a.springs.postMixer(p,o.time,o.motion);const u=o.state==="attack";a.clawTrailL.update(p,o.time,u,.78),a.clawTrailR.update(p,o.time,u,.78);return}const e=a.skel;e.reset();const t=.45,i=-.45;if(o.state==="stagger"){e.pose("Spine",-.22,0,0),e.pose("Chest",-.18,0,0),e.pose("Head",-.24,0,0),e.pose("UpperArm.L",-.42,0,i+.25),e.pose("UpperArm.R",-.42,0,t-.25);return}if(o.state==="windup"){e.pose("Spine",.14,0,0),e.pose("Chest",.1,0,0),e.pose("Head",-.22,0,0),e.pose("UpperArm.L",-1.85,-.24,i*.3),e.pose("Forearm.L",-.55,0,0),e.pose("UpperArm.R",-1.85,.24,t*.3),e.pose("Forearm.R",-.55,0,0);return}if(o.state==="attack"){e.pose("Spine",.28,0,0),e.pose("Chest",.26,0,0),e.pose("Head",-.32,0,0),e.pose("UpperArm.L",.32,.22,i+.14),e.pose("Forearm.L",-.35,0,0),e.pose("UpperArm.R",.32,-.22,t-.14),e.pose("Forearm.R",-.35,0,0);return}const n=o.time*10.5+o.phaseOffset,s=Math.sin(n);e.offset("Pelvis",0,Math.abs(Math.cos(n))*.055,0),e.pose("Spine",.24,s*.1,0),e.pose("Chest",.22,s*.08,0),e.pose("Head",-.36,-s*.08,0),e.pose("Thigh.L",-s*.72,0,0),e.pose("Thigh.R",s*.72,0,0),e.pose("Shin.L",Math.max(0,s)*.72+.18,0,0),e.pose("Shin.R",Math.max(0,-s)*.72+.18,0,0),e.pose("UpperArm.L",s*.58-.42,0,i+.1),e.pose("Forearm.L",-.55,0,0),e.pose("UpperArm.R",-s*.58-.42,0,t-.1),e.pose("Forearm.R",-.55,0,0)}function Re(a,o){const e=new g,t=[],i=new H({color:14690374,transparent:!0,opacity:.78,blending:A,depthWrite:!1});let n=e,s=[];if(o!=null&&o.bossKurotsuki){const l=_(o.bossKurotsuki,{tex:a,outlineThickness:.0085,trackFlashMats:t,materialOverrides:{blood_glow:i}});n=l,s=l.userData.animations??[],V(l),e.add(l)}const p=new W(e),u=new I(n,s),w=new K(n),M=p.bone("WeaponBone")??p.bone("Hand.R")??e,k=new C(e,M,new S(0,.22,0),new S(0,1.56,0),"crimson",22),m=new R(new J(1.62,.06,8,32),new H({color:14230078,transparent:!0,opacity:0,blending:A,depthWrite:!1}));return m.rotation.x=Math.PI*.5,m.position.y=.12,m.userData.isVfx=!0,m.userData.noOutline=!0,e.add(m),{root:e,skel:p,anim:u,springs:w,odachiTrail:k,cleaverEdgeMat:i,enrageAura:m,flashMats:t}}function Te(a,o){if(a.anim.hasClips()){const s=a.anim.resolveDt(o.time,o.dt);if(a.springs.preMixer(),o.snap){const p=o.staggered?"stagger":o.move!=="none"?o.move:o.moving?"stalk":"idle";a.anim.snapLoop(p,o.time,s)}else o.staggered?a.anim.playLoop("stagger",s,.1,1,o.time):o.move!=="none"?o.playgroundLoop?a.anim.playLoop(o.move,s,.14,1,o.time):a.anim.playPhase(o.move,o.moveT,s,.07,o.moveDuration):o.playgroundLoop||o.moveSpeed===void 0?o.moving?a.anim.playLoop("stalk",s,.16,1,o.time):a.anim.playLoop("idle",s,.18,1,o.time):a.anim.playLocomotion({idleClip:"idle",runClip:"stalk",speed:o.moving?o.moveSpeed:0,dt:s,fadeSec:.18});a.springs.postMixer(s,o.time,o.motion),a.odachiTrail.update(s,o.time,o.move!=="none",.94);return}const e=a.skel;e.reset();const t=.44,i=-.44;if(o.staggered){e.pose("Spine",-.18+Math.sin(o.time*24)*.04,0,0),e.pose("Chest",-.16,0,0),e.pose("Head",-.22,0,0),e.pose("UpperArm.R",.24,0,t-.2),e.pose("UpperArm.L",.2,0,i+.2);return}if(o.move==="none"){const s=o.moving?Math.sin(o.time*6.5):0;e.offset("Pelvis",0,Math.abs(Math.cos(o.time*6.5))*(o.moving?.06:.015),0),e.pose("Spine",.06,-.14,0),e.pose("Chest",.05,-.12,0),e.pose("Head",-.05,.22,0),e.pose("Thigh.L",-s*.54,0,0),e.pose("Thigh.R",s*.54,0,0),e.pose("Shin.L",Math.max(0,s)*.55+.08,0,0),e.pose("Shin.R",Math.max(0,-s)*.55+.08,0,0),e.pose("UpperArm.R",.14,-.18,t-.14),e.pose("Forearm.R",-.34,0,0),e.pose("WeaponBone",.34,-.18,-.08),e.pose("UpperArm.L",-.12,-.16,i+.08),e.pose("Forearm.L",-.36,0,0);return}const n=Math.min(1,Math.max(0,o.moveT));if(o.move==="cleave")if(n<.45){const s=n/.45,p=F.lerp(0,-1.05,s);e.pose("Spine",.08,p*.5,0),e.pose("Chest",.08,p*.5,0),e.pose("UpperArm.R",-1.25,.55,-.48),e.pose("Forearm.R",-.35,0,0),e.pose("UpperArm.L",-.25,-.25,i+.1)}else{const s=(n-.45)/.55,p=F.lerp(-1.05,1.25,s);e.pose("Spine",.12,p*.5,0),e.pose("Chest",.12,p*.5,0),e.pose("UpperArm.R",-1.02,-.68,-.68),e.pose("Forearm.R",-.2,0,0),e.pose("UpperArm.L",.22,-.18,i+.1)}else if(o.move==="dash_strike")n<.32?(e.pose("Spine",.24,-.28,0),e.pose("Chest",.24,-.28,0),e.pose("UpperArm.R",-.82,.48,-.25),e.pose("UpperArm.L",.35,0,i)):(e.pose("Spine",.22,.35,0),e.pose("Chest",.22,.42,0),e.pose("UpperArm.R",-1.06,-.58,-.72),e.pose("Forearm.R",-.22,0,0),e.pose("UpperArm.L",.42,0,i));else if(o.move==="shockwave")if(n<.5){const s=Math.sin(n/.5*Math.PI)*2.15;e.offset("Pelvis",0,s,0),e.pose("Spine",-.15,0,0),e.pose("UpperArm.R",-2.25,0,.16),e.pose("Forearm.R",-.25,0,0),e.pose("UpperArm.L",-1.65,0,-.16),e.pose("Thigh.L",-.52,0,0),e.pose("Shin.L",.72,0,0)}else e.pose("Spine",.28,0,0),e.pose("Chest",.24,0,0),e.pose("UpperArm.R",.68,0,.12),e.pose("Forearm.R",-.22,0,0),e.pose("UpperArm.L",.32,0,i);else o.move==="blood_waves"&&(e.pose("Spine",.12,Math.sin(n*Math.PI)*.42,0),e.pose("Chest",.12,Math.sin(n*Math.PI)*.52,0),e.pose("UpperArm.R",-1.16,-Math.sin(n*Math.PI)*1.15,-.62),e.pose("Forearm.R",-.24,0,0),e.pose("UpperArm.L",-.25,0,i+.12))}function ge(a,o){const e=new g,t=Y({map:a.cocoonSurface,color:12751516,emissive:4983062,emissiveIntensity:.3,rimColor:13191774,rimStrength:.56,rimPower:2.3,shadowLift:.14}),i=Y({color:1449256,emissive:3344146,emissiveIntensity:.24,rimColor:8825026,rimStrength:.54,rimPower:2.1,shadowLift:.14});let n;const s=[];if(o!=null&&o.crimsonCocoon){const c=o.crimsonCocoon.getObjectByName("shell"),h=c?N(c,{tex:a,materialOverrides:{cocoon_core:t}}):[],f=h.find(d=>d.matName==="cocoon_core")??h[0];if(f){n=new R(f.geometry,t),n.castShadow=!0,n.receiveShadow=!0,O(n,.048,461586),n.userData.noOutline=!0,e.add(n);for(const d of h){if(d===f)continue;const v=new R(d.geometry,d.material);v.castShadow=!0,d.skipOutline||O(v,.036,461586),v.userData.noOutline=!0,e.add(v)}}else n=new R(new Z(2.6,2),t),n.position.y=3.2,e.add(n);const x={tex:a,materialOverrides:{cocoon_tendril:i}},y=o.crimsonCocoon.getObjectByName("tendrils");if(y){const d=new g,v=N(y,x);for(const L of v){const b=new R(L.geometry,i);b.castShadow=!0,b.receiveShadow=!0,O(b,.028,461586),b.userData.noOutline=!0,d.add(b)}e.add(d)}for(let d=0;d<8;d++){const v=o.crimsonCocoon.getObjectByName(`tendril_${d}`);if(!v)continue;const L=new g,b=N(v,x);for(const T of b){const U=new R(T.geometry,i);U.castShadow=!0,O(U,.026,461586),U.userData.noOutline=!0,L.add(U)}e.add(L),s.push(L)}}else{const c=new Z(2.65,2);c.scale(1,1.38,1),n=new R(c,t),n.position.y=3.2,n.castShadow=!0,O(n,.052,461586),e.add(n)}const p=new B({uniforms:{uTime:{value:0},uPulse:{value:0}},vertexShader:ce,fragmentShader:pe,transparent:!0,blending:A,depthWrite:!1}),u=new R(n.geometry,p);if(u.userData.isVfx=!0,u.userData.noOutline=!0,u.renderOrder=3,n.add(u),s.length<6)for(let h=0;h<6;h++){const f=h/6*Math.PI*2+.25,x=new g,y=h%2===0?.35:0,d=new Q([new S(Math.cos(f)*2.75,1.35+y,Math.sin(f)*2.75),new S(Math.cos(f+.22)*3.25,2.85+y,Math.sin(f+.22)*3.25),new S(Math.cos(f+.42)*2.88,4.55+y,Math.sin(f+.42)*2.88),new S(Math.cos(f+.56)*1.92,6.05+y,Math.sin(f+.56)*1.92)]),v=new ee(d,14,.095,6,!1),L=v.getAttribute("position");for(let T=0;T<L.count;T++){const z=Math.floor(T/7)/14,P=d.getPoint(Math.min(1,z)),E=1-z*.82;L.setXYZ(T,P.x+(L.getX(T)-P.x)*E,P.y+(L.getY(T)-P.y)*E,P.z+(L.getZ(T)-P.z)*E)}v.computeVertexNormals();const b=new R(v,i);b.castShadow=!0,O(b,.022,395792),b.userData.noOutline=!0,x.add(b),e.add(x),s.push(x)}const w=new R(new oe(2.05,16,14),new H({color:12065320,transparent:!0,opacity:.18,blending:A,depthWrite:!1}));w.position.y=3.15,w.scale.set(.86,1.18,.86),w.userData.isVfx=!0,w.userData.noOutline=!0,e.add(w);const M=[],k=[],m=new q(4.1,4.1,1,1),l=new q(4.5,4.5,1,1),r=[[-5.5,4],[5.5,4],[-6.2,-3.5],[6.2,-3.5]];for(let c=0;c<r.length;c++){const[h,f]=r[c],x=c*1.618+.4,y=new g;y.position.set(h,.06,f);const d=new B({uniforms:{uTime:{value:0},uSeed:{value:x}},vertexShader:X,fragmentShader:he,transparent:!0,side:D,depthWrite:!1}),v=new R(m,d);v.rotation.x=-Math.PI*.5,v.userData.isVfx=!0,v.userData.noOutline=!0,v.renderOrder=1,y.add(v),k.push(d);const L=new B({uniforms:{uTime:{value:0},uPulse:{value:0},uSeed:{value:x}},vertexShader:X,fragmentShader:de,transparent:!0,blending:A,side:D,depthWrite:!1}),b=new R(l,L);b.rotation.x=-Math.PI*.5,b.position.y=.025,b.userData.isVfx=!0,b.userData.noOutline=!0,b.renderOrder=2,y.add(b),k.push(L),e.add(y),M.push({group:y,ring:b,core:v,pos:new S(h,0,f)})}return $(e,.014),{root:e,shell:n,shellMat:t,innerGlow:w,tendrils:s,portals:M,veinMat:p,portalMats:k}}export{Te as animateBoss,Le as animateDemon,Se as animateNezuko,be as animateTanjiro,Re as buildBossDemon,ge as buildCocoon,xe as buildLesserDemon,ke as buildNezuko,ye as buildTanjiro};
