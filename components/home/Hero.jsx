'use client';
import { COLORWAYS } from '@/lib/colorways';
import { PRODUCTS } from '@/lib/products';
import { useStore } from '@/lib/store';
import Button from '@/components/Button';

// the gradient is clipped on each animated letter itself, so it survives the transform
const metal = 'bg-[linear-gradient(178deg,#fff_8%,#c9cdd3_34%,#565b64_55%,#d9dde3_68%,#3a3e45_96%)] bg-clip-text text-transparent';
const letters = (word) => word.split('').map((c, i) => <span key={i} data-letter className={`inline-block ${metal}`}>{c}</span>);

export default function Hero({ drag, paint, setPaint }) {
  const { setQuick } = useStore();
  const current = PRODUCTS.find((p) => COLORWAYS[p.colorway].name === paint.name) || PRODUCTS[0];
  return (
    <section data-hero className="relative h-[100svh] min-h-[560px] overflow-hidden">
      <div data-shake className="absolute inset-0">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_52%,rgba(255,90,0,.22),transparent_70%)]" />
        <h1 data-wordmark aria-label="HAMMER" className="absolute inset-x-0 top-[13svh] z-0 select-none text-center font-black leading-[.8] tracking-[-.04em] font-stretch-expanded md:top-1/2 md:-translate-y-[62%]">
          <span aria-hidden className="block text-[29vw] md:hidden">
            {['HAM', 'MER'].map((w) => <span key={w} className="flex justify-center">{letters(w)}</span>)}
          </span>
          <span aria-hidden className="hidden justify-center text-[15.4vw] md:flex">{letters('HAMMER')}</span>
        </h1>
        <div data-flash className="absolute inset-x-0 top-[52%] h-[2px] bg-flame opacity-0 shadow-[0_0_40px_8px_#ff5a00]" />
      </div>

      <div {...drag} className="absolute inset-x-0 top-[20svh] z-20 h-[46svh] cursor-grab select-none active:cursor-grabbing md:inset-x-[18%] md:top-[18svh] md:h-[58svh]" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-4 bg-gradient-to-t from-black via-black/70 to-transparent px-4 pb-5 pt-10 md:flex-row md:items-end md:justify-between md:px-10 md:pb-10">
        <div data-rise className="max-w-md">
          <p className="text-3xl font-black uppercase leading-none font-stretch-expanded text-white md:text-5xl">Forge 01</p>
          <p className="mt-2 text-sm leading-relaxed md:text-base">Struck in black, poured in silver, finished in electric orange. Drag the shoe to turn it.</p>
        </div>
        <div data-rise className="flex flex-col gap-3 md:items-end">
          <div className="pointer-events-auto flex items-center gap-2">
            {PRODUCTS.map((p) => {
              const c = COLORWAYS[p.colorway];
              const on = c.name === paint.name;
              return (
                <button key={p.slug} onClick={() => setPaint(c)} aria-label={`${c.name} colorway`} aria-pressed={on}
                  className={`size-9 rounded-full border-2 transition-transform hover:scale-110 ${on ? 'scale-110 border-white' : 'border-white/20'}`}
                  style={{ background: `linear-gradient(135deg, ${c.upper.color} 0 45%, ${c.accent.color} 45% 62%, ${c.sole.color} 62%)` }} />
              );
            })}
            <span className="ml-2 text-sm font-semibold text-white">{paint.name}</span>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setQuick(current)}>Shop this pair, ${current.price}</Button>
            <Button variant="ghost" className="max-md:hidden" onClick={() => document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' })}>Take it apart</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
