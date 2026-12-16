'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertex = `
  attribute float aSeed; uniform float uTime, uDpr; varying float vA;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.03 + aSeed * 0.05) + 2.5, 5.0) - 2.5;
    p.x += sin(uTime * 0.25 + aSeed * 40.0) * 0.12;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (4.0 + aSeed * 16.0) * uDpr / -mv.z;
    vA = 0.12 + 0.5 * pow(abs(sin(uTime * 0.6 + aSeed * 90.0)), 3.0);
  }`;
const fragment = `
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(1.0, 0.78, 0.6, smoothstep(0.5, 0.0, d) * vA);
  }`;

export default function Dust({ count = 420, still = false }) {
  const ref = useRef();
  const [positions, seeds] = useMemo(() => {
    const p = new Float32Array(count * 3), s = new Float32Array(count);
    let n = 7;
    const rand = () => ((n = (n * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < count; i++) {
      p.set([(rand() - 0.5) * 9, (rand() - 0.5) * 5, (rand() - 0.5) * 4], i * 3);
      s[i] = rand();
    }
    return [p, s];
  }, [count]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uDpr: { value: 1 } }), []);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.uniforms.uTime.value = still ? 0 : state.clock.elapsedTime;
    ref.current.uniforms.uDpr.value = state.gl.getPixelRatio();
  });
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial ref={ref} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}
