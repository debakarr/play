var xe=Object.defineProperty;var ve=(l,t,e)=>t in l?xe(l,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[t]=e;var o=(l,t,e)=>ve(l,typeof t!="symbol"?t+"":t,e);import{model as X}from"./models-Ck8OFGWy.js";import{Mesh as T,Color as D,Matrix4 as G,WebGLRenderTarget as ge,HalfFloatType as we,ShaderMaterial as te,UniformsUtils as ae,Vector3 as z,Plane as ye,Vector4 as Y,MathUtils as E,DataTexture as ie,RepeatWrapping as Me,LinearFilter as re,LinearMipmapLinearFilter as be,Group as B,PlaneGeometry as Z,MeshStandardMaterial as ze,BufferGeometry as Se,BufferAttribute as $,DynamicDrawUsage as q,DoubleSide as Ae,RingGeometry as _e,InstancedBufferAttribute as K,InstancedMesh as Te,RedFormat as We,UniformsLib as Fe,MeshBasicMaterial as J,Sprite as O,SpriteMaterial as I,AdditiveBlending as Q,IcosahedronGeometry as Ne,SpotLight as ke}from"./three.module-BdMZo7zQ.js";import{R as Le}from"./rng-Co_vHkpO.js";import{p as Re}from"./painted-Ceh3D0ps.js";const Ke=120,Ue=113,Je=3,Qe=4,et=4.6,tt=.8,ee=3,at=1.5,it=1.25,se=[{id:0,x:-15,z:-88,r:9,ring:19,pier:1},{id:1,x:-88,z:-22,r:9,ring:19,pier:2},{id:2,x:86,z:-38,r:9,ring:19,pier:3},{id:3,x:-70,z:76,r:9,ring:19,pier:4}],oe=[{x:10,z:100,hx:2.2,hz:12},{x:24,z:-109,hx:2.2,hz:9},{x:-110,z:10,hx:9,hz:2.2},{x:110,z:-6,hx:9,hz:2.2},{x:-96,z:104,hx:2.2,hz:8}],Pe=[{x:-40,z:-48,r:7},{x:30,z:-62,r:6},{x:55,z:-84,r:5},{x:-66,z:-72,r:6},{x:-52,z:20,r:7},{x:-28,z:50,r:5},{x:60,z:18,r:7},{x:44,z:58,r:5},{x:94,z:64,r:8},{x:-104,z:44,r:6},{x:6,z:8,r:4}],De=[{x:2,z:62,r:.9},{x:26,z:70,r:.9},{x:-18,z:24,r:.9},{x:28,z:30,r:.9},{x:-10,z:-34,r:.9},{x:54,z:-40,r:.9},{x:-64,z:-8,r:.9},{x:74,z:40,r:.9}],Ce=[{x:-54,z:-64},{x:42,z:-76},{x:-20,z:-56},{x:-86,z:-56},{x:-100,z:26},{x:-66,z:2},{x:72,z:-66},{x:100,z:14},{x:72,z:0},{x:-92,z:62},{x:-40,z:88},{x:-56,z:46}].map((l,t)=>({id:t,...l})),rt={x:18,z:84,yaw:0};function st(l,t){const e=Ce[l],a=.11+l%4*.02,r=l*1.7+t*a*(l%2?1:-1);return{x:e.x+Math.cos(r)*ee,z:e.z+Math.sin(r)*ee}}function ne(){return[...se.map(l=>({x:l.x,z:l.z,r:l.r})),...Pe,...De]}function le(l,t,e){const a=Math.abs(t-l.x)-l.hx,r=Math.abs(e-l.z)-l.hz;return Math.hypot(Math.max(a,0),Math.max(r,0))+Math.min(Math.max(a,r),0)}function ot(l,t){let e=Ue-Math.max(Math.abs(l),Math.abs(t));for(const a of ne())e=Math.min(e,Math.hypot(l-a.x,t-a.z)-a.r);for(const a of oe)e=Math.min(e,le(a,l,t));return e}function nt(l,t,e){let a=-1,r=1/0;for(const n of se){if(e(n.id))continue;const i=Math.hypot(l-n.x,t-n.z);i<r&&(r=i,a=n.id)}return a}function N(l,t,e){return Math.sin(l*.13+e*1.1)*.16+Math.sin(t*.17-e*.9)*.14+Math.sin((l+t)*.31+e*1.7)*.06}class C extends T{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const a=this,r=e.color!==void 0?new D(e.color):new D(8355711),n=e.textureWidth||512,i=e.textureHeight||512,m=e.clipBias||0,f=e.shader||C.ReflectorShader,s=e.multisample!==void 0?e.multisample:4,c=new ye,u=new z,h=new z,d=new z,w=new G,S=new z(0,0,-1),x=new Y,W=new z,L=new z,b=new Y,F=new G,R=new ge(n,i,{samples:s,type:we}),U=new te({name:f.name!==void 0?f.name:"unspecified",uniforms:ae.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});U.uniforms.tDiffuse.value=R.texture,U.uniforms.color.value=r,U.uniforms.textureMatrix.value=F,this.material=U,this.onBeforeRender=function(p,_,A){const g=this.getReflectionCamera(A);if(h.setFromMatrixPosition(a.matrixWorld),d.setFromMatrixPosition(A.matrixWorld),w.extractRotation(a.matrixWorld),u.set(0,0,1),u.applyMatrix4(w),W.subVectors(h,d),W.dot(u)>0===!0&&this.forceUpdate===!1)return;W.reflect(u).negate(),W.add(h),w.extractRotation(A.matrixWorld),S.set(0,0,-1),S.applyMatrix4(w),S.add(d),L.subVectors(h,S),L.reflect(u).negate(),L.add(h),g.position.copy(W),g.up.set(0,1,0),g.up.applyMatrix4(w),g.up.reflect(u),g.lookAt(L),g.far=A.far,g.updateMatrixWorld(),g.projectionMatrix.copy(A.projectionMatrix),F.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),F.multiply(g.projectionMatrix),F.multiply(g.matrixWorldInverse),F.multiply(a.matrixWorld),c.setFromNormalAndCoplanarPoint(u,h),c.applyMatrix4(g.matrixWorldInverse),x.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const v=g.projectionMatrix;g.isOrthographicCamera?(b.x=(Math.sign(x.x)+v.elements[8])/v.elements[0],b.y=(Math.sign(x.y)+v.elements[9])/v.elements[5],b.z=-A.far,b.w=1):(b.x=(Math.sign(x.x)+v.elements[8])/v.elements[0],b.y=(Math.sign(x.y)+v.elements[9])/v.elements[5],b.z=-1,b.w=(1+v.elements[10])/v.elements[14]),x.multiplyScalar(2/x.dot(b)),v.elements[2]=x.x,v.elements[6]=x.y,g.isOrthographicCamera?(v.elements[10]=x.z-m,v.elements[14]=x.w-1):(v.elements[10]=x.z+1-m,v.elements[14]=x.w),a.visible=!1;const me=p.getRenderTarget(),pe=p.xr.enabled,de=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(R),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(_,g),p.xr.enabled=pe,p.shadowMap.autoUpdate=de,p.setRenderTarget(me);const V=A.viewport;V!==void 0&&p.state.viewport(V),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),a.material.dispose()},this.getReflectionCamera=function(p){let _=this._reflectionCameras.get(p);return _===void 0&&(_=p.clone(),this._reflectionCameras.set(p,_)),_}}}C.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Oe=14281964,P=1,ce=`
uniform float uTime;
float waveH(vec2 p, float t) {
  return sin(p.x * 0.13 + t * 1.1) * 0.16 + sin(p.y * 0.17 - t * 0.9) * 0.14 + sin((p.x + p.y) * 0.31 + t * 1.7) * 0.06;
}`;function Ie(){const t=new Le(8),e=Array.from({length:46},(s,c)=>{const u=2+(c/46)**1.6*26,h=.7+(t.next()-.5)*2.5;return{kx:Math.round(Math.cos(h)*u),ky:Math.round(Math.sin(h)*u),ph:t.next()*6.283,amp:1/u**1.15}}),a=new Float32Array(256*256);for(const s of e)for(let c=0;c<256;c++)for(let u=0;u<256;u++){const h=Math.sin((s.kx*u+s.ky*c)/256*Math.PI*2+s.ph);a[c*256+u]+=s.amp*(1-Math.abs(h))**1.4}let r=1/0,n=-1/0;for(const s of a)r=Math.min(r,s),n=Math.max(n,s);const i=(s,c)=>(a[(c+256)%256*256+(s+256)%256]-r)/(n-r),m=new Uint8Array(256*256*4);for(let s=0;s<256;s++)for(let c=0;c<256;c++){const u=(s*256+c)*4;m[u]=E.clamp(128+900*(i(c-1,s)-i(c+1,s)),0,255),m[u+1]=E.clamp(128+900*(i(c,s-1)-i(c,s+1)),0,255),m[u+2]=255*i(c,s),m[u+3]=255}const f=new ie(m,256,256);return f.wrapS=f.wrapT=Me,f.magFilter=re,f.minFilter=be,f.generateMipmaps=!0,f.anisotropy=8,f.needsUpdate=!0,f}const H=280,j=16;function Ge(){const t=ne().filter(r=>r.r>2),e=new Uint8Array(384*384);for(let r=0;r<384;r++)for(let n=0;n<384;n++){const i=((n+.5)/384-.5)*H,m=((r+.5)/384-.5)*H;let f=j;for(const s of t)f=Math.min(f,Math.hypot(i-s.x,m-s.z)-s.r+.6);for(const s of oe)f=Math.min(f,le(s,i,m)+2.4);e[r*384+n]=255*E.clamp(f/j,0,1)}const a=new ie(e,384,384,We);return a.magFilter=a.minFilter=re,a.needsUpdate=!0,a}const he={value:Ie()},ue=`
uniform sampler2D uWave;
float foamAt(vec2 p, float amount, float t) {
  float a = texture2D(uWave, p * 0.071 + vec2(t * 0.006, -t * 0.004)).b;
  float b = texture2D(uWave, p * 0.19 - vec2(t * 0.009, t * 0.007) + a * 0.1).b;
  float c = texture2D(uWave, p * 0.53 + b * 0.12).b;
  float d = texture2D(uWave, p.yx * 1.37 + a * 0.2).b;
  float v = a * 0.32 + b * 0.36 + c * 0.32 + d * 0.2;
  return smoothstep(1.0 - amount, 1.34 - amount, v) * smoothstep(0.0, 0.12, amount);
}`;function fe(l,t,e){const a=new te({uniforms:ae.merge([Fe.fog,{uColor:{value:new D(Oe).multiplyScalar(.42)}}]),vertexShader:l,fragmentShader:t,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return a.uniforms.uTime=e,a.uniforms.uWave=he,a}class lt{constructor(){o(this,"group",new B);o(this,"time",{value:0});o(this,"clarity",{value:0});o(this,"wake");o(this,"ripples");o(this,"mirror");o(this,"mirrored",{value:0});this.mirror=new C(new Z(1,1),{textureWidth:960,textureHeight:540,clipBias:.02,multisample:0}),this.mirror.rotation.x=-Math.PI/2,this.mirror.updateMatrixWorld(),this.group.add(this.buildSurface()),this.wake=new Be(this.time),this.ripples=new He(this.time),this.group.add(this.wake.mesh,this.ripples.mesh),this.group.traverse(t=>t.layers.set(P))}reflect(t,e,a){const r=e.background;e.background=null,this.mirror.getReflectionCamera(a).layers.set(0),this.mirror.onBeforeRender(t,e,a),e.background=r,this.mirrored.value=1}plain(){this.mirrored.value=0}buildSurface(){const t=new Z(2,2,150,150);t.rotateX(-Math.PI/2);const e=t.getAttribute("position"),a=i=>Math.sign(i)*(Math.abs(i)<.8?Math.abs(i)*165:132+((Math.abs(i)-.8)/.2)**2*560);for(let i=0;i<e.count;i++)e.setXYZ(i,a(e.getX(i)),0,a(e.getZ(i)));const r=new ze({color:16777215,roughness:.2,metalness:0});r.onBeforeCompile=i=>{Object.assign(i.uniforms,{uTime:this.time,uClarity:this.clarity,uWave:he,uShore:{value:Ge()},uMirror:{value:this.mirror.getRenderTarget().texture},uMirrorAt:this.mirror.material.uniforms.textureMatrix,uMirrored:this.mirrored}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${ce}
varying vec3 vSea;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += waveH(transformed.xz, uTime);
vSea = transformed;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uTime, uClarity, uMirrored;
          uniform sampler2D uShore, uMirror;
          uniform mat4 uMirrorAt;
          varying vec3 vSea;
          ${ue}
          /** Night sky above the mist, with a paler edge and slow cloud. */
          vec3 skyAt(vec3 r) {
            float up = max(r.y, 0.05);
            vec2 q = r.xz / (up + 0.25);
            float cloud = texture2D(uWave, q * 0.045 + uTime * 0.0012).b * 0.6 + texture2D(uWave, q * 0.11 - uTime * 0.0009).b * 0.4;
            vec3 c = mix(vec3(0.075, 0.15, 0.185), vec3(0.013, 0.03, 0.05), smoothstep(0.05, 0.85, up));
            c += vec3(0.05, 0.075, 0.095) * smoothstep(0.42, 0.72, cloud);
            return c * (1.0 + uClarity * 0.55);
          }`).replace("#include <color_fragment>",`#include <color_fragment>
          vec2 sea = vSea.xz;
          float shore = texture2D(uShore, sea / ${H.toFixed(1)} + 0.5).r * ${j.toFixed(1)};
          float away = length(vViewPosition);
          // Two swells and two sets of ripples cross each other.
          vec4 w1 = texture2D(uWave, sea * 0.021 + uTime * vec2(0.0065, 0.0042));
          vec4 w2 = texture2D(uWave, sea.yx * 0.043 - uTime * vec2(0.0093, 0.0051));
          vec4 w3 = texture2D(uWave, sea * 0.117 + uTime * vec2(-0.017, 0.021));
          vec4 w4 = texture2D(uWave, sea.yx * 0.29 + uTime * vec2(0.034, 0.027));
          vec2 slope = (w1.rg - 0.5) * 0.55 + (w2.gr - 0.5) * 0.5 + (w3.rg - 0.5) * 0.34 + (w4.gr - 0.5) * 0.2 * smoothstep(120.0, 30.0, away);
          vec2 swell = -vec2(cos(sea.x * 0.13 + uTime * 1.1) * 0.0208, cos(sea.y * 0.17 - uTime * 0.9) * 0.0238);
          vec3 seaNormal = normalize(vec3(slope.x + swell.x, 1.0, slope.y + swell.y));
          float crest = w1.b * 0.4 + w2.b * 0.35 + w3.b * 0.25;

          vec3 deep = vec3(0.006, 0.036, 0.045);
          vec3 green = vec3(0.03, 0.16, 0.145);
          float depth = 1.0 - exp(-max(shore - 0.4, 0.0) * 0.36);
          vec3 body = mix(green, deep, depth);
          // Light comes through the thin tops of the waves.
          body += vec3(0.004, 0.034, 0.034) * smoothstep(0.42, 0.8, crest) * (0.55 + 0.45 * uClarity);

          // Swash runs up the shore in uneven lines and leaves lace behind it.
          float ragged = shore + (w2.b - 0.5) * 2.4 + (w3.b - 0.5) * 1.1;
          float line = 0.5 + 0.5 * sin(ragged * 2.1 + uTime * 0.85 + w1.b * 5.0);
          float wash = exp(-max(ragged - 0.5, 0.0) * 0.62) * (0.44 + 0.42 * line * line) + 0.26 * smoothstep(1.0, 0.1, ragged);
          float cap = smoothstep(0.69, 0.86, crest) * 0.3 * step(1.5, shore);
          float foam = clamp(foamAt(sea, min(wash + cap, 1.0), uTime), 0.0, 1.0);
          diffuseColor.rgb = mix(body, vec3(0.5, 0.6, 0.61), foam * 0.82);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness + 0.12 * smoothstep(30.0, 180.0, away), 0.95, foam);").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(seaNormal, 0.0)).xyz);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular *= 0.62 / (1.0 + reflectedLight.directSpecular * 0.35);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          {
            vec3 look = normalize(vSea - cameraPosition);
            // Waves seen from behind would mirror the sea itself.
            vec3 r = reflect(look, normalize(vec3(seaNormal.x * 0.8, 1.0, seaNormal.z * 0.8)));
            r.y = abs(r.y);
            float facing = clamp(dot(-look, seaNormal), 0.0, 1.0);
            float shine = 0.02 + 0.98 * pow(1.0 - facing, 4.0);
            vec3 seen = skyAt(r);
            if (uMirrored > 0.5) {
              vec4 at = uMirrorAt * vec4(sea.x + slope.x * 2.6, -(sea.y + slope.y * 2.6), 0.0, 1.0);
              vec4 m = texture2D(uMirror, at.xy / at.w);
              // Bright lamps leave long streaks; dull rock only darkens the sky.
              seen = mix(seen, m.rgb * 1.25, m.a);
            }
            totalEmissiveRadiance += seen * min(1.0, shine * 2.3 + 0.1) * (1.0 - foam * 0.85);
          }`)};const n=new T(t,r);return n.receiveShadow=!0,n.frustumCulled=!1,n.renderOrder=-1,n}update(t,e){this.time.value=t,this.clarity.value=e}}const y=110,Ee=5;class Be{constructor(t){o(this,"mesh");o(this,"x",new Float32Array(y));o(this,"z",new Float32Array(y));o(this,"sx",new Float32Array(y));o(this,"sz",new Float32Array(y));o(this,"born",new Float32Array(y).fill(-99));o(this,"strength",new Float32Array(y));o(this,"head",0);o(this,"lastEmit",0);o(this,"geo");const e=new Se;e.setAttribute("position",new $(new Float32Array(y*2*3),3).setUsage(q)),e.setAttribute("aWake",new $(new Float32Array(y*2*3),3).setUsage(q));const a=[];for(let n=0;n<y-1;n++){const i=n*2;a.push(i,i+1,i+2,i+1,i+3,i+2)}e.setIndex(a),this.geo=e;const r=fe(`
      attribute vec3 aWake; // age01, side (-1..1), strength
      varying vec3 vWake;
      varying vec2 vWorld;
      #include <fog_pars_vertex>
      void main() {
        vWake = aWake;
        vWorld = position.xz;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec3 vWake;
      varying vec2 vWorld;
      ${ue}
      #include <fog_pars_fragment>
      void main() {
        float age = vWake.x;
        float side = abs(vWake.y);
        float fade = (1.0 - age) * vWake.z;
        float churn = exp(-side * side * (5.0 + age * 16.0)) * (1.0 - age * 0.55);
        float arm = exp(-pow((side - 0.82) * 9.0, 2.0)) * 0.72;
        float foam = foamAt(vWorld, clamp((churn * 1.05 + arm) * (0.35 + 0.65 * fade), 0.0, 1.0), uTime);
        float a = foam * min(1.0, fade * 2.4);
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a * 0.85);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,t);r.side=Ae,this.mesh=new T(e,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}update(t,e,a,r,n,i){if(t-this.lastEmit>.05){this.lastEmit=t;const s=this.head;this.head=(this.head+1)%y,this.x[s]=e,this.z[s]=a,this.sx[s]=r,this.sz[s]=n,this.born[s]=t,this.strength[s]=Math.min(1,Math.max(0,(Math.abs(i)-.4)/5))}const m=this.geo.getAttribute("position"),f=this.geo.getAttribute("aWake");for(let s=0;s<y;s++){const c=(this.head-1-s+y*2)%y,u=Math.min(1,(t-this.born[c])/Ee),h=s===0?e:this.x[c],d=s===0?a:this.z[c],w=1.5+u*6.5,S=.16+Math.sin(h*.13+t*1.1)*.16+Math.sin(d*.17-t*.9)*.14,x=this.strength[c];m.setXYZ(s*2,h-this.sx[c]*w,S,d-this.sz[c]*w),m.setXYZ(s*2+1,h+this.sx[c]*w,S,d+this.sz[c]*w),f.setXYZ(s*2,u,-1,x),f.setXYZ(s*2+1,u,1,x)}m.needsUpdate=!0,f.needsUpdate=!0}}const M=48;class He{constructor(t){o(this,"mesh");o(this,"life",new Float32Array(M));o(this,"dur",new Float32Array(M));o(this,"size",new Float32Array(M));o(this,"px",new Float32Array(M));o(this,"pz",new Float32Array(M));o(this,"aLife");o(this,"aTint");o(this,"next",0);o(this,"m",new G);const e=new _e(.62,1,48,1);e.rotateX(-Math.PI/2),this.aLife=new K(new Float32Array(M),1),this.aTint=new K(new Float32Array(M*3),3),e.setAttribute("aLife",this.aLife),e.setAttribute("aTint",this.aTint);const a=fe(`
      attribute float aLife;
      attribute vec3 aTint;
      varying float vLife;
      varying float vBand;
      varying vec3 vTint;
      ${ce}
      #include <fog_pars_vertex>
      void main() {
        vLife = aLife;
        vBand = (length(position.xz) - 0.62) / 0.38;
        vTint = aTint;
        vec4 wp = instanceMatrix * vec4(position, 1.0);
        wp.y += waveH(wp.xz, uTime);
        vec4 mvPosition = modelViewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,`
      varying float vLife;
      varying float vBand;
      varying vec3 vTint;
      #include <fog_pars_fragment>
      void main() {
        // A soft crest, steeper on the outside.
        float crest = sin(3.14159 * pow(clamp(vBand, 0.0, 1.0), 1.7));
        float a = vLife * vLife * crest * crest;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vTint, a * 0.6);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,t);this.mesh=new Te(e,a,M),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.m.makeScale(0,0,0);for(let r=0;r<M;r++)this.mesh.setMatrixAt(r,this.m)}spawn(t,e,a,r=1.4,n=7311254){const i=this.next;this.next=(this.next+1)%M,this.px[i]=t,this.pz[i]=e,this.size[i]=a,this.dur[i]=r,this.life[i]=r;const m=new D(n);this.aTint.setXYZ(i,m.r,m.g,m.b),this.aTint.needsUpdate=!0}update(t){for(let e=0;e<M;e++){if(this.life[e]<=0){this.aLife.setX(e,0);continue}this.life[e]-=t;const a=1-Math.max(0,this.life[e])/this.dur[e],r=this.size[e]*(.3+a*1.2);this.m.makeScale(r,1,r).setPosition(this.px[e],.2,this.pz[e]),this.mesh.setMatrixAt(e,this.m),this.aLife.setX(e,1-a)}this.aLife.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0}}const k=30;class je{constructor(t){o(this,"group",new B);o(this,"hull",new B);o(this,"headlamp");o(this,"windowMat");o(this,"lampMat");o(this,"lampGlow");o(this,"cabinGlow");o(this,"puffs",[]);o(this,"puffLife",new Float32Array(k));o(this,"puffSpin",new Float32Array(k));o(this,"puffVel",[]);o(this,"nextPuff",0);o(this,"puffTimer",0);o(this,"stackWorld",new z);o(this,"toot",0);const e=new T(X("tug"),Re("tgh-paint"));e.castShadow=e.receiveShadow=!0,this.windowMat=new J({vertexColors:!0}),this.hull.add(e,new T(X("tug_glow"),this.windowMat)),this.cabinGlow=new O(new I({map:t.glowSoft,color:16758872,transparent:!0,blending:Q,depthWrite:!1,opacity:.38})),this.cabinGlow.position.set(0,2.1,.1),this.cabinGlow.scale.setScalar(4.4),this.cabinGlow.layers.set(P),this.hull.add(this.cabinGlow),this.lampMat=new J({color:16773832});const a=new T(new Ne(.13,2),this.lampMat);a.position.set(0,1.55,-2.25),this.hull.add(a),this.lampGlow=new O(new I({map:t.glowSoft,color:16765562,transparent:!0,blending:Q,depthWrite:!1,opacity:.72})),this.lampGlow.position.set(0,1.56,-2.25),this.lampGlow.scale.setScalar(2.4),this.lampGlow.layers.set(P),this.hull.add(this.lampGlow),this.headlamp=new ke(16765600,60,34,.42,.8,1.5),this.headlamp.position.set(0,1.55,-2.3),this.headlamp.target.position.set(0,-1.5,-15),this.hull.add(this.headlamp,this.headlamp.target),this.group.add(this.hull);for(let r=0;r<k;r++){const n=new O(new I({map:t.mistPuff,color:9413544,transparent:!0,depthWrite:!1,opacity:0,fog:!0}));n.visible=!1,n.renderOrder=4,n.layers.set(P),this.puffs.push(n),this.puffVel.push(new z)}}get puffObjects(){return this.puffs}whistle(){this.toot=.9}update(t,e,a){var u;const r=N(t.x,t.z,e),n=-Math.sin(t.yaw),i=-Math.cos(t.yaw),m=N(t.x+n*2,t.z+i*2,e)-N(t.x-n*2,t.z-i*2,e),f=N(t.x+i*1.2,t.z-n*1.2,e)-N(t.x-i*1.2,t.z+n*1.2,e);this.group.position.set(t.x,r+.12,t.z),this.group.rotation.set(0,t.yaw,0),this.hull.rotation.order="YXZ",this.hull.rotation.x=m*.2+t.pitch,this.hull.rotation.z=f*.25+t.roll,this.toot=Math.max(0,this.toot-a),this.puffTimer-=a;const s=this.toot>0?.05:.2-Math.abs(t.throttle)*.08;if(this.puffTimer<=0&&(this.puffTimer=s,(u=this.puffs[0])!=null&&u.material.map)){this.stackWorld.set(0,3.2,1.31),this.hull.localToWorld(this.stackWorld);const h=this.nextPuff;this.nextPuff=(this.nextPuff+1)%k;const d=this.puffs[h];d.visible=!0,d.position.copy(this.stackWorld),d.material.rotation=Math.random()*Math.PI*2,this.puffSpin[h]=(Math.random()-.5)*.7,this.puffLife[h]=1,this.puffVel[h].set(t.vx*.15-n*.4,1.35+(this.toot>0?1.25:0),t.vz*.15-i*.4)}for(let h=0;h<k;h++){if(this.puffLife[h]<=0)continue;this.puffLife[h]-=a/2.3;const d=this.puffs[h];if(this.puffLife[h]<=0){d.visible=!1;continue}const w=1-this.puffLife[h];d.position.addScaledVector(this.puffVel[h],a),this.puffVel[h].multiplyScalar(Math.exp(-.8*a)),d.scale.setScalar(.8+w*4.2),d.material.rotation+=this.puffSpin[h]*a,d.material.opacity=Math.min(1,w*4.5)*this.puffLife[h]*.42}const c=1+Math.sin(e*13)*.03+Math.sin(e*7.3)*.03;this.windowMat.color.setScalar(1.7*c),this.lampMat.color.setRGB(7,5.4,3.2),this.cabinGlow.material.opacity=.12*c,this.lampGlow.material.opacity=.4*c}}const ct=Object.freeze(Object.defineProperty({__proto__:null,Tugboat:je},Symbol.toStringTag,{value:"Module"}));export{Ue as B,ue as F,it as H,tt as L,Qe as M,oe as P,rt as S,je as T,P as U,lt as W,at as a,le as b,ne as c,Ce as d,se as e,Je as f,Pe as g,Ke as h,De as i,ot as j,he as k,st as l,et as m,nt as n,ct as o,N as w};
