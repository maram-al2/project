import { Link } from 'react-router-dom';
import { useBrands } from '@/hooks/use-queries';
import { PageHero } from '@/components/common/PageHero';
import { FadeIn } from '@/components/common/ProductGrid';
import { ArrowRight } from 'lucide-react';

export default function Brands() {
  const { data: brands } = useBrands();

  return (
    <>
      <PageHero title="Our Brands" subtitle="The houses behind the frames" breadcrumb="Shop" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands?.map((brand, i) => (
            <FadeIn key={brand.id} delay={i * 0.08}>
              <Link to={`/shop?brand=${brand.slug}`} className="group block p-8 rounded-2xl bg-secondary/30 hover:bg-secondary/60 transition-colors">
                <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4 overflow-hidden">
                  {brand.logo_url ? (
                    <img src={brand.logo_url} alt={brand.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-display text-2xl text-accent">{brand.name[0]}</span>
                  )}
                </div>
                <h3 className="font-display text-2xl font-medium mb-2">{brand.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{brand.description}</p>
                <span className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-accent group-hover:gap-2.5 transition-all">
                  Shop {brand.name} <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
