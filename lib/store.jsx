'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const Store = createContext(null);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [quick, setQuick] = useState(null); // product shown in quick view
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem('hammer-bag')) || []); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem('hammer-bag', JSON.stringify(items)); } catch {}
  }, [items, ready]);

  const value = useMemo(() => {
    const add = (line) => {
      setItems((list) => {
        const hit = list.find((i) => i.id === line.id);
        return hit ? list.map((i) => (i.id === line.id ? { ...i, qty: i.qty + 1 } : i)) : [...list, { ...line, qty: 1 }];
      });
      setQuick(null);
      setOpen(true);
    };
    const setQty = (id, qty) => setItems((list) => (qty < 1 ? list.filter((i) => i.id !== id) : list.map((i) => (i.id === id ? { ...i, qty } : i))));
    return {
      items, add, setQty, open, setOpen, quick, setQuick,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
    };
  }, [items, open, quick]);

  return <Store.Provider value={value}>{children}</Store.Provider>;
}
