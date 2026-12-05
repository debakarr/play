var qt=Object.defineProperty;var $t=(C,t,e)=>t in C?qt(C,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):C[t]=e;var c=(C,t,e)=>$t(C,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css              *//* empty css            *//* empty css            */import{loadFormaAssets as Qt}from"./assets-Db3nPx18.js";import{C as y,$ as Jt,az as Ct,a7 as kt,K as Dt,J as te,G as ct,t as O,ag as vt,af as Q,a6 as Rt,s as it,Z as K,a4 as q,ap as Lt,e as zt,A as j,X as ee,ak as V,D as st,a5 as at,a9 as lt,a8 as Y,B as et,ab as St,aA as Et,aB as _t,aq as Tt,al as yt,ad as Xt,V as S,Q as It,aC as At,aD as Pt,aE as se,aF as Ht,aG as oe,M as ie,ai as ae,b as B,aH as ne,p as Bt,ax as re,ay as le,ar as ce,aI as Gt,ac as he,W as de,am as ue,E as pe,S as me,H as fe}from"./three.module-aT1DfkgG.js";import{r as ve,n as ge}from"./webaudio-CaWqnhAd.js";import{buildTanjiro as we,buildNezuko as ye,buildBossDemon as be,buildCocoon as Me,animateTanjiro as Ut,animateNezuko as Wt,buildLesserDemon as xe,animateDemon as ke,animateBoss as Ot}from"./models-DtodwQgF.js";import{m as Se}from"./BufferGeometryUtils-C9DWRM4i.js";import{bakeFormaGroup as nt}from"./formaStyle-N2_8DKO_.js";import{animeToonMaterial as Z,attachOutline as Te,createProceduralTextures as Ae}from"./toon-nvBfe3A-.js";import{E as Pe,R as Ce,U as De,S as Re,O as Le}from"./UnrealBloomPass-Cx4gvKuJ.js";import"./GLTFLoader-CBULUP7X.js";import"./SkeletonUtils-BCVmgslc.js";class ze{constructor(){c(this,"ctx",null);c(this,"master",null);c(this,"reverb",null);c(this,"noise",null);c(this,"muted",!1);c(this,"beatTimer",0);c(this,"beatStep",0)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.65,this.master.connect(this.ctx.destination),this.reverb=this.ctx.createConvolver(),this.reverb.buffer=ve(this.ctx,1.4,2.8);const e=this.ctx.createGain();e.gain.value=.24,this.reverb.connect(e),e.connect(this.master),this.noise=ge(this.ctx,2)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.65,this.ctx.currentTime,.03)}isMuted(){return this.muted}ready(){return!!(this.ctx&&this.master&&this.noise&&!this.muted&&this.ctx.state==="running")}playWaterSlash(t){if(!this.ready())return;const e=this.ctx,s=e.currentTime,o=e.createBufferSource();o.buffer=this.noise;const i=e.createBiquadFilter();i.type="bandpass",i.Q.value=2.4;const a=950+t*210;i.frequency.setValueAtTime(a*1.7,s),i.frequency.exponentialRampToValueAtTime(280,s+.22);const n=e.createGain();n.gain.setValueAtTime(.001,s),n.gain.linearRampToValueAtTime(.32,s+.025),n.gain.exponentialRampToValueAtTime(.001,s+.25),o.connect(i).connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),o.start(s,Math.random()*.8,.28);const l=e.createBufferSource();l.buffer=this.noise;const h=e.createBiquadFilter();h.type="bandpass",h.Q.value=4.2,h.frequency.setValueAtTime(480,s),h.frequency.exponentialRampToValueAtTime(1650+t*180,s+.14),h.frequency.exponentialRampToValueAtTime(420,s+.34);const r=e.createGain();r.gain.setValueAtTime(.001,s),r.gain.linearRampToValueAtTime(.24,s+.05),r.gain.exponentialRampToValueAtTime(.001,s+.36),l.connect(h).connect(r).connect(this.master),l.start(s,Math.random()*.6,.38)}playBladeClash(t=!1){if(!this.ready())return;const e=this.ctx,s=e.currentTime,o=t?[1180,1790,2640]:[1420,2180,3120];for(let i=0;i<o.length;i++){const a=e.createOscillator();a.type=i===0?"triangle":"sine",a.frequency.setValueAtTime(o[i],s),a.frequency.exponentialRampToValueAtTime(o[i]*.86,s+(t?.26:.14));const n=e.createGain();n.gain.setValueAtTime((t?.16:.1)/(i+1),s),n.gain.exponentialRampToValueAtTime(.001,s+(t?.28:.15)),a.connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),a.start(s),a.stop(s+.3)}t&&this.playTaiko(.82,.7)}playPerfectParry(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=[1568,2349,3136,4186];for(let o=0;o<s.length;o++){const i=t.createOscillator();i.type="sine",i.frequency.setValueAtTime(s[o],e);const a=t.createGain();a.gain.setValueAtTime(.22/(o*.7+1),e),a.gain.exponentialRampToValueAtTime(.001,e+.65),i.connect(a).connect(this.master),this.reverb&&a.connect(this.reverb),i.start(e),i.stop(e+.68)}this.playTaiko(.95,.85)}playHinokamiBurst(t=!1){if(!this.ready())return;const e=this.ctx,s=e.currentTime,o=t?.95:.68,i=e.createBufferSource();i.buffer=this.noise;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(t?1600:1200,s),a.frequency.exponentialRampToValueAtTime(220,s+o);const n=e.createGain();n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(t?.52:.4,s+.05),n.gain.exponentialRampToValueAtTime(.001,s+o),i.connect(a).connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),i.start(s,Math.random()*.5,o+.05);for(let l=0;l<(t?8:5);l++){const h=s+.04+l*.065,r=e.createBufferSource();r.buffer=this.noise;const p=e.createBiquadFilter();p.type="highpass",p.frequency.value=2600+l*240;const u=e.createGain();u.gain.setValueAtTime(.22,h),u.gain.exponentialRampToValueAtTime(.001,h+.045),r.connect(p).connect(u).connect(this.master),r.start(h,Math.random(),.05)}this.playTaiko(t?1:.78,t?.6:.75)}playExplodingBlood(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=t.createOscillator();s.type="triangle",s.frequency.setValueAtTime(340,e),s.frequency.exponentialRampToValueAtTime(68,e+.24);const o=t.createGain();o.gain.setValueAtTime(.24,e),o.gain.exponentialRampToValueAtTime(.001,e+.26),s.connect(o).connect(this.master),s.start(e),s.stop(e+.27);const i=t.createBufferSource();i.buffer=this.noise;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1900,e),a.frequency.exponentialRampToValueAtTime(620,e+.28);const n=t.createGain();n.gain.setValueAtTime(.22,e),n.gain.exponentialRampToValueAtTime(.001,e+.3),i.connect(a).connect(n).connect(this.master),i.start(e,Math.random(),.32)}playTaiko(t=.85,e=1){if(!this.ready())return;const s=this.ctx,o=s.currentTime,i=s.createOscillator();i.type="sine",i.frequency.setValueAtTime(122*e,o),i.frequency.exponentialRampToValueAtTime(48*e,o+.32);const a=s.createGain();a.gain.setValueAtTime(.001,o),a.gain.linearRampToValueAtTime(.42*t,o+.008),a.gain.exponentialRampToValueAtTime(.001,o+.44),i.connect(a).connect(this.master),this.reverb&&a.connect(this.reverb),i.start(o),i.stop(o+.46);const n=s.createBufferSource();n.buffer=this.noise;const l=s.createBiquadFilter();l.type="bandpass",l.frequency.value=340*e;const h=s.createGain();h.gain.setValueAtTime(.24*t,o),h.gain.exponentialRampToValueAtTime(.001,o+.06),n.connect(l).connect(h).connect(this.master),n.start(o,Math.random(),.07)}playDash(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=t.createBufferSource();s.buffer=this.noise;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1350,e),o.frequency.exponentialRampToValueAtTime(340,e+.16);const i=t.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),s.connect(o).connect(i).connect(this.master),s.start(e,Math.random(),.2)}playCrowCaw(){if(!this.ready())return;const t=this.ctx,e=t.currentTime;for(let s=0;s<2;s++){const o=e+s*.22,i=t.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(580,o),i.frequency.linearRampToValueAtTime(760,o+.06),i.frequency.exponentialRampToValueAtTime(420,o+.18);const a=t.createBiquadFilter();a.type="bandpass",a.Q.value=3.5,a.frequency.value=1150;const n=t.createGain();n.gain.setValueAtTime(.001,o),n.gain.linearRampToValueAtTime(.14,o+.03),n.gain.exponentialRampToValueAtTime(.001,o+.19),i.connect(a).connect(n).connect(this.master),this.reverb&&n.connect(this.reverb),i.start(o),i.stop(o+.2)}}playBossRoar(){if(!this.ready())return;const t=this.ctx,e=t.currentTime,s=t.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(138,e),s.frequency.exponentialRampToValueAtTime(52,e+.55);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=420;const i=t.createGain();i.gain.setValueAtTime(.28,e),i.gain.exponentialRampToValueAtTime(.001,e+.58),s.connect(o).connect(i).connect(this.master),this.reverb&&i.connect(this.reverb),s.start(e),s.stop(e+.6),this.playTaiko(.9,.62)}playDawnVictory(){if(!this.ready())return;const t=this.ctx,e=t.currentTime;[293.66,329.63,392,440,587.33,659.25].forEach((o,i)=>{const a=e+i*.14,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(o,a);const l=t.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.18,a+.04),l.gain.exponentialRampToValueAtTime(.001,a+1.8),n.connect(l).connect(this.master),this.reverb&&l.connect(this.reverb),n.start(a),n.stop(a+1.85)}),this.playTaiko(.9,.85)}tickAtmosphere(t,e,s){if(!this.ready())return;const o=e==="courtyard"?.34:s?.44:1.15;if(this.beatTimer+=t,this.beatTimer<o)return;this.beatTimer-=o,this.beatStep=(this.beatStep+1)%8;const i=this.ctx,a=i.currentTime;if(e==="dawn"){if(this.beatStep%2===0){const n=[392,440,587.33,659.25],l=i.createOscillator();l.type="sine",l.frequency.value=n[this.beatStep/2%n.length];const h=i.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(.055,a+.05),h.gain.exponentialRampToValueAtTime(.001,a+1.1),l.connect(h).connect(this.master),this.reverb&&h.connect(this.reverb),l.start(a),l.stop(a+1.15)}return}if(e==="courtyard"||s){const l=[1,0,.45,.7,1,0,.55,.35][this.beatStep];l>0&&this.playTaiko(l*(e==="courtyard"?.36:.24),this.beatStep%4===0?.82:1.15)}else if(this.beatStep%4===0){const n=[293.66,311.13,440,466.16,587.33],l=i.createOscillator();l.type="triangle",l.frequency.value=n[(this.beatStep+(e==="forest"?1:0))%n.length];const h=i.createGain();h.gain.setValueAtTime(.001,a),h.gain.linearRampToValueAtTime(.05,a+.02),h.gain.exponentialRampToValueAtTime(.001,a+.9),l.connect(h).connect(this.master),this.reverb&&h.connect(this.reverb),l.start(a),l.stop(a+.95)}}}const x={START_Z:4,WISTERIA_END_Z:-48,BRIDGE_START_Z:-74,BRIDGE_END_Z:-98,FOREST_END_Z:-116,VILLAGE_END_Z:-166,COURTYARD_CENTER_Z:-198,COURTYARD_RADIUS:23.5,DOME_RADIUS:22.8},Ft={water_wheel:{key:"Q",label:"Water Wheel",sublabel:"2nd Form",cooldown:4.5,cost:24,style:"water"},hinokami:{key:"E",label:"Hinokami Kagura",sublabel:"Flame Dance",cooldown:7.5,cost:36,style:"sun"},dragon_halo:{key:"R",label:"Sun Halo Surge",sublabel:"Total Breath",cooldown:14,cost:55,style:"surge"}},mt={wisteria:{fogColor:new y(3560032),fogDensity:.0086,skyTop:new y(1451053),skyMid:new y(2637388),skyHorizon:new y(5008248),cloudTint:new y(8952230),cloudBelly:new y(2042417),sunDirColor:new y(13623532),sunIntensity:1.92,fillDirColor:new y(8166576),fillIntensity:.86,hemiSky:new y(7771819),hemiGround:new y(2110523),hemiIntensity:1.36,auroraStrength:.68,beaconColor:new y(10269892),bloom:.34,gradeTint:15791866,vignette:.19,dawnGlow:0},forest:{fogColor:new y(3034208),fogDensity:.011,skyTop:new y(1253932),skyMid:new y(2243147),skyHorizon:new y(4350837),cloudTint:new y(8164774),cloudBelly:new y(1713711),sunDirColor:new y(12770541),sunIntensity:1.82,fillDirColor:new y(7181224),fillIntensity:.84,hemiSky:new y(6786724),hemiGround:new y(1781557),hemiIntensity:1.28,auroraStrength:.78,beaconColor:new y(8959164),bloom:.34,gradeTint:15529466,vignette:.22,dawnGlow:0},village:{fogColor:new y(3558748),fogDensity:.0096,skyTop:new y(1384489),skyMid:new y(2504773),skyHorizon:new y(4809328),cloudTint:new y(8688542),cloudBelly:new y(2041904),sunDirColor:new y(13820138),sunIntensity:1.86,fillDirColor:new y(8164259),fillIntensity:.84,hemiSky:new y(7309724),hemiGround:new y(2371124),hemiIntensity:1.3,auroraStrength:.52,beaconColor:new y(10661560),bloom:.36,gradeTint:16053489,vignette:.23,dawnGlow:0},courtyard:{fogColor:new y(3424334),fogDensity:.008,skyTop:new y(1318183),skyMid:new y(2764605),skyHorizon:new y(5391698),cloudTint:new y(9213859),cloudBelly:new y(5906987),sunDirColor:new y(14343400),sunIntensity:1.98,fillDirColor:new y(8751774),fillIntensity:.88,hemiSky:new y(8226460),hemiGround:new y(2500657),hemiIntensity:1.34,auroraStrength:.28,beaconColor:new y(11835038),bloom:.38,gradeTint:16314864,vignette:.25,dawnGlow:0},dawn:{fogColor:new y(10128514),fogDensity:.0038,skyTop:new y(3956605),skyMid:new y(7311009),skyHorizon:new y(13083260),cloudTint:new y(15124642),cloudBelly:new y(7304061),sunDirColor:new y(15913890),sunIntensity:2.02,fillDirColor:new y(10335428),fillIntensity:.78,hemiSky:new y(11847896),hemiGround:new y(4669758),hemiIntensity:1.24,auroraStrength:0,beaconColor:new y(15257508),bloom:.22,gradeTint:16774632,vignette:.14,dawnGlow:.22}},ut=10,Nt=8;function E(C){const t=Math.sin(C*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function $(C,t=!1){const e=[];for(const o of C){const i=o.index?o.toNonIndexed():o.clone();i.getAttribute("normal")||i.computeVertexNormals();const a=i.getAttribute("position").count;if(i.getAttribute("uv")||i.setAttribute("uv",new et(new Float32Array(a*2),2)),t&&!i.getAttribute("color")){const n=new Float32Array(a*3);n.fill(1),i.setAttribute("color",new et(n,3))}!t&&i.getAttribute("color")&&i.deleteAttribute("color");for(const n of Object.keys(i.attributes))n!=="position"&&n!=="normal"&&n!=="uv"&&(!t||n!=="color")&&i.deleteAttribute(n);e.push(i),o.dispose()}const s=Se(e,!1);for(const o of e)o.dispose();if(!s)throw new Error("normalizeAndMerge: mergeGeometries returned null");return s}function bt(C,t,e,s,o,i,a,n,l=1,h=.42,r=1.06){const p=new St(1,l),u=p.index?p.toNonIndexed():p.clone();p.dispose();const d=u.getAttribute("position"),f=u.getAttribute("normal"),w=new Float32Array(d.count*3),v=new S,k=new S;for(let P=0;P<d.count;P++){const A=d.getX(P),b=d.getY(P),m=d.getZ(P),g=1+.16*Math.sin(A*3.7+a)*Math.cos(m*3.3-a*.7)+.09*Math.sin(b*4.9+A*2.4+a*1.6),M=b<0?b*.78:b,T=C+A*s*g,D=t+M*o*g,_=e+m*i*g;d.setXYZ(P,T,D,_),k.set(T-n.x,(D-n.y)*1.15+.65,_-n.z);const H=k.length();H>1e-4&&k.divideScalar(H),v.set(A/Math.max(.2,s),b/Math.max(.2,o),m/Math.max(.2,i));const G=v.length();G>1e-4&&v.divideScalar(G),v.lerp(k,.58);const W=v.length();W>1e-4&&v.divideScalar(W),f.setXYZ(P,v.x,v.y,v.z);const I=B.clamp((b+1)*.5*.65+(k.y*.5+.5)*.35,0,1),L=B.lerp(h,r,I),z=1-I;w[P*3]=L*(1-z*.14),w[P*3+1]=L*(1+z*.02),w[P*3+2]=L*(1+z*.1)}return u.setAttribute("color",new et(w,3)),u}function R(C,t){if(t>=x.WISTERIA_END_Z)return 0;if(t>=x.BRIDGE_START_Z)return(x.WISTERIA_END_Z-t)/(x.WISTERIA_END_Z-x.BRIDGE_START_Z)*1.6;if(t>=x.BRIDGE_END_Z){const e=(x.BRIDGE_START_Z-t)/(x.BRIDGE_START_Z-x.BRIDGE_END_Z),s=1.6+e*.4,o=Math.sin(e*Math.PI)*1.15;return Math.abs(C)>3.6?-13:s+o}if(t>=x.VILLAGE_END_Z){const e=(x.BRIDGE_END_Z-t)/(x.BRIDGE_END_Z-x.VILLAGE_END_Z);return 2+Math.sin(e*Math.PI)*.15}return t>=-174?2+(x.VILLAGE_END_Z-t)/(x.VILLAGE_END_Z- -174)*1.2:3.2}function Vt(C,t){return t?"dawn":C>x.WISTERIA_END_Z?"wisteria":C>x.FOREST_END_Z?"forest":C>x.VILLAGE_END_Z-4?"village":"courtyard"}function gt(C,t,e=.6){let s=!1;if(C.z=Math.min(x.START_Z+4,Math.max(x.COURTYARD_CENTER_Z-x.COURTYARD_RADIUS+1.5,C.z)),t){const i=C.x,a=C.z-x.COURTYARD_CENTER_Z,n=Math.hypot(i,a),l=x.DOME_RADIUS-e;return n>l&&n>.001&&(C.x=i/n*l,C.z=x.COURTYARD_CENTER_Z+a/n*l,s=!0),s}if(C.z<-173){const i=C.x,a=C.z-x.COURTYARD_CENTER_Z,n=Math.hypot(i,a),l=x.COURTYARD_RADIUS-e;return!(C.z>-178&&Math.abs(C.x)<5.2)&&n>l&&n>.001&&(C.x=i/n*l,C.z=x.COURTYARD_CENTER_Z+a/n*l),!1}let o=5.4;return C.z<=x.BRIDGE_START_Z+1&&C.z>=x.BRIDGE_END_Z-1?o=2.75:C.z<x.FOREST_END_Z&&C.z>=x.VILLAGE_END_Z?o=9.2:C.z<x.WISTERIA_END_Z&&C.z>x.BRIDGE_START_Z?o=6.8:C.z<x.BRIDGE_END_Z&&C.z>=x.FOREST_END_Z&&(o=6.5),C.x=Math.max(-o+e,Math.min(o-e,C.x)),!1}function Mt(C,t,e,s,o,i,a,n){const l=Math.abs(t-e),h=Math.min(t,e),r=new q(C,l,s,o);r.rotateX(-Math.PI*.5);const p=r.attributes.position,u=r.attributes.uv,d=h+l*.5;for(let f=0;f<p.count;f++){const w=p.getX(f),v=p.getZ(f)+d,k=R(0,v)+i;p.setXYZ(f,w,k,v),u.setXY(f,(w/C+.5)*a,(v-h)/l*n)}return r.computeVertexNormals(),r}class Ee{constructor(t,e,s){c(this,"group",new ct);c(this,"dirLight");c(this,"fillLight");c(this,"hemiLight");c(this,"fog");c(this,"skyUniforms");c(this,"sharedTimeUniform",{value:0});c(this,"sharedDawnUniform",{value:0});c(this,"wetUniforms");c(this,"beaconUniforms");c(this,"chasmUniforms");c(this,"rainUniforms");c(this,"mistUniforms");c(this,"flameUniforms");c(this,"moonGroup",new ct);c(this,"moonMat");c(this,"moonHaloMat");c(this,"sunGroup",new ct);c(this,"sunMat");c(this,"sunRaysMat");c(this,"veinMeshes",[]);c(this,"lightAnchors",[]);c(this,"pooledLights",[]);c(this,"brazierPositions",[]);c(this,"ridgeMats",[]);c(this,"domeGroup",new ct);c(this,"domeBeamMat");c(this,"domeShellMat");c(this,"domeShards",[]);c(this,"toroProto",null);c(this,"toroCyanProto",null);c(this,"toriiFreshProto",null);c(this,"toriiWeatheredProto",null);c(this,"shrineHallProto",null);c(this,"wisteriaArchProto",null);c(this,"wallSegProto",null);c(this,"rockProto",null);c(this,"bridgePostProto",null);c(this,"curAtmos");c(this,"domeState","hidden");c(this,"domeProgress",0);c(this,"shatterAge",0);this.tex=e,this.assets=s;const o=mt.wisteria;this.curAtmos={fogColor:o.fogColor.clone(),fogDensity:o.fogDensity,skyTop:o.skyTop.clone(),skyMid:o.skyMid.clone(),skyHorizon:o.skyHorizon.clone(),cloudTint:o.cloudTint.clone(),cloudBelly:o.cloudBelly.clone(),sunDirColor:o.sunDirColor.clone(),sunIntensity:o.sunIntensity,fillDirColor:o.fillDirColor.clone(),fillIntensity:o.fillIntensity,hemiSky:o.hemiSky.clone(),hemiGround:o.hemiGround.clone(),hemiIntensity:o.hemiIntensity,auroraStrength:o.auroraStrength,beaconColor:o.beaconColor.clone(),bloom:o.bloom,gradeTint:o.gradeTint,vignette:o.vignette,dawnGlow:0},this.fog=new Jt(this.curAtmos.fogColor.getHex(),this.curAtmos.fogDensity),t.fog=this.fog,this.wetUniforms={uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform,uSkyHoriz:{value:this.curAtmos.skyHorizon.clone()},uSkyZenith:{value:this.curAtmos.skyTop.clone()},uLightPos:{value:Array.from({length:ut},()=>new Ct(0,-100,0,1))},uLightCol:{value:Array.from({length:ut},()=>new Ct(0,0,0,0))}};for(let i=0;i<Nt;i++){const a=new kt(15431730,0,18,1.5);a.position.set(0,-50,0),t.add(a),this.pooledLights.push(a)}this.prepareFormaPrototypes(),this.skyUniforms={uTop:{value:this.curAtmos.skyTop.clone()},uMid:{value:this.curAtmos.skyMid.clone()},uHorizon:{value:this.curAtmos.skyHorizon.clone()},uCloudTint:{value:this.curAtmos.cloudTint.clone()},uCloudBelly:{value:this.curAtmos.cloudBelly.clone()},uAuroraStrength:{value:this.curAtmos.auroraStrength},uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform},this.buildSkyDome(),this.dirLight=new Dt(o.sunDirColor.getHex(),o.sunIntensity),this.dirLight.position.set(24,42,-16),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(2048,2048),this.dirLight.shadow.camera.near=2,this.dirLight.shadow.camera.far=150,this.dirLight.shadow.camera.left=-38,this.dirLight.shadow.camera.right=38,this.dirLight.shadow.camera.top=38,this.dirLight.shadow.camera.bottom=-38,this.dirLight.shadow.bias=-45e-5,this.dirLight.shadow.normalBias=.03,t.add(this.dirLight),t.add(this.dirLight.target),this.fillLight=new Dt(o.fillDirColor.getHex(),o.fillIntensity),this.fillLight.position.set(-18,22,28),this.fillLight.castShadow=!1,t.add(this.fillLight),t.add(this.fillLight.target),this.hemiLight=new te(o.hemiSky.getHex(),o.hemiGround.getHex(),o.hemiIntensity),t.add(this.hemiLight),this.buildMoonAndSunrise(),this.buildLandmarkBeaconAndRays(),this.buildMountainHorizon(),this.buildTerrainAndPaths(),this.buildWisteriaSanctuary(),this.buildMistyCedarForestAndBridge(),this.buildRuinedShrineVillage(),this.buildMoonlitShrineCourtyard(),this.buildInstancedBraziers(),this.buildCatenaryFestoonLanterns(),this.buildInstancedUndergrowthAndLeaves(),this.buildLowMistWisps(),this.buildFallingRain(),this.buildThreadDome(),t.add(this.group)}buildSkyDome(){const t=new O(new vt(390,40,24),new Q({side:Rt,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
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
          }`}));this.group.add(t)}createWetGroundMaterial(t){const e=t==="earth"?0:t==="flagstone"?1:2,s=new it({color:16777215,roughness:t==="earth"?.68:.42,metalness:.06}),o=this.wetUniforms,i=x.COURTYARD_CENTER_Z;return s.customProgramCacheKey=()=>`nd-wet-ground-${e}`,s.onBeforeCompile=a=>{a.uniforms.uWetTime=o.uTime,a.uniforms.uWetDawn=o.uDawn,a.uniforms.uWetSkyHoriz=o.uSkyHoriz,a.uniforms.uWetSkyZenith=o.uSkyZenith,a.uniforms.uWetLightPos=o.uLightPos,a.uniforms.uWetLightCol=o.uLightCol,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
          varying vec3 vWetWorldPos;
          varying vec3 vWetWorldNorm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          vec4 ndWetWp = modelMatrix * vec4(transformed, 1.0);
          vWetWorldPos = ndWetWp.xyz;
          vec3 ndRawWn = mat3(modelMatrix) * objectNormal;
          vWetWorldNorm = ndRawWn / max(1e-4, length(ndRawWn));`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          #define ND_WET_MODE ${e}
          #define ND_MAX_LIGHTS ${ut}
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
          #include <opaque_fragment>`)},s}attachWindSway(t,e,s,o,i,a){var h;const n=this.sharedTimeUniform,l=(h=t.onBeforeCompile)==null?void 0:h.bind(t);t.customProgramCacheKey=()=>`nd-sway-${e}`,t.onBeforeCompile=(r,p)=>{l&&l(r,p),r.uniforms.uWindTime=n;const u=s==="hanging"?`pow(max(1e-4, clamp(-position.y / ${a.toFixed(2)}, 0.0, 1.0)), 1.55)`:s==="ground"?`pow(max(1e-4, clamp(position.y / ${a.toFixed(2)}, 0.0, 1.0)), 1.65)`:`clamp((position.y - 2.6) / ${a.toFixed(2)}, 0.0, 1.0)`;r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
          uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float ndWPhase = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.29;
          #else
            float ndWPhase = 0.0;
          #endif
          float ndWW = ${u};
          float ndWT = uWindTime * ${i.toFixed(2)} + ndWPhase;
          transformed.x += (sin(ndWT) * 0.72 + sin(ndWT * 2.13 + 1.3) * 0.28) * ${o.toFixed(3)} * ndWW;
          transformed.z += (cos(ndWT * 0.87 + 0.7) * 0.65) * ${(o*.68).toFixed(3)} * ndWW;`)}}prepareFormaPrototypes(){const t=this.assets;if(!t)return;const e=this.tex.shrineMasonry??this.tex.stonePath,s=Z({map:e,color:4346460,rimColor:9349562,rimStrength:.22,shadowLift:.16}),o=Z({map:e,color:5530735,rimColor:10138564,rimStrength:.22,shadowLift:.16}),i=Z({map:e,color:6583424,rimColor:11322065,rimStrength:.22,shadowLift:.16}),a=Z({map:e,color:3362122,rimColor:8103070,rimStrength:.2,shadowLift:.16}),n=Z({map:this.tex.woodPlanks,color:3425099,rimColor:8561077,rimStrength:.22,shadowLift:.18}),l=Z({map:this.tex.woodPlanks,color:4806236,rimColor:9480889,rimStrength:.2,shadowLift:.16}),h=Z({map:this.tex.bark,color:3556942,rimColor:8692920,rimStrength:.22,shadowLift:.18}),r={stone_dark:s,stone_mid:o,stone_light:i,stone_roof:s,stone_moss:a};this.toroProto=nt(t.toroLantern,{tex:this.tex,outlineThickness:.012,materialOverrides:{...r,lantern_glow:new K({color:16171611})}}),this.toroCyanProto=nt(t.toroLantern,{tex:this.tex,outlineThickness:.012,materialOverrides:{...r,stone_mid:Z({map:this.tex.stonePath,color:5400938,rimColor:8824221,rimStrength:.28,shadowLift:.18}),lantern_glow:new K({color:14677488})}}),this.toriiFreshProto=nt(t.myojinTorii,{tex:this.tex,outlineThickness:.015,materialOverrides:{...r,wood_dark:n,torii_red:Z({color:10892594,rimColor:14654610,rimStrength:.26,shadowLift:.14})}}),this.toriiWeatheredProto=nt(t.myojinTorii,{tex:this.tex,outlineThickness:.015,materialOverrides:{...r,wood_dark:n,torii_red:Z({color:8532015,rimColor:12749444,rimStrength:.22,shadowLift:.14})}}),this.shrineHallProto=nt(t.shrineHall,{tex:this.tex,outlineThickness:.012,skipOutlineMats:new Set(["roof_kawara","roof_tile_hi","roof_ridge","shoji_paper"]),materialOverrides:{...r,wood_dark:n,wood_cedar:l,wood_bark:h,shoji_paper:Z({map:this.tex.shojiPaper,color:15778924,emissive:14256680,emissiveMap:this.tex.shojiPaper,emissiveIntensity:.96,rimColor:16569198,rimStrength:.14}),roof_kawara:Z({map:this.tex.roofTiles,color:4479078,rimColor:9349562,rimStrength:.22,shadowLift:.16}),roof_tile_hi:Z({map:this.tex.roofTiles,color:5400695,rimColor:10270407,rimStrength:.24,shadowLift:.16}),roof_ridge:Z({map:this.tex.roofTiles,color:6387847,rimColor:11585750,rimStrength:.26,shadowLift:.16})}}),this.wisteriaArchProto=nt(t.wisteriaArch,{tex:this.tex,outlineThickness:.012,materialOverrides:{...r,wood_dark:n,wood_cedar:l,wood_bark:h,cedar_bark:h}});const p=t.courtyardProps.getObjectByName("courtyard_wall");p&&(this.wallSegProto=nt(p,{tex:this.tex,outlineThickness:.012,skipOutlineMats:new Set(["roof_kawara","roof_tile_hi","roof_ridge"]),materialOverrides:{...r,wood_dark:n,roof_kawara:Z({map:this.tex.roofTiles,color:4610664,rimColor:9481148,rimStrength:.22,shadowLift:.16})}}));const u=t.courtyardProps.getObjectByName("mossy_rock");u&&(this.rockProto=nt(u,{tex:this.tex,outlineThickness:.012,materialOverrides:r}));const d=t.courtyardProps.getObjectByName("bridge_post");d&&(this.bridgePostProto=nt(d,{tex:this.tex,outlineThickness:.012,materialOverrides:{wood_dark:n,torii_red:Z({color:10367536,rimColor:14588044,rimStrength:.24,shadowLift:.15})}}))}buildMoonAndSunrise(){this.moonGroup.position.set(0,46,-332),this.moonMat=new K({map:this.tex.moonSurface,color:15922422,fog:!1,transparent:!0,opacity:.98,depthWrite:!1});const t=new O(new q(62,62),this.moonMat);this.moonGroup.add(t);const e=document.createElement("canvas");e.width=256,e.height=256;const s=e.getContext("2d"),o=s.createRadialGradient(128,128,26,128,128,128);o.addColorStop(0,"rgba(182, 196, 208, 0.42)"),o.addColorStop(.38,"rgba(145, 161, 177, 0.20)"),o.addColorStop(.72,"rgba(96, 122, 138, 0.07)"),o.addColorStop(1,"rgba(76, 98, 113, 0)"),s.fillStyle=o,s.fillRect(0,0,256,256);const i=new Lt(e);i.colorSpace=zt,this.moonHaloMat=new K({map:i,transparent:!0,opacity:.78,blending:j,depthWrite:!1,fog:!1});const a=new O(new q(148,148),this.moonHaloMat);a.position.z=-3,this.moonGroup.add(a),this.group.add(this.moonGroup),this.sunGroup.position.set(0,-18,-312),this.sunMat=new K({color:15585954,transparent:!0,opacity:0,fog:!1,depthWrite:!1});const n=new O(new ee(18.5,32),this.sunMat);this.sunGroup.add(n);const l=document.createElement("canvas");l.width=512,l.height=512;const h=l.getContext("2d"),r=h.createRadialGradient(256,256,18,256,256,256);r.addColorStop(0,"rgba(244, 214, 162, 0.56)"),r.addColorStop(.32,"rgba(218, 172, 112, 0.24)"),r.addColorStop(.66,"rgba(182, 132, 86, 0.08)"),r.addColorStop(1,"rgba(160, 110, 72, 0)"),h.fillStyle=r,h.fillRect(0,0,512,512);for(let d=0;d<12;d++){const f=d/12*Math.PI*2+.14,w=d%2===0?.075:.042,v=h.createLinearGradient(256,256,256+Math.cos(f)*248,256+Math.sin(f)*248);v.addColorStop(0,"rgba(242, 212, 158, 0.16)"),v.addColorStop(.55,"rgba(210, 168, 112, 0.06)"),v.addColorStop(1,"rgba(180, 136, 86, 0)"),h.fillStyle=v,h.beginPath(),h.moveTo(256,256),h.arc(256,256,248,f-w,f+w),h.closePath(),h.fill()}const p=new Lt(l);p.colorSpace=zt,this.sunRaysMat=new K({map:p,transparent:!0,opacity:0,blending:j,depthWrite:!1,fog:!1});const u=new O(new q(195,195),this.sunRaysMat);u.position.z=-2,this.sunGroup.add(u),this.group.add(this.sunGroup)}buildLandmarkBeaconAndRays(){const t=x.COURTYARD_CENTER_Z-x.COURTYARD_RADIUS-4;this.beaconUniforms={uTime:this.sharedTimeUniform,uColor:{value:mt.wisteria.beaconColor.clone()},uOpacity:{value:.24}};const e=(h,r)=>new Q({transparent:!0,depthWrite:!1,fog:!1,blending:j,side:ne,uniforms:{uTime:this.beaconUniforms.uTime,uColor:this.beaconUniforms.uColor,uOpacity:this.beaconUniforms.uOpacity,uScale:{value:h},uPower:{value:r}},vertexShader:`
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
          }`}),s=new V(1.15,2.1,175,16,1,!0),o=new O(s,e(1,2.2));o.position.set(0,90,t),this.group.add(o);const i=new V(3.4,5.4,165,16,1,!0),a=new O(i,e(.36,1.8));a.position.set(0,85,t),this.group.add(a);const n=[[-14,24,-84,11,46,-.24],[15,26,-138,12,48,-.2],[-13,28,-206,13,52,-.22],[14,28,-210,12,50,.18]],l=new q(1,1);for(const[h,r,p,u,d,f]of n){const w=new Q({transparent:!0,depthWrite:!1,fog:!1,blending:j,side:st,uniforms:{uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform,uPhase:{value:h*.3+p*.05}},vertexShader:`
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
          }`}),v=new O(l,w);v.position.set(h,r,p),v.scale.set(u,d,1),v.rotation.z=f,this.group.add(v)}}buildMountainHorizon(){const t=o=>1-Math.sqrt(o*o+.16)/Math.sqrt(1.16),e=(o,i)=>{const a=.5+.5*Math.sin(o*2+i*1.1),n=t(Math.sin(o*3+i+.7)),l=t(Math.sin(o*6-i*1.3)),h=t(Math.sin(o*11+i*2.1)),r=.5+.5*Math.sin(o*19-i*.8),p=.5+.5*Math.sin(o*33+i*2.9),u=.2+a*.22+n*.24+l*.18+h*.11+r*.07+p*.04;return Math.min(.86,u)},s=(o,i,a,n,l,h,r)=>{const u=new V(o,o+22,1,144,7,!0),d=u.attributes.position,f=new Float32Array(d.count*3);for(let P=0;P<d.count;P++){const A=d.getX(P),b=d.getY(P),m=d.getZ(P),g=Math.atan2(A,-m),M=b+.5,T=1-.72*Math.exp(-(g*g)/r),D=e(g,n),_=Math.max(5,D*a*T),H=1-M*.18+Math.sin(g*29+M*6.5+n)*.022*M,G=Math.pow(Math.max(1e-4,M),.92);d.setXYZ(P,A*H,i+G*_,m*H);const W=rt(.74,1,M)*(.55+.45*Math.cos(g)),I=(1-rt(0,.36,M))*.2,L=.78+M*.14+W*.24+I,z=.94+.08*Math.sin(g*37+M*9+n);f[P*3]=L*z*.94,f[P*3+1]=L*z*.99,f[P*3+2]=L*z*1.04}u.setAttribute("color",new et(f,3)),u.computeVertexNormals();const w=new y(l),v=new K({color:w.clone(),vertexColors:!0,side:Rt,fog:!1});this.ridgeMats.push({mat:v,baseColor:w,fogMix:h});const k=new O(u,v);k.position.set(0,0,x.COURTYARD_CENTER_Z+48),this.group.add(k)};s(126,-10,36,1.4,2373186,.38,.22),s(188,-12,54,3.2,3558748,.62,.2),s(256,-14,70,5.1,5400437,.82,.18)}sampleTerrainMeshY(t,e){let s=R(0,e);if(e<x.BRIDGE_START_Z+2.5&&e>x.BRIDGE_END_Z-2.5){const a=Math.min(Math.abs(e-(x.BRIDGE_START_Z+2.5)),Math.abs(e-(x.BRIDGE_END_Z-2.5))),n=Math.min(1,a/5.5);s=B.lerp(s,-14,n)}const o=Math.abs(t),i=e<-170?25.5:e<x.FOREST_END_Z?10.8:7.8;if(o>i){const a=(o-i)*.5+Math.sin(e*.14+t*.17)*2.2;s+=Math.max(0,a)}return s-.08}buildTerrainAndPaths(){const t=this.createWetGroundMaterial("earth"),e=this.createWetGroundMaterial("flagstone"),s=this.createWetGroundMaterial("plaza"),o=48,i=120,a=new q(128,296,o,i);a.rotateX(-Math.PI*.5);const n=a.attributes.position;for(let g=0;g<n.count;g++){const M=n.getX(g),T=n.getZ(g)-114;n.setZ(g,T),n.setY(g,this.sampleTerrainMeshY(M,T))}a.computeVertexNormals();const l=new O(a,t);l.receiveShadow=!0,this.group.add(l);const h=Mt(7.6,20.5,x.WISTERIA_END_Z-.5,6,44,.03,2.6,21),r=new O(h,e);r.receiveShadow=!0,this.group.add(r);const p=Z({map:this.tex.stonePath,color:5662320,rimColor:10073028,rimStrength:.24,shadowLift:.18}),u=new at(.48,.24,1.56),d=[],f=new lt;for(let g=19;g>=-46;g-=1.65)for(const M of[-1,1]){const T=.88+(Math.abs(Math.round(g*10))+(M>0?3:0))%4*.08;f.position.set(M*3.92,R(0,g)+.08,g),f.rotation.set(0,Math.sin(g*1.7+M)*.045,0),f.scale.set(1,T,1),f.updateMatrix(),d.push(f.matrix.clone())}for(let g=-101;g>=-163;g-=2.2)if(!(Math.abs(g+132)<4||Math.abs(g+150)<3.5))for(const M of[-1,1]){const T=R(0,g),D=R(0,g-1.1),_=Math.atan2(D-T,1.1);f.position.set(M*5.85,T+.09,g),f.rotation.set(_,Math.sin(g*2.1+M)*.06,0),f.scale.set(1.05,.82+E(g+M*9)*.35,1.25),f.updateMatrix(),d.push(f.matrix.clone())}const w=new Y(u,p,d.length);for(let g=0;g<d.length;g++)w.setMatrixAt(g,d[g]);w.receiveShadow=!0,w.castShadow=!0,w.instanceMatrix.needsUpdate=!0,this.group.add(w);const v=Mt(6.6,x.WISTERIA_END_Z+.4,x.BRIDGE_START_Z+.1,6,24,.04,2.2,8),k=new O(v,e);k.receiveShadow=!0,this.group.add(k);const P=Mt(11.6,x.BRIDGE_END_Z-.1,x.VILLAGE_END_Z-.6,8,56,.05,3.8,22),A=new O(P,e);A.receiveShadow=!0,this.group.add(A);const b=Z({map:this.tex.stonePath,color:6056564,rimColor:10664649,rimStrength:.24,shadowLift:.16});for(let g=0;g<6;g++){const M=(g+1)/6,T=new O(new at(11.2,.26,1.56),b);T.position.set(0,2+M*1.2-.09,x.VILLAGE_END_Z-g*1.35-.65),T.receiveShadow=!0,T.castShadow=!0,this.group.add(T)}const m=new O(new V(x.COURTYARD_RADIUS+1.5,x.COURTYARD_RADIUS+2.6,.52,48),s);m.position.set(0,2.97,x.COURTYARD_CENTER_Z),m.receiveShadow=!0,this.group.add(m)}registerLightAnchor(t){this.lightAnchors.push(t)}addStoneLantern(t,e,s,o=!1,i="warm"){const a=i==="cyan"?this.toroCyanProto??this.toroProto:this.toroProto,n=a?a.clone():new ct;n.position.set(t,e,s),this.group.add(n);const l=i==="cyan";(o||l)&&this.registerLightAnchor({x:t,y:e+2.05,z:s,color:new y(l?10279889:16031810),reflColor:new y(l?7258808:14711124),intensity:l?5.2:5.4,distance:l?16:17,decay:1.45,reflStrength:l?.56:.44,phase:t*1.3+s*.7,flickerAmp:l?.05:.11,isCyan:l})}addBrazier(t,e,s,o=1){this.brazierPositions.push([t,e,s,o]),this.registerLightAnchor({x:t,y:e+1.38*o,z:s,color:new y(15429421),reflColor:new y(15235650),intensity:5.4*o,distance:13.5,decay:1.55,reflStrength:.64*o,phase:t*2.1+s*.9,flickerAmp:.16,isCyan:!1})}addToriiGate(t,e,s,o=1,i=!1){const a=i?this.toriiWeatheredProto:this.toriiFreshProto,n=a?a.clone():new ct;n.position.set(t,e,s),n.scale.setScalar(o),this.group.add(n)}addMossyRock(t,e,s,o=1,i=1,a=1,n=0){if(!this.rockProto)return;const l=this.rockProto.clone();l.position.set(t,e-.12,s),l.rotation.y=n,l.scale.set(o,i,a),this.group.add(l)}buildWisteriaRacemeGeometry(){const t=[],e=new V(.018,.01,1.52,4);e.translate(0,-.76,0);const s=e.index?e.toNonIndexed():e.clone();e.dispose();const o=s.getAttribute("position").count,i=new Float32Array(o*3);for(let p=0;p<o;p++)i[p*3]=.24,i[p*3+1]=.3,i[p*3+2]=.28;s.setAttribute("color",new et(i,3)),t.push(s);const a=new y(6507414),n=new y(10191060),l=new y(13812466),h=new y,r=11;for(let p=0;p<r;p++){const u=p/(r-1),d=-.1-u*1.48,f=B.lerp(.155,.045,Math.pow(u,.85)),w=p*2.39996,v=(1-u)*.055,k=new St(f,0);k.scale(1,1.32,1),k.rotateY(w),k.translate(Math.cos(w)*v,d,Math.sin(w)*v);const P=k.index?k.toNonIndexed():k.clone();k.dispose();const A=P.getAttribute("position").count,b=new Float32Array(A*3);u<.5?h.copy(a).lerp(n,u*2):h.copy(n).lerp(l,(u-.5)*2);const m=P.getAttribute("position");for(let g=0;g<A;g++){const M=.86+.18*Math.sin(m.getX(g)*14+p);b[g*3]=h.r*M,b[g*3+1]=h.g*M,b[g*3+2]=h.b*M}P.setAttribute("color",new et(b,3)),t.push(P)}return $(t,!0)}buildWisteriaSanctuary(){const t=new lt;this.addBrazier(-3.85,0,8.2,.96),this.addBrazier(3.85,0,8.2,.96),this.addStoneLantern(-4.7,0,12.2,!0,"cyan"),this.addStoneLantern(4.7,0,12.2,!0,"warm"),this.addMossyRock(-6.4,0,13.8,1.35,1,1.15,.4),this.addMossyRock(6.5,0,14.2,1.25,.92,1.2,1.9),this.addMossyRock(-6.2,0,7.6,1.1,.82,1,2.4),this.addMossyRock(6.3,0,7.2,1.15,.88,1.05,1.1);for(let d=4;d>=-44;d-=8){if(this.wisteriaArchProto){const f=this.wisteriaArchProto.clone();f.position.set(0,0,d),this.group.add(f)}if(Math.abs(d)%16===4){const f=d===-12;this.addStoneLantern(-4.65,0,d-4,d>=-36,"warm"),this.addStoneLantern(4.65,0,d-4,d>=-36,f?"cyan":"warm")}this.addMossyRock(-6.5,0,d-2,1.18,.95,1.1,d*.7),this.addMossyRock(6.6,0,d-5,1.28,1.05,1,d*1.1)}this.addBrazier(-3.95,0,-21.5,.92),this.addBrazier(3.95,0,-21.5,.92),this.addBrazier(-4.15,0,-45.2,1.05),this.addBrazier(4.15,0,-45.2,1.05);const e=[];for(let d=4;d>=-44;d-=8)for(let f=0;f<38;f++){const v=(f/37-.5)*9+Math.sin(f*7.1+d)*.28,k=d-4+Math.cos(f*5.3+d)*3.85,P=5.32-.019*v*v,A=Math.abs(v),b=A<2?.42+(f*13+Math.abs(d))%6*.055:.76+(f*17+Math.abs(d))%8*.085+(A>3.1?.34:.06),m=.85+f%4*.12;t.position.set(v,P,k),t.rotation.set(Math.sin(f+d)*.04,f*1.15,Math.cos(f*1.3+d)*.04),t.scale.set(m,b,m),t.updateMatrix(),e.push(t.matrix.clone())}const s=this.buildWisteriaRacemeGeometry(),o=new it({color:16777215,vertexColors:!0,roughness:.78,metalness:.02,emissive:new y(4928888),emissiveIntensity:.44});this.attachWindSway(o,"wisteria","hanging",.14,1.55,1.6);const i=new Y(s,o,e.length),a=[new y(16051455),new y(14997242),new y(14470389),new y(16246002)];for(let d=0;d<e.length;d++)i.setMatrixAt(d,e[d]),i.setColorAt(d,a[d%a.length]);i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.group.add(i);const n=new Et;n.moveTo(0,-.055),n.bezierCurveTo(.036,-.028,.038,.026,0,.058),n.bezierCurveTo(-.038,.026,-.036,-.028,0,-.055);const l=new _t(n,4);l.rotateX(-Math.PI*.5);const h=new K({color:16777215,transparent:!0,opacity:.62,depthWrite:!1}),r=340,p=new Y(l,h,r),u=[new y(11705048),new y(10125508),new y(13285094),new y(13610697)];for(let d=0;d<r;d++){const f=d%2===0?-1:1,w=Math.pow(E(d*3.7),.65),v=f*(1.35+w*2.55)+(E(d*9.1)-.5)*.6,k=18.5-E(d*5.3)*65.5,P=.62+E(d*11.7)*.68;t.position.set(v,.042+d%3*.002,k),t.rotation.set(0,E(d*2.3)*Math.PI*2,0),t.scale.set(P,1,P*(.8+E(d*7.9)*.45)),t.updateMatrix(),p.setMatrixAt(d,t.matrix),p.setColorAt(d,u[d%u.length])}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),this.group.add(p),this.addToriiGate(0,0,x.WISTERIA_END_Z,1.06,!1)}buildCedarArchetype(){const t=[],e=new V(.42,.92,5.2,7);e.translate(0,-1,0),t.push(e);const s=new V(.3,.44,5.2,7);s.translate(.05,4,.03),s.rotateZ(-.02),t.push(s);const o=new V(.12,.3,5.6,6);o.translate(-.03,9.1,-.02),t.push(o);const i=[[0,5.2,.85,.72,2.3],[2.1,6.4,.88,.68,2.2],[4.2,7.6,.82,.64,1.9],[1.1,8.9,.78,.58,1.6]];for(const[r,p,u,d,f]of i){const w=new V(.05,.13,f,5);w.translate(0,f*.5,0),w.rotateZ(u),w.rotateY(r),w.translate(0,p,0),t.push(w)}const a=new S(0,8.8,0),n=[],l=[{y:5.5,count:4,ringR:1.55,rx:1.75,ry:.92,rz:1.65},{y:7.4,count:4,ringR:1.25,rx:1.55,ry:.9,rz:1.48},{y:9.4,count:3,ringR:.92,rx:1.32,ry:.88,rz:1.26},{y:11.2,count:2,ringR:.45,rx:1.02,ry:.85,rz:.98}];let h=1;for(const r of l)for(let p=0;p<r.count;p++){const u=p/r.count*Math.PI*2+r.y*.57,d=.86+E(h*4.3)*.28,f=Math.cos(u)*r.ringR*d,w=Math.sin(u)*r.ringR*d,v=r.y+(E(h*7.1)-.5)*.45;n.push(bt(f,v,w,r.rx*d,r.ry,r.rz*d,h*1.9,a,1,.36,1.08)),h++}return n.push(bt(0,12.6,0,.86,1.05,.84,99.1,a,1,.52,1.14)),{trunk:$(t,!1),canopy:$(n,!0)}}buildMapleArchetype(){const t=[],e=new V(.36,.8,4.6,7);e.translate(0,-.9,0),t.push(e);const s=new V(.26,.37,3.2,6);s.rotateZ(.08),s.translate(-.12,2.9,.04),t.push(s);const o=[[.3,.52,3.3],[2.4,.58,3.1],[4.5,.46,3.5]];for(const[l,h,r]of o){const p=new V(.08,.19,r,5);p.translate(0,r*.5,0),p.rotateZ(h),p.rotateY(l),p.translate(-.18,4.1,.04),t.push(p)}const i=new S(0,6.8,0),a=[];return[[-1.85,6.1,.85,1.95,.98,1.75],[1.75,6.3,.95,1.85,.95,1.72],[.15,5.9,-1.85,1.92,.94,1.68],[-1.55,6.5,-1.25,1.65,.92,1.55],[1.62,6.6,-1.1,1.62,.9,1.52],[-.75,7.6,.72,1.65,1.02,1.58],[.92,7.7,.42,1.58,.98,1.52],[.05,7.5,-.82,1.62,.96,1.55],[0,8.6,.05,1.48,.98,1.42]].forEach(([l,h,r,p,u,d],f)=>{a.push(bt(l,h,r,p,u,d,31.4+f*2.7,i,1,.34,1.12))}),{trunk:$(t,!1),canopy:$(a,!0)}}buildDeadSnagGeometry(){const t=[],e=new V(.28,.68,6.6,6);e.rotateZ(.08),e.translate(-.15,.1,0),t.push(e);const s=new V(.14,.28,3.8,5);s.rotateZ(-.14),s.rotateX(.08),s.translate(-.12,5.1,.12),t.push(s);const o=[[.4,3.4,.72,2.8],[2.5,4.2,.65,2.5],[4.3,5.1,.78,2.3],[1.3,6.2,.55,1.9],[3.6,6.5,.62,1.7]];for(const[i,a,n,l]of o){const h=new V(.03,.11,l,4);h.translate(0,l*.5,0),h.rotateZ(n),h.rotateY(i),h.translate(-.12,a,.08),t.push(h);const r=new V(.015,.04,l*.52,4);r.translate(0,l*.26,0),r.rotateZ(n-.42),r.rotateY(i+.5),r.translate(-.12-Math.sin(n)*Math.cos(i)*l*.55,a+Math.cos(n)*l*.55,.08+Math.sin(n)*Math.sin(i)*l*.55),t.push(r)}return $(t,!1)}buildMistyCedarForestAndBridge(){const t=[],e=[];for(let L=18;L>=-212;L-=7)for(const z of[-1,1]){const F=L<-168?29:L<x.FOREST_END_Z?15.2:9.2;for(let U=0;U<2;U++){const N=L*1.7+U*13.1+z*7.3,ht=Math.sin(N)*2.5,pt=Math.cos(L*2.3+U*1.9)*2.2,J=z*(F+U*8.4)+ht,X=L+pt;if(X<x.BRIDGE_START_Z+1&&X>x.BRIDGE_END_Z-1&&Math.abs(J)<13.5||X<-118&&X>-162&&Math.abs(J)<20.5||X<-174&&Math.hypot(J,X-x.COURTYARD_CENTER_Z)<31.5||X<x.BRIDGE_START_Z+2.5&&X>x.BRIDGE_END_Z-2.5&&Math.abs(J)<17)continue;const dt=this.sampleTerrainMeshY(J,X)-.55,ot=.86+E(N*2.3)*.44;E(N*5.7)<(X<-48&&X>-176?.38:.28)?e.push([J,dt,X,ot]):t.push([J,dt,X,ot])}}const s=new it({map:this.tex.bark,color:3885391,roughness:.78,metalness:.04}),o=new lt,i=this.buildCedarArchetype(),a=new it({color:16777215,vertexColors:!0,roughness:.82,metalness:.02,emissive:new y(793376),emissiveIntensity:.55});this.attachWindSway(a,"cedar","canopy",.16,.92,10.5);const n=new Y(i.trunk,s,t.length),l=new Y(i.canopy,a,t.length);n.castShadow=!0,n.receiveShadow=!0,l.castShadow=!0,l.receiveShadow=!0;const h=[new y(2178370),new y(2639693),new y(1914171),new y(3232858)];t.forEach(([L,z,F,U],N)=>{o.position.set(L,z,F),o.rotation.set(0,N*1.47,(E(N*3.1)-.5)*.05),o.scale.set(U,U*(.94+N%3*.09),U),o.updateMatrix(),n.setMatrixAt(N,o.matrix),l.setMatrixAt(N,o.matrix),l.setColorAt(N,h[N%h.length])}),n.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.group.add(n,l);const r=this.buildMapleArchetype(),p=new it({color:16777215,vertexColors:!0,roughness:.8,metalness:.02,emissive:new y(1707022),emissiveIntensity:.42});this.attachWindSway(p,"maple","canopy",.19,1.05,8.2);const u=new Y(r.trunk,s,e.length),d=new Y(r.canopy,p,e.length);u.castShadow=!0,u.receiveShadow=!0,d.castShadow=!0,d.receiveShadow=!0;const f=[new y(8137005),new y(6496291),new y(7754051),new y(8938034),new y(6104362)];e.forEach(([L,z,F,U],N)=>{o.position.set(L,z,F),o.rotation.set(0,N*2.13,(E(N*6.7)-.5)*.06),o.scale.set(U*1.06,U*(.9+N%3*.08),U*1.06),o.updateMatrix(),u.setMatrixAt(N,o.matrix),d.setMatrixAt(N,o.matrix),d.setColorAt(N,f[N%f.length])}),u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),this.group.add(u,d);const w=this.buildDeadSnagGeometry(),v=[[-10.5,1.2,-73,1.15],[11.2,1.4,-75.5,1.05],[-11.4,1.9,-97.5,1.22],[10.8,1.8,-99.8,1.08],[-19.5,4.5,-168,1.35],[20.2,4.6,-169.5,1.25],[-26,3,-218,1.45],[26.5,3,-217,1.38]],k=new Y(w,s,v.length);v.forEach(([L,z,F,U],N)=>{o.position.set(L,this.sampleTerrainMeshY(L,F)-.5,F),o.rotation.set(0,N*1.7+.4,0),o.scale.setScalar(U),o.updateMatrix(),k.setMatrixAt(N,o.matrix)}),k.instanceMatrix.needsUpdate=!0,this.group.add(k);const P=new it({map:this.tex.woodPlanks,color:15131356,emissive:new y(4874352),emissiveMap:this.tex.woodPlanks,emissiveIntensity:.78,roughness:.22,metalness:.14}),A=Z({color:10367536,rimColor:15113360,rimStrength:.28,shadowLift:.16}),b=Z({color:3490892,rimColor:8036018,rimStrength:.18,shadowLift:.14}),m=16,M=(x.BRIDGE_START_Z-x.BRIDGE_END_Z)/m,T=[],D=[],_=[];for(let L=0;L<m;L++){const z=x.BRIDGE_START_Z-(L+.5)*M,F=R(0,z),U=R(0,z-M*.5),N=R(0,z+M*.5),ht=Math.atan2(U-N,M),pt=new at(6.3,.36,M+.16);pt.rotateX(ht),pt.translate(0,F-.18,z),T.push(pt);for(const J of[-1,1]){const X=new at(.28,.48,M+.16);X.rotateX(ht),X.translate(J*2.85,F-.48,z),D.push(X);const ft=new at(.18,.14,M+.14);ft.rotateX(ht),ft.translate(J*2.95,F+1.15,z),_.push(ft);const dt=new at(.12,.1,M+.14);if(dt.rotateX(ht),dt.translate(J*2.95,F+.62,z),_.push(dt),L%3===0||L===m-1)if(this.bridgePostProto){const ot=this.bridgePostProto.clone();ot.position.set(J*2.95,F-.12,z),this.group.add(ot)}else{const ot=new O(new at(.24,1.45,.24),A);ot.position.set(J*2.95,F+.62,z),Te(ot,.015),this.group.add(ot)}}}const H=new O($(T,!1),P);H.receiveShadow=!0,H.castShadow=!0;const G=new O($(D,!1),b),W=new O($(_,!1),A);W.castShadow=!0,this.group.add(H,G,W),this.chasmUniforms={uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform};const I=(L,z,F)=>{const U=new Q({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...At.clone(Pt.fog),uTime:this.chasmUniforms.uTime,uDawn:this.chasmUniforms.uDawn,uSpeed:{value:z},uAlpha:{value:F}},vertexShader:`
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
          }`}),N=new O(new q(98,40),U);N.rotation.x=-Math.PI*.5,N.position.set(0,L,(x.BRIDGE_START_Z+x.BRIDGE_END_Z)*.5),this.group.add(N)};I(-8.2,.8,.72),I(-5.4,-.55,.42),this.addBrazier(-3.65,R(0,-72.6),-72.6,1),this.addBrazier(3.65,R(0,-72.6),-72.6,1),this.addBrazier(-3.65,R(0,-99.4),-99.4,1),this.addBrazier(3.65,R(0,-99.4),-99.4,1),this.registerLightAnchor({x:0,y:R(0,-86)+2.8,z:-86,color:new y(9357522),reflColor:new y(6735036),intensity:5.6,distance:20,decay:1.4,reflStrength:.36,phase:1.4,flickerAmp:.05,isCyan:!0}),this.addStoneLantern(-4.2,R(0,-64),-64,!0,"cyan"),this.addStoneLantern(4.2,R(0,-64),-64,!0,"warm"),this.addStoneLantern(4.4,R(0,-106),-106,!0,"warm"),this.addStoneLantern(-4.4,R(0,-106),-106,!1,"cyan"),this.addMossyRock(-5.8,R(0,-68),-68,1.5,1.2,1.4,.6),this.addMossyRock(5.9,R(0,-70),-70,1.35,1.05,1.3,1.8),this.addMossyRock(-5.7,R(0,-102),-102,1.45,1.15,1.35,.3),this.addMossyRock(5.8,R(0,-102),-102,1.4,1.1,1.5,2.1),this.addToriiGate(0,R(0,x.FOREST_END_Z),x.FOREST_END_Z,1.14,!0)}addRuinedShrineBuilding(t,e,s,o,i=1){const a=this.shrineHallProto?this.shrineHallProto.clone():new ct;a.position.set(t,e,s),a.rotation.y=o,a.scale.setScalar(i),this.group.add(a)}addCrimsonVeinPatch(t,e,s){const i=new q(s*2,s*2,16,16);i.rotateX(-Math.PI*.5);const a=i.attributes.position,n=new Float32Array(a.count*3);for(let r=0;r<a.count;r++){const p=a.getX(r),u=a.getZ(r),d=e+u,f=R(0,d);a.setXYZ(r,t+p,f+.075,d);const w=Math.hypot(p,u)/Math.max(.01,s),v=1-rt(.7,.98,w);n[r*3]=v,n[r*3+1]=v,n[r*3+2]=v}i.setAttribute("color",new et(n,3)),i.computeVertexNormals();const l=new K({map:this.tex.crimsonVeins,color:15222832,vertexColors:!0,transparent:!0,opacity:.78,blending:j,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),h=new O(i,l);this.veinMeshes.push({mesh:h,mat:l}),this.group.add(h)}buildRuinedShrineVillage(){this.addRuinedShrineBuilding(-14.2,R(0,-126),-126,Math.PI*.42,1.05),this.addRuinedShrineBuilding(14.2,R(0,-132),-132,-Math.PI*.42,1.08),this.addRuinedShrineBuilding(-14.8,R(0,-149),-149,Math.PI*.46,1.12),this.addRuinedShrineBuilding(14.5,R(0,-153),-153,-Math.PI*.46,1.02);for(const[t,e]of[[-10.2,-126],[10.2,-132],[-10.4,-149],[10.2,-153]])this.registerLightAnchor({x:t,y:R(0,e)+2.2,z:e,color:new y(14851134),reflColor:new y(14257978),intensity:4,distance:15,decay:1.5,reflStrength:.42,phase:t+e,flickerAmp:.05,isCyan:!1});this.addCrimsonVeinPatch(0,-134,5.6),this.addCrimsonVeinPatch(-4.2,-148,4.6),this.addCrimsonVeinPatch(4,-156,5),this.addBrazier(-5.2,R(0,-118.2),-118.2,1.02),this.addBrazier(5.2,R(0,-118.2),-118.2,1.02),this.addBrazier(-5.8,R(0,-139.5),-139.5,1.05),this.addBrazier(5.8,R(0,-139.5),-139.5,1.05),this.addBrazier(-5.4,R(0,-163.2),-163.2,1.1),this.addBrazier(5.4,R(0,-163.2),-163.2,1.1),this.addStoneLantern(-6.4,R(0,-132),-132,!0,"cyan"),this.addStoneLantern(6.4,R(0,-132),-132,!0,"warm"),this.addStoneLantern(-6.4,R(0,-152),-152,!0,"warm"),this.addStoneLantern(6.4,R(0,-152),-152,!0,"warm"),this.addMossyRock(-9.5,R(0,-140),-140,1.25,.85,1.1,.9),this.addMossyRock(9.8,R(0,-144),-144,1.3,.95,1,2.3),this.addMossyRock(-8.8,R(0,-121),-121,1.1,.78,1.05,1.6),this.addMossyRock(9.2,R(0,-160),-160,1.2,.82,1.15,.5),this.addToriiGate(0,R(0,x.VILLAGE_END_Z+1),x.VILLAGE_END_Z+1,1.32,!0)}buildMoonlitShrineCourtyard(){const e=x.COURTYARD_CENTER_Z;this.addRuinedShrineBuilding(-25.8,3.2,e+2,Math.PI*.5,1.36),this.addRuinedShrineBuilding(25.8,3.2,e+2,-Math.PI*.5,1.36),this.addRuinedShrineBuilding(-22.5,3.2,e-14.5,Math.PI*.28,1.15),this.addRuinedShrineBuilding(22.5,3.2,e-14.5,-Math.PI*.28,1.15);for(let p=0;p<20;p++){const u=p/20*Math.PI*2,d=(u*180/Math.PI+360)%360;if(d>72&&d<108)continue;const f=Math.cos(u)*(x.COURTYARD_RADIUS+.9),w=e+Math.sin(u)*(x.COURTYARD_RADIUS+.9);if(this.wallSegProto){const v=this.wallSegProto.clone();v.position.set(f,3.2,w),v.rotation.y=-u+Math.PI*.5,this.group.add(v)}}const s=[[-18.8,e-12.2,1.45,.92,1.25,.4],[18.8,e-12.2,1.35,.88,1.32,1.9],[-17.2,e+15.2,1.15,.78,1.12,2.7],[17.2,e+15.2,1.22,.82,1.05,.8],[-21.2,e-2.5,1.1,.72,1.2,1.3],[21.4,e+5,1.25,.8,1.1,2.2],[-11.8,e-20.4,1.35,.9,1.2,.7],[12,e-20.2,1.28,.84,1.15,2.5],[-9.5,e+20.8,1,.65,.95,1.1],[9.5,e+20.8,1.05,.68,.98,2.9]];for(const[p,u,d,f,w,v]of s)this.addMossyRock(p,3.2,u,d,f,w,v);const o=Z({map:this.tex.stonePath,color:5399148,rimColor:10138562,rimStrength:.22,shadowLift:.16}),i=new at(.92,.42,.62),a=new V(.42,.46,.72,10),n=new lt,l=new Y(i,o,24),h=new Y(a,o,10);for(let p=0;p<24;p++){const u=p/24*Math.PI*2+.22,d=(u*180/Math.PI+360)%360,f=d>68&&d<112?23.2:19.6+E(p*4.7)*3.1;n.position.set(Math.cos(u)*f,3.2+.14,e+Math.sin(u)*f),n.rotation.set((E(p*2.1)-.5)*.28,E(p*5.9)*Math.PI*2,(E(p*3.3)-.5)*.22),n.scale.set(.65+E(p*7.3)*.8,.6+E(p*8.1)*.9,.7+E(p*9.7)*.7),n.updateMatrix(),l.setMatrixAt(p,n.matrix)}l.receiveShadow=!0,l.castShadow=!0,l.instanceMatrix.needsUpdate=!0,[.42,.92,2.22,2.75,3.48,3.92,4.45,5.02,5.48,5.92].forEach((p,u)=>{const d=20.6+u%3*.8,f=u%2===1;n.position.set(Math.cos(p)*d,3.2+(f?.34:.32),e+Math.sin(p)*d),n.rotation.set(f?Math.PI*.46:.05,p+u,f?.2:.04),n.scale.setScalar(.82+u%3*.22),n.updateMatrix(),h.setMatrixAt(u,n.matrix)}),h.receiveShadow=!0,h.castShadow=!0,h.instanceMatrix.needsUpdate=!0,this.group.add(l,h),this.addToriiGate(0,3.2,e-x.COURTYARD_RADIUS-2.2,1.68,!1),this.addBrazier(-6.6,3.2,e+19.6,1.15),this.addBrazier(6.6,3.2,e+19.6,1.15),this.addBrazier(-19.2,3.2,e+6.8,1.15),this.addBrazier(19.2,3.2,e+6.8,1.15),this.addBrazier(-18.6,3.2,e-10.2,1.18),this.addBrazier(18.6,3.2,e-10.2,1.18),this.addBrazier(-7.8,3.2,e-20.6,1.24),this.addBrazier(7.8,3.2,e-20.6,1.24),this.addStoneLantern(-13.8,3.2,e+15.2,!0,"cyan"),this.addStoneLantern(13.8,3.2,e+15.2,!0,"warm"),this.addStoneLantern(-15.5,3.2,e-14.5,!0,"warm"),this.addStoneLantern(15.5,3.2,e-14.5,!0,"warm"),this.addCrimsonVeinPatch(0,e,16.5)}buildInstancedBraziers(){const t=this.brazierPositions.length;if(t===0)return;const e=[];for(let _=0;_<3;_++){const H=_/3*Math.PI*2+.3,G=new V(.036,.026,1.08,5);G.rotateZ(.24),G.translate(.18,.5,0),G.rotateY(H),e.push(G);const W=new at(.11,.06,.11);W.translate(Math.cos(H)*.31,.03,Math.sin(H)*.31),e.push(W)}const s=new Tt(.24,.022,4,12);s.rotateX(Math.PI*.5),s.translate(0,.46,0),e.push(s);const o=new V(.42,.2,.24,10);o.translate(0,.96,0),e.push(o);const i=new Tt(.44,.042,5,12);i.rotateX(Math.PI*.5),i.translate(0,1.08,0),e.push(i);const a=$(e,!1),n=new it({color:2502966,roughness:.48,metalness:.55}),l=new Y(a,n,t);l.castShadow=!0,l.receiveShadow=!0;const h=new vt(.36,8,5);h.scale(1,.28,1),h.translate(0,1.06,0);const r=new K({color:16026664}),p=new Y(h,r,t),u=[];for(let _=0;_<3;_++){const H=new q(.76,1.12,4,6);H.translate(0,.52,0),H.rotateY(_/3*Math.PI),u.push(H)}const d=$(u,!1);this.flameUniforms={uTime:this.sharedTimeUniform,uDawn:this.sharedDawnUniform};const f=new Q({transparent:!0,depthWrite:!1,blending:j,side:st,uniforms:this.flameUniforms,vertexShader:`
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
        }`}),w=new Y(d,f,t),v=new q(3.2,3.2),k=new Q({transparent:!0,depthWrite:!1,blending:j,uniforms:this.flameUniforms,vertexShader:`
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
        }`}),P=new Y(v,k,t),A=new lt;this.brazierPositions.forEach(([_,H,G,W],I)=>{A.position.set(_,H,G),A.rotation.set(0,E(I*4.1)*Math.PI*2,0),A.scale.setScalar(W),A.updateMatrix(),l.setMatrixAt(I,A.matrix),p.setMatrixAt(I,A.matrix),P.setMatrixAt(I,A.matrix),A.position.set(_,H+1.04*W,G),A.updateMatrix(),w.setMatrixAt(I,A.matrix)}),l.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,this.group.add(l,p,w,P);const b=7,m=t*b,g=new Float32Array(m*3),M=new Float32Array(m*3);for(let _=0;_<t;_++){const[H,G,W,I]=this.brazierPositions[_];for(let L=0;L<b;L++){const z=_*b+L;g[z*3]=H,g[z*3+1]=G+1.15*I,g[z*3+2]=W,M[z*3]=E(z*3.1+1.7),M[z*3+1]=E(z*7.3+2.9),M[z*3+2]=I}}const T=new yt;T.setAttribute("position",new et(g,3)),T.setAttribute("aSeed",new et(M,3));const D=new Q({transparent:!0,depthWrite:!1,blending:j,uniforms:this.flameUniforms,vertexShader:`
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
        }`});this.group.add(new Xt(T,D))}buildCatenaryFestoonLanterns(){const t=[];for(let I=4;I>=-44;I-=8)t.push({a:new S(-4.15,4.95,I),b:new S(4.15,4.95,I),sag:.78,lanterns:5});t.push({a:new S(-4.2,4.85,4),b:new S(-4.65,2.75,12.1),sag:.45,lanterns:3}),t.push({a:new S(4.2,4.85,4),b:new S(4.65,2.75,12.1),sag:.45,lanterns:3});const e=[[[-10.4,-124],[10.4,-130],7],[[10.4,-134],[-10.6,-142],7],[[-10.8,-147],[10.4,-152],7],[[-10.2,-154],[10.2,-160],6]];for(const[[I,L],[z,F],U]of e)t.push({a:new S(I,R(0,L)+5.15,L),b:new S(z,R(0,F)+5.15,F),sag:1.35,lanterns:U});const s=3.2,o=x.COURTYARD_CENTER_Z;t.push({a:new S(-19.5,s+5.6,o+10.5),b:new S(-7,s+4.3,o+19.6),sag:1.05,lanterns:5},{a:new S(19.5,s+5.6,o+10.5),b:new S(7,s+4.3,o+19.6),sag:1.05,lanterns:5},{a:new S(-20.4,s+5.8,o-4),b:new S(-17.8,s+5.4,o-14.5),sag:.72,lanterns:4},{a:new S(20.4,s+5.8,o-4),b:new S(17.8,s+5.4,o-14.5),sag:.72,lanterns:4});const i=[],a=[],n=new S(0,1,0),l=new S,h=new S,r=new S,p=new S,u=new It,d=(I,L,z)=>{z.lerpVectors(I.a,I.b,L),z.y-=4*I.sag*L*(1-L)};for(const I of t){for(let z=0;z<10;z++){d(I,z/10,l),d(I,(z+1)/10,h),r.subVectors(h,l);const F=r.length();if(F<.01)continue;p.addVectors(l,h).multiplyScalar(.5),u.setFromUnitVectors(n,r.divideScalar(F));const U=new V(.014,.014,F+.02,4,1,!0);U.applyQuaternion(u),U.translate(p.x,p.y,p.z),i.push(U)}for(let z=1;z<=I.lanterns;z++){const F=z/(I.lanterns+1),U=new S;d(I,F,U),a.push(U)}}const f=new K({color:1713708});this.group.add(new O($(i,!1),f));const w=new vt(.145,7,6);w.scale(1,1.32,1);const v=[],k=new V(.085,.095,.055,6);k.translate(0,.19,0);const P=new V(.085,.075,.048,6);P.translate(0,-.19,0);const A=new V(.008,.008,.16,4);A.translate(0,.28,0),v.push(k,P,A);const b=$(v,!1),m=new K({color:16236130}),g=new K({color:1581350}),M=new Y(w,m,a.length),T=new Y(b,g,a.length),D=new lt,_=[new y(16763502),new y(16167764),new y(16766858),new y(15637828)];a.forEach((I,L)=>{D.position.set(I.x,I.y-.34,I.z),D.rotation.set(0,L*.9,Math.sin(L*2.1)*.04),D.scale.setScalar(.92+L%3*.08),D.updateMatrix(),M.setMatrixAt(L,D.matrix),T.setMatrixAt(L,D.matrix),M.setColorAt(L,_[L%_.length])}),M.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),this.group.add(M,T);const H=new q(1.15,1.15),G=new Q({transparent:!0,depthWrite:!1,blending:j,uniforms:{uDawn:this.sharedDawnUniform},vertexShader:`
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
        }`}),W=new Y(H,G,a.length);a.forEach((I,L)=>{D.position.set(I.x,I.y-.34,I.z),D.rotation.set(0,0,0),D.scale.setScalar(1),D.updateMatrix(),W.setMatrixAt(L,D.matrix)}),W.instanceMatrix.needsUpdate=!0,this.group.add(W)}buildInstancedUndergrowthAndLeaves(){const t=new lt,e=[];for(let m=0;m<7;m++){const g=m/7*Math.PI*2+E(m*5.1)*.4,M=.34+E(m*3.7)*.28,T=.048+E(m*8.3)*.022,D=.08+E(m*6.1)*.14,_=new yt,H=new Float32Array([-T,0,0,T,0,0,T*.52,M*.52,D*.35,-T,0,0,T*.52,M*.52,D*.35,-T*.52,M*.52,D*.35,-T*.52,M*.52,D*.35,T*.52,M*.52,D*.35,0,M,D]),G=new Float32Array([.48,.55,.58,.48,.55,.58,.82,.88,.9,.48,.55,.58,.82,.88,.9,.82,.88,.9,.82,.88,.9,.82,.88,.9,1.12,1.18,1.2]);_.setAttribute("position",new et(H,3)),_.setAttribute("color",new et(G,3)),_.computeVertexNormals(),_.rotateY(g),_.translate(Math.cos(g)*.08,0,Math.sin(g)*.08),e.push(_)}const s=$(e,!0),o=new it({color:16777215,vertexColors:!0,roughness:.65,metalness:.04,side:st});this.attachWindSway(o,"grass","ground",.09,2.2,.55);const i=[];for(let m=19;m>=-165;m-=.95)if(!(m<x.BRIDGE_START_Z+.6&&m>x.BRIDGE_END_Z-.6))for(const g of[-1,1]){const M=m>x.WISTERIA_END_Z?4.25:m>x.BRIDGE_START_Z?3.65:6.15,T=E(m*3.1+g*11.7)*3.8,D=g*(M+T),_=R(0,m)-.04,H=.85+E(m*7.3+g*5.9)*.72;t.position.set(D,_,m+(E(m*2.9+g)-.5)*.6),t.rotation.set(0,E(m*9.7+g*2.3)*Math.PI*2,0),t.scale.set(H,H*(.85+E(m*4.1)*.45),H),t.updateMatrix(),i.push(t.matrix.clone())}const a=x.COURTYARD_CENTER_Z;for(let m=0;m<64;m++){const g=m/64*Math.PI*2+E(m*4.3)*.08,M=(g*180/Math.PI+360)%360;if(M>72&&M<108)continue;const T=x.COURTYARD_RADIUS-.8+E(m*7.1)*1.4,D=.78+E(m*2.9)*.62;t.position.set(Math.cos(g)*T,3.18,a+Math.sin(g)*T),t.rotation.set(0,E(m*5.3)*Math.PI*2,0),t.scale.setScalar(D),t.updateMatrix(),i.push(t.matrix.clone())}const n=new Y(s,o,i.length),l=[new y(2046526),new y(2574155),new y(1716534),new y(3034960)];for(let m=0;m<i.length;m++)n.setMatrixAt(m,i[m]),n.setColorAt(m,l[m%l.length]);n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),this.group.add(n);const h=[];for(let m=0;m<5;m++){const g=m/5*Math.PI*2+.25,M=new q(.24,.78,1,4),T=M.attributes.position;for(let D=0;D<T.count;D++){const H=(T.getY(D)+.39)/.78,G=Math.sin(H*Math.PI)*(1-H*.35);T.setX(D,T.getX(D)*Math.max(.06,G)),T.setY(D,Math.sin(H*Math.PI*.72)*.34),T.setZ(D,H*.68)}M.computeVertexNormals(),M.rotateY(g),h.push(M)}const r=$(h,!1),p=new it({color:16777215,roughness:.68,metalness:.03,side:st});this.attachWindSway(p,"fern","ground",.06,1.65,.38);const u=[];for(let m=16;m>=-164;m-=2.8)if(!(m<x.BRIDGE_START_Z+1&&m>x.BRIDGE_END_Z-1))for(const g of[-1,1]){const M=m>x.WISTERIA_END_Z?5.2:m>x.BRIDGE_START_Z?4.3:7.4,T=g*(M+E(m*5.7+g*8.1)*2.8),D=R(0,m)-.02,_=.85+E(m*3.3+g)*.65;t.position.set(T,D,m+(E(m*8.9+g)-.5)*1.1),t.rotation.set(0,E(m*4.7+g)*Math.PI*2,0),t.scale.setScalar(_),t.updateMatrix(),u.push(t.matrix.clone())}for(let m=0;m<24;m++){const g=m/24*Math.PI*2+.12,M=(g*180/Math.PI+360)%360;if(M>72&&M<108)continue;const T=x.COURTYARD_RADIUS-1.4+m%3*.55;t.position.set(Math.cos(g)*T,3.2,a+Math.sin(g)*T),t.rotation.set(0,m*1.4,0),t.scale.setScalar(.8+m%3*.22),t.updateMatrix(),u.push(t.matrix.clone())}const d=new Y(r,p,u.length),f=[new y(2311236),new y(2904655),new y(1849402)];for(let m=0;m<u.length;m++)d.setMatrixAt(m,u[m]),d.setColorAt(m,f[m%f.length]);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),this.group.add(d);const w=new Et;w.moveTo(0,-.065),w.lineTo(.055,-.01),w.lineTo(.024,.015),w.lineTo(.048,.055),w.lineTo(0,.08),w.lineTo(-.048,.055),w.lineTo(-.024,.015),w.lineTo(-.055,-.01),w.closePath();const v=new _t(w);v.rotateX(-Math.PI*.5);const k=new K({color:16777215,transparent:!0,opacity:.78,depthWrite:!1}),P=260,A=new Y(v,k,P),b=[new y(8137005),new y(6496291),new y(7885376),new y(9201202)];for(let m=0;m<P;m++){let g=0,M=0;if(m<130){M=E(m*3.9)<.35?-49-E(m*6.1)*24:-100-E(m*6.1)*65;const H=m%2===0?-1:1,G=M>-74?3.2:5.5;g=H*(1.2+Math.pow(E(m*4.7),.65)*G)}else{const _=E(m*5.1)*Math.PI*2,H=11.5+Math.pow(E(m*8.3),.55)*11.2;g=Math.cos(_)*H,M=a+Math.sin(_)*H}const T=R(0,M)+.062+m%3*.002,D=.72+E(m*9.3)*.78;t.position.set(g,T,M),t.rotation.set(0,E(m*2.7)*Math.PI*2,0),t.scale.setScalar(D),t.updateMatrix(),A.setMatrixAt(m,t.matrix),A.setColorAt(m,b[m%b.length])}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),this.group.add(A)}buildLowMistWisps(){this.mistUniforms={uTime:this.sharedTimeUniform,uColor:{value:mt.wisteria.fogColor.clone().multiplyScalar(1.18)},uOpacity:{value:.16}};const t=new q(14,4.2),e=new Q({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...At.clone(Pt.fog),uTime:this.mistUniforms.uTime,uColor:this.mistUniforms.uColor,uOpacity:this.mistUniforms.uOpacity},vertexShader:`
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
        }`}),s=x.COURTYARD_CENTER_Z,o=[[-6.5,1.2,-14,1],[6.8,1.3,-32,1.1],[-5.2,2.1,-68,1.15],[5.5,2.2,-74,1.25],[-6,2.5,-98,1.25],[6.2,2.4,-104,1.1],[-9.5,2.8,-130,1.2],[9.2,2.9,-148,1.15],[-16.5,4.1,s+10,1.25],[16.5,4.1,s+10,1.25],[-17.2,4.2,s-11,1.3],[17.2,4.2,s-11,1.3],[0,4.3,s-23,1.45]],i=new Y(t,e,o.length),a=new lt;o.forEach(([n,l,h,r],p)=>{a.position.set(n,l,h),a.rotation.set(0,0,0),a.scale.setScalar(r),a.updateMatrix(),i.setMatrixAt(p,a.matrix)}),i.instanceMatrix.needsUpdate=!0,this.group.add(i)}buildFallingRain(){const e=new q(.022,1.28),s=new se;s.index=e.index,s.attributes.position=e.attributes.position,s.attributes.uv=e.attributes.uv,e.dispose();const o=new Float32Array(460*3),i=new Float32Array(460*2);for(let l=0;l<460;l++)o[l*3]=(E(l*3.1+.7)-.5)*34,o[l*3+1]=E(l*7.7+1.3)*18,o[l*3+2]=(E(l*5.9+2.1)-.5)*34,i[l*2]=.75+E(l*11.3)*.55,i[l*2+1]=.45+E(l*13.7)*.55;s.setAttribute("aOffset",new Ht(o,3)),s.setAttribute("aSeed",new Ht(i,2)),s.instanceCount=460,this.rainUniforms={uTime:this.sharedTimeUniform,uCenter:{value:new S(0,0,0)},uOpacity:{value:.24}};const a=new Q({transparent:!0,depthWrite:!1,fog:!1,uniforms:this.rainUniforms,vertexShader:`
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
        }`}),n=new O(s,a);n.frustumCulled=!1,this.group.add(n)}buildThreadDome(){const e=x.COURTYARD_CENTER_Z;this.domeGroup.position.set(0,3.2,e),this.domeGroup.visible=!1;const s=x.DOME_RADIUS+3.4,o=new St(s,1),a=new oe(o).attributes.position,n=[];for(let A=0;A<a.count;A+=2){const b=a.getY(A),m=a.getY(A+1);b>=-1&&m>=-1&&n.push([new S(a.getX(A),Math.max(.1,b*.82),a.getZ(A)),new S(a.getX(A+1),Math.max(.1,m*.82),a.getZ(A+1))])}for(let A=0;A<56;A++){const b=A*1.73%(Math.PI*2),m=b+.65+A%5*.25,g=2.8+A*3.7%14,M=4.2+A*5.1%15,T=Math.sqrt(Math.max(4,s*s-g*g)),D=Math.sqrt(Math.max(4,s*s-M*M));n.push([new S(Math.cos(b)*T,g,Math.sin(b)*T),new S(Math.cos(m)*D,M,Math.sin(m)*D)])}const l=new V(.036,.036,1,5,1,!0);this.domeBeamMat=new K({color:16720452,transparent:!0,opacity:.94,blending:j,depthWrite:!1});const h=new Y(l,this.domeBeamMat,n.length),r=new S(0,1,0),p=new S,u=new S,d=new It,f=new ie,w=new S;n.forEach(([A,b],m)=>{p.subVectors(b,A);const g=p.length();g<.05||(u.addVectors(A,b).multiplyScalar(.5),d.setFromUnitVectors(r,p.normalize()),w.set(1,g,1),f.compose(u,d,w),h.setMatrixAt(m,f))}),h.instanceMatrix.needsUpdate=!0,this.domeGroup.add(h),this.domeShellMat=new K({color:12060712,transparent:!0,opacity:.08,side:st,blending:j,depthWrite:!1});const v=new O(new vt(s-.1,24,14,0,Math.PI*2,0,Math.PI*.5),this.domeShellMat);v.scale.set(1,.84,1),this.domeGroup.add(v);const k=new ae(.48,0),P=new K({color:16723544,transparent:!0,opacity:.95,blending:j});for(let A=0;A<48;A++){const b=new O(k,P);b.visible=!1,this.domeGroup.add(b),this.domeShards.push({mesh:b,vel:new S,rot:new S})}this.group.add(this.domeGroup)}setThreadDome(t){if(t==="hidden"){this.domeState="hidden",this.domeGroup.visible=!1,this.domeProgress=0;for(const e of this.domeShards)e.mesh.visible=!1;return}if(t==="active"){this.domeState="closing",this.domeGroup.visible=!0,this.domeProgress=0,this.domeBeamMat.opacity=.95,this.domeShellMat.opacity=.09;for(const e of this.domeShards)e.mesh.visible=!1;return}if(t==="shatter"){this.domeState="shattering",this.shatterAge=0;for(let e=0;e<this.domeShards.length;e++){const s=this.domeShards[e],o=e/this.domeShards.length*Math.PI*2,i=1.5+e%7*2.2,a=Math.sqrt(Math.max(4,x.DOME_RADIUS*x.DOME_RADIUS-i*i))*.72;s.mesh.position.set(Math.cos(o)*a,i,Math.sin(o)*a),s.mesh.visible=!0,s.mesh.scale.setScalar(.85+e%4*.35),s.vel.set(Math.cos(o)*14,6+e%5*2.5,Math.sin(o)*14),s.rot.set(3+e%3,4,2+e%4)}}}isDomeSealed(){return this.domeState==="closing"||this.domeState==="active"}updateLocalLightsAndReflections(t,e,s){const o=this.lightAnchors;if(o.length===0)return;const i=e.x,a=e.z-6,n=[],l=[];for(let u=0;u<o.length;u++){const d=o[u],f=d.x-i,w=d.z-a,v=f*f+w*w;let k=l.length;if(k<ut||v<l[k-1])for(k<ut?(n.push(u),l.push(v)):(k--,n[k]=u,l[k]=v);k>0&&l[k]<l[k-1];){const P=l[k-1],A=n[k-1];l[k-1]=l[k],n[k-1]=n[k],l[k]=P,n[k]=A,k--}}const h=1-s*.58;for(let u=0;u<Nt;u++){const d=this.pooledLights[u];if(u<n.length){const f=o[n[u]],w=1-f.flickerAmp*.5+Math.sin(t*(f.isCyan?3.2:7.8)+f.phase)*f.flickerAmp*.65+Math.sin(t*13.4+f.phase*1.9)*f.flickerAmp*.35,v=1-rt(784,2304,l[u]);d.position.set(f.x,f.y,f.z),d.color.copy(f.color),d.distance=f.distance,d.decay=f.decay,d.intensity=f.intensity*w*h*v}else d.intensity=0}const r=this.wetUniforms.uLightPos.value,p=this.wetUniforms.uLightCol.value;for(let u=0;u<ut;u++)if(u<n.length){const d=o[n[u]],f=1+Math.sin(t*(d.isCyan?3:8.4)+d.phase)*d.flickerAmp*.55,w=1-rt(1024,2916,l[u]);r[u].set(d.x,d.y,d.z,Math.max(18,d.distance*1.45)),p[u].set(d.reflColor.r,d.reflColor.g,d.reflColor.b,d.reflStrength*f*(1-s*.65)*w)}else p[u].w=0}update(t,e,s,o,i){const a=mt[s],n=Math.min(1,t*(s==="dawn"?1.15:2.2));this.curAtmos.fogColor.lerp(a.fogColor,n),this.curAtmos.fogDensity=B.lerp(this.curAtmos.fogDensity,a.fogDensity,n),this.curAtmos.skyTop.lerp(a.skyTop,n),this.curAtmos.skyMid.lerp(a.skyMid,n),this.curAtmos.skyHorizon.lerp(a.skyHorizon,n),this.curAtmos.cloudTint.lerp(a.cloudTint,n),this.curAtmos.cloudBelly.lerp(a.cloudBelly,n),this.curAtmos.sunDirColor.lerp(a.sunDirColor,n),this.curAtmos.sunIntensity=B.lerp(this.curAtmos.sunIntensity,a.sunIntensity,n),this.curAtmos.fillDirColor.lerp(a.fillDirColor,n),this.curAtmos.fillIntensity=B.lerp(this.curAtmos.fillIntensity,a.fillIntensity,n),this.curAtmos.hemiSky.lerp(a.hemiSky,n),this.curAtmos.hemiGround.lerp(a.hemiGround,n),this.curAtmos.hemiIntensity=B.lerp(this.curAtmos.hemiIntensity,a.hemiIntensity,n),this.curAtmos.auroraStrength=B.lerp(this.curAtmos.auroraStrength,a.auroraStrength,n),this.curAtmos.beaconColor.lerp(a.beaconColor,n),this.curAtmos.bloom=B.lerp(this.curAtmos.bloom,a.bloom,n),this.curAtmos.vignette=B.lerp(this.curAtmos.vignette,a.vignette,n),this.curAtmos.dawnGlow=B.lerp(this.curAtmos.dawnGlow,a.dawnGlow,n),this.curAtmos.gradeTint=a.gradeTint;const l=B.clamp(this.curAtmos.dawnGlow/Math.max(.001,mt.dawn.dawnGlow),0,1);this.sharedTimeUniform.value=e,this.sharedDawnUniform.value=l,this.fog.color.copy(this.curAtmos.fogColor),this.fog.density=this.curAtmos.fogDensity,this.skyUniforms.uTop.value.copy(this.curAtmos.skyTop),this.skyUniforms.uMid.value.copy(this.curAtmos.skyMid),this.skyUniforms.uHorizon.value.copy(this.curAtmos.skyHorizon),this.skyUniforms.uCloudTint.value.copy(this.curAtmos.cloudTint),this.skyUniforms.uCloudBelly.value.copy(this.curAtmos.cloudBelly),this.skyUniforms.uAuroraStrength.value=this.curAtmos.auroraStrength,this.wetUniforms.uSkyHoriz.value.copy(this.curAtmos.skyHorizon),this.wetUniforms.uSkyZenith.value.copy(this.curAtmos.skyTop);for(const u of this.ridgeMats)u.mat.color.copy(u.baseColor).lerp(this.curAtmos.skyHorizon,u.fogMix*(.85+l*.12));this.beaconUniforms.uColor.value.copy(this.curAtmos.beaconColor),this.beaconUniforms.uOpacity.value=B.lerp(.24,.11,l),this.mistUniforms.uColor.value.copy(this.curAtmos.fogColor).lerp(this.curAtmos.skyHorizon,.35),this.mistUniforms.uOpacity.value=B.lerp(.15,.08,l),this.rainUniforms.uCenter.value.copy(o),this.rainUniforms.uOpacity.value=Math.max(0,.36*(1-rt(.12,.85,l))),this.dirLight.color.copy(this.curAtmos.sunDirColor),this.dirLight.intensity=this.curAtmos.sunIntensity,this.fillLight.color.copy(this.curAtmos.fillDirColor),this.fillLight.intensity=this.curAtmos.fillIntensity,this.hemiLight.color.copy(this.curAtmos.hemiSky),this.hemiLight.groundColor.copy(this.curAtmos.hemiGround),this.hemiLight.intensity=this.curAtmos.hemiIntensity,this.dirLight.target.position.set(o.x,o.y,o.z),this.dirLight.position.set(o.x+(s==="dawn"?12:24),o.y+(s==="dawn"?28:42),o.z+(s==="dawn"?-24:-16)),this.fillLight.target.position.set(o.x,o.y,o.z),this.fillLight.position.set(o.x-18,o.y+22,o.z+28),this.moonMat.opacity=Math.max(0,.98*(1-rt(.05,.82,l))),this.moonHaloMat.opacity=Math.max(0,.78*(1-rt(0,.72,l))),this.moonGroup.visible=this.moonMat.opacity>.01,this.sunGroup.position.y=B.lerp(-20,22,l),this.sunMat.opacity=Math.min(.84,l*.96),this.sunRaysMat.opacity=l*.28,this.sunGroup.visible=l>.01,this.sunGroup.rotation.z=e*.032,this.updateLocalLightsAndReflections(e,o,l);const h=.62+Math.sin(e*4.2)*.24,r=Math.max(0,1-rt(.08,.72,l)),p=Math.max(0,(.44+i*.42)*h*r);for(const u of this.veinMeshes)u.mat.opacity=p,u.mesh.visible=p>.004;if(this.domeState==="closing"){this.domeProgress=Math.min(1,this.domeProgress+t*2.2);const u=1.65-this.domeProgress*.65;this.domeGroup.scale.set(u,this.domeProgress,u),this.domeProgress>=1&&(this.domeState="active",this.domeGroup.scale.set(1,1,1))}else if(this.domeState==="active")this.domeBeamMat.opacity=.82+Math.sin(e*9.5)*.18,this.domeShellMat.opacity=.06+Math.sin(e*5)*.03;else if(this.domeState==="shattering"){this.shatterAge+=t,this.domeBeamMat.opacity=Math.max(0,1-this.shatterAge*2.6),this.domeShellMat.opacity=Math.max(0,.1-this.shatterAge*.35);for(const u of this.domeShards){u.mesh.position.addScaledVector(u.vel,t),u.vel.y-=14*t,u.mesh.rotation.x+=u.rot.x*t,u.mesh.rotation.y+=u.rot.y*t;const d=Math.max(0,1-this.shatterAge*.85);u.mesh.scale.setScalar(Math.max(.01,d))}this.shatterAge>1.6&&(this.domeState="hidden",this.domeGroup.visible=!1)}return{bloom:this.curAtmos.bloom,gradeTint:this.curAtmos.gradeTint,vignette:this.curAtmos.vignette,dawnGlow:this.curAtmos.dawnGlow}}}function rt(C,t,e){const s=B.clamp((e-C)/Math.max(1e-6,t-C),0,1);return s*s*(3-2*s)}function tt(C,t,e,s){let o=t-C;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;const i=1-Math.exp(-e*Math.max(0,s)),a=o*i,n=s>1e-4?a/s:0;return{yaw:C+a,rate:n}}class _e{constructor(t,e,s,o,i,a,n){c(this,"tanjiro");c(this,"nezuko");c(this,"bossRig");c(this,"cocoonRig");c(this,"phase","title");c(this,"stage","wisteria_ambush");c(this,"zone","wisteria");c(this,"playerPos",new S(0,0,x.START_Z));c(this,"playerVel",new S);c(this,"playerYaw",Math.PI);c(this,"playerTargetYaw",Math.PI);c(this,"playerYawRate",0);c(this,"playerMoveBlend",0);c(this,"hp",100);c(this,"maxHp",100);c(this,"delayedHp",100);c(this,"stamina",100);c(this,"maxStamina",100);c(this,"comboCount",0);c(this,"comboTimer",0);c(this,"parryFlash",0);c(this,"hurtT",0);c(this,"playerInvuln",0);c(this,"attackKind","none");c(this,"attackAge",0);c(this,"attackDuration",0);c(this,"attackDidHit",!1);c(this,"attackHit2",!1);c(this,"comboStep",0);c(this,"comboWindow",0);c(this,"bufferedAttack",!1);c(this,"dashTimer",0);c(this,"dashDuration",.28);c(this,"dashDir",new S(0,0,-1));c(this,"deflectWindow",0);c(this,"parryHeldVisual",!1);c(this,"cooldowns",{water_wheel:0,hinokami:0,dragon_halo:0});c(this,"nezukoPos",new S(1.6,0,x.START_Z+1.4));c(this,"nezukoYaw",Math.PI);c(this,"nezukoYawRate",0);c(this,"nezukoMoveBlend",0);c(this,"nezukoAttackKind","none");c(this,"nezukoAttackAge",0);c(this,"nezukoAttackDur",0);c(this,"nezukoDidHit",!1);c(this,"nezukoCooldown",.6);c(this,"nezukoTargetId",null);c(this,"demons",[]);c(this,"nextDemonId",1);c(this,"spawnedWaves",new Set);c(this,"bossActive",!1);c(this,"bossAlive",!1);c(this,"bossPos",new S(0,3.2,x.COURTYARD_CENTER_Z-11));c(this,"bossYaw",0);c(this,"bossYawRate",0);c(this,"bossMoveBlend",0);c(this,"bossHp",780);c(this,"bossMaxHp",780);c(this,"bossDelayedHp",780);c(this,"bossPhase",1);c(this,"bossMove","none");c(this,"bossMoveAge",0);c(this,"bossMoveDur",0);c(this,"bossMoveHit",!1);c(this,"bossStagger",0);c(this,"bossAttackCd",1.4);c(this,"bossHitFlash",0);c(this,"bossMoveCycle",0);c(this,"projectiles",[]);c(this,"cocoonActive",!1);c(this,"cocoonHp",640);c(this,"cocoonMaxHp",640);c(this,"cocoonDelayedHp",640);c(this,"cocoonPos",new S(0,3.2,x.COURTYARD_CENTER_Z));c(this,"cocoonTimeSinceHit",0);c(this,"cocoonRegenerating",!1);c(this,"cocoonHitFlash",0);c(this,"portalSpawnTimer",2);c(this,"lockedTargetId",null);c(this,"hitStopTimer",0);c(this,"cameraShake",0);c(this,"fovKick",0);c(this,"kurosawaGrade",0);c(this,"speedLinesGrade",0);c(this,"kurosawaTimer",0);c(this,"kurosawaDuration",0);c(this,"kurosawaPeak",0);c(this,"kurosawaOverride",null);c(this,"speedLinesOverride",null);c(this,"lastForwardSpeed",0);c(this,"isPlayerSprinting",!1);c(this,"subtitle",null);c(this,"subtitleQueue",[]);c(this,"callouts",[]);c(this,"nextCalloutId",1);c(this,"dawnCelebrationTimer",0);c(this,"stats",{elapsed:0,demonsSlain:0,parries:0,maxCombo:0,damageTaken:0});c(this,"tmpA",new S);c(this,"tmpB",new S);this.scene=t,this.tex=e,this.world=s,this.vfx=o,this.audio=i,this.post=a,this.assets=n,this.tanjiro=we(e,n),this.nezuko=ye(e,n),this.bossRig=be(e,n),this.cocoonRig=Me(e,n),t.add(this.tanjiro.root),t.add(this.nezuko.root),this.bossRig.root.visible=!1,t.add(this.bossRig.root),this.cocoonRig.root.position.copy(this.cocoonPos),this.cocoonRig.root.visible=!1,t.add(this.cocoonRig.root),this.syncTransforms()}resetRun(t="wisteria_ambush"){this.clearDemonsAndProjectiles(),this.vfx.clear(),this.world.setThreadDome("hidden"),this.hp=this.maxHp,this.delayedHp=this.maxHp,this.stamina=this.maxStamina,this.comboCount=0,this.comboTimer=0,this.parryFlash=0,this.hurtT=0,this.playerInvuln=0,this.attackKind="none",this.attackAge=0,this.comboStep=0,this.bufferedAttack=!1,this.dashTimer=0,this.deflectWindow=0,this.cooldowns={water_wheel:0,hinokami:0,dragon_halo:0},this.bossActive=!1,this.bossAlive=!1,this.bossHp=this.bossMaxHp,this.bossDelayedHp=this.bossMaxHp,this.bossPhase=1,this.bossMove="none",this.bossStagger=0,this.bossRig.root.visible=!1,this.cocoonActive=!1,this.cocoonHp=this.cocoonMaxHp,this.cocoonDelayedHp=this.cocoonMaxHp,this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.cocoonRig.root.visible=!1;for(const e of this.cocoonRig.portals)e.group.visible=!1;this.spawnedWaves.clear(),this.lockedTargetId=null,this.hitStopTimer=0,this.cameraShake=0,this.kurosawaGrade=0,this.speedLinesGrade=0,this.kurosawaTimer=0,this.kurosawaDuration=0,this.kurosawaPeak=0,this.kurosawaOverride=null,this.speedLinesOverride=null,this.lastForwardSpeed=0,this.isPlayerSprinting=!1,this.clearSubtitles(),this.callouts=[],this.dawnCelebrationTimer=0,this.stats={elapsed:0,demonsSlain:0,parries:0,maxCombo:0,damageTaken:0},this.stage=t,t==="boss_fight"||t==="cocoon_finale"?(this.playerPos.set(0,R(0,-182),-182),this.spawnedWaves.add("wisteria"),this.spawnedWaves.add("forest1"),this.spawnedWaves.add("forest2"),this.spawnedWaves.add("village")):t==="village_purge"?(this.playerPos.set(0,R(0,-120),-120),this.spawnedWaves.add("wisteria"),this.spawnedWaves.add("forest1"),this.spawnedWaves.add("forest2")):t==="forest_trail"?(this.playerPos.set(0,R(0,-50),-50),this.spawnedWaves.add("wisteria")):this.playerPos.set(0,R(0,x.START_Z),x.START_Z),this.playerYaw=Math.PI,this.playerTargetYaw=Math.PI,this.playerYawRate=0,this.playerMoveBlend=0,this.fovKick=0,this.nezukoPos.set(this.playerPos.x+1.6,this.playerPos.y,this.playerPos.z+1.3),this.nezukoYaw=Math.PI,this.nezukoYawRate=0,this.nezukoMoveBlend=0,this.bossYawRate=0,this.bossMoveBlend=0,this.tanjiro.bladeTrail.reset(),this.nezuko.kickTrail.reset(),this.nezuko.handTrailL.reset(),this.nezuko.handTrailR.reset(),this.bossRig.odachiTrail.reset(),this.zone=Vt(this.playerPos.z,!1),t==="wisteria_ambush"?(this.queueSubtitle("crow","CAW! CAW! NORTHWARD TO MT. KUROTSUKI! A DEMON MOON AWAITS AT THE RUINED SHRINE!",4.2),this.queueSubtitle("tanjiro","Stay close, Nezuko. I can smell thick demon blood beyond the wisteria arches...",3.8)):t==="boss_fight"?this.startBossEncounter():t==="cocoon_finale"&&this.startCocoonFinale(),this.syncTransforms()}clearDemonsAndProjectiles(){for(const t of this.demons)this.scene.remove(t.rig.root);this.demons.length=0;for(const t of this.projectiles)this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.projectiles.length=0}clearSubtitles(){this.subtitle=null,this.subtitleQueue.length=0}triggerKurosawa(t=.88,e=1.3){(t>this.kurosawaGrade||e>this.kurosawaTimer)&&(this.kurosawaPeak=Math.max(this.kurosawaPeak*(this.kurosawaTimer>0?1:0),B.clamp(t,0,1)),this.kurosawaDuration=Math.max(.08,Math.max(this.kurosawaTimer,e)),this.kurosawaTimer=this.kurosawaDuration,this.kurosawaGrade=Math.max(this.kurosawaGrade,this.kurosawaPeak))}setDramaticOverride(t,e){this.kurosawaOverride=t===null?null:B.clamp(t,0,1),this.speedLinesOverride=e===null?null:B.clamp(e,0,1),this.kurosawaOverride!==null&&(this.kurosawaGrade=this.kurosawaOverride),this.speedLinesOverride!==null&&(this.speedLinesGrade=this.speedLinesOverride)}isUltimateActive(){return this.attackKind==="dragon_halo"||this.kurosawaTimer>.36}queueSubtitle(t,e,s=3.6){var o;this.stage==="dawn_complete"||this.phase==="victory"||((o=this.subtitle)==null?void 0:o.text)!==e&&(this.subtitleQueue.some(i=>i.text===e)||(this.subtitle?(this.subtitleQueue.length>=1&&this.subtitleQueue.shift(),this.subtitleQueue.push({speaker:t,text:e,duration:s})):(this.subtitle={speaker:t,name:t==="tanjiro"?"Tanjiro Kamado":"Kasugai Crow",text:e,remaining:s,duration:s},t==="crow"&&this.audio.playCrowCaw())))}addCallout(t,e,s,o){const i=s.clone().project(o),a=(i.x*.5+.5)*100,n=(-i.y*.5+.5)*100;a<5||a>95||n<5||n>95||(this.callouts.push({id:this.nextCalloutId++,text:t,kind:e,x:a+(Math.random()-.5)*4,y:n-3,age:0}),this.callouts.length>10&&this.callouts.shift())}getLockableTargets(){const t=[];for(const e of this.demons)e.alive&&t.push({id:e.id,pos:e.pos,heightOffset:1.1,hp:e.hp,maxHp:e.maxHp,isBoss:!1,alive:!0});return this.bossActive&&this.bossAlive&&t.push({id:"boss",pos:this.bossPos,heightOffset:1.85,hp:this.bossHp,maxHp:this.bossMaxHp,isBoss:!0,alive:!0}),this.cocoonActive&&this.cocoonHp>0&&t.push({id:"cocoon",pos:this.cocoonPos,heightOffset:2.5,hp:this.cocoonHp,maxHp:this.cocoonMaxHp,isBoss:!0,alive:!0}),t}getLockedTarget(){if(!this.lockedTargetId)return null;const e=this.getLockableTargets().find(s=>s.id===this.lockedTargetId);return!e||e.pos.distanceTo(this.playerPos)>34?(this.lockedTargetId=null,null):e}toggleLockOn(){if(this.lockedTargetId){this.lockedTargetId=null;return}const t=this.getLockableTargets();let e=null,s=28;for(const o of t){const i=o.pos.distanceTo(this.playerPos);i<s&&(s=i,e=o)}e&&(this.lockedTargetId=e.id)}updateTitle(t,e){this.zone="wisteria",this.kurosawaGrade=this.kurosawaOverride??0,this.speedLinesGrade=this.speedLinesOverride??0,this.playerPos.set(-.02,R(-.02,11.15),11.15),this.playerYaw=.24,this.nezukoPos.set(1.16,R(1.16,11.72),11.72),this.nezukoYaw=-.26,Ut(this.tanjiro,{time:e,dt:t,speed:0,sprinting:!1,airY:0,attackKind:"none",attackT:0,dashT:0,parrying:!1,hurtT:0,bladeElement:"none",titleShowcase:!0}),Wt(this.nezuko,{time:e,dt:t,speed:0,attackKind:"none",attackT:0,airY:0,titleShowcase:!0}),this.vfx.update(t,this.playerPos,"wisteria"),this.syncTransforms()}update(t,e,s,o,i){this.updateSubtitles(t);for(let h=this.callouts.length-1;h>=0;h--)this.callouts[h].age+=t,this.callouts[h].age>.95&&this.callouts.splice(h,1);if(this.delayedHp+=(this.hp-this.delayedHp)*Math.min(1,t*4.5),this.bossDelayedHp+=(this.bossHp-this.bossDelayedHp)*Math.min(1,t*4.2),this.cocoonDelayedHp+=(this.cocoonHp-this.cocoonDelayedHp)*Math.min(1,t*4.2),this.cameraShake=Math.max(0,this.cameraShake-t*3.8),this.parryFlash=Math.max(0,this.parryFlash-t*3.5),this.fovKick+=(0-this.fovKick)*Math.min(1,t*6.5),this.hitStopTimer>0){this.hitStopTimer-=t,this.updateDramaticGrade(t*.28);const h=Math.sin(e*130)*.032*Math.min(1,this.hitStopTimer*18);for(const r of this.demons)r.alive&&r.hitFlash>0&&r.rig.root.position.set(r.pos.x+h,r.pos.y,r.pos.z-h*.7);this.bossActive&&this.bossAlive&&this.bossHitFlash>0&&this.bossRig.root.position.set(this.bossPos.x+h*1.2,this.bossPos.y,this.bossPos.z),this.vfx.update(t*.25,this.playerPos,this.zone);return}this.phase==="playing"&&(this.stats.elapsed+=t),s.lockToggle&&(this.toggleLockOn(),s.lockToggle=!1);for(const h of["water_wheel","hinokami","dragon_halo"])this.cooldowns[h]=Math.max(0,this.cooldowns[h]-t);const a=this.attackKind==="none"&&this.dashTimer<=0?17.5:5.5;this.stamina=Math.min(this.maxStamina,this.stamina+a*t),this.playerInvuln=Math.max(0,this.playerInvuln-t),this.hurtT=Math.max(0,this.hurtT-t*3.2),this.deflectWindow=Math.max(0,this.deflectWindow-t),this.parryHeldVisual=s.parryHeld&&this.attackKind==="none"&&this.dashTimer<=0,this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.comboCount=0)),this.updatePlayer(t,e,s,o,i),this.checkEncounterTriggers(),this.updateDemons(t,e,i),this.updateBoss(t,e,i),this.updateCocoon(t,e),this.updateProjectiles(t,i),this.updateNezuko(t,e,i);const n=this.stage==="dawn_complete";this.zone=Vt(this.playerPos.z,n),n&&(this.subtitle||this.subtitleQueue.length>0)&&this.clearSubtitles(),this.updateDramaticGrade(t);const l=this.demons.some(h=>h.alive)||this.bossAlive||this.cocoonActive;this.audio.tickAtmosphere(t,this.zone,l),this.vfx.update(t,this.playerPos,this.zone),this.syncTransforms(),n&&this.phase==="playing"&&(this.dawnCelebrationTimer+=t,this.dawnCelebrationTimer>=3.2&&(this.clearSubtitles(),this.phase="victory"))}updateDramaticGrade(t){if(this.kurosawaOverride!==null)this.kurosawaGrade=this.kurosawaOverride;else if(this.stage==="dawn_complete"||this.phase==="victory")this.kurosawaTimer=0,this.kurosawaGrade*=Math.exp(-8*t),this.kurosawaGrade<.004&&(this.kurosawaGrade=0);else if(this.kurosawaTimer>0){this.kurosawaTimer=Math.max(0,this.kurosawaTimer-t);const o=this.kurosawaTimer/Math.max(.05,this.kurosawaDuration),i=o>.72?1:Math.pow(o/.72,1.35);this.kurosawaGrade=this.kurosawaPeak*i,this.kurosawaTimer<=0&&(this.kurosawaPeak=0,this.kurosawaGrade=0)}else this.kurosawaGrade=0;if(this.speedLinesOverride!==null){this.speedLinesGrade=this.speedLinesOverride;return}let e=0;this.phase==="playing"&&this.stage!=="dawn_complete"&&(this.attackKind==="dragon_halo"?e=.54:this.dashTimer>0?e=.48:this.attackKind==="water_wheel"||this.attackKind==="hinokami"?e=.4:this.isPlayerSprinting&&this.lastForwardSpeed>7.6&&(e=B.clamp((this.lastForwardSpeed-7.4)/3.4,0,1)*.36),this.bossActive&&this.bossAlive&&this.bossMove==="dash_strike"&&this.bossMoveDur>0&&this.bossMoveAge/this.bossMoveDur>=.3&&(e=Math.max(e,.38))),e=B.clamp(e,0,.55);const s=e>this.speedLinesGrade?11.5:6.8;this.speedLinesGrade+=(e-this.speedLinesGrade)*(1-Math.exp(-s*t)),this.speedLinesGrade<.004&&e===0&&(this.speedLinesGrade=0)}updateSubtitles(t){if(this.subtitle&&(this.subtitle.remaining-=t,this.subtitle.remaining<=0&&(this.subtitle=null)),!this.subtitle&&this.subtitleQueue.length>0){const e=this.subtitleQueue.shift();this.subtitle={speaker:e.speaker,name:e.speaker==="tanjiro"?"Tanjiro Kamado":"Kasugai Crow",text:e.text,remaining:e.duration,duration:e.duration},e.speaker==="crow"&&this.audio.playCrowCaw()}}updatePlayer(t,e,s,o,i){const a=-Math.sin(o),n=-Math.cos(o),l=Math.cos(o),h=-Math.sin(o);let r=0,p=0;s.forward&&(r+=a,p+=n),s.backward&&(r-=a,p-=n),s.right&&(r+=l,p+=h),s.left&&(r-=l,p-=h);const u=Math.hypot(r,p);u>.001&&(r/=u,p/=u),s.parryDashQueued&&(s.parryDashQueued=!1,this.dashTimer<=0&&this.stamina>=10&&(this.stamina-=10,this.attackKind="none",this.bufferedAttack=!1,this.dashTimer=this.dashDuration,this.playerInvuln=.34,this.deflectWindow=.34,u>.1?(this.dashDir.set(r,0,p),this.playerTargetYaw=Math.atan2(r,p)):(this.dashDir.set(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw)).multiplyScalar(.35),this.playerTargetYaw=this.playerYaw),this.fovKick=Math.max(this.fovKick,3.8),this.tanjiro.springs.triggerImpulse(1.9,(Math.random()-.5)*.8),this.audio.playDash(),this.vfx.burst(this.tmpA.set(this.playerPos.x,this.playerPos.y+1,this.playerPos.z),12,{colorA:6086911,colorB:16777215,speedMin:2,speedMax:6,lifeMax:.35,gravity:0}))),s.abilityQ&&(s.abilityQ=!1,this.tryTriggerAbility("water_wheel",i)),s.abilityE&&(s.abilityE=!1,this.tryTriggerAbility("hinokami",i)),s.abilityR&&(s.abilityR=!1,this.tryTriggerAbility("dragon_halo",i)),s.attackQueued&&(s.attackQueued=!1,this.attackKind==="none"&&this.dashTimer<=0?this.startNextComboHit():this.attackAge>this.attackDuration*.42&&(this.bufferedAttack=!0)),this.comboWindow>0&&(this.comboWindow-=t,this.comboWindow<=0&&(this.comboStep=0));let d=0;if(this.dashTimer>0){this.dashTimer-=t;const k=16.5;this.playerPos.x+=this.dashDir.x*k*t,this.playerPos.z+=this.dashDir.z*k*t;const P=tt(this.playerYaw,this.playerTargetYaw,24,t);this.playerYaw=P.yaw,this.playerYawRate=P.rate,d=k*.85,this.playerMoveBlend+=(0-this.playerMoveBlend)*Math.min(1,t*10)}else if(this.attackKind!=="none"){this.attackAge+=t;const k=Math.min(1,this.attackAge/this.attackDuration),P=tt(this.playerYaw,this.playerTargetYaw,22,t);this.playerYaw=P.yaw,this.playerYawRate=P.rate,this.playerMoveBlend+=(0-this.playerMoveBlend)*Math.min(1,t*12);const A=this.attackKind==="water_wheel"||this.attackKind==="dragon_halo"?12.2:this.attackKind==="hinokami"?5.6:6.4;if(k>=.14&&k<=.44){const b=Math.sin((k-.14)/.3*Math.PI);this.playerPos.x+=Math.sin(this.playerYaw)*A*b*t,this.playerPos.z+=Math.cos(this.playerYaw)*A*b*t,d=A*b}!this.attackDidHit&&k>=.3&&(this.attackDidHit=!0,this.resolvePlayerHit(i,!1)),!this.attackHit2&&k>=.62&&(this.attackKind==="hinokami"||this.attackKind==="dragon_halo"||this.attackKind==="water_wheel")&&(this.attackHit2=!0,this.resolvePlayerHit(i,!0)),this.attackAge>=this.attackDuration&&(this.attackKind="none",this.comboWindow=.68,this.bufferedAttack&&(this.bufferedAttack=!1,this.startNextComboHit()))}else{const k=u>.1&&(s.sprint||!this.parryHeldVisual),P=u>.1?this.parryHeldVisual?.42:s.sprint?1:.88:0,A=P>this.playerMoveBlend?8.5:11;this.playerMoveBlend+=(P-this.playerMoveBlend)*(1-Math.exp(-A*t)),this.playerMoveBlend<.01&&P===0&&(this.playerMoveBlend=0);const m=(this.parryHeldVisual?3.5:k?s.sprint?10.6:9.6:6.2)*Math.min(1,this.playerMoveBlend*1.12);if(this.playerVel.set(r*m,0,p*m),this.playerPos.x+=this.playerVel.x*t,this.playerPos.z+=this.playerVel.z*t,d=m,u>.1){this.playerTargetYaw=Math.atan2(r,p);const g=tt(this.playerYaw,this.playerTargetYaw,14,t);this.playerYaw=g.yaw,this.playerYawRate=g.rate}else{const g=this.getLockedTarget();if(g){this.playerTargetYaw=Math.atan2(g.pos.x-this.playerPos.x,g.pos.z-this.playerPos.z);const M=tt(this.playerYaw,this.playerTargetYaw,11,t);this.playerYaw=M.yaw,this.playerYawRate=M.rate}else this.playerYawRate*=Math.exp(-12*t)}}gt(this.playerPos,this.world.isDomeSealed())&&Math.random()<.25&&this.vfx.burst(this.tmpA.set(this.playerPos.x,this.playerPos.y+1.2,this.playerPos.z),8,{colorA:16719437,colorB:16751018,speedMin:3,speedMax:7,lifeMax:.3}),this.playerPos.y=R(this.playerPos.x,this.playerPos.z),this.lastForwardSpeed=d;const w=this.attackKind!=="none"||this.dashTimer>0?0:this.playerMoveBlend;if(this.isPlayerSprinting=w>.62&&!this.parryHeldVisual&&(s.sprint||d>8.6),this.isPlayerSprinting&&d>8.2&&this.attackKind==="none"&&this.dashTimer<=0){const k=s.sprint?2.6:1.5;this.fovKick<k&&(this.fovKick+=(k-this.fovKick)*Math.min(1,t*6))}const v=this.attackKind==="hinokami"?"sun":this.attackKind==="dragon_halo"?"surge":this.attackKind!=="none"||this.deflectWindow>0?"water":"none";this.stage==="dawn_complete"&&this.phase==="victory"&&(this.playerYaw=.34,this.playerTargetYaw=.34,this.nezukoPos.set(this.playerPos.x+1.25,R(this.playerPos.x+1.25,this.playerPos.z+.45),this.playerPos.z+.45),this.nezukoYaw=-.26),Ut(this.tanjiro,{time:e,dt:t,speed:w,sprinting:w>.52&&!this.parryHeldVisual,airY:0,attackKind:this.attackKind,attackT:this.attackDuration>0?this.attackAge/this.attackDuration:0,attackDuration:this.attackDuration,dashT:this.dashTimer>0?1-this.dashTimer/this.dashDuration:0,dashDuration:this.dashDuration,parrying:this.parryHeldVisual||this.deflectWindow>.08,hurtT:this.hurtT,bladeElement:v,victoryPose:this.stage==="dawn_complete"&&this.phase==="victory",motion:{forwardSpeed:d,lateralSpeed:0,yawRate:this.playerYawRate,wind:this.zone==="courtyard"?1.35:1}})}faceNearestEnemy(t=9.5){let s=this.getLockedTarget();if(!s){let o=t;for(const i of this.getLockableTargets()){const a=i.pos.distanceTo(this.playerPos);a<o&&(o=a,s=i)}}s&&(this.playerTargetYaw=Math.atan2(s.pos.x-this.playerPos.x,s.pos.z-this.playerPos.z))}startNextComboHit(){this.faceNearestEnemy(9.5),this.comboStep=this.comboStep%4+1;const t=["combo1","combo2","combo3","combo4"],e=[.36,.36,.46,.58];this.attackKind=t[this.comboStep-1],this.attackDuration=e[this.comboStep-1],this.attackAge=0,this.attackDidHit=!1,this.attackHit2=!1,this.audio.playWaterSlash(this.comboStep);const s=new S(this.playerPos.x,this.playerPos.y+1.15,this.playerPos.z),o=[.08,-.34,.05,Math.PI*.42],i=[.22,-.42,-.1,0];this.vfx.spawnSlash({style:"water",pos:s,yaw:this.playerYaw-Math.PI*.5,pitch:o[this.comboStep-1],roll:i[this.comboStep-1],scale:this.comboStep===4?1.18:.96,duration:this.comboStep===4?.4:.3,spinSpeed:this.comboStep===2?-5.5:5.2,shape:this.comboStep===3?"wheel":"wide",follow:this.tanjiro.root,offset:new S(0,1.15,0)}),this.vfx.spawnNeedleSparks(s,this.comboStep===4?9:5,9430783,{speedMin:8,speedMax:16,lengthMin:.36,lengthMax:.85,width:.036,lifeMin:.14,lifeMax:.26,upBias:.9,gravity:-5}),this.comboStep===4&&this.vfx.spawnStarburst(new S(this.playerPos.x+Math.sin(this.playerYaw)*1.1,this.playerPos.y+1.25,this.playerPos.z+Math.cos(this.playerYaw)*1.1),9430783,1.75,.18),this.vfx.burst(s,9,{colorA:7264504,colorB:14481151,speedMin:3,speedMax:7.5,sizeMin:.14,sizeMax:.28,lifeMax:.42,gravity:-7})}tryTriggerAbility(t,e){const s=Ft[t];if(this.cooldowns[t]>0||this.stamina<s.cost||this.attackKind!=="none"&&this.attackAge<this.attackDuration*.35)return;this.stamina-=s.cost,this.cooldowns[t]=s.cooldown,this.faceNearestEnemy(13),this.attackKind=t,this.attackAge=0,this.attackDidHit=!1,this.attackHit2=!1,this.bufferedAttack=!1,this.dashTimer=0,this.playerInvuln=t==="dragon_halo"?.85:.45;const o=new S(this.playerPos.x,this.playerPos.y+1.25,this.playerPos.z);if(t==="water_wheel"){this.attackDuration=.54,this.audio.playWaterSlash(4);const i=new S(Math.sin(this.playerYaw)*.62,1.32,Math.cos(this.playerYaw)*.62);this.vfx.spawnSlash({style:"water",pos:this.playerPos.clone().add(i),yaw:this.playerYaw,pitch:.08,roll:Math.PI*.44,scale:.96,duration:.52,spinSpeed:8.2,shape:"wheel",follow:this.tanjiro.root,offset:i}),this.vfx.spawnStarburst(this.playerPos.clone().add(i),9430783,2.35,.22),this.vfx.spawnNeedleSparks(o,11,7264504,{speedMin:9,speedMax:18,lengthMin:.45,lengthMax:1,width:.04}),this.vfx.spawnGroundRing(this.playerPos,.8,4.9,7264504,.45),this.addCallout("WATER WHEEL!","hit",o,e)}else t==="hinokami"?(this.attackDuration=.66,this.audio.playHinokamiBurst(!1),this.cameraShake=.38,this.post.triggerImpactFlash(.18,16751931),this.vfx.spawnSlash({style:"sun",pos:o,yaw:this.playerYaw,pitch:.14,roll:.14,scale:1.12,duration:.64,spinSpeed:10.2,shape:"wheel",follow:this.tanjiro.root,offset:new S(0,1.28,0)}),this.vfx.spawnSlash({style:"sun",pos:o,yaw:this.playerYaw+1.25,pitch:-.32,roll:.46,scale:.98,duration:.58,spinSpeed:-8.8,shape:"wheel",follow:this.tanjiro.root,offset:new S(0,1.46,0)}),this.vfx.spawnStarburst(o,16758861,2.65,.24),this.vfx.spawnNeedleSparks(o,14,16751931,{speedMin:10,speedMax:20,lengthMin:.5,lengthMax:1.12,width:.044}),this.vfx.spawnGroundRing(this.playerPos,.95,6.2,16747566,.54),this.vfx.burst(o,34,{colorA:16765774,colorB:14232888,speedMin:4.5,speedMax:12,upBias:4,sizeMin:.16,sizeMax:.36,lifeMax:.78,gravity:-4}),this.addCallout("HINOKAMI KAGURA!","sun",o,e)):(this.attackDuration=.84,this.audio.playHinokamiBurst(!0),this.audio.playWaterSlash(5),this.cameraShake=.62,this.triggerKurosawa(.88,1.32),this.post.triggerImpactFlash(.28,16767370),this.hp=Math.min(this.maxHp,this.hp+18),this.vfx.spawnSlash({style:"water",pos:o,yaw:this.playerYaw,pitch:.18,scale:1.24,duration:.82,spinSpeed:11.2,shape:"wheel",follow:this.tanjiro.root,offset:new S(0,1.18,0)}),this.vfx.spawnSlash({style:"sun",pos:o,yaw:this.playerYaw+Math.PI,pitch:-.22,scale:1.32,duration:.86,spinSpeed:-12,shape:"wheel",follow:this.tanjiro.root,offset:new S(0,1.62,0)}),this.vfx.spawnStarburst(o,16765774,3.35,.28),this.vfx.spawnNeedleSparks(o,18,16745784,{speedMin:11,speedMax:22,lengthMin:.55,lengthMax:1.25,width:.048}),this.vfx.spawnGroundRing(this.playerPos,1.1,8.2,16751931,.68),this.vfx.burst(o,36,{colorA:13511730,colorB:16739118,speedMin:3.5,speedMax:11.5,upBias:4.8,sizeMin:.18,sizeMax:.4,lifeMin:.65,lifeMax:1.45,gravity:-1.6,spread:2.4}),this.vfx.burst(o,22,{colorA:7264504,colorB:16765774,speedMin:6,speedMax:15,upBias:4.4,sizeMin:.16,sizeMax:.34,lifeMax:.85,gravity:-4.2}),this.addCallout("DRAGON SUN HALO!","sun",o,e))}resolvePlayerHit(t,e){const s=this.attackKind==="hinokami"||this.attackKind==="dragon_halo",o=this.attackKind==="combo4"||s||this.attackKind==="water_wheel",i=this.attackKind==="dragon_halo"?7.8:this.attackKind==="hinokami"?6.4:this.attackKind==="water_wheel"?4.8:this.attackKind==="combo4"?4.4:3.7,a=this.attackKind==="dragon_halo"?62:this.attackKind==="hinokami"?48:this.attackKind==="water_wheel"?34:this.attackKind==="combo4"?38:22,n=s||this.attackKind==="combo3",l=Math.sin(this.playerYaw),h=Math.cos(this.playerYaw);let r=!1;const p=(u,d=0)=>{const f=u.x-this.playerPos.x,w=u.z-this.playerPos.z,v=Math.hypot(f,w);return v>i+d?!1:n||v<1.8+d?!0:(f*l+w*h)/Math.max(.001,v)>-.15};for(const u of this.demons)!u.alive||!p(u.pos,.7)||(r=!0,this.damageLesserDemon(u,a,s,o,t));if(this.bossActive&&this.bossAlive&&p(this.bossPos,1.5)){r=!0;const u=this.bossStagger>0?1.35:1,d=Math.round(a*u);this.bossHp=Math.max(0,this.bossHp-d),this.bossHitFlash=.16;const f=this.tmpB.set(this.bossPos.x,this.bossPos.y+1.8,this.bossPos.z);this.vfx.burst(f,o?20:11,{colorA:s?16751931:7264504,colorB:16052453,speedMin:4,speedMax:11,sizeMin:.15,sizeMax:.34,lifeMax:.5}),(o||u>1)&&(this.vfx.spawnStarburst(f,s?16758861:9430783,2.25,.2),this.vfx.spawnNeedleSparks(f,8,s?16751931:9430783)),this.addCallout(`${d}`,s?"sun":u>1?"crit":"hit",f,t),this.bossPhase===1&&this.bossHp<=this.bossMaxHp*.55&&this.bossHp>0&&(this.bossPhase=2,this.bossStagger=0,this.audio.playBossRoar(),this.cameraShake=.7,this.vfx.spawnGroundRing(this.bossPos,1.5,14,16717636,.75),this.queueSubtitle("tanjiro","His Blood Demon Art is surging! Concentrate — Hinokami Kagura!",3.6)),this.bossHp<=0&&this.onBossDefeated()}if(this.cocoonActive&&this.cocoonHp>0&&p(this.cocoonPos,2.4)){r=!0;const u=Math.round(a*(s?1.3:1));this.cocoonHp=Math.max(0,this.cocoonHp-u),this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.cocoonHitFlash=.18;const d=this.tmpB.set(this.cocoonPos.x,this.cocoonPos.y+2.4,this.cocoonPos.z);this.vfx.burst(d,o?22:12,{colorA:s?16751931:14693707,colorB:16052453,speedMin:5,speedMax:13,sizeMin:.16,sizeMax:.36,lifeMax:.58}),o&&(this.vfx.spawnStarburst(d,s?16758861:16740997,2.3,.2),this.vfx.spawnNeedleSparks(d,8,s?16751931:14693707)),this.addCallout(`${u}`,s?"sun":"hit",d,t),this.cocoonHp<=0&&this.onCocoonSevered()}r&&(this.comboCount++,this.comboTimer=3.6,this.comboCount>this.stats.maxCombo&&(this.stats.maxCombo=this.comboCount),this.stamina=Math.min(this.maxStamina,this.stamina+(e?4:7)),this.audio.playBladeClash(o),o&&(this.hitStopTimer=s?.072:.048,this.cameraShake=Math.max(this.cameraShake,s?.38:.24),this.fovKick=Math.max(this.fovKick,s?4.2:2.2),this.tanjiro.springs.triggerImpulse(1.4,(Math.random()-.5)*1.2),this.post.triggerImpactFlash(s?.26:.18,s?16762477:12447487)))}damageLesserDemon(t,e,s,o,i){t.hp-=e,t.hitFlash=.18;const a=this.tmpB.set(t.pos.x,t.pos.y+1.1,t.pos.z);this.vfx.burst(a,o?18:10,{colorA:s?16747556:4577535,colorB:16726886,speedMin:3.5,speedMax:9.5,lifeMax:.48}),this.addCallout(`${e}`,s?"sun":"hit",a,i);const n=t.pos.x-this.playerPos.x,l=t.pos.z-this.playerPos.z,h=Math.max(.001,Math.hypot(n,l)),r=o?6.5:3.2;t.vel.set(n/h*r,0,l/h*r),t.state="stagger",t.stateDuration=o?.65:.38,t.stateTimer=t.stateDuration,t.rig.springs.triggerImpulse(o?-2.4:-1.5,(Math.random()-.5)*1.4),t.hp<=0&&(t.alive=!1,t.dissolveTimer=.65,this.stats.demonsSlain++,this.vfx.burst(a,24,{colorA:3872816,colorB:16724058,speedMin:2,speedMax:7,upBias:3.2,lifeMax:.75,gravity:.6}))}applyIncomingStrikeToPlayer(t,e,s,o){if(this.deflectWindow>0||this.parryHeldVisual){this.stats.parries++,this.parryFlash=1,this.stamina=Math.min(this.maxStamina,this.stamina+35),this.playerInvuln=.45,this.hitStopTimer=.085,this.cameraShake=.44,this.fovKick=-3,this.tanjiro.springs.triggerImpulse(-1.6,1.4),this.triggerKurosawa(.55,.28),this.post.triggerImpactFlash(.4,16771228),this.audio.playPerfectParry();const l=this.tmpA.set(this.playerPos.x,this.playerPos.y+1.25,this.playerPos.z);this.vfx.spawnParryBurst(l),this.addCallout("PERFECT PARRY!","parry",l,s),o==null||o();return}if(this.playerInvuln>0)return;this.hp=Math.max(0,this.hp-t),this.stats.damageTaken+=t,this.hurtT=1,this.playerInvuln=.72,this.cameraShake=.52,this.tanjiro.springs.triggerImpulse(-2.6,(Math.random()-.5)*1.8),this.post.triggerImpactFlash(.65,16720452),this.audio.playBladeClash(!0);const i=this.playerPos.x-e.x,a=this.playerPos.z-e.z,n=Math.max(.001,Math.hypot(i,a));this.playerPos.x+=i/n*1.4,this.playerPos.z+=a/n*1.4,this.hp<=0&&this.phase==="playing"&&(this.phase="defeat",this.queueSubtitle("tanjiro","Not yet... I cannot fall before sunrise...",3.2))}spawnDemon(t,e,s){const o=xe(this.tex,s,this.assets),i=R(t,e);o.root.position.set(t,i,e),this.scene.add(o.root);const a=s==="stalker"?115:75;this.demons.push({id:`demon_${this.nextDemonId++}`,rig:o,pos:new S(t,i,e),vel:new S,yaw:0,yawRate:0,smoothSpeed:0,hp:a,maxHp:a,alive:!0,state:"chase",stateTimer:0,stateDuration:.4,attackCooldown:.6+Math.random()*.8,hasHitPlayer:!1,hitFlash:0,dissolveTimer:0,variant:s})}checkEncounterTriggers(){const t=this.playerPos.z,e=this.demons.filter(s=>s.alive).length;!this.spawnedWaves.has("wisteria")&&t<=-8&&(this.spawnedWaves.add("wisteria"),this.spawnDemon(-2.6,-24,"crawler"),this.spawnDemon(2.6,-25,"crawler"),this.spawnDemon(0,-30,"stalker"),this.audio.playTaiko(.85,.9),this.queueSubtitle("tanjiro","Demons under the wisteria! Total Concentration — Water Breathing!",3.4)),this.stage==="wisteria_ambush"&&this.spawnedWaves.has("wisteria")&&e===0&&(this.stage="forest_trail",this.queueSubtitle("crow","CAW! WELL DONE! CROSS THE CEDAR FOREST AND RAVINE BRIDGE!",3.6)),!this.spawnedWaves.has("forest1")&&t<=-54&&(this.spawnedWaves.add("forest1"),this.spawnDemon(-3.2,-68,"crawler"),this.spawnDemon(3.2,-70,"stalker"),this.audio.playTaiko(.75,.95)),!this.spawnedWaves.has("forest2")&&t<=-93&&(this.spawnedWaves.add("forest2"),this.spawnDemon(-2.5,-106,"crawler"),this.spawnDemon(2.5,-108,"crawler"),this.spawnDemon(0,-112,"stalker"),this.queueSubtitle("tanjiro","Watch the bridge exit, Nezuko — more shadow demons ahead!",3.2)),this.stage==="forest_trail"&&this.spawnedWaves.has("forest2")&&e===0&&(this.stage="village_purge"),!this.spawnedWaves.has("village")&&t<=-122&&(this.spawnedWaves.add("village"),this.stage="village_purge",this.spawnDemon(-4.8,-138,"stalker"),this.spawnDemon(4.8,-140,"stalker"),this.spawnDemon(-2.5,-148,"crawler"),this.spawnDemon(2.5,-150,"crawler"),this.audio.playTaiko(.85,.85),this.queueSubtitle("tanjiro","Glowing Blood Demon Art veins cracking the earth... The shrine courtyard is right ahead!",3.8)),!this.bossActive&&this.stage!=="cocoon_finale"&&this.stage!=="dawn_complete"&&t<=-176&&this.startBossEncounter()}startBossEncounter(){this.stage="boss_fight",this.bossActive=!0,this.bossAlive=!0,this.bossHp=this.bossMaxHp,this.bossDelayedHp=this.bossMaxHp,this.bossPhase=1,this.bossPos.set(0,3.2,x.COURTYARD_CENTER_Z-9),this.bossYaw=0,this.bossMove="none",this.bossAttackCd=1.4,this.bossRig.root.visible=!0,this.lockedTargetId="boss",this.audio.playBossRoar(),this.cameraShake=.55,this.vfx.spawnGroundRing(this.bossPos,1,12,14693707,.7),this.clearSubtitles(),this.queueSubtitle("crow","CAW!! TWELVE KIZUKI DEMON DETECTED! SLAY THE DEMON MOON!",4),this.queueSubtitle("tanjiro","I will sever your cursed threads and bring the dawn!",3.6)}onBossDefeated(){this.bossAlive=!1,this.bossActive=!1,this.bossRig.root.visible=!1,this.stats.demonsSlain++,this.hitStopTimer=.11,this.cameraShake=.78,this.post.triggerImpactFlash(.52,16734830),this.audio.playHinokamiBurst(!0),this.vfx.burst(new S(this.bossPos.x,this.bossPos.y+1.8,this.bossPos.z),55,{colorA:16719437,colorB:2229258,speedMin:4,speedMax:14,upBias:4.5,lifeMax:1}),this.startCocoonFinale()}startCocoonFinale(){this.stage="cocoon_finale",this.bossActive=!1,this.bossAlive=!1,this.bossRig.root.visible=!1,this.cocoonActive=!0,this.cocoonHp=this.cocoonMaxHp,this.cocoonDelayedHp=this.cocoonMaxHp,this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.portalSpawnTimer=1.4,this.cocoonRig.root.visible=!0;for(const t of this.cocoonRig.portals)t.group.visible=!0;this.lockedTargetId="cocoon",this.world.setThreadDome("active"),this.audio.playBossRoar(),this.vfx.spawnGroundRing(this.cocoonPos,1.5,22,14693707,.9),this.clearSubtitles(),this.queueSubtitle("crow","CAW! CRIMSON THREADS SEAL THE COURTYARD! SEVER THE BLOOD ART COCOON BEFORE IT REGENERATES!",4.6),this.queueSubtitle("tanjiro","Nezuko, burn through the portals! I will split that cocoon with Hinokami Kagura!",3.8)}onCocoonSevered(){this.cocoonActive=!1,this.cocoonRig.root.visible=!1;for(const e of this.cocoonRig.portals)e.group.visible=!1;this.lockedTargetId=null,this.world.setThreadDome("shatter"),this.stage="dawn_complete",this.zone="dawn",this.dawnCelebrationTimer=0,this.clearSubtitles();for(const e of this.demons)e.alive&&(e.alive=!1,e.dissolveTimer=.6,this.vfx.burst(new S(e.pos.x,e.pos.y+1,e.pos.z),16,{colorA:16765560,colorB:16732754,speedMin:2,speedMax:7,upBias:4}));this.hitStopTimer=.14,this.cameraShake=.75,this.post.triggerImpactFlash(.46,16771248),this.audio.playHinokamiBurst(!0),this.audio.playDawnVictory();const t=new S(this.cocoonPos.x,this.cocoonPos.y+2.6,this.cocoonPos.z);this.vfx.spawnStarburst(t,16765774,4.4,.36),this.vfx.spawnSlash({style:"sun",pos:t,yaw:this.playerYaw,scale:1.85,duration:.9,spinSpeed:8.5,shape:"wheel"}),this.vfx.spawnGroundRing(this.cocoonPos,2,22,15910509,1.05),this.vfx.spawnNeedleSparks(t,22,16765774,{speedMin:12,speedMax:24,lengthMin:.7,lengthMax:1.5,width:.055,lifeMax:.48}),this.vfx.burst(t,72,{colorA:16176002,colorB:14693707,speedMin:6,speedMax:18,upBias:5.5,sizeMin:.18,sizeMax:.42,lifeMax:1.25,gravity:-5.5})}updateDemons(t,e,s){for(let o=this.demons.length-1;o>=0;o--){const i=this.demons[o];if(!i.alive){i.dissolveTimer-=t;const p=Math.max(.01,i.dissolveTimer/.65);i.rig.root.scale.setScalar(p*(i.variant==="stalker"?1.18:.98)),i.pos.y+=t*.8,i.rig.root.position.copy(i.pos),i.dissolveTimer<=0&&(this.scene.remove(i.rig.root),this.demons.splice(o,1));continue}i.hitFlash=Math.max(0,i.hitFlash-t);for(const p of i.rig.flashMats)p.emissive.setHex(i.hitFlash>0?13952757:0),p.emissiveIntensity=i.hitFlash>0?.62:0;const a=this.playerPos.x-i.pos.x,n=this.playerPos.z-i.pos.z,l=Math.hypot(a,n);i.attackCooldown=Math.max(0,i.attackCooldown-t),i.pos.x+=i.vel.x*t,i.pos.z+=i.vel.z*t,i.vel.multiplyScalar(Math.pow(.84,t*60));let h=0;if(i.state==="stagger")i.stateTimer-=t,i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*10),i.yawRate*=Math.exp(-10*t),i.stateTimer<=0&&(i.state="chase");else if(i.state==="windup"){i.stateTimer-=t;const p=tt(i.yaw,Math.atan2(a,n),12,t);if(i.yaw=p.yaw,i.yawRate=p.rate,i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*10),i.stateTimer<=0){i.state="attack",i.stateDuration=.38,i.stateTimer=i.stateDuration,i.hasHitPlayer=!1;const u=Math.max(.001,l);i.vel.set(a/u*9.5,0,n/u*9.5),i.rig.springs.triggerImpulse(1.8,0),this.vfx.spawnSlash({style:"crimson",pos:new S(i.pos.x,i.pos.y+1,i.pos.z),yaw:i.yaw-Math.PI*.5,scale:.72,duration:.25,spinSpeed:6,shape:"wide"})}}else if(i.state==="attack")i.stateTimer-=t,h=Math.hypot(i.vel.x,i.vel.z),i.yawRate*=Math.exp(-10*t),!i.hasHitPlayer&&l<2.65&&(i.hasHitPlayer=!0,this.applyIncomingStrikeToPlayer(i.variant==="stalker"?14:10,i.pos,s,()=>{i.state="stagger",i.stateDuration=1.1,i.stateTimer=i.stateDuration,i.vel.set(-Math.sin(i.yaw)*7,0,-Math.cos(i.yaw)*7),i.rig.springs.triggerImpulse(-2.6,1.5)})),i.stateTimer<=0&&(i.state="chase",i.attackCooldown=1.15+Math.random()*.7);else if(l<28){const p=tt(i.yaw,Math.atan2(a,n),11,t);if(i.yaw=p.yaw,i.yawRate=p.rate,l>2.35){const u=i.variant==="stalker"?6.6:5.4;i.pos.x+=a/l*u*t,i.pos.z+=n/l*u*t,h=u,i.smoothSpeed+=(1-i.smoothSpeed)*Math.min(1,t*8)}else i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*10),i.attackCooldown<=0&&(i.state="windup",i.stateDuration=.44,i.stateTimer=i.stateDuration,this.vfx.spawnGroundRing(i.pos,.4,2.3,16722e3,.38))}else i.smoothSpeed+=(0-i.smoothSpeed)*Math.min(1,t*8),i.yawRate*=Math.exp(-10*t);const r=i.state==="windup"||i.state==="attack"||i.state==="stagger"?1-Math.max(0,i.stateTimer)/Math.max(.05,i.stateDuration):void 0;ke(i.rig,{time:e,dt:t,phaseOffset:Number(i.id.split("_")[1]||0),state:i.state,stateT:r,stateDuration:i.stateDuration,moveSpeed:i.smoothSpeed,motion:{forwardSpeed:h,yawRate:i.yawRate,wind:1.15}}),gt(i.pos,this.world.isDomeSealed(),.7),i.pos.y=R(i.pos.x,i.pos.z),i.rig.root.position.copy(i.pos),i.rig.root.rotation.y=i.yaw}}updateBoss(t,e,s){if(!this.bossActive||!this.bossAlive)return;this.bossHitFlash=Math.max(0,this.bossHitFlash-t);for(const u of this.bossRig.flashMats)u.emissive.setHex(this.bossHitFlash>0?16765144:this.bossPhase===2?3671309:0),u.emissiveIntensity=this.bossHitFlash>0?.9:this.bossPhase===2?.45:0;const o=this.bossRig.enrageAura.material;o.opacity=this.bossPhase===2?.65+Math.sin(e*9)*.25:0,this.bossRig.enrageAura.rotation.z=e*2.4;const i=this.playerPos.x-this.bossPos.x,a=this.playerPos.z-this.bossPos.z,n=Math.hypot(i,a),l=this.bossPhase===2?1.28:1;if(this.bossStagger>0){this.bossStagger-=t,this.bossMoveBlend+=(0-this.bossMoveBlend)*Math.min(1,t*8),Ot(this.bossRig,{time:e,dt:t,moving:!1,moveSpeed:0,staggered:!0,move:"none",moveT:0,motion:{forwardSpeed:0,yawRate:0,wind:1.4}}),this.bossRig.root.position.copy(this.bossPos);return}let h=0,r=0;const p=this.bossMove==="none"&&n>4.2;if(this.bossMove==="none"){const u=tt(this.bossYaw,Math.atan2(i,a),8.5,t);if(this.bossYaw=u.yaw,this.bossYawRate=u.rate,this.bossAttackCd-=t*l,n>4.2){const d=5.4*l;this.bossPos.x+=i/n*d*t,this.bossPos.z+=a/n*d*t,r=d,this.bossMoveBlend+=(1-this.bossMoveBlend)*Math.min(1,t*6)}else this.bossMoveBlend+=(0-this.bossMoveBlend)*Math.min(1,t*8);this.bossAttackCd<=0&&this.chooseNextBossMove(n)}else{this.bossMoveAge+=t*l;const u=Math.min(1,this.bossMoveAge/this.bossMoveDur);if(h=u,this.bossMoveBlend+=(0-this.bossMoveBlend)*Math.min(1,t*10),this.bossMove==="cleave")if(u<.45){const d=tt(this.bossYaw,Math.atan2(i,a),9.5,t);this.bossYaw=d.yaw,this.bossYawRate=d.rate}else{this.bossYawRate*=Math.exp(-10*t);const d=(u-.45)/.55;!this.bossMoveHit&&d>=.12&&(this.bossMoveHit=!0,this.audio.playWaterSlash(3),this.vfx.spawnSlash({style:"crimson",pos:new S(this.bossPos.x,this.bossPos.y+1.6,this.bossPos.z),yaw:this.bossYaw-Math.PI*.5,scale:1.06,duration:.4,spinSpeed:5.5,shape:"boss"}),this.vfx.spawnNeedleSparks(new S(this.bossPos.x,this.bossPos.y+1.6,this.bossPos.z),8,14693707),n<5.9&&this.applyIncomingStrikeToPlayer(18,this.bossPos,s,()=>{this.bossStagger=1.65,this.bossMove="none",this.bossRig.springs.triggerImpulse(-2.4,1.4)}))}else if(this.bossMove==="dash_strike"){if(u<.32){const d=tt(this.bossYaw,Math.atan2(i,a),11,t);this.bossYaw=d.yaw,this.bossYawRate=d.rate}else if(u<.72){this.bossYawRate*=Math.exp(-10*t);const d=21*l;r=d*.85,this.bossPos.x+=Math.sin(this.bossYaw)*d*t,this.bossPos.z+=Math.cos(this.bossYaw)*d*t,!this.bossMoveHit&&n<4.5&&(this.bossMoveHit=!0,this.vfx.spawnSlash({style:"crimson",pos:new S(this.bossPos.x,this.bossPos.y+1.5,this.bossPos.z),yaw:this.bossYaw-Math.PI*.5,pitch:-.28,scale:.98,duration:.34,spinSpeed:-7,shape:"boss"}),this.vfx.spawnNeedleSparks(new S(this.bossPos.x,this.bossPos.y+1.5,this.bossPos.z),8,14693707),this.applyIncomingStrikeToPlayer(16,this.bossPos,s,()=>{this.bossStagger=1.75,this.bossMove="none",this.bossRig.springs.triggerImpulse(-2.4,1.4)}))}}else if(this.bossMove==="shockwave")this.bossYawRate*=Math.exp(-10*t),u>=.5&&!this.bossMoveHit&&(this.bossMoveHit=!0,this.cameraShake=.65,this.fovKick=Math.max(this.fovKick,3.2),this.audio.playBossRoar(),this.vfx.spawnGroundRing(this.bossPos,1.2,9.5,16717636,.6),this.vfx.burst(new S(this.bossPos.x,this.bossPos.y+.6,this.bossPos.z),36,{colorA:16717636,colorB:16744512,speedMin:5,speedMax:14,upBias:4.5}),n<8.4&&this.applyIncomingStrikeToPlayer(20,this.bossPos,s));else if(this.bossMove==="blood_waves"){const d=tt(this.bossYaw,Math.atan2(i,a),9.5,t);if(this.bossYaw=d.yaw,this.bossYawRate=d.rate,!this.bossMoveHit&&u>=.46){this.bossMoveHit=!0,this.audio.playBossRoar();const f=this.bossPhase===2?[-.36,0,.36]:[0];for(const w of f)this.spawnBloodWaveProjectile(this.bossYaw+w)}}this.bossMoveAge>=this.bossMoveDur&&(this.bossMove="none",this.bossAttackCd=this.bossPhase===2?.85:1.35)}Ot(this.bossRig,{time:e,dt:t,moving:p,moveSpeed:this.bossMoveBlend,staggered:!1,move:this.bossMove,moveT:h,moveDuration:this.bossMoveDur>0?this.bossMoveDur/l:void 0,motion:{forwardSpeed:r,yawRate:this.bossYawRate,wind:this.bossPhase===2?1.8:1.3}}),gt(this.bossPos,!0,1.8),this.bossPos.y=3.2,this.bossRig.root.position.copy(this.bossPos),this.bossRig.root.rotation.y=this.bossYaw}chooseNextBossMove(t){const e=this.bossPhase===2?["dash_strike","cleave","blood_waves","shockwave"]:["cleave","dash_strike","shockwave"],s=t>10?"dash_strike":e[this.bossMoveCycle++%e.length];this.bossMove=s,this.bossMoveAge=0,this.bossMoveHit=!1,s==="cleave"?(this.bossMoveDur=1.05,this.vfx.spawnGroundRing(this.bossPos,1,5.8,16719430,.45)):s==="dash_strike"?(this.bossMoveDur=.95,this.vfx.spawnGroundRing(this.bossPos,.8,3.8,16732754,.32)):s==="shockwave"?(this.bossMoveDur=1.18,this.vfx.spawnGroundRing(this.bossPos,1.5,8.6,16717636,.56)):(this.bossMoveDur=.95,this.vfx.spawnGroundRing(this.bossPos,1,4.5,16722006,.4))}spawnBloodWaveProjectile(t){const e=new K({color:16717636,transparent:!0,opacity:.95,blending:j,side:st}),s=new O(new Tt(1.45,.16,6,16,Math.PI*.85),e);s.rotation.x=Math.PI*.5,s.rotation.z=-t+Math.PI*.1;const o=new S(this.bossPos.x+Math.sin(t)*2.2,this.bossPos.y+1.25,this.bossPos.z+Math.cos(t)*2.2);s.position.copy(o),this.scene.add(s),this.projectiles.push({mesh:s,pos:o,vel:new S(Math.sin(t)*16.5,0,Math.cos(t)*16.5),age:0,life:2.2,hit:!1})}updateProjectiles(t,e){for(let s=this.projectiles.length-1;s>=0;s--){const o=this.projectiles[s];o.age+=t,o.pos.addScaledVector(o.vel,t),o.mesh.position.copy(o.pos);const i=Math.hypot(o.pos.x-this.playerPos.x,o.pos.z-this.playerPos.z);!o.hit&&i<2.15&&(o.hit=!0,this.applyIncomingStrikeToPlayer(14,o.pos,e)),(o.age>=o.life||o.hit)&&(this.scene.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.projectiles.splice(s,1))}}updateCocoon(t,e){if(!this.cocoonActive)return;this.cocoonTimeSinceHit+=t,this.cocoonHitFlash=Math.max(0,this.cocoonHitFlash-t),this.cocoonTimeSinceHit>2.4&&this.cocoonHp<this.cocoonMaxHp?(this.cocoonRegenerating=!0,this.cocoonHp=Math.min(this.cocoonMaxHp,this.cocoonHp+16*t)):this.cocoonRegenerating=!1;const s=this.cocoonRegenerating?8.8:4.6,o=.5+.5*Math.sin(e*s),i=1+(o-.5)*.085;this.cocoonRig.shell.scale.set(i,2-i*.98,i),this.cocoonRig.shellMat.emissive.setHex(this.cocoonHitFlash>0?16761548:6031898),this.cocoonRig.shellMat.emissiveIntensity=this.cocoonHitFlash>0?.82:this.cocoonRegenerating?.68:.32+o*.22,this.cocoonRig.veinMat&&(this.cocoonRig.veinMat.uniforms.uTime.value=e,this.cocoonRig.veinMat.uniforms.uPulse.value=this.cocoonHitFlash>0?1:this.cocoonRegenerating?.85:o*.45);for(let l=0;l<this.cocoonRig.tendrils.length;l++)this.cocoonRig.tendrils[l].rotation.z=Math.sin(e*2.6+l*1.05)*.055,this.cocoonRig.tendrils[l].rotation.y=Math.cos(e*1.4+l*.8)*.08;const a=this.cocoonRegenerating?.8:o*.4;if(this.cocoonRig.portalMats)for(const l of this.cocoonRig.portalMats)l.uniforms.uTime.value=e,l.uniforms.uPulse&&(l.uniforms.uPulse.value=a);for(let l=0;l<this.cocoonRig.portals.length;l++){const h=this.cocoonRig.portals[l];h.ring.rotation.z=e*(l%2===0?.65:-.65);const r=.96+Math.sin(e*3.8+l)*.045;h.ring.scale.setScalar(r)}this.portalSpawnTimer-=t;const n=this.demons.filter(l=>l.alive).length;if(this.portalSpawnTimer<=0&&n<4){this.portalSpawnTimer=6.2;const l=this.cocoonRig.portals[Math.floor(Math.random()*this.cocoonRig.portals.length)],h=this.cocoonPos.x+l.pos.x,r=this.cocoonPos.z+l.pos.z;this.spawnDemon(h,r,Math.random()>.6?"stalker":"crawler"),this.vfx.burst(new S(h,3.6,r),18,{colorA:1704974,colorB:16719437,speedMin:2,speedMax:7,upBias:3.5})}}updateNezuko(t,e,s){this.nezukoCooldown=Math.max(0,this.nezukoCooldown-t);const o=this.getLockableTargets();let i=null,a=17.5;for(const h of o){const r=h.pos.distanceTo(this.playerPos);r<a&&(a=r,i=h)}this.nezukoTargetId=i?i.id:null;let n=0,l=0;if(this.nezukoAttackKind!=="none"){this.nezukoAttackAge+=t;const h=Math.min(1,this.nezukoAttackAge/this.nezukoAttackDur);this.nezukoYawRate*=Math.exp(-10*t),!this.nezukoDidHit&&h>=.42&&i&&(this.nezukoDidHit=!0,this.executeNezukoHit(i,this.nezukoAttackKind,s)),this.nezukoAttackAge>=this.nezukoAttackDur&&(this.nezukoAttackKind="none",this.nezukoCooldown=1.15)}else if(i){const h=i.pos.x-this.nezukoPos.x,r=i.pos.z-this.nezukoPos.z,p=Math.hypot(h,r),u=tt(this.nezukoYaw,Math.atan2(h,r),15,t);this.nezukoYaw=u.yaw,this.nezukoYawRate=u.rate;const d=i.id==="cocoon"?4.4:2.5;if(p>d)this.nezukoPos.x+=h/p*10.6*t,this.nezukoPos.z+=r/p*10.6*t,n=1,l=10.6;else if(this.nezukoCooldown<=0){const f=i.id==="cocoon"||Math.random()>.45;this.nezukoAttackKind=f?"blood_burst":"kick",this.nezukoAttackDur=f?.56:.48,this.nezukoAttackAge=0,this.nezukoDidHit=!1,this.nezuko.springs.triggerImpulse(1.6,f?0:1.4),this.audio.playExplodingBlood();const w=new S(this.nezukoPos.x,this.nezukoPos.y+1.05,this.nezukoPos.z);this.vfx.spawnSlash({style:"pink",pos:w,yaw:this.nezukoYaw-Math.PI*.5,pitch:f?.1:-.45,scale:f?1.3:1,duration:.44,spinSpeed:8.5,shape:f?"wheel":"kick",follow:this.nezuko.root,offset:new S(0,1.05,0)})}}else{const h=this.playerPos.x+Math.cos(this.playerYaw)*1.75-Math.sin(this.playerYaw)*1.35,r=this.playerPos.z-Math.sin(this.playerYaw)*1.75-Math.cos(this.playerYaw)*1.35,p=h-this.nezukoPos.x,u=r-this.nezukoPos.z,d=Math.hypot(p,u);if(d>15)this.nezukoPos.set(h,R(h,r),r),this.nezuko.kickTrail.reset(),this.nezuko.handTrailL.reset(),this.nezuko.handTrailR.reset();else if(d>.65){const f=Math.min(11.2,4.5+d*1.8);this.nezukoPos.x+=p/d*f*t,this.nezukoPos.z+=u/d*f*t;const w=tt(this.nezukoYaw,Math.atan2(p,u),13,t);this.nezukoYaw=w.yaw,this.nezukoYawRate=w.rate,n=Math.min(1,d/2.2),l=f}else{const f=tt(this.nezukoYaw,this.playerYaw,9,t);this.nezukoYaw=f.yaw,this.nezukoYawRate=f.rate}}this.nezukoMoveBlend+=(n-this.nezukoMoveBlend)*Math.min(1,t*10),gt(this.nezukoPos,this.world.isDomeSealed(),.6),this.nezukoPos.y=R(this.nezukoPos.x,this.nezukoPos.z),Wt(this.nezuko,{time:e,dt:t,speed:this.nezukoMoveBlend,attackKind:this.nezukoAttackKind,attackT:this.nezukoAttackDur>0?this.nezukoAttackAge/this.nezukoAttackDur:0,attackDuration:this.nezukoAttackDur,airY:0,motion:{forwardSpeed:l,yawRate:this.nezukoYawRate,wind:1.15}})}executeNezukoHit(t,e,s){const o=e==="blood_burst"?24:18,i=new S(t.pos.x,t.pos.y+t.heightOffset,t.pos.z);if(this.vfx.burst(i,e==="blood_burst"?28:16,{colorA:16719482,colorB:16759004,speedMin:4,speedMax:11,upBias:3.5,sizeMin:.3,sizeMax:.78,lifeMax:.62,gravity:-4}),e==="blood_burst"&&this.vfx.spawnGroundRing(t.pos,.8,4.6,16723596,.42),t.id==="boss"&&this.bossAlive)this.bossHp=Math.max(0,this.bossHp-o),this.bossHitFlash=.14,this.bossHp<=0&&this.onBossDefeated();else if(t.id==="cocoon"&&this.cocoonActive)this.cocoonHp=Math.max(0,this.cocoonHp-o),this.cocoonTimeSinceHit=0,this.cocoonRegenerating=!1,this.cocoonHitFlash=.14,this.cocoonHp<=0&&this.onCocoonSevered();else{const a=this.demons.find(n=>n.id===t.id&&n.alive);a&&this.damageLesserDemon(a,o,!1,e==="blood_burst",s)}}syncTransforms(){this.tanjiro.root.position.copy(this.playerPos),this.tanjiro.root.rotation.y=this.playerYaw,this.nezuko.root.position.copy(this.nezukoPos),this.nezuko.root.rotation.y=this.nezukoYaw;for(const t of this.tanjiro.hitFlashMats)t.emissive.setHex(this.hurtT>.3?16720452:this.parryFlash>.2?16770184:0),t.emissiveIntensity=this.hurtT>.3?.65:this.parryFlash>.2?.55:0}getAbilityHudStates(){return["water_wheel","hinokami","dragon_halo"].map(t=>{const e=Ft[t],s=this.cooldowns[t];return{id:t,key:e.key,label:e.label,sublabel:e.sublabel,cooldown:s,maxCooldown:e.cooldown,staminaCost:e.cost,ready:s<=0&&this.stamina>=e.cost,style:e.style}})}getBossHudState(){return this.bossActive&&this.bossAlive?{visible:!0,title:"KUROTSUKI",subtitle:this.bossPhase===2?"LOWER MOON DEMON — BLOOD ART AWAKENED":"TWELVE KIZUKI — LOWER MOON DEMON",hp:this.bossHp,maxHp:this.bossMaxHp,delayedHp:this.bossDelayedHp,phase:this.bossPhase,isCocoon:!1,regenerating:!1}:this.cocoonActive?{visible:!0,title:"BLOOD DEMON ART COCOON",subtitle:this.cocoonRegenerating?"REGENERATING — SEVER IT BEFORE IT HEALS!":"COURTYARD SEALED BY CRIMSON THREADS",hp:this.cocoonHp,maxHp:this.cocoonMaxHp,delayedHp:this.cocoonDelayedHp,phase:2,isCocoon:!0,regenerating:this.cocoonRegenerating}:{visible:!1,title:"",subtitle:"",hp:0,maxHp:1,delayedHp:0,phase:1,isCocoon:!1,regenerating:!1}}getObjectiveHud(){switch(this.stage){case"wisteria_ambush":return{title:"Traverse the Wisteria Trail",sub:"Defeat feral demons along the lantern path",done:!1};case"forest_trail":return{title:"Cross the Misty Cedar Ravine",sub:"Fight across the wooden bridge toward the village",done:!1};case"village_purge":return{title:"Ascend to the Ruined Shrine",sub:"Follow the glowing crimson veins north",done:!1};case"boss_fight":return{title:"Slay the Demon Moon",sub:"Deflect Blood Demon Art strikes & unleash Hinokami Kagura",done:!1};case"cocoon_finale":return{title:"Sever the Blood Art Cocoon",sub:"Destroy the pulsing cocoon before it regenerates",done:!1};case"dawn_complete":return{title:"Dawn Breaks Over Mt. Kurotsuki",sub:"The Demon Moon and its cocoon are vanquished",done:!0}}}getCorruptionIntensity(){return this.stage==="dawn_complete"?0:this.cocoonActive?1:this.bossActive?this.bossPhase===2?.95:.72:this.zone==="village"?.55:.15}getDebugSummary(){var t;return{phase:this.phase,stage:this.stage,zone:this.zone,playerPos:{x:+this.playerPos.x.toFixed(2),y:+this.playerPos.y.toFixed(2),z:+this.playerPos.z.toFixed(2)},nezukoPos:{x:+this.nezukoPos.x.toFixed(2),y:+this.nezukoPos.y.toFixed(2),z:+this.nezukoPos.z.toFixed(2)},nezukoTarget:this.nezukoTargetId,hp:Math.round(this.hp),stamina:Math.round(this.stamina),aliveDemons:this.demons.filter(e=>e.alive).length,bossHp:Math.round(this.bossHp),bossPhase:this.bossPhase,cocoonHp:Math.round(this.cocoonHp),domeSealed:this.world.isDomeSealed(),kurosawa:+this.kurosawaGrade.toFixed(2),speedLines:+this.speedLinesGrade.toFixed(2),subtitle:((t=this.subtitle)==null?void 0:t.text)??null}}debugDamageBossOrCocoon(t){this.bossActive&&this.bossAlive?(this.bossHp=Math.max(0,this.bossHp-t),this.bossPhase===1&&this.bossHp<=this.bossMaxHp*.55&&this.bossHp>0&&(this.bossPhase=2),this.bossHp<=0&&this.onBossDefeated()):this.cocoonActive&&this.cocoonHp>0&&(this.cocoonHp=Math.max(0,this.cocoonHp-t),this.cocoonHp<=0&&this.onCocoonSevered())}}const Ie={uniforms:{tDiffuse:{value:null},uTint:{value:new y(1,1,1)},uVignette:{value:.24},uHitFlash:{value:0},uHitFlashColor:{value:new y(1,.94,.8)},uChromatic:{value:0},uDawnGlow:{value:0},uKurosawa:{value:0},uSpeedLines:{value:0},uTime:{value:0},uAspect:{value:16/9}},vertexShader:`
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
    }`};class He{constructor(t,e,s){c(this,"composer");c(this,"renderPass");c(this,"bloomPass");c(this,"gradePass");c(this,"hitFlash",0);c(this,"chromatic",0);c(this,"elapsed",0);c(this,"externalTime",!1);const o=t.getDrawingBufferSize(new Bt),i=Math.max(1,o.x),a=Math.max(1,o.y),n=new re(i,a,{type:le,samples:4});this.composer=new Pe(t,n),this.renderPass=new Ce(e,s),this.bloomPass=new De(new Bt(i,a),.28,.72,.96),this.gradePass=new Re(Ie),this.gradePass.uniforms.uAspect.value=i/a,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.gradePass),this.composer.addPass(new Le)}triggerImpactFlash(t=.85,e=16774100){this.hitFlash=Math.max(this.hitFlash,t),this.chromatic=Math.max(this.chromatic,t),this.gradePass.uniforms.uHitFlashColor.value.setHex(e)}setAtmosphere(t,e,s,o){this.bloomPass.strength=B.clamp(t*.74,.18,.36),this.gradePass.uniforms.uTint.value.setHex(e),this.gradePass.uniforms.uVignette.value=B.clamp(s,0,.55),this.gradePass.uniforms.uDawnGlow.value=B.clamp(o,0,1)}setDramaticGrade(t,e){this.gradePass.uniforms.uKurosawa.value=B.clamp(t,0,1),this.gradePass.uniforms.uSpeedLines.value=B.clamp(e,0,1)}setWetnessTime(t){this.elapsed=t,this.externalTime=!0,this.gradePass.uniforms.uTime.value=t}resize(t,e,s){const o=Math.max(1,t),i=Math.max(1,e);this.composer.setPixelRatio(s),this.composer.setSize(o,i),this.bloomPass.resolution.set(o*s,i*s),this.gradePass.uniforms.uAspect.value=o/i}render(t,e,s){const o=Math.max(0,Math.min(.1,t));this.hitFlash=Math.max(0,this.hitFlash-o*5.2),this.chromatic=Math.max(0,this.chromatic-o*4.5),this.externalTime||(this.elapsed+=o,this.gradePass.uniforms.uTime.value=this.elapsed),this.externalTime=!1,this.gradePass.uniforms.uHitFlash.value=this.hitFlash,this.gradePass.uniforms.uChromatic.value=this.chromatic,this.renderPass.scene=e,this.renderPass.camera=s,this.composer.render()}dispose(){this.composer.dispose()}}const Be=`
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
}`,Ge=`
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
  vec3 col = vColor * (0.56 + core * 0.68);
  gl_FragColor = vec4(col, outAlpha);
  #include <fog_fragment>
}`,Ue=`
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

void main() {
  // vUv.x = along sweep arc (0..1), vUv.y = across ribbon width (0=inner, 1=outer)
  float head = clamp(uProgress * 1.56, 0.0, 1.18);
  float tail = clamp((uProgress - 0.18) * 1.44, 0.0, 1.0);
  float arcIn = smoothstep(tail, tail + 0.19, vUv.x);
  float arcOut = 1.0 - smoothstep(head - 0.10, head, vUv.x);
  float arcMask = arcIn * arcOut;

  float uClamped = clamp(vUv.x, 0.0, 1.0);
  float arcTaper = pow(max(1e-4, sin(uClamped * 3.14159265)), 0.62);
  float lifeFade = 1.0 - smoothstep(0.66, 1.0, uProgress);
  float nearFade = smoothstep(1.25, 2.75, vViewDist);

  // Anisotropic flow noise stretched along the blade sweep
  float n1 = noise(vec2(vUv.x * 7.5 - uTime * 8.5, vUv.y * 6.5));
  float n2 = noise(vec2(vUv.x * 16.0 - uTime * 13.5, vUv.y * 14.0));
  float nStreak = noise(vec2(vUv.x * 4.5 - uTime * 11.0, vUv.y * 28.0));

  // Tapered main crescent body occupies inner/mid band (0.08..0.80) leaving space for whip filament
  float warpV = vUv.y + (n1 - 0.5) * 0.12;
  float lo = mix(0.42, 0.08, arcTaper);
  float hi = mix(0.64, 0.79, arcTaper);
  float bodyMask = smoothstep(lo, lo + 0.15, warpV) * (1.0 - smoothstep(hi - 0.14, hi + 0.03, warpV));

  // Fine longitudinal striated energy filaments
  float fA = pow(max(1e-4, 0.5 + 0.5 * sin(vUv.y * 34.0 + n1 * 3.0 + vUv.x * 4.5)), 2.8);
  float fB = pow(max(1e-4, 0.5 + 0.5 * sin(vUv.y * 62.0 - n2 * 3.4 - vUv.x * 7.0)), 4.2);
  float fC = smoothstep(0.48, 0.88, nStreak);
  float filaments = clamp(fA * 0.68 + fB * 0.55 + fC * 0.35, 0.0, 1.0);

  // Leading crisp spine near outer edge of main crescent
  float spineDist = abs(warpV - mix(0.54, 0.68, arcTaper));
  float spine = 1.0 - smoothstep(0.0, 0.10, spineDist);
  float hotCore = clamp(spine * (0.48 + 0.52 * fA) + fB * fC * 0.72 * bodyMask, 0.0, 1.0);

  // Secondary thin whipping energy filament separated cleanly outside main crescent
  float whipPos = 0.88 + sin(vUv.x * 13.5 - uTime * 10.5) * 0.034 + (n2 - 0.5) * 0.02;
  float whipDist = abs(vUv.y - whipPos);
  float whip = (1.0 - smoothstep(0.0, 0.028, whipDist)) * smoothstep(0.14, 0.48, arcTaper);

  // Tail dissipation breaks streaks apart gracefully
  float tailBreak = smoothstep(tail, tail + 0.32, vUv.x);
  float bodyAlpha = bodyMask * mix(0.14, 0.86, filaments * (0.55 + 0.45 * tailBreak) + spine * 0.35);
  float rawAlpha = max(bodyAlpha, whip * 0.88);
  float alpha = rawAlpha * arcMask * (0.28 + 0.72 * arcTaper) * lifeFade * nearFade;
  if (alpha < 0.015) discard;

  vec3 outerCol = vec3(0.2);
  vec3 midCol = vec3(0.7);
  vec3 coreCol = vec3(1.12, 1.12, 1.14);

  if (uStyle == 0) {
    // Water Breathing: deep steel-cyan edge (#1b6d9e), luminous cyan body (#6ed8f8), crisp #fefcfd filaments
    outerCol = vec3(0.106, 0.427, 0.620);
    midCol = vec3(0.431, 0.847, 0.973);
    coreCol = vec3(1.10, 1.16, 1.20);
    vec3 col = mix(outerCol, midCol, clamp(filaments * 0.85 + spine * 0.35, 0.0, 1.0));
    col = mix(col, coreCol, smoothstep(0.42, 0.88, hotCore));
    col = mix(col, vec3(1.06, 1.14, 1.20), whip * 0.78);
    // Subtle ukiyo-e sumi-e ink hairline on inner trailing rim
    float inkRim = (1.0 - smoothstep(lo, lo + 0.09, warpV)) * bodyMask;
    col = mix(col, vec3(0.035, 0.078, 0.125), clamp(inkRim * 0.72, 0.0, 0.72));
    gl_FragColor = vec4(col, clamp(alpha * 0.90, 0.0, 0.92));
    return;
  } else if (uStyle == 1) {
    // Hinokami Kagura (Sun): crimson feather edge (#d92d38), molten amber (#ff9d3b), restrained #fff6df filaments
    outerCol = vec3(0.851, 0.176, 0.220);
    midCol = vec3(1.000, 0.616, 0.231);
    coreCol = vec3(1.22, 1.09, 0.86);
    alpha *= 0.68;
  } else if (uStyle == 2) {
    // Nezuko Exploding Blood: plum-rose feather, pink petal (#ff72a4), #fefcfd core
    outerCol = vec3(0.56, 0.09, 0.31);
    midCol = vec3(0.99, 0.447, 0.643);
    coreCol = vec3(1.16, 1.02, 1.09);
    alpha *= 0.72;
  } else if (uStyle == 3) {
    // Demon / Boss Blood Art: deep oxblood edge, crimson (#e0354b), #fefcfd razor filaments
    outerCol = vec3(0.42, 0.035, 0.09);
    midCol = vec3(0.878, 0.208, 0.294);
    coreCol = vec3(1.16, 0.96, 0.98);
    alpha *= 0.76;
  } else {
    // Perfect Parry deflect: warm gold (#ffd34e) + crisp moon-ice tint + #fff6df core
    outerCol = vec3(0.44, 0.84, 0.96);
    midCol = vec3(1.00, 0.827, 0.306);
    coreCol = vec3(1.22, 1.15, 0.92);
    alpha *= 0.84;
  }

  float edgeBlend = smoothstep(0.12, 0.72, filaments * 0.72 + spine * 0.42);
  vec3 col = mix(outerCol, midCol, edgeBlend);
  col = mix(col, coreCol, smoothstep(0.46, 0.90, hotCore));
  col = mix(col, coreCol * 0.96, whip * 0.82);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.90));
}`,Oe=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Fe=`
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

  float ang = atan(p.y, p.x);
  vec2 dir = vec2(cos(ang), sin(ang));

  // Seamless angular noise for organic ink/mist wisps
  float n1 = noise(dir * 4.5 + vec2(uSeed, uProgress * 2.4));
  float n2 = noise(dir * 11.0 - vec2(uProgress * 3.8, uSeed * 1.7));
  float wisp = 0.45 + 0.55 * n1 * (0.55 + 0.45 * n2);

  // Primary expanding feathered ripple crest
  float outerCenter = 0.78 + (n1 - 0.5) * 0.07;
  float outerBand = smoothstep(outerCenter - 0.16, outerCenter, r) * (1.0 - smoothstep(outerCenter, outerCenter + 0.14, r));

  // Secondary sharp trailing calligraphic ring
  float innerDist = abs(r - (0.58 + (n2 - 0.5) * 0.035));
  float innerLine = (1.0 - smoothstep(0.0, 0.032, innerDist)) * smoothstep(0.28, 0.76, n1);

  // Subtle inward dust wash right behind the shockwave front
  float dustWash = smoothstep(0.32, outerCenter, r) * (1.0 - smoothstep(outerCenter - 0.02, outerCenter + 0.08, r)) * 0.28 * n2;

  // Delicate broken radial accent notches
  float tickWave = 0.5 + 0.5 * sin(ang * 12.0 + uSeed * 6.2831);
  float ticks = pow(max(1e-4, tickWave), 6.0) * (1.0 - smoothstep(0.0, 0.055, abs(r - 0.87))) * 0.55;

  float fade = (1.0 - smoothstep(0.15, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress + 0.04);
  float edgeClip = 1.0 - smoothstep(0.88, 1.0, r);
  float density = (outerBand * wisp * 0.82 + innerLine * 0.55 + dustWash + ticks) * edgeClip;
  float alpha = density * fade * 0.72;
  if (alpha < 0.01) discard;

  vec3 col = mix(uColor * 0.82, mix(uColor, vec3(1.0, 0.97, 0.94), 0.52), clamp(innerLine + outerBand * 0.45, 0.0, 1.0));
  gl_FragColor = vec4(col, alpha);
}`,Ne=`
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
}`,Ve=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  // Razor horizontal + vertical anamorphic cross spikes
  float hSpike = exp(-abs(p.y) * 32.0) * (1.0 - smoothstep(0.0, 0.98, abs(p.x)));
  float vSpike = exp(-abs(p.x) * 38.0) * (1.0 - smoothstep(0.0, 0.78, abs(p.y)));
  float dMin = min(abs(p.x - p.y), abs(p.x + p.y));
  float diag = exp(-dMin * 54.0) * (1.0 - smoothstep(0.0, 0.36, r)) * 0.42;
  float core = exp(-dot(p, p) * 28.0);
  float halo = exp(-dot(p, p) * 7.5) * 0.34;

  float shape = clamp(hSpike * 0.95 + vSpike * 0.92 + diag + core * 1.15 + halo, 0.0, 1.35);
  float alpha = clamp(shape * uOpacity, 0.0, 0.96);
  if (alpha < 0.01) discard;

  vec3 whiteHot = vec3(1.22, 1.21, 1.24);
  vec3 col = mix(uColor, whiteHot, clamp(core + (hSpike + vSpike) * 0.55, 0.0, 1.0));
  gl_FragColor = vec4(col, alpha);
}`,Ye=`
uniform vec3 uVelDir;
uniform float uLength;
uniform float uWidth;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 origin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 toCam = cameraPosition - origin;
  float toCamLen = max(length(toCam), 1e-4);
  vec3 viewDir = toCam / toCamLen;
  vec3 side = cross(viewDir, uVelDir);
  float sideLen = length(side);
  if (sideLen < 1e-3) {
    side = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  } else {
    side /= sideLen;
  }
  vec3 worldPos = origin + uVelDir * (position.x * uLength) + side * (position.y * uWidth);
  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}`,Ze=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float lx = abs(vUv.x - 0.5) * 2.0;
  float ly = abs(vUv.y - 0.5) * 2.0;
  float taper = 1.0 - smoothstep(0.0, 1.0, lx);
  float across = 1.0 - smoothstep(0.0, max(0.08, taper), ly);
  float core = (1.0 - smoothstep(0.0, 0.42, ly)) * taper;
  float alpha = across * taper * uOpacity;
  if (alpha < 0.015) discard;
  vec3 col = mix(uColor, vec3(1.18, 1.15, 1.12), core * 0.78);
  gl_FragColor = vec4(col, alpha);
}`;function Ke(C){const t=new yt,e=s=>{const o=new et(new Float32Array(C*s),s);return o.setUsage(he),o};return t.setAttribute("position",e(3)),t.setAttribute("aColor",e(3)),t.setAttribute("aSize",e(1)),t.setAttribute("aAlpha",e(1)),t}function je(C){const t=At.merge([Pt.fog]);return t.uScale=C,new Q({uniforms:t,vertexShader:Be,fragmentShader:Ge,transparent:!0,depthWrite:!1,blending:j,fog:!0})}function Xe(C){switch(C){case"water":return 0;case"sun":return 1;case"pink":return 2;case"crimson":return 3;case"parry":return 4}}function wt(C,t,e,s=32,o=0){const i=[],a=[],n=[],l=-e*.5;for(let r=0;r<=s;r++){const p=r/s,u=l+p*e,d=Math.cos(u),f=Math.sin(u),w=Math.sin(p*Math.PI)*o;if(i.push(d*C,w*.32,f*C),a.push(p,0),i.push(d*t,w,f*t),a.push(p,1),r<s){const v=r*2;n.push(v,v+1,v+2,v+1,v+3,v+2)}}const h=new yt;return h.setAttribute("position",new Gt(i,3)),h.setAttribute("uv",new Gt(a,2)),h.setIndex(n),h}class qe{constructor(t){c(this,"slashes",[]);c(this,"rings",[]);c(this,"starbursts",[]);c(this,"needles",[]);c(this,"maxNeedles",56);c(this,"particles",[]);c(this,"particleGeo");c(this,"particlePoints");c(this,"sparkScale",{value:typeof window>"u"?320:window.innerHeight*.42});c(this,"maxParticles",720);c(this,"particleCursor",0);c(this,"ambientTimer",0);c(this,"wideArcGeo");c(this,"fullWheelGeo");c(this,"bossArcGeo");c(this,"kickArcGeo");c(this,"ringPlaneGeo");c(this,"quadGeo");c(this,"tmpDir",new S);this.scene=t,this.wideArcGeo=wt(1.12,2.24,Math.PI*1.16,36,.28),this.fullWheelGeo=wt(1.18,2.34,Math.PI*1.88,44,.3),this.bossArcGeo=wt(1.8,3.85,Math.PI*1.24,36,.34),this.kickArcGeo=wt(.7,1.62,Math.PI*1.28,28,.22),this.ringPlaneGeo=new q(2.05,2.05,1,1),this.quadGeo=new q(1,1,1,1),this.particleGeo=Ke(this.maxParticles);const e=je(this.sparkScale);this.particlePoints=new Xt(this.particleGeo,e),this.particlePoints.frustumCulled=!1,t.add(this.particlePoints);for(let s=0;s<this.maxParticles;s++)this.particles.push({active:!1,pos:new S,vel:new S,color:new y(1,1,1),size:.2,age:0,life:1,gravity:0,drag:1,ambient:!1})}resize(t,e=1){this.sparkScale.value=Math.max(120,t*Math.min(e,2)*.34)}spawnSlash(t){const e=t.shape==="wheel"?this.fullWheelGeo:t.shape==="boss"?this.bossArcGeo:t.shape==="kick"?this.kickArcGeo:this.wideArcGeo,s=new Q({uniforms:{uProgress:{value:0},uTime:{value:0},uStyle:{value:Xe(t.style)}},vertexShader:Ue,fragmentShader:We,transparent:!0,side:st,depthWrite:!1,blending:t.style==="water"?ce:j}),o=new O(e,s);o.position.copy(t.pos),o.rotation.order="YXZ",o.rotation.set(t.pitch??0,t.yaw,t.roll??0),o.scale.setScalar(t.scale??1),o.renderOrder=4,this.scene.add(o),this.slashes.push({mesh:o,mat:s,age:0,duration:t.duration??.34,spinSpeed:t.spinSpeed??3.8,expandRate:t.shape==="wheel"?.3:.24,follow:t.follow,offset:t.offset?t.offset.clone():new S(0,1.1,0)})}spawnGroundRing(t,e,s,o,i=.5){const a=new Q({uniforms:{uColor:{value:new y(o)},uProgress:{value:0},uSeed:{value:Math.random()*17.3}},vertexShader:Oe,fragmentShader:Fe,transparent:!0,side:st,blending:j,depthWrite:!1}),n=new O(this.ringPlaneGeo,a);n.rotation.x=-Math.PI*.5,n.position.set(t.x,t.y+.08,t.z),n.scale.setScalar(e),n.renderOrder=2,this.scene.add(n),this.rings.push({mesh:n,mat:a,age:0,duration:i,startR:e,endR:s})}spawnStarburst(t,e=16765774,s=2.6,o=.24){const i=new Q({uniforms:{uColor:{value:new y(e)},uOpacity:{value:1},uScale:{value:s*.35},uAngle:{value:(Math.random()-.5)*.16}},vertexShader:Ne,fragmentShader:Ve,transparent:!0,depthWrite:!1,blending:j,side:st}),a=new O(this.quadGeo,i);a.position.copy(t),a.frustumCulled=!1,a.renderOrder=6,this.scene.add(a),this.starbursts.push({mesh:a,mat:i,age:0,duration:o,baseScale:s})}spawnNeedleSparks(t,e,s,o){const i=(o==null?void 0:o.speedMin)??9.5,a=(o==null?void 0:o.speedMax)??19,n=(o==null?void 0:o.lengthMin)??.42,l=(o==null?void 0:o.lengthMax)??1.05,h=(o==null?void 0:o.width)??.042,r=(o==null?void 0:o.lifeMin)??.14,p=(o==null?void 0:o.lifeMax)??.3,u=(o==null?void 0:o.upBias)??1.2,d=(o==null?void 0:o.gravity)??-6,f=(o==null?void 0:o.spread)??.3;for(let w=0;w<e;w++){if(this.needles.length>=this.maxNeedles){const D=this.needles.shift();this.scene.remove(D.mesh),D.mat.dispose()}const v=Math.random()*Math.PI*2,k=(Math.random()-.42)*.65,P=i+Math.random()*(a-i),A=new S(Math.cos(v)*Math.cos(k)*P,Math.sin(k)*P+u,Math.sin(v)*Math.cos(k)*P),b=A.clone().normalize(),m=n+Math.random()*(l-n),g=new Q({uniforms:{uColor:{value:new y(s)},uOpacity:{value:1},uVelDir:{value:b},uLength:{value:m},uWidth:{value:h}},vertexShader:Ye,fragmentShader:Ze,transparent:!0,depthWrite:!1,blending:j,side:st}),M=new S(t.x+(Math.random()-.5)*f,t.y+(Math.random()-.5)*f*.7,t.z+(Math.random()-.5)*f),T=new O(this.quadGeo,g);T.position.copy(M),T.frustumCulled=!1,T.renderOrder=5,this.scene.add(T),this.needles.push({mesh:T,mat:g,pos:M,vel:A,age:0,life:r+Math.random()*(p-r),length:m,width:h,gravity:d})}}burst(t,e,s){const o=new y(s.colorA),i=new y(s.colorB??s.colorA),a=s.speedMin??2.5,n=s.speedMax??8,l=s.upBias??2.2,h=s.sizeMin??.16,r=s.sizeMax??.36,p=s.lifeMin??.25,u=s.lifeMax??.72,d=s.spread??.35;for(let f=0;f<e;f++){const w=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.maxParticles;const v=Math.random()*Math.PI*2,k=(Math.random()-.35)*Math.PI,P=a+Math.random()*(n-a);w.active=!0,w.ambient=!1,w.pos.set(t.x+(Math.random()-.5)*d,t.y+(Math.random()-.5)*d,t.z+(Math.random()-.5)*d),w.vel.set(Math.cos(v)*Math.cos(k)*P,Math.sin(k)*P+l,Math.sin(v)*Math.cos(k)*P),w.color.copy(o).lerp(i,Math.random()),w.size=h+Math.random()*(r-h),w.age=0,w.life=p+Math.random()*(u-p),w.gravity=s.gravity??-9.5,w.drag=.94}}spawnParryBurst(t){this.spawnStarburst(t,16765774,3.25,.28),this.spawnSlash({style:"parry",pos:t,yaw:Math.random()*Math.PI*2,pitch:Math.PI*.48,scale:.78,duration:.24,spinSpeed:8.5,shape:"wheel"}),this.spawnNeedleSparks(t,16,16765774,{speedMin:11,speedMax:22,lengthMin:.55,lengthMax:1.25,width:.048,lifeMin:.16,lifeMax:.32,upBias:1.8,gravity:-8}),this.burst(t,26,{colorA:16765774,colorB:9430783,speedMin:5,speedMax:14,upBias:3,sizeMin:.18,sizeMax:.38,lifeMin:.22,lifeMax:.52,gravity:-11})}spawnAmbient(t,e){const s=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.maxParticles,s.active=!0,s.ambient=!0,s.age=0,s.drag=.995;const o=t.x+(Math.random()-.5)*32,i=t.z+(Math.random()-.5)*34-5;e==="wisteria"?(s.pos.set(o,t.y+2.5+Math.random()*4.5,i),s.vel.set((Math.random()-.5)*1.1,-.65-Math.random()*.45,(Math.random()-.5)*.8),s.color.setHex(Math.random()>.38?13149420:15255796),s.size=.16+Math.random()*.13,s.life=3.2+Math.random()*2,s.gravity=0):e==="forest"?(s.pos.set(o,t.y+.6+Math.random()*4.8,i),s.vel.set((Math.random()-.5)*.7,.25+Math.random()*.3,(Math.random()-.5)*.7),s.color.setHex(Math.random()>.4?8046031:9350852),s.size=.15+Math.random()*.12,s.life=3+Math.random()*2,s.gravity=0):e==="village"||e==="courtyard"?(s.pos.set(o,t.y+.2+Math.random()*2.2,i),s.vel.set((Math.random()-.5)*1.4,1.3+Math.random()*2.1,(Math.random()-.5)*1.4),s.color.setHex(Math.random()>.42?15426348:16569198),s.size=.14+Math.random()*.12,s.life=2+Math.random()*1.8,s.gravity=.2):(s.pos.set(o,t.y+.4+Math.random()*5.2,i),s.vel.set((Math.random()-.5)*.8,.6+Math.random()*.65,(Math.random()-.5)*.8),s.color.setHex(Math.random()>.38?15914139:15250790),s.size=.16+Math.random()*.14,s.life=3.4+Math.random()*2.2,s.gravity=0)}update(t,e,s){for(let h=this.slashes.length-1;h>=0;h--){const r=this.slashes[h];r.age+=t;const p=r.age/r.duration;if(p>=1){this.scene.remove(r.mesh),r.mat.dispose(),this.slashes.splice(h,1);continue}r.mat.uniforms.uProgress.value=p,r.mat.uniforms.uTime.value=r.age,r.mesh.rotation.y+=r.spinSpeed*t,r.mesh.scale.multiplyScalar(1+r.expandRate*t),r.follow&&r.mesh.position.copy(r.follow.position).add(r.offset)}for(let h=this.rings.length-1;h>=0;h--){const r=this.rings[h];r.age+=t;const p=r.age/r.duration;if(p>=1){this.scene.remove(r.mesh),r.mat.dispose(),this.rings.splice(h,1);continue}const u=1-Math.pow(1-p,2.4);r.mesh.scale.setScalar(B.lerp(r.startR,r.endR,u)),r.mat.uniforms.uProgress.value=p}for(let h=this.starbursts.length-1;h>=0;h--){const r=this.starbursts[h];r.age+=t;const p=r.age/r.duration;if(p>=1){this.scene.remove(r.mesh),r.mat.dispose(),this.starbursts.splice(h,1);continue}const u=p<.22?B.lerp(.32,1.08,p/.22):B.lerp(1.08,.72,(p-.22)/.78),d=p<.14?p/.14:Math.pow(1-(p-.14)/.86,1.85);r.mat.uniforms.uScale.value=r.baseScale*u,r.mat.uniforms.uOpacity.value=d}for(let h=this.needles.length-1;h>=0;h--){const r=this.needles[h];r.age+=t;const p=r.age/r.life;if(p>=1){this.scene.remove(r.mesh),r.mat.dispose(),this.needles.splice(h,1);continue}r.vel.y+=r.gravity*t,r.vel.multiplyScalar(Math.pow(.91,t*60)),r.pos.addScaledVector(r.vel,t),r.mesh.position.copy(r.pos);const u=r.vel.length();u>.001&&(this.tmpDir.copy(r.vel).divideScalar(u),r.mat.uniforms.uVelDir.value.copy(this.tmpDir)),r.mat.uniforms.uLength.value=r.length*(1-p*.45),r.mat.uniforms.uWidth.value=r.width*(1-p*.6),r.mat.uniforms.uOpacity.value=(1-p*p)*.92}this.ambientTimer+=t;const o=s==="courtyard"?.036:.052;for(;this.ambientTimer>=o;)this.ambientTimer-=o,this.spawnAmbient(e,s);const i=this.particleGeo.getAttribute("position"),a=this.particleGeo.getAttribute("aColor"),n=this.particleGeo.getAttribute("aSize"),l=this.particleGeo.getAttribute("aAlpha");for(let h=0;h<this.maxParticles;h++){const r=this.particles[h];if(!r.active){l.setX(h,0);continue}if(r.age+=t,r.age>=r.life){r.active=!1,l.setX(h,0);continue}r.vel.y+=r.gravity*t,r.vel.multiplyScalar(Math.pow(r.drag,t*60)),r.pos.addScaledVector(r.vel,t);const p=r.age/r.life,u=r.ambient?Math.sin(p*Math.PI)*.72:1-p*p;i.setXYZ(h,r.pos.x,r.pos.y,r.pos.z),a.setXYZ(h,r.color.r,r.color.g,r.color.b),n.setX(h,r.size*(r.ambient?1:1-p*.45)),l.setX(h,u)}i.needsUpdate=!0,a.needsUpdate=!0,n.needsUpdate=!0,l.needsUpdate=!0}clear(){for(const t of this.slashes)this.scene.remove(t.mesh),t.mat.dispose();this.slashes.length=0;for(const t of this.rings)this.scene.remove(t.mesh),t.mat.dispose();this.rings.length=0;for(const t of this.starbursts)this.scene.remove(t.mesh),t.mat.dispose();this.starbursts.length=0;for(const t of this.needles)this.scene.remove(t.mesh),t.mat.dispose();this.needles.length=0;for(const t of this.particles)t.active=!1}}class Yt{constructor(t,e,s){c(this,"renderer");c(this,"scene");c(this,"camera");c(this,"audio");c(this,"world");c(this,"vfx");c(this,"post");c(this,"combat");c(this,"canvas");c(this,"rafId",0);c(this,"lastTs",0);c(this,"elapsed",0);c(this,"disposed",!1);c(this,"camYaw",0);c(this,"camPitch",.24);c(this,"camLookPos",new S(0,1.4,2));c(this,"camCurPos",new S(0,3.2,10));c(this,"camTargetPos",new S);c(this,"camTargetLook",new S);c(this,"camShoulderLead",0);c(this,"currentFov",54);c(this,"heroWarmLight");c(this,"heroCoolRimLight");c(this,"pointerLocked",!1);c(this,"dragging",!1);c(this,"lastTouchTs",0);c(this,"orbitPointerId",null);c(this,"orbitLastX",0);c(this,"orbitLastY",0);c(this,"keyMove",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1});c(this,"touchMove",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1});c(this,"input",{forward:!1,backward:!1,left:!1,right:!1,sprint:!1,attackQueued:!1,parryDashQueued:!1,parryHeld:!1,abilityQ:!1,abilityE:!1,abilityR:!1,lockToggle:!1,mouseDX:0,mouseDY:0});c(this,"onHudUpdate");c(this,"cleanups",[]);c(this,"loop",t=>{if(this.disposed)return;const e=Math.min(.05,Math.max(.001,(t-this.lastTs)/1e3));this.lastTs=t,this.elapsed+=e,this.combat.phase==="title"?this.combat.updateTitle(e,this.elapsed):(this.combat.phase==="playing"||this.combat.phase==="victory")&&this.combat.update(e,this.elapsed,this.input,this.camYaw,this.camera);const s=this.world.update(e,this.elapsed,this.combat.zone,this.combat.playerPos,this.combat.getCorruptionIntensity());this.post.setAtmosphere(s.bloom,s.gradeTint,s.vignette,s.dawnGlow),this.post.setDramaticGrade(this.combat.kurosawaGrade,this.combat.speedLinesGrade),this.updateHeroLights(e),this.updateCamera(e),this.post.render(e,this.scene,this.camera),this.onHudUpdate(this.buildHudSnapshot()),this.rafId=requestAnimationFrame(this.loop)});this.onHudUpdate=e,this.renderer=new de({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t.clientWidth||window.innerWidth,t.clientHeight||window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ue,this.renderer.toneMapping=pe,this.renderer.toneMappingExposure=1.04,this.canvas=this.renderer.domElement,this.canvas.className="nd-canvas",t.appendChild(this.canvas),this.scene=new me,this.camera=new fe(54,(t.clientWidth||window.innerWidth)/Math.max(1,t.clientHeight||window.innerHeight),.2,480);const o=Ae();this.audio=new ze,this.world=new Ee(this.scene,o,s),this.vfx=new qe(this.scene),this.post=new He(this.renderer,this.scene,this.camera),this.combat=new _e(this.scene,o,this.world,this.vfx,this.audio,this.post,s),this.heroWarmLight=new kt(16757862,3.4,11.5,1.65),this.heroWarmLight.position.set(.4,1.68,13.5),this.scene.add(this.heroWarmLight),this.heroCoolRimLight=new kt(9224924,2,9.5,1.75),this.heroCoolRimLight.position.set(1.9,2.35,10),this.scene.add(this.heroCoolRimLight),this.bindEvents(),this.exposeDebugHandle(),this.handleResize(),this.lastTs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}startRun(t="wisteria_ambush"){this.audio.unlock(),this.combat.resetRun(t),this.combat.phase="playing",this.camYaw=0,this.camPitch=.22,this.snapCameraBehindPlayer(),this.requestLock()}resume(){this.combat.phase==="paused"&&(this.combat.phase="playing",this.requestLock())}admireDawn(){this.combat.phase==="victory"&&(this.combat.phase="playing",this.requestLock())}returnToTitle(){this.releaseLock(),this.combat.resetRun("wisteria_ambush"),this.combat.phase="title"}toggleMute(){this.audio.unlock(),this.audio.setMuted(!this.audio.isMuted())}togglePause(){this.combat.phase==="playing"?(this.combat.phase="paused",this.releaseLock()):this.combat.phase==="paused"&&this.resume()}isCoarseTouch(){var t;return((t=window.matchMedia)==null?void 0:t.call(window,"(pointer: coarse), (hover: none)").matches)||(navigator.maxTouchPoints??0)>0||performance.now()-this.lastTouchTs<5e3}syncMoveInput(){this.input.forward=this.keyMove.forward||this.touchMove.forward,this.input.backward=this.keyMove.backward||this.touchMove.backward,this.input.left=this.keyMove.left||this.touchMove.left,this.input.right=this.keyMove.right||this.touchMove.right,this.input.sprint=this.keyMove.sprint||this.touchMove.sprint}getBaseFov(){var o;const t=this.camera.aspect||1,s=((o=this.combat)==null?void 0:o.phase)==="title"?54:56;return t>=1?s:54+B.clamp((1-t)*34,0,20)}unlockAudio(){this.audio.unlock()}setTouchMove(t,e,s){this.lastTouchTs=performance.now();const o=.2;this.touchMove.left=t<-o,this.touchMove.right=t>o,this.touchMove.forward=e<-o,this.touchMove.backward=e>o,this.touchMove.sprint=s,this.syncMoveInput()}triggerAttack(){this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&(this.input.attackQueued=!0)}setParryDash(t){this.lastTouchTs=performance.now(),this.audio.unlock(),t&&this.combat.phase==="playing"?(this.input.parryDashQueued=!0,this.input.parryHeld=!0):this.input.parryHeld=!1}triggerAbility(t){this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&(t==="Q"?this.input.abilityQ=!0:t==="E"?this.input.abilityE=!0:t==="R"&&(this.input.abilityR=!0))}toggleLockOn(){this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&(this.input.lockToggle=!0)}requestLock(){var t,e;if(!this.isCoarseTouch())try{const s=(e=(t=this.canvas).requestPointerLock)==null?void 0:e.call(t);s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}releaseLock(){var t;try{document.pointerLockElement===this.canvas&&((t=document.exitPointerLock)==null||t.call(document))}catch{}}snapCameraBehindPlayer(){const t=this.combat.playerPos;this.camShoulderLead=0,this.camCurPos.set(t.x+.24,t.y+2.65,t.z+5.45),this.camLookPos.set(t.x+.12,t.y+1.44,t.z-2),this.camera.position.copy(this.camCurPos),this.camera.lookAt(this.camLookPos)}bindEvents(){var w;const t=v=>{if(!(v.repeat&&["Space","KeyQ","KeyE","KeyR","Tab","KeyF","KeyP","Escape","KeyM"].includes(v.code))){if(v.code==="KeyM"){this.toggleMute();return}if(v.code==="KeyP"||v.code==="Escape"&&this.combat.phase==="playing"&&!this.pointerLocked){this.togglePause();return}if(this.combat.phase==="playing")switch(this.audio.unlock(),v.code){case"KeyW":case"ArrowUp":this.keyMove.forward=!0,this.syncMoveInput();break;case"KeyS":case"ArrowDown":this.keyMove.backward=!0,this.syncMoveInput();break;case"KeyA":case"ArrowLeft":this.keyMove.left=!0,this.syncMoveInput();break;case"KeyD":case"ArrowRight":this.keyMove.right=!0,this.syncMoveInput();break;case"ShiftLeft":case"ShiftRight":this.keyMove.sprint=!0,this.syncMoveInput();break;case"KeyJ":this.input.attackQueued=!0;break;case"Space":case"KeyK":v.preventDefault(),this.input.parryDashQueued=!0;break;case"KeyQ":this.input.abilityQ=!0;break;case"KeyE":this.input.abilityE=!0;break;case"KeyR":this.input.abilityR=!0;break;case"Tab":case"KeyF":v.preventDefault(),this.input.lockToggle=!0;break}}},e=v=>{switch(v.code){case"KeyW":case"ArrowUp":this.keyMove.forward=!1,this.syncMoveInput();break;case"KeyS":case"ArrowDown":this.keyMove.backward=!1,this.syncMoveInput();break;case"KeyA":case"ArrowLeft":this.keyMove.left=!1,this.syncMoveInput();break;case"KeyD":case"ArrowRight":this.keyMove.right=!1,this.syncMoveInput();break;case"ShiftLeft":case"ShiftRight":this.keyMove.sprint=!1,this.syncMoveInput();break}},s=v=>{performance.now()-this.lastTouchTs<600||this.combat.phase==="playing"&&v.target===this.canvas&&(this.audio.unlock(),this.pointerLocked||this.requestLock(),v.button===0?(this.input.attackQueued=!0,this.dragging=!0):v.button===2?(this.input.parryDashQueued=!0,this.input.parryHeld=!0):v.button===1&&(v.preventDefault(),this.input.lockToggle=!0))},o=v=>{performance.now()-this.lastTouchTs<600||(v.button===0&&(this.dragging=!1),v.button===2&&(this.input.parryHeld=!1))},i=v=>{performance.now()-this.lastTouchTs<600||this.combat.phase==="playing"&&(this.pointerLocked||this.dragging)&&(this.input.mouseDX+=v.movementX,this.input.mouseDY+=v.movementY)},a=v=>{if(v.pointerType==="touch"&&(this.lastTouchTs=performance.now(),this.audio.unlock(),this.combat.phase==="playing"&&this.orbitPointerId===null)){this.orbitPointerId=v.pointerId,this.orbitLastX=v.clientX,this.orbitLastY=v.clientY;try{this.canvas.setPointerCapture(v.pointerId)}catch{}}},n=v=>{if(v.pointerType!=="touch"||v.pointerId!==this.orbitPointerId||this.combat.phase!=="playing")return;const k=v.clientX-this.orbitLastX,P=v.clientY-this.orbitLastY;this.orbitLastX=v.clientX,this.orbitLastY=v.clientY,this.input.mouseDX+=k*1.45,this.input.mouseDY+=P*1.15},l=v=>{if(v.pointerId===this.orbitPointerId){this.orbitPointerId=null;try{this.canvas.hasPointerCapture(v.pointerId)&&this.canvas.releasePointerCapture(v.pointerId)}catch{}}},h=()=>{this.lastTouchTs=performance.now(),this.audio.unlock()},r=v=>{v.target===this.canvas&&v.preventDefault()},p=()=>{this.pointerLocked=document.pointerLockElement===this.canvas};let u=0;const d=()=>this.handleResize(),f=()=>{this.handleResize(),window.clearTimeout(u),u=window.setTimeout(()=>this.handleResize(),120)};window.addEventListener("keydown",t),window.addEventListener("keyup",e),window.addEventListener("mousedown",s),window.addEventListener("mouseup",o),window.addEventListener("mousemove",i),this.canvas.addEventListener("pointerdown",a),this.canvas.addEventListener("pointermove",n),this.canvas.addEventListener("pointerup",l),this.canvas.addEventListener("pointercancel",l),this.canvas.addEventListener("lostpointercapture",l),window.addEventListener("touchstart",h,{passive:!0}),window.addEventListener("contextmenu",r),document.addEventListener("pointerlockchange",p),window.addEventListener("resize",d),window.addEventListener("orientationchange",f),(w=window.visualViewport)==null||w.addEventListener("resize",d),this.cleanups.push(()=>{var v;window.clearTimeout(u),window.removeEventListener("keydown",t),window.removeEventListener("keyup",e),window.removeEventListener("mousedown",s),window.removeEventListener("mouseup",o),window.removeEventListener("mousemove",i),this.canvas.removeEventListener("pointerdown",a),this.canvas.removeEventListener("pointermove",n),this.canvas.removeEventListener("pointerup",l),this.canvas.removeEventListener("pointercancel",l),this.canvas.removeEventListener("lostpointercapture",l),window.removeEventListener("touchstart",h),window.removeEventListener("contextmenu",r),document.removeEventListener("pointerlockchange",p),window.removeEventListener("resize",d),window.removeEventListener("orientationchange",f),(v=window.visualViewport)==null||v.removeEventListener("resize",d)})}handleResize(){var i,a;const t=this.canvas.parentElement,e=Math.max(1,(t==null?void 0:t.clientWidth)||((i=window.visualViewport)==null?void 0:i.width)||window.innerWidth),s=Math.max(1,(t==null?void 0:t.clientHeight)||((a=window.visualViewport)==null?void 0:a.height)||window.innerHeight),o=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=e/s,this.currentFov=this.getBaseFov()+this.combat.fovKick,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(e,s),this.post.resize(e,s,o),this.vfx.resize(s,o)}updateHeroLights(t){const e=this.combat.playerPos,s=1-Math.exp(-8*t),o=Math.sin(this.elapsed*4.7)*.16+Math.sin(this.elapsed*9.3+1.1)*.08;if(this.combat.phase==="title"){this.heroWarmLight.color.setHex(16757862),this.heroWarmLight.position.set(e.x+.42,e.y+1.68,e.z+2.38),this.heroWarmLight.intensity+=(3.55+o-this.heroWarmLight.intensity)*s,this.heroCoolRimLight.color.setHex(9159388),this.heroCoolRimLight.position.set(e.x+1.95,e.y+2.35,e.z-1.15),this.heroCoolRimLight.intensity+=(2.05-this.heroCoolRimLight.intensity)*s;return}if(this.combat.stage==="dawn_complete"){this.heroWarmLight.color.setHex(16769188),this.heroWarmLight.position.set(e.x+.75,e.y+1.85,e.z+2.25),this.heroWarmLight.intensity+=(2.5-this.heroWarmLight.intensity)*s,this.heroCoolRimLight.color.setHex(16763261),this.heroCoolRimLight.position.set(e.x-1.2,e.y+2.2,e.z-1.5),this.heroCoolRimLight.intensity+=(1.35-this.heroCoolRimLight.intensity)*s;return}const i=Math.cos(this.camYaw),a=-Math.sin(this.camYaw),n=Math.sin(this.camYaw),l=Math.cos(this.camYaw);this.heroWarmLight.color.setHex(16758896),this.heroWarmLight.position.set(e.x+i*.95+n*1.35,e.y+1.55,e.z+a*.95+l*1.35);const h=this.combat.kurosawaGrade*.55;this.heroWarmLight.intensity+=(1.28+o*.25+h-this.heroWarmLight.intensity)*s,this.heroCoolRimLight.color.setHex(8961494),this.heroCoolRimLight.position.set(e.x-i*1.1-n*1.2,e.y+2.25,e.z-a*1.1-l*1.2),this.heroCoolRimLight.intensity+=(.76-this.heroCoolRimLight.intensity)*s}updateCamera(t){const e=this.combat.playerPos,s=this.camera.aspect<1;if(this.combat.phase==="title"){const G=this.getBaseFov();Math.abs(G-this.currentFov)>.02&&(this.currentFov+=(G-this.currentFov)*Math.min(1,t*8),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const W=Math.sin(this.elapsed*.3)*(s?.12:.22),I=Math.sin(this.elapsed*.52)*.035;s?(this.camera.position.set(e.x+.58+W,e.y+1.44+I,e.z+4.65),this.camera.lookAt(e.x+.56,e.y+1,e.z-.65)):(this.camera.position.set(e.x-.8+W,e.y+1.44+I,e.z+4.5),this.camera.lookAt(e.x-.76+W*.14,e.y+1.24,e.z-1.15));return}if(this.combat.stage==="dawn_complete"&&this.combat.phase==="victory"){const G=Math.sin(this.elapsed*.28)*.16,W=s?1.5:0;this.camera.position.set(e.x+(s?.65:1.55)+Math.sin(G)*.85,e.y+1.55,e.z+3.85+W),this.camera.lookAt(e.x+(s?0:.25),e.y+1.25,e.z-6);return}(this.input.mouseDX!==0||this.input.mouseDY!==0)&&(this.camYaw-=this.input.mouseDX*.0026,this.camPitch=B.clamp(this.camPitch+this.input.mouseDY*.0021,-.05,.72),this.input.mouseDX=0,this.input.mouseDY=0);const o=this.combat.getLockedTarget(),i=this.combat.isUltimateActive(),a=s?B.clamp((1-this.camera.aspect)*3,0,1.8):0,n=i?-.78:0;let l=Math.max(4.1,5.35+a+n),h=e.y+(i?1.38:1.46),r=e.x,p=e.z;const u=(this.input.right?1:0)-(this.input.left?1:0),d=o?.78:(s?0:.24)+u*.38;if(this.camShoulderLead+=(d-this.camShoulderLead)*(1-Math.exp(-5.2*t)),o){const G=o.pos.x-e.x,W=o.pos.z-e.z;let L=Math.atan2(-G,-W)-this.camYaw;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;this.camYaw+=L*Math.min(1,t*6.5);const z=i?.11:o.isBoss?.14:.19;this.camPitch=B.lerp(this.camPitch,z,Math.min(1,t*4.2)),l=Math.max(4.4,(o.isBoss?7.05:5.7)+a+n),r=B.lerp(e.x,o.pos.x,.42),p=B.lerp(e.z,o.pos.z,.42),h=B.lerp(e.y+1.42,o.pos.y+o.heightOffset,.44)}const f=i&&!o?Math.max(.06,this.camPitch-.06):this.camPitch,w=Math.cos(f)*l,v=Math.cos(this.camYaw),k=-Math.sin(this.camYaw),P=e.x+Math.sin(this.camYaw)*w+v*this.camShoulderLead,A=e.z+Math.cos(this.camYaw)*w+k*this.camShoulderLead;o||(r+=v*this.camShoulderLead*.42,p+=k*this.camShoulderLead*.42);const b=R(P,A),m=Math.max(b+1.15,e.y+(i?1.34:1.52)+Math.sin(f)*l),g=1-Math.exp(-8.5*t),M=1-Math.exp(-10.8*t);this.camTargetPos.set(P,m,A),this.camTargetLook.set(r,h,p),this.camCurPos.lerp(this.camTargetPos,g),this.camLookPos.lerp(this.camTargetLook,M);const T=this.getBaseFov()+this.combat.fovKick;Math.abs(T-this.currentFov)>.02&&(this.currentFov+=(T-this.currentFov)*Math.min(1,t*11),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const D=this.combat.cameraShake,_=D>.01?(Math.random()-.5)*D*.55:0,H=D>.01?(Math.random()-.5)*D*.45:0;this.camera.position.set(this.camCurPos.x+_,this.camCurPos.y+H,this.camCurPos.z),this.camera.lookAt(this.camLookPos)}buildHudSnapshot(){const t=this.combat.getObjectiveHud(),e=this.combat.getLockedTarget();let s={visible:!1,x:50,y:50,isBoss:!1,hpRatio:1};if(e&&this.combat.phase==="playing"){const o=new S(e.pos.x,e.pos.y+e.heightOffset,e.pos.z);o.project(this.camera),o.z<1&&(s={visible:!0,x:(o.x*.5+.5)*100,y:(-o.y*.5+.5)*100,isBoss:e.isBoss,hpRatio:Math.max(0,e.hp/Math.max(1,e.maxHp))})}return{phase:this.combat.phase,zone:this.combat.zone,stage:this.combat.stage,hp:this.combat.hp,maxHp:this.combat.maxHp,delayedHp:this.combat.delayedHp,stamina:this.combat.stamina,maxStamina:this.combat.maxStamina,comboCount:this.combat.comboCount,comboTimer:this.combat.comboTimer,parryFlash:this.combat.parryFlash,parrying:this.input.parryHeld,muted:this.audio.isMuted(),objectiveTitle:t.title,objectiveSub:t.sub,objectiveDone:t.done,boss:this.combat.getBossHudState(),abilities:this.combat.getAbilityHudStates(),subtitle:this.combat.subtitle,lockOn:s,callouts:this.combat.callouts,stats:{...this.combat.stats},pointerLocked:this.pointerLocked}}exposeDebugHandle(){window.__nd={start:(t="wisteria_ambush")=>this.startRun(t),jump:t=>this.startRun(t),state:()=>this.combat.getDebugSummary(),slash:()=>{this.input.attackQueued=!0},parry:()=>{this.input.parryDashQueued=!0},ability:t=>{t==="Q"&&(this.input.abilityQ=!0),t==="E"&&(this.input.abilityE=!0),t==="R"&&(this.input.abilityR=!0)},damageBoss:t=>this.combat.debugDamageBossOrCocoon(t),triggerKurosawa:(t=.88,e=1.32)=>{this.combat.triggerKurosawa(t,e),this.post.setDramaticGrade(this.combat.kurosawaGrade,this.combat.speedLinesGrade)},setDramaticGrade:(t,e=null)=>{this.combat.setDramaticOverride(t,e),this.post.setDramaticGrade(this.combat.kurosawaGrade,this.combat.speedLinesGrade)},setCamera:(t,e,s,o,i,a)=>{this.camera.position.set(t,e,s),this.camera.lookAt(o,i,a),this.post.render(.016,this.scene,this.camera)}}}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.releaseLock();for(const t of this.cleanups)t();this.scene.remove(this.heroWarmLight,this.heroCoolRimLight),this.heroWarmLight.dispose(),this.heroCoolRimLight.dispose(),this.post.dispose(),this.renderer.dispose(),this.canvas.remove()}}const $e='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 5.5a12.5 12.5 0 1 1-11 6.6"/><path d="M7 12.1c3.4-1.3 7-.2 9 2.3 2.3 2.9 6.1 4 10.1 1.4"/><path d="M13 8.8l4.1-3.3-1.4 4.8"/></svg>',Qe='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 4.5c2.9 4.8 8.8 7.3 8.8 14.6a8.8 8.8 0 1 1-17.6 0c0-4.6 3.1-7.9 5.3-10.6 0 3 2.1 4.4 3.5 3.3.7-1.7 0-4.4 0-7.3z"/><path d="M18 17.5c1.7 2.2 3 3.9 3 6.1a3 3 0 0 1-6 0c0-2.2 1.3-3.9 3-6.1z"/></svg>',Je='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="18" cy="18" r="6.8"/><path d="M18 3.5v4.8M18 27.7v4.8M3.5 18h4.8M27.7 18h4.8M7.7 7.7l3.4 3.4M24.9 24.9l3.4 3.4M28.3 7.7l-3.4 3.4M11.1 24.9l-3.4 3.4"/></svg>',Zt='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 22.5L21 7l2-2-1.8 4.4L9.2 21.4"/><path d="M7.5 15.8l4.7 4.7"/></svg>',Kt='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3.5l7.8 3.6v6.2c0 4.8-3.3 8.8-7.8 10.6-4.5-1.8-7.8-5.8-7.8-10.6V7.1L14 3.5z"/><path d="M10.8 13.8l2.2 2.2 4.3-4.6"/></svg>',jt='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M14 4.2l9.8 9.8-9.8 9.8L4.2 14 14 4.2z"/><circle cx="14" cy="14" r="2.2" fill="currentColor" stroke="none"/></svg>',ts={wisteria:"Wisteria Sanctuary",forest:"Misty Cedar Ravine",village:"Ruined Shrine Village",courtyard:"Moonlit Shrine Courtyard",dawn:"Golden Dawn · Mt. Kurotsuki"};function es(C){const t=Math.max(0,Math.floor(C)),e=Math.floor(t/60),s=t%60;return`${e}:${s.toString().padStart(2,"0")}`}class ss{constructor(t,e){c(this,"root");c(this,"hudLayer");c(this,"hpFill");c(this,"hpDelay");c(this,"hpText");c(this,"stamFill");c(this,"stamText");c(this,"comboWrap");c(this,"comboNum");c(this,"bossWrap");c(this,"bossTitle");c(this,"bossSub");c(this,"bossFill");c(this,"bossDelay");c(this,"bossPhaseNotch");c(this,"objWrap");c(this,"objTitle");c(this,"objSub");c(this,"objCheck");c(this,"zonePill");c(this,"zoneText");c(this,"muteBtn");c(this,"parrySlot");c(this,"lockSlot");c(this,"abilityEls",[]);c(this,"subWrap");c(this,"subSpeaker");c(this,"subText");c(this,"lockReticle");c(this,"lockHpFill");c(this,"calloutLayer");c(this,"pointerHint");c(this,"titleOverlay");c(this,"pauseOverlay");c(this,"endOverlay");c(this,"endChip");c(this,"endTitle");c(this,"endSub");c(this,"endStats");c(this,"admireBtn");c(this,"lastPhase","");c(this,"lastSubKey","");c(this,"hadCallouts",!1);c(this,"cleanups",[]);c(this,"resetTouchState",()=>{});c(this,"lockBtn");this.cb=e,this.root=document.createElement("div"),this.root.className="nd-ui",this.hudLayer=document.createElement("div"),this.hudLayer.className="nd-hud",this.hudLayer.innerHTML=`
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
            <div class="nd-ab-icon">${Zt}</div>
          </div>
          <span class="nd-ab-key">LMB</span>
        </div>

        <div class="nd-dslot nd-dslot-desktop nd-dslot-parry" aria-hidden="true">
          <span class="nd-ab-name">PARRY</span>
          <div class="nd-diamond">
            <div class="nd-ab-icon">${Kt}</div>
          </div>
          <span class="nd-ab-key">RMB·SPC</span>
        </div>

        <div class="nd-dslot nd-ab nd-ab-water" data-idx="0" data-key="Q" role="button" aria-label="Water Wheel (Q)">
          <span class="nd-ab-name">WATER WHEEL</span>
          <div class="nd-diamond">
            <div class="nd-ab-cd-mask"><div class="nd-ab-cd"></div></div>
            <div class="nd-ab-icon">${$e}</div>
            <span class="nd-ab-cd-text"></span>
          </div>
          <span class="nd-ab-key">Q</span>
        </div>

        <div class="nd-dslot nd-ab nd-ab-sun" data-idx="1" data-key="E" role="button" aria-label="Hinokami (E)">
          <span class="nd-ab-name">HINOKAMI</span>
          <div class="nd-diamond">
            <div class="nd-ab-cd-mask"><div class="nd-ab-cd"></div></div>
            <div class="nd-ab-icon">${Qe}</div>
            <span class="nd-ab-cd-text"></span>
          </div>
          <span class="nd-ab-key">E</span>
        </div>

        <div class="nd-dslot nd-ab nd-ab-surge" data-idx="2" data-key="R" role="button" aria-label="Sun Halo (R)">
          <span class="nd-ab-name">SUN HALO</span>
          <div class="nd-diamond">
            <div class="nd-ab-cd-mask"><div class="nd-ab-cd"></div></div>
            <div class="nd-ab-icon">${Je}</div>
            <span class="nd-ab-cd-text"></span>
          </div>
          <span class="nd-ab-key">R</span>
        </div>

        <div class="nd-dslot nd-dslot-desktop nd-dslot-lock" aria-hidden="true">
          <span class="nd-ab-name">LOCK</span>
          <div class="nd-diamond">
            <div class="nd-ab-icon">${jt}</div>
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
          <span class="nd-tbtn-icon">${jt}</span>
          <span class="nd-tbtn-lbl">LOCK</span>
        </button>
        <button type="button" class="nd-tbtn nd-tbtn-parry" aria-label="Parry and Dash">
          <span class="nd-tbtn-icon">${Kt}</span>
          <span class="nd-tbtn-lbl">PARRY</span>
        </button>
        <button type="button" class="nd-tbtn nd-tbtn-atk" aria-label="Sword Attack">
          <span class="nd-tbtn-icon">${Zt}</span>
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
    `,this.root.append(this.hudLayer,this.titleOverlay,this.pauseOverlay,this.endOverlay),t.appendChild(this.root);const s=i=>this.root.querySelector(i);this.hpFill=s(".nd-hp-fill"),this.hpDelay=s(".nd-hp-delay"),this.hpText=s(".nd-hp-text"),this.stamFill=s(".nd-stam-fill"),this.stamText=s(".nd-stam-text"),this.comboWrap=s(".nd-combo-badge"),this.comboNum=s(".nd-combo-num"),this.bossWrap=s(".nd-boss-wrap"),this.bossTitle=s(".nd-boss-title"),this.bossSub=s(".nd-boss-sub"),this.bossFill=s(".nd-boss-fill"),this.bossDelay=s(".nd-boss-delay"),this.bossPhaseNotch=s(".nd-boss-notch"),this.objWrap=s(".nd-obj-card"),this.objTitle=s(".nd-obj-title"),this.objSub=s(".nd-obj-sub"),this.objCheck=s(".nd-obj-check"),this.zonePill=s(".nd-zone-pill"),this.zoneText=s(".nd-zone-text"),this.muteBtn=s(".nd-mute-btn"),this.parrySlot=s(".nd-dslot-parry"),this.lockSlot=s(".nd-dslot-lock"),this.subWrap=s(".nd-subtitle-wrap"),this.subSpeaker=s(".nd-sub-speaker"),this.subText=s(".nd-sub-text"),this.lockReticle=s(".nd-lock-reticle"),this.lockHpFill=s(".nd-lock-hp-fill"),this.calloutLayer=s(".nd-callout-layer"),this.pointerHint=s(".nd-pointer-hint"),this.endChip=s(".nd-end-chip"),this.endTitle=s(".nd-end-title"),this.endSub=s(".nd-end-sub"),this.endStats=s(".nd-end-stats"),this.admireBtn=s(".nd-admire-btn"),this.root.querySelectorAll(".nd-ab").forEach(i=>{this.abilityEls.push({wrap:i,cdOverlay:i.querySelector(".nd-ab-cd"),cdText:i.querySelector(".nd-ab-cd-text")})}),this.titleOverlay.querySelectorAll("[data-start]").forEach(i=>{i.addEventListener("click",()=>{this.cb.onStart(i.dataset.start||"wisteria_ambush")})}),this.muteBtn.addEventListener("click",()=>this.cb.onMute()),s(".nd-pause-btn").addEventListener("click",()=>this.cb.onPause()),s(".nd-resume-btn").addEventListener("click",()=>this.cb.onResume()),s(".nd-restart-btn").addEventListener("click",()=>this.cb.onStart("wisteria_ambush")),s(".nd-title-btn").addEventListener("click",()=>this.cb.onTitle()),s(".nd-playagain-btn").addEventListener("click",()=>this.cb.onStart("wisteria_ambush")),this.admireBtn.addEventListener("click",()=>this.cb.onAdmireDawn()),s(".nd-endtitle-btn").addEventListener("click",()=>this.cb.onTitle());const o=i=>{if(i.code!=="Enter"||i.repeat||this.lastPhase!=="title")return;const a=document.activeElement;a instanceof HTMLButtonElement&&this.titleOverlay.contains(a)||(i.preventDefault(),this.cb.onStart("wisteria_ambush"))};window.addEventListener("keydown",o),this.cleanups.push(()=>window.removeEventListener("keydown",o)),this.lockBtn=s(".nd-tbtn-lock"),this.setupTouchControls()}setupTouchControls(){var P,A;const t=(P=window.matchMedia)==null?void 0:P.call(window,"(pointer: coarse), (hover: none)"),e=()=>{(!!(t!=null&&t.matches)||(navigator.maxTouchPoints??0)>0)&&this.root.classList.add("nd-touch")};e(),(A=t==null?void 0:t.addEventListener)==null||A.call(t,"change",e);const s=b=>{var m,g;b.pointerType==="touch"&&(this.root.classList.add("nd-touch"),(g=(m=this.cb).onUnlockAudio)==null||g.call(m))};window.addEventListener("pointerdown",s,{passive:!0}),this.cleanups.push(()=>{var b;(b=t==null?void 0:t.removeEventListener)==null||b.call(t,"change",e),window.removeEventListener("pointerdown",s)});const o=this.root.querySelector(".nd-joy-zone"),i=this.root.querySelector(".nd-joy-base"),a=this.root.querySelector(".nd-joy-knob");let n=null,l=0,h=0;const r=()=>{var b,m;n=null,o.classList.remove("active","sprinting"),a.style.transform="translate(-50%, -50%)",(m=(b=this.cb).onTouchMove)==null||m.call(b,0,0,!1)},p=(b,m)=>{var F,U;const g=Math.max(28,(i.clientWidth||104)*.42),M=b-l,T=m-h,D=Math.hypot(M,T),_=Math.min(D,g),H=D>.001?Math.atan2(T,M):0,G=Math.cos(H)*_,W=Math.sin(H)*_;a.style.transform=`translate(calc(-50% + ${G.toFixed(1)}px), calc(-50% + ${W.toFixed(1)}px))`;const I=G/g,L=W/g,z=D>=g*.82;o.classList.toggle("sprinting",z),(U=(F=this.cb).onTouchMove)==null||U.call(F,I,L,z)};o.addEventListener("pointerdown",b=>{var g,M;if(n!==null)return;b.preventDefault(),b.stopPropagation(),(M=(g=this.cb).onUnlockAudio)==null||M.call(g),n=b.pointerId;const m=i.getBoundingClientRect();l=m.left+m.width*.5,h=m.top+m.height*.5,o.classList.add("active");try{o.setPointerCapture(b.pointerId)}catch{}p(b.clientX,b.clientY)}),o.addEventListener("pointermove",b=>{b.pointerId===n&&(b.preventDefault(),p(b.clientX,b.clientY))});const u=b=>{if(b.pointerId===n){try{o.hasPointerCapture(b.pointerId)&&o.releasePointerCapture(b.pointerId)}catch{}r()}};o.addEventListener("pointerup",u),o.addEventListener("pointercancel",u),o.addEventListener("lostpointercapture",u);const d=this.root.querySelector(".nd-tbtn-atk"),f=this.root.querySelector(".nd-tbtn-parry");let w=null;const v=(b,m)=>{let g=null;b.addEventListener("pointerdown",T=>{T.preventDefault(),T.stopPropagation(),g=T.pointerId,b.classList.add("pressed");try{b.setPointerCapture(T.pointerId)}catch{}m()});const M=T=>{if(!(g!==null&&T.pointerId!==g)){g=null,b.classList.remove("pressed");try{b.hasPointerCapture(T.pointerId)&&b.releasePointerCapture(T.pointerId)}catch{}}};b.addEventListener("pointerup",M),b.addEventListener("pointercancel",M),b.addEventListener("lostpointercapture",M)};v(d,()=>{var b,m;return(m=(b=this.cb).onAttack)==null?void 0:m.call(b)}),v(this.lockBtn,()=>{var b,m;return(m=(b=this.cb).onLockOn)==null?void 0:m.call(b)}),f.addEventListener("pointerdown",b=>{var m,g;b.preventDefault(),b.stopPropagation(),w=b.pointerId,f.classList.add("pressed");try{f.setPointerCapture(b.pointerId)}catch{}(g=(m=this.cb).onParryDash)==null||g.call(m,!0)});const k=b=>{var m,g;if(!(w!==null&&b.pointerId!==w)){w=null,f.classList.remove("pressed");try{f.hasPointerCapture(b.pointerId)&&f.releasePointerCapture(b.pointerId)}catch{}(g=(m=this.cb).onParryDash)==null||g.call(m,!1)}};f.addEventListener("pointerup",k),f.addEventListener("pointercancel",k),f.addEventListener("lostpointercapture",k),this.abilityEls.forEach(({wrap:b})=>{const m=b.dataset.key;m&&v(b,()=>{var g,M;return(M=(g=this.cb).onAbility)==null?void 0:M.call(g,m)})}),this.resetTouchState=()=>{var b,m;r(),w!==null&&(w=null,f.classList.remove("pressed"),(m=(b=this.cb).onParryDash)==null||m.call(b,!1))}}clearSubtitle(){this.subWrap.classList.remove("visible"),this.lastSubKey!==""&&(this.lastSubKey="",this.subSpeaker.textContent="",this.subText.textContent="")}update(t){const e=t.phase==="playing"||t.phase==="paused";if(this.hudLayer.classList.toggle("visible",e),this.titleOverlay.classList.toggle("visible",t.phase==="title"),this.pauseOverlay.classList.toggle("visible",t.phase==="paused"),this.endOverlay.classList.toggle("visible",t.phase==="victory"||t.phase==="defeat"),t.phase!==this.lastPhase&&(this.lastPhase==="playing"&&t.phase!=="playing"&&this.resetTouchState(),this.lastPhase=t.phase,t.phase==="victory"||t.phase==="defeat"?(this.clearSubtitle(),this.populateEndScreen(t)):t.phase==="title"&&this.clearSubtitle()),!e)return;const s=Math.max(0,Math.min(100,t.hp/t.maxHp*100)),o=Math.max(s,Math.min(100,t.delayedHp/t.maxHp*100)),i=Math.max(0,Math.min(100,t.stamina/t.maxStamina*100));this.hpFill.style.width=`${s.toFixed(1)}%`,this.hpDelay.style.width=`${o.toFixed(1)}%`,this.hpText.textContent=`${Math.ceil(t.hp)}`,this.stamFill.style.width=`${i.toFixed(1)}%`,this.stamText.textContent=`${Math.ceil(t.stamina)}`;const a=t.parrying||t.parryFlash>.15;if(this.stamFill.classList.toggle("parry-flash",t.parryFlash>.15),this.parrySlot.classList.toggle("active",a),this.comboWrap.classList.toggle("active",t.comboCount>=2),this.comboNum.textContent=`${t.comboCount}`,this.zoneText.textContent=ts[t.zone],this.zonePill.dataset.zone=t.zone,this.muteBtn.textContent=t.muted?"SFX OFF":"SFX ON",this.muteBtn.classList.toggle("muted",t.muted),this.objTitle.textContent=t.objectiveTitle,this.objSub.textContent=t.objectiveSub,this.objWrap.classList.toggle("done",t.objectiveDone),this.objCheck.textContent=t.objectiveDone?"✓":"",this.pointerHint.classList.toggle("hidden",t.pointerLocked),this.bossWrap.classList.toggle("visible",t.boss.visible),t.boss.visible){this.bossWrap.classList.toggle("cocoon",t.boss.isCocoon),this.bossWrap.classList.toggle("regen",t.boss.regenerating),this.bossTitle.textContent=t.boss.title,this.bossSub.textContent=t.boss.subtitle;const h=Math.max(0,Math.min(100,t.boss.hp/t.boss.maxHp*100)),r=Math.max(h,Math.min(100,t.boss.delayedHp/t.boss.maxHp*100));this.bossFill.style.width=`${h.toFixed(1)}%`,this.bossDelay.style.width=`${r.toFixed(1)}%`,this.bossPhaseNotch.style.display=t.boss.isCocoon?"none":"block"}t.abilities.forEach((h,r)=>{const p=this.abilityEls[r];if(!p)return;p.wrap.classList.toggle("ready",h.ready),p.wrap.classList.toggle("on-cd",h.cooldown>0);const u=h.cooldown>0?Math.min(1,h.cooldown/h.maxCooldown):0;p.cdOverlay.style.height=`${(u*100).toFixed(1)}%`,p.cdText.textContent=h.cooldown>0?h.cooldown.toFixed(1):""});const n=t.phase==="playing"&&t.subtitle?t.subtitle.text.trim():"",l=n.length>0&&t.subtitle!==null;if(this.subWrap.classList.toggle("visible",l),l&&t.subtitle){const h=`${t.subtitle.speaker}|${t.subtitle.name}|${n}`;h!==this.lastSubKey&&(this.lastSubKey=h,this.subWrap.dataset.speaker=t.subtitle.speaker,this.subSpeaker.textContent=t.subtitle.speaker==="crow"?"CROW":t.subtitle.name,this.subText.textContent=n)}this.lockReticle.classList.toggle("visible",t.lockOn.visible),this.lockBtn.classList.toggle("locked",t.lockOn.visible),this.lockSlot.classList.toggle("locked",t.lockOn.visible),this.lockSlot.classList.toggle("boss",t.lockOn.visible&&t.lockOn.isBoss),t.lockOn.visible&&(this.lockReticle.style.left=`${t.lockOn.x.toFixed(2)}%`,this.lockReticle.style.top=`${t.lockOn.y.toFixed(2)}%`,this.lockReticle.classList.toggle("boss",t.lockOn.isBoss),this.lockHpFill.style.width=`${(t.lockOn.hpRatio*100).toFixed(1)}%`),t.callouts.length>0?(this.hadCallouts=!0,this.calloutLayer.innerHTML=t.callouts.map(h=>{const r=h.age*7,p=Math.max(0,1-h.age/.95);return`<div class="nd-callout nd-c-${h.kind}" style="left:${h.x.toFixed(1)}%;top:${(h.y-r).toFixed(1)}%;opacity:${p.toFixed(2)}">${h.text}</div>`}).join("")):this.hadCallouts&&(this.hadCallouts=!1,this.calloutLayer.textContent="")}populateEndScreen(t){const e=t.phase==="victory";this.endOverlay.classList.toggle("victory",e),this.endOverlay.classList.toggle("defeat",!e),this.admireBtn.style.display=e?"inline-flex":"none",this.endChip.textContent=e?"SUNRISE OVER MT. KUROTSUKI":"THE DEMON MOON ENDURES",this.endChip.className=`nd-chip nd-end-chip ${e?"nd-chip-gold":"nd-chip-crimson"}`;const s=e?t.stats.parries>=3&&t.stats.damageTaken<60?"HASHIRA (S)":t.stats.damageTaken<110?"KINOE (A)":"MIZUNOTO (B)":"—";this.endTitle.textContent=e?"DAWN BREAKS":"FALLEN BEFORE SUNRISE",this.endSub.textContent=e?"The Crimson Cocoon is severed and warm golden sunlight pours over the ruined shrine. Tanjiro and Nezuko survive the night.":"Set your heart ablaze and rise again — the Demon Moon still holds the mountain.",this.endStats.innerHTML=`
      <div class="nd-stat"><span>CORPS RANK</span><strong>${s}</strong></div>
      <div class="nd-stat"><span>CLEAR TIME</span><strong>${es(t.stats.elapsed)}</strong></div>
      <div class="nd-stat"><span>DEMONS SLAIN</span><strong>${t.stats.demonsSlain}</strong></div>
      <div class="nd-stat"><span>PARRIES</span><strong>${t.stats.parries}</strong></div>
      <div class="nd-stat"><span>MAX COMBO</span><strong>${t.stats.maxCombo}</strong></div>
    `}dispose(){this.resetTouchState();for(const t of this.cleanups)t();this.root.remove()}}function os(C){let t=null,e=!1;const s=new ss(C,{onStart:o=>t==null?void 0:t.startRun(o),onResume:()=>t==null?void 0:t.resume(),onTitle:()=>t==null?void 0:t.returnToTitle(),onMute:()=>t==null?void 0:t.toggleMute(),onPause:()=>t==null?void 0:t.togglePause(),onAdmireDawn:()=>t==null?void 0:t.admireDawn(),onTouchMove:(o,i,a)=>t==null?void 0:t.setTouchMove(o,i,a),onAttack:()=>t==null?void 0:t.triggerAttack(),onParryDash:o=>t==null?void 0:t.setParryDash(o),onAbility:o=>t==null?void 0:t.triggerAbility(o),onLockOn:()=>t==null?void 0:t.toggleLockOn(),onUnlockAudio:()=>t==null?void 0:t.unlockAudio()});return Qt().then(o=>{e||(t=new Yt(C,i=>s.update(i),o))}).catch(o=>{console.error("Failed to load Forma GLB assets, falling back:",o),!e&&(t=new Yt(C,i=>s.update(i)))}),()=>{e=!0,t==null||t.dispose(),s.dispose()}}const xt=document.getElementById("nd-root");xt&&(xt.textContent="",os(xt));
