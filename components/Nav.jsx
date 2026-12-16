'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/lib/store';

export default function Nav() {
  const { count, setOpen } = useStore();
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between bg-gradient-to-b from-black via-black/70 to-transparent px-4 md:h-20 md:px-10">
      <Link href="/" className="text-xl font-black font-stretch-expanded tracking-tight text-white md:text-2xl">HAMMER</Link>
      <nav className="hidden gap-9 text-sm font-medium md:flex">
        {[['Technology', '/#technology'], ['Build yours', '/#lab'], ['The drop', '/#drop'], ['Shop', '/#shop']].map(([label, href]) => (
          <Link key={href} href={href} className="relative py-2 text-silver transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-flame after:transition-transform hover:text-white hover:after:scale-x-100">{label}</Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <Link href="/#shop" className="text-sm font-medium md:hidden">Shop</Link>
        <button onClick={() => setOpen(true)} className="flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-black/50 pl-4 pr-1.5 text-sm font-semibold text-white backdrop-blur hover:border-flame">
          Bag
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={count} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }} className="grid size-8 place-items-center rounded-full bg-flame text-black">{count}</motion.span>
          </AnimatePresence>
        </button>
      </div>
    </header>
  );
}
