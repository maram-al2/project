import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { useSiteSettings } from '@/hooks/use-queries';
import { placeOrder, type CheckoutInput } from '@/services/commerce';
import { fetchCouponByCode } from '@/services/catalog';
import { formatPrice } from '@/lib/format';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Tag, ArrowRight, Loader2 } from 'lucide-react';
import { PageHero } from '@/components/common/PageHero';
import { motion } from 'framer-motion';

const schema = z.object({
  shipping_name: z.string().min(2, 'Required'),
  shipping_email: z.string().email('Valid email required'),
  shipping_phone: z.string().min(6, 'Required'),
  shipping_address: z.string().min(5, 'Required'),
  shipping_city: z.string().min(2, 'Required'),
  shipping_state: z.string().min(2, 'Required'),
  shipping_zip: z.string().min(3, 'Required'),
  shipping_country: z.string().min(2, 'Required'),
  notes: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { data: settings } = useSiteSettings();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const shipping = subtotal >= (settings?.free_shipping_threshold ?? 150) ? 0 : (settings?.default_shipping_cost ?? 15);
  const discount = appliedCoupon?.discount ?? 0;
  const total = Math.max(0, subtotal + shipping - discount);

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  async function applyCoupon() {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      const coupon = await fetchCouponByCode(couponCode);
      if (!coupon) { toast.error('Invalid coupon code'); return; }
      if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) { toast.error('Coupon has expired'); return; }
      if (coupon.min_order && subtotal < coupon.min_order) { toast.error(`Minimum order of ${formatPrice(coupon.min_order)} required`); return; }
      let disc = 0;
      if (coupon.type === 'percentage') disc = (subtotal * coupon.value) / 100;
      else disc = coupon.value;
      setAppliedCoupon({ code: coupon.code, discount: disc });
      toast.success(`Coupon ${coupon.code} applied`);
    } catch {
      toast.error('Could not apply coupon');
    } finally {
      setCouponLoading(false);
    }
  }

  async function onSubmit(data: FormData) {
    setPlacing(true);
    try {
      const input: CheckoutInput = {
        items: items.map((i) => ({
          product_id: i.product_id,
          name: i.product?.name ?? '',
          image_url: i.product?.product_images?.[0]?.image_url ?? null,
          price: i.product?.discount_price ?? i.product?.price ?? 0,
          quantity: i.quantity,
          color: i.color,
        })),
        subtotal,
        discount,
        shipping,
        total,
        coupon_code: appliedCoupon?.code ?? null,
        shipping_name: data.shipping_name,
        shipping_email: data.shipping_email,
        shipping_phone: data.shipping_phone,
        shipping_address: data.shipping_address,
        shipping_city: data.shipping_city,
        shipping_state: data.shipping_state,
        shipping_zip: data.shipping_zip,
        shipping_country: data.shipping_country,
        notes: data.notes ?? null,
      };
      const order = await placeOrder(input);
      await clear();
      toast.success('Order placed successfully');
      navigate(`/order-success/${order?.id ?? ''}`);
    } catch (err: any) {
      toast.error(err?.message ?? 'Could not place order');
    } finally {
      setPlacing(false);
    }
  }

  return (
    <>
      <PageHero title="Checkout" breadcrumb="Checkout" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-[1fr_380px] gap-10">
          {/* Shipping form */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-medium">Shipping Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full Name" error={errors.shipping_name}>
                <input {...register('shipping_name')} className="input" />
              </Field>
              <Field label="Email" error={errors.shipping_email}>
                <input type="email" {...register('shipping_email')} className="input" />
              </Field>
              <Field label="Phone" error={errors.shipping_phone}>
                <input {...register('shipping_phone')} className="input" />
              </Field>
              <Field label="Country" error={errors.shipping_country}>
                <input defaultValue="United States" {...register('shipping_country')} className="input" />
              </Field>
              <Field label="Address" error={errors.shipping_address} className="sm:col-span-2">
                <input {...register('shipping_address')} className="input" />
              </Field>
              <Field label="City" error={errors.shipping_city}>
                <input {...register('shipping_city')} className="input" />
              </Field>
              <Field label="State / Province" error={errors.shipping_state}>
                <input {...register('shipping_state')} className="input" />
              </Field>
              <Field label="ZIP / Postal Code" error={errors.shipping_zip}>
                <input {...register('shipping_zip')} className="input" />
              </Field>
            </div>
            <Field label="Order Notes (optional)" error={errors.notes}>
              <textarea {...register('notes')} rows={3} className="input" />
            </Field>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-28 h-fit p-6 rounded-2xl bg-secondary/30 space-y-4">
            <h3 className="font-display text-xl font-medium">Your Order</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {items.map((i) => (
                <div key={i.id} className="flex gap-3 text-sm">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                    {i.product?.product_images?.[0]?.image_url && <img src={i.product.product_images[0].image_url} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="line-clamp-1">{i.product?.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {i.quantity} {i.color ? `· ${i.color}` : ''}</p>
                  </div>
                  <span className="font-medium">{formatPrice((i.product?.discount_price ?? i.product?.price ?? 0) * i.quantity)}</span>
                </div>
              ))}
            </div>

            {/* Coupon */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon code"
                  className="w-full pl-10 pr-3 py-2.5 rounded-full bg-background border border-border text-sm outline-none focus:border-accent"
                />
              </div>
              <button type="button" onClick={applyCoupon} disabled={couponLoading} className="px-4 py-2.5 rounded-full border border-border text-sm hover:border-accent transition-colors">
                {couponLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Apply'}
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              <Row label="Shipping" value={shipping === 0 ? 'Free' : formatPrice(shipping)} />
              {discount > 0 && <Row label="Discount" value={`-${formatPrice(discount)}`} accent />}
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between">
              <span className="font-medium">Total</span>
              <span className="font-semibold text-lg">{formatPrice(total)}</span>
            </div>

            <button
              type="submit"
              disabled={placing}
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {placing ? <><Loader2 className="h-4 w-4 animate-spin" /> Placing Order...</> : <>Place Order <ArrowRight className="h-4 w-4" /></>}
            </button>
          </aside>
        </form>
      </section>
    </>
  );
}

function Field({ label, error, children, className }: { label: string; error?: any; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="text-xs font-medium uppercase tracking-wide mb-2 block">{label}</label>
      {children}
      {error && <p className="text-xs text-destructive mt-1">{error.message}</p>}
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? 'text-accent font-medium' : 'font-medium'}>{value}</span>
    </div>
  );
}
