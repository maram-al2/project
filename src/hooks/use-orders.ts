import { useQuery } from '@tanstack/react-query';
import { fetchOrders, fetchOrder } from '@/services/commerce';
import { useAuth } from '@/contexts/AuthContext';

export function useOrders() {
  const { session } = useAuth();
  return useQuery({
    queryKey: ['orders'],
    queryFn: fetchOrders,
    enabled: !!session,
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => fetchOrder(id),
    enabled: !!id,
  });
}
