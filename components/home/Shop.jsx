'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, PRODUCTS } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export default function Shop() {
  const [cat, setCat] = useState('All');
  const list = PRODUCTS.filter((p) => cat === 'All' || p.category === cat);
  return (
    <section id="shop" className="scroll-mt-20 px-4 py-20 md:px-10 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-black uppercase leading-none font-stretch-expanded text-white md:text-6xl">Shop the line</h2>
        <div className="flex gap-2 overflow-x-auto" role="group" aria-label="Category">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`relative min-h-11 shrink-0 rounded-full border border-white/15 px-5 text-sm font-semibold ${cat === c ? 'text-black' : 'text-silver hover:border-white/50'}`}>
              {cat === c && <motion.span layoutId="cat" className="absolute inset-0 rounded-full bg-flame" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>
      <motion.div layout className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
