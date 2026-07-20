import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Check } from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice, discountPercent } from '@/lib/format';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface QuickViewProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickView({ product, open, onOpenChange }: QuickViewProps) {
  const { add } = useCart();
  const { session } = useAuth();
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  if (!product) return null;

  const image = product.product_images?.[0]?.image_url;
  const hasDiscount = product.discount_price && product.discount_price < product.price;
  const pct = discountPercent(product.price, product.discount_price);
  const color = selectedColor ?? product.colors[0] ?? null;

  async function handleAdd() {
    if (!session) { toast.error('Sign in to add items to your cart.'); return; }
    try {
      await add(product!.id, 1, color);
      toast.success(`${product!.name} added to cart`);
      onOpenChange(false);
    } catch {
      toast.error('Could not add to cart');
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>{product.description}</DialogDescription>
        </DialogHeader>
        <div className="grid md:grid-cols-2">
          <div className="aspect-square md:aspect-auto bg-secondary/40">
            {image && <img src={image} alt={product.name} className="w-full h-full object-cover" />}
          </div>
          <div className="p-8 flex flex-col">
            <p className="text-xs tracking-widest uppercase text-accent mb-2">{product.brand?.name}</p>
            <h2 className="font-display text-2xl font-medium mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={cn('h-3.5 w-3.5', i < Math.round(product.rating) ? 'fill-accent text-accent' : 'text-muted-foreground/30')} />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({product.review_count} reviews)</span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              {hasDiscount ? (
                <>
                  <span className="text-2xl font-semibold text-accent">{formatPrice(product.discount_price!)}</span>
                  <span className="text-base text-muted-foreground line-through">{formatPrice(product.price)}</span>
                  <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">-{pct}%</span>
                </>
              ) : (
                <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
              )}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4 mb-6">{product.description}</p>

            {product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-medium uppercase tracking-wide mb-2">Color</p>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={cn(
                        'px-3 py-1.5 text-xs rounded-full border transition-all',
                        color === c ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-accent'
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
              <Spec label="Frame" value={product.frame_material} />
              <Spec label="Lens" value={product.lens_material} />
              <Spec label="UV Protection" value={product.uv_protection ? 'Yes' : 'No'} />
              <Spec label="Polarized" value={product.polarized ? 'Yes' : 'No'} />
            </div>

            <div className="mt-auto flex gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 bg-primary text-primary-foreground py-3 rounded-full text-sm font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" /> Add to Cart
              </button>
              <Link
                to={`/product/${product.slug}`}
                onClick={() => onOpenChange(false)}
                className="px-5 py-3 border border-border rounded-full text-sm hover:border-primary transition-colors"
              >
                Details
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Spec({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex items-center gap-1.5">
      <Check className="h-3 w-3 text-accent" />
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium">{value ?? '—'}</span>
    </div>
  );
}
