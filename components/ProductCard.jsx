'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import { asset } from '@/lib/assets';

export default function ProductCard({ product }) {
  const { setQuick } = useStore();
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty('--y', `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35 }} className="group">
      <div onPointerMove={tilt} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,45%),#44464d,#121214_68%)] ring-1 ring-white/10 transition-shadow duration-500 group-hover:ring-flame/70">
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <img src={asset(`/shots/${product.colorway}-side.webp`)} alt={`${product.name}, side view`} loading="lazy" className="absolute inset-0 size-full scale-[1.18] object-contain transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-105 group-hover:opacity-0" />
          <img src={asset(`/shots/${product.colorway}-hero.webp`)} alt="" loading="lazy" className="absolute inset-0 size-full scale-105 object-contain opacity-0 transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.28] group-hover:opacity-100" />
        </Link>
        {product.note && <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">{product.note}</span>}
        <button onClick={() => setQuick(product)} className="absolute bottom-3 right-3 min-h-10 rounded-full bg-white px-4 text-sm font-bold text-black transition-all duration-300 hover:bg-flame md:translate-y-16 md:group-hover:translate-y-0 md:focus-visible:translate-y-0">View in 3D</button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">{product.name}</h3>
          <p className="text-sm text-steel">{product.category}</p>
        </div>
        <p className="text-lg font-bold text-white">${product.price}</p>
      </div>
    </motion.article>
  );
}
