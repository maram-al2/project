import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './AuthContext';
import { fetchWishlist, addToWishlist as svcAdd, removeFromWishlist as svcRemove } from '@/services/commerce';
import type { WishlistItem } from '@/types';

interface WishlistContextValue {
  items: WishlistItem[];
  ids: Set<string>;
  count: number;
  loading: boolean;
  toggle: (productId: string) => Promise<void>;
  has: (productId: string) => boolean;
  refresh: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!session) { setItems([]); return; }
    setLoading(true);
    try {
      const data = await fetchWishlist();
      setItems(data);
    } catch (err) {
      console.error('Wishlist load failed', err);
    } finally {
      setLoading(false);
    }
  }, [session]);

  useEffect(() => {
    refresh();
    if (!session) return;
    const channel = supabase
      .channel('wishlist-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'wishlist' }, () => refresh())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [refresh, session]);

  const toggle = useCallback(async (productId: string) => {
    const existing = items.find((i) => i.product_id === productId);
    if (existing) {
      await svcRemove(productId);
    } else {
      await svcAdd(productId);
    }
    await refresh();
  }, [items, refresh]);

  const ids = new Set(items.map((i) => i.product_id));
  const has = (productId: string) => ids.has(productId);

  return (
    <WishlistContext.Provider value={{ items, ids, count: items.length, loading, toggle, has, refresh }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
