const CHAPTERS = [
  { zone: 'mesh', title: ['Open', 'weave'], side: 'left', text: 'A honeycomb mesh covers the forefoot and flanks. Air gets in, shape stays put.',
    specs: [['Construction', 'Engineered mesh'], ['Feel', 'Light and breathable']] },
  { zone: 'sole', title: ['Strike', 'plate'], side: 'right', text: 'Anvil foam runs heel to toe in one piece, with the name pressed into its side.',
    specs: [['Midsole', 'Full-length Anvil foam'], ['Finish', 'Textured, pebble grain']] },
  { zone: 'upper', title: ['Stitched', 'to hold'], side: 'left', text: 'Laces run through ringed eyelets, and twin pull loops at tongue and heel get you out the door.',
    specs: [['Closure', 'Round laces'], ['Details', 'Two woven pull loops']] },
  { zone: 'accent', title: ['Heat', 'marks'], side: 'right', text: 'Two bonded side straps and a glossy heel clip catch every light in the street.',
    specs: [['Side straps', 'Edge-stitched'], ['Heel', 'High-shine clip']] },
];

export default function Chapters() {
  return (
    <div id="technology">
      {CHAPTERS.map((c) => (
        <section key={c.zone} data-zone={c.zone} className={`pointer-events-none relative flex h-[100svh] min-h-[560px] items-end px-4 pb-6 md:items-center md:px-10 md:pb-0 ${c.side === 'right' ? 'md:justify-end' : ''}`}>
          <div className="relative z-20 w-full rounded-3xl bg-black/55 p-5 backdrop-blur-md md:w-[38%] md:bg-transparent md:p-0 md:backdrop-blur-none md:[text-shadow:0_2px_24px_#000]">
            <h2 className="text-[11vw] font-black uppercase leading-[.9] font-stretch-expanded text-white md:text-[4.7vw]">
              {c.title.map((line) => (
                <span key={line} className="block overflow-hidden pb-[.04em]"><span data-line className="block">{line}</span></span>
              ))}
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed md:mt-6 md:text-lg">{c.text}</p>
            <dl className="mt-4 max-w-md border-t border-white/15 md:mt-8">
              {c.specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-white/15 py-2 text-sm md:py-3">
                  <dt className="text-steel">{k}</dt><dd className="text-right font-semibold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
    </div>
  );
}
