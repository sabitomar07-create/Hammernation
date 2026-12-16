'use client';
import { StoreProvider } from '@/lib/store';
import Nav from './Nav';
import CartDrawer from './CartDrawer';
import QuickView from './QuickView';

export default function Shell({ children }) {
  return (
    <StoreProvider>
      <Nav />
      {children}
      <QuickView />
      <CartDrawer />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-30" />
    </StoreProvider>
  );
}
