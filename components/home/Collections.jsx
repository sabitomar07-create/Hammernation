'use client';
import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { COLLECTIONS, bySlug } from '@/lib/products';
import { asset } from '@/lib/assets';

const SKINS = [
  'bg-[radial-gradient(circle_at_70%_30%,#8a3200,#160800_60%,#000)]',
  'bg-[linear-gradient(135deg,#d9dde3,#6b7079_45%,#1c1e22)]',
  'bg-[radial-gradient(circle_at_30%_30%,#2b2e35,#08080a_65%)]',
];

export default function Collections() {
  const ref = useRef(null);
  const track = useRef(null);

  useGSAP(() => {
    // Desktop: vertical scroll drives the rail sideways. Phones keep native swiping.
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current.scrollWidth - ref.current.clientWidth;
      gsap.to(track.current, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="overflow-hidden py-16 md:flex md:h-[100svh] md:min-h-[640px] md:flex-col md:justify-center md:py-0">
      <h2 className="mb-8 px-4 text-4xl font-black uppercase leading-none font-stretch-expanded text-white md:px-10 md:text-6xl">Collections</h2>
      <div ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:w-max md:snap-none md:gap-6 md:overflow-visible md:px-10">
        {COLLECTIONS.map((c, i) => (
          <article key={c.title} className={`group relative flex h-[30rem] w-[84vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[2rem] p-6 md:h-[64svh] md:w-[68vw] md:p-10 ${SKINS[i]}`}>
            <div className="relative z-10">
              <h3 className="text-[10vw] font-black uppercase leading-[.9] font-stretch-expanded text-white md:text-[5.4vw]">{c.title}</h3>
              <p className={`mt-3 text-lg font-medium ${i === 1 ? 'text-black' : 'text-silver'}`}>{c.line}</p>
            </div>
            <div className="absolute inset-0">
              {c.slugs.map((s, j) => (
                <img key={s} src={asset(`/shots/${bySlug(s).colorway}-${j ? 'side' : 'hero'}.webp`)} alt="" loading="lazy"
                  className={`absolute w-[105%] max-w-none transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] md:w-[68%] ${j ? 'left-[-18%] top-[28%] -rotate-12 group-hover:-rotate-6 md:left-[2%] md:top-[30%]' : 'right-[-22%] top-[42%] rotate-6 group-hover:-translate-y-3 md:right-[-4%] md:top-[18%]'}`} />
              ))}
            </div>
            <div className="relative z-10 flex flex-wrap gap-2">
              {c.slugs.map((s) => (
                <Link key={s} href={`/product/${s}`} className="rounded-full bg-black/70 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur hover:bg-flame hover:text-black">{bySlug(s).name.replace('Forge 01 ', '')}, ${bySlug(s).price}</Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
