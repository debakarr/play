import{SkinnedMesh as F,Mesh as _,MeshToonMaterial as A,DataTexture as y,RGBAFormat as C,LinearFilter as u,ClampToEdgeWrapping as p,MeshBasicMaterial as b,BackSide as k,ShaderChunk as q,Color as G}from"./three.module-BdMZo7zQ.js";const S="#75594f",U=`
#ifdef USE_GRADIENTMAP
  uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
  // dotNL is in [-1.0, 1.0]; remap to [0.0, 1.0] half-Lambert coordinate.
  float dotNL = dot( normal, lightDirection );
  vec2 coord = vec2( clamp( dotNL * 0.5 + 0.5, 0.0, 1.0 ), 0.0 );
  #ifdef USE_GRADIENTMAP
    return texture2D( gradientMap, coord ).rgb;
  #else
    vec2 fw = max( vec2( 1e-4 ), fwidth( coord ) * 0.5 );
    return mix( vec3( 0.42, 0.52, 0.52 ), vec3( 1.0, 0.99, 0.95 ), smoothstep( 0.52 - fw.x, 0.52 + fw.x, coord.x ) );
  #endif
}`;let v=!1;function h(){v||(q.gradientmap_pars_fragment=U,v=!0)}h();const w=new Map;function m(e,i,o){const t=Math.max(0,Math.min(1,(o-e)/Math.max(1e-5,i-e)));return t*t*(3-2*t)}function L(e="default"){h();const i=w.get(e);if(i)return i;const t={default:{shadow:[122,130,146],mid:[172,176,182],lit:[255,251,240],step0:[.22,.42],step1:[.46,.57]},foliage:{shadow:[78,118,92],mid:[156,180,140],lit:[255,252,236],step0:[.2,.44],step1:[.48,.62]},actor:{shadow:[158,140,150],mid:[200,186,190],lit:[255,252,246],step0:[.24,.4],step1:[.45,.53]},warm:{shadow:[104,112,128],mid:[148,150,158],lit:[255,250,238],step0:[.22,.42],step1:[.46,.56]}}[e],r=64,n=new Uint8Array(r*4);for(let s=0;s<r;s++){const f=s/(r-1),c=m(t.step0[0],t.step0[1],f),l=m(t.step1[0],t.step1[1],f),T=(t.shadow[0]*(1-c)+t.mid[0]*c)*(1-l)+t.lit[0]*l,D=(t.shadow[1]*(1-c)+t.mid[1]*c)*(1-l)+t.lit[1]*l,O=(t.shadow[2]*(1-c)+t.mid[2]*c)*(1-l)+t.lit[2]*l;n[s*4]=Math.round(T),n[s*4+1]=Math.round(D),n[s*4+2]=Math.round(O),n[s*4+3]=255}const a=new y(n,r,1,C);return a.minFilter=u,a.magFilter=u,a.wrapS=p,a.wrapT=p,a.generateMipmaps=!1,a.needsUpdate=!0,w.set(e,a),a}function E(){return L("default")}let g=null;function P(){if(h(),g)return g;const e=64,i=new Uint8Array(e*4),o=[196,184,182],t=[238,233,230],r=[255,253,251];for(let a=0;a<e;a++){const s=a/(e-1),f=m(.18,.44,s),c=m(.6,.84,s);for(let l=0;l<3;l++)i[a*4+l]=Math.round((o[l]*(1-f)+t[l]*f)*(1-c)+r[l]*c);i[a*4+3]=255}const n=new y(i,e,1,C);return n.minFilter=u,n.magFilter=u,n.wrapS=p,n.wrapT=p,n.generateMipmaps=!1,n.needsUpdate=!0,g=n,n}let N=!0;const d=new Set;function I(){for(const e of d)e.parent===null&&d.delete(e)}function z(e){N=e;for(const i of d){if(i.parent===null){d.delete(i);continue}i.visible=e}}function V(e){return e.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
    #ifndef FLAT_SHADED
      if (dot(vNormal, vNormal) < 1e-5) normal = normalize(vViewPosition);
    #endif`)}function B(e={}){return h(),new A({gradientMap:E(),...e})}const M=new Map;function W(e){const i=M.get(e.uuid);if(i)return i;const o=e,t={color:o.color?o.color.clone():new G(16777215),vertexColors:!!o.vertexColors,transparent:!!o.transparent,opacity:o.opacity??1,side:e.side,depthWrite:e.depthWrite,polygonOffset:e.polygonOffset,polygonOffsetFactor:e.polygonOffsetFactor,fog:o.fog??!0};e.alphaTest>0&&(t.alphaTest=e.alphaTest),o.map&&(t.map=o.map),o.emissive&&(t.emissive=o.emissive.clone()),o.emissiveIntensity!==void 0&&(t.emissiveIntensity=o.emissiveIntensity),o.emissiveMap&&(t.emissiveMap=o.emissiveMap);const r=B(t);return e.name&&(r.name=e.name),M.set(e.uuid,r),r}const x=new Map;function R(e,i,o=S){const t=e.toFixed(4),r=`${t}|${i?1:0}|${o}`,n=x.get(r);if(n)return n;const a=new b({color:o,vertexColors:!0,side:k,fog:!0,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:1.5});return a.customProgramCacheKey=()=>`lq-outline-v3-${t}-${i?"s":"m"}`,a.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float lqNormLen = length(normal);
      if (lqNormLen > 0.0001) {
        #ifdef USE_INSTANCING
          vec4 lqMv = modelViewMatrix * instanceMatrix * vec4(transformed, 1.0);
        #else
          vec4 lqMv = modelViewMatrix * vec4(transformed, 1.0);
        #endif
        float lqDist = length(lqMv.xyz);
        float lqDistFade = 1.0 - smoothstep(42.0, 88.0, lqDist);
        // A line keeps its width on screen up close, so a face in conversation is not inked over.
        transformed += (normal / lqNormLen) * (min(${t}, lqDist * 0.0013) * lqDistFade);
      }`)},x.set(r,a),a}function H(e,i=.013,o=S){const t=!!e.isSkinnedMesh,r=R(i,t,o);let n;if(t){const a=e,s=new F(a.geometry,r);s.bind(a.skeleton,a.bindMatrix),n=s}else n=new _(e.geometry,r);return n.position.copy(e.position),n.rotation.copy(e.rotation),n.scale.copy(e.scale),n.matrixAutoUpdate=e.matrixAutoUpdate,n.frustumCulled=e.frustumCulled,n.castShadow=!1,n.receiveShadow=!1,n.visible=N,n.userData.isOutline=!0,e.parent&&e.parent.add(n),d.size>500&&I(),d.add(n),n}export{E as a,W as b,H as c,P as d,V as g,L as p,z as s,B as t};
