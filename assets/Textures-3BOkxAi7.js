import{ap as m,e as _,F as jo,l as Do,N as Xo,S as Zo,ag as Jo,af as Ko,C as z,a6 as Qo,t as Po,a5 as Yo,Z as ot,V as ro}from"./three.module-aT1DfkgG.js";import{N as tt}from"./noise-DQd23P8U.js";import{R as et}from"./rng-Co_vHkpO.js";function C(S,o){const f=document.createElement("canvas");f.width=S,f.height=o;const y=f.getContext("2d");return[f,y]}function x(S,o,f,y,e){return S.wrapS=Do,S.wrapT=Do,S.repeat.set(o,f),S.colorSpace=y?_:Xo,S.anisotropy=Math.min(8,e),S.needsUpdate=!0,S}function at(){const[S,o]=C(256,256);o.clearRect(0,0,256,256);const f=(a,Z,j,D,P)=>{o.strokeStyle="rgba(180, 165, 145, 0.45)",o.lineWidth=P,o.lineCap="round",o.beginPath(),o.moveTo(a,Z),o.lineTo(j,D),o.stroke()};o.save(),o.translate(64,68);const y=o.createRadialGradient(0,-6,6,0,0,56);y.addColorStop(0,"#ffffff"),y.addColorStop(.7,"#ece6de"),y.addColorStop(1,"#cfc5b8"),o.fillStyle=y;const e=[{a:-Math.PI*.5,len:52,w:12},{a:-Math.PI*.2,len:46,w:11},{a:-Math.PI*.8,len:46,w:11},{a:Math.PI*.14,len:32,w:9},{a:Math.PI*.86,len:32,w:9}];for(const a of e)o.save(),o.rotate(a.a),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(a.len*.35,-a.w,a.len*.78,-a.w*.7,a.len,0),o.bezierCurveTo(a.len*.78,a.w*.7,a.len*.35,a.w,0,0),o.fill(),f(4,0,a.len*.82,0,1.5),o.restore();f(0,0,0,26,2.2),o.restore(),o.save(),o.translate(192,64);const c=o.createLinearGradient(0,-52,0,52);c.addColorStop(0,"#ffffff"),c.addColorStop(.55,"#ede7df"),c.addColorStop(1,"#cbc0b4"),o.fillStyle=c,o.beginPath(),o.moveTo(0,-52),o.bezierCurveTo(26,-24,24,24,0,48),o.bezierCurveTo(-24,24,-26,-24,0,-52),o.fill(),f(0,-44,0,54,1.8);for(const a of[-22,-6,10,24])f(0,a,12,a-10,1),f(0,a,-12,a-10,1);o.restore(),o.save(),o.translate(64,192);const A=o.createLinearGradient(0,-54,0,50);A.addColorStop(0,"#ffffff"),A.addColorStop(.6,"#eae3da"),A.addColorStop(1,"#c8bdb0"),o.fillStyle=A,o.beginPath(),o.moveTo(0,-52),o.bezierCurveTo(18,-46,14,-30,28,-26),o.bezierCurveTo(42,-20,20,-4,34,4),o.bezierCurveTo(40,16,16,20,22,32),o.bezierCurveTo(18,42,6,40,0,48),o.bezierCurveTo(-6,40,-18,42,-22,32),o.bezierCurveTo(-16,20,-40,16,-34,4),o.bezierCurveTo(-20,-4,-42,-20,-28,-26),o.bezierCurveTo(-14,-30,-18,-46,0,-52),o.fill(),f(0,-44,0,54,1.8),o.restore(),o.save(),o.translate(192,198),o.fillStyle="#f3eee6";const R=[{a:-Math.PI*.5,len:50,w:13},{a:-Math.PI*.14,len:42,w:11},{a:-Math.PI*.86,len:42,w:11},{a:Math.PI*.25,len:28,w:8},{a:Math.PI*.75,len:28,w:8}];for(const a of R)o.save(),o.rotate(a.a),o.beginPath(),o.moveTo(0,0),o.quadraticCurveTo(a.len*.5,-a.w,a.len,0),o.quadraticCurveTo(a.len*.5,a.w,0,0),o.fill(),f(3,0,a.len*.8,0,1.3),o.restore();o.restore();const $=new m(S);return $.colorSpace=_,$.needsUpdate=!0,$}function rt(S){const o=S.capabilities.getMaxAnisotropy(),f=new et(1942559307),y=new tt(f),e=1024,c=1024,[A,R]=C(e,c),[$,a]=C(e,c),[Z,j]=C(e,c),D=R.createImageData(e,c),P=a.createImageData(e,c),V=j.createImageData(e,c),E=new Float32Array(e*c),Bo=[.16,.37,.63,.84];for(let t=0;t<c;t++){const n=t/c,u=Math.sin(n*Math.PI*2)*1.45,s=Math.cos(n*Math.PI*2)*1.45;for(let d=0;d<e;d++){const h=t*e+d,r=d/e,b=y.fbm(r*46+u*3.8,n*46+s*3.8,2),v=y.fbm(r*110+7.3,n*110-4.1,1),p=b*.65+v*.35,L=y.fbm(r*6.5+1.9,u*.85+s*.85+2.4,3),T=Math.max(0,Math.min(1,.5+L*.72));let k=0;for(const _o of Bo){const Io=Math.abs(r-_o);if(Io<.085){const so=1-Io/.085;k=Math.max(k,so*so*(3-2*so))}}const zo=Math.min(1,Math.min(r,1-r)/.06),Uo=.25+k*.42+T*.18;E[h]=p*.36*(1-Uo*.55);let N=36+p*5.5-k*5.5-T*4.5;N*=.82+zo*.18,N=Math.max(18,Math.min(54,N));const I=h*4;D.data[I]=N*.96,D.data[I+1]=N*.99,D.data[I+2]=N*1.05,D.data[I+3]=255;const Oo=112-k*52-T*24+p*12+(1-zo)*28,no=Math.max(28,Math.min(165,Math.round(Oo)));P.data[I]=no,P.data[I+1]=no,P.data[I+2]=no,P.data[I+3]=255}}R.putImageData(D,0,0),a.putImageData(P,0,0),R.fillStyle="rgba(12, 14, 18, 0.32)",R.fillRect(Math.floor(e*.5)-2,0,4,c),R.fillRect(Math.floor(e*.27)-1,0,2,c),R.fillRect(Math.floor(e*.73)-1,0,2,c);const H=(t,n,u,s,d)=>{R.fillStyle=d,R.fillRect(t,n,u,s),a.fillStyle="rgba(130, 130, 130, 0.52)",a.fillRect(t,n,u,s)};H(Math.floor(e*.036),0,9,c,"rgba(210, 214, 220, 0.88)"),H(Math.floor(e*.964)-9,0,9,c,"rgba(210, 214, 220, 0.88)"),H(Math.floor(e*.491),0,6,c,"rgba(222, 168, 48, 0.86)"),H(Math.floor(e*.503),0,6,c,"rgba(222, 168, 48, 0.86)");for(let t=24;t<c;t+=128)H(Math.floor(e*.27)-3,t,6,54,"rgba(212, 216, 224, 0.82)"),H(Math.floor(e*.73)-3,t,6,54,"rgba(212, 216, 224, 0.82)");const co=.72;for(let t=0;t<c;t++){const n=(t-1+c)%c,u=(t+1)%c;for(let s=0;s<e;s++){const d=(s-1+e)%e,h=(s+1)%e,r=(E[t*e+h]-E[t*e+d])*co,b=(E[u*e+s]-E[n*e+s])*co,v=1/Math.hypot(r,b,1),p=-r*v,L=-b*v,T=1*v,k=(t*e+s)*4;V.data[k]=Math.round((p*.5+.5)*255),V.data[k+1]=Math.round((L*.5+.5)*255),V.data[k+2]=Math.round((T*.5+.5)*255),V.data[k+3]=255}}j.putImageData(V,0,0);const io=x(new m(A),1,1,!0,o),fo=x(new m($),1,1,!1,o),uo=x(new m(Z),1,1,!1,o),g=256,[Go,po]=C(g,g),[Lo,ho]=C(g,g),[Ao,bo]=C(g,g),q=po.createImageData(g,g),U=ho.createImageData(g,g),O=bo.createImageData(g,g),W=8;for(let t=0;t<g;t++)for(let n=0;n<g;n++){const u=Math.floor(n/W),s=Math.floor(t/W),d=n%W/W,h=t%W/W,r=(u+s&3)<2,b=Math.sin(r?d*Math.PI:h*Math.PI),v=r?26+b*34:18+b*24,p=(t*g+n)*4;q.data[p]=v,q.data[p+1]=v*1.02,q.data[p+2]=v*1.08,q.data[p+3]=255;const L=Math.round(90+b*140);U.data[p]=L,U.data[p+1]=L,U.data[p+2]=L,U.data[p+3]=255;const T=Math.round(r?70+(1-b)*55:115+(1-b)*55);O.data[p]=T,O.data[p+1]=T,O.data[p+2]=T,O.data[p+3]=255}po.putImageData(q,0,0),ho.putImageData(U,0,0),bo.putImageData(O,0,0);const go=x(new m(Go),6,6,!0,o),mo=x(new m(Lo),6,6,!1,o),Co=x(new m(Ao),6,6,!1,o),l=512,[Ho,i]=C(l,l),[Wo,B]=C(l,l);for(let t=0;t<l;t++){const n=t/l,u=Math.sin(n*Math.PI*2*22),s=Math.max(-1,Math.min(1,u*1.55)),d=Math.round(202+s*34);i.fillStyle=`rgb(${d},${d},${d})`,i.fillRect(t,0,1,l);const h=Math.round(128+s*116);B.fillStyle=`rgb(${h},${h},${h})`,B.fillRect(t,0,1,l)}i.fillStyle="rgba(24, 28, 34, 0.44)",i.fillRect(0,0,l,28),i.fillRect(0,l-28,l,28),i.fillRect(0,0,22,l),i.fillRect(l-22,0,22,l),B.fillStyle="rgb(220,220,220)",B.fillRect(0,0,l,26),B.fillRect(0,l-26,l,26),B.fillRect(0,0,20,l),B.fillRect(l-20,0,20,l),i.fillStyle="rgba(10, 12, 16, 0.72)";for(const[t,n]of[[6,6],[l-18,6],[6,l-18],[l-18,l-18]])i.fillRect(t,n,12,12);for(let t=0;t<42;t++){const n=f.float(24,l-28),u=f.float(24,130),s=f.float(90,280),d=f.float(2,9),h=f.chance(.42),r=i.createLinearGradient(0,u,0,u+s);h?(r.addColorStop(0,"rgba(110, 52, 24, 0.34)"),r.addColorStop(1,"rgba(110, 52, 24, 0)")):(r.addColorStop(0,"rgba(16, 20, 26, 0.28)"),r.addColorStop(1,"rgba(16, 20, 26, 0)")),i.fillStyle=r,i.fillRect(n,u,d,s)}i.fillStyle="rgba(242, 246, 250, 0.56)",i.fillRect(36,72,118,22),i.fillStyle="rgba(18, 22, 28, 0.55)",i.fillRect(42,78,104,10),i.fillStyle="rgba(244, 246, 248, 0.65)",i.font="700 22px monospace",i.fillText("RCLU 40822",36,132),i.font="700 13px monospace",i.fillText("MAX GROSS 30.4T",36,152),i.fillStyle="rgba(245, 196, 62, 0.68)",i.fillRect(l-96,72,54,14),i.fillStyle="rgba(240, 244, 248, 0.35)",i.fillRect(28,l-72,l-56,6);const So=x(new m(Ho),1,1,!0,o),vo=x(new m(Wo),1,1,!1,o),[Fo,M]=C(256,128);M.fillStyle="#d4dbe3",M.fillRect(0,0,256,128),M.fillStyle="#c82024";for(let t=-128;t<384;t+=48)M.beginPath(),M.moveTo(t,0),M.lineTo(t+24,0),M.lineTo(t+24-64,128),M.lineTo(t-64,128),M.closePath(),M.fill();M.strokeStyle="rgba(15, 20, 28, 0.6)",M.lineWidth=8,M.strokeRect(4,4,248,120);const Mo=x(new m(Fo),2,1,!0,o),[No,w]=C(256,128);w.fillStyle="#12151a",w.fillRect(0,0,256,128),w.strokeStyle="#f6b82e",w.lineWidth=24,w.lineCap="butt";for(const t of[76,174])w.beginPath(),w.moveTo(t-28,20),w.lineTo(t+22,64),w.lineTo(t-28,108),w.stroke();w.strokeStyle="rgba(246, 184, 46, 0.55)",w.lineWidth=5,w.strokeRect(3,3,250,122);const wo=x(new m(No),1,1,!0,o),[$o,J]=C(256,256);for(let t=0;t<9;t++){const n=t/9*Math.PI*2+.4,u=t===0?0:18+t%3*12,s=128+Math.cos(n)*u,d=128+Math.sin(n)*u,h=t===0?96:64+t%2*18,r=J.createRadialGradient(s,d,4,s,d,h);r.addColorStop(0,"rgba(255,255,255,0.28)"),r.addColorStop(.45,"rgba(245,246,248,0.14)"),r.addColorStop(.78,"rgba(232,236,242,0.04)"),r.addColorStop(1,"rgba(220,228,236,0)"),J.fillStyle=r,J.fillRect(0,0,256,256)}const K=new m($o);K.colorSpace=_;const[Vo,Q]=C(128,128),F=Q.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.16,"rgba(255,255,255,0.72)"),F.addColorStop(.42,"rgba(255,255,255,0.22)"),F.addColorStop(.74,"rgba(255,255,255,0.04)"),F.addColorStop(1,"rgba(255,255,255,0)"),Q.fillStyle=F,Q.fillRect(0,0,128,128);const Y=new m(Vo);Y.colorSpace=_;const[Eo,oo]=C(64,64),G=oo.createLinearGradient(0,0,64,0);G.addColorStop(0,"rgba(10,11,14,0)"),G.addColorStop(.18,"rgba(10,11,14,0.82)"),G.addColorStop(.42,"rgba(16,17,22,0.52)"),G.addColorStop(.58,"rgba(16,17,22,0.52)"),G.addColorStop(.82,"rgba(10,11,14,0.82)"),G.addColorStop(1,"rgba(10,11,14,0)"),oo.fillStyle=G,oo.fillRect(0,0,64,64);const yo=x(new m(Eo),1,1,!0,o),[qo,to]=C(64,64),X=to.createRadialGradient(32,32,0,32,32,30);X.addColorStop(0,"rgba(255,255,245,1)"),X.addColorStop(.3,"rgba(255,190,70,0.9)"),X.addColorStop(1,"rgba(255,100,20,0)"),to.fillStyle=X,to.fillRect(0,0,64,64);const eo=new m(qo);eo.colorSpace=_;const xo=at(),ao=new jo(S);ao.compileEquirectangularShader();const lo=t=>{const n=new Zo,u=new Jo(24,32,24),s=new Ko({side:Qo,uniforms:{uTop:{value:new z(t.skyTop)},uMid:{value:new z(t.skyMid)},uHorizon:{value:new z(t.skyHorizon)},uGround:{value:new z(t.groundCol)},uCloudLit:{value:new z(t.cloudLit)},uCloudDark:{value:new z(t.cloudDark)},uCloudCov:{value:t.cloudCov},uSunDir:{value:t.sunDir.clone().normalize()},uSunCol:{value:new z(t.sunCol)},uSunBoost:{value:t.sunBoost},uBandCol:{value:new z(t.horizonBandCol)}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop, uMid, uHorizon, uGround, uCloudLit, uCloudDark, uSunDir, uSunCol, uBandCol;
        uniform float uCloudCov, uSunBoost;
        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float s = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.80, 0.60, -0.60, 0.80);
          for (int i = 0; i < 4; i++) {
            s += a * vnoise(p);
            p = m * p * 2.04;
            a *= 0.5;
          }
          return s;
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col;
          if (h >= 0.0) {
            col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
            col = mix(col, uTop, smoothstep(0.20, 0.78, h));

            // Painted FBM cumulus cloud bands for crisp clearcoat hood/canopy reflections
            vec2 cuv = d.xz / (h + 0.20) * 1.15;
            float n = fbm(cuv);
            float nSun = fbm(cuv + uSunDir.xz * 0.22);
            float cMask = smoothstep(1.0 - uCloudCov, 1.0 - uCloudCov + 0.34, n) * smoothstep(0.02, 0.16, h);
            float rim = clamp((n - nSun) * 2.6 + 0.52, 0.0, 1.0);
            vec3 cCol = mix(uCloudDark, uCloudLit, rim);
            col = mix(col, cCol, cMask * 0.82);

            // Subtle dark treeline / mountain silhouette right along horizon for automotive contrast line
            float ridge = 0.045 + fbm(vec2(atan(d.z, d.x) * 2.4, 1.7)) * 0.065;
            float ridgeMask = 1.0 - smoothstep(ridge - 0.015, ridge + 0.02, h);
            col = mix(col, uBandCol, ridgeMask * 0.45);
          } else {
            // Wet reflective asphalt lower hemisphere catches horizon sheen near grazing angles
            col = mix(uHorizon * 0.48, uGround, pow(max(-h, 0.0001), 0.42));
          }

          // Intense HDR sun disc + Mie halo
          float sd = max(dot(d, uSunDir), 0.0001);
          float halo = pow(sd, 8.0) * 0.42 + pow(sd, 48.0) * 0.95;
          float disc = smoothstep(0.994, 0.998, sd) * uSunBoost;
          col += uSunCol * (halo + disc);

          gl_FragColor = vec4(col, 1.0);
        }
      `});n.add(new Po(u,s));const d=new Yo(1,1,1),h=[];for(const b of t.strips){const v=new Po(d,new ot({color:new z(b.color).multiplyScalar(b.boost)}));v.position.set(...b.pos),v.scale.set(...b.scale),n.add(v),h.push(v)}const r=ao.fromScene(n,.025);u.dispose(),s.dispose(),d.dispose();for(const b of h)b.material.dispose();return r.texture},Ro=lo({skyTop:"#3c618c",skyMid:"#b5ada8",skyHorizon:"#edd2b0",groundCol:"#24252a",cloudLit:"#faead0",cloudDark:"#747b8c",cloudCov:.58,sunDir:new ro(-.46,.21,-.86),sunCol:"#fff0ce",sunBoost:3.1,horizonBandCol:"#4b4b52",strips:[{pos:[-7,4.5,-14],color:"#fae5c8",boost:2.2,scale:[14,1.1,.6]},{pos:[9,6.5,-8],color:"#d4e2f2",boost:1.5,scale:[10,.7,.6]}]}),ko=lo({skyTop:"#060c1d",skyMid:"#122544",skyHorizon:"#1d3963",groundCol:"#090d16",cloudLit:"#2c4f7a",cloudDark:"#070f1f",cloudCov:.76,sunDir:new ro(-.35,.42,-.84),sunCol:"#8ce0ff",sunBoost:2.2,horizonBandCol:"#091224",strips:[{pos:[-8,5.2,-5],color:"#38bdf8",boost:4.2,scale:[.55,.45,22]},{pos:[8,5.2,-5],color:"#fb923c",boost:3.8,scale:[.55,.45,22]},{pos:[0,9.5,-10],color:"#22d3ee",boost:3.5,scale:[16,.4,.5]},{pos:[0,9.5,8],color:"#38bdf8",boost:2.6,scale:[14,.4,.5]}]}),To=lo({skyTop:"#243a52",skyMid:"#5c758a",skyHorizon:"#c8b8a4",groundCol:"#171d24",cloudLit:"#f0d2b0",cloudDark:"#44576a",cloudCov:.62,sunDir:new ro(.46,.18,-.87),sunCol:"#f8dfba",sunBoost:2.3,horizonBandCol:"#2e3844",strips:[{pos:[-8,6.2,-6],color:"#fde68a",boost:2.2,scale:[.9,.45,16]},{pos:[8,6.2,-6],color:"#93c5fd",boost:1.9,scale:[.9,.45,16]},{pos:[0,8.5,-12],color:"#fbbf24",boost:1.7,scale:[12,.4,.5]}]});return ao.dispose(),{asphaltAlbedo:io,asphaltRoughness:fo,asphaltNormal:uo,carbonAlbedo:go,carbonBump:mo,carbonRoughness:Co,containerAlbedo:So,containerBump:vo,barricadeStripe:Mo,chevronSign:wo,smokeTex:K,glowTex:Y,skidTex:yo,sparkTex:eo,leafAtlas:xo,envMountain:Ro,envBridge:ko,envPort:To,dispose:()=>{io.dispose(),fo.dispose(),uo.dispose(),go.dispose(),mo.dispose(),Co.dispose(),So.dispose(),vo.dispose(),Mo.dispose(),wo.dispose(),K.dispose(),Y.dispose(),yo.dispose(),eo.dispose(),xo.dispose(),Ro.dispose(),ko.dispose(),To.dispose()}}}export{rt as createGameTextures};
