'use client';
import { motion } from 'framer-motion';
import { SIZES } from '@/lib/products';

export default function SizePicker({ value, onChange, id = 'size' }) {
  return (
    <div role="radiogroup" aria-label="EU size" className="pointer-events-auto grid grid-cols-8 gap-1.5">
      {SIZES.map((s) => (
        <button key={s} type="button" role="radio" aria-checked={value === s} onClick={() => onChange(s)}
          className={`relative h-10 rounded-lg border text-sm font-semibold transition-colors ${value === s ? 'border-transparent text-black' : 'border-white/15 bg-black/40 text-silver hover:border-white/60'}`}>
          {value === s && <motion.span layoutId={id} className="absolute inset-0 rounded-lg bg-silver" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
          <span className="relative">{s}</span>
        </button>
      ))}
    </div>
  );
}
