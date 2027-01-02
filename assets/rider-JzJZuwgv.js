import{G as M,m as B}from"./GLTFLoader-DqYfm_Ea.js";import{C,k as x,K as b,V as v,Q as P,aP as y,bg as V}from"./three.module-DHva-jTj.js";async function O(a,n,F,A){const{scene:m}=await new M().loadAsync(a);m.updateMatrixWorld(!0);let i=[];const c=[];m.traverse(t=>{t.userData.slots&&(i=JSON.parse(t.userData.slots)),t instanceof y&&c.push(t)});const d=i.map(([,,t])=>new C(t)),h=B(c.map(({geometry:t})=>{const e=t.getAttribute("_slot"),l=t.getAttribute("_shade"),w=new Float32Array(e.count*3),f=new Float32Array(e.count);for(let s=0;s<e.count;s++){const r=Math.round(e.getX(s)),u=.4+.6*l.getX(s);w.set([d[r].r*u,d[r].g*u,d[r].b*u],s*3),f[s]=A[i[r][0]]??0}t.setAttribute("color",new x(w,3)),t.setAttribute("shine",new x(f,1));for(const s of Object.keys(t.attributes))["position","normal","color","shine","skinIndex","skinWeight"].includes(s)||t.deleteAttribute(s);return t}));h.rotateY(Math.PI);const{bones:p}=c[0].skeleton,g=new b,k=new v(1,1,1),S=p.map(t=>{const e=new v().setFromMatrixPosition(t.matrixWorld),l=new P().setFromAxisAngle(new v(0,0,1),n[t.name].turn??0);return g.compose(e.set(-e.x,e.y,-e.z),l,k).clone().invert()}),o=new y(h,F);return o.bind(new V(p.map(t=>n[t.name].node),S),new b),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o}const R={vertexHead:"attribute float shine; varying float vShine; varying vec3 vBody; varying vec3 vRest;",vertex:"vShine = shine; vBody = position; vRest = normal;",normal:(a,n)=>`
    {
      vec3 rest = normalize(vRest);
      float h = (stone(vBody / ${n.toFixed(3)}, rest).b + 0.3 * stone(vBody / ${(n*.31).toFixed(3)}, rest).b) * ${a.toFixed(5)} * (1.0 - smoothstep(0.0, 0.3, vShine));
      vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
      vec3 r1 = cross(py, normal), r2 = cross(normal, px);
      float det = dot(px, r1);
      vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
      normal = normalize(abs(det) * normal - grad);
    }`};export{R as C,O as d};
