import { useState, useEffect } from 'react';
import { useSiteSettings } from '@/hooks/use-queries';
import { adminUpdateSettings } from '@/services/admin';
import { useQueryClient } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import type { SiteSettings } from '@/types';

export default function AdminSettings() {
  const { data: settings } = useSiteSettings();
  const qc = useQueryClient();
  const [form, setForm] = useState<Partial<SiteSettings>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) setForm(settings);
  }, [settings]);

  async function handleSave() {
    setSaving(true);
    try {
      await adminUpdateSettings(form);
      qc.invalidateQueries({ queryKey: ['site-settings'] });
      toast.success('Settings saved');
    } catch (err: any) {
      toast.error(err?.message ?? 'Could not save');
    } finally {
      setSaving(false);
    }
  }

  if (!settings) return <div className="text-center py-12 text-muted-foreground">Loading...</div>;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-3xl font-medium">Site Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your store configuration.</p>
      </div>

      <div className="space-y-6">
        <Section title="Store Info">
          <Field label="Store Name"><Input value={form.store_name ?? ''} onChange={(e) => setForm({ ...form, store_name: e.target.value })} /></Field>
          <Field label="Tagline"><Input value={form.tagline ?? ''} onChange={(e) => setForm({ ...form, tagline: e.target.value })} /></Field>
          <Field label="Logo URL"><Input value={form.logo_url ?? ''} onChange={(e) => setForm({ ...form, logo_url: e.target.value })} /></Field>
          <Field label="Announcement"><Input value={form.announcement ?? ''} onChange={(e) => setForm({ ...form, announcement: e.target.value })} /></Field>
        </Section>

        <Section title="Hero Section">
          <Field label="Hero Title"><Input value={form.hero_title ?? ''} onChange={(e) => setForm({ ...form, hero_title: e.target.value })} /></Field>
          <Field label="Hero Subtitle"><Textarea value={form.hero_subtitle ?? ''} onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })} rows={2} /></Field>
          <Field label="Hero Image URL"><Input value={form.hero_image_url ?? ''} onChange={(e) => setForm({ ...form, hero_image_url: e.target.value })} /></Field>
          <Field label="Hero CTA Text"><Input value={form.hero_cta_text ?? ''} onChange={(e) => setForm({ ...form, hero_cta_text: e.target.value })} /></Field>
        </Section>

        <Section title="Shipping">
          <Field label="Free Shipping Threshold ($)"><Input type="number" value={form.free_shipping_threshold ?? 0} onChange={(e) => setForm({ ...form, free_shipping_threshold: parseFloat(e.target.value) })} /></Field>
          <Field label="Default Shipping Cost ($)"><Input type="number" value={form.default_shipping_cost ?? 0} onChange={(e) => setForm({ ...form, default_shipping_cost: parseFloat(e.target.value) })} /></Field>
        </Section>

        <Section title="Contact">
          <Field label="Contact Email"><Input value={form.contact_email ?? ''} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} /></Field>
          <Field label="Phone"><Input value={form.phone ?? ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
          <Field label="Address"><Input value={form.address ?? ''} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field>
        </Section>

        <Section title="Social Media">
          <Field label="Instagram URL"><Input value={form.instagram_url ?? ''} onChange={(e) => setForm({ ...form, instagram_url: e.target.value })} /></Field>
          <Field label="Facebook URL"><Input value={form.facebook_url ?? ''} onChange={(e) => setForm({ ...form, facebook_url: e.target.value })} /></Field>
          <Field label="Twitter URL"><Input value={form.twitter_url ?? ''} onChange={(e) => setForm({ ...form, twitter_url: e.target.value })} /></Field>
        </Section>

        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-accent transition-colors disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Settings
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-background border border-border">
      <h3 className="font-display text-xl font-medium mb-4">{title}</h3>
      <div className="grid sm:grid-cols-2 gap-4">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
