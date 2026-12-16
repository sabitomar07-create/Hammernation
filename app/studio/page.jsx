'use client';
// Product photography booth. `npm run shots` photographs every colourway from here.
import { Suspense, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import Sneaker from '@/components/three/Sneaker';
import Studio from '@/components/three/Studio';
import { COLORWAYS } from '@/lib/colorways';

const ANGLES = { side: [0.04, 0, 0.05], hero: [0.32, -0.62, 0.16], heel: [0.3, 1.05, -0.06], top: [1.15, -0.25, 0.25] };

function Ready() {
  const { gl } = useThree();
  useEffect(() => { const t = setTimeout(() => (gl.domElement.dataset.ready = '1'), 1200); return () => clearTimeout(t); }, [gl]);
  return null;
}

export default function Booth() {
  const [q, setQ] = useState(null);
  useEffect(() => { setQ(Object.fromEntries(new URLSearchParams(location.search))); }, []);
  if (!q) return null;
  return (
    <div id="booth" style={{ position: 'fixed', inset: 0, zIndex: 100 }}>
      <Canvas camera={{ position: [0, 0, 5.2], fov: 26 }} gl={{ alpha: true, preserveDrawingBuffer: true }} dpr={1}>
        <Suspense fallback={null}>
          <Studio />
          <group rotation={ANGLES[q.a] || ANGLES.hero}>
            <Sneaker colorway={COLORWAYS[q.c] || COLORWAYS.forge} />
          </group>
          <Ready />
        </Suspense>
      </Canvas>
    </div>
  );
}
