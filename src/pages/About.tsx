import { PageHero } from '@/components/common/PageHero';
import { FadeIn } from '@/components/common/ProductGrid';
import { CtaButton } from '@/components/common/CtaButton';
import { Sun, Award, Globe, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <>
      <PageHero title="Our Story" subtitle="Crafted without compromise since 1962" breadcrumb="About" />

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <FadeIn>
            <img src="https://images.pexels.com/photos/1362558/pexels-photo-1362558.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Atelier" className="rounded-2xl w-full aspect-[4/5] object-cover" />
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xs tracking-[0.2em] uppercase text-accent mb-3">Est. 1962</p>
            <h2 className="font-display text-4xl font-medium leading-tight mb-6">A Heritage of Vision</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Lens was born in a small Milanese atelier where a single craftsman hand-polished acetate frames under the warm Italian sun. Six decades later, that same obsession with detail shapes every pair we make.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We believe eyewear is not an accessory but a signature — the first thing the world sees. Each frame is designed to last a lifetime and engineered to be forgotten the moment you put it on.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From the mineral glass lenses to the hand-set hinges, every component is chosen for its beauty and its endurance.
            </p>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Award, title: 'Craftsmanship', text: 'Each frame is hand-polished over 72 hours by master artisans.' },
            { icon: Globe, title: 'Global Reach', text: 'Worn in over 40 countries, shipped to your door worldwide.' },
            { icon: Sparkles, title: 'Premium Materials', text: 'Italian acetate, Japanese titanium, mineral glass lenses.' },
            { icon: Sun, title: 'Full UV Protection', text: 'Every lens blocks 100% of UVA and UVB rays, guaranteed.' },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="p-6 rounded-2xl bg-secondary/30 h-full">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-lg font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="text-center bg-primary text-primary-foreground rounded-3xl p-12 sm:p-16">
            <h2 className="font-display text-3xl sm:text-4xl font-medium mb-4">Discover the Collection</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">Find the frame that becomes your signature.</p>
            <CtaButton to="/shop" className="bg-accent text-accent-foreground hover:bg-accent/90">Shop Now</CtaButton>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
