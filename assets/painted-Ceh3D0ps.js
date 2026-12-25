import{G as t}from"./GLTFLoader-ChPv-SnJ.js";import{s as l,S as m}from"./stone-BlCb-SjE.js";import{MeshStandardMaterial as s,Mesh as v,BufferGeometry as f}from"./three.module-BdMZo7zQ.js";function x(o){const r={},a=e=>r[e]??(r[e]=new f);return{ready:Promise.all(o.map(e=>new t().loadAsync(e))).then(e=>{for(const{scene:i}of e)i.traverse(c=>{c instanceof v&&a(c.name).copy(c.geometry)})}),model:a}}function p(o,r={},a={}){const n=new s({vertexColors:!0,roughness:1,metalness:0,...a});return n.customProgramCacheKey=()=>o,n.onBeforeCompile=e=>{Object.assign(e.uniforms,l,r.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPlace;
varying vec3 vFacing;
${r.vertexHead??""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${r.vertexNormal??""}`).replace("#include <project_vertex>",`${r.vertex??""}
        #include <project_vertex>
        {
          vec4 at = vec4(transformed, 1.0);
          vec3 facing = objectNormal;
          #ifdef USE_INSTANCING
            at = instanceMatrix * at;
            facing = mat3(instanceMatrix) * facing;
          #endif
          vPlace = (modelMatrix * at).xyz;
          vFacing = mat3(modelMatrix) * facing;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPlace;
varying vec3 vFacing;
${m}
${r.head??""}`).replace("#include <color_fragment>",`#include <color_fragment>
        float coarse = smoothstep(0.84, 0.9, vColor.a);
        {
          vec4 grain = stone(vPlace * 0.23, normalize(vFacing));
          diffuseColor.rgb *= mix(1.0, (0.62 + 0.62 * grain.b) * (1.0 - 0.55 * grain.a), coarse);
        }
        ${r.color??""}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * vColor.a;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (coarse > 0.01) {
          vec3 bent = stoneNormal(stoneNormal(normalize(vFacing), vPlace * 0.23, 0.9 * coarse), vPlace * 0.71, 0.5 * coarse);
          normal = normalize((viewMatrix * vec4(bent, 0.0)).xyz) * (gl_FrontFacing ? 1.0 : -1.0);
        }
        ${r.normal??""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${r.emissive??""}`)},n}export{x as l,p};
