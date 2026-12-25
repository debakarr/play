import{R as F}from"./rng-Co_vHkpO.js";import{DataTexture as M,RepeatWrapping as U,LinearFilter as b,LinearMipmapLinearFilter as A,MathUtils as D}from"./three.module-BdMZo7zQ.js";const{clamp:m}=D,S=(v,r,p)=>D.smoothstep(p,v,r),o=256;function L(){const v=new F(31),r=(t,e)=>{const a=Float32Array.from({length:t*e},()=>v.next()),c=(u,w)=>a[(w%e+e)%e*t+(u%t+t)%t];return(u,w)=>{const y=u/o*t,h=w/o*e,l=Math.floor(y),x=Math.floor(h),f=S(0,1,y-l),z=S(0,1,h-x);return(c(l,x)*(1-f)+c(l+1,x)*f)*(1-z)+(c(l,x+1)*(1-f)+c(l+1,x+1)*f)*z}},p=[r(4,4),r(4,4)],d=[r(5,3),r(11,6),r(23,14),r(43,31),r(83,67)],g=new Float32Array(o*o);for(let t=0;t<o;t++)for(let e=0;e<o;e++){const a=e+(p[0](e,t)-.5)*46,c=t+(p[1](e,t)-.5)*46;let u=0,w=.5;for(const y of d)u+=w*(1-Math.abs(y(a,c)*2-1)),w*=.52;g[t*o+e]=u}const n=(t,e)=>g[(e+o)%o*o+(t+o)%o],i=new Uint8Array(o*o*4);for(let t=0;t<o;t++)for(let e=0;e<o;e++){const a=(t*o+e)*4,c=(n(e-5,t)+n(e+5,t)+n(e,t-5)+n(e,t+5))/4;i[a]=128+127*m((n(e-1,t)-n(e+1,t))*5,-1,1),i[a+1]=128+127*m((n(e,t-1)-n(e,t+1))*5,-1,1),i[a+2]=255*m(n(e,t)*1.05-.1,0,1),i[a+3]=255*m((c-n(e,t))*6,0,1)}const s=new M(i,o,o);return s.wrapS=s.wrapT=U,s.magFilter=b,s.minFilter=A,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}const T={uStone:{value:L()}},E=`
uniform sampler2D uStone;
vec4 stone(vec3 p, vec3 n) {
  vec3 w = pow(abs(n), vec3(4.0));
  w /= w.x + w.y + w.z;
  return texture2D(uStone, p.zy) * w.x + texture2D(uStone, p.xz) * w.y + texture2D(uStone, p.xy) * w.z;
}
vec3 stoneNormal(vec3 n, vec3 p, float depth) {
  vec3 w = pow(abs(n), vec3(4.0));
  w /= w.x + w.y + w.z;
  vec2 x = texture2D(uStone, p.zy).rg - 0.5, y = texture2D(uStone, p.xz).rg - 0.5, z = texture2D(uStone, p.xy).rg - 0.5;
  return normalize(n + depth * (vec3(0.0, x.y, x.x) * w.x + vec3(y.x, 0.0, y.y) * w.y + vec3(z.x, z.y, 0.0) * w.z));
}
`;export{E as S,T as s};
