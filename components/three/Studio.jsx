'use client';
import { Environment, Lightformer } from '@react-three/drei';

/** Softboxes built in-scene (no HDR download): silver key from above, orange rim from behind. */
export default function Studio() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[2.5, 4, 3]} intensity={2.1} color="#ffffff" />
      <directionalLight position={[-4, 1, -3]} intensity={4.2} color="#ff5a00" />
      <directionalLight position={[4, -1, -2]} intensity={1.4} color="#9fb4d6" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3.2} position={[0, 4, 1]} scale={[7, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} position={[-4, 1, 2]} scale={[2, 4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.2} position={[4, 0.5, 1]} scale={[1, 4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3} color="#ff5a00" position={[-3, -1, -3]} scale={[3, 1.5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.7} position={[0, 0, 6]} scale={[8, 3, 1]} target={[0, 0, 0]} />
      </Environment>
    </>
  );
}
