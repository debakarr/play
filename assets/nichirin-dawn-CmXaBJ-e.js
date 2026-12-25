var Kt=Object.defineProperty;var jt=(C,t,e)=>t in C?Kt(C,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):C[t]=e;var h=(C,t,e)=>jt(C,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css              *//* empty css            *//* empty css            */import{loadFormaAssets as Xt}from"./assets-DTIa6toL.js";import{Color as y,FogExp2 as qt,Vector4 as St,PointLight as Mt,DirectionalLight as Pt,HemisphereLight as $t,Group as ht,Mesh as N,SphereGeometry as vt,ShaderMaterial as et,BackSide as At,MeshStandardMaterial as ot,MeshBasicMaterial as K,PlaneGeometry as q,CanvasTexture as Dt,SRGBColorSpace as Ct,AdditiveBlending as J,CircleGeometry as Qt,CylinderGeometry as Y,DoubleSide as ut,MathUtils as G,BoxGeometry as it,Object3D as rt,InstancedMesh as V,BufferAttribute as tt,IcosahedronGeometry as xt,Shape as Rt,ShapeGeometry as zt,TorusGeometry as kt,BufferGeometry as Lt,Points as Jt,Vector3 as S,Quaternion as Et,UniformsUtils as It,UniformsLib as _t,InstancedBufferGeometry as te,InstancedBufferAttribute as Ht,WireframeGeometry as ee,Matrix4 as se,OctahedronGeometry as oe,FrontSide as ie,Vector2 as Tt,WebGLRenderTarget as ae,HalfFloatType as ne,WebGLRenderer as re,PCFShadowMap as he,ACESFilmicToneMapping as le,Scene as ce,PerspectiveCamera as de}from"./three.module-BdMZo7zQ.js";import{r as ue,n as pe}from"./webaudio-CaWqnhAd.js";import{buildTanjiro as me,buildNezuko as fe,buildBossDemon as ve,buildCocoon as ge,animateTanjiro as Bt,animateNezuko as Gt,buildLesserDemon as we,animateDemon as be,animateBoss as Wt}from"./models-yu5Wq8KR.js";import{m as ye}from"./GLTFLoader-ChPv-SnJ.js";import{bakeFormaGroup as at}from"./formaStyle-ChLCEwDU.js";import{animeToonMaterial as Z,attachOutline as Me,createProceduralTextures as xe}from"./toon-CMRaLgkt.js";import{E as ke,R as Te,U as Se,S as Pe}from"./UnrealBloomPass-DAMT9CMY.js";import{O as Ae}from"./OutputPass-2jOVtBW9.js";import{AnimeVfx as De}from"./vfx-C3INGEBJ.js";import"./Pass-_V_lgAfM.js";class Ce{constructor(){h(this,"ctx",null);h(this,"master",null);h(this,"reverb",null);h(this,"noise",null);h(this,"muted",!1);h(this,"beatTimer",0);h(this,"beatStep",0)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.65,this.master.connect(this.ctx.destination),this.reverb=this.ctx.createConvolver(),this.reverb.buffer=ue(this.ctx,1.4,2.8);const e=this.ctx.createGain();e.gain.value=.24,this.reverb.connect(e),e.connect(this.master),this.noise=pe(this.ctx,2)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.65,this.ctx.currentTime,.03)}isMuted(){return this.muted}ready(){return!!(this.ctx&&this.master&&this.noise&&!this.muted&&this.ctx.state==="running")}playWaterSlash(t){if(!this.ready())return;const e=this.ctx,s=e.currentTime,o=e.createBufferSource();o.buffer=this.noise;const i=e.createBiquadFilter();i.type="bandpass",i.Q.value=2.4;const a=950+t*210;i.frequency.setValueAtTime(a*1.7,s),i.frequency.exponentialRampToValueAtTime(280,s+.22);const n=e.createGain();n.gain.setValueAtTime(.001,s),n.gain.linearRampToValueAtTime(.32,s+.025),n.gain.exponentialRampToValueAtTime(.001,s+.25),o.connect(i).connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),o.start(s,Math.random()*.8,.28);const r=e.createBufferSource();r.buffer=this.noise;const d=e.createBiquadFilter();d.type="bandpass",d.Q.value=4.2,d.frequency.setValueAtTime(480,s),d.frequency.exponentialRampToValueAtTime(1650+t*180,s+.14),d.frequency.exponentialRampToValueAtTime(420,s+.34);const p=e.createGain();p.gain.setValueAtTime(.001,s),p.gain.linearRampToValueAtTime(.24,s+.05),p.gain.exponentialRampToValueAtTime(.001,s+.36),r.connect(d).connect(p).connect(this.master),r.start(s,Math.random()*.6,.38)}playBladeClash(t=!1){if(!this.ready())return;const e=this.ctx,s=e.currentTime,o=t?[1180,1790,2640]:[1420,2180,3120];for(let i=0;i<o.length;i++){const a=e.createOscillator();a.type=i===0?"triangle":"sine",a.frequency.setValueAtTime(o[i],s),a.frequency.exponentialRampToValueAtTime(o[i]*.86,s+(t?.26:.14));const n=e.createGain();n.gain.setValueAtTime((t?.16:.1)/(i+1),s),n.gain.exponentialRampToValueAtTime(.001,s+(t?.28:.15)),a.connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),a.start(s),a.stop(s+.3)}t&&this.playTaiko(.82,.7)}playPerfectParry(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=[1568,2349,3136,4186];for(let o=0;o<s.length;o++){const i=t.createOscillator();i.type="sine",i.frequency.setValueAtTime(s[o],e);const a=t.createGain();a.gain.setValueAtTime(.22/(o*.7+1),e),a.gain.exponentialRampToValueAtTime(.001,e+.65),i.connect(a).connect(this.master),this.reverb&&a.connect(this.reverb),i.start(e),i.stop(e+.68)}this.playTaiko(.95,.85)}playHinokamiBurst(t=!1){if(!this.ready())return;const e=this.ctx,s=e.currentTime,o=t?.95:.68,i=e.createBufferSource();i.buffer=this.noise;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(t?1600:1200,s),a.frequency.exponentialRampToValueAtTime(220,s+o);const n=e.createGain();n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(t?.52:.4,s+.05),n.gain.exponentialRampToValueAtTime(.001,s+o),i.connect(a).connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),i.start(s,Math.random()*.5,o+.05);for(let r=0;r<(t?8:5);r++){const d=s+.04+r*.065,p=e.createBufferSource();p.buffer=this.noise;const u=e.createBiquadFilter();u.type="highpass",u.frequency.value=2600+r*240;const c=e.createGain();c.gain.setValueAtTime(.22,d),c.gain.exponentialRampToValueAtTime(.001,d+.045),p.connect(u).connect(c).connect(this.master),p.start(d,Math.random(),.05)}this.playTaiko(t?1:.78,t?.6:.75)}playExplodingBlood(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=t.createOscillator();s.type="triangle",s.frequency.setValueAtTime(340,e),s.frequency.exponentialRampToValueAtTime(68,e+.24);const o=t.createGain();o.gain.setValueAtTime(.24,e),o.gain.exponentialRampToValueAtTime(.001,e+.26),s.connect(o).connect(this.master),s.start(e),s.stop(e+.27);const i=t.createBufferSource();i.buffer=this.noise;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1900,e),a.frequency.exponentialRampToValueAtTime(620,e+.28);const n=t.createGain();n.gain.setValueAtTime(.22,e),n.gain.exponentialRampToValueAtTime(.001,e+.3),i.connect(a).connect(n).connect(this.master),i.start(e,Math.random(),.32)}playTaiko(t=.85,e=1){if(!this.ready())return;const s=this.ctx,o=s.currentTime,i=s.createOscillator();i.type="sine",i.frequency.setValueAtTime(122*e,o),i.frequency.exponentialRampToValueAtTime(48*e,o+.32);const a=s.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.42*t,o+.008),a.gain.exponentialRampToValueAtTime(.001,o+.44),i.connect(a).connect(this.master),this.reverb&&a.connect(this.reverb),i.start(o),i.stop(o+.46);const n=s.createBufferSource();n.buffer=this.noise;const r=s.createBiquadFilter();r.type="bandpass",r.frequency.value=340*e;const d=s.createGain();d.gain.setValueAtTime(.24*t,o),d.gain.exponentialRampToValueAtTime(.001,o+.06),n.connect(r).connect(d).connect(this.master),n.start(o,Math.random(),.07)}playDash(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=t.createBufferSource();s.buffer=this.noise;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1350,e),o.frequency.exponentialRampToValueAtTime(340,e+.16);const i=t.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),s.connect(o).connect(i).connect(this.master),s.start(e,Math.random(),.2)}playCrowCaw(){if(!this.ready())return;const t=this.ctx,e=t.currentTime;for(let s=0;s<2;s++){const o=e+s*.22,i=t.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(580,o),i.frequency.linearRampToValueAtTime(760,o+.06),i.frequency.exponentialRampToValueAtTime(420,o+.18);const a=t.createBiquadFilter();a.type="bandpass",a.Q.value=3.5,a.frequency.value=1150;const n=t.createGain();n.gain.setValueAtTime(.001,o),n.gain.linearRampToValueAtTime(.14,o+.03),n.gain.exponentialRampToValueAtTime(.001,o+.19),i.connect(a).connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),i.start(o),i.stop(o+.2)}}playBossRoar(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=t.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(138,e),s.frequency.exponentialRampToValueAtTime(52,e+.55);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=420;const i=t.createGain();i.gain.setValueAtTime(.28,e),i.gain.exponentialRampToValueAtTime(.001,e+.58),s.connect(o).connect(i).connect(this.master),this.reverb&&i.connect(this.reverb),s.start(e),s.stop(e+.6),this.playTaiko(.9,.62)}playDawnVictory(){if(!this.ready())return;const t=this.ctx,e=t.currentTime;[293.66,329.63,392,440,587.33,659.25].forEach((o,i)=>{const a=e+i*.14,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(o,a);const r=t.createGain();r.gain.setValueAtTime(.001,a),r.gain.linearRampToValueAtTime(.18,a+.04),r.gain.exponentialRampToValueAtTime(.001,a+1.8),n.connect(r).connect(this.master),this.reverb&&r.connect(this.reverb),n.start(a),n.stop(a+1.85)}),this.playTaiko(.9,.85)}tickAtmosphere(t,e,s){if(!this.ready())return;const o=e==="courtyard"?.34:s?.44:1.15;if(this.beatTimer+=t,this.beatTimer<o)return;this.beatTimer-=o,this.beatStep=(this.beatStep+1)%8;const i=this.ctx,a=i.currentTime;if(e==="dawn"){if(this.beatStep%2===0){const n=[392,440,587.33,659.25],r=i.createOscillator();r.type="sine",r.frequency.value=n[this.beatStep/2%n.length];const d=i.createGain();d.gain.setValueAtTime(.001,a),d.gain.linearRampToValueAtTime(.055,a+.05),d.gain.exponentialRampToValueAtTime(.001,a+1.1),r.connect(d).connect(this.master),this.reverb&&d.connect(this.reverb),r.start(a),r.stop(a+1.15)}return}if(e==="courtyard"||s){const r=[1,0,.45,.7,1,0,.55,.35][this.beatStep];r>0&&this.playTaiko(r*(e==="courtyard"?.36:.24),this.beatStep%4===0?.82:1.15)}else if(this.beatStep%4===0){const n=[293.66,311.13,440,466.16,587.33],r=i.createOscillator();r.type="triangle",r.frequency.value=n[(this.beatStep+(e==="forest"?1:0))%n.length];const d=i.createGain();d.gain.setValueAtTime(.001,a),d.gain.linearRampToValueAtTime(.05,a+.02),d.gain.exponentialRampToValueAtTime(.001,a+.9),r.connect(d).connect(this.master),this.reverb&&d.connect(this.reverb),r.start(a),r.stop(a+.95)}}}const x={START_Z:4,WISTERIA_END_Z:-48,BRIDGE_START_Z:-74,BRIDGE_END_Z:-98,FOREST_END_Z:-116,VILLAGE_END_Z:-166,COURTYARD_CENTER_Z:-198,COURTYARD_RADIUS:23.5,DOME_RADIUS:22.8},Ut={water_wheel:{key:"Q",label:"Water Wheel",sublabel:"2nd Form",cooldown:4.5,cost:24,style:"water"},hinokami:{key:"E",label:"Hinokami Kagura",sublabel:"Flame Dance",cooldown:7.5,cost:36,style:"sun"},dragon_halo:{key:"R",label:"Sun Halo Surge",sublabel:"Total Breath",cooldown:14,cost:55,style:"surge"}},mt={wisteria:{fogColor:new y(3560032),fogDensity:.0086,skyTop:new y(1451053),skyMid:new y(2637388),skyHorizon:new y(5008248),cloudTint:new y(8952230),cloudBelly:new y(2042417),sunDirColor:new y(13623532),sunIntensity:1.92,fillDirColor:new y(8166576),fillIntensity:.86,hemiSky:new y(7771819),hemiGround:new y(2110523),hemiIntensity:1.36,auroraStrength:.68,beaconColor:new y(10269892),bloom:.34,gradeTint:15791866,vignette:.19,dawnGlow:0},forest:{fogColor:new y(3034208),fogDensity:.011,skyTop:new y(1253932),skyMid:new y(2243147),skyHorizon:new y(4350837),cloudTint:new y(8164774),cloudBelly:new y(1713711),sunDirColor:new y(12770541),sunIntensity:1.82,fillDirColor:new y(7181224),fillIntensity:.84,hemiSky:new y(6786724),hemiGround:new y(1781557),hemiIntensity:1.28,auroraStrength:.78,beaconColor:new y(8959164),bloom:.34,gradeTint:15529466,vignette:.22,dawnGlow:0},village:{fogColor:new y(3558748),fogDensity:.0096,skyTop:new y(1384489),skyMid:new y(2504773),skyHorizon:new y(4809328),cloudTint:new y(8688542),cloudBelly:new y(2041904),sunDirColor:new y(13820138),sunIntensity:1.86,fillDirColor:new y(8164259),fillIntensity:.84,hemiSky:new y(7309724),hemiGround:new y(2371124),hemiIntensity:1.3,auroraStrength:.52,beaconColor:new y(10661560),bloom:.36,gradeTint:16053489,vignette:.23,dawnGlow:0},courtyard:{fogColor:new y(3424334),fogDensity:.008,skyTop:new y(1318183),skyMid:new y(2764605),skyHorizon:new y(5391698),cloudTint:new y(9213859),cloudBelly:new y(5906987),sunDirColor:new y(14343400),sunIntensity:1.98,fillDirColor:new y(8751774),fillIntensity:.88,hemiSky:new y(8226460),hemiGround:new y(2500657),hemiIntensity:1.34,auroraStrength:.28,beaconColor:new y(11835038),bloom:.38,gradeTint:16314864,vignette:.25,dawnGlow:0},dawn:{fogColor:new y(10128514),fogDensity:.0038,skyTop:new y(3956605),skyMid:new y(7311009),skyHorizon:new y(13083260),cloudTint:new y(15124642),cloudBelly:new y(7304061),sunDirColor:new y(15913890),sunIntensity:2.02,fillDirColor:new y(10335428),fillIntensity:.78,hemiSky:new y(11847896),hemiGround:new y(4669758),hemiIntensity:1.24,auroraStrength:0,beaconColor:new y(15257508),bloom:.22,gradeTint:16774632,vignette:.14,dawnGlow:.22}},dt=10,Ot=8;function E(C){const t=Math.sin(C*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function X(C,t=!1){const e=[];for(const o of C){const i=o.index?o.toNonIndexed():o.clone();i.getAttribute("normal")||i.computeVertexNormals();const a=i.getAttribute("position").count;if(i.getAttribute("uv")||i.setAttribute("uv",new tt(new Float32Array(a*2),2)),t&&!i.getAttribute("color")){const n=new Float32Array(a*3);n.fill(1),i.setAttribute("color",new tt(n,3))}!t&&i.getAttribute("color")&&i.deleteAttribute("color");for(const n of Object.keys(i.attributes))n!=="position"&&n!=="normal"&&n!=="uv"&&(!t||n!=="color")&&i.deleteAttribute(n);e.push(i),o.dispose()}const s=ye(e,!1);for(const o of e)o.dispose();if(!s)throw new Error("normalizeAndMerge: mergeGeometries returned null");return s}function wt(C,t,e,s,o,i,a,n,r=1,d=.42,p=1.06){const u=new xt(1,r),c=u.index?u.toNonIndexed():u.clone();u.dispose();const l=c.getAttribute("position"),f=c.getAttribute("normal"),b=new Float32Array(l.count*3),v=new S,k=new S;for(let A=0;A<l.count;A++){const T=l.getX(A),w=l.getY(A),m=l.getZ(A),g=1+.16*Math.sin(T*3.7+a)*Math.cos(m*3.3-a*.7)+.09*Math.sin(w*4.9+T*2.4+a*1.6),M=w<0?w*.78:w,P=C+T*s*g,z=t+M*o*g,I=e+m*i*g;l.setXYZ(A,P,z,I),k.set(P-n.x,(z-n.y)*1.15+.65,I-n.z);const H=k.length();H>1e-4&&k.divideScalar(H),v.set(T/Math.max(.2,s),w/Math.max(.2,o),m/Math.max(.2,i));const B=v.length();B>1e-4&&v.divideScalar(B),v.lerp(k,.58);const U=v.length();U>1e-4&&v.divideScalar(U),f.setXYZ(A,v.x,v.y,v.z);const _=G.clamp((w+1)*.5*.65+(k.y*.5+.5)*.35,0,1),R=G.lerp(d,p,_),L=1-_;b[A*3]=R*(1-L*.14),b[A*3+1]=R*(1+L*.02),b[A*3+2]=R*(1+L*.1)}return c.setAttribute("color",new tt(b,3)),c}function D(C,t){if(t>=x.WISTERIA_END_Z)return 0;if(t>=x.BRIDGE_START_Z)return(x.WISTERIA_END_Z-t)/(x.WISTERIA_END_Z-x.BRIDGE_START_Z)*1.6;if(t>=x.BRIDGE_END_Z){const e=(x.BRIDGE_START_Z-t)/(x.BRIDGE_START_Z-x.BRIDGE_END_Z),s=1.6+e*.4,o=Math.sin(e*Math.PI)*1.15;return Math.abs(C)>3.6?-13:s+o}if(t>=x.VILLAGE_END_Z){const e=(x.BRIDGE_END_Z-t)/(x.BRIDGE_END_Z-x.VILLAGE_END_Z);return 2+Math.sin(e*Math.PI)*.15}return t>=-174?2+(x.VILLAGE_END_Z-t)/(x.VILLAGE_END_Z- -174)*1.2:3.2}function Ft(C,t){return t?"dawn":C>x.WISTERIA_END_Z?"wisteria":C>x.FOREST_END_Z?"forest":C>x.VILLAGE_END_Z-4?"village":"courtyard"}function gt(C,t,e=.6){let s=!1;if(C.z=Math.min(x.START_Z+4,Math.max(x.COURTYARD_CENTER_Z-x.COURTYARD_RADIUS+1.5,C.z)),t){const i=C.x,a=C.z-x.COURTYARD_CENTER_Z,n=Math.hypot(i,a),r=x.DOME_RADIUS-e;return n>r&&n>.001&&(C.x=i/n*r,C.z=x.COURTYARD_CENTER_Z+a/n*r,s=!0),s}if(C.z<-173){const i=C.x,a=C.z-x.COURTYARD_CENTER_Z,n=Math.hypot(i,a),r=x.COURTYARD_RADIUS-e;return!(C.z>-178&&Math.abs(C.x)<5.2)&&n>r&&n>.001&&(C.x=i/n*r,C.z=x.COURTYARD_CENTER_Z+a/n*r),!1}let o=5.4;return C.z<=x.BRIDGE_START_Z+1&&C.z>=x.BRIDGE_END_Z-1?o=2.75:C.z<x.FOREST_END_Z&&C.z>=x.VILLAGE_END_Z?o=9.2:C.z<x.WISTERIA_END_Z&&C.z>x.BRIDGE_START_Z?o=6.8:C.z<x.BRIDGE_END_Z&&C.z>=x.FOREST_END_Z&&(o=6.5),C.x=Math.max(-o+e,Math.min(o-e,C.x)),!1}function bt(C,t,e,s,o,i,a,n){const r=Math.abs(t-e),d=Math.min(t,e),p=new q(C,r,s,o);p.rotateX(-Math.PI*.5);const u=p.attributes.position,c=p.attributes.uv,l=d+r*.5;for(let f=0;f<u.count;f++){const b=u.getX(f),v=u.getZ(f)+l,k=D(0,v)+i;u.setXYZ(f,b,k,v),c.setXY(f,(b/C+.5)*a,(v-d)/r*n)}return p.computeVertexNormals(),p}class Re{constructor(t,e,s){h(this,"group",new ht);h(this,"dirLight");h(this,"fillLight");h(this,"hemiLight");h(this,"fog");h(this,"skyUniforms");h(this,"sharedTimeUniform",{value:0});h(this,"sharedDawnUniform",{value:0});h(this,"wetUniforms");h(this,"beaconUniforms");h(this,"chasmUniforms");h(this,"rainUniforms");h(this,"mistUniforms");h(this,"flameUniforms");h(this,"moonGroup",new ht);h(this,"moonMat");h(this,"moonHaloMat");h(this,"sunGroup",new ht);h(this,"sunMat");h(this,"sunRaysMat");h(this,"veinMeshes",[]);h(this,"lightAnchors",[]);h(this,"pooledLights",[]);h(this,"brazierPositions",[]);h(this,"ridgeMats",[]);h(this,"domeGroup",new ht);h(this,"domeBeamMat");h(this,"domeShellMat");h(this,"domeShards",[]);h(this,"toroProto",null);h(this,"toroCyanProto",null);h(this,"toriiFreshProto",null);h(this,"toriiWeatheredProto",null);h(this,"shrineHallProto",null);h(this,"wisteriaArchProto",null);h(this,"wallSegProto",null);h(this,"rockProto",null);h(this,"bridgePostProto",null);h(this,"curAtmos");h(this,"domeState","hidden");h(this,"domeProgress",0);h(this,"shatterAge",0);this.tex=e,this.assets=s;const o=mt.wisteria;this.curAtmos={fogColor:o.fogColor.clone(),fogDensity:o.fogDensity,skyTop:o.skyTop.clone(),skyMid:o.skyMid.clone(),skyHorizon:o.skyHorizon.clone(),cloudTint:o.cloudTint.clone(),cloudBelly:o.cloudBelly.clone(),sunDirColor:o.sunDirColor.clone(),sunIntensity:o.sunIntensity,fillDirColor:o.fillDirColor.clone(),fillIntensity:o.fillIntensity,hemiSky:o.hemiSky.clone(),hemiGround:o.hemiGround.clone(),hemiIntensity:o.hemiIntensity,auroraStrength:o.auroraStrength,beaconColor:o.beaconColor.clone(),bloom:o.bloom,gradeTint:o.gradeTint,vignette:o.vignette,dawnGlow:0},this.fog=new qt(this.curAtmos.fogColor.getHex(),this.curAtmos.fogDensity),t.fog=this.fog,this.wetUniforms={uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform,uSkyHoriz:{value:this.curAtmos.skyHorizon.clone()},uSkyZenith:{value:this.curAtmos.skyTop.clone()},uLightPos:{value:Array.from({length:dt},()=>new St(0,-100,0,1))},uLightCol:{value:Array.from({length:dt},()=>new St(0,0,0,0))}};for(let i=0;i<Ot;i++){const a=new Mt(15431730,0,18,1.5);a.position.set(0,-50,0),t.add(a),this.pooledLights.push(a)}this.prepareFormaPrototypes(),this.skyUniforms={uTop:{value:this.curAtmos.skyTop.clone()},uMid:{value:this.curAtmos.skyMid.clone()},uHorizon:{value:this.curAtmos.skyHorizon.clone()},uCloudTint:{value:this.curAtmos.cloudTint.clone()},uCloudBelly:{value:this.curAtmos.cloudBelly.clone()},uAuroraStrength:{value:this.curAtmos.auroraStrength},uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform},this.buildSkyDome(),this.dirLight=new Pt(o.sunDirColor.getHex(),o.sunIntensity),this.dirLight.position.set(24,42,-16),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(2048,2048),this.dirLight.shadow.camera.near=2,this.dirLight.shadow.camera.far=150,this.dirLight.shadow.camera.left=-38,this.dirLight.shadow.camera.right=38,this.dirLight.shadow.camera.top=38,this.dirLight.shadow.camera.bottom=-38,this.dirLight.shadow.bias=-45e-5,this.dirLight.shadow.normalBias=.03,t.add(this.dirLight),t.add(this.dirLight.target),this.fillLight=new Pt(o.fillDirColor.getHex(),o.fillIntensity),this.fillLight.position.set(-18,22,28),this.fillLight.castShadow=!1,t.add(this.fillLight),t.add(this.fillLight.target),this.hemiLight=new $t(o.hemiSky.getHex(),o.hemiGround.getHex(),o.hemiIntensity),t.add(this.hemiLight),this.buildMoonAndSunrise(),this.buildLandmarkBeaconAndRays(),this.buildMountainHorizon(),this.buildTerrainAndPaths(),this.buildWisteriaSanctuary(),this.buildMistyCedarForestAndBridge(),this.buildRuinedShrineVillage(),this.buildMoonlitShrineCourtyard(),this.buildInstancedBraziers(),this.buildCatenaryFestoonLanterns(),this.buildInstancedUndergrowthAndLeaves(),this.buildLowMistWisps(),this.buildFallingRain(),this.buildThreadDome(),t.add(this.group)}buildSkyDome(){const t=new N(new vt(390,40,24),new et({side:At,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
          varying vec3 vDir;
          void main() {
            vec3 p = position;
            vDir = p / max(1e-4, length(p));
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          uniform vec3 uTop;
          uniform vec3 uMid;
          uniform vec3 uHorizon;
          uniform vec3 uCloudTint;
          uniform vec3 uCloudBelly;
          uniform float uAuroraStrength;
          uniform float uTime;
          uniform float uDawn;
          varying vec3 vDir;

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
          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
            for (int i = 0; i < 5; i++) {
              v += a * noise(p);
              p = rot * p * 2.04 + vec2(17.3, 11.7);
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec3 d = vDir / max(1e-4, length(vDir));
            float h = clamp(d.y, 0.0, 1.0);

            // Base atmospheric gradient with misty slate horizon shelf
            vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
            col = mix(col, uTop, smoothstep(0.20, 0.78, h));

            // Soft horizon lunar / sunrise scatter glow behind the Grand North Torii
            vec3 moonDir = normalize(vec3(0.0, mix(0.145, 0.095, uDawn), -1.0));
            float mDot = max(0.0, dot(d, moonDir));
            float lunarWash = pow(max(1e-4, mDot), 6.0) * 0.18 + pow(max(1e-4, mDot), 24.0) * 0.14;
            vec3 washCol = mix(vec3(0.24, 0.32, 0.39), vec3(0.58, 0.41, 0.22), uDawn);
            col += washCol * lunarWash * smoothstep(-0.02, 0.12, d.y + 0.05);

            // Subtle shimmering teal-emerald aurora / moon-veil ribbon (#3d7479 -> #3aa18a)
            float aurVis = uAuroraStrength * (1.0 - smoothstep(0.0, 0.65, uDawn));
            if (aurVis > 0.005 && d.y > 0.06) {
              float az = atan(d.x, -d.z);
              float wave = sin(az * 4.5 + uTime * 0.16) * 0.038 + cos(az * 9.0 - uTime * 0.22) * 0.018;
              float curtainY = d.y - (0.21 + wave);
              float vertBand = exp(-curtainY * curtainY * 95.0) * smoothstep(0.07, 0.18, d.y);
              float streaks = fbm(vec2(az * 8.0 + uTime * 0.04, d.y * 2.2 - uTime * 0.03));
              float fineRib = 0.52 + 0.48 * sin(az * 42.0 + streaks * 8.0 + uTime * 0.45);
              // Visible across north-east / north-west sky flanking the moon
              float sideMask = smoothstep(0.09, 0.32, abs(az)) * (1.0 - smoothstep(0.95, 1.65, abs(az)));
              float aur = vertBand * smoothstep(0.28, 0.74, streaks) * fineRib * sideMask * aurVis;
              vec3 aurBase = vec3(0.04, 0.21, 0.22);
              vec3 aurPeak = vec3(0.05, 0.44, 0.31);
              col += mix(aurBase, aurPeak, smoothstep(0.22, 0.82, fineRib * streaks)) * aur * 1.45;
            }

            // Soft organic cloud-break moon scatter (no uniform pinwheel spokes)
            if (d.y > 0.01) {
              float rayAng = atan(d.x, max(0.04, d.y - mix(0.13, 0.07, uDawn)));
              float rayDrift = fbm(vec2(rayAng * 2.4 + 1.7, 0.8 + uTime * 0.008));
              float raySoft = smoothstep(0.38, 0.84, rayDrift);
              float rayMask = pow(max(1e-4, mDot), 4.2) * (1.0 - smoothstep(0.28, 0.62, h));
              vec3 rayCol = mix(vec3(0.11, 0.20, 0.28), vec3(0.42, 0.30, 0.15), uDawn);
              col += rayCol * raySoft * rayMask * mix(0.14, 0.16, uDawn);
            }

            // Crisp sparse stars high in thin cloud breaks
            float cloudCover = 0.0;
            if (d.y > 0.008) {
              vec2 uv = d.xz / (d.y + 0.24);
              vec2 drift = vec2(uTime * 0.0065, -uTime * 0.0032);
              vec2 warp = vec2(
                fbm(uv * 0.88 + drift * 0.7),
                fbm(uv * 0.88 - drift * 0.5 + vec2(5.2, 1.3))
              );
              vec2 wuv = uv * 1.24 + (warp - 0.5) * 0.70 + drift;
              float dens = fbm(wuv);
              // Step toward moon direction to compute high-contrast silver-lit cloud rim edges
              vec2 toMoon = vec2(0.0, -0.15);
              float densLit = fbm(wuv + toMoon);
              float rim = clamp((dens - densLit) * 4.4 + 0.18, 0.0, 1.0);
              float thinEdge = smoothstep(0.35, 0.52, dens) * (1.0 - smoothstep(0.52, 0.72, dens));

              float cloud = smoothstep(0.36, 0.69, dens);
              float bandMask = smoothstep(0.015, 0.11, h) * (1.0 - smoothstep(0.68, 0.96, h));
              float moonBreak = 1.0 - 0.50 * pow(max(1e-4, mDot), 16.0);
              cloudCover = cloud * bandMask * moonBreak;

              // Deep moody dark-slate cloud bellies (#273035) contrasted with crisp silver edges (#85949e)
              float coreThick = smoothstep(0.50, 0.78, dens);
              float edgeLight = clamp(rim * 0.62 + thinEdge * 0.92 + pow(max(1e-4, mDot), 4.5) * 0.42 - coreThick * 0.45, 0.0, 1.0);
              vec3 midCloud = mix(uCloudBelly, uCloudTint, 0.40);
              vec3 cCol = mix(uCloudBelly * 0.82, midCloud, smoothstep(0.18, 0.62, edgeLight));
              vec3 litRimCol = mix(uCloudTint * 1.16, vec3(0.84, 0.66, 0.44), uDawn * 0.65);
              cCol = mix(cCol, litRimCol, smoothstep(0.58, 0.95, edgeLight));

              col = mix(col, cCol, cloudCover * mix(0.86, 0.64, uDawn));
            }

            if (h > 0.26 && uDawn < 0.75) {
              vec2 starGrid = floor(d.xz * 230.0 / (d.y + 0.18));
              float st = hash(starGrid);
              if (st > 0.9945) {
                float twinkle = 0.52 + 0.48 * sin(uTime * 2.6 + st * 84.0);
                float vis = (1.0 - cloudCover * 0.88) * (1.0 - smoothstep(0.0, 0.75, uDawn));
                col += vec3(0.58, 0.68, 0.78) * twinkle * vis * smoothstep(0.26, 0.54, h);
              }
            }

            // Seamlessly fold lower hemisphere into horizon fog color
            col = mix(uHorizon, col, smoothstep(-0.08, 0.05, d.y));
            gl_FragColor = vec4(col, 1.0);
          }`}));this.group.add(t)}createWetGroundMaterial(t){const e=t==="earth"?0:t==="flagstone"?1:2,s=new ot({color:16777215,roughness:t==="earth"?.68:.42,metalness:.06}),o=this.wetUniforms,i=x.COURTYARD_CENTER_Z;return s.customProgramCacheKey=()=>`nd-wet-ground-${e}`,s.onBeforeCompile=a=>{a.uniforms.uWetTime=o.uTime,a.uniforms.uWetDawn=o.uDawn,a.uniforms.uWetSkyHoriz=o.uSkyHoriz,a.uniforms.uWetSkyZenith=o.uSkyZenith,a.uniforms.uWetLightPos=o.uLightPos,a.uniforms.uWetLightCol=o.uLightCol,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
          varying vec3 vWetWorldPos;
          varying vec3 vWetWorldNorm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          vec4 ndWetWp = modelMatrix * vec4(transformed, 1.0);
          vWetWorldPos = ndWetWp.xyz;
          vec3 ndRawWn = mat3(modelMatrix) * objectNormal;
          vWetWorldNorm = ndRawWn / max(1e-4, length(ndRawWn));`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          #define ND_WET_MODE ${e}
          #define ND_MAX_LIGHTS ${dt}
          uniform float uWetTime;
          uniform float uWetDawn;
          uniform vec3 uWetSkyHoriz;
          uniform vec3 uWetSkyZenith;
          uniform vec4 uWetLightPos[ND_MAX_LIGHTS];
          uniform vec4 uWetLightCol[ND_MAX_LIGHTS];
          varying vec3 vWetWorldPos;
          varying vec3 vWetWorldNorm;

          vec3 ndSrgbToLin(vec3 c) {
            return pow(max(vec3(1e-4), c), vec3(2.2));
          }
          float ndHash12(vec2 p) {
            vec3 p3 = fract(vec3(p.xyx) * 0.1031);
            p3 += dot(p3, p3.yzx + 33.33);
            return fract((p3.x + p3.y) * p3.z);
          }
          vec2 ndHash22(vec2 p) {
            vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
            p3 += dot(p3, p3.yzx + 33.33);
            return fract((p3.xx + p3.yz) * p3.zy);
          }
          float ndNoise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(ndHash12(i), ndHash12(i + vec2(1.0, 0.0)), f.x),
              mix(ndHash12(i + vec2(0.0, 1.0)), ndHash12(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          float ndFbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * ndNoise(p);
              p = p * 2.03 + vec2(13.7, 7.9);
              a *= 0.5;
            }
            return v;
          }
          // 2D Voronoi returning (F1, F2 - F1 crack edge distance, cell id hash)
          vec3 ndVoronoi(vec2 x) {
            vec2 n = floor(x);
            vec2 f = fract(x);
            float md1 = 8.0;
            float md2 = 8.0;
            float cid = 0.0;
            for (int j = -1; j <= 1; j++) {
              for (int i = -1; i <= 1; i++) {
                vec2 g = vec2(float(i), float(j));
                vec2 o = ndHash22(n + g);
                vec2 r = g + (0.14 + 0.72 * o) - f;
                float d = dot(r, r);
                if (d < md1) {
                  md2 = md1;
                  md1 = d;
                  cid = o.x;
                } else if (d < md2) {
                  md2 = d;
                }
              }
            }
            float f1 = sqrt(max(0.0, md1));
            float f2 = sqrt(max(0.0, md2));
            return vec3(f1, f2 - f1, cid);
          }
          // Animated concentric raindrop ripple layer returning (heightSlopeX, heightSlopeY, crestGlint)
          vec3 ndRainRipples(vec2 xz, float t) {
            vec2 slope = vec2(0.0);
            float glint = 0.0;
            for (int layer = 0; layer < 2; layer++) {
              float sc = layer == 0 ? 1.18 : 1.72;
              vec2 off = layer == 0 ? vec2(0.0, 0.0) : vec2(19.4, 7.3);
              vec2 p = xz * sc + off;
              vec2 cell = floor(p);
              vec2 local = fract(p);
              float seed = ndHash12(cell + float(layer) * 41.7);
              float cycle = fract(t * (0.68 + seed * 0.34) + seed * 11.3);
              vec2 center = 0.22 + 0.56 * ndHash22(cell + floor(t * (0.68 + seed * 0.34) + seed * 11.3) * 3.1);
              vec2 dVec = local - center;
              float dist = length(dVec);
              float radius = cycle * 0.42;
              float band = exp(-pow(max(1e-4, abs(dist - radius) * 26.0), 2.0));
              float inner = exp(-pow(max(1e-4, abs(dist - radius * 0.60) * 32.0), 2.0)) * 0.42;
              float fade = (1.0 - smoothstep(0.45, 1.0, cycle)) * smoothstep(0.0, 0.10, cycle);
              float ring = (band + inner) * fade;
              vec2 dir = dVec / max(1e-3, dist);
              float wave = sin((dist - radius) * 44.0);
              slope += dir * wave * ring * (layer == 0 ? 0.14 : 0.09);
              glint += (band * 0.75 + inner * 0.35) * fade * (0.45 + 0.55 * wave);
            }
            return vec3(slope, clamp(glint, 0.0, 1.0));
          }`).replace("#include <map_fragment>",`#include <map_fragment>
          vec2 wpXZ = vWetWorldPos.xz;
          float flatMask = smoothstep(0.76, 0.95, vWetWorldNorm.y);
          float puddleSlopeMask = smoothstep(0.95, 0.992, vWetWorldNorm.y);
          float macroA = ndFbm(wpXZ * 0.16 + vec2(3.1, -2.4));
          float macroB = ndFbm(wpXZ * 0.42 - vec2(8.7, 5.1));
          float microN = ndNoise(wpXZ * 6.5);
          float ndPuddle = 0.0;
          float ndGrout = 0.0;
          float ndStoneTilt = 0.0;

          #if ND_WET_MODE == 0
            // Vesper Hollow Voronoi cracked wet dark earth (#131f1f -> #21343e)
            vec2 warp = vec2(ndNoise(wpXZ * 1.4), ndNoise(wpXZ * 1.4 + vec2(7.3, 4.1))) - 0.5;
            vec3 vor = ndVoronoi(wpXZ * 1.65 + warp * 0.24);
            vec3 vorFine = ndVoronoi(wpXZ * 3.8 - warp * 0.18);
            float crackMain = 1.0 - smoothstep(0.025, 0.085, vor.y);
            float crackSub = (1.0 - smoothstep(0.018, 0.06, vorFine.y)) * 0.45;
            ndGrout = clamp(crackMain + crackSub, 0.0, 1.0);
            vec3 mudDeep = ndSrgbToLin(vec3(0.095, 0.165, 0.180));
            vec3 mudMid  = ndSrgbToLin(vec3(0.155, 0.245, 0.275));
            vec3 mudRim  = ndSrgbToLin(vec3(0.215, 0.320, 0.355));
            vec3 mudCol = mix(mudDeep, mudMid, macroB * 0.75 + vor.z * 0.25);
            mudCol = mix(mudCol, mudRim, smoothstep(0.06, 0.16, vor.y) * (1.0 - smoothstep(0.16, 0.34, vor.y)) * 0.35);
            mudCol *= mix(1.0, 0.30, ndGrout);
            // Subtle cool moss patches along banks
            float mossM = smoothstep(0.56, 0.80, ndFbm(wpXZ * 0.28 + vec2(12.4, 9.2)));
            mudCol = mix(mudCol, ndSrgbToLin(vec3(0.145, 0.255, 0.235)), mossM * 0.34);
            // Sloped cliff rock faces get lighter wet slate striation
            vec3 cliffCol = ndSrgbToLin(vec3(0.20, 0.28, 0.33)) * (0.78 + 0.34 * ndNoise(vec2(wpXZ.x * 0.7 + wpXZ.y * 0.7, vWetWorldPos.y * 1.8)));
            diffuseColor.rgb = mix(cliffCol, mudCol, flatMask);
            // Restrict standing puddles & raindrop ripples strictly to flat earth (zero rings on hillsides!)
            ndPuddle = smoothstep(0.53, 0.67, macroA * 0.72 + macroB * 0.28) * puddleSlopeMask;
            ndPuddle = clamp(ndPuddle + crackMain * 0.18 * puddleSlopeMask, 0.0, 1.0);
            diffuseColor.rgb *= mix(1.0, 0.56, ndPuddle);
            ndStoneTilt = (vor.z - 0.5) * 0.35;
          #else
            // Weathered bevelled Japanese flagstones (road & circular shrine courtyard plaza)
            #if ND_WET_MODE == 1
              vec2 stUV = wpXZ * vec2(0.82, 1.08);
            #else
              vec2 stUV = wpXZ * vec2(0.68, 0.68);
            #endif
            float rowIdx = floor(stUV.y);
            float rowOff = fract(rowIdx * 0.5) * 0.5 + (ndHash12(vec2(rowIdx, 3.7)) - 0.5) * 0.16;
            vec2 gUV = vec2(stUV.x + rowOff, stUV.y);
            vec2 tileId = floor(gUV);
            vec2 tileF = fract(gUV);
            // Slight organic wobble on chiseled mortar joints
            float jWob = (ndNoise(wpXZ * 4.2) - 0.5) * 0.032;
            vec2 edgeD = min(tileF + jWob, 1.0 - tileF - jWob);
            float jointX = 1.0 - smoothstep(0.024, 0.068, edgeD.x);
            float jointY = 1.0 - smoothstep(0.024, 0.068, edgeD.y);
            ndGrout = clamp(max(jointX, jointY), 0.0, 1.0);
            float bevelHi = (1.0 - smoothstep(0.055, 0.13, min(edgeD.x, edgeD.y))) * (1.0 - ndGrout);

            float tHash = ndHash12(tileId);
            float tWarm = ndHash12(tileId + vec2(17.3, 9.1));
            vec3 crackV = ndVoronoi(wpXZ * 2.15 + tileId * 0.3);
            float slabCrack = (1.0 - smoothstep(0.012, 0.038, crackV.y)) * step(0.62, tHash) * 0.55;

            vec3 stCool = ndSrgbToLin(vec3(0.32, 0.38, 0.43));
            vec3 stLit  = ndSrgbToLin(vec3(0.45, 0.51, 0.56));
            vec3 stWarm = ndSrgbToLin(vec3(0.41, 0.40, 0.39));
            vec3 groutCol = ndSrgbToLin(vec3(0.085, 0.125, 0.145));

            vec3 slabCol = mix(stCool, stLit, tHash * 0.72 + microN * 0.28);
            slabCol = mix(slabCol, stWarm, tWarm * 0.28);
            slabCol *= 0.88 + 0.24 * macroB;
            slabCol += ndSrgbToLin(vec3(0.11, 0.14, 0.17)) * bevelHi * 0.45;
            slabCol = mix(slabCol, groutCol, clamp(ndGrout + slabCrack, 0.0, 1.0));

            #if ND_WET_MODE == 2
              // Subtle carved concentric stone ring accents in the Grand Courtyard plaza
              float cDist = length(wpXZ - vec2(0.0, ${i.toFixed(1)}));
              float ringGroove = (1.0 - smoothstep(0.06, 0.18, abs(cDist - 9.5)))
                               + (1.0 - smoothstep(0.08, 0.22, abs(cDist - 18.2)));
              slabCol = mix(slabCol, groutCol * 0.9, clamp(ringGroove * 0.75, 0.0, 0.8));
              // Damp mossy weathering around courtyard outer perimeter
              float edgeMoss = smoothstep(16.5, 23.0, cDist) * smoothstep(0.42, 0.74, macroB);
              slabCol = mix(slabCol, ndSrgbToLin(vec3(0.16, 0.27, 0.25)), edgeMoss * 0.48);
            #else
              // Damp moss creeping inward along outer road curbs
              float edgeMoss = smoothstep(2.4, 3.8, abs(wpXZ.x)) * smoothstep(0.42, 0.74, macroB);
              slabCol = mix(slabCol, ndSrgbToLin(vec3(0.16, 0.27, 0.25)), edgeMoss * 0.42);
            #endif

            diffuseColor.rgb = slabCol;
            // Pools collect across natural road/plaza dips & mortar joints (localized for cool-slate contrast)
            float dip = macroA * 0.68 + macroB * 0.32 + (tHash - 0.5) * 0.14;
            ndPuddle = smoothstep(0.49, 0.65, dip) * flatMask;
            // Subtle damp sheen inside mortar lines without stamping ripples everywhere
            ndPuddle = clamp(ndPuddle, 0.0, 1.0);
            diffuseColor.rgb *= mix(1.0, 0.60, ndPuddle);
            ndStoneTilt = (tHash - 0.5) * 0.4 + bevelHi * 0.25;
          #endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor, 0.07, ndPuddle);
          roughnessFactor = mix(roughnessFactor, 0.88, ndGrout * (1.0 - ndPuddle) * 0.65);`).replace("#include <opaque_fragment>",`{
            vec3 wView = cameraPosition - vWetWorldPos;
            float wViewLen = max(1e-4, length(wView));
            vec3 wV = wView / wViewLen;
            float rainMask = 1.0 - smoothstep(0.15, 0.90, uWetDawn);
            vec3 rip = ndPuddle > 0.04 ? ndRainRipples(vWetWorldPos.xz, uWetTime) * rainMask : vec3(0.0);

            vec3 wetN = vec3(
              rip.x * ndPuddle * 0.95 + (ndStoneTilt * 0.08 * (1.0 - ndPuddle)),
              1.0,
              rip.y * ndPuddle * 0.95
            );
            wetN = wetN / max(1e-4, length(wetN));

            float ndv = clamp(dot(wetN, wV), 0.0, 1.0);
            float fresnel = 0.08 + 0.92 * pow(max(1e-4, 1.0 - ndv), 3.2);

            // Reflected cloudy blue-slate sky inside puddles (#4c6e84 -> #9bb5c7 sheen)
            vec3 reflDir = reflect(-wV, wetN);
            vec2 skyUv = reflDir.xz / (abs(reflDir.y) + 0.35);
            float cloudRefl = ndNoise(skyUv * 1.45 + vec2(uWetTime * 0.015, -uWetTime * 0.008));
            float reflGrad = smoothstep(0.0, 0.55, clamp(reflDir.y, 0.0, 1.0));
            vec3 skyMirror = mix(uWetSkyHoriz * 1.24, uWetSkyZenith * 1.32, reflGrad);
            skyMirror *= 0.84 + 0.34 * cloudRefl;
            // Subtle cool specular boost along glancing wet non-puddle stone/mud
            float dampSheen = (1.0 - ndGrout * 0.6) * fresnel * flatMask;
            float mirrorAmt = ndPuddle * mix(0.24, 0.68, fresnel);
            outgoingLight = mix(outgoingLight, skyMirror, mirrorAmt);
            outgoingLight += skyMirror * dampSheen * (1.0 - ndPuddle) * ${t==="earth"?"0.14":"0.24"};

            // Delicate moonlit concentric raindrop ripple crest glints strictly inside puddles
            float ripMask = smoothstep(0.22, 0.68, ndPuddle) * ${t==="earth"?"puddleSlopeMask":"flatMask"};
            outgoingLight += (skyMirror * 1.15) * rip.z * ripMask * 0.14;

            // Elongated vertical amber-orange & mint-cyan wet specular reflection streaks (zero circular cutoff!)
            vec2 rayXZ = vWetWorldPos.xz - cameraPosition.xz;
            float rayLen = max(1e-4, length(rayXZ));
            vec2 dirCP = rayXZ / rayLen;
            float surfWet = (0.20 + 0.80 * ndPuddle) * (1.0 - ndGrout * 0.48) * ${t==="earth"?"puddleSlopeMask":"flatMask"};
            vec3 fireReflAccum = vec3(0.0);

            for (int li = 0; li < ND_MAX_LIGHTS; li++) {
              vec4 lp = uWetLightPos[li];
              vec4 lc = uWetLightCol[li];
              if (lc.w < 0.005) continue;
              vec2 toL = lp.xz - vWetWorldPos.xz;
              float distSq = dot(toL, toL);
              if (distSq >= lp.w * lp.w) continue;
              float distL = sqrt(max(0.0, distSq));
              float radFade = 1.0 - smoothstep(lp.w * 0.32, lp.w, distL);

              // Compact soft ground wash around light base — evaluated for all angles (no Thales-circle clip!)
              float radialPool = exp(-distSq / 10.5) * 0.11 * radFade;

              float fwd = dot(dirCP, toL);
              float streak = 0.0;
              float streakX = 0.0;
              if (fwd > -0.8) {
                float perp = abs(dirCP.x * toL.y - dirCP.y * toL.x);
                float wob = rip.x * 0.38 + (ndStoneTilt * 0.14) + sin(fwd * 4.8 - uWetTime * 3.4 + float(li) * 2.1) * 0.04;
                float colWidth = 0.18 + max(0.0, fwd) * 0.040;
                streakX = exp(-pow(max(1e-4, abs(perp + wob) / colWidth), 2.0));
                float streakZ = smoothstep(-0.8, 1.1, fwd) * exp(-max(0.0, fwd) * 0.13);
                float shimmer = 0.72 + 0.28 * sin(fwd * 7.5 + vWetWorldPos.x * 6.0 - uWetTime * 4.2 + float(li));
                streak = streakX * streakZ * shimmer * 1.18 * radFade;
              }
              float sVal = (streak + radialPool) * lc.w * surfWet;
              vec3 coreCol = mix(lc.rgb, vec3(0.98, 0.78, 0.36), clamp(streakX * 0.48, 0.0, 0.48) * step(lc.b, lc.r));
              fireReflAccum += coreCol * sVal;
            }
            // Clamp gently to avoid harsh HDR whiteout while preserving rich orange/cyan streaks
            outgoingLight += min(fireReflAccum, vec3(0.88, 0.70, 0.58));
          }
          #include <opaque_fragment>`)},s}attachWindSway(t,e,s,o,i,a){var d;const n=this.sharedTimeUniform,r=(d=t.onBeforeCompile)==null?void 0:d.bind(t);t.customProgramCacheKey=()=>`nd-sway-${e}`,t.onBeforeCompile=(p,u)=>{r&&r(p,u),p.uniforms.uWindTime=n;const c=s==="hanging"?`pow(max(1e-4, clamp(-position.y / ${a.toFixed(2)}, 0.0, 1.0)), 1.55)`:s==="ground"?`pow(max(1e-4, clamp(position.y / ${a.toFixed(2)}, 0.0, 1.0)), 1.65)`:`clamp((position.y - 2.6) / ${a.toFixed(2)}, 0.0, 1.0)`;p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
          uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float ndWPhase = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.29;
          #else
            float ndWPhase = 0.0;
          #endif
          float ndWW = ${c};
          float ndWT = uWindTime * ${i.toFixed(2)} + ndWPhase;
          transformed.x += (sin(ndWT) * 0.72 + sin(ndWT * 2.13 + 1.3) * 0.28) * ${o.toFixed(3)} * ndWW;
          transformed.z += (cos(ndWT * 0.87 + 0.7) * 0.65) * ${(o*.68).toFixed(3)} * ndWW;`)}}prepareFormaPrototypes(){const t=this.assets;if(!t)return;const e=this.tex.shrineMasonry??this.tex.stonePath,s=Z({map:e,color:4346460,rimColor:9349562,rimStrength:.22,shadowLift:.16}),o=Z({map:e,color:5530735,rimColor:10138564,rimStrength:.22,shadowLift:.16}),i=Z({map:e,color:6583424,rimColor:11322065,rimStrength:.22,shadowLift:.16}),a=Z({map:e,color:3362122,rimColor:8103070,rimStrength:.2,shadowLift:.16}),n=Z({map:this.tex.woodPlanks,color:3425099,rimColor:8561077,rimStrength:.22,shadowLift:.18}),r=Z({map:this.tex.woodPlanks,color:4806236,rimColor:9480889,rimStrength:.2,shadowLift:.16}),d=Z({map:this.tex.bark,color:3556942,rimColor:8692920,rimStrength:.22,shadowLift:.18}),p={stone_dark:s,stone_mid:o,stone_light:i,stone_roof:s,stone_moss:a};this.toroProto=at(t.toroLantern,{tex:this.tex,outlineThickness:.012,materialOverrides:{...p,lantern_glow:new K({color:16171611})}}),this.toroCyanProto=at(t.toroLantern,{tex:this.tex,outlineThickness:.012,materialOverrides:{...p,stone_mid:Z({map:this.tex.stonePath,color:5400938,rimColor:8824221,rimStrength:.28,shadowLift:.18}),lantern_glow:new K({color:14677488})}}),this.toriiFreshProto=at(t.myojinTorii,{tex:this.tex,outlineThickness:.015,materialOverrides:{...p,wood_dark:n,torii_red:Z({color:10892594,rimColor:14654610,rimStrength:.26,shadowLift:.14})}}),this.toriiWeatheredProto=at(t.myojinTorii,{tex:this.tex,outlineThickness:.015,materialOverrides:{...p,wood_dark:n,torii_red:Z({color:8532015,rimColor:12749444,rimStrength:.22,shadowLift:.14})}}),this.shrineHallProto=at(t.shrineHall,{tex:this.tex,outlineThickness:.012,skipOutlineMats:new Set(["roof_kawara","roof_tile_hi","roof_ridge","shoji_paper"]),materialOverrides:{...p,wood_dark:n,wood_cedar:r,wood_bark:d,shoji_paper:Z({map:this.tex.shojiPaper,color:15778924,emissive:14256680,emissiveMap:this.tex.shojiPaper,emissiveIntensity:.96,rimColor:16569198,rimStrength:.14}),roof_kawara:Z({map:this.tex.roofTiles,color:4479078,rimColor:9349562,rimStrength:.22,shadowLift:.16}),roof_tile_hi:Z({map:this.tex.roofTiles,color:5400695,rimColor:10270407,rimStrength:.24,shadowLift:.16}),roof_ridge:Z({map:this.tex.roofTiles,color:6387847,rimColor:11585750,rimStrength:.26,shadowLift:.16})}}),this.wisteriaArchProto=at(t.wisteriaArch,{tex:this.tex,outlineThickness:.012,materialOverrides:{...p,wood_dark:n,wood_cedar:r,wood_bark:d,cedar_bark:d}});const u=t.courtyardProps.getObjectByName("courtyard_wall");u&&(this.wallSegProto=at(u,{tex:this.tex,outlineThickness:.012,skipOutlineMats:new Set(["roof_kawara","roof_tile_hi","roof_ridge"]),materialOverrides:{...p,wood_dark:n,roof_kawara:Z({map:this.tex.roofTiles,color:4610664,rimColor:9481148,rimStrength:.22,shadowLift:.16})}}));const c=t.courtyardProps.getObjectByName("mossy_rock");c&&(this.rockProto=at(c,{tex:this.tex,outlineThickness:.012,materialOverrides:p}));const l=t.courtyardProps.getObjectByName("bridge_post");l&&(this.bridgePostProto=at(l,{tex:this.tex,outlineThickness:.012,materialOverrides:{wood_dark:n,torii_red:Z({color:10367536,rimColor:14588044,rimStrength:.24,shadowLift:.15})}}))}buildMoonAndSunrise(){this.moonGroup.position.set(0,46,-332),this.moonMat=new K({map:this.tex.moonSurface,color:15922422,fog:!1,transparent:!0,opacity:.98,depthWrite:!1});const t=new N(new q(62,62),this.moonMat);this.moonGroup.add(t);const e=document.createElement("canvas");e.width=256,e.height=256;const s=e.getContext("2d"),o=s.createRadialGradient(128,128,26,128,128,128);o.addColorStop(0,"rgba(182, 196, 208, 0.42)"),o.addColorStop(.38,"rgba(145, 161, 177, 0.20)"),o.addColorStop(.72,"rgba(96, 122, 138, 0.07)"),o.addColorStop(1,"rgba(76, 98, 113, 0)"),s.fillStyle=o,s.fillRect(0,0,256,256);const i=new Dt(e);i.colorSpace=Ct,this.moonHaloMat=new K({map:i,transparent:!0,opacity:.78,blending:J,depthWrite:!1,fog:!1});const a=new N(new q(148,148),this.moonHaloMat);a.position.z=-3,this.moonGroup.add(a),this.group.add(this.moonGroup),this.sunGroup.position.set(0,-18,-312),this.sunMat=new K({color:15585954,transparent:!0,opacity:0,fog:!1,depthWrite:!1});const n=new N(new Qt(18.5,32),this.sunMat);this.sunGroup.add(n);const r=document.createElement("canvas");r.width=512,r.height=512;const d=r.getContext("2d"),p=d.createRadialGradient(256,256,18,256,256,256);p.addColorStop(0,"rgba(244, 214, 162, 0.56)"),p.addColorStop(.32,"rgba(218, 172, 112, 0.24)"),p.addColorStop(.66,"rgba(182, 132, 86, 0.08)"),p.addColorStop(1,"rgba(160, 110, 72, 0)"),d.fillStyle=p,d.fillRect(0,0,512,512);for(let l=0;l<12;l++){const f=l/12*Math.PI*2+.14,b=l%2===0?.075:.042,v=d.createLinearGradient(256,256,256+Math.cos(f)*248,256+Math.sin(f)*248);v.addColorStop(0,"rgba(242, 212, 158, 0.16)"),v.addColorStop(.55,"rgba(210, 168, 112, 0.06)"),v.addColorStop(1,"rgba(180, 136, 86, 0)"),d.fillStyle=v,d.beginPath(),d.moveTo(256,256),d.arc(256,256,248,f-b,f+b),d.closePath(),d.fill()}const u=new Dt(r);u.colorSpace=Ct,this.sunRaysMat=new K({map:u,transparent:!0,opacity:0,blending:J,depthWrite:!1,fog:!1});const c=new N(new q(195,195),this.sunRaysMat);c.position.z=-2,this.sunGroup.add(c),this.group.add(this.sunGroup)}buildLandmarkBeaconAndRays(){const t=x.COURTYARD_CENTER_Z-x.COURTYARD_RADIUS-4;this.beaconUniforms={uTime:this.sharedTimeUniform,uColor:{value:mt.wisteria.beaconColor.clone()},uOpacity:{value:.24}};const e=(d,p)=>new et({transparent:!0,depthWrite:!1,fog:!1,blending:J,side:ie,uniforms:{uTime:this.beaconUniforms.uTime,uColor:this.beaconUniforms.uColor,uOpacity:this.beaconUniforms.uOpacity,uScale:{value:d},uPower:{value:p}},vertexShader:`
          varying vec2 vUv;
          varying vec3 vNorm;
          varying vec3 vView;
          void main() {
            vUv = uv;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vec3 n = normalMatrix * normal;
            vNorm = n / max(1e-4, length(n));
            vView = -mv.xyz / max(1e-4, length(mv.xyz));
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          uniform float uTime;
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uScale;
          uniform float uPower;
          varying vec2 vUv;
          varying vec3 vNorm;
          varying vec3 vView;
          void main() {
            float edge = pow(max(1e-4, abs(dot(vNorm, vView))), uPower);
            float vFade = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
            float shimmer = 0.88 + 0.12 * sin(vUv.y * 18.0 - uTime * 1.15);
            float a = edge * vFade * shimmer * uOpacity * uScale;
            gl_FragColor = vec4(uColor * a, a);
          }`}),s=new Y(1.15,2.1,175,16,1,!0),o=new N(s,e(1,2.2));o.position.set(0,90,t),this.group.add(o);const i=new Y(3.4,5.4,165,16,1,!0),a=new N(i,e(.36,1.8));a.position.set(0,85,t),this.group.add(a);const n=[[-14,24,-84,11,46,-.24],[15,26,-138,12,48,-.2],[-13,28,-206,13,52,-.22],[14,28,-210,12,50,.18]],r=new q(1,1);for(const[d,p,u,c,l,f]of n){const b=new et({transparent:!0,depthWrite:!1,fog:!1,blending:J,side:ut,uniforms:{uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform,uPhase:{value:d*.3+u*.05}},vertexShader:`
          varying vec2 vUv;
          varying float vDistFade;
          void main() {
            vUv = uv;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float d = max(0.0, -mv.z);
            vDistFade = smoothstep(8.0, 22.0, d) * (1.0 - smoothstep(75.0, 165.0, d));
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          uniform float uTime;
          uniform float uDawn;
          uniform float uPhase;
          varying vec2 vUv;
          varying float vDistFade;
          void main() {
            float across = sin(vUv.x * 3.14159);
            float beam = pow(max(1e-4, across), 2.4);
            float streak = 0.72 + 0.28 * sin(vUv.x * 16.0 + uTime * 0.25 + uPhase);
            float vert = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.58, 1.0, vUv.y));
            vec3 col = mix(vec3(0.22, 0.36, 0.46), vec3(0.72, 0.56, 0.36), uDawn);
            float a = beam * streak * vert * vDistFade * mix(0.075, 0.065, uDawn);
            gl_FragColor = vec4(col * a, a);
          }`}),v=new N(r,b);v.position.set(d,p,u),v.scale.set(c,l,1),v.rotation.z=f,this.group.add(v)}}buildMountainHorizon(){const t=o=>1-Math.sqrt(o*o+.16)/Math.sqrt(1.16),e=(o,i)=>{const a=.5+.5*Math.sin(o*2+i*1.1),n=t(Math.sin(o*3+i+.7)),r=t(Math.sin(o*6-i*1.3)),d=t(Math.sin(o*11+i*2.1)),p=.5+.5*Math.sin(o*19-i*.8),u=.5+.5*Math.sin(o*33+i*2.9),c=.2+a*.22+n*.24+r*.18+d*.11+p*.07+u*.04;return Math.min(.86,c)},s=(o,i,a,n,r,d,p)=>{const c=new Y(o,o+22,1,144,7,!0),l=c.attributes.position,f=new Float32Array(l.count*3);for(let A=0;A<l.count;A++){const T=l.getX(A),w=l.getY(A),m=l.getZ(A),g=Math.atan2(T,-m),M=w+.5,P=1-.72*Math.exp(-(g*g)/p),z=e(g,n),I=Math.max(5,z*a*P),H=1-M*.18+Math.sin(g*29+M*6.5+n)*.022*M,B=Math.pow(Math.max(1e-4,M),.92);l.setXYZ(A,T*H,i+B*I,m*H);const U=nt(.74,1,M)*(.55+.45*Math.cos(g)),_=(1-nt(0,.36,M))*.2,R=.78+M*.14+U*.24+_,L=.94+.08*Math.sin(g*37+M*9+n);f[A*3]=R*L*.94,f[A*3+1]=R*L*.99,f[A*3+2]=R*L*1.04}c.setAttribute("color",new tt(f,3)),c.computeVertexNormals();const b=new y(r),v=new K({color:b.clone(),vertexColors:!0,side:At,fog:!1});this.ridgeMats.push({mat:v,baseColor:b,fogMix:d});const k=new N(c,v);k.position.set(0,0,x.COURTYARD_CENTER_Z+48),this.group.add(k)};s(126,-10,36,1.4,2373186,.38,.22),s(188,-12,54,3.2,3558748,.62,.2),s(256,-14,70,5.1,5400437,.82,.18)}sampleTerrainMeshY(t,e){let s=D(0,e);if(e<x.BRIDGE_START_Z+2.5&&e>x.BRIDGE_END_Z-2.5){const a=Math.min(Math.abs(e-(x.BRIDGE_START_Z+2.5)),Math.abs(e-(x.BRIDGE_END_Z-2.5))),n=Math.min(1,a/5.5);s=G.lerp(s,-14,n)}const o=Math.abs(t),i=e<-170?25.5:e<x.FOREST_END_Z?10.8:7.8;if(o>i){const a=(o-i)*.5+Math.sin(e*.14+t*.17)*2.2;s+=Math.max(0,a)}return s-.08}buildTerrainAndPaths(){const t=this.createWetGroundMaterial("earth"),e=this.createWetGroundMaterial("flagstone"),s=this.createWetGroundMaterial("plaza"),o=48,i=120,a=new q(128,296,o,i);a.rotateX(-Math.PI*.5);const n=a.attributes.position;for(let g=0;g<n.count;g++){const M=n.getX(g),P=n.getZ(g)-114;n.setZ(g,P),n.setY(g,this.sampleTerrainMeshY(M,P))}a.computeVertexNormals();const r=new N(a,t);r.receiveShadow=!0,this.group.add(r);const d=bt(7.6,20.5,x.WISTERIA_END_Z-.5,6,44,.03,2.6,21),p=new N(d,e);p.receiveShadow=!0,this.group.add(p);const u=Z({map:this.tex.stonePath,color:5662320,rimColor:10073028,rimStrength:.24,shadowLift:.18}),c=new it(.48,.24,1.56),l=[],f=new rt;for(let g=19;g>=-46;g-=1.65)for(const M of[-1,1]){const P=.88+(Math.abs(Math.round(g*10))+(M>0?3:0))%4*.08;f.position.set(M*3.92,D(0,g)+.08,g),f.rotation.set(0,Math.sin(g*1.7+M)*.045,0),f.scale.set(1,P,1),f.updateMatrix(),l.push(f.matrix.clone())}for(let g=-101;g>=-163;g-=2.2)if(!(Math.abs(g+132)<4||Math.abs(g+150)<3.5))for(const M of[-1,1]){const P=D(0,g),z=D(0,g-1.1),I=Math.atan2(z-P,1.1);f.position.set(M*5.85,P+.09,g),f.rotation.set(I,Math.sin(g*2.1+M)*.06,0),f.scale.set(1.05,.82+E(g+M*9)*.35,1.25),f.updateMatrix(),l.push(f.matrix.clone())}const b=new V(c,u,l.length);for(let g=0;g<l.length;g++)b.setMatrixAt(g,l[g]);b.receiveShadow=!0,b.castShadow=!0,b.instanceMatrix.needsUpdate=!0,this.group.add(b);const v=bt(6.6,x.WISTERIA_END_Z+.4,x.BRIDGE_START_Z+.1,6,24,.04,2.2,8),k=new N(v,e);k.receiveShadow=!0,this.group.add(k);const A=bt(11.6,x.BRIDGE_END_Z-.1,x.VILLAGE_END_Z-.6,8,56,.05,3.8,22),T=new N(A,e);T.receiveShadow=!0,this.group.add(T);const w=Z({map:this.tex.stonePath,color:6056564,rimColor:10664649,rimStrength:.24,shadowLift:.16});for(let g=0;g<6;g++){const M=(g+1)/6,P=new N(new it(11.2,.26,1.56),w);P.position.set(0,2+M*1.2-.09,x.VILLAGE_END_Z-g*1.35-.65),P.receiveShadow=!0,P.castShadow=!0,this.group.add(P)}const m=new N(new Y(x.COURTYARD_RADIUS+1.5,x.COURTYARD_RADIUS+2.6,.52,48),s);m.position.set(0,2.97,x.COURTYARD_CENTER_Z),m.receiveShadow=!0,this.group.add(m)}registerLightAnchor(t){this.lightAnchors.push(t)}addStoneLantern(t,e,s,o=!1,i="warm"){const a=i==="cyan"?this.toroCyanProto??this.toroProto:this.toroProto,n=a?a.clone():new ht;n.position.set(t,e,s),this.group.add(n);const r=i==="cyan";(o||r)&&this.registerLightAnchor({x:t,y:e+2.05,z:s,color:new y(r?10279889:16031810),reflColor:new y(r?7258808:14711124),intensity:r?5.2:5.4,distance:r?16:17,decay:1.45,reflStrength:r?.56:.44,phase:t*1.3+s*.7,flickerAmp:r?.05:.11,isCyan:r})}addBrazier(t,e,s,o=1){this.brazierPositions.push([t,e,s,o]),this.registerLightAnchor({x:t,y:e+1.38*o,z:s,color:new y(15429421),reflColor:new y(15235650),intensity:5.4*o,distance:13.5,decay:1.55,reflStrength:.64*o,phase:t*2.1+s*.9,flickerAmp:.16,isCyan:!1})}addToriiGate(t,e,s,o=1,i=!1){const a=i?this.toriiWeatheredProto:this.toriiFreshProto,n=a?a.clone():new ht;n.position.set(t,e,s),n.scale.setScalar(o),this.group.add(n)}addMossyRock(t,e,s,o=1,i=1,a=1,n=0){if(!this.rockProto)return;const r=this.rockProto.clone();r.position.set(t,e-.12,s),r.rotation.y=n,r.scale.set(o,i,a),this.group.add(r)}buildWisteriaRacemeGeometry(){const t=[],e=new Y(.018,.01,1.52,4);e.translate(0,-.76,0);const s=e.index?e.toNonIndexed():e.clone();e.dispose();const o=s.getAttribute("position").count,i=new Float32Array(o*3);for(let u=0;u<o;u++)i[u*3]=.24,i[u*3+1]=.3,i[u*3+2]=.28;s.setAttribute("color",new tt(i,3)),t.push(s);const a=new y(6507414),n=new y(10191060),r=new y(13812466),d=new y,p=11;for(let u=0;u<p;u++){const c=u/(p-1),l=-.1-c*1.48,f=G.lerp(.155,.045,Math.pow(c,.85)),b=u*2.39996,v=(1-c)*.055,k=new xt(f,0);k.scale(1,1.32,1),k.rotateY(b),k.translate(Math.cos(b)*v,l,Math.sin(b)*v);const A=k.index?k.toNonIndexed():k.clone();k.dispose();const T=A.getAttribute("position").count,w=new Float32Array(T*3);c<.5?d.copy(a).lerp(n,c*2):d.copy(n).lerp(r,(c-.5)*2);const m=A.getAttribute("position");for(let g=0;g<T;g++){const M=.86+.18*Math.sin(m.getX(g)*14+u);w[g*3]=d.r*M,w[g*3+1]=d.g*M,w[g*3+2]=d.b*M}A.setAttribute("color",new tt(w,3)),t.push(A)}return X(t,!0)}buildWisteriaSanctuary(){const t=new rt;this.addBrazier(-3.85,0,8.2,.96),this.addBrazier(3.85,0,8.2,.96),this.addStoneLantern(-4.7,0,12.2,!0,"cyan"),this.addStoneLantern(4.7,0,12.2,!0,"warm"),this.addMossyRock(-6.4,0,13.8,1.35,1,1.15,.4),this.addMossyRock(6.5,0,14.2,1.25,.92,1.2,1.9),this.addMossyRock(-6.2,0,7.6,1.1,.82,1,2.4),this.addMossyRock(6.3,0,7.2,1.15,.88,1.05,1.1);for(let l=4;l>=-44;l-=8){if(this.wisteriaArchProto){const f=this.wisteriaArchProto.clone();f.position.set(0,0,l),this.group.add(f)}if(Math.abs(l)%16===4){const f=l===-12;this.addStoneLantern(-4.65,0,l-4,l>=-36,"warm"),this.addStoneLantern(4.65,0,l-4,l>=-36,f?"cyan":"warm")}this.addMossyRock(-6.5,0,l-2,1.18,.95,1.1,l*.7),this.addMossyRock(6.6,0,l-5,1.28,1.05,1,l*1.1)}this.addBrazier(-3.95,0,-21.5,.92),this.addBrazier(3.95,0,-21.5,.92),this.addBrazier(-4.15,0,-45.2,1.05),this.addBrazier(4.15,0,-45.2,1.05);const e=[];for(let l=4;l>=-44;l-=8)for(let f=0;f<38;f++){const v=(f/37-.5)*9+Math.sin(f*7.1+l)*.28,k=l-4+Math.cos(f*5.3+l)*3.85,A=5.32-.019*v*v,T=Math.abs(v),w=T<2?.42+(f*13+Math.abs(l))%6*.055:.76+(f*17+Math.abs(l))%8*.085+(T>3.1?.34:.06),m=.85+f%4*.12;t.position.set(v,A,k),t.rotation.set(Math.sin(f+l)*.04,f*1.15,Math.cos(f*1.3+l)*.04),t.scale.set(m,w,m),t.updateMatrix(),e.push(t.matrix.clone())}const s=this.buildWisteriaRacemeGeometry(),o=new ot({color:16777215,vertexColors:!0,roughness:.78,metalness:.02,emissive:new y(4928888),emissiveIntensity:.44});this.attachWindSway(o,"wisteria","hanging",.14,1.55,1.6);const i=new V(s,o,e.length),a=[new y(16051455),new y(14997242),new y(14470389),new y(16246002)];for(let l=0;l<e.length;l++)i.setMatrixAt(l,e[l]),i.setColorAt(l,a[l%a.length]);i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.group.add(i);const n=new Rt;n.moveTo(0,-.055),n.bezierCurveTo(.036,-.028,.038,.026,0,.058),n.bezierCurveTo(-.038,.026,-.036,-.028,0,-.055);const r=new zt(n,4);r.rotateX(-Math.PI*.5);const d=new K({color:16777215,transparent:!0,opacity:.62,depthWrite:!1}),p=340,u=new V(r,d,p),c=[new y(11705048),new y(10125508),new y(13285094),new y(13610697)];for(let l=0;l<p;l++){const f=l%2===0?-1:1,b=Math.pow(E(l*3.7),.65),v=f*(1.35+b*2.55)+(E(l*9.1)-.5)*.6,k=18.5-E(l*5.3)*65.5,A=.62+E(l*11.7)*.68;t.position.set(v,.042+l%3*.002,k),t.rotation.set(0,E(l*2.3)*Math.PI*2,0),t.scale.set(A,1,A*(.8+E(l*7.9)*.45)),t.updateMatrix(),u.setMatrixAt(l,t.matrix),u.setColorAt(l,c[l%c.length])}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),this.group.add(u),this.addToriiGate(0,0,x.WISTERIA_END_Z,1.06,!1)}buildCedarArchetype(){const t=[],e=new Y(.42,.92,5.2,7);e.translate(0,-1,0),t.push(e);const s=new Y(.3,.44,5.2,7);s.translate(.05,4,.03),s.rotateZ(-.02),t.push(s);const o=new Y(.12,.3,5.6,6);o.translate(-.03,9.1,-.02),t.push(o);const i=[[0,5.2,.85,.72,2.3],[2.1,6.4,.88,.68,2.2],[4.2,7.6,.82,.64,1.9],[1.1,8.9,.78,.58,1.6]];for(const[p,u,c,l,f]of i){const b=new Y(.05,.13,f,5);b.translate(0,f*.5,0),b.rotateZ(c),b.rotateY(p),b.translate(0,u,0),t.push(b)}const a=new S(0,8.8,0),n=[],r=[{y:5.5,count:4,ringR:1.55,rx:1.75,ry:.92,rz:1.65},{y:7.4,count:4,ringR:1.25,rx:1.55,ry:.9,rz:1.48},{y:9.4,count:3,ringR:.92,rx:1.32,ry:.88,rz:1.26},{y:11.2,count:2,ringR:.45,rx:1.02,ry:.85,rz:.98}];let d=1;for(const p of r)for(let u=0;u<p.count;u++){const c=u/p.count*Math.PI*2+p.y*.57,l=.86+E(d*4.3)*.28,f=Math.cos(c)*p.ringR*l,b=Math.sin(c)*p.ringR*l,v=p.y+(E(d*7.1)-.5)*.45;n.push(wt(f,v,b,p.rx*l,p.ry,p.rz*l,d*1.9,a,1,.36,1.08)),d++}return n.push(wt(0,12.6,0,.86,1.05,.84,99.1,a,1,.52,1.14)),{trunk:X(t,!1),canopy:X(n,!0)}}buildMapleArchetype(){const t=[],e=new Y(.36,.8,4.6,7);e.translate(0,-.9,0),t.push(e);const s=new Y(.26,.37,3.2,6);s.rotateZ(.08),s.translate(-.12,2.9,.04),t.push(s);const o=[[.3,.52,3.3],[2.4,.58,3.1],[4.5,.46,3.5]];for(const[r,d,p]of o){const u=new Y(.08,.19,p,5);u.translate(0,p*.5,0),u.rotateZ(d),u.rotateY(r),u.translate(-.18,4.1,.04),t.push(u)}const i=new S(0,6.8,0),a=[];return[[-1.85,6.1,.85,1.95,.98,1.75],[1.75,6.3,.95,1.85,.95,1.72],[.15,5.9,-1.85,1.92,.94,1.68],[-1.55,6.5,-1.25,1.65,.92,1.55],[1.62,6.6,-1.1,1.62,.9,1.52],[-.75,7.6,.72,1.65,1.02,1.58],[.92,7.7,.42,1.58,.98,1.52],[.05,7.5,-.82,1.62,.96,1.55],[0,8.6,.05,1.48,.98,1.42]].forEach(([r,d,p,u,c,l],f)=>{a.push(wt(r,d,p,u,c,l,31.4+f*2.7,i,1,.34,1.12))}),{trunk:X(t,!1),canopy:X(a,!0)}}buildDeadSnagGeometry(){const t=[],e=new Y(.28,.68,6.6,6);e.rotateZ(.08),e.translate(-.15,.1,0),t.push(e);const s=new Y(.14,.28,3.8,5);s.rotateZ(-.14),s.rotateX(.08),s.translate(-.12,5.1,.12),t.push(s);const o=[[.4,3.4,.72,2.8],[2.5,4.2,.65,2.5],[4.3,5.1,.78,2.3],[1.3,6.2,.55,1.9],[3.6,6.5,.62,1.7]];for(const[i,a,n,r]of o){const d=new Y(.03,.11,r,4);d.translate(0,r*.5,0),d.rotateZ(n),d.rotateY(i),d.translate(-.12,a,.08),t.push(d);const p=new Y(.015,.04,r*.52,4);p.translate(0,r*.26,0),p.rotateZ(n-.42),p.rotateY(i+.5),p.translate(-.12-Math.sin(n)*Math.cos(i)*r*.55,a+Math.cos(n)*r*.55,.08+Math.sin(n)*Math.sin(i)*r*.55),t.push(p)}return X(t,!1)}buildMistyCedarForestAndBridge(){const t=[],e=[];for(let R=18;R>=-212;R-=7)for(const L of[-1,1]){const O=R<-168?29:R<x.FOREST_END_Z?15.2:9.2;for(let W=0;W<2;W++){const F=R*1.7+W*13.1+L*7.3,lt=Math.sin(F)*2.5,pt=Math.cos(R*2.3+W*1.9)*2.2,$=L*(O+W*8.4)+lt,j=R+pt;if(j<x.BRIDGE_START_Z+1&&j>x.BRIDGE_END_Z-1&&Math.abs($)<13.5||j<-118&&j>-162&&Math.abs($)<20.5||j<-174&&Math.hypot($,j-x.COURTYARD_CENTER_Z)<31.5||j<x.BRIDGE_START_Z+2.5&&j>x.BRIDGE_END_Z-2.5&&Math.abs($)<17)continue;const ct=this.sampleTerrainMeshY($,j)-.55,st=.86+E(F*2.3)*.44;E(F*5.7)<(j<-48&&j>-176?.38:.28)?e.push([$,ct,j,st]):t.push([$,ct,j,st])}}const s=new ot({map:this.tex.bark,color:3885391,roughness:.78,metalness:.04}),o=new rt,i=this.buildCedarArchetype(),a=new ot({color:16777215,vertexColors:!0,roughness:.82,metalness:.02,emissive:new y(793376),emissiveIntensity:.55});this.attachWindSway(a,"cedar","canopy",.16,.92,10.5);const n=new V(i.trunk,s,t.length),r=new V(i.canopy,a,t.length);n.castShadow=!0,n.receiveShadow=!0,r.castShadow=!0,r.receiveShadow=!0;const d=[new y(2178370),new y(2639693),new y(1914171),new y(3232858)];t.forEach(([R,L,O,W],F)=>{o.position.set(R,L,O),o.rotation.set(0,F*1.47,(E(F*3.1)-.5)*.05),o.scale.set(W,W*(.94+F%3*.09),W),o.updateMatrix(),n.setMatrixAt(F,o.matrix),r.setMatrixAt(F,o.matrix),r.setColorAt(F,d[F%d.length])}),n.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),this.group.add(n,r);const p=this.buildMapleArchetype(),u=new ot({color:16777215,vertexColors:!0,roughness:.8,metalness:.02,emissive:new y(1707022),emissiveIntensity:.42});this.attachWindSway(u,"maple","canopy",.19,1.05,8.2);const c=new V(p.trunk,s,e.length),l=new V(p.canopy,u,e.length);c.castShadow=!0,c.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0;const f=[new y(8137005),new y(6496291),new y(7754051),new y(8938034),new y(6104362)];e.forEach(([R,L,O,W],F)=>{o.position.set(R,L,O),o.rotation.set(0,F*2.13,(E(F*6.7)-.5)*.06),o.scale.set(W*1.06,W*(.9+F%3*.08),W*1.06),o.updateMatrix(),c.setMatrixAt(F,o.matrix),l.setMatrixAt(F,o.matrix),l.setColorAt(F,f[F%f.length])}),c.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.group.add(c,l);const b=this.buildDeadSnagGeometry(),v=[[-10.5,1.2,-73,1.15],[11.2,1.4,-75.5,1.05],[-11.4,1.9,-97.5,1.22],[10.8,1.8,-99.8,1.08],[-19.5,4.5,-168,1.35],[20.2,4.6,-169.5,1.25],[-26,3,-218,1.45],[26.5,3,-217,1.38]],k=new V(b,s,v.length);v.forEach(([R,L,O,W],F)=>{o.position.set(R,this.sampleTerrainMeshY(R,O)-.5,O),o.rotation.set(0,F*1.7+.4,0),o.scale.setScalar(W),o.updateMatrix(),k.setMatrixAt(F,o.matrix)}),k.instanceMatrix.needsUpdate=!0,this.group.add(k);const A=new ot({map:this.tex.woodPlanks,color:15131356,emissive:new y(4874352),emissiveMap:this.tex.woodPlanks,emissiveIntensity:.78,roughness:.22,metalness:.14}),T=Z({color:10367536,rimColor:15113360,rimStrength:.28,shadowLift:.16}),w=Z({color:3490892,rimColor:8036018,rimStrength:.18,shadowLift:.14}),m=16,M=(x.BRIDGE_START_Z-x.BRIDGE_END_Z)/m,P=[],z=[],I=[];for(let R=0;R<m;R++){const L=x.BRIDGE_START_Z-(R+.5)*M,O=D(0,L),W=D(0,L-M*.5),F=D(0,L+M*.5),lt=Math.atan2(W-F,M),pt=new it(6.3,.36,M+.16);pt.rotateX(lt),pt.translate(0,O-.18,L),P.push(pt);for(const $ of[-1,1]){const j=new it(.28,.48,M+.16);j.rotateX(lt),j.translate($*2.85,O-.48,L),z.push(j);const ft=new it(.18,.14,M+.14);ft.rotateX(lt),ft.translate($*2.95,O+1.15,L),I.push(ft);const ct=new it(.12,.1,M+.14);if(ct.rotateX(lt),ct.translate($*2.95,O+.62,L),I.push(ct),R%3===0||R===m-1)if(this.bridgePostProto){const st=this.bridgePostProto.clone();st.position.set($*2.95,O-.12,L),this.group.add(st)}else{const st=new N(new it(.24,1.45,.24),T);st.position.set($*2.95,O+.62,L),Me(st,.015),this.group.add(st)}}}const H=new N(X(P,!1),A);H.receiveShadow=!0,H.castShadow=!0;const B=new N(X(z,!1),w),U=new N(X(I,!1),T);U.castShadow=!0,this.group.add(H,B,U),this.chasmUniforms={uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform};const _=(R,L,O)=>{const W=new et({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...It.clone(_t.fog),uTime:this.chasmUniforms.uTime,uDawn:this.chasmUniforms.uDawn,uSpeed:{value:L},uAlpha:{value:O}},vertexShader:`
          #include <fog_pars_vertex>
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            #include <fog_vertex>
          }`,fragmentShader:`
          #include <fog_pars_fragment>
          uniform float uTime;
          uniform float uDawn;
          uniform float uSpeed;
          uniform float uAlpha;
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
          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * noise(p);
              p = p * 2.02 + vec2(9.1, 5.3);
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 c = (vUv - 0.5) * 2.0;
            float edgeX = 1.0 - smoothstep(0.45, 1.0, abs(c.x));
            float edgeY = 1.0 - smoothstep(0.22, 0.96, abs(c.y));
            float dist = length(c * vec2(0.75, 1.15));
            float ang = atan(c.y, c.x) + (1.4 - clamp(dist, 0.0, 1.4)) * 1.15 + uTime * uSpeed * 0.22;
            vec2 swirlUv = vec2(cos(ang), sin(ang)) * dist * 2.2 + vec2(uTime * uSpeed * 0.08, -uTime * uSpeed * 0.05);
            float n1 = fbm(swirlUv + vec2(vUv.x * 4.5, vUv.y * 2.5));
            float n2 = fbm(swirlUv * 1.9 - vec2(uTime * uSpeed * 0.12, 0.0));
            float wisp = smoothstep(0.24, 0.82, n1 * 0.65 + n2 * 0.35);

            vec3 outerCol = vec3(0.025, 0.095, 0.115);
            vec3 midCol   = vec3(0.022, 0.315, 0.305); // #189693 linear
            vec3 coreCol  = vec3(0.145, 0.625, 0.525); // #5fd1be linear
            vec3 dawnTint = vec3(0.45, 0.52, 0.50);

            float coreMask = (1.0 - smoothstep(0.0, 0.82, dist)) * smoothstep(0.42, 0.86, n2);
            vec3 col = mix(outerCol, midCol, smoothstep(0.18, 0.68, wisp));
            col = mix(col, coreCol, coreMask * 0.85);
            col = mix(col, dawnTint, uDawn * 0.45);

            float a = edgeX * edgeY * (0.28 + 0.72 * wisp) * uAlpha;
            gl_FragColor = vec4(col, clamp(a, 0.0, 0.88));
            #include <fog_fragment>
          }`}),F=new N(new q(98,40),W);F.rotation.x=-Math.PI*.5,F.position.set(0,R,(x.BRIDGE_START_Z+x.BRIDGE_END_Z)*.5),this.group.add(F)};_(-8.2,.8,.72),_(-5.4,-.55,.42),this.addBrazier(-3.65,D(0,-72.6),-72.6,1),this.addBrazier(3.65,D(0,-72.6),-72.6,1),this.addBrazier(-3.65,D(0,-99.4),-99.4,1),this.addBrazier(3.65,D(0,-99.4),-99.4,1),this.registerLightAnchor({x:0,y:D(0,-86)+2.8,z:-86,color:new y(9357522),reflColor:new y(6735036),intensity:5.6,distance:20,decay:1.4,reflStrength:.36,phase:1.4,flickerAmp:.05,isCyan:!0}),this.addStoneLantern(-4.2,D(0,-64),-64,!0,"cyan"),this.addStoneLantern(4.2,D(0,-64),-64,!0,"warm"),this.addStoneLantern(4.4,D(0,-106),-106,!0,"warm"),this.addStoneLantern(-4.4,D(0,-106),-106,!1,"cyan"),this.addMossyRock(-5.8,D(0,-68),-68,1.5,1.2,1.4,.6),this.addMossyRock(5.9,D(0,-70),-70,1.35,1.05,1.3,1.8),this.addMossyRock(-5.7,D(0,-102),-102,1.45,1.15,1.35,.3),this.addMossyRock(5.8,D(0,-102),-102,1.4,1.1,1.5,2.1),this.addToriiGate(0,D(0,x.FOREST_END_Z),x.FOREST_END_Z,1.14,!0)}addRuinedShrineBuilding(t,e,s,o,i=1){const a=this.shrineHallProto?this.shrineHallProto.clone():new ht;a.position.set(t,e,s),a.rotation.y=o,a.scale.setScalar(i),this.group.add(a)}addCrimsonVeinPatch(t,e,s){const i=new q(s*2,s*2,16,16);i.rotateX(-Math.PI*.5);const a=i.attributes.position,n=new Float32Array(a.count*3);for(let p=0;p<a.count;p++){const u=a.getX(p),c=a.getZ(p),l=e+c,f=D(0,l);a.setXYZ(p,t+u,f+.075,l);const b=Math.hypot(u,c)/Math.max(.01,s),v=1-nt(.7,.98,b);n[p*3]=v,n[p*3+1]=v,n[p*3+2]=v}i.setAttribute("color",new tt(n,3)),i.computeVertexNormals();const r=new K({map:this.tex.crimsonVeins,color:15222832,vertexColors:!0,transparent:!0,opacity:.78,blending:J,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),d=new N(i,r);this.veinMeshes.push({mesh:d,mat:r}),this.group.add(d)}buildRuinedShrineVillage(){this.addRuinedShrineBuilding(-14.2,D(0,-126),-126,Math.PI*.42,1.05),this.addRuinedShrineBuilding(14.2,D(0,-132),-132,-Math.PI*.42,1.08),this.addRuinedShrineBuilding(-14.8,D(0,-149),-149,Math.PI*.46,1.12),this.addRuinedShrineBuilding(14.5,D(0,-153),-153,-Math.PI*.46,1.02);for(const[t,e]of[[-10.2,-126],[10.2,-132],[-10.4,-149],[10.2,-153]])this.registerLightAnchor({x:t,y:D(0,e)+2.2,z:e,color:new y(14851134),reflColor:new y(14257978),intensity:4,distance:15,decay:1.5,reflStrength:.42,phase:t+e,flickerAmp:.05,isCyan:!1});this.addCrimsonVeinPatch(0,-134,5.6),this.addCrimsonVeinPatch(-4.2,-148,4.6),this.addCrimsonVeinPatch(4,-156,5),this.addBrazier(-5.2,D(0,-118.2),-118.2,1.02),this.addBrazier(5.2,D(0,-118.2),-118.2,1.02),this.addBrazier(-5.8,D(0,-139.5),-139.5,1.05),this.addBrazier(5.8,D(0,-139.5),-139.5,1.05),this.addBrazier(-5.4,D(0,-163.2),-163.2,1.1),this.addBrazier(5.4,D(0,-163.2),-163.2,1.1),this.addStoneLantern(-6.4,D(0,-132),-132,!0,"cyan"),this.addStoneLantern(6.4,D(0,-132),-132,!0,"warm"),this.addStoneLantern(-6.4,D(0,-152),-152,!0,"warm"),this.addStoneLantern(6.4,D(0,-152),-152,!0,"warm"),this.addMossyRock(-9.5,D(0,-140),-140,1.25,.85,1.1,.9),this.addMossyRock(9.8,D(0,-144),-144,1.3,.95,1,2.3),this.addMossyRock(-8.8,D(0,-121),-121,1.1,.78,1.05,1.6),this.addMossyRock(9.2,D(0,-160),-160,1.2,.82,1.15,.5),this.addToriiGate(0,D(0,x.VILLAGE_END_Z+1),x.VILLAGE_END_Z+1,1.32,!0)}buildMoonlitShrineCourtyard(){const e=x.COURTYARD_CENTER_Z;this.addRuinedShrineBuilding(-25.8,3.2,e+2,Math.PI*.5,1.36),this.addRuinedShrineBuilding(25.8,3.2,e+2,-Math.PI*.5,1.36),this.addRuinedShrineBuilding(-22.5,3.2,e-14.5,Math.PI*.28,1.15),this.addRuinedShrineBuilding(22.5,3.2,e-14.5,-Math.PI*.28,1.15);for(let u=0;u<20;u++){const c=u/20*Math.PI*2,l=(c*180/Math.PI+360)%360;if(l>72&&l<108)continue;const f=Math.cos(c)*(x.COURTYARD_RADIUS+.9),b=e+Math.sin(c)*(x.COURTYARD_RADIUS+.9);if(this.wallSegProto){const v=this.wallSegProto.clone();v.position.set(f,3.2,b),v.rotation.y=-c+Math.PI*.5,this.group.add(v)}}const s=[[-18.8,e-12.2,1.45,.92,1.25,.4],[18.8,e-12.2,1.35,.88,1.32,1.9],[-17.2,e+15.2,1.15,.78,1.12,2.7],[17.2,e+15.2,1.22,.82,1.05,.8],[-21.2,e-2.5,1.1,.72,1.2,1.3],[21.4,e+5,1.25,.8,1.1,2.2],[-11.8,e-20.4,1.35,.9,1.2,.7],[12,e-20.2,1.28,.84,1.15,2.5],[-9.5,e+20.8,1,.65,.95,1.1],[9.5,e+20.8,1.05,.68,.98,2.9]];for(const[u,c,l,f,b,v]of s)this.addMossyRock(u,3.2,c,l,f,b,v);const o=Z({map:this.tex.stonePath,color:5399148,rimColor:10138562,rimStrength:.22,shadowLift:.16}),i=new it(.92,.42,.62),a=new Y(.42,.46,.72,10),n=new rt,r=new V(i,o,24),d=new V(a,o,10);for(let u=0;u<24;u++){const c=u/24*Math.PI*2+.22,l=(c*180/Math.PI+360)%360,f=l>68&&l<112?23.2:19.6+E(u*4.7)*3.1;n.position.set(Math.cos(c)*f,3.2+.14,e+Math.sin(c)*f),n.rotation.set((E(u*2.1)-.5)*.28,E(u*5.9)*Math.PI*2,(E(u*3.3)-.5)*.22),n.scale.set(.65+E(u*7.3)*.8,.6+E(u*8.1)*.9,.7+E(u*9.7)*.7),n.updateMatrix(),r.setMatrixAt(u,n.matrix)}r.receiveShadow=!0,r.castShadow=!0,r.instanceMatrix.needsUpdate=!0,[.42,.92,2.22,2.75,3.48,3.92,4.45,5.02,5.48,5.92].forEach((u,c)=>{const l=20.6+c%3*.8,f=c%2===1;n.position.set(Math.cos(u)*l,3.2+(f?.34:.32),e+Math.sin(u)*l),n.rotation.set(f?Math.PI*.46:.05,u+c,f?.2:.04),n.scale.setScalar(.82+c%3*.22),n.updateMatrix(),d.setMatrixAt(c,n.matrix)}),d.receiveShadow=!0,d.castShadow=!0,d.instanceMatrix.needsUpdate=!0,this.group.add(r,d),this.addToriiGate(0,3.2,e-x.COURTYARD_RADIUS-2.2,1.68,!1),this.addBrazier(-6.6,3.2,e+19.6,1.15),this.addBrazier(6.6,3.2,e+19.6,1.15),this.addBrazier(-19.2,3.2,e+6.8,1.15),this.addBrazier(19.2,3.2,e+6.8,1.15),this.addBrazier(-18.6,3.2,e-10.2,1.18),this.addBrazier(18.6,3.2,e-10.2,1.18),this.addBrazier(-7.8,3.2,e-20.6,1.24),this.addBrazier(7.8,3.2,e-20.6,1.24),this.addStoneLantern(-13.8,3.2,e+15.2,!0,"cyan"),this.addStoneLantern(13.8,3.2,e+15.2,!0,"warm"),this.addStoneLantern(-15.5,3.2,e-14.5,!0,"warm"),this.addStoneLantern(15.5,3.2,e-14.5,!0,"warm"),this.addCrimsonVeinPatch(0,e,16.5)}buildInstancedBraziers(){const t=this.brazierPositions.length;if(t===0)return;const e=[];for(let I=0;I<3;I++){const H=I/3*Math.PI*2+.3,B=new Y(.036,.026,1.08,5);B.rotateZ(.24),B.translate(.18,.5,0),B.rotateY(H),e.push(B);const U=new it(.11,.06,.11);U.translate(Math.cos(H)*.31,.03,Math.sin(H)*.31),e.push(U)}const s=new kt(.24,.022,4,12);s.rotateX(Math.PI*.5),s.translate(0,.46,0),e.push(s);const o=new Y(.42,.2,.24,10);o.translate(0,.96,0),e.push(o);const i=new kt(.44,.042,5,12);i.rotateX(Math.PI*.5),i.translate(0,1.08,0),e.push(i);const a=X(e,!1),n=new ot({color:2502966,roughness:.48,metalness:.55}),r=new V(a,n,t);r.castShadow=!0,r.receiveShadow=!0;const d=new vt(.36,8,5);d.scale(1,.28,1),d.translate(0,1.06,0);const p=new K({color:16026664}),u=new V(d,p,t),c=[];for(let I=0;I<3;I++){const H=new q(.76,1.12,4,6);H.translate(0,.52,0),H.rotateY(I/3*Math.PI),c.push(H)}const l=X(c,!1);this.flameUniforms={uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform};const f=new et({transparent:!0,depthWrite:!1,blending:J,side:ut,uniforms:this.flameUniforms,vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        varying float vSeed;
        void main() {
          vUv = uv;
          #ifdef USE_INSTANCING
            vSeed = instanceMatrix[3].x * 0.71 + instanceMatrix[3].z * 0.53;
          #else
            vSeed = 0.0;
          #endif
          vec3 p = position;
          float sway = pow(max(1e-4, uv.y), 1.4);
          p.x += sin(uTime * 8.2 + uv.y * 5.2 + vSeed) * 0.08 * sway;
          p.z += cos(uTime * 7.4 + uv.y * 4.6 + vSeed * 1.3) * 0.06 * sway;
          #ifdef USE_INSTANCING
            vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
          #else
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
          #endif
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTime;
        uniform float uDawn;
        varying vec2 vUv;
        varying float vSeed;
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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
          float cx = (vUv.x - 0.5) * 2.0;
          float y = vUv.y;
          float n = noise(vec2(vSeed, y * 4.4 - uTime * 5.8));
          float n2 = noise(vec2(vSeed * 1.7 + 3.1, y * 7.8 - uTime * 8.6));
          float edgeN = noise(vec2(cx * 2.2 + vSeed, y * 5.2 - uTime * 6.8));
          float sway = (n * 0.65 + n2 * 0.35 - 0.5) * (0.18 + y * 0.52);
          float taper = 1.0 - smoothstep(0.06, 0.96, y);
          float width = max(0.06, taper * (0.76 + edgeN * 0.24));
          float dist = abs(cx + sway) / width;
          float mask = (1.0 - smoothstep(0.28, 1.0, dist)) * smoothstep(0.0, 0.12, y) * (1.0 - smoothstep(0.74, 1.0, y + (1.0 - n) * 0.18));

          vec3 colEdge = vec3(0.86, 0.18, 0.02); // #eb632c deep linear
          vec3 colMid  = vec3(0.98, 0.54, 0.06); // molten amber
          vec3 colCore = vec3(1.18, 0.94, 0.42); // warm hot core #fcd36e
          float core = (1.0 - smoothstep(0.0, 0.55, dist)) * (1.0 - smoothstep(0.05, 0.62, y));
          vec3 col = mix(colEdge, colMid, smoothstep(0.15, 0.75, mask));
          col = mix(col, colCore, core);
          float flick = 0.86 + 0.14 * sin(uTime * 11.5 + vSeed * 3.1);
          float a = mask * flick * (1.0 - uDawn * 0.45);
          if (a < 0.01) discard;
          gl_FragColor = vec4(col * a, a);
        }`}),b=new V(l,f,t),v=new q(3.2,3.2),k=new et({transparent:!0,depthWrite:!1,blending:J,uniforms:this.flameUniforms,vertexShader:`
        varying vec2 vUv;
        varying float vSeed;
        void main() {
          vUv = uv;
          #ifdef USE_INSTANCING
            vec4 center = modelViewMatrix * instanceMatrix * vec4(0.0, 1.38, 0.0, 1.0);
            vSeed = instanceMatrix[3].x * 0.71 + instanceMatrix[3].z * 0.53;
            float sc = length(instanceMatrix[0].xyz);
          #else
            vec4 center = modelViewMatrix * vec4(0.0, 1.38, 0.0, 1.0);
            vSeed = 0.0;
            float sc = 1.0;
          #endif
          center.xy += position.xy * sc;
          gl_Position = projectionMatrix * center;
        }`,fragmentShader:`
        uniform float uTime;
        uniform float uDawn;
        varying vec2 vUv;
        varying float vSeed;
        void main() {
          float d = length((vUv - 0.5) * 2.0);
          float g = exp(-d * d * 3.6) * (1.0 - smoothstep(0.65, 1.0, d));
          float flick = 0.88 + 0.12 * sin(uTime * 6.8 + vSeed * 2.4);
          vec3 col = mix(vec3(0.42, 0.10, 0.01), vec3(0.88, 0.34, 0.06), g);
          float a = g * flick * 0.24 * (1.0 - uDawn * 0.62);
          gl_FragColor = vec4(col * a, a);
        }`}),A=new V(v,k,t),T=new rt;this.brazierPositions.forEach(([I,H,B,U],_)=>{T.position.set(I,H,B),T.rotation.set(0,E(_*4.1)*Math.PI*2,0),T.scale.setScalar(U),T.updateMatrix(),r.setMatrixAt(_,T.matrix),u.setMatrixAt(_,T.matrix),A.setMatrixAt(_,T.matrix),T.position.set(I,H+1.04*U,B),T.updateMatrix(),b.setMatrixAt(_,T.matrix)}),r.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,A.instanceMatrix.needsUpdate=!0,this.group.add(r,u,b,A);const w=7,m=t*w,g=new Float32Array(m*3),M=new Float32Array(m*3);for(let I=0;I<t;I++){const[H,B,U,_]=this.brazierPositions[I];for(let R=0;R<w;R++){const L=I*w+R;g[L*3]=H,g[L*3+1]=B+1.15*_,g[L*3+2]=U,M[L*3]=E(L*3.1+1.7),M[L*3+1]=E(L*7.3+2.9),M[L*3+2]=_}}const P=new Lt;P.setAttribute("position",new tt(g,3)),P.setAttribute("aSeed",new tt(M,3));const z=new et({transparent:!0,depthWrite:!1,blending:J,uniforms:this.flameUniforms,vertexShader:`
        attribute vec3 aSeed;
        uniform float uTime;
        varying float vLife;
        void main() {
          float speed = 0.28 + aSeed.x * 0.26;
          float age = fract(uTime * speed + aSeed.y * 7.0);
          vLife = age;
          float ang = aSeed.x * 6.283 + uTime * (1.8 + aSeed.y * 1.6);
          float rad = (0.08 + age * 0.42) * aSeed.z;
          vec3 p = position + vec3(cos(ang) * rad, age * 2.8 * aSeed.z, sin(ang) * rad);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float dist = max(1.0, -mv.z);
          gl_PointSize = clamp((28.0 / dist) * (1.0 - age * 0.55), 1.5, 6.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uDawn;
        varying float vLife;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float soft = 1.0 - smoothstep(0.15, 1.0, d);
          float fade = smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.58, 1.0, vLife));
          vec3 col = mix(vec3(1.15, 0.78, 0.28), vec3(0.92, 0.26, 0.04), vLife);
          float a = soft * fade * 0.85 * (1.0 - uDawn * 0.55);
          if (a < 0.01) discard;
          gl_FragColor = vec4(col * a, a);
        }`});this.group.add(new Jt(P,z))}buildCatenaryFestoonLanterns(){const t=[];for(let _=4;_>=-44;_-=8)t.push({a:new S(-4.15,4.95,_),b:new S(4.15,4.95,_),sag:.78,lanterns:5});t.push({a:new S(-4.2,4.85,4),b:new S(-4.65,2.75,12.1),sag:.45,lanterns:3}),t.push({a:new S(4.2,4.85,4),b:new S(4.65,2.75,12.1),sag:.45,lanterns:3});const e=[[[-10.4,-124],[10.4,-130],7],[[10.4,-134],[-10.6,-142],7],[[-10.8,-147],[10.4,-152],7],[[-10.2,-154],[10.2,-160],6]];for(const[[_,R],[L,O],W]of e)t.push({a:new S(_,D(0,R)+5.15,R),b:new S(L,D(0,O)+5.15,O),sag:1.35,lanterns:W});const s=3.2,o=x.COURTYARD_CENTER_Z;t.push({a:new S(-19.5,s+5.6,o+10.5),b:new S(-7,s+4.3,o+19.6),sag:1.05,lanterns:5},{a:new S(19.5,s+5.6,o+10.5),b:new S(7,s+4.3,o+19.6),sag:1.05,lanterns:5},{a:new S(-20.4,s+5.8,o-4),b:new S(-17.8,s+5.4,o-14.5),sag:.72,lanterns:4},{a:new S(20.4,s+5.8,o-4),b:new S(17.8,s+5.4,o-14.5),sag:.72,lanterns:4});const i=[],a=[],n=new S(0,1,0),r=new S,d=new S,p=new S,u=new S,c=new Et,l=(_,R,L)=>{L.lerpVectors(_.a,_.b,R),L.y-=4*_.sag*R*(1-R)};for(const _ of t){for(let L=0;L<10;L++){l(_,L/10,r),l(_,(L+1)/10,d),p.subVectors(d,r);const O=p.length();if(O<.01)continue;u.addVectors(r,d).multiplyScalar(.5),c.setFromUnitVectors(n,p.divideScalar(O));const W=new Y(.014,.014,O+.02,4,1,!0);W.applyQuaternion(c),W.translate(u.x,u.y,u.z),i.push(W)}for(let L=1;L<=_.lanterns;L++){const O=L/(_.lanterns+1),W=new S;l(_,O,W),a.push(W)}}const f=new K({color:1713708});this.group.add(new N(X(i,!1),f));const b=new vt(.145,7,6);b.scale(1,1.32,1);const v=[],k=new Y(.085,.095,.055,6);k.translate(0,.19,0);const A=new Y(.085,.075,.048,6);A.translate(0,-.19,0);const T=new Y(.008,.008,.16,4);T.translate(0,.28,0),v.push(k,A,T);const w=X(v,!1),m=new K({color:16236130}),g=new K({color:1581350}),M=new V(b,m,a.length),P=new V(w,g,a.length),z=new rt,I=[new y(16763502),new y(16167764),new y(16766858),new y(15637828)];a.forEach((_,R)=>{z.position.set(_.x,_.y-.34,_.z),z.rotation.set(0,R*.9,Math.sin(R*2.1)*.04),z.scale.setScalar(.92+R%3*.08),z.updateMatrix(),M.setMatrixAt(R,z.matrix),P.setMatrixAt(R,z.matrix),M.setColorAt(R,I[R%I.length])}),M.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),this.group.add(M,P);const H=new q(1.15,1.15),B=new et({transparent:!0,depthWrite:!1,blending:J,uniforms:{uDawn:this.sharedDawnUniform},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          #ifdef USE_INSTANCING
            vec4 c = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          #else
            vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          #endif
          c.xy += position.xy;
          gl_Position = projectionMatrix * c;
        }`,fragmentShader:`
        uniform float uDawn;
        varying vec2 vUv;
        void main() {
          float d = length((vUv - 0.5) * 2.0);
          float g = exp(-d * d * 4.2) * (1.0 - smoothstep(0.65, 1.0, d));
          float a = g * 0.22 * (1.0 - uDawn * 0.65);
          gl_FragColor = vec4(vec3(0.95, 0.56, 0.14) * a, a);
        }`}),U=new V(H,B,a.length);a.forEach((_,R)=>{z.position.set(_.x,_.y-.34,_.z),z.rotation.set(0,0,0),z.scale.setScalar(1),z.updateMatrix(),U.setMatrixAt(R,z.matrix)}),U.instanceMatrix.needsUpdate=!0,this.group.add(U)}buildInstancedUndergrowthAndLeaves(){const t=new rt,e=[];for(let m=0;m<7;m++){const g=m/7*Math.PI*2+E(m*5.1)*.4,M=.34+E(m*3.7)*.28,P=.048+E(m*8.3)*.022,z=.08+E(m*6.1)*.14,I=new Lt,H=new Float32Array([-P,0,0,P,0,0,P*.52,M*.52,z*.35,-P,0,0,P*.52,M*.52,z*.35,-P*.52,M*.52,z*.35,-P*.52,M*.52,z*.35,P*.52,M*.52,z*.35,0,M,z]),B=new Float32Array([.48,.55,.58,.48,.55,.58,.82,.88,.9,.48,.55,.58,.82,.88,.9,.82,.88,.9,.82,.88,.9,.82,.88,.9,1.12,1.18,1.2]);I.setAttribute("position",new tt(H,3)),I.setAttribute("color",new tt(B,3)),I.computeVertexNormals(),I.rotateY(g),I.translate(Math.cos(g)*.08,0,Math.sin(g)*.08),e.push(I)}const s=X(e,!0),o=new ot({color:16777215,vertexColors:!0,roughness:.65,metalness:.04,side:ut});this.attachWindSway(o,"grass","ground",.09,2.2,.55);const i=[];for(let m=19;m>=-165;m-=.95)if(!(m<x.BRIDGE_START_Z+.6&&m>x.BRIDGE_END_Z-.6))for(const g of[-1,1]){const M=m>x.WISTERIA_END_Z?4.25:m>x.BRIDGE_START_Z?3.65:6.15,P=E(m*3.1+g*11.7)*3.8,z=g*(M+P),I=D(0,m)-.04,H=.85+E(m*7.3+g*5.9)*.72;t.position.set(z,I,m+(E(m*2.9+g)-.5)*.6),t.rotation.set(0,E(m*9.7+g*2.3)*Math.PI*2,0),t.scale.set(H,H*(.85+E(m*4.1)*.45),H),t.updateMatrix(),i.push(t.matrix.clone())}const a=x.COURTYARD_CENTER_Z;for(let m=0;m<64;m++){const g=m/64*Math.PI*2+E(m*4.3)*.08,M=(g*180/Math.PI+360)%360;if(M>72&&M<108)continue;const P=x.COURTYARD_RADIUS-.8+E(m*7.1)*1.4,z=.78+E(m*2.9)*.62;t.position.set(Math.cos(g)*P,3.18,a+Math.sin(g)*P),t.rotation.set(0,E(m*5.3)*Math.PI*2,0),t.scale.setScalar(z),t.updateMatrix(),i.push(t.matrix.clone())}const n=new V(s,o,i.length),r=[new y(2046526),new y(2574155),new y(1716534),new y(3034960)];for(let m=0;m<i.length;m++)n.setMatrixAt(m,i[m]),n.setColorAt(m,r[m%r.length]);n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),this.group.add(n);const d=[];for(let m=0;m<5;m++){const g=m/5*Math.PI*2+.25,M=new q(.24,.78,1,4),P=M.attributes.position;for(let z=0;z<P.count;z++){const H=(P.getY(z)+.39)/.78,B=Math.sin(H*Math.PI)*(1-H*.35);P.setX(z,P.getX(z)*Math.max(.06,B)),P.setY(z,Math.sin(H*Math.PI*.72)*.34),P.setZ(z,H*.68)}M.computeVertexNormals(),M.rotateY(g),d.push(M)}const p=X(d,!1),u=new ot({color:16777215,roughness:.68,metalness:.03,side:ut});this.attachWindSway(u,"fern","ground",.06,1.65,.38);const c=[];for(let m=16;m>=-164;m-=2.8)if(!(m<x.BRIDGE_START_Z+1&&m>x.BRIDGE_END_Z-1))for(const g of[-1,1]){const M=m>x.WISTERIA_END_Z?5.2:m>x.BRIDGE_START_Z?4.3:7.4,P=g*(M+E(m*5.7+g*8.1)*2.8),z=D(0,m)-.02,I=.85+E(m*3.3+g)*.65;t.position.set(P,z,m+(E(m*8.9+g)-.5)*1.1),t.rotation.set(0,E(m*4.7+g)*Math.PI*2,0),t.scale.setScalar(I),t.updateMatrix(),c.push(t.matrix.clone())}for(let m=0;m<24;m++){const g=m/24*Math.PI*2+.12,M=(g*180/Math.PI+360)%360;if(M>72&&M<108)continue;const P=x.COURTYARD_RADIUS-1.4+m%3*.55;t.position.set(Math.cos(g)*P,3.2,a+Math.sin(g)*P),t.rotation.set(0,m*1.4,0),t.scale.setScalar(.8+m%3*.22),t.updateMatrix(),c.push(t.matrix.clone())}const l=new V(p,u,c.length),f=[new y(2311236),new y(2904655),new y(1849402)];for(let m=0;m<c.length;m++)l.setMatrixAt(m,c[m]),l.setColorAt(m,f[m%f.length]);l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.group.add(l);const b=new Rt;b.moveTo(0,-.065),b.lineTo(.055,-.01),b.lineTo(.024,.015),b.lineTo(.048,.055),b.lineTo(0,.08),b.lineTo(-.048,.055),b.lineTo(-.024,.015),b.lineTo(-.055,-.01),b.closePath();const v=new zt(b);v.rotateX(-Math.PI*.5);const k=new K({color:16777215,transparent:!0,opacity:.78,depthWrite:!1}),A=260,T=new V(v,k,A),w=[new y(8137005),new y(6496291),new y(7885376),new y(9201202)];for(let m=0;m<A;m++){let g=0,M=0;if(m<130){M=E(m*3.9)<.35?-49-E(m*6.1)*24:-100-E(m*6.1)*65;const H=m%2===0?-1:1,B=M>-74?3.2:5.5;g=H*(1.2+Math.pow(E(m*4.7),.65)*B)}else{const I=E(m*5.1)*Math.PI*2,H=11.5+Math.pow(E(m*8.3),.55)*11.2;g=Math.cos(I)*H,M=a+Math.sin(I)*H}const P=D(0,M)+.062+m%3*.002,z=.72+E(m*9.3)*.78;t.position.set(g,P,M),t.rotation.set(0,E(m*2.7)*Math.PI*2,0),t.scale.setScalar(z),t.updateMatrix(),T.setMatrixAt(m,t.matrix),T.setColorAt(m,w[m%w.length])}T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),this.group.add(T)}buildLowMistWisps(){this.mistUniforms={uTime:this.sharedTimeUniform,uColor:{value:mt.wisteria.fogColor.clone().multiplyScalar(1.18)},uOpacity:{value:.16}};const t=new q(14,4.2),e=new et({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...It.clone(_t.fog),uTime:this.mistUniforms.uTime,uColor:this.mistUniforms.uColor,uOpacity:this.mistUniforms.uOpacity},vertexShader:`
        #include <fog_pars_vertex>
        varying vec2 vUv;
        varying float vSeed;
        void main() {
          vUv = uv;
          #ifdef USE_INSTANCING
            vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            float sc = length(instanceMatrix[0].xyz);
            vSeed = instanceMatrix[3].x * 0.23 + instanceMatrix[3].z * 0.17;
          #else
            vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            float sc = 1.0;
            vSeed = 0.0;
          #endif
          mvPosition.xy += position.xy * sc;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <fog_pars_fragment>
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying float vSeed;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float radial = 1.0 - smoothstep(0.15, 1.0, length(p));
          float drift = 0.58 + 0.42 * sin(vUv.x * 7.5 + uTime * 0.32 + vSeed * 4.0)
                      * cos(vUv.y * 4.0 - uTime * 0.18 + vSeed);
          float a = radial * radial * drift * uOpacity;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uColor, a);
          #include <fog_fragment>
        }`}),s=x.COURTYARD_CENTER_Z,o=[[-6.5,1.2,-14,1],[6.8,1.3,-32,1.1],[-5.2,2.1,-68,1.15],[5.5,2.2,-74,1.25],[-6,2.5,-98,1.25],[6.2,2.4,-104,1.1],[-9.5,2.8,-130,1.2],[9.2,2.9,-148,1.15],[-16.5,4.1,s+10,1.25],[16.5,4.1,s+10,1.25],[-17.2,4.2,s-11,1.3],[17.2,4.2,s-11,1.3],[0,4.3,s-23,1.45]],i=new V(t,e,o.length),a=new rt;o.forEach(([n,r,d,p],u)=>{a.position.set(n,r,d),a.rotation.set(0,0,0),a.scale.setScalar(p),a.updateMatrix(),i.setMatrixAt(u,a.matrix)}),i.instanceMatrix.needsUpdate=!0,this.group.add(i)}buildFallingRain(){const e=new q(.022,1.28),s=new te;s.index=e.index,s.attributes.position=e.attributes.position,s.attributes.uv=e.attributes.uv,e.dispose();const o=new Float32Array(460*3),i=new Float32Array(460*2);for(let r=0;r<460;r++)o[r*3]=(E(r*3.1+.7)-.5)*34,o[r*3+1]=E(r*7.7+1.3)*18,o[r*3+2]=(E(r*5.9+2.1)-.5)*34,i[r*2]=.75+E(r*11.3)*.55,i[r*2+1]=.45+E(r*13.7)*.55;s.setAttribute("aOffset",new Ht(o,3)),s.setAttribute("aSeed",new Ht(i,2)),s.instanceCount=460,this.rainUniforms={uTime:this.sharedTimeUniform,uCenter:{value:new S(0,0,0)},uOpacity:{value:.24}};const a=new et({transparent:!0,depthWrite:!1,fog:!1,uniforms:this.rainUniforms,vertexShader:`
        attribute vec3 aOffset;
        attribute vec2 aSeed;
        uniform float uTime;
        uniform vec3 uCenter;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vec3 box = vec3(34.0, 18.0, 34.0);
          vec3 vel = vec3(-2.6, -15.5, 0.9) * aSeed.x;
          vec3 rel = mod(aOffset + vel * uTime - uCenter + box * 0.5, box) - box * 0.5;
          vec3 wp = uCenter + vec3(rel.x, rel.y + 6.5, rel.z);

          // Pitch ~10 deg right-to-left along velocity while staying camera-facing horizontally
          vec3 streakDir = normalize(vel);
          vec3 toCam = cameraPosition - wp;
          float camDist = max(1.0, length(toCam));
          vec3 right = cross(toCam / camDist, streakDir);
          float rLen = length(right);
          right = rLen > 1e-4 ? right / rLen : vec3(1.0, 0.0, 0.0);

          vec3 vPos = wp + right * position.x + streakDir * (position.y * (0.85 + aSeed.x * 0.4));
          // Fade softly near camera lens & far box margin
          float distFade = smoothstep(1.8, 4.8, camDist) * (1.0 - smoothstep(13.0, 20.0, camDist));
          vAlpha = aSeed.y * distFade;
          gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
        }`,fragmentShader:`
        uniform float uOpacity;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          float vert = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.68, 1.0, vUv.y));
          float horiz = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
          float a = vert * horiz * vAlpha * uOpacity;
          if (a < 0.005) discard;
          gl_FragColor = vec4(vec3(0.46, 0.58, 0.67), a);
        }`}),n=new N(s,a);n.frustumCulled=!1,this.group.add(n)}buildThreadDome(){const e=x.COURTYARD_CENTER_Z;this.domeGroup.position.set(0,3.2,e),this.domeGroup.visible=!1;const s=x.DOME_RADIUS+3.4,o=new xt(s,1),a=new ee(o).attributes.position,n=[];for(let T=0;T<a.count;T+=2){const w=a.getY(T),m=a.getY(T+1);w>=-1&&m>=-1&&n.push([new S(a.getX(T),Math.max(.1,w*.82),a.getZ(T)),new S(a.getX(T+1),Math.max(.1,m*.82),a.getZ(T+1))])}for(let T=0;T<56;T++){const w=T*1.73%(Math.PI*2),m=w+.65+T%5*.25,g=2.8+T*3.7%14,M=4.2+T*5.1%15,P=Math.sqrt(Math.max(4,s*s-g*g)),z=Math.sqrt(Math.max(4,s*s-M*M));n.push([new S(Math.cos(w)*P,g,Math.sin(w)*P),new S(Math.cos(m)*z,M,Math.sin(m)*z)])}const r=new Y(.036,.036,1,5,1,!0);this.domeBeamMat=new K({color:16720452,transparent:!0,opacity:.94,blending:J,depthWrite:!1});const d=new V(r,this.domeBeamMat,n.length),p=new S(0,1,0),u=new S,c=new S,l=new Et,f=new se,b=new S;n.forEach(([T,w],m)=>{u.subVectors(w,T);const g=u.length();g<.05||(c.addVectors(T,w).multiplyScalar(.5),l.setFromUnitVectors(p,u.normalize()),b.set(1,g,1),f.compose(c,l,b),d.setMatrixAt(m,f))}),d.instanceMatrix.needsUpdate=!0,this.domeGroup.add(d),this.domeShellMat=new K({color:12060712,transparent:!0,opacity:.08,side:ut,blending:J,depthWrite:!1});const v=new N(new vt(s-.1,24,14,0,Math.PI*2,0,Math.PI*.5),this.domeShellMat);v.scale.set(1,.84,1),this.domeGroup.add(v);const k=new oe(.48,0),A=new K({color:16723544,transparent:!0,opacity:.95,blending:J});for(let T=0;T<48;T++){const w=new N(k,A);w.visible=!1,this.domeGroup.add(w),this.domeShards.push({mesh:w,vel:new S,rot:new S})}this.group.add(this.domeGroup)}setThreadDome(t){if(t==="hidden"){this.domeState="hidden",this.domeGroup.visible=!1,this.domeProgress=0;for(const e of this.domeShards)e.mesh.visible=!1;return}if(t==="active"){this.domeState="closing",this.domeGroup.visible=!0,this.domeProgress=0,this.domeBeamMat.opacity=.95,this.domeShellMat.opacity=.09;for(const e of this.domeShards)e.mesh.visible=!1;return}if(t==="shatter"){this.domeState="shattering",this.shatterAge=0;for(let e=0;e<this.domeShards.length;e++){const s=this.domeShards[e],o=e/this.domeShards.length*Math.PI*2,i=1.5+e%7*2.2,a=Math.sqrt(Math.max(4,x.DOME_RADIUS*x.DOME_RADIUS-i*i))*.72;s.mesh.position.set(Math.cos(o)*a,i,Math.sin(o)*a),s.mesh.visible=!0,s.mesh.scale.setScalar(.85+e%4*.35),s.vel.set(Math.cos(o)*14,6+e%5*2.5,Math.sin(o)*14),s.rot.set(3+e%3,4,2+e%4)}}}isDomeSealed(){return this.domeState==="closing"||this.domeState==="active"}updateLocalLightsAndReflections(t,e,s){const o=this.lightAnchors;if(o.length===0)return;const i=e.x,a=e.z-6,n=[],r=[];for(let c=0;c<o.length;c++){const l=o[c],f=l.x-i,b=l.z-a,v=f*f+b*b;let k=r.length;if(k<dt||v<r[k-1])for(k<dt?(n.push(c),r.push(v)):(k--,n[k]=c,r[k]=v);k>0&&r[k]<r[k-1];){const A=r[k-1],T=n[k-1];r[k-1]=r[k],n[k-1]=n[k],r[k]=A,n[k]=T,k--}}const d=1-s*.58;for(let c=0;c<Ot;c++){const l=this.pooledLights[c];if(c<n.length){const f=o[n[c]],b=1-f.flickerAmp*.5+Math.sin(t*(f.isCyan?3.2:7.8)+f.phase)*f.flickerAmp*.65+Math.sin(t*13.4+f.phase*1.9)*f.flickerAmp*.35,v=1-nt(784,2304,r[c]);l.position.set(f.x,f.y,f.z),l.color.copy(f.color),l.distance=f.distance,l.decay=f.decay,l.intensity=f.intensity*b*d*v}else l.intensity=0}const p=this.wetUniforms.uLightPos.value,u=this.wetUniforms.uLightCol.value;for(let c=0;c<dt;c++)if(c<n.length){const l=o[n[c]],f=1+Math.sin(t*(l.isCyan?3:8.4)+l.phase)*l.flickerAmp*.55,b=1-nt(1024,2916,r[c]);p[c].set(l.x,l.y,l.z,Math.max(18,l.distance*1.45)),u[c].set(l.reflColor.r,l.reflColor.g,l.reflColor.b,l.reflStrength*f*(1-s*.65)*b)}else u[c].w=0}update(t,e,s,o,i){const a=mt[s],n=Math.min(1,t*(s==="dawn"?1.15:2.2));this.curAtmos.fogColor.lerp(a.fogColor,n),this.curAtmos.fogDensity=G.lerp(this.curAtmos.fogDensity,a.fogDensity,n),this.curAtmos.skyTop.lerp(a.skyTop,n),this.curAtmos.skyMid.lerp(a.skyMid,n),this.curAtmos.skyHorizon.lerp(a.skyHorizon,n),this.curAtmos.cloudTint.lerp(a.cloudTint,n),this.curAtmos.cloudBelly.lerp(a.cloudBelly,n),this.curAtmos.sunDirColor.lerp(a.sunDirColor,n),this.curAtmos.sunIntensity=G.lerp(this.curAtmos.sunIntensity,a.sunIntensity,n),this.curAtmos.fillDirColor.lerp(a.fillDirColor,n),this.curAtmos.fillIntensity=G.lerp(this.curAtmos.fillIntensity,a.fillIntensity,n),this.curAtmos.hemiSky.lerp(a.hemiSky,n),this.curAtmos.hemiGround.lerp(a.hemiGround,n),this.curAtmos.hemiIntensity=G.lerp(this.curAtmos.hemiIntensity,a.hemiIntensity,n),this.curAtmos.auroraStrength=G.lerp(this.curAtmos.auroraStrength,a.auroraStrength,n),this.curAtmos.beaconColor.lerp(a.beaconColor,n),this.curAtmos.bloom=G.lerp(this.curAtmos.bloom,a.bloom,n),this.curAtmos.vignette=G.lerp(this.curAtmos.vignette,a.vignette,n),this.curAtmos.dawnGlow=G.lerp(this.curAtmos.dawnGlow,a.dawnGlow,n),this.curAtmos.gradeTint=a.gradeTint;const r=G.clamp(this.curAtmos.dawnGlow/Math.max(.001,mt.dawn.dawnGlow),0,1);this.sharedTimeUniform.value=e,this.sharedDawnUniform.value=r,this.fog.color.copy(this.curAtmos.fogColor),this.fog.density=this.curAtmos.fogDensity,this.skyUniforms.uTop.value.copy(this.curAtmos.skyTop),this.skyUniforms.uMid.value.copy(this.curAtmos.skyMid),this.skyUniforms.uHorizon.value.copy(this.curAtmos.skyHorizon),this.skyUniforms.uCloudTint.value.copy(this.curAtmos.cloudTint),this.skyUniforms.uCloudBelly.value.copy(this.curAtmos.cloudBelly),this.skyUniforms.uAuroraStrength.value=this.curAtmos.auroraStrength,this.wetUniforms.uSkyHoriz.value.copy(this.curAtmos.skyHorizon),this.wetUniforms.uSkyZenith.value.copy(this.curAtmos.skyTop);for(const c of this.ridgeMats)c.mat.color.copy(c.baseColor).lerp(this.curAtmos.skyHorizon,c.fogMix*(.85+r*.12));this.beaconUniforms.uColor.value.copy(this.curAtmos.beaconColor),this.beaconUniforms.uOpacity.value=G.lerp(.24,.11,r),this.mistUniforms.uColor.value.copy(this.curAtmos.fogColor).lerp(this.curAtmos.skyHorizon,.35),this.mistUniforms.uOpacity.value=G.lerp(.15,.08,r),this.rainUniforms.uCenter.value.copy(o),this.rainUniforms.uOpacity.value=Math.max(0,.36*(1-nt(.12,.85,r))),this.dirLight.color.copy(this.curAtmos.sunDirColor),this.dirLight.intensity=this.curAtmos.sunIntensity,this.fillLight.color.copy(this.curAtmos.fillDirColor),this.fillLight.intensity=this.curAtmos.fillIntensity,this.hemiLight.color.copy(this.curAtmos.hemiSky),this.hemiLight.groundColor.copy(this.curAtmos.hemiGround),this.hemiLight.intensity=this.curAtmos.hemiIntensity,this.dirLight.target.position.set(o.x,o.y,o.z),this.dirLight.position.set(o.x+(s==="dawn"?12:24),o.y+(s==="dawn"?28:42),o.z+(s==="dawn"?-24:-16)),this.fillLight.target.position.set(o.x,o.y,o.z),this.fillLight.position.set(o.x-18,o.y+22,o.z+28),this.moonMat.opacity=Math.max(0,.98*(1-nt(.05,.82,r))),this.moonHaloMat.opacity=Math.max(0,.78*(1-nt(0,.72,r))),this.moonGroup.visible=this.moonMat.opacity>.01,this.sunGroup.position.y=G.lerp(-20,22,r),this.sunMat.opacity=Math.min(.84,r*.96),this.sunRaysMat.opacity=r*.28,this.sunGroup.visible=r>.01,this.sunGroup.rotation.z=e*.032,this.updateLocalLightsAndReflections(e,o,r);const d=.62+Math.sin(e*4.2)*.24,p=Math.max(0,1-nt(.08,.72,r)),u=Math.max(0,(.44+i*.42)*d*p);for(const c of this.veinMeshes)c.mat.opacity=u,c.mesh.visible=u>.004;if(this.domeState==="closing"){this.domeProgress=Math.min(1,this.domeProgress+t*2.2);const c=1.65-this.domeProgress*.65;this.domeGroup.scale.set(c,this.domeProgress,c),this.domeProgress>=1&&(this.domeState="active",this.domeGroup.scale.set(1,1,1))}else if(this.domeState==="active")this.domeBeamMat.opacity=.82+Math.sin(e*9.5)*.18,this.domeShellMat.opacity=.06+Math.sin(e*5)*.03;else if(this.domeState==="shattering"){this.shatterAge+=t,this.domeBeamMat.opacity=Math.max(0,1-this.shatterAge*2.6),this.domeShellMat.opacity=Math.max(0,.1-this.shatterAge*.35);for(const c of this.domeShards){c.mesh.position.addScaledVector(c.vel,t),c.vel.y-=14*t,c.mesh.rotation.x+=c.rot.x*t,c.mesh.rotation.y+=c.rot.y*t;const l=Math.max(0,1-this.shatterAge*.85);c.mesh.scale.setScalar(Math.max(.01,l))}this.shatterAge>1.6&&(this.domeState="hidden",this.domeGroup.visible=!1)}return{bloom:this.curAtmos.bloom,gradeTint:this.curAtmos.gradeTint,vignette:this.curAtmos.vignette,dawnGlow:this.curAtmos.dawnGlow}}}function nt(C,t,e){const s=G.clamp((e-C)/Math.max(1e-6,t-C),0,1);return s*s*(3-2*s)}function Q(C,t,e,s){let o=t-C;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;const i=1-Math.exp(-e*Math.max(0,s)),a=o*i,n=s>1e-4?a/s:0;return{yaw:C+a,rate:n}}class ze{constructor(t,e,s,o,i,a,n){h(this,"tanjiro");h(this,"nezuko");h(this,"bossRig");h(this,"cocoonRig");h(this,"phase","title");h(this,"stage","wisteria_ambush");h(this,"zone","wisteria");h(this,"playerPos",new S(0,0,x.START_Z));h(this,"playerVel",new S);h(this,"playerYaw",Math.PI);h(this,"playerTargetYaw",Math.PI);h(this,"playerYawRate",0);h(this,"playerMoveBlend",0);h(this,"hp",100);h(this,"maxHp",100);h(this,"delayedHp",100);h(this,"stamina",100);h(this,"maxStamina",100);h(this,"comboCount",0);h(this,"comboTimer",0);h(this,"parryFlash",0);h(this,"hurtT",0);h(this,"playerInvuln",0);h(this,"attackKind","none");h(this,"attackAge",0);h(this,"attackDuration",0);h(this,"attackDidHit",!1);h(this,"attackHit2",!1);h(this,"comboStep",0);h(this,"comboWindow",0);h(this,"bufferedAttack",!1);h(this,"dashTimer",0);h(this,"dashDuration",.28);h(this,"dashDir",new S(0,0,-1));h(this,"deflectWindow",0);h(this,"parryHeldVisual",!1);h(this,"cooldowns",{water_wheel:0,hinokami:0,dragon_halo:0});h(this,"nezukoPos",new S(1.6,0,x.START_Z+1.4));h(this,"nezukoYaw",Math.PI);h(this,"nezukoYawRate",0);h(this,"nezukoMoveBlend",0);h(this,"nezukoAttackKind","none");h(this,"nezukoAttackAge",0);h(this,"nezukoAttackDur",0);h(this,"nezukoDidHit",!1);h(this,"nezukoCooldown",.6);h(this,"nezukoTargetId",null);h(this,"nezukoDodgeTimer",0);h(this,"nezukoDodgeDur",.56);h(this,"nezukoDodgeCd",0);h(this,"nezukoDodgeDir",new Tt(1,0));h(this,"demons",[]);h(this,"nextDemonId",1);h(this,"spawnedWaves",new Set);h(this,"bossActive",!1);h(this,"bossAlive",!1);h(this,"bossPos",new S(0,3.2,x.COURTYARD_CENTER_Z-11));h(this,"bossYaw",0);h(this,"bossYawRate",0);h(this,"bossMoveBlend",0);h(this,"bossHp",780);h(this,"bossMaxHp",780);h(this,"bossDelayedHp",780);h(this,"bossPhase",1);h(this,"bossMove","none");h(this,"bossMoveAge",0);h(this,"bossMoveDur",0);h(this,"bossMoveHit",!1);h(this,"bossStagger",0);h(this,"bossAttackCd",1.4);h(this,"bossHitFlash",0);h(this,"bossMoveCycle",0);h(this,"projectiles",[]);h(this,"cocoonActive",!1);h(this,"cocoonHp",640);h(this,"cocoonMaxHp",640);h(this,"cocoonDelayedHp",640);h(this,"cocoonPos",new S(0,3.2,x.COURTYARD_CENTER_Z));h(this,"cocoonTimeSinceHit",0);h(this,"cocoonRegenerating",!1);h(this,"cocoonHitFlash",0);h(this,"portalSpawnTimer",2);h(this,"lockedTargetId",null);h(this,"hitStopTimer",0);h(this,"cameraShake",0);h(this,"fovKick",0);h(this,"kurosawaGrade",0);h(this,"speedLinesGrade",0);h(this,"kurosawaTimer",0);h(this,"kurosawaDuration",0);h(this,"kurosawaPeak",0);h(this,"kurosawaOverride",null);h(this,"speedLinesOverride",null);h(this,"lastForwardSpeed",0);h(this,"isPlayerSprinting",!1);h(this,"subtitle",null);h(this,"subtitleQueue",[]);h(this,"callouts",[]);h(this,"nextCalloutId",1);h(this,"dawnCelebrationTimer",0);h(this,"stats",{elapsed:0,demonsSlain:0,parries:0,maxCombo:0,damageTaken:0});h(this,"tmpA",new S);h(this,"tmpB",new S);this.scene=t,this.tex=e,this.world=s,this.vfx=o,this.audio=i,this.post=a,this.assets=n,this.tanjiro=me(e,n),this.nezuko=fe(e,n),this.bossRig=ve(e,n),this.cocoonRig=ge(e,n),t.add(this.tanjiro.root),t.add(this.nezuko.root),this.nezuko.vfx.attachWorldScene(t),this.bossRig.root.visible=!1,t.add(this.bossRig.root),this.cocoonRig.root.position.copy(this.cocoonPos),this.cocoonRig.root.visible=!1,t.add(this.cocoonRig.root),this.syncTransforms()}resetRun(t="wisteria_ambush"){this.clearDemonsAndProjectiles(),this.vfx.clear(),this.world.setThreadDome("hidden"),this.hp=this.maxHp,this.delayedHp=this.maxHp,this.stamina=this.maxStamina,this.comboCount=0,this.comboTimer=0,this.parryFlash=0,this.hurtT=0,this.playerInvuln=0,this.attackKind="none",this.attackAge=0,this.comboStep=0,this.bufferedAttack=!1,this.dashTimer=0,this.deflectWindow=0,this.cooldowns={water_wheel:0,hinokami:0,dragon_halo:0},this.bossActive=!1,this.bossAlive=!1,this.bossHp=this.bossMaxHp,this.bossDelayedHp=this.bossMaxHp,this.bossPhase=1,this.bossMove="none",this.bossStagger=0,this.bossRig.root.visible=!1,this.cocoonActive=!1,this.cocoonHp=this.cocoonMaxHp,this.cocoonDelayedHp=this.cocoonMaxHp,this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.cocoonRig.root.visible=!1;for(const e of this.cocoonRig.portals)e.group.visible=!1;this.spawnedWaves.clear(),this.lockedTargetId=null,this.hitStopTimer=0,this.cameraShake=0,this.kurosawaGrade=0,this.speedLinesGrade=0,this.kurosawaTimer=0,this.kurosawaDuration=0,this.kurosawaPeak=0,this.kurosawaOverride=null,this.speedLinesOverride=null,this.lastForwardSpeed=0,this.isPlayerSprinting=!1,this.clearSubtitles(),this.callouts=[],this.dawnCelebrationTimer=0,this.stats={elapsed:0,demonsSlain:0,parries:0,maxCombo:0,damageTaken:0},this.stage=t,t==="boss_fight"||t==="cocoon_finale"?(this.playerPos.set(0,D(0,-182),-182),this.spawnedWaves.add("wisteria"),this.spawnedWaves.add("forest1"),this.spawnedWaves.add("forest2"),this.spawnedWaves.add("village")):t==="village_purge"?(this.playerPos.set(0,D(0,-120),-120),this.spawnedWaves.add("wisteria"),this.spawnedWaves.add("forest1"),this.spawnedWaves.add("forest2")):t==="forest_trail"?(this.playerPos.set(0,D(0,-50),-50),this.spawnedWaves.add("wisteria")):this.playerPos.set(0,D(0,x.START_Z),x.START_Z),this.playerYaw=Math.PI,this.playerTargetYaw=Math.PI,this.playerYawRate=0,this.playerMoveBlend=0,this.fovKick=0,this.nezukoPos.set(this.playerPos.x+1.6,this.playerPos.y,this.playerPos.z+1.3),this.nezukoYaw=Math.PI,this.nezukoYawRate=0,this.nezukoMoveBlend=0,this.nezukoAttackKind="none",this.nezukoAttackAge=0,this.nezukoDodgeTimer=0,this.nezukoDodgeCd=0,this.bossYawRate=0,this.bossMoveBlend=0,this.tanjiro.bladeTrail.reset(),this.nezuko.kickTrail.reset(),this.nezuko.handTrailL.reset(),this.nezuko.handTrailR.reset(),this.nezuko.vfx.reset(),this.bossRig.odachiTrail.reset(),this.zone=Ft(this.playerPos.z,!1),t==="wisteria_ambush"?(this.queueSubtitle("crow","CAW! CAW! NORTHWARD TO MT. KUROTSUKI! A DEMON MOON AWAITS AT THE RUINED SHRINE!",4.2),this.queueSubtitle("tanjiro","Stay close, Nezuko. I can smell thick demon blood beyond the wisteria arches...",3.8)):t==="boss_fight"?this.startBossEncounter():t==="cocoon_finale"&&this.startCocoonFinale(),this.syncTransforms()}clearDemonsAndProjectiles(){for(const t of this.demons)this.scene.remove(t.rig.root);this.demons.length=0;for(const t of this.projectiles)this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.projectiles.length=0}clearSubtitles(){this.subtitle=null,this.subtitleQueue.length=0}triggerKurosawa(t=.88,e=1.3){(t>this.kurosawaGrade||e>this.kurosawaTimer)&&(this.kurosawaPeak=Math.max(this.kurosawaPeak*(this.kurosawaTimer>0?1:0),G.clamp(t,0,1)),this.kurosawaDuration=Math.max(.08,Math.max(this.kurosawaTimer,e)),this.kurosawaTimer=this.kurosawaDuration,this.kurosawaGrade=Math.max(this.kurosawaGrade,this.kurosawaPeak))}setDramaticOverride(t,e){this.kurosawaOverride=t===null?null:G.clamp(t,0,1),this.speedLinesOverride=e===null?null:G.clamp(e,0,1),this.kurosawaOverride!==null&&(this.kurosawaGrade=this.kurosawaOverride),this.speedLinesOverride!==null&&(this.speedLinesGrade=this.speedLinesOverride)}isUltimateActive(){return this.attackKind==="dragon_halo"||this.kurosawaTimer>.36}queueSubtitle(t,e,s=3.6){var o;this.stage==="dawn_complete"||this.phase==="victory"||((o=this.subtitle)==null?void 0:o.text)!==e&&(this.subtitleQueue.some(i=>i.text===e)||(this.subtitle?(this.subtitleQueue.length>=1&&this.subtitleQueue.shift(),this.subtitleQueue.push({speaker:t,text:e,duration:s})):(this.subtitle={speaker:t,name:t==="tanjiro"?"Tanjiro Kamado":"Kasugai Crow",text:e,remaining:s,duration:s},t==="crow"&&this.audio.playCrowCaw())))}addCallout(t,e,s,o){const i=s.clone().project(o),a=(i.x*.5+.5)*100,n=(-i.y*.5+.5)*100;a<5||a>95||n<5||n>95||(this.callouts.push({id:this.nextCalloutId++,text:t,kind:e,x:a+(Math.random()-.5)*4,y:n-3,age:0}),this.callouts.length>10&&this.callouts.shift())}getLockableTargets(){const t=[];for(const e of this.demons)e.alive&&t.push({id:e.id,pos:e.pos,heightOffset:1.1,hp:e.hp,maxHp:e.maxHp,isBoss:!1,alive:!0});return this.bossActive&&this.bossAlive&&t.push({id:"boss",pos:this.bossPos,heightOffset:1.85,hp:this.bossHp,maxHp:this.bossMaxHp,isBoss:!0,alive:!0}),this.cocoonActive&&this.cocoonHp>0&&t.push({id:"cocoon",pos:this.cocoonPos,heightOffset:2.5,hp:this.cocoonHp,maxHp:this.cocoonMaxHp,isBoss:!0,alive:!0}),t}getLockedTarget(){if(!this.lockedTargetId)return null;const e=this.getLockableTargets().find(s=>s.id===this.lockedTargetId);return!e||e.pos.distanceTo(this.playerPos)>34?(this.lockedTargetId=null,null):e}toggleLockOn(){if(this.lockedTargetId){this.lockedTargetId=null;return}const t=this.getLockableTargets();let e=null,s=28;for(const o of t){const i=o.pos.distanceTo(this.playerPos);i<s&&(s=i,e=o)}e&&(this.lockedTargetId=e.id)}updateTitle(t,e){this.zone="wisteria",this.kurosawaGrade=this.kurosawaOverride??0,this.speedLinesGrade=this.speedLinesOverride??0,this.playerPos.set(-.02,D(-.02,11.15),11.15),this.playerYaw=.24,this.nezukoPos.set(1.16,D(1.16,11.72),11.72),this.nezukoYaw=-.26,Bt(this.tanjiro,{time:e,dt:t,speed:0,sprinting:!1,airY:0,attackKind:"none",attackT:0,dashT:0,parrying:!1,hurtT:0,bladeElement:"none",titleShowcase:!0}),Gt(this.nezuko,{time:e,dt:t,speed:0,attackKind:"none",attackT:0,airY:0,titleShowcase:!0}),this.vfx.update(t,this.playerPos,"wisteria"),this.syncTransforms()}update(t,e,s,o,i){this.updateSubtitles(t);for(let d=this.callouts.length-1;d>=0;d--)this.callouts[d].age+=t,this.callouts[d].age>.95&&this.callouts.splice(d,1);if(this.delayedHp+=(this.hp-this.delayedHp)*Math.min(1,t*4.5),this.bossDelayedHp+=(this.bossHp-this.bossDelayedHp)*Math.min(1,t*4.2),this.cocoonDelayedHp+=(this.cocoonHp-this.cocoonDelayedHp)*Math.min(1,t*4.2),this.cameraShake=Math.max(0,this.cameraShake-t*3.8),this.parryFlash=Math.max(0,this.parryFlash-t*3.5),this.fovKick+=(0-this.fovKick)*Math.min(1,t*6.5),this.hitStopTimer>0){this.hitStopTimer-=t,this.updateDramaticGrade(t*.28);const d=Math.sin(e*130)*.032*Math.min(1,this.hitStopTimer*18);for(const p of this.demons)p.alive&&p.hitFlash>0&&p.rig.root.position.set(p.pos.x+d,p.pos.y,p.pos.z-d*.7);this.bossActive&&this.bossAlive&&this.bossHitFlash>0&&this.bossRig.root.position.set(this.bossPos.x+d*1.2,this.bossPos.y,this.bossPos.z),this.vfx.update(t*.25,this.playerPos,this.zone);return}this.phase==="playing"&&(this.stats.elapsed+=t),s.lockToggle&&(this.toggleLockOn(),s.lockToggle=!1);for(const d of["water_wheel","hinokami","dragon_halo"])this.cooldowns[d]=Math.max(0,this.cooldowns[d]-t);const a=this.attackKind==="none"&&this.dashTimer<=0?17.5:5.5;this.stamina=Math.min(this.maxStamina,this.stamina+a*t),this.playerInvuln=Math.max(0,this.playerInvuln-t),this.hurtT=Math.max(0,this.hurtT-t*3.2),this.deflectWindow=Math.max(0,this.deflectWindow-t),this.parryHeldVisual=s.parryHeld&&this.attackKind==="none"&&this.dashTimer<=0,this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.comboCount=0)),this.updatePlayer(t,e,s,o,i),this.checkEncounterTriggers(),this.updateDemons(t,e,i),this.updateBoss(t,e,i),this.updateCocoon(t,e),this.updateProjectiles(t,i),this.updateNezuko(t,e,i);const n=this.stage==="dawn_complete";this.zone=Ft(this.playerPos.z,n),n&&(this.subtitle||this.subtitleQueue.length>0)&&this.clearSubtitles(),this.updateDramaticGrade(t);const r=this.demons.some(d=>d.alive)||this.bossAlive||this.cocoonActive;this.audio.tickAtmosphere(t,this.zone,r),this.vfx.update(t,this.playerPos,this.zone),this.syncTransforms(),n&&this.phase==="playing"&&(this.dawnCelebrationTimer+=t,this.dawnCelebrationTimer>=3.2&&(this.clearSubtitles(),this.phase="victory"))}updateDramaticGrade(t){if(this.kurosawaOverride!==null)this.kurosawaGrade=this.kurosawaOverride;else if(this.stage==="dawn_complete"||this.phase==="victory")this.kurosawaTimer=0,this.kurosawaGrade*=Math.exp(-8*t),this.kurosawaGrade<.004&&(this.kurosawaGrade=0);else if(this.kurosawaTimer>0){this.kurosawaTimer=Math.max(0,this.kurosawaTimer-t);const o=this.kurosawaTimer/Math.max(.05,this.kurosawaDuration),i=o>.72?1:Math.pow(o/.72,1.35);this.kurosawaGrade=this.kurosawaPeak*i,this.kurosawaTimer<=0&&(this.kurosawaPeak=0,this.kurosawaGrade=0)}else this.kurosawaGrade=0;if(this.speedLinesOverride!==null){this.speedLinesGrade=this.speedLinesOverride;return}let e=0;this.phase==="playing"&&this.stage!=="dawn_complete"&&(this.attackKind==="dragon_halo"?e=.54:this.dashTimer>0?e=.48:this.attackKind==="water_wheel"||this.attackKind==="hinokami"?e=.4:this.isPlayerSprinting&&this.lastForwardSpeed>7.6&&(e=G.clamp((this.lastForwardSpeed-7.4)/3.4,0,1)*.36),this.bossActive&&this.bossAlive&&this.bossMove==="dash_strike"&&this.bossMoveDur>0&&this.bossMoveAge/this.bossMoveDur>=.3&&(e=Math.max(e,.38))),e=G.clamp(e,0,.55);const s=e>this.speedLinesGrade?11.5:6.8;this.speedLinesGrade+=(e-this.speedLinesGrade)*(1-Math.exp(-s*t)),this.speedLinesGrade<.004&&e===0&&(this.speedLinesGrade=0)}updateSubtitles(t){if(this.subtitle&&(this.subtitle.remaining-=t,this.subtitle.remaining<=0&&(this.subtitle=null)),!this.subtitle&&this.subtitleQueue.length>0){const e=this.subtitleQueue.shift();this.subtitle={speaker:e.speaker,name:e.speaker==="tanjiro"?"Tanjiro Kamado":"Kasugai Crow",text:e.text,remaining:e.duration,duration:e.duration},e.speaker==="crow"&&this.audio.playCrowCaw()}}updatePlayer(t,e,s,o,i){const a=-Math.sin(o),n=-Math.cos(o),r=Math.cos(o),d=-Math.sin(o);let p=0,u=0;s.forward&&(p+=a,u+=n),s.backward&&(p-=a,u-=n),s.right&&(p+=r,u+=d),s.left&&(p-=r,u-=d);const c=Math.hypot(p,u);c>.001&&(p/=c,u/=c),s.parryDashQueued&&(s.parryDashQueued=!1,this.dashTimer<=0&&this.stamina>=10&&(this.stamina-=10,this.attackKind="none",this.bufferedAttack=!1,this.dashTimer=this.dashDuration,this.playerInvuln=.34,this.deflectWindow=.34,c>.1?(this.dashDir.set(p,0,u),this.playerTargetYaw=Math.atan2(p,u)):(this.dashDir.set(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw)).multiplyScalar(.35),this.playerTargetYaw=this.playerYaw),this.fovKick=Math.max(this.fovKick,3.8),this.tanjiro.springs.triggerImpulse(1.9,(Math.random()-.5)*.8),this.audio.playDash(),this.vfx.spawnDashBurst(this.playerPos,this.dashDir),this.vfx.burst(this.tmpA.set(this.playerPos.x,this.playerPos.y+.95,this.playerPos.z),6,{colorA:15464949,colorB:16251899,speedMin:1.5,speedMax:4.5,lifeMax:.24,gravity:0}))),s.abilityQ&&(s.abilityQ=!1,this.tryTriggerAbility("water_wheel",i)),s.abilityE&&(s.abilityE=!1,this.tryTriggerAbility("hinokami",i)),s.abilityR&&(s.abilityR=!1,this.tryTriggerAbility("dragon_halo",i)),s.attackQueued&&(s.attackQueued=!1,this.attackKind==="none"&&this.dashTimer<=0?this.startNextComboHit():this.attackAge>this.attackDuration*.42&&(this.bufferedAttack=!0)),this.comboWindow>0&&(this.comboWindow-=t,this.comboWindow<=0&&(this.comboStep=0));let l=0;if(this.dashTimer>0){this.dashTimer-=t;const k=16.5;this.playerPos.x+=this.dashDir.x*k*t,this.playerPos.z+=this.dashDir.z*k*t;const A=Q(this.playerYaw,this.playerTargetYaw,24,t);this.playerYaw=A.yaw,this.playerYawRate=A.rate,l=k*.85,this.playerMoveBlend+=(0-this.playerMoveBlend)*Math.min(1,t*10)}else if(this.attackKind!=="none"){this.attackAge+=t;const k=Math.min(1,this.attackAge/this.attackDuration),A=Q(this.playerYaw,this.playerTargetYaw,22,t);this.playerYaw=A.yaw,this.playerYawRate=A.rate,this.playerMoveBlend+=(0-this.playerMoveBlend)*Math.min(1,t*12);const T=this.attackKind==="water_wheel"||this.attackKind==="dragon_halo"?12.2:this.attackKind==="hinokami"?5.6:6.4;if(k>=.14&&k<=.44){const w=Math.sin((k-.14)/.3*Math.PI);this.playerPos.x+=Math.sin(this.playerYaw)*T*w*t,this.playerPos.z+=Math.cos(this.playerYaw)*T*w*t,l=T*w}!this.attackDidHit&&k>=.3&&(this.attackDidHit=!0,this.resolvePlayerHit(i,!1)),!this.attackHit2&&k>=.62&&(this.attackKind==="hinokami"||this.attackKind==="dragon_halo"||this.attackKind==="water_wheel")&&(this.attackHit2=!0,this.resolvePlayerHit(i,!0)),this.attackAge>=this.attackDuration&&(this.attackKind="none",this.comboWindow=.68,this.bufferedAttack&&(this.bufferedAttack=!1,this.startNextComboHit()))}else{const k=c>.1&&(s.sprint||!this.parryHeldVisual),A=c>.1?this.parryHeldVisual?.42:s.sprint?1:.88:0,T=A>this.playerMoveBlend?8.5:11;this.playerMoveBlend+=(A-this.playerMoveBlend)*(1-Math.exp(-T*t)),this.playerMoveBlend<.01&&A===0&&(this.playerMoveBlend=0);const m=(this.parryHeldVisual?3.5:k?s.sprint?10.6:9.6:6.2)*Math.min(1,this.playerMoveBlend*1.12);if(this.playerVel.set(p*m,0,u*m),this.playerPos.x+=this.playerVel.x*t,this.playerPos.z+=this.playerVel.z*t,l=m,c>.1){this.playerTargetYaw=Math.atan2(p,u);const g=Q(this.playerYaw,this.playerTargetYaw,14,t);this.playerYaw=g.yaw,this.playerYawRate=g.rate}else{const g=this.getLockedTarget();if(g){this.playerTargetYaw=Math.atan2(g.pos.x-this.playerPos.x,g.pos.z-this.playerPos.z);const M=Q(this.playerYaw,this.playerTargetYaw,11,t);this.playerYaw=M.yaw,this.playerYawRate=M.rate}else this.playerYawRate*=Math.exp(-12*t)}}gt(this.playerPos,this.world.isDomeSealed())&&Math.random()<.25&&this.vfx.burst(this.tmpA.set(this.playerPos.x,this.playerPos.y+1.2,this.playerPos.z),8,{colorA:16719437,colorB:16751018,speedMin:3,speedMax:7,lifeMax:.3}),this.playerPos.y=D(this.playerPos.x,this.playerPos.z),this.lastForwardSpeed=l;const b=this.attackKind!=="none"||this.dashTimer>0?0:this.playerMoveBlend;if(this.isPlayerSprinting=b>.62&&!this.parryHeldVisual&&(s.sprint||l>8.6),this.isPlayerSprinting&&l>8.2&&this.attackKind==="none"&&this.dashTimer<=0){const k=s.sprint?2.6:1.5;this.fovKick<k&&(this.fovKick+=(k-this.fovKick)*Math.min(1,t*6))}const v=this.attackKind==="hinokami"?"sun":this.attackKind==="dragon_halo"?"surge":this.attackKind!=="none"||this.deflectWindow>0?"water":"none";this.stage==="dawn_complete"&&this.phase==="victory"&&(this.playerYaw=.34,this.playerTargetYaw=.34,this.nezukoPos.set(this.playerPos.x+1.25,D(this.playerPos.x+1.25,this.playerPos.z+.45),this.playerPos.z+.45),this.nezukoYaw=-.26),Bt(this.tanjiro,{time:e,dt:t,speed:b,sprinting:b>.52&&!this.parryHeldVisual,airY:0,attackKind:this.attackKind,attackT:this.attackDuration>0?this.attackAge/this.attackDuration:0,attackDuration:this.attackDuration,dashT:this.dashTimer>0?1-this.dashTimer/this.dashDuration:0,dashDuration:this.dashDuration,parrying:this.parryHeldVisual||this.deflectWindow>.08,hurtT:this.hurtT,bladeElement:v,victoryPose:this.stage==="dawn_complete"&&this.phase==="victory",motion:{forwardSpeed:l,lateralSpeed:0,yawRate:this.playerYawRate,wind:this.zone==="courtyard"?1.35:1}}),this.attackKind==="combo1"&&this.attackDuration>0&&this.attackAge/this.attackDuration<.28&&this.tanjiro.bladeTrail.setStyle("silver")}faceNearestEnemy(t=9.5){let s=this.getLockedTarget();if(!s){let o=t;for(const i of this.getLockableTargets()){const a=i.pos.distanceTo(this.playerPos);a<o&&(o=a,s=i)}}s&&(this.playerTargetYaw=Math.atan2(s.pos.x-this.playerPos.x,s.pos.z-this.playerPos.z))}startNextComboHit(){this.faceNearestEnemy(9.5),this.comboStep=this.comboStep%4+1;const t=["combo1","combo2","combo3","combo4"],e=[.36,.36,.46,.58];this.attackKind=t[this.comboStep-1],this.attackDuration=e[this.comboStep-1],this.attackAge=0,this.attackDidHit=!1,this.attackHit2=!1,this.audio.playWaterSlash(this.comboStep);const s=Math.sin(this.playerYaw),o=Math.cos(this.playerYaw),i=this.tmpA.set(this.playerPos.x,this.playerPos.y+1.12,this.playerPos.z);if(this.comboStep===1){const a=this.tmpB.set(this.playerPos.x,this.playerPos.y+.94,this.playerPos.z);this.vfx.spawnSlash({style:"silver",pos:a,yaw:this.playerYaw-Math.PI*.42,pitch:.04,roll:.1,scale:.96,duration:.19,spinSpeed:7.4,shape:"wide",follow:this.tanjiro.root,offset:new S(0,.98,0)}),this.vfx.spawnSlash({style:"water",pos:a,yaw:this.playerYaw-Math.PI*.56,pitch:.06,roll:.14,scale:1.04,duration:.34,spinSpeed:5.6,shape:"wide",follow:this.tanjiro.root,offset:new S(0,.92,0)}),this.vfx.spawnWaterFoamSplashes(a,6,{radius:1.55,heightSpan:.36,speedMin:1.8,speedMax:4,scaleMin:.26,scaleMax:.48})}else if(this.comboStep===2){const a=new S(s*.36,1.38,o*.36),n=this.tmpB.copy(this.playerPos).add(a);this.vfx.spawnSlash({style:"water",pos:n,yaw:this.playerYaw,pitch:-.06,roll:-Math.PI*.43,scale:1.06,duration:.36,spinSpeed:6.8,shape:"arch",follow:this.tanjiro.root,offset:a});const r=this.playerPos.x+s*1.28,d=this.playerPos.z+o*1.28;this.vfx.spawnWaterGroundSplash(this.tmpB.set(r,D(r,d),d),.74,.38)}else if(this.comboStep===3)this.vfx.spawnWhirlpoolVortex(i,this.playerYaw,this.tanjiro.root,{scale:1,duration:.46});else{const a=this.playerPos.x+s*1.24,n=this.playerPos.z+o*1.24,r=D(a,n),d=this.tmpB.set(a,r,n);this.vfx.spawnWaterfallPillar(d,{scale:1.02,duration:.66}),this.vfx.spawnSlash({style:"water",pos:i,yaw:this.playerYaw,pitch:.04,roll:-Math.PI*.48,scale:1.12,duration:.4,spinSpeed:7.2,shape:"arch",follow:this.tanjiro.root,offset:new S(s*.45,1.32,o*.45)}),this.vfx.spawnStarburst(this.tmpB.set(a,r+1.15,n),13433084,1.85,.2)}this.vfx.spawnNeedleSparks(i,this.comboStep===4?10:5,6806005,{speedMin:8,speedMax:16,lengthMin:.36,lengthMax:.85,width:.036,lifeMin:.14,lifeMax:.26,upBias:.9,gravity:-5}),this.vfx.burst(i,this.comboStep===4?14:9,{colorA:3643605,colorB:15269372,speedMin:3,speedMax:7.5,sizeMin:.14,sizeMax:.28,lifeMax:.42,gravity:-7})}tryTriggerAbility(t,e){const s=Ut[t];if(this.cooldowns[t]>0||this.stamina<s.cost||this.attackKind!=="none"&&this.attackAge<this.attackDuration*.35)return;this.stamina-=s.cost,this.cooldowns[t]=s.cooldown,this.faceNearestEnemy(13),this.attackKind=t,this.attackAge=0,this.attackDidHit=!1,this.attackHit2=!1,this.bufferedAttack=!1,this.dashTimer=0,this.playerInvuln=t==="dragon_halo"?.85:.45;const o=new S(this.playerPos.x,this.playerPos.y+1.25,this.playerPos.z);if(t==="water_wheel"){this.attackDuration=.54,this.audio.playWaterSlash(4);const i=new S(Math.sin(this.playerYaw)*.26,1.42,Math.cos(this.playerYaw)*.26),a=this.tmpA.copy(this.playerPos).add(i);this.vfx.spawnWaterWheel(a,this.playerYaw,this.tanjiro.root,i,{scale:.96,duration:.54,spinSpeed:9.8}),this.vfx.spawnStarburst(a,13433084,2.2,.22),this.vfx.spawnNeedleSparks(o,11,6806005,{speedMin:9,speedMax:18,lengthMin:.45,lengthMax:1,width:.04}),this.vfx.spawnGroundRing(this.playerPos,.8,4.9,3643605,.45),this.addCallout("WATER WHEEL!","hit",o,e)}else if(t==="hinokami")this.attackDuration=.66,this.audio.playHinokamiBurst(!1),this.cameraShake=.38,this.post.triggerImpactFlash(.18,16352551),this.vfx.spawnSlash({style:"sun",pos:o,yaw:this.playerYaw-Math.PI*.35,pitch:.24,roll:-.44,scale:1.14,duration:.64,spinSpeed:9.2,shape:"wheel",breakupSmoke:!0,breakupRadius:1.9,follow:this.tanjiro.root,offset:new S(0,1.24,0)}),this.vfx.spawnSlash({style:"sun",pos:o,yaw:this.playerYaw+Math.PI*.55,pitch:-.28,roll:.52,scale:1.02,duration:.58,spinSpeed:-7.8,shape:"wide",breakupSmoke:!0,breakupRadius:1.65,follow:this.tanjiro.root,offset:new S(Math.sin(this.playerYaw)*.32,1.38,Math.cos(this.playerYaw)*.32)}),this.vfx.spawnSlash({style:"sun",pos:o,yaw:this.playerYaw+Math.PI*.92,pitch:.08,roll:-.14,scale:.94,duration:.52,spinSpeed:5.4,shape:"wide",follow:this.tanjiro.root,offset:new S(-Math.sin(this.playerYaw)*.25,1.06,-Math.cos(this.playerYaw)*.25)}),this.vfx.spawnFlameShards(o,9,1.72),this.vfx.spawnStarburst(o,16352551,2.55,.24),this.vfx.spawnNeedleSparks(o,14,16352551,{speedMin:10,speedMax:20,lengthMin:.5,lengthMax:1.12,width:.044}),this.vfx.spawnGroundRing(this.playerPos,.95,6.2,15096088,.54),this.vfx.burst(o,30,{colorA:16352551,colorB:15096088,speedMin:4.5,speedMax:12,upBias:3.8,sizeMin:.16,sizeMax:.34,lifeMax:.78,gravity:-4}),this.addCallout("HINOKAMI KAGURA!","sun",o,e);else{this.attackDuration=.84,this.audio.playHinokamiBurst(!0),this.audio.playWaterSlash(5),this.cameraShake=.62,this.triggerKurosawa(.88,1.32),this.post.triggerImpactFlash(.26,16352551),this.hp=Math.min(this.maxHp,this.hp+18);const i=new S(0,1.32,0);this.vfx.spawnSunDragon(this.tmpA.copy(this.playerPos).add(i),this.playerYaw,this.tanjiro.root,{scale:1.08,duration:.9,spinSpeed:7.2,offset:i}),this.vfx.spawnSlash({style:"sun",pos:o,yaw:this.playerYaw+Math.PI*.25,pitch:-.18,roll:.24,scale:1.28,duration:.84,spinSpeed:9.6,shape:"wheel",breakupSmoke:!0,breakupRadius:2.15,follow:this.tanjiro.root,offset:new S(0,1.18,0)}),this.vfx.spawnStarburst(o,16352551,3.25,.28),this.vfx.spawnNeedleSparks(o,18,16352551,{speedMin:11,speedMax:22,lengthMin:.55,lengthMax:1.25,width:.048}),this.vfx.spawnGroundRing(this.playerPos,1.1,8.2,15096088,.68),this.vfx.burst(o,36,{colorA:13704706,colorB:16352551,speedMin:3.5,speedMax:11.5,upBias:4.8,sizeMin:.18,sizeMax:.4,lifeMin:.65,lifeMax:1.45,gravity:-1.6,spread:2.4}),this.vfx.burst(o,20,{colorA:15096088,colorB:16568881,speedMin:6,speedMax:15,upBias:4.4,sizeMin:.16,sizeMax:.32,lifeMax:.85,gravity:-4.2}),this.addCallout("DRAGON SUN HALO!","sun",o,e)}}resolvePlayerHit(t,e){const s=this.attackKind==="hinokami"||this.attackKind==="dragon_halo",o=this.attackKind==="combo4"||s||this.attackKind==="water_wheel",i=this.attackKind==="dragon_halo"?7.8:this.attackKind==="hinokami"?6.4:this.attackKind==="water_wheel"?4.8:this.attackKind==="combo4"?4.4:3.7,a=this.attackKind==="dragon_halo"?62:this.attackKind==="hinokami"?48:this.attackKind==="water_wheel"?34:this.attackKind==="combo4"?38:22,n=s||this.attackKind==="combo3",r=Math.sin(this.playerYaw),d=Math.cos(this.playerYaw);let p=!1;const u=(c,l=0)=>{const f=c.x-this.playerPos.x,b=c.z-this.playerPos.z,v=Math.hypot(f,b);return v>i+l?!1:n||v<1.8+l?!0:(f*r+b*d)/Math.max(.001,v)>-.15};for(const c of this.demons)!c.alive||!u(c.pos,.7)||(p=!0,this.damageLesserDemon(c,a,s,o,t));if(this.bossActive&&this.bossAlive&&u(this.bossPos,1.5)){p=!0;const c=this.bossStagger>0?1.35:1,l=Math.round(a*c);this.bossHp=Math.max(0,this.bossHp-l),this.bossHitFlash=.16;const f=this.tmpB.set(this.bossPos.x,this.bossPos.y+1.8,this.bossPos.z);this.vfx.burst(f,o?20:11,{colorA:s?16751931:7264504,colorB:16052453,speedMin:4,speedMax:11,sizeMin:.15,sizeMax:.34,lifeMax:.5}),(o||c>1)&&(this.vfx.spawnStarburst(f,s?16758861:9430783,2.25,.2),this.vfx.spawnNeedleSparks(f,8,s?16751931:9430783)),this.addCallout(`${l}`,s?"sun":c>1?"crit":"hit",f,t),this.bossPhase===1&&this.bossHp<=this.bossMaxHp*.55&&this.bossHp>0&&(this.bossPhase=2,this.bossStagger=0,this.audio.playBossRoar(),this.cameraShake=.7,this.vfx.spawnGroundRing(this.bossPos,1.5,14,16717636,.75),this.queueSubtitle("tanjiro","His Blood Demon Art is surging! Concentrate — Hinokami Kagura!",3.6)),this.bossHp<=0&&this.onBossDefeated()}if(this.cocoonActive&&this.cocoonHp>0&&u(this.cocoonPos,2.4)){p=!0;const c=Math.round(a*(s?1.3:1));this.cocoonHp=Math.max(0,this.cocoonHp-c),this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.cocoonHitFlash=.18;const l=this.tmpB.set(this.cocoonPos.x,this.cocoonPos.y+2.4,this.cocoonPos.z);this.vfx.burst(l,o?22:12,{colorA:s?16751931:14693707,colorB:16052453,speedMin:5,speedMax:13,sizeMin:.16,sizeMax:.36,lifeMax:.58}),o&&(this.vfx.spawnStarburst(l,s?16758861:16740997,2.3,.2),this.vfx.spawnNeedleSparks(l,8,s?16751931:14693707)),this.addCallout(`${c}`,s?"sun":"hit",l,t),this.cocoonHp<=0&&this.onCocoonSevered()}p&&(this.comboCount++,this.comboTimer=3.6,this.comboCount>this.stats.maxCombo&&(this.stats.maxCombo=this.comboCount),this.stamina=Math.min(this.maxStamina,this.stamina+(e?4:7)),this.audio.playBladeClash(o),o&&(this.hitStopTimer=s?.072:.048,this.cameraShake=Math.max(this.cameraShake,s?.38:.24),this.fovKick=Math.max(this.fovKick,s?4.2:2.2),this.tanjiro.springs.triggerImpulse(1.4,(Math.random()-.5)*1.2),this.post.triggerImpactFlash(s?.26:.18,s?16762477:12447487)))}damageLesserDemon(t,e,s,o,i){t.hp-=e,t.hitFlash=.18;const a=this.tmpB.set(t.pos.x,t.pos.y+1.1,t.pos.z);this.vfx.burst(a,o?18:10,{colorA:s?16747556:4577535,colorB:16726886,speedMin:3.5,speedMax:9.5,lifeMax:.48}),this.addCallout(`${e}`,s?"sun":"hit",a,i);const n=t.pos.x-this.playerPos.x,r=t.pos.z-this.playerPos.z,d=Math.max(.001,Math.hypot(n,r)),p=o?6.5:3.2;t.vel.set(n/d*p,0,r/d*p),t.state="stagger",t.stateDuration=o?.65:.38,t.stateTimer=t.stateDuration,t.rig.springs.triggerImpulse(o?-2.4:-1.5,(Math.random()-.5)*1.4),t.hp<=0&&(t.alive=!1,t.dissolveTimer=.65,this.stats.demonsSlain++,this.vfx.burst(a,24,{colorA:3872816,colorB:16724058,speedMin:2,speedMax:7,upBias:3.2,lifeMax:.75,gravity:.6}))}getTanjiroBladeClashPos(t){const e=this.tanjiro.skel.bone("WeaponBone")??this.tanjiro.swordPivot;return e&&e!==this.tanjiro.root&&(this.tanjiro.root.updateMatrixWorld(!0),t.set(0,.35,0).applyMatrix4(e.matrixWorld),Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z))?t:t.set(this.playerPos.x,this.playerPos.y+1.25,this.playerPos.z)}applyIncomingStrikeToPlayer(t,e,s,o){if(this.deflectWindow>0||this.parryHeldVisual){this.stats.parries++,this.parryFlash=1,this.stamina=Math.min(this.maxStamina,this.stamina+35),this.playerInvuln=.45,this.hitStopTimer=.085,this.cameraShake=.44,this.fovKick=-3,this.tanjiro.springs.triggerImpulse(-1.6,1.4),this.triggerKurosawa(.55,.28),this.post.triggerImpactFlash(.4,16771228),this.audio.playPerfectParry();const p=this.getTanjiroBladeClashPos(this.tmpA);this.vfx.spawnParryBurst(p),this.addCallout("PERFECT PARRY!","parry",p,s),o==null||o();return}if(this.playerInvuln>0)return;this.hp=Math.max(0,this.hp-t),this.stats.damageTaken+=t,this.hurtT=1,this.playerInvuln=.72,this.cameraShake=.52,this.tanjiro.springs.triggerImpulse(-2.6,(Math.random()-.5)*1.8),this.post.triggerImpactFlash(.65,16720452),this.audio.playBladeClash(!0);const i=this.playerPos.x-e.x,a=this.playerPos.z-e.z,n=Math.max(.001,Math.hypot(i,a)),r=i/n,d=a/n;this.vfx.spawnDustScuff(this.playerPos,this.tmpB.set(-r,0,-d),4,.55),this.vfx.spawnNeedleSparks(this.tmpA.set(this.playerPos.x,this.playerPos.y+1.15,this.playerPos.z),5,16739202,{speedMin:5,speedMax:11,lengthMin:.25,lengthMax:.52,width:.03,lifeMin:.12,lifeMax:.22}),this.playerPos.x+=r*1.4,this.playerPos.z+=d*1.4,this.hp<=0&&this.phase==="playing"&&(this.phase="defeat",this.queueSubtitle("tanjiro","Not yet... I cannot fall before sunrise...",3.2))}spawnDemon(t,e,s){const o=we(this.tex,s,this.assets),i=D(t,e);o.root.position.set(t,i,e),this.scene.add(o.root);const a=s==="stalker"?115:75;this.demons.push({id:`demon_${this.nextDemonId++}`,rig:o,pos:new S(t,i,e),vel:new S,yaw:0,yawRate:0,smoothSpeed:0,hp:a,maxHp:a,alive:!0,state:"chase",stateTimer:0,stateDuration:.4,attackCooldown:.6+Math.random()*.8,hasHitPlayer:!1,hitFlash:0,dissolveTimer:0,variant:s})}checkEncounterTriggers(){const t=this.playerPos.z,e=this.demons.filter(s=>s.alive).length;!this.spawnedWaves.has("wisteria")&&t<=-8&&(this.spawnedWaves.add("wisteria"),this.spawnDemon(-2.6,-24,"crawler"),this.spawnDemon(2.6,-25,"crawler"),this.spawnDemon(0,-30,"stalker"),this.audio.playTaiko(.85,.9),this.queueSubtitle("tanjiro","Demons under the wisteria! Total Concentration — Water Breathing!",3.4)),this.stage==="wisteria_ambush"&&this.spawnedWaves.has("wisteria")&&e===0&&(this.stage="forest_trail",this.queueSubtitle("crow","CAW! WELL DONE! CROSS THE CEDAR FOREST AND RAVINE BRIDGE!",3.6)),!this.spawnedWaves.has("forest1")&&t<=-54&&(this.spawnedWaves.add("forest1"),this.spawnDemon(-3.2,-68,"crawler"),this.spawnDemon(3.2,-70,"stalker"),this.audio.playTaiko(.75,.95)),!this.spawnedWaves.has("forest2")&&t<=-93&&(this.spawnedWaves.add("forest2"),this.spawnDemon(-2.5,-106,"crawler"),this.spawnDemon(2.5,-108,"crawler"),this.spawnDemon(0,-112,"stalker"),this.queueSubtitle("tanjiro","Watch the bridge exit, Nezuko — more shadow demons ahead!",3.2)),this.stage==="forest_trail"&&this.spawnedWaves.has("forest2")&&e===0&&(this.stage="village_purge"),!this.spawnedWaves.has("village")&&t<=-122&&(this.spawnedWaves.add("village"),this.stage="village_purge",this.spawnDemon(-4.8,-138,"stalker"),this.spawnDemon(4.8,-140,"stalker"),this.spawnDemon(-2.5,-148,"crawler"),this.spawnDemon(2.5,-150,"crawler"),this.audio.playTaiko(.85,.85),this.queueSubtitle("tanjiro","Glowing Blood Demon Art veins cracking the earth... The shrine courtyard is right ahead!",3.8)),!this.bossActive&&this.stage!=="cocoon_finale"&&this.stage!=="dawn_complete"&&t<=-176&&this.startBossEncounter()}startBossEncounter(){this.stage="boss_fight",this.bossActive=!0,this.bossAlive=!0,this.bossHp=this.bossMaxHp,this.bossDelayedHp=this.bossMaxHp,this.bossPhase=1,this.bossPos.set(0,3.2,x.COURTYARD_CENTER_Z-9),this.bossYaw=0,this.bossMove="none",this.bossAttackCd=1.4,this.bossRig.root.visible=!0,this.lockedTargetId="boss",this.audio.playBossRoar(),this.cameraShake=.55,this.vfx.spawnGroundRing(this.bossPos,1,12,14693707,.7),this.clearSubtitles(),this.queueSubtitle("crow","CAW!! TWELVE KIZUKI DEMON DETECTED! SLAY THE DEMON MOON!",4),this.queueSubtitle("tanjiro","I will sever your cursed threads and bring the dawn!",3.6)}onBossDefeated(){this.bossAlive=!1,this.bossActive=!1,this.bossRig.root.visible=!1,this.stats.demonsSlain++,this.hitStopTimer=.11,this.cameraShake=.78,this.post.triggerImpactFlash(.52,16734830),this.audio.playHinokamiBurst(!0),this.vfx.burst(new S(this.bossPos.x,this.bossPos.y+1.8,this.bossPos.z),55,{colorA:16719437,colorB:2229258,speedMin:4,speedMax:14,upBias:4.5,lifeMax:1}),this.startCocoonFinale()}startCocoonFinale(){this.stage="cocoon_finale",this.bossActive=!1,this.bossAlive=!1,this.bossRig.root.visible=!1,this.cocoonActive=!0,this.cocoonHp=this.cocoonMaxHp,this.cocoonDelayedHp=this.cocoonMaxHp,this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.portalSpawnTimer=1.4,this.cocoonRig.root.visible=!0;for(const t of this.cocoonRig.portals)t.group.visible=!0;this.lockedTargetId="cocoon",this.world.setThreadDome("active"),this.audio.playBossRoar(),this.vfx.spawnGroundRing(this.cocoonPos,1.5,22,14693707,.9),this.clearSubtitles(),this.queueSubtitle("crow","CAW! CRIMSON THREADS SEAL THE COURTYARD! SEVER THE BLOOD ART COCOON BEFORE IT REGENERATES!",4.6),this.queueSubtitle("tanjiro","Nezuko, burn through the portals! I will split that cocoon with Hinokami Kagura!",3.8)}onCocoonSevered(){this.cocoonActive=!1,this.cocoonRig.root.visible=!1;for(const e of this.cocoonRig.portals)e.group.visible=!1;this.lockedTargetId=null,this.world.setThreadDome("shatter"),this.stage="dawn_complete",this.zone="dawn",this.dawnCelebrationTimer=0,this.clearSubtitles();for(const e of this.demons)e.alive&&(e.alive=!1,e.dissolveTimer=.6,this.vfx.burst(new S(e.pos.x,e.pos.y+1,e.pos.z),16,{colorA:16765560,colorB:16732754,speedMin:2,speedMax:7,upBias:4}));this.hitStopTimer=.14,this.cameraShake=.75,this.post.triggerImpactFlash(.46,16771248),this.audio.playHinokamiBurst(!0),this.audio.playDawnVictory();const t=new S(this.cocoonPos.x,this.cocoonPos.y+2.6,this.cocoonPos.z);this.vfx.spawnStarburst(t,16765774,4.4,.36),this.vfx.spawnSlash({style:"sun",pos:t,yaw:this.playerYaw,scale:1.85,duration:.9,spinSpeed:8.5,shape:"wheel"}),this.vfx.spawnGroundRing(this.cocoonPos,2,22,15910509,1.05),this.vfx.spawnNeedleSparks(t,22,16765774,{speedMin:12,speedMax:24,lengthMin:.7,lengthMax:1.5,width:.055,lifeMax:.48}),this.vfx.burst(t,72,{colorA:16176002,colorB:14693707,speedMin:6,speedMax:18,upBias:5.5,sizeMin:.18,sizeMax:.42,lifeMax:1.25,gravity:-5.5})}updateDemons(t,e,s){for(let o=this.demons.length-1;o>=0;o--){const i=this.demons[o];if(!i.alive){i.dissolveTimer-=t;const u=Math.max(.01,i.dissolveTimer/.65);i.rig.root.scale.setScalar(u*(i.variant==="stalker"?1.18:.98)),i.pos.y+=t*.8,i.rig.root.position.copy(i.pos),i.dissolveTimer<=0&&(this.scene.remove(i.rig.root),this.demons.splice(o,1));continue}i.hitFlash=Math.max(0,i.hitFlash-t);for(const u of i.rig.flashMats)u.emissive.setHex(i.hitFlash>0?13952757:0),u.emissiveIntensity=i.hitFlash>0?.62:0;const a=this.playerPos.x-i.pos.x,n=this.playerPos.z-i.pos.z,r=Math.hypot(a,n);i.attackCooldown=Math.max(0,i.attackCooldown-t),i.pos.x+=i.vel.x*t,i.pos.z+=i.vel.z*t,i.vel.multiplyScalar(Math.pow(.84,t*60));let d=0;if(i.state==="stagger")i.stateTimer-=t,i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*10),i.yawRate*=Math.exp(-10*t),i.stateTimer<=0&&(i.state="chase");else if(i.state==="windup"){i.stateTimer-=t;const u=Q(i.yaw,Math.atan2(a,n),12,t);if(i.yaw=u.yaw,i.yawRate=u.rate,i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*10),i.stateTimer<=0){i.state="attack",i.stateDuration=.38,i.stateTimer=i.stateDuration,i.hasHitPlayer=!1;const c=Math.max(.001,r);i.vel.set(a/c*9.5,0,n/c*9.5),i.rig.springs.triggerImpulse(1.8,0),this.vfx.spawnSlash({style:"crimson",pos:new S(i.pos.x,i.pos.y+1,i.pos.z),yaw:i.yaw-Math.PI*.5,scale:.72,duration:.25,spinSpeed:6,shape:"wide"})}}else if(i.state==="attack")i.stateTimer-=t,d=Math.hypot(i.vel.x,i.vel.z),i.yawRate*=Math.exp(-10*t),!i.hasHitPlayer&&r<2.65&&(i.hasHitPlayer=!0,this.applyIncomingStrikeToPlayer(i.variant==="stalker"?14:10,i.pos,s,()=>{i.state="stagger",i.stateDuration=1.1,i.stateTimer=i.stateDuration,i.vel.set(-Math.sin(i.yaw)*7,0,-Math.cos(i.yaw)*7),i.rig.springs.triggerImpulse(-2.6,1.5)})),i.stateTimer<=0&&(i.state="chase",i.attackCooldown=1.15+Math.random()*.7);else if(r<28){const u=Q(i.yaw,Math.atan2(a,n),11,t);if(i.yaw=u.yaw,i.yawRate=u.rate,r>2.35){const c=i.variant==="stalker"?6.6:5.4;i.pos.x+=a/r*c*t,i.pos.z+=n/r*c*t,d=c,i.smoothSpeed+=(1-i.smoothSpeed)*Math.min(1,t*8)}else i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*10),i.attackCooldown<=0&&(i.state="windup",i.stateDuration=.44,i.stateTimer=i.stateDuration,this.vfx.spawnGroundRing(i.pos,.4,2.3,16722e3,.38))}else i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*8),i.yawRate*=Math.exp(-10*t);const p=i.state==="windup"||i.state==="attack"||i.state==="stagger"?1-Math.max(0,i.stateTimer)/Math.max(.05,i.stateDuration):void 0;be(i.rig,{time:e,dt:t,phaseOffset:Number(i.id.split("_")[1]||0),state:i.state,stateT:p,stateDuration:i.stateDuration,moveSpeed:i.smoothSpeed,motion:{forwardSpeed:d,yawRate:i.yawRate,wind:1.15}}),gt(i.pos,this.world.isDomeSealed(),.7),i.pos.y=D(i.pos.x,i.pos.z),i.rig.root.position.copy(i.pos),i.rig.root.rotation.y=i.yaw}}updateBoss(t,e,s){if(!this.bossActive||!this.bossAlive)return;this.bossHitFlash=Math.max(0,this.bossHitFlash-t);for(const c of this.bossRig.flashMats)c.emissive.setHex(this.bossHitFlash>0?16765144:this.bossPhase===2?3671309:0),c.emissiveIntensity=this.bossHitFlash>0?.9:this.bossPhase===2?.45:0;const o=this.bossRig.enrageAura.material;o.opacity=this.bossPhase===2?.65+Math.sin(e*9)*.25:0,this.bossRig.enrageAura.rotation.z=e*2.4;const i=this.playerPos.x-this.bossPos.x,a=this.playerPos.z-this.bossPos.z,n=Math.hypot(i,a),r=this.bossPhase===2?1.28:1;if(this.bossStagger>0){this.bossStagger-=t,this.bossMoveBlend+=(0-this.bossMoveBlend)*Math.min(1,t*8),Wt(this.bossRig,{time:e,dt:t,moving:!1,moveSpeed:0,staggered:!0,move:"none",moveT:0,motion:{forwardSpeed:0,yawRate:0,wind:1.4}}),this.bossRig.root.position.copy(this.bossPos);return}let d=0,p=0;const u=this.bossMove==="none"&&n>4.2;if(this.bossMove==="none"){const c=Q(this.bossYaw,Math.atan2(i,a),8.5,t);if(this.bossYaw=c.yaw,this.bossYawRate=c.rate,this.bossAttackCd-=t*r,n>4.2){const l=5.4*r;this.bossPos.x+=i/n*l*t,this.bossPos.z+=a/n*l*t,p=l,this.bossMoveBlend+=(1-this.bossMoveBlend)*Math.min(1,t*6)}else this.bossMoveBlend+=(0-this.bossMoveBlend)*Math.min(1,t*8);this.bossAttackCd<=0&&this.chooseNextBossMove(n)}else{this.bossMoveAge+=t*r;const c=Math.min(1,this.bossMoveAge/this.bossMoveDur);if(d=c,this.bossMoveBlend+=(0-this.bossMoveBlend)*Math.min(1,t*10),this.bossMove==="cleave")if(c<.45){const l=Q(this.bossYaw,Math.atan2(i,a),9.5,t);this.bossYaw=l.yaw,this.bossYawRate=l.rate}else{this.bossYawRate*=Math.exp(-10*t);const l=(c-.45)/.55;!this.bossMoveHit&&l>=.12&&(this.bossMoveHit=!0,this.audio.playWaterSlash(3),this.vfx.spawnSlash({style:"crimson",pos:new S(this.bossPos.x,this.bossPos.y+1.6,this.bossPos.z),yaw:this.bossYaw-Math.PI*.5,scale:1.06,duration:.4,spinSpeed:5.5,shape:"boss"}),this.vfx.spawnNeedleSparks(new S(this.bossPos.x,this.bossPos.y+1.6,this.bossPos.z),8,14693707),n<5.9&&this.applyIncomingStrikeToPlayer(18,this.bossPos,s,()=>{this.bossStagger=1.65,this.bossMove="none",this.bossRig.springs.triggerImpulse(-2.4,1.4)}))}else if(this.bossMove==="dash_strike"){if(c<.32){const l=Q(this.bossYaw,Math.atan2(i,a),11,t);this.bossYaw=l.yaw,this.bossYawRate=l.rate}else if(c<.72){this.bossYawRate*=Math.exp(-10*t);const l=21*r;p=l*.85,this.bossPos.x+=Math.sin(this.bossYaw)*l*t,this.bossPos.z+=Math.cos(this.bossYaw)*l*t,!this.bossMoveHit&&n<4.5&&(this.bossMoveHit=!0,this.vfx.spawnSlash({style:"crimson",pos:new S(this.bossPos.x,this.bossPos.y+1.5,this.bossPos.z),yaw:this.bossYaw-Math.PI*.5,pitch:-.28,scale:.98,duration:.34,spinSpeed:-7,shape:"boss"}),this.vfx.spawnNeedleSparks(new S(this.bossPos.x,this.bossPos.y+1.5,this.bossPos.z),8,14693707),this.applyIncomingStrikeToPlayer(16,this.bossPos,s,()=>{this.bossStagger=1.75,this.bossMove="none",this.bossRig.springs.triggerImpulse(-2.4,1.4)}))}}else if(this.bossMove==="shockwave")this.bossYawRate*=Math.exp(-10*t),c>=.5&&!this.bossMoveHit&&(this.bossMoveHit=!0,this.cameraShake=.65,this.fovKick=Math.max(this.fovKick,3.2),this.audio.playBossRoar(),this.vfx.spawnGroundRing(this.bossPos,1.2,9.5,16717636,.6),this.vfx.burst(new S(this.bossPos.x,this.bossPos.y+.6,this.bossPos.z),36,{colorA:16717636,colorB:16744512,speedMin:5,speedMax:14,upBias:4.5}),n<8.4&&this.applyIncomingStrikeToPlayer(20,this.bossPos,s));else if(this.bossMove==="blood_waves"){const l=Q(this.bossYaw,Math.atan2(i,a),9.5,t);if(this.bossYaw=l.yaw,this.bossYawRate=l.rate,!this.bossMoveHit&&c>=.46){this.bossMoveHit=!0,this.audio.playBossRoar();const f=this.bossPhase===2?[-.36,0,.36]:[0];for(const b of f)this.spawnBloodWaveProjectile(this.bossYaw+b)}}this.bossMoveAge>=this.bossMoveDur&&(this.bossMove="none",this.bossAttackCd=this.bossPhase===2?.85:1.35)}Wt(this.bossRig,{time:e,dt:t,moving:u,moveSpeed:this.bossMoveBlend,staggered:!1,move:this.bossMove,moveT:d,moveDuration:this.bossMoveDur>0?this.bossMoveDur/r:void 0,motion:{forwardSpeed:p,yawRate:this.bossYawRate,wind:this.bossPhase===2?1.8:1.3}}),gt(this.bossPos,!0,1.8),this.bossPos.y=3.2,this.bossRig.root.position.copy(this.bossPos),this.bossRig.root.rotation.y=this.bossYaw}chooseNextBossMove(t){const e=this.bossPhase===2?["dash_strike","cleave","blood_waves","shockwave"]:["cleave","dash_strike","shockwave"],s=t>10?"dash_strike":e[this.bossMoveCycle++%e.length];this.bossMove=s,this.bossMoveAge=0,this.bossMoveHit=!1,s==="cleave"?(this.bossMoveDur=1.05,this.vfx.spawnGroundRing(this.bossPos,1,5.8,16719430,.45)):s==="dash_strike"?(this.bossMoveDur=.95,this.vfx.spawnGroundRing(this.bossPos,.8,3.8,16732754,.32)):s==="shockwave"?(this.bossMoveDur=1.18,this.vfx.spawnGroundRing(this.bossPos,1.5,8.6,16717636,.56)):(this.bossMoveDur=.95,this.vfx.spawnGroundRing(this.bossPos,1,4.5,16722006,.4))}spawnBloodWaveProjectile(t){const e=new K({color:16717636,transparent:!0,opacity:.95,blending:J,side:ut}),s=new N(new kt(1.45,.16,6,16,Math.PI*.85),e);s.rotation.x=Math.PI*.5,s.rotation.z=-t+Math.PI*.1;const o=new S(this.bossPos.x+Math.sin(t)*2.2,this.bossPos.y+1.25,this.bossPos.z+Math.cos(t)*2.2);s.position.copy(o),this.scene.add(s),this.projectiles.push({mesh:s,pos:o,vel:new S(Math.sin(t)*16.5,0,Math.cos(t)*16.5),age:0,life:2.2,hit:!1})}updateProjectiles(t,e){for(let s=this.projectiles.length-1;s>=0;s--){const o=this.projectiles[s];o.age+=t,o.pos.addScaledVector(o.vel,t),o.mesh.position.copy(o.pos);const i=Math.hypot(o.pos.x-this.playerPos.x,o.pos.z-this.playerPos.z);!o.hit&&i<2.15&&(o.hit=!0,this.applyIncomingStrikeToPlayer(14,o.pos,e)),(o.age>=o.life||o.hit)&&(this.scene.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.projectiles.splice(s,1))}}updateCocoon(t,e){if(!this.cocoonActive)return;this.cocoonTimeSinceHit+=t,this.cocoonHitFlash=Math.max(0,this.cocoonHitFlash-t),this.cocoonTimeSinceHit>2.4&&this.cocoonHp<this.cocoonMaxHp?(this.cocoonRegenerating=!0,this.cocoonHp=Math.min(this.cocoonMaxHp,this.cocoonHp+16*t)):this.cocoonRegenerating=!1;const s=this.cocoonRegenerating?8.8:4.6,o=.5+.5*Math.sin(e*s),i=1+(o-.5)*.085;this.cocoonRig.shell.scale.set(i,2-i*.98,i),this.cocoonRig.shellMat.emissive.setHex(this.cocoonHitFlash>0?16761548:6031898),this.cocoonRig.shellMat.emissiveIntensity=this.cocoonHitFlash>0?.82:this.cocoonRegenerating?.68:.32+o*.22,this.cocoonRig.veinMat&&(this.cocoonRig.veinMat.uniforms.uTime.value=e,this.cocoonRig.veinMat.uniforms.uPulse.value=this.cocoonHitFlash>0?1:this.cocoonRegenerating?.85:o*.45);for(let r=0;r<this.cocoonRig.tendrils.length;r++)this.cocoonRig.tendrils[r].rotation.z=Math.sin(e*2.6+r*1.05)*.055,this.cocoonRig.tendrils[r].rotation.y=Math.cos(e*1.4+r*.8)*.08;const a=this.cocoonRegenerating?.8:o*.4;if(this.cocoonRig.portalMats)for(const r of this.cocoonRig.portalMats)r.uniforms.uTime.value=e,r.uniforms.uPulse&&(r.uniforms.uPulse.value=a);for(let r=0;r<this.cocoonRig.portals.length;r++){const d=this.cocoonRig.portals[r];d.ring.rotation.z=e*(r%2===0?.65:-.65);const p=.96+Math.sin(e*3.8+r)*.045;d.ring.scale.setScalar(p)}this.portalSpawnTimer-=t;const n=this.demons.filter(r=>r.alive).length;if(this.portalSpawnTimer<=0&&n<4){this.portalSpawnTimer=6.2;const r=this.cocoonRig.portals[Math.floor(Math.random()*this.cocoonRig.portals.length)],d=this.cocoonPos.x+r.pos.x,p=this.cocoonPos.z+r.pos.z;this.spawnDemon(d,p,Math.random()>.6?"stalker":"crawler"),this.vfx.burst(new S(d,3.6,p),18,{colorA:1704974,colorB:16719437,speedMin:2,speedMax:7,upBias:3.5})}}updateNezuko(t,e,s){this.nezukoCooldown=Math.max(0,this.nezukoCooldown-t),this.nezukoDodgeCd=Math.max(0,this.nezukoDodgeCd-t);const o=this.getLockableTargets();let i=null,a=17.5;for(const u of o){const c=u.pos.distanceTo(this.playerPos);c<a&&(a=c,i=u)}if(this.nezukoTargetId=i?i.id:null,this.nezukoAttackKind==="none"&&this.nezukoDodgeTimer<=0&&this.nezukoDodgeCd<=0){let u=0,c=0,l=!1;for(const f of this.demons)if(!(!f.alive||f.state!=="windup"&&f.state!=="attack")&&Math.hypot(f.pos.x-this.nezukoPos.x,f.pos.z-this.nezukoPos.z)<3.4){u=f.pos.x,c=f.pos.z,l=!0;break}if(!l&&this.bossAlive&&(this.bossMove==="cleave"||this.bossMove==="dash_strike"||this.bossMove==="shockwave")&&Math.hypot(this.bossPos.x-this.nezukoPos.x,this.bossPos.z-this.nezukoPos.z)<5.2&&(u=this.bossPos.x,c=this.bossPos.z,l=!0),l){const f=this.nezukoPos.x-u,b=this.nezukoPos.z-c,v=Math.max(1e-4,Math.hypot(f,b)),k=Math.sin(e*7.3)>=0?1:-1,A=f/v*.68+-b/v*.73*k,T=b/v*.68+f/v*.73*k,w=Math.max(1e-4,Math.hypot(A,T));this.nezukoDodgeDir.set(A/w,T/w),this.nezukoDodgeTimer=this.nezukoDodgeDur,this.nezukoDodgeCd=2.8,this.nezukoYaw=Math.atan2(this.nezukoDodgeDir.x,this.nezukoDodgeDir.y),this.nezukoYawRate=k*9.5,this.nezuko.springs.triggerImpulse(1.9,.35),this.nezuko.vfx.startDodge(this.nezukoPos,this.nezukoDodgeDir.x,this.nezukoDodgeDir.y)}}let n=0,r=0;const d=this.nezukoDodgeTimer>0,p=d?Math.min(1,Math.max(0,1-this.nezukoDodgeTimer/this.nezukoDodgeDur)):0;if(d){this.nezukoDodgeTimer=Math.max(0,this.nezukoDodgeTimer-t);const c=11.4*(p<.42?1:Math.max(0,1-(p-.42)/.36));this.nezukoPos.x+=this.nezukoDodgeDir.x*c*t,this.nezukoPos.z+=this.nezukoDodgeDir.y*c*t,this.nezukoYawRate*=Math.exp(-10*t),r=c}else if(this.nezukoAttackKind!=="none"){this.nezukoAttackAge+=t;const u=Math.min(1,this.nezukoAttackAge/this.nezukoAttackDur);this.nezukoYawRate*=Math.exp(-10*t),!this.nezukoDidHit&&u>=.42&&i&&(this.nezukoDidHit=!0,this.executeNezukoHit(i,this.nezukoAttackKind,s)),this.nezukoAttackAge>=this.nezukoAttackDur&&(this.nezukoAttackKind="none",this.nezukoCooldown=1.15)}else if(i){const u=i.pos.x-this.nezukoPos.x,c=i.pos.z-this.nezukoPos.z,l=Math.hypot(u,c),f=Q(this.nezukoYaw,Math.atan2(u,c),15,t);this.nezukoYaw=f.yaw,this.nezukoYawRate=f.rate;const b=i.id==="cocoon"?4.4:2.5;if(l>b)this.nezukoPos.x+=u/l*10.6*t,this.nezukoPos.z+=c/l*10.6*t,n=1,r=10.6;else if(this.nezukoCooldown<=0){const v=i.id==="cocoon"||Math.random()>.45;this.nezukoAttackKind=v?"blood_burst":"kick",this.nezukoAttackDur=v?.82:.68,this.nezukoAttackAge=0,this.nezukoDidHit=!1,this.nezuko.springs.triggerImpulse(1.6,v?0:1.4),this.audio.playExplodingBlood(),v?this.nezuko.vfx.startBloodBurst():this.nezuko.vfx.startKick()}}else{const u=this.playerPos.x+Math.cos(this.playerYaw)*1.75-Math.sin(this.playerYaw)*1.35,c=this.playerPos.z-Math.sin(this.playerYaw)*1.75-Math.cos(this.playerYaw)*1.35,l=u-this.nezukoPos.x,f=c-this.nezukoPos.z,b=Math.hypot(l,f);if(b>15)this.nezukoPos.set(u,D(u,c),c),this.nezuko.kickTrail.reset(),this.nezuko.handTrailL.reset(),this.nezuko.handTrailR.reset(),this.nezuko.vfx.reset();else if(b>.65){const v=Math.min(11.2,4.5+b*1.8);this.nezukoPos.x+=l/b*v*t,this.nezukoPos.z+=f/b*v*t;const k=Q(this.nezukoYaw,Math.atan2(l,f),13,t);this.nezukoYaw=k.yaw,this.nezukoYawRate=k.rate,n=Math.min(1,b/2.2),r=v}else{const v=Q(this.nezukoYaw,this.playerYaw,9,t);this.nezukoYaw=v.yaw,this.nezukoYawRate=v.rate}}this.nezukoMoveBlend+=(n-this.nezukoMoveBlend)*Math.min(1,t*10),gt(this.nezukoPos,this.world.isDomeSealed(),.6),this.nezukoPos.y=D(this.nezukoPos.x,this.nezukoPos.z),this.nezuko.root.position.copy(this.nezukoPos),this.nezuko.root.rotation.y=this.nezukoYaw,Gt(this.nezuko,{time:e,dt:t,speed:this.nezukoMoveBlend,attackKind:this.nezukoAttackKind,attackT:this.nezukoAttackDur>0?this.nezukoAttackAge/this.nezukoAttackDur:0,attackDuration:this.nezukoAttackDur,airY:0,dodge:d,dodgeT:p,motion:{forwardSpeed:r,yawRate:this.nezukoYawRate,wind:1.15}})}executeNezukoHit(t,e,s){const o=e==="blood_burst"?24:18,i=new S(t.pos.x,t.pos.y+t.heightOffset,t.pos.z);if(e==="kick"&&this.nezuko.vfx.triggerKickImpact(i),this.vfx.burst(i,e==="blood_burst"?14:10,{colorA:16722824,colorB:e==="blood_burst"?16749087:16765002,speedMin:4,speedMax:10.5,upBias:3.2,sizeMin:.24,sizeMax:.62,lifeMax:.52,gravity:-4}),e==="blood_burst"&&this.vfx.spawnGroundRing(t.pos,.8,4.2,16722824,.44),t.id==="boss"&&this.bossAlive)this.bossHp=Math.max(0,this.bossHp-o),this.bossHitFlash=.14,this.bossHp<=0&&this.onBossDefeated();else if(t.id==="cocoon"&&this.cocoonActive)this.cocoonHp=Math.max(0,this.cocoonHp-o),this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.cocoonHitFlash=.14,this.cocoonHp<=0&&this.onCocoonSevered();else{const a=this.demons.find(n=>n.id===t.id&&n.alive);a&&this.damageLesserDemon(a,o,!1,e==="blood_burst",s)}}syncTransforms(){this.tanjiro.root.position.copy(this.playerPos),this.tanjiro.root.rotation.y=this.playerYaw,this.nezuko.root.position.copy(this.nezukoPos),this.nezuko.root.rotation.y=this.nezukoYaw;for(const t of this.tanjiro.hitFlashMats)t.emissive.setHex(this.hurtT>.3?16720452:this.parryFlash>.2?16770184:0),t.emissiveIntensity=this.hurtT>.3?.65:this.parryFlash>.2?.55:0}getAbilityHudStates(){return["water_wheel","hinokami","dragon_halo"].map(t=>{const e=Ut[t],s=this.cooldowns[t];return{id:t,key:e.key,label:e.label,sublabel:e.sublabel,cooldown:s,maxCooldown:e.cooldown,staminaCost:e.cost,ready:s<=0&&this.stamina>=e.cost,style:e.style}})}getBossHudState(){return this.bossActive&&this.bossAlive?{visible:!0,title:"KUROTSUKI",subtitle:this.bossPhase===2?"LOWER MOON DEMON — BLOOD ART AWAKENED":"TWELVE KIZUKI — LOWER MOON DEMON",hp:this.bossHp,maxHp:this.bossMaxHp,delayedHp:this.bossDelayedHp,phase:this.bossPhase,isCocoon:!1,regenerating:!1}:this.cocoonActive?{visible:!0,title:"BLOOD DEMON ART COCOON",subtitle:this.cocoonRegenerating?"REGENERATING — SEVER IT BEFORE IT HEALS!":"COURTYARD SEALED BY CRIMSON THREADS",hp:this.cocoonHp,maxHp:this.cocoonMaxHp,delayedHp:this.cocoonDelayedHp,phase:2,isCocoon:!0,regenerating:this.cocoonRegenerating}:{visible:!1,title:"",subtitle:"",hp:0,maxHp:1,delayedHp:0,phase:1,isCocoon:!1,regenerating:!1}}getObjectiveHud(){switch(this.stage){case"wisteria_ambush":return{title:"Traverse the Wisteria Trail",sub:"Defeat feral demons along the lantern path",done:!1};case"forest_trail":return{title:"Cross the Misty Cedar Ravine",sub:"Fight across the wooden bridge toward the village",done:!1};case"village_purge":return{title:"Ascend to the Ruined Shrine",sub:"Follow the glowing crimson veins north",done:!1};case"boss_fight":return{title:"Slay the Demon Moon",sub:"Deflect Blood Demon Art strikes & unleash Hinokami Kagura",done:!1};case"cocoon_finale":return{title:"Sever the Blood Art Cocoon",sub:"Destroy the pulsing cocoon before it regenerates",done:!1};case"dawn_complete":return{title:"Dawn Breaks Over Mt. Kurotsuki",sub:"The Demon Moon and its cocoon are vanquished",done:!0}}}getCorruptionIntensity(){return this.stage==="dawn_complete"?0:this.cocoonActive?1:this.bossActive?this.bossPhase===2?.95:.72:this.zone==="village"?.55:.15}getDebugSummary(){var t;return{phase:this.phase,stage:this.stage,zone:this.zone,playerPos:{x:+this.playerPos.x.toFixed(2),y:+this.playerPos.y.toFixed(2),z:+this.playerPos.z.toFixed(2)},nezukoPos:{x:+this.nezukoPos.x.toFixed(2),y:+this.nezukoPos.y.toFixed(2),z:+this.nezukoPos.z.toFixed(2)},nezukoTarget:this.nezukoTargetId,hp:Math.round(this.hp),stamina:Math.round(this.stamina),aliveDemons:this.demons.filter(e=>e.alive).length,bossHp:Math.round(this.bossHp),bossPhase:this.bossPhase,cocoonHp:Math.round(this.cocoonHp),domeSealed:this.world.isDomeSealed(),kurosawa:+this.kurosawaGrade.toFixed(2),speedLines:+this.speedLinesGrade.toFixed(2),subtitle:((t=this.subtitle)==null?void 0:t.text)??null}}debugDamageBossOrCocoon(t){this.bossActive&&this.bossAlive?(this.bossHp=Math.max(0,this.bossHp-t),this.bossPhase===1&&this.bossHp<=this.bossMaxHp*.55&&this.bossHp>0&&(this.bossPhase=2),this.bossHp<=0&&this.onBossDefeated()):this.cocoonActive&&this.cocoonHp>0&&(this.cocoonHp=Math.max(0,this.cocoonHp-t),this.cocoonHp<=0&&this.onCocoonSevered())}}const Le={uniforms:{tDiffuse:{value:null},uTint:{value:new y(1,1,1)},uVignette:{value:.24},uHitFlash:{value:0},uHitFlashColor:{value:new y(1,.94,.8)},uChromatic:{value:0},uDawnGlow:{value:0},uKurosawa:{value:0},uSpeedLines:{value:0},uTime:{value:0},uAspect:{value:16/9}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec3 uTint;
    uniform float uVignette;
    uniform float uHitFlash;
    uniform vec3 uHitFlashColor;
    uniform float uChromatic;
    uniform float uDawnGlow;
    uniform float uKurosawa;
    uniform float uSpeedLines;
    uniform float uTime;
    uniform float uAspect;
    varying vec2 vUv;

    void main() {
      vec2 center = vUv - 0.5;
      float dist = length(center);

      // Subtle radial chromatic punch during heavy hit-stop / parries
      vec3 col;
      if (uChromatic > 0.0005) {
        vec2 off = center * uChromatic * 0.015;
        vec2 uvR = clamp(vUv + off, vec2(0.001), vec2(0.999));
        vec2 uvB = clamp(vUv - off, vec2(0.001), vec2(0.999));
        col.r = texture2D(tDiffuse, uvR).r;
        col.g = texture2D(tDiffuse, vUv).g;
        col.b = texture2D(tDiffuse, uvB).b;
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      // Clamp linear HDR bounds to keep Metal HalfFloat output clean
      col = clamp(col, vec3(0.0), vec3(10.0));

      // Restrained vibrance lift preserving disciplined cold-vs-warm palette
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float mx = max(col.r, max(col.g, col.b));
      float mn = min(col.r, min(col.g, col.b));
      float sat = (mx - mn) / max(mx, 1e-4);
      col = mix(vec3(luma), col, 1.0 + 0.14 * (1.0 - sat));

      // Zone color tint
      col *= uTint;

      float kuro = clamp(uKurosawa, 0.0, 1.0);
      float gradeLuma = dot(col, vec3(0.2126, 0.7152, 0.0722));

      // Filmic split-tone: cool slate-teal shadows (#16262e) vs warm amber-gold highlights (#f7c97e)
      float shMask = 1.0 - smoothstep(0.015, 0.24, gradeLuma);
      float hiMask = smoothstep(0.28, 1.10, gradeLuma);
      vec3 splitCol = col;
      splitCol *= mix(vec3(1.0), vec3(0.91, 1.01, 1.07), shMask * 0.52);
      float nightBias = 1.0 - clamp(uDawnGlow * 1.4, 0.0, 0.85);
      splitCol += vec3(0.0032, 0.0068, 0.0092) * shMask * nightBias;
      splitCol *= mix(vec3(1.0), vec3(1.05, 1.00, 0.91), hiMask * 0.42);
      col = mix(splitCol, col, kuro);

      // Lush golden-pearl dawn horizon glow (highlight-preserving, never washes out darks)
      if (uDawnGlow > 0.001) {
        float dawnAmt = clamp(uDawnGlow, 0.0, 0.65);
        float aspScale = clamp(uAspect, 0.6, 1.85) * 0.62;
        vec2 sunUv = (vUv - vec2(0.5, 0.70)) * vec2(aspScale, 1.0);
        float sunMask = 1.0 - smoothstep(0.05, 0.62, length(sunUv));
        float skyLift = smoothstep(0.24, 0.88, vUv.y);
        float headRoom = 1.0 / (1.0 + max(0.0, gradeLuma) * 1.40);
        col += vec3(0.105, 0.070, 0.032) * sunMask * (0.30 + 0.70 * skyLift) * dawnAmt * headRoom;
        col *= mix(vec3(1.0), vec3(1.05, 1.00, 0.94), dawnAmt * 0.42 * (0.35 + 0.65 * skyLift));
      }

      // Dramatic Kurosawa monochrome (#202227 shadows, #4f5052 midtones) with selective crimson & amber
      if (kuro > 0.001) {
        float kLuma = dot(col, vec3(0.24, 0.68, 0.08));
        float kTone = pow(max(1e-4, kLuma * 1.06), 1.08);
        vec3 kShadow = vec3(0.014, 0.016, 0.020);
        vec3 mono = kShadow + vec3(kTone) * vec3(0.96, 0.97, 1.00);

        float kMx = max(col.r, max(col.g, col.b));
        float kMn = min(col.r, min(col.g, col.b));
        float kSat = (kMx - kMn) / max(kMx, 1e-4);
        float redDom = (col.r - max(col.g, col.b)) / max(kMx, 1e-4);
        float warmDom = (min(col.r, col.g * 1.45) - col.b) / max(kMx, 1e-4);
        float rOverG = (col.r - col.g) / max(kMx, 1e-4);

        float crimsonKeep =
          smoothstep(0.26, 0.56, redDom) *
          smoothstep(0.44, 0.74, kSat) *
          smoothstep(0.015, 0.09, col.r);
        float amberKeep =
          smoothstep(0.28, 0.62, warmDom) *
          smoothstep(0.56, 0.84, kSat) *
          smoothstep(0.10, 0.34, rOverG) *
          smoothstep(0.12, 0.42, col.r);
        float keepHue = clamp(max(crimsonKeep, amberKeep * 0.72), 0.0, 1.0);

        vec3 vividWarm = mix(vec3(kLuma), col, 1.24) * vec3(1.14, 0.98, 0.92);
        col = mix(col, mix(mono, vividWarm, keepHue), kuro);
      }

      // Subtle radial edge anime/comic sprint-dash speed lines (center stays unobstructed)
      float spd = clamp(uSpeedLines, 0.0, 1.0);
      if (spd > 0.001) {
        float xScale = clamp(uAspect / 1.6, 0.55, 1.35);
        vec2 sc = (vUv - vec2(0.5, 0.50)) * vec2(xScale, 1.0);
        float rDist = length(sc);
        if (rDist > 0.28) {
          float ang = atan(sc.y, sc.x);
          float stepA = floor(uTime * 18.0);
          float stepB = floor(uTime * 12.0);
          float s1 = sin(ang * 34.0 + stepA * 1.7);
          float s2 = sin(ang * 58.0 - stepB * 2.3 + 1.1);
          float s3 = sin(ang * 21.0 + uTime * 7.5);
          float ray = smoothstep(0.60, 0.96, s1 * 0.52 + s2 * 0.34 + s3 * 0.24);
          float thinBase = clamp(0.5 + 0.5 * sin(ang * 92.0 + floor(uTime * 22.0) * 3.1), 0.0, 1.0);
          float thinRay = pow(max(1e-4, thinBase), 10.0);
          float edgeBand = smoothstep(0.30, 0.72, rDist);
          float dashBreak = 0.64 + 0.36 * sin(rDist * 18.0 - uTime * 28.0 + s3 * 2.8);
          float lineMask = clamp((ray * 0.64 + thinRay * 0.52) * edgeBand * dashBreak, 0.0, 1.0);
          vec3 lineCol = mix(vec3(0.68, 0.78, 0.86), vec3(0.84, 0.85, 0.87), kuro);
          col += lineCol * lineMask * spd * 0.28;
        }
      }

      // Subtle edge vignette anchoring focus on the hero
      float vigStrength = clamp(uVignette + kuro * 0.12, 0.0, 0.68);
      col *= 1.0 - vigStrength * smoothstep(0.38, 1.02, dist * 1.42);

      // Micro film grain preventing banding across dark blue-slate fog gradients
      float grainPhase = fract(uTime * 0.37);
      float grain = fract(sin(dot(vUv * vec2(127.1, 311.7) + grainPhase, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col = max(vec3(0.0), col + grain * 0.0026);

      // Brief impact / parry hit-stop flash
      if (uHitFlash > 0.001) {
        col = mix(col, uHitFlashColor, clamp(uHitFlash * 0.36, 0.0, 0.42));
      }

      // Smooth cinema letterbox bars during Kurosawa ultimate / parry beat (max ~8.8% each)
      if (kuro > 0.001) {
        float barH = 0.088 * smoothstep(0.0, 0.75, kuro);
        if (barH > 0.001) {
          float topBar = smoothstep(1.0 - barH - 0.003, 1.0 - barH + 0.001, vUv.y);
          float botBar = 1.0 - smoothstep(barH - 0.001, barH + 0.003, vUv.y);
          float barMask = clamp(max(topBar, botBar), 0.0, 1.0);
          col = mix(col, vec3(0.0), barMask);
        }
      }

      gl_FragColor = vec4(max(vec3(0.0), col), 1.0);
    }`};class Ee{constructor(t,e,s){h(this,"composer");h(this,"renderPass");h(this,"bloomPass");h(this,"gradePass");h(this,"hitFlash",0);h(this,"chromatic",0);h(this,"elapsed",0);h(this,"externalTime",!1);const o=t.getDrawingBufferSize(new Tt),i=Math.max(1,o.x),a=Math.max(1,o.y),n=new ae(i,a,{type:ne,samples:4});this.composer=new ke(t,n),this.renderPass=new Te(e,s),this.bloomPass=new Se(new Tt(i,a),.28,.72,.96),this.gradePass=new Pe(Le),this.gradePass.uniforms.uAspect.value=i/a,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.gradePass),this.composer.addPass(new Ae)}triggerImpactFlash(t=.85,e=16774100){this.hitFlash=Math.max(this.hitFlash,t),this.chromatic=Math.max(this.chromatic,t),this.gradePass.uniforms.uHitFlashColor.value.setHex(e)}setAtmosphere(t,e,s,o){this.bloomPass.strength=G.clamp(t*.74,.18,.36),this.gradePass.uniforms.uTint.value.setHex(e),this.gradePass.uniforms.uVignette.value=G.clamp(s,0,.55),this.gradePass.uniforms.uDawnGlow.value=G.clamp(o,0,1)}setDramaticGrade(t,e){this.gradePass.uniforms.uKurosawa.value=G.clamp(t,0,1),this.gradePass.uniforms.uSpeedLines.value=G.clamp(e,0,1)}setWetnessTime(t){this.elapsed=t,this.externalTime=!0,this.gradePass.uniforms.uTime.value=t}resize(t,e,s){const o=Math.max(1,t),i=Math.max(1,e);this.composer.setPixelRatio(s),this.composer.setSize(o,i),this.bloomPass.resolution.set(o*s,i*s),this.gradePass.uniforms.uAspect.value=o/i}render(t,e,s){const o=Math.max(0,Math.min(.1,t));this.hitFlash=Math.max(0,this.hitFlash-o*5.2),this.chromatic=Math.max(0,this.chromatic-o*4.5),this.externalTime||(this.elapsed+=o,this.gradePass.uniforms.uTime.value=this.elapsed),this.externalTime=!1,this.gradePass.uniforms.uHitFlash.value=this.hitFlash,this.gradePass.uniforms.uChromatic.value=this.chromatic,this.renderPass.scene=e,this.renderPass.camera=s,this.composer.render()}dispose(){this.composer.dispose()}}class Nt{constructor(t,e,s){h(this,"renderer");h(this,"scene");h(this,"camera");h(this,"audio");h(this,"world");h(this,"vfx");h(this,"post");h(this,"combat");h(this,"canvas");h(this,"rafId",0);h(this,"lastTs",0);h(this,"elapsed",0);h(this,"disposed",!1);h(this,"camYaw",0);h(this,"camPitch",.24);h(this,"camLookPos",new S(0,1.4,2));h(this,"camCurPos",new S(0,3.2,10));h(this,"camTargetPos",new S);h(this,"camTargetLook",new S);h(this,"camShoulderLead",0);h(this,"currentFov",54);h(this,"heroWarmLight");h(this,"heroCoolRimLight");h(this,"pointerLocked",!1);h(this,"dragging",!1);h(this,"lastTouchTs",0);h(this,"orbitPointerId",null);h(this,"orbitLastX",0);h(this,"orbitLastY",0);h(this,"keyMove",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1});h(this,"touchMove",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1});h(this,"input",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1,attackQueued:!1,parryDashQueued:!1,parryHeld:!1,abilityQ:!1,abilityE:!1,abilityR:!1,lockToggle:!1,mouseDX:0,mouseDY:0});h(this,"onHudUpdate");h(this,"cleanups",[]);h(this,"loop",t=>{if(this.disposed)return;const e=Math.min(.05,Math.max(.001,(t-this.lastTs)/1e3));this.lastTs=t,this.elapsed+=e,this.combat.phase==="title"?this.combat.updateTitle(e,this.elapsed):(this.combat.phase==="playing"||this.combat.phase==="victory")&&this.combat.update(e,this.elapsed,this.input,this.camYaw,this.camera);const s=this.world.update(e,this.elapsed,this.combat.zone,this.combat.playerPos,this.combat.getCorruptionIntensity());this.post.setAtmosphere(s.bloom,s.gradeTint,s.vignette,s.dawnGlow),this.post.setDramaticGrade(this.combat.kurosawaGrade,this.combat.speedLinesGrade),this.updateHeroLights(e),this.updateCamera(e),this.post.render(e,this.scene,this.camera),this.onHudUpdate(this.buildHudSnapshot()),this.rafId=requestAnimationFrame(this.loop)});this.onHudUpdate=e,this.renderer=new re({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t.clientWidth||window.innerWidth,t.clientHeight||window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=he,this.renderer.toneMapping=le,this.renderer.toneMappingExposure=1.04,this.canvas=this.renderer.domElement,this.canvas.className="nd-canvas",t.appendChild(this.canvas),this.scene=new ce,this.camera=new de(54,(t.clientWidth||window.innerWidth)/Math.max(1,t.clientHeight||window.innerHeight),.2,480);const o=xe();this.audio=new Ce,this.world=new Re(this.scene,o,s),this.vfx=new De(this.scene),this.post=new Ee(this.renderer,this.scene,this.camera),this.combat=new ze(this.scene,o,this.world,this.vfx,this.audio,this.post,s),this.heroWarmLight=new Mt(16757862,3.4,11.5,1.65),this.heroWarmLight.position.set(.4,1.68,13.5),this.scene.add(this.heroWarmLight),this.heroCoolRimLight=new Mt(9224924,2,9.5,1.75),this.heroCoolRimLight.position.set(1.9,2.35,10),this.scene.add(this.heroCoolRimLight),this.bindEvents(),this.exposeDebugHandle(),this.handleResize(),this.lastTs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startRun(t="wisteria_ambush"){this.audio.unlock(),this.combat.resetRun(t),this.combat.phase="playing",this.camYaw=0,this.camPitch=.22,this.snapCameraBehindPlayer(),this.requestLock()}resume(){this.combat.phase==="paused"&&(this.combat.phase="playing",this.requestLock())}admireDawn(){this.combat.phase==="victory"&&(this.combat.phase="playing",this.requestLock())}returnToTitle(){this.releaseLock(),this.combat.resetRun("wisteria_ambush"),this.combat.phase="title"}toggleMute(){this.audio.unlock(),this.audio.setMuted(!this.audio.isMuted())}togglePause(){this.combat.phase==="playing"?(this.combat.phase="paused",this.releaseLock()):this.combat.phase==="paused"&&this.resume()}isCoarseTouch(){var t;return((t=window.matchMedia)==null?void 0:t.call(window,"(pointer: coarse), (hover: none)").matches)||(navigator.maxTouchPoints??0)>0||performance.now()-this.lastTouchTs<5e3}syncMoveInput(){this.input.forward=this.keyMove.forward||this.touchMove.forward,this.input.backward=this.keyMove.backward||this.touchMove.backward,this.input.left=this.keyMove.left||this.touchMove.left,this.input.right=this.keyMove.right||this.touchMove.right,this.input.sprint=this.keyMove.sprint||this.touchMove.sprint}getBaseFov(){var o;const t=this.camera.aspect||1,s=((o=this.combat)==null?void 0:o.phase)==="title"?54:56;return t>=1?s:54+G.clamp((1-t)*34,0,20)}unlockAudio(){this.audio.unlock()}setTouchMove(t,e,s){this.lastTouchTs=performance.now();const o=.2;this.touchMove.left=t<-o,this.touchMove.right=t>o,this.touchMove.forward=e<-o,this.touchMove.backward=e>o,this.touchMove.sprint=s,this.syncMoveInput()}triggerAttack(){this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&(this.input.attackQueued=!0)}setParryDash(t){this.lastTouchTs=performance.now(),this.audio.unlock(),t&&this.combat.phase==="playing"?(this.input.parryDashQueued=!0,this.input.parryHeld=!0):this.input.parryHeld=!1}triggerAbility(t){this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&(t==="Q"?this.input.abilityQ=!0:t==="E"?this.input.abilityE=!0:t==="R"&&(this.input.abilityR=!0))}toggleLockOn(){this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&(this.input.lockToggle=!0)}requestLock(){var t,e;if(!this.isCoarseTouch())try{const s=(e=(t=this.canvas).requestPointerLock)==null?void 0:e.call(t);s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}releaseLock(){var t;try{document.pointerLockElement===this.canvas&&((t=document.exitPointerLock)==null||t.call(document))}catch{}}snapCameraBehindPlayer(){const t=this.combat.playerPos;this.camShoulderLead=0,this.camCurPos.set(t.x+.24,t.y+2.65,t.z+5.45),this.camLookPos.set(t.x+.12,t.y+1.44,t.z-2),this.camera.position.copy(this.camCurPos),this.camera.lookAt(this.camLookPos)}bindEvents(){var b;const t=v=>{if(!(v.repeat&&["Space","KeyQ","KeyE","KeyR","Tab","KeyF","KeyP","Escape","KeyM"].includes(v.code))){if(v.code==="KeyM"){this.toggleMute();return}if(v.code==="KeyP"||v.code==="Escape"&&this.combat.phase==="playing"&&!this.pointerLocked){this.togglePause();return}if(this.combat.phase==="playing")switch(this.audio.unlock(),v.code){case"KeyW":case"ArrowUp":this.keyMove.forward=!0,this.syncMoveInput();break;case"KeyS":case"ArrowDown":this.keyMove.backward=!0,this.syncMoveInput();break;case"KeyA":case"ArrowLeft":this.keyMove.left=!0,this.syncMoveInput();break;case"KeyD":case"ArrowRight":this.keyMove.right=!0,this.syncMoveInput();break;case"ShiftLeft":case"ShiftRight":this.keyMove.sprint=!0,this.syncMoveInput();break;case"KeyJ":this.input.attackQueued=!0;break;case"Space":case"KeyK":v.preventDefault(),this.input.parryDashQueued=!0;break;case"KeyQ":this.input.abilityQ=!0;break;case"KeyE":this.input.abilityE=!0;break;case"KeyR":this.input.abilityR=!0;break;case"Tab":case"KeyF":v.preventDefault(),this.input.lockToggle=!0;break}}},e=v=>{switch(v.code){case"KeyW":case"ArrowUp":this.keyMove.forward=!1,this.syncMoveInput();break;case"KeyS":case"ArrowDown":this.keyMove.backward=!1,this.syncMoveInput();break;case"KeyA":case"ArrowLeft":this.keyMove.left=!1,this.syncMoveInput();break;case"KeyD":case"ArrowRight":this.keyMove.right=!1,this.syncMoveInput();break;case"ShiftLeft":case"ShiftRight":this.keyMove.sprint=!1,this.syncMoveInput();break}},s=v=>{performance.now()-this.lastTouchTs<600||this.combat.phase==="playing"&&v.target===this.canvas&&(this.audio.unlock(),this.pointerLocked||this.requestLock(),v.button===0?(this.input.attackQueued=!0,this.dragging=!0):v.button===2?(this.input.parryDashQueued=!0,this.input.parryHeld=!0):v.button===1&&(v.preventDefault(),this.input.lockToggle=!0))},o=v=>{performance.now()-this.lastTouchTs<600||(v.button===0&&(this.dragging=!1),v.button===2&&(this.input.parryHeld=!1))},i=v=>{performance.now()-this.lastTouchTs<600||this.combat.phase==="playing"&&(this.pointerLocked||this.dragging)&&(this.input.mouseDX+=v.movementX,this.input.mouseDY+=v.movementY)},a=v=>{if(v.pointerType==="touch"&&(this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&this.orbitPointerId===null)){this.orbitPointerId=v.pointerId,this.orbitLastX=v.clientX,this.orbitLastY=v.clientY;try{this.canvas.setPointerCapture(v.pointerId)}catch{}}},n=v=>{if(v.pointerType!=="touch"||v.pointerId!==this.orbitPointerId||this.combat.phase!=="playing")return;const k=v.clientX-this.orbitLastX,A=v.clientY-this.orbitLastY;this.orbitLastX=v.clientX,this.orbitLastY=v.clientY,this.input.mouseDX+=k*1.45,this.input.mouseDY+=A*1.15},r=v=>{if(v.pointerId===this.orbitPointerId){this.orbitPointerId=null;try{this.canvas.hasPointerCapture(v.pointerId)&&this.canvas.releasePointerCapture(v.pointerId)}catch{}}},d=()=>{this.lastTouchTs=performance.now(),this.audio.unlock()},p=v=>{v.target===this.canvas&&v.preventDefault()},u=()=>{this.pointerLocked=document.pointerLockElement===this.canvas};let c=0;const l=()=>this.handleResize(),f=()=>{this.handleResize(),window.clearTimeout(c),c=window.setTimeout(()=>this.handleResize(),120)};window.addEventListener("keydown",t),window.addEventListener("keyup",e),window.addEventListener("mousedown",s),window.addEventListener("mouseup",o),window.addEventListener("mousemove",i),this.canvas.addEventListener("pointerdown",a),this.canvas.addEventListener("pointermove",n),this.canvas.addEventListener("pointerup",r),this.canvas.addEventListener("pointercancel",r),this.canvas.addEventListener("lostpointercapture",r),window.addEventListener("touchstart",d,{passive:!0}),window.addEventListener("contextmenu",p),document.addEventListener("pointerlockchange",u),window.addEventListener("resize",l),window.addEventListener("orientationchange",f),(b=window.visualViewport)==null||b.addEventListener("resize",l),this.cleanups.push(()=>{var v;window.clearTimeout(c),window.removeEventListener("keydown",t),window.removeEventListener("keyup",e),window.removeEventListener("mousedown",s),window.removeEventListener("mouseup",o),window.removeEventListener("mousemove",i),this.canvas.removeEventListener("pointerdown",a),this.canvas.removeEventListener("pointermove",n),this.canvas.removeEventListener("pointerup",r),this.canvas.removeEventListener("pointercancel",r),this.canvas.removeEventListener("lostpointercapture",r),window.removeEventListener("touchstart",d),window.removeEventListener("contextmenu",p),document.removeEventListener("pointerlockchange",u),window.removeEventListener("resize",l),window.removeEventListener("orientationchange",f),(v=window.visualViewport)==null||v.removeEventListener("resize",l)})}handleResize(){var i,a;const t=this.canvas.parentElement,e=Math.max(1,(t==null?void 0:t.clientWidth)||((i=window.visualViewport)==null?void 0:i.width)||window.innerWidth),s=Math.max(1,(t==null?void 0:t.clientHeight)||((a=window.visualViewport)==null?void 0:a.height)||window.innerHeight),o=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=e/s,this.currentFov=this.getBaseFov()+this.combat.fovKick,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(e,s),this.post.resize(e,s,o),this.vfx.resize(s,o)}updateHeroLights(t){const e=this.combat.playerPos,s=1-Math.exp(-8*t),o=Math.sin(this.elapsed*4.7)*.16+Math.sin(this.elapsed*9.3+1.1)*.08;if(this.combat.phase==="title"){this.heroWarmLight.color.setHex(16757862),this.heroWarmLight.position.set(e.x+.42,e.y+1.68,e.z+2.38),this.heroWarmLight.intensity+=(3.55+o-this.heroWarmLight.intensity)*s,this.heroCoolRimLight.color.setHex(9159388),this.heroCoolRimLight.position.set(e.x+1.95,e.y+2.35,e.z-1.15),this.heroCoolRimLight.intensity+=(2.05-this.heroCoolRimLight.intensity)*s;return}if(this.combat.stage==="dawn_complete"){this.heroWarmLight.color.setHex(16769188),this.heroWarmLight.position.set(e.x+.75,e.y+1.85,e.z+2.25),this.heroWarmLight.intensity+=(2.5-this.heroWarmLight.intensity)*s,this.heroCoolRimLight.color.setHex(16763261),this.heroCoolRimLight.position.set(e.x-1.2,e.y+2.2,e.z-1.5),this.heroCoolRimLight.intensity+=(1.35-this.heroCoolRimLight.intensity)*s;return}const i=Math.cos(this.camYaw),a=-Math.sin(this.camYaw),n=Math.sin(this.camYaw),r=Math.cos(this.camYaw);this.heroWarmLight.color.setHex(16758896),this.heroWarmLight.position.set(e.x+i*.95+n*1.35,e.y+1.55,e.z+a*.95+r*1.35);const d=this.combat.kurosawaGrade*.55;this.heroWarmLight.intensity+=(1.28+o*.25+d-this.heroWarmLight.intensity)*s,this.heroCoolRimLight.color.setHex(8961494),this.heroCoolRimLight.position.set(e.x-i*1.1-n*1.2,e.y+2.25,e.z-a*1.1-r*1.2),this.heroCoolRimLight.intensity+=(.76-this.heroCoolRimLight.intensity)*s}updateCamera(t){const e=this.combat.playerPos,s=this.camera.aspect<1;if(this.combat.phase==="title"){const B=this.getBaseFov();Math.abs(B-this.currentFov)>.02&&(this.currentFov+=(B-this.currentFov)*Math.min(1,t*8),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const U=Math.sin(this.elapsed*.3)*(s?.12:.22),_=Math.sin(this.elapsed*.52)*.035;s?(this.camera.position.set(e.x+.58+U,e.y+1.44+_,e.z+4.65),this.camera.lookAt(e.x+.56,e.y+1,e.z-.65)):(this.camera.position.set(e.x-.8+U,e.y+1.44+_,e.z+4.5),this.camera.lookAt(e.x-.76+U*.14,e.y+1.24,e.z-1.15));return}if(this.combat.stage==="dawn_complete"&&this.combat.phase==="victory"){const B=Math.sin(this.elapsed*.28)*.16,U=s?1.5:0;this.camera.position.set(e.x+(s?.65:1.55)+Math.sin(B)*.85,e.y+1.55,e.z+3.85+U),this.camera.lookAt(e.x+(s?0:.25),e.y+1.25,e.z-6);return}(this.input.mouseDX!==0||this.input.mouseDY!==0)&&(this.camYaw-=this.input.mouseDX*.0026,this.camPitch=G.clamp(this.camPitch+this.input.mouseDY*.0021,-.05,.72),this.input.mouseDX=0,this.input.mouseDY=0);const o=this.combat.getLockedTarget(),i=this.combat.isUltimateActive(),a=s?G.clamp((1-this.camera.aspect)*3,0,1.8):0,n=i?-.78:0;let r=Math.max(4.1,5.35+a+n),d=e.y+(i?1.38:1.46),p=e.x,u=e.z;const c=(this.input.right?1:0)-(this.input.left?1:0),l=o?.78:(s?0:.24)+c*.38;if(this.camShoulderLead+=(l-this.camShoulderLead)*(1-Math.exp(-5.2*t)),o){const B=o.pos.x-e.x,U=o.pos.z-e.z;let R=Math.atan2(-B,-U)-this.camYaw;for(;R>Math.PI;)R-=Math.PI*2;for(;R<-Math.PI;)R+=Math.PI*2;this.camYaw+=R*Math.min(1,t*6.5);const L=i?.11:o.isBoss?.14:.19;this.camPitch=G.lerp(this.camPitch,L,Math.min(1,t*4.2)),r=Math.max(4.4,(o.isBoss?7.05:5.7)+a+n),p=G.lerp(e.x,o.pos.x,.42),u=G.lerp(e.z,o.pos.z,.42),d=G.lerp(e.y+1.42,o.pos.y+o.heightOffset,.44)}const f=i&&!o?Math.max(.06,this.camPitch-.06):this.camPitch,b=Math.cos(f)*r,v=Math.cos(this.camYaw),k=-Math.sin(this.camYaw),A=e.x+Math.sin(this.camYaw)*b+v*this.camShoulderLead,T=e.z+Math.cos(this.camYaw)*b+k*this.camShoulderLead;o||(p+=v*this.camShoulderLead*.42,u+=k*this.camShoulderLead*.42);const w=D(A,T),m=Math.max(w+1.15,e.y+(i?1.34:1.52)+Math.sin(f)*r),g=1-Math.exp(-8.5*t),M=1-Math.exp(-10.8*t);this.camTargetPos.set(A,m,T),this.camTargetLook.set(p,d,u),this.camCurPos.lerp(this.camTargetPos,g),this.camLookPos.lerp(this.camTargetLook,M);const P=this.getBaseFov()+this.combat.fovKick;Math.abs(P-this.currentFov)>.02&&(this.currentFov+=(P-this.currentFov)*Math.min(1,t*11),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const z=this.combat.cameraShake,I=z>.01?(Math.random()-.5)*z*.55:0,H=z>.01?(Math.random()-.5)*z*.45:0;this.camera.position.set(this.camCurPos.x+I,this.camCurPos.y+H,this.camCurPos.z),this.camera.lookAt(this.camLookPos)}buildHudSnapshot(){const t=this.combat.getObjectiveHud(),e=this.combat.getLockedTarget();let s={visible:!1,x:50,y:50,isBoss:!1,hpRatio:1};if(e&&this.combat.phase==="playing"){const o=new S(e.pos.x,e.pos.y+e.heightOffset,e.pos.z);o.project(this.camera),o.z<1&&(s={visible:!0,x:(o.x*.5+.5)*100,y:(-o.y*.5+.5)*100,isBoss:e.isBoss,hpRatio:Math.max(0,e.hp/Math.max(1,e.maxHp))})}return{phase:this.combat.phase,zone:this.combat.zone,stage:this.combat.stage,hp:this.combat.hp,maxHp:this.combat.maxHp,delayedHp:this.combat.delayedHp,stamina:this.combat.stamina,maxStamina:this.combat.maxStamina,comboCount:this.combat.comboCount,comboTimer:this.combat.comboTimer,parryFlash:this.combat.parryFlash,parrying:this.input.parryHeld,muted:this.audio.isMuted(),objectiveTitle:t.title,objectiveSub:t.sub,objectiveDone:t.done,boss:this.combat.getBossHudState(),abilities:this.combat.getAbilityHudStates(),subtitle:this.combat.subtitle,lockOn:s,callouts:this.combat.callouts,stats:{...this.combat.stats},pointerLocked:this.pointerLocked}}exposeDebugHandle(){window.__nd={start:(t="wisteria_ambush")=>this.startRun(t),jump:t=>this.startRun(t),state:()=>this.combat.getDebugSummary(),slash:()=>{this.input.attackQueued=!0},parry:()=>{this.input.parryDashQueued=!0},ability:t=>{t==="Q"&&(this.input.abilityQ=!0),t==="E"&&(this.input.abilityE=!0),t==="R"&&(this.input.abilityR=!0)},damageBoss:t=>this.combat.debugDamageBossOrCocoon(t),triggerKurosawa:(t=.88,e=1.32)=>{this.combat.triggerKurosawa(t,e),this.post.setDramaticGrade(this.combat.kurosawaGrade,this.combat.speedLinesGrade)},setDramaticGrade:(t,e=null)=>{this.combat.setDramaticOverride(t,e),this.post.setDramaticGrade(this.combat.kurosawaGrade,this.combat.speedLinesGrade)},setCamera:(t,e,s,o,i,a)=>{this.camera.position.set(t,e,s),this.camera.lookAt(o,i,a),this.post.render(.016,this.scene,this.camera)}}}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.releaseLock();for(const t of this.cleanups)t();this.scene.remove(this.heroWarmLight,this.heroCoolRimLight),this.heroWarmLight.dispose(),this.heroCoolRimLight.dispose(),this.post.dispose(),this.renderer.dispose(),this.canvas.remove()}}const Ie='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 5.5a12.5 12.5 0 1 1-11 6.6"/><path d="M7 12.1c3.4-1.3 7-.2 9 2.3 2.3 2.9 6.1 4 10.1 1.4"/><path d="M13 8.8l4.1-3.3-1.4 4.8"/></svg>',_e='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 4.5c2.9 4.8 8.8 7.3 8.8 14.6a8.8 8.8 0 1 1-17.6 0c0-4.6 3.1-7.9 5.3-10.6 0 3 2.1 4.4 3.5 3.3.7-1.7 0-4.4 0-7.3z"/><path d="M18 17.5c1.7 2.2 3 3.9 3 6.1a3 3 0 0 1-6 0c0-2.2 1.3-3.9 3-6.1z"/></svg>',He='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="18" cy="18" r="6.8"/><path d="M18 3.5v4.8M18 27.7v4.8M3.5 18h4.8M27.7 18h4.8M7.7 7.7l3.4 3.4M24.9 24.9l3.4 3.4M28.3 7.7l-3.4 3.4M11.1 24.9l-3.4 3.4"/></svg>',Yt='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 22.5L21 7l2-2-1.8 4.4L9.2 21.4"/><path d="M7.5 15.8l4.7 4.7"/></svg>',Vt='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3.5l7.8 3.6v6.2c0 4.8-3.3 8.8-7.8 10.6-4.5-1.8-7.8-5.8-7.8-10.6V7.1L14 3.5z"/><path d="M10.8 13.8l2.2 2.2 4.3-4.6"/></svg>',Zt='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M14 4.2l9.8 9.8-9.8 9.8L4.2 14 14 4.2z"/><circle cx="14" cy="14" r="2.2" fill="currentColor" stroke="none"/></svg>',Be={wisteria:"Wisteria Sanctuary",forest:"Misty Cedar Ravine",village:"Ruined Shrine Village",courtyard:"Moonlit Shrine Courtyard",dawn:"Golden Dawn · Mt. Kurotsuki"};function Ge(C){const t=Math.max(0,Math.floor(C)),e=Math.floor(t/60),s=t%60;return`${e}:${s.toString().padStart(2,"0")}`}class We{constructor(t,e){h(this,"root");h(this,"hudLayer");h(this,"hpFill");h(this,"hpDelay");h(this,"hpText");h(this,"stamFill");h(this,"stamText");h(this,"comboWrap");h(this,"comboNum");h(this,"bossWrap");h(this,"bossTitle");h(this,"bossSub");h(this,"bossFill");h(this,"bossDelay");h(this,"bossPhaseNotch");h(this,"objWrap");h(this,"objTitle");h(this,"objSub");h(this,"objCheck");h(this,"zonePill");h(this,"zoneText");h(this,"muteBtn");h(this,"parrySlot");h(this,"lockSlot");h(this,"abilityEls",[]);h(this,"subWrap");h(this,"subSpeaker");h(this,"subText");h(this,"lockReticle");h(this,"lockHpFill");h(this,"calloutLayer");h(this,"pointerHint");h(this,"titleOverlay");h(this,"pauseOverlay");h(this,"endOverlay");h(this,"endChip");h(this,"endTitle");h(this,"endSub");h(this,"endStats");h(this,"admireBtn");h(this,"lastPhase","");h(this,"lastSubKey","");h(this,"hadCallouts",!1);h(this,"cleanups",[]);h(this,"resetTouchState",()=>{});h(this,"lockBtn");this.cb=e,this.root=document.createElement("div"),this.root.className="nd-ui",this.hudLayer=document.createElement("div"),this.hudLayer.className="nd-hud",this.hudLayer.innerHTML=`
      <div class="nd-lock-reticle">
        <div class="nd-lock-diamond">
          <div class="nd-lock-core"></div>
        </div>
        <div class="nd-lock-hp"><div class="nd-lock-hp-fill"></div></div>
      </div>

      <div class="nd-callout-layer"></div>

      <div class="nd-top-left">
        <div class="nd-zone-pill" data-zone="wisteria">
          <span class="nd-zone-gem" aria-hidden="true">◆</span>
          <span class="nd-zone-text">Wisteria Sanctuary</span>
        </div>
        <div class="nd-obj-card">
          <div class="nd-obj-line">
            <span class="nd-obj-check" aria-hidden="true"></span>
            <div class="nd-obj-title">Traverse the Wisteria Trail</div>
          </div>
          <div class="nd-obj-sub">Defeat feral demons along the lantern path</div>
        </div>
      </div>

      <div class="nd-boss-wrap">
        <div class="nd-boss-scrim" aria-hidden="true"></div>
        <div class="nd-boss-head">
          <div class="nd-boss-title">KUROTSUKI</div>
          <div class="nd-boss-sub">LOWER MOON DEMON</div>
        </div>
        <div class="nd-boss-bar">
          <div class="nd-boss-delay"></div>
          <div class="nd-boss-fill"></div>
          <div class="nd-boss-notch"></div>
        </div>
      </div>

      <div class="nd-top-right">
        <div class="nd-zone-row">
          <button type="button" class="nd-icon-btn nd-mute-btn" title="Toggle Audio (M)">SFX ON</button>
          <button type="button" class="nd-icon-btn nd-pause-btn" title="Pause (P)">PAUSE</button>
        </div>
      </div>

      <div class="nd-subtitle-wrap" aria-live="polite">
        <span class="nd-sub-gem" aria-hidden="true">◆</span>
        <span class="nd-sub-line">
          <span class="nd-sub-speaker"></span>
          <span class="nd-sub-text"></span>
        </span>
        <span class="nd-sub-gem" aria-hidden="true">◆</span>
      </div>

      <div class="nd-combo-badge" aria-live="off">
        <span class="nd-combo-num">0</span>
        <span class="nd-combo-meta">
          <span class="nd-combo-lbl">HITS</span>
          <span class="nd-combo-gem" aria-hidden="true">◆</span>
        </span>
      </div>

      <div class="nd-abilities-row">
        <div class="nd-dslot nd-dslot-desktop nd-dslot-slash" aria-hidden="true">
          <span class="nd-ab-name">SLASH</span>
          <div class="nd-diamond">
            <div class="nd-ab-icon">${Yt}</div>
          </div>
          <span class="nd-ab-key">LMB</span>
        </div>

        <div class="nd-dslot nd-dslot-desktop nd-dslot-parry" aria-hidden="true">
          <span class="nd-ab-name">PARRY</span>
          <div class="nd-diamond">
            <div class="nd-ab-icon">${Vt}</div>
          </div>
          <span class="nd-ab-key">RMB·SPC</span>
        </div>

        <div class="nd-dslot nd-ab nd-ab-water" data-idx="0" data-key="Q" role="button" aria-label="Water Wheel (Q)">
          <span class="nd-ab-name">WATER WHEEL</span>
          <div class="nd-diamond">
            <div class="nd-ab-cd-mask"><div class="nd-ab-cd"></div></div>
            <div class="nd-ab-icon">${Ie}</div>
            <span class="nd-ab-cd-text"></span>
          </div>
          <span class="nd-ab-key">Q</span>
        </div>

        <div class="nd-dslot nd-ab nd-ab-sun" data-idx="1" data-key="E" role="button" aria-label="Hinokami (E)">
          <span class="nd-ab-name">HINOKAMI</span>
          <div class="nd-diamond">
            <div class="nd-ab-cd-mask"><div class="nd-ab-cd"></div></div>
            <div class="nd-ab-icon">${_e}</div>
            <span class="nd-ab-cd-text"></span>
          </div>
          <span class="nd-ab-key">E</span>
        </div>

        <div class="nd-dslot nd-ab nd-ab-surge" data-idx="2" data-key="R" role="button" aria-label="Sun Halo (R)">
          <span class="nd-ab-name">SUN HALO</span>
          <div class="nd-diamond">
            <div class="nd-ab-cd-mask"><div class="nd-ab-cd"></div></div>
            <div class="nd-ab-icon">${He}</div>
            <span class="nd-ab-cd-text"></span>
          </div>
          <span class="nd-ab-key">R</span>
        </div>

        <div class="nd-dslot nd-dslot-desktop nd-dslot-lock" aria-hidden="true">
          <span class="nd-ab-name">LOCK</span>
          <div class="nd-diamond">
            <div class="nd-ab-icon">${Zt}</div>
          </div>
          <span class="nd-ab-key">TAB</span>
        </div>
      </div>

      <div class="nd-vitals-card">
        <div class="nd-bar-row">
          <span class="nd-bar-label">LIFE</span>
          <div class="nd-bar-track nd-hp-track">
            <div class="nd-bar-delay nd-hp-delay"></div>
            <div class="nd-bar-fill nd-hp-fill"></div>
          </div>
          <span class="nd-bar-val nd-hp-text">100</span>
        </div>
        <div class="nd-bar-row">
          <span class="nd-bar-label">BREATH</span>
          <div class="nd-bar-track nd-stam-track">
            <div class="nd-bar-fill nd-stam-fill"></div>
          </div>
          <span class="nd-bar-val nd-stam-text">100</span>
        </div>
      </div>

      <div class="nd-pointer-hint">Click canvas to lock camera · M audio · P pause</div>

      <div class="nd-joy-zone" aria-label="Movement joystick">
        <div class="nd-joy-base">
          <div class="nd-joy-ring"></div>
          <div class="nd-joy-cross" aria-hidden="true"></div>
          <div class="nd-joy-knob"></div>
          <span class="nd-joy-sprint">SPRINT</span>
        </div>
      </div>

      <div class="nd-touch-primary" aria-label="Touch combat controls">
        <button type="button" class="nd-tbtn nd-tbtn-lock" aria-label="Lock-On Target">
          <span class="nd-tbtn-icon">${Zt}</span>
          <span class="nd-tbtn-lbl">LOCK</span>
        </button>
        <button type="button" class="nd-tbtn nd-tbtn-parry" aria-label="Parry and Dash">
          <span class="nd-tbtn-icon">${Vt}</span>
          <span class="nd-tbtn-lbl">PARRY</span>
        </button>
        <button type="button" class="nd-tbtn nd-tbtn-atk" aria-label="Sword Attack">
          <span class="nd-tbtn-icon">${Yt}</span>
          <span class="nd-tbtn-lbl">ATK</span>
        </button>
      </div>
    `,this.titleOverlay=document.createElement("div"),this.titleOverlay.className="nd-overlay nd-title-overlay",this.titleOverlay.innerHTML=`
      <div class="nd-title-hero">
        <div class="nd-eyebrow-row">
          <span class="nd-chip nd-chip-ice">TAISHO DEMON HUNT</span>
          <span class="nd-chip nd-chip-gold">WATER &amp; SUN</span>
        </div>
        <h1 class="nd-title">
          <span class="nd-title-top">NICHIRIN</span>
          <span class="nd-title-bot">DAWN</span>
        </h1>
        <p class="nd-tagline">
          Walk beside Nezuko through wisteria arches and rain-slicked shrine stone.
          Deflect the Demon Moon and sever its crimson cocoon before dawn breaks.
        </p>
      </div>

      <div class="nd-title-actions">
        <div class="nd-btn-row">
          <button type="button" class="nd-btn-primary nd-cta-play" data-start="wisteria_ambush">
            <span>BEGIN THE HUNT</span>
            <kbd class="nd-kbd-ink">ENTER</kbd>
          </button>
        </div>
        <div class="nd-stage-links">
          <span class="nd-jump-lbl">QUICK JUMP</span>
          <button type="button" class="nd-btn-ghost nd-jump-chip" data-start="boss_fight">
            <span class="nd-chip-dot nd-dot-crimson" aria-hidden="true"></span>Demon Moon
          </button>
          <button type="button" class="nd-btn-ghost nd-jump-chip" data-start="cocoon_finale">
            <span class="nd-chip-dot nd-dot-gold" aria-hidden="true"></span>Crimson Cocoon
          </button>
        </div>
      </div>

      <div class="nd-title-foot">
        <div class="nd-legend nd-controls-desktop">
          <span class="nd-leg-group"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><em>Move</em></span>
          <span class="nd-leg-sep" aria-hidden="true">·</span>
          <span class="nd-leg-group"><kbd>LMB</kbd><em>Slash</em></span>
          <span class="nd-leg-sep" aria-hidden="true">·</span>
          <span class="nd-leg-group"><kbd>RMB</kbd><kbd>SPACE</kbd><em>Parry-Dash</em></span>
          <span class="nd-leg-sep" aria-hidden="true">·</span>
          <span class="nd-leg-group"><kbd>Q</kbd><kbd>E</kbd><kbd>R</kbd><em>Forms</em></span>
          <span class="nd-leg-sep" aria-hidden="true">·</span>
          <span class="nd-leg-group"><kbd>TAB</kbd><em>Lock</em></span>
        </div>
        <div class="nd-legend nd-controls-touch">
          <span>Stick to move &amp; sprint · ATK / PARRY / Q E R · Drag right to orbit</span>
        </div>
      </div>
    `,this.pauseOverlay=document.createElement("div"),this.pauseOverlay.className="nd-overlay nd-pause-overlay",this.pauseOverlay.innerHTML=`
      <div class="nd-modal-card">
        <div class="nd-eyebrow-row nd-eyebrow-center">
          <span class="nd-chip nd-chip-ice">TOTAL CONCENTRATION</span>
        </div>
        <h2 class="nd-modal-title">PAUSED</h2>
        <div class="nd-controls-grid nd-controls-desktop">
          <div><kbd>WASD</kbd><span>Move &amp; Sprint</span></div>
          <div><kbd>LMB</kbd><span>Water Combo</span></div>
          <div><kbd>RMB / SPC</kbd><span>Parry-Dash</span></div>
          <div><kbd>Q</kbd><span>Water Wheel</span></div>
          <div><kbd>E</kbd><span>Hinokami Flame</span></div>
          <div><kbd>R</kbd><span>Sun Halo Surge</span></div>
        </div>
        <div class="nd-controls-grid nd-controls-touch">
          <div><b>Stick</b><span>Move (outer ring sprints)</span></div>
          <div><b>ATK / PARRY</b><span>Combo &amp; Parry-Dash</span></div>
          <div><b>Q / E / R</b><span>Breathing Forms</span></div>
          <div><b>Drag / LOCK</b><span>Orbit camera &amp; lock target</span></div>
        </div>
        <div class="nd-btn-row">
          <button type="button" class="nd-btn-primary nd-resume-btn">RESUME</button>
          <button type="button" class="nd-btn-secondary nd-restart-btn">RESTART</button>
          <button type="button" class="nd-btn-ghost nd-title-btn">TITLE</button>
        </div>
      </div>
    `,this.endOverlay=document.createElement("div"),this.endOverlay.className="nd-overlay nd-end-overlay",this.endOverlay.innerHTML=`
      <div class="nd-modal-card nd-end-card">
        <div class="nd-eyebrow-row nd-eyebrow-center">
          <span class="nd-chip nd-chip-gold nd-end-chip">SUNRISE OVER MT. KUROTSUKI</span>
        </div>
        <h2 class="nd-modal-title nd-end-title">DAWN BREAKS</h2>
        <p class="nd-end-sub"></p>
        <div class="nd-end-stats"></div>
        <div class="nd-btn-row">
          <button type="button" class="nd-btn-primary nd-playagain-btn">HUNT AGAIN</button>
          <button type="button" class="nd-btn-secondary nd-admire-btn">ADMIRE DAWN</button>
          <button type="button" class="nd-btn-ghost nd-endtitle-btn">TITLE</button>
        </div>
      </div>
    `,this.root.append(this.hudLayer,this.titleOverlay,this.pauseOverlay,this.endOverlay),t.appendChild(this.root);const s=i=>this.root.querySelector(i);this.hpFill=s(".nd-hp-fill"),this.hpDelay=s(".nd-hp-delay"),this.hpText=s(".nd-hp-text"),this.stamFill=s(".nd-stam-fill"),this.stamText=s(".nd-stam-text"),this.comboWrap=s(".nd-combo-badge"),this.comboNum=s(".nd-combo-num"),this.bossWrap=s(".nd-boss-wrap"),this.bossTitle=s(".nd-boss-title"),this.bossSub=s(".nd-boss-sub"),this.bossFill=s(".nd-boss-fill"),this.bossDelay=s(".nd-boss-delay"),this.bossPhaseNotch=s(".nd-boss-notch"),this.objWrap=s(".nd-obj-card"),this.objTitle=s(".nd-obj-title"),this.objSub=s(".nd-obj-sub"),this.objCheck=s(".nd-obj-check"),this.zonePill=s(".nd-zone-pill"),this.zoneText=s(".nd-zone-text"),this.muteBtn=s(".nd-mute-btn"),this.parrySlot=s(".nd-dslot-parry"),this.lockSlot=s(".nd-dslot-lock"),this.subWrap=s(".nd-subtitle-wrap"),this.subSpeaker=s(".nd-sub-speaker"),this.subText=s(".nd-sub-text"),this.lockReticle=s(".nd-lock-reticle"),this.lockHpFill=s(".nd-lock-hp-fill"),this.calloutLayer=s(".nd-callout-layer"),this.pointerHint=s(".nd-pointer-hint"),this.endChip=s(".nd-end-chip"),this.endTitle=s(".nd-end-title"),this.endSub=s(".nd-end-sub"),this.endStats=s(".nd-end-stats"),this.admireBtn=s(".nd-admire-btn"),this.root.querySelectorAll(".nd-ab").forEach(i=>{this.abilityEls.push({wrap:i,cdOverlay:i.querySelector(".nd-ab-cd"),cdText:i.querySelector(".nd-ab-cd-text")})}),this.titleOverlay.querySelectorAll("[data-start]").forEach(i=>{i.addEventListener("click",()=>{this.cb.onStart(i.dataset.start||"wisteria_ambush")})}),this.muteBtn.addEventListener("click",()=>this.cb.onMute()),s(".nd-pause-btn").addEventListener("click",()=>this.cb.onPause()),s(".nd-resume-btn").addEventListener("click",()=>this.cb.onResume()),s(".nd-restart-btn").addEventListener("click",()=>this.cb.onStart("wisteria_ambush")),s(".nd-title-btn").addEventListener("click",()=>this.cb.onTitle()),s(".nd-playagain-btn").addEventListener("click",()=>this.cb.onStart("wisteria_ambush")),this.admireBtn.addEventListener("click",()=>this.cb.onAdmireDawn()),s(".nd-endtitle-btn").addEventListener("click",()=>this.cb.onTitle());const o=i=>{if(i.code!=="Enter"||i.repeat||this.lastPhase!=="title")return;const a=document.activeElement;a instanceof HTMLButtonElement&&this.titleOverlay.contains(a)||(i.preventDefault(),this.cb.onStart("wisteria_ambush"))};window.addEventListener("keydown",o),this.cleanups.push(()=>window.removeEventListener("keydown",o)),this.lockBtn=s(".nd-tbtn-lock"),this.setupTouchControls()}setupTouchControls(){var A,T;const t=(A=window.matchMedia)==null?void 0:A.call(window,"(pointer: coarse), (hover: none)"),e=()=>{(!!(t!=null&&t.matches)||(navigator.maxTouchPoints??0)>0)&&this.root.classList.add("nd-touch")};e(),(T=t==null?void 0:t.addEventListener)==null||T.call(t,"change",e);const s=w=>{var m,g;w.pointerType==="touch"&&(this.root.classList.add("nd-touch"),(g=(m=this.cb).onUnlockAudio)==null||g.call(m))};window.addEventListener("pointerdown",s,{passive:!0}),this.cleanups.push(()=>{var w;(w=t==null?void 0:t.removeEventListener)==null||w.call(t,"change",e),window.removeEventListener("pointerdown",s)});const o=this.root.querySelector(".nd-joy-zone"),i=this.root.querySelector(".nd-joy-base"),a=this.root.querySelector(".nd-joy-knob");let n=null,r=0,d=0;const p=()=>{var w,m;n=null,o.classList.remove("active","sprinting"),a.style.transform="translate(-50%, -50%)",(m=(w=this.cb).onTouchMove)==null||m.call(w,0,0,!1)},u=(w,m)=>{var O,W;const g=Math.max(28,(i.clientWidth||104)*.42),M=w-r,P=m-d,z=Math.hypot(M,P),I=Math.min(z,g),H=z>.001?Math.atan2(P,M):0,B=Math.cos(H)*I,U=Math.sin(H)*I;a.style.transform=`translate(calc(-50% + ${B.toFixed(1)}px), calc(-50% + ${U.toFixed(1)}px))`;const _=B/g,R=U/g,L=z>=g*.82;o.classList.toggle("sprinting",L),(W=(O=this.cb).onTouchMove)==null||W.call(O,_,R,L)};o.addEventListener("pointerdown",w=>{var g,M;if(n!==null)return;w.preventDefault(),w.stopPropagation(),(M=(g=this.cb).onUnlockAudio)==null||M.call(g),n=w.pointerId;const m=i.getBoundingClientRect();r=m.left+m.width*.5,d=m.top+m.height*.5,o.classList.add("active");try{o.setPointerCapture(w.pointerId)}catch{}u(w.clientX,w.clientY)}),o.addEventListener("pointermove",w=>{w.pointerId===n&&(w.preventDefault(),u(w.clientX,w.clientY))});const c=w=>{if(w.pointerId===n){try{o.hasPointerCapture(w.pointerId)&&o.releasePointerCapture(w.pointerId)}catch{}p()}};o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),o.addEventListener("lostpointercapture",c);const l=this.root.querySelector(".nd-tbtn-atk"),f=this.root.querySelector(".nd-tbtn-parry");let b=null;const v=(w,m)=>{let g=null;w.addEventListener("pointerdown",P=>{P.preventDefault(),P.stopPropagation(),g=P.pointerId,w.classList.add("pressed");try{w.setPointerCapture(P.pointerId)}catch{}m()});const M=P=>{if(!(g!==null&&P.pointerId!==g)){g=null,w.classList.remove("pressed");try{w.hasPointerCapture(P.pointerId)&&w.releasePointerCapture(P.pointerId)}catch{}}};w.addEventListener("pointerup",M),w.addEventListener("pointercancel",M),w.addEventListener("lostpointercapture",M)};v(l,()=>{var w,m;return(m=(w=this.cb).onAttack)==null?void 0:m.call(w)}),v(this.lockBtn,()=>{var w,m;return(m=(w=this.cb).onLockOn)==null?void 0:m.call(w)}),f.addEventListener("pointerdown",w=>{var m,g;w.preventDefault(),w.stopPropagation(),b=w.pointerId,f.classList.add("pressed");try{f.setPointerCapture(w.pointerId)}catch{}(g=(m=this.cb).onParryDash)==null||g.call(m,!0)});const k=w=>{var m,g;if(!(b!==null&&w.pointerId!==b)){b=null,f.classList.remove("pressed");try{f.hasPointerCapture(w.pointerId)&&f.releasePointerCapture(w.pointerId)}catch{}(g=(m=this.cb).onParryDash)==null||g.call(m,!1)}};f.addEventListener("pointerup",k),f.addEventListener("pointercancel",k),f.addEventListener("lostpointercapture",k),this.abilityEls.forEach(({wrap:w})=>{const m=w.dataset.key;m&&v(w,()=>{var g,M;return(M=(g=this.cb).onAbility)==null?void 0:M.call(g,m)})}),this.resetTouchState=()=>{var w,m;p(),b!==null&&(b=null,f.classList.remove("pressed"),(m=(w=this.cb).onParryDash)==null||m.call(w,!1))}}clearSubtitle(){this.subWrap.classList.remove("visible"),this.lastSubKey!==""&&(this.lastSubKey="",this.subSpeaker.textContent="",this.subText.textContent="")}update(t){const e=t.phase==="playing"||t.phase==="paused";if(this.hudLayer.classList.toggle("visible",e),this.titleOverlay.classList.toggle("visible",t.phase==="title"),this.pauseOverlay.classList.toggle("visible",t.phase==="paused"),this.endOverlay.classList.toggle("visible",t.phase==="victory"||t.phase==="defeat"),t.phase!==this.lastPhase&&(this.lastPhase==="playing"&&t.phase!=="playing"&&this.resetTouchState(),this.lastPhase=t.phase,t.phase==="victory"||t.phase==="defeat"?(this.clearSubtitle(),this.populateEndScreen(t)):t.phase==="title"&&this.clearSubtitle()),!e)return;const s=Math.max(0,Math.min(100,t.hp/t.maxHp*100)),o=Math.max(s,Math.min(100,t.delayedHp/t.maxHp*100)),i=Math.max(0,Math.min(100,t.stamina/t.maxStamina*100));this.hpFill.style.width=`${s.toFixed(1)}%`,this.hpDelay.style.width=`${o.toFixed(1)}%`,this.hpText.textContent=`${Math.ceil(t.hp)}`,this.stamFill.style.width=`${i.toFixed(1)}%`,this.stamText.textContent=`${Math.ceil(t.stamina)}`;const a=t.parrying||t.parryFlash>.15;if(this.stamFill.classList.toggle("parry-flash",t.parryFlash>.15),this.parrySlot.classList.toggle("active",a),this.comboWrap.classList.toggle("active",t.comboCount>=2),this.comboNum.textContent=`${t.comboCount}`,this.zoneText.textContent=Be[t.zone],this.zonePill.dataset.zone=t.zone,this.muteBtn.textContent=t.muted?"SFX OFF":"SFX ON",this.muteBtn.classList.toggle("muted",t.muted),this.objTitle.textContent=t.objectiveTitle,this.objSub.textContent=t.objectiveSub,this.objWrap.classList.toggle("done",t.objectiveDone),this.objCheck.textContent=t.objectiveDone?"✓":"",this.pointerHint.classList.toggle("hidden",t.pointerLocked),this.bossWrap.classList.toggle("visible",t.boss.visible),t.boss.visible){this.bossWrap.classList.toggle("cocoon",t.boss.isCocoon),this.bossWrap.classList.toggle("regen",t.boss.regenerating),this.bossTitle.textContent=t.boss.title,this.bossSub.textContent=t.boss.subtitle;const d=Math.max(0,Math.min(100,t.boss.hp/t.boss.maxHp*100)),p=Math.max(d,Math.min(100,t.boss.delayedHp/t.boss.maxHp*100));this.bossFill.style.width=`${d.toFixed(1)}%`,this.bossDelay.style.width=`${p.toFixed(1)}%`,this.bossPhaseNotch.style.display=t.boss.isCocoon?"none":"block"}t.abilities.forEach((d,p)=>{const u=this.abilityEls[p];if(!u)return;u.wrap.classList.toggle("ready",d.ready),u.wrap.classList.toggle("on-cd",d.cooldown>0);const c=d.cooldown>0?Math.min(1,d.cooldown/d.maxCooldown):0;u.cdOverlay.style.height=`${(c*100).toFixed(1)}%`,u.cdText.textContent=d.cooldown>0?d.cooldown.toFixed(1):""});const n=t.phase==="playing"&&t.subtitle?t.subtitle.text.trim():"",r=n.length>0&&t.subtitle!==null;if(this.subWrap.classList.toggle("visible",r),r&&t.subtitle){const d=`${t.subtitle.speaker}|${t.subtitle.name}|${n}`;d!==this.lastSubKey&&(this.lastSubKey=d,this.subWrap.dataset.speaker=t.subtitle.speaker,this.subSpeaker.textContent=t.subtitle.speaker==="crow"?"CROW":t.subtitle.name,this.subText.textContent=n)}this.lockReticle.classList.toggle("visible",t.lockOn.visible),this.lockBtn.classList.toggle("locked",t.lockOn.visible),this.lockSlot.classList.toggle("locked",t.lockOn.visible),this.lockSlot.classList.toggle("boss",t.lockOn.visible&&t.lockOn.isBoss),t.lockOn.visible&&(this.lockReticle.style.left=`${t.lockOn.x.toFixed(2)}%`,this.lockReticle.style.top=`${t.lockOn.y.toFixed(2)}%`,this.lockReticle.classList.toggle("boss",t.lockOn.isBoss),this.lockHpFill.style.width=`${(t.lockOn.hpRatio*100).toFixed(1)}%`),t.callouts.length>0?(this.hadCallouts=!0,this.calloutLayer.innerHTML=t.callouts.map(d=>{const p=d.age*7,u=Math.max(0,1-d.age/.95);return`<div class="nd-callout nd-c-${d.kind}" style="left:${d.x.toFixed(1)}%;top:${(d.y-p).toFixed(1)}%;opacity:${u.toFixed(2)}">${d.text}</div>`}).join("")):this.hadCallouts&&(this.hadCallouts=!1,this.calloutLayer.textContent="")}populateEndScreen(t){const e=t.phase==="victory";this.endOverlay.classList.toggle("victory",e),this.endOverlay.classList.toggle("defeat",!e),this.admireBtn.style.display=e?"inline-flex":"none",this.endChip.textContent=e?"SUNRISE OVER MT. KUROTSUKI":"THE DEMON MOON ENDURES",this.endChip.className=`nd-chip nd-end-chip ${e?"nd-chip-gold":"nd-chip-crimson"}`;const s=e?t.stats.parries>=3&&t.stats.damageTaken<60?"HASHIRA (S)":t.stats.damageTaken<110?"KINOE (A)":"MIZUNOTO (B)":"—";this.endTitle.textContent=e?"DAWN BREAKS":"FALLEN BEFORE SUNRISE",this.endSub.textContent=e?"The Crimson Cocoon is severed and warm golden sunlight pours over the ruined shrine. Tanjiro and Nezuko survive the night.":"Set your heart ablaze and rise again — the Demon Moon still holds the mountain.",this.endStats.innerHTML=`
      <div class="nd-stat"><span>CORPS RANK</span><strong>${s}</strong></div>
      <div class="nd-stat"><span>CLEAR TIME</span><strong>${Ge(t.stats.elapsed)}</strong></div>
      <div class="nd-stat"><span>DEMONS SLAIN</span><strong>${t.stats.demonsSlain}</strong></div>
      <div class="nd-stat"><span>PARRIES</span><strong>${t.stats.parries}</strong></div>
      <div class="nd-stat"><span>MAX COMBO</span><strong>${t.stats.maxCombo}</strong></div>
    `}dispose(){this.resetTouchState();for(const t of this.cleanups)t();this.root.remove()}}function Ue(C){let t=null,e=!1;const s=new We(C,{onStart:o=>t==null?void 0:t.startRun(o),onResume:()=>t==null?void 0:t.resume(),onTitle:()=>t==null?void 0:t.returnToTitle(),onMute:()=>t==null?void 0:t.toggleMute(),onPause:()=>t==null?void 0:t.togglePause(),onAdmireDawn:()=>t==null?void 0:t.admireDawn(),onTouchMove:(o,i,a)=>t==null?void 0:t.setTouchMove(o,i,a),onAttack:()=>t==null?void 0:t.triggerAttack(),onParryDash:o=>t==null?void 0:t.setParryDash(o),onAbility:o=>t==null?void 0:t.triggerAbility(o),onLockOn:()=>t==null?void 0:t.toggleLockOn(),onUnlockAudio:()=>t==null?void 0:t.unlockAudio()});return Xt().then(o=>{e||(t=new Nt(C,i=>s.update(i),o))}).catch(o=>{console.error("Failed to load Forma GLB assets, falling back:",o),!e&&(t=new Nt(C,i=>s.update(i)))}),()=>{e=!0,t==null||t.dispose(),s.dispose()}}const yt=document.getElementById("nd-root");yt&&(yt.textContent="",Ue(yt));
