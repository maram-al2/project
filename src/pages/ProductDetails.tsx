import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useProduct, useRelatedProducts, useProductReviews } from '@/hooks/use-queries';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';
import { formatPrice, discountPercent } from '@/lib/format';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGrid } from '@/components/common/ProductGrid';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, Check, Truck, Shield, RefreshCw, Minus, Plus, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(slug ?? '');
  const { data: related } = useRelatedProducts(product?.id ?? '', product?.category_id ?? null);
  const { data: reviews } = useProductReviews(product?.id ?? '');
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const { session } = useAuth();

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    setSelectedColor(product?.colors[0] ?? null);
  }, [product?.id]);

  if (isLoading) {
    return <div className="container mx-auto px-4 py-32 text-center text-muted-foreground">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="font-display text-3xl mb-4">Product not found</h1>
        <Link to="/shop" className="text-accent hover:underline">Back to shop</Link>
      </div>
    );
  }

  const images = product.product_images ?? [];
  const hasDiscount = product.discount_price && product.discount_price < product.price;
  const pct = discountPercent(product.price, product.discount_price);
  const inWishlist = has(product.id);
  const color = selectedColor ?? product.colors[0] ?? null;

  async function handleAdd() {
    if (!session) { toast.error('Sign in to add items to your cart.'); return; }
    try {
      await add(product!.id, quantity, color);
      toast.success(`${product!.name} added to cart`);
    } catch {
      toast.error('Could not add to cart');
    }
  }

  async function handleWishlist() {
    if (!session) { toast.error('Sign in to save items.'); return; }
    try {
      await toggle(product!.id);
      toast.success(inWishlist ? 'Removed from wishlist' : 'Saved to wishlist');
    } catch {
      toast.error('Could not update wishlist');
    }
  }

  return (
    <div className="pt-8">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/shop" className="hover:text-accent">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      {/* Main */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div>
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-square rounded-2xl overflow-hidden bg-secondary/40 cursor-zoom-in"
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
            >
              {images[activeImage]?.image_url && (
                <img
                  src={images[activeImage].image_url}
                  alt={images[activeImage]?.alt_text ?? product.name}
                  className={cn('w-full h-full object-cover transition-transform duration-500', zoom && 'scale-150')}
                />
              )}
              {hasDiscount && (
                <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs tracking-widest uppercase px-3 py-1 rounded-full">-{pct}%</span>
              )}
            </motion.div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-5 gap-3">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      'aspect-square rounded-xl overflow-hidden bg-secondary/40 border-2 transition-all',
                      activeImage === i ? 'border-accent' : 'border-transparent hover:border-border'
                    )}
                  >
                    <img src={img.image_url} alt={img.alt_text ?? product.name} className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:py-6">
            <p className="text-xs tracking-[0.2em] uppercase text-accent mb-3">{product.brand?.name ?? 'Lens'}</p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={cn('h-4 w-4', i < Math.round(product.rating) ? 'fill-accent text-accent' : 'text-muted-foreground/30')} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating.toFixed(1)} ({product.review_count} reviews)</span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              {hasDiscount ? (
                <>
                  <span className="text-3xl font-semibold text-accent">{formatPrice(product.discount_price!)}</span>
                  <span className="text-lg text-muted-foreground line-through">{formatPrice(product.price)}</span>
                </>
              ) : (
                <span className="text-3xl font-semibold">{formatPrice(product.price)}</span>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="mb-8">
                <p className="text-sm font-medium mb-3">Color: <span className="text-muted-foreground">{color}</span></p>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={cn(
                        'px-4 py-2 text-sm rounded-full border transition-all',
                        color === c ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-accent'
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="flex items-center border border-border rounded-full">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-3 hover:text-accent transition-colors">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 text-sm font-medium w-12 text-center">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="p-3 hover:text-accent transition-colors">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex-1 min-w-[200px] bg-primary text-primary-foreground py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" /> Add to Cart
              </button>
              <button
                onClick={handleWishlist}
                className={cn('p-3.5 rounded-full border border-border hover:border-accent transition-colors', inWishlist && 'text-accent border-accent')}
                aria-label="Wishlist"
              >
                <Heart className={cn('h-5 w-5', inWishlist && 'fill-current')} />
              </button>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-8 text-sm">
              {product.stock > 0 ? (
                <>
                  <Check className="h-4 w-4 text-green-600" />
                  <span className="text-muted-foreground">In stock — {product.stock} available</span>
                </>
              ) : (
                <span className="text-destructive">Out of stock</span>
              )}
            </div>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-8 p-6 rounded-2xl bg-secondary/30">
              <Spec label="Frame Material" value={product.frame_material} />
              <Spec label="Lens Material" value={product.lens_material} />
              <Spec label="UV Protection" value={product.uv_protection ? '100% UVA/UVB' : 'No'} />
              <Spec label="Polarized" value={product.polarized ? 'Yes' : 'No'} />
              <Spec label="Gender" value={product.gender} />
              <Spec label="SKU" value={product.sku} />
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <TrustBadge icon={Truck} label="Free shipping over $150" />
              <TrustBadge icon={Shield} label="2-year warranty" />
              <TrustBadge icon={RefreshCw} label="30-day returns" />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      {reviews && reviews.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <h2 className="font-display text-3xl font-medium mb-8">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((r) => (
              <div key={r.id} className="p-6 rounded-2xl bg-secondary/30">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn('h-4 w-4', i < r.rating ? 'fill-accent text-accent' : 'text-muted-foreground/30')} />
                  ))}
                </div>
                <h4 className="font-medium mb-1">{r.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{r.body}</p>
                <p className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related && related.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <h2 className="font-display text-3xl font-medium mb-8">You May Also Like</h2>
          <ProductGrid>
            {related.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </ProductGrid>
        </section>
      )}
    </div>
  );
}

function Spec({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className="text-sm font-medium mt-0.5">{value ?? '—'}</p>
    </div>
  );
}

function TrustBadge({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <Icon className="h-5 w-5 text-accent" />
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
