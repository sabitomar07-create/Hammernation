'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PRODUCTS } from '@/lib/products';
import { asset } from '@/lib/assets';
import Viewer from './three/Viewer';
import Buy from './Buy';
import ProductCard from './ProductCard';
import Footer from './Footer';

const DETAILS = [['Upper', 'Engineered honeycomb mesh'], ['Midsole', 'Full-length Anvil foam'], ['Closure', 'Round laces, ringed eyelets'], ['Heel', 'High-shine clip and pull loop']];

export default function ProductView({ product }) {
  useEffect(() => { scrollTo(0, 0); }, [product.slug]);
  const more = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  return (
    <main>
      <div className="grid pt-16 md:min-h-[100svh] md:grid-cols-[1.5fr_1fr] md:pt-20">
        <div className="relative bg-[radial-gradient(circle_at_50%_55%,#34363c,#000_66%)]">
          <Viewer colorway={product.colorway} className="h-[52svh] md:sticky md:top-20 md:h-[calc(100svh-5rem)]" />
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="px-4 py-8 md:self-center md:px-10">
          <Link href="/#shop" className="text-sm underline underline-offset-4 hover:text-flame">Back to the shop</Link>
          <h1 className="mt-5 text-4xl font-black uppercase leading-[.92] font-stretch-expanded text-white md:text-5xl">{product.name}</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed">{product.blurb}</p>
          <div className="my-7 max-w-md"><Buy key={product.slug} product={product} id="pdp-size" /></div>
          <dl className="max-w-md border-t border-white/15">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-white/15 py-3 text-sm"><dt className="text-steel">{k}</dt><dd className="text-right font-semibold text-white">{v}</dd></div>
            ))}
          </dl>
        </motion.div>
      </div>
      <section className="grid gap-3 px-4 py-10 md:grid-cols-2 md:px-10">
        {['side', 'heel'].map((a) => (
          <div key={a} className="overflow-hidden rounded-3xl bg-[radial-gradient(circle,#44464d,#121214_70%)]">
            <img src={asset(`/shots/${product.colorway}-${a}.webp`)} alt={`${product.name}, ${a} view`} loading="lazy" className="w-full scale-110 transition-transform duration-700 hover:scale-[1.35]" />
          </div>
        ))}
      </section>
      <section className="px-4 pb-24 pt-8 md:px-10">
        <h2 className="mb-8 text-3xl font-black uppercase font-stretch-expanded text-white md:text-5xl">More heat</h2>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{more.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
      <Footer />
    </main>
  );
}
