import { Link } from 'react-router-dom';
import { useWishlist } from '@/contexts/WishlistContext';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGrid } from '@/components/common/ProductGrid';
import { PageHero } from '@/components/common/PageHero';
import { Heart } from 'lucide-react';

export default function Wishlist() {
  const { items } = useWishlist();
  const products = items.map((i) => i.product).filter(Boolean) as any[];

  return (
    <>
      <PageHero title="Your Wishlist" subtitle="Eyewear you have saved for later" breadcrumb="Wishlist" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {products.length > 0 ? (
          <ProductGrid>
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </ProductGrid>
        ) : (
          <div className="text-center py-24">
            <Heart className="h-16 w-16 mx-auto text-muted-foreground/40 mb-6" />
            <p className="font-display text-2xl mb-2">Your wishlist is empty</p>
            <p className="text-muted-foreground text-sm mb-8">Tap the heart on any product to save it here.</p>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors">
              Browse Collection
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
