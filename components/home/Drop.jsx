'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DROP_DATE, bySlug } from '@/lib/products';
import { useStore } from '@/lib/store';
import { asset } from '@/lib/assets';
import Button from '@/components/Button';

function useCountdown(date) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(date) - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [date]);
  const s = Math.floor((left ?? 0) / 1000);
  return { live: left === 0, parts: [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Min', Math.floor(s / 60) % 60], ['Sec', s % 60]] };
}

export default function Drop() {
  const ref = useRef(null);
  const { setQuick } = useStore();
  const { live, parts } = useCountdown(DROP_DATE);
  const [saved, setSaved] = useState(false);
  const product = bySlug('forge-01-molten');

  useGSAP(() => {
    gsap.fromTo('[data-big]', { xPercent: 8 }, { xPercent: -28, ease: 'none', scrollTrigger: { trigger: ref.current, scrub: true } });
    gsap.fromTo('[data-shoe]', { rotate: 10, yPercent: 14, scale: 0.85 }, { rotate: -12, yPercent: -8, scale: 1.08, ease: 'none', scrollTrigger: { trigger: ref.current, scrub: 0.6 } });
  }, { scope: ref });

  return (
    <section id="drop" ref={ref} className="relative overflow-hidden bg-flame py-20 text-black md:py-28">
      <p aria-hidden data-big className="pointer-events-none absolute top-[12%] whitespace-nowrap text-[34vw] font-black uppercase leading-none font-stretch-expanded text-black/90 md:text-[22vw]">Molten Molten</p>
      <img data-shoe src={asset('/shots/molten-hero.webp')} alt="Forge 01 Molten" loading="lazy" className="relative z-10 mx-auto -my-6 w-[125%] max-w-5xl -translate-x-[10%] drop-shadow-[0_40px_40px_rgba(0,0,0,.55)] md:w-[70%] md:translate-x-0" />
      <div className="relative z-10 mx-auto mt-4 grid max-w-6xl gap-8 px-4 md:grid-cols-2 md:items-end md:px-10">
        <div>
          <h2 className="text-4xl font-black uppercase leading-none font-stretch-expanded md:text-6xl">The Molten drop</h2>
          <p className="mt-4 max-w-md text-lg font-medium">500 numbered pairs. ${product.price}. One per customer.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => setSaved((v) => !v)} aria-pressed={saved} className="min-h-12 rounded-full bg-black px-7 font-bold text-white transition-transform hover:scale-105">
              {saved ? 'On your list' : 'Add to my drop list'}
            </button>
            <button onClick={() => setQuick(product)} className="min-h-12 rounded-full border-2 border-black px-7 font-bold hover:bg-black hover:text-white">Preview in 3D</button>
          </div>
        </div>
        <div aria-label="Time until the drop" className="grid grid-cols-4 gap-2 md:justify-self-end">
          {live ? <p className="col-span-4 text-3xl font-black">Live now</p> : parts.map(([label, v]) => (
            <div key={label} className="rounded-2xl bg-black px-2 py-4 text-center text-white md:w-24">
              <p className="text-3xl font-black tabular-nums md:text-4xl">{String(v).padStart(2, '0')}</p>
              <p className="text-xs text-silver">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
