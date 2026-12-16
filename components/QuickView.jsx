'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import Viewer from './three/Viewer';
import Buy from './Buy';

export default function QuickView() {
  const { quick, setQuick } = useStore();
  useEffect(() => {
    if (!quick) return;
    const esc = (e) => e.key === 'Escape' && setQuick(null);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [quick, setQuick]);

  return (
    <AnimatePresence>
      {quick && (
        <div className="fixed inset-0 z-50 grid items-end md:place-items-center md:p-8">
          <motion.button aria-label="Close quick view" className="absolute inset-0 bg-black/85 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQuick(null)} />
          <motion.div role="dialog" aria-label={quick.name} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            className="relative grid max-h-[94svh] w-full overflow-y-auto rounded-t-3xl border border-white/10 bg-coal md:max-w-5xl md:grid-cols-[1.3fr_1fr] md:rounded-3xl">
            <Viewer colorway={quick.colorway} className="h-[36svh] bg-[radial-gradient(circle_at_50%_55%,#3a3c42,#050506_70%)] md:h-[34rem]" />
            <div className="p-5 md:p-8">
              <button autoFocus onClick={() => setQuick(null)} className="absolute right-4 top-4 min-h-10 rounded-full bg-black/60 px-4 text-sm">Close</button>
              <h2 className="pr-2 text-2xl font-black uppercase leading-none font-stretch-expanded text-white md:mt-10 md:text-3xl">{quick.name}</h2>
              <p className="mt-3 mb-4 text-[15px] leading-relaxed">{quick.blurb}</p>
              <Buy key={quick.slug} product={quick} id="quick-size" />
              <Link href={`/product/${quick.slug}`} onClick={() => setQuick(null)} className="mt-4 inline-block text-sm underline underline-offset-4 hover:text-flame">See full details</Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
