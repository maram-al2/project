import { useAdminOrders } from '@/hooks/use-admin';
import { adminUpdateOrderStatus } from '@/services/admin';
import { useQueryClient } from '@tanstack/react-query';
import { formatPrice } from '@/lib/format';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatusBadge } from './AdminDashboard';
import { Eye, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import type { Order } from '@/types';

const statuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded'];

export default function AdminOrders() {
  const { data: orders, isLoading } = useAdminOrders();
  const qc = useQueryClient();
  const [selected, setSelected] = useState<Order | null>(null);
  const [status, setStatus] = useState('');
  const [tracking, setTracking] = useState('');
  const [saving, setSaving] = useState(false);

  function openOrder(o: Order) {
    setSelected(o);
    setStatus(o.status);
    setTracking(o.tracking_number ?? '');
  }

  async function handleUpdate() {
    if (!selected) return;
    setSaving(true);
    try {
      await adminUpdateOrderStatus(selected.id, status, tracking);
      qc.invalidateQueries({ queryKey: ['admin-orders'] });
      qc.invalidateQueries({ queryKey: ['orders'] });
      toast.success('Order updated');
      setSelected(null);
    } catch (err: any) {
      toast.error(err?.message ?? 'Could not update');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium">Orders</h1>
        <p className="text-sm text-muted-foreground mt-1">{orders?.length ?? 0} orders</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : orders?.length === 0 ? (
        <div className="p-12 rounded-2xl bg-background border border-border text-center text-muted-foreground">No orders yet.</div>
      ) : (
        <div className="rounded-2xl bg-background border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-muted-foreground uppercase tracking-wide border-b border-border bg-secondary/30">
                  <th className="px-4 py-3 font-medium">Order #</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium text-right">View</th>
                </tr>
              </thead>
              <tbody>
                {orders?.map((o) => (
                  <tr key={o.id} className="border-b border-border/50 hover:bg-secondary/20 cursor-pointer" onClick={() => openOrder(o)}>
                    <td className="px-4 py-3 font-medium">{o.order_number}</td>
                    <td className="px-4 py-3 text-muted-foreground">{o.shipping_name ?? '—'}</td>
                    <td className="px-4 py-3 text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                    <td className="px-4 py-3 font-medium">{formatPrice(o.total)}</td>
                    <td className="px-4 py-3 text-right"><Eye className="h-4 w-4 inline" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Order {selected?.order_number}</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-4 py-2">
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <Info label="Customer" value={selected.shipping_name ?? '—'} />
                <Info label="Email" value={selected.shipping_email ?? '—'} />
                <Info label="Phone" value={selected.shipping_phone ?? '—'} />
                <Info label="Date" value={new Date(selected.created_at).toLocaleString()} />
                <Info label="Address" value={`${selected.shipping_address ?? ''}, ${selected.shipping_city ?? ''}, ${selected.shipping_state ?? ''} ${selected.shipping_zip ?? ''}`} />
                <Info label="Coupon" value={selected.coupon_code ?? 'None'} />
              </div>

              <div className="border-t border-border pt-4">
                <h4 className="font-medium mb-2">Items</h4>
                <div className="space-y-2">
                  {selected.order_items?.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.name} × {item.quantity} {item.color ? `(${item.color})` : ''}</span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border mt-3 pt-3 space-y-1 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(selected.subtotal)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Discount</span><span>{formatPrice(selected.discount)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{formatPrice(selected.shipping)}</span></div>
                  <div className="flex justify-between font-semibold text-base pt-1"><span>Total</span><span>{formatPrice(selected.total)}</span></div>
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                <div>
                  <Label>Status</Label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>{statuses.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Tracking Number</Label>
                  <Input value={tracking} onChange={(e) => setTracking(e.target.value)} className="mt-1.5" />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
            <Button onClick={handleUpdate} disabled={saving}>{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Update Order'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
