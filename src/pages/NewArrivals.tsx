import { useProducts, useCategories } from '@/hooks/use-queries';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGrid, ProductGridSkeleton } from '@/components/common/ProductGrid';
import { PageHero } from '@/components/common/PageHero';
import { QuickView } from '@/components/product/QuickView';
import { useState } from 'react';
import type { Product } from '@/types';

export default function NewArrivals() {
  const { data: products, isLoading } = useProducts({ is_new: true });
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  return (
    <>
      <PageHero title="New Arrivals" subtitle="The latest frames, fresh from the atelier" breadcrumb="New In" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {isLoading ? (
          <ProductGridSkeleton />
        ) : products && products.length > 0 ? (
          <ProductGrid>
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onQuickView={(prod) => { setQuickViewProduct(prod); setQuickViewOpen(true); }} />
            ))}
          </ProductGrid>
        ) : (
          <p className="text-center text-muted-foreground py-20">No new arrivals yet. Check back soon.</p>
        )}
      </section>
      <QuickView product={quickViewProduct} open={quickViewOpen} onOpenChange={setQuickViewOpen} />
    </>
  );
}
