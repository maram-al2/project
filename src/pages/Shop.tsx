import { useSearchParams } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { useProducts, useCategories, useBrands } from '@/hooks/use-queries';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGrid, ProductGridSkeleton } from '@/components/common/ProductGrid';
import { PageHero } from '@/components/common/PageHero';
import { QuickView } from '@/components/product/QuickView';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SlidersHorizontal, X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '@/types';
import { cn } from '@/lib/utils';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const { data: categories } = useCategories();
  const { data: brands } = useBrands();

  const categorySlug = searchParams.get('category') ?? undefined;
  const brandSlug = searchParams.get('brand') ?? undefined;
  const search = searchParams.get('search') ?? undefined;
  const onSale = searchParams.get('on_sale') === 'true';
  const sort = (searchParams.get('sort') as any) ?? 'newest';

  const categoryId = useMemo(() => categories?.find((c) => c.slug === categorySlug)?.id, [categories, categorySlug]);
  const brandId = useMemo(() => brands?.find((b) => b.slug === brandSlug)?.id, [brands, brandSlug]);

  const { data: products, isLoading } = useProducts({
    category: categoryId,
    brand: brandId,
    search,
    on_sale: onSale,
    sort,
  });

  function setParam(key: string, value: string | null) {
    const next = new URLSearchParams(searchParams);
    if (value === null) next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  }

  function openQuickView(p: Product) {
    setQuickViewProduct(p);
    setQuickViewOpen(true);
  }

  const activeFilters = [categorySlug, brandSlug, onSale ? 'on_sale' : null].filter(Boolean) as string[];

  return (
    <>
      <PageHero
        title="The Collection"
        subtitle="Explore our full range of handcrafted luxury eyewear"
        breadcrumb="Shop"
      />

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            onClick={() => setShowFilters((s) => !s)}
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-border hover:border-accent transition-colors lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <p className="text-sm text-muted-foreground hidden lg:block">
            {products?.length ?? 0} products
          </p>
          <div className="flex items-center gap-3 ml-auto">
            <Select value={sort} onValueChange={(v) => setParam('sort', v)}>
              <SelectTrigger className="w-[160px] rounded-full">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                <SelectItem value="price_desc">Price: High to Low</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {categorySlug && (
              <button onClick={() => setParam('category', null)} className="inline-flex items-center gap-1 text-xs bg-secondary px-3 py-1.5 rounded-full">
                {categories?.find((c) => c.slug === categorySlug)?.name} <X className="h-3 w-3" />
              </button>
            )}
            {brandSlug && (
              <button onClick={() => setParam('brand', null)} className="inline-flex items-center gap-1 text-xs bg-secondary px-3 py-1.5 rounded-full">
                {brands?.find((b) => b.slug === brandSlug)?.name} <X className="h-3 w-3" />
              </button>
            )}
            {onSale && (
              <button onClick={() => setParam('on_sale', null)} className="inline-flex items-center gap-1 text-xs bg-secondary px-3 py-1.5 rounded-full">
                On Sale <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        <div className="grid lg:grid-cols-[240px_1fr] gap-8">
          {/* Sidebar filters */}
          <aside className={cn('space-y-8', showFilters ? 'block' : 'hidden lg:block')}>
            <div>
              <h3 className="font-display text-lg font-medium mb-4">Categories</h3>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => setParam('category', null)} className={cn('text-sm hover:text-accent transition-colors', !categorySlug && 'text-accent font-medium')}>
                    All
                  </button>
                </li>
                {categories?.map((c) => (
                  <li key={c.id}>
                    <button onClick={() => setParam('category', c.slug)} className={cn('text-sm hover:text-accent transition-colors', categorySlug === c.slug && 'text-accent font-medium')}>
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-medium mb-4">Brands</h3>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => setParam('brand', null)} className={cn('text-sm hover:text-accent transition-colors', !brandSlug && 'text-accent font-medium')}>
                    All
                  </button>
                </li>
                {brands?.map((b) => (
                  <li key={b.id}>
                    <button onClick={() => setParam('brand', b.slug)} className={cn('text-sm hover:text-accent transition-colors', brandSlug === b.slug && 'text-accent font-medium')}>
                      {b.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-medium mb-4">Offers</h3>
              <button onClick={() => setParam('on_sale', onSale ? null : 'true')} className={cn('text-sm hover:text-accent transition-colors', onSale && 'text-accent font-medium')}>
                On Sale Only
              </button>
            </div>
          </aside>

          {/* Products */}
          <div>
            {isLoading ? (
              <ProductGridSkeleton />
            ) : products && products.length > 0 ? (
              <ProductGrid>
                {products.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} onQuickView={openQuickView} />
                ))}
              </ProductGrid>
            ) : (
              <div className="text-center py-24">
                <p className="font-display text-2xl mb-2">No eyewear found</p>
                <p className="text-muted-foreground text-sm">Try adjusting your filters or search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <QuickView product={quickViewProduct} open={quickViewOpen} onOpenChange={setQuickViewOpen} />
    </>
  );
}
