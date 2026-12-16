'use client';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Leans toward the pointer and floods with colour on hover. */
export default function Button({ children, variant = 'flame', className = '', onClick, type = 'button', ...rest }) {
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.18);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const look = variant === 'flame'
    ? 'bg-flame text-black before:bg-white'
    : 'border border-white/25 text-white before:bg-silver hover:text-black';
  return (
    <motion.button
      type={type} onClick={onClick} style={{ x, y }} whileTap={{ scale: 0.95 }}
      onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}
      className={`group pointer-events-auto relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full px-7 text-[15px] font-bold transition-colors duration-300 before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:rounded-full before:transition-transform before:duration-500 before:ease-[cubic-bezier(.19,1,.22,1)] hover:before:translate-y-0 ${look} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
