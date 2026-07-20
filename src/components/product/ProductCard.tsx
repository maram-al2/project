import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '@/types';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { formatPrice, discountPercent } from '@/lib/format';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

interface ProductCardProps {
  product: Product;
  index?: number;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, index = 0, onQuickView }: ProductCardProps) {
  const { has, toggle } = useWishlist();
  const { add } = useCart();
  const { session } = useAuth();
  const inWishlist = has(product.id);
  const image = product.product_images?.[0]?.image_url;
  const hasDiscount = product.discount_price && product.discount_price < product.price;
  const pct = discountPercent(product.price, product.discount_price);

  async function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!session) { toast.error('Sign in to save items to your wishlist.'); return; }
    try {
      await toggle(product.id);
      toast.success(inWishlist ? 'Removed from wishlist' : 'Saved to wishlist');
    } catch {
      toast.error('Could not update wishlist');
    }
  }

  async function handleAddCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!session) { toast.error('Sign in to add items to your cart.'); return; }
    try {
      await add(product.id, 1, product.colors[0] ?? null);
      toast.success(`${product.name} added to cart`);
    } catch {
      toast.error('Could not add to cart');
    }
  }

  function handleQuickView(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
    >
      <Link to={`/product/${product.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl bg-secondary/40 aspect-[4/5]">
          {image && (
            <img
              src={image}
              alt={product.product_images?.[0]?.alt_text ?? product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.is_new && (
              <span className="bg-primary text-primary-foreground text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full">New</span>
            )}
            {hasDiscount && (
              <span className="bg-accent text-accent-foreground text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full">-{pct}%</span>
            )}
            {product.is_best_seller && (
              <span className="bg-background text-foreground text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border border-border">Bestseller</span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={cn(
              'absolute top-3 right-3 p-2 rounded-full glass shadow-luxe transition-all hover:scale-110',
              inWishlist ? 'text-accent' : 'text-foreground'
            )}
            aria-label="Toggle wishlist"
          >
            <Heart className={cn('h-4 w-4', inWishlist && 'fill-current')} />
          </button>

          {/* Hover actions */}
          <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleAddCart}
              className="flex-1 bg-primary text-primary-foreground text-xs font-medium tracking-wide uppercase py-2.5 rounded-full hover:bg-accent transition-colors flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="h-3.5 w-3.5" /> Add
            </button>
            <button
              onClick={handleQuickView}
              className="bg-background text-foreground p-2.5 rounded-full shadow-luxe hover:bg-secondary transition-colors"
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="mt-4 px-1">
          <div className="flex items-center justify-between gap-2 mb-1">
            <p className="text-xs text-muted-foreground uppercase tracking-widest">{product.brand?.name ?? 'Lens'}</p>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-accent text-accent" />
              <span className="text-xs text-muted-foreground">{product.rating.toFixed(1)}</span>
            </div>
          </div>
          <h3 className="font-display text-lg font-medium leading-tight group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-base font-semibold text-accent">{formatPrice(product.discount_price!)}</span>
                <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
              </>
            ) : (
              <span className="text-base font-semibold">{formatPrice(product.price)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
