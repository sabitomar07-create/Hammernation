'use client';
import { motion } from 'framer-motion';

// Page transition: a silver-edged orange shutter lifts off each new route.
export default function Template({ children }) {
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[70] border-b-8 border-silver bg-flame motion-reduce:hidden"
        initial={{ y: 0 }} animate={{ y: '-102%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} />
      {children}
    </>
  );
}
