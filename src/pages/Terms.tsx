import { PageHero } from '@/components/common/PageHero';

export default function Terms() {
  return (
    <>
      <PageHero title="Terms & Conditions" subtitle="The fine print, made clear" breadcrumb="Legal" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24 max-w-3xl">
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-foreground font-medium">Last updated: {new Date().getFullYear()}</p>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using the Lens website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our service.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">2. Products & Pricing</h2>
            <p>All products are subject to availability. We reserve the right to modify or discontinue products at any time. Prices are listed in USD and may change without notice. We make every effort to display accurate product information.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">3. Orders & Payment</h2>
            <p>Placing an order constitutes an offer to purchase. We reserve the right to refuse or cancel any order. Payment is required at the time of purchase and is processed securely.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">4. Shipping & Returns</h2>
            <p>We offer free shipping on orders over $150. Returns are accepted within 30 days of delivery for unworn items in original packaging. Refunds are issued to the original payment method.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">5. Warranty</h2>
            <p>Every pair includes a 2-year warranty against manufacturing defects. This does not cover damage from misuse, accidents, or normal wear and tear.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">6. Intellectual Property</h2>
            <p>All content on this site, including images, text, and design, is the property of Lens and may not be reproduced without written permission.</p>
          </div>
        </div>
      </section>
    </>
  );
}
