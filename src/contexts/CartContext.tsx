import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './AuthContext';
import { fetchCart, addToCart as svcAdd, updateCartItem as svcUpdate, removeFromCart as svcRemove, clearCart as svcClear } from '@/services/commerce';
import type { CartItem } from '@/types';

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  loading: boolean;
  add: (productId: string, quantity?: number, color?: string | null) => Promise<void>;
  update: (id: string, quantity: number) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clear: () => Promise<void>;
  refresh: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!session) { setItems([]); return; }
    setLoading(true);
    try {
      const data = await fetchCart();
      setItems(data);
    } catch (err) {
      console.error('Cart load failed', err);
    } finally {
      setLoading(false);
    }
  }, [session]);

  useEffect(() => {
    refresh();
    if (!session) return;
    const channel = supabase
      .channel('cart-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cart' }, () => refresh())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [refresh, session]);

  const add = useCallback(async (productId: string, quantity = 1, color: string | null = null) => {
    await svcAdd(productId, quantity, color);
    await refresh();
  }, [refresh]);

  const update = useCallback(async (id: string, quantity: number) => {
    await svcUpdate(id, quantity);
    await refresh();
  }, [refresh]);

  const remove = useCallback(async (id: string) => {
    await svcRemove(id);
    await refresh();
  }, [refresh]);

  const clear = useCallback(async () => {
    await svcClear();
    await refresh();
  }, [refresh]);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => {
    const price = i.product?.discount_price ?? i.product?.price ?? 0;
    return sum + price * i.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ items, count, subtotal, loading, add, update, remove, clear, refresh }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
