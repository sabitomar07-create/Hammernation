'use client';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import Sneaker from '@/components/three/Sneaker';
import Studio from '@/components/three/Studio';
import Dust from '@/components/three/Dust';
import Safe from '@/components/three/Safe';
import { asset } from '@/lib/assets';
import { stepSpin, prefersStill } from '@/lib/useDrag';

const FOV = 30;

function Camera({ rig, spin, pointer, still, children, onReady }) {
  const ref = useRef();
  const frames = useRef(0);
  const { camera, size } = useThree();
  const tmp = useRef(new THREE.Vector3());
  const look = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const r = rig.current;
    const aspect = size.width / size.height;
    const narrow = aspect < 1;
    const a = stepSpin(spin.current, delta, r.spin > 0.995 && !still);
    const t = still ? 0 : state.clock.elapsedTime;
    const g = ref.current;
    g.rotation.set(r.rx + Math.sin(t * 0.7) * 0.03, r.ry + a * r.spin, r.rz + Math.sin(t * 0.5) * 0.02);
    const drop = 1 - r.intro;
    g.position.set(0, Math.sin(t * 0.95) * 0.045 + drop * 2.6, 0);
    g.rotation.x += drop * 1.4;
    g.scale.setScalar(0.6 + 0.4 * r.intro);

    // pull back on tall screens so the whole shoe stays in frame
    const dist = r.dist * Math.max(1, (0.94 / aspect) * r.fit);
    const halfH = Math.tan((FOV * Math.PI) / 360) * dist;
    const target = tmp.current.set(r.fx, r.fy, r.fz).applyEuler(g.rotation);
    if (narrow) target.y -= r.lift * halfH;
    else target.x -= r.side * halfH * aspect;

    look.current.x = THREE.MathUtils.damp(look.current.x, still ? 0 : pointer.current.x * 0.22, 3, delta);
    look.current.y = THREE.MathUtils.damp(look.current.y, still ? 0 : pointer.current.y * 0.14, 3, delta);
    camera.position.set(target.x + look.current.x, target.y + look.current.y, dist);
    camera.lookAt(target);
    if (++frames.current === 3) onReady();
  });
  return <group ref={ref}>{children}</group>;
}

/** The one persistent canvas behind the hero, the story and the builder. */
export default function Stage({ rig, spin, paint, focus, active, onReady }) {
  const pointer = useRef({ x: 0, y: 0 });
  const [still, setStill] = useState(false);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    setStill(prefersStill());
    setSmall(innerWidth < 768);
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.current = { x: (e.clientX / innerWidth) * 2 - 1, y: -((e.clientY / innerHeight) * 2 - 1) };
    };
    addEventListener('pointermove', move);
    return () => removeEventListener('pointermove', move);
  }, []);

  const fallback = <img src={asset('/shots/forge-hero.webp')} alt="HAMMER Forge 01" className="absolute inset-0 m-auto w-full max-w-4xl" />;
  return (
    <Safe fallback={fallback} onError={onReady}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: FOV }} dpr={[1, small ? 1.6 : 1.8]} frameloop={active ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }} style={{ pointerEvents: 'none' }}>
        <Suspense fallback={null}>
          <Studio />
          <Camera rig={rig} spin={spin} pointer={pointer} still={still} onReady={onReady}>
            <Sneaker colorway={paint} focus={focus} />
          </Camera>
          <Dust count={small ? 220 : 520} still={still} />
        </Suspense>
      </Canvas>
    </Safe>
  );
}
