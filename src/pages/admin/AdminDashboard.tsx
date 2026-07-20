import { useAdminProducts, useAdminOrders, useAdminProfiles, useAdminReviews } from '@/hooks/use-admin';
import { formatPrice } from '@/lib/format';
import { Package, ShoppingCart, Users, Star, TrendingUp, DollarSign, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { data: products } = useAdminProducts();
  const { data: orders } = useAdminOrders();
  const { data: profiles } = useAdminProfiles();
  const { data: reviews } = useAdminReviews();

  const revenue = orders?.reduce((sum, o) => sum + Number(o.total), 0) ?? 0;
  const pendingOrders = orders?.filter((o) => o.status === 'pending').length ?? 0;
  const lowStock = products?.filter((p) => p.stock < 10).length ?? 0;
  const pendingReviews = reviews?.filter((r) => !r.approved).length ?? 0;

  const stats = [
    { label: 'Total Revenue', value: formatPrice(revenue), icon: DollarSign, change: '+12.5%' },
    { label: 'Orders', value: orders?.length ?? 0, icon: ShoppingCart, change: '+8.2%' },
    { label: 'Products', value: products?.length ?? 0, icon: Package, change: `${lowStock} low stock` },
    { label: 'Customers', value: profiles?.length ?? 0, icon: Users, change: '+5.1%' },
  ];

  const recentOrders = orders?.slice(0, 5) ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-medium">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back. Here is what is happening at Lens.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 rounded-2xl bg-background border border-border"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <stat.icon className="h-5 w-5 text-accent" />
              </div>
              <span className="text-xs text-muted-foreground">{stat.change}</span>
            </div>
            <p className="text-2xl font-semibold">{stat.value}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Alerts */}
      <div className="grid sm:grid-cols-3 gap-4">
        <AlertCard icon={Clock} label="Pending Orders" value={pendingOrders} to="/admin/orders" />
        <AlertCard icon={Package} label="Low Stock Items" value={lowStock} to="/admin/products" />
        <AlertCard icon={Star} label="Reviews to Approve" value={pendingReviews} to="/admin/reviews" />
      </div>

      {/* Recent orders */}
      <div className="p-6 rounded-2xl bg-background border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl font-medium">Recent Orders</h3>
          <Link to="/admin/orders" className="text-sm text-accent hover:underline">View all</Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-muted-foreground uppercase tracking-wide border-b border-border">
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border/50">
                    <td className="py-3 font-medium">{order.order_number}</td>
                    <td className="py-3 text-muted-foreground">{order.shipping_name ?? '—'}</td>
                    <td className="py-3"><StatusBadge status={order.status} /></td>
                    <td className="py-3 text-right font-medium">{formatPrice(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function AlertCard({ icon: Icon, label, value, to }: { icon: any; label: string; value: number; to: string }) {
  return (
    <Link to={to} className="p-5 rounded-2xl bg-background border border-border hover:border-accent transition-colors flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-accent" />
      </div>
      <div>
        <p className="text-2xl font-semibold">{value}</p>
        <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
      </div>
    </Link>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
  };
  return <span className={`text-xs px-2.5 py-1 rounded-full capitalize ${colors[status] ?? 'bg-gray-100 text-gray-800'}`}>{status}</span>;
}
