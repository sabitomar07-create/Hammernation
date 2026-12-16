'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import { asset } from '@/lib/assets';
import Button from './Button';

const FREE_SHIPPING = 400;

export default function CartDrawer() {
  const { items, open, setOpen, setQty, total } = useStore();
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    if (!open) return setNotice(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.button aria-label="Close bag" className="absolute inset-0 bg-black/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside role="dialog" aria-label="Your bag" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 34, stiffness: 320 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-coal">
            <div className="flex items-center justify-between p-6">
              <h2 className="text-2xl font-black uppercase font-stretch-expanded text-white">Your bag</h2>
              <button autoFocus onClick={() => setOpen(false)} className="min-h-11 text-sm underline underline-offset-4">Close</button>
            </div>
            <div className="px-6">
              <p className="text-sm">{total >= FREE_SHIPPING ? 'Shipping is free on this order.' : `Add $${FREE_SHIPPING - total} more for free shipping.`}</p>
              <div className="mt-2 h-1 overflow-hidden rounded bg-white/10">
                <motion.div className="h-full bg-flame" animate={{ width: `${Math.min(100, (total / FREE_SHIPPING) * 100)}%` }} />
              </div>
            </div>
            <ul className="flex-1 overflow-y-auto overscroll-contain p-6">
              {!items.length && <li className="text-steel">Your bag is empty. Pick a pair and it will show up here.</li>}
              <AnimatePresence initial={false}>
                {items.map((i) => (
                  <motion.li key={i.id} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} className="mb-4 flex gap-4 rounded-2xl bg-black p-3">
                    <img src={asset(`/shots/${i.colorway}-side.webp`)} alt="" className="h-20 w-28 object-cover" />
                    <div className="flex-1">
                      <p className="font-bold text-white">{i.name}</p>
                      <p className="text-sm text-steel">Size EU {i.size}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <button aria-label="Remove one" onClick={() => setQty(i.id, i.qty - 1)} className="size-9 rounded-full border border-white/20">−</button>
                          <span className="w-7 text-center text-white">{i.qty}</span>
                          <button aria-label="Add one" onClick={() => setQty(i.id, i.qty + 1)} className="size-9 rounded-full border border-white/20">+</button>
                        </div>
                        <span className="font-bold text-white">${i.price * i.qty}</span>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="border-t border-white/10 p-6">
              <div className="mb-4 flex justify-between text-lg font-bold text-white"><span>Subtotal</span><span>${total}</span></div>
              <Button className="w-full" disabled={!items.length} onClick={() => setNotice(true)}>Check out</Button>
              {notice && <p role="status" className="mt-3 text-sm">This is a preview store, so checkout is not connected. Nothing has been charged.</p>}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
