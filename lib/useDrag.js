'use client';
import { useRef } from 'react';

/** 360° drag with inertia. Horizontal drags turn the shoe; vertical swipes still scroll the page. */
export function useDrag() {
  const spin = useRef({ angle: 0, velocity: 0, active: false, x: 0 });
  const end = () => { spin.current.active = false; };
  const bind = {
    onPointerDown: (e) => {
      const s = spin.current;
      s.active = true; s.x = e.clientX; s.velocity = 0;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    onPointerMove: (e) => {
      const s = spin.current;
      if (!s.active) return;
      const d = (e.clientX - s.x) * 0.0095;
      s.x = e.clientX; s.angle += d; s.velocity = d;
    },
    onPointerUp: end,
    onPointerCancel: end,
    onKeyDown: (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      spin.current.velocity = e.key === 'ArrowLeft' ? -0.05 : 0.05;
    },
    tabIndex: 0,
    role: 'img',
    'aria-label': '3D sneaker. Drag or use the left and right arrow keys to rotate it.',
    style: { touchAction: 'pan-y' },
  };
  return [spin, bind];
}

export function stepSpin(s, delta, auto) {
  const frames = Math.min(delta * 60, 3);
  if (!s.active) {
    s.angle += s.velocity * frames + (auto ? delta * 0.28 : 0);
    s.velocity *= Math.pow(0.93, frames);
  }
  return Math.atan2(Math.sin(s.angle), Math.cos(s.angle));
}

export const prefersStill = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
