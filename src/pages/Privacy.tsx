import { PageHero } from '@/components/common/PageHero';

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="How we handle your data" breadcrumb="Legal" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24 max-w-3xl prose prose-sm">
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-foreground font-medium">Last updated: {new Date().getFullYear()}</p>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">1. Information We Collect</h2>
            <p>We collect information you provide when creating an account, placing an order, or contacting us. This includes your name, email, shipping address, and payment details processed securely by our payment partners.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">2. How We Use Your Information</h2>
            <p>Your information is used to process orders, communicate with you about purchases, provide customer support, and — only with your consent — send marketing communications you can opt out of at any time.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">3. Data Security</h2>
            <p>We use industry-standard encryption and security measures to protect your personal information. Payment data is never stored on our servers and is handled entirely by certified payment processors.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">4. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal data. To exercise these rights, contact us at hello@lens.com.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground mb-3">5. Cookies</h2>
            <p>We use essential cookies to operate our site and optional cookies to improve your experience. You can control cookie preferences in your browser settings.</p>
          </div>
        </div>
      </section>
    </>
  );
}
