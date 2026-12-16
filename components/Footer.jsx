import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-4 pt-12 md:px-10">
      <div className="grid gap-8 text-sm md:grid-cols-3">
        <p className="max-w-xs text-lg font-semibold text-white">Built to hit hard. Black, silver and electric orange, every time.</p>
        <nav className="flex flex-col gap-2">
          <Link href="/#technology" className="hover:text-flame">Technology</Link>
          <Link href="/#lab" className="hover:text-flame">Build yours</Link>
          <Link href="/#drop" className="hover:text-flame">The drop</Link>
          <Link href="/#shop" className="hover:text-flame">Shop</Link>
        </nav>
        <p className="text-steel">HAMMER is a concept store. Prices and drops are placeholders. 3D shoe adapted (recolored, relabeled) from “Materials Variants Shoe” © 2020 Shopify, <a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>.</p>
      </div>
      <p aria-hidden className="mt-10 translate-y-[18%] select-none bg-gradient-to-b from-silver to-black bg-clip-text text-center text-[15.6vw] font-black leading-[.8] tracking-[-.04em] font-stretch-expanded text-transparent">HAMMER</p>
    </footer>
  );
}
