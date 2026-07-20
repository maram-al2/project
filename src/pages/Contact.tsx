import { PageHero } from '@/components/common/PageHero';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { submitContactMessage } from '@/services/catalog';
import { toast } from 'sonner';
import { useState } from 'react';
import { Mail, Phone, MapPin, Loader2 } from 'lucide-react';
import { useSiteSettings } from '@/hooks/use-queries';
import { FadeIn } from '@/components/common/ProductGrid';

const schema = z.object({
  name: z.string().min(2, 'Required'),
  email: z.string().email('Valid email required'),
  subject: z.string().optional(),
  message: z.string().min(10, 'Please enter at least 10 characters'),
});
type FormData = z.infer<typeof schema>;

export default function Contact() {
  const { data: settings } = useSiteSettings();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setLoading(true);
    try {
      await submitContactMessage(data);
      toast.success('Message sent. We will be in touch shortly.');
      reset();
    } catch {
      toast.error('Could not send message');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHero title="Contact Us" subtitle="We are here to help" breadcrumb="Contact" />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <FadeIn>
            <h2 className="font-display text-3xl font-medium mb-6">Get in Touch</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether you have a question about a frame, need help with an order, or want to visit our Milan atelier, our team is ready to assist.
            </p>
            <div className="space-y-5">
              {settings?.contact_email && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Email</p>
                    <p className="font-medium">{settings.contact_email}</p>
                  </div>
                </div>
              )}
              {settings?.phone && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Phone</p>
                    <p className="font-medium">{settings.phone}</p>
                  </div>
                </div>
              )}
              {settings?.address && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Atelier</p>
                    <p className="font-medium">{settings.address}</p>
                  </div>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.1}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 p-6 rounded-2xl bg-secondary/30">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5 block">Name</label>
                  <input {...register('name')} className="input" />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5 block">Email</label>
                  <input type="email" {...register('email')} className="input" />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5 block">Subject</label>
                <input {...register('subject')} className="input" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5 block">Message</label>
                <textarea rows={5} {...register('message')} className="input" />
                {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
              </div>
              <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : 'Send Message'}
              </button>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
