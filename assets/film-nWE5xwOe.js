var k=Object.defineProperty;var M=(n,s,t)=>s in n?k(n,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[s]=t;var i=(n,s,t)=>M(n,typeof s!="symbol"?s+"":s,t);import{F as z}from"./Pass-_V_lgAfM.js";import{DepthTexture as y,UnsignedIntType as F,NearestFilter as b,LinearFilter as C,Matrix4 as D,Color as S,Vector3 as U,Vector4 as G,Vector2 as f,MathUtils as R,ShaderMaterial as E,WebGLRenderTarget as W,HalfFloatType as A,OneFactor as T,CustomBlending as V}from"./three.module-BdMZo7zQ.js";const _=`
vec3 developed(vec3 c) {
  float x = min(c.r, min(c.g, c.b));
  c -= x < 0.08 ? x - 6.25 * x * x : 0.04;
  float peak = max(c.r, max(c.g, c.b));
  if (peak >= 0.76) {
    float lower = 1.0 - 0.0576 / (peak - 0.52);
    c = mix(c * lower / peak, vec3(lower), 1.0 - 1.0 / (0.15 * (peak - lower) + 1.0));
  }
  return sRGBTransferOETF(vec4(max(c, 0.0), 1.0)).rgb;
}
`,O=`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,v=(n,s,t={})=>new z(new E({vertexShader:O,fragmentShader:`varying vec2 vUv;
${n}`,uniforms:s,depthTest:!1,depthWrite:!1,...t})),h=n=>n.material.uniforms,I=`
  uniform sampler2D tDepth;
  uniform mat4 uToView;
  uniform float uZoom, uReach;
  uniform vec2 uSize;
  vec3 viewAt(vec2 uv) {
    vec4 p = uToView * vec4(vec3(uv, texture2D(tDepth, uv).r) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }
  void main() {
    vec3 p = viewAt(vUv);
    float open = 1.0;
    if (-p.z < 90.0) {
      float dither = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
      vec2 e = 1.0 / uSize;
      vec3 r = viewAt(vUv + vec2(e.x, 0.0)) - p, l = p - viewAt(vUv - vec2(e.x, 0.0));
      vec3 u = viewAt(vUv + vec2(0.0, e.y)) - p, b = p - viewAt(vUv - vec2(0.0, e.y));
      vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b));
      float size = clamp(0.5 * uZoom * uReach / -p.z, 2.5 * e.y, 0.16);
      float sum = 0.0;
      for (int i = 0; i < 10; i++) {
        float k = (float(i) + 0.5) / 10.0;
        float a = 6.2831853 * (k * 3.0 + dither);
        vec3 v = (viewAt(vUv + vec2(cos(a) * uSize.y / uSize.x, sin(a)) * size * k) - p) / uReach;
        float vv = dot(v, v);
        sum += max(0.0, dot(v, n) - 0.03 + 0.003 * p.z) / (vv + 0.03) * max(0.0, 1.0 - vv);
      }
      open = mix(1.0, clamp(1.0 - sum * 0.09, 0.0, 1.0), smoothstep(90.0, 30.0, -p.z));
    }
    gl_FragColor = vec4(open, -p.z, 0.0, 1.0);
  }`,B=`
  uniform sampler2D tMap;
  uniform vec2 uSize;
  void main() {
    float z = texture2D(tMap, vUv).g;
    vec2 sum = vec2(0.0);
    for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) {
      vec2 s = texture2D(tMap, vUv + (vec2(float(x), float(y)) - 1.5) / uSize).rg;
      sum += vec2(s.r, 1.0) * (0.001 + step(abs(s.g - z), 0.05 * z + 0.05));
    }
    gl_FragColor = vec4(sum.r / sum.g, z, 0.0, 1.0);
  }`,H=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform float uFirst;
  void main() {
    vec3 sum = vec3(0.0);
    float w = 0.0;
    for (int i = 0; i < 4; i++) {
      vec3 c = clamp(texture2D(tMap, vUv + (vec2(float(i & 1), float(i >> 1)) * 2.0 - 1.0) * uTexel).rgb, 0.0, 12.0);
      float k = 1.0;
      if (uFirst > 0.5) {
        float l = max(c.r, max(c.g, c.b));
        c *= max(l - 1.0, 0.0) / max(l, 0.001);
        // One very bright dot must not flicker.
        k = 1.0 / (1.0 + l);
      }
      sum += c * k;
      w += k;
    }
    gl_FragColor = vec4(sum / w, 1.0);
  }`,N=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  void main() {
    vec3 sum = texture2D(tMap, vUv).rgb * 4.0;
    for (int i = 0; i < 4; i++) {
      vec2 o = vec2(float(i & 1), float(i >> 1)) * 2.0 - 1.0;
      sum += texture2D(tMap, vUv + o * uTexel).rgb;
      sum += texture2D(tMap, vUv + (i < 2 ? vec2(o.x, 0.0) : vec2(0.0, float(i - 2) * 2.0 - 1.0)) * uTexel).rgb * 2.0;
    }
    gl_FragColor = vec4(sum / 16.0, 1.0);
  }`,Z=`
  uniform sampler2D tMap;
  uniform vec2 uSun;
  /** Share of the way to the sun: all of it first, then one step of that, which hides the steps. */
  uniform float uWay;
  void main() {
    vec2 way = (uSun - vUv) * uWay / 16.0;
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 16; i++) sum += texture2D(tMap, vUv + way * (float(i) + 0.5)).rgb * mix(1.0, 0.3 + 0.7 * float(i) / 16.0, step(0.5, uWay));
    gl_FragColor = vec4(sum / 16.0, 1.0);
  }`,j=`
  ${_}
  uniform float uExposure;
  uniform sampler2D tMap, tGlow, tStreak, tContact;
  uniform float uGlow, uShade, uStreak, uFlare, uContrast, uColour, uWarmth, uVignette, uGrain, uTime, uAspect;
  uniform vec3 uShadeTint;
  uniform vec2 uSun;
  uniform vec3 uTint;
  void main() {
    vec3 c = clamp(texture2D(tMap, vUv).rgb, 0.0, 12.0);
    if (!(c.r + c.g + c.b >= 0.0)) c = vec3(0.0);
    if (uShade > 0.0) c *= mix(vec3(1.0), uShadeTint, (1.0 - texture2D(tContact, vUv).r) * uShade);
    if (uGlow > 0.0) c += texture2D(tGlow, vUv).rgb * uGlow;
    if (uStreak > 0.0) c += texture2D(tStreak, vUv).rgb * uStreak;
    if (uFlare > 0.0) {
      // Reflections inside the lens, in a line through the middle of the picture.
      vec2 wide = vec2(uAspect, 1.0);
      vec2 at = (vUv - 0.5) * wide, sun = (uSun - 0.5) * wide;
      float ghosts = 0.0;
      ghosts += 0.5 * smoothstep(0.075, 0.06, distance(at, -sun * 0.42));
      ghosts += 0.35 * smoothstep(0.034, 0.028, distance(at, -sun * 0.7));
      ghosts += 0.4 * smoothstep(0.16, 0.0, abs(distance(at, -sun * 1.05) - 0.2) * 9.0);
      c += uTint * uFlare * (0.05 * ghosts + 0.1 * exp(-3.2 * distance(at, sun)));
    }
    if (uExposure > 0.0) c = developed(c * uExposure);
    // Film: deeper middle tones, warm light and cool shade.
    vec3 soft = min(c, 1.0);
    soft = mix(soft, soft * soft * (3.0 - 2.0 * soft), uContrast);
    float l = dot(soft, vec3(0.2126, 0.7152, 0.0722));
    soft = max(mix(vec3(l), soft, uColour), 0.0);
    soft *= mix(vec3(1.0), mix(vec3(0.95, 0.99, 1.05), vec3(1.03, 1.0, 0.95), smoothstep(0.15, 0.85, l)), uWarmth);
    vec2 d = vUv - 0.5;
    soft *= 1.0 - uVignette * smoothstep(0.12, 0.75, dot(d, d) * 1.5);
    // Whole-number arithmetic: hashes made of fractions wove a visible pattern into clear sky.
    uint seed = uint(gl_FragCoord.x) + 8192u * uint(gl_FragCoord.y) + 67108864u * (uint(uTime * 24.0) & 63u);
    seed = seed * 747796405u + 2891336453u;
    seed = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
    soft += (float((seed >> 22u) ^ seed & 1023u) / 1023.0 - 0.5) * uGrain;
    gl_FragColor = vec4(soft, 1.0);
  }`,c=(n={})=>new W(1,1,{type:A,depthBuffer:!1,...n});class ${constructor(s,t){i(this,"look",{glow:0,shade:0,streak:0,flare:0,contrast:0,colour:1,warmth:0,vignette:0,grain:0});i(this,"reach",.6);i(this,"shadeTint",new S(0,0,0));i(this,"sun",new U(0,1,0));i(this,"tint",new S(1,1,1));i(this,"exposure",0);i(this,"output",null);i(this,"rich");i(this,"scene",c({depthBuffer:!0,samples:4}));i(this,"contact",[c(),c()]);i(this,"glow",[c(),c(),c(),c(),c()]);i(this,"streaks",[c(),c()]);i(this,"passes");i(this,"at",new G);i(this,"size",new f);this.renderer=s,this.rich=t,this.scene.depthTexture=new y(1,1,F);for(const r of this.contact)r.texture.minFilter=r.texture.magFilter=b;this.contact[1].texture.minFilter=this.contact[1].texture.magFilter=C;const l={value:new f(1,1)},o={value:new f},e=()=>({value:0});this.passes={contact:v(I,{tDepth:{value:this.scene.depthTexture},uToView:{value:new D},uZoom:e(),uReach:e(),uSize:l}),smooth:v(B,{tMap:{value:this.contact[0].texture},uSize:l}),shrink:v(H,{tMap:{value:null},uTexel:{value:new f},uFirst:e()}),grow:v(N,{tMap:{value:null},uTexel:{value:new f}},{transparent:!0,blending:V,blendSrc:T,blendDst:T}),streak:v(Z,{tMap:{value:null},uSun:o,uWay:e()}),finish:v(j,{tMap:{value:this.scene.texture},tGlow:{value:this.glow[0].texture},tStreak:{value:this.streaks[1].texture},tContact:{value:this.contact[1].texture},uGlow:e(),uShade:e(),uStreak:e(),uFlare:e(),uContrast:e(),uColour:e(),uWarmth:e(),uVignette:e(),uGrain:e(),uTime:e(),uExposure:e(),uAspect:e(),uShadeTint:{value:this.shadeTint},uSun:o,uTint:{value:this.tint}})}}resize(){const{x:s,y:t}=this.renderer.getDrawingBufferSize(this.size),l=o=>[Math.max(1,Math.round(s/o)),Math.max(1,Math.round(t/o))];this.scene.setSize(s,t);for(const o of this.contact)o.setSize(...l(2));h(this.passes.contact).uSize.value.set(...l(2)),this.glow.forEach((o,e)=>o.setSize(...l(4<<e)));for(const o of this.streaks)o.setSize(...l(4))}compile(s,t){this.renderer.setRenderTarget(this.scene),this.renderer.compile(s,t),this.renderer.setRenderTarget(null)}render(s,t,l){const{renderer:o,look:e,passes:r}=this;o.setRenderTarget(this.scene),o.render(s,t);const u=this.at.set(this.sun.x,this.sun.y,this.sun.z,0).applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix),a=h(r.finish),d=u.w>0?u.x/u.w:9,x=u.w>0?u.y/u.w:9;a.uSun.value.set(d*.5+.5,x*.5+.5);const w=u.w>0?R.clamp(3-2*Math.max(Math.abs(d),Math.abs(x)),0,1):0,g=this.rich?e.shade:0,m=this.rich?e.streak*w:0;if(g>0){const p=h(r.contact);p.uToView.value.copy(t.projectionMatrixInverse),p.uZoom.value=t.projectionMatrix.elements[5],p.uReach.value=this.reach,this.draw(r.contact,this.contact[0]),this.draw(r.smooth,this.contact[1])}(e.glow>0||m>0)&&this.drawGlow(m>0),a.uGlow.value=e.glow,a.uShade.value=g,a.uStreak.value=m,a.uFlare.value=e.flare*w,a.uContrast.value=e.contrast,a.uColour.value=e.colour,a.uWarmth.value=e.warmth,a.uVignette.value=e.vignette,a.uGrain.value=e.grain,a.uTime.value=l,a.uExposure.value=this.exposure,a.uAspect.value=this.scene.width/this.scene.height,this.draw(r.finish,this.output)}draw(s,t){this.renderer.setRenderTarget(t),s.render(this.renderer)}drawGlow(s){const t=h(this.passes.shrink),l=h(this.passes.grow);this.glow.forEach((r,u)=>{const a=u?this.glow[u-1]:this.scene;t.tMap.value=a.texture,t.uTexel.value.set(1/a.width,1/a.height),t.uFirst.value=u?0:1,this.draw(this.passes.shrink,r)}),s&&this.streaks.forEach((r,u)=>{const a=h(this.passes.streak);a.tMap.value=u?this.streaks[0].texture:this.glow[1].texture,a.uWay.value=u?1/16:1,this.draw(this.passes.streak,r)});const{renderer:o}=this,e=o.autoClear;o.autoClear=!1;for(let r=this.glow.length-1;r>0;r--)l.tMap.value=this.glow[r].texture,l.uTexel.value.set(1/this.glow[r].width,1/this.glow[r].height),this.draw(this.passes.grow,this.glow[r-1]);o.autoClear=e}}export{_ as D,$ as F};
