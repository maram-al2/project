import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Award, Truck, RefreshCw, Star, ArrowRight, Sun } from 'lucide-react';
import { useSiteSettings, useHomepageSections, useCategories, useProducts, useProductReviews } from '@/hooks/use-queries';
import { ProductCard } from '@/components/product/ProductCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CtaButton } from '@/components/common/CtaButton';
import { ProductGrid, ProductGridSkeleton, FadeIn } from '@/components/common/ProductGrid';
import { QuickView } from '@/components/product/QuickView';
import { useState } from 'react';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/format';

const iconMap: Record<string, any> = { Shield, Award, Truck, RefreshCw };

export default function Home() {
  const { data: settings } = useSiteSettings();
  const { data: sections } = useHomepageSections();
  const { data: categories } = useCategories();
  const { data: products } = useProducts({ limit: 12 });
  const { data: reviews } = useProductReviews('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const section = (key: string) => sections?.find((s) => s.section_key === key);
  const newProducts = products?.filter((p) => p.is_new).slice(0, 4) ?? [];
  const bestSellers = products?.filter((p) => p.is_best_seller).slice(0, 4) ?? [];
  const featured = products?.slice(0, 4) ?? [];
  const onSale = products?.filter((p) => p.discount_price && p.discount_price < p.price).slice(0, 8) ?? [];

  function openQuickView(p: Product) {
    setQuickViewProduct(p);
    setQuickViewOpen(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={settings?.hero_image_url ?? 'https://images.pexels.com/photos/701842/pexels-photo-701842.jpeg?auto=compress&cs=tinysrgb&w=1920'}
            alt="Luxury eyewear"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs sm:text-sm tracking-[0.3em] uppercase text-accent mb-5"
            >
              {settings?.tagline ?? 'Eyewear, Elevated'}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.05] text-balance"
            >
              {settings?.hero_title ?? 'See the World in a New Light'}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md"
            >
              {settings?.hero_subtitle ?? 'Handcrafted luxury eyewear designed for those who refuse to blend in.'}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <CtaButton to="/shop">{settings?.hero_cta_text ?? 'Shop the Collection'}</CtaButton>
              <CtaButton to="/new-arrivals" variant="outline">New Arrivals</CtaButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* Features */}
      {section('features')?.visible && (
        <section className="py-16 sm:py-20 border-b border-border/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {(section('features')?.config?.items ?? []).map((item: any, i: number) => {
                const Icon = iconMap[item.icon] ?? Shield;
                return (
                  <FadeIn key={item.title} delay={i * 0.1}>
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      <h3 className="font-display text-lg font-medium mb-1.5">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">{item.text}</p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Shop by Category */}
      {section('shop_by_category')?.visible && categories && categories.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Curated"
              title={section('shop_by_category')?.title ?? 'Shop by Category'}
              subtitle={section('shop_by_category')?.subtitle ?? 'Find your signature silhouette'}
            />
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {categories.slice(0, 6).map((cat, i) => (
                <FadeIn key={cat.id} delay={i * 0.08}>
                  <Link to={`/shop?category=${cat.slug}`} className="group block relative overflow-hidden rounded-2xl aspect-[4/5]">
                    {cat.image_url && (
                      <img src={cat.image_url} alt={cat.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                      <h3 className="font-display text-2xl font-medium mb-1">{cat.name}</h3>
                      <p className="text-sm text-primary-foreground/80 mb-3 line-clamp-1">{cat.description}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase border-b border-primary-foreground/40 pb-0.5 group-hover:border-accent transition-colors">
                        Shop Now <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured */}
      {section('featured')?.visible && (
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Signature"
              title={section('featured')?.title ?? 'Featured Eyewear'}
              subtitle={section('featured')?.subtitle ?? 'Our most coveted frames this season'}
            />
            {!products ? (
              <ProductGridSkeleton />
            ) : (
              <ProductGrid>
                {featured.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} onQuickView={openQuickView} />
                ))}
              </ProductGrid>
            )}
          </div>
        </section>
      )}

      {/* New Collection */}
      {section('new_collection')?.visible && (
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-accent mb-3">Just In</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium">{section('new_collection')?.title ?? 'The New Collection'}</h2>
                <p className="mt-3 text-muted-foreground">{section('new_collection')?.subtitle ?? 'Fresh from the atelier'}</p>
              </div>
              <Link to="/new-arrivals" className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            {!products ? (
              <ProductGridSkeleton />
            ) : (
              <ProductGrid>
                {newProducts.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} onQuickView={openQuickView} />
                ))}
              </ProductGrid>
            )}
          </div>
        </section>
      )}

      {/* Limited Offer Banner */}
      {section('limited_offer')?.visible && onSale.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, hsl(var(--accent)), transparent 50%)' }} />
                <div className="relative grid md:grid-cols-2 gap-8 items-center p-10 sm:p-16">
                  <div>
                    <span className="inline-block bg-accent text-accent-foreground text-xs tracking-widest uppercase px-3 py-1 rounded-full mb-5">
                      {section('limited_offer')?.config?.badge ?? 'Limited Time'}
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl font-medium leading-tight mb-4">
                      {section('limited_offer')?.title ?? 'Limited Time Offer'}
                    </h2>
                    <p className="text-primary-foreground/80 mb-8 max-w-md">{section('limited_offer')?.subtitle ?? 'Selected styles, reduced for a short time only.'}</p>
                    <CtaButton to="/shop?on_sale=true" variant="ghost" className="text-primary-foreground hover:text-accent">
                      Shop the Sale
                    </CtaButton>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {onSale.slice(0, 3).map((p) => (
                      <Link key={p.id} to={`/product/${p.slug}`} className="group block">
                        <div className="aspect-square rounded-xl overflow-hidden bg-primary-foreground/10">
                          {p.product_images?.[0]?.image_url && (
                            <img src={p.product_images[0].image_url} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Best Sellers */}
      {section('best_sellers')?.visible && (
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Loved by Thousands"
              title={section('best_sellers')?.title ?? 'Best Sellers'}
              subtitle={section('best_sellers')?.subtitle ?? 'Worn everywhere, adored by all'}
            />
            {!products ? (
              <ProductGridSkeleton />
            ) : (
              <ProductGrid>
                {bestSellers.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} onQuickView={openQuickView} />
                ))}
              </ProductGrid>
            )}
          </div>
        </section>
      )}

      {/* Instagram Gallery */}
      {section('instagram')?.visible && (
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="@lens"
              title={section('instagram')?.title ?? 'Follow the Lens Life'}
              subtitle={section('instagram')?.subtitle ?? 'Tag #LensEyewear to be featured'}
            />
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
              {(section('instagram')?.config?.images ?? []).map((img: string, i: number) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <a href={settings?.instagram_url ?? '#'} target="_blank" rel="noreferrer" className="group block aspect-square rounded-xl overflow-hidden bg-secondary">
                    <img src={img} alt="Instagram" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </a>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {section('reviews')?.visible && (
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Testimonials"
              title={section('reviews')?.title ?? 'What Our Customers Say'}
              subtitle={section('reviews')?.subtitle ?? 'Real reviews from real wearers'}
            />
            <div className="grid md:grid-cols-3 gap-6">
              {sampleReviews.map((r, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="bg-background rounded-2xl p-8 shadow-luxe h-full flex flex-col">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/90 flex-1">"{r.body}"</p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-display text-lg text-accent">
                        {r.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{r.location}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <QuickView product={quickViewProduct} open={quickViewOpen} onOpenChange={setQuickViewOpen} />
    </>
  );
}

const sampleReviews = [
  { name: 'Isabella R.', location: 'Milan, Italy', body: 'The craftsmanship is extraordinary. My Aurora Aviators feel like a piece of art on my face. I have never received so many compliments.' },
  { name: 'James W.', location: 'London, UK', body: 'I own three pairs now and each one feels heirloom-quality. The Heritage line is in a league of its own. Worth every penny.' },
  { name: 'Sophia C.', location: 'Paris, France', body: 'From the packaging to the lenses, everything screams luxury. The cat-eye frames are my new signature. Cannot go back to ordinary eyewear.' },
];
