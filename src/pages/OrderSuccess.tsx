import { useParams, Link } from 'react-router-dom';
import { useOrder } from '@/hooks/use-orders';
import { formatPrice } from '@/lib/format';
import { CheckCircle2, Package, Truck, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrderSuccess() {
  const { id } = useParams<{ id: string }>();
  const { data: order } = useOrder(id ?? '');

  return (
    <section className="min-h-[70vh] flex items-center py-16">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </motion.div>
        <h1 className="font-display text-4xl font-medium mb-3">Order Confirmed</h1>
        <p className="text-muted-foreground mb-8">Thank you for your purchase. A confirmation email is on its way.</p>

        {order && (
          <div className="bg-secondary/30 rounded-2xl p-6 text-left mb-8">
            <div className="flex justify-between mb-4">
              <span className="text-sm text-muted-foreground">Order Number</span>
              <span className="font-medium">{order.order_number}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-sm text-muted-foreground">Status</span>
              <span className="font-medium capitalize">{order.status}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="font-semibold">{formatPrice(order.total)}</span>
            </div>
            <div className="h-px bg-border my-4" />
            <h4 className="text-sm font-medium mb-3">Items</h4>
            <div className="space-y-2">
              {order.order_items?.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/dashboard" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-accent transition-colors">
            <Package className="h-4 w-4" /> View Orders
          </Link>
          <Link to="/shop" className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-full text-sm font-medium hover:border-accent transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
