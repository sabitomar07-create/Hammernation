'use client';
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import Sneaker from './Sneaker';
import Studio from './Studio';
import Dust from './Dust';
import Safe from './Safe';
import { COLORWAYS } from '@/lib/colorways';
import { asset } from '@/lib/assets';
import { useDrag, stepSpin, prefersStill } from '@/lib/useDrag';

function Turntable({ spin, children }) {
  const ref = useRef();
  const still = useRef(prefersStill());
  const aspect = useThree((s) => s.size.width / s.size.height);
  useFrame((state, delta) => {
    const a = stepSpin(spin.current, delta, !still.current);
    ref.current.rotation.set(0.22, a - 0.5, 0.1);
    ref.current.position.y = still.current ? 0 : Math.sin(state.clock.elapsedTime * 0.9) * 0.04;
    const z = 4.0 * Math.max(1, 1.12 / aspect);
    state.camera.position.z += (z - state.camera.position.z) * 0.2;
  });
  return <group ref={ref}>{children}</group>;
}

/** Self-contained 360° viewer for quick view and product pages. */
export default function Viewer({ colorway, className = '' }) {
  const [spin, bind] = useDrag();
  const [ready, setReady] = useState(false);
  const poster = <img src={asset(`/shots/${colorway}-hero.webp`)} alt="" className="absolute inset-0 m-auto max-h-full w-full object-contain" />;
  return (
    <div {...bind} className={`relative cursor-grab select-none active:cursor-grabbing ${className}`}>
      {!ready && poster}
      <Safe fallback={poster}>
        <Canvas camera={{ position: [0, 0, 4.4], fov: 30 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }} style={{ pointerEvents: 'none' }}>
          <Suspense fallback={null}>
            <Studio />
            <Turntable spin={spin}><Sneaker colorway={COLORWAYS[colorway]} /></Turntable>
            <Dust count={90} />
            <Mounted onReady={() => setReady(true)} />
          </Suspense>
        </Canvas>
      </Safe>
    </div>
  );
}

function Mounted({ onReady }) {
  const n = useRef(0);
  useFrame(() => { if (++n.current === 3) onReady(); });
  return null;
}
