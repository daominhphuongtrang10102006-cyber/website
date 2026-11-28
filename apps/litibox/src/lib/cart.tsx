import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { LineItem } from './products';

interface CartCtx {
  items: LineItem[];
  count: number;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  giftMessage: string;
  setGiftMessage: (m: string) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LineItem[]>([]);
  const [giftMessage, setGiftMessage] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('litibox-cart') || '{}');
      setItems(saved.items ?? []);
      setGiftMessage(saved.giftMessage ?? '');
    } catch { /* bỏ qua */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem('litibox-cart', JSON.stringify({ items, giftMessage }));
  }, [items, giftMessage, loaded]);

  const add = (productId: string, qty = 1) => setItems(prev => {
    const found = prev.find(i => i.productId === productId);
    return found ? prev.map(i => (i.productId === productId ? { ...i, qty: i.qty + qty } : i)) : [...prev, { productId, qty }];
  });
  const setQty = (productId: string, qty: number) =>
    setItems(prev => prev.map(i => (i.productId === productId ? { ...i, qty: Math.max(1, qty) } : i)));
  const remove = (productId: string) => setItems(prev => prev.filter(i => i.productId !== productId));
  const clear = () => { setItems([]); setGiftMessage(''); };

  return (
    <Ctx.Provider value={{ items, count: items.reduce((s, i) => s + i.qty, 0), add, setQty, remove, clear, giftMessage, setGiftMessage }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart outside CartProvider');
  return c;
}
