'use client';
import { useState } from 'react';
import { COLORWAYS, SWATCHES, ZONES } from '@/lib/colorways';
import { asset } from '@/lib/assets';
import Buy from '@/components/Buy';

export default function Lab({ drag, paint, setPaint }) {
  const [zone, setZone] = useState('accent');
  const apply = ({ color, metal, rough }) => setPaint((p) => ({ ...p, name: 'Custom', [zone]: { color, metal, rough } }));
  const custom = paint.name === 'Custom';
  const base = custom ? 'forge' : paint.name.toLowerCase();
  const code = ZONES.map((z) => paint[z.key].color.slice(1)).join('-');
  const product = { slug: custom ? 'forge-01-custom' : `forge-01-${base}`, key: custom ? code : '', name: custom ? 'Forge 01 Custom' : `Forge 01 ${paint.name}`, price: custom ? 275 : 240, colorway: base };

  return (
    <section id="lab" className="pointer-events-none relative flex min-h-[100svh] flex-col justify-end md:justify-center md:px-10">
      <div {...drag} className="pointer-events-auto absolute inset-x-0 top-16 z-20 h-[30svh] cursor-grab active:cursor-grabbing md:left-[45%] md:top-[15%] md:h-[70%]" />
      <div className="pointer-events-auto relative z-20 rounded-t-3xl border border-white/10 bg-black/75 p-4 backdrop-blur-md md:w-[30rem] md:rounded-3xl md:p-7">
        <h2 className="text-3xl font-black uppercase leading-none font-stretch-expanded text-white md:text-5xl">Forge your own</h2>
        <p className="mt-2 text-sm text-steel">Pick a part, then a finish. The shoe updates as you go.</p>
        <div className="mt-4 flex gap-1.5 overflow-x-auto" role="tablist" aria-label="Part of the shoe">
          {ZONES.map((z) => (
            <button key={z.key} role="tab" aria-selected={zone === z.key} onClick={() => setZone(z.key)}
              className={`min-h-10 shrink-0 rounded-full px-3.5 text-sm font-semibold transition-colors ${zone === z.key ? 'bg-silver text-black' : 'bg-white/8 hover:bg-white/15'}`}>
              {z.key === 'sole' ? 'Sole' : z.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3">
          {SWATCHES.map((s) => (
            <button key={s.name} onClick={() => apply(s)} aria-label={s.name} title={s.name} aria-pressed={paint[zone].color === s.color}
              className={`size-10 rounded-full border-2 transition-transform hover:scale-110 ${paint[zone].color === s.color ? 'border-flame' : 'border-white/20'}`}
              style={{ background: s.metal > 0.5 ? `linear-gradient(135deg,#fff,${s.color} 45%,#333 100%)` : s.color }} />
          ))}
          <button onClick={() => setPaint(COLORWAYS.forge)} className="ml-auto text-sm underline underline-offset-4">Reset</button>
        </div>
        <div className="mt-4"><Buy product={product} id="lab-size" /></div>
      </div>
    </section>
  );
}
