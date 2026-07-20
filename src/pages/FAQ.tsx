import { PageHero } from '@/components/common/PageHero';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FadeIn } from '@/components/common/ProductGrid';

const faqs = [
  { q: 'Are your lenses UV protective?', a: 'Yes. Every pair of Lens eyewear comes with 100% UVA and UVB protection as standard. Many styles are also available with polarized lenses for reduced glare.' },
  { q: 'How long does shipping take?', a: 'Standard shipping within the US takes 3-5 business days. International orders take 7-14 business days depending on destination. All orders over $150 ship free.' },
  { q: 'What is your return policy?', a: 'We offer 30-day returns on all unworn eyewear in its original packaging. Simply contact our team to initiate a return and we will provide a prepaid label.' },
  { q: 'Do you offer a warranty?', a: 'Every pair is backed by our 2-year craftsmanship warranty covering manufacturing defects. Register your purchase in your account to activate coverage.' },
  { q: 'Can I order prescription lenses?', a: 'Currently our frames ship with non-prescription lenses. Prescription lens service is coming soon. Sign up for our newsletter to be notified.' },
  { q: 'How do I track my order?', a: 'Once your order ships you will receive an email with a tracking number. You can also view all orders and tracking in your account dashboard.' },
  { q: 'Are your frames adjustable?', a: 'Yes. Our acetate and metal frames can be adjusted by any optician. For minor adjustments we recommend visiting a local professional for the best fit.' },
  { q: 'What materials do you use?', a: 'We use Italian Mazzucchelli acetate, Japanese titanium, and mineral glass or CR-39 lenses depending on the model. All materials are selected for durability and beauty.' },
];

export default function FAQ() {
  return (
    <>
      <PageHero title="Frequently Asked Questions" subtitle="Everything you need to know about Lens" breadcrumb="Support" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24 max-w-3xl">
        <FadeIn>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-2xl px-6 mb-3 bg-secondary/20">
                <AccordionTrigger className="text-left font-display text-lg font-medium py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </section>
    </>
  );
}
