'use client';
import { useMemo, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { asset } from '@/lib/assets';

const TEXTURES = ['/model/normal.jpg', '/model/orm.jpg', '/model/detail.jpg', '/model/mask.png'].map(asset);
const ORDER = ['upper', 'mesh', 'sole', 'accent'];

/**
 * The shoe. Textures carry the grain, stitching and occlusion; colour is painted per zone
 * in the shader, so any colourway cross-fades live without loading new files.
 * `focus` (ref) holds a zone name to spotlight, or null.
 */
export default function Sneaker({ colorway, focus }) {
  const gltf = useLoader(GLTFLoader, asset('/model/shoe.glb'));
  const [normal, orm, detail, mask] = useLoader(THREE.TextureLoader, TEXTURES);

  const geometry = useMemo(() => {
    let found;
    gltf.scene.traverse((o) => { if (o.isMesh) found = o.geometry; });
    return found;
  }, [gltf]);

  const { material, uniforms } = useMemo(() => {
    [normal, orm, detail, mask].forEach((t) => {
      t.flipY = false;
      t.anisotropy = 8;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.needsUpdate = true;
    });
    const uniforms = {
      uMask: { value: mask },
      uDetail: { value: detail },
      uColors: { value: ORDER.map(() => new THREE.Color('#111111')) },
      uMetal: { value: new THREE.Vector4() },
      uRough: { value: new THREE.Vector4(1, 1, 1, 1) },
      uFocus: { value: new THREE.Vector4() },
      uFocusAmt: { value: 0 },
    };
    const material = new THREE.MeshStandardMaterial({
      normalMap: normal, roughnessMap: orm, metalnessMap: orm, aoMap: orm, envMapIntensity: 1.15,
    });
    material.normalScale.set(1.25, 1.25);
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform sampler2D uMask, uDetail;
          uniform vec3 uColors[4];
          uniform vec4 uMetal, uRough, uFocus;
          uniform float uFocusAmt;`)
        .replace('#include <map_fragment>', `
          vec3 m = texture2D(uMask, vNormalMapUv).rgb;          // r: mesh, g: accent, b: sole
          float wMesh = m.r, wAccent = m.g, wSole = m.b;
          float wUpper = clamp(1.0 - wMesh - wAccent - wSole, 0.0, 1.0);
          vec4 w = vec4(wUpper, wMesh, wSole, wAccent);
          float grain = texture2D(uDetail, vNormalMapUv).r * 2.0;
          grain = pow(grain, 1.7);
          diffuseColor.rgb = (uColors[0]*w.x + uColors[1]*w.y + uColors[2]*w.z + uColors[3]*w.w) * grain;
          float lit = clamp(dot(w, uFocus), 0.0, 1.0);
          diffuseColor.rgb *= mix(1.0, 0.2 + 0.8 * lit, uFocusAmt);
          diffuseColor.rgb += vec3(0.018) * grain * lit * uFocusAmt;`)
        .replace('#include <roughnessmap_fragment>', `
          float roughnessFactor = clamp(texture2D(roughnessMap, vRoughnessMapUv).g * dot(w, uRough), 0.08, 1.0);`)
        .replace('#include <metalnessmap_fragment>', `
          float metalnessFactor = clamp(dot(w, uMetal), 0.0, 1.0);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float rim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.5);
          totalEmissiveRadiance += vec3(1.0, 0.1, 0.0) * lit * uFocusAmt * (0.008 + 0.55 * rim);`);
    };
    return { material, uniforms };
  }, [normal, orm, detail, mask]);

  useEffect(() => () => material.dispose(), [material]);

  const target = useMemo(() => new THREE.Color(), []);
  const first = useMemo(() => ({ done: false }), [material]);

  useFrame((_, delta) => {
    const k = first.done ? 1 - Math.exp(-delta * 7) : 1;
    first.done = true;
    ORDER.forEach((key, i) => {
      const z = colorway[key];
      uniforms.uColors.value[i].lerp(target.set(z.color), k);
      uniforms.uMetal.value.setComponent(i, THREE.MathUtils.lerp(uniforms.uMetal.value.getComponent(i), z.metal, k));
      uniforms.uRough.value.setComponent(i, THREE.MathUtils.lerp(uniforms.uRough.value.getComponent(i), z.rough, k));
    });
    const zone = focus?.current;
    if (zone) ORDER.forEach((key, i) => uniforms.uFocus.value.setComponent(i, key === zone ? 1 : 0));
    uniforms.uFocusAmt.value = THREE.MathUtils.damp(uniforms.uFocusAmt.value, zone ? 1 : 0, 5, delta);
  });

  return <mesh geometry={geometry} material={material} />;
}
