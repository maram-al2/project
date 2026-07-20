import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/format';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageHero } from '@/components/common/PageHero';

export default function Cart() {
  const { items, subtotal, update, remove, loading } = useCart();
  const navigate = useNavigate();

  if (loading && items.length === 0) {
    return <div className="container mx-auto px-4 py-32 text-center text-muted-foreground">Loading cart...</div>;
  }

  if (items.length === 0) {
    return (
      <>
        <PageHero title="Your Cart" breadcrumb="Cart" />
        <div className="container mx-auto px-4 pb-24 text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground/40 mb-6" />
          <p className="font-display text-2xl mb-2">Your cart is empty</p>
          <p className="text-muted-foreground text-sm mb-8">Discover eyewear worth wearing.</p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors">
            Browse Collection <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero title="Your Cart" breadcrumb="Cart" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-[1fr_360px] gap-10">
          {/* Items */}
          <div className="space-y-4">
            {items.map((item) => {
              const price = item.product?.discount_price ?? item.product?.price ?? 0;
              const image = item.product?.product_images?.[0]?.image_url;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4 p-4 rounded-2xl bg-secondary/30"
                >
                  <Link to={`/product/${item.product?.slug}`} className="w-24 h-24 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                    {image && <img src={image} alt={item.product?.name} className="w-full h-full object-cover" />}
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">{item.product?.brand?.name}</p>
                    <Link to={`/product/${item.product?.slug}`} className="font-display text-lg font-medium hover:text-accent transition-colors line-clamp-1">
                      {item.product?.name}
                    </Link>
                    {item.color && <p className="text-xs text-muted-foreground mt-0.5">Color: {item.color}</p>}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border rounded-full">
                        <button onClick={() => update(item.id, Math.max(1, item.quantity - 1))} className="p-2 hover:text-accent">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => update(item.id, item.quantity + 1)} className="p-2 hover:text-accent">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold">{formatPrice(price * item.quantity)}</span>
                        <button onClick={() => remove(item.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-28 h-fit p-6 rounded-2xl bg-secondary/30 space-y-4">
            <h3 className="font-display text-xl font-medium">Order Summary</h3>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium">{subtotal >= 150 ? 'Free' : formatPrice(15)}</span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between">
              <span className="font-medium">Total</span>
              <span className="font-semibold text-lg">{formatPrice(subtotal + (subtotal >= 150 ? 0 : 15))}</span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/shop" className="block text-center text-sm text-muted-foreground hover:text-accent transition-colors">
              Continue Shopping
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
