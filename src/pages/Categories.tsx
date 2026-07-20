import { Link } from 'react-router-dom';
import { useCategories } from '@/hooks/use-queries';
import { PageHero } from '@/components/common/PageHero';
import { FadeIn } from '@/components/common/ProductGrid';
import { ArrowRight } from 'lucide-react';

export default function Categories() {
  const { data: categories } = useCategories();

  return (
    <>
      <PageHero title="Categories" subtitle="Find your signature silhouette" breadcrumb="Shop" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories?.map((cat, i) => (
            <FadeIn key={cat.id} delay={i * 0.08}>
              <Link to={`/shop?category=${cat.slug}`} className="group block relative overflow-hidden rounded-2xl aspect-[4/5]">
                {cat.image_url && (
                  <img src={cat.image_url} alt={cat.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <h3 className="font-display text-2xl font-medium mb-1">{cat.name}</h3>
                  <p className="text-sm text-primary-foreground/80 mb-3">{cat.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase border-b border-primary-foreground/40 pb-0.5 group-hover:border-accent transition-colors">
                    Shop Now <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
