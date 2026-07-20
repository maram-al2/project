import { Link } from 'react-router-dom';
import { Sun, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useSiteSettings } from '@/hooks/use-queries';
import { useState } from 'react';
import { subscribeNewsletter } from '@/services/catalog';
import { toast } from 'sonner';

const footerLinks = {
  Shop: [
    { label: 'All Eyewear', to: '/shop' },
    { label: 'New Arrivals', to: '/new-arrivals' },
    { label: 'Best Sellers', to: '/best-sellers' },
    { label: 'Categories', to: '/categories' },
    { label: 'Brands', to: '/brands' },
  ],
  Support: [
    { label: 'Contact Us', to: '/contact' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Shipping & Returns', to: '/faq' },
    { label: 'Order Tracking', to: '/dashboard' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms & Conditions', to: '/terms' },
  ],
};

export function Footer() {
  const { data: settings } = useSiteSettings();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await subscribeNewsletter(email);
      toast.success('Welcome to the Lens circle.');
      setEmail('');
    } catch (err: any) {
      if (err?.code === '23505') toast.success('You are already subscribed.');
      else toast.error('Could not subscribe. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Sun className="h-6 w-6 text-accent" />
              <span className="font-display text-2xl font-semibold">{settings?.store_name ?? 'Lens'}</span>
            </Link>
            <p className="text-sm text-primary-foreground/70 max-w-xs leading-relaxed mb-6">
              {settings?.tagline ?? 'Eyewear, Elevated'}. Handcrafted luxury eyewear designed for those who refuse to blend in.
            </p>
            <div className="flex gap-3">
              {settings?.instagram_url && (
                <a href={settings.instagram_url} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition-colors">
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {settings?.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition-colors">
                  <Facebook className="h-4 w-4" />
                </a>
              )}
              {settings?.twitter_url && (
                <a href={settings.twitter_url} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-lg font-semibold mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-primary-foreground/10">
          {settings?.contact_email && (
            <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
              <Mail className="h-4 w-4 text-accent" />
              <span>{settings.contact_email}</span>
            </div>
          )}
          {settings?.phone && (
            <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
              <Phone className="h-4 w-4 text-accent" />
              <span>{settings.phone}</span>
            </div>
          )}
          {settings?.address && (
            <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
              <MapPin className="h-4 w-4 text-accent" />
              <span>{settings.address}</span>
            </div>
          )}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h4 className="font-display text-xl font-semibold mb-1">Join the Lens Circle</h4>
            <p className="text-sm text-primary-foreground/70">Be first to know about new arrivals and private events.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md w-full">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-4 py-2.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-sm placeholder:text-primary-foreground/50 outline-none focus:border-accent"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-colors disabled:opacity-50"
            >
              {loading ? '...' : 'Subscribe'}
            </button>
          </form>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} {settings?.store_name ?? 'Lens'}. All rights reserved.</p>
          <p>Crafted with care in Milan, Italy.</p>
        </div>
      </div>
    </footer>
  );
}
